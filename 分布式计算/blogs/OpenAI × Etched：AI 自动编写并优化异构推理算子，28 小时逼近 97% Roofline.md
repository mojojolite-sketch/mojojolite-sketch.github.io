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
stack_claims: [{"layer_id": "silicon_memory_arch", "pattern_id": "custom_asic_tpu", "system": "OpenAI Kernel Opt on Etched", "entity": "OpenAI", "mechanism": "仅输入训练集中未出现过的 Etched 编程模型与架构文档，利用实测反馈闭环让模型从零合成并自动调优异构推理算子（Gated MLA、Prefill/Decode 及 KDA Decode），突破新硬件早期软件生态冷启动瓶颈", "metric_or_tradeoff": "28 小时将 Gated MLA 推至 97% Roofline；Prefill 吞吐 +14.21%（30 小时）；Decode C=1/16/256 提速 27%/49%/116%", "source_url": "https://openai.com/index/faster-inference-with-etched"}]
---

<a id="digest-7650aac682a9f036"></a>
# OpenAI × Etched：AI 自动编写并优化异构推理算子，28 小时逼近 97% Roofline

2026-12-18 · OpenAI · 有来源缺口

[本地原件归档](../../../raw/7650aac682a9f03605ee7ef1ce3ccc61b9cddbe1a8d724278f5fd28d86245328) · 固定材料版本 `digest-material-7650aac682a9f03605ee7ef1ce3ccc61b9cddbe1a8d724278f5fd28d86245328@1` · [一手原站](https://openai.com/index/faster-inference-with-etched)

## 观点

- ==观点==：AI 模型已能对训练数据中从未出现过的异构芯片架构（Etched）开展零样本算子开发与实测闭环调优，把过去需要数周至数月的新硬件软件适配周期压缩至约 28–30 小时。
- ==定义==：OpenAI 与推理芯片公司 Etched 联合发布的工程实证（2026-12-18），涵盖 Kimi-K3 Gated MLA、Kimi-K3 2.8T Prefill、DeepSeek-V3.1 671B Decode 与 Kimi KDA Decode 四组任务。
- 背景与归属：OpenAI 官方博客（2026-12-18），属双方第一代量产系统前的联合工程验证。

## 实证结果：从零逼近 Roofline 与超越人工基线

传统上为全新 ASIC 编写并调优推理算子依赖资深工程师的底层微架构经验。OpenAI 披露，Etched 的芯片架构与编程环境完全不在其模型训练数据中；模型仅靠阅读架构文档与执行实测反馈，即在多个关键推理阶段取得显著增益：

| 任务与模型 | 起点基线 | 优化耗时 | 性能结果 | 数值精度约束 |
| --- | --- | --- | --- | --- |
| Kimi-K3 Gated MLA 算子 | 仅提供架构与编程文档（从零编写） | 28 小时 | 达到 97% Roofline | 余弦相似度 > 0.999 |
| Kimi-K3 2.8T Prefill | 工程师与 AI Agent 已优化版本 | 30 小时 | 单芯片吞吐提升 14.2%（图注 14.21%） | 余弦相似度 > 0.999 |
| DeepSeek-V3.1 671B Decode | 已优化基线（C=1 / C=16 / C=256） | 未单列 | 分别提速 27% / 49% / 116% | 各档 KL 散度 <= 0.015 |
| Kimi KDA Decode 算子 | 工程师优化基线（C=8） | 未单列 | 性能提升 21.25% | 原文未单列数值 |

## 工程与产业含义

- 改写非 CUDA 芯片的软件冷启动经济账：新硬件厂商过去最大的商业化壁垒在于针对持续迭代的大模型结构（MLA、KDA、MoE 等）重写算子的工程周期（峰值算力参数之外的瓶颈）；28–30 小时达成近 Roofline 吞吐意味着模型本身正在变成通用的异构编译器助手。
- 高并发 Decode 增益尤为突出：在 DeepSeek-V3.1 671B 上，提速幅度随并发度从 C=1（27%）、C=16（49%）一路放大到 C=256（116%），直接命中真实线上推理服务的单位成本敏感区。
- 仍需保持口径审慎：原文未披露所动用的具体 OpenAI 模型名称、自动搜索消耗的算力成本、绝对 tokens/s 基线数值以及 Etched 第一代系统的功耗与量产交付时间表。

本工作台核查：以上全部优化耗时、Roofline 比例、Prefill/Decode 增益与余弦相似度/KL 散度阈值均直接核对自本地归档的 OpenAI 官方博客快照（6,071 字符）。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 OpenAI models sped up inference on Etched chips. In 28 hours, they built and optimized a Kimi-K3 kernel to reach 97% of its estimated performance ceiling.
> — 原文摘录，文字段落 1；证据 `digest-material-7650aac682a9f03605ee7ef1ce3ccc61b9cddbe1a8d724278f5fd28d86245328-excerpt-1@1`

一手材料：

- From better models to faster inference with Etched · OpenAI · [原站](https://openai.com/index/faster-inference-with-etched) · [主体档案：OpenAI](../entities/companies/OpenAI.md) · [本地原件](../../../raw/3706133f2d61ff5995f241abb5950810f1d6f23af0c561bb3811b1aa5dcb7af8)
  材料版本 `digest-material-3706133f2d61ff5995f241abb5950810f1d6f23af0c561bb3811b1aa5dcb7af8@2`；获取方式 `http_full_text`。
  > Developing and optimizing kernels for new silicon has traditionally required a deep understanding of the target hardware and painstaking kernel engineering. — 原文提取
  > OpenAI and Etched collaborated to demonstrate how our models can dramatically accelerate this process, automatically developing and optimizing inference software for an architecture absent from the models’ training data in a matter of hours. — 原文提取

归属与范围：已完整读取 OpenAI 官网博客快照全文（6,071 字符，245 行），核对从零构建 Gated MLA（97% Roofline / 28 小时）、Kimi-K3 2.8T Prefill（+14.2% / 14.21%）、DeepSeek-V3.1 671B Decode（C=1/16/256 提速 +27%/+49%/+116%）及 Kimi KDA Decode（C=8 +21.25%）全部量化指标与精度约束。

来源缺口：

- `not_disclosed`：原文未披露参与此次算子搜索与验证的 OpenAI 具体模型版本、迭代算力预算、Etched 芯片绝对 tokens/s 吞吐基线以及量产时间表。

[返回赛道总览](../赛道总览.md#digest-7650aac682a9f036) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
