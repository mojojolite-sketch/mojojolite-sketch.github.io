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
- 观点：HSS 基准以 93.1%（人类）对 53.6%（最强单通模型）及 94% 视觉感知失明归因，证明「冻结 ViT 离散分块 + 纯文本 CoT 扩展」范式在日常物理、时序因果与无声社会心智直觉上已撞上结构性天花板；依靠 50–70 步 Python 裁剪的 Agentic 循环只是高延迟权宜之计。
- 定义：Humanity's Sixth Sense（HSS）是测量多模态模型前语言视觉与时空直觉的开放式基准，共 522 题（288 图 + 234 段无声视频），配 723 条原子全满足评分细则。
- 背景与归属：Scale AI（SEAL 实验室）× Elorian × UC Santa Cruz（UCSC）联合预印本 `arXiv:2610.08966`（《Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models》），主导方均具商业激励（高毛利评测数据与原生视觉推理模型融资叙事）。

## 利益相关方与基准定位增量

Scale AI 曾与 CAIS 联合发布博士级学科基准 Humanity's Last Exam（HLE），主营业务涵盖专家评测集与多模态 RL 环境。Elorian 则于 2026 年 4 月以 \$3 亿估值完成 \$5,500 万种子轮（Striker、Menlo、Altimeter 领投，NVIDIA 与 Jeff Dean 参投），由前 Apple 多模态负责人 Yinfei Yang、前 xAI 后训练负责人 Dustin Tran 与前 Google Gemini 数据负责人 Andrew Dai 创立，核心主张即为突破视觉转文本推理天花板。解读文中 Agentic 工具循环收益时，需同步剥离产品路线背书效应。

与聚焦博士级符号推理的 HLE 形成正交互补，HSS 切向莫拉维克悖论的另一端——普通成年人一眼扫视即可完成的前语言物理与社会直觉。基准采用四级全票盲审漏斗，从 3,466 道人工原创命题中经三轮筛选（3,466 -> 1,164 -> 559 -> 522），端到端录取率 15.1%。234 段视频全部剥离音轨，累计时长 17.6 小时（中位数 76 秒，IQR 20–307 秒，最长 28 分钟）。

![HSS 直觉视觉与时空推理基准：四级过滤漏斗、25 模型 Pass@1 排行榜与 8,573 次失败归因](assets/hss_benchmark_taxonomy_leaderboard.svg)

## 四大领域分布与原子全满足协议

| 一级认知领域（题数/占比） | 涵盖子领域 | 人类基线 | GPT-6-astra | 25 模型特征 |
| --- | --- | --- | --- | --- |
| 物理与空间逻辑（176 题 / 33.7%） | 遮挡隐藏属性、异位视角、空间契合度、可达边界 | 94.9% | 53.6% | 透视转换与紧凑契合度高频出错 |
| 时序与因果动力学（134 题 / 25.7%） | 逆向溯因、力传递机制、轨迹外推 | 97.0% | 58.2% | 人类最高分域，模型瞬态因果链断裂严重 |
| 社会理解与心智理论（110 题 / 21.1%） | 权力层级与规范、隐藏信念意图 | 89.1% | 46.1% | 全场重灾区，均值仅约 24.4% |
| 抽象与语境推断（102 题 / 19.5%） | 结构变化后果、瞬态模式与视错觉 | 89.2% | 55.6% | 依赖高层语义归纳，Claude-Opus-5.5 并列 55.6% |

评分协议彻底取消选择题，采用自由文本作答与全满足原子门控（平均每题 1.39 条必选细则，漏一即 0 分，每题 3 次采样取均值）。跨厂商三裁判（Claude-Opus-5、GPT-5.6-terra、Gemini）Cohen's κ 介于 0.914–0.946，95.2% 样本给出完全一致判罚。

## 25 模型单通榜单与 Agentic 视觉循环账本

统一帧上限 `N_max = 500`（或各模型自身配额）下，单通主要梯队如下：

| 梯队与排名 | 模型配置 | Overall (%) | Image (288) | Video (234) | 时序 / 空间 / 心智 / 语境 |
| --- | --- | --- | --- | --- | --- |
| 参考基线 | Human Baseline | 93.1 | 94.1 | 91.9 | 97.0 / 94.9 / 89.1 / 89.2 |
| #1 | GPT-6-astra (max) | 53.6 ± 4.1 | 55.6 | 51.1 | 58.2 / 53.6 / 46.1 / 55.6 |
| #2 | GPT-6.1-sol (max) | 46.6 ± 3.8 | 45.5 | 47.9 | 未单列分项 |
| #3 | Claude-Opus-5.5 (xhigh) | 44.6 ± 3.8 | 51.3 | 36.5 | 44.0 / 44.9 / 34.8 / 55.6 |
| #4 | Gemini-3.8-flash (high) | 41.6 ± 3.7 | 47.2 | 34.8 | 43.3 / 37.5 / 40.0 / 48.4 |
| #5 | Claude-Fable-5.1 (xhigh) | 40.8 ± 3.6 | 44.7 | 36.0 | 43.3 / 41.1 / 34.2 / 44.1 |
| #6–#7 | Gemini-3.7-flash (39.8) / Muse Spark 1.3 (37.4) | 37.4–39.8 | 44.8–45.4 | 28.2–33.0 | Muse Spark 1.3 视频较图像暴跌 16.6 pp |
| #13 中位数 | Qwen3.8-flash (max) | 30.9 ± 3.3 | 37.2 | 22.9 | 37.9 / 29.2 / 18.6 / 37.1 |
| #25 末位 | GPT-6-luna | 21.0 | 23.3–29.5 | 18.2–20.9 | 区间为 #20–#25 汇总 |
| 盲测对照 | GPT-6-astra（剥离媒体） | 6.6 ± 1.5 | 2.4 | 11.7 | 视频盲猜为图像 4.88 倍 |

对 8,573 次失败样本归因显示，94% 源于视觉感知或潜空间隐式推断失明（21% 漏看决定性线索，20% 误认关键物体或角色关系），形式逻辑错误仅占 5%。拉长纯文本 CoT 在逆向溯因上甚至倒退 -14 pp；相反，把视频帧数从 10 增至 500 令 GPT-6-astra 净增 +17.9 pp。

| Agentic 框架与基座 | 单通基线 | Agent 得分 | 总体净增 | 平均思考 Token | 中位执行步数 |
| --- | --- | --- | --- | --- | --- |
| Claude Code + Claude-Opus-5 | 30.8% | 51.3% | +20.5 pp | 43,764 | 72 步 |
| Claude Code + Claude-Fable-5.1 | 41.2% | 57.7% | +16.5 pp | 42,237 | 57 步 |
| Codex + GPT-6-astra | 54.4% | 59.3% | +4.9 pp | 2,040 | 14 步（Physical 域倒退 -1.4 pp） |
| Codex + GPT-5.6-sol | 28.4% | 35.8% | +7.5 pp | 6,541 | 18 步 |

## 四项口径审计与赛道交叉互证

- 有效压平猜题泡沫：剥离媒体后总体盲猜仅 6.6%（三次全过仅 4 题，0.77%），验证了开放式原子细则的测量效度。
- 视频题干语言先验泄露：盲测图像仅 2.4%、无声视频却达 11.7%（4.88 倍），反映长视频题干中锚定动作的动词提供了物理先验，中腰部模型纯像素理解增量可能仅 7%–15%。
- API 帧配额混杂变量：最长 28 分钟视频吃满 500 帧也仅 0.30 FPS，单通视频分差部分反映厂商上下文窗口配额。
- 延迟与无私有集风险：72 步工具循环无法满足毫秒级具身交互；且 `ScaleAI/HSS` 已 100% 公开全部 522 题及细则，无独立私有留存集，未来 6–9 个月面临合成视觉工具轨迹刷榜饱和风险。

横向衔接本库已有研究，HSS 与 LeCun/Balestriero 柏拉图表征定理（arXiv:2610.39302，指出标准自回归主干浪费容量于坏视角句法）及 NVIDIA VFlash（绕过串行文本解码将延迟从 3,107.6 ms 压至 258.2 ms 并提升成功率至 70.2%）形成互证：物理与空间直觉须在连续潜空间或原生几何空间并行完成，而数据行业的溢价也正从静态刷题转向生产现场专家纠偏闭环与反事实物理环境。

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
