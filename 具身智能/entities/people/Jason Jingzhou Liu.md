# Jason Jingzhou Liu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Jason Jingzhou Liu）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Liu%2C+Jason+Jingzhou) · 登记对象 `digest-publisher-0db93ef4ba71b94668ca916a`
  - arXiv Author Index（Jason Jingzhou Liu）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Liu%2C+Jason) · 登记对象 `digest-publisher-6437536c10340c4f163697e2`

<!-- curated-profile:begin -->
## 背景与核心定位
- 所属机构：美国卡内基梅隆大学（CMU）计算机科学学院机器人研究所（Robotics Institute）博士生，师从 Deepak Pathak 与 Ruslan Salakhutdinov 教授。
- 研究方向：机器人全身移动操作、人类传感示范数据向机械臂—底盘系统的迁移与环境感知策略学习。
- 代表成果：作为第一作者发表 Pixel-UMI（arXiv:2611.03647），提出环境感知重定向（EAR）、重定向误差掩码（REAM）与在线 DAgger 纠偏以实现无碰撞全身操作学习。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Carnegie Mellon University (CMU)](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · 任职 / 隶属 · 论文作者（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)

2026-11-23 · 来源：arXiv:2611.29913 · CMU (MoMa-NMP) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md) · [微信原件](../../../../raw/56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4) · 固定版本 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4@1`

> Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces.

> We train MoMa-NMP on these demonstrations through behavior cloning (BC) followed by privileged on-policy distillation, achieving 87.0% success on our simulation benchmark and 77.5% across 80 trials in unseen real-world scenes.

关联一手材料：

- MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators (arXiv:2611.29913v1)（Carnegie Mellon University (CMU)）· [原站](https://arxiv.org/abs/2611.29913v1) · [本地原件](../../../../raw/28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c) · 版本 `digest-material-28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c@1`
  > Abstract— Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces. — PDF p.1

### [CMU Pixel-UMI 拆解：环境感知全身重定向与离线人类示范的力学边界](../../blogs/Pixel-UMI_%20Learning%20Environment-Aware%20Whole-Body%20Manipulation%20from%20Sensorized%20Human%20Demonstrations.md)

2026-11-06 · 来源：arXiv:2611.03647 · Pixel-UMI · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Pixel-UMI_%20Learning%20Environment-Aware%20Whole-Body%20Manipulation%20from%20Sensorized%20Human%20Demonstrations.md) · [微信原件](../../../../raw/f17a7d8598a711d597a3078df971f99229bc66bcec6bbddb929da1c674c71efb) · 固定版本 `digest-material-f17a7d8598a711d597a3078df971f99229bc66bcec6bbddb929da1c674c71efb@1`

> 【信源巡检核心摘要】 卡内基梅隆大学（CMU）Deepak Pathak 与 Ruslan Salakhutdinov 团队提出 Pixel-UMI 全身移动操作学习管线：通过环境感知重定向（EAR）结合重建场景几何生成无碰撞全身与底盘目标，引入重定向误差感知掩码（REAM）缓解人机视角错配，并配合在线 DAgger 人类纠偏应对富接触交互，在铰接物体、柔性物体、受限空间伸展、全身避障与双臂协同 5 类全身移动操作任务上取得 87.0% 平均任务进度。

关联一手材料：

- Pixel-UMI: Learning Environment-Aware Whole-Body Manipulation from Sensorized Human Demonstrations（CMU (Jason Jingzhou Liu, Tony Tao, Deepak Pathak, Ruslan Salakhutdinov)）· [原站](https://arxiv.org/abs/2611.03647) · [本地原件](../../../../raw/4d69cb9cdff3f2c0c103dda14de565be8b914eb974180845c32d47fc019aa636) · 版本 `digest-material-4d69cb9cdff3f2c0c103dda14de565be8b914eb974180845c32d47fc019aa636@1`
  > 2. Three Core Algorithmic Modules: - Environment-Aware Retargeting (EAR): Combines offline 3D scene geometry reconstructed from human-worn depth/camera recordings with demonstrated human head and gripper trajectories. — 原文提取

### [COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation（情境化全身移动操作可扩展仿真迁移框架）](../../blogs/COWBOY_%20A%20Scalable%20Sim-to-Real%20Framework%20for%20Learning%20Contextual%20Whole-Body%20Manipulation%EF%BC%88%E6%83%85%E5%A2%83%E5%8C%96%E5%85%A8%E8%BA%AB%E7%A7%BB%E5%8A%A8%E6%93%8D%E4%BD%9C%E5%8F%AF%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E8%BF%81%E7%A7%BB%E6%A1%86%E6%9E%B6%EF%BC%89.md)

2026-10-20 · 来源：Carnegie Mellon University (arXiv) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/COWBOY_%20A%20Scalable%20Sim-to-Real%20Framework%20for%20Learning%20Contextual%20Whole-Body%20Manipulation%EF%BC%88%E6%83%85%E5%A2%83%E5%8C%96%E5%85%A8%E8%BA%AB%E7%A7%BB%E5%8A%A8%E6%93%8D%E4%BD%9C%E5%8F%AF%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E8%BF%81%E7%A7%BB%E6%A1%86%E6%9E%B6%EF%BC%89.md) · [微信原件](../../../../raw/fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e) · 固定版本 `digest-material-fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e@1`

> Mobile manipulators must adapt not only to objects, but also to the spatial context in which they appear: where to position the base, how to manipulate, and where to look while navigating surrounding scene geometry.

关联一手材料：

- COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation（Carnegie Mellon University (Jiahui Yang, Jason Jingzhou Liu, Ray Muxin Liu, Deepak Pathak, Ruslan Salakhutdinov et al.)）· [原站](https://arxiv.org/abs/2610.28948v1) · [本地原件](../../../../raw/8b20b3556502a4243ae421ad3eb6045f7bf4d832fe4f40e96998d56fa2ab10f2) · 版本 `digest-material-8b20b3556502a4243ae421ad3eb6045f7bf4d832fe4f40e96998d56fa2ab10f2@1`
  > Abstract:Mobile manipulators must adapt not only to objects, but also to the spatial context in which they appear: where to position the base, how to manipulate, and where to look while navigating surrounding scene geometry. — 原文提取

### DexWild: Dexterous Human Interactions for In-the-Wild Robot Policies

2025-05-12 · 来源：arXiv:2505.07813 · DexWild · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://arxiv.org/abs/2505.07813v2) · [本地原件](../../../../raw/2b920dcaf1600a1340464be516bfc8a46f105935f447928236cbf4c9e5b51abb) · 固定版本 `digest-material-2b920dcaf1600a1340464be516bfc8a46f105935f447928236cbf4c9e5b51abb@1`

> 【信源巡检核心摘要】 Large-scale, diverse robot datasets have emerged as a promising path toward enabling dexterous manipulation policies to generalize to novel environments, but acquiring such datasets presents many challenges.

关联一手材料：

- DexWild: Dexterous Human Interactions for In-the-Wild Robot Policies（Jason Jingzhou Liu）· [原站](https://arxiv.org/abs/2505.07813v2) · [本地原件](../../../../raw/2b920dcaf1600a1340464be516bfc8a46f105935f447928236cbf4c9e5b51abb) · 版本 `digest-material-2b920dcaf1600a1340464be516bfc8a46f105935f447928236cbf4c9e5b51abb@1`
  > 【信源巡检核心摘要】 Large-scale, diverse robot datasets have emerged as a promising path toward enabling dexterous manipulation policies to generalize to novel environments, but acquiring such datasets presents many challenges. — 原文提取

### FACTR: Force-Attending Curriculum Training for Contact-Rich Policy Learning

2025-02-24 · 来源：arXiv:2502.17432 · FACTR · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://arxiv.org/abs/2502.17432v2) · [本地原件](../../../../raw/7650a410fff1213fa7a73733594960cd400b32a13fd852972a22e4d5d9d7bf5c) · 固定版本 `digest-material-7650a410fff1213fa7a73733594960cd400b32a13fd852972a22e4d5d9d7bf5c@1`

> 【信源巡检核心摘要】 Many contact-rich tasks humans perform, such as box pickup or rolling dough, rely on force feedback for reliable execution.

关联一手材料：

- FACTR: Force-Attending Curriculum Training for Contact-Rich Policy Learning（Jason Jingzhou Liu）· [原站](https://arxiv.org/abs/2502.17432v2) · [本地原件](../../../../raw/7650a410fff1213fa7a73733594960cd400b32a13fd852972a22e4d5d9d7bf5c) · 版本 `digest-material-7650a410fff1213fa7a73733594960cd400b32a13fd852972a22e4d5d9d7bf5c@1`
  > 【信源巡检核心摘要】 Many contact-rich tasks humans perform, such as box pickup or rolling dough, rely on force feedback for reliable execution. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：截至 2026-11-23 论文 v1 及项目主页 adamhkan.com/moma-nmp/ 均未公布 GitHub 训练/推理代码仓及 6.66M MoMa-DemoSmith 轨迹数据集下载链接，第三方独立复现条件尚未具备。 [线索](https://adamhkan.com/moma-nmp/)（关联：[《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)）
- `not_disclosed`：9,937 题仿真主基准明确不计机器人连杆自碰撞（robot link-link self-collision is not scored），且真机 80 次试验仅覆盖 LEAP Hand 固定姿态下的 10-DoF 底盘+机械臂到达任务，未包含接触式抓放与动态障碍物。 [线索](https://arxiv.org/abs/2611.29913v1)（关联：[《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)）
- `unavailable`：受沙箱无外网直连约束，未能下载 arXiv:2611.03647 PDF 全文；5 类实机任务各自单项进度、w/o EAR 与 w/o REAM 消融百分点降幅、人类示范采集总条数/小时数以及伴随硬件 Pixel（arXiv:2611.03648）逐关节自由度与相机 BOM 未能直接核查。 [线索](https://arxiv.org/abs/2611.03647)（关联：[《CMU Pixel-UMI 拆解：环境感知全身重定向与离线人类示范的力学边界》](../../blogs/Pixel-UMI_%20Learning%20Environment-Aware%20Whole-Body%20Manipulation%20from%20Sensorized%20Human%20Demonstrations.md)）
- `not_disclosed`：当前公开摘要与技术拆解未披露在线 DAgger 阶段人类实时干预步数占比与单任务平均纠偏工时，尚无法量化核算相对于纯真机遥操作的端到端采集降本倍率。 [线索](https://arxiv.org/abs/2611.03647)（关联：[《CMU Pixel-UMI 拆解：环境感知全身重定向与离线人类示范的力学边界》](../../blogs/Pixel-UMI_%20Learning%20Environment-Aware%20Whole-Body%20Manipulation%20from%20Sensorized%20Human%20Demonstrations.md)）
- `not_disclosed`：arXiv v1 正文与官方项目主页尚未提供开源代码仓库与模型权重下载链接。 [线索](https://cowboy-manip.com/)（关联：[《COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation（情境化全身移动操作可扩展仿真迁移框架）》](../../blogs/COWBOY_%20A%20Scalable%20Sim-to-Real%20Framework%20for%20Learning%20Contextual%20Whole-Body%20Manipulation%EF%BC%88%E6%83%85%E5%A2%83%E5%8C%96%E5%85%A8%E8%BA%AB%E7%A7%BB%E5%8A%A8%E6%93%8D%E4%BD%9C%E5%8F%AF%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E8%BF%81%E7%A7%BB%E6%A1%86%E6%9E%B6%EF%BC%89.md)）
- `not_disclosed`：多教师 DAgger 蒸馏阶段的总 GPU 训练时长与算力成本未在已检索正文片段中披露。 [线索](https://arxiv.org/html/2610.28948v1)（关联：[《COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation（情境化全身移动操作可扩展仿真迁移框架）》](../../blogs/COWBOY_%20A%20Scalable%20Sim-to-Real%20Framework%20for%20Learning%20Contextual%20Whole-Body%20Manipulation%EF%BC%88%E6%83%85%E5%A2%83%E5%8C%96%E5%85%A8%E8%BA%AB%E7%A7%BB%E5%8A%A8%E6%93%8D%E4%BD%9C%E5%8F%AF%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E8%BF%81%E7%A7%BB%E6%A1%86%E6%9E%B6%EF%BC%89.md)）

- [《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)：已获取并核验 arXiv:2611.29913v1 官方 17 页完整论文 PDF（含正文、Tables I-XVIII 及 Appendix A-E）与官方项目主页 adamhkan.com/moma-nmp/。完整拆解 MoMa-DemoSmith 两阶段数据管线（cuRobo 宽松全局路径发现 + Geometric Fabrics 60 Hz 五步动作块局部避障标注，共 6,658,695 条轨迹）、MoMa-NMP 8.70M 参数 PointNet++ 与 Transformer 架构（SE(3) 左右乘相对目标表征 + BC + 16,384 并行环境特权在策略蒸馏）、9,937 题仿真评测（87.0% vs RRTConnect 85.3% / cuRobo 46.9% / M2Diffuser 23.2%）及 10 个未见真机场景 80 次试验（77.5% vs cuRobo 28.8% / RRTConnect 21.3%）；显式登记开源代码与数据集尚未公开及基准不计自碰撞等来源边界。
- [《CMU Pixel-UMI 拆解：环境感知全身重定向与离线人类示范的力学边界》](../../blogs/Pixel-UMI_%20Learning%20Environment-Aware%20Whole-Body%20Manipulation%20from%20Sensorized%20Human%20Demonstrations.md)：已通过 search\_web 核验 arXiv:2611.03647《Pixel-UMI: Learning Environment-Aware Whole-Body Manipulation from Sensorized Human Demonstrations》核心机制（EAR、延迟校准动作分配、REAM 与在线 DAgger）、5 类任务 87.0% 平均任务进度及伴随平台 Pixel（arXiv:2611.03648，\<\$15,000 轮式双臂硬件），并与库内 Ropedia Xperience 2（arXiv:2611.17060）、Maxinsights 与 UMI-Live（arXiv:2610.39385）完成四方路线横比。
- [《COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation（情境化全身移动操作可扩展仿真迁移框架）》](../../blogs/COWBOY_%20A%20Scalable%20Sim-to-Real%20Framework%20for%20Learning%20Contextual%20Whole-Body%20Manipulation%EF%BC%88%E6%83%85%E5%A2%83%E5%8C%96%E5%85%A8%E8%BA%AB%E7%A7%BB%E5%8A%A8%E6%93%8D%E4%BD%9C%E5%8F%AF%E6%89%A9%E5%B1%95%E4%BB%BF%E7%9C%9F%E8%BF%81%E7%A7%BB%E6%A1%86%E6%9E%B6%EF%BC%89.md)：已直接核验 arXiv 2610.28948v1 HTML 正文与官方项目主页 cowboy-manip.com，确认论文由卡内基梅隆大学 Jiahui Yang、Jason Jingzhou Liu、Ray Muxin Liu（共同一作）及 Deepak Pathak、Ruslan Salakhutdinov（共同指导）完成并被 CoRL 2026 录用，提取了 32 自由度硬件配置、三阶段蒸馏机制及仿真与真机实验数据。
- 《DexWild: Dexterous Human Interactions for In-the-Wild Robot Policies》：Large-scale, diverse robot datasets have emerged as a promising path toward enabling dexterous manipulation policies to generalize to novel environments, but acquiring such datasets presents many challenges. While teleoperation provides high-fidelity datasets,…
- 《FACTR: Force-Attending Curriculum Training for Contact-Rich Policy Learning》：Many contact-rich tasks humans perform, such as box pickup or rolling dough, rely on force feedback for reliable execution. However, this force information, which is readily available in most robot arms, is not commonly used in teleoperation and policy learnin…
