---
title: "T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来"
type: blog_digest
sector: "AI应用与开发工具"
source: "T3 Code (GitHub) · Stably AI (Orca) · Herdr · Pi"
published_at: "2026-11-19"
raw_sha256: "47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a"
material_version: "digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a@1"
origin_url: "https://github.com/pingdotgg/t3code"
trigger_source: "AI Engineer"
trigger_url: "https://mp.weixin.qq.com/s/PkM3IVtqbsTgwDajEfvUZw"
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
# T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来

2026-11-19 · T3 Code (GitHub) · Stably AI (Orca) · Herdr · Pi · 有来源缺口

[本地原件归档](../../../raw/47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a) · 固定材料版本 `digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a@1` · [一手原站](https://github.com/pingdotgg/t3code) · [触发线索（AI Engineer）](https://mp.weixin.qq.com/s/PkM3IVtqbsTgwDajEfvUZw)

> [!IMPORTANT]
> 用户关注点（TG）：两个我都听过但是没用过，好奇他们的使用体感是怎样的呢？我用过herdr和pi

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==T3 Code 与 Orca 是什么（核心定义）==：两者均定位为运行在本地或受控远程主机上的多编码代理（Coding Agents）管理层，其中 [T3 Code](https://github.com/pingdotgg/t3code) 是专注“单服务端 + 多客户端（Desktop / Web / iOS / Android）”的低延迟开源控制面（Open-Source Control Plane），通过 Git worktree 与统一权限模型驱动用户已有代理订阅；[Orca](https://orca.dev/docs/agents/native-chat) 是试图整合结构化 Chat UI、原生 CLI 终端、Monaco 编辑器、内置浏览器与任务编排的“代理开发环境”（ADE, Agent Development Environment）。两者在多代理调度链路中均把 [Pi](https://pi.dev/) 作为底层编码代理接入，并与 [Herdr](https://herdr.dev/) 所代表的轻量级终端守护进程路线形成直接对照。
- 背景与归属：T3 Code 由 Ping Labs 旗下实体 T3 Tools, Inc. 开发并开源（源代码采用 MIT 协议，但 T3 Code 名称、标识与图标由 TRADEMARK.md 保留商标权），README 明确声明不转售模型 token、不向开发者兜售订阅。Orca 由位于旧金山、获 Y Combinator 投资的 Stably AI 推出，桌面端（macOS / Windows / Linux）免费开源，同时配套 Plugins 生态、Enterprise 企业版及 Android 移动端。对照对象 Herdr 采用 Apache 2.0 协议开源（含 herdr-app、herdr-core 与 Herdr TUI）；Pi 由 Earendil Inc. 与 Mario Zechner 等贡献者以 MIT 协议开源（pi.dev 域名由 exe.dev 捐赠）。
- 核心实证与边界：一手官方仓库与文档核实了四款工具的协议范围与功能覆盖边界——T3 Code 原生适配 10 个明确列名的编码代理及任意 ACP（Agent Client Protocol）代理，内置 4 档权限模式与桌面端原生模块进程隔离；Orca 的结构化 Chat UI 覆盖 19 类代理（含 Claude Code、Codex、Pi、OMP、Cursor CLI、Antigravity 等），CLI 编排支持嵌套子 worker（Nested worker depth 默认 4 层）与 1 至 60 分钟心跳（默认 5 分钟），但 `Orchestration` 面板与开关文档明确标注处于 Experimental 实验状态且 UI 面板暂不可用，旧版 `orca orchestration run`、`run-stop`、`coordinator-start` 与 `coordinator-stop` 命令已退役无实际效果；Herdr 官网展示画廊已收录 312 个布局与 576 个 mod（来自 533 位用户）；Pi 已发布 Pi 1.0 与 Pi Durable，支持 15 家以上模型提供商与 4 种运行模式。信息披露边界：T3 Tools 与 Stably AI 均未公开月活留存（MAU / DAU）、企业版商业收入或 T3 Connect / 远程中继的带宽运维成本；此外，部分外部讨论中提及的 DEV Community 与 Flavio Copes 博文未附带完整原始链接，本分析全部直接基于上述四方 GitHub 与官网一手文档。

> 口径与利益披露：T3 Code（Ping Labs / T3 Tools）、Orca（Stably AI）、Herdr 与 Pi 的功能描述及设计主张均来自各自官方开源仓库与产品文档。Ping Labs 强调非 token 转售立场但严格保留商业商标权；Stably AI 作为 Y Combinator 支持的商业公司，在开源 ADE 文档外同步运营 Plugins 与 Enterprise 产品线，对其“100 % 开箱即用”体验与多代理编排成熟度的陈述需结合 Experimental 标注审慎评估。

<!-- primary-visual-gallery:begin -->
![原站图表 · Herdr on an unfolded Android foldable: the sidebar and a Claude Code terminal side by si…](assets/auto_web_47159f08_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. T3 Code：事件溯源控制面与极速跨端遥控

从 [T3 Code README](https://github.com/pingdotgg/t3code) 与 [架构规范（01_architecture.md）](https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md) 看，T3 Code 的工程重心在于保持单机执行主权的同时，把所有桌面、Web（[app.t3.codes](https://app.t3.codes)）与手机客户端（iOS App Store / Android Google Play）收敛为同一套基于强类型契约（`packages/contracts`）的远程遥控器：

- 执行与状态归属边界：工作区文件系统、Provider 进程、终端、Git 与持久化状态全部由 `apps/server` 持有；桌面 Electron 应用内置该服务端，但渲染层与独立 Web/移动端遵循完全相同的认证 RPC 边界（socket 建立连接不代表自动授权所有方法）。`packages/client-runtime` 在各端复用重连与多环境状态逻辑；环境默认配置与项目覆盖留在服务端，客户端不跨环境静默回退。
- 事务型事件溯源与检查点（Checkpoint）：`Orchestrator` 在无 I/O 状态下序列化命令并决策事件，`EventSink` 在单次数据库事务内原子提交事件、持久化投影（persisted projections）、命令回执与 outbox 副作用，再由 `EffectWorker` 在事务提交后执行外部副作用并将结果作为新命令回传（丢失进程关联的副作用在恢复时直接退役而非盲目重放）。因事件日志仅保留有界重放窗口（bounded replay window），投影不能从头全量重建，版本升级必须保证历史存储事件仍可解码。每次 turn 结束与 checkpoint 捕获被拆分为独立里程碑：turn 结束后运行态先置为 `completed`，随后在线程 effect lane 上通过隐藏 Git refs（不污染用户分支提交记录）捕获工作区快照；若需回滚，必须同步协调工作区与 Provider 会话状态（无法回滚对话的 Provider 会在触碰文件系统前拒绝回滚）。
- 性能隔离与跨代理切换：Electron 主进程启动路径禁止加载原生模块，容易崩溃或阻塞的辅助能力（如无障碍或窗口捕获）被隔离到带超时截止时间（deadlines）的子进程或 worker 中运行，以保障“将掉帧视为 Bug”的交互流畅度。桌面安装包覆盖 macOS（`brew`）、Windows（`winget`/`scoop`）与 Linux（`.deb`、Arch Linux、NixOS、AppImage 及 WSL），并支持通过 `npx t3@latest` 免安装试用或 `t3` CLI 启停。线程级别支持直接调用用户已登录的 Claude Code、Codex、Cursor、OpenCode、Grok Build、Antigravity、Kiro、Pi、Muse Code、fx 及 ACP 代理，支持在同一线程内中途切换模型或由 Claude 交接任务给 Codex，并通过本地局域网、Tailscale 或 [T3 Connect](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md) 实现电脑起任务、手机审批（Approve）下一步。
- 细粒度权限与 Git Hook 护栏：依据 [Permission Modes 文档](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md)，单线程可在 `Supervised`、`Auto-accept edits`、`Auto` 与 `Full access`（默认）四档间切换（快捷键 `mod+shift+a`，受管理员 `managed policy` 上限约束），子代理（subagent）权限请求带名称直接汇总至父会话；在 Claude 待审批时直接输入文字即可带反馈拒绝该代理或子代理。在低于 `Full access` 档位下通过内置 PR 工具推送时，若会触发本地 `pre-push`、`reference-transaction` 或 `hook.<name>.command` 等 Git hook，T3 Code 每次均弹窗点名分支与 hook 脚本供确认（不提供“始终允许”选项）；各 Provider 在 `Auto` 档位能力不同（Codex、Claude、Cursor、Grok、fx 等支持，OpenCode 回退至逐项询问，Muse Code 与 Kiro 仅支持 `Supervised` 与 `Full access`）。

#### 2. Orca：全栈 Agent 开发环境（ADE）与实验性多代理编排

如果说 T3 Code 克制在“控制面 + 差异审阅 + PR”，[Orca Native Chat 文档](https://orca.dev/docs/agents/native-chat) 与 [Orca Orchestration 文档](https://orca.dev/docs/cli/orchestration) 展示的则是把编码代理周边所有开发界面全部收编进同一套桌面/远程工作台：

- Chat UI 与原生 CLI 无损双向切换：用户在 `Settings → Chat UI` 或 `Settings → Agents` 中可按代理分别指定启动为结构化 `Chat UI` 还是原始 `Terminal`，并支持自定义启动 `Command` 与 `Arguments` 及环境变量白名单（默认继承登录 shell 导出的 `PATH`、`SSH_AUTH_SOCK` 等）。结构化模式目前覆盖 Claude、Codex、Grok、OpenCode（含 2.x）、Pi、OMP、Antigravity（需下载独立 chat server，支持 Google 账号、主机加密存储的 `GEMINI_API_KEY` 或 Google Agent Platform Application Default Credentials [ADC]）、GitHub Copilot（CLI 1.0.88+）、Kimi Code（2.5.0+）、Cursor、Hermes（0.23.0+，不支持 SSH 工作区但支持配对 `Remote Orca Server`）、Kiro（3.1.0+）、Goose、Auggie、Gemini CLI（0.68.0+）、Factory Droid、Kilo Code、MiMo Code 与 Qwen Code（0.16.0+，权限器支持 Ask、Accept edits、Approve for me、Full access；Claude 与 Codex 另支持 Manual、Auto、Yolo 预设）。支持通过 Right-click 右键菜单 Live 切换或 `Agent Session History` 中的 `Resume in New Native Chat` / `Resume in New CLI` 在富文本对话与 TUI 终端间分叉迁移，并可用 `Hand Off` 将任务移交其他代理。
- 重度交互细节与限额自恢复：Composer 支持回车排队后续消息（可拖拽重排、在原地连带图片/@文件引用编辑，前轮失败时自动暂停排队避免撞墙）、`Cmd+Enter` / `Ctrl+Enter` 实时插话（Steer）、`/fork` 或 `Fork from this response` 分叉会话、`/btw` 或 `/side` 在主任务运行中旁路开分支提问、`/plan` 切换规划模式、`Rewind to here` 撤回整轮对话、`/compact` 排队压缩上下文、`/mcp` 盘点服务状态，以及针对 Claude 的上下文窗口环形占用图与内联 Mermaid / 图表 / Mockup 渲染。遇到 Claude 或 Codex 触发用量上限且返回明确重置时间时，默认开启 24 小时内的重置自动续跑（`Continue chats automatically when a usage limit resets`）；后台子代理（含 Claude `TodoWrite`、Codex `update_plan`、`AskUserQuestion` 结构化卡片）以独立活动条与侧栏缩进子行持续追踪。
- 一体化 IDE 外围能力：导航架构显示 Orca 在 Worktrees 与多窗格分屏、Quick Open 与全局 Search 之上直接内置 Monaco 编辑器（带自动保存）、富文本 Markdown / HTML / PDF / 图片预览器、AI Diff 归因标注（Annotate AI Diff Attribution）、Hosted reviews、Linear 与 Jira 工单抽屉、按 worktree 隔离的内置 Browser 与 Design Mode（支持 Browser-use profiles）、Computer use、定时自动化（Scheduled automations）、Bots 连接器（Home Chat 与群组房间）、代理休眠（Agent hibernation）、Usage & rate-limit tracking、Agent hooks & memory、Android Notifications 移动端提醒以及 Codex 账号热切换（Hot-swap Codex accounts）。
- CLI 结构化编排（Experimental）：[Orca Orchestration](https://orca.dev/docs/cli/orchestration) 引入 `Run`（仅作命名空间与协调者收件箱，不负责调度）、`Task`（含 `pending` / `ready` / `dispatched` / `completed` / `failed` / `blocked` 状态及依赖 DAG）、`Dispatch`（终端上的单次执行生命周期锚点，`taskId` 与 `dispatchId` 双重绑定防旧重试串台）、`Message`（FIFO 投递加 `--ack` 确认，支持 `@all`、`@idle`、`@claude`、`@codex` 等组播地址与 `worker_done` 回执）及 `Decision gate`（`gate-create` / `gate-resolve` 与 `orca orchestration ask` 阻断式提问）。支持通过 `--on` 向配对远程节点（如 Windows）联邦派发 worker，并支持 `--model` 与 `--effort`（包括 Codex 新模型的 `max` / `ultra`）按任务覆盖参数；`worker-release` 归档可检视输出后关闭终端，由 `worker-read` 复查。

#### 3. 对照 Pi 与 Herdr：从已有习惯切入两者的真实使用体感

结合你在用 [Pi](https://pi.dev/) 与 [Herdr](https://herdr.dev/) 的工作流参照，T3 Code 与 Orca 的体感差异非常清晰：

- 从 Pi（极简单代理底座）向上延伸的视角：Pi 主张“Primitives, not features”，核心内置极简工具集与 `MCP + Codemode`（JavaScript 沙盒组合工具调用），主动把 sub-agents（建议 `tmux` 或扩展）、权限弹窗（建议容器或扩展）、plan mode 与后台 bash 剥离给用户用 TypeScript 扩展（`/reload` 热加载）、`AGENTS.md` / `SYSTEM.md`、动态上下文注入（实现 RAG 或长程记忆）与单文件树状历史（`/tree`、`/export` HTML、`/share` GitHub Gist）自行组装；支持通过 API key 或 OAuth 接入 Anthropic、OpenAI、Google、Azure、Bedrock、Mistral、Groq、Cerebras、xAI、Hugging Face、Kimi For Coding、MiniMax、NVIDIA、OpenRouter 与 Ollama 等 15+ 提供商及自定义 `models.json`，提供 Interactive、Print/JSON（`pi -p` / `--mode json`）、RPC（stdin/stdout JSON）与 SDK（如 OpenClaw 集成）四种运行模式。因此 Pi 是“可被嵌入或直连的裸引擎”——T3 Code 与 Orca 均将其作为受支持的下游代理接入。
- 从 Herdr（可自改的终端运行时）横向迁移到 T3 Code 的体感：Herdr 通过本机与 SSH 节点上的 `herdr-core` 守护进程保活真实终端（关窗/更新不中断，重启后恢复同目录空 shell 但不自动续跑代理），依赖开放协议 `OSC 7501` 上报 `working / blocked / done` 状态（注意套在 `tmux` 内会导致状态透传失效），用 `hc run --bg` 与 `hc send` 让代理通过 `<hc from="...">` 互调汇报，并把布局、按键与 JS/CSS mod 敞开在 `~/.config/herdr-app/`（含 `AGENTS.md` 让代理按一句话现场改写界面），手机端通过 SSH / Tailscale 点对点直连无账号体系。切换到 T3 Code 时，你会保留“本地执行、复用已有 CLI 订阅、跨端/手机遥控、多 worktree 隔离”的心智模型，但失去了 Herdr 原生终端自由度与对话式改 UI 能力，换来的是事务级事件溯源的稳定性、开箱即用的跨端 RPC 客户端（无需自己维护终端字体适配）、统一的 4 档权限弹窗与隐藏 ref 检查点回滚，以及一键审 Diff 发 PR 的完整提交流程。
- 从 Herdr + Pi 迁移到 Orca 的体感：如果说 Herdr 是“把终端和状态灯管好、其余全交给原生 CLI 与用户魔改”，Orca 则是“反过来接管原生 CLI，再把编辑器、浏览器、工单与多代理 DAG 编排全装进来”。在 Orca 中你依然可以随时切回原始 TUI 或运行 Pi，但默认重心偏向结构化 Chat UI——排队插话、原地编辑队列、分支提问（`/btw`）、Mermaid 内联可视化、按 worktree 配浏览器做 Design Mode 调 UI、甚至在侧边栏拉起 Linear/Jira。代价是应用体积、设置层级（Chat UI / Agents / Experimental / Orchestration）与心智复杂度显著高于 Herdr，且目前多代理自动编排（Orchestration）仍依赖 CLI 命令驱动且处于 Experimental 阶段，UI 开关暂未开放。

### 横向对比

| 维度 | Pi (pi.dev) | Herdr (herdr.dev) | T3 Code (T3 Tools) | Orca (Stably AI) |
| --- | --- | --- | --- | --- |
| 定位与核心抽象 | 极简编码代理 Harness（Primitives, not features） | 终端运行时与可自定制代理工作区（Spaces / Tabs） | 开源编码代理控制面（Server + Typed RPC + Worktree） | 全栈代理开发环境（ADE: Chat UI + IDE 外围 + 编排） |
| 底层执行与驻留 | 单进程 CLI / Print / RPC / SDK，依赖容器或 tmux 扩展 | `herdr-core` 守护进程保活真实 PTY 终端，关窗不断连 | `apps/server` 独占本地/远程工作区、进程与隐藏 Git refs | 桌面/Remote Orca Server 托管结构化会话与终端双视图 |
| 支持代理与协议 | 15+ 模型提供商、自带 MCP + Codemode | 任意终端代理；通过开放协议 `OSC 7501` 感知状态 | Claude/Codex/Cursor/Pi/OpenCode 等 10+ 代理及任意 ACP | Claude/Codex/Pi/OMP/Cursor/Antigravity 等 19 类 Chat UI |
| 手机与远程访问 | 无官方手机端，可通过 SSH 或 SDK 集成（如 OpenClaw） | iOS/Android App 直连本地/SSH/Tailscale，无账号中继 | 原生 iOS/Android/Web 客户端通过 Tailscale 或 T3 Connect 遥控 | 配对 Remote Orca Server + Android 伴侣端接收通知与交互 |
| 分叉、回滚与编排 | 单文件 `/tree` 分叉与定制 Compaction，无内置多代理 | `hc run --bg` + `hc send` CLI 互调汇报，重启不恢复代理 | 事件溯源 `Orchestrator`/`EventSink` + 协调式隐藏 ref 回滚 | `/fork` 与 `/btw` 分叉、24h 限额自动续跑 + Experimental DAG |
| 可定制与许可边界 | TS 扩展 + `/reload` 热自改；MIT 开源 | `~/.config/herdr-app/` 全明文供代理改 UI；Apache 2.0 | 强调统一性能与固定控制面；MIT 源码但严格保留商标权 | 内置 Monaco/Browser/Design Mode/Linear/Jira；开源+商业版 |

### 核心观点

- ==观点==：本工作台推断，T3 Code 与 Orca 针对“管一群编程代理”做出了截然相反的架构押注——T3 Code 把自己削薄为确定性的事件溯源控制面，把代码编辑、浏览器与复杂编排留给外部工具链，换取 100 % 一致的多端审批与低帧率损耗体验；Orca 则押注代理开发需要“终端之外的完整工作台”，试图以可逆的 Chat/CLI 双表面与内置编辑器、浏览器、工单流承接所有上下文，但其核心卖点之一的 DAG 多代理编排目前仍处于 Experimental 命令行阶段。对于已经习惯 Pi 的极简内核与 Herdr 的轻终端自定制的用户而言，若痛点集中在“多台机器开 worktree 后需要流畅的桌面/手机统一审批与可回滚检查点”，T3 Code 迁移摩擦最小；若需要的是在同一窗口内用结构化 UI 排队插话、开分支提问并顺手在按 worktree 隔离的浏览器里用 Design Mode 改前端，Orca 才值得引入其更高的界面与配置复杂度。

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
