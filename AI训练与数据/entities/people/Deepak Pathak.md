# Deepak Pathak

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Deepak Pathak）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Pathak%2C+Deepak) · 登记对象 `digest-publisher-7a8fe156fc1407c2910e69e4`

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术任职与学历：Deepak Pathak 现任卡内基梅隆大学（CMU）计算机科学学院（机器学习系与机器人研究所）副教授；本科获 IIT 坎普尔分校金质奖章，2019 年于 UC Berkeley 取得计算机科学博士学位（师从 Alyosha Efros 与 Trevor Darrell），曾任 Meta FAIR 研究员。
- 创业职务：2023 年与 CMU 教授 Abhinav Gupta 联合创立具身通用大脑公司 Skild AI 并担任 CEO。
- 研究方向与代表作：专注通用机器人全身控制、自监督好奇心强化学习及人类示范迁移学习，2026 年 11 月联合发表环境感知全身移动操作管线 Pixel-UMI（arXiv:2611.03647）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Skild AI](../companies/Skild%20AI.md) · 任职 / 隶属 · CEO（decision1_verified/verified）
- → [Carnegie Mellon University (CMU)](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · 任职 / 隶属 · 教授/作者（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies

2026-12-07 · 来源：arXiv:2612.11710 · How Should We Scale Visual · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://arxiv.org/abs/2612.11710v1) · [本地原件](../../../../raw/57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794) · 固定版本 `digest-material-57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794@1`

> 【信源巡检核心摘要】 Test-time scaling is increasingly used to improve visual generation, yet it remains unclear how best to select and combine scaling strategies given their tradeoffs in accuracy, latency, throughput, compute cost, and visual quality.

关联一手材料：

- How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies（Deepak Pathak）· [原站](https://arxiv.org/abs/2612.11710v1) · [本地原件](../../../../raw/57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794) · 版本 `digest-material-57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794@1`
  > 【信源巡检核心摘要】 Test-time scaling is increasingly used to improve visual generation, yet it remains unclear how best to select and combine scaling strategies given their tradeoffs in accuracy, latency, throughput, compute cost, and visual quality. — 原文提取

### [Attributes Should Come from Images, Not Class Names: Distribution-Conditioned Attribute Selection for Vision-Language Models](../../blogs/Attributes%20Should%20Come%20from%20Images%2C%20Not%20Class%20Names_%20Distribution-Conditioned%20Attribute%20Selection%20for%20Vision-L.md)

2026-07-21 · 来源：CMU · arXiv:2607.18695 · 状态：已整理

[单篇导读（blogs/）](../../blogs/Attributes%20Should%20Come%20from%20Images%2C%20Not%20Class%20Names_%20Distribution-Conditioned%20Attribute%20Selection%20for%20Vision-L.md) · [微信原件](../../../../raw/2eb664b5b25ba16f59beb1f18f64ad4d38dd2a65cd65bdab49a702bcf3cde8a5) · 固定版本 `digest-material-2eb664b5b25ba16f59beb1f18f64ad4d38dd2a65cd65bdab49a702bcf3cde8a5@1`

> Abstract:A popular route to interpretable zero-shot classification asks a large language model (LLM) to describe each class name and prompts CLIP with the resulting descriptors.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Attributes Should Come from Images, Not Class Names: Distribution-Conditioned Attribute Selection for Vision-Language Models（Carnegie Mellon University (arXiv:2607.18695v2)）· [原站](https://arxiv.org/abs/2607.18695v2) · [本地原件](../../../../raw/a2d92242a6c23f4b6d28544defb0096ff9cb3c67362118fb9c2241589f98c79d) · 版本 `digest-material-a2d92242a6c23f4b6d28544defb0096ff9cb3c67362118fb9c2241589f98c79d@1`
  > A popular route to interpretable zero-shot classification asks a large language model (LLM) to describe each class name and prompts CLIP with the resulting descriptors. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- 《How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies》：Test-time scaling is increasingly used to improve visual generation, yet it remains unclear how best to select and combine scaling strategies given their tradeoffs in accuracy, latency, throughput, compute cost, and visual quality. We study this question by sy…
- [《Attributes Should Come from Images, Not Class Names: Distribution-Conditioned Attribute Selection for Vision-Language Models》](../../blogs/Attributes%20Should%20Come%20from%20Images%2C%20Not%20Class%20Names_%20Distribution-Conditioned%20Attribute%20Selection%20for%20Vision-L.md)：取回 arXiv:2607.18695v2（2026-07-21 提交、2026-08-08 修订，ECCV 2026 PFATCV Workshop 接收）完整 HTML 正文；核实从类名生成描述符（59.47% 降至 15.50%）在脱离类名后崩溃的实验归因，及基于图像分布条件化选择（同池 19.40%、VAW+LSA 23.80%、无上限 45.53% 及 1-shot 60.13% 对比 CoOp 57.15%）全部实验表格与机制边界。
