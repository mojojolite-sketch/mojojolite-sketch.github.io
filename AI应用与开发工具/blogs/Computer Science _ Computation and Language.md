---
title: "Computer Science > Computation and Language"
type: blog_digest
sector: "AI应用与开发工具"
source: "arXiv:2610.02076 (Microsoft · Yinheng Li & Justin Wagle)"
published_at: "not_disclosed"
raw_sha256: "61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa"
material_version: "digest-material-61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa@1"
origin_url: "https://arxiv.org/abs/2610.02076"
trigger_source: "arXiv.org"
trigger_url: "https://arxiv.org/abs/2610.02076"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "沙盒、推理与状态基建"
topic_confidence: 0.9008
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "model_inference_routing", "pattern_id": "custom_rl_low_latency", "system": "LLM-as-Jev 无前缀冲突后缀树框架", "entity": "Microsoft", "mechanism": "以 Best answer: [ 前缀配右括号数字后缀构造无前缀冲突树，单次预填充后 1–3 步并行求值校准概率，配合树分解 Listwise 损失与 Top-64 三重 KL 锚点微调", "metric_or_tradeoff": "Qwen3.5-4B 免训练 JevBench 81.4%（ECE 0.057）、LoRA 84.0%、Thinking 4096 达 94.8%；单次仅 2 步前向合 30 美元/百万决策，但数字分词共享首位易碰撞", "source_url": "https://arxiv.org/abs/2610.02076"}]
---

<a id="digest-61252402565f67ca"></a>
# Computer Science \> Computation and Language

发布日期未知 · arXiv:2610.02076 (Microsoft · Yinheng Li & Justin Wagle) · 有来源缺口

[本地原件归档](../../../raw/61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa) · 固定材料版本 `digest-material-61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa@1` · [一手原站](https://arxiv.org/abs/2610.02076)

## 观点
- 观点：==冻结Qwen3.5-4B免训练达81.4%，开4,096思考跃至94.8%持平GPT-5.6 Sol且省5.5倍==；开源读出击穿闭源决策黑箱。
- 定义：Microsoft提出的零架构修改决策框架，借右括号数字后缀树与Top-64 KL锚点直接从通用LLM提取校准概率。
- 背景与归属：Microsoft研究员Yinheng Li与Justin Wagle发arXiv:2610.02076v3，基于开源Qwen验证无闭源绑定。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1 | Overview of LLM-as-Jev, illustrating prompt prefilling, candidate suffix t…](assets/auto_pdf_61252402_fig1.webp)
![原论文 p.4 · Figure 2 | Forward evaluation steps after prompt KV-cache prefill versus candidate co…](assets/auto_pdf_61252402_fig2.webp)
![原论文 p.5 · Figure 3 | Action sites of the tree-factorized listwise loss and KL regularization an…](assets/auto_pdf_61252402_fig3.webp)
![原论文 p.9 · Figure 4 | Change from the original model after training on the intent (Intent-1ep)…](assets/auto_pdf_61252402_fig4.webp)
![原论文 p.10 · Figure 5 | Anchor-weight (𝜆) and LoRA ablations on Reason+Long-12k across benchmark…](assets/auto_pdf_61252402_fig5.webp)
![原论文 p.11 · Figure 6 | Public JevBench accuracy of Qwen3.5-4B across thinking budgets with the L…](assets/auto_pdf_61252402_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
TypeSafe AI于2026年9月推出闭源System One决策模型Jev（输入\$0.042/MTok、输出免费），引爆社区在JevBench（Benchmark Heaven维护的决策基准，含231公开题与308未公开题）涌现超60个复现模型。现有方案存在三重架构短板：

- 专用分类头与保留词表绑定：社区微调模型（如Imajev-4B、Kev-0.6B）外挂指针头或专用词元，新基座发布须重训，无法直接继承新LLMs（单数LLM）的推理与多模态能力。
- 单字母上限与孤立打分开销：免训练字母读出（如SemIf）受限于16或26选项，无法跑77类Banking77（银行客服高基数意图基准）或151类CLINC150；逐项二元提问（LLM2Jev）具O(K)开销且缺跨项比较，JevBench仅76.2%。
- 无约束微调破坏校准与对话：社区LoRA或全参微调依赖昂贵教师数据，极易劣化概率Calibration（概率校准度，预测置信度与真实命中率一致性）并引发生成失控。
- 新方案切入点与代价转换：Microsoft提出LLM-as-Jev零修改框架，以`Best answer: [`接右括号数字后缀`k]`构成无前缀冲突前缀树，单次预填充加1–3步并行打分即可覆盖任意选项数，配树分解Listwise损失与KL锚点；代价是逐位分词器令选项1与10共享首token（MMLU-Pro净损15题），且锚点训练慢约2.25倍。

## 无前缀冲突后缀树、KL 锚点与数据陷阱
论文在Qwen3.5-4B与Qwen3-0.6B上系统验证了接口、锚点与数据构型规律（所用基准多源自顶级学术Conference会议Proceedings论文集）：

- 无前缀冲突后缀与分词适配：模板以`k]`作后缀，右括号保证`1]`绝不成`12]`前缀，实测扩展至1,000选项。逐位分词器（Qwen、Llama 2）树高为floor(log10(K))+2，三位成组分词器（Phi-4）1–999仅需2层树高；针对SentencePiece独立切分插空格问题，改由整串分词截取后缀并校验前缀一致。
- 树分解损失与Top-64 KL三重Anchor（锚点）：训练仅沿真值路径计算合法词元重归一化负对数似然L_tree，叠加三项对冻结原模型的KL锚点（L_mass锁合法/非法质量比、L_out保非法词元排序、L_pos锁回复起止分布）；Top-64截断加单余量桶将每点缓存由0.6–1.0 MB压至0.5 KB（覆盖94.5%–98.9%非法质量与99.9%上下文质量，误差<=7.3e-4 nats），采样3个非路径节点平衡效率。
- 意图微调陷阱：仅用95,461条意图常识数据（Intent-1ep）微调后，4B在JevBench由81.4%跌至74.9%，ECE（期望校准误差）恶化至0.134，74道二元题“yes”预测由36次飙至49次。
- 短上下文陷阱：引入6项推理构建Reason-9k（9,000条推理集）消除肯定偏置后，扩至Reason-30k（30,000条短文集）反令37道超1,500 tokens长文题正确数由23跌至17（p=0.03）；掺入3,000条长文数据构成Reason+Long-12k（简称Long-12k，12,000条长短平衡Dataset）方将4B拉回22/37、0.6B翻倍至14/37。
- 无锚点生成崩塌：λ=0下4B与0.6B在文本模式分别有69/231与176/231条在`]`后失控吐字，唯有λ=1将失控压至0条与1条，并守住Dolly-15k/MT-Bench对话与WikiText-2困惑度（11.47对比原模型11.41）。

- 无锚点微调仅优化合法路径交叉熵 → 非法词元与回复起止位置分布剧烈漂移 → ==零锚点下4B有69条、0.6B有176条文本失控，加入Top-64三重KL锚点后压至0条与1条==（失效边界：锚点采样3个非路径节点令训练耗时增至无锚点的2.23–2.25倍）。

## 免训练基线、Thinking Jev 与成本矩阵

![Computer Science \> Computation…：JevBench Public (%)对比](assets/auto_61252402_bar.svg)

在JevBench（231公开题）、7项External（外部公开Datasets，含BoolQ、MMLU即大规模多任务语言理解基准、MMLU-Pro、ARC-Challenge、WinoGrande、SciQ与Banking77）及多模态基准上，各系统对照如下：

| 系统 / 方案 | 底座与训练方式 | 读出机制 | JevBench Public (%) | Sealed (%) | Banking77 (%) | ECE | 成本/百万次 (USD) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-5.6 Sol | 闭源旗舰生成模型（无思考） | 直接文本生成 | 94.4 | – | 86.0 | – | \$2,477 |
| Thinking Jev 4B (N=4,096) | Qwen3.5-4B冻结（预算思考） | `<think>`截断+后缀概率 | 94.8 | – | – | .042 | \$450 |
| Plumb-4B | JevK5 v0.2五轮LoRA | 字母logits+温度缩放 | 89.6 | 38.0 | – | – | – |
| Jev 1.13.0 (TypeSafe AI) | 闭源RLCD模型 | 专有强类型API | 86.6 | 36.7 | – | – | \$27（\$0.042/MTok） |
| Winnow-12B | Gemma-4-12B-it LoRA (Q8) | 答案词元logits | 85.7（复现86.6） | 33.1 | – | .058 | – |
| LLM-as-Jev 4B LoRA (λ=1) | Qwen3.5-4B LoRA+KL锚点 | 多词元数字后缀 | 84.0 | – | 75.4 | .050 | \$30（\$0.046/MTok） |
| LLM-as-Jev 4B Training-Free | Qwen3.5-4B冻结原权重 | 多词元数字后缀 | 81.4 | – | 69.0 | .057 | \$30（2次前向） |
| SemIf (Lee, 2026) | Qwen3.5-4B冻结原权重 | 字母logits | 81.0（复现80.5） | 26.3 | 不支持 | .061 | – |
| LLM-as-Jev 0.6B LoRA (λ=0.01) | Qwen3-0.6B LoRA+KL锚点 | 多词元数字后缀 | 61.0 | – | 59.0 | .121 | \$4（0.6B冻结） |

- 原生多模态与局部微调：冻结4B在6项External宏平均78.6%（胜SemIf 3.2点）、Banking77达69.0%；前置图像即在MMBench获82.4%、MMStar获64.6%（撤图跌至15.2%/28.8%）；LoRA（32.5M参数）令4B升至84.0%、0.6B在Banking77跃至60.5%。
- 预算思考收益曲线：启用`<think>`硬截断后，256 tokens内无收益（80.5%），512起单调升至4,096（均耗1,822输出tokens）达94.8%，以\$450/百万次追平GPT-5（GPT-5.6 Sol，\$2,477/百万次）。
- 算力公允定价折算：按Fireworks与Together AI每FLOP市价折算，4B免思考单次仅4.8 TFLOPs、2次前向，公允成本\$0.034–\$0.046/MTok（约\$30/百万次，Together AI已以\$0.04/MTok上线Tev1 4B）。

- 通用4B开源模型直出免解码后缀概率并按需叠加预算思考 → System 1仅2次前向（\$30/百万次）、System 2截断4,096思考tokens（\$450/百万次） → ==4B免训练达81.4%且Thinking模式达94.8%持平GPT-5.6 Sol，单次成本低5.5倍==（失效边界：4,096思考令顺序前向升至1,824次，时序数值难题仍仅答对9/15）。

## 交叉核查与口径边界
- 本工作台核查Table 15发现，全部社区与官方Jev模型在JevBench v1.4.2.2公开集（74%–89.6%）到未公开Sealed集（308题，随机基线29.3%）均暴跌超45点（仅24.0%–38.0%），公开榜单存在显著过拟合风险。
- 评测边界：作者披露§4.3数据迭代受公开JevBench误差分析启发（未用于调参或选checkpoint）；4B实验为单随机种子（20260922）且FP32参考实现（A5500 194 ms）未做推理加速。
- 本工作台推断，开源4B读出已将System 1决策API价格锚定在\$0.034–\$0.046/MTok，专有模型商壁垒已收缩至去污染数据配比与高并发低抖动服务工程。

---

## 原文摘录与一手信源存证

> Abstract:Jev-style decision models have gained surging traction by making decision-making dramatically faster and more efficient, returning categorical probability distributions over predefined options without generating free-form text.
> — 原文摘录，文字段落 1；证据 `digest-material-61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa-excerpt-1@1`

> scite Smart Citations (What are Smart Citations?)
> — 原文摘录，文字段落 2；证据 `digest-material-61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa-excerpt-2@1`

> CatalyzeX Code Finder for Papers (What is CatalyzeX?)
> — 原文摘录，文字段落 3；证据 `digest-material-61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa-excerpt-3@1`

一手材料：

- LLM-as-Jev: LLMs Are Already Jev-Style Decision Models—When and How to Fine-Tune Them (arXiv:2610.02076v3) · Microsoft (Yinheng Li & Justin Wagle) · [原站](https://arxiv.org/abs/2610.02076) · [主体档案：Microsoft](../entities/companies/Microsoft.md) / [主体档案：TypeSafe AI](../entities/companies/TypeSafe%20AI.md) · [本地原件](../../../raw/3f8669a43e52113762ed76f8d02c196aa757aa96a8bd803733485bb9f7f441dc)
  材料版本 `digest-material-3f8669a43e52113762ed76f8d02c196aa757aa96a8bd803733485bb9f7f441dc@1`；获取方式 `arxiv_html_fulltext_extraction`。
  > ## H1: LLM-as-Jev: LLMs Are Already Jev-Style Decision Models—When and How to Fine-Tune Them Abstract Jev-style decision models have gained surging traction by making decision-making dramatically faster and more efficient, returning categorical probability distributions over predefined options without generating free-form text. — 原文提取
  > ## H2: 1 Introduction Figure 1: Overview of LLM-as-Jev, illustrating prompt prefilling, candidate suffix trie, joint training-free scoring, and anchored fine-tuning. — 原文提取

归属与范围：基于 arXiv:2610.02076v3 HTML 全文（2026-10-13，124,770 字符）完成一级核查与入库，补充 Microsoft 作者归属、Tree-Factorized Listwise 损失与 KL 锚点细节、Intent/Short-Context 陷阱、Thinking Jev 预算缩放曲线及每 FLOP 市场定价对照，并与库内 TypeSafe AI 档案完成交叉核验。

来源缺口：

- `pending_verification`：论文 4B 实验均基于单随机种子（seed 20260922）与未优化 FP32 推理实现（RTX A5500/6000 Ada），且 §4.3 训练数据配比迭代曾参考 JevBench 公开集误差分析，跨种子方差与高并发生产吞吐延迟尚待独立复现。 [线索](https://arxiv.org/abs/2610.02076)

[返回赛道总览](../赛道总览.md#digest-61252402565f67ca) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
