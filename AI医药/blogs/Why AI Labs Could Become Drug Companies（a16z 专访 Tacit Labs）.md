---
title: "Why AI Labs Could Become Drug Companies（a16z 专访 Tacit Labs）"
type: blog_digest
sector: "AI医药"
source: "Andreessen Horowitz (a16z) — The a16z Show"
published_at: "2026-12-10"
raw_sha256: "03931f91e14232e8dad9db82729bf5f4da3576929b8461339dd9d3f28fa3d698"
material_version: "digest-material-03931f91e14232e8dad9db82729bf5f4da3576929b8461339dd9d3f28fa3d698@1"
origin_url: "https://www.youtube.com/watch?v=MlasZDbo5YQ"
trigger_source: "动脉图灵"
trigger_url: "https://mp.weixin.qq.com/s/fl7Ws_Ccf1J2ELV1oyVrHQ"
trigger_title: "深度｜Tacit Labs创始人：未来生物科技行业可能一家独大，OpenAI、Anthropic或成为下一代制药巨头"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["从头蛋白与分子设计"]
topic_confidence: 0.5684
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
---

<a id="digest-03931f91e14232e8"></a>
# Why AI Labs Could Become Drug Companies（a16z 专访 Tacit Labs）

2026-12-10 · Andreessen Horowitz (a16z) — The a16z Show · 有来源缺口

[本地原件归档](../../../raw/03931f91e14232e8dad9db82729bf5f4da3576929b8461339dd9d3f28fa3d698) · 固定材料版本 `digest-material-03931f91e14232e8dad9db82729bf5f4da3576929b8461339dd9d3f28fa3d698@1` · [一手原站](https://www.youtube.com/watch?v=MlasZDbo5YQ) · [触发线索（动脉图灵）](https://mp.weixin.qq.com/s/fl7Ws_Ccf1J2ELV1oyVrHQ)

## 观点
- 观点：制药瓶颈正从分子结构预测转向科研==过程数据==与湿实验执行延迟，但人体临床周期与监管门槛仍制约 AI 原生药落地。
- 定义：Tacit Labs 将新药研发==序贯决策==编码为评测与训练环境，以弥合模型规划与湿实验执行断层。
- 背景与归属：The a16z Show 访谈 Tacit Labs；利益披露：a16z 与 Sequoia 领投 Tacit Labs \$4,800 万 A 轮（2026-12-10）。

## 命题界定、主旨定义与操作框架
AI 制药过去多年重仓分子结构预测与底层生物模拟，但新药临床成功率依然受限。本次访谈结合 a16z 投资团队（Lisha Li、Sean Cai 与 a16z 基础设施合伙人 Martin Casado）的立论，提出另一重命题：真正卡住研发通量的，在于科学家如何在漫长试错周期中组织实验并做出连续取舍。

为界定这一路线分叉，访谈明确了三项基础定义：
- 湿实验（wet lab）：指在真实生物化学实验室操作细胞、试剂与动物模型的实体实验。
- 序贯决策（sequential decision-making）：指依据上一轮含噪结果决定下一轮实验设计与 Go/No-Go 止损的连续判断。
- 过程数据（Process Data）：指记录研发全链路实验设计、失败归因与策略迭代的轨迹数据。

在操作框架上，访谈将 AI 制药拆分为两层抽象。第一层是对生物化学系统的预测与生成（如 AlphaFold 与虚拟细胞）；第二层是元过程（Meta-process），即科学家在数百项含噪、不完整实验中持续做出从靶点筛选、先导优化到器官毒性排查的决策。相比编程与数学拥有海量公开可验证语料，科研过程数据沉淀于私营药企内部。Lisha Li 指出，底层生物建模面临严峻的 Sim-to-Real（仿真到现实）鸿沟（人类已在小鼠身上治愈癌症上千次）且缺乏明确缩放定律，建模科学家的知识工作则可直接复用 LLM（大语言模型）的能力扩展路径。

- 底层生物建模受困于 Sim-to-Real 鸿沟且缺缩放定律 → 将 4–6 年研发轨迹编码为长时程训练环境以建模科学家判断 → ==复用 LLM 扩展路径并实现判断力并行化==

a16z 团队点出关键经济学差异：单个科学家头脑中的判断力无法并行复制，沉淀进模型的判断力却可扩展至数千个智能体同时运行，每个代理读取实验结果并决定下一步尝试。同时，建模科学家也会反哺建模科学本身：更高产的研发流程会生成发现新机制所需的真实数据，模型从实验反馈中学习又会加深对物理世界的理解。Tacit Labs 将 4–6 年历史真实研发轨迹编码为长时程可训练环境，捕捉资深药化专家的隐性知识（Tacit Knowledge），再推进现实前瞻性验证（Prospective Validation），实现时间套利（Time Arbitrage）。

## 推导链条：能力跃迁、LifeSciBench 与无人生物科技经济学
访谈沿模型科研能力跨过阈值、长时程评测与双峰团队构筑壁垒、推理规划远超湿实验外包效率三层递进。

能力曲线外扩：2025 年底，前沿模型在生命科学领域尚处高年级本科生水平；至 2026 年底，Tacit Labs 评估显示，在可归结为代码编写与数据分析的复杂转录组学流程上，AI 已超越 ==98%== 从业者。

LifeSciBench 与开放环境：2026-06 与 OpenAI 联合发布生命科学评测基准 LifeSciBench（专门检验 AI 模型处理现代药物发现与开发任务能力的公开测试集），由 173 位在职科学家编写、453 位专家审核，覆盖 750 项任务（横跨蛋白与抗体、小分子、细胞基因治疗三大方向），单任务对标科学家数小时至一天工作量。Tacit Labs 的评测正持续向更长决策周期延伸，追踪新药发现与开发中环环相扣的链式决策；下一阶段将向模型开放数据室、邮箱与 Google Drive，考察其主动取证与发起实验的能力。

双峰团队与科研品味（Taste）：前沿 AI 实验室极少成员参与过完整药物开发，难以界定哪些科学决策真正决定项目成败。Tacit Labs 配比 50% 前沿 LLM 研究员（来自 MSR、Mila、MosaicML、Waymo）与 50% 药研实战专家（来自 Basecamp Research、Recursion、Altos），并协作数百名产业科学家（96% 拥有 PhD 或 MD 学位，覆盖全球 Top 20 药企），确保评测环境贴近真实产业决策。

Zero-person Biotech 与湿实验断层：Tacit Labs 联合创始人兼 CEO Nicole Fitzgerald 推演了 Zero-person Biotech（无人生物科技公司）的运作模式——人类设定适应证、关键假设与预算，模型驱动代理并行探索。Agentic Science（智能体科研）预计使未来 10 年科研总量超过历史百年、实验通量扩大 10–100 倍。然而产业现实存在巨大代差：

- 推理规划能力跃升并推动实验通量预期扩大 10–100 倍 → 外部 CRO（合同研究组织，承接外包湿实验的机构）仍靠邮件沟通排期 → ==推理规划逼近 2032 年水平而湿实验协作滞后于 2004 年==

技术栈与实体实验栈的整合因此成为当下最大瓶颈。

## 分歧与隐含假设：格局两分与临床硬约束
科研智能体落地后，行业对终局结构与商业兑现速度存在明显分歧，且背后隐含两项硬前提。
- 格局分歧（巨头垄断对阵长尾爆发）：路径一是 OpenAI、Anthropic 与 Google DeepMind 演变为新制药巨头，或与传统药企形成分工（模型方控规划，药企控临床与商业化）；路径二呼应杰文斯悖论（效率提升反而扩大总需求），单项目成本大幅下降催生百万级无人生物科技公司，使罕见病与个体化疗法具备商业可行性，改变过去只能押注重磅药物（Blockbuster）的格局。
- 隐含假设一（过程数据可跨项目泛化）：该路线假定从历史轨迹提炼的序贯决策能力，能在全新靶点与复杂体内毒性验证中保持稳定收益，且药企私域过程数据能够通过合规机制持续补给。
- 隐含假设二（湿实验接口能追上规划增速）：无人生物科技公司的单位经济模型成立，前提是 CRO 协作流程与自动化湿实验通量同步升级，否则算力压缩的时间会被线下排期与邮件沟通重新抵消。

## 交叉核查与口径边界
- 终局与融资核对（本工作台核查）：Fitzgerald 提出垄断与分散双路径并主推成本下降催生主体激增；2026-12-10 完成 \$4,800 万 A 轮（Sequoia 与 a16z 领投，Andrew Reed 入董），联创为 CEO Nicole Fitzgerald 与 COO Anne Marie Droste。
- LifeSciBench 实测边界（本工作台核查）：bioRxiv 预印本（2026-08-18）显示 5 模型中面向生物研发的推理模型 GPT-Rosalind 最优（归一化 0.576、通过率 36.1%，通用模型 GPT-5.5 为 25.7%）；涉附件或网页检索降至 28.1%（纯文本 45.1%），22.8%（171 项）零通过。
- 临床硬约束（本工作台推断）：传统临床均耗时 ~8 年、失败率 ~90%、单药获批成本 ~\$10 亿；截至 2026-12，OpenAI、Anthropic 与 Google DeepMind 尚无 AI 原生设计药物获 FDA 批准。

---

## 原文摘录与一手信源存证

> 12月10日，AI生命科学公司Tacit Labs宣布完成4800万美元A轮融资，由红杉资本和a16z共同领投。
> — 原文摘录，文字段落 1；证据 `digest-material-03931f91e14232e8dad9db82729bf5f4da3576929b8461339dd9d3f28fa3d698-excerpt-1@2`

> 今年6月，Tacit Labs与OpenAI联合发布了生命科学基准测试LifeSciBench，该基准包含由173位科学家编写的750项任务，并由另外453位科学家进行独立审核，旨在评估大语言模型在真实药物发现与开发工作流中的表现。
> — 原文摘录，文字段落 2；证据 `digest-material-03931f91e14232e8dad9db82729bf5f4da3576929b8461339dd9d3f28fa3d698-excerpt-2@2`

一手材料：

- Why AI Labs Could Become Drug Companies (The Zero-Person Biotech | Tacit Labs' Nicole Fitzgerald) · Andreessen Horowitz (a16z) — The a16z Show · [原站](https://www.youtube.com/watch?v=MlasZDbo5YQ) · [主体档案：a16z](../entities/funds/a16z.md) / [主体档案：a16z YouTube](../entities/labs/a16z%20YouTube.md) / [主体档案：Nicole Fitzgerald](../entities/people/Nicole%20Fitzgerald.md) · [本地原件](../../../raw/83954cb9686f3f667936dd4d87186d5318a71c1e608727f09d100588a0234cfa)
  材料版本 `digest-material-83954cb9686f3f667936dd4d87186d5318a71c1e608727f09d100588a0234cfa@1`；获取方式 `a16z_rss_and_announcement_snapshot`。
  > Official Episode Description & Resources: What would it take for an AI model to run an entire drug discovery program, from an initial therapeutic hypothesis to a candidate ready for clinical trials? — 原文提取
  > What would it take for an AI model to run an entire drug discovery program, from an initial therapeutic hypothesis to a candidate ready for clinical trials? — 原文提取
- Investing in Tacit Labs · Andreessen Horowitz (a16z) · [原站](https://a16z.com/announcement/investing-in-tacit-labs/) · [主体档案：a16z](../entities/funds/a16z.md) · [本地原件](../../../raw/93921d4c8e2ecc792912d59d02be4518bdc2e331acbb2c426e61a53514135622)
  材料版本 `digest-material-93921d4c8e2ecc792912d59d02be4518bdc2e331acbb2c426e61a53514135622@1`；获取方式 `http_full_text`。
  > Consider what great science is made from: evidence that is scattered, early, and incomplete. — 原文提取
  > Michael Polanyi, a physical chemist who became a philosopher, had a name for it. He called it tacit knowledge: what an expert knows and cannot fully put into words. — 原文提取
- Partnering with Tacit Labs: Advancing the Scientific Frontier · Sequoia Capital · [原站](https://sequoiacap.com/article/partnering-with-tacit-labs-advancing-the-scientific-frontier) · [主体档案：Sequoia Capital](../entities/funds/Sequoia%20Capital.md) · [本地原件](../../../raw/72fc4458db3db03f26f0f6c79e1676ec8b73730a8683876cbf6f170cb251a40c)
  材料版本 `digest-material-72fc4458db3db03f26f0f6c79e1676ec8b73730a8683876cbf6f170cb251a40c@1`；获取方式 `http_full_text`。
  > Nicole and Anne Marie are turning the know-how of scientists into training data for AI. — 原文提取
  > Artificial intelligence is finally arriving at its hardest frontier: life sciences. — 原文提取
- Announcing Tacit Labs' Series A & Company Blog · Tacit Labs · [原站](https://www.tacitlabs.co/) · [主体档案：Tacit Labs](../entities/companies/Tacit%20Labs.md) · [本地原件](../../../raw/7ced59d2e03fdacf01963ee93c65aacbd6ad9965b7273cbc37c159a4ab9350e6)
  材料版本 `digest-material-7ced59d2e03fdacf01963ee93c65aacbd6ad9965b7273cbc37c159a4ab9350e6@1`；获取方式 `http_full_text`。
  > Discovering and developing a drug is the world’s most complex long-horizon task. — 原文提取
  > We build evaluations and learning environments for models using expert reasoning, scientific datasets, and real-world research to accelerate model capabilities and drastically reduce the time and cost of life science research. — 原文提取
- LifeSciBench: Evaluating Language Models on Realistic, Expert-Level Tasks in the Life Sciences · OpenAI & Tacit Labs (bioRxiv) · [原站](https://api.biorxiv.org/details/biorxiv/10.64898/2026.08.13.744657) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：Tacit Labs](../entities/companies/Tacit%20Labs.md) · [本地原件](../../../raw/1ad21bafbc98c109886eae440e2d52360caf1f8644967e4fe8a92760f76c4c32)
  材料版本 `digest-material-1ad21bafbc98c109886eae440e2d52360caf1f8644967e4fe8a92760f76c4c32@1`；获取方式 `http_full_text`。
  > \{"messages":\[\{"status":"ok","category":"all"\}\], "collection":\[\{"title":"LifeSciBench: Evaluating Language Models on Realistic, Expert-Level Tasks in the Life Sciences","authors":"Liu, A.; Ho, A.; Droste, A. — 原文提取
- Introducing LifeSciBench · OpenAI · [原站](https://openai.com/index/introducing-life-sci-bench/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) · [本地原件](../../../raw/d095285e0247326e6dd663697dd8044868f99f1a485cb48d0c1751c3d8337161)
  材料版本 `digest-material-d095285e0247326e6dd663697dd8044868f99f1a485cb48d0c1751c3d8337161@1`；获取方式 `http_full_text`。
  > Agentic AI systems are becoming increasingly capable of performing scientific tasks. However, their usefulness to life science researchers depends on how well they handle the complexity of real research. — 原文提取
  > Current benchmarks do not fully capture these capabilities. Many life science evaluations focus on narrow domains or isolated skills, resulting in questions with structured question formats and clean reference answers. — 原文提取
- Exclusive: Tacit Labs lands \$48 million Series A, led by a16z and Sequoia · Fortune · [原站](https://fortune.com/2026/12/10/exclusive-tacit-labs-lands-48-million-series-a-led-by-a16z-and-sequoia/) · [主体档案：Fortune](../entities/labs/Fortune.md) · [本地原件](../../../raw/fe71d2a8622e913b641f29030cd54e29553957cbfd1d46c9563872559adf87d4)
  材料版本 `digest-material-fe71d2a8622e913b641f29030cd54e29553957cbfd1d46c9563872559adf87d4@1`；获取方式 `http_full_text`。
  > Tacit cofounders Anne Marie Droste and Nicole Fitzgerald. — 原文提取
  > Morgan Chittum here. Grandiose claims are a specialty of Silicon Valley. The funding pitches in my inbox typically go something like: “Revolutionary. Game-changing. — 原文提取

归属与范围：已修复 YouTube 与 DOI 抓取失败问题：The a16z Show 本期访谈因 YouTube 反爬校验（yt-dlp 需登录验证）与 Simplecast SPA 壳限制，已提取 Simplecast 官方 RSS 节目文本、Apple Podcasts 单期页及 a16z.com 官方投资备忘录合并生成本地快照 a16z\_tacit.txt 并挂载 snapshot\_path；同时新增 HTTP 200 可直采的 a16z.com 投资备忘录、Sequoia Capital 投资文章与 OpenAI LifeSciBench 发布页；bioRxiv DOI 已替换为 HTTP 200 可直采的 api.biorxiv.org 元数据接口。

来源缺口：

- `not_disclosed`：Tacit Labs 未在 A 轮公告及访谈中披露投后估值、历史科研轨迹数据（Process Data）的具体药企合作方名单及商业化定价模式。
- `unavailable`：YouTube 视频（watch?v=MlasZDbo5YQ）音视频及自动字幕因反爬登录校验无法直接抓包，Simplecast 单期页为前端空壳；已通过 Simplecast 官方 RSS（feeds.simplecast.com/JGE3yC0V）、Apple Podcasts 单期页与 a16z.com 官方投资备忘录合并生成本地快照 a16z\_tacit.txt 挂载。 [线索](https://www.youtube.com/watch?v=MlasZDbo5YQ)
- `unavailable`：bioRxiv 网页端（doi.org / www.biorxiv.org）受 Cloudflare 403 阻断，已改用可 HTTP 200 直采的 api.biorxiv.org 元数据端点与 OpenAI 官方发布页交叉核验。 [线索](https://doi.org/10.64898/2026.08.13.744657)
- `pending_verification`：实体关系入库跳过 (Nicole Fitzgerald --founded--\> Tacit Labs)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-03931f91e14232e8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
