# Pieter Abbeel

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：UC Berkeley EECS 教授（BAIR 联合主任）、Covariant 联合创始人、Amazon FAR 核心领军研究者；深度强化学习与机器人控制奠基人之一，CoRL 联合发起人。
- 关联账号与官方入口：
  - arXiv Author Index（Pieter Abbeel）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Abbeel%2C+Pieter) · 登记对象 `digest-publisher-98efb7a56c5dad073e9a7da9` — UC Berkeley EECS 教授（BAIR 联合主任）、Covariant 联合创始人、Amazon FAR 核心领军研究者；深度强化学习与机器人控制奠基人之一，CoRL 联合发起人。

<!-- curated-profile:begin -->
## 背景与核心定位
- 任职与履历：Pieter Abbeel，加州大学伯克利分校（UC Berkeley）EECS 教授兼伯克利人工智能实验室（BAIR）联合主任、机器人软件公司 Covariant 联合创始人、Amazon FAR 核心领军研究者及 CoRL 联合发起人。
- 研究聚焦：深度强化学习、模仿学习与机器人控制领域奠基人之一；库内收录其联合 Amazon FAR 与 UC Berkeley 等发表的 CoRL 2026 Oral 论文 FPO++（arXiv:2602.02481），以流匹配 ELBO 代理实现免似然在线 RL，显著提升人形全身追踪与灵巧操作策略稳定性。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Amazon.com, Inc.](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Amazon.com%2C%20Inc..md) · 任职 / 隶属 · Amazon Scholar（rule_verified/verified）
- → [Amazon FAR](../labs/Amazon%20FAR.md) · 任职 / 隶属（rule_verified/verified）
- → [UC Berkeley](../companies/UC%20Berkeley.md) · 任职 / 隶属（rule_verified/verified）
- ← [Wilson Yan](../people/Wilson%20Yan.md) · 师承 · PhD Advisor at UC Berkeley（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md)

2026-11-11 · 来源：arXiv:2602.02481 · CoRL 2026 Oral (UC Berkeley / Amazon FAR) · 状态：已整理

[单篇导读（blogs/）](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md) · [微信原件](../../../../raw/011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7) · 固定版本 `digest-material-011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7@1`

> 【信源巡检核心摘要】 CoRL 2026 Oral 报告（Amazon FAR 联合 UC Berkeley、Stanford、CMU、HKU，项目与代码公开于 https://github.com/BrentYi/fpo）。

关联一手材料：

- Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)（CoRL 2026 Oral (Amazon FAR / UC Berkeley / Stanford / CMU)）· [原站](https://arxiv.org/abs/2602.02481) · [本地原件](../../../../raw/011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7) · 版本 `digest-material-011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7@1`
  > 【信源巡检核心摘要】 CoRL 2026 Oral 报告（Amazon FAR 联合 UC Berkeley、Stanford、CMU、HKU，项目与代码公开于 https://github.com/BrentYi/fpo）。 — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- [《Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)》](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md)：CoRL 2026 Oral（arXiv:2602.02481，Amazon FAR × UC Berkeley × Stanford × CMU × HKU）提出 FPO++（Flow Policy Optimization），以条件流匹配（CFM）损失差值的 ELBO 代理绕开 Continuous Normalizing Flows 昂贵的 ODE 散度积分，结合分样本比率裁剪（N=8）与非对称信赖域 ASPO（负优势采用 SPO 惩罚）在保持探索熵的同时抑制多步采样策略坍缩，在欠条件人形全身追踪中将成功率由高斯 PPO 的 29.8% 提升至 54.3%，并在 Robomimic/DexMimicGen 微调与 Unitree G1 / Booster T1 10 步真机零样本迁移上超过 DPPO 与 ReinFlow。
