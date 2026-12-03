# 无际科技 (Wuji Tech)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：托管 wuji-description 官方仓库
- 关联账号与官方入口：
  - GitHub（无际科技 (Wuji Tech)）：[账号主页](https://github.com/wuji-technology) · 登记对象 `digest-publisher-a48e2729ade8876e599c88ac` — 托管 wuji-description 官方仓库

<!-- curated-profile:begin -->
## 公司/主体概况
- 基本信息：无际科技（Wuji Technology，开源组织 github.com/wuji-technology）专注高自由度全直驱五指灵巧手研发，为 Nature Will（自然意志）Natura-1 与清华大学 HandsOn 基准的灵巧手核心硬件供应方。
- 核心产品与规格：主力产品包括 Wuji Hand 1（20 主动自由度、掌指内置微型电驱无耦合连杆）及二代 Wuji Hand 2（Hand 2.1 为 20 主动自由度基础版、Hand 2.2 在五指指尖集成触觉传感器垫，整手重量 580–600 g，出厂标称空载抓握寿命 ≥300,000 次，公开市场参考价约 14,600–16,000 美元）；官方以 MIT 协议在 wuji-technology/wuji-description 开源 URDF、MJCF 与 USD 模型。
- 生态验证边界：Wuji Hand 1 已在 HandsOn 18,000 条 PhysX 遥操语料与 10 策略全量基准中完成评测闭环；Wuji Hand 2（beta1 MJCF）已进入 HandsOn 10,000 条 Newton 原始轨迹数据集，但其跨物理引擎闭环评测得分尚未公开。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Nature Will (自然意志)](../companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) · 供应 / 服务 · Wuji Hand 1 / Wuji Hand 2（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)

2026-11-08 · 来源：Tsinghua C3I Lab · Nature Will (GitHub) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md) · [微信原件](../../../../raw/7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e) · 固定版本 `digest-material-7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e@1`

> layout. This release does not claim 30,000 completed training videos.

> then lexicographically by the original episode ID, and retain the first 200.

关联一手材料：

- Wuji Technology Official Robot Description (wuji-description)（无际科技 (Wuji Tech)）· [原站](https://raw.githubusercontent.com/wuji-technology/wuji-description/main/README.md) · [本地原件](../../../../raw/988074d0e0ddf58408f4d8dcba28fb9da024d88424e3928b8affb20cb85e7652) · 版本 `digest-material-988074d0e0ddf58408f4d8dcba28fb9da024d88424e3928b8affb20cb85e7652@1`
  > URDF, MuJoCo XML (MJCF), and USD models for Wuji hands, plus STEP files and drawings for mechanical integration. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：本次释放的 10,000 条 Newton + Wuji Hand 2 原始轨迹未附带 train/validation 划分、未预先渲染 30,000 段 RGB 训练视频，也未在 10 种基线策略上跑出 Newton/Wuji2 的闭环基准成功率对比分数。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md)（关联：[《HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release》](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)）
- `not_disclosed`：HandsOn 评测器当前的 Newton 集成分支（docs/newton-evaluation.md）仅支持 t09\_insert\_peg 与 t26\_place\_fruit\_in\_bucket 两项任务且仍使用 Wuji1 外观，2026-10-15 在 RTX 5090 上的 90 步 DP 集成测试两项均未达成原生成功，Wuji Hand 2 + Newton 在 Core-50 全量任务上的控制器适配与闭环成功率尚待补齐。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-evaluation.md)（关联：[《HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release》](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)）

- [《HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release》](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)：2026-11-08 HandsOn 团队（清华大学 C3I × 自然意志）在 Hugging Face Cyan666/HandsOn-Datasets 的 newton\_wuji2/ 子目录释放 10,000 条基于 NVIDIA Newton 后端与 Wuji Hand 2（20-DoF）的原始轨迹（50 项 Core 任务各取最短时长 200 条，共 7,077,577 个 30 Hz 时间步、65.53 小时、191.07 GB / 200 个 tar 分片）。结合 HandsOn 主论文导读与 docs/newton-evaluation.md 交叉核查，本次释放将 Wuji Hand 2 与 Newton 推进到了真实遥操轨迹采集层，但存在四重硬边界：其一为未渲染原始 Zarr 回放归档（需用户在 Isaac Sim 5.1 / Lab v2.3.2 上离线重渲染三视角视频），其二为渲染仅恢复位姿而未重跑 Newton 动力学（collection\_meta 的 success 标签不代表新仿真或策略认证），其三为状态/动作维度与 PhysX 52 维 EEF52 不通用且按最短时长筛选会改变时长分布，其四为当前 Newton 闭环评测分支（Isaac Sim 6.0.1.0 / Newton 1.4.0）仅覆盖 2 项任务且仍绑定 Wuji1 外观。
