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
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "Elephant 主会话持完整上下文起草规格，Goldfish 子智能体仅读文档与引用源码、屏蔽历史对话；无子智能体能力时直接停机报错不降级。", "metric_or_tradeoff": "需多轮子会话 Token 开销；Codex CLI 0.166.0 与 Antigravity CLI 仍注入 AGENTS.md/GEMINI.md（#237），仅 Claude 设 omitClaudeMd 隔离。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md"}, {"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "Phases 1-4 仅写 concepts_brief.md、design_draft.md、评审报告与 docs/designs/ 规格，不改生产代码；synthesizer 编排 10 类只读审查人格并由人拍板。", "metric_or_tradeoff": "按节停顿与 Artifact-First 防止上下文污染，但不适用单行配置调整或明确小 bug 修复。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Elephant-Goldfish Model (EGM)", "entity": "Google", "mechanism": "egm-review 五阶段流水线（Zoom Out/Comprehension/Design Critique/Zoom Out/Implementation Readiness）叠加 10 条反谄媚规则与 drift-report。", "metric_or_tradeoff": "8 套技能配 TEST.md 与 test_scenarios.yaml，但单测仅查结构链接，尚无返工率下降定量基准。", "source_url": "https://raw.githubusercontent.com/google/elephant-goldfish-model/main/skills/egm-review/SKILL.md"}]
---

<a id="digest-214ae8fa01e165d9"></a>
# google/elephant-goldfish-model：Google 开源的设计先行技能包

2026-11-15 · Google (GitHub: google/elephant-goldfish-model · egm.dev) · 有来源缺口

[本地原件归档](../../../raw/214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b) · 固定材料版本 `digest-material-214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b@1` · [一手原站](https://github.com/google/elephant-goldfish-model) · [触发线索（段燚的学习笔记）](https://mp.weixin.qq.com/s/FFmKGp08oPyp4WCleE7lHQ)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==google/elephant-goldfish-model（EGM）是什么（核心定义）==：Google 开源的 Spec-Driven Development（SDD，规格驱动开发）多宿主 AI 编程与文档评审插件（[GitHub 主仓库](https://github.com/google/elephant-goldfish-model)），将负责探索与起草的高上下文“Elephant（大象）”代理和零对话历史隔离评审的“Goldfish（金鱼）”子代理拆分为独立上下文角色，在编码前通过 5 阶段结构化审查暴露隐含假设、上下文污染与过早实现风险。
- 背景与归属：仓库托管于 Google GitHub 组织下（官网 [egm.dev](https://egm.dev/)，采用 Apache-2.0 协议），架构设计文档 [architecture.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md) 署名为 Jim Quinn（`@quinnjim`）、Elise Ewing（`@eewing314`）与 Google 的 Dave Rensin（`@drensin`），主仓库代码贡献以 `n3wth`（132 commits，其余贡献者包括 `dependabot[bot]` 12 commits、`briansuchy` 8 commits、`atrearyan` 6 commits、`YashDayani` 5 commits、`jpettitt` 5 commits、`mohabfekry` 5 commits、`njeunje` 4 commits）为主；方法论源自 Dave Rensin 2026 年提出的概念原型。
- 核心实证与边界：截至 2026-11-30 归档快照，主仓库累计 24,225 Stars（创建于 2026-09-13）；[harnesses.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md) 披露 Antigravity CLI、Claude Code 与 Codex 已通过自动化安装与端到端工作流测试，Muse 1.4.14 于 2026-10-30 通过含 15 个零上下文评审员的端到端测试（仅通用子代理回退模式），Devin CLI 3000.12.43 于 2026-11-10 通过路由、人工暂停与只读隔离校验（写入被拒绝故未生成终稿）。已知证据边界包括两项：其一，Dave Rensin 发表于 Medium 的概念原文 [Elephants, Goldfish, and the New Golden Age of Software Engineering](https://medium.com/@drensin/elephants-goldfish-and-the-new-golden-age-of-software-engineering-c33641a48874) 返回 HTTP 403 Forbidden，未能取回全文；其二，[TESTING.md](https://github.com/google/elephant-goldfish-model/blob/main/TESTING.md) 与全仓仅含 frontmatter 校验、链接完整性检查与少量隔离探针，未提供对比单线程自审在返工率、缺陷密度或 Token 消耗上的受控消融实验数据。

> 口径与利益披露：上述材料均出自 Google GitHub 开源仓库源码文档与项目官网 [egm.dev](https://egm.dev/)（页脚标注 Copyright 2026 Google LLC 与 Apache-2.0 协议）。仓库首页与官网均明确声明“This is not an officially supported Google product”，属于内部工程实践的开源工具包发布，未附带第三方商业赞助或付费基准评测报告。

<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_214ae8fa_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

针对对话式 AI 编码中常见的 4 类失效模式——幻觉级联与上下文污染（Hallucination Cascades & Context Pollution）、过早实现（Premature Implementation，文档称为 Weeds Syndrome）、聊天窗口长文倾倒疲劳（Chat Dump Fatigue）与文档漂移（Documentation Drift），EGM 在 [architecture.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md) 中设计了由 4 个解耦子系统构成的框架，并由人类 Software Engineer 在关键检查点保留决策所有权（Human Ownership）：

1. 角色分工与 4 层插件架构：
   - Skills Layer（`skills/`）提供 8 个独立技能：`egm-brainstorm`（以 7 视角“shootdown”质疑探索概念并产出 `concepts_brief.md`）、`egm-draft`（逐节编译设计稿 `design_draft.md` 与 `docs/designs/FEATURE.md`）、`egm-review`（5 阶段评审编排）、`egm-review-loop`（并发调度评审子代理，亦适用于非代码类方案文档）、`egm-resolve`（汇总争议并落盘修订）、`egm-bootstrap`（自底向上生成或更新代码库文档）、`egm-lite`（小步迭代、重构与缺陷修复快通道）以及 `egm-drift-report`（比对已签入 `docs/`、READMEs 与当前源代码的偏差）。
   - Personas Layer（`agents/`）与 Document Standards（`resources/document_standards/`）将评审人设（`egm-comprehension`、Design Critic `egm-design`、Implementation Readiness `egm-implementation-readiness`、Codebase Auditor `egm-codebase-details`、Structural Validator `egm-structural`、Style Editor `egm-style`、Inventive Catalyst `egm-inventive-catalyst`、Zoom Out `egm-zoom-out` 及聚合器 Synthesizer `egm-synthesizer`）与版本化评分标准（`zoom-out-standard.md`、`feature-spec-standard.md`、`implementation-readiness-standard.md`）解耦。
   - Living Documentation（`docs/`）将已通过 Pull Request（VCS）评审的规格文件直接签入 `docs/designs/`，作为后续实现代理（Coder / Implementation Agent）的唯一事实基线。

2. 5 阶段生命周期与语义边界切分（[egm-review SKILL.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/skills/egm-review/SKILL.md)）：
   - 语义切分发现（Semantic Boundary Discovery）：在进入评审前，扫描设计稿中的 `## Detailed Implementation Plan`（或同义标题），将文档拆分为高层架构区 `FeatureRange`（第 1 行至切分前）与详细实施计划区 `DetailedRange`（切分处至文末）；用户也可在 `interactive`、`uninterrupted`、`feature_spec`（跳过 Step 3 并在 Stage 8 后结束）与 `implementation`（直跳 Stage 9）模式间切换。
   - 5 步 Goldfish 隔离评审流水线（Steps 5–9）：Stage 5（Initial Zoom Out Review）调度 `egm-zoom-out` 与 `egm-inventive-catalyst` 审查简洁性、YAGNI 原则与现有组件复用并输出 `zoom_out_report.md`；Stage 6（Comprehension Test）直接派生 `egm-comprehension` 审读 `FeatureRange` 与 `DetailedRange`，强制剥离 `GoldfishContext` 基准阅读列表与评分标准（明确禁用要求代码细节的 `re-implementation-standard.md`，且绕过会丢弃两段逐字复述标题的 `egm-synthesizer`），专测文档自包含度并写入 `comprehension_report.md`；Stage 7（Critic Review）基于 `FeatureRange` 与 `GoldfishContext` 运行 `egm-review-loop`（涵括 `egm-design`、`egm-structural`、`egm-style`），输出 `critic_report.md`；Stage 8（Intermediate Zoom Out）携 `zoom_out_report.md` 复核前两步新增内容；Stage 9（Implementation Readiness Test）针对 `DetailedRange` 核验文件路径、函数签名与测试用例，生成 `implementation_readiness_report.md`。在 `uninterrupted` 模式下，全部结论按 🔴 Blocker、🟡 Major、🟢 Nit 归并并附带 Traceability Matrix 写入 `consolidated_review_report.md`；每轮手动修改或 `/egm-resolve` 修复（分类为 `PROPOSE FIX`、`CONTEST`、`ESCALATE`、`DECLINE` 并写入 `goldfish_review_report.md`）每阶段最多复审 1 次。
   - 基线外链处理与阶段写边界：工作区内部相对链接自动加入 `GoldfishContext`，外部 URL 须经用户确认并将原始网页落盘为本地副本以兼容无法联网的子代理；Phases 1–4 约定仅写入规格文档、评审报告与可选 `SITEMAP.md`，直到 Stage 9 通过后 Phase 5 才按 `Target Scope & File Boundary` 修改源码（该写边界属流程约定，无代码层强制拦截）。

3. 跨技能硬约束（[execution_instructions.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/resources/execution_instructions.md)）：
   - Artifact-First UX 与 Chat Dump Prohibition：禁止在主聊天流倾倒长篇草案或评审日志，所有长产物必须直接写入工作目录或侧边栏 Artifact（在 Antigravity 中配合 `RequestFeedback: true` 与 Turn-Yielding Checkpoints；可通过 `EGM artifact directory: .dev/docs` 自定义相对路径）。
   - 零上下文与停机底线：若当前宿主环境无独立子代理工具（Antigravity 为 `invoke_subagent`、Claude Code 为 `Agent`、Codex 为 `spawn_agent`、omp 为 `task`），`egm-brainstorm`、`egm-review` 与 `egm-review-loop` 必须直接中止并提示无法完成 Goldfish 隔离评审，禁止在同线程内自审凑数；若宿主不支持子代理嵌套，则跳过 `egm-synthesizer` 改为直接并发派发（Fan-Out）。
   - Plain-English Standard 与反谄媚（Adversarial Rigor）：禁用空洞修饰词（如 *seamless*、*robust*、*blazingly fast*）与捧场词（`brilliant`、`great`、`smart`、`correct`、`perfect`、`excellent`、`spot-on`）及礼貌性致歉，要求先列出缺失、风险与最强反方论点；所有交互门控每次仅提 1 个单选问题（`is_multi_select: false`），禁止加 `(Recommended)` 前缀。
   - `egm-draft` 起草期专属红线：严禁在源码树新建或修改 `.h`、`.cc`、`.py`、`.go` 等生产代码（临时示例仅限源码树外 scratchpad），每步必须达成 Explicit Consensus Gates 且每次只问 1 个问题，发现需求与既有架构矛盾时须立即停止写文件并先请求澄清（Contradiction Auditing）。

4. 多宿主适配与隔离实测边界（[docs/harnesses.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md)）：
   - 仓库坚持单份 `skills/`、`agents/`、`resources/` 真源，禁止按宿主分叉提示词文本；仅安装 `skills/` 会因运行时缺失 `agents/` 与评分标准而报错。
   - 关键隔离差异（Issue #237）：父会话轮次隔离与宿主指令文件排除属于两项独立验证。Claude Code 适配器（`.claude-plugin/agents/`）显式设置了 `omitClaudeMd: true`；而 Codex CLI 0.166.0 即使配置 `fork_context: false` 与 `fork_turns: "none"`，实测仍向评审子代理注入项目与用户级 `AGENTS.md`，Antigravity CLI 亦报告将项目 `AGENTS.md` 与 `GEMINI.md` 带入评审上下文（仅验证了父对话轮次未泄漏，未验证宿主指令文件隔离）。

### 横向对比

以下基于 [docs/harnesses.md](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/harnesses.md) 整理 EGM 在各宿主环境中的清单配置、子代理映射与隔离验证状态：

| 宿主环境 (Harness) | 插件清单与安装入口 | 子代理机制与回退策略 | 隔离与端到端验证状态 |
| :--- | :--- | :--- | :--- |
| Claude Code | `.claude-plugin/plugin.json` / `marketplace.json` | 原生 `Agent` 工具（默认支持最多 3 层嵌套） | 已通过自动化安装与 E2E 测试；适配器设置 `omitClaudeMd: true` |
| Antigravity CLI / App / IDEs | `plugin.json`（`~/.gemini/config/plugins/egm/`） | 原生 `invoke_subagent`，支持命名人设与嵌套 | Antigravity CLI 通过安装与 E2E 测试；`AGENTS.md`/`GEMINI.md` 会进入子代理；独立版 Antigravity IDE 因无 `invoke_subagent` 暂不支持 |
| Codex CLI / Desktop | `.codex-plugin/plugin.json` 与 `.agents/plugins/marketplace.json` | 无命名人设注册，通用子代理先读 `agents/<file>.md` | Codex CLI 0.166.0 通过 E2E；`fork_turns: "none"` 隔离父轮次但仍加载 `AGENTS.md`；Desktop 版仅桌面端可用 |
| Muse (1.4.14) | 兼容 `.claude-plugin/plugin.json`（需本地路径安装） | 1.4.14 拒绝命名 `egm/egm-*` 派生，回退通用子代理 | 2026-10-30 通过含 15 个评审员的 E2E；工具权限投影不受支持（只读白名单不生效） |
| omp (v18.12.6) | 兼容 `.claude-plugin/`，命令 `/skill:egm-<command>` | 原生 `task` 工具，支持 9 个人设子代理与嵌套 | 社区验证 7 技能与 9 人设发现正常，暂无自动化 E2E；`skill://` 禁止 `..` 访问父目录（#455），需解析物理绝对路径 |
| Devin CLI / Windsurf (Devin Desktop) | 实验性工作区路由规则直连共享源码 | 宿主只读子代理配置 | Devin CLI 3000.12.43（2026-11-10）通过路由与只读隔离校验，但写文件全被拒绝未出终稿；Devin Desktop IDE 未测试 |
| Claude Cowork / ChatGPT Work | `claude.ai/plugins` 或 `.agents/plugins`（`@egm`） | 宿主内置或 Work 会话暴露的 spawn/wait 工具 | 具备安装路径，但存在云端调用链路验证缺口（#105、#106） |

### 核心观点

- ==观点==：本工作台推断，EGM 的核心工程价值在于用纯 Markdown 技能与人设契约替代隐式提示词，将“高上下文起草（Elephant）”与“零对话历史对抗审查（Goldfish）”固化为可跨 Agent 宿主复用的开发门禁；但该隔离范式的实际收益仍受限于两条现实约束：其一，多数 CLI 宿主（如 Codex CLI 0.166.0 与 Antigravity CLI）虽能隔离父对话轮次，却仍会把 `AGENTS.md` 或 `GEMINI.md` 等工作区指令注入评审子代理，仅 Claude Code 通过 `omitClaudeMd: true` 实现了更彻底的基线脱敏；其二，全仓尚未给出对比单线程自审在返工率、缺陷密度或 Token 成本上的受控消融评测，团队引入时应结合自身多代理调用开销评估 `egm-review` 全流程（5 阶段）与 `egm-lite` 的适用边界。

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
