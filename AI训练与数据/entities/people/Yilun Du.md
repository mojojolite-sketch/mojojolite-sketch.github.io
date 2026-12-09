# Yilun Du

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 个人概况
- 基本信息：Harvard University 助理教授兼 NVIDIA 研究员，曾任教及研究于 MIT 与 UC Berkeley。
- 研究主线：长期深耕能量基模型、扩散生成模型与视频世界模型驱动的通用机器人决策规划，代表作包括 UniPi、Large Video Planner（LVP）及物理对齐后训练框架 PhySpark（arXiv:2612.08573）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Harvard University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Harvard%20Kempner%20Institute.md) · 任职 / 隶属 · Faculty（rule_verified/verified）
- → [NVIDIA](../companies/NVIDIA.md) · 任职 / 隶属 · Researcher（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [PhySpark: Physics-Aligned Post-Training for Video World Models](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)

2026-12-05 · 来源：NVIDIA · UT Austin · JHU · Harvard (arXiv:2612.08573) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md) · [微信原件](../../../../raw/a968289ebe29024ed307d9f4f51be062fe36e88fbdcd5b7e167bae70adb11bf0) · 固定版本 `digest-material-a968289ebe29024ed307d9f4f51be062fe36e88fbdcd5b7e167bae70adb11bf0@1`

> Abstract:While modern video world models generate visually realistic videos, they often struggle to predict object motion and physical interactions accurately.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文尚未公开开源代码仓库链接与 11.29 小时 Isaac Sim / PhysX 合成物理数据集地址，且未披露 2D–3D 协同微调的具体 GPU 卡时与显存开销；跨类别非刚体测试（Physics-IQ Fluid / Magnetism / Optics / Thermodynamics）存在明显负迁移。 [线索](https://arxiv.org/html/2612.08573v1)（关联：[《PhySpark: Physics-Aligned Post-Training for Video World Models》](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)）

- [《PhySpark: Physics-Aligned Post-Training for Video World Models》](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)：基于 arXiv:2612.08573v1 完整 HTML 正文与附录 A–G 及 PDF 首页隶属核验完成拆解：PhySpark 以 11.29 小时 Isaac Sim / PhysX 刚体仿真和 4D 几何 VAE + 共享 DiT 定向注意力实现推理零 3D 分支物理对齐，使 16B Cosmos 3 Nano 在 Physics-IQ Solid Mechanics 追平 64B Cosmos 3 Super（58.24 vs 57.74），并使冻结骨干 RoboTwin 2.0 七任务均值提升 8.6 个百分点；同时完整记录流体/光学/热学负迁移与开源/算力缺口。
