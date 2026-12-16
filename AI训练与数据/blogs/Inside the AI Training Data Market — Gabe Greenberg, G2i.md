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

- 观点：AI 训练数据市场已从低价众包收缩为 Staff 级工程师主导的 RL 环境与行为品味定制，但 GPU 闲置烧钱压力与千人用工合规风险仍令非独家现货数据与按处理时长（AHT）外包并行存续。
- 定义：Latent Space 播客专访 G2i CEO Gabe Greenberg 对前沿实验室数据采购、RL 环境工程、企业原始数据变现的复盘，辅以 G2i SkillsBench 报告与 Rust 多智能体平台 ORC 技术文档。
- 背景与归属：swyx 主持于 AIE Code 现场，G2i 为本集赞助商兼大会联合主办方；财务与自测基准均属供应商自述，须剥离营销增益口径。

## 营收跃升、前沿实验室采购与 RL 环境工程

G2i 从早期远程开发者招聘网络转型为前沿实验室（Frontier Labs）人类数据与强化学习（RL）环境供应商，已通过 SOC 2 Type II 审计并覆盖软件工程、基础设施、产品设计、机器学习与网络安全五大垂直领域。Gabe Greenberg 自报公司在完全无 VC 融资且持续盈利的前提下，营收由去年 \$15M 跃升至今年约 \$100M，明年瞄准再翻三倍。该赛道买家高度集中于 5–6 家前沿实验室，采购决策与传统 Fortune 100 长达 6–12 个月的 RFP 流程截然不同——核心研究员可在 60 秒通话内直接拍板 \$10M 级试点；在 \$10B–\$15B+ 整体市场中，年营收超 \$1B 的头部供应商仅 2–3 家，买家对数据质量、交付确定性与安全合规的优先级远高于 20% 的报价折扣。

供给侧能力门槛几乎每 6 个月剧变一次：从早期低价偏好排序（RLHF），到 2023–2024 年 6,000 人规模的中级零工标注，再收缩至当前小规模 Staff 级资深工程师主导构建复杂 RL 沙盒环境、真实代码仓任务与自动验证器（Verifiers）。任务难度设计须精准卡在领先现役前沿模型数步的窄窗口内——过难退化为不可学习的 Evals，过简单则毫无梯度收益。经济账上，后训练算力已成长为厚重支出层，数据采购预算占实验室总算力开支的比例从 2%–3% 抬升至 4%–6%：

- 现货与独家分工：因大型 GPU 集群闲置烧钱极快，能同时售予 4 家实验室的非独家现货折扣数据仍是走量主流，仅在强差异化细分 IP 环节买断独家。
- 实验室为何不自建千人团队：受限于极高人效组织杠杆、月均 6,000 人候选人筛选中频发的朝鲜远程工程师渗透与合规诉讼风险，以及项目收尾后的裁员公关成本，目前仅有一家顶级实验室建有成熟内建数据基建。
- AHT 定价与验收机制：合同普遍按平均处理时长（AHT，例如 Staff 工程师时薪 \$250 × 单任务 10 小时）计费，交付批次中约 80%–90% 直接通过自动与人工验收，余下 10%–20% 进入多轮返工校准。

## 企业原始数据蓝海、SkillsBench 与 ORC 自测实证

2026 年传统企业内部原始业务数据变现明显升温，化工、美妆等非科技行业已出现百万美元级买单，但有效供给门槛同步抬升至数 TB 级体量与 >10 人协同团队；真正决定溢价的在于打通 Slack、邮件、HubSpot CRM 与 GitHub/Linear 的跨系统实体消歧与时间轴连贯性，而非零散孤立文档。面向未来半年至更长周期，新蓝海集中于机器人与 3D 世界模型（少数可签 6 个月长约）、CAD 与机械工程、Verilog 与模拟芯片设计以及法律金融，同时前沿研究员离职创业催生的 Neo labs 将扩大客户基数，缓解当前需求高度集中于少数头部实验室的单一客户依赖。随着通用编码与公开互联网文本红利耗尽，能够在真实隔离环境中定义可执行验证标准并持续捕获人类专家纠错轨迹的数据团队，正在从外包劳务转向接近研发合伙人的高毛利环节。

辅助实证方面，G2i 于 2026-05 在 20 题精选集（剔除简单题、跨 4 款模型执行 1,820 次运行）测试向代理注入企业私有词汇与规范的技能文档，录得大幅跃升：Claude Opus 4.6 从 37% 升至 89%（+52pp）、Sonnet 4.6 从 37% 升至 79%（+42pp）、GPT-5.4 从 18% 升至 57%（+39pp）、GPT-5.3-codex 从 17% 升至 49%（+32pp），5 道零基线任务最高增幅达 +70pp。其内部基于 Rust 打造的开源/自用多智能体编排平台 ORC（支持单任务 20 智能体并发协同与动态上下文裁剪）自报在 SWE-bench Pro（GPT 5.4 High）录得 +8.6% 增益，复杂任务规范匹配率达 92%（对比 Claude Code 22%）、端到端耗时压至 31 分钟（对比 66 分钟）。两项自测共同指向 G2i 试图从纯人力数据交付向上游软件工具与技能工程延伸的商业意图：通过把企业内部隐性规范沉淀为可检索技能与多代理编排模板，提升既有客户粘性并探索经常性软件收入；不过在头部实验室自研工具链与开源编排框架快速演进的背景下，这类横向工具能否独立形成定价权，仍有待脱离 G2i 自测场景后的第三方公开基准复现与真实企业采购留存检验。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证与边界 |
| --- | --- | --- |
| SWE-bench 背景 | 访谈称系本科生项目且漏洞多 | 本工作台核查：原论文（arXiv:2310.06770）为普林斯顿博士生在 Karthik Narasimhan 指导下完成 |
| G2i 营收增速 | \$15M → ~\$100M → 明年 3× | 本工作台核查：创始人自报且系赞助商，无第三方财务审计 |
| SkillsBench 增幅 | 20 题精选集最高 +52pp | 本工作台核查：全量 84 题原论文（arXiv:2602.12670）人工技能均值仅 +16.2pp，精选去易题放大了增幅 |
| ORC 基准对比 | SWE-bench Pro +8.6%；92% vs 22% | 本工作台推断：全为官方自测口径，未公开任务集与第三方复现 |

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
