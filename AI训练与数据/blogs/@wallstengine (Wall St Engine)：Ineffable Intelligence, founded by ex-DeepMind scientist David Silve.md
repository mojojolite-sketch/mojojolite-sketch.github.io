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
doc_kind: "news"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "Ineffable Superlearner + NVIDIA RL Pipeline", "entity": "Ineffable Intelligence", "mechanism": "完全跳过人类语料预训练与监督模仿，由智能体在复杂模拟与交互环境中执行 act-observe-score-update 紧耦合强化学习循环，并在持续经验流（Streams）中从零自发构建知识与能力", "metric_or_tradeoff": "与 NVIDIA 共研面向高互联、高显存带宽与高吞吐在线数据生成管线；目前零公开模型基准与商业产品，且受制于开放环境仿真保真度鸿沟与非博弈领域奖励稀疏性", "source_url": "https://www.ineffable.ai/blog/nvidia-ineffable-intelligence-team-up-to-build-the-future-of-reinforcement-learning-infrastructure"}]
---

<a id="digest-4adf50a7fe6f7aa9"></a>
# @wallstengine (Wall St Engine)：Ineffable Intelligence, founded by ex-DeepMind scientist David Silve

2026-04-27 · Ineffable Intelligence · Sequoia Capital · UK Sovereign AI · 有来源缺口

[本地原件归档](../../../raw/4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175) · 固定材料版本 `digest-material-4adf50a7fe6f7aa9cecff856d22a3aa3b807dd61c16af5c9a1a733eb489a0175@1` · [一手原站](https://www.ineffable.ai/) · [触发线索（X (@wallstengine)）](https://x.com/wallstengine/status/2048783831453598182)

## 观点
- 观点：==David Silver 借 Ineffable Intelligence 押注超语言在线 RL，但 \$1.1B 融资与 \$5.1B 估值尚无模型细则==。
- 定义：解析前 DeepMind 强化学习领军人 David Silver 于伦敦创办的 Ineffable Intelligence LTD 及其体验时代路线、融资与英伟达合作。
- 背景与归属：主源为 2026-01-15 创始人信、2026-04-27 融资与 DSIT 公告、2026-05-13 英伟达通稿，经本工作台核查外媒与工商口径隔离边界。

<!-- primary-visual-gallery:begin -->
![原论文 p.6 · Figure 1: A sketch chronology of dominant AI paradigms. The y-axis suggests the propo…](assets/auto_pdf_4adf50a7_fig1.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架
- 范式宣言与主体创立：UCL 教授、曾主导 AlphaGo、AlphaZero、AlphaStar 与 AlphaProof 的 David Silver（简称 Silver，强化学习与自我博弈代表学者）于 2026-01-15 在伦敦发表创始人信，推出 Ineffable Intelligence（不可言喻智能，瞄准超越人类语言上限的超人智能研发实体）。
- 命名含义与路线分界：名称中的 Ineffable（意为“难以用人类语言穷尽表达”，指代无需依赖自然语言符号即可自主演化表征与规划的机器智能）划定了其与主流 LLMs（Large Language Models，大语言模型，主要靠互联网文本预训练的生成式模型）的路线差异。
- 体验时代理论承袭：该路线延续 Silver 与 Richard S. Sutton 在 MIT Press 著作《Designing an Intelligence》中提出的《Welcome to the Era of Experience》宣言，主张从 LLM 静态预训练转向持续在线 Reinforcement Learning（强化学习，通过环境交互试错最大化累积回报的范式）：
  - Streams（终身连续体验流）：智能体跨周乃至跨月在连续时间流中积累 Experience（体验）与记忆，突破单轮问答范式。
  - Richly grounded actions & observations（具身化动作与观测）：直接接入数字或物理环境 API 与传感器，超越纯文本 token 交互。
  - Grounded Rewards（落地环境奖励，直接来自现实结果或可验证目标、可辅以双层用户引导自适应的反馈信号）：引用 DeepSeek R1 的可验证激励作为过渡例证。
  - Non-human planning & reasoning（非人类规划与世界模型）：让 Intelligence（智能体）演化出超越自然语言带宽的内部推演结构。

## 自我博弈历史实证与算力基础设施转向
- 围棋自我博弈实证：Silver 的关键论据建立在 DeepMind 时期突破人类数据天花板的量化实证之上——围棋状态空间达 O(10^170)（远超可观测宇宙原子数 O(10^80)），AlphaGo 在 2016 年 3 月战李世石前靠自我博弈将 ELO（埃洛等级分，衡量棋类或智能体竞技实力的标准评分体系）推高约 +800 分。
- 纯自我博弈与数学证明放大：脱离人类棋谱的 AlphaGo Zero 靠纯自我博弈将 ELO 从约 3,700 拉升至 5,000+；形式化数学系统 AlphaProof 从约 100,000 条人类证明起步，经强化学习自生成 100,000,000 条证明（1,000× 放大），达国际数学奥林匹克（IMO）银牌水准。
- 在线强化学习算力因果链：静态预训练转向高频 act-observe-score-update 在线闭环 → 系统瓶颈移至多卡互联、显存带宽与低延迟服务 → ==2026-05-13 与 NVIDIA 达成 Grace Blackwell 与 Vera Rubin 工程合作==（失效边界：若开放域任务难构造无漏洞的可验证环境奖励，仅增算力难复现自我博弈涌现）。
- 硬件协同诉求：NVIDIA CEO Jensen Huang 在合作通稿中明确，双方将围绕在线强化学习的动作执行、环境观测、奖励打分与策略更新全链路重构集群吞吐与服务延迟，以匹配体验时代的高频交互负载。

## 资本阵容、英国主权布局与同业坐标
- 领投方与战略股东：2026-04-27 官宣种子轮由 Sequoia（红杉资本，合伙人 Sonya Huang、Alfred Lin）与 Lightspeed Venture Partners 联合领投，Index Ventures（简称 Ventures 序列中的欧洲头部风投）、Google 与 NVIDIA 跟投。
- 英国主权政策背书：英国科技部（DSIT，Science & Technology 部长 Liz Kendall MP 与 AI 部长 Kanishka Narayan MP 牵头，Technology 指代英国国家级前沿科技产业政策范畴）通过旗下 Sovereign AI（主权人工智能基金，英国扶持本土前沿 AI 的国家级投资与算力计划，创投负责人 Josephine Kant）出资。
- 英国商业银行协同：British（英国国家级的）Business Bank（英国商业银行，Charlotte Lawrence 负责）同步参投，凸显英国政府将伦敦打造成欧洲超人智能研发枢纽的战略意图。
- 主权组合与算力版图：本工作台核查 DSIT 公告确认，该公司为 Sovereign AI 第 8 家被投企业（典型股权 £1M–£10M，确切额保密；此前已股权投资 Callosum，并向 Prima Mente、Cosine、Cursive、Doubleword、Twig Bio、Odyssey 6 家初创提供 AIRR 国家级 GPU 超级计算机算力）。
- 外媒估值与同业坐标：TechCrunch 与 Wired 报道本轮被称为“椰子轮”，募资 \$1.1B、估值 \$5.1B；对照同期学者超级种子轮——Yann LeCun 的 AMI Labs 融资 \$1.03B（投前 \$3.5B），Tim Rocktäschel 的 Recursive Superintelligence 融资 \$500M–\$1B，显示资本以十亿美元级押注后 LLM 架构。

## 交叉核查与口径边界
- 估值与工商披露缺口：本工作台核查确认，\$1.1B 募资与 \$5.1B 估值仅见于 TechCrunch/Wired，未出现在官网、Sequoia 或 DSIT 公告；Lightspeed 律所 Goodwin 公告返回 403、英国 Companies House 返回 502（暂缺 SH01 股份配发记录），具体股权结构待复核。
- 技术交付空白边界：截至归档日，公司仍为 0 公开权重、0 基准评测、0 仿真规格，未披露 Grace Blackwell/Vera Rubin 卡数与交付期；本工作台推断，其技术兑现高度依赖未来 12–24 个月内首个可验证非语言世界模型原型的公开实证。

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
