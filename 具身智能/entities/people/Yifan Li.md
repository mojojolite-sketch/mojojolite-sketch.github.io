# Yifan Li

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：共同一作 一作官方主页 代码仓库维护者
- 关联账号与官方入口：
  - GitHub（Yifan Li）：[账号主页](https://github.com/JackYFL) · 登记对象 `digest-publisher-ea5e49847780f875f0b1ac2e` — 代码仓库维护者
  - Official Site（Yifan Li）：[机构／作者主页](https://jackyfl.github.io/) · 登记对象 `digest-publisher-172968f3c481e2181aa880c6` — 一作官方主页
  - arXiv Author Index（Yifan Li）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Li%2C+Yifan) · 登记对象 `digest-publisher-56e934461ee7f3cc088e6c57` — 共同一作

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与所属机构：密歇根州立大学（Michigan State University）研究者，主攻第一视角视觉轨迹预测与具身操作策略。
- 代表工作：与 Xinyu Zhou 共同担任 WACV 2027 论文《Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation》第一作者，负责 EgoSPT 数据管线、SPOT 模型及 JackYFL/SP-VTP 开源代码维护。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → Michigan State University · 任职 / 隶属 · Co-first Author / Researcher（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation](../../blogs/Spatially%20Prompted%20Visual%20Trajectory%20Prediction%20for%20Egocentric%20Manipulation.md)

2026-05-19 · 来源：MSU · NVIDIA Research (WACV 2027 / arXiv:2605.20085) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Spatially%20Prompted%20Visual%20Trajectory%20Prediction%20for%20Egocentric%20Manipulation.md) · [微信原件](../../../../raw/d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777) · 固定版本 `digest-material-d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777@1`

> Language instructions offer a flexible way to specify task semantics but can become ambiguous in cluttered scenes containing multiple visually similar objects and candidate targets. We study Spatially Prompted Visual Trajectory Prediction (SP-VTP), an open-loop setting in which points or bounding boxes in the first egocentric frame specify an object--target pair and condition the prediction of future 3D end-effector (EE) trajectory chunks.

关联一手材料：

- Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation（Yunhao Ge）· [原站](https://arxiv.org/abs/2605.20085v2) · [本地原件](../../../../raw/d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777) · 版本 `digest-material-d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777@1`
  > Language instructions offer a flexible way to specify task semantics but can become ambiguous in cluttered scenes containing multiple visually similar objects and candidate targets. We study Spatially Prompted Visual Trajectory Prediction (SP-VTP), an open-loop setting in which points or bounding boxes in the first egocentric frame specify an object--target pair and condition the prediction of future 3D end-effector (EE) trajectory chunks. — 原文提取
- Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation (arXiv PDF Full Text)（Michigan State University · NVIDIA Research）· [原站](https://arxiv.org/pdf/2605.20085) · [本地原件](../../../../raw/23140b11bf532bc695811aefdbee7625b9a4465e9718175991c2ae834ff88c25) · 版本 `digest-material-23140b11bf532bc695811aefdbee7625b9a4465e9718175991c2ae834ff88c25@1`
  > Figure 1. Motivation for SP-VTP. Language instructions can be ambiguous when multiple visually similar objects and candidate targets appear in a cluttered scene. — PDF p.1
- SP-VTP WACV 2027 Updated Paper PDF (with Autoregressive Rollout)（Michigan State University · NVIDIA Research）· [原站](https://jackyfl.github.io/SP-VTP-project-page/static/spvtp-paper.pdf) · [本地原件](../../../../raw/e00dc1e0d53d157eb0053f9f06fba7fb5bc62ef2f7d83570e6670d630140df8a) · 版本 `digest-material-e00dc1e0d53d157eb0053f9f06fba7fb5bc62ef2f7d83570e6670d630140df8a@1`
  > Figure 1. Motivation for SP-VTP. Language instructions can be ambiguous when multiple visually similar objects and candidate targets appear in a cluttered scene. — PDF p.1
- JackYFL/SP-VTP Official Code Repository（Michigan State University · NVIDIA Research）· [原站](https://github.com/JackYFL/SP-VTP) · [本地原件](../../../../raw/93f02108ff90ff39ad567a1d0a4dd6980e77a3401edf4a7dbdabb14f8f56d03e) · 版本 `digest-material-93f02108ff90ff39ad567a1d0a4dd6980e77a3401edf4a7dbdabb14f8f56d03e@1`
  > \> TL;DR — A spatial prompt on the first frame specifies which object to pick and where to place it. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文与 WACV 2027 项目主页的全部实验均为录制视频回放上的离线轨迹误差指标（Pos. L2 / FDE / S@X / Combined@X），未报告真实机械臂闭环抓取放置成功率，也未验证叉子以外物品品类及跨未见场景的迁移效果。 [线索](https://jackyfl.github.io/SP-VTP-project-page/)（关联：[《Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation》](../../blogs/Spatially%20Prompted%20Visual%20Trajectory%20Prediction%20for%20Egocentric%20Manipulation.md)）

- [《Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation》](../../blogs/Spatially%20Prompted%20Visual%20Trajectory%20Prediction%20for%20Egocentric%20Manipulation.md)：已穿透抓取 arXiv:2605.20085v2 全文 PDF（3,472 行）、WACV 2027 项目主页及 2026-11-04 更新版论文 PDF（含连续预测反馈 rollout 实验）与 GitHub 仓 JackYFL/SP-VTP；同时纠正此前自动摘要将标题词 Trajectory 误匹配至创业公司 Trajectory & Sequoia Capital 的主体归属错误。
