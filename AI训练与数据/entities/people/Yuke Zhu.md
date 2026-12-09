# Yuke Zhu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：NVIDIA / UT Austin
- 关联账号与官方入口：
  - arXiv Author Index（Yuke Zhu）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Zhu%2C+Yuke) · 登记对象 `digest-publisher-aea538a5072419423e99fc06` — NVIDIA / UT Austin

<!-- curated-profile:begin -->
## 0. 组织层级定位与关联入口

- 所属板块：[NVIDIA](../companies/NVIDIA.md) → Research · 具身基础模型；[NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md) 联合负责人（Distinguished Scientist，兼 UT Austin 副教授）。
- 科研搭档与代表项目：与 Jim Fan (范麟熙) 共同统筹 GEAR Lab 研发路线（Project GR00T N1 / 1.7 / 2 WAM、SONIC、RoboTTT 及大规模人类视频—仿真数据闭环）；个人主页 [yukezhu.me](https://yukezhu.me/) 与 arXiv 作者索引（`probation`）同步作为一手学术信号入口。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [UT Austin](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/UT%20Austin.md) · 任职 / 隶属 · Faculty / Co-author（rule_verified/verified）
- → [NVIDIA](../companies/NVIDIA.md) · 任职 / 隶属 · 共同导师（rule_verified/verified）
- → [NVIDIA GEAR Lab](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/NVIDIA%20GEAR%20Lab.md) · 实验室联合负责人 (GR00T N1.5)（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [PhySpark: Physics-Aligned Post-Training for Video World Models](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)

2026-12-05 · 来源：NVIDIA · UT Austin · JHU · Harvard (arXiv:2612.08573) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md) · [微信原件](../../../../raw/a968289ebe29024ed307d9f4f51be062fe36e88fbdcd5b7e167bae70adb11bf0) · 固定版本 `digest-material-a968289ebe29024ed307d9f4f51be062fe36e88fbdcd5b7e167bae70adb11bf0@1`

> Abstract:While modern video world models generate visually realistic videos, they often struggle to predict object motion and physical interactions accurately.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- PhySpark: Physics-Aligned Post-Training for Video World Models (Full Paper HTML)（NVIDIA · UT Austin · JHU · Harvard）· [原站](https://arxiv.org/html/2612.08573v1) · [本地原件](../../../../raw/240824eca0fa19a1ebd6ce47a05d8a120b631984aa7ccaef01f75c9da4be781f) · 版本 `digest-material-240824eca0fa19a1ebd6ce47a05d8a120b631984aa7ccaef01f75c9da4be781f@1`
  > While modern video world models generate visually realistic videos, they often struggle to predict object motion and physical interactions accurately. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文尚未公开开源代码仓库链接与 11.29 小时 Isaac Sim / PhysX 合成物理数据集地址，且未披露 2D–3D 协同微调的具体 GPU 卡时与显存开销；跨类别非刚体测试（Physics-IQ Fluid / Magnetism / Optics / Thermodynamics）存在明显负迁移。 [线索](https://arxiv.org/html/2612.08573v1)（关联：[《PhySpark: Physics-Aligned Post-Training for Video World Models》](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)）

- [《PhySpark: Physics-Aligned Post-Training for Video World Models》](../../blogs/PhySpark_%20Physics-Aligned%20Post-Training%20for%20Video%20World%20Models.md)：基于 arXiv:2612.08573v1 完整 HTML 正文与附录 A–G 及 PDF 首页隶属核验完成拆解：PhySpark 以 11.29 小时 Isaac Sim / PhysX 刚体仿真和 4D 几何 VAE + 共享 DiT 定向注意力实现推理零 3D 分支物理对齐，使 16B Cosmos 3 Nano 在 Physics-IQ Solid Mechanics 追平 64B Cosmos 3 Super（58.24 vs 57.74），并使冻结骨干 RoboTwin 2.0 七任务均值提升 8.6 个百分点；同时完整记录流体/光学/热学负迁移与开源/算力缺口。
