# Michael Chiang

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 个人履历与工程视角
- 教育与早期经历：成长于台北，后赴加拿大滑铁卢大学（Waterloo）攻读电子工程，曾在 AMD 从事芯片调试（silicon debugging）；大学期间休学与 Jeffrey Morgan 创办 Kitematic，被 Docker 收购后迁往旧金山湾区并主导打造 Docker Desktop。
- 产品与组织方法论：擅长把复杂底层工具收敛为面向开发者的极简命令行体验（先期借 Docker Desktop 习得开发者工具商业化路径，后于 Ollama 推动芯片原厂接纳 llama.cpp 并提前参与新硬件软件使能）；主张「先用 AI 自动化外包运营事务再考虑扩编」以压低管理开销。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Ollama: How A 16 Person Team Serves 10 Million Developers](../../blogs/Ollama_%20How%20A%2016%20Person%20Team%20Serves%2010%20Million%20Developers.md)

2026-12-08 · 来源：Y Combinator · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Ollama_%20How%20A%2016%20Person%20Team%20Serves%2010%20Million%20Developers.md) · [微信原件](../../../../raw/e8625466bc2bcb150d6ddef1e7ba85feb106f560ff27877c447d4363e45afb0b) · 固定版本 `digest-material-e8625466bc2bcb150d6ddef1e7ba85feb106f560ff27877c447d4363e45afb0b@1`

> Ollama (W21) makes it easy to run open-source AI models locally and in the cloud.

> At Startup School Taipei, co-founder Michael Chiang sat down with YC Managing Partner Diana Hu to share how a Kubernetes infrastructure startup became Ollama.


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：对谈中提及日均约数万亿 Token 运行量（a couple trillion tokens per day）、逾 1000 万开发者与 16 人团队规模，但未拆解本地离线运行与云端托管服务各自占用的 Token 比例，亦未披露 Ollama 云端商业化收入、付费转化率及与芯片厂商的商业合作分成模式。 [线索](https://www.youtube.com/watch?v=kVrbqGu1NQM)（关联：[《Ollama: How A 16 Person Team Serves 10 Million Developers》](../../blogs/Ollama_%20How%20A%2016%20Person%20Team%20Serves%2010%20Million%20Developers.md)）

- [《Ollama: How A 16 Person Team Serves 10 Million Developers》](../../blogs/Ollama_%20How%20A%2016%20Person%20Team%20Serves%2010%20Million%20Developers.md)：基于 Y Combinator 官方 YouTube 完整 23m48s 对谈视频逐字稿整理：纠正原占位记录误标来源问题，还原 Ollama 从 YC W21 Kubernetes 安全基础设施（Infra）转型、2023-07-18 Hacker News 评论区冷启动、基于 llama.cpp 深度打通 NVIDIA/AMD/Apple/MediaTek 统一内存硬件适配，以及仅靠 16 名员工服务逾 1000 万开发者并获逾 18 万 GitHub Stars 的工程与组织经验。
