# Karen Liu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：Stanford 大学计算机系教授（Movement Lab 主任）；全身运动控制、物理仿真与灵巧操作专家。
- 关联账号与官方入口：
  - arXiv Author Index（Karen Liu）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Liu%2C+Karen) · 登记对象 `digest-publisher-bae3e9dabfca539a9c0c3d3a` — Stanford 大学计算机系教授（Movement Lab 主任）；全身运动控制、物理仿真与灵巧操作专家。

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术职务与履历：C. Karen Liu 博士毕业于华盛顿大学（University of Washington）计算机科学系，曾任佐治亚理工学院（Georgia Tech）交互计算学院教授，现任斯坦福大学（Stanford University）计算机科学系教授及 [The Movement Lab](https://tml.stanford.edu/) 主任（同时任 Stanford HAI 与 Wu Tsai 人类表现联盟教员）；曾获 ACM SIGGRAPH 杰出青年研究者奖、斯隆研究奖（Sloan Fellowship）及 NSF CAREER Award。
- 研究方向与代表作：长期深耕机器人学、计算机图形学、物理仿真、计算生物力学与人形机器人全身灵巧操作；指导团队发表 [FPO++ (arXiv:2602.02481)](https://arxiv.org/abs/2602.02481)（流匹配策略无似然在线强化学习）与通用运动重定向器 GMR（arXiv:2510.02252）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Stanford University](../labs/Stanford%20University.md) · 任职 / 隶属 · Professor of Computer Science, Director of The Movement Lab（rule_verified/verified）
- → Georgia Institute of Technology · 任职 / 隶属 · Professor（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md)

2026-11-11 · 来源：arXiv:2602.02481 · CoRL 2026 Oral (UC Berkeley / Amazon FAR) · 状态：已整理

[单篇导读（blogs/）](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md) · [微信原件](../../../../raw/011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7) · 固定版本 `digest-material-011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7@1`

> 【信源巡检核心摘要】 CoRL 2026 Oral 报告（Amazon FAR 联合 UC Berkeley、Stanford、CMU、HKU，项目与代码公开于 https://github.com/BrentYi/fpo）。

关联一手材料：

- Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)（CoRL 2026 Oral (Amazon FAR / UC Berkeley / Stanford / CMU)）· [原站](https://arxiv.org/abs/2602.02481) · [本地原件](../../../../raw/011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7) · 版本 `digest-material-011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7@1`
  > 【信源巡检核心摘要】 CoRL 2026 Oral 报告（Amazon FAR 联合 UC Berkeley、Stanford、CMU、HKU，项目与代码公开于 https://github.com/BrentYi/fpo）。 — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- [《Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)》](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md)：CoRL 2026 Oral（arXiv:2602.02481，Amazon FAR × UC Berkeley × Stanford × CMU × HKU）提出 FPO++（Flow Policy Optimization），以条件流匹配（CFM）损失差值的 ELBO 代理绕开 Continuous Normalizing Flows 昂贵的 ODE 散度积分，结合分样本比率裁剪（N=8）与非对称信赖域 ASPO（负优势采用 SPO 惩罚）在保持探索熵的同时抑制多步采样策略坍缩，在欠条件人形全身追踪中将成功率由高斯 PPO 的 29.8% 提升至 54.3%，并在 Robomimic/DexMimicGen 微调与 Unitree G1 / Booster T1 10 步真机零样本迁移上超过 DPPO 与 ReinFlow。
