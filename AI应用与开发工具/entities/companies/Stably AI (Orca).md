# Stably AI (Orca)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：Stably AI 旗下 Orca 官网
- 关联账号与官方入口：
  - Official Site（Stably AI (Orca)）：[机构／作者主页](https://orca.dev/) · 登记对象 `digest-publisher-dc7b8c854ebe1e89794fe385` — Stably AI 旗下 Orca 官网

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 创立与转型历程：2022 年入选 Y Combinator 冬季营（YC W22），由前 Google Chrome 高级工程师梁津晶（Jinjing Liang，CEO）与前 Uber 技术负责人 Neil Parker（CTO，同为康奈尔大学校友）联合创立，获 YC 与 Vercel Ventures 投资；早期主攻 AI 自动化测试（stably.ai），后将浏览器测试与会话管理积累转向多 Agent 编程编排平台 Orca（orca.dev）。
- 核心产品与架构：2026 年 3 月开源 Orca（MIT 协议，至 2026 年 11 月底 GitHub 仓库 stablyai/orca 已达 14.2 万 Stars），同年 11 月趁 Conductor Cloud 关停窗口推出 Orca Bots。产品采用「本机 Git worktree 隔离 + 出站云中继（Orca Cloud）」混合架构，内置 per-worktree 浏览器，直接复用用户本机 Claude Code、Codex、Gemini CLI 等订阅，支持从 Slack、GitHub、Linear 与移动端远程派活并在桌面 IDE 无缝接管。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← Jinjing Liang · 创立 · Co-founder & CEO（rule_verified/verified）
- ← Vercel Ventures · 投资 / 领投 · Seed（rule_verified/verified）
- ← [Y Combinator](../funds/Y%20Combinator.md) · 投资 / 领投（rule_verified/verified）
- ← Neil Parker · 创立 · Co-founder & CTO（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Stably AI Orca Bots 全栈拆解：BYOE 宿主机编排、30+ CLI 兼容与提示词软隔离边界](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C13.5%E4%B8%87%E6%98%9FOrca%E8%AE%A9IDE%E4%B9%9F%E8%83%BD%E5%85%BBBot%EF%BC%81%E5%89%8D%E8%B0%B7%E6%AD%8C%E5%8D%8E%E4%BA%BA%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%BC%80%E5%8F%91.md)

2026-11-24 · 来源：Stably AI (Orca) · GitHub · Y Combinator · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C13.5%E4%B8%87%E6%98%9FOrca%E8%AE%A9IDE%E4%B9%9F%E8%83%BD%E5%85%BBBot%EF%BC%81%E5%89%8D%E8%B0%B7%E6%AD%8C%E5%8D%8E%E4%BA%BA%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%BC%80%E5%8F%91.md) · [微信原件](../../../../raw/3da7ba3128332aa5d8316f4cc19895591b133cc463e2f6ecfbbf66e31748cfa9) · 固定版本 `digest-material-3da7ba3128332aa5d8316f4cc19895591b133cc463e2f6ecfbbf66e31748cfa9@1`

> Orca这次给Bots的定位很直接：“Bots inside your agent IDE”——把Bot放进Agent开发环境。 另一句话则点出了它的工作方式：“Start anywhere. Finish in the IDE.”

> 2022年成立的Stably AI入选Y Combinator冬季创业营，产品聚焦AI自动化测试，帮助团队创建、维护测试，并根据代码变更执行相关检查。 这次，她回到了自己熟悉的软件工程领域。 但随着通用编程Agent能力提升，专用测试工具也面临新的竞争。 按照她在访谈中的回顾，团队再次调整方向，将开发测试Agent时积累的会话管理能力，带进了Orca。

关联一手材料：

- Orca Bots: Bots Inside Your Agent IDE & Official Docs (Quickstart, Use Cases, Connectors, Security, Import & Conductor Migration)（Stably AI (Orca)）· [原站](https://orca.dev/bots) · [本地原件](../../../../raw/e613855096a2ddf4bb78bcb2084664c56119b43e93bc63033c8086dbf98c0b28) · 版本 `digest-material-e613855096a2ddf4bb78bcb2084664c56119b43e93bc63033c8086dbf98c0b28@1`
  > = https://orca.dev/bots = Orca Bots: bots inside your agent IDE Orca Bots Docs Changelog Enterprise 142.5k Plugins Download Bots inside your agent IDE. Open source. — 原文提取
- stablyai/orca GitHub Repository, README & v1.4.265–v1.4.272 Releases（Stably AI (Orca)）· [原站](https://github.com/stablyai/orca/releases/tag/v1.4.265) · [本地原件](../../../../raw/8d0421fb510d3039f3d565648a16c3569d58b90200a58b28b1d7a8860c7584b8) · 版本 `digest-material-8d0421fb510d3039f3d565648a16c3569d58b90200a58b28b1d7a8860c7584b8@1`
  > Repository: stablyai/orca (https://github.com/stablyai/orca) Homepage: https://orca.dev Description: Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). — 原文提取

### [T3 Code vs Orca 架构路线对照：极薄事件溯源控制面 vs 全栈 ADE 工作台（附 Pi / Herdr 迁移体感）](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)

2026-11-19 · 来源：T3 Code (GitHub) · Stably AI (Orca) · Herdr · Pi · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md) · [微信原件](../../../../raw/47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a) · 固定版本 `digest-material-47159f085ea30279b3b2db2951867fb491c9d16837c4d4909b262bb391ff247a@1`

> T3 Code 的思路是“你已经有了好用的 Agent，你缺的只是一块好用的屏幕”。它把精力花在把不同 Agent 的差异抹平、把界面做快、把远程体验做顺。它甚至鼓励你“如果不喜欢就 fork”，官网上的按钮直接叫“Steal our code (legally)”。

> Orca 的思路则是“Agent 已经是你的同事了，同事需要一整套工位”。它不满足于呈现 Agent 的输出，而是给 Agent 配上浏览器、模拟器、任务看板，甚至让 Agent 能反过来操作 Orca 本身。它押注的是这样一个未来：开发者不再是写代码的人，而是一支 Agent 舰队的指挥官

关联一手材料：

- Orca Docs: Native Chat UI, Raw CLI Switching & Multi-Agent Support（Stably AI (Orca)）· [原站](https://orca.dev/docs/agents/native-chat) · [本地原件](../../../../raw/69ccf4419359f4c65851a8c3d81d65fc6da37f6e0fff85af1f4c3dc1d5fb1bd3) · 版本 `digest-material-69ccf4419359f4c65851a8c3d81d65fc6da37f6e0fff85af1f4c3dc1d5fb1bd3@1`
  > Chat UI (native chat) — Orca Docs Orca 145k Plugins Download Search docs ⌘ K Start Here What is Orca? — 原文提取
- Orca Docs: Orchestration (Runs, Tasks, Workers & Experimental Status)（Stably AI (Orca)）· [原站](https://orca.dev/docs/cli/orchestration) · [本地原件](../../../../raw/8db4332c9760d5b94dd6717c2a9819c43c6969246b87f3354f19e90d371b3c5a) · 版本 `digest-material-8db4332c9760d5b94dd6717c2a9819c43c6969246b87f3354f19e90d371b3c5a@1`
  > Orchestration — Orca Docs Orca 145.1k Plugins Download Search docs ⌘ K Start Here What is Orca? — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《T3 Code vs Orca 架构路线对照：极薄事件溯源控制面 vs 全栈…》

- 两个我都听过但是没用过，好奇他们的使用体感是怎样的呢？我用过herdr和pi

关联文章：[《T3 Code vs Orca 架构路线对照：极薄事件溯源控制面 vs 全栈 ADE 工作台（附 Pi / Herdr 迁移体感）》](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)

> 追查结论摘要：观点：同为本地多编程 Agent 管理层，T3 Code 与 Orca 押注相反未来——T3 Code 把自己削薄为确定性的事件溯源控制面（Server + Typed RPC + 隐藏 Git ref 回滚），换取极速跨端审批；Orca 收编 Chat UI、Monaco、浏览器与多代理 DAG 为全栈 ADE，但 Orchestration 仍处 Experimental 命令行阶段。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：X 用户 @Hank\_agli 将 Orca Bot 与 Grok Bot、Muse 及所谓 Claude Due t（疑似 Claude Duet）对比的原始推文，以及梁津晶在播客访谈中提及个人积累超 400 个 worktree（其中超 200 个用于自动化流程）的完整逐字稿未取得可归档一手全文。 [线索](https://x.com/orca_build)（关联：[《Stably AI Orca Bots 全栈拆解：BYOE 宿主机编排、30+ CLI 兼容与提示词软隔离边界》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C13.5%E4%B8%87%E6%98%9FOrca%E8%AE%A9IDE%E4%B9%9F%E8%83%BD%E5%85%BBBot%EF%BC%81%E5%89%8D%E8%B0%B7%E6%AD%8C%E5%8D%8E%E4%BA%BA%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%BC%80%E5%8F%91.md)）
- `not_disclosed`：Stably AI 未公开披露 Orca Enterprise 付费客户数量、ARR、移动端留存指标，以及 Orca Cloud 消息中继服务的运营成本结构。 [线索](https://orca.dev/bots)（关联：[《Stably AI Orca Bots 全栈拆解：BYOE 宿主机编排、30+ CLI 兼容与提示词软隔离边界》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C13.5%E4%B8%87%E6%98%9FOrca%E8%AE%A9IDE%E4%B9%9F%E8%83%BD%E5%85%BBBot%EF%BC%81%E5%89%8D%E8%B0%B7%E6%AD%8C%E5%8D%8E%E4%BA%BA%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%BC%80%E5%8F%91.md)）
- `unavailable`：二手参考资料提及的 DEV Community《Orca: The Agent Development Environment for Running AI Coding Agents in Parallel》及 Flavio Copes 原文链接未在微信原件中附带完整 URL，本工作台直接以 GitHub 官方仓库与官网一手文档替代核查。 [线索](https://github.com/pingdotgg/t3code)（关联：[《T3 Code vs Orca 架构路线对照：极薄事件溯源控制面 vs 全栈 ADE 工作台（附 Pi / Herdr 迁移体感）》](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)）
- `not_disclosed`：T3 Tools（T3 Code）与 Stably AI（Orca）均未公开披露真实月活留存（MAU/DAU）、企业版商业收入或 Orca Cloud / T3 Connect 中继服务的带宽运维成本。 [线索](https://t3.codes)（关联：[《T3 Code vs Orca 架构路线对照：极薄事件溯源控制面 vs 全栈 ADE 工作台（附 Pi / Herdr 迁移体感）》](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)）

- [《Stably AI Orca Bots 全栈拆解：BYOE 宿主机编排、30+ CLI 兼容与提示词软隔离边界》](../../blogs/%E5%88%9A%E5%88%9A%EF%BC%8C13.5%E4%B8%87%E6%98%9FOrca%E8%AE%A9IDE%E4%B9%9F%E8%83%BD%E5%85%BBBot%EF%BC%81%E5%89%8D%E8%B0%B7%E6%AD%8C%E5%8D%8E%E4%BA%BA%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%BC%80%E5%8F%91.md)：已穿透核验 stablyai/orca GitHub 仓库及 v1.4.265–v1.4.272 发布日志、orca.dev/bots 全套官方产品与安全文档、Stably AI 官网与 Y Combinator W22 创始人档案；补充核查其 142,508 Stars 实时体量、Conductor Cloud 关停迁移窗口定位，以及梁津晶访谈 400 worktree 口径与 X 社区对比帖的一手文本缺失边界。
- [《T3 Code vs Orca 架构路线对照：极薄事件溯源控制面 vs 全栈 ADE 工作台（附 Pi / Herdr 迁移体感）》](../../blogs/T3%20Code%20vs%20Orca%EF%BC%9A%E5%90%8C%E6%A0%B7%E6%98%AF%E2%80%9C%E7%AE%A1%E4%B8%80%E7%BE%A4%E7%BC%96%E7%A8%8B%20Agent%E2%80%9D%EF%BC%8C%E5%AE%83%E4%BB%AC%E6%8A%BC%E6%B3%A8%E4%BA%86%E4%B8%A4%E7%A7%8D%E5%AE%8C%E5%85%A8%E4%B8%8D%E5%90%8C%E7%9A%84%E6%9C%AA%E6%9D%A5.md)：已穿透核验 pingdotgg/t3code GitHub 仓库（README、01\_architecture.md、permission-modes.md、remote-access.md 及 t3.codes 官网）、stablyai/orca GitHub 仓库与 orca.dev 官方文档（native-chat、cli/orchestration），并对照 herdr.dev（herdrdev/herdr）与 pi.dev 一手文档补充交互体感与生态定位核查。
