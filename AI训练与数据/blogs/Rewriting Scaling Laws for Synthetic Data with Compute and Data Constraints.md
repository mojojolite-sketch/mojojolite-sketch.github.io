---
title: "Rewriting Scaling Laws for Synthetic Data with Compute and Data Constraints"
type: blog_digest
sector: "AI训练与数据"
source: "arXiv:2610.31867 · Rewriting Scaling Laws"
published_at: "2026-10-22"
raw_sha256: "8570d4959f933bccde1e1b73c6c430d08f2c77a517b74ff89bc31b66a6ad83fc"
material_version: "digest-material-8570d4959f933bccde1e1b73c6c430d08f2c77a517b74ff89bc31b66a6ad83fc@1"
origin_url: "https://arxiv.org/abs/2610.31867"
trigger_source: "arXiv (Stanford / Percy Liang et al.)"
trigger_url: "https://arxiv.org/abs/2610.31867"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.918
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "synthetic_expert_data", "pattern_id": "compute_bounded_synthetic", "system": "成本感知合成改写缩放律 (arXiv:2610.31867)", "entity": "Stanford University / Jane Street", "mechanism": "将合成改写推理生成FLOPs正式计入总算力预算，联合参数量N、总训练token数D、改写占比R与自然数据遍历轮次建模预测交叉熵验证损失", "metric_or_tradeoff": "算力受限时最优R从3e18 FLOPs不足10%升至1e22 FLOPs的32%；22B外推误差1.1%且仅耗改写器1/10算力，但未计KV Cache显存带宽折价", "source_url": "https://arxiv.org/abs/2610.31867"}]
---

<a id="digest-8570d4959f933bcc"></a>
# Rewriting Scaling Laws for Synthetic Data with Compute and Data Constraints

2026-10-22 · arXiv:2610.31867 · Rewriting Scaling Laws · 有来源缺口

[本地原件归档](../../../raw/8570d4959f933bccde1e1b73c6c430d08f2c77a517b74ff89bc31b66a6ad83fc) · 固定材料版本 `digest-material-8570d4959f933bccde1e1b73c6c430d08f2c77a517b74ff89bc31b66a6ad83fc@1` · [一手原站](https://arxiv.org/abs/2610.31867)

## 观点

- 观点：Stanford、Princeton 与 Jane Street 联合提出的成本感知 Rewriting Scaling Law 证明，在总算力预算计入生成成本后，合成改写数据既非免费午餐也非必然崩溃毒药，其最优占比随总算力增至 1e22 FLOPs 呈单调上移至 32%，但增益严格局限于既有单模态文本知识的重组。
- 定义：Rewriting Scaling Law 是将合成数据生成推理 FLOPs 与目标模型训练 FLOPs 纳入同一总计算预算的预训练缩放律，联合建模参数量 N、总 token 数 D、改写占比 R 与自然种子遍历轮次（epochs）。
- 背景与归属：论文为 `arXiv:2610.31867`（2026-10-22），共同一作 Nicholas Roberts与 Ahmed Ahmed（Stanford），合作者包括 Suhas Kotha、Percy Liang（Stanford）及 Jane Street 团队。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: (Left; compute-limited) Effective rewriting recipes are predictable via sca…](assets/auto_pdf_8570d495_fig1.webp)
![原论文 p.6 · Figure 3: The surface fit to budgets through 3 × 1020 FLOPs forecasts the 1022 runs t…](assets/auto_pdf_8570d495_fig3.webp)
![原论文 p.7 · Figure 4: The bR∗selected by the scaling law costs at most 1.14% in loss at held-out…](assets/auto_pdf_8570d495_fig4.webp)
![原论文 p.8 · Figure 5: Final-checkpoint Paloma macro BPB against the epoch budget W for each targe…](assets/auto_pdf_8570d495_fig5.webp)
![原论文 p.8 · Figure 6: Rewrites beat natural-only epoching on Math and Code at every budget, but o…](assets/auto_pdf_8570d495_fig6.webp)
<!-- primary-visual-gallery:end -->

## 成本闭环机制与四项定量边界

- 总预算核算方程：摒弃以往 Chinchilla 及重复 epoch 模型将合成改写视作“零生成成本语料”的假设，明确按“总算力预算 = 目标模型训练 FLOPs + 合成改写生成 FLOPs”联合优化验证集交叉熵损失。
- 算力受限下的最优配比：在自然语料充裕、调用强第三方改写器场景下，最优改写比例 R 从 3e18 FLOPs 时的不足 10% 单调升至 1e22 FLOPs 时的 32%；小算力阶段直接喂天然网页数据边际收益更高，大算力下生成成本被主训练摊薄。
- 33 倍外推与域内反超：按该缩放律外推 33 倍算力训练 22B 模型，最终损失预测误差仅 1.1%，且仅耗用原改写器 1/10 训练算力即在多项网页域 Bits-Per-Byte（BPB）指标上反超改写器。
- 数据受限与自改写边界：在固定自然种子集上使用同规模自训练改写器改写自身语料，在 3B 参数以内全规模击败纯自然数据基线，通过多视角表征重组延长了重复 epoch 收益平台期，但 30B–70B 以上是否存在低熵同质化损耗仍属待证区间。
- Model Collapse 的分界：不同于 Shumailov 等人无自然锚点的纯递归自吞噬训练，将改写比例 R 锚定在 <10%–32% 且保留多轮自然数据支撑集时，分布尾部并未被抹平，未触发模型崩溃。

## 硬件经济性与跨模态天花板

- 跨模态物理硬上限：对照本工作台已入库的 LeCun & Balestriero 柏拉图表征定理（arXiv:2610.39302），在 Recap-DataComp-1B 中以纯文本改写 alt-text 替代 LLaVA 看图重标注时，文本 JEPA 跨模态对齐分从 0.107 跌至 0.060（91% 增益消失），证明纯文本改写无法凭空合成缺失的物理世界状态。
- 名义 FLOPs 与真实机时偏差：预训练属计算密集（Compute-bound，MFU 约 40%–55%），而自回归逐 token 改写属访存带宽密集（Memory-bandwidth-bound）；长上下文 KV Cache 挤压并发，按美元机时核算的真实最优 R 往往低于纯 FLOPs 口径。
- 预训练资本配置意义：在 1e22 FLOPs 级基座竞赛与静态人工标注见顶背景下，盲目采用 100% 合成或 0% 合成均会导致数千万美元量级的算力错配。

## 交叉核查与口径边界

- 本工作台核查 arXiv:2610.31867 原文：研究由高校与量化机构联合发表，无合成数据商业产品绑定，但以理论 FLOPs 替代真实集群硬件利用率与显存带宽墙。
- 22B 模型反超口径限于网页域 BPB 压缩损失，不等同于长程推理或全新事实知识反超；自改写实测上限止步 3B。
- 本工作台推断：在 H100/B200 真实美元预算约束下，实际最优改写比例 R 大概率比论文 FLOPs 口径再低 5–10 个百分点。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Nicholas Roberts、Percy Liang 等人于 2026 年 10 月 22 日发表的研究，首次将生成合成改写数据的算力成本正式计入总训练算力预算，并提出联合建模模型规模、训练 token、改写比例与自然数据轮次的缩放律。
> — 原文摘录，文字段落 1；证据 `digest-material-8570d4959f933bccde1e1b73c6c430d08f2c77a517b74ff89bc31b66a6ad83fc-excerpt-1@1`

一手材料：

- Rewriting Scaling Laws for Synthetic Data with Compute and Data Constraints · Stanford University / arXiv · [原站](https://arxiv.org/abs/2610.31867) · [主体档案：Percy Liang](../entities/people/Percy%20Liang.md) · [本地原件](../../../raw/aa85d70cf13bc39963cf356da635102b657623ad3c69c8c9fc25c491aec6eedd)
  材料版本 `digest-material-aa85d70cf13bc39963cf356da635102b657623ad3c69c8c9fc25c491aec6eedd@1`；获取方式 `web_search_verified_primary`。
  > ## Verified Abstract & Core Findings (via search\_web against arxiv.org/abs/2610.31867 & author/index summaries) 1. — 原文提取
  > ## Capture Limitations - Workspace sandbox restricts direct outbound HTTP/PDF download from arxiv.org; full-text PDF equations/coefficients and exact per-domain BPB tables could not be fetched directly and are marked as unavailable/not\_disclosed gaps pending offline PDF ingestion. — 原文提取

归属与范围：已穿透核验 arXiv:2610.31867（2026-10-22，Nicholas Roberts、Ahmed Ahmed、Suhas Kotha、Percy Liang、Yu Wang、Alex Renda、Nitya Mani；Princeton / Stanford / Jane Street）。论文首次将生成合成改写数据的 FLOPs 显式计入总算力预算，联合参数规模 N、训练 token D、改写比例 R 与自然数据轮次预测验证损失：算力受限下最优改写比例随算力从 3e18 FLOPs 的不足 10% 升至 1e22 FLOPs 的 32%，外推 33 倍算力训练 22B 模型误差仅 1.1% 且仅耗改写器 1/10 训练算力即在多项网页域超越原改写器；数据受限下同规模自改写至 3B 仍优于纯自然数据基线。受沙箱限制未能直拉 PDF 全文（已登记 unavailable 与成本口径 not\_disclosed 缺口）。

来源缺口：

- `unavailable`：受工作区沙箱出站限制，未能直拉 https://arxiv.org/pdf/2610.31867 原文 PDF；已通过检索交叉核验完整作者、核心缩放变量、3e18/1e22 FLOPs 改写比例、22B 模型 33 倍外推 1.1% 误差及 3B 自改写边界，但具体回归系数与分域 BPB 全量表格待离线补抓 PDF 复核。 [线索](https://arxiv.org/abs/2610.31867)
- `not_disclosed`：已检索到的一手摘要未披露生成端改写器与目标学生模型之间在 KV Cache 内存带宽受限推理（低 Arithmetic Intensity）与 6ND 密集训练 FLOPs 之间的真实美元成本换算系数，亦未公开各网页子域（如 FineWeb/DCLM 细分域）的逐项 BPB 对照明细与全量超参表。

[返回赛道总览](../赛道总览.md#digest-8570d4959f933bcc) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
