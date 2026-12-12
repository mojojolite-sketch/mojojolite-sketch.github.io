# Adam Kan

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：CMU 本科生、论文第一作者 Adam Kan 个人主页
- 关联账号与官方入口：
  - Personal Website（Adam Kan）：[机构／作者主页](https://adamhkan.com/) · 登记对象 `digest-publisher-b10b831a50f0678fe7f62197` — Adam Kan 个人主页
  - arXiv Author Index（Adam Kan）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Kan%2C+Adam) · 登记对象 `digest-publisher-55f1e2b90e03dd770e7cf4a6` — CMU 本科生、论文第一作者

<!-- curated-profile:begin -->
## 背景与学术定位
- 所属机构与导师：卡内基梅隆大学（CMU）计算机科学学院本科生及机器人研究者，师从 Deepak Pathak 教授与 Kenneth Shaw。
- 过往合作经历：此前曾受 Tom Funkhouser、Jeannette Bohg 指导，并与 TidyBot++ 作者 Jimmy Wu 合作研究移动操作与安全碰撞规避。
- 代表成果：2026 年 11 月作为第一作者及通讯作者发表场景级移动操作神经运动规划器 MoMa-NMP（arXiv:2611.29913）与大规模数据生成管线 MoMa-DemoSmith。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Carnegie Mellon University (CMU)](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · 任职 / 隶属 · Undergraduate Researcher / First Author（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)

2026-11-23 · 来源：arXiv:2611.29913 · CMU (MoMa-NMP) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md) · [微信原件](../../../../raw/56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4) · 固定版本 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4@1`

> Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces.

> We train MoMa-NMP on these demonstrations through behavior cloning (BC) followed by privileged on-policy distillation, achieving 87.0% success on our simulation benchmark and 77.5% across 80 trials in unseen real-world scenes.

关联一手材料：

- MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators (arXiv:2611.29913v1)（Carnegie Mellon University (CMU)）· [原站](https://arxiv.org/abs/2611.29913v1) · [本地原件](../../../../raw/28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c) · 版本 `digest-material-28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c@1`
  > Abstract— Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces. — PDF p.1
- MoMa-NMP Project Page (Real-World Videos & Overview)（Adam Kan）· [原站](https://adamhkan.com/moma-nmp/) · [本地原件](../../../../raw/58b6b11fba01a26da216b38e7fb347bcf480ca2f413a162b62548121c2ebea5e) · 版本 `digest-material-58b6b11fba01a26da216b38e7fb347bcf480ca2f413a162b62548121c2ebea5e@1`
  > Closed-loop whole-body motion planning from partial depth and LiDAR observations. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：截至 2026-11-23 论文 v1 及项目主页 adamhkan.com/moma-nmp/ 均未公布 GitHub 训练/推理代码仓及 6.66M MoMa-DemoSmith 轨迹数据集下载链接，第三方独立复现条件尚未具备。 [线索](https://adamhkan.com/moma-nmp/)（关联：[《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)）
- `not_disclosed`：9,937 题仿真主基准明确不计机器人连杆自碰撞（robot link-link self-collision is not scored），且真机 80 次试验仅覆盖 LEAP Hand 固定姿态下的 10-DoF 底盘+机械臂到达任务，未包含接触式抓放与动态障碍物。 [线索](https://arxiv.org/abs/2611.29913v1)（关联：[《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)）

- [《MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators》](../../blogs/MoMa-NMP_%20Scene-Scale%20Neural%20Motion%20Planning%20for%20Mobile%20Manipulators.md)：已获取并核验 arXiv:2611.29913v1 官方 17 页完整论文 PDF（含正文、Tables I-XVIII 及 Appendix A-E）与官方项目主页 adamhkan.com/moma-nmp/。完整拆解 MoMa-DemoSmith 两阶段数据管线（cuRobo 宽松全局路径发现 + Geometric Fabrics 60 Hz 五步动作块局部避障标注，共 6,658,695 条轨迹）、MoMa-NMP 8.70M 参数 PointNet++ 与 Transformer 架构（SE(3) 左右乘相对目标表征 + BC + 16,384 并行环境特权在策略蒸馏）、9,937 题仿真评测（87.0% vs RRTConnect 85.3% / cuRobo 46.9% / M2Diffuser 23.2%）及 10 个未见真机场景 80 次试验（77.5% vs cuRobo 28.8% / RRTConnect 21.3%）；显式登记开源代码与数据集尚未公开及基准不计自碰撞等来源边界。
