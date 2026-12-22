---
title: "Google Elephant-Goldfish Model（EGM）拆解：大象起草与金鱼隔离 5 阶段规格评审架构及多宿主边界"
type: blog_digest
sector: "AI应用与开发工具"
source: "Google (GitHub: google/elephant-goldfish-model · egm.dev)"
published_at: "2026-11-15"
raw_sha256: "214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b"
material_version: "digest-material-214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b@1"
origin_url: "https://github.com/google/elephant-goldfish-model"
trigger_source: "段燚的学习笔记"
trigger_url: "https://mp.weixin.qq.com/s/FFmKGp08oPyp4WCleE7lHQ"
trigger_title: "google/elephant-goldfish-model：Google 开源的设计先行技能包"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.9773
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "Elephant 主会话持完整上下文起草规格，Goldfish 子智能体仅读文档与引用源码、屏蔽历史对话；无子智能体能力时直接停机报错不降级。", "metric_or_tradeoff": "需多轮子会话 Token 开销；Codex CLI 0.166.0 与 Antigravity CLI 仍注入 AGENTS.md/GEMINI.md（#237），仅 Claude 设 omitClaudeMd 隔离。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md"}, {"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "Phases 1-4 仅写 concepts_brief.md、design_draft.md、评审报告与 docs/designs/ 规格，不改生产代码；synthesizer 编排 10 类只读审查人格并由人拍板。", "metric_or_tradeoff": "按节停顿与 Artifact-First 防止上下文污染，但不适用单行配置调整或明确小 bug 修复。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "egm-review 五阶段流水线（Zoom Out/Comprehension/Design Critique/Zoom Out/Implementation Readiness）叠加 10 条反谄媚规则与 drift-report。", "metric_or_tradeoff": "8 套技能配 TEST.md 与 test_scenarios.yaml，但单测仅查结构链接，尚无返工率下降定量基准。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/skills/egm-review/SKILL.md"}]
---

<a id="digest-214ae8fa01e165d9"></a>
# Google Elephant-Goldfish Model（EGM）拆解：大象起草与金鱼隔离 5 阶段规格评审架构及多宿主边界

2026-11-15 · Google (GitHub: google/elephant-goldfish-model · egm.dev) · 有来源缺口

[本地原件归档](../../../raw/214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b) · 固定材料版本 `digest-material-214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b@1` · [一手原站](https://github.com/google/elephant-goldfish-model) · [触发线索（段燚的学习笔记）](https://mp.weixin.qq.com/s/FFmKGp08oPyp4WCleE7lHQ)

## 观点

- 观点：==Google 开源 EGM 以大象落盘加金鱼盲审切中同源偏误，但除 Claude Code 外宿主仍会泄漏全局指令==，且仓内缺乏缺陷率与 Token 成本的定量消融实验。
- 定义：Apache-2.0 开源多智能体工程设计审查框架（egm.dev），含 8 Skills、9 Personas、Stages 5–9 金鱼审查流水线与 7 大宿主隔离实测。
- 背景与归属：由 Jim Quinn、Elise Ewing、Dave Rensin 架构设计，Oliver Newth（n3wth）主维护，仓内明示为非 Google 官方支持产品。

## 旧范式痛点与工程基线对照

在多智能体协作编写与评审软件规格书时，直接沿用单一长上下文会话的传统基线存在两条顽固短板：

1. 同源确认偏误与「杂草综合症（Weeds Syndrome）」：同一个对话线程既负责讨论背景、起草设计又负责自我评审，前序推理锚定会诱发幻觉级联与上下文污染，模型极易陷入局部实现细节而漏掉架构盲点。
2. 「聊天倾倒疲劳（Chat Dump Fatigue）」与文档漂移：冗长对话淹没关键决策，人工难以审校海量中间回复，且随代码演进，设计文档与真实源码迅速脱节。

针对上述痛点，Google 开源项目 Elephant-Goldfish Model（简称 EGM，GitHub 仓库 `google/elephant-goldfish-model`，Apache-2.0 协议，建仓于 2026-09-13，截至 2026-11-30 获 24,225 Stars，配套站点 egm.dev；由 Jim Quinn、Elise Ewing 与 Dave Rensin 负责架构设计，Oliver Newth 即 n3wth 经 132 次提交主维护，仓内明确标注为非 Google 官方支持产品）提出互斥记忆隔离切入点：由 Elephant（大象，保留完整项目上下文的起草角色）跨阶段维护目标、约束并把状态落盘为文档；由 Goldfish（金鱼，零前序对话包袱的新鲜子代理）作为独立 Reviewer（评审子代理）仅凭落盘文档与引用源码执行盲审。其代价转换在于流程高度依赖宿主代理环境（含终端 CLI 与各类 IDEs 集成开发环境）的子代理隔离能力，一旦宿主无法屏蔽工作区全局指令文件，盲审纯净度便会打折。

## 记忆隔离原理与四层解耦架构

围绕大象起草与金鱼盲审的解耦原则，仓库构建了四层工程体系：

1. Skills 层（8 个工作流技能）：覆盖从构思到漂移治理的完整链路，包括 `egm-brainstorm`（7 视角并行头脑风暴产出 `concepts_brief.md`）、`egm-draft`（起草 `design_draft.md` 与 `docs/designs/FEATURE.md`）、`egm-review`（5 阶段结构化审查）、`egm-review-loop`（闭环修订）、`egm-resolve`（冲突裁决）、`egm-bootstrap`（项目初始化）、`egm-lite`（轻量模式）及 `egm-drift-report`（文档漂移审计）。
2. Personas 层（9 个专业角色）：拆分 `comprehension`、`design`、`implementation-readiness`、`codebase-details`、`structural`、`style`、`inventive-catalyst`、`zoom-out`（Zoom Out 全局架构审视角色）与 `synthesizer`（Synthesizer 多评审结果汇总角色），并与 3 套版本化标准文档完全解耦，避免角色提示词与评审规范耦合腐化。
3. 作用域与执行模式切分：文档在 `Detailed Implementation Plan` 节点被硬切为 `FeatureRange`（高层需求与产品契约）与 `DetailedRange`（细粒度工程实现），提供 `interactive`、`uninterrupted`、`feature_spec` 与 `implementation` 四种运行模式。
4. 产物优先与强制护栏（Artifact-First）：所有状态必须落盘为 Markdown 产物；若宿主环境缺少子代理调用能力（`invoke_subagent`、`Agent`、`spawn_agent` 或 `task`），流程直接中止；若宿主不支持嵌套子代理则自动降级为单层 Fan-Out。文风规范（Plain-English）明令禁用 `seamless`、`robust`、`brilliant`、`perfect` 等空洞形容词；人机门禁坚持单次仅问一个问题且禁止标注 `Recommended` 引导人类盲签；Phases 1–4 禁止修改生产代码，并内置「矛盾审计（Contradiction Auditing）」排查前后文档冲突。

## Stages 5–9 金鱼审查流水线

EGM 的质量控制集中在 `egm-review` 的后半程流水线，通过信息剥离防止审查者被作者思路同化：

- Stage 5：生成 `zoom_out_report.md`，执行 Zoom Out 全局审视，跳出局部实现核查架构边界与系统级耦合。
- Stage 6：由 `comprehension` 角色执行盲审，系统刻意剥离 `GoldfishContext` 与标准文档，且结果绕过 `synthesizer` 直接输出，用来检验文档本身是否对陌生读者自洽可读。
- Stage 7：生成 `critic_report.md`，由 Critic（对抗性质疑评审角色）针对架构假设与失败模式提出反驳。
- Stage 8：产出 `intermediate_zoom_out_report.md`，复核多轮修订后是否引入新的全局退化。
- Stage 9：交付 `implementation_readiness_report.md`，判定设计是否满足直接编码条件。在 `uninterrupted` 模式下，系统将各阶段问题归并为 Blocker、Major、Nit 三级并附带可追溯矩阵（Traceability Matrix），且每阶段最多允许 1 次复审以防无限循环。

- 长上下文同源确认偏误 → Stages 5–9 剥离前序对话并以 Stage 6 绕过 `synthesizer` 直出盲审 → ==迫使隐含假设在落盘文档内显性化，每阶段限 1 次复审防死循环==。

## 七大宿主代理环境的隔离实测矩阵

EGM 仓内对主流 Coding Agent 宿主的上下文隔离能力做了横向实测，结果暴露出「对话轮次隔离」与「工作区指令文件隔离」之间的明显落差：

| 宿主环境 | 隔离机制与实测结论 | 已暴露的工程限制 |
| --- | --- | --- |
| Claude Code | 支持 `omitClaudeMd: true`，是实测中唯一实现真正工作区指令隔离的宿主 | 依赖特定配置项开启，需严格遵循子代理调用约定 |
| Antigravity CLI / IDE | CLI 子代理仍会自动注入 `AGENTS.md` 与 `GEMINI.md`；IDE 版本目前不支持 | 无法彻底阻断工作区全局指令对金鱼会话的污染 |
| Codex CLI（0.166.0） | 具备 `fork_turns` 机制，但仍会加载工作区 `AGENTS.md` | 仅完成会话轮次切分，未实现工作区级纯净隔离 |
| Muse（1.4.14） | 跑通 15 评审员端到端（E2E）测试 | 只读白名单策略未生效，存在越权写入隐患 |
| omp（v18.12.6） | 纳入兼容适配列表 | 尚未完成端到端实测验证 |
| Devin CLI（3000.12.43） | 接入测试中写入请求被宿主拒绝 | 产物落盘链路受阻，无法完整跑通 Artifact-First 流程 |
| Claude Cowork / ChatGPT Work | 跟踪于 Issue #105 与 #106 | 子代理调度与文件产物能力存在结构性缺口 |

- 宿主底层隔离粒度分化 → 仅 Claude Code 凭 `omitClaudeMd: true` 阻断全局规则注入，其余宿主仍加载 `AGENTS.md` 或拒绝写入 → ==7 大宿主中仅 1 家实现真正工作区级金鱼隔离==。

## 验证短板与工程落地局限

高星标热度之外，EGM 仍处于方法论先于实证的阶段。首先，Issue #237 已点明多数宿主只能切分对话历史，无法屏蔽项目根目录的全局规则文件，导致「纯金鱼」隔离在 Claude Code 之外普遍打折。其次，仓内 `TESTING.md` 仅覆盖流程跑通检查，缺乏关于缺陷检出率、返工次数下降幅度或 Token 额外开销的定量消融实验（Ablation），Dave Rensin 的配套 Medium 长文也因 403 无法直接核验。最后，Phases 1–4 禁止修改生产代码的边界目前仅靠提示词约定维持，缺少操作系统或 Git 钩子层的硬性权限锁。

## 交叉核查与口径边界

本工作台核查确认，仓库元数据（2026-09-13 建仓、24,225 Stars、Apache-2.0）、Stages 5–9 规范及 7 大宿主实测记录均取自仓库 README、SKILL.md 与 `docs/harnesses.md`；`TESTING.md` 无定量消融数据且 Dave Rensin 原文受 403 限制未核验。本工作台推断，EGM 的工程价值在于把「盲审去偏」模板化，但跨宿主落地仍需等待各 Coding Agent 补齐工作区规则屏蔽与只读沙盒硬锁。

---

## 原文摘录与一手信源存证

> 如果你用 AI 写代码时反复遇到同一类问题——它写得很顺，却总在"我以为你之前说过"的地方出错——那多半不是模型不够聪明，而是它太清楚你们此前聊过什么。Google 开源的一套技能包 google/elephant-goldfish-model 专门处理这件事：写代码之前先把规格写清楚，并且让一个拿不到此前对话的审阅者去找毛病。
> — 原文摘录，文字段落 1；证据 `digest-material-214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b-excerpt-1@1`

> 值得一看的理由很具体：Google 内部工程师在用，而且它把"做不到就停下来"写成了硬规则——这是大多数 AI 协作工具不会做的一步。
> — 原文摘录，文字段落 2；证据 `digest-material-214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b-excerpt-2@1`

一手材料：

- google/elephant-goldfish-model Repository & README · Google · [原站](https://github.com/google/elephant-goldfish-model) · [主体档案：Google](../entities/companies/Google.md) / [主体档案：Oliver Newth](../entities/people/Oliver%20Newth.md) · [本地原件](../../../raw/3b3dc8388e0d4a78462995b9aed11a7ee66134a551c57512a924509bc73e8135)
  材料版本 `digest-material-3b3dc8388e0d4a78462995b9aed11a7ee66134a551c57512a924509bc73e8135@1`；获取方式 `http_full_text`。
  > Develop ideas with context and review documents with fresh eyes. EGM is an open-source plugin for AI assistants. — 原文提取
  > Elephant holds your project context and drafts the specification. Goldfish reviewers examine the draft and referenced source material without the earlier conversation, helping expose unstated assumptions and blind spots. — 原文提取
- EGM Architecture & System Lifecycle (docs/designs/architecture.md) · Google · [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md) · [主体档案：Google](../entities/companies/Google.md) / [主体档案：Dave Rensin](../entities/people/Dave%20Rensin.md) · [本地原件](../../../raw/b244b91d4588db4ef1c9409f4de57a8999b262525b38afc5ea92c6e55e49b3e3)
  材料版本 `digest-material-b244b91d4588db4ef1c9409f4de57a8999b262525b38afc5ea92c6e55e49b3e3@1`；获取方式 `http_full_text`。
  > The Elephant-Goldfish Model (EGM) is an implementation of Spec-Driven Development (SDD) based on Elephants, Goldfish, and the New Golden Age of Software Engineering. — 原文提取
  > This document specifies the overarching system architecture of EGM: its component model, its end-to-end dataflow, and its lifecycle across coding agent runtimes. — 原文提取
- egm-review SKILL.md & Shared Execution Instructions · Google · [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/skills/egm-review/SKILL.md) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/0eb421b06a5a4a3f2440e07c2d977d98a39c699790936a92d2e2f9e5922b59db)
  材料版本 `digest-material-0eb421b06a5a4a3f2440e07c2d977d98a39c699790936a92d2e2f9e5922b59db@1`；获取方式 `http_full_text`。
  > --- name: egm-review license: Apache-2.0 disable-model-invocation: true description: \>- Orchestrates the EGM Goldfish Review Protocol. Used as part of the EGM process to perform design document reviews. — 原文提取
  > When running in Codex or ChatGPT Work, first read Codex integration. In Claude Code or Cowork, read \$\{CLAUDE\_PLUGIN\_ROOT\}/docs/claude.md first. — 原文提取
- EGM Shared Execution Instructions (resources/execution\_instructions.md) · Google · [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/resources/execution_instructions.md) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/1a776e74d18445ce340316c5bfb99f89532b08bf68d9c0a7384cf6076ee78cf1)
  材料版本 `digest-material-1a776e74d18445ce340316c5bfb99f89532b08bf68d9c0a7384cf6076ee78cf1@1`；获取方式 `http_full_text`。
  > This file holds bundled execution rules shared across multiple Elephant-Goldfish Model (EGM) skills, plus drafting-only rules used strictly by egm-draft. Only apply the sections referenced by the active skill. — 原文提取
  > Bundled personas (agents/\<file\>.md), standards (resources/document\_standards/\<name\>.md), harness guides (docs/\*.md), and this file (resources/execution\_instructions.md) sit at the plugin root, two directories above each skill's folder (\<plugin-root\>/skills/\<skill-name\>/). — 原文提取
- EGM Supported Harnesses & Isolation Limits (docs/harnesses.md) · Google · [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/318c7d9a285d7abd90f1639cb1ffebabae710977a5facc945303e5fd89734b7f)
  材料版本 `digest-material-318c7d9a285d7abd90f1639cb1ffebabae710977a5facc945303e5fd89734b7f@1`；获取方式 `http_full_text`。
  > EGM is one set of skills and personas. This repository serves as the plugin source for each supported harness. No harness gets a fork of the skill text. — 原文提取
  > Install the whole plugin. Skill-only installers that copy skills/ alone break EGM, because the skills read agents/ and resources/document\_standards/ at run time. — 原文提取
- Elephant-Goldfish Model Official Project Site (egm.dev) · Google · [原站](https://egm.dev/) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/067a01914077e94e6a7a8934e2be170a49b43ecc4b3fedc84843a3264416d0a3)
  材料版本 `digest-material-067a01914077e94e6a7a8934e2be170a49b43ecc4b3fedc84843a3264416d0a3@2`；获取方式 `http_full_text`。
  > EGM is an open-source plugin for AI assistants. You develop a plan with an assistant that knows the background. Reviewers that do not see the conversation then read the plan and report what is missing or unclear. — 原文提取
  > Knows your goal, the background, and the whole conversation. — 原文提取

归属与范围：已穿透二次编译公众号（段燚的学习笔记，2026-11-15），直接拉取并核验 GitHub 仓库 google/elephant-goldfish-model 主分支（2026-11-30 更新，24,225 stars，Apache-2.0）之 README.md、docs/designs/architecture.md、skills/egm-review/SKILL.md、resources/execution\_instructions.md、docs/harnesses.md、TESTING.md 与项目官网 egm.dev 全文快照；补全核心维护者 Oliver Newth 与概念提出者 Dave Rensin 档案及与 Google 的隶属关系，同时显式保留 Dave Rensin Medium 原文 HTTP 403 未取回及仓库缺乏定量消融评测的证据缺口。

来源缺口：

- `unavailable`：Dave Rensin 发表于 Medium 的概念原型文章《Elephants, Goldfish, and the New Golden Age of Software Engineering》返回 HTTP 403 Forbidden，未能取回该文完整原文，仅通过仓库 README.md、docs/designs/architecture.md 引用及公开检索摘要间接印证核心理念。 [线索](https://medium.com/@drensin/elephants-goldfish-and-the-new-golden-age-of-software-engineering-c33641a48874)
- `not_disclosed`：google/elephant-goldfish-model 全仓与 TESTING.md 仅提供 frontmatter 校验、链接完整性检查与少量 Claude/Codex 隔离探针，未披露对比同上下文自审在返工率、缺陷密度或 Token 成本上的受控消融评测数据。 [线索](https://github.com/google/elephant-goldfish-model/blob/main/TESTING.md)

[返回赛道总览](../赛道总览.md#digest-214ae8fa01e165d9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
