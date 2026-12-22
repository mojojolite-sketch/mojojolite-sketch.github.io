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

- 观点：==AI 训练数据已从低价众包收缩为 Staff 级工程师主导的 RL 环境与行为品味定制==；但 GPU 闲置烧钱压力与用工合规风险仍令非独家现货数据与按时长外包并行存续。
- 定义：Latent Space 播客在 AI Engineer CODE 现场专访 G2i CEO Gabe Greenberg，结合 SkillsBench 评测报告与 ORC 编排平台文档的综合复盘。
- 背景与归属：swyx 主持，G2i 系本集赞助商兼大会联合主办方；财务增速与自测基准均为供应商自报，须剥离营销增益。

## 命题界定、主旨定义与操作框架

本场访谈录制于旧金山 AI Engineer CODE（简称 CODE，聚焦 AI 工程落地的开发者大会）现场。G2i 创始人 Gabe Greenberg 试图厘清一个高集中度隐形市场的运作规律：当通用公开文本红利耗尽、后训练算力占比持续攀升，前沿实验室究竟在向外部数据供应商采购什么、如何定价以及为何不全面自建团队。

围绕这一命题，G2i 将自身从早期远程开发者招聘网络重塑为通过 SOC 2 Type II 审计的工程数据层，覆盖软件工程、基础设施、产品设计、机器学习与网络安全五大领域，并横向延伸至 STEM（科学、技术、工程与数学四大硬核学科领域的统称）、3D 建模与机械工程。其标志性交付与工程工具链包含三块：

- Custom（面向特定客户需求定制构建的专属）RL 沙盒环境与数据管线：由具备 10 年以上生产经验的 Staff 级工程师设计种子数据、任务规约与自动验证器（Verifiers），并把早期零工外包逐步转化为全职骨干与 EMs（工程经理，负责统筹项目研发进度与团队协作的角色）。
- SKILLS（注入给代理的企业私有词汇、故障分类与操作规范技能文档集合）工程：通过向代理补充企业内部术语与排查规约，填补通用基座懂代码却不懂组织上下文的鸿沟。
- ORC（G2i 内部基于 Rust 打造的开源及自用多智能体编码编排平台，产品名 Orchestrator）：单任务可并发调度多达 20 个专职代理协同，在控制面板中将常驻代理标记为 AVAILABLE（标识代理已就绪并等待协调器派单的在线状态），按协调器、实现者、审计员与 RESEARCHER（专司代码库调研与上下文检索的常驻代理角色）分工执行。

## 前沿实验室采购逻辑、供给门槛与定价机制

Gabe Greenberg 自报公司在无 VC 融资且持续盈利的前提下，营收从去年 \$15M 增至今年预计约 \$100M，明年瞄准再翻三倍。该赛道买家高度集中于 5 至 6 家前沿实验室，整体市场规模约 \$10B 至 \$15B 以上，年营收过 \$1B 的头部供应商仅 2 至 3 家。与传统 Fortune 100 长达 6 至 12 个月的招投标流程截然不同，前沿实验室无正式 RFP，研究员在 60 秒通话内即可拍板数百万至 \$10M 级试点，且对质量、交付确定性与安全合规的看重远超 20% 报价折扣。

- 供给门槛每半年剧变：2023 至 2024 年常见 6,000 人规模的中级工程师零工标注，如今已收缩为小规模 Staff 级专家构建复杂 RL 环境与行为品味（Taste）。任务难度必须卡在领先现役模型数步的窄窗口内，过难会退化为无法提供梯度的 Evals，过易则无训练价值。
- 算力闲置倒逼现货与独家并存：GPU 集群闲置烧钱压力 → 实验室等不及从零定制长周期任务，优先采购可同时售予 4 家实验室的非独家现货折扣数据 → ==后训练数据预算占总算力开支比例由 2%–3% 抬升至 4%–6%==（失效边界：仅在差异化细分 IP 环节买断独家）。
- 外包替代自建的合规账本：单项目 500 人背后对应月均 6,000 人筛选漏斗 → 面临朝鲜远程工程师渗透、机密指令外泄、高频诉讼与项目收尾裁员公关风险 → ==目前仅有一家顶级实验室建有成熟内建数据治理体系，其余普遍依赖外部供应商承担组织杠杆==（失效边界：部分实验室保留约 300 人小规模内建团队）。
- AHT 定价与验收闭环：鉴于长程任务可能附带数百条评分细则、耗时从 1 天到 2 周不等，行业普遍按平均处理时长（AHT，例如 Staff 工程师时薪 \$250 乘以 10 小时）计费；交付批次约 80%–90% 一次通过验收，余下 10%–20% 进入多轮迭代校准。

## 企业原始数据蓝海、SkillsBench 与 ORC 自测实证

2026 年非科技行业传统企业的原始业务数据变现明显升温，已有 50 年历史的化工企业与美妆品牌达成百万美元级数据交易。但买方门槛迅速抬高至数 TB 级体量与超过 10 人协同团队，溢价取决于跨 Slack、邮件、HubSpot CRM 与 GitHub/Linear 的实体消歧与时间轴连贯性。面向下一阶段，新需求集中于机器人与 3D 世界模型（少数可签 6 个月长约）、CAD 与机械工程、Verilog 与模拟芯片设计以及法律金融，同时大厂研究员出走创办的 Neo labs 正在扩充买家基数。

为证明自身向上游工具与技能工程延伸的能力，G2i 披露了两项自测实证。其一是在 SkillsBench（评测代理加载领域技能文档前后表现差异的公开基准，arXiv:2602.12670v1）框架下精选 20 道工程与 DevOps 题（19 道中级、1 道困难，剔除简单题，跨 4 款模型执行 1,820 次运行），结果显示加载技能文档带来显著跃升：

| 评测体系 / 对象 | 无增强基线 / 对比基线 | 增强后 / ORC 表现 | 关键增幅与边界 |
| :--- | :--- | :--- | :--- |
| SkillsBench 精选（Claude Opus 4.6 / Sonnet 4.6） | 37% / 37% | 89% / 79% | +52pp / +42pp；5 道零基线任务最高 +70pp |
| SkillsBench 精选（GPT-5.4 / GPT-5.3-codex） | 18% / 17% | 57% / 49% | +39pp / +32pp；集中在故障排查与枚举词汇分类 |
| ORC SWE-bench Pro（GPT 5.4 High） | Symphony +2% / Amp Code -12.5% | Orchestrator +8.6% | 同底模增益对比，属官方自测口径 |
| ORC 复杂任务规范对比（vs Claude Code） | 规范匹配 22% / 路径覆盖 56% / 66 分钟 | 92% / 100% / 31 分钟 | 引入动态上下文裁剪与多代理对抗审校 |

- 私有上下文鸿沟 → 经 SKILLS 注入枚举故障词汇与内部规范，并借 ORC 多代理对抗治理与上下文自裁剪 → ==精选任务通过率最高跃升 +52pp，复杂任务端到端耗时由 66 分钟压至 31 分钟==（失效边界：两项测试均为供应商自选样本，脱离自测场景的泛化定价权待检验）。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| :--- | :--- | :--- |
| SWE-bench 背景 | 访谈称系本科生项目且漏洞多 | 本工作台核查：原论文（arXiv:2310.06770）为普林斯顿博士生在 Karthik Narasimhan 指导下完成 |
| G2i 营收增速 | \$15M 升至约 \$100M、明年 3 倍 | 本工作台核查：创始人自报且系赞助商，无第三方财务审计 |
| SkillsBench 增幅 | 20 题精选集最高 +52pp | 本工作台核查：原论文全量 84 题人工技能均值仅 +16.2pp，剔除简单题放大了增幅 |
| ORC 基准对比 | SWE-bench Pro +8.6%；92% 对比 22% | 本工作台推断：均为官方自测口径，未公开任务集与第三方复现 |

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
