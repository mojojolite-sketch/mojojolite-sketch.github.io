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

- 观点：同为本地多编程 Agent 管理层，T3 Code 与 Orca 押注相反未来——T3 Code 把自己削薄为确定性的事件溯源控制面（Server + Typed RPC + 隐藏 Git ref 回滚），换取极速跨端审批；Orca 收编 Chat UI、Monaco、浏览器与多代理 DAG 为全栈 ADE，但 Orchestration 仍处 Experimental 命令行阶段。
- 定义：Ping Labs 开源的多端低延迟编码代理控制面 T3 Code（MIT 源码、保留商标）与 Stably AI 推出的全栈代理开发环境 Orca，横向对照极简单代理内核 Pi 与终端守护运行时 Herdr。
- 背景与归属：全部结论直接核验自 T3 Code、Orca、Herdr（Apache 2.0）与 Pi（MIT）四方官方仓库与文档；T3 Tools 声明不转售模型 token，Stably AI 同步运营商业 Enterprise 版，两者均未披露 MAU 与中继成本。

## T3 Code 极薄控制面 vs Orca 全栈 ADE 机制拆解

T3 Code 将文件系统、Provider 进程、终端与状态收归单机 `apps/server`，Electron 桌面端、Web 与 iOS/Android 客户端通过强类型认证 RPC（`packages/contracts`）复用同一遥控边界，支持局域网、Tailscale 与 T3 Connect 跨端审批，覆盖 Claude Code、Codex、Cursor、OpenCode、Pi 等 10+ 代理及任意 ACP 代理。架构采用事务型事件溯源：`Orchestrator` 无 I/O 序列化命令，`EventSink` 在单次数据库事务内原子提交事件与持久化投影，`EffectWorker` 在提交后执行外部副作用；turn 结束后通过隐藏 Git refs 捕获快照，回滚前强制校验 Provider 会话可协同回退。Electron 主进程禁载原生模块以杜绝掉帧；权限细分 `Supervised`、`Auto-accept edits`、`Auto` 与 `Full access` 四档，低于 `Full access` 时触发本地 Git hook 每次弹窗点名脚本确认且不设「始终允许」。

Orca 则主打可逆的「结构化 Chat UI / 原生 Terminal」双向热切换（覆盖 Claude、Codex、Pi、OMP、Cursor、Antigravity、Kimi Code、Qwen Code 等 19 类代理），Composer 支持回车排队拖拽重排、`Cmd+Enter` 实时插话、`/fork` 分叉、`/btw` 旁路提问、`/plan` 规划、内联 Mermaid 渲染与 Claude/Codex 24h 用量重置自动续跑；外围直接集成 Monaco 编辑器、AI Diff 归因标注、按 worktree 隔离的内置 Browser 与 Design Mode、Linear/Jira 工单及 Android 通知。其 CLI 编排引入 `Run` 命名空间、`Task` 依赖 DAG、`Dispatch` 双重绑定、`Message` 组播（`@all`/`@idle`）与 `Decision gate`（支持 `--on` 跨机联邦派发、4 层嵌套 worker 与 1–60 分钟心跳），但文档明确标注为 Experimental 且 UI 面板暂不可用、旧版编排命令已退役。

## 四款工具对照与 Pi / Herdr 用户迁移体感

| 评估维度 | Pi (pi.dev) | Herdr (herdr.dev) | T3 Code (T3 Tools) | Orca (Stably AI) |
| --- | --- | --- | --- | --- |
| 核心抽象与执行 | 极简单代理内核（Primitives + TS 扩展） | `herdr-core` 守护真实 PTY + `OSC 7501` | 事务型事件溯源控制面 + 隐藏 Git ref | 全栈 ADE（19 类 Chat UI + IDE 外围） |
| 跨端与编排 | 无官方手机端；支持 15+ 提供商与 SDK | 手机直连 SSH/Tailscale；`hc` 互调汇报 | 原生 iOS/Android/Web 统一 RPC 审批 | Remote Server + Android；Experimental DAG |
| 定制与许可 | `/reload` 热自改；MIT 开源 | 明文配置供代理改 UI（312 布局）；Apache 2.0 | 固定高性能控制面；MIT 源码/保留商标 | 内置 Monaco/Browser/工单；开源 + 商业版 |

对已习惯 Pi（Primitives + MCP + Codemode、15+ 提供商、单文件 `/tree`）与 Herdr（`herdr-core` 保活终端、`OSC 7501` 状态上报、576 个社区 mod）的用户，切向 T3 Code 失去的是对话式魔改 UI 与原生终端自由度，换来跨端统一 RPC、四档权限护栏与可回滚检查点，迁移摩擦最小；切向 Orca 则换来结构化插话、旁路提问与 worktree 隔离浏览器调前端，但需承担显著更高的界面层级与配置复杂度。

在工程选型与长期演进层面，两者分歧本质上映射了「极薄可控基础设施」与「重集成工作台」的经典软件周期取舍：当底层编程模型迭代周期缩短至数周时，T3 Code 借由单机事件溯源与最小化客户端假设降低了协议碎片化带来的维护税；而 Orca 则押注开发者在多代理并行期更需要统一的可视化上下文容器，只是其高耦合界面也意味着随上游 CLI 与 IDE 协议演进需承担更重的适配债务。

## 交叉核查与口径边界

本工作台核查确认四款工具协议支持数、T3 Code 事件溯源约束及 Orca Orchestration 仍处 Experimental 状态均有一手文档互证；边界在于四方均未公开留存率、企业版营收与远程中继运维成本，且部分外部博客讨论缺原始链接未予采信。本工作台推断，多端轻量审批优先选 T3 Code，一体化前端/工单重度编排再评估 Orca。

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
  > It works with Claude Code, Codex, Cursor, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, and any \[ACP\](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-acp.md) agent. — 原文提取
- T3 Code Architecture & Ownership Boundaries (01\_architecture.md) · T3 Tools (Ping Labs) · [原站](https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md) · [主体档案：Ping Labs (T3 Tools)](../entities/companies/Ping%20Labs%20%28T3%20Tools%29.md) / [主体档案：T3 Code](../entities/companies/T3%20Code.md) · [本地原件](../../../raw/fa56b16fe9e5edee73896277de0ab7c603c9678cac147fc13c0ffa5dd6360846)
  材料版本 `digest-material-fa56b16fe9e5edee73896277de0ab7c603c9678cac147fc13c0ffa5dd6360846@1`；获取方式 `http_full_text`。
  > T3 Code keeps execution in the environment that owns the workspace. Web, desktop, and mobile clients control it over authenticated RPC. — 原文提取
  > - \*\*Server (\`apps/server\`).\*\* Owns provider processes, terminals, Git, checkpoints, durable state,   and project files. — 原文提取
- T3 Code Permission Modes & Remote Access Documentation · T3 Tools (Ping Labs) · [原站](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md) · [主体档案：T3 Code](../entities/companies/T3%20Code.md) · [本地原件](../../../raw/9924ed04456e50b2848319a1187c2303007e60f7cbc4ba371a4149dae89f8d60)
  材料版本 `digest-material-9924ed04456e50b2848319a1187c2303007e60f7cbc4ba371a4149dae89f8d60@1`；获取方式 `http_full_text`。
  > Permission modes control when an agent must ask for your approval before running commands or editing files. Set the mode per thread from the composer (\`mod+shift+a\` or the model picker's \*\*Permissions\*\* menu). — 原文提取
  > Configure the default for new threads in \*\*Settings → Threads → New threads → Permissions\*\* (default: \*\*Full access\*\*; projects can override). — 原文提取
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
