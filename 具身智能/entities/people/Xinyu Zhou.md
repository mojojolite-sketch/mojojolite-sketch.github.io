# Xinyu Zhou

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Xinyu Zhou）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Zhou%2C+Xinyu) · 登记对象 `digest-publisher-0cc031704615088fff2c16f8`

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与所属机构：密歇根州立大学（Michigan State University）研究者，研究方向覆盖计算机视觉与第一视角机器人操作。
- 代表工作：与 Yifan Li 共同担任 WACV 2027 论文《Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation》第一作者，参与构建 EgoSPT 数据集与 SPOT 评测。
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


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文与 WACV 2027 项目主页的全部实验均为录制视频回放上的离线轨迹误差指标（Pos. L2 / FDE / S@X / Combined@X），未报告真实机械臂闭环抓取放置成功率，也未验证叉子以外物品品类及跨未见场景的迁移效果。 [线索](https://jackyfl.github.io/SP-VTP-project-page/)（关联：[《Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation》](../../blogs/Spatially%20Prompted%20Visual%20Trajectory%20Prediction%20for%20Egocentric%20Manipulation.md)）

- [《Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation》](../../blogs/Spatially%20Prompted%20Visual%20Trajectory%20Prediction%20for%20Egocentric%20Manipulation.md)：已穿透抓取 arXiv:2605.20085v2 全文 PDF（3,472 行）、WACV 2027 项目主页及 2026-11-04 更新版论文 PDF（含连续预测反馈 rollout 实验）与 GitHub 仓 JackYFL/SP-VTP；同时纠正此前自动摘要将标题词 Trajectory 误匹配至创业公司 Trajectory & Sequoia Capital 的主体归属错误。
