# HybridRobotics

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：—
- 关联账号与官方入口：
  - github（HybridRobotics）：[账号主页](https://github.com/HybridRobotics) · 登记对象 `digest-publisher-22c4a2eb680e8c59d0d5a753`

<!-- curated-profile:begin -->
## 背景与核心定位
- 实验室归属：Hybrid Robotics Lab 隶属加州大学伯克利分校（UC Berkeley）机械工程与 EECS 交叉方向，由 Koushil Sreenath 教授领衔，团队包括博士研究员 Qiayuan Liao 等，并与 Pieter Abbeel 组及 BAIR 紧密合作。
- 研究与开源重点：长期深耕双足与人形机器人高动态全身控制、安全控制障碍函数（CBF）及强化学习与可微世界模型结合，代表性开源项目包括 CoRL 2026 最佳论文 SuperMimic（HybridRobotics/supermimic）、mjlab_research 与 BeyondMimic 等，主力真机验证平台为 Unitree G1 与四足平台。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [UC Berkeley](../companies/UC%20Berkeley.md) · 任职 / 隶属 · Research Lab（rule_verified/verified）
- → [BAIR (Berkeley AI Research)](../labs/BAIR%20%28Berkeley%20AI%20Research%29.md) · 合作 / 联合研发 · SuperMimic · joint\_research（rule_verified/verified）
- ← [Qiayuan Liao](../people/Qiayuan%20Liao.md) · 任职 / 隶属 · PhD Researcher（rule_verified/verified）
- ← Koushil Sreenath · 任职 / 隶属 · Principal Investigator（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)

2026-10-20 · 来源：UC Berkeley BAIR · HybridRobotics · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md) · [微信原件](../../../../raw/03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32) · 固定版本 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32@1`

> 相比当时最先进的方法，我们将训练所需的 GPU 小时数降低了三个数量级。

> 因此，SuperMimic 可以在一张 GPU 上用三个小时完成训练，而 SONIC 使用超过一百张 GPU 训练了一周。

关联一手材料：

- HybridRobotics/supermimic: Official Open-Source Code Repository（BAIR (UC Berkeley) · HybridRobotics）· [原站](https://github.com/HybridRobotics/supermimic) · [本地原件](../../../../raw/25a0989d24e0bc70a9eabd927a67682b3e9a94d5f4a239a41f3670c571fad709) · 版本 `digest-material-25a0989d24e0bc70a9eabd927a67682b3e9a94d5f4a239a41f3670c571fad709@1`
  > SuperMimic trains a humanoid whole-body motion tracker with one differentiable world model, built on mjlab. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：官方项目页与论文未披露 SONIC 在 L40 集群与 SuperMimic 在 H100 单卡上的实际算力峰值利用率，以及真机 Unitree G1 端侧推理延迟与大样本实机成功率。 [线索](https://supermimic.github.io/)（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `not_disclosed`：129,514 条动作对比基准全部来自双方训练集内部，公开数据未提供大规模未见分布外（OOD）动作库的量化失败率对比。 [线索](https://supermimic.github.io/)（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `unverified_claim`：实体关系入库跳过 (HybridRobotics --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `unverified_claim`：实体关系入库跳过 (Qiayuan Liao --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）

- [《SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)：已穿透定位上游一手信源，包括 CoRL 2026 Oral 论文（arXiv:2610.28480，2026-10-20 首版提交，2026-11-19 v3 更新）、官方项目页与算力核算 FAQ（supermimic.github.io）以及 Apache-2.0 开源代码库（HybridRobotics/supermimic），并核验全部量化数据、评测口径与开源实现细节。
