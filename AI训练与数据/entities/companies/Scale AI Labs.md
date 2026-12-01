# Scale AI Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：完整HTML清洗提取文本共72,670字符 Scale AI 官方 Hugging Face 组织账号。
- 关联账号与官方入口：
  - Hugging Face（ScaleAI (Hugging Face)）：[账号主页](https://huggingface.co/ScaleAI) · 登记对象 `digest-publisher-ab5ec3c3c0cebbf67d459ce1` — Scale AI 官方 Hugging Face 组织账号。
  - official\_blog（Scale AI Labs）：[机构／作者主页](https://labs.scale.com/) · 登记对象 `digest-publisher-11ab626d68d50461e40c8045` — 完整HTML清洗提取文本共72,670字符

<!-- curated-profile:begin -->
## 0. 核心研究定位与基准实证画像（Curated Dossier）

- 机构概况与利益激励结构：Scale AI Labs（SEAL，Safety, Evaluations, and Alignment Lab）隶属于全球头部 AI 训练数据与人类专家强化学习（RLHF）服务商 Scale AI。其核心学术—商业闭环在于联合顶尖高校与专科专家构建高难度受控智能体评测基准，量化通用前沿模型在垂直高风险行业的失效模式，同时为其商业化专科专家过程监督数据（Clinician-in-the-loop Rubric Data）建立行业质量标准。
- 医疗纵向 EHR 代表作 CliniCARE-Bench（arXiv:2608.07796，2026-08）核心实证：
  - 联合团队与真实病历底座：联合斯坦福大学医学院、埃默里大学、范德堡大学医学中心与加州大学圣克鲁兹分校，基于真实重症与住院去标识化数据库 MIMIC-IV (v3.1) 构建 750 例患者纵向电子病历案例（覆盖 14 个美国医学专业委员会 ABMS 专科、25 类临床审核场景与 10 项核心推理能力）。
  - 受控工具沙箱与四元校准拒答机制：智能体必须在凭证隔离的受控工具服务器中主动检索多表纵向病历，并在 Yes / No / Indeterminate: Lack of Data（缺数待定）/ Indeterminate: Medically Ambiguous（医学模糊待定） 四元空间中作答。
  - 16 个智能体评测核心发现：四分类原始准确率仅 65.3%–76.1%（远低于静态 MedQA / USMLE 的 >90%）；按病例级加权过程量表扣除违规捷径后，无缺陷准确率（Defect-Free Accuracy）进一步暴跌 4.8–14.8 个百分点（最高约 ~20% 表面正确裁决系因错误理由蒙对）；且全部 16 个受测系统均存在系统性拒答不足（Under-Abstention），揭示了当前结果导向 RL 推理模型在证据残缺临床病历中强行臆断的系统安全隐患。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Elorian](../companies/Elorian.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
- → [UC Santa Cruz](../labs/UC%20Santa%20Cruz.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
- ← [Jade Choghari](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jade%20Choghari.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- → [Universal Robots](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Universal%20Robots.md) · 联合发布 UR AI Trainer（依托 100,000+ 存量协作臂主从遥操数采） [2026-03-16..至今]（decision1_verified/verified）
- ← Sahil Bhaiwala · 任职 / 隶属（曾任） [已离任/曾任]（rule_verified/verified）
- → Vanderbilt University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- ← [Xingang Guo](../people/Xingang%20Guo.md) · 任职 / 隶属 · Researcher (SEAL Lab)（rule_verified/verified）
- ← [Elorian](../companies/Elorian.md) · 合作 / 联合研发 · Humanity's Sixth Sense (HSS)（rule_verified/verified）
- → Emory University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Stanford University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Stanford%20University.md) · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → Center for AI Safety (CAIS) · 合作 / 联合研发 · benchmark [2025-01-24..至今]（human_certified/verified）
- ← Yunzhong He · 任职 / 隶属 · Research [2026-10-14..至今]（human_certified/verified）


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
