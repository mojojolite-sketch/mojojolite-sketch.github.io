---
title: "@wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve"
type: blog_digest
sector: "AI训练与数据"
source: "Ineffable Intelligence · Sequoia Capital · UK Sovereign AI"
published_at: "2026-04-27"
raw_sha256: "4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175"
material_version: "digest-material-4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175@1"
origin_url: "https://www.ineffable.ai/"
trigger_source: "X (@wallstengine)"
trigger_url: "https://x.com/wallstengine/status/2048783831453598182"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["自进化、对齐与研判", "架构、表征与缩放定律"]
topic_confidence: 0.3677
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "Ineffable Superlearner + NVIDIA RL Pipeline", "entity": "Ineffable Intelligence", "mechanism": "完全跳过人类语料预训练与监督模仿，由智能体在复杂模拟与交互环境中执行 act-observe-score-update 紧耦合强化学习循环，并在持续经验流（Streams）中从零自发构建知识与能力", "metric_or_tradeoff": "与 NVIDIA 共研面向高互联、高显存带宽与高吞吐在线数据生成管线；目前零公开模型基准与商业产品，且受制于开放环境仿真保真度鸿沟与非博弈领域奖励稀疏性", "source_url": "https://www.ineffable.ai/blog/nvidia-ineffable-intelligence-team-up-to-build-the-future-of-reinforcement-learning-infrastructure"}]
---

<a id="digest-4adf50a7fe6f7aa9"></a>
# @wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve

2026-04-27 · Ineffable Intelligence · Sequoia Capital · UK Sovereign AI · 有来源缺口

[本地原件归档](../../../raw/4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175) · 固定材料版本 `digest-material-4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175@1` · [一手原站](https://www.ineffable.ai/) · [触发线索（X (@wallstengine)）](https://x.com/wallstengine/status/2048783831453598182)

## 深度拆解与复核

- ==核心定义==：[Ineffable Intelligence](../entities/companies/Ineffable%20Intelligence.md) 是由前 [Google DeepMind](../entities/labs/Google%20DeepMind.md) 强化学习负责人 [David Silver](../entities/people/David%20Silver.md) 于伦敦创立的前沿人工智能研究实验室，主张完全跳过人类互联网语料预训练与监督模仿学习，围绕纯强化学习（Reinforcement Learning）与自主环境试错打造名为 Superlearner 的通用学习智能体。
- 核心实证与边界：公司于 2026-04-27 走出隐身期，[Sequoia Capital](../entities/funds/Sequoia%20Capital.md) 发文确认联合领投、英国科学创新与技术部（DSIT）确认主权人工智能基金（Sovereign AI）与 British Business Bank 联合出资，[TechCrunch](../entities/labs/TechCrunch.md) 转引 Wired 披露其种子轮募资 \$11 亿、投后估值 \$51 亿（参投方包括 Lightspeed Venture Partners、[NVIDIA](../entities/companies/NVIDIA.md)、Google 与 Index Ventures）；但截至目前公司零公开模型权重、零基准评测分数、零商用产品，官方公告亦未独立披露具体估值与模拟环境验证尺度。
- 背景与归属：触发线索来自 X 财经快讯账号 @wallstengine（Wall St Engine / Brillinsight）于 2026-04-27 发布的短讯转述；经穿透核验，实体正式名称为 Ineffable Intelligence LTD（官网 ineffable.ai），核心理论承接 David Silver 与 Richard S. Sutton 合著纲领《Welcome to the Era of Experience》，工程落地侧在 2026-05-13 与 NVIDIA 官宣围绕 Grace Blackwell 与 Vera Rubin 架构联合研发强化学习基础设施。
- 口径与利益：Sequoia Capital 与英方 Sovereign AI 公告均带有强烈路线旗帜与英国国家科技产业背书动机（将「跳过人类数据」塑造成继 LLM 之后的下一次科学级范式跃迁），NVIDIA 则有明确的硬件堆栈绑定利益（把高密度在线强化学习定位成下一代 GPU 互联与高带宽显存消费大户）；与此同时，官网、Sequoia 博客与 GOV.UK 通稿均未写明 \$11 亿与 \$51 亿数字，英国政府明确注明 Sovereign AI 典型单笔股权投资约 £1M–£10M 且实际金额按商业机密豁免公开，资本数字目前依赖媒体转引与私募条款口径。

### 一、核心机制与工程事实拆解

![原论文 p.6 · Figure 1: A sketch chronology of dominant AI paradigms. The y-axis suggests the propo…](assets/auto_pdf_4adf50a7_fig1.png)

1. 技术路线与范式切换：从人类数据模仿到「经验时代」纯强化学习
   - 跳过人类数据天花板：[Sequoia Capital 2026-04-27 公告](https://www.sequoiacap.com/article/partnering-with-ineffable-intelligence-a-superlearner-for-the-era-of-experience/)与 [Ineffable Intelligence 官网宣言](https://www.ineffable.ai/)将现有大语言模型界定为对人类既有知识的模仿与压缩，提出用单一 Superlearner 从零直接通过与环境交互的试错经验重新发现并超越人类语言、数学、科学与技术发明（官网页脚甚至将其野心类比达尔文进化论）。
   - 历史经验曲线锚点：Sequoia 合伙人 Sonya Huang 与 Alfred Lin 以围棋复杂度 O(10^170) 合法棋局远超可观测宇宙原子数 O(10^80) 为例，复盘 David Silver 在 DeepMind 的两段实证跃迁：2016 年 3 月 AlphaGo 引入自我博弈（self-play）带来约 800 ELO 提升击败李世石，随后的 AlphaGo Zero 完全移除人类棋谱预训练，仅靠纯自我博弈将棋力从约 3,700 ELO 推升至 5,000+ ELO，并演化出超越人类棋理的着法；在《[Welcome to the Era of Experience](https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf)》中，Silver 与 Richard S. Sutton 进一步将该范式拆解为四项工程支柱——跨生命周期连续经验流（Streams）、脱离纯对话特权的自主行动与观测（Actions and Observations）、扎根真实外部结果的奖励函数（Rewards）以及基于世界模型的因果规划（Planning and Reasoning），并以 AlphaProof 为例说明纯经验搜索在形式化数学证明上已能绕开人类解题惯性。

2. 算力基建与组织推进：紧耦合 RL 循环与伦敦小团队架构
   - 在线 RL 对硬件拓扑的新约束：[Ineffable 与 NVIDIA 2026-05-13 联合工程博客](https://www.ineffable.ai/blog/nvidia-ineffable-intelligence-team-up-to-build-the-future-of-reinforcement-learning-infrastructure)指出，静态预训练只需让固定语料流过集群，而纯强化学习必须在现场实时生成经验数据，系统需要在高密度闭环内连续执行「行动—观测—评分—权重更新（act, observe, score and update）」，对芯片间互联（interconnect）、显存带宽（memory bandwidth）与在线推理服务（serving）施加了截然不同的结构压力。双方工程团队已启动基于 NVIDIA Grace Blackwell 的训练管线联合设计，并计划首批导入下一代 NVIDIA Vera Rubin 平台。
   - 团队与组织边界：David Silver 在 2026-01-15 公开的《A Note from Dave》中明确规定公司在数年窗口期内不受增量商业产品与短期盈利考核约束；[Ashby 官方招聘看板](https://jobs.ashbyhq.com/ineffable/)目前在伦敦仅挂出三类研发岗位——Member of Technical Staff 序列下的 Research、Platform 与 Simulated Universes（模拟宇宙），印证其现阶段核心工程壁垒集中于自建高保真可交互模拟环境（对应本赛道 `interactive_sim_gym` 工程层），尚未展开商业化与交付团队扩张。

3. 资本结构与英国主权投资角色
   - 多方出资拼图：综合 [TechCrunch 2026-04-27 报道](https://techcrunch.com/2026/04/27/deepminds-david-silver-just-raised-1-1b-to-build-an-ai-that-learns-without-human-data/)与 [GOV.UK 官方公告](https://www.gov.uk/government/news/uk-backs-company-building-breakthrough-ai-that-can-discover-new-knowledge)，本轮由 Sequoia Capital 与 Lightspeed Venture Partners 联合领投，战略与机构投资方包含 NVIDIA、Google、Index Ventures、英国 Sovereign AI Fund 与 British Business Bank。英国科学大臣 Liz Kendall 与 AI 部长 Kanishka Narayan 将该案定位为 Sovereign AI 成立数周内的第二笔直接股权投资，旨在防止英国顶尖强化学习团队外流北美；由于英国政府并未公开主权基金出资额（仅提示常规单笔约 £1M–£10M），本工作台推断 \$11 亿资金绝大部分来自美国风投及云/芯片战略股东，实质上构成「美国风投出钱买算力、英国主权背书留团队与人才」的跨大西洋资本结构。

### 二、本工作台核查与实证边界

- 本工作台核查：
  1. ✅ 创始人履历、研发主线与核心投资方背书核实：David Silver 曾任 Google DeepMind 强化学习负责人并任教于 UCL（AlphaGo / AlphaZero / AlphaProof 核心主导者），Sequoia Capital 联合领投、英国 Sovereign AI 与 British Business Bank 联合出资、以及与 NVIDIA 基于 Grace Blackwell / Vera Rubin 共研 RL 管线均已从官网、Sequoia、GOV.UK 与 NVIDIA/Ineffable 联合博客取得一手原文互证；同时修正触发推文标题被截断为 David Silve 的拼写残缺（正名为 David Silver）。
  2. ⚠️ 融资金额（\$11 亿）与估值（\$51 亿）及 Lightspeed 领投口径核实：该组核心财务数字与 Index Ventures / Google / NVIDIA 等参投名单在 TechCrunch（转引 Wired）与 Goodwin 律所新闻索引标题中相互印证，但在 Ineffable 官网、Sequoia 公告与 GOV.UK 通稿中均未列明；叠加 Goodwin 正文遇 HTTP 403、英国工商库 Companies House 接口返回 HTTP 502，\$1.1B / \$5.1B 尚待后续工商配股文件（SH01）进一步确权，归类为「权威科技媒体与律所索引交叉支撑，官方尚未披露明细」。
  3. ❌ 商业化进度与科学发现实证缺口（本工作台推断）：将 AlphaGo Zero 在规则封闭、奖励函数精确可算的棋盘博弈上取得的无限缩放能力，外推至开放世界科学发现与通用智能，存在两道未经验证的硬鸿沟——其一是 Simulated Universes 如何在物理、材料与生物领域避免「模拟失真导致策略过拟合虚拟器漏洞（sim-to-real gap）」，其二是开放科学问题缺少即时可验证奖励信号（sparse / non-verifiable reward）时的信用分配效率；正如本赛道此前收录 [Charlie O'Neill 访谈](Why%20AI%20Research%20Won%27t%20Hit%20Fast%20Takeoff%20_%20Charlie%20O%27Neill.md)所指出，脱离静态文本转入真实长程环境后，单次 rollout 墙钟时间与高保真环境工程成本会呈指数级攀升（O'Neill 当时亦直接点名 Rich Sutton 与 David Silver 押注非 Transformer 新范式）。

- 跨主体与同业对照：

| 主体 / 路线 | 核心人物与驻地 | 核心技术范式（跳过/超越纯文本预训练） | 已披露融资与估值 | 当前验证进度与核心约束 |
| :--- | :--- | :--- | :--- | :--- |
| [Ineffable Intelligence](../entities/companies/Ineffable%20Intelligence.md) | [David Silver](../entities/people/David%20Silver.md)（英国伦敦） | 纯经验强化学习 Superlearner（无人类预训练，靠 Simulated Universes 试错 + NVIDIA RL 基建） | \$11 亿种子轮 / \$51 亿估值（Wired/TechCrunch 口径；[Sequoia Capital](../entities/funds/Sequoia%20Capital.md) & Lightspeed Venture Partners 领投） | 零公开模型与基准；面临开放环境仿真失真与长程稀疏奖励墙钟时间约束 |
| AMI Labs | [Yann LeCun (@ylecun)](../entities/people/Yann%20LeCun%20%28%40ylecun%29.md)（法国巴黎） | 潜空间世界模型 JEPA（在抽象表征空间预测环境演化，回避像素级与自回归 Token 预测） | \$10.3 亿种子轮 / \$35 亿投前估值（TechCrunch 同业对照及站内 arXiv:2610.39302 建档） | 已发布 Text JEPA 论文（[站内核查](Yann%20LeCun%E6%96%B0%E8%AE%BA%E6%96%87%EF%BC%8C1.09%E4%BA%BFJEPA%E5%9C%A8%E5%9B%BE%E6%96%87%E5%AF%B9%E9%BD%90%E4%B8%8A%E8%B5%A2%E4%BA%86720%E4%BA%BFQwen%EF%BC%81.md)），109M 模型局部超越 Qwen2.5-72B，但仍存在随机种子坍塌与依赖重型视觉辅助组件边界 |
| Recursive Superintelligence | Tim Rocktäschel（英国） | 前 DeepMind 首席科学家创立，聚焦开放式环境生成与自进化强化学习 | 据 TechCrunch 披露在融最高 \$10 亿级种子轮 | 尚处早期募资与建制期，未见公开基准输出 |
| [Trajectory](../entities/companies/Trajectory.md) | Ronak Malde 等（美国旧金山） | 渐进式持续后训练（保留前沿基座，用生产流专家 Diff 驱动 Continual Grading + GS1 权重进化） | \$4,500 万 A 轮 / \$3 亿投后估值（Sequoia 领投，NVIDIA 参投） | 已切入企业生产流持续反馈闭环，对立于 Ineffable 的「零预训练推倒重来」路径，规避了重造基础认知与模拟宇宙的冷启动风险 |

### 观点与可反驳条件
- ==观点==：Ineffable Intelligence 的 \$51 亿创纪录种子估值，本质上是顶级风险资本与算力寡头对「人类互联网语料逼近枯竭后，纯经验强化学习是否能绕开现有 Transformer+LLM 框架」买下的一张高赔率看涨期权，其中 [NVIDIA](../entities/companies/NVIDIA.md) 通过底层架构绑定锁定了无论哪条路线胜出均能收割在线 RL 算力与高带宽互联支出的确定性收益；但从产业工程规律判断，完全放弃人类语义先验从零构建 Simulated Universes 面临极高的冷启动壁垒与墙钟时间天花板，短期内商业与科学产出效率大概率落后于「预训练语义基座 + 真实工作流/闭环仿真 RL」的混合路线。
- ==推翻条件==：若截至 2027-12-31 前，Ineffable Intelligence 公开可独立复现的实验或科学发现结果（在物理仿真、材料设计、数学定理发现或复杂软件工程等非棋类开放基准上，以零人类语料预训练前提达到或超越同期主流 LLM+RL 混合前沿模型 >=20% 的关键任务解决率，或获得 >=1 家大型产业研发机构签单验证），同时核心研发团队未出现大规模转向引入预训练语言底座的路线回撤，则上述关于其冷启动效率劣于混合路线的判断被推翻。

---

## 原文摘录与一手信源存证

> Ineffable Intelligence, founded by ex-DeepMind scientist David Silver, raised a \$1.1B seed at a \$5.1B valuation to build AI “superlearners.” They are focused on reinforcement learning and systems that learn through trial and error, instead of depending mainly on human data.
> — 原文摘录，文字段落 1；证据 `digest-material-4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175-excerpt-1@2`

一手材料：

- Ineffable Intelligence — Mission, Beliefs & A Note from Dave (2026-01-15) · Ineffable Intelligence · [原站](https://www.ineffable.ai/) · [主体档案：Ineffable Intelligence](../entities/companies/Ineffable%20Intelligence.md) · [本地原件](../../../raw/948c19c8ef00dabc17d8bb7f288fc74f3757917d2a304870520285fed2b7fd0e)
  材料版本 `digest-material-948c19c8ef00dabc17d8bb7f288fc74f3757917d2a304870520285fed2b7fd0e@2`；获取方式 `http_full_text`。
  > We are creating a superlearner that discovers all knowledge from its own experience, from elementary motor skills through to profound intellectual breakthroughs. — 原文提取
  > This superlearning capability - the ability to endlessly discover knowledge and skills, without relying on human data - will be driven by the world’s most powerful reinforcement learning algorithms. — 原文提取
- Partnering with Ineffable Intelligence: A Superlearner for the Era of Experience · Sequoia Capital · [原站](https://www.sequoiacap.com/article/partnering-with-ineffable-intelligence-a-superlearner-for-the-era-of-experience/) · [主体档案：Sequoia Capital](../entities/funds/Sequoia%20Capital.md) · [本地原件](../../../raw/77b43948b1b473bfe1dae0f4b87c38c5ecd87939cd5df0c34421d99ef3b72921)
  材料版本 `digest-material-77b43948b1b473bfe1dae0f4b87c38c5ecd87939cd5df0c34421d99ef3b72921@2`；获取方式 `http_full_text`。
  > David Silver is racing to build AI’s next chapter with an RL ‘superlearner.’ — 原文提取
  > What does it mean to build a mind that is not a copy of our own? — 原文提取
- UK backs company building breakthrough AI that can discover new knowledge · UK DSIT (Sovereign AI) · [原站](https://www.gov.uk/government/news/uk-backs-company-building-breakthrough-ai-that-can-discover-new-knowledge) · [主体档案：UK DSIT (Sovereign AI)](../entities/labs/UK%20DSIT%20%28Sovereign%20AI%29.md) · [本地原件](../../../raw/b32ea493b65c94ea71ef999e9fb17772fc744f18d8145c46ac6fbada568de097)
  材料版本 `digest-material-b32ea493b65c94ea71ef999e9fb17772fc744f18d8145c46ac6fbada568de097@2`；获取方式 `http_full_text`。
  > The UK government’s Sovereign AI is backing Ineffable Intelligence, co-investing with the British Business Bank to scale a UK-built, self-learning AI that can generate new knowledge and drive breakthroughs. — 原文提取
  > The UK is backing Ineffable Intelligence, a new British AI company building algorithms that can learn for themselves and uncover new knowledge - rather than simply copying what humans already know. — 原文提取
- NVIDIA, Ineffable Intelligence Team Up to Build the Future of Reinforcement Learning Infrastructure · Ineffable Intelligence & NVIDIA · [原站](https://www.ineffable.ai/blog/nvidia-ineffable-intelligence-team-up-to-build-the-future-of-reinforcement-learning-infrastructure) · [主体档案：Ineffable Intelligence](../entities/companies/Ineffable%20Intelligence.md) / [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/f2046b5b574a1f310e80e7a6e3d81af393e7bfd631846fb2adc8669b27e86793)
  材料版本 `digest-material-f2046b5b574a1f310e80e7a6e3d81af393e7bfd631846fb2adc8669b27e86793@2`；获取方式 `http_full_text`。
  > Copyright © 2026 Ineffable Intelligence LTD, All rights reserved. — 原文提取
- Welcome to the Era of Experience · Google DeepMind · [原站](https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) · [本地原件](../../../raw/af7c19261a953b194acd69d6c594f1ee64f8f5175a0df000212d8fb3cc409a63)
  材料版本 `digest-material-af7c19261a953b194acd69d6c594f1ee64f8f5175a0df000212d8fb3cc409a63@1`；获取方式 `http_pdf`。
  > We stand on the threshold of a new era in artificial intelligence that promises to achieve an unprece- dented level of ability. — PDF p.1
  > Artificial intelligence (AI) has made remarkable strides over recent years by training on massive amounts of human-generated data and fine-tuning with expert human examples and preferences. — PDF p.1
- DeepMind's David Silver just raised \$1.1B to build an AI that learns without human data · TechCrunch · [原站](https://techcrunch.com/2026/04/27/deepminds-david-silver-just-raised-1-1b-to-build-an-ai-that-learns-without-human-data/) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [本地原件](../../../raw/e19af41cf37a7afbbc1013fb57345faf16925ad8a64ed6e55ae65a82a362677a)
  材料版本 `digest-material-e19af41cf37a7afbbc1013fb57345faf16925ad8a64ed6e55ae65a82a362677a@2`；获取方式 `http_full_text`。
  > Ineffable Intelligence, a British AI lab founded a mere few months ago by former DeepMind researcher David Silver, has raised \$1.1 billion in funding at a valuation of \$5.1 billion to join the race for novel AI models that could outperform large language models. — 原文提取
  > According to its newly launched site, Ineffable aims to create a “superlearner” capable of discovering knowledge and skills without relying on human data by leveraging reinforcement learning — a technique in which AI systems learn through trial and error rather than studying human-generated examples. — 原文提取

归属与范围：已从二次触发线索 @wallstengine (Wall St Engine) 推文穿透至六项上游一手/权威信源：Ineffable Intelligence 官网宣言与 David Silver 2026-01-15 创始人备忘录、Sequoia Capital 领投官宣（2026-04-27）、英国科学创新与技术部（DSIT）Sovereign AI 与 British Business Bank 联合投资公告（2026-04-27）、Ineffable 与 NVIDIA 联合工程合作公告（2026-05-13）、David Silver 与 Richard S. Sutton《Welcome to the Era of Experience》PDF 全文，以及 TechCrunch 转引 Wired 的交易金额报道。Goodwin 律所稿（403）与英国 Companies House（502）不可直读，已在 gaps 如实记录。

来源缺口：

- `unavailable`：Goodwin 律所新闻稿（Goodwin Advises Lightspeed Venture Partners on Co-Leading \$1.1B Seed）返回 HTTP 403 反爬拦截，未能直读完整律师行公告正文，仅通过公开索引摘要确认 Lightspeed Venture Partners 联合领投身份。 [线索](https://www.goodwinlaw.com/en/news-and-events/press-releases/2026/04/goodwin-advises-lightspeed-venture-partners-on-co-leading-1-point-1-billion)
- `unavailable`：英国公司注册处 Companies House 检索接口返回 HTTP 502 Bad Gateway，未能拉取 INEFFABLE INTELLIGENCE LTD 的工商注册号、董事备案日期及 SH01 配股明细。 [线索](https://find-and-update.company-information.service.gov.uk/search/companies?q=INEFFABLE+INTELLIGENCE)
- `not_disclosed`：Ineffable Intelligence 官网、Sequoia Capital 投资公告（2026-04-27）与英国 DSIT Sovereign AI 公告（2026-04-27）均未披露 \$1.1B 融资金额与 \$5.1B 投后估值数字；GOV.UK 注明 Sovereign AI 典型股权投资约 £1M–£10M 且具体出资额属商业机密；\$1.1B / \$5.1B 口径来自 Wired 与 TechCrunch 等二级科技媒体报道。
- `not_disclosed`：Ineffable Intelligence 截至目前未公开任何模型权重、技术论文基准分数、Simulated Universes 仿真器架构规范，以及 Grace Blackwell / Vera Rubin 算力采购卡数与交付时间表。

[返回赛道总览](../赛道总览.md#digest-4adf50a7fe6f7aa9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
