# Voxel51

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：AI 视觉与物理 AI 数据策展平台开发商
- 关联账号与官方入口：
  - Official Website（Voxel51）：[机构／作者主页](https://voxel51.com/) · 登记对象 `digest-publisher-885cb4a28c9447d8664b4898` — AI 视觉与物理 AI 数据策展平台开发商

<!-- curated-profile:begin -->
总部位于美国密歇根州安娜堡（Ann Arbor）的视觉与物理 AI 数据管理软件公司，由密歇根大学教授 Jason Corso（CSO）与 Brian Moore（CEO）于 2016 年联合创立，2024 年 5 月完成由 Bessemer Venture Partners 领投的 \$30M B 轮融资。核心产品为开源与企业级数据策展平台 FiftyOne，近年来重点面向具身智能与自动驾驶团队提供 LeRobot、MCAP 等多模态轨迹嵌入可视化、冗余样本聚类去重与失败切片诊断能力。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [机器人策略训练数据综述：缩放律错配、六大提效杠杆与产线微调实证](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)

2026-12-03 · 来源：Voxel51 (Mohamad Louai Shehab) · Original Technical Survey & 9 Verified Primary Papers · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md) · [微信原件](../../../../raw/61d8ee7eac25634bd5dfd4dc3cb74fb00078fda814c4e40f6b7c9ee3209386a8) · 固定版本 `digest-material-61d8ee7eac25634bd5dfd4dc3cb74fb00078fda814c4e40f6b7c9ee3209386a8@1`

> 增加机器人训练数据的时长，并不能可靠地提高策略成功率。跨场景、物体和任务的多样性更加重要。Lin 等人的研究发现，当每个环境中的示范数据超过约 50 条后，性能提升就变得非常有限。

> 机器人领域已经出现了Scaling Laws，但这些定律预测的是验证损失（Validation Loss）。在 EgoScale 的实验环境中，验证损失与成功率存在相关性，但在 ABC 研究的 16 个检查点中，验证损失与真实世界成功率并无相关性（r = −0.04）。

关联一手材料：

- How Much Data Does Your Robot Policy Actually Need? · Voxel51（Mohamad Louai Shehab）· [原站](https://voxel51.com/blog/robot-policy-training-data) · [本地原件](../../../../raw/feb340788a7307f4f010ced4584611756811da80dc1c53a68118c11a90a27545) · 版本 `digest-material-feb340788a7307f4f010ced4584611756811da80dc1c53a68118c11a90a27545@1`
  > How Much Data Does Your Robot Policy Actually Need? — 原文提取
- Sim-to-Real Gap: How to Diagnose Robot Policy Failures（Voxel51 · Mohamad Louai Shehab）· [原站](https://voxel51.com/blog/sim-to-real-gap-diagnosis) · [本地原件](../../../../raw/b0481ac7b249b520875e3b47f9dbd39f94c18bd2eba66a18489ef30bfa996e33) · 版本 `digest-material-b0481ac7b249b520875e3b47f9dbd39f94c18bd2eba66a18489ef30bfa996e33@1`
  > Mohamad Louai Shehab is a postdoctoral researcher in the Robotics Department at the University of Michigan. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Deepak Pathak（Skild AI）2026 年 AI Engineer 演讲视频页面返回脚本壳，未能自动提取完整逐字稿，仅核验视频标题与引用归属。 [线索](https://www.youtube.com/watch?v=jFHteJjRl8A)（关联：[《机器人策略训练数据综述：缩放律错配、六大提效杠杆与产线微调实证》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `pending_verification`：原文参考资料中仅列书目未附直链的文献（Ken Goldberg Science Robotics 2025 与 ICRA 2026 主旨演讲、Jim Fan MACHINA 2026 主旨演讲、Physical Intelligence π\*0.6、SCIZOR、DemInf、Geometric Entropy、Is Diversity All You Need）本次仅核验摘要或 Voxel51 转述口径，未逐页审计 PDF 全文实验表。 [线索](https://voxel51.com/blog/robot-policy-training-data)（关联：[《机器人策略训练数据综述：缩放律错配、六大提效杠杆与产线微调实证》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `not_disclosed`：Dream Machines 与 Voxel51 均未披露工业现场连续无监督运行千小时级平均无故障时间（MTBF）及跨多厂区产线泛化数据。 [线索](https://dream-machines.eu/blog/pi05-fine-tuning)（关联：[《机器人策略训练数据综述：缩放律错配、六大提效杠杆与产线微调实证》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `pending_verification`：实体关系入库跳过 (Mohamad Louai Shehab --affiliated\_with--\> Voxel51)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《机器人策略训练数据综述：缩放律错配、六大提效杠杆与产线微调实证》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `pending_verification`：实体关系入库跳过 (Seohong Park --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《机器人策略训练数据综述：缩放律错配、六大提效杠杆与产线微调实证》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `pending_verification`：实体关系入库跳过 (Ken Goldberg --founded--\> Ambi Robotics)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《机器人策略训练数据综述：缩放律错配、六大提效杠杆与产线微调实证》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）

- [《机器人策略训练数据综述：缩放律错配、六大提效杠杆与产线微调实证》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)：已穿透公众号「human five」转载线索至原发英文博客 Voxel51（Mohamad Louai Shehab，2026-11-04），并逐一拉取核验 EgoScale (arXiv:2602.16710)、ABC (arXiv:2606.27375)、Dream Machines π0.5 微调实证、Seohong Park《Behavioral cloning mystery》、Lin et al. (arXiv:2410.18647)、CUPID (arXiv:2506.19121)、DataMIL (arXiv:2505.09603)、Mulligan (arXiv:2610.05882)、Voxel51 Sim-to-Real Gap 及 Google DeepMind IMO 博客原文；发现 Dream Machines 干预实验与服务推理设置的关键边界条件。
