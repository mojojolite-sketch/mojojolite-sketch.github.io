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

## 一、科研元过程与 Process Data 缺口

- 两层抽象与序贯决策：第一层是对生物化学系统的预测与生成（如 AlphaFold 与虚拟细胞）；第二层是元过程（Meta-process），即科学家在数百项含噪不完整实验中持续做 Go/No-Go ==序贯决策==（从靶点、先导优化到器官毒性排查）。
- 缩放定律分化：相比编程与数学的公开可验证语料，科研==过程数据==（Process Data）沉淀于私营药企内部；a16z 合伙人 Lisha Li 指出，底层生物建模面临 Sim-to-Real 鸿沟（小鼠身上已治愈癌症上千次）且缺乏缩放定律，而建模科学家知识工作可复用 LLM 扩展路径。
- 隐性知识与时间套利：Tacit Labs 将 4–6 年历史真实研发轨迹编码为可训练环境（捕捉资深药化专家的隐性知识 Tacit Knowledge），再推进现实前瞻性验证（Prospective Validation），实现时间套利（Time Arbitrage）。

## 二、能力跃迁、LifeSciBench 与团队壁垒

- 能力曲线外扩：2025 年底前沿模型在生命科学尚处高年级本科水平；至 2026 年底，Tacit Labs 评估 AI 在可归结为代码与数据分析的复杂转录组学流程上已超越 ==98%== 从业者。
- LifeSciBench 与开放环境：2026-06 与 OpenAI 联合发布 LifeSciBench（173 位科学家编写、453 位审核，750 项任务覆盖蛋白/抗体、小分子、细胞基因治疗，单任务对标数小时至一天工作量）→ 下一阶段向模型开放数据室、邮箱与 Google Drive 考察主动取证与发起实验。
- 双峰团队与品味（Taste）：前沿 AI 实验室极少成员参与过药物开发 → Tacit Labs 配比 50% 前沿 LLM 研究员（MSR、Mila、MosaicML、Waymo）与 50% 药研实战专家（Basecamp Research、Recursion、Altos），协作数百名产业科学家（96% PhD/MD，覆盖全球 Top 20 药企）。

## 三、Zero-person Biotech 与产业链重构

- 湿实验执行断层：CEO Nicole Fitzgerald 推演 Zero-person Biotech（人类定适应证、假设与预算，模型并行探索）；Agentic Science 预计使未来 10 年科研总量超历史百年、实验通量扩 10–100 倍 → ==推理规划层近 2032 水平，而外部 CRO 仍靠邮件沟通滞后于 2004 年==，技术栈与实验栈整合成为瓶颈。
- 格局两分路径：一是 OpenAI、Anthropic 与 Google DeepMind 演变为新制药巨头或与传统药企分工（模型控规划、药企控临床与商业化）；二是呼应杰文斯悖论，单项目成本下降催生百万级无人生物科技公司，罕见病与个体化疗法具备商业可行性（不再只押重磅药物 Blockbuster）。

## 交叉核查与口径边界

- 终局与融资核对（本工作台核查）：Fitzgerald 提出垄断与分散双路径并主推成本下降催生主体激增；2026-12-10 完成 \$4,800 万 A 轮（Sequoia 与 a16z 领投，Andrew Reed 入董），联创为 CEO Nicole Fitzgerald 与 COO Anne Marie Droste。
- LifeSciBench 实测边界（本工作台核查）：bioRxiv 预印本（2026-08-18）显示 5 模型中 GPT-Rosalind 最优（归一化 0.576、通过率 36.1%，GPT-5.5 为 25.7%）；涉附件或网页检索降至 28.1%（纯文本 45.1%），22.8%（171 项）零通过。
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
