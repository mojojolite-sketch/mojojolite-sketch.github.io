# Aviral Kumar

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：Carnegie Mellon University 助理教授。
- 关联账号与官方入口：
  - Personal Site（Aviral Kumar）：[账号主页](https://aviralkumar2907.github.io/) · 登记对象 `digest-publisher-b84954b002db527b58698f10` — Carnegie Mellon University 助理教授。
  - arXiv Author Index（Aviral Kumar）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Kumar%2C+Aviral) · 登记对象 `digest-publisher-66747e4eda7a4490e67bb823`

<!-- curated-profile:begin -->
## 背景与核心定位
- 任职与学术背景：Aviral Kumar，卡内基梅隆大学（CMU）计算机科学系（CSD）与机器学习系（MLD）助理教授，领导 CMU AI & Reinforcement Learning（AIRe）实验室；2023 年 9 月获 UC Berkeley 博士学位，本科毕业于 IIT Bombay；入职 CMU 前曾任 Google Research / Google DeepMind 研究科学家（库内保留其与 Google Research 合作的机器人离线 RL 工作 V-PTR 历史关联）。
- 研究方向与代表成果：核心研究领域为离线强化学习（Offline RL）、可规模化 RL 算法、大模型推理后训练及具身智能体，获 2024 年 Samsung AI Researcher of the Year 与 Schmidt Sciences AI2050 Early Career Fellow；最新合作论文 Regularized Score Centering（arXiv:2611.21791v1）以 CMU 署名发表。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Carnegie Mellon University (CMU)](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · 任职 / 隶属 · Assistant Professor (CSD & MLD)（rule_verified/verified）
- → [Google Research](../labs/Google%20DeepMind.md) · 任职 / 隶属 · Research Scientist（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Meta-Rubrics: Learning to Discover Rubrics at Deployment for Efficient Task Adaptation](../../blogs/Meta-Rubrics_%20Learning%20to%20Discover%20Rubrics%20at%20Deployment%20for%20Efficient%20Task%20Adaptation.md)

2026-12-30 · 来源：Meta MSL · CMU · Stanford · arXiv:2612.49083v1 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Meta-Rubrics_%20Learning%20to%20Discover%20Rubrics%20at%20Deployment%20for%20Efficient%20Task%20Adaptation.md) · [微信原件](../../../../raw/4fa75a5e9954b56143eb1f2dc13b1157418728d9be20bc5e509dac59cd15307c) · 固定版本 `digest-material-4fa75a5e9954b56143eb1f2dc13b1157418728d9be20bc5e509dac59cd15307c@1`

> Abstract:Large language model (LLM) agents are increasingly deployed in open-ended environments where task objectives are under-specified and no task-specific evaluator is available.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Meta-Rubrics: Learning to Discover Rubrics at Deployment for Efficient Task Adaptation（Aviral Kumar）· [原站](https://arxiv.org/abs/2612.49083v1) · [本地原件](../../../../raw/4fa75a5e9954b56143eb1f2dc13b1157418728d9be20bc5e509dac59cd15307c) · 版本 `digest-material-4fa75a5e9954b56143eb1f2dc13b1157418728d9be20bc5e509dac59cd15307c@1`
  > Abstract:Large language model (LLM) agents are increasingly deployed in open-ended environments where task objectives are under-specified and no task-specific evaluator is available. — 原文提取

### [Regularized Score Centering](../../blogs/Regularized%20Score%20Centering.md)

2026-11-16 · 来源：UIUC & CMU · arXiv:2611.21791v1 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Regularized%20Score%20Centering.md) · [微信原件](../../../../raw/c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35) · 固定版本 `digest-material-c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35@1`

> Abstract:Asynchronous reinforcement learning increases training throughput, but data from stale policies and numerical mismatch between training and inference can destabilize learning.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Regularized Score Centering (arXiv:2611.21791v1 PDF)（UIUC & CMU）· [原站](https://arxiv.org/pdf/2611.21791v1) · [本地原件](../../../../raw/2e9f66303d00112fa890bb1b724c66cabbd5bcbd705c80ec30c735a0c69293d3) · 版本 `digest-material-2e9f66303d00112fa890bb1b724c66cabbd5bcbd705c80ec30c735a0c69293d3@2`
  > Asynchronous reinforcement learning increases training throughput, but data from stale policies and numerical mismatch between training and inference can destabilize learning. — PDF p.1


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：主要策略微调实验冻结了推断出的 rubric 与 judge，论文未报告动态协同更新三者（生成器、裁判、策略）的实测曲线。（关联：[《Meta-Rubrics: Learning to Discover Rubrics at Deployment for Efficient Task Adaptation》](../../blogs/Meta-Rubrics_%20Learning%20to%20Discover%20Rubrics%20at%20Deployment%20for%20Efficient%20Task%20Adaptation.md)）
- `not_disclosed`：全异步 SWE 实验（Figure 8 与 Table 2）因算力成本仅运行单随机种子（single seed），且低学习率 Configuration A（LR 1e-6）下 RSC (TIS) 54.77% 低于 SC+TIS 59.06% 与 SC 58.48%，仅在高学习率 Configuration B（LR 2e-6）保持稳定性优势（54.47% vs SC+TIS 36.04%）。 [线索](https://arxiv.org/pdf/2611.21791v1)（关联：[《Regularized Score Centering》](../../blogs/Regularized%20Score%20Centering.md)）

- [《Meta-Rubrics: Learning to Discover Rubrics at Deployment for Efficient Task Adaptation》](../../blogs/Meta-Rubrics_%20Learning%20to%20Discover%20Rubrics%20at%20Deployment%20for%20Efficient%20Task%20Adaptation.md)：已穿透抓取 arXiv:2612.49083v1 HTML 全文（134,869 字符），补齐分支 rollout 联合训练、列表式至逐点自蒸馏、策略多样性候选增强、Amazon Reviews 与 DataCuration 主表及 LoRA-GRPO 微调与打乱消融数据。
- [《Regularized Score Centering》](../../blogs/Regularized%20Score%20Centering.md)：UIUC 与 CMU 团队提出 Regularized Score Centering（RSC），在 Score Centering（SC / SC+TIS）基础上加入以行为策略 μ 为参考的 token 级逆向 KL 惩罚（β KL(πθ ∥ μ)），并用无偏蒙特卡洛辅助采样替代 Top-128 截断估计条件均值。理论证明 KL 曲率使 token 对数比率半径维持 O(1) 而不随序列长度 H 收缩，外循环收敛轮数由 O(H log(N/ε)) 降至 O(log(N/ε))。实验显示 RSC (TIS) 在 6 个交互式 Agent 基准全部登顶（AppWorld +14.3%、BabyAI 达最强基线 IS-PPOClip 的 9.9 倍），并在高学习率异步 SWE-bench Verified（LR 2e-6）中取得 54.47%（SC+TIS 为 36.04%、SC 为 21.13%、IS 崩溃至 0.40%）。
