# Chenlu Ye

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Chenlu Ye）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Ye%2C+Chenlu) · 登记对象 `digest-publisher-7635867063c51f40d026e854`

<!-- curated-profile:begin -->
## 背景与核心定位
- 任职与学术背景：Chenlu Ye（叶晨璐），伊利诺伊大学厄巴纳-香槟分校（UIUC）计算机科学在读博士生（2024 年 9 月入学，师从 Tong Zhang 教授）；此前获香港科技大学（HKUST）哲学硕士学位与中国科学技术大学（USTC）学士学位，曾在 Meta FAIR/MSL 与 Amazon 担任研究及应用科学家实习生。
- 研究方向与代表成果：专注于大语言模型后训练（RLHF / RLVR）、鲁棒上下文老虎机及离策略强化学习理论与算法，代表作包括 NeurIPS 2024 在线迭代偏好学习、NeurIPS 2025 KL 正则化紧致分析、过程与结果奖励协同训练（PROF）、自适应层间扰动（ALP，arXiv:2603.19470）与 Regularized Score Centering（arXiv:2611.21791v1，共同第一作者）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → UIUC · 任职 / 隶属 · PhD Student (CS)（rule_verified/verified）
- → [Tong Zhang](../people/Tong%20Zhang.md) · 师承 · PhD Advisor（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Regularized Score Centering](../../blogs/Regularized%20Score%20Centering.md)

2026-11-16 · 来源：UIUC & CMU · arXiv:2611.21791v1 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Regularized%20Score%20Centering.md) · [微信原件](../../../../raw/c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35) · 固定版本 `digest-material-c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35@1`

> Abstract:Asynchronous reinforcement learning increases training throughput, but data from stale policies and numerical mismatch between training and inference can destabilize learning.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Regularized Score Centering (arXiv:2611.21791v1 PDF)（UIUC & CMU）· [原站](https://arxiv.org/pdf/2611.21791v1) · [本地原件](../../../../raw/2e9f66303d00112fa890bb1b724c66cabbd5bcbd705c80ec30c735a0c69293d3) · 版本 `digest-material-2e9f66303d00112fa890bb1b724c66cabbd5bcbd705c80ec30c735a0c69293d3@2`
  > Asynchronous reinforcement learning increases training throughput, but data from stale policies and numerical mismatch between training and inference can destabilize learning. — PDF p.1


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：全异步 SWE 实验（Figure 8 与 Table 2）因算力成本仅运行单随机种子（single seed），且低学习率 Configuration A（LR 1e-6）下 RSC (TIS) 54.77% 低于 SC+TIS 59.06% 与 SC 58.48%，仅在高学习率 Configuration B（LR 2e-6）保持稳定性优势（54.47% vs SC+TIS 36.04%）。 [线索](https://arxiv.org/pdf/2611.21791v1)（关联：[《Regularized Score Centering》](../../blogs/Regularized%20Score%20Centering.md)）

- [《Regularized Score Centering》](../../blogs/Regularized%20Score%20Centering.md)：UIUC 与 CMU 团队提出 Regularized Score Centering（RSC），在 Score Centering（SC / SC+TIS）基础上加入以行为策略 μ 为参考的 token 级逆向 KL 惩罚（β KL(πθ ∥ μ)），并用无偏蒙特卡洛辅助采样替代 Top-128 截断估计条件均值。理论证明 KL 曲率使 token 对数比率半径维持 O(1) 而不随序列长度 H 收缩，外循环收敛轮数由 O(H log(N/ε)) 降至 O(log(N/ε))。实验显示 RSC (TIS) 在 6 个交互式 Agent 基准全部登顶（AppWorld +14.3%、BabyAI 达最强基线 IS-PPOClip 的 9.9 倍），并在高学习率异步 SWE-bench Verified（LR 2e-6）中取得 54.47%（SC+TIS 为 36.04%、SC 为 21.13%、IS 崩溃至 0.40%）。
