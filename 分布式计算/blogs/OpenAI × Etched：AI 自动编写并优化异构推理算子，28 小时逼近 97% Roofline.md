---
title: "OpenAI × Etched：AI 自动编写并优化异构推理算子，28 小时逼近 97% Roofline"
type: blog_digest
sector: "分布式计算"
source: "OpenAI"
published_at: "2026-12-18"
raw_sha256: "7650aac682a9f03605ee7ef1ce3ccc61b9cddbe1a8d724278f5fd28d86245328"
material_version: "digest-material-7650aac682a9f03605ee7ef1ce3ccc61b9cddbe1a8d724278f5fd28d86245328@1"
origin_url: "https://openai.com/index/faster-inference-with-etched"
trigger_source: "OpenAI"
trigger_url: "https://openai.com/index/faster-inference-with-etched"
trigger_title: "From better models to faster inference with Etched"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9839
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "silicon_memory_arch", "pattern_id": "custom_asic_tpu", "system": "OpenAI Kernel Opt on Etched", "entity": "OpenAI", "mechanism": "仅输入未出现在训练数据中的 Etched 编程模型与架构文档，结合实测反馈闭环从零生成并自动调优 Gated MLA、Prefill/Decode 与 KDA 算子", "metric_or_tradeoff": "28 小时达 97% Roofline；Prefill +14.21%（30 小时）；Decode C=1/16/256 提速 27%/49%/116%", "source_url": "https://openai.com/index/faster-inference-with-etched"}]
---

<a id="digest-7650aac682a9f036"></a>
# OpenAI × Etched：AI 自动编写并优化异构推理算子，28 小时逼近 97% Roofline

2026-12-18 · OpenAI · 有来源缺口

[本地原件归档](../../../raw/7650aac682a9f03605ee7ef1ce3ccc61b9cddbe1a8d724278f5fd28d86245328) · 固定材料版本 `digest-material-7650aac682a9f03605ee7ef1ce3ccc61b9cddbe1a8d724278f5fd28d86245328@1` · [一手原站](https://openai.com/index/faster-inference-with-etched)

## 观点

- 观点：==AI 可在零训练先验下为异构芯片 Etched 自动编写并调优推理算子，28 小时逼近 97% Roofline==。
- 定义：OpenAI 与推理芯片公司 Etched 的联合工程验证，覆盖 MLA 与解码算子优化，缺口为未披露绝对吞吐基线。
- 背景与归属：OpenAI 官方博客（2026-12-18，Etched 第一代系统量产前合作）。

## 旧范式痛点与工程基线对照

为新推出的专用推理芯片（如 Etched，面向 Transformer 推理的定制 ASIC 架构公司）开发并调优底层算子，长期受制于两项瓶颈：

- 纯人工专家工程基线：深度依赖资深工程师对新微架构与访存层次的手工摸索，针对新模型结构往往耗时数周至数月。
- 现有 AI 编程助手基线：多在 CUDA 等常见生态训练语料上有效，面对训练集里完全缺失的新硬件编程模型时难以直接泛化。

OpenAI 模型的切入点在于仅输入 Etched 编程模型与架构文档，再结合真实硬件实测反馈闭环迭代：

- 新芯片冷启动缺乏训练语料 → 依赖文档理解与实测反馈搜索最优实现 → ==28 小时从零写出 Kimi-K3（2.8T 参数大模型）的 Gated MLA（门控多头潜在注意力）算子并达 97% Roofline==（失效边界：需配合严格数值校验，余弦相似度 > 0.999）。

| 优化任务 | 起点基线 | 耗时 | 实测提升结果 | 精度约束 |
| --- | --- | --- | --- | --- |
| Kimi-K3 Gated MLA | 仅文档（从零编写） | 28 小时 | 达 97% Roofline | 余弦相似度 > 0.999 |
| Kimi-K3 2.8T Prefill | 专家与 Agent 已优化版 | 30 小时 | 单芯片吞吐 +14.2%（图注 14.21%） | 余弦相似度 > 0.999 |
| DeepSeek-V3.1 671B Decode | 已优化基线（DeepSeek-V3 系列） | 未单列 | C=1/16/256 提速 +27% / +49% / +116% | KL 散度 <= 0.015 |
| Kimi KDA Decode | 专家基线（Kimi KDA 解码算子，C=8） | 未单列 | 性能提升 +21.25% | 原文未单列 |

高并发 Decode 增益从 C=1（+27%）放大至 C=256（+116%） → 直接压缩线上推理单位成本 → ==非 CUDA 芯片的软件冷启动周期正从月级压缩至小时级==（失效边界：原文未披露所动用 OpenAI 模型版本、搜索算力成本及绝对 tokens/s）。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 OpenAI models sped up inference on Etched chips. In 28 hours, they built and optimized a Kimi-K3 kernel to reach 97% of its estimated performance ceiling.
> — 原文摘录，文字段落 1；证据 `digest-material-7650aac682a9f03605ee7ef1ce3ccc61b9cddbe1a8d724278f5fd28d86245328-excerpt-1@1`

一手材料：

- From better models to faster inference with Etched · OpenAI · [原站](https://openai.com/index/faster-inference-with-etched) · [主体档案：OpenAI](../entities/companies/OpenAI.md) · [本地原件](../../../raw/3706133f2d61ff5995f241abb5950810f1d6f23af0c561bb3811b1aa5dcb7af8)
  材料版本 `digest-material-3706133f2d61ff5995f241abb5950810f1d6f23af0c561bb3811b1aa5dcb7af8@2`；获取方式 `http_full_text`。
  > Developing and optimizing kernels for new silicon has traditionally required a deep understanding of the target hardware and painstaking kernel engineering. — 原文提取
  > OpenAI and Etched collaborated to demonstrate how our models can dramatically accelerate this process, automatically developing and optimizing inference software for an architecture absent from the models’ training data in a matter of hours. — 原文提取

归属与范围：已读取本地 OpenAI 官方工程博客全文快照（3,672 bytes），核对全部四组量化结果与余弦相似度/KL 散度精度阈值；未披露所动用的具体 OpenAI 模型名称、算力成本与绝对 tokens/s 基线。

来源缺口：

- `not_disclosed`：原文未披露参与算子搜索与验证的 OpenAI 具体模型版本、迭代算力预算、Etched 芯片绝对 tokens/s 基线以及量产交付时间表。

[返回赛道总览](../赛道总览.md#digest-7650aac682a9f036) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
