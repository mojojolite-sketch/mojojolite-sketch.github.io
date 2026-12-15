# RLinf

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：RLinf 具身强化学习训练基建官方主页
- 关联账号与官方入口：
  - website（RLinf）：[机构／作者主页](https://rlinf.org/en/) · 登记对象 `digest-publisher-61ee56ffe8ac32e8fe459fea` — RLinf 具身强化学习训练基建官方主页

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)

2026-12-03 · 来源：具身纪元 · 原创访谈（附石冠亚 / Kyle Vedder / GS-Playground / RLinf） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md) · [微信原件](../../../../raw/ab084b2bb7dbd1e9be6182523bba9dc2ea40a37664581be6381ac1ec4b172114) · 固定版本 `digest-material-ab084b2bb7dbd1e9be6182523bba9dc2ea40a37664581be6381ac1ec4b172114@1`

> 𝗖𝗹𝗲́𝗼通过 agent 在仿真中开发控制策略、生成示范，做到了打空气曲棍球、颠乒乓球、插销、六只机械臂协同叠杯子等高动态、敏捷的操作，让我们看到了 agent 驱动机器人技能开发的上限远未触顶。这背后代表的是一系列 RUA/agentic Real2Sim2Real 范式的研究，也是 CoRL 最火的话题之一。

> 11 月底，Kyle Vedder 在《The End of Robot Learning and The Last Research Agenda》中强调了另外一条重要路径：在大规模模仿学习预训练之后，在物理仿真中进行 RL 后训练，再回到真实机器人。当 Astra 已经具备一定的 zero-shot 能力，仿真依然可以为模型提供继续试错、改进控制能力的环境。

关联一手材料：

- GS-Playground: A High-Throughput Photorealistic Simulator for Vision-Informed Robot Learning（GS-Playground Authors (Tsinghua / RSS 2026)）· [原站](https://arxiv.org/abs/2604.25459) · [本地原件](../../../../raw/d8075f51ae93cee3565e09fbe0c4974e25e378f5e096761ff5401d5962f6f17c) · 版本 `digest-material-d8075f51ae93cee3565e09fbe0c4974e25e378f5e096761ff5401d5962f6f17c@2`
  > Abstract:Embodied AI research is undergoing a shift toward vision-centric perceptual paradigms. — 原文提取
- RLinf: Flexible and Efficient Large-scale Reinforcement Learning via Macro-to-Micro Flow Transformation（RLinf Team）· [原站](https://arxiv.org/abs/2509.15965) · [本地原件](../../../../raw/71a58e902eb0a859bb4d4576dcaecf6994d9cdab9a95d4ce70904bca99b36d17) · 版本 `digest-material-71a58e902eb0a859bb4d4576dcaecf6994d9cdab9a95d4ce70904bca99b36d17@2`
  > Abstract:Reinforcement learning (RL) has demonstrated immense potential in advancing artificial general intelligence, agentic intelligence, and embodied intelligence. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Cléo、Astra 与 LiberAI × Kimi 原始一手报告链接缺失：原访谈文提及 Cléo（air hockey / 颠乒乓球 / 六臂叠杯子）、Astra、LiberAI × Kimi（Liber-0 成功率 45% 升至 95%）及 Kimi K3.1 Pro（36 处肩部肌肉力臂错误），但未提供对应论文、代码库或官方博客直链。（关联：[《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)）
- `unavailable`：受访者闭门交流原始逐字稿：NVIDIA 章正宇、Genesis AI 乔怿凌、清华大学贾宇飞及光轮、物原科技、亮源团队的一手访谈内容仅通过具身纪元成稿披露，未单独公开发布逐字稿。（关联：[《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)）
- `pending_verification`：实体关系入库跳过 (光轮智能（Lightwheel） --produces--\> RoboFinals RL Environments)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)）
- `pending_verification`：实体关系入库跳过 (Genesis AI --produces--\> Eden)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)）

- [《具身仿真范式回归：Sim2Real 4.0、物理可计算性与 RL 后训练沙盒》](../../blogs/%E6%B7%B1%E5%BA%A6%EF%BD%9C%E8%A2%AB%E4%BD%8E%E4%BC%B0%E7%9A%84%E4%BB%BF%E7%9C%9F%E4%B8%BA%E4%BB%80%E4%B9%88%E2%80%9C%E5%8D%B7%E5%9C%9F%E9%87%8D%E6%9D%A5%E2%80%9D.md)：已完成对具身纪元原创深度访谈及可触达上游一手出处（石冠亚 X 原帖、Kyle Vedder 博客、GS-Playground 与 RLinf 论文）的核验与建档；未附直链的 Cléo 与 LiberAI × Kimi 细节已显式登记缺口。
