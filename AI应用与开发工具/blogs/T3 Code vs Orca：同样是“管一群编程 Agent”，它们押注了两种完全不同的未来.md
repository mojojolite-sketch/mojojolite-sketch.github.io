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
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "local_git_worktree", "system": "T3 Code (pingdotgg/t3code)", "entity": "T3 Tools (Ping Labs)", "mechanism": "围绕单一线程（thread）按需分配独立 Git worktree，服务端（apps/server）独占本地文件、终端与 checkpoint 状态，桌面/Web/移动端经类型化 RPC（packages/contracts）与 T3 Connect 或 Tailscale 远程接入", "metric_or_tradeoff": "截至 2026-11-30 GitHub 仓库达 83,899 Stars（14,734 Forks，MIT 协议）；对比本地默认关闭即停的桌面内置服务端，无人值守远程审批需单独运行 t3 up 或后台服务，且 worktree 不隔离宿主机系统凭据", "source_url": "https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md"}, {"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "T3 Code Provider Adapter & Permission Gate", "entity": "T3 Tools (Ping Labs)", "mechanism": "以 packages/provider-* 适配器将 Claude Code、Codex、Cursor、Pi 与 ACP 代理输出统一为强类型事件流，支持中途换模型、4 档权限审批与一键开 PR", "metric_or_tradeoff": "抹平跨模型 UI 割裂并把手机端审批压缩为一键确认；但原生 TUI 特性（如 Pi 的 /tree 分叉视图）会被折中为标准事件卡片", "source_url": "https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md"}]
---

<a id="digest-47159f085ea30279"></a>
# T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来

2026-11-19 · T3 Code (GitHub) · Stably AI (Orca) · Herdr · Pi · 有来源缺口

[本地原件归档](../../../raw/47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a) · 固定材料版本 `digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a@1` · [一手原站](https://github.com/pingdotgg/t3code) · [触发线索（AI Engineer）](https://mp.weixin.qq.com/s/PkM3IVtqbsTgwDajEfvUZw)

> [!IMPORTANT]
> 用户关注点（TG）：两个我都听过但是没用过，好奇他们的使用体感是怎样的呢？我用过herdr和pi

## 针对性追查与回应

## 口径与利益披露

本文触发线索为中文技术媒体 [AICoder / AI Engineer（2026-11-19）](https://mp.weixin.qq.com/s/PkM3IVtqbsTgwDajEfvUZw) 发布的二手对比编译稿（转述 Flavio Copes 与 DEV Community 评测）。本工作台不以二手转述为据，已直接穿透并归档双方上游一手资料——[pingdotgg/t3code GitHub 仓库与内部架构文档](https://github.com/pingdotgg/t3code)、[T3 Code 官网](https://t3.codes/)、[Orca 官方 Chat UI 文档](https://orca.dev/docs/agents/native-chat) 与 [Orca CLI Orchestration 文档](https://orca.dev/docs/cli/orchestration)，并补充核查了用户基准工具 [herdr.dev](https://herdr.dev/) 与 [pi.dev](https://pi.dev/) 一手文档。两款工具均采用 MIT 开源且不转售模型 token，但各有商业与生态立场：T3 Tools（Theo Browne 与 Julius 团队）借开源入口与 T3 Connect 建立品牌分发并在 README 严格保留商标与品牌权；Stably AI（Orca）则以免费桌面端沉淀开发者心智，向企业版 Orca Enterprise 与云端运行时引流。以下体验对比严格基于各工具公开的运行时架构、UI 渲染管线、权限流与守护进程机制推导，不虚构未执行的实机操作。

## 针对提问：对比 herdr 与 pi 的使用体感差异

![机制横向对比：herdr + pi vs T3 Code vs Orca](assets/auto_47159f08_matrix.svg)

若以你用过的 `pi`（极简终端单兵 Agent，`read`/`write`/`edit`/`bash` 四工具 + `pi-tui` 差量渲染 + `/tree` 会话分叉 + TS 扩展热重载）和 `herdr`（基于 Rust 守护进程 `herdr-core` 的多 Agent 终端复用器，按 Space/Tab 组织并向上冒泡 `working`/`blocked`/`done` 状态，支持 `hc run --bg` 互调与自改 UI mods）为基准坐标系，T3 Code 与 Orca 各自落在一条完全不同的演化分支上：

1. 先定锚你当前的 `herdr + pi` 基线体感
   - `herdr + pi` 本质上是「Rust 持久化终端底座 + 高度可编程的单体 CLI 锤子」：优点是内存占用低、原汁原味保留终端输入流与 `pi` 的 `/tree` 分叉/扩展机制、合盖或退出客户端后 `herdr-core` 照常续跑；痛点在于每个标签页呈现的依然是不同 CLI 各自的原始字符流（`pi`、Claude Code、Codex 各长各样），跨仓库集中审大段代码 diff、逐行留批注回传或一键发 PR 时仍需手动切工具，手机端操作也是以“打开真实终端敲字”为主。

2. 切换到 T3 Code 的预期体感：给 herdr 减掉终端噪声，换成「统一事件流控制面板」
   - 最直观的体感变化是“所有 Agent 长成同一张干净的脸”：T3 Code 不像 `herdr` 那样直接托管裸 PTY 终端给人看，而是由 `apps/server` 独占进程与文件，通过 `packages/provider-*` 适配器把 Claude Code、Codex、Cursor、OpenCode、Grok Build、Antigravity、Kiro、`pi` 以及任意 ACP 协议代理的原生输出翻译成同一套强类型事件投影。你在桌面端、Web（`app.t3.codes`）或 iOS/Android 上看到的永远是统一的审批卡片、每轮文件 checkpoint、diff 视图和一键 commit/push/PR 按钮。
   - 跨模型无缝接力：`pi` 本身支持会话内 `/model` 切模型，而 T3 Code 更进一步允许在同一个线程中途让 Claude 把任务直接交接给 Codex；同时内置 4 档权限开关（`Supervised`、`Auto-accept edits`、`Auto`、`Full access`），搭配本地 `pre-push` hook 二次弹窗，非常契合“工位发起线程 + 离开桌面后用手机点一下批准”。
   - 相比 `herdr + pi` 的明显折损：其一，你会被拉离原生 TUI 细节——虽然 T3 Code 内置终端也能跑复杂 TUI，但其主交互界面是标准化聊天流，`pi` 特有的 `/tree` 树状分叉面板等原生交互体验无法原样映射进统一卡片；其二，后台持久性默认不如 `herdr-core` 无感——T3 Code 桌面端关闭最后一个窗口时会停掉内置本地服务，要实现 `herdr-core` 式的合盖/脱离终端续跑，必须改用命令行 `t3 up` 或配置官方 `background-service` 并配合 `T3 Connect` / Tailscale；其三，它克制地不做浏览器预览与任务看板，写完之后的页面验收仍要切回外部环境。

3. 切换到 Orca 的预期体感：从轻量终端控制台跨进「重型 Agent 联合工坊（ADE）」
   - 最直观的体感变化是“围绕 Git worktree 建起一整间全配工位”：在 `herdr` 里你开的是 Space 和 Tab；在 Orca 里每一个任务默认就是一个独立 Git worktree，同屏分栏并排摆着 Agent、内置 `Monaco` 编辑器、GPU 渲染终端、带行级批注（Annotate AI Diff）的 Diff 面板，以及专属于该 worktree 的完整 `Chromium` 浏览器和 iOS/Android 模拟器。
   - 与 `pi` / `herdr` 的最大共鸣点在于“不丢原生 CLI”：根据 [Orca Chat UI 官方文档](https://orca.dev/docs/agents/native-chat)，Orca 原生支持 `pi`、`oh-my-pi`、Claude Code、Codex 等 30 余款代理，且允许同一会话在结构化 `Chat UI` 与原汁原味的 `Raw CLI` 之间来回切换而不丢上下文——如果你舍不得 `pi` 原生 TUI 或 `Claude Code` 的斜杠命令，Orca 比 T3 Code 更不强迫你放弃习惯。
   - 相比 `herdr + pi` 的明显代价与风险：其一，重量级 Electron 架构叠加 Monaco、per-worktree Chromium 实例与插件生态，多开并发 worktree 时的内存和 CPU 税明显高于 Rust 写的 `herdr-core`（stablyai/orca 11 月底发布的 v1.4.272 专门追加了空闲 WSL 与标签页内存释放机制）；其二，虽然官网和媒体大篇幅宣传 `orca` CLI 编排与主从 worker 协同，但当前 [Orca Orchestration 官方文档](https://orca.dev/docs/cli/orchestration) 明确标注 `Runs / Tasks / Decision Gates` 仍处于 `Experimental`（需在实验开关启用，且面板暂不可用），日常真正成熟顺手的是“并行开多个 worktree 让不同模型赛跑 + 审 diff 挑赢家”，以及通过 Slack/Linear/GitHub 触发 `Orca Bots` 后回桌面 IDE 接管。

4. 选型收束对照表

| 维度 | herdr + pi（你当前的基准） | T3 Code（控制平面路线） | Orca（ADE 工坊路线） |
| :--- | :--- | :--- | :--- |
| 运行底座与开销 | Rust `herdr-core` 守护进程 + 轻量 TUI，低内存 | Electron / `t3` 服务端 + 统一事件流 GUI，帧率极快 | Electron 重型工作站 + Monaco + 每 worktree 独立 Chromium |
| Agent 接入哲学 | 原生 PTY 托管，`pi` 可用 TS 扩展深度魔改自身 | 适配器翻译为统一协议（含 `pi` 与 ACP），屏蔽底层差异 | Chat UI 与原生 CLI 双向无损切换（支持 `pi` 与 30+ CLI） |
| 后台常驻与远程 | `herdr-core` 天然常驻，SSH / Tailscale 直连无中继 | 需 `t3 up` 常驻进程，经局域网 / Tailscale / `T3 Connect` | Remote Orca Server / SSH / 云端 VM + `Orca Cloud` 转发 Bots |
| 核心高频爽点 | 多窗不迷路（blocked 状态冒泡）、纯正终端可编程性 | 单人多端盯盘、线程中途换模型、手机一键审批、一键 PR | 同题多模型 worktree 赛跑、逐行 diff 批注、Design Mode 点页修前端 |

→ 对已习惯 `herdr + pi` 的用户：如果你想要的是“把多 Agent 的输出与手机审批体验做干净、少开几个终端但不想背 IDE 全家桶”，选 ==T3 Code==（把 `pi` 接进去并后台跑 `t3 up`）；如果你经常做前端/移动端 UI 调试、想用 `Design Mode` 或模拟器闭环验收，或习惯从 Linear/GitHub 拉出多路 worktree 让不同模型赛跑，再上 ==Orca==；若纯终端流已经顺手且无移动端高频审批或内置浏览器刚需，`herdr + pi` 组合在响应轻快度与可控性上反而更占优。

### 一、业务切口与核心机制对比

1. 共性边界：均不做模型与 Token 中间商
   - 两款产品均采用 MIT 开源协议免费分发，不训练专有基座模型也不加价转售 API token，而是直接复用开发者本机已通过 `claude auth login`、`codex login` 或其他 CLI 完成鉴权的既有订阅额度。本工作台提示一个经常被忽略的算力经济约束：同时并发 3 个 worktree 赛跑会以近 3 倍速率消耗订阅配额窗口（Orca 为此内置了 Claude/Codex 用量与重置倒计时看板及免登出热切换账号功能）。

2. T3 Code：事件溯源服务端 + 多端瘦客户端的「减法控制面」
   - 据 [T3 Code 内部架构文档](https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md)，其核心工程纪律是「执行态归属工作区宿主机」：`apps/server` 独占本地进程、终端、Git 与持久化投影状态（`Orchestrator` 序列化命令并落库事务，再由 `EffectWorker` 异步执行外部副作用），Web（`app.t3.codes`）、Desktop（macOS / Windows / Linux）与 iOS / Android 仅作为经过认证的 RPC 瘦客户端存在（`packages/client-runtime` + `packages/contracts`）。
   - 这种减法设计将工程重心全部砸在跨 Agent 协议适配（`packages/provider-*`）、渲染帧率（官方将掉帧视作 bug）与轻量 Git 闭环（可选每线程独立 worktree + diff 审阅 + 一键生成 PR 标题/正文/changelog）。

3. Orca：以 Git Worktree 为原子工位的「加法 ADE」
   - 与 T3 Code 以“对话线程（thread）”为核心单位不同，Orca 把独立 Git worktree 提升为一等公民：每个任务默认隔离出独立目录、GPU 加速终端、Monaco 编辑器与专属 Chromium 浏览器实例。
   - 除单机多工位外，Orca 在产品纵深上堆叠了三层能力：视觉闭环层（`Design Mode` 点击页面元素直接向 Agent 注入 HTML/样式/选择器与截图，以及 `Computer Use` 桌面控制与移动模拟器）、研发流集成层（GitHub / Linear / Jira 原生任务抽屉与 CI 失败/PR 批注回传）、异步 Bot 层（`Orca Bots` 经由 `Orca Cloud` 出站长连接接收 Slack / GitHub / Linear / Webhook 触发并落回本地 IDE 接管，无需暴露公网端口）。

### 二、核心数据、工程边界与架构核查（✅ / ⚠️ / ❌）

| 核查维度 | 公众号原文表述 | 一手信源与本工作台核查结论（✅ / ⚠️ / ❌） |
| :--- | :--- | :--- |
| 开源仓库真实体量与迭代速率 | Orca 截至 10 月超 8.8 万 Star；T3 Code 热度极高 | ✅ 量级趋势吻合，⚠️ 实时数值已大幅跃升（本工作台核查）：GitHub API 实测截至 2026-11-30，`stablyai/orca` 已达 145,100 Stars 与 9,307 Forks（创建于 2026-03-17，最新桌面版 `v1.4.282`、Android 版 `android-v0.0.72` 均于 2026-11-29 发布）；`pingdotgg/t3code` 已达 83,899 Stars 与 14,734 Forks（创建于 2026-02-08，持续发布 `v0.1.14-nightly` 构建）。 |
| T3 Code 开源可控性与品牌边界 | 官网按钮叫“Steal our code (legally)”，可完全 fork 定制 | ✅ 源码协议属实，⚠️ 存在明确商标隔离（本工作台核查）：[pingdotgg/t3code README](https://github.com/pingdotgg/t3code) 确认源码为 MIT 协议，但明确声明 `TRADEMARK.md` 限制——MIT 不授予 T3 Tools, Inc. 任何商标与品牌权益，公开 fork 或二次分发必须替换 T3 Code 名称、图标与品牌标识。 |
| Orca 多 Agent 自主编排成熟度 | 「把大任务交给一个 Agent，由它拆分并启动多个 worker 汇总结果」 | ⚠️ 存在版本阶段差（本工作台核查）：基础 `orca worktree` 与 `orca terminal send` 可用于脚本化派活，但 [Orca Orchestration 官方文档](https://orca.dev/docs/cli/orchestration) 明确标明结构化编排（Runs / Tasks / Dispatches / Decision Gates）目前处于 `Experimental` 实验状态且 UI 面板暂不可用，历史旧命令已下线。 |
| Git Worktree 并发安全边界 | 每个线程/任务开独立 worktree 防止互相踩踏 | ❌ 仅做目录级隔离而非系统沙盒（本工作台推断）：无论是 T3 Code、Orca 还是 `herdr`，本地 Git worktree 只隔离工作树分支，所有 Agent 进程仍运行在宿主机同一用户权限下，共享 `~/.ssh` 密钥、本地 Git 凭据与内网可达性；若放开无人值守 `Full access` 模式或外部 Webhook/Slack 触发器，提示词注入风险将直接穿透到本机环境。 |

### 三、赛道横向对比：控制平面 vs ADE 工坊 vs 终端运行时

- 上游模型原厂与外部竞品挤压：2026 年下半年多 Agent 编排层呈现明显的两端分化。Meta 于 2026-11-05 收购多 worktree 编排先驱 Conductor（Melty Labs）并于 11-20 关停独立云服务后，T3 Code 与 Orca 迅速承接了开源替代流量（Orca 甚至上线了零拷贝迁移指南）。但两者的护城河也面临 Anthropic（Claude Code 桌面端/移动端）与 OpenAI（Codex 桌面应用）原生垂直整合的长期压力——当模型原厂自身补齐跨设备审批与异步后台线程时，纯调度壳必须靠「跨模型中立性」（如同时驱动 Claude + Codex + Gemini + Pi + Kimi + Qwen）与「工作流深度」（T3 的极端轻量跨端 vs Orca 的全栈视觉与任务集成）证明留存价值。
- 本地 worktree 阵营 vs 云端 MicroVM 阵营：对于个人与中小团队，「本地订阅零抽成 + Git worktree」在边际成本和冷启动速度上完胜云端按时长计费的 MicroVM 沙盒（如 Daytona / Modal）；但在企业强合规或不可信代码大规模并发场景下，缺乏内核隔离的本机 worktree 仍需依托 SSH 远端主机或 Orca Remote Cloud VM 完成安全边界补课。

### 观点与可反驳条件

- ==观点==：==T3 Code 与 Orca 代表了「BYO 原厂订阅 + 本地 Git Worktree」范式下的两条不可兼得的产品路线——T3 Code 用“统一协议适配器 + 轻量跨端审批流”赢在低心智负担与跨模型无缝交接，适合从 herdr/pi 寻求界面提纯的独行开发者；Orca 用“每 worktree 全套浏览器/编辑器/模拟器 + 原生 CLI 无损切换”赢在前端视觉闭环与多模型赛跑，但要为 Electron 全家桶付出更高的内存与复杂度税；两者真正的共同天敌不是彼此，而是上游模型原厂原生补齐跨平台后台调度能力，以及本地 worktree 在安全合规上的天然天花板==。
- ==推翻条件==：
  1. 若截至 2027-06-30，Anthropic 与 OpenAI 在自家官方桌面/移动端均原生上线跨 Git worktree 并行调度及低延迟手机端 diff 审批，导致 `pingdotgg/t3code` 与 `stablyai/orca` 在 GitHub 的连续两季度月均活跃 PR 提交者（contributors）双双下滑超过 40%，且 Orca Enterprise 未披露规模化付费企业客户，则“第三方 BYO 调度壳具备独立长期护城河”的判断将被推翻。
  2. 若在 2027-03-31 之前，T3 Code 成功将插件化预览面板（浏览器/模拟器）以低内存开销合入统一控制平面，或 Orca 在不引入显著卡顿的前提下将结构化 `Orchestration` 脱离 `Experimental` 并跑通稳定多 worker DAG 交付，则两者“极简减法 vs 重型实验加法”的边界分化判断需按实测版本重新划定。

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
- T3 Code Architecture & Ownership Boundaries (01\_architecture.md) · T3 Tools (Ping Labs) · [原站](https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md) · [主体档案：Ping Labs (T3 Tools)](../entities/companies/Ping%20Labs%20%28T3%20Tools%29.md) · [本地原件](../../../raw/fa56b16fe9e5edee73896277de0ab7c603c9678cac147fc13c0ffa5dd6360846)
  材料版本 `digest-material-fa56b16fe9e5edee73896277de0ab7c603c9678cac147fc13c0ffa5dd6360846@1`；获取方式 `http_full_text`。
  > T3 Code keeps execution in the environment that owns the workspace. Web, desktop, and mobile clients control it over authenticated RPC. — 原文提取
  > - \*\*Server (\`apps/server\`).\*\* Owns provider processes, terminals, Git, checkpoints, durable state,   and project files. — 原文提取
- T3 Code Permission Modes & Remote Access Documentation · T3 Tools (Ping Labs) · [原站](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md) · [主体档案：T3 Code](../entities/companies/T3%20Code.md) · [本地原件](../../../raw/9924ed04456e50b2848319a1187c2303007e60f7cbc4ba371a4149dae89f8d60)
  材料版本 `digest-material-9924ed04456e50b2848319a1187c2303007e60f7cbc4ba371a4149dae89f8d60@1`；获取方式 `http_full_text`。
  > Permission modes control when an agent must ask for your approval before running commands or editing files. Set the mode per thread from the composer (\`mod+shift+a\` or the model picker's \*\*Permissions\*\* menu). — 原文提取
  > Configure the default for new threads in \*\*Settings → Threads → New threads → Permissions\*\* (default: \*\*Full access\*\*; projects can override). — 原文提取
- Orca Docs: Native Chat UI, Raw CLI Switching & Multi-Agent Support · Stably AI (Orca) · [原站](https://orca.dev/docs/agents/native-chat) · [主体档案：Stably AI (Orca)](../entities/companies/Stably%20AI%20%28Orca%29.md) / [主体档案：Stably AI](../entities/companies/Stably%20AI.md) · [本地原件](../../../raw/69ccf4419359f4c65851a8c3d81d65fc6da37f6e0fff85af1f4c3dc1d5fb1bd3)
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
