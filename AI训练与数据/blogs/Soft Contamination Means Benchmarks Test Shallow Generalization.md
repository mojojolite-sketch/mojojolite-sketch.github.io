---
title: "Soft Contamination Means Benchmarks Test Shallow Generalization"
type: blog_digest
sector: "AI训练与数据"
source: "Arb Research (Spiesberger et al.) · arXiv:2602.12413"
published_at: "2026-02-12"
raw_sha256: "e3358442675af2da4244bccc079df8b73f210be1114ef661b2268ad5b34d6311"
material_version: "digest-material-e3358442675af2da4244bccc079df8b73f210be1114ef661b2268ad5b34d6311@1"
origin_url: "https://arxiv.org/abs/2602.12413"
trigger_source: "arXiv (Spiesberger et al.)"
trigger_url: "https://arxiv.org/abs/2602.12413"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.9364
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "语义软污染全链条审计管线 (arXiv:2602.12413)", "entity": "Arb Research", "mechanism": "以llama-embed-nemotron-8B分层抽样嵌入260GB语料，经Gemini两阶段判定并蒸馏LoRA Rank 32分类器检测语义重复SemDs，以同域对照基准拆穿浅层泛化", "metric_or_tradeoff": "传统10-20-gram与MinHash仅拦截0.57%-10.87%野生SemDs；万分之四自然剂量令MuSR保留分虚增9.9-11.4 pp，分类器仍漏检16.5%-30.4% subset", "source_url": "https://arxiv.org/abs/2602.12413"}]
---

<a id="digest-e3358442675af2da"></a>
# Soft Contamination Means Benchmarks Test Shallow Generalization

2026-02-12 · Arb Research (Spiesberger et al.) · arXiv:2602.12413 · 有来源缺口

[本地原件归档](../../../raw/e3358442675af2da4244bccc079df8b73f210be1114ef661b2268ad5b34d6311) · 固定材料版本 `digest-material-e3358442675af2da4244bccc079df8b73f210be1114ef661b2268ad5b34d6311@1` · [一手原站](https://arxiv.org/abs/2602.12413)

## 观点
- 观点：==现有去污流水线对语义重复拦截率不足11%，仅0.04%自然软污染即可虚增未见评测集9.9至11.4个百分点==。
- 定义：软污染指训练语料与评测题共享底层算法或推理结构但表述改写，致使基准仅测出浅层泛化。
- 背景与归属：Arb Research、查尔斯大学与牛津大学团队于2026-11-07发布arXiv:2602.12413v2（收录于NeurIPS 2026）。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 1: Our full pipeline from input data to experimental outcomes.](assets/auto_pdf_e3358442_fig1.webp)
![原论文 p.6 · Figure 2: The relationship between cosine similarity and rates of semantic duplicates…](assets/auto_pdf_e3358442_fig2.webp)
![原论文 p.7 · Figure 3: Occurrence of semantic duplicates by Olmo training phase for two benchmarks…](assets/auto_pdf_e3358442_fig3.webp)
![原论文 p.9 · Figure 4: Ecologically valid finetuning on MuSR. Accuracy on unseen items (top row) a…](assets/auto_pdf_e3358442_fig4.webp)
<!-- primary-visual-gallery:end -->

## 上代基线与关键增量速览
过往大语言模型（LLM，复数LLMs）评测默认“去除了精确文本重合就等于零泄漏”，但本论文对260 GB OLMo 3开源语料开展全链路语义检索后证实，传统Decontamination（去污，指用n-gram或哈希规则清洗评测泄漏样本）几乎无法识别改写题。研究将评测重合明确拆分为两层：传统字面Duplicates（精确重复样本）以及Semantic Duplicates（语义重复，简称SemDs，即换壳、改变量名或泛化包装但解法同源的题目）。

- 语料审计规模：样本覆盖1% Dolma3预训练语料（总计6.0 TB）、1% Dolmino中期语料（250 GB）以及100% Dolci后训练语料（包含SFT 3.08 GB、DPO 811 MB与RL 483 MB）。
- 检索与标注信度：团队使用llama-embed-nemotron-8B在8张H100耗时约2天建库，经gemini-3-flash-preview与gemini-3-pro双模型交叉标注（Fleiss κ在CodeForces达0.78、MBPP达0.904），蒸馏出的Rank 32 LoRA（低秩适配微调）分类器测试准确率达95.31%与96.79%。
- 编程基准野生污染：在MBPP（基础Python编程基准）中，Top-100召回语义重复率高达100%（仅Top-1即达90%）；在CodeForces（竞赛算法题基准）中语义重复率达75.9%（Top-100合并77.5%，Top-1为28.4%）。
- 推理基准对比：ZebraLogic（逻辑网格推理基准）在Dolci-RL中检出至少49.5%精确重复（4×4以上高难题达70%+，直接解释OLMo在SFT 18% → DPO 28.4% → RL 32.9%的分数跳升，官方随后修复）；仅MuSR（多步软推理基准）整体保持干净（最高余弦相似度约0.4）。

### 去污规则失灵与语义改写分类
针对上述已检出的语义重复样本，研究团队系统评测了主流实验室（含OpenAI与Anthropic公开方案）与开源社区的常用去污规则，结果显示字面匹配全面失守：

- n-gram与字符规则：Anthropic Opus 4.5 20-gram在CodeForces/MBPP仅截获0.78%/0.04%，OpenAI GPT-4 50字符规则仅6.52%/0.27%，GPT-3 13-gram仅6.09%/0.10%，OLMo 3默认去污规则仅5.83%/0.10%。
- 哈希与代码查重：MinHash近重复检测仅截获0.09%/0.00%，专用代码克隆检测在CodeForces仅0.21%，UniXcoder向量基线仅0.20%；即使将全部公开去污规则串联联用，总拦截率仍停留在10.87%（CodeForces）与0.57%（MBPP）。
- 改写结构分布：绝大多数逃逸样本属于“同算法不同情境包装”（在CodeForces占63.2%、MBPP占42.9%）以及“包含原题为特例的泛化题”（占8.0%与22.6%），常规表面哈希几乎无法触及底层结构等价。

## 受控污染与生态级泛化虚增机制
为量化软污染对Finetuning（微调）阶段榜单分数的因果效应，团队基于Olmo-3-7B的Instruct（指令微调版，配Claude Opus 4.5生成高质量思维链）设计了半拆分Rank 16 LoRA受控实验，并在NVIDIA GH200上复现真实SFT（有监督微调）自然稀释比例。

- 字面去污漏放语义同源题 → 经后训练SFT吸收题型模板 → ==生态级4/10,000自然污染即可把未见评测集拉高9.9至11.4个百分点（p<0.05）==（失效边界：需训练至高轮次才显著放大，且部分跨集题呈现真迁移）。
- MuSR半拆分对照：注入语义重复后，模型在已见与未见两半子集均大涨20至22个百分点（由66.0%升至86–88%），普通高余弦非重复样本几乎持平（68.6%），域外侦探推理对照TrueDetective维持约28%不变。
- ZebraLogic与ARC对照：在ZebraLogic上，精确重复分别提分+11.5与+6.5个百分点，而叠加多类改写变体反而下跌8.5至8.9个百分点；域外科学推理基准ARC（AI2 Reasoning Challenge，采用ARC-Challenge子集）全程维持约50%，说明污染增益高度局限于同分布题型。
- 生态级自然混合实验：在10,000条常规SFT数据中仅混入500条语义重复（对应自然语料约4/10,000稀释比例，训练至Epoch 10），三款开源模型在未见子集上全面虚高：Olmo-3-7B达62.4%对比51.0%（+11.4 pp），Qwen3（通义千问第三代模型）8B达68.9%对比59.0%（+9.9 pp），Qwen3.5-9B达74.7%对比63.3%（+11.4 pp）。

### 浅层泛化诊断与评测防污染含义
- 半拆分隔离设计：研究将评测集对半切分为已见与未见两半，仅向训练集注入已见半集的语义改写题，结果未见半集同步暴涨，直接证伪“未见原题即代表真实推理能力”的静态榜单假设。
- 精确与语义分叉：在MBPP受控实验中，语义重复组不仅令MBPP未见子集上升+7.2个百分点（已见+8.7个百分点），还带动HumanEval涨至67.0%；相比之下，纯精确重复虽推高同集得分，却使HumanEval跌至49.2%，揭示死记硬背与模板迁移的分化。

## 交叉核查与口径边界
- 本工作台核查确认，arXiv v2（NeurIPS 2026终版）较v1下修了部分污染占比（CodeForces 78% → 75.9%、ZebraLogic 50% → 49.5%），并将生态级虚增从约5%更新为9.9–11.4个百分点；MIT协议仓库AriSpiesberger/Soft-Contamination-Prevelance未附带260 GB向量库与分类器权重。
- 反例与归因边界值得警惕：MBPP的语义重复使HumanEval从55.3%升至67.0%（+11.7 pp，精确重复反降至49.2%），说明部分语义变体带来真实编码泛化；本工作台推断，Epoch 5时Olmo-3未见子集并无显著差异（p=0.852），Epoch 10落差有6.4 pp来自干净基线过拟合，该结论与ScaleAI/HSS及Mercor OWE-Bench（17.6分隐藏落差）相互印证。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 研究系统揭示传统 n-gram 去重无法拦截语义等价但字面改写的“软污染”（Soft Contamination）：对 OLMo 3 语料审计发现 CodeForces 存在 76%–78%、MBPP 存在 100% 语义重复，ZebraLogic 存在 50% 精确重复。
> — 原文摘录，文字段落 1；证据 `digest-material-e3358442675af2da4244bccc079df8b73f210be1114ef661b2268ad5b34d6311-excerpt-1@1`

一手材料：

- Soft Contamination Means Benchmarks Test Shallow Generalization · Arb Research (Spiesberger et al.) · [原站](https://arxiv.org/abs/2602.12413) · [主体档案：Arb Research](../entities/labs/Arb%20Research.md) / [主体档案：Ari Spiesberger](../entities/people/Ari%20Spiesberger.md) · [本地原件](../../../raw/e8a802ec719c8afc6ad5c4136796898d9be541a6a4a53d2803e54d2d2c72da54)
  材料版本 `digest-material-e8a802ec719c8afc6ad5c4136796898d9be541a6a4a53d2803e54d2d2c72da54@1`；获取方式 `tg_approved_full_text`。
  > Authors: Ari Spiesberger\* (Arb Research), Juan J. — 原文提取
  > Training on benchmark test items is a classic way to overestimate generalization to unseen problems. — 原文提取

归属与范围：Arb Research（并列一作 Ari Spiesberger、Juan J. Vazquez；联合导师 Gavin Leech、Nandi Schoots \[University of Oxford\]，合作者 Nicky Pochinkov、Peli Grietzer、Tomáš Gavenčiak \[Charles University\]）发表 NeurIPS 2026 论文（arXiv:2602.12413，v1 2026-02-12，v2 2026-11-07；代码 MIT 开源于 AriSpiesberger/Soft-Contamination-Prevelance）。研究嵌入审计 OLMo 3 约 260 GB 语料（1% Dolma3/Dolmino + 100% Dolci3 SFT/DPO/RL），发现 CodeForces 75.9% 与 MBPP 100% 题目存在语义重复、ZebraLogic 存在 \>=49.5% 精确重复（OLMo 团队后续已修复）；常见 10–20-gram、MinHash 与 CodeBLEU 仅滤除 0.57%–10.87%。在 OLMo-3-7B、Qwen3-8B 与 Qwen3.5-9B 按万分之四自然密度混入语义重复可令 MuSR 保留分虚增 9.9–11.4 pp（受控组最高 +22 pp）且不迁移至弱对照基准（MBPP 向 HumanEval 除外，+11.7 pp）。

来源缺口：

- `not_disclosed`：闭源基准对比模型 Qwen3-8B-base 与 Qwen3.5-9B-base 的预训练与后训练语料未公开，无法直接审计其既有软污染基线；对 OLMo 3 预训练库（Dolma3\_6T-mix 6.0 TB 与 Dolmino-mix 250 GB）仅按 1% 分层采样嵌入且未覆盖 RL 环境生成的合成轨迹数据，所测 75.9%–100% 重复率为下界估计。 [线索](https://arxiv.org/abs/2602.12413)
- `pending_verification`：受控微调实验仅使用 LoRA（Rank 16）且控制基准存在量程与域偏差（TrueDetective 基准仅 28.3% 接近 24% 随机猜率；ARC-Challenge 属科学问答而非逻辑谜题），GitHub 仓库公开全套脚本但未附带 260 GB 语料向量与微调权重。 [线索](https://github.com/AriSpiesberger/Soft-Contamination-Prevelance)

[返回赛道总览](../赛道总览.md#digest-e3358442675af2da) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
