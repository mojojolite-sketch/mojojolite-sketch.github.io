---
title: "T3 Code vs Orca 架构路线对照：极薄事件溯源控制面 vs 全栈 ADE 工作台（附 Pi / Herdr 迁移体感）"
type: blog_digest
sector: "AI应用与开发工具"
source: "T3 Code (GitHub) · Stably AI (Orca) · Herdr · Pi"
published_at: "2026-11-19"
raw_sha256: "47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a"
material_version: "digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a@1"
origin_url: "https://github.com/pingdotgg/t3code"
trigger_source: "AI Engineer"
trigger_url: "https://mp.weixin.qq.com/s/PkM3IVtqbsTgwDajEfvUZw"
trigger_title: "T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来"
user_comments: "两个我都听过但是没用过，好奇他们的使用体感是怎样的呢？我用过herdr和pi"
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.9478
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "local_git_worktree", "system": "T3 Code (pingdotgg/t3code)", "entity": "T3 Tools (Ping Labs)", "mechanism": "围绕单一线程（thread）按需分配独立 Git worktree，服务端（apps/server）独占本地文件、终端与 checkpoint 状态，桌面/Web/移动端经类型化 RPC（packages/contracts）与 T3 Connect 或 Tailscale 远程接入", "metric_or_tradeoff": "截至 2026-11-30 GitHub 仓库达 83,899 Stars（14,734 Forks，MIT 协议）；对比本地默认关闭即停的桌面内置服务端，无人值守远程审批需单独运行 t3 up 或后台服务，且 worktree 不隔离宿主机系统凭据", "source_url": "https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md"}, {"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "T3 Code Provider Adapter & Permission Gate", "entity": "T3 Tools (Ping Labs)", "mechanism": "以 packages/provider-* 适配器将 Claude Code、Codex、Cursor、Pi 与 ACP 代理输出统一为强类型事件流，支持中途换模型、4 档权限审批与一键开 PR", "metric_or_tradeoff": "抹平跨模型 UI 割裂并把手机端审批压缩为一键确认；但原生 TUI 特性（如 Pi 的 /tree 分叉视图）会被折中为标准事件卡片", "source_url": "https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md"}]
---

<a id="digest-47159f085ea30279"></a>
# T3 Code vs Orca 架构路线对照：极薄事件溯源控制面 vs 全栈 ADE 工作台（附 Pi / Herdr 迁移体感）

2026-11-19 · T3 Code (GitHub) · Stably AI (Orca) · Herdr · Pi · 有来源缺口

[本地原件归档](../../../raw/47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a) · 固定材料版本 `digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a@1` · [一手原站](https://github.com/pingdotgg/t3code) · [触发线索（AI Engineer）](https://mp.weixin.qq.com/s/PkM3IVtqbsTgwDajEfvUZw)

> [!IMPORTANT]
> 用户关注点（TG）：两个我都听过但是没用过，好奇他们的使用体感是怎样的呢？我用过herdr和pi

## 观点
- 观点：==编程智能体工作台正分裂为单服务端事件溯源与全栈双模编排两条路线==
- 定义：本文对照 Ping Labs 开源控制面 T3 Code、Stably AI 全栈代理开发环境 Orca，以及 Pi 与 Herdr 两套极简与原生终端底座。
- 背景与归属：2026 年开发者同时驱动多个编程智能体成为常态，各项目围绕状态一致性、人机介入权与跨端续航给出截然不同的工程取舍。

## 旧范式痛点与工程基线对照
早期编程智能体多以单一命令行会话或编辑器插件形态运行，开发者同时开启三五个会话时，常遇到终端输出与文件改动脱节、断网重启后上下文丢失、多端状态无法同步以及审批权限颗粒度过粗等瓶颈。

- 桌面直连终端缺少统一状态机 → 会话回滚易与模型上下文错位 → ==T3 Code 以单服务端事务事件溯源实现 Git 快照与会话协同回滚==
- 纯聊天框与纯终端体验割裂 → 开发者难以兼顾结构化审查与底层掌控 → ==Orca 以可逆双模切换覆盖 19 类智能体并补齐多智能体编排实验能力==

从工程基线看，四套工具分别锚定不同取舍：T3 Code 将文件系统、模型接入、终端与状态全部收归单一服务端进程；Orca 在聊天界面与原生终端之间提供无损切换并内置代码编辑与浏览器检查；Pi 将单智能体内核压到极简以便热修改；Herdr 则坚守真实伪终端守护进程与纯文本配置。

## T3 Code 架构拆解与安全边界
T3 Code 将所有状态与执行逻辑收敛在 `apps/server` 单个进程中，Electron 桌面端、网页端、iOS 与 Android 客户端通过 `packages/contracts` 定义的强类型鉴权远程过程调用共享同一后端，支持局域网、Tailscale 与 T3 Connect 跨端接入，目前已接入 Claude Code、Codex、Cursor、OpenCode、Pi 等 10 余种智能体及任意遵循代理客户端协议（ACP）的智能体。

- 事务型事件溯源链路：由无外部输入输出的 `Orchestrator` 串行校验命令，经 `EventSink` 在同一数据库事务内原子写入事件与投影，再交由 `EffectWorker` 在提交后触发外部副作用，避免界面渲染与底层状态漂移。
- 协同回滚与桌面帧率保护：每轮对话结束后自动生成隐藏 Git 引用快照，执行回滚时会先校验上游模型会话是否支持同步退回；Electron 主进程明令禁止加载原生模块，防止阻塞渲染导致掉帧。
- 四级权限分级与钩子护栏：提供 `Supervised`（人工逐项监督审批）、`Auto-accept edits`、`Auto` 与 `Full access` 四档；在低于 `Full access` 的任意档位，本地 Git 钩子脚本每次触发均会单独弹窗确认，且刻意不提供“始终允许”选项。
- 开源与品牌边界：源码遵循 MIT 协议开放，项目商标与品牌标识由 Ping Labs 保留。

## Orca 全栈工作台与实验性多智能体编排
Orca 主打结构化 `Chat UI`（结构化聊天交互界面）与原生终端之间的可逆切换，目前兼容 Claude、Codex、Pi、`OMP`（开源多模型提示词代理环境）、Cursor、Antigravity、Kimi Code、Qwen Code 等 19 类智能体。

- 交互与续航优化：Composer 输入框支持消息排队与拖拽重排，`Cmd+Enter` 可在回合中途实时纠偏，内置 `/fork`、`/btw`、`/plan` 与行内 Mermaid 图表渲染，并针对 Claude 与 Codex 提供 24 小时额度重置后的自动恢复续跑。
- 全栈开发闭环：工作台原生集成 Monaco 代码编辑器、AI 改动归属差异视图、按 Git worktree 隔离的内置浏览器与 Design Mode，同时打通 Linear、Jira 工单流与 Android 端推送通知。
- 命令行多智能体编排：`Run` 命名空间统一管理会话生命周期，`Task` 有向无环图拆分依赖，`Dispatch`（任务派发调度器）执行双重绑定，`Message` 支持 `@all` 与 `@idle` 组播，`Decision gate` 配合 `--on` 参数实现跨机联邦、最多 4 层嵌套工作节点与 1 至 60 分钟心跳巡检。
- 实验状态提示：上述命令行编排能力目前明确标注为 Experimental（实验阶段），图形界面面板尚未开放，且旧版编排命令已正式下线。

## 四套编程智能体底座工程对照
除 T3 Code 与 Orca 外，极简内核 Pi（`pi.dev`）与原生终端派 Herdr（`herdr.dev`）补全了生态谱系的另外两极。Pi 仅保留基础原语，依托 TypeScript 编写的 `EXTENSION`（代码扩展插件）、模型上下文协议（MCP）与 Codemode 覆盖 15 家以上模型商，凭借 `/tree` 单文件树状会话与 `/reload` 热自改能力在交互式 `TUI`（终端文本用户界面）、Print、RPC 与 SDK 模式下运行（MIT 协议）。Herdr 以 `herdr-core` 真实伪终端守护进程配合 `OSC 7501` 状态转义序列驱动，手机端通过 `SSH`（安全外壳远程协议）或 Tailscale 接入，智能体间通过 `hc` 命令互调，纯文本配置已沉淀 312 套布局与 576 项社区改造（Apache 2.0 协议），但宿主机重启后会终止智能体且不支持自动 `Resume`（断点续跑恢复）。

| 工具 | 定位与协议 | 关键抽象与执行 | 接入生态与多端 | 状态恢复与局限 |
| --- | --- | --- | --- | --- |
| T3 Code | 开源控制面（MIT / 商标保留） | 单进程 `apps/server` + 事务事件溯源 | 10+ 智能体及 ACP；桌面/网页/iOS/Android | 隐藏 Git 引用 + 会话协同回滚；强安全审批 |
| Orca | 全栈代理开发环境 | 可逆 Chat UI / 原生终端 + Monaco + 浏览器 | 19 类智能体；Linear/Jira + Android 通知 | 24h 额度重置自动续跑；CLI 编排仍处实验期 |
| Pi | 极简单智能体内核（MIT） | Primitives + TS EXTENSION + MCP + Codemode | 15+ 模型商；TUI / Print / RPC / SDK | `/tree` 单文件 + `/reload` 热自改；偏单代理 |
| Herdr | 原生 PTY 守护底座（Apache 2.0） | `herdr-core` + `OSC 7501` + `hc` 互调 | 手机端经 SSH / Tailscale 接入；312 布局 / 576 社区改件 | 宿主机重启停止智能体，不支持自动 Resume |

## 交叉核查与口径边界
- 本工作台核查：四套工具的架构分层、协议许可、支持智能体数量及 Orca 编排实验标记均与各项目公开技术说明一致，未发现口径冲突。
- 关键披露缺口：四方均未公开活跃开发者规模、长期留存率、企业版商业化收入以及远程中继服务的单位运维成本。
- 本工作台推断：随着单机并发智能体数量上升，单纯堆砌外层壳子已难拉开代差，后续竞争将集中于跨端状态一致性、审批防误触体验与低摩擦中断续跑能力。

---

## 原文摘录与一手信源存证

> T3 Code 的思路是“你已经有了好用的 Agent，你缺的只是一块好用的屏幕”。它把精力花在把不同 Agent 的差异抹平、把界面做快、把远程体验做顺。它甚至鼓励你“如果不喜欢就 fork”，官网上的按钮直接叫“Steal our code (legally)”。
> — 原文摘录，文字段落 1；证据 `digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a-excerpt-1@2`

> Orca 的思路则是“Agent 已经是你的同事了，同事需要一整套工位”。它不满足于呈现 Agent 的输出，而是给 Agent 配上浏览器、模拟器、任务看板，甚至让 Agent 能反过来操作 Orca 本身。它押注的是这样一个未来：开发者不再是写代码的人，而是一支 Agent 舰队的指挥官
> — 原文摘录，文字段落 2；证据 `digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a-excerpt-2@2`

一手材料：

- pingdotgg/t3code GitHub Repository & README (The Open-Source Control Plane for Coding Agents) · T3 Tools (Ping Labs) · [原站](https://github.com/pingdotgg/t3code) · [主体档案：Ping Labs (T3 Tools)](../entities/companies/Ping%20Labs%20%28T3%20Tools%29.md) / [主体档案：T3 Code](../entities/companies/T3%20Code.md) · [本地原件](../../../raw/0b5c6330ecbf13341c31f0d0a95782184a758ddf96168c7868bcfa5dabc0fb5e)
  材料版本 `digest-material-0b5c6330ecbf13341c31f0d0a95782184a758ddf96168c7868bcfa5dabc0fb5e@1`；获取方式 `http_full_text`。
  > T3 Code runs the coding agents on your machine and gives them one fast interface. Start a thread at your desk, then approve the next step from your phone. — 原文提取
  > It works with Claude Code, Codex, Cursor, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, and any ACP agent. — 原文提取
- T3 Code Architecture & Ownership Boundaries (01\_architecture.md) · T3 Tools (Ping Labs) · [原站](https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md) · [主体档案：Ping Labs (T3 Tools)](../entities/companies/Ping%20Labs%20%28T3%20Tools%29.md) / [主体档案：T3 Code](../entities/companies/T3%20Code.md) · [本地原件](../../../raw/fa56b16fe9e5edee73896277de0ab7c603c9678cac147fc13c0ffa5dd6360846)
  材料版本 `digest-material-fa56b16fe9e5edee73896277de0ab7c603c9678cac147fc13c0ffa5dd6360846@1`；获取方式 `http_full_text`。
  > T3 Code keeps execution in the environment that owns the workspace. Web, desktop, and mobile clients control it over authenticated RPC. — 原文提取
  > - Server (apps/server). Owns provider processes, terminals, Git, checkpoints, durable state, and project files. — 原文提取
- T3 Code Permission Modes & Remote Access Documentation · T3 Tools (Ping Labs) · [原站](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md) · [主体档案：T3 Code](../entities/companies/T3%20Code.md) · [本地原件](../../../raw/9924ed04456e50b2848319a1187c2303007e60f7cbc4ba371a4149dae89f8d60)
  材料版本 `digest-material-9924ed04456e50b2848319a1187c2303007e60f7cbc4ba371a4149dae89f8d60@1`；获取方式 `http_full_text`。
  > Permission modes control when an agent must ask for your approval before running commands or editing files. Set the mode per thread from the composer (mod+shift+a or the model picker's Permissions menu). — 原文提取
  > Configure the default for new threads in Settings → Threads → New threads → Permissions (default: Full access; projects can override). — 原文提取
- Orca Docs: Native Chat UI, Raw CLI Switching & Multi-Agent Support · Stably AI (Orca) · [原站](https://orca.dev/docs/agents/native-chat) · [主体档案：Stably AI](../entities/companies/Stably%20AI.md) / [主体档案：Stably AI (Orca)](../entities/companies/Stably%20AI%20%28Orca%29.md) · [本地原件](../../../raw/69ccf4419359f4c65851a8c3d81d65fc6da37f6e0fff85af1f4c3dc1d5fb1bd3)
  材料版本 `digest-material-69ccf4419359f4c65851a8c3d81d65fc6da37f6e0fff85af1f4c3dc1d5fb1bd3@1`；获取方式 `http_full_text`。
  > Chat UI (native chat) — Orca Docs Orca 145k Plugins Download Search docs ⌘ K Start Here What is Orca? — 原文提取
- Orca Docs: Orchestration (Runs, Tasks, Workers & Experimental Status) · Stably AI (Orca) · [原站](https://orca.dev/docs/cli/orchestration) · [主体档案：Stably AI (Orca)](../entities/companies/Stably%20AI%20%28Orca%29.md) · [本地原件](../../../raw/8db4332c9760d5b94dd6717c2a9819c43c6969246b87f3354f19e90d371b3c5a)
  材料版本 `digest-material-8db4332c9760d5b94dd6717c2a9819c43c6969246b87f3354f19e90d371b3c5a@1`；获取方式 `http_full_text`。
  > Orchestration — Orca Docs Orca 145.1k Plugins Download Search docs ⌘ K Start Here What is Orca? — 原文提取
- Herdr Official Site: Terminal Runtime & Self-Modifiable Agent Workspace · Herdr · [原站](https://herdr.dev/) · [主体档案：Herdr](../entities/companies/Herdr.md) · [本地原件](../../../raw/0131b062c24f48242cd63bb71f6a6f48b2fe847ee379c3121926851c7d330e6a)
  材料版本 `digest-material-0131b062c24f48242cd63bb71f6a6f48b2fe847ee379c3121926851c7d330e6a@1`；获取方式 `http_full_text`。
  > Herdr: no two look alike No two Herdrs look alike. Herdr is an app for running coding agents that you shape by asking. Every window here is Herdr. Someone imagined it, their agent built it, and they shared it. — 原文提取
- Pi Official Site: Minimal Coding Agent Harness (Earendil Inc. / Mario Zechner) · Earendil Inc. (Pi) · [原站](https://pi.dev/) · [主体档案：Pi (Earendil Inc.)](../entities/companies/Pi%20%28Earendil%20Inc.%29.md) · [本地原件](../../../raw/49b36d3ef9e72281da3d5f485e8cdd616c8dac9a44f5e36901d0c25128e4b8a7)
  材料版本 `digest-material-49b36d3ef9e72281da3d5f485e8cdd616c8dac9a44f5e36901d0c25128e4b8a7@1`；获取方式 `http_full_text`。
  > Pi People of Pi: We've shipped Pi 1.0 with Pi Durable . Go make them yours. There are many agent harnesses but this one is yours Pi is a minimal agent harness. Adapt Pi to your workflows, not the other way around. — 原文提取

归属与范围：已穿透核验 pingdotgg/t3code GitHub 仓库（README、01\_architecture.md、permission-modes.md、remote-access.md 及 t3.codes 官网）、stablyai/orca GitHub 仓库与 orca.dev 官方文档（native-chat、cli/orchestration），并对照 herdr.dev（herdrdev/herdr）与 pi.dev 一手文档补充交互体感与生态定位核查。

来源缺口：

- `unavailable`：二手参考资料提及的 DEV Community《Orca: The Agent Development Environment for Running AI Coding Agents in Parallel》及 Flavio Copes 原文链接未在微信原件中附带完整 URL，本工作台直接以 GitHub 官方仓库与官网一手文档替代核查。 [线索](https://github.com/pingdotgg/t3code)
- `not_disclosed`：T3 Tools（T3 Code）与 Stably AI（Orca）均未公开披露真实月活留存（MAU/DAU）、企业版商业收入或 Orca Cloud / T3 Connect 中继服务的带宽运维成本。 [线索](https://t3.codes)

[返回赛道总览](../赛道总览.md#digest-47159f085ea30279) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
