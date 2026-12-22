---
title: "Computer Science > Distributed, Parallel, and Cluster Computing"
type: blog_digest
sector: "AI应用与开发工具"
source: "arXiv:2609.22753 (UTS · Delong Li 等)"
published_at: "not_disclosed"
raw_sha256: "07c88d9b51549a2dd2e9fdcda801bf6ad909bda5092c22a63a97802f6744ed74"
material_version: "digest-material-07c88d9b51549a2dd2e9fdcda801bf6ad909bda5092c22a63a97802f6744ed74@1"
origin_url: "https://arxiv.org/abs/2609.22753"
trigger_source: "arXiv.org"
trigger_url: "https://arxiv.org/abs/2609.22753"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "沙盒、推理与状态基建"
topic_confidence: 0.9267
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "model_inference_routing", "pattern_id": "custom_rl_low_latency", "system": "Edge-Computing-JEV 边缘服务准入编排管线", "entity": "University of Technology Sydney", "mechanism": "在共享契约校验与规范化缓存后，以 Jev 并行评估 4–6 字段有界意图契约及随请求下发的动态服务目录，缩短准入等待以保留执行死线余量", "metric_or_tradeoff": "33 条件下中位延迟降 22.7%–64.5%、4 字段费用降 59.7%–80.9%、16 req/s 保持 0.907–0.953 完成率；但 8 字段 EM 跌至 0.527–0.577 且重复缓存会抹平差异", "source_url": "https://arxiv.org/abs/2609.22753"}]
---

<a id="digest-07c88d9b51549a2d"></a>
# Computer Science \> Distributed, Parallel, and Cluster Computing

发布日期未知 · arXiv:2609.22753 (UTS · Delong Li 等) · 有来源缺口

[本地原件归档](../../../raw/07c88d9b51549a2dd2e9fdcda801bf6ad909bda5092c22a63a97802f6744ed74) · 固定材料版本 `digest-material-07c88d9b51549a2dd2e9fdcda801bf6ad909bda5092c22a63a97802f6744ed74@1` · [一手原站](https://arxiv.org/abs/2609.22753)

## 观点
- 观点：==4字段边缘准入中，Jev-1.13.0延迟比最快LLM低22.7%–64.5%、16 req/s完成率达0.91–0.95（LLM跌破0.1）==；8字段准确率骤降且缓存后优势消失。
- 定义：UTS团队构建的低延迟边缘服务准入管线，以并行决策模型替代自回归LLM解析4–8字段意图，并接入统一时间轴调度。
- 背景与归属：UTS（Delong Li等）发arXiv:2609.22753v2，无厂商赞助并开源复现代码。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Two ways to interpret the same edge request. A camera or phone at an edge s…](assets/auto_pdf_07c88d9b_fig1.webp)
![原论文 p.4 · Figure 2. Admission path in detail. The controller checks the intent cache on arrival…](assets/auto_pdf_07c88d9b_fig2.webp)
![原论文 p.9 · Figure 3. RQ1, input scale. (a) Median decision latency and (b) exact match (EM) as i…](assets/auto_pdf_07c88d9b_fig3.webp)
![原论文 p.10 · Figure 4. RQ2, input quality, across eight wording conditions that keep the same lab…](assets/auto_pdf_07c88d9b_fig4.webp)
![原论文 p.13 · Figure 6. RQ4, dynamic service catalog. (a) Top-1 service accuracy on seen (solid) a…](assets/auto_pdf_07c88d9b_fig6.webp)
![原论文 p.15 · Figure 7. Decision-latency distributions as the probability that a decision exceeds…](assets/auto_pdf_07c88d9b_fig7.webp)
![原论文 p.15 · Figure 8. Efficiency per decision: (a) API fees per 1,000 correct decisions for the…](assets/auto_pdf_07c88d9b_fig8.webp)
![原论文 p.16 · Figure 9. RQ5, modeled execution (Part A). (a) Primary completion and (b) 95th perce…](assets/auto_pdf_07c88d9b_fig9.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
在边缘计算中，用户以自然语言同时指定目标Service（服务类型）与执行约束（本地、画质、死线），网关须先完成语义Interpretation（意图解释，即将自然语言映射为强类型契约字段的准入环节）。传统方案在预算[a_i, d_i]内暴露三重短板：

- 自回归托管LLMs（单数LLM，评测DeepSeek-V4.1-Flash即1-Flash、GLM-5.3-Flash即3-Flash、Qwen3.8-Flash即8-Flash，属DeepSeek-V4/GLM-5/Qwen3家族）：即便锁温0且约束JSON，仍逐token解码，Latency（延迟）随字段与批束线性暴涨，高并发下迅速塞满槽位超时。
- 传统提取与分类器基线：早期Network意图系统（如Lumi）依赖NER（命名实体识别，从文本抽取预定义槽位实体的NLP方法）或DistilBERT分类器，目录新增服务即须重训；MiniLM重排器虽3 ms匹配未见服务，却对不支持请求拒识崩塌（F1仅0.280–0.507）。
- 自托管小决策模型：单卡H100 NVL上的SemIf-Qwen3.5-4B（基于SemIf非生成读出与SemIf-Qwen3即Qwen3底座）与421M模型Laya（简称LAY，本地轻量决策模型）虽省能耗，但分别受限于16选项硬上限与严重安全外泄。
- 新方案切入点与代价转换：UTS将TypeSafe并行决策API（Jev-1系列Jev-1.13.0，简称JEV，并行求值所有字段并输出概率分布）接入共享校验器、缓存与多节点调度器；代价是8字段复杂约束下准确率大跌，且宽目录（K>=64）单次费用反超轻量LLM。

## 统一物理时间轴准入架构与实验设计
论文将解释等待、排队、传输与服务Execution（执行）纳入同一物理时钟轴，基于8,280条盲审请求（EdgeIntent v1）开展RQ1–RQ5评测：

- 分层强类型契约：基础4字段（F=4）含Service（K服务加不支持）、Locality（仅本地/允许远端/未指定）、Quality floor与Urgency，共27(K+1)种组合；F=6增Retention与Energy，F=8再增Redundancy与Latency class；目录随请求下发，零重训热更新。
- 共享调度公式：校验通过后，调度器在t_i评估合法节点集合N_i，计算预测完成时间f_in = max(t_i, b_n) + sum(h_n(q_j)) + h_n(q_i)，择优派发f_in <= d_i的最快节点（平局优先本地）；超时未归的API调用继续占用4个并发槽位。
- 双层验证床：建模路径设4槽位、32队列并扫频1–16 req/s；真实三节点OCR测试床（本地52/59 ms、二号边缘76/89 ms、云端128/137 ms）跑IIIT5K与Tesseract，以精确文本匹配衡量Correct Completion（正确按期完成率）。

- 高并发到达下LLM逐词元解码占满准入槽位引发排队雪崩 → 换用并行决策API Jev-1.13.0将解释压至0.27秒且IQR仅64 ms → ==16 req/s按期完成率保持0.907–0.953，真实OCR打满Tesseract上限0.511==（失效边界：F=8时Jev精确匹配跌至0.527–0.577，落后DeepSeek超32点）。

## 五维定量实证（RQ1–RQ5）与三道硬边界

![Computer Science \> Distributed…：真实OCR p95（完成率）对比](assets/auto_07c88d9b_bar.svg)

跨33组实验条件，六款解释器的关键指标分化如下：

| 解释器 | 部署模式 | Base EM / Median p50 | F=8 EM | K=254未见Top-1 | 16 req/s完成率 | 真实OCR p95（完成率） | 费用/1k正确（Base/16K） |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Jev-1.13.0 | 托管并行强类型API | 0.940 / 0.274 s | 0.527 | 1.000 | 0.907 | 0.42 s (0.511) | \$0.0365 / \$1.044 |
| DeepSeek-V4.1-Flash | 托管LLM（JSON, temp=0） | 0.990 / 0.378 s | 0.930 | 0.995 | 0.093 | 1.07 s (0.411) | \$0.0905 / \$5.455 |
| GLM-5.3-Flash | 托管LLM（JSON, 最低推理） | 0.987 / 0.646 s | 0.857 | 1.000 | 0.023 | 1.05 s (0.450) | \$0.0405 / \$2.727 |
| Qwen3.8-Flash | 托管LLM（JSON, temp=0） | 0.960 / 1.774 s | 0.633 | 1.000 | 0.003 | 1.84 s (0.317) | \$0.0380 / \$3.373 |
| SemIf-Qwen3.5-4B | 自托管H100读出（<=16项） | 0.640 / 0.124 s | 0.070 | 0.000（超限） | 0.010 | 1.68 s (0.150) | 22.5 J / 378.8 J |
| Laya (421M) | 自托管H100决策模型 | 0.110 / 0.055 s | 0.003 | 0.000（超限） | 0.093 | 0.23 s (0.256) | 6.1 J / 20.4 J |

- 长度与批束抗性（RQ1）：填至16,384 tokens时，Jev延迟仅从0.274 s升至0.418 s（EM 0.913）；单消息打包k=8请求时整包仅0.290 s（单条0.036 s），三款LLM全翻倍以上（0.819–3.785 s）。
- 语料退化弱点（RQ2）：口语、中英混杂、否定与噪声等7类写法下Jev稳居0.920–0.950 EM且零越界；唯Default-baiting（默认诱导）击穿全员（GLM 0.653、Jev 0.610、DeepSeek 0.530），主因过度填充未声明字段（0.264–0.428）。
- 契约宽度与目录反转（RQ3 & RQ4）：F扩至8时三款LLM多吐28–43个Output tokens拉长延迟，Jev延迟稳在0.27 s却因组合推理掉队至0.527；K=254且50%换血时四款托管模型未见Top-1均达0.995–1.000（胜重训10秒仅0.142的DistilBERT），但Jev费用升至\$0.3798反超DeepSeek（\$0.1206）且拒识F1较弱。
- 物理时间轴与能耗（RQ5）：真实OCR传输加识别仅0.07–0.08 s，2秒死线大头被解释与排队吞噬，Jev稳态与突发均100%拒绝60条不支持请求且p95低0.63–1.42 s；同卡H100上SemIf-Qwen3.5-4B（22.5 J）与Laya（6.1 J）能耗仅为自回归Qwen3.5-4B-JSON（123.3 J）的18.2%与4.9%。

- 重复流量开启8模板规范化缓存（命中229–232/240） → 复用已校验契约绕过在线解释器 → ==各主流解释器端到端中位延迟趋同至0.06–0.09秒，每千次费用压至\$0.001–\$0.009==（失效边界：Laya复放错误决策仍停在0.233，Jev净优势严格限定在未缓存新请求）。

## 交叉核查与口径边界
- 本工作台核查确认，EdgeIntent v1由外部模型（Gemini-3.8-Flash与Claude-Opus-5.5）合成并盲审过滤，措辞可能偏向模型易解析句式；真实测试仅覆盖单一Tesseract OCR族且Hosted耗时含供应商网络波动。
- 跨文校准：对照库内LLM-as-Jev（arXiv:2610.02076），本工作台推断边缘网关最优形态为正交路由——精确缓存拦截重复请求，Jev承接F<=4–6高频低延迟新请求，轻量JSON LLM兜底F>=8与超宽目录。

---

## 原文摘录与一手信源存证

> Abstract:Natural-language service requests can require a language-model decision before execution starts, consuming part of the request's latency budget.
> — 原文摘录，文字段落 1；证据 `digest-material-07c88d9b51549a2dd2e9fdcda801bf6ad909bda5092c22a63a97802f6744ed74-excerpt-1@1`

> scite Smart Citations (What are Smart Citations?)
> — 原文摘录，文字段落 2；证据 `digest-material-07c88d9b51549a2dd2e9fdcda801bf6ad909bda5092c22a63a97802f6744ed74-excerpt-2@1`

> CatalyzeX Code Finder for Papers (What is CatalyzeX?)
> — 原文摘录，文字段落 3；证据 `digest-material-07c88d9b51549a2dd2e9fdcda801bf6ad909bda5092c22a63a97802f6744ed74-excerpt-3@1`

一手材料：

- Replacing Large Language Models with Jev Decision Models for Low-Latency Edge Service Orchestration (arXiv:2609.22753v2) · University of Technology Sydney (Delong Li 等) · [原站](https://arxiv.org/abs/2609.22753) · [主体档案：University of Technology Sydney](../entities/labs/University%20of%20Technology%20Sydney.md) · [本地原件](../../../raw/c7b07bf278df1aafd6db6094dbd0be5d212926167bd16223608d92276174cc8d)
  材料版本 `digest-material-c7b07bf278df1aafd6db6094dbd0be5d212926167bd16223608d92276174cc8d@1`；获取方式 `arxiv_html_fulltext_extraction`。
  > ## H1: Replacing Large Language Models with Jev Decision Models for Low-Latency Edge Service Orchestration Abstract Natural-language service requests can require a language-model decision before execution starts, consuming part of the request’s latency budget. — 原文提取
  > ## H2: I Introduction Natural-language interfaces let users describe an edge service and its execution requirements together. — 原文提取

归属与范围：基于 arXiv:2609.22753v2 HTML 全文（2026-09-26，117,139 字符）完成一级核查与入库，完整提取 33 条件延迟/精确匹配/API 费用/能耗表（Tables I-XIV）、F=8 契约宽度反转点、K=254 动态目录 50% 换血及 8 模板缓存拉平现象。

来源缺口：

- `pending_verification`：EdgeIntent v1 文本由系统外 LLM 生成并经盲审过滤，且真实边缘实验仅在三节点单业务族（IIIT5K Tesseract OCR）运行单条到达轨迹，真实用户长尾表述与多业务并发下的表现待进一步验证。 [线索](https://arxiv.org/abs/2609.22753)

[返回赛道总览](../赛道总览.md#digest-07c88d9b51549a2d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
