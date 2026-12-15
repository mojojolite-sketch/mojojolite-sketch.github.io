# Guanya Shi

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：CMU 机器人研究所（RI）助理教授、Amazon FAR 研究者；面向极端动态与非线性系统的安全强化学习、敏捷控制与全身运控专家。 CMU 助理教授石冠亚（LeCAR Lab 负责人）官方 X 账号
- 关联账号与官方入口：
  - arXiv Author Index（Guanya Shi）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Shi%2C+Guanya) · 登记对象 `digest-publisher-2ec0e788e27948e4e53b54aa` — CMU 机器人研究所（RI）助理教授、Amazon FAR 研究者；面向极端动态与非线性系统的安全强化学习、敏捷控制与全身运控专家。
  - x（Guanya Shi）：[账号主页](https://x.com/GuanyaShi) · 登记对象 `digest-publisher-fefe47eaa05396cc1ddb495d` — CMU 助理教授石冠亚（LeCAR Lab 负责人）官方 X 账号

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术身份与履历：Guanya Shi（个人主页 [gshi.me](https://gshi.me/)）现任卡内基梅隆大学（CMU）机器人研究所（Robotics Institute）助理教授兼 LeCAR Lab（Learning and Control for Agile Robotics）主任，同时担任亚马逊前沿人工智能与机器人团队（Amazon FAR）Amazon Scholar。2022 年获加州理工学院（Caltech）博士学位（导师 Soon-Jo Chung 与 Yisong Yue），曾获 Simoudis Discovery Prize 等奖项。
- 研究方向与代表作：专注机器学习与控制论交叉领域的敏捷控制、安全强化学习、物理仿真（如 Genesis）及人形机器人全身动态运控；主导 Neural-Fly 等代表工作，并作为合作作者参与 CoRL 2026 Oral 论文 [FPO++ (arXiv:2602.02481)](https://arxiv.org/abs/2602.02481)，推动无似然流匹配策略的在线强化学习闭环。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Carnegie Mellon University (CMU)](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · 任职 / 隶属 · Assistant Professor（rule_verified/verified）
- → [Amazon FAR](../labs/Amazon%20FAR.md) · 任职 / 隶属 · Amazon Scholar（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)

2026-12-03 · 来源：具身纪元 · 原创访谈（附石冠亚 / Kyle Vedder / GS-Playground / RLinf） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md) · [微信原件](../../../../raw/ab084b2bb7dbd1e9be6182523bba9dc2ea40a37664581be6381ac1ec4b172114) · 固定版本 `digest-material-ab084b2bb7dbd1e9be6182523bba9dc2ea40a37664581be6381ac1ec4b172114@1`

> 𝗖𝗹𝗲́𝗼通过 agent 在仿真中开发控制策略、生成示范，做到了打空气曲棍球、颠乒乓球、插销、六只机械臂协同叠杯子等高动态、敏捷的操作，让我们看到了 agent 驱动机器人技能开发的上限远未触顶。这背后代表的是一系列 RUA/agentic Real2Sim2Real 范式的研究，也是 CoRL 最火的话题之一。

> 11 月底，Kyle Vedder 在《The End of Robot Learning and The Last Research Agenda》中强调了另外一条重要路径：在大规模模仿学习预训练之后，在物理仿真中进行 RL 后训练，再回到真实机器人。当 Astra 已经具备一定的 zero-shot 能力，仿真依然可以为模型提供继续试错、改进控制能力的环境。

关联一手材料：

- Guanya Shi on X: Sim2Real 1.0–4.0 范式演进划分（Guanya Shi (CMU LeCAR Lab)）· [原站](https://x.com/GuanyaShi/status/2127958681845113319) · [本地原件](../../../../raw/1c5cae9ca2561a7ede80e5b1b653624f43d8be0db99197470bf58e5709520299) · 版本 `digest-material-1c5cae9ca2561a7ede80e5b1b653624f43d8be0db99197470bf58e5709520299@2`
  > Over a year ago, I introduced "Sim2Real 1.0 to 4.0" to summarize the evolution from MPC to sim2real RL and real2sim2real. — 原文提取

### [Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md)

2026-11-11 · 来源：arXiv:2602.02481 · CoRL 2026 Oral (UC Berkeley / Amazon FAR) · 状态：已整理

[单篇导读（blogs/）](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md) · [微信原件](../../../../raw/011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7) · 固定版本 `digest-material-011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7@1`

> 【信源巡检核心摘要】 CoRL 2026 Oral 报告（Amazon FAR 联合 UC Berkeley、Stanford、CMU、HKU，项目与代码公开于 https://github.com/BrentYi/fpo）。

关联一手材料：

- Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)（CoRL 2026 Oral (Amazon FAR / UC Berkeley / Stanford / CMU)）· [原站](https://arxiv.org/abs/2602.02481) · [本地原件](../../../../raw/011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7) · 版本 `digest-material-011ae5ad5185ffad30357a307fe8d3ecd7700d214e23442b61e8de11617d7ca7@1`
  > 【信源巡检核心摘要】 CoRL 2026 Oral 报告（Amazon FAR 联合 UC Berkeley、Stanford、CMU、HKU，项目与代码公开于 https://github.com/BrentYi/fpo）。 — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Cléo、Astra 与 LiberAI × Kimi 原始一手报告链接缺失：原访谈文提及 Cléo（air hockey / 颠乒乓球 / 六臂叠杯子）、Astra、LiberAI × Kimi（Liber-0 成功率 45% 升至 95%）及 Kimi K3.1 Pro（36 处肩部肌肉力臂错误），但未提供对应论文、代码库或官方博客直链。（关联：[《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)）
- `unavailable`：受访者闭门交流原始逐字稿：NVIDIA 章正宇、Genesis AI 乔怿凌、清华大学贾宇飞及光轮、物原科技、亮源团队的一手访谈内容仅通过具身纪元成稿披露，未单独公开发布逐字稿。（关联：[《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)）
- `pending_verification`：实体关系入库跳过 (光轮智能（Lightwheel） --produces--\> RoboFinals RL Environments)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)）
- `pending_verification`：实体关系入库跳过 (Genesis AI --produces--\> Eden)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)）

- [《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)：已完成对具身纪元原创深度访谈及可触达上游一手出处（石冠亚 X 原帖、Kyle Vedder 博客、GS-Playground 与 RLinf 论文）的核验与建档；未附直链的 Cléo 与 LiberAI × Kimi 细节已显式登记缺口。
- [《Flow Policy Gradients for Robot Control (FPO++): Likelihood-Free Online RL for Expressive Humanoid & Manipulation Policies (CoRL 2026 Oral · arXiv:2602.02481)》](../../blogs/Flow%20Policy%20Gradients%20for%20Robot%20Control%20%28FPO%2B%2B%29_%20Likelihood-Free%20Online%20RL%20for%20Expressive%20Humanoid%20%26%20Manipulat.md)：CoRL 2026 Oral（arXiv:2602.02481，Amazon FAR × UC Berkeley × Stanford × CMU × HKU）提出 FPO++（Flow Policy Optimization），以条件流匹配（CFM）损失差值的 ELBO 代理绕开 Continuous Normalizing Flows 昂贵的 ODE 散度积分，结合分样本比率裁剪（N=8）与非对称信赖域 ASPO（负优势采用 SPO 惩罚）在保持探索熵的同时抑制多步采样策略坍缩，在欠条件人形全身追踪中将成功率由高斯 PPO 的 29.8% 提升至 54.3%，并在 Robomimic/DexMimicGen 微调与 Unitree G1 / Booster T1 10 步真机零样本迁移上超过 DPPO 与 ReinFlow。
