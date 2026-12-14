# Kenneth Shaw

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Kenneth Shaw）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Shaw%2C+Kenneth) · 登记对象 `digest-publisher-292697dd07eff425d33e9f70`

<!-- curated-profile:begin -->
## 背景与学术定位
- 教育与任职路径：于卡内基梅隆大学（CMU）机器人研究所获得博士学位（师从 Deepak Pathak），现于 Amazon Frontier AI & Robotics（FAR）与 Jitendra Malik 合作研究，并将出任伊利诺伊大学厄巴纳-香槟分校（UIUC）机械科学与工程系助理教授。
- 研究方向与代表作：专注于低成本灵巧机械手设计与敏捷灵巧操作，是开源灵巧手 LEAP Hand 的主要设计者之一。
- 关联工作：2026 年 11 月联合发表场景级移动操作神经运动规划器 MoMa-NMP（arXiv:2611.29913），实验平台亦搭载 LEAP Hand。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Carnegie Mellon University (CMU)](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · 任职 / 隶属 · Ph.D. in Robotics（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)

2026-11-23 · 来源：arXiv:2611.29913 · CMU (MoMa-NMP) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md) · [微信原件](../../../../raw/56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4) · 固定版本 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4@1`

> Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces.

> We train MoMa-NMP on these demonstrations through behavior cloning (BC) followed by privileged on-policy distillation, achieving 87.0% success on our simulation benchmark and 77.5% across 80 trials in unseen real-world scenes.

关联一手材料：

- MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators (arXiv:2611.29913v1)（Carnegie Mellon University (CMU)）· [原站](https://arxiv.org/abs/2611.29913v1) · [本地原件](../../../../raw/28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c) · 版本 `digest-material-28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c@1`
  > Abstract— Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces. — PDF p.1

### COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation

2026-10-20 · 来源：arXiv:2610.28948 · COWBOY · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://arxiv.org/abs/2610.28948v1) · [本地原件](../../../../raw/fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e) · 固定版本 `digest-material-fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e@1`

> 【信源巡检核心摘要】 Mobile manipulators must adapt not only to objects, but also to the spatial context in which they appear: where to position the base, how to manipulate, and where to look while navigating surrounding scene geometry.

关联一手材料：

- COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation（Deepak Pathak）· [原站](https://arxiv.org/abs/2610.28948v1) · [本地原件](../../../../raw/fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e) · 版本 `digest-material-fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e@1`
  > 【信源巡检核心摘要】 Mobile manipulators must adapt not only to objects, but also to the spatial context in which they appear: where to position the base, how to manipulate, and where to look while navigating surrounding scene geometry. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：截至 2026-11-23 论文 v1 及项目主页 adamhkan.com/moma-nmp/ 均未公布 GitHub 训练/推理代码仓及 6.66M MoMa-DemoSmith 轨迹数据集下载链接，第三方独立复现条件尚未具备。 [线索](https://adamhkan.com/moma-nmp/)（关联：[《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)）
- `not_disclosed`：9,937 题仿真主基准明确不计机器人连杆自碰撞（robot link-link self-collision is not scored），且真机 80 次试验仅覆盖 LEAP Hand 固定姿态下的 10-DoF 底盘+机械臂到达任务，未包含接触式抓放与动态障碍物。 [线索](https://arxiv.org/abs/2611.29913v1)（关联：[《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)）

- [《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)：已获取并核验 arXiv:2611.29913v1 官方 17 页完整论文 PDF（含正文、Tables I-XVIII 及 Appendix A-E）与官方项目主页 adamhkan.com/moma-nmp/。完整拆解 MoMa-DemoSmith 两阶段数据管线（cuRobo 宽松全局路径发现 + Geometric Fabrics 60 Hz 五步动作块局部避障标注，共 6,658,695 条轨迹）、MoMa-NMP 8.70M 参数 PointNet++ 与 Transformer 架构（SE(3) 左右乘相对目标表征 + BC + 16,384 并行环境特权在策略蒸馏）、9,937 题仿真评测（87.0% vs RRTConnect 85.3% / cuRobo 46.9% / M2Diffuser 23.2%）及 10 个未见真机场景 80 次试验（77.5% vs cuRobo 28.8% / RRTConnect 21.3%）；显式登记开源代码与数据集尚未公开及基准不计自碰撞等来源边界。
- 《COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation》：Mobile manipulators must adapt not only to objects, but also to the spatial context in which they appear: where to position the base, how to manipulate, and where to look while navigating surrounding scene geometry. To address this, we present COWBOY, a scalab…
