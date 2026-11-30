# T3 Code

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：T3 Code 产品主页
- 关联账号与官方入口：
  - Official Site（T3 Code）：[机构／作者主页](https://t3.codes/) · 登记对象 `digest-publisher-92211a03f41d7a8e0da5e498` — T3 Code 产品主页

<!-- curated-profile:begin -->
## 公司/主体概况
- 基本信息：本词条为开源编程智能体控制平面项目 [T3 Code](https://t3.codes/)（GitHub 仓库为 [pingdotgg/t3code](https://github.com/pingdotgg/t3code)，2026 年 2 月 8 日创建，MIT 开源协议，保留 T3 Tools 商标权），其背后开发与运营主体为总部位于美国旧金山的初创公司 Ping Labs / T3 Tools, Inc.（YC W22），由 Theo Browne 与 Julius Marminge 团队主导研发。
- 核心产品与架构：定位「Coding Agents 的统一开源控制平面」，不自带或转售大模型额度，而是通过 apps/server 独占本地工作区、Git worktree 与终端进程，并借助统一适配器将 Claude Code、Codex、Cursor、Pi 及 ACP 代理输出投影为一致的事件流与审批卡片；支持桌面端、Web 与 iOS/Android 经 T3 Connect 或 Tailscale 远程一键审批与跨模型接力。截至 2026 年 11 月 GitHub 星标达 83,899。
- 融资与财务：依托母公司 Ping Labs 运营，T3 Code 开源免费分发，其独立商业收入及 T3 Connect 中继成本公开资料未披露。
<!-- curated-profile:end -->

## 1. 核心研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了…》

- 两个我都听过但是没用过，好奇他们的使用体感是怎样的呢？我用过herdr和pi

关联文章：[《T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来》](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)

> 追查结论摘要：本文触发线索为中文技术媒体 AICoder / AI Engineer（2026-11-19） 发布的二手对比编译稿（转述 Flavio Copes 与 DEV Community 评测）。本工作台不以二手转述为据，已直接穿透并归档双方上游一手资料——pingdotgg/t3code GitHub 仓库与内部架构文档、T3 Code 官网、Orca 官方 Chat UI 文档 与 Orca CLI Orchestration 文档，并补充核查了用户基准工具 herdr.dev…

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：二手参考资料提及的 DEV Community《Orca: The Agent Development Environment for Running AI Coding Agents in Parallel》及 Flavio Copes 原文链接未在微信原件中附带完整 URL，本工作台直接以 GitHub 官方仓库与官网一手文档替代核查。 [线索](https://github.com/pingdotgg/t3code)（关联：[《T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来》](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)）
- `not_disclosed`：T3 Tools（T3 Code）与 Stably AI（Orca）均未公开披露真实月活留存（MAU/DAU）、企业版商业收入或 Orca Cloud / T3 Connect 中继服务的带宽运维成本。 [线索](https://t3.codes)（关联：[《T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来》](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)）

- [《T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来》](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)：已穿透核验 pingdotgg/t3code GitHub 仓库（README、01\_architecture.md、permission-modes.md、remote-access.md 及 t3.codes 官网）、stablyai/orca GitHub 仓库与 orca.dev 官方文档（native-chat、cli/orchestration），并对照 herdr.dev（herdrdev/herdr）与 pi.dev 一手文档补充交互体感与生态定位核查。

## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [T3 Code vs Orca：同样是“管一群编程 Agent”，它们押注了两种完全不同的未来](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)

2026-11-19 · 来源：T3 Code (GitHub) · Stably AI (Orca) · Herdr · Pi · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md) · [微信原件](../../../../raw/47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a) · 固定版本 `digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a@1`

> T3 Code 的思路是“你已经有了好用的 Agent，你缺的只是一块好用的屏幕”。它把精力花在把不同 Agent 的差异抹平、把界面做快、把远程体验做顺。它甚至鼓励你“如果不喜欢就 fork”，官网上的按钮直接叫“Steal our code (legally)”。

> Orca 的思路则是“Agent 已经是你的同事了，同事需要一整套工位”。它不满足于呈现 Agent 的输出，而是给 Agent 配上浏览器、模拟器、任务看板，甚至让 Agent 能反过来操作 Orca 本身。它押注的是这样一个未来：开发者不再是写代码的人，而是一支 Agent 舰队的指挥官

关联一手材料：

- pingdotgg/t3code GitHub Repository & README (The Open-Source Control Plane for Coding Agents)（T3 Tools (Ping Labs)）· [原站](https://github.com/pingdotgg/t3code) · [本地原件](../../../../raw/0b5c6330ecbf13341c31f0d0a95782184a758ddf96168c7868bcfa5dabc0fb5e) · 版本 `digest-material-0b5c6330ecbf13341c31f0d0a95782184a758ddf96168c7868bcfa5dabc0fb5e@1`
  > T3 Code runs the coding agents on your machine and gives them one fast interface. Start a thread at your desk, then approve the next step from your phone. — 原文提取
- T3 Code Permission Modes & Remote Access Documentation（T3 Tools (Ping Labs)）· [原站](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md) · [本地原件](../../../../raw/9924ed04456e50b2848319a1187c2303007e60f7cbc4ba371a4149dae89f8d60) · 版本 `digest-material-9924ed04456e50b2848319a1187c2303007e60f7cbc4ba371a4149dae89f8d60@1`
  > Permission modes control when an agent must ask for your approval before running commands or editing files. Set the mode per thread from the composer (mod+shift+a or the model picker's Permissions menu). — 原文提取
