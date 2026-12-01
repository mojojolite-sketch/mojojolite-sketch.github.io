# Liu Cao

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Liu Cao）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Cao%2C+Liu) · 登记对象 `digest-publisher-64bbcd205d275ca83b0186d7`

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与所属机构：清华大学交叉信息研究院（Tsinghua IIIS）研究者，师从 [Mengdi Xu](Mengdi%20Xu.md) 教授，并与大连理工大学、香港中文大学（CUHK）及商业团队 CocoMatrix 开展联合研发。
- 核心研究主业：聚焦人形机器人全身运动控制、人—物交互（HOI）接触感知重定向与多指灵巧移动操作（loco-manipulation），为《Weave: Learning Whole-Body Dexterous Loco-Manipulation from Human-Object Interactions》（[arXiv:2609.16683](https://arxiv.org/abs/2609.16683)）第一作者。
- 代表实证与入口：在 Weave 中采用 SimBaV2 网络与 Muon 优化器统一控制 Unitree G1 的 29 个全身关节与双 Inspire 灵巧手 12 个主动指关节，并开源约 9,000 条（23 小时）带逐帧接触标注的物理执行轨迹，9 类物体仿真已见与未见序列成功率分别达 92.5% 与 65.0%；个人学术主页公开资料未披露，论文见 [arXiv 作者索引](https://arxiv.org/search/?searchtype=author&query=Cao%2C+Liu)。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → Tsinghua University IIIS · 任职 / 隶属 · researcher（rule_verified/verified）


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
