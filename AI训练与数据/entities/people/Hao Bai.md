# Hao Bai

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：项目主页 biechi.github.io/blog/rsc/，GitHub 开源仓库 BiEchi/rsc
- 关联账号与官方入口：
  - arXiv Author Index（Hao Bai）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Bai%2C+Hao) · 登记对象 `digest-publisher-6007817ed8cee6369b3e4562` — 项目主页 biechi.github.io/blog/rsc/，GitHub 开源仓库 BiEchi/rsc

<!-- curated-profile:begin -->
## 背景与核心定位
- 任职与学术背景：Hao Bai（Jack Bai），伊利诺伊大学厄巴纳-香槟分校（UIUC）计算机科学在读博士生，师从 Tong Zhang 教授，并与 CMU 助理教授 Aviral Kumar 保持密切合作；本科毕业于 UIUC 与浙江大学双学位项目，硕士毕业于 UIUC（师从 Nan Jiang 教授），曾在 NVIDIA 与 Microsoft Research 担任研究实习生。
- 研究方向与代表成果：聚焦大语言模型强化学习（RL）、异步离策略训练修正与多轮交互式视觉/网页智能体（代表作包括 DigiRL、WebGym、AsyncWebRL（EMNLP 2026 Findings）、Proximal KL（arXiv:2610.18738）与 Regularized Score Centering（arXiv:2611.21791v1，共同第一作者），公开项目与代码仓库维护于 github.com/BiEchi/rsc）。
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
