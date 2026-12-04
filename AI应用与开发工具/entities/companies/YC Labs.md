# YC Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：官方代码托管组织
- 关联账号与官方入口：
  - GitHub（YC Labs）：[账号主页](https://github.com/yc-software) · 登记对象 `digest-publisher-fd85403e0943bd951cdf3323` — 官方代码托管组织

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构定位：Y Combinator 旗下内部应用研发与开源工程实验室，由 Josh France 领衔，团队成员包括 Regan Bell 等工程师。
- 代表成果：2026 年研发并 MIT 开源团队级多人协作代理框架 QM（Quartermaster），解决 YC 内部托管 50+ 个 OpenClaw 风格个人代理后的权限治理、持久化沙盒与跨端协同问题，并与 Olam Labs（S26）联合探索游戏中的 Agent 行为评测。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Josh France](../people/Josh%20France.md) · 任职 / 隶属 · Head of YC Labs（rule_verified/verified）
- → [Y Combinator](../funds/Y%20Combinator.md) · 任职 / 隶属 · Internal R&D and open-source lab（rule_verified/verified）
- ← [Regan Bell](../people/Regan%20Bell.md) · 任职 / 隶属 · Member of Technical Staff（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [We Built An AI Coworker At YC That You Can Use For Free](../../blogs/We%20Built%20An%20AI%20Coworker%20At%20YC%20That%20You%20Can%20Use%20For%20Free.md)

2026-11-28 · 来源：YC Labs (Y Combinator) · GitHub yc-software/qm · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/We%20Built%20An%20AI%20Coworker%20At%20YC%20That%20You%20Can%20Use%20For%20Free.md) · [微信原件](../../../../raw/465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412) · 固定版本 `digest-material-465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412@1`

> In this episode of Full Stack, Josh France and Regan Bell of the YC Labs team walk through how they developed QM, YC’s open source multiplayer agent harness.

关联一手材料：

- yc-software/qm README & Architecture（YC Labs (Y Combinator)）· [原站](https://github.com/yc-software/qm) · [本地原件](../../../../raw/b976a682536ffb885f605b87df82d3efb769bd03d88bd4a2fc048944fcb135b4) · 版本 `digest-material-b976a682536ffb885f605b87df82d3efb769bd03d88bd4a2fc048944fcb135b4@1`
  > A multiplayer agent harness for teams. In Slack and on the web.\<br\> Run it in your own cloud, with your own models and keys. — 原文提取
- yc-software/qm SECURITY.md (Threat Model & Limitations)（YC Labs (Y Combinator)）· [原站](https://github.com/yc-software/qm/blob/main/SECURITY.md) · [本地原件](../../../../raw/21b88c1c4d22e780ceca28177cb8dc416649b446a17e744f0c018358fe46e366) · 版本 `digest-material-21b88c1c4d22e780ceca28177cb8dc416649b446a17e744f0c018358fe46e366@1`
  > QM is designed to isolate each person's data and activity by scope. — 原文提取
- yc-software/qm docs/swarms.md (Agent Swarms Spec)（YC Labs (Y Combinator)）· [原站](https://github.com/yc-software/qm/blob/main/docs/swarms.md) · [本地原件](../../../../raw/c2bb0728e056c730afde6fdbeec6a614b5f2bd08df55bd28b45bc97b5fc75afb) · 版本 `digest-material-c2bb0728e056c730afde6fdbeec6a614b5f2bd08df55bd28b45bc97b5fc75afb@1`
  > A swarm coordinates ordinary QM sessions. The initiating session is its root; workers have their own durable transcripts, runs, identity, and editable JSON character/context. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：YouTube 视频（2e0fJekCBxk）字幕逐字稿因 IP/机器人校验（Sign in to confirm you're not a bot）未能在本地抓回；核心技术机制与参数已由 YC Labs 官方文档全集（agents.txt）与 GitHub 源码仓库（yc-software/qm）一手穿透补全，讲者口述演示细节待后续人工或有 Cookie 环境补录。 [线索](https://www.youtube.com/watch?v=2e0fJekCBxk)（关联：[《We Built An AI Coworker At YC That You Can Use For Free》](../../blogs/We%20Built%20An%20AI%20Coworker%20At%20YC%20That%20You%20Can%20Use%20For%20Free.md)）
- `not_disclosed`：YC Labs 未在开源仓库或文档中披露内部 50+ 代理迁移 QM 后的延迟对比基准、月度 token/算力账单变化及外部企业真实生产留存指标。 [线索](https://github.com/yc-software/qm)（关联：[《We Built An AI Coworker At YC That You Can Use For Free》](../../blogs/We%20Built%20An%20AI%20Coworker%20At%20YC%20That%20You%20Can%20Use%20For%20Free.md)）

- [《We Built An AI Coworker At YC That You Can Use For Free》](../../blogs/We%20Built%20An%20AI%20Coworker%20At%20YC%20That%20You%20Can%20Use%20For%20Free.md)：本次 YouTube 原视频字幕逐字稿受机器人/IP 校验阻断（已登记 unavailable 缺口），已完整抓回并归档 YC Labs 官方技术文档全集（labs.ycombinator.com/qm/agents.txt）、GitHub 开源主仓 README、SECURITY.md 威胁模型与 docs/swarms.md 多代理池规范，纠正此前自动摘要误标的 Bob McGrew / Lightcone 来源标签。
