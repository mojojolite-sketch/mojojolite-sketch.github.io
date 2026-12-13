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

- ==观点==：制药瓶颈正从分子结构预测转向科研==过程数据==与湿实验执行延迟。
- ==定义==：Tacit Labs 将新药研发==序贯决策==编码为评测与训练环境，以弥合智能规划与实验执行断层。
- 背景与归属：The a16z Show 访谈，a16z 领投 Tacit Labs A 轮（存在利益披露）。

## 科研元过程与 Process Data 缺口

- 科学能力演进的两层抽象：第一层是对底层生物或化学系统的测量、预测与生成设计（如 AlphaFold 蛋白质结构预测与虚拟细胞建模）；第二层是位于其上的元过程（==Meta-process==），即科学家如何设计实验、整合相互矛盾且含噪的实验证据并推动项目演进。
- 药物研发属于长周期==序贯决策==（Sequential Decision-making）过程：从靶点发现、先导化合物优化到器官毒性排查，研发人员需在数百项不完整实验中持续做出 Go/No-Go 判断，这类情境化决策难以直接从底层生物规律推导。
- 公开语料与缩放规律分化：与编程和数学拥有大量可验证公开数据不同，科研==过程数据==（Process Data）零散沉淀于私营生物科技公司内部且记录欠缺。a16z 合伙人 Lisha Li 指出，直接建模底层生物学面临类似具身智能的 ==Sim-to-Real== 迁移难题（小鼠模型与人体差异巨大，人类已在小鼠身上治愈癌症上千次）且缺乏已知缩放定律，而对科学家知识工作进行建模则复用大语言模型已验证的扩展路径。
- 隐性知识（==Tacit Knowledge==）与时间套利（==Time Arbitrage==）：资深药物化学家凭经验直觉即可判断分子优化方向，类似机器学习工程师通过训练曲线尖峰定位代码缺陷。Tacit Labs 先将历时 4 至 6 年的历史真实研发轨迹转化为可训练环境，再推进模型决策的现实==前瞻性验证==（Prospective Validation），使学习科学与开展科学逐渐耦合。

## 能力跃迁、LifeSciBench 与团队壁垒

- 能力曲线快速外扩：2025 年底前沿模型在生命科学领域尚处于高年级本科生或研究生入门水平（分子字符串问答常出错）；至 2026 年底，由于大量生物化学问题可归结为代码与数据分析，Tacit Labs 团队评估 AI 在复杂转录组学分析流程上已超越 98% 的从业者。
- 从孤立任务走向开放环境：2026 年 6 月，Tacit Labs 与 ==OpenAI== 联合发布 ==LifeSciBench==，包含由 173 位科学家编写、453 位科学家独立审核的 750 项任务，覆盖蛋白质/抗体、小分子、细胞与基因治疗等模态，难度对标专业科学家数小时至一整天的工作量。下一阶段评测将直接向模型开放数据室、电子邮件收件箱与 Google Drive 等真实科研上下文，考察其主动搜寻证据与发起实验的能力。
- 跨学科双峰团队与科研品味（==Taste==）：前沿 AI 实验室内部几乎人人精通编程，但真正参与过药物开发的成员极少，难以自行判断生命科学训练数据质量。Tacit Labs 采用 50% 前沿语言模型研究员（来自微软研究院、Mila、MosaicML、Waymo）与 50% 实战药物研发专家（来自 Basecamp Research、Recursion、Altos）的配比，并协作数百名产业科学家（96% 拥有 PhD 或 MD，覆盖全球前 20 大药企），将研究品味转化为可交付的评测与环境产品。

## Zero-person Biotech 与制药产业链重构

- 算力函数化的无人生物科技愿景：Nicole Fitzgerald 内部以 ==Zero-person Biotech== 作为终局推演起点——人类仅设定适应证、初步治疗假设与研发预算，模型即可并行启动多条研发轨迹。
- 二阶效应（==Second-order Effects==）与湿实验执行断层：随着智能体科研（==Agentic Science==）兴起，未来 10 年开展的科学研究总量预计超过过去 100 年总和，实验通量将达到当前的 10 倍至 100 倍。当前推理规划层已接近 2032 年水平，而承接实验的外部合同研究组织（CRO）仍依赖邮件沟通，运作形态滞后于 2004 年，模型技术栈与实验数据栈的深度整合成为迫切瓶颈。
- 行业格局的两种演变路径：一种路径下，==OpenAI==、==Anthropic== 与 ==Google DeepMind== 可能直接演变为新一代制药巨头，或与传统药企分化分工（模型公司掌控规划与推理，大型药企掌控临床试验、融资与商业分销）。另一种路径则呼应杰文斯悖论：单次研发项目成本随算力下降后，生物科技公司数量将创历史新高，药企无需只押注广谱==重磅药物==（Blockbuster Drugs），罕见病（如 Anthropic 关注的方向）及仅惠及数名特定基因组特征患者的个体化疗法将具备商业可行性。

## 交叉核查与口径边界

| 核查维度 | 访谈或商业叙事侧重 | 本工作台核查（一手论文与公告口径） |
| --- | --- | --- |
| 行业集中度终局 | 部分中文传播强调「一家独大」 | Fitzgerald 原文提出垄断与分散两种可能，并主推「迈向百万家无人生物科技公司」的成本下降与主体激增逻辑 |
| LifeSciBench 模型实测 | 访谈仅定性提及能力跃迁 | bioRxiv 预印本（2026-08-18）披露：5 个受测模型中 GPT-Rosalind 最优，归一化评分 0.576、通过率 36.1%（GPT-5.5 为 25.7%）；涉附件或网页检索时降至 28.1%（纯文本 45.1%），22.8%（171 项）任务零通过 |
| 创始团队与融资细节 | 单篇报道多仅突出 Nicole Fitzgerald | 官方公告与 Fortune 披露：2026-12-10 完成 4800 万美元 A 轮（Sequoia 与 a16z 领投，Andrew Reed 入董），联合创始人为 CEO Nicole Fitzgerald 与 COO Anne Marie Droste |

- `本工作台推断`：AI 在靶点发现与临床前推理的降本效果显著，但新药最终上市仍受制于人体临床招募、多期试验周期（传统临床平均约 8 年、整体失败率约 90%、单药获批成本约 10 亿美元）及监管审评门槛。截至 2026 年 12 月，OpenAI、Anthropic 与 Google DeepMind 尚未有 AI 原生设计药物通过人体临床试验并获 FDA 批准。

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
- `unverified_claim`：实体关系入库跳过 (Nicole Fitzgerald --founded--\> Tacit Labs)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-03931f91e14232e8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
