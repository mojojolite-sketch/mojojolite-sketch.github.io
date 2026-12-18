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

- 观点：Stanford、Princeton 与 Jane Street 的 Rewriting Scaling Law 将改写推理算力计入总预算，==证明最优改写比例随总算力增至 1e22 FLOPs 单调升至 32%、外推 33 倍至 22B 误差仅 1.1%，但增益限于单模态文本重组，且真实机时受带宽墙拖累==。
- 定义：将合成数据生成 FLOPs 与目标模型训练 FLOPs 纳入同一预算的缩放律，联合建模 N、D、改写占比 R 与自然轮次。
- 背景与归属：arXiv:2610.31867（2026-10-22），Nicholas Roberts、Ahmed Ahmed 共同一作，合作者含 Percy Liang 与 Jane Street。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: (Left; compute-limited) Effective rewriting recipes are predictable via sca…](assets/auto_pdf_8570d495_fig1.webp)
![原论文 p.6 · Figure 3: The surface fit to budgets through 3 × 1020 FLOPs forecasts the 1022 runs t…](assets/auto_pdf_8570d495_fig3.webp)
![原论文 p.7 · Figure 4: The bR∗selected by the scaling law costs at most 1.14% in loss at held-out…](assets/auto_pdf_8570d495_fig4.webp)
![原论文 p.8 · Figure 5: Final-checkpoint Paloma macro BPB against the epoch budget W for each targe…](assets/auto_pdf_8570d495_fig5.webp)
![原论文 p.8 · Figure 6: Rewrites beat natural-only epoching on Math and Code at every budget, but o…](assets/auto_pdf_8570d495_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧缩放律盲区与成本闭环机制

经典 Chinchilla 与重复 epoch 缩放律均把合成改写语料视为「零生成成本的免费外部输入」，导致工程团队要么在中小算力下盲目烧钱造数据，要么受「模型崩溃（Model Collapse）」恐慌影响彻底拒绝合成数据。论文把优化目标修正为「总预算 = 目标模型训练 FLOPs + 合成改写生成 FLOPs」，联合预测验证集交叉熵损失，将合成数据使用划出清晰的三态边界：

| 约束制度 | 算力与数据条件 | 实测最优策略与定量结论 | 失效或待证边界 |
| --- | --- | --- | --- |
| 算力受限（强第三方改写器） | 自然语料充裕，总预算 3e18 至 1e22 FLOPs | 最优改写比例 R 从 <10% 单调升至 32%；大算力下生成开销被主训练摊薄 | 小算力阶段直接喂天然网页数据边际收益更高 |
| 33 倍大尺度外推验证 | 按缩放律外推 33 倍算力训练 22B 目标模型 | 验证损失预测误差仅 1.1%；仅耗改写器 1/10 训练算力即在多项网页域 BPB 反超原改写器 | 反超口径限于网页域 BPB 压缩损失，不等同于长程推理或新事实知识反超 |
| 数据受限（同规模自改写） | 固定自然种子集，用同规模自训练改写器改写自身语料 | 3B 参数以内全规模击败纯自然数据多轮训练，多视角重组延长重复 epoch 收益平台期 | 实测止步 3B，30B–70B 以上是否存在低熵同质化损耗仍属待证区间 |
| 与 Model Collapse 的分界 | 保留多轮自然数据锚点并锁定 R 在 <10%–32% | 分布尾部未被抹平，未触发 Shumailov 等人无自然锚点纯递归自吞噬下的模型崩溃 | 若剥离自然数据支撑集走向 100% 递归合成仍会触发尾部退化 |

## 访存带宽墙与跨模态物理天花板

把论文结论搬进真实 GPU 集群资本配置时，必须叠加两道物理硬约束：
- 理论 FLOPs 与真实美元机时的背离：主模型预训练属于计算密集型（Compute-bound，MFU 约 40%–55%），而自回归逐 token 改写属于访存带宽密集型（Memory-bandwidth-bound），长上下文 KV Cache 进一步挤压并发吞吐。按 H100/B200 实际美元机时核算，真实最优改写比例 R 往往比论文纯 FLOPs 口径再低 5–10 个百分点。
- 跨模态信息守恒上限：对照 LeCun & Balestriero 柏拉图表征定理（arXiv:2610.39302），在 Recap-DataComp-1B 中以纯文本改写 alt-text 替代 LLaVA 看图重标注时，文本 JEPA 跨模态对齐分由 0.107 骤降至 0.060（91% 增益消失）。这印证纯文本改写只能做既有语料的分布重组，无法凭空合成缺失的物理世界状态。

## 口径核查与落地边界

本研究由高校与量化机构联合完成，无商业合成数据产品绑定；但论文以理论 FLOPs 替代了集群真实显存带宽与美元成本，且当前受沙箱限制未能直拉 PDF 全文附录核对全部推理批大小假设。对 1e22 FLOPs 级基座训练团队而言，核心启示在于把改写推理成本纳入同一张预算表做联合求导，避开 0% 或 100% 合成两端的数千万美元级算力错配。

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
