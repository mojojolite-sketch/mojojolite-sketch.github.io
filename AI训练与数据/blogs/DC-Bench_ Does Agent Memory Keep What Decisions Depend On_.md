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

## 观点
- 观点：==现有 LLM 智能体记忆方案在因果决策验证下短板显著，12 种主流基线配对决策准确率最高仅 27.9%==；针对决策依赖开展反事实推理的 DC-Ledger 将该指标提升至 37.5%。
- 定义：Decision-Critical Memory Benchmark（DC-Bench）是以因果敏感轨迹对分层评估智能体记忆可恢复性（L1）与决策可用性（L2）的评测基准。
- 背景与归属：UC Berkeley / BAIR、Cal Poly SLO 与 MIT-IBM Watson AI Lab 团队（Leon Oks 等 7 位作者）2026-12-01 发布于 arXiv（2612.01503v1），学术预印本，无商业赞助披露。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: A DC-Bench pair with identical current observations but different correct n…](assets/auto_pdf_62921102_fig1.webp)
![原论文 p.7 · Figure 2: L2 paired accuracy against median decision- prompt length. DC-Ledger achiev…](assets/auto_pdf_62921102_fig2.webp)
![原论文 p.8 · Figure 3: L2 paired accuracy by recall distance, mea- sured in steps between the hist…](assets/auto_pdf_62921102_fig3.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
在长程多步交互任务中，LLM 智能体经常需要调用早期步骤获得的观测结果或动作反馈，而这些关键历史信息在当前步的观测窗口中已经不可见。如何压缩、筛选并在合适时机召回历史状态，直接决定了多步执行能否稳定收敛。然而，现有智能体记忆评测基准大多聚焦于两类传统指标：一是考察文本片段或历史事实的检索还原度，二是统计单一执行轨迹上的最终任务完成率。

这两类指标在工程诊断上均存在显著盲区。高检索还原度只能证明记忆模块把历史文本保存了下来，无法检验下游策略模型在真正需要做分支决策的节点上，能否准确读取并将该信息转化为正确动作；而单一轨迹任务完成率则容易被大语言模型的默认先验、高频习惯动作或碰巧命中的快捷路径所掩盖。结果往往是「记住了却没用上」与「没记住却蒙对了」混杂在一起，现有评测体系缺乏对历史记忆内容与下一步动作之间因果依赖关系的严格检验。

## DC-Bench 评测机制与 DC-Ledger 架构
为准确界定智能体在长程任务中真正需要保留的状态变量，论文将满足如下反事实因果条件的历史信息定义为决策关键信息（decision-critical information）：在任务目标与当前步观测完全保持不变的前提下，只要改变该早期信息的取值，智能体在下一步应当采取的正确动作就会随之发生变化。

围绕这一核心定义，研究团队构建了跨越网页、桌面、移动端与工具调用共 8 个领域的 800 组轨迹对，并通过三项严格规则组成解耦评测机制：
- 因果敏感数据配对：每组轨迹对共享完全一致的任务目标与当前观测，仅在早期历史中存在一处局部差异，且该差异要求下一步输出不同动作。
- 双层级解耦评估协议：L1 层采用固定读取器专门评测记忆中关键信息的可恢复性；L2 层采用固定策略模型专门评测记忆驱动实际决策的使用能力。
- 严格配对计分标准（Paired accuracy）：同一组两条轨迹均输出正确响应方可计分，任何依赖默认动作仅在单一轨迹上碰巧命中的策略均直接计 0 分。

在系统评测了规则历史保留、上下文内记忆与外部记忆三大类共 12 种现有基线方案后，作者进一步提出了免训练的上下文内记忆方法 DC-Ledger。在筛选、更新与维护记忆账本字段时，DC-Ledger 会显式推理不同历史信息取值将如何改变后续正确动作，从而优先保留具备真实决策因果影响力的状态变量，剔除对后续分支无影响的冗余背景噪声。

## 实证结果与工程边界
在 800 组轨迹对的严格配对评测中，现有记忆方案暴露出「存得住但用不上」的巨大断层，而 DC-Ledger 在 L1 与 L2 两个层级均全面超越全部 12 种基线：

| 评估对象 | 方法类型 | L1 配对准确率 | L2 配对准确率 |
| --- | --- | --- | --- |
| 12 种现有基线最优 | 规则/上下文/外部记忆 | 57.5% | 27.9% |
| DC-Ledger | 免训练上下文因果账本 | 64.6% | 37.5% |
| 相对最优基线提升 | 因果字段筛选增益 | +7.1 pp | +9.6 pp |

数据显示，12 种现有基线最优 L1（57.5%）与最优 L2（27.9%）之间存在 29.6 个百分点落差；即便引入因果账本筛选，DC-Ledger 的 L2（37.5%）较 L1（64.6%）仍有 27.1 个百分点转化缺口，说明保留信息与在反事实条件下精准切换动作之间仍存在深层鸿沟。从工程边界看，37.5% 的绝对配对决策准确率距高可靠自治尚远，且上下文内因果推理会增加账本维护 token 与延迟。归档信息方面，该文于 2026-12-01 提交 arXiv（2612.01503v1，DataCite 待注册 DOI: 10.48550/arXiv.2612.01503），页面含摘要、PDF/HTML/TeX 源码及 BibTeX、Citation Tools、Code Toggle、CatalyzeX、DagsHub、Huggingface、Connected Papers、Litmaps、Influence Flower 与 CORE 等检索索引入口。

## 交叉核查与口径边界
本工作台核查确认，12 种基线最优 L1（57.5%）与 L2（27.9%）的 29.6 个百分点落差，以及 DC-Ledger（64.6% 对比 37.5%）的 27.1 个百分点转化缺口，均由原论文公开汇总指标直接算得，口径自洽。作者完整名单为 Leon Oks、Kelvin Li、Wei Lin、Dhruv Pendharkar、Leonid Karlinsky、Trevor Darrell、Roei Herzig；当前摘要未含 8 个领域的分项得分、12 种基线逐一明细及具体推理开销，待正文 PDF 核验。本工作台推断，免训练上下文账本在复杂长程任务中易受窗口膨胀与成本制约，未来需结合结构化外部状态存储，兼顾因果决策精度与线上部署效率。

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
