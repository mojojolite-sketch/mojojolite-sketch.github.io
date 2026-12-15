# UC Berkeley Hybrid Robotics Lab

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：—
- 关联账号与官方入口：
  - web（UC Berkeley Hybrid Robotics Lab）：[机构／作者主页](https://hybrid-robotics.berkeley.edu/) · 登记对象 `digest-publisher-d141a2bafdcf5df37675cb52`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [SuperMimic（UC Berkeley BAIR / CoRL 2026）：单个可微世界模型将人形全身控制算力降低超 1,000 倍](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md)

2026-10-20 · 来源：BAIR (UC Berkeley) · SuperMimic (arXiv:2610.28480) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md) · [微信原件](../../../../raw/86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207) · 固定版本 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207@1`

> SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍 一手发布主体：BAIR 原始链接：https://arxiv.org/abs/2610.28480 发布日期：2026-10-20 归属赛道：具身智能 【信源巡检核心摘要】 BAIR（Qiayuan Liao、Pieter Abbeel、Koushil Sreenath 等）提出基于单个可微世界模型的人形机器人全身动作跟踪框架

> Liao、Pieter Abbeel、Koushil Sreenath 等）提出基于单个可微世界模型的人形机器人全身动作跟踪框架 SuperMimic：通过对短时域想象轨迹进行时间反向传播（BPTT）获取解析梯度，仅在 1 张 GPU 上训练 3 小时即可超越需 128 张 GPU 训练 7 天的 SOTA 无模型 PPO 基线（GPU 小时算力消耗减少超 1,000 倍）；在 129,514 段动捕动作基准上经 2 张 GPU 训练 9.8 小时实现

关联一手材料：

- SuperMimic Official Project Page & Compute Accounting FAQ（UC Berkeley BAIR · SuperMimic）· [原站](https://supermimic.github.io/) · [本地原件](../../../../raw/d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0) · 版本 `digest-material-d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0@1`
  > Humanoid whole-body control, trained with one differentiable world model. — 原文提取

### [SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)

2026-10-20 · 来源：UC Berkeley BAIR · HybridRobotics · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md) · [微信原件](../../../../raw/03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32) · 固定版本 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32@1`

> 相比当时最先进的方法，我们将训练所需的 GPU 小时数降低了三个数量级。

> 因此，SuperMimic 可以在一张 GPU 上用三个小时完成训练，而 SONIC 使用超过一百张 GPU 训练了一周。

关联一手材料：

- SuperMimic Official Project Page & Compute Accounting FAQ（UC Berkeley BAIR · SuperMimic）· [原站](https://supermimic.github.io/) · [本地原件](../../../../raw/d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0) · 版本 `digest-material-d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0@1`
  > Humanoid whole-body control, trained with one differentiable world model. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：129,514 段动作（BONES-SEED 264.56 小时）上对比 SONIC 的 0 失败（vs 179 失败）测试均为两者的训练集动作且锁定了确定性仿真环境（摩擦 1.0、无观测噪声与域随机化），仅证明动作库记忆覆盖能力而非未见动作泛化能力；另官方尚未开放可复现的完整训练代码仓与多随机种子真机连续稳定性日志。 [线索](https://arxiv.org/abs/2610.28480)（关联：[《SuperMimic（UC Berkeley BAIR / CoRL 2026）：单个可微世界模型将人形全身控制算力降低超 1,000 倍》](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md)）
- `not_disclosed`：官方项目页与论文未披露 SONIC 在 L40 集群与 SuperMimic 在 H100 单卡上的实际算力峰值利用率，以及真机 Unitree G1 端侧推理延迟与大样本实机成功率。 [线索](https://supermimic.github.io/)（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `not_disclosed`：129,514 条动作对比基准全部来自双方训练集内部，公开数据未提供大规模未见分布外（OOD）动作库的量化失败率对比。 [线索](https://supermimic.github.io/)（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `unverified_claim`：实体关系入库跳过 (HybridRobotics --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `unverified_claim`：实体关系入库跳过 (Qiayuan Liao --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）

- [《SuperMimic（UC Berkeley BAIR / CoRL 2026）：单个可微世界模型将人形全身控制算力降低超 1,000 倍》](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md)：已抓取并归档 SuperMimic 19 页 arXiv:2610.28480v3 论文 PDF 全文及官方项目页 supermimic.github.io；穿透核查 SONIC（128 张 L40 GPU 训练 168 小时、约 21,000 GPU-h、611 小时数据）与 SuperMimic（1 张 H100 训练 3 小时超越 0.90 归一化回报，2 张 H100 训练 9.8 小时在 129,514 段 BONES-SEED 264.56 小时动作实现 0 失败）的硬件与数据口径折算，拆解 0.007–0.011 动力学误差稳定性、\>10 倍至 62 倍想象吞吐加速与 ~64 倍步数降幅，并标注仅平地无地形物体交互、129,514 片段仅测训练集覆盖率与省略外力冲击扰动等边界。
- [《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)：已穿透定位上游一手信源，包括 CoRL 2026 Oral 论文（arXiv:2610.28480，2026-10-20 首版提交，2026-11-19 v3 更新）、官方项目页与算力核算 FAQ（supermimic.github.io）以及 Apache-2.0 开源代码库（HybridRobotics/supermimic），并核验全部量化数据、评测口径与开源实现细节。
