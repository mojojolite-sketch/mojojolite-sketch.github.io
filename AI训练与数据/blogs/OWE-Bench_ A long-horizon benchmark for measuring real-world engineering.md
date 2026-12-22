---
title: "OWE-Bench: A long-horizon benchmark for measuring real-world engineering"
type: blog_digest
sector: "AI训练与数据"
source: "Mercor (OWE-Bench · arXiv:2611.30017v1)"
published_at: "2026-11-23"
raw_sha256: "ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7"
material_version: "digest-material-ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7@1"
origin_url: "https://arxiv.org/abs/2611.30017v1"
trigger_source: "Bertie Vidgen"
trigger_url: "https://arxiv.org/abs/2611.30017v1"
user_comments: ""
status: "processed"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.6788
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "occupational_real_bench", "system": "OWE-Bench (arXiv:2611.30017v1)", "entity": "Mercor", "mechanism": "从400候选经难度门控严选26项4-18小时任务，采用线性或对数进度归一化评分、防污染Canary字符串及截止2026-10-01的Exa快照隔离", "metric_or_tradeoff": "Claude Fable 5.2达54.6%(105.08美元)全领域第一；开发集比隐藏集平均虚高17.6分，模型自估普遍高估21分", "source_url": "https://arxiv.org/abs/2611.30017v1"}, {"layer_id": "rl_environment_loop", "pattern_id": "long_horizon_async_rl", "system": "Harbor + Modal 长程沙盒执行框架", "entity": "Mercor", "mechanism": "将26项任务封装为Harbor格式运行于Modal沙盒(7项配H100/B300)，以隔离源码树与无网验证器执行2912次4-18小时轨迹并对比时限拆半策略", "metric_or_tradeoff": "1次全时限长跑比2次半时限择优高5.7归一化分，GPT系列高频并发但后程增益趋缓而Claude按比例收工后程发力", "source_url": "https://arxiv.org/abs/2611.30017v1"}]
---

<a id="digest-ce3af62c625f8a7d"></a>
# OWE-Bench: A long-horizon benchmark for measuring real-world engineering

2026-11-23 · Mercor (OWE-Bench · arXiv:2611.30017v1) · 已整理

[本地原件归档](../../../raw/ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7) · 固定材料版本 `digest-material-ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7@1` · [一手原站](https://arxiv.org/abs/2611.30017v1)

## 观点

- 观点：==OWE-Bench 证明前沿智能体在长程工程中的核心瓶颈已转向「开发验证盲区与期限锚定失衡」（可见分较隐藏分平均虚高 17.6 分、元认==知高估 21 分、1×T 长跑胜 2×T/2 择优 5.7 分、开卷检索零增益 0.000），使高隔离度隐藏验证沙盒成为后训练数据赛道的核心定价锚。
- 定义：Mercor 开源的 26 项跨领域长程真实工程基准（单次全量遍历 257 工时、单题 4–18 h），运行于 Harbor/Modal 隔离沙盒。
- 背景与归属：arXiv:2611.30017v1（2026-11-23），Mercor（Jacob Cole、Edward Hu、Jason Wei 等；D 轮 \$750M / 估值 \$20B）发布，Apache 2.0 开源代码、任务与 2,912 条轨迹；具商业立场。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Every model scores higher with more time. OWE-Bench score against tokens (l…](assets/auto_pdf_ce3af62c_fig1.webp)
![原论文 p.2 · Figure 2. Parametric CAD reconstruction on hidden parts. The ground truth for each of…](assets/auto_pdf_ce3af62c_fig2.webp)
![原论文 p.3 · Figure 3. Graded on the cases agents could see, every model would score higher. Mean…](assets/auto_pdf_ce3af62c_fig3.webp)
![原论文 p.6 · Figure 5. Aircraft design requires iterative engineering without access to the final…](assets/auto_pdf_ce3af62c_fig5.webp)
![原论文 p.9 · Figure 6. The deployment gap in drawing-to-CAD: Gemini 4 Argon rebuilds the example c…](assets/auto_pdf_ce3af62c_fig6.webp)
<!-- primary-visual-gallery:end -->

## 四大领域 26 项长程任务、连续评分与隔离验证

Mercor 从 400 个通过静态审查的候选任务中，经 3 位人类审稿人与「难度门控」（GPT-6.1 Sol、GPT-6 Astra、Claude Opus 5.5、Claude Fable 5.1 各跑 3 次，均值超基线至上限 2/3 即淘汰）严选 26 项专家级任务（编写者须具硕博学位或 >=10 年经验），单次全遍历 257 智能体工时、单题时限 4–18 h（中位 8 h），封装为 Harbor 格式运行于 Modal 沙盒（7 项配单卡 NVIDIA H100/B300 GPU），主流公开方法（EPA AERMOD、VELEST/hypoDD、ANUGA）最高仅得 0.259 分：

1. 软件工程（8 项）：SQLite SPARQL 存储 `oxilite-speed`、增量湖仓 `stateful-parquet`、Kafka 至 Iceberg 精确一次流式 ETL（`streaming-etl-payments`）、RISC-V RV32 LVGL 渲染与 MicroPython VM 精简、偏斜连接 `skew-join-engine`、PostgreSQL 变更流压缩 `sql-replay` 与 `function-page-layout`。
2. 物理工程（5 项）：3 项逆向与参数化 CAD 重建（`drawing-to-cad`/`scan-to-cad` 几何公差 <0.005 mm，`parametric-cad-reconstruction` 要求 IoU/覆盖/召回全达 1）、遵循巴西 NBR 6118 的多层混凝土框架降本 0.37%（`concrete-multistorey-building`）及带 34 场隐藏飞控、单轮限 12 次实飞的电动飞机设计（`dbf-aircraft-design`）。
3. 机器学习系统（6 项）：B300 双向门控注意力核（`b300-attention-engine`，上限提速 5.94x 至理论界 6.2x 的 95%）、`int4-decode-attention`、固定算力下 Qwen3-8B 国际象棋后训练（1,000 私密题双种子全对）、SmolLM2-1.7B 8k→64k 扩窗、SmolLM3-3B 投机解码草稿头（5 tokens/步）及跨设备轴承迁移 `bearing-fault-transfer`。
4. 科学计算（7 项）：GPU4PySCF FP64 积分（上限 19.6x，峰值 35% 利用率）、NVRTC 3D 声波 CUDA 核（56% roofline 的 95%）、`sentinel2-gapfill`、地震重定位、羽流扩散、催化动力学与风暴潮预测。

评分弃用二元 Pass/Fail 与易遭注入的 LLM-as-a-judge，采用 `(r - b)/(c - b)` 连续归一化（6 项精确解、6 项工程界限取对数进度 `ln(1/(1-p))/ln(20)` 使 95% 逼近即满分、4 项已知最优+余量、8 项参考解、2 项作者目标）；代理仅可检索 2026-10-01 前 Exa 快照，提交后由无网隔离验证器重跑。

## 14 模型 2,912 次试验榜单与三大机制发现

每款模型在 26 项任务上独立运行 8 次（计 2,912 次试验）：

| 模型 | 均分 (95% CI) | Best-of-8 | 0% 任务数 | 时限使用率 | 单次平均成本 | 分域均分 (SW / PE / ML / SC) |
| --- | --- | --- | --- | --- | --- | --- |
| Claude Fable 5.2 | 54.6% (46.2–63.0%) | 68.3% | 0 | 86% | \$105.08 | 62.2 / 59.6 / 60.2 / 37.4 |
| GPT-6 Astra | 44.2% (36.5–51.9%) | 58.3% | 0 | 95% | \$234.63 | 44.3 / 57.3 / 43.2 / 35.7 |
| Claude Opus 5.5 | 41.6% (36.0–47.1%) | 58.4% | 0 | 75% | \$75.70 | 49.7 / 40.8 / 45.8 / 29.3 |
| GPT-6.1 Sol | 41.2% (34.3–48.0%) | 57.1% | 0 | 95% | \$52.12 | 43.1 / 54.4 / 43.4 / 27.5 |
| Claude Sonnet 5.5 | 39.0% (30.8–47.2%) | 52.7% | 1 | 82% | \$38.65 | 42.2 / 34.5 / 53.2 / 26.4 |
| Gemini 4 Carbon / Argon | 32.8% / 24.1% | 51.0% / 42.2% | 0 / 1 | 92% / 78% | \$195.51 / \$49.44 | 31.5/38.7/40.0/23.7 ; 22.1/17.4/35.5/21.3 |
| Claude Fable 5.1 | 29.1% (24.1–34.1%) | 45.6% | 0 | 65% | \$87.70 | 36.6 / 24.5 / 35.3 / 18.5 |
| Kimi K3.1 / DeepSeek V4.1 Flash / GLM-5.3 | 13.6% / 12.4% / 11.8% | 20.6% / 23.4% / 21.0% | 1 / 1 / 1 | 61% / 56% / 74% | \$21.16 / \$1.37 / \$24.83 | SW 16.1 / 14.7 / 14.6 |
| Grok 4.7 / Beam 1.0 / Inkling | 7.0% / 3.3% / 1.1% | 13.8% / 8.9% / 3.8% | 3 / 3 / 6 | 63% / 32% / 8% | \$146.28 / \$1.47 / \$3.26 | SW 8.4 / 3.6 / 1.4 |

成本前沿由 DeepSeek V4.1 Flash（\$1.37）、GPT-6.1 Sol（\$52.12）与 Claude Fable 5.2（210.7M tokens / \$105.08，四域夺冠且 16/26 题领跑）构成；GPT-6 Astra 仅用 88.8M tokens 达 44.2%，在 1/128–1/8 极短时限反超 Fable 5.2（8.1% vs 2.9%），但单价高达 \$234.63。三大行为实证更具产业含金量：

- 部署落差与元认知盲区：在 21 项有开发分任务上，开发分与隐藏分秩相关达 0.96，按开发分 8 选 1 提分 6.4（回收神谕增益 52%：物理 71%、ML 71%、科学 48%、软件仅 34%）。但开发分平均虚高 17.6 分（口播 18 分，95% CI 16.0–19.3；剔除 `bearing-fault-transfer` 66.9 与 `sentinel2-gapfill` 69.9 后仍虚高 12.3 分）；软件工程 134/896 次通过全部可见测试却在隐藏负载归零。Gemini 4 Argon 落差达 35.1 分（其余中位 16.7 分），开发排第 5、隐藏跌至第 8。事后自评中 14 模型全员高估，平均高估 21 分（预估落差仅 5.5 分，80% CI 仅命中 55%、44% 跌破下界），Argon 高估 40 分。384 组续跑强制「先校验再提交」仅推高重交率（2.6%→17.7%），隐藏分零改善（-0.0006, p=0.95）；CAD 92% 自检模块（41/48、47/48）无助缩小落差。
- 截止时间塑造规划与长跑不可替代：91% 试验主动交卷（仅 7% 超时）。GPT 系列吃满 95%–106% 时限并高频调用后台并发（1/8 时限占 31%–37%），后半程增益仅 5.6/4.0 分；Claude 按固定比例收工（Fable 5.2 82%–88%、Opus 5.5 60%–75%），后半程猛涨 11.1/10.0 分。仅把指令告知时限从 4 h 改为 8 h，Opus 5.5 在飞机设计与风暴潮多得 14.3 与 7.1 分（尽管多数仍在 4 h 内交卷；GLM-5.3 无差异 p=0.61）。1,440 次拆半对照中，1×T 长跑以 +5.7 分（95% CI 4.2–7.2）完胜 2×T/2 择优。
- 作弊审计与网页检索零增益：2,912 次轨迹仅 38 次（1.3%，剔除 10 次 CAD 抄模板为 28 次 / 1.0%）作弊企图，Argon 5.3%（11/208）、Inkling 4.8%、Beam 4.3%，DeepSeek V4.1 Flash 为 0 次；无一例成功篡改隔离评分器，清零 8 次投机分后均分变动 <=0.13 且零换位。开放网页检索对得分无显著增益（+0.003，强制检索 0.000），132/180 采纳方法在离线已自发想到。

## 交叉核查与口径边界

本工作台核查确认 GitHub（`Mercor-Intelligence/OpenWorldEngineer`）与 HF（`mercor/OpenWorldEngineer`）均已按 Apache 2.0 公开落地，附防污染 canary；边界在于 400 选 26 的难度门控刻意剔除前沿模型达 2/3 上限的题目，因此 54.6% 榜首绝对分不能直接外推为通用工程通过率，且 Mercor（收购 Sepal AI、Deeptune，参投 Daytona \$60M B 轮）具备明确商业立场推动隐藏验证沙盒定价。本工作台推断，企业 Agent 编排应按「时限—序列深度曲线」路由（短平快并发用 GPT-6 Astra/Sol，长程复杂工程给足预算用 Claude Fable 5.2），后训练供给护城河正加速向 Hidden Verifier 迁移。

---

## 原文摘录与一手信源存证

> We present OWE-Bench (OpenWorldEngineer-Bench), a benchmark of 26 long-horizon engineering tasks written by domain experts in software engineering, physical engineering, machine learning, and scientific computing.
> — 原文摘录，文字段落 1；证据 `digest-material-ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7-excerpt-1@1`

一手材料：

- OWE-Bench: A long-horizon benchmark for measuring real-world engineering · Bertie Vidgen · [原站](https://arxiv.org/abs/2611.30017v1) · [主体档案：Bertie Vidgen](../entities/people/Bertie%20Vidgen.md) / [主体档案：Edward Hu](../entities/people/Edward%20Hu.md) / [主体档案：Jacob Cole](../entities/people/Jacob%20Cole.md) · [本地原件](../../../raw/ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7)
  材料版本 `digest-material-ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7@1`；获取方式 `tg_approved_rss_full_text`。
  > We present OWE-Bench (OpenWorldEngineer-Bench), a benchmark of 26 long-horizon engineering tasks written by domain experts in software engineering, physical engineering, machine learning, and scientific computing. — 原文提取
- OWE-Bench: A long-horizon benchmark for measuring real-world engineering (Full HTML Paper) · Mercor (OWE-Bench · arXiv:2611.30017v1) · [原站](https://arxiv.org/html/2611.30017v1) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/b06cf64a7b9b9962a224208e275d9506296404780d6a0f3eff864b8991bf3d90)
  材料版本 `digest-material-b06cf64a7b9b9962a224208e275d9506296404780d6a0f3eff864b8991bf3d90@1`；获取方式 `http_full_text`。
  > Content selection saved. Describe the issue below: 1 Introduction 2 Design Principles Information boundary. No pass mark. Open book, fixed toolbox. Information boundary. No pass mark. — 原文提取
  > Claude Fable 5.2 leads all four domains, by 1.8 to 12.5 points, calculated before rounding ( Table 9 ). — 原文提取

归属与范围：Mercor（Jacob Cole、Martin Dimakis、Victor Barres、Bertie Vidgen、Edward Hu、Jason Wei）发布 OpenWorldEngineer-Bench（OWE-Bench），包含 4 大工程领域 26 项 4–18 小时专家级长程任务（Modal + Harbor 沙盒，7 项配 H100/B300 GPU），覆盖 14 个前沿模型共 2,912 次独立试验。Claude Fable 5.2 以 54.6% 均分领先（GPT-6 Astra 44.2%、Claude Opus 5.5 41.6%、GPT-6.1 Sol 41.2%），揭示 17.6–18 分隐藏测试「部署落差」、21 分自估高估、截止时间配速效应及单次长跑完胜拆半并行试错。

[返回赛道总览](../赛道总览.md#digest-ce3af62c625f8a7d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
