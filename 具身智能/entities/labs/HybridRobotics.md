# HybridRobotics

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：UC Berkeley Hybrid Robotics Lab 官方 GitHub 组织，托管 supermimic 与 mjlab\_research
- 关联账号与官方入口：
  - GitHub（HybridRobotics）：[账号主页](https://github.com/HybridRobotics) · 登记对象 `digest-publisher-22c4a2eb680e8c59d0d5a753` — UC Berkeley Hybrid Robotics Lab 官方 GitHub 组织，托管 supermimic 与 mjlab\_research

<!-- curated-profile:begin -->
## 背景与核心定位
- 实验室归属：Hybrid Robotics Lab 隶属加州大学伯克利分校（UC Berkeley）机械工程与 EECS 交叉方向，由 Koushil Sreenath 教授领衔，团队包括博士研究员 Qiayuan Liao 等，并与 Pieter Abbeel 组及 BAIR 紧密合作。
- 研究与开源重点：长期深耕双足与人形机器人高动态全身控制、安全控制障碍函数（CBF）及强化学习与可微世界模型结合，代表性开源项目包括 CoRL 2026 最佳论文 SuperMimic（HybridRobotics/supermimic）、mjlab_research 与 BeyondMimic 等，主力真机验证平台为 Unitree G1 与四足平台。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → UC Berkeley · 任职 / 隶属 · Research Lab（rule_verified/verified）
- → [BAIR (Berkeley AI Research)](../labs/BAIR%20%28Berkeley%20AI%20Research%29.md) · 合作 / 联合研发 · SuperMimic · joint\_research（rule_verified/verified）
- ← [Qiayuan Liao](../people/Qiayuan%20Liao.md) · 任职 / 隶属 · PhD Researcher（rule_verified/verified）
- ← Koushil Sreenath · 任职 / 隶属 · Principal Investigator（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [CoRL2026 SuperMimic：用世界模型加速人形机器人控制](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)

2026-11-11 · 来源：UC Berkeley BAIR · CoRL 2026 Oral & HybridRobotics · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md) · [微信原件](../../../../raw/03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32) · 固定版本 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32@1`

> 相比当时最先进的方法，我们将训练所需的 GPU 小时数降低了三个数量级。每次我这么说，大家都会听成“三倍”，连我的导师也不例外。所以我想说清楚：是一千倍，不是三倍。

> 这里展示了大量不同的人类动作。它们差异很大，但执行这些动作的身体没有改变，它们共享同一套动力学。

关联一手材料：

- HybridRobotics/supermimic: Official Open-Source Code Repository（BAIR (UC Berkeley) · HybridRobotics）· [原站](https://github.com/HybridRobotics/supermimic) · [本地原件](../../../../raw/25a0989d24e0bc70a9eabd927a67682b3e9a94d5f4a239a41f3670c571fad709) · 版本 `digest-material-25a0989d24e0bc70a9eabd927a67682b3e9a94d5f4a239a41f3670c571fad709@1`
  > SuperMimic trains a humanoid whole-body motion tracker with one differentiable world model, built on mjlab. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：CoRL 2026 Oral O7 现场演讲原声视频尚未直接提取英文字幕逐字稿，演讲现场的‘20 天内 200+ 社区跟进’、2.5 小时无码复现与实验室未发表延伸方向（700 肌肉模型、100 种物体灵巧搬运等）以现场实录转写为线索，具体指标待对应单篇论文发布后逐一核验。 [线索](https://supermimic.github.io/)（关联：[《CoRL2026 SuperMimic：用世界模型加速人形机器人控制》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）
- `pending_verification`：HybridRobotics/supermimic 已于 2026-11-10 开源完整代码与提交历史（关闭此前代码未开源缺口），但 129,514 段零失败仍为训练集确定性仿真覆盖评测，未见动作泛化率与多随机种子真机连续稳定性日志仍待第三方复现验证。 [线索](https://github.com/HybridRobotics/supermimic)（关联：[《CoRL2026 SuperMimic：用世界模型加速人形机器人控制》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)）

- [《CoRL2026 SuperMimic：用世界模型加速人形机器人控制》](../../blogs/CoRL2026%20SuperMimic%EF%BC%9A%E7%94%A8%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8A%A0%E9%80%9F%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6.md)：已定位 CoRL 2026 Oral O7 演讲关联的官方项目主页 supermimic.github.io 与同步开源仓库 HybridRobotics/supermimic（2026-11-10 创建，Apache-2.0，依赖 HybridRobotics/mjlab\_research）；与站内 2026-10-20 SuperMimic 精读及 2026-10-25 MorphMimic 精读逐项校对算力（1×H100 3h / 2×H100 9.8h vs SONIC 128×L40 168h）与失败率（179/25/0），聚焦开源任务配置与 20 天社区/实验室新进展并更新代码开源状态。
