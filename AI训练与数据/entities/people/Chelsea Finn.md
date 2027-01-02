# Chelsea Finn

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：Stanford University 教授。
- 关联账号与官方入口：
  - Personal Site（Chelsea Finn）：[账号主页](https://cbfinn.github.io/) · 登记对象 `digest-publisher-315c10db29a29dca74d01897` — Stanford University 教授。

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术任职与师承：斯坦福大学（Stanford University）计算机科学与电子工程系教授（兼任 IRIS Lab 主任），本科毕业于 MIT EECS，博士毕业于 UC Berkeley（师从 Sergey Levine 与 Pieter Abbeel），曾于 Google Brain / DeepMind 担任研究科学家；早期以元学习（MAML）及基于视觉的机器人操作学习奠定学术声誉。
- 产业创业与核心角色：2024 年联合创立具身智能基础模型独角兽 Physical Intelligence（Pi，与 Karol Hausman、Sergey Levine 等共同发起），致力于构建跨本体通用机器人基础软件层。
- 代表性研究产出：核心参与 Physical Intelligence 旗舰视觉-语言-动作（VLA）基础模型 π0 与开放世界泛化模型 π0.5（arXiv:2504.16054，开源权重库 Physical-Intelligence/openpi）研发，通过超 10,000 小时跨本体真机数据与互联网多模态协同训练，叠加知识绝缘（Knowledge Insulation）机制提升家庭与开放环境未见任务泛化能力。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Physical Intelligence](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Physical%20Intelligence.md) · 联合创立 (π0 / π0.5 VLA)（human_certified/verified）
- → [Stanford ILIAD Lab (Dorsa Sadigh)](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Stanford%20ILIAD%20Lab%20%28Dorsa%20Sadigh%29.md) · Stanford 具身操控学派（曾任） [已离任/曾任]（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Meta-Rubrics: Learning to Discover Rubrics at Deployment for Efficient Task Adaptation](../../blogs/Meta-Rubrics_%20Learning%20to%20Discover%20Rubrics%20at%20Deployment%20for%20Efficient%20Task%20Adaptation.md)

2026-12-30 · 来源：Meta MSL · CMU · Stanford · arXiv:2612.49083v1 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Meta-Rubrics_%20Learning%20to%20Discover%20Rubrics%20at%20Deployment%20for%20Efficient%20Task%20Adaptation.md) · [微信原件](../../../../raw/4fa75a5e9954b56143eb1f2dc13b1157418728d9be20bc5e509dac59cd15307c) · 固定版本 `digest-material-4fa75a5e9954b56143eb1f2dc13b1157418728d9be20bc5e509dac59cd15307c@1`

> Abstract:Large language model (LLM) agents are increasingly deployed in open-ended environments where task objectives are under-specified and no task-specific evaluator is available.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Meta-Rubrics: Learning to Discover Rubrics at Deployment for Efficient Task Adaptation（Aviral Kumar）· [原站](https://arxiv.org/abs/2612.49083v1) · [本地原件](../../../../raw/4fa75a5e9954b56143eb1f2dc13b1157418728d9be20bc5e509dac59cd15307c) · 版本 `digest-material-4fa75a5e9954b56143eb1f2dc13b1157418728d9be20bc5e509dac59cd15307c@1`
  > Abstract:Large language model (LLM) agents are increasingly deployed in open-ended environments where task objectives are under-specified and no task-specific evaluator is available. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：主要策略微调实验冻结了推断出的 rubric 与 judge，论文未报告动态协同更新三者（生成器、裁判、策略）的实测曲线。（关联：[《Meta-Rubrics: Learning to Discover Rubrics at Deployment for Efficient Task Adaptation》](../../blogs/Meta-Rubrics_%20Learning%20to%20Discover%20Rubrics%20at%20Deployment%20for%20Efficient%20Task%20Adaptation.md)）

- [《Meta-Rubrics: Learning to Discover Rubrics at Deployment for Efficient Task Adaptation》](../../blogs/Meta-Rubrics_%20Learning%20to%20Discover%20Rubrics%20at%20Deployment%20for%20Efficient%20Task%20Adaptation.md)：已穿透抓取 arXiv:2612.49083v1 HTML 全文（134,869 字符），补齐分支 rollout 联合训练、列表式至逐点自蒸馏、策略多样性候选增强、Amazon Reviews 与 DataCuration 主表及 LoRA-GRPO 微调与打乱消融数据。
