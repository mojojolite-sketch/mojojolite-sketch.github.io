# Mengdi Xu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Mengdi Xu）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Xu%2C+Mengdi) · 登记对象 `digest-publisher-080fe84cafc900078870d428`

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与所属机构：清华大学交叉信息研究院（Tsinghua IIIS）助理教授；本科毕业于清华车辆工程系，博士毕业于 CMU（导师 Ding Zhao），曾任斯坦福 SVL 博士后（合作导师 [李飞飞](李飞飞%20%28Fei-Fei%20Li%29.md) 与 Jiajun Wu），并曾在 Google DeepMind、MIT-IBM Watson AI Lab 与 TRI 研究。
- 核心研究主业：聚焦具身智能、可泛化机器人学习、上下文机器人学习与可信强化学习。
- 代表成果与入口：指导 [Liu Cao](Liu%20Cao.md) 与 [Ruoqu Chen](Ruoqu%20Chen.md) 发表 Weave（[arXiv:2609.16683](https://arxiv.org/abs/2609.16683)），打通人—物交互动捕到 Unitree G1 29+12 自由度协同追踪并开源约 9,000 条接触轨迹，详见 [arXiv 作者索引](https://arxiv.org/search/?searchtype=author&query=Xu%2C+Mengdi)。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Stanford University](../labs/Stanford%20University.md) · 任职 / 隶属 · Postdoctoral Researcher (SVL)（曾任） [已离任/曾任]（rule_verified/verified）
- → Tsinghua University IIIS · 任职 / 隶属 · Assistant Professor（rule_verified/verified）
- → [Carnegie Mellon University (CMU)](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · 任职 / 隶属 · Ph.D. graduate（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Weave: Learning Whole-Body Dexterous Loco-Manipulation from Human-Object Interactions (arXiv:2609.16683)](../../blogs/Weave_%20Learning%20Whole-Body%20Dexterous%20Loco-Manipulation%20from%20Human-Object%20Interactions%20%28arXiv_2609.16683%29.md)

2026-09-21 · 来源：arXiv:2609.16683 · Weave · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Weave_%20Learning%20Whole-Body%20Dexterous%20Loco-Manipulation%20from%20Human-Object%20Interactions%20%28arXiv_2609.16683%29.md) · [微信原件](../../../../raw/6d8e3213f0c29c3435aee94d028174b9f3f2919ea1c0d3fef9f93e514c23371c) · 固定版本 `digest-material-6d8e3213f0c29c3435aee94d028174b9f3f2919ea1c0d3fef9f93e514c23371c@1`

> 【信源巡检核心摘要】 arXiv:2609.16683（清华大学 / 大连理工 / CUHK，Liu Cao、Mengdi Xu、Ruoqu Chen 等）：提出统一全身灵巧移动操作框架 Weave，从人-物交互演示中端到端协同控制人形机器人 29 个全身关节与 12 个主动灵巧手手指关节，打通双足动态平衡与精细多指抓取。

关联一手材料：

- Weave: Learning Whole-Body Dexterous Loco-Manipulation from Human-Object Interactions (arXiv:2609.16683)（arXiv · Tsinghua / CUHK）· [原站](https://arxiv.org/abs/2609.16683) · [本地原件](../../../../raw/593052d04a83591d6136563f86cfc50b1249e3dfc50f04de56b962655b4a5cc4) · 版本 `digest-material-593052d04a83591d6136563f86cfc50b1249e3dfc50f04de56b962655b4a5cc4@1`
  > Abstract—Learning humanoid–object interaction requires co- ordinating whole-body balance, locomotion, and dexterous hand contact to control both robot and object motion. — PDF p.1


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：策略仅在物理仿真器中验证，且直接依赖真值里程计（ground-truth odometry）与真值物体位姿（object pose），尚未蒸馏为纯视觉感知学生策略在实体 Unitree G1 上开展 sim2real 真机评测 [线索](https://arxiv.org/abs/2609.16683)（关联：[《Weave: Learning Whole-Body Dexterous Loco-Manipulation from Human-Object Interactions (arXiv:2609.16683)》](../../blogs/Weave_%20Learning%20Whole-Body%20Dexterous%20Loco-Manipulation%20from%20Human-Object%20Interactions%20%28arXiv_2609.16683%29.md)）

- [《Weave: Learning Whole-Body Dexterous Loco-Manipulation from Human-Object Interactions (arXiv:2609.16683)》](../../blogs/Weave_%20Learning%20Whole-Body%20Dexterous%20Loco-Manipulation%20from%20Human-Object%20Interactions%20%28arXiv_2609.16683%29.md)：已用 arXiv:2609.16683v1 完整 PDF 替换占位摘要：核实 Weave 在 Unitree G1 (29+12 DoF) 仿真环境中以 SimBaV2+Muon 取得 92.5%/65.0% 成功率及约 9,000 条开源接触轨迹，同时明确标注该版本尚未脱离真值位姿进入实体真机测试。
