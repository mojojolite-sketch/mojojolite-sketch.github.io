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
- 观点：本工作台判断，边缘与 Agent 网关的实用形态是「精确缓存拦截重复请求 + `Jev` 承接 4–6 字段低延迟高并发新请求（死线 `< 1 s` 或高到达率）+ 轻量 JSON LLM 兜底 `>= 8` 字段复杂约束与超宽目录」，三者按契约宽度与缓存命中率正交分工。
- 定义：由 University of Technology Sydney（UTS）研究团队设计并验证的低延迟自然语言服务准入管线。
- 续前：将边缘节点在服务执行前必需的 4–8 字段有界意图解析（`Service`、`Locality`、`Quality floor`、`Urgency` 等）从逐词元自回归解码的 LLM 替换为非生成式并行决策模型（`Jev-1.13.0`、`SemIf-Qwen3.5-4B`、`Laya`），并与共享契约校验器、本地意图缓存及基于预测完成时间 `f_in <= d_i` 的多节点调度器接入同一物理时间轴。
- 背景与归属：一手来源为 arXiv:2609.22753 (UTS · Delong Li 等)；口径、样本与利益相关方披露见正文核查。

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

### 研究背景、发布主体与立场归属

- 背景与主体：论文《Replacing Large Language Models with Jev Decision Models for Low-Latency Edge Service Orchestration》（arXiv:2609.22753v2。
- 续前：2026-09-19 首发、2026-09-26 修订）由 University of Technology Sydney 电子机械与生物医学工程学院 Delong Li、Xu Wang、Haochen Gong、Rui Lang 与 Guangsheng Yu 撰写，源码仓库为 `https://github.com/OniReimu/Edge-Computing-JEV`。
- 场景与利益披露：研究团队为独立学术边缘计算与网络编排课题组。
- 续前：在真实时间（2026-09-24 至 09-25）并行测试 OpenRouter 托管 `typesafe/jev-1.13`（`jev-1.13-20260917`）、Together/Alibaba 托管轻量化 LLM（`DeepSeek-V4.1-Flash`、`GLM-5.3-Flash`。
- 续前：`Qwen3.8-Flash`）以及自托管在单张 NVIDIA H100 NVL 上的 `SemIf-Qwen3.5-4B`（4B）与 `Laya`（421M），无厂商商业赞助或绑定。
- 续前：作者明确披露 `EdgeIntent v1` 语料由系统外模型（`Gemini-3.8-Flash` 与 `Claude-Opus-5.5`）生成并经盲审过滤，真实服务仅部署三节点（本地边缘、二号边缘 10 ms/100 Mbps、云端 30 ms/50 Mbps）单一 `Tesseract` OCR 业务族，结论严格限定在有界短契约与非缓存新请求场景。

### 关键实证与边界

- 决策延迟降幅 22.7%–64.5% 且对长度/批束/目录高度不敏感：跨 33 组实验条件，`Jev-1.13.0` 中位决策延迟比最快托管 LLM（`DeepSeek-V4.1-Flash`）低 22.7%–64.5%。
- 续前：在标准 4 字段干净请求上，`Jev-1.13.0` 中位延迟 0.273 秒（p95 0.370 秒、IQR 64 ms，超 0.5 秒仅占 0.7%）。
- 续前：对比 `DeepSeek-V4.1-Flash` 0.398 秒（p95 0.692 秒、超 0.5 秒 19.0%）、`GLM-5.3-Flash` 0.706 秒（p95 2.940 秒）、`Qwen3.8-Flash` 1.588 秒（p95 3.450 秒）。
- 续前：将无关日志填充至 16,384 tokens 时，`Jev` 仅从 0.274 秒升至 0.418 秒（精确匹配 EM 从 0.940 微降至 0.913）；单消息打包 `k=8` 个请求时，`Jev` 整包延迟仅从 0.272 秒升至 0.290 秒（单请求 0.036 秒），而三款托管 LLM 全部翻倍以上（DeepSeek 0.819 秒、GLM 1.560 秒、Qwen 3.785 秒）。
- 端到端高并发准入吞吐断层领先，实测 OCR 打满识别器上限：在 4 并发准入槽位与 32 队列容量的端到端建模路径中，负载由 1 升至 16 req/s 时，`Jev-1.13.0` 全程保持 0.907–0.953 精确按期完成率（甚至在 0.5 秒极严死线 D=0.5s 仍达 0.890）。
- 续前：而 16 req/s 时 `DeepSeek-V4.1-Flash` 跌至 0.093、`GLM-5.3-Flash` 跌至 0.023、`Qwen3.8-Flash` 跌至 0.003。
- 续前：在基于 `IIIT5K` 场景文本的真实三节点 `Tesseract` OCR 测试床（每条件 240 请求、2 秒死线）中，`Jev` 在稳态与突发流量下均 100% 拒绝全部 60 条不支持请求并取得 0.511 / 0.500 正确完成率（精确等于 `Tesseract` 自身识别上限 92/180 与 90/180）。
- 续前：端到端 p95 延迟（0.42–0.52 秒）比三款 LLM 低 0.63–1.42 秒。
- 三重硬边界锁定替代失效区：第一是契约宽度上限（RQ3），字段由 `F=4` 增至 `F=6` 再到 `F=8` 时，`Jev` 延迟纹丝不动（0.264–0.280 秒），但精确匹配率从 0.923–0.967 暴跌至 0.780–0.840（`F=6`）与 0.527–0.577（`F=8`）。
- 续前：此时 `DeepSeek-V4.1-Flash` 仍保持 0.900–0.930（领先 32.3–40.3 个百分点仅多花约 0.2 秒）；
- 续前：第二是自托管小决策模型的选项上限与安全塌缩，`SemIf-Qwen3.5-4B` 硬拒绝超过 16 个服务选项（`K >= 64` 有效率为 0.000）且 16K 长度延迟飙至 1.159 秒，而 421M 参数 `Laya` 虽然快至 0.055 秒（6.1 J/次）但基线 EM 仅 0.110 且不安全本地外泄率高达 3.3%–13.3%；
- 续前：第三是缓存失效边界（RQ5），在 8 条重复请求模板开启规范化缓存后（命中 229–232/240），除 `Laya` 外所有模型端到端中位延迟趋同至 0.06–0.09 秒、OCR 完成率均达 0.489–0.500、每千次 API 费用压至 \$0.001–\$0.009，从而将 `Jev` 的净优势严格框定在需要“实时新决策”的非重复流量上。

### RQ1 & RQ2：长度、批束与自然语言退化抗性
- 成本剪刀差：在 4 字段基础契约下，`Jev-1.13.0` 每千次正确决策 API 费用为 \$0.0365（`base`）至 \$1.044（16K tokens）。
- 续前：相对托管 LLM 在高压与长输入下节省 59.7%–80.9%（例如 16K tokens 时 `DeepSeek-V4.1-Flash` 为 \$5.455、`GLM-5.3-Flash` \$2.727、`Qwen3.8-Flash` \$3.373）。
- 续前：在 16 req/s 高负载准入路径上（计入所有失败与超时调用），`Jev` 保持每千次正确完成 \$0.038，三款 LLM 飙升至 \$0.58、\$0.65 与 \$2.13。
- 语料退化与“默认诱导”弱点：在口语化、中英混杂（code-switched）、噪声、否定密集、自我修正与键值对等 7 类写法下，`Jev` 精确匹配稳居 0.920–0.950 且保持 0.000 不安全越界率；
- 续前：唯有 `Default-baiting`（诱导未声明默认值）击穿所有模型，`GLM-5.3-Flash` 降至 0.653、`Jev` 降至 0.610（越界率升至 4.3%）、`DeepSeek` 降至 0.530、`Qwen3.8` 降至 0.470，主要失效为过度填充未指定字段（spurious rate 0.264–0.428）。

### RQ3 & RQ4：契约宽度反转与动态服务目录 50% 换血
- 契约字段扩增时，托管 LLM 每增加字段须自回归输出更多 JSON tokens（`F=4` 到 `F=8` 时 DeepSeek 多吐 28 tokens、GLM 多 36、Qwen 多 43），延迟线性拉长，而 `Jev` 并行求值所有字段使延迟锁死在 0.27 秒附近，但在 8 字段联合约束下暴露多条件组合推理掉队。
- 动态服务目录（`K = 4..254` 及 `K=64` 下 25%/50% 目录替换）：随请求下发完整目录使 `Jev` 与三款托管 LLM 在 `K=254` 与 50% 未见服务换血下均取得 0.995–1.000 的未见服务 Top-1 准确率（已见 vs 未见差距 0.000），相比之下，即便用 92 条标注样例重训 `DistilBERT` 分类器（耗时 10.0 秒）。
- 续前：其未见服务准确率也仅有 0.142；`MiniLM-Reranker` 虽能 3 ms 内匹配 0.933–0.941 未见服务，但对不支持请求的拒识 F1 跌至 0.280–0.507。
- 续前：不过 `Jev` 在目录扩至 `K=64` 至 `K=254` 时每千次正确决策费用升至 \$0.3798（反超 `DeepSeek` 的 \$0.1206）且不支持请求拒识 F1 波动在 0.723–0.929（弱于 LLM 的 0.889–1.000）。

### RQ5：物理执行时间轴分解与自托管能耗实测
- 在真实三节点 OCR 实验（SC0 稳态新文本）中，单次 Tesseract 识别加传输耗时仅 0.07–0.08 秒（本地 52/59 ms、二号边缘 76/89 ms、云端 128/137 ms），整条请求 2 秒死线内的大头完全被“决策等待 + 准入排队”吞噬；`Jev` 以低延迟与 64 ms 极低抖动（IQR）避免槽位长期被占满。
- 同一块 H100 NVL 上，非生成式读出 `SemIf-Qwen3.5-4B` 干净请求能耗 22.5 J/次、`Laya` 仅 6.1 J/次，仅为同权重自回归 JSON 生成 `Qwen3.5-4B-JSON`（123.3 J/次）的 18.2% 与 4.9%（端到端因单卡串行 4 槽位在 `>=2 req/s` 饱和而掉队）。

### 边缘准入解释器关键性能对比

![Computer Science \> Distributed…：真实 OCR p95 (稳态新文)对比](assets/auto_07c88d9b_bar.svg)

| 解释器 | 部署与推理模式 | Base 4 字段 EM / p50 | F=8 高密度 EM | K=254 未见服务 Top-1 | 16 req/s 准入完成率 | 真实 OCR p95 (稳态新文) | 成本 / 1k 正确 (Base vs 16K) |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| Jev-1.13.0 | 托管并行强类型决策 API | 0.940 / 0.274 s | 0.527 | 1.000 | 0.907 | 0.42 s (0.511) | \$0.0365 vs \$1.044 |
| DeepSeek-V4.1-Flash | 托管 LLM (JSON, temp=0) | 0.990 / 0.378 s | 0.930 | 0.995 | 0.093 | 1.07 s (0.411) | \$0.0905 vs \$5.455 |
| GLM-5.3-Flash | 托管 LLM (JSON, 最低推理) | 0.987 / 0.646 s | 0.857 | 1.000 | 0.023 | 1.05 s (0.450) | \$0.0405 vs \$2.727 |
| Qwen3.8-Flash | 托管 LLM (JSON, temp=0) | 0.960 / 1.774 s | 0.633 | 1.000 | 0.003 | 1.84 s (0.317) | \$0.0380 vs \$3.373 |
| SemIf-Qwen3.5-4B | 自托管 H100 读出 (<=16 选项) | 0.640 / 0.124 s | 0.070 | 0.000 (超限) | 0.010 | 1.68 s (0.150) | 22.5 J vs 378.8 J |
| Laya (421M) | 自托管 H100 决策模型 | 0.110 / 0.055 s | 0.003 | 0.000 (超限) | 0.093 | 0.23 s (0.256) | 6.1 J vs 20.4 J |

本工作台核查库内已有文章 [LLM-as-Jev (arXiv:2610.02076)](https://arxiv.org/abs/2610.02076) 与 [VLA 之外真有空位](../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/blogs/VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md)：UTS 这项边缘编排研究与机器人控制回路形成了清晰的跨领域印证——无论在物理无人机/机械臂还是网络边缘网关，`Jev` 真正成立的生态位都在“低自由度（`F <= 4–6`）、高频未缓存新请求、且尾部延迟决定下游准入排队崩盘”的中间控制层；一旦合同扩至 `F=8`、目录超 64 项需高单价读出、或流量高度重复可被规范化缓存命中时，决策模型相对于轻量 Fast-LLM 或精确缓存的性价比优势便会迅速反转。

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
