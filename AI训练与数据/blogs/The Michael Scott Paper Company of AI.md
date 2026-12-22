---
title: "The Michael Scott Paper Company of AI"
type: blog_digest
sector: "AI训练与数据"
source: "Baseten / Base Labs (Charlie O'Neill)"
published_at: "2026-11-03"
raw_sha256: "efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889"
material_version: "digest-material-efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889@1"
origin_url: "https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/"
trigger_source: "Baseten / Base Labs (Charlie O'Neill)"
trigger_url: "https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/"
user_comments: "O'Neill 将 2026-02 在 Baseten 发表的《The Michael Scott Paper Company of AI》推进为更精细的经济分工模型：对任何具经济价值的白领或代码任务，存在一条明确的智能及格线，越过该门槛后，通用智能继续拔高的边际收益迅速递减。在 80% 人类专家质量但成本低 200 倍、耗时数秒即可交付的领域，企业早期会先用闭源前沿模型快速验证 PMF，随后在成熟高频工作流上切回可定制开源模型。"
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.3724
doc_kind: "research"
research_lens: "sector_macro"
origin_domain: "other"
stack_claims: [{"layer_id": "synthetic_expert_data", "pattern_id": "domain_expert_feedback", "system": "Baseten / Parsed 企业专精后训练分工栈", "entity": "Baseten", "mechanism": "基于客户私有业务分布数据与长尾报错模式对80B以下开源基座开展专精化SFT及RL奖励循环微调，将企业高频工作流从70分推至95分生产可用", "metric_or_tradeoff": "理赔工作流击败GPT-5.2且成本低200倍、耗时数秒，但需5万条级结构化轨迹与可验证奖励；Qwen3连续20轮权重写入后旧事实准确率跌至1%", "source_url": "https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/"}]
---

<a id="digest-efa0854d80b079cb"></a>
# The Michael Scott Paper Company of AI

2026-11-03 · Baseten / Base Labs (Charlie O'Neill) · 有来源缺口

[本地原件归档](../../../raw/efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889) · 固定材料版本 `digest-material-efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889@1` · [一手原站](https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/)

> [!IMPORTANT]
> 用户关注点（TG）：O'Neill 将 2026-02 在 Baseten 发表的《The Michael Scott Paper Company of AI》推进为更精细的经济分工模型：对任何具经济价值的白领或代码任务，存在一条明确的智能及格线，越过该门槛后，通用智能继续拔高的边际收益迅速递减。在 80% 人类专家质量但成本低 200 倍、耗时数秒即可交付的领域，企业早期会先用闭源前沿模型快速验证 PMF，随后在成熟高频工作流上切回可定制开源模型。

## 观点
- 观点：==开源无需在通用基准耗赢闭源，借专精层将智能天花板推至约 90% 企业任务即可瓦解闭源溢价==。
- 定义：拆解 `Intelligence Ceiling` 标尺、双时钟非对称博弈与组织形态冲突。
- 背景与归属：Baseten 作者 Charles O'Neill（首刊 2026-02-13、更新 2026-11-03；主营定制开源推理基建）。

## 命题界定、主旨定义与操作框架
文章由 Opus 4.6 与 `GPT-5`.`3-Codex`（OpenAI 专用代理编程前沿版本）发布及 `METR` 基准切入，借《The Office》桥段立论：`Michael` Scott 的 `Michael Scott Paper Company` 虽濒临破产，却靠低价抢走老牌纸企 `Dunder Mifflin`（隐喻资本雄厚的闭源实验室）的客户，逼迫面临股东大会问责的 `CFO`（首席财务官）David `Wallace`（受制于短期业绩时钟的财务掌门）高价回购。

作者据此提出商业胜负标尺——`Intelligence Ceiling`（智能天花板，指模型以经济理性成本与质量可自动化的有价值工作占比）：只要质量达专家 80%、成本低 200 倍且数秒返回即具部署理性。通用闭源 `API` 擅长公开互联网分布，但企业长尾充斥私有边缘案例；作者在 Parsed 与 `Baseten` 实测，用客户理赔数据微调的 80B 以下专精模型即可超越 `GPT-5`.2 且数据不出域，印证 Sholto Douglas 关于「现有算法加专属数据与 RL 闭环已足自动化白领工作」的判断。

## 错位时钟、组织冲突与 RL 泛化反驳
传统叙事认为 `Big Labs`（掌握巨额资本的 `OpenAI`、`Anthropic`、`Google` 等闭源巨头）将永葆领先，而补贴开源的 `Chinese`（中国开源大模型阵营，如 `GLM-5`、`Deepseek-V4`）终会耗尽资金。作者以 `Timing Asymmetry`（时间非对称性，指闭源受制于短期融资估值时钟、开源凭模型与硬件双轴复利扩张的错位）反驳：闭源实验室须靠代差证明万亿估值；开源则借 `GLM-5`、Kimi K2.5、Minimax M2.5、`Deepseek-V4`、Qwen-3.5 抬升微调上限，叠加 GB200 重塑 `GPU` 成本（SemiAnalysis 杰文斯悖论）持续拓宽经济边界。

为何 `Big Labs` 难以靠微调 `APIs`（闭源厂商开放的托管微调接口）收编专精层？因前沿预训练属集中式古诺均衡，而企业专精需嵌入数千工作流小步迭代。==通用微调接口如同酒店礼宾员荐店，开源权重配定制基建才是亲自下厨==；理性企业（Sarah Guo 论点）将像当年价值从 Intel 芯片流向上层软件一样转向高性价比专精方案。针对最强反对声音 `Counter`（即 `RL Generalisation Counter`，主张通用 RL 泛化将自上而下抹平差距），作者指出三点：

- 分布断点：通用 RL 只能将任务从 0 推至 70 分（演示可用），跨越 70 至 95 分（生产无人值守）依赖保单条款、州级法规与历史理赔 → 私有分布无法从公开环境习得。
- 缩放对称：RL 对数线性缩放律与算法已公开 → 开源专精后训练同样享受对数线性提分。
- 推进顺序：约 10% 前沿科研短期归属闭源；但审阅 50,000 份理赔单、医院编码（OpenEvidence、Abridge）等约 90% 特定工作将持续造血 → 反哺开源基座，无需苦等 `AGI`。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证与边界 |
| --- | --- | --- |
| 时间差 | 首刊 2026-02-13、更新 11-03，称 `GPT-5`.`3-Codex` 上周发布 | 本工作台核查：模型时间线锚定 2 月首刊，11 月修订保留原叙事 |
| 量化标尺 | 80%/200 倍、0–70–95、90%/10% | 本工作台推断：均属示意估算，仅 80B 以下超 `GPT-5`.2 与 5 万理赔单源自实务 |
| 商业立场 | 论证开源专精层必然胜出 | 本工作台核查：作者创立 Parsed 并任职 `Baseten`，论点与开源推理主业一致 |

---

## 原文摘录与一手信源存证

> Every model has an intelligence ceiling: the fraction of economically valuable work it can automate at a cost and quality where you'd be irrational not to deploy it. This is a lower bar than human-level performance — a model that's 80% as good as a domain expert but 200x cheaper and runs in seconds has cleared it comfortably for an enormous category of work.
> — 原文摘录，文字段落 1；证据 `digest-material-efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889-excerpt-1@2`

> This is what I saw building specialised models at Parsed, and what I continue to see at Baseten: a sub 80B model fine-tuned on a client's claims data will outperform GPT-5.2 on that client's claims workflow, not because it's a smarter model, but because it's been trained on the actual distribution it needs to perform on.
> — 原文摘录，文字段落 2；证据 `digest-material-efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889-excerpt-2@2`

> So the frontier labs need the gap to stay wide enough to justify their capital requirements. Open-source just needs the ceiling to keep rising. These are very different pressures, and time favours the latter.
> — 原文摘录，文字段落 3；证据 `digest-material-efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889-excerpt-3@2`

一手材料：

- The Michael Scott Paper Company of AI · Baseten / Base Labs (Charlie O'Neill) · [原站](https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/) · [主体档案：Baseten](../entities/companies/Baseten.md) / [主体档案：Baseten (X)](../entities/companies/Baseten%20%28X%29.md) / [主体档案：Charlie O'Neill](../entities/people/Charlie%20O%27Neill.md) · [本地原件](../../../raw/efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889)
  材料版本 `digest-material-efa0854d80b079cb7c176b4f6a0ea92a4f8cabdffaff901e87f85f54e348e889@1`；获取方式 `http_full_text`。
  > Every model has an intelligence ceiling: the fraction of economically valuable work it can automate at a cost and quality where you'd be irrational not to deploy it. This is a lower bar than human-level performance — a model that's 80% as good as a domain expert but 200x cheaper and runs in seconds has cleared it comfortably for an enormous category of work. — 原文提取
  > This is what I saw building specialised models at Parsed, and what I continue to see at Baseten: a sub 80B model fine-tuned on a client's claims data will outperform GPT-5.2 on that client's claims workflow, not because it's a smarter model, but because it's been trained on the actual distribution it needs to perform on. — 原文提取

归属与范围：通读 Charlie O'Neill 发表于 Baseten 的原始长文《The Michael Scott Paper Company of AI》（初版 2026-02-13、2026-11-03 更新，全文 18,306 字符），系统拆解绝对智能天花板（Intelligence Ceiling）、资本时钟 vs 能力/成本时钟的时间不对称、大实验室组织形态约束、RL 泛化反驳与 90%/10% 演进顺序，并与本库 Substrate 访谈、Anthropic S-1/A、Trajectory 及 arXiv:2607.11020 交叉核查。

来源缺口：

- `not_disclosed`：文中引用在 Parsed 与 Baseten 实测 sub-80B 领域微调模型在保险理赔工作流上击败 GPT-5.2，以及 50,000 条理赔记录、0 到 70 与 70 到 95 的能力分段，但未公开具体客户样本量、基准评测明细、延迟与单次推理成本对照表。 [线索](https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/)
- `not_disclosed`：文章主张开源生态覆盖约 90% 具经济价值工作后将分流闭源实验室高毛利层，但未定量测算企业在自建私域 RL 环境、奖励函数设计与持续维护上的隐性工程人力成本。 [线索](https://www.baseten.co/blog/the-michael-scott-paper-company-of-ai/)

[返回赛道总览](../赛道总览.md#digest-efa0854d80b079cb) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
