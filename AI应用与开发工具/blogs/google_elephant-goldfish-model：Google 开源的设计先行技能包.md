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

- 观点：Google 开源的 EGM 将「高上下文起草（Elephant）」与「零历史对抗审查（Goldfish）」固化为跨宿主 Markdown 技能门禁，但多数 CLI 仍会注入工作区指令文件，且全仓缺少对照消融实证。
- 定义：Spec-Driven Development（SDD，规格驱动开发）多宿主 AI 编程与文档评审插件（github.com/google/elephant-goldfish-model），在编码前通过 5 阶段隔离审查暴露隐含假设、上下文污染与过早实现风险。
- 背景与归属：Apache-2.0 协议托管于 Google GitHub 组织（官网 egm.dev），架构署名 Jim Quinn、Elise Ewing 与 Dave Rensin，主仓代码以 n3wth（132 commits）为主；明确声明非 Google 官方支持产品。

## 四层插件架构与五阶段隔离评审

针对对话式 AI 编码中常见的幻觉级联与上下文污染、过早实现（Weeds Syndrome）、聊天窗口长文倾倒疲劳（Chat Dump Fatigue）与文档漂移，EGM 在 architecture.md 中拆出四层解耦组件，并由人类工程师在检查点保留决策权：

1. 技能层与人设标准解耦：Skills Layer（skills/）提供 8 项独立技能，包括 7 视角质疑探索的 egm-brainstorm（产出 concepts_brief.md）、逐节编译的 egm-draft（产出 design_draft.md 与 docs/designs/FEATURE.md）、5 阶段编排的 egm-review、并发调度评审员的 egm-review-loop、归并修订的 egm-resolve、自底向上补文档的 egm-bootstrap、小步迭代快通道 egm-lite 以及比对文档与源码偏差的 egm-drift-report。Personas Layer（agents/）内置 9 类评审人设（comprehension、design、implementation-readiness、codebase-details、structural、style、inventive-catalyst、zoom-out 及聚合器 synthesizer），与三份版本化评分标准解耦，最终将通过 PR 评审的规格签入 docs/designs/ 作为实现基线。
2. 语义边界切分与 5 步 Goldfish 流水线：进入 egm-review 前，系统扫描 Detailed Implementation Plan 标题，将设计稿拆为高层架构区 FeatureRange 与实施细则区 DetailedRange，支持 interactive、uninterrupted、feature_spec 与 implementation 四种模式。Stage 5 调度 zoom-out 与 inventive-catalyst 审查简洁性、YAGNI 原则与组件复用，产出 zoom_out_report.md；Stage 6 直接派生 comprehension 审读两段内容，强制剥离 GoldfishContext 与评分标准并绕过 synthesizer，专测文档自包含度；Stage 7 基于 FeatureRange 与 GoldfishContext 运行 design、structural、style 评审，产出 critic_report.md；Stage 8 携前置报告复核新增项；Stage 9 针对 DetailedRange 核验文件路径、函数签名与测试用例，生成 implementation_readiness_report.md。uninterrupted 模式按 Blocker、Major、Nit 归并并附 Traceability Matrix，每轮修订后每阶段最多复审 1 次。
3. 跨技能硬约束与起草红线：execution_instructions.md 禁用主聊天流倾倒长稿，强制 Artifact-First 写入文件（支持通过 EGM artifact directory 自定义路径）；若宿主无独立子代理工具（Antigravity 为 invoke_subagent、Claude Code 为 Agent、Codex 为 spawn_agent、omp 为 task），必须中止评审，禁止同线程自审凑数；宿主不支持嵌套时则跳过 synthesizer 改为直接 Fan-Out 并发派发。文案端执行 Plain-English Standard 与反谄媚红线，禁用 seamless、robust、brilliant、perfect 等空洞修饰词，所有交互门控每次仅提 1 个单选问题且禁加 Recommended 前缀。egm-draft 起草期严禁在源码树新建或修改 .h、.cc、.py、.go 等生产代码，遇到与既有架构冲突须立即停笔澄清（Contradiction Auditing）；外链需经用户确认并落盘本地副本，Phases 1–4 约定仅写规格与报告，Stage 9 通过后 Phase 5 才按范围改源码。

## 多宿主适配与隔离实测对照

截至 2026-11-30 归档快照，主仓累计 24,225 Stars（2026-09-13 创建）。仓库坚持单份 skills/、agents/、resources/ 真源，禁止按宿主分叉提示词；多宿主验证状态差异明显：

| 宿主环境 | 清单与子代理机制 | 隔离与端到端验证状态 |
| :--- | :--- | :--- |
| Claude Code | .claude-plugin 清单；原生 Agent（支持 3 层嵌套） | 通过自动化安装与 E2E；显式配置 omitClaudeMd: true 实现基线脱敏 |
| Antigravity CLI / IDE | plugin.json；原生 invoke_subagent 支持命名人设 | CLI 通过安装与 E2E，但仍注入 AGENTS.md 与 GEMINI.md；独立 IDE 暂不支持 |
| Codex CLI 0.166.0 | .codex-plugin；通用子代理读取 agents/*.md | 通过 E2E；fork_turns 隔离父轮次但仍加载项目与用户级 AGENTS.md |
| Muse 1.4.14 | 兼容 .claude-plugin；回退通用子代理 | 2026-10-30 通过 15 评审员 E2E；只读白名单权限投影不生效 |
| omp v18.12.6 | 兼容 .claude-plugin；原生 task 支持 9 人设与嵌套 | 社区验证 7 技能与 9 人设发现正常，无自动化 E2E；skill:// 禁用相对父路径 |
| Devin CLI 3000.12.43 | 实验性工作区路由直连源码；只读子代理 | 2026-11-10 通过路由与只读隔离校验，写入全被拒绝未出终稿 |
| Claude Cowork / ChatGPT Work | 云端插件入口与内置 spawn/wait 工具 | 具备安装路径，但存在云端调用链路验证缺口（#105、#106） |

## 交叉核查与口径边界

- 本工作台核查：Issue #237 显示父会话轮次隔离与工作区指令排除属两项独立门禁，仅 Claude Code 实现 omitClaudeMd 脱敏；Dave Rensin 概念原文在 Medium 返回 403 未取回全文，且 TESTING.md 仅含 frontmatter 与链接校验，无对比单线程自审在返工率、缺陷密度或 Token 成本上的消融数据。
- 本工作台推断：Phases 1–4 写边界仅为流程约定，尚未构成代码层硬拦截，团队引入时应结合多代理调用开销，在 5 阶段全流程 egm-review 与轻量快通道 egm-lite 间划清任务门槛。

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
  > \*\*Elephant\*\* holds your project context and drafts the specification. \*\*Goldfish\*\* reviewers examine the draft and referenced source material without the earlier conversation, helping expose unstated assumptions and blind spots. — 原文提取
- EGM Architecture & System Lifecycle (docs/designs/architecture.md) · Google · [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md) · [主体档案：Google](../entities/companies/Google.md) / [主体档案：Dave Rensin](../entities/people/Dave%20Rensin.md) · [本地原件](../../../raw/b244b91d4588db4ef1c9409f4de57a8999b262525b38afc5ea92c6e55e49b3e3)
  材料版本 `digest-material-b244b91d4588db4ef1c9409f4de57a8999b262525b38afc5ea92c6e55e49b3e3@1`；获取方式 `http_full_text`。
  > The \*\*Elephant-Goldfish Model (EGM)\*\* is an implementation of Spec-Driven Development (SDD) based on \[Elephants, Goldfish, and the New Golden Age of Software Engineering\](https://medium.com/@drensin/elephants-goldfish-and-the-new-golden-age-of-software-engineering-c33641a48874). — 原文提取
  > This document specifies the overarching system architecture of EGM: its component model, its end-to-end dataflow, and its lifecycle across coding agent runtimes. — 原文提取
- egm-review SKILL.md & Shared Execution Instructions · Google · [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/skills/egm-review/SKILL.md) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/0eb421b06a5a4a3f2440e07c2d977d98a39c699790936a92d2e2f9e5922b59db)
  材料版本 `digest-material-0eb421b06a5a4a3f2440e07c2d977d98a39c699790936a92d2e2f9e5922b59db@1`；获取方式 `http_full_text`。
  > --- name: egm-review license: Apache-2.0 disable-model-invocation: true description: \>-   Orchestrates the EGM Goldfish Review Protocol. Used as part of the EGM   process to perform design document reviews. — 原文提取
  > When running in Codex or ChatGPT Work, first read \[Codex integration\](https://github.com/google/elephant-goldfish-model/blob/main/docs/codex.md). In Claude Code or Cowork, read \`\$\{CLAUDE\_PLUGIN\_ROOT\}/docs/claude.md\` first. — 原文提取
- EGM Shared Execution Instructions (resources/execution\_instructions.md) · Google · [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/resources/execution_instructions.md) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/1a776e74d18445ce340316c5bfb99f89532b08bf68d9c0a7384cf6076ee78cf1)
  材料版本 `digest-material-1a776e74d18445ce340316c5bfb99f89532b08bf68d9c0a7384cf6076ee78cf1@1`；获取方式 `http_full_text`。
  > This file holds bundled execution rules shared across multiple Elephant-Goldfish Model (EGM) skills, plus drafting-only rules used strictly by \`egm-draft\`. Only apply the sections referenced by the active skill. — 原文提取
  > Bundled personas (\`agents/\<file\>.md\`), standards (\`resources/document\_standards/\<name\>.md\`), harness guides (\`docs/\*.md\`), and this file (\`resources/execution\_instructions.md\`) sit at the plugin root, two directories above each skill's folder (\`\<plugin-root\>/skills/\<skill-name\>/\`). — 原文提取
- EGM Supported Harnesses & Isolation Limits (docs/harnesses.md) · Google · [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/318c7d9a285d7abd90f1639cb1ffebabae710977a5facc945303e5fd89734b7f)
  材料版本 `digest-material-318c7d9a285d7abd90f1639cb1ffebabae710977a5facc945303e5fd89734b7f@1`；获取方式 `http_full_text`。
  > EGM is one set of skills and personas. This repository serves as the plugin source for each supported harness. No harness gets a fork of the skill text. — 原文提取
  > Install the whole plugin. Skill-only installers that copy \`skills/\` alone break EGM, because the skills read \`agents/\` and \`resources/document\_standards/\` at run time. — 原文提取
- Elephant-Goldfish Model Official Project Site (egm.dev) · Google · [原站](https://egm.dev/) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/067a01914077e94e6a7a8934e2be170a49b43ecc4b3fedc84843a3264416d0a3)
  材料版本 `digest-material-067a01914077e94e6a7a8934e2be170a49b43ecc4b3fedc84843a3264416d0a3@2`；获取方式 `http_full_text`。
  > EGM is an open-source plugin for AI assistants. You develop a plan with an assistant that knows the background. Reviewers that do not see the conversation then read the plan and report what is missing or unclear. — 原文提取
  > Knows your goal, the background, and the whole conversation. — 原文提取

归属与范围：已穿透二次编译公众号（段燚的学习笔记，2026-11-15），直接拉取并核验 GitHub 仓库 google/elephant-goldfish-model 主分支（2026-11-30 更新，24,225 stars，Apache-2.0）之 README.md、docs/designs/architecture.md、skills/egm-review/SKILL.md、resources/execution\_instructions.md、docs/harnesses.md、TESTING.md 与项目官网 egm.dev 全文快照；补全核心维护者 Oliver Newth 与概念提出者 Dave Rensin 档案及与 Google 的隶属关系，同时显式保留 Dave Rensin Medium 原文 HTTP 403 未取回及仓库缺乏定量消融评测的证据缺口。

来源缺口：

- `unavailable`：Dave Rensin 发表于 Medium 的概念原型文章《Elephants, Goldfish, and the New Golden Age of Software Engineering》返回 HTTP 403 Forbidden，未能取回该文完整原文，仅通过仓库 README.md、docs/designs/architecture.md 引用及公开检索摘要间接印证核心理念。 [线索](https://medium.com/@drensin/elephants-goldfish-and-the-new-golden-age-of-software-engineering-c33641a48874)
- `not_disclosed`：google/elephant-goldfish-model 全仓与 TESTING.md 仅提供 frontmatter 校验、链接完整性检查与少量 Claude/Codex 隔离探针，未披露对比同上下文自审在返工率、缺陷密度或 Token 成本上的受控消融评测数据。 [线索](https://github.com/google/elephant-goldfish-model/blob/main/TESTING.md)

[返回赛道总览](../赛道总览.md#digest-214ae8fa01e165d9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
