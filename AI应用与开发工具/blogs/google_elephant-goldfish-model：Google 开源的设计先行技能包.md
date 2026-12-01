---
title: "google/elephant-goldfish-model：Google 开源的设计先行技能包"
type: blog_digest
sector: "AI应用与开发工具"
source: "Google (GitHub: google/elephant-goldfish-model · egm.dev)"
published_at: "2026-11-15"
raw_sha256: "214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b"
material_version: "digest-material-214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b@1"
origin_url: "https://github.com/google/elephant-goldfish-model"
trigger_source: "段燚的学习笔记"
trigger_url: "https://mp.weixin.qq.com/s/FFmKGp08oPyp4WCleE7lHQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.9773
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "Elephant 主会话持完整上下文起草规格，Goldfish 子智能体仅读文档与引用源码、屏蔽历史对话；无子智能体能力时直接停机报错不降级。", "metric_or_tradeoff": "需多轮子会话 Token 开销；Codex CLI 0.166.0 与 Antigravity CLI 仍注入 AGENTS.md/GEMINI.md（#237），仅 Claude 设 omitClaudeMd 隔离。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md"}, {"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "Phases 1-4 仅写 concepts_brief.md、design_draft.md、评审报告与 docs/designs/ 规格，不改生产代码；synthesizer 编排 10 类只读审查人格并由人拍板。", "metric_or_tradeoff": "按节停顿与 Artifact-First 防止上下文污染，但不适用单行配置调整或明确小 bug 修复。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "egm-review 五阶段流水线（Zoom Out/Comprehension/Design Critique/Zoom Out/Implementation Readiness）叠加 10 条反谄媚规则与 drift-report。", "metric_or_tradeoff": "8 套技能配 TEST.md 与 test_scenarios.yaml，但单测仅查结构链接，尚无返工率下降定量基准。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/skills/egm-review/SKILL.md"}]
---

<a id="digest-214ae8fa01e165d9"></a>
# google/elephant-goldfish-model：Google 开源的设计先行技能包

2026-11-15 · Google (GitHub: google/elephant-goldfish-model · egm.dev) · 有来源缺口

[本地原件归档](../../../raw/214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b) · 固定材料版本 `digest-material-214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b@1` · [一手原站](https://github.com/google/elephant-goldfish-model) · [触发线索（段燚的学习笔记）](https://mp.weixin.qq.com/s/FFmKGp08oPyp4WCleE7lHQ)

## 深度拆解与复核

### 场景与利益披露

原文系微信公众号「段燚的学习笔记」（2026-11-15）对开源项目 [google/elephant-goldfish-model](https://github.com/google/elephant-goldfish-model)（简称 EGM）的二次编译与使用导读，未发现商业推广绑定，但存在若干版本演化后的数量口径偏差与隔离边界过度简化。本工作台穿透至 GitHub 主仓库（创建于 2026-09-13、最新提交于 2026-11-30、Apache-2.0 协议、24,225 stars）及官网 [egm.dev](https://egm.dev/)，核心源码表明 EGM 由 Google 工程师团队（架构文档 [architecture.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md) 署名 Jim Quinn、Elise Ewing 与 Dave Rensin，仓库头号贡献者为 Google AI Product Lead Oliver Newth，累计 132 commits）基于 Dave Rensin 论文《Elephants, Goldfish, and the New Golden Age of Software Engineering》构建，且仓库明确声明并非 Google 官方支持产品。

### 一、业务切口与核心机制

EGM 切中长对话编码智能体的四类结构性失效：上下文污染导致的幻觉级联（Hallucination Cascades）、跳过架构约束直接写代码的过早实现（Weeds Syndrome）、大段草稿塞满聊天窗造成的上下文退化（Chat Dump Fatigue）以及规格与源码脱节的文档漂移（Documentation Drift）。

1. 角色分离与信息不对称：Elephant（大象）掌握项目历史、需求与此前全部决策，负责在 `concepts_brief.md` 与 `design_draft.md` 阶段通过 `/egm-brainstorm`、`/egm-draft` 逐节探索边界（按节停顿等待 Human 确认），最终沉淀至 `docs/designs/`；Goldfish（金鱼）作为临时拉起的独立子智能体，被刻意剥夺此前对话上下文，仅读取待审规格及其引用的源码，以零包袱视角暴露未言明假设与实现风险；Human 保留全部架构取舍与批准权。
2. Fail-Closed 停机门禁：据 [egm-review SKILL.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/skills/egm-review/SKILL.md) 与 [execution_instructions.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/resources/execution_instructions.md)，若宿主工具（harness）不支持嵌套子智能体，可由主会话直接派发扁平子任务替代 `egm-synthesizer`；但若完全没有子智能体创建能力（如独立版 Antigravity IDE），系统必须停机并向用户报错提示「同上下文审阅不是 Goldfish review」，禁止静默降级为同会话自审。
3. 五阶段评审流水线与反谄媚约束：评审按 Initial Zoom Out Review（第 5 步，查 YAGNI 与复用意图）→ Comprehension Review（第 6 步，不加载外部背景，强制逐段复述以检验新人可读性）→ Design Critique（第 7 步，系统瓶颈与故障模式）→ Intermediate Zoom Out Review（第 8 步，审计前两步改写是否引入新复杂度）→ Implementation Readiness（第 9 步，核对文件路径、接口与测试覆盖）串行推进。执行约束内置 Artifact-First（STRICTLY FORBIDDEN 在聊天窗倾倒大方案，You MUST 先落盘再给路径）、Plain-English Standard、Default to Stress-Testing、Critique First、No Glazing、Banned Adjectives（禁用 brilliant、great、smart、correct、perfect、excellent、spot-on 等词）、Reject Echo-Chamber Framing、Generate Counter-Arguments 与 Earn Your Agreement。
4. 活文档闭环与技能测试夹具：`egm-bootstrap` 为存量代码库自底向上生成文档，`egm-drift-report` 周期性比对已入库规格与现行源码；同时仓库的 8 个技能（`egm-brainstorm`、`egm-draft`、`egm-review`、`egm-review-loop`、`egm-resolve`、`egm-bootstrap`、`egm-lite`、`egm-drift-report`）各自带 `SKILL.md`、`TEST.md` 与 `test_scenarios.yaml`，把提示词变更纳入回归测试。

### 二、一手源码核查、口径纠偏与工程边界

- ✅ 核查（授权、团队归属与 Fail-Closed 规则）：仓库采用 Apache-2.0 开源协议并附带官方免责声明；README.md 确以 webhook 投递失败与幂等重试作为快速上手示例，并明确列出 `agy CLI 1.4.10` 与 `1.4.8` 对 `/egm:` 命令前缀补全的行为差异（对应 Issue #220 与 #196）。
- ⚠️ 口径纠偏（公众号数量口径滞后于 2026-11-30 主仓结构）：公众号称 `agents/` 有 9 个角色、全仓 16 个技能文档、4 份分发物（含 `distributions/claude`）。本工作台核查 2026-11-30 最新目录树发现：`agents/` 实为 10 个角色文件（在公众号列举的 9 个角色之外新增 `inventive_catalyst.md`）；`skills/` 统一为单源 8 套技能（无 16 份冗余拷贝）；分发清单已重组为 `.agents/`、`.claude-plugin/`、`.codex-plugin/`、`.cursor-plugin/`、`com.github.copilot/` 共 5 套根级适配配置，[harnesses.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md) 进一步列明对 Antigravity CLI / Antigravity App / Antigravity for IDEs、Claude Code、Claude Cowork、Codex CLI / Desktop、ChatGPT Work、omp 与 Muse 的接入及限制。
- ⚠️ 口径纠偏（所谓「完全零上下文隔离」存在宿主机指令泄漏边界）：本工作台核查 [harnesses.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md)（Issue #237）显示，==Goldfish 隔离在多数宿主中仅保证「父会话对话轮次隔离（parent-turn isolation）」，并未实现「宿主机指令文件隔离（host-instruction exclusion）」==：Codex CLI 0.166.0 即便设置 `fork_turns: "none"`，以及 Antigravity CLI 派发子智能体时，仍会把项目或用户级 `AGENTS.md` 与 `GEMINI.md` 注入评审上下文；当前仅有 Claude 适配器通过 `omitClaudeMd: true` 并配合 [TESTING.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/TESTING.md) 中的 `EGM_CLAUDE_LIVE=1` 探针验证了指令文件排除。
- ❌ 证据缺口（灵感原文 403 与定量消融空白）：Dave Rensin 发表于 Medium 的原文章节返回 HTTP 403 未取回全文；且仓库虽宣称避免 Weeds Syndrome 与返工，但 `TESTING.md` 的离线单测仅验证 frontmatter、链接完整性与清单一致性，全仓未提供对比直接编码或同会话自审在缺陷率、返工次数与额外子会话 Token 开销上的受控定量评测。此外，公众号将 EGM 与本地多智能体编排工具 `Orkas` 并列比较属编者延伸观点，仓库自身未作对照测试。

### 三、赛道横向对比（ResearchWorkbench 既有研究坐标）

![机制横向对比：Google EGM (elephant-goldfish-mod… vs Philipp Schmid Gemini 4 Neon 实践 vs 单线程写手…](assets/auto_214ae8fa_matrix.svg)

| 维度 | Google EGM (elephant-goldfish-model) | Philipp Schmid Gemini 4 Neon 实践 | 单线程写手 + 外挂审查 (T3 Code / Orca 类范式) |
| :--- | :--- | :--- | :--- |
| 防退化核心机制 | Elephant 起草与 Goldfish 零对话历史子智能体隔离评审，配合 Artifact-First 落盘 | 删除冲突旧规则、阶段末手动交接文档并新开会话 | 本地 Git Worktree / 单一主写手线程控制写入冲突 |
| 多 Agent 拓扑 | 单线写入规格（Phases 1-4 不改源码）+ 10 人格只读扇出审阅 | 单会话长程推进 + 人工触发 Compaction / 重开 | 并行隔离工作树并发编码或统一 CLI 路由调度 |
| 门禁与可验证性 | 无子智能体即停机报错 + 10 条可匹配反谄媚禁用词 + drift-report | 依赖工程师手动维护交接清单，无程序化阻断门禁 | 依赖确定性 CI 单测与沙盒回滚门禁 |
| 本工作台推断适用区 | ==高决策密度、跨模块耦合或多人交接的系统设计前期== | 长程单人探索与现有代码库增量迭代 | 高并发独立任务吞吐与多模型并行试错 |

本工作台推断：==EGM 的真正工程护城河并非五段式提示词本身，而是把「上下文隔离」与「失败即停机（Fail-Closed）」编码为技能调度层硬前提==；但对于已经习惯在单一对话内高频小步重构的开发者，强制经由 `concepts_brief.md` → `design_draft.md` → 五轮子智能体扇出的延迟与 Token 乘数会显著抬高摩擦成本，其净收益高度取决于任务是否真实存在高昂的返工代价。

### 观点与可反驳条件

- ==观点==：==EGM 代表 AI 编码工具从「同上下文提示词调优」转向「基于上下文不对称与 Fail-Closed 门禁的工程化工作流」，但其隔离有效性仍受制于编码宿主是否支持剥离全局指令文件（如 `omitClaudeMd: true`），且在缺乏返工率定量基准前仅宜作为高风险设计任务的按需前道工序。==
- ==推翻条件==：
  1. 若截至 2027-06-30，Antigravity、Codex、Claude Code 等主流编码宿主将「跨阶段隔离审阅与宿主机指令屏蔽」直接内化为默认运行时原语且 `google/elephant-goldfish-model` 连续 90 天无实质功能提交（或社区活跃度显著萎缩），则外部插件形态的 EGM 技能包将失去独立存在壁垒。
  2. 若 2027-06-30 前有独立可控对照实验（>= 30 个中等以上工程任务）证明，具备新一代长上下文与内置推理验证的单体模型在同上下文多轮自审下的架构返工率与缺陷率已持平甚至优于 EGM 五阶段 Goldfish 扇出，则「必须物理剥夺历史上下文才能实现独立评审」的核心假设将被证伪。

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
