# Xingang Guo

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：Scale AI 研究员，Humanity's Sixth Sense (HSS) 共同第一作者。
- 关联账号与官方入口：
  - GitHub（Xingang Guo）：[账号主页](https://github.com/xingang2) · 登记对象 `digest-publisher-d4d07700eb2d869306643fab` — Scale AI 研究员，Humanity's Sixth Sense (HSS) 共同第一作者。

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构隶属与学术背景：伊利诺伊大学厄巴纳-香槟分校（UIUC）电子与计算机工程系（ECE）博士生，现任数据与评测平台 Scale AI（SEAL 实验室）研究员，官方代码主页见 [github.com/xingang2](https://github.com/xingang2)。
- 代表科研产出：2026-10-14 作为共同第一作者（与 Elorian / UCSC 的 Jing Gu、Scale AI 的 Brian Jang，以及 Yunzhong He、Chenguang Wang、Yinfei Yang、Dustin Tran 等）发布直觉视觉与时空推理基准论文《Humanity's Sixth Sense (HSS)》（[arXiv:2610.08966](https://arxiv.org/abs/2610.08966)），并担任开源评测框架 [HSS-Eval](https://github.com/xingang2/HSS-Eval) 主维护者（522 道开放题集开源于 [ScaleAI/HSS](https://huggingface.co/datasets/ScaleAI/HSS)），量化揭示前沿多模态模型在无声长尾视频直觉推理上相对人类的显著感知缺口。其博士入学年份及 Scale AI 内部具体职级公开资料未披露。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → UIUC · 任职 / 隶属 · PhD Student (ECE)（rule_verified/verified）
- → [Scale AI Labs](../companies/Scale%20AI%20Labs.md) · 任职 / 隶属 · Researcher (SEAL Lab)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md)

2026-10-14 · 来源：Scale AI SEAL × Elorian × UCSC (Guo et al.) · arXiv:2610.08966 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md) · [微信原件](../../../../raw/570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9) · 固定版本 `digest-material-570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9@1`

> 【信源巡检核心摘要】 Scale AI Labs 联合 Elorian 与 UC Santa Cruz 发布直觉视觉与时空推理基准 Humanity's Sixth Sense (HSS, https://arxiv.org/abs/2610.08966 ，开源评测集托管于 https://huggingface.co/ScaleAI )。

关联一手材料：

- Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)（Scale AI SEAL × Elorian × UC Santa Cruz）· [原站](https://arxiv.org/abs/2610.08966) · [本地原件](../../../../raw/570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9) · 版本 `digest-material-570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9@1`
  > 【信源巡检核心摘要】 Scale AI Labs 联合 Elorian 与 UC Santa Cruz 发布直觉视觉与时空推理基准 Humanity's Sixth Sense (HSS, https://arxiv.org/abs/2610.08966 ，开源评测集托管于 https://huggingface.co/ScaleAI )。 — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：ScaleAI/HSS 已将全部 522 道公开题目与 723 条原子评分细则全量开源于 Hugging Face，论文未披露单独隔离的私有留存测试集（private held-out split），无法直接观测各厂商后续合成数据微调是否存在题型过拟合。 [线索](https://huggingface.co/datasets/ScaleAI/HSS)（关联：[《Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)》](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md)）
- `not_disclosed`：Table 1 中各闭源商业 API 在 234 段长尾视频（中位 76 秒、最长 28 分钟）上实际生效的内部帧采样数与视觉 Token 压缩率未逐模型完全对齐披露，部分模型视频分大幅低于图像分混杂了 API 帧窗口配额限制。 [线索](https://arxiv.org/abs/2610.08966)（关联：[《Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)》](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md)）

- [《Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)》](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md)：核心结论：Scale AI（SEAL 实验室）联合原生视觉推理实验室 Elorian 与 UC Santa Cruz 发布 Humanity's Sixth Sense (HSS, arXiv:2610.08966)，从 3,466 道原始命题中以 15.1% 录取率严筛出 522 道开放式任务（288 图 + 234 段共 17.6 小时无声视频）及 723 条原子评分细则；实测 25 款前沿多模态模型中位数仅 30.9%、榜首 GPT-6-astra 单通仅 53.6%（远低于人类 93.1%），8,573 次失败中 94% 源于感知与潜空间推断失明而非逻辑不足，证明纯文本 CoT 扩展无法代偿底层视觉世界表征缺失。
