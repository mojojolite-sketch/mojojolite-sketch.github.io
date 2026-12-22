---
title: "The Art of Scaling Reinforcement Learning Compute for LLMs"
type: blog_digest
sector: "分布式计算"
source: "arXiv:2510.13786 · The Art of Scaling Reinforcement"
published_at: "2025-10-15"
raw_sha256: "dac6bf1d5815041f29a42158638e66268ca9d7f2395600045528cd18782e5f68"
material_version: "digest-material-dac6bf1d5815041f29a42158638e66268ca9d7f2395600045528cd18782e5f68@1"
origin_url: "https://arxiv.org/abs/2510.13786"
trigger_source: "arXiv / ICLR 2026 (Khatri et al.)"
trigger_url: "https://arxiv.org/abs/2510.13786"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.7779
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "kernel_inference_serving", "pattern_id": "custom_low_precision_kernel", "system": "ScaleRL RL 后训练精度与异步流水线", "entity": "Meta", "mechanism": "强制LM输出头logits保持FP32以防止策略比值指数放大漂移，并用CISPO截断重要性权重、PipelineRL允许k=8步滞后流式热更新。", "metric_or_tradeoff": "40万GPU小时消融并外推至10万GPU小时8B稠密模型，消除同步等待气泡但不压低渐近上限A。", "source_url": "https://arxiv.org/abs/2510.13786"}]
---

<a id="digest-dac6bf1d5815041f"></a>
# The Art of Scaling Reinforcement Learning Compute for LLMs

2025-10-15 · arXiv:2510.13786 · The Art of Scaling Reinforcement · 有来源缺口

[本地原件归档](../../../raw/dac6bf1d5815041f29a42158638e66268ca9d7f2395600045528cd18782e5f68) · 固定材料版本 `digest-material-dac6bf1d5815041f29a42158638e66268ca9d7f2395600045528cd18782e5f68@1` · [一手原站](https://arxiv.org/abs/2510.13786)

## 观点
- 观点：==ScaleRL以Sigmoid剥离RL上限与效率，小试跑可测10万GPU小时长训==。
- 定义：ScaleRL是LLM可验证推理强化学习算力缩放配方。
- 背景与归属：Meta、Google（DeepMind）、UT Austin与Harvard团队（Khatri、Bansal、Agarwal）发ICLR 2026。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 2 ScaleRL is more scalable than prevalent RL methods. We fit sigmoid curves (E…](assets/auto_pdf_dac6bf1d_fig2.webp)
![原论文 p.5 · Figure 3 Interpreting equation (1). We provide an example fit illustrating the roles…](assets/auto_pdf_dac6bf1d_fig3.webp)
![原论文 p.6 · Figure 4 (a) Comparing “compute-scaling” of asynchronous off-policy RL setups. We rep…](assets/auto_pdf_dac6bf1d_fig4.webp)
![原论文 p.7 · Figure 5 (a) Comparing popular loss functions: DAPO (Yu et al., 2025), GSPO (Zheng et…](assets/auto_pdf_dac6bf1d_fig5.webp)
![原论文 p.8 · Figure 6 (a) “Zero” variance filtering: We filter out “zero” variance (accuracy 0 or…](assets/auto_pdf_dac6bf1d_fig6.webp)
![原论文 p.9 · Figure 7 Leave-One-Out (LOO) Experiments: Starting from ScaleRL, we revert one design…](assets/auto_pdf_dac6bf1d_fig7.webp)
![原论文 p.10 · Figure 8 (a) Variance in scaling fits. We train 3 independent runs of ScaleRL to mea…](assets/auto_pdf_dac6bf1d_fig8.webp)
![原论文 p.11 · Figure 9 Scaling RL Generation Length. While long-context RL is less efficient initi…](assets/auto_pdf_dac6bf1d_fig9.webp)
![原论文 p.11 · Figure 10 Scaling RL batch size. larger batch size is slower in training but settles…](assets/auto_pdf_dac6bf1d_fig10.webp)
![原论文 p.12 · Figure 11 ScaleRL scales predictably on math and code. We report both the code and m…](assets/auto_pdf_dac6bf1d_fig11.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
传统大语言模型强化学习面临两大盲区：其一，预训练遵循无界幂律，但RL准确率受限于0至1区间，直接外推易误判收益；其二，PPO、GRPO与DAPO的硬裁剪会清零探索梯度，BF16（16位脑浮点）输出头logits在长链推理下产生策略比值舍入漂移，且同步采样存在严重长尾气泡，令万卡集群在低上限配置上空烧算力。

- 四参数Sigmoid拟合：论文（ICLR 2026，国际表征学习大会，arXiv:2510.13786）用算力C拟合奖励，拆出Asymptotic Performance Ceiling（渐近性能上限A，简称Asymptotic Ceiling）、基线R_0（零训练起始分）、半程中点C_mid（达半数增益算力）与指数B。
- 跨尺度外推Findings（实证发现）：在8B稠密模型与17B×16 Llama-4-Scout MoE上，仅用16,000–50,000 GPU-hours（GPU小时，单卡运行1小时算力）即精准预测10万与5万GPU小时长训曲线。
- 上限配方 vs 效率配方：CISPO（截断重要性采样权重并加stop-gradient）叠加FP32输出头logits、并将生成长度从14k扩至32k tokens，是抬高上限A的决定因素；而PipelineRL异步流式更新（控制滞后k=8步热更新）、Prompt级损失聚合、批级优势归一化、零方差过滤与No-Positive-Resampling（剔除通过率>=0.9样本）则专注压缩C_mid，在不降上限前提下消除同步空转。

- 低上限配置盲目扩卡空烧算力 → 先用小规模试跑锁定CISPO+FP32+32k上限配方再叠加PipelineRL → ==在单次\$20万–\$30万成本内避开低上限陷阱（40万GPU小时总消融超\$100万）==（失效边界：按\$2–\$3/GPU·h估测，17B×16 MoE流式热更新受限于All-to-All互联）。

## 交叉核查与口径边界
- 本工作台核查确认，原始PDF全文受限未能提取逐消融的AIME（美国数学邀请赛）与AIME/LiveCodeBench完整通过率明细表及集群互联参数；且ScaleRL全量实验局限于单轮可验证推理（14k–32k tokens）。
- 本工作台推断，面对分钟至小时级外置沙盒长尾（如多轮代码智能体），PipelineRL能否守住k=8步离策略滞后上限仍待实测。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 ICLR 2026 论文基于超 40 万 GPU 小时的系统性 RL 实验，证明大语言模型 RL 计算缩放遵循可预测的 S 型曲线，可由小规模试验外推至 10 万 GPU 小时级单次运行。消融实验明确区分了两类因素的作用边界：损失目标（CISPO 优于 GRPO/DAPO）与 FP32 输出头数值精度直接决定性能渐近上限，而损失聚合、优势归一化、课程学习与异步离策略（如 PipelineRL）主要调节算力效率而非上限本身。
> — 原文摘录，文字段落 1；证据 `digest-material-dac6bf1d5815041f29a42158638e66268ca9d7f2395600045528cd18782e5f68-excerpt-1@1`

一手材料：

- The Art of Scaling Reinforcement Learning Compute for LLMs · UT Austin & Meta / arXiv (ICLR 2026) · [原站](https://arxiv.org/abs/2510.13786) · [主体档案：Meta](../entities/companies/Meta.md) / [主体档案：Devvrit Khatri](../entities/people/Devvrit%20Khatri.md) · [本地原件](../../../raw/81912eff1aaa21366271677cf9d4ee6d670d22d878d3358e3c9620a6e589a8e1)
  材料版本 `digest-material-81912eff1aaa21366271677cf9d4ee6d670d22d878d3358e3c9620a6e589a8e1@1`；获取方式 `web_search_verified_primary`。
  > ## Verified Abstract & Core Findings (via search\_web against arxiv.org/abs/2510.13786 & iclr.cc/openreview) 1. — 原文提取
  > ## Capture Limitations - Workspace sandbox restricts direct outbound HTTP/PDF download from arxiv.org; full-text PDF per-ablation exact AIME/LiveCodeBench pass-rate tables and exact hardware cluster interconnect specs could not be fetched directly and are registered as unavailable/not\_disclosed gaps pending offline PDF ingestion. — 原文提取

归属与范围：已穿透核验 arXiv:2510.13786（2025-10-15，ICLR 2026 Oral；Devvrit Khatri、Lovish Madaan、Rishabh Tiwari、Rachit Bansal、Sai Surya Duvvuri、Manzil Zaheer、Inderjit S. Dhillon、David Brandfonbrener、Rishabh Agarwal；UT Austin & Meta 等）。论文累计消耗超 40 万 GPU 小时建立 Sigmoid RL 计算缩放定律，并外推至 10 万 GPU 小时 8B 稠密模型与 5 万 GPU 小时 17Bx16 Llama-4-Scout MoE 单次运行。消融严格区分「决定渐近上限」与「调节算力效率」两类机制：CISPO 损失与 FP32 输出头精度、长生成上下文共同抬高上限，而 PipelineRL 异步流式更新、Prompt 级损失聚合、批级优势归一化、零方差 Prompt 过滤与 No-Positive-Resampling 课程主要压缩达成曲线所需算力成本。受沙箱限制未能直拉 PDF 全文（已登记 unavailable 与集群拓扑细节 not\_disclosed 缺口）。

来源缺口：

- `unavailable`：受工作区沙箱出站限制，未能直拉 https://arxiv.org/pdf/2510.13786 原文 PDF；已通过检索交叉核验 Sigmoid 公式、40 万/10 万/5 万 GPU 小时实验规模、CISPO/FP32/PipelineRL 消融分工及全部作者机构，但各基准（如 AIME 24/25、LiveCodeBench）逐曲线准确率表格待离线补抓 PDF 复核。 [线索](https://arxiv.org/abs/2510.13786)
- `not_disclosed`：已检索到的一手摘要未披露 10 万 GPU 小时运行中采样推理集群与梯度训练集群的物理 GPU 配比、PipelineRL 在 17Bx16 MoE Expert Parallelism All-to-All 权重热更新下的网络带宽占用上限，以及千卡/万卡节点故障重算对有效 Goodput 的扣减细节。

[返回赛道总览](../赛道总览.md#digest-dac6bf1d5815041f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
