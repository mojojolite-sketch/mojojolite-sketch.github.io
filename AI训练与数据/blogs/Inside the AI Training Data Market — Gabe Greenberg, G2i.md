---
title: "Inside the AI Training Data Market — Gabe Greenberg, G2i（AI 训练数据市场内部透视：专访 G2i 创始人 Gabe Greenberg）"
type: blog_digest
sector: "AI训练与数据"
source: "Latent Space"
published_at: "2026-11-27"
raw_sha256: "d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2"
material_version: "digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2@1"
origin_url: "https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i"
trigger_source: "Latent Space"
trigger_url: "https://www.youtube.com/watch?v=lCtMq8jegvo"
trigger_title: "Inside the AI Training Data Market — Gabe Greenberg, G2i"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
topic_confidence: 0.9551
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "youtube"
stack_claims: [{"layer_id": "synthetic_expert_data", "pattern_id": "domain_expert_feedback", "system": "G2i Staff-Level Expert Data & AHT Pipeline", "entity": "G2i", "mechanism": "招募具备 10 年以上生产经验的资深工程师，围绕任务设计、种子数据与自动打分验证器构建领先模型当前能力数步的训练任务，并按平均处理时长 AHT 计费与多轮返工迭代。", "metric_or_tradeoff": "Staff 级工程师时薪约 250 美元，单任务耗时数小时至两周；交付首轮验收率 80% 至 90%，余下 10% 返工迭代，质量优先于 20% 价格折扣。", "source_url": "https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i"}, {"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "ORC (Orchestrator) Multi-Agent Coding Platform", "entity": "G2i", "mechanism": "采用 Rust 构建可自托管的多智能体编排操作系统，通过角色隔离权限、对抗式评审门禁、共享工作记忆与自修剪上下文，并行协调最多 20 个智能体构建生产代码与定制 RL 环境。", "metric_or_tradeoff": "官方自测 SWE-bench Pro（GPT 5.4 High）提升 8.6%，复杂任务对比 Claude Code 语义分 92% 对 22%、耗时 31 分钟对 66 分钟，仍需人类补足约 30% 收尾。", "source_url": "https://orc.ai/"}, {"layer_id": "evaluation_contamination", "pattern_id": "occupational_real_bench", "system": "G2i SkillsBench Data Sample Portfolio", "entity": "G2i", "mechanism": "在容器化多文件真实工程与 DevOps 环境中开展成对评测，对比智能体在无技能文档与加载企业私有分类词汇/故障排查技能文档下的确定性测试套件通过率。", "metric_or_tradeoff": "20 题样本（19 中等 1 困难）共 1,820 次运行，claude-opus-4-6 通过率从 37% 升至 89%（+52pp），零基线任务最高增幅 +70pp。", "source_url": "https://www.g2i.ai/research/ai-skills-augmentation"}]
---

<a id="digest-d26083b8ad32bca2"></a>
# Inside the AI Training Data Market — Gabe Greenberg, G2i（AI 训练数据市场内部透视：专访 G2i 创始人 Gabe Greenberg）

2026-11-27 · Latent Space · 有来源缺口

[本地原件归档](../../../raw/d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2) · 固定材料版本 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2@1` · [一手原站](https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i) · [触发线索（Latent Space）](https://www.youtube.com/watch?v=lCtMq8jegvo)

## 观点
- 观点：AI 训练数据市场已从低价众包转向资深工程师主导的 RL 环境与行为品味定制，同时闲置算力压力与合规成本仍支撑非独家成品数据并行流通。
- 定义：G2i 是从开发者招聘网络转型的前沿实验室数据与 RL 环境供应商，按平均处理时长 AHT 定价并用自研多智能体平台 ORC 提效。
- 背景与归属：Latent Space 播客（swyx 主持）专访 G2i CEO Gabe Greenberg；利益披露：G2i 为本集赞助商兼大会联合主办方。

## 业务转型、营收规模与前沿实验室采购机制

G2i 早期深耕 React 与开源开发者招聘市场，目前招聘业务占比已极小，全面转向为前沿实验室（Frontier Labs）提供人类训练数据、计算机使用（Computer Use）与强化学习环境基建，并向 3D 模型、STEM 与机械工程延伸。据 CEO Gabe Greenberg 在 AIE Code 现场披露，G2i 在无 VC 融资且保持盈利的情况下，去年营收达 \$15M，今年预计约 \$100M，明年有望实现三倍增长。目前直接买家高度集中，主要为 5 至 6 家前沿实验室（类似 50 年前仅服务 IBM 的专供商模式），同时头部两三家之外的新融资实验室也正陆续入场。

G2i 官网资料显示，其工程服务已覆盖软件、基础设施、设计、ML 与安全五大领域，提供 RLHF 管线、SFT 数据集、评测集、RL 环境与种子数据，并通过独立审计的 SOC 2 Type II 安全合规认证，拥有超过 10 年生产系统经验的资深与 Staff 级工程师库。

在采购模式上，前沿实验室与传统企业形成鲜明反差：
- 决策与试点速度：Fortune 50 或 Fortune 100 企业采购周期动辄 6 至 12 个月以上，导致所谓 AI 转型推进缓慢；前沿实验室无传统竞争性 RFP 流程，常以数百万美元作为快速试点预算，单名研究员甚至可在 60 秒内敲定 \$10M 级采购。
- 需求演进与供应商粘性：一年半前实验室追求体量与基准正确率，如今更看重模型行为与品味（如 Opus 展现的精细度）以及外部研究团队带来的缺口分析。在整个 \$10B 至 \$15B 以上的可触达市场中，营收超 \$1B 的头部供应商仅 2 至 3 家，其余均在 \$1B 以下。实验室选供应商类似选理发师，只要交付稳定便很少更换，且数据质量优先级远高于 20% 的价格折扣。
- 供应链与安全红线：即便单个项目仅 500 人参与，招聘漏斗往往涉及 6,000 人，存在朝鲜背景渗透、训练指令外泄或人员跨竞品兼职等风险，极其考验 CISO 与供应链风控能力；但由于可替代的高质量供应商稀缺，出事厂商未必立即出局。

## 专家数据供给、RL 环境工程与 AHT 定价逻辑

训练数据的供给形态每 6 个月便发生剧变。早期 RLHF 阶段依赖 Nigeria 等地的低价标注员做文本偏好排序（催生了模型高频输出 delve 等词的副产品）；2023 至 2024 年演变为单项目动辄 6,000 名中级工程师参与的零工模式；过去一年则收缩为小规模 Staff 级工程师主导的复杂数据集与 RL 环境构建。

RL 环境开发存在大量与传统生产软件相反的反模式，除代码库外还涵盖任务设计、种子数据与可自动打分的验证器（Verifiers）。任务难度需精准卡位：做得太难会退化为评测集（Evals），太简单则毫无训练价值，必须领先当前模型能力数步才能实现高效可训练。G2i 筛选人才强调「智能体化（agentically pilled）」执行速度与 30 分钟内识别 RL 环境系统设计重构的能力，并采用 \$200 至 \$500 推荐奖金及按达标任务付费的实战考核；大量早期项目工程师与工程经理（EMs）随后转正成为全职团队负责人乃至工程副总裁。Gabe 提到，正如 Anthropic 因现有工具不适配而选择自行重建 GitHub，高复杂度工程需求正持续推高人类专家的杠杆。

在商业模式与预算分配上，后训练算力投入已从薄层变为厚层，有时耗费的 FLOPs 甚至超过预训练，数据支出占总算力预算的比例正从 2% 至 3% 升至 4% 至 6%（Gabe 认为从减少算力浪费的角度甚至可论证至 50%）：
- 成品数据与独家溢价：实验室普遍面临 GPU 闲置烧钱的时间约束，无法等待数周定制 1,000 条长程任务，因此购买可同时售予 4 家实验室的现货（off-the-shelf）折扣数据仍是主流；仅在垂直细分的知识产权（IP）领域转向支付溢价买断独家数据。
- 为何不自建千人团队：目前仅有一家实验室拥有高度成熟的内部供应商管理与基建团队，没有任何实验室全面自建数千人标注军团。主要掣肘在于组织杠杆、法律诉讼风险（GPT 降低了个体起诉门槛，月均面对 6,000 人乃至两年扩大 100 倍的用工管理复杂度极高）以及裁员公关成本（部分实验室曾尝试 300 人小团队但最终裁撤，远无法替代 3,000 人规模外部网络）。
- AHT 定价机制：复杂任务可能附带数百条评分细则，耗时从 1 天到 2 周不等，行业按平均处理时长（AHT）计费。以时薪 \$250 的 Staff 级软件工程师耗时 10 小时为例，交付后通常 80% 至 90% 直接验收，剩余 10% 进入多轮返工迭代，形成深度绑定。

## 原始企业数据变现与下一代训练数据蓝海

2026 年的新兴主线是企业原始业务数据交易，例如拥有 50 年历史数据的化工企业，或同时沉淀了 Calendar 与 Klaviyo 数据的美妆公司，已开始出现百万美元级原始数据买单。若一家濒临倒闭的 YC 创业公司希望出售 Slack、邮件等内部数据，市场门槛已较三四个月前大幅抬升：目前买家要求至少数 TB 数据量、团队规模大于 10 人（50 人团队价值远高于 3 人）。

决定原始数据价值的关键在于跨系统一致性与时间跨度。当前计算机使用（Computer Use）模型在跨环境实体消歧上极易出错，例如在 Slack、邮件与 HubSpot 中同时出现拼写相近的 Gabriel Tavera 与 Gabriel Tevera 时，往往到第三个环境就会混淆出错；因此围绕同一项目横跨 GitHub、Linear 与其他协作工具的连贯数据最具溢价。针对录屏变现构想，Gabe 指出计算机使用涉及 PB 级数据与庞大 RL 环境表面积，单靠录屏仅触及表层，目前已有初创企业探索将日常运营数据转化为企业专属智能。

受杰文斯悖论（Jevons paradox）驱动，人类对智能的需求永无止境，即使攻克现有基准也会向火星殖民等更长程难题延伸。Gabe 预计前沿实验室研究员的创业热潮（类似在 LA 街头人人皆有电影剧本）将催生大量新型实验室（Neo labs），未来每家 Fortune 500 企业内部都将涌现专属 Neo labs。面向未来半年及更长周期，需求热点与技术前沿集中在以下方向：
- 机器人与 3D 世界模型：目前正重演早期海量采集周期，仍是少数能签下 6 个月长约的领域（传统代码数据已缩短周期）。
- 非软件工程与物理世界：3D 建模、CAD、建筑设计、机械工程（如齿轮协同）及芯片设计（涵盖可形式化验证的 Verilog 与正在爆发的模拟芯片）是当前模型明显短板与下一波蓝海，法律与金融领域亦留有巨大空间。
- 底层架构挑战：Gabe 旗下控股公司正考察一项挑战现有推理范式的研究项目，目标是将推理成本削减 50% 且数据精度损失控制在 1% 以内。

## 辅助实证：SkillsBench 技能增益与 ORC 多智能体底座

![Inside the AI Training Data Mar…：无技能文档通过率对比](assets/auto_d26083b8_bar.svg)

G2i 同期公开的两份一手技术材料为访谈中的工程方法论提供了量化佐证。

在 2026 年 5 月发布的 SkillsBench 技能增强数据样本报告中，G2i 构建了涵盖 5 大领域（通用 SWE 9 题、DevOps 故障响应与可观测性 5 题、安全合规 3 题、云与 Kubernetes 基建 2 题、SRE/网络 1 题）的 20 题精选集，其中 19 题为中等难度（人类耗时 1 至 4 小时）、1 题为高难度（4 小时以上），刻意排除了模型无需技能即可解决的简单题。跨 4 款前沿模型共执行 1,820 次评分运行后，注入企业内部术语与故障分类词汇的技能文档带来了显著通过率跃升：

| 模型 | 无技能文档通过率 | 加载技能文档通过率 | 平均增益 |
| --- | --- | --- | --- |
| claude-opus-4-6 | 37% | 89% | +52pp |
| claude-sonnet-4-6 | 37% | 79% | +42pp |
| openai/gpt-5.4 | 18% | 57% | +39pp |
| openai/gpt-5.3-codex | 17% | 49% | +32pp |

其中 5 道「零基线」任务在无技能文档时 4 款模型通过率均为 0%，加载技能后最高录得 +70pp（phantom-config-override）与 +64pp（ownership-inference）的绝对增幅，印证了企业私有词汇表与排查范式是通用模型落地的最大缺口。

在内部交付提效工具方面，G2i 基于 Rust 开发了可私有化部署的多智能体编排平台 ORC（Orchestrator），用于支撑自身软件工程工厂、安全审计与数据基建（搭建脚手架后仅需人类补足约 30% 的收尾工作），并已面向企业、军工与油气行业开放。ORC 定位为带有对抗式治理、共享记忆与自修剪上下文（如 99k / 200k 工作集动态裁剪）的编排操作系统，单任务最多可协同 20 个规划、实现、审计与评审智能体。官方披露的基准表现如下：
- SWE-bench Pro 模型增益（基于 GPT 5.4 High）：Orchestrator 录得 +8.6% 提升，高于 Symphony（+2%）、Intent（+0.4%）、Conductor（0%）与 Amp Code（-12.5%）。
- 复杂任务对比 Claude Code：Orchestrator 语义规范匹配分达 92%（Claude Code 为 22%），接口路径覆盖率达 100%（对比 56%），端到端完成耗时 31 分钟（对比 66 分钟）。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| SWE-bench 作者背景 | 访谈称 SWE-bench 是本科生项目且指令漏洞多 | 本工作台核查：原论文（arXiv:2310.06770）由普林斯顿博士生 Carlos Jimenez、John Yang 等在 Karthik Narasimhan 指导下完成，属于博士级研究工作 |
| G2i 营收与增长预测 | 去年 \$15M、今年约 \$100M、明年翻三倍 | 本工作台核查：系创始人播客口述自报，且 G2i 为本集赞助商及 AIE Miami 合作方，缺乏第三方财务审计背书 |
| SkillsBench 技能增益 | G2i 样本集最高录得 +52pp 提升 | 本工作台核查：SkillsBench 全量 84 题原论文（arXiv:2602.12670）人工技能均值仅 +16.2pp；G2i 剔除简单题并精选调查类任务放大了增幅 |
| ORC 基准对比数据 | SWE-bench Pro +8.6%，对比 Claude Code 92% vs 22% | 本工作台推断：均为 ORC 官方自测口径，未公开完整任务集与独立第三方复现报告，生产泛化效果仍待外部检验 |

---

## 原文摘录与一手信源存证

> So you need to make them just hard enough that they're a few steps away from what the model can do today, so they're trainable, and efficiently trainable.
> — 原文摘录，文字段落 1；证据 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2-excerpt-1@3`

> Quality data is now way more important than an, a 20% price savings.
> — 原文摘录，文字段落 2；证据 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2-excerpt-2@3`

一手材料：

- Inside the AI Training Data Market — Gabe Greenberg, G2i (Latent Space Official Transcript) · Latent Space · [原站](https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i) · [主体档案：Latent Space](../entities/companies/Latent%20Space.md) / [主体档案：Latent Space (@LatentSpacePod)](../entities/labs/Latent%20Space%20%28%40LatentSpacePod%29.md) · [本地原件](../../../raw/d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2)
  材料版本 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2@2`；获取方式 `beehiiv_official_transcript`。
  > So you need to make them just hard enough that they're a few steps away from what the model can do today, so they're trainable, and efficiently trainable. — 原文提取
  > Quality data is now way more important than an, a 20% price savings. — 原文提取
- G2i.ai — The engineering layer powering AI training · G2i · [原站](https://www.g2i.ai/) · [主体档案：G2i](../entities/companies/G2i.md) · [本地原件](../../../raw/c0882d650c7a494fbb4104ae69009cdeb0bd1a5bd1213245681f2899ddf68934)
  材料版本 `digest-material-c0882d650c7a494fbb4104ae69009cdeb0bd1a5bd1213245681f2899ddf68934@1`；获取方式 `official_site_snapshot`。
  > G2i.ai Why G2i Solutions Resources Domains For Talent Schedule a Call Menu The engineering layer powering AI training. World-class engineering meets frontier data. — 原文提取
- AI Skills Augmentation: Data Sample Dataset and Findings — G2i · G2i · [原站](https://www.g2i.ai/research/ai-skills-augmentation) · [主体档案：G2i](../entities/companies/G2i.md) · [本地原件](../../../raw/2cc42947500632d269636aaf2da00618d5021b9191e3c605ebb018a865a6a630)
  材料版本 `digest-material-2cc42947500632d269636aaf2da00618d5021b9191e3c605ebb018a865a6a630@1`；获取方式 `official_site_snapshot`。
  > AI Skills Augmentation: Data Sample Dataset and Findings · G2i.ai Why G2i Solutions Resources Domains For Talent Schedule a Call Menu AI Skills Augmentation: Data Sample Dataset and Findings By G2i AI Team • May 2026 / 6 min. — 原文提取
- ORC AI (Orchestrator) — Multi-Agent Coding Platform · ORC (G2i) · [原站](https://orc.ai/) · [主体档案：ORC (Orchestrator)](../entities/companies/ORC%20%28Orchestrator%29.md) · [本地原件](../../../raw/d55860f76fb0c5581875fe353c16cfd3a8a2d0cc720fcbe3d650b37b95856f4c)
  材料版本 `digest-material-d55860f76fb0c5581875fe353c16cfd3a8a2d0cc720fcbe3d650b37b95856f4c@1`；获取方式 `official_site_snapshot`。
  > ORC AI Menu Features Use Cases Benchmarks About Join waitlist O Stop vibing. Start shipping. The multi-agent coding platform for production quality code. — 原文提取

归属与范围：已读取 Latent Space 官方文字稿与 G2i 官网、SkillsBench 20 题评测报告、ORC 平台文档三份辅助原件，并检索核实 SWE-bench 论文作者身份与 SkillsBench 基准原论文口径。

来源缺口：

- `not_disclosed`：G2i 签约的 5 至 6 家前沿实验室具体客户名单、客户集中度及经审计的毛利率明细未在访谈中公开。
- `not_disclosed`：ORC 在 SWE-bench Pro 与复杂任务基准中对比 Claude Code 的完整评测任务集、复现脚本及独立第三方复核报告未公开。 [线索](https://orc.ai/)
- `not_disclosed`：Gabe Greenberg 控股公司拟投资的「推理成本降低 50%、精度损失 1%」研究项目团队与具体技术架构未披露。

[返回赛道总览](../赛道总览.md#digest-d26083b8ad32bca2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
