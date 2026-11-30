# Pi (Earendil Inc.)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：Mario Zechner (badlogic) 主导的极简编码 Agent 工具链
- 关联账号与官方入口：
  - Official Site（Pi (Earendil Inc.)）：[机构／作者主页](https://pi.dev/) · 登记对象 `digest-publisher-fc13252fcf800545b4eccfc7` — Mario Zechner (badlogic) 主导的极简编码 Agent 工具链

<!-- curated-profile:begin -->
## 公司/主体概况
- 基本信息：Pi（官网 [pi.dev](https://pi.dev/)）是由奥地利开发者、libGDX 游戏框架作者 Mario Zechner（badlogic）创建的极简开源 AI 编程代理框架（MIT 协议）；2026 年 4 月起并入总部位于奥地利维也纳的 AI 软件公司 Earendil Inc.（由 Flask 作者 Armin Ronacher 与 Colin Hanna 联合创立），目前托管于 [earendil-works](https://github.com/earendil-works) 组织并由 Zechner 继续主导开发。
- 核心产品与定位：奉行极简哲学与高可扩展性，核心仅内置短系统提示词与 read、write、edit、bash 四个基础工具，摒弃臃肿预设流而通过 TypeScript 扩展系统热重载自定义工具与工作流。其单体仓库涵盖多模型统一接口 pi-ai、代理循环 pi-agent-core、差量终端 UI pi-tui（支持 /tree 会话分支）及命令行 pi-coding-agent，2026 年发布 Pi 1.0 与 Pi Durable，并已被 Orca、T3 Code、Herdr 等上层编排器广泛集成。
- 融资与商业化：开源部分永久免费，Earendil Inc. 融资轮次、估值与商业化营收公开资料未披露。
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

- Pi Official Site: Minimal Coding Agent Harness (Earendil Inc. / Mario Zechner)（Earendil Inc. (Pi)）· [原站](https://pi.dev/) · [本地原件](../../../../raw/49b36d3ef9e72281da3d5f485e8cdd616c8dac9a44f5e36901d0c25128e4b8a7) · 版本 `digest-material-49b36d3ef9e72281da3d5f485e8cdd616c8dac9a44f5e36901d0c25128e4b8a7@1`
  > Pi People of Pi: We've shipped Pi 1.0 with Pi Durable . Go make them yours. There are many agent harnesses but this one is yours Pi is a minimal agent harness. Adapt Pi to your workflows, not the other way around. — 原文提取
