# SuperMimic

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
SuperMimic 是由加州大学伯克利分校（UC Berkeley）HybridRobotics 实验室与 BAIR 联合推出的人形机器人通用全身控制开源项目与研究体系，论文入选 CoRL 2026 Oral（arXiv:2610.28480，2026 年 10 月发布）。项目由 Qiayuan Liao 领衔，Pieter Abbeel 与 Koushil Sreenath 共同指导，延续团队前序工作 BeyondMimic 的多动作跟踪路线。其工程实现基于 mjlab 与 MuJoCo Warp，采用单一在线更新的可微 MLP 世界模型结合 SHAC 一阶梯度反向传播与 Critic 回报引导，取代大规模集群无模型 PPO 训练。在 264.56 小时 BONES-SEED 公开动作集上，单张 H100 训练 3 小时即超越 128 卡 L40 训练 7 天的 SONIC 基线回报，双卡 9.8 小时在 129,514 条动作上实现零失败，并零样本迁移至真实 Unitree G1 人形本体。代码以 Apache-2.0 协议在 GitHub 开源（HybridRobotics/supermimic），获逾 2.3k 星标并引发社区在肌肉骨骼模型与稀疏奖励操作方向的广泛复现与扩展。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)

2026-10-20 · 来源：UC Berkeley BAIR · HybridRobotics · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md) · [微信原件](../../../../raw/03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32) · 固定版本 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32@1`

> 相比当时最先进的方法，我们将训练所需的 GPU 小时数降低了三个数量级。

> 因此，SuperMimic 可以在一张 GPU 上用三个小时完成训练，而 SONIC 使用超过一百张 GPU 训练了一周。


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：官方项目页与论文未披露 SONIC 在 L40 集群与 SuperMimic 在 H100 单卡上的实际算力峰值利用率，以及真机 Unitree G1 端侧推理延迟与大样本实机成功率。 [线索](https://supermimic.github.io/)（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `not_disclosed`：129,514 条动作对比基准全部来自双方训练集内部，公开数据未提供大规模未见分布外（OOD）动作库的量化失败率对比。 [线索](https://supermimic.github.io/)（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `unverified_claim`：实体关系入库跳过 (HybridRobotics --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `unverified_claim`：实体关系入库跳过 (Qiayuan Liao --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）

- [《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)：已穿透定位上游一手信源，包括 CoRL 2026 Oral 论文（arXiv:2610.28480，2026-10-20 首版提交，2026-11-19 v3 更新）、官方项目页与算力核算 FAQ（supermimic.github.io）以及 Apache-2.0 开源代码库（HybridRobotics/supermimic），并核验全部量化数据、评测口径与开源实现细节。
