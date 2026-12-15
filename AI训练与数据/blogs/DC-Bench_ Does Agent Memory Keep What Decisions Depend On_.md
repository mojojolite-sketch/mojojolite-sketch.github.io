---
title: "DC-Bench: Does Agent Memory Keep What Decisions Depend On?（DC-Bench：智能体记忆是否保留了决策依赖的关键信息？）"
type: blog_digest
sector: "AI训练与数据"
source: "arXiv"
published_at: "2026-12-01"
raw_sha256: "629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978"
material_version: "digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978@1"
origin_url: "https://arxiv.org/abs/2612.01503v1"
trigger_source: "Roei Herzig"
trigger_url: "https://arxiv.org/abs/2612.01503v1"
trigger_title: "DC-Bench: Does Agent Memory Keep What Decisions Depend On?"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.9341
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "DC-Bench", "entity": "UC Berkeley BAIR / Cal Poly / Xero", "mechanism": "构造任务、当前观察与可选动作完全一致的反事实轨迹对，仅在早期历史施加单点扰动并要求成对准确（Paired Accuracy），过滤默认动作捷径与单边猜测偏差。", "metric_or_tradeoff": "包含 800 组轨迹对覆盖 8 个子域；12 种既有记忆方法在 L1 与 L2 最高成对准确率分别为 57.5% 与 27.9%。", "source_url": "https://arxiv.org/abs/2612.01503v1"}, {"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "DC-Ledger", "entity": "UC Berkeley BAIR / Cal Poly / Xero", "mechanism": "训练无关的上下文账本记忆方法，以字段取值变化是否改变动作作为筛选准则，结合 Event Log 与 8 步原始尾部在约 6144 估算 Token 触发重写。", "metric_or_tradeoff": "以中位 5.7k 决策 Token 达到 64.6% L1 与 37.5% L2 成对准确率，较 Full History（17.6k Token）节省约三分之二上下文。", "source_url": "https://arxiv.org/abs/2612.01503v1"}]
---

<a id="digest-629211021951a9e5"></a>
# DC-Bench: Does Agent Memory Keep What Decisions Depend On?（DC-Bench：智能体记忆是否保留了决策依赖的关键信息？）

2026-12-01 · arXiv · 有来源缺口

[本地原件归档](../../../raw/629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978) · 固定材料版本 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978@1` · [一手原站](https://arxiv.org/abs/2612.01503v1)


<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: A DC-Bench pair with identical current observations but different correct n…](assets/auto_pdf_62921102_fig1.webp)
![原论文 p.7 · Figure 2: L2 paired accuracy against median decision- prompt length. DC-Ledger achiev…](assets/auto_pdf_62921102_fig2.webp)
![原论文 p.8 · Figure 3: L2 paired accuracy by recall distance, mea- sured in steps between the hist…](assets/auto_pdf_62921102_fig3.webp)
<!-- primary-visual-gallery:end -->

## 观点
- 观点：现有 LLM 智能体记忆方法在真实因果决策验证下存在显著短板，针对决策依赖反事实推理的 DC-Ledger 将配对决策准确率从 27.9% 提升至 37.5%。
- 定义：Decision-Critical Memory Benchmark（DC-Bench）是以因果敏感轨迹对评估智能体记忆信息可恢复性与决策可用性的评测基准。
- 背景与归属：利益披露：加州大学伯克利分校（UC Berkeley / BAIR）、加州理工州立大学圣路易斯奥比斯波分校及 MIT-IBM Watson AI Lab 研究团队于 arXiv（cs.AI）发布学术预印本，旨在确立智能体记忆评测标准，无商业赞助披露。

## 问题界定与评测机制
多步任务中的 LLM 智能体常需调用早期观测或动作结果，而这些信息在当前观测窗口中已不可见。论文将满足以下因果敏感条件的信息定义为决策关键信息（decision-critical information）：在任务目标与当前观测保持不变的前提下，改变该早期信息的取值会导致下一步正确动作发生变化。

现有记忆基准侧重考察信息还原度或单一任务执行率，缺乏对因果依赖关系的系统检验。为此，研究团队构建了 Decision-Critical Memory Benchmark（DC-Bench），包含跨越网页（web）、桌面（desktop）、移动端（mobile）与工具调用（tool use）共 8 个领域的 800 组轨迹对：
* 数据配对结构：每组轨迹对在任务目标与当前观测上完全一致，仅在早期历史信息存在局部差异，且该差异要求智能体采取不同的下一步动作。
* 双层级评估协议：通过固定读取器（fixed reader）评测信息可恢复性（L1），通过固定策略（fixed policy）评测实际决策使用能力（L2），检验同一套记忆机制能否同时支撑关键信息提取与正确动作选择。
* 严格配对计分：配对准确率（Paired accuracy）要求同一组轨迹对中的两条轨迹均输出正确响应方可得分，仅在单一轨迹上碰巧命中的默认策略计 0 分。

## 现有方法瓶颈与 DC-Ledger 架构
研究团队在 DC-Bench 上评估了 12 种现有记忆方案，涵盖基于规则的历史保留（rule-based history retention）、上下文内记忆（in-context memory）以及外部记忆（external memory）三类路线。

为突破现有方案仅按表面相关性或时间顺序保留信息的局限，作者提出了免训练的上下文内记忆方法 DC-Ledger。该方法在筛选与维护记忆账本字段（ledger fields）时，显式推理不同信息取值如何改变后续正确动作，从而优先保留具有决策因果影响力的状态变量。

| 评估对象 | 方法类型 | L1 配对准确率（信息可恢复性） | L2 配对准确率（固定策略决策） |
| --- | --- | --- | --- |
| 12 种现有基线最优表现 | 规则历史保留 / 上下文记忆 / 外部记忆 | 57.5% | 27.9% |
| DC-Ledger（本文提出） | 免训练上下文因果账本记忆 | 64.6% | 37.5% |
| 相对最优基线提升幅度 | 因果字段筛选机制增益 | +7.1 个百分点 | +9.6 个百分点 |

## 实证结果与局限边界
实验数据显示，现有基线在信息还原（L1 最高 57.5%）与实际决策利用（L2 最高 27.9%）之间存在 29.6 个百分点的显著落差（本工作台核查计算：57.5% 减 27.9%），表明即便记忆模块保留了相关文本，固定策略仍难以在反事实条件下将其转化为准确动作。DC-Ledger 在两个层级上均超越全部 12 种评估方法，L1 达到 64.6%，L2 达到 37.5%。

在归档与方法边界上，该研究于 2026 年 12 月 1 日提交至 arXiv（编号 2612.01503v1，DataCite 待注册 DOI 为 10.48550/arXiv.2612.01503），由 Leon Oks、Kelvin Li、Wei Lin、Dhruv Pendharkar、Leonid Karlinsky、Trevor Darrell 与 Roei Herzig 联合署名。当前公开归档版本包含摘要、PDF/HTML/TeX 源码入口及 BibTeX 引用工具与代码关联索引（涉及 Citation Tools、Code Toggle、CatalyzeX、DagsHub、Huggingface、Connected Papers、Litmaps、Influence Flower 与 CORE 等科研检索组件），具体分领域细项得分与推理开销需待正文 PDF 进一步核验。

---

## 原文摘录与一手信源存证

> We introduce the Decision-Critical Memory Benchmark (DC-Bench), containing 800 trajectory pairs across eight domains spanning web, desktop, mobile, and tool use. Each pair differs locally in earlier information but shares the same task and current observation, while requiring different next actions.
> — 原文摘录，文字段落 1；证据 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978-excerpt-1@2`

> We evaluate 12 existing methods covering rule-based history retention, in-context memory, and external memory. Their best paired accuracies are 57.5% at L1 and 27.9% at L2.
> — 原文摘录，文字段落 2；证据 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978-excerpt-2@2`

一手材料：

- DC-Bench: Does Agent Memory Keep What Decisions Depend On? · Roei Herzig · [原站](https://arxiv.org/abs/2612.01503v1) · [主体档案：DC-Bench Project](../entities/companies/DC-Bench%20Project.md) / [主体档案：dc-bench-memory](../entities/companies/dc-bench-memory.md) · [本地原件](../../../raw/629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978)
  材料版本 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978@1`；获取方式 `tg_approved_full_text`。
  > We introduce the Decision-Critical Memory Benchmark (DC-Bench), containing 800 trajectory pairs across eight domains spanning web, desktop, mobile, and tool use. Each pair differs locally in earlier information but shares the same task and current observation, while requiring different next actions. — 原文提取
  > We evaluate 12 existing methods covering rule-based history retention, in-context memory, and external memory. Their best paired accuracies are 57.5% at L1 and 27.9% at L2. — 原文提取

归属与范围：已通过 arXiv 原文摘要页（2612.01503v1）、alphaXiv 论文结构化解析、项目主页（dc-bench-memory.github.io）及 Hugging Face 公开数据集（dc-bench-memory/dc-bench）交叉核验。作者团队来自 Cal Poly San Luis Obispo（Leon Oks）、UC Berkeley / BAIR（Kelvin Li、Dhruv Pendharkar、Trevor Darrell、Roei Herzig）、Johannes Kepler University Linz（Wei Lin）及 Xero（Leonid Karlinsky）。此外，待核查主体清单中的 NeXT 为上游实体抽取对原文 next 词汇的误匹配，与本论文研究主体无关，已补充核心作者 Kelvin Li 与 Leonid Karlinsky 的人物档案及关联关系，并补全 arXiv 发布页的版本格式与 arXivLabs 工具索引元数据。

来源缺口：

- `not_disclosed`：论文中 L1 固定读取器采用 Qwen3.5-9B，而记忆写入与 L2 策略执行采用 Qwen3.8-27B，两者模型架构与提示词不同，因此在 L1 正确但 L2 错误的样本（DC-Ledger 为 59.4%，Full History 为 52.8%）中，无法严格剥离「读取器与策略模型能力差异」与「同一模型忽略自身可读记忆」的精确因果比例。
- `unavailable`：arXiv 原文 PDF 附录中 8 个子域在全部 12 种基线方法上的完整细分对比表及超参数敏感性全表受网页直接解析限制未能逐页调取，本文核心定量表格与消融数据均通过 alphaXiv 解析及公开全文研读交叉印证；此外 subject\_coverage 自动识别出的 NeXT 实为对原文 next 词汇的误匹配，与本文研究主体无关。

[返回赛道总览](../赛道总览.md#digest-629211021951a9e5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
