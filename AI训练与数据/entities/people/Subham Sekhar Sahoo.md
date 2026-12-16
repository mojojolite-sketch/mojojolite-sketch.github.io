# Subham Sekhar Sahoo

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：Simple and Effective Masked Diffusion Language Models (MDLM) 第一作者。
- 关联账号与官方入口：
  - arXiv（Subham Sekhar Sahoo）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Sahoo%2C+Subham+Sekhar) · 登记对象 `digest-publisher-c5d5347f7f77b8d26aa62b26` — Simple and Effective Masked Diffusion Language Models (MDLM) 第一作者。

<!-- curated-profile:begin -->
## 0. 人物核心画像

- 职务与履历：穆罕默德·本·扎耶德人工智能大学（MBZUAI）基础模型研究所高级研究科学家及团队负责人；本科毕业于印度理工学院卡拉格普尔分校，曾任 Google Research 研究员，于康奈尔大学 Cornell Tech 获博士学位（导师 John Thickstun）。
- 研究方向：专注离散扩散语言模型（d-LLM）与非自回归生成建模，为 NeurIPS 2024 论文 MDLM（arXiv:2406.07524）第一作者，另著有 Eso-LMs 与 Duo 等系列工作。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← Marianne Arriola · 合作 / 联合研发 · Co-author (MDLM)（decision1_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [离散扩散模型全景拆解：MIT 6.S184 CTMC、Generator Matching 统一框架与 MDLM 掩码工程化](../../blogs/Discrete%20Diffusion%20Models.md)

2026-11-16 · 来源：arXiv:2506.02070 · An Introduction to Flow Matching · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Discrete%20Diffusion%20Models.md) · [微信原件](../../../../raw/810d5287815cb4edfa0b8f604c2f297c8ce55c1f832f3d4f47ece01834c7d6f3) · 固定版本 `digest-material-810d5287815cb4edfa0b8f604c2f297c8ce55c1f832f3d4f47ece01834c7d6f3@1`

> 然而重要的是要记住，离散状态空间中不存在数学扩散过程（SDE 不存在于离散状态空间中）。我们不使用 ODE/SDE，而是使用连续时间马尔可夫链（CTMC）。

> 事实证明，Flow Matching 的原理并非 flow 或甚至 CTMC 所独有。相反，这些是构建带马尔可夫过程的生成模型的一般学习原理。这引出了 Generator Matching 框架——一个扩展并统一离散和连续 flow 与扩散模型到一个框架的生成式建模框架。

关联一手材料：

- Simple and Effective Masked Diffusion Language Models（Subham Sekhar Sahoo et al.）· [原站](https://arxiv.org/abs/2406.07524) · [本地原件](../../../../raw/a718fc93f4926832fe012b0f8306870b5b2257a7c2e35366a50b394d9bea9334) · 版本 `digest-material-a718fc93f4926832fe012b0f8306870b5b2257a7c2e35366a50b394d9bea9334@1`
  > Authors: Subham Sekhar Sahoo, Marianne Arriola, Yair Schiff, et al. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《离散扩散模型全景拆解：MIT 6.S184 CTMC、Generator M…》

- 这个我看不懂，蛮适合用我们的认知演进框架去解释一遍的

关联文章：[《离散扩散模型全景拆解：MIT 6.S184 CTMC、Generator Matching 统一框架与 MDLM 掩码工程化》](../../blogs/Discrete%20Diffusion%20Models.md)

> 追查结论摘要：观点：离散扩散语言模型近两年将与自回归 Transformer 的困惑度差距由 D3PM 时代的 \<=76.90 压缩至 14%–25% 以内，驱动力在于理论统一与工程收敛的双重解耦——Generator Matching 证明流、扩散、跳跃与离散 CTMC 均为线性 KFE 的特例且可凸叠加，而 MDLM 收缩至吸收态 \[MASK\] + SUBS 硬约束与 DiT/RoPE 工程栈，将复杂目标坍缩为调度无关的加权 MLM 交叉熵。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：arXiv PDF 全文未本地下载归档：arXiv:2506.02070（84 页 MIT 6.S184 讲义）、arXiv:2410.20587 与 arXiv:2406.07524 仅留存基于 search\_web 检索核实的元数据、章节摘要与核心定理公式，待联网后补抓完整 PDF 原件（含公式符号与附录 C 证明细节）。 [线索](https://arxiv.org/abs/2506.02070)（关联：[《离散扩散模型全景拆解：MIT 6.S184 CTMC、Generator Matching 统一框架与 MDLM 掩码工程化》](../../blogs/Discrete%20Diffusion%20Models.md)）

- [《离散扩散模型全景拆解：MIT 6.S184 CTMC、Generator Matching 统一框架与 MDLM 掩码工程化》](../../blogs/Discrete%20Diffusion%20Models.md)：本文（微信公众号 human five 于 2026-11-16 09:53 转载）系 MIT 6.S184 课程讲义《An Introduction to Flow Matching and Diffusion Models》（arXiv:2506.02070，Peter Holderrieth & Ezra Erives，2025-06-02，共 84 页）第 7 章《Discrete Diffusion Models》的逐节中文译文，因微信 HTML 转换丢失行内 LaTeX 公式；已穿透核验 MIT CSAIL 讲义主源及 Generator Matching（arXiv:2410.20587）、MDLM（arXiv:2406.07524）等一手文献，并通过概念历程五步框架重构原理拆解。
