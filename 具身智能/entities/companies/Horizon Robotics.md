# Horizon Robotics

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：开源代码与机器人项目组织入口
- 关联账号与官方入口：
  - github（HorizonRobotics (GitHub)）：[账号主页](https://github.com/HorizonRobotics) · 登记对象 `digest-publisher-f6ce2ee6ea72265c97e862b1` — 开源代码与机器人项目组织入口
  - web（Horizon Robotics）：[机构／作者主页](https://www.horizon.auto/) · 登记对象 `digest-publisher-e83ce7bc5a68294c63f220d5`

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 公司概况与资本市场地位：地平线机器人（Horizon Robotics）由前百度深度学习研究院副院长余凯博士于 2015 年创立，总部位于北京，专注于乘用车高级辅助驾驶（ADAS）与高阶自动驾驶（AD）软硬一体计算方案（征程 Journey 系列芯片），并于 2024 年 10 月 24 日在香港联交所主板挂牌上市（HKEX: 09660）。
- 具身智能与世界模型布局：除车载智驾主业外，研发团队（苏志忠、王新疆、刘流等）积极拓展人形机器人全身运动控制与具身数据缩放定律研究。
- 代表性开源与学术成果：2026 年 5 月发布人形全身运动追踪基础模型 HoloMotion-1 技术报告（arXiv:2605.15336），并开源训练仿真套件 HoloMotion 及生成式 3D 物理引擎 EmbodiedGen；2026 年 10 月联合复旦大学（吴祖煊、孙志浩团队）发表 Ego4WAM（arXiv:2609.40341），系统量化第一视角人类视频与仿真数据在世界-动作模型中的对齐边界。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Zuxuan Wu](../people/Zuxuan%20Wu.md) · 产学研联培 (HoloMotion-1)（human_certified/verified）
- ← [Zhihao Sun](../people/Zhihao%20Sun.md) · 合作 / 联合研发 · Ego4WAM joint research [2026-10-09..至今]（rule_verified/verified）
- ← [Liu Liu](../people/Liu%20Liu.md) · 任职 / 隶属（decision1_verified/verified）
- → [逻辑起源](../companies/%E9%80%BB%E8%BE%91%E8%B5%B7%E6%BA%90.md) · 投资 / 领投 [2026-12-10..至今]（rule_verified/verified）
- ← [Xinjiang Wang](../people/Xinjiang%20Wang.md) · 任职 / 隶属（decision1_verified/verified）
- ← 余凯 · 创立（rule_verified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《逻辑起源超亿元天使轮融资与具身端侧代码生成架构（含 Epona 世界模型与 …》（1 条）

关联文章：[《逻辑起源超亿元天使轮融资与具身端侧代码生成架构（含 Epona 世界模型与 Kosmo 空间引擎参考）》](../../blogs/%E5%9B%9B%E5%AE%B6%E4%B8%8A%E5%B8%82%E5%85%AC%E5%8F%B8%E8%B6%85%E4%BA%BF%E5%85%83%E6%8A%BC%E6%B3%A8%EF%BC%8C%E6%89%93%E9%80%A0%E6%9C%BA%E5%99%A8%E4%BA%BA%E2%80%9C%E7%89%A9%E7%90%86%20Claude%20Code%E2%80%9D.md)

- 和我们之前讨论的jev as system 1.5一个思路

> 导读要点：观点：逻辑起源获四家产业链上市公司超亿元押注，以端侧 1.5+0.5 代码闭环架构攻克非标工位部署成本瓶颈；商业化仍待跨工位调试工时实证。

### 🖍️ 摘录与批注：《Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值得 scali…》（1 条）

关联文章：[《Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值得 scaling 的关键维度》](../../blogs/Ego4WAM%EF%BC%9A%E5%BD%93%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E8%BF%88%E5%90%91%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%8C%E6%8E%A2%E7%B4%A2%E6%95%B0%E6%8D%AE%E6%97%B6%E9%95%BF%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%AD%A3%E5%80%BC%E5%BE%97%20scaling%20%E7%9A%84%E5%85%B3%E9%94%AE%E7%BB%B4%E5%BA%A6.md)

> “Ego4WAM 正是沿着这两个问题展开：一方面，将 Egocentric Data 拆解为 Human-Robot Alignment、Data Duration、Task Diversity、以及 Action Supervision 等不同维度；Ego4WAM 通过大规模系统性的实验总结出三个主要结论：任务对齐的人类演示能够改善域外泛化并减少机器人数据需求；数据时长和任务多样性对机器人操作性能有着不同影响；没有动作标签的视频数据也能提供有效的动态先验。Data Duration 与 Task Diversity 是两条不同的 scaling 轴，收益取决于目标能力与任务分布，盲目扩大长尾覆盖甚至可能损害精细操控表现。”


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习](../../blogs/HWM-0%20%E6%8A%80%E6%9C%AF%E6%8A%A5%E5%91%8A%EF%BC%9A%E4%BB%A5%E7%BB%9F%E4%B8%80%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E5%BB%BA%E6%A8%A1%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%80%9A%E7%94%A8%E5%AD%A6%E4%B9%A0.md)

2026-12-15 · 来源：Horizon Robotics World Model Team (arXiv) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/HWM-0%20%E6%8A%80%E6%9C%AF%E6%8A%A5%E5%91%8A%EF%BC%9A%E4%BB%A5%E7%BB%9F%E4%B8%80%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E5%BB%BA%E6%A8%A1%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%80%9A%E7%94%A8%E5%AD%A6%E4%B9%A0.md) · [微信原件](../../../../raw/15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83) · 固定版本 `digest-material-15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83@1`

> 【信源巡检核心摘要】 Building generalist robots requires learning from diverse world experience beyond robot demonstrations.

关联一手材料：

- HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling（Horizon Robotics World Model Team）· [原站](https://arxiv.org/abs/2612.24933v1) · [本地原件](../../../../raw/25c5e3c391ccec4a5079c3539ec9f91b661c63feadf9d2a3e4ab4f17216d004b) · 版本 `digest-material-25c5e3c391ccec4a5079c3539ec9f91b661c63feadf9d2a3e4ab4f17216d004b@1`
  > HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling Horizon Robotics World Model Team Building generalist robots requires learning from diverse world experience beyond robot demonstra- tions. — PDF p.1

### [逻辑起源超亿元天使轮融资与具身端侧代码生成架构（含 Epona 世界模型与 Kosmo 空间引擎参考）](../../blogs/%E5%9B%9B%E5%AE%B6%E4%B8%8A%E5%B8%82%E5%85%AC%E5%8F%B8%E8%B6%85%E4%BA%BF%E5%85%83%E6%8A%BC%E6%B3%A8%EF%BC%8C%E6%89%93%E9%80%A0%E6%9C%BA%E5%99%A8%E4%BA%BA%E2%80%9C%E7%89%A9%E7%90%86%20Claude%20Code%E2%80%9D.md)

2026-12-11 · 来源：逻辑起源 (LogicOrigin) · 有新Newin（原创报道） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%9B%9B%E5%AE%B6%E4%B8%8A%E5%B8%82%E5%85%AC%E5%8F%B8%E8%B6%85%E4%BA%BF%E5%85%83%E6%8A%BC%E6%B3%A8%EF%BC%8C%E6%89%93%E9%80%A0%E6%9C%BA%E5%99%A8%E4%BA%BA%E2%80%9C%E7%89%A9%E7%90%86%20Claude%20Code%E2%80%9D.md) · [微信原件](../../../../raw/02292e29bf38e01100181bb736f2c6577ce6a4269b892bb58d65d2fa00ba0355) · 固定版本 `digest-material-02292e29bf38e01100181bb736f2c6577ce6a4269b892bb58d65d2fa00ba0355@1`

> 凭借这一产品路径，「逻辑起源」近期完成超亿元天使轮融资，由禾赛科技领投，地平线、 阳光电源产业基金仁发投资和华测导航参投。

> 「逻辑起源」想把单台机器人在真实工位摸索出的操作经验沉淀为可复用软件，压低后续客户的现场部署与二次调试成本。

关联一手材料：

- Epona: Autoregressive Diffusion World Model for Autonomous Driving（Horizon Robotics (arXiv)）· [原站](https://arxiv.org/abs/2506.24113) · [本地原件](../../../../raw/173fa9332578b2cdd6b3fecc2e3aa05463ac0ef5d423410e4770edcfb9786497) · 版本 `digest-material-173fa9332578b2cdd6b3fecc2e3aa05463ac0ef5d423410e4770edcfb9786497@1`
  > Abstract:Diffusion models have demonstrated exceptional visual quality in video generation, making them promising for autonomous driving world modeling. — 原文提取

### [HorizonRobotics/RoboOrchardSim（地平线 RoboOrchard 具身仿真套件与 InstructMove 基准开源库）](../../blogs/HorizonRobotics_RoboOrchardSim%EF%BC%88%E5%9C%B0%E5%B9%B3%E7%BA%BF%20RoboOrchard%20%E5%85%B7%E8%BA%AB%E4%BB%BF%E7%9C%9F%E5%A5%97%E4%BB%B6%E4%B8%8E%20InstructMove%20%E5%9F%BA%E5%87%86%E5%BC%80%E6%BA%90%E5%BA%93%EF%BC%89.md)

2026-10-22 · 来源：Horizon Robotics · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/HorizonRobotics_RoboOrchardSim%EF%BC%88%E5%9C%B0%E5%B9%B3%E7%BA%BF%20RoboOrchard%20%E5%85%B7%E8%BA%AB%E4%BB%BF%E7%9C%9F%E5%A5%97%E4%BB%B6%E4%B8%8E%20InstructMove%20%E5%9F%BA%E5%87%86%E5%BC%80%E6%BA%90%E5%BA%93%EF%BC%89.md) · [微信原件](../../../../raw/d9486a9f6448ef83a779604d6c9157162cb6316d81b1fdd60fb201bc72a47f71) · 固定版本 `digest-material-d9486a9f6448ef83a779604d6c9157162cb6316d81b1fdd60fb201bc72a47f71@1`

> GitHub 仓库更新： (Stars: 21, Language: Python)

关联一手材料：

- HorizonRobotics/RoboOrchardSim（Horizon Robotics）· [原站](https://github.com/HorizonRobotics/RoboOrchardSim) · [本地原件](../../../../raw/479e814a66639ab3e1dd12f09600bdbef3f1e49bb54edb4c47fe1a7669890b7e) · 版本 `digest-material-479e814a66639ab3e1dd12f09600bdbef3f1e49bb54edb4c47fe1a7669890b7e@1`
  > dataset. Adjust it if the NVIDIA assets are stored in a different directory. — 原文提取
- 开发者说｜机器人真的听懂指令了吗？InstructMove 让语言成为动作选择的必要条件（Horizon Robotics）· [原站](https://www.horizon.auto/news/technology/480) · [本地原件](../../../../raw/d16f193641d8f50a67a3a409c3a835fab945204f8eff0deb001fc1dda6e3ad2a) · 版本 `digest-material-d16f193641d8f50a67a3a409c3a835fab945204f8eff0deb001fc1dda6e3ad2a@1`
  > 机器人成功完成动作，就意味着它听懂了指令吗？在一些测试场景中，场景里只有一个明显目标，机器人即使不理解指令，也可能仅凭“视觉捷径”完成任务。但在真实生活中，面对多个合理候选目标，机器人必须根据指令判断“操作谁、如何操作”。 — 原文提取

### [Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值得 scaling 的关键维度](../../blogs/Ego4WAM%EF%BC%9A%E5%BD%93%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E8%BF%88%E5%90%91%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%8C%E6%8E%A2%E7%B4%A2%E6%95%B0%E6%8D%AE%E6%97%B6%E9%95%BF%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%AD%A3%E5%80%BC%E5%BE%97%20scaling%20%E7%9A%84%E5%85%B3%E9%94%AE%E7%BB%B4%E5%BA%A6.md)

2026-10-09 · 来源：arXiv:2609.40341 · Ego4WAM · 状态：已整理

[单篇导读（blogs/）](../../blogs/Ego4WAM%EF%BC%9A%E5%BD%93%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E8%BF%88%E5%90%91%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%8C%E6%8E%A2%E7%B4%A2%E6%95%B0%E6%8D%AE%E6%97%B6%E9%95%BF%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%AD%A3%E5%80%BC%E5%BE%97%20scaling%20%E7%9A%84%E5%85%B3%E9%94%AE%E7%BB%B4%E5%BA%A6.md) · [微信原件](../../../../raw/2168953cce4e8d605612b5cc8690420eea1875f01d677093d1a4d5bcd691f9a5) · 固定版本 `digest-material-2168953cce4e8d605612b5cc8690420eea1875f01d677093d1a4d5bcd691f9a5@1`

> 论文题目： Ego4WAM: What Matters When Scaling Egocentric Human Data for Robot Learning?

> 近年来，利用大规模 Egocentric Human Data 提升机器人基础模型的能力，正逐渐成为具身智能领域的重要研究趋势。 人类每天都在不同的环境中与丰富的物体交互，执行不同的任务，而第一视角操作视频天然记录着手部动作、物体交互和场景变化。从 EgoScale 到 Dyna-2，研究者持续扩大第一视角人类操作数据的规模，希望通过海量人类经验突破真实机器人数据采集效率有限的瓶颈。

关联一手材料：

- Ego4WAM: What Matters When Scaling Egocentric Human Data for Robot Learning? (arXiv:2609.40341 & Project Dossier)（Fudan University (Vision and Learning Lab) & Horizon Robotics / arXiv:2609.40341）· [原站](https://arxiv.org/abs/2609.40341) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/drive/folders/1ZIgKmZ2N95-AOAlhhzs2GDQ2iZw3yT4S) · 版本 `digest-material-6d6f90771c734ecd77a621d3449f54f43ec8a75eda40c50bee3f0b58aae20dba@1`
  > PRIMARY SOURCE ARCHIVAL DOSSIER Paper Title: Ego4WAM: What Matters When Scaling Egocentric Human Data for Robot Learning? — 原文提取

### [HoloMotion-1 Technical Report: Humanoid Whole-Body Motion Foundation Model via Hybrid Video & MoCap Corpus (arXiv:2605.15336)](../../blogs/HoloMotion-1%20Technical%20Report_%20Humanoid%20Whole-Body%20Motion%20Foundation%20Model%20via%20Hybrid%20Video%20%26%20MoCap%20Corpus%20%28ar.md)

2026-05-26 · 来源：arXiv:2605.15336 · HoloMotion-1 Technical Report · 状态：已整理

[单篇导读（blogs/）](../../blogs/HoloMotion-1%20Technical%20Report_%20Humanoid%20Whole-Body%20Motion%20Foundation%20Model%20via%20Hybrid%20Video%20%26%20MoCap%20Corpus%20%28ar.md) · [微信原件](../../../../raw/4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa) · 固定版本 `digest-material-4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa@2`

> 【信源巡检核心摘要】 Horizon Robotics 发布人形机器人全身运动追踪基础模型 HoloMotion-1 技术报告（https://arxiv.org/abs/2605.15336）并开源训练与仿真套件 https://github.com/HorizonRobotics/HoloMotion 及生成式 3D 物理世界引擎 https://github.com/HorizonRobotics/EmbodiedGen 。

关联一手材料：

- HoloMotion-1 Technical Report: Humanoid Whole-Body Motion Foundation Model via Hybrid Video & MoCap Corpus (arXiv:2605.15336)（Horizon Robotics）· [原站](https://arxiv.org/abs/2605.15336) · [本地原件](../../../../raw/4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa) · 版本 `digest-material-4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa@2`
  > 【信源巡检核心摘要】 Horizon Robotics 发布人形机器人全身运动追踪基础模型 HoloMotion-1 技术报告（https://arxiv.org/abs/2605.15336）并开源训练与仿真套件 https://github.com/HorizonRobotics/HoloMotion 及生成式 3D 物理世界引擎 https://github.com/HorizonRobotics/EmbodiedGen 。 — 原文提取

### [Progress-Think：面向视觉-语言导航的语义进度推理框架](../../blogs/Progress-Think%EF%BC%9A%E9%9D%A2%E5%90%91%E8%A7%86%E8%A7%89-%E8%AF%AD%E8%A8%80%E5%AF%BC%E8%88%AA%E7%9A%84%E8%AF%AD%E4%B9%89%E8%BF%9B%E5%BA%A6%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)

2026-04-14 · 来源：Horizon Robotics · arXiv:2511.17097 · 状态：已整理

[单篇导读（blogs/）](../../blogs/Progress-Think%EF%BC%9A%E9%9D%A2%E5%90%91%E8%A7%86%E8%A7%89-%E8%AF%AD%E8%A8%80%E5%AF%BC%E8%88%AA%E7%9A%84%E8%AF%AD%E4%B9%89%E8%BF%9B%E5%BA%A6%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md) · [微信原件](../../../../raw/48db28275f17a74234a08d5ff7640348253db844888713f22030c332275d0eaa) · 固定版本 `digest-material-48db28275f17a74234a08d5ff7640348253db844888713f22030c332275d0eaa@1`

关联一手材料：

- Progress-Think: Semantic Progress Reasoning for Vision-Language Navigation（HorizonRobotics RobotLab）· [原站](https://arxiv.org/abs/2511.17097) · [本地原件](../../../../raw/ffe3c4035d012a22cb95e6b13f56ed974f1ffdfcf4475b874aaf3f9d76a35dfd) · 版本 `digest-material-ffe3c4035d012a22cb95e6b13f56ed974f1ffdfcf4475b874aaf3f9d76a35dfd@1`
  > Abstract:Vision-Language Navigation requires agents to act coherently over long horizons by understanding not only local visual context but also how far they have advanced within a multi-step instruction. — 原文提取


## 4. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值得 scali…》

- 是不是意味着在minimal的真机数据下，砸海量人咧数据，甚至砸海量人类仿真数据，泛化能力依旧可以有足够的提高

关联文章：[《Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值得 scaling 的关键维度》](../../blogs/Ego4WAM%EF%BC%9A%E5%BD%93%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E8%BF%88%E5%90%91%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%8C%E6%8E%A2%E7%B4%A2%E6%95%B0%E6%8D%AE%E6%97%B6%E9%95%BF%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%AD%A3%E5%80%BC%E5%BE%97%20scaling%20%E7%9A%84%E5%85%B3%E9%94%AE%E7%BB%B4%E5%BA%A6.md)

> 追查结论摘要：观点：第一人称人类数据扩展须以任务样本密度优先，搭配纯视频预训练与联合注意力可将世界动作模型成功率拉升 4.5 倍；固定百小时真机微调下，均值成功率由 3.15% 升至 14.35%。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：HWM-0 在 Mind2Act World 的组合推理执行子项（Mind2Act）成功率仅 9.73%，在 RoboDojo 的 Generalization 与 Precision 子类仍落后领先策略，报告未给出针对灵巧手与人形全身控制的实机验证数据。（关联：[《HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习》](../../blogs/HWM-0%20%E6%8A%80%E6%9C%AF%E6%8A%A5%E5%91%8A%EF%BC%9A%E4%BB%A5%E7%BB%9F%E4%B8%80%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E5%BB%BA%E6%A8%A1%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%80%9A%E7%94%A8%E5%AD%A6%E4%B9%A0.md)）
- `not_disclosed`：报告未披露预训练与中训练总算力卡时、训练成本以及 7.248B 模型在端侧或边缘机器人硬件上的闭环推理延迟与帧率预算。（关联：[《HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习》](../../blogs/HWM-0%20%E6%8A%80%E6%9C%AF%E6%8A%A5%E5%91%8A%EF%BC%9A%E4%BB%A5%E7%BB%9F%E4%B8%80%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E5%BB%BA%E6%A8%A1%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%80%9A%E7%94%A8%E5%AD%A6%E4%B9%A0.md)）
- `not_disclosed`：逻辑起源本轮天使轮的具体融资金额、投后估值、四家产业方各自出资份额，以及切换工业工位后工程师人数与调试天数的量化缩减对比数据均未公开披露。（关联：[《逻辑起源超亿元天使轮融资与具身端侧代码生成架构（含 Epona 世界模型与 Kosmo 空间引擎参考）》](../../blogs/%E5%9B%9B%E5%AE%B6%E4%B8%8A%E5%B8%82%E5%85%AC%E5%8F%B8%E8%B6%85%E4%BA%BF%E5%85%83%E6%8A%BC%E6%B3%A8%EF%BC%8C%E6%89%93%E9%80%A0%E6%9C%BA%E5%99%A8%E4%BA%BA%E2%80%9C%E7%89%A9%E7%90%86%20Claude%20Code%E2%80%9D.md)）
- `not_disclosed`：逻辑起源于RoboDojo榜单提交的Logic-S0.5目前仅有42项仿真任务成绩（48.40分 / 42.35%成功率），对应的18项真机评测任务（RoboDojo-RealEval）实测成绩尚未公布。 [线索](https://robodojo-benchmark.com/)（关联：[《逻辑起源超亿元天使轮融资与具身端侧代码生成架构（含 Epona 世界模型与 Kosmo 空间引擎参考）》](../../blogs/%E5%9B%9B%E5%AE%B6%E4%B8%8A%E5%B8%82%E5%85%AC%E5%8F%B8%E8%B6%85%E4%BA%BF%E5%85%83%E6%8A%BC%E6%B3%A8%EF%BC%8C%E6%89%93%E9%80%A0%E6%9C%BA%E5%99%A8%E4%BA%BA%E2%80%9C%E7%89%A9%E7%90%86%20Claude%20Code%E2%80%9D.md)）
- `unavailable`：一手获取失败：LogicOrigin 逻辑起源官方网站（产品路线与公司主页） (ValueError) [线索](https://logicorigin.com/)（关联：[《逻辑起源超亿元天使轮融资与具身端侧代码生成架构（含 Epona 世界模型与 Kosmo 空间引擎参考）》](../../blogs/%E5%9B%9B%E5%AE%B6%E4%B8%8A%E5%B8%82%E5%85%AC%E5%8F%B8%E8%B6%85%E4%BA%BF%E5%85%83%E6%8A%BC%E6%B3%A8%EF%BC%8C%E6%89%93%E9%80%A0%E6%9C%BA%E5%99%A8%E4%BA%BA%E2%80%9C%E7%89%A9%E7%90%86%20Claude%20Code%E2%80%9D.md)）
- `unavailable`：一手获取失败：RoboDojo: A Unified Sim-and-Real Benchmark (Logic-S0.5 Leaderboard Submission) (ValueError) [线索](https://robodojo-benchmark.com/)（关联：[《逻辑起源超亿元天使轮融资与具身端侧代码生成架构（含 Epona 世界模型与 Kosmo 空间引擎参考）》](../../blogs/%E5%9B%9B%E5%AE%B6%E4%B8%8A%E5%B8%82%E5%85%AC%E5%8F%B8%E8%B6%85%E4%BA%BF%E5%85%83%E6%8A%BC%E6%B3%A8%EF%BC%8C%E6%89%93%E9%80%A0%E6%9C%BA%E5%99%A8%E4%BA%BA%E2%80%9C%E7%89%A9%E7%90%86%20Claude%20Code%E2%80%9D.md)）
- `not_disclosed`：GitHub 仓库未公开 2026-10-22 当次更新的结构化 Release Notes，亦未披露更长程铰接/柔性体任务路线图及大规模合成数据的算力成本。（关联：[《HorizonRobotics/RoboOrchardSim（地平线 RoboOrchard 具身仿真套件与 InstructMove 基准开源库）》](../../blogs/HorizonRobotics_RoboOrchardSim%EF%BC%88%E5%9C%B0%E5%B9%B3%E7%BA%BF%20RoboOrchard%20%E5%85%B7%E8%BA%AB%E4%BB%BF%E7%9C%9F%E5%A5%97%E4%BB%B6%E4%B8%8E%20InstructMove%20%E5%9F%BA%E5%87%86%E5%BC%80%E6%BA%90%E5%BA%93%EF%BC%89.md)）

- [《HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习》](../../blogs/HWM-0%20%E6%8A%80%E6%9C%AF%E6%8A%A5%E5%91%8A%EF%BC%9A%E4%BB%A5%E7%BB%9F%E4%B8%80%E4%B8%96%E7%95%8C%E5%8A%A8%E4%BD%9C%E5%BB%BA%E6%A8%A1%E6%89%A9%E5%B1%95%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%80%9A%E7%94%A8%E5%AD%A6%E4%B9%A0.md)：已读取本地 51 页 arXiv PDF 文本快照（164,666 bytes），覆盖第 1 节痛点对比、第 2 节三分支 MoT 架构、Table 1 多源语料表、Table 18 参数配置、Figure 5 八项仿真基准汇总与第 5 节局限性；未披露总训练卡时、硬件成本及端侧推理延迟。
- [《逻辑起源超亿元天使轮融资与具身端侧代码生成架构（含 Epona 世界模型与 Kosmo 空间引擎参考）》](../../blogs/%E5%9B%9B%E5%AE%B6%E4%B8%8A%E5%B8%82%E5%85%AC%E5%8F%B8%E8%B6%85%E4%BA%BF%E5%85%83%E6%8A%BC%E6%B3%A8%EF%BC%8C%E6%89%93%E9%80%A0%E6%9C%BA%E5%99%A8%E4%BA%BA%E2%80%9C%E7%89%A9%E7%90%86%20Claude%20Code%E2%80%9D.md)：已交叉核查逻辑起源（上海灵知机器人有限公司）2026年12月10日超亿元天使轮融资及System 1.5+System 0.5架构公开披露、RoboDojo基准榜单Logic-S0.5成绩、禾赛科技2026年Q3财报与Kosmo发布会官网信息、地平线Epona（arXiv:2506.24113）论文及余凯Wintel战略表态、阳光电源2024年12月深交所GDR问询回复与华测导航光伏放样方案，补充合并14位地平线系核心人才创业、InfiniSplat v2/v3对标Atlas、OLATverse入围CVPR 2026最佳论文候选与System 0.5状态回传机制，并完成LogicOrigin System 1.5与库内TypeSafe Jev的跨文档对照。
- [《HorizonRobotics/RoboOrchardSim（地平线 RoboOrchard 具身仿真套件与 InstructMove 基准开源库）》](../../blogs/HorizonRobotics_RoboOrchardSim%EF%BC%88%E5%9C%B0%E5%B9%B3%E7%BA%BF%20RoboOrchard%20%E5%85%B7%E8%BA%AB%E4%BB%BF%E7%9C%9F%E5%A5%97%E4%BB%B6%E4%B8%8E%20InstructMove%20%E5%9F%BA%E5%87%86%E5%BC%80%E6%BA%90%E5%BA%93%EF%BC%89.md)：已穿透核查 GitHub 上游仓库 HorizonRobotics/RoboOrchardSim、Hugging Face 资产数据集 HorizonRobotics/robo\_orchard\_sim\_assets、上游 arXiv 论文（2608.22990，2026-08-24 提交）及地平线官方技术解读（2026-09-23），确认该仓库以 Apache-2.0 协议开源，采用 Python 3.11 + Isaac Sim 5.1.0 + Isaac Lab + cuRobo v0.7.6 技术栈，承载 InstructMove 指令跟随评测基准与 MCAP 专家轨迹合成管线。
- [《Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值得 scaling 的关键维度》](../../blogs/Ego4WAM%EF%BC%9A%E5%BD%93%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E8%BF%88%E5%90%91%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%8C%E6%8E%A2%E7%B4%A2%E6%95%B0%E6%8D%AE%E6%97%B6%E9%95%BF%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%AD%A3%E5%80%BC%E5%BE%97%20scaling%20%E7%9A%84%E5%85%B3%E9%94%AE%E7%BB%B4%E5%BA%A6.md)：已穿透微信二手编译稿（human five），完整核查并归档复旦大学（吴祖煊、孙志浩）与地平线（苏志忠、王新疆、刘流等）发表的一手论文《Ego4WAM: What Matters When Scaling Egocentric Human Data for Robot Learning?》（arXiv:2609.40341）、项目主页（https://sunzhihao18.github.io/Ego4WAM/）与 HuggingFace 模型库（HorizonRobotics/Ego4WAM），提取完整实验表（Table 1、Table 2、Figure 5 及 Piper 双臂真机 6 项任务数据），并结合本工作台具身智能与 AI 训练数据证据链深度回应用户关于「Minimal 真机数据下砸海量人类数据与海量人类仿真数据的泛化边界」追问。
- [《HoloMotion-1 Technical Report: Humanoid Whole-Body Motion Foundation Model via Hybrid Video & MoCap Corpus (arXiv:2605.15336)》](../../blogs/HoloMotion-1%20Technical%20Report_%20Humanoid%20Whole-Body%20Motion%20Foundation%20Model%20via%20Hybrid%20Video%20%26%20MoCap%20Corpus%20%28ar.md)：Horizon Robotics 发布人形机器人全身运动追踪基础模型 HoloMotion-1 技术报告（https://arxiv.org/abs/2605.15336）并开源训练与仿真套件 https://github.com/HorizonRobotics/HoloMotion 及生成式 3D 物理世界引擎 https://github.com/HorizonRobotics/EmbodiedGen 。采用稀疏混合专家（Sparse MoE Transformer）骨干网络，结合海量野外人类视频三维重建轨迹与…
- [《Progress-Think：面向视觉-语言导航的语义进度推理框架》](../../blogs/Progress-Think%EF%BC%9A%E9%9D%A2%E5%90%91%E8%A7%86%E8%A7%89-%E8%AF%AD%E8%A8%80%E5%AF%BC%E8%88%AA%E7%9A%84%E8%AF%AD%E4%B9%89%E8%BF%9B%E5%BA%A6%E6%8E%A8%E7%90%86%E6%A1%86%E6%9E%B6.md)：原巡检 URL 为项目静态动图 progress-think.gif，已穿透至对应 arXiv:2511.17097v2 HTML 全文（2025 年 11 月 21 日首次提交，2026 年 4 月 14 日修订）核对架构与 Table 1/2/3 实测指标。
