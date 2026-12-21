---
title: "Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)"
type: blog_digest
sector: "AI训练与数据"
source: "Scale AI SEAL × Elorian × UCSC (Guo et al.) · arXiv:2610.08966"
published_at: "2026-10-14"
raw_sha256: "570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9"
material_version: "digest-material-570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9@1"
origin_url: "https://arxiv.org/abs/2610.08966"
trigger_source: "Scale AI Labs"
trigger_url: "https://arxiv.org/abs/2610.08966"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.9244
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "intuitive_multimodal_eval", "system": "Humanity's Sixth Sense (HSS)", "entity": "Scale AI", "mechanism": "经三轮全票盲审从3466题筛出522道开放式任务与723条原子细则，采用无声视频防语音泄露及全满足评分门控，三家异构裁判交叉判分", "metric_or_tradeoff": "人类Pass@1达93.1%而GPT-6-astra仅53.6%，94%失败源于视觉感知失明；无私有留存集且视频题干存在11.7%语言先验泄露", "source_url": "https://arxiv.org/abs/2610.08966"}, {"layer_id": "pretraining_arch_scaling", "pattern_id": "jepa_latent_world_model", "system": "HSS 视觉表征诊断与潜空间推理", "entity": "Elorian", "mechanism": "对比冻结ViT离散分块加纯文本CoT与跨帧连续潜空间表征，指出纯文本CoT在有损视觉摘要上过度脑补会诱发倒退，需引入原生时空潜空间预测", "metric_or_tradeoff": "拉长纯文本CoT在逆向溯因掉分高达14个百分点，72步Claude Code循环虽提分20.5点但耗时4.3万思考token不适用毫秒级场景", "source_url": "https://arxiv.org/abs/2610.08966"}]
---

<a id="digest-570606646688fb30"></a>
# Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)

2026-10-14 · Scale AI SEAL × Elorian × UCSC (Guo et al.) · arXiv:2610.08966 · 有来源缺口

[本地原件归档](../../../raw/570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9) · 固定材料版本 `digest-material-570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9@1` · [一手原站](https://arxiv.org/abs/2610.08966)

## 观点

- 观点：==HSS 实测多模态模型（Multimodal Models）最高 53.6%，远逊人类 93.1%==。
- 定义：第六感（Sixth Sense）以 522 题测时空场景（Temporal Scene）直觉。
- 背景与归属：Scale AI Labs、Elorian 与 UC Santa Cruz（圣克鲁兹分校）2026-10-14 发布。

## 上代基线与关键增量速览

相较学科题库 HLE，直觉评测（Benchmarking Intuitive）改用 288 图与 234 无声视频开放作答 → 离散视觉编码漏线索 → ==94% 错因在感知盲区==（边界：无私有留存集）。

![HSS 直觉视觉与时空推理基准：四级过滤漏斗、25 模型 Pass@1 排行榜与 8,573 次失败归因](assets/hss_benchmark_taxonomy_leaderboard.svg)

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Scale AI Labs 联合 Elorian 与 UC Santa Cruz 发布直觉视觉与时空推理基准 Humanity's Sixth Sense (HSS, https://arxiv.org/abs/2610.08966 ，开源评测集托管于 https://huggingface.co/ScaleAI )。
> — 原文摘录，文字段落 1；证据 `digest-material-570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9-excerpt-1@1`

一手材料：

- Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966) · Scale AI SEAL × Elorian × UC Santa Cruz · [原站](https://arxiv.org/abs/2610.08966) · [主体档案：Elorian](../entities/companies/Elorian.md) / [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) / [主体档案：UC Santa Cruz](../entities/labs/UC%20Santa%20Cruz.md) · [本地原件](../../../raw/570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9)
  材料版本 `digest-material-570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9@1`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 Scale AI Labs 联合 Elorian 与 UC Santa Cruz 发布直觉视觉与时空推理基准 Humanity's Sixth Sense (HSS, https://arxiv.org/abs/2610.08966 ，开源评测集托管于 https://huggingface.co/ScaleAI )。 — 原文提取

归属与范围：核心结论：Scale AI（SEAL 实验室）联合原生视觉推理实验室 Elorian 与 UC Santa Cruz 发布 Humanity's Sixth Sense (HSS, arXiv:2610.08966)，从 3,466 道原始命题中以 15.1% 录取率严筛出 522 道开放式任务（288 图 + 234 段共 17.6 小时无声视频）及 723 条原子评分细则；实测 25 款前沿多模态模型中位数仅 30.9%、榜首 GPT-6-astra 单通仅 53.6%（远低于人类 93.1%），8,573 次失败中 94% 源于感知与潜空间推断失明而非逻辑不足，证明纯文本 CoT 扩展无法代偿底层视觉世界表征缺失。

来源缺口：

- `not_disclosed`：ScaleAI/HSS 已将全部 522 道公开题目与 723 条原子评分细则全量开源于 Hugging Face，论文未披露单独隔离的私有留存测试集（private held-out split），无法直接观测各厂商后续合成数据微调是否存在题型过拟合。 [线索](https://huggingface.co/datasets/ScaleAI/HSS)
- `not_disclosed`：Table 1 中各闭源商业 API 在 234 段长尾视频（中位 76 秒、最长 28 分钟）上实际生效的内部帧采样数与视觉 Token 压缩率未逐模型完全对齐披露，部分模型视频分大幅低于图像分混杂了 API 帧窗口配额限制。 [线索](https://arxiv.org/abs/2610.08966)

[返回赛道总览](../赛道总览.md#digest-570606646688fb30) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
