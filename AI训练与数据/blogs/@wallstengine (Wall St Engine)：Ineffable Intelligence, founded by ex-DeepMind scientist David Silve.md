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

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Ineffable Intelligence 是什么（核心定义）==：由前 Google DeepMind 强化学习负责人 David Silver 于 2026 年在伦敦创立的 AI 研究实验室（主体为 Ineffable Intelligence LTD），目标是在脱离人类语料预训练的前提下，直接通过连续经验流中的强化学习（RL）与环境交互构建通用“超学习者（superlearner）”，以解决静态人类数据在数学、代码与科学发现领域逼近上限且难以生成超越人类既有认知新知识的缺口。
- 背景与归属：创始人 David Silver 兼任伦敦大学学院（UCL）教授，曾任 Google DeepMind 强化学习负责人并主导 AlphaGo、AlphaZero、AlphaStar 与 AlphaProof 等项目；公司于 2026-01-15 发布创业手记（[Ineffable Intelligence 官网](https://www.ineffable.ai/)），2026-04-27 宣布由 Sequoia Capital（合伙人 Sonya Huang、Alfred Lin 署名公告，[Sequoia 公告](https://www.sequoiacap.com/article/partnering-with-ineffable-intelligence-a-superlearner-for-the-era-of-experience/)）及 Lightspeed Venture Partners 联合领投首轮融资，同时获得英国科学、创新与技术部（DSIT）旗下 Sovereign AI Fund 与 British Business Bank（Direct Equity 董事总经理 Charlotte Lawrence）联合直接股权投资（[GOV.UK 公告](https://www.gov.uk/government/news/uk-backs-company-building-breakthrough-ai-that-can-discover-new-knowledge)）；2026-05-13 与 NVIDIA（CEO Jensen Huang 联合背书）宣布建立工程级合作，围绕 Grace Blackwell 及下一代 Vera Rubin 平台联合设计大规模 RL 训练与推理基础设施（[Ineffable + NVIDIA 博客](https://www.ineffable.ai/blog/nvidia-ineffable-intelligence-team-up-to-build-the-future-of-reinforcement-learning-infrastructure)）。
- 核心实证与边界：Ineffable Intelligence 截至目前尚未公开任何独立训练的模型权重、技术论文基准分数、仿真环境架构规范，以及 Grace Blackwell 与 Vera Rubin 的具体采购卡数和交付时间表；当前可核验的量化参照来自 David Silver 既往谱系与理论奠基文稿（[Era of Experience 论文](https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf) 与 Sequoia 公告）——在棋类组合空间（围棋合法局面约 O(10^170)，可观测宇宙原子数约 O(10^80)）中，自我博弈推动 AlphaGo 在 2016 年 3 月对阵李世石前实现约 800 ELO-point 跃升，完全剥离人类棋谱预训练的 AlphaGo Zero 将 ELO 从约 3,700 提升至 5,000+，而 AlphaProof 在约 100,000 条人类形式化证明基础上通过 RL 与证明系统持续交互自生成 100,000,000 条证明并成为首个在国际数学奥林匹克（International Mathematical Olympiad, IMO）夺牌的程序。另存在三项一手信源缺口与边界：① 官网、Sequoia 公告与 DSIT 公告均未披露 \$1.1B 融资额与 \$5.1B 投后估值（GOV.UK 仅注明 Sovereign AI 单笔典型股权投资为 £1M–£10M 且具体出资额属商业机密，\$1.1B 种子轮数字出现在 [TechCrunch 报道](https://techcrunch.com/2026/04/27/deepminds-david-silver-just-raised-1-1b-to-build-an-ai-that-learns-without-human-data/) 标题中）；② Goodwin 律所关于 Lightspeed 联合领投 \$1.1B 种子轮的新闻稿返回 HTTP 403 拦截，仅从公开索引摘要确认联合领投关系；③ 英国 Companies House 公司注册检索返回 HTTP 502 错误，未能调取 INEFFABLE INTELLIGENCE LTD 的注册号、董事备案日期及 SH01 配股明细。
> 口径与利益披露：核心叙事与技术路线来源于 Ineffable Intelligence 官方宣言及 David Silver 与 Richard S. Sutton 合著论文，投资逻辑来源于领投方 Sequoia Capital 与英国政府 Sovereign AI 政策新闻稿（含产业回流与主权算力诉求），基础设施描述来源于与硬件供应商 NVIDIA 的联合博客，均带有机构立场与商业合作激励，且关键财务估值与内部工程指标尚无审计或第三方复现验证。

<!-- primary-visual-gallery:begin -->
![原论文 p.6 · Figure 1: A sketch chronology of dominant AI paradigms. The y-axis suggests the propo…](assets/auto_pdf_4adf50a7_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

1. 去人类语料的超学习者范式（Era of Experience 路线）
   David Silver 与 Richard S. Sutton 在合著论文 [Welcome to the Era of Experience](https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf)（将收录于 MIT Press《Designing an Intelligence》一书）中提出，监督学习与基于人类偏好微调的 LLM 已在数学、编程和科学领域逼近高质量人类语料上限，且静态合成数据生成会随模型变强而迅速失效。Ineffable Intelligence 在 [官网使命与理念（Mission & Beliefs）](https://www.ineffable.ai/) 中将“超学习者”类比为 Darwin 级别的科学定律（Darwin 定律解释生命演化，而团队试图以经验学习定律构建并解释一切智能），目标是在“数年内（years, not decades or centuries）”构建通用且持续进化的超学习者，并确立四项突破人类中心 AI 限制的机制维度：
   - 长期经验流（Streams）：智能体持续运行在跨时间尺度的连续动作-观测流中（类似人类长期积累），跨轮次保留信息并针对长远目标自适应调整策略（区别于单回合问答即结束的短交互片段）。
   - 环境接地动作与观测（Richly grounded actions & observations）：智能体直接向数字或物理环境输出动作并接收反馈，跳过纯人类自然语言对话中介。
   - 经验接地奖励（Grounded rewards）：奖励信号直接来源于环境交互后果与可验证客观反馈（如 AlphaProof 与形式化证明器的交互，以及 DeepSeek 在非形式化数学中以激励替代人工步骤示范的策略），替代人类主观预判打分。
   - 非人类表征的规划与推理（Non-human reasoning）：其名称“Ineffable”即对应公司七大信念中的一项判断——超学习者获得的知识与技能将深奥到无法被人类语言完整描述。

2. 从 Alpha 系列到完全“零人类数据”的实证谱系
   在 [Sequoia 投资公告](https://www.sequoiacap.com/article/partnering-with-ineffable-intelligence-a-superlearner-for-the-era-of-experience/) 与 [Era of Experience 论文](https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf) 中，支持该路线的核心数据集中在受控可验证环境下的历史里程碑：
   - AlphaGo 到 AlphaGo Zero：在状态空间达 O(10^170)（远超可观测宇宙约 O(10^80) 原子数）的围棋环境中，自我博弈先带来约 800 ELO 的跨代提升；随后 AlphaGo Zero 彻底移除人类棋谱监督预训练，从空白策略通过纯自我博弈将 ELO 评分从约 3,700 推高至 5,000+，并演化出不同于人类棋手的非直觉落子风格。
   - AlphaProof 的形式化数学扩展：先验仅接触约 100,000 条人类数学家积累的形式化证明，随后通过 RL 算法在形式化证明系统中自主生成 100,000,000 条交互证明（放大 1,000 倍），最终在 IMO 竞赛中夺得奖牌。
   - 组织设计约束：David Silver 在 [2026-01-15 公开手记](https://www.ineffable.ai/) 中明确表示，实现该范式需要摆脱渐进式商业产品与短期盈利诉求的窗口期，并接受高失败风险以换取范式突破可能。

3. 面向在线 RL 的硬件与系统基础设施重塑
   在 [2026-05-13 与 NVIDIA 联合发布的技术博客](https://www.ineffable.ai/blog/nvidia-ineffable-intelligence-team-up-to-build-the-future-of-reinforcement-learning-infrastructure) 中，双方指出传统预训练与大规模 RL 在系统瓶颈上存在结构性分化：
   - 算力负载特征：预训练让固定静态的人类文本数据集单向流经计算集群，而 RL 工作负载需要实时生成训练数据，系统必须在紧密闭环内连续执行“动作（act）—观测（observe）—评分（score）—更新（update）”。
   - 系统瓶颈转移：高频在线闭环与非语言多模态环境交互对节点间互联（interconnect）、显存带宽（memory bandwidth）及在线推理服务（serving）施加了远高于传统预训练的耦合压力。
   - 硬件协同路线：双方工程师团队已在 NVIDIA Grace Blackwell 架构启动联合管线研发，并将首批针对即将推出的 NVIDIA Vera Rubin 平台探索适配大规模仿真与经验学习的下一代软硬件协同架构。

4. 英国主权 AI 资本与算力生态位
   根据 [英国 DSIT 官方公告（2026-04-27）](https://www.gov.uk/government/news/uk-backs-company-building-breakthrough-ai-that-can-discover-new-knowledge)，Ineffable Intelligence 是新设立的 Sovereign AI Unit 公开支持的第 8 家英国本土公司，由该基金（Head of Ventures Josephine Kant）与 British Business Bank 联合注入股权资本。科技大臣 Liz Kendall MP 与人工智能部长 Kanishka Narayan MP 在公告中将该笔投资定调为锚定英国（Britain / British AI）本土研发与产业化的标志性项目；同期 Sovereign AI Unit 还向算力基础设施初创公司 Callosum 提供直接股权投资，并向 6 家本土企业（Prima Mente、Cosine、Cursive、Doubleword、Twig Bio、Odyssey）开放包含大规模 GPUs 算力在内的英国国家 AI 研究资源（AIRR）超算网络以支持前沿模型训练与复杂仿真（Sovereign AI 对部分算力受助方保有未来融资优先认购权）。

### 横向对比

![机制横向对比：人类数据预训练 LLM 范式 vs AlphaGo Zero / AlphaProof 过渡范式 vs Ineffable Intelligence](assets/auto_4adf50a7_matrix.svg)

| 维度 | 人类数据预训练 LLM 范式 | AlphaGo Zero / AlphaProof 过渡范式 | Ineffable Intelligence（经验流超学习者） |
| :--- | :--- | :--- | :--- |
| 核心数据源 | 互联网静态人类文本、代码及人类专家标注偏好 | 空白起点或少量先验（约 100,000 条证明）+ 自我博弈交互（100,000,000 条） | 目标实现零人类数据预训练，完全依赖连续环境经验流与仿真交互 |
| 奖励与反馈机制 | 人类偏好打分、静态基准与局部对话回合反馈 | 明确规则胜负（ELO 3,700→5,000+）或形式化证明器校验 | 拟通过环境接地奖励与长远目标函数驱动持续试错 |
| 基础设施瓶颈 | 大规模静态语料吞吐与长序列并行训练 | 自我博弈或形式化证明器交互下的策略迭代算力同步 | 紧耦合在线“动作-观测-评分-更新”闭环下的互联、显存带宽与推理服务（Grace Blackwell / Vera Rubin） |
| 当前实证状态 | 已大规模商用，在数学与科学前沿受限于人类数据存量 | 已在围棋、星际争霸（AlphaStar）、IMO 数学等封闭/形式化域验证 | 刚结束隐身期，未披露自有模型性能、仿真环境构建方式及算力交付规模 |

### 核心观点

- ==观点==：本工作台推断，决定 Ineffable Intelligence 成败的关键工程壁垒集中在两处：其一，能否在开放或物理科学领域复现类似围棋或形式化证明器的“低成本、高保真且奖励可验证的连续交互世界”；其二，Grace Blackwell / Vera Rubin 紧耦合在线采样基础设施能否把单位经验生成成本压低到可规模化区间。在首个非棋类、非形式化基准结果公开前，其商业化与技术路径仍处于高赔率早期押注阶段，且英国官方股权规模（£1M–£10M 量级）与外部市场传闻的十亿美元级估值体量之间的真实股权结构仍待法定工商配股文件进一步核实。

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
