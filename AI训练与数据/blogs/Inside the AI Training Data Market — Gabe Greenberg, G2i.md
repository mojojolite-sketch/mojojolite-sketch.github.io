---
title: "Inside the AI Training Data Market — Gabe Greenberg, G2i"
type: blog_digest
sector: "AI训练与数据"
source: "Latent Space · G2i"
published_at: "2026-11-27"
raw_sha256: "d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2"
material_version: "digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2@1"
origin_url: "https://www.youtube.com/watch?v=lCtMq8jegvo"
trigger_source: "Latent Space"
trigger_url: "https://www.youtube.com/watch?v=lCtMq8jegvo"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
topic_confidence: 0.9551
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "youtube"
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "G2i RL Environments & ORC Scaffolding", "entity": "G2i", "mechanism": "由 10+ 年经验 Staff 级工程师基于真实业务仓库构建含 UI/API 对等环境、Seed Data、任务及上百条 Rubrics 的可验证 RL 环境，并用 Rust 编排平台 ORC 承担约 70% 脚手架生成（人类补足剩余 30%），将任务难度精确卡在当前前沿模型能力前沿外几步。", "metric_or_tradeoff": "按平均处理时间（AHT）计价（Staff 工程师约 USD 250/小时、长程任务可耗时数小时至两周）；高难度任务若过难即退化为无法提供梯度信号的 Eval，且内部脚手架提效仍受限于 30% 人工收尾与 6,000 人漏斗的 CISO/供应链安全审查。", "source_url": "https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i"}, {"layer_id": "synthetic_expert_data", "pattern_id": "domain_expert_feedback", "system": "Dual-Track Off-the-Shelf vs Exclusive Licensing", "entity": "G2i", "mechanism": "针对前沿实验室算力闲置（Idle GPUs）导致的紧迫时间约束，数据供应商将高质量编码/Computer Use 任务以非独占现货（Off-the-shelf，可同时卖给 4 家实验室换取折价）或高溢价独占定制（Exclusive + Gap Analysis）双轨模式交付。", "metric_or_tradeoff": "实验室将后训练数据预算从算力支出的 2%–3% 提升至 4%–6%（访谈主张极限可至 50%），采购决策快至数百万美元试点无需漫长 RFP（对比 Fortune 100 企业 6–12 个月采购周期）；非独占模式压低单家成本但削弱头部 1–2 家之外实验室的差异化壁垒。", "source_url": "https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i"}]
---

<a id="digest-d26083b8ad32bca2"></a>
# Inside the AI Training Data Market — Gabe Greenberg, G2i

2026-11-27 · Latent Space · G2i · 有来源缺口

[本地原件归档](../../../raw/d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2) · 固定材料版本 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2@1` · [一手原站](https://www.youtube.com/watch?v=lCtMq8jegvo)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- G2i 是什么（核心定义）：面向前沿 AI 实验室的后训练数据与可验证强化学习环境（RL Environments）供应商，由具备 10+ 年经验的 Staff 级软件、基础设施与安全工程师构建含真实仓库、Seed Data 与数百条自动化 Rubrics/Verifiers 的长程工程任务，并配内部 Rust 多 Agent 编排脚手架 ORC 承担约 70% 搭建工作。
- 背景归属与商业模式：由原 React/前端严选工程师招聘社区演化而来，定位无 VC 自举盈利，通过非独占现货折价（同一数据集可售予多达 4 家实验室）与高溢价独占定制双轨交付，按平均处理时间（AHT，Staff 级约 \$250/小时）计价；G2i 同时是 AI Engineer CODE 2026 联合主办方及本集 Latent Space 赞助方。
- 核心实证与验证边界：已核实 G2i 官网通过 AICPA SOC 2 Type II 审计且公开发布 20 项 SkillsBench 任务（4 个前沿模型 1,820 次评分，加载 Skill 后最高 +52pp，属剔除波动题后的筛选子集）及 ORC 对比数据（未公开评测样本量与复现脚本）；创始人自报 2025 年 \$15M→\$100M 营收与来年三倍预期均未附审计财报，且未区分含专家分成总流水（Gross Billing）与净收入。

> 口径与利益披露：本集为 Latent Space（Shawn Wang / swyx 主持）于 AI Engineer CODE 2026 现场录制的 32:22 专访；需先标注利益关联——[G2i 官网](https://www.g2i.ai/)不仅为大会联合主办方，亦直接赞助了本集节目。访谈中涉及的 \$15M→\$100M 营收跃迁、客户数与未来三倍增长预期均为创始人单方面未审计陈述，已于下文与官方资料交叉核验。

<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_d26083b8_fig1.webp)
![原站原图](assets/auto_web_d26083b8_fig2.webp)
![原站原图](assets/auto_web_d26083b8_fig3.webp)
![原站原图](assets/auto_web_d26083b8_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、业务切口与核心机制

1. 从「6,000 人众包标注」转向「Staff 级工程师 + 可验证 RL 环境」：Gabe Greenberg 指出，2023–2024 年早期 RLHF 项目动辄招募 6,000 名中级工程师（或发展中国家低薪众包）做偏好了然的文本二选一（导致模型高频输出 delve 等模板词）；2025–2026 年前沿实验室采购对象已切换为具备 10+ 年经验的 Staff 级软件/基础设施/安全工程师，交付物不再是静态问答，而是包含真实种子数据（Seed Data）、工作环境与数百条自动化评分细则（Rubrics）及验证器（Verifiers）的强化学习环境（RL Environments）。
2. 任务难度边界与生产代码反模式：==好的训练任务必须精确落在当前模型能力前沿之外的数步之内——过易则无训练增益，过难则直接退化为仅能打分的 Eval（评测集）而非可高效训练的梯度信号==。同时 RL 环境构建存在与生产软件工程截然不同的反模式（Anti-patterns），G2i 在面试中要求候选人在 30 分钟内现场重构系统设计以识别生产习惯与 RL 环境隔离需求，并通过内部 Rust 多 Agent 编排平台 [ORC](https://orc.ai/) 完成约 70% 脚手架生成，人类工程师负责最后 30% 精调与验收，替代早期仅靠录屏观察 Agentic 编程的筛选法；推荐入库奖金为 \$200–\$500。
3. 买方结构、采购速度与双轨授权：前沿实验室买方高度集中（目前仅 5–6 家，头部 2–3 家主导，新近大额融资实验室正快速跟进），与 Fortune 50/100 传统企业动辄 6–12 个月（甚至 12+ 个月）的公开招标（RFP）完全相反，实验室研究员可在 60 秒内拍板数百万美元甚至 \$10M 级别的试点预算。==决定采购模式的底层约束并非价格，而是闲置 GPU 算力的机会成本（Idle GPUs）==：数据预算正从总算力支出的 2%–3% 抬升至 4%–6%（Greenberg 认为理性上限可达 50%），实验室往往选择「先买现货（Off-the-shelf）」快速喂饱集群，同一套数据集可被多达 4 家竞争实验室以折价购买；仅当涉及特定能力短板分析（Gap Analysis）与模型品位（Taste，如 Opus 的风格精炼）时，才支付高溢价签署独占协议。即便出现 20% 报价折让，实验室也不再单纯追求低价，质量权重远高于价格差异。
4. AHT 定价与企业原始数据买卖：由于长程编码任务跨度从 1 天到 2 周不等（含上百条 Rubrics），按「单条任务 = 1 Unit」计价极不公平，行业实际锚定平均处理时间（AHT）核算（如按 Staff 工程师 \$250/小时 × 10+ 小时耗时，客户验收常按 80%–90% 通过与 10% 定向迭代循环推进）。对于企业原始数据（Raw Data）变现，早期几乎任何数据都能卖出百万美元合同，但近期门槛已抬高至数 TB 体量与 10+ 人团队规模，且真正稀缺的是跨 Slack、Email、GitHub、Linear、HubSpot、Calendar 与 Klaviyo 等多系统的跨端一致性轨迹（防止如 Gabriel Tavera 与 Gabriel Tevera 这类跨环境实体混淆引发 Computer Use 失败）。

### 二、核心数据核查、口径纠偏与工程边界

1. 自报财务增长与无 VC 口径（⚠️ 存疑/待审计）：Greenberg 称 G2i 2025 年营收 \$15M、2026 年预计约 \$100M（同比近 6.7 倍），无 VC 融资且盈利，并预期明年可轻松再翻三倍；同时称行业内年收超 \$10 亿的供应商仅 2–3 家，其余均在 \$10 亿以下（G2i 与 Handshake、另外约 5 家同业均从人才市场切入）。✅ 本工作台核查确认 [G2i 官网](https://www.g2i.ai/) 无外部风险投资背书页且定位完全吻合 Staff 级工程师与安全合规交付（通过 AICPA SOC 2 Type II 审计）；⚠️ 但 \$15M→\$100M 与三倍预期未提供任何财务报表或净收入/毛利率拆分，无法判断 \$100M 属 Gross Billing（含专家时薪分成总流水）还是 Net Revenue。
2. SkillsBench 与 SWE-bench 缺陷核查（✅ 有公开样本支撑 / ⚠️ 基准口径需防幸存者偏差）：Greenberg 在访谈中批评曾作为行业标杆一年以上的 SWE-bench 及 SWE-bench Pro 早期由本科生项目演化而来、指令存在明显漏洞（部分 Prompt 甚至泄露了修复路径）。✅ 经查阅 Show notes 所附 [G2i SkillsBench 研究页](https://www.g2i.ai/research/ai-skills-augmentation)（2026-05），G2i 已交付 20 项工程与 DevOps 任务（含 9 项通用 SWE、5 项事故响应、3 项安全合规、2 项基建、1 项 SRE/网络，19 项中等 1–4 小时 + 1 项困难 4+ 小时），在 4 个前沿模型上跑通 1,820 次评分，加载 Skill 文档后最高录得 +52pp 性能提升；⚠️ 但本工作台推断，该样本明确剔除了简单题与测试波动题，属于「筛选后可稳定复现增益」的展示子集，不宜直接外推为全量真实工程任务的平均提升幅度。
3. ORC 平台与供应链安全边界（⚠️ 官方对比需独立验证）：G2i 披露 ORC 采用 Rust 编写、支持任意环境私有化托管并附带 SDK，主打多 Agent 协作、对抗治理（Adversarial Governance）与智能体间通信（类似 React 的强观点框架）。✅ [ORC 官网](https://orc.ai/) 公开了多模型调度与上下文自动蒸馏界面及与 Claude Code 的对比数据（SWE-bench Pro 相对 GPT 5.4 High 提升 +8.6%，高于 Symphony +2%、Intent +0.4%、Conductor 0% 与 Amp Code -12.5%；复杂任务规格匹配率 92% vs 22%、端到端耗时 31 分钟 vs 66 分钟）；⚠️ 但官网未公开评测样本量与复现脚本。更关键的工程约束在于供应链安全：即使正式项目仅用 500 名核心工程师，招聘漏斗仍需触达约 6,000 人，面临渗透（如 North Korea 身份伪造）、指令泄露及同一工程师在竞争实验室间串单的风险——实验室之所以不自建 3,000 人全职数据团队（仅一家极成熟实验室建有完备的内部供应商管理与研发协同基础设施，其余尝试自建 300 人小团队后多因管理开销与法律诉讼风险裁撤），核心考量即隔离雇佣法律责任与繁重的人员管理杠杆（Leverage）。
4. 2026–2027 年需求外溢方向：Greenberg 预测软件工程之外的下一个爆发点为机器人（Robotics，高通量数据采集重演早期放量）、3D 世界模型（已重现早期 3–6 个月短周期试点合约）、Computer Use（PB 级长程轨迹仍偏慢）以及非软件类工程——特别是 CAD、机械工程（Mechanical Engineering）、芯片设计（Verilog 形式化验证与模拟芯片 Analog Chips）以及法律/金融长程工作流；同时透露其 Holdco 正在看「推理算力砍半（50%）而精度仅损失 1%」的架构革新研究。✅ 本工作台核查认为，物理工程与 CAD/芯片领域天然具备确定性仿真器（如物理引擎、EDA/Verilog 编译器），比纯主观文本更易落地自动化 Verifier，逻辑自洽；⚠️ 但其所称「50% 推理降本仅损 1%」尚停留在未具名早期投资意向阶段，缺乏任何论文或实测基准。

### 三、赛道横向对比（G2i vs Handshake AI / Mercor / Scale AI）

| 对比维度 | G2i | Handshake AI | Mercor | 早期众包大厂（Scale AI 等早期模式） |
| --- | --- | --- | --- | --- |
| 历史底座与供给端 | React/前端严选工程师招聘社区 → Staff 级工程专家（\$250/小时口径） | 高校 STEM/PhD 招聘网络 → 博士级学科与投行/律所专家 | 全球 AI 面试与人才撮合平台 → 跨软件/科研/金融专家网络 | 大规模外包与中低薪标注员（6,000 人级项目） |
| 核心交付形态 | RL 环境、SkillsBench、Seed Data、AHT 计价长程工程任务 + 自研 ORC 脚手架 | 模拟生产世界（Project Falcon 等）、VIALS/ATLAS-Finance 评测集、Gandalf 评分器 | OpenWorldEngineer（OWE-Bench，4–18 小时连续任务）、并购 Deeptune/Sepal AI 补齐沙盒 | 静态 RLHF 二选一偏好标注与早期基建 |
| 商业模式与资本属性 | 无 VC 自举盈利（自报 \$15M→~\$100M），双轨出售（非独占现货折价 vs 独占定制） | 公开提及约一年达成 \$1B 年化总流水（未披露净收入与毛利） | 高估值 VC 驱动（Series D 领投 + 外延并购 RL 沙盒） | 重人力规模与大客户长单绑定 |
| 本工作台核心定位判断 | 聚焦「工程味」极重的软件/DevOps/CAD 验证器与内部 Agent 脚手架降本 | 聚焦多学科 PhD 密度与非工程专业模拟世界（金融/医疗/法律） | 借资本并购补全沙盒执行层并输出长程工程基准（OWE-Bench） | 在前沿编程与品位（Taste）赛道已被高阶专家模式替代 |

==本工作台推断：前沿实验室后训练数据的核心壁垒已从「人海吞吐量」迁移为「高质量 Staff 级供给筛选 × 内部 Agent 脚手架（ORC 70% 自动生成）× 跨实验室安全合规隔离」的综合杠杆；而 G2i 将同一底层工程能力既卖给实验室（B2B2Lab 数据）、又包装为 ORC 卖给政企与军工，形成双边复用，但也将面临非独占数据同质化与客户内部团队成熟的双向挤压。==

### 核心观点
- ==观点==：前沿实验室在后训练阶段对外部数据供应商的持续依赖，短期内（未来 12–18 个月）不会因实验室「自建团队」而终结，原因在于隔离 6,000 人级招聘漏斗的合规/诉讼风险与应对闲置 GPU 算力紧迫性；但供应商超额利润将迅速向能以内部 Agent 脚手架（如 ORC）压缩人工 AHT 耗时、且切入 CAD/芯片/物理仿真等硬验证领域的少数头部集中，纯静态现货数据将加速通缩。

---

## 原文摘录与一手信源存证

> A frontier lab can pay more for training data it gets to keep exclusive, or take a discount on data another lab can buy too.
> — 原文摘录，文字段落 1；证据 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2-excerpt-1@2`

> We also get into what the labs are buying. A good training task should sit just ahead of what a model can do today.
> — 原文摘录，文字段落 2；证据 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2-excerpt-2@2`

> builds AI training data and reinforcement learning environments with senior engineers.
> — 原文摘录，文字段落 3；证据 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2-excerpt-3@2`

一手材料：

- Inside the AI Training Data Market — Gabe Greenberg, G2i (Latent Space Official Transcript) · Latent Space · [原站](https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i) · [主体档案：Latent Space](../entities/labs/Latent%20Space.md) · [本地原件](../../../raw/d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2)
  材料版本 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2@2`；获取方式 `beehiiv_official_transcript`。
  > A frontier lab can pay more for training data it gets to keep exclusive, or take a discount on data another lab can buy too. — 原文提取
  > We also get into what the labs are buying. A good training task should sit just ahead of what a model can do today. — 原文提取
- G2i.ai — The engineering layer powering AI training · G2i · [原站](https://www.g2i.ai/) · [主体档案：G2i](../entities/companies/G2i.md) · [本地原件](../../../raw/c0882d650c7a494fbb4104ae69009cdeb0bd1a5bd1213245681f2899ddf68934)
  材料版本 `digest-material-c0882d650c7a494fbb4104ae69009cdeb0bd1a5bd1213245681f2899ddf68934@1`；获取方式 `official_site_snapshot`。
  > G2i.ai Why G2i Solutions Resources Domains For Talent Schedule a Call Menu The engineering layer powering AI training. World-class engineering meets frontier data. — 原文提取
- AI Skills Augmentation: Data Sample Dataset and Findings — G2i · G2i · [原站](https://www.g2i.ai/research/ai-skills-augmentation) · [主体档案：G2i](../entities/companies/G2i.md) · [本地原件](../../../raw/2cc42947500632d269636aaf2da00618d5021b9191e3c605ebb018a865a6a630)
  材料版本 `digest-material-2cc42947500632d269636aaf2da00618d5021b9191e3c605ebb018a865a6a630@1`；获取方式 `official_site_snapshot`。
  > AI Skills Augmentation: Data Sample Dataset and Findings · G2i.ai Why G2i Solutions Resources Domains For Talent Schedule a Call Menu AI Skills Augmentation: Data Sample Dataset and Findings By G2i AI Team • May 2026 / 6 min. — 原文提取
- ORC AI (Orchestrator) — Multi-Agent Coding Platform · ORC (G2i) · [原站](https://orc.ai/) · [主体档案：ORC (Orchestrator)](../entities/companies/ORC%20%28Orchestrator%29.md) · [本地原件](../../../raw/d55860f76fb0c5581875fe353c16cfd3a8a2d0cc720fcbe3d650b37b95856f4c)
  材料版本 `digest-material-d55860f76fb0c5581875fe353c16cfd3a8a2d0cc720fcbe3d650b37b95856f4c@1`；获取方式 `official_site_snapshot`。
  > ORC AI Menu Features Use Cases Benchmarks About Join waitlist O Stop vibing. Start shipping. The multi-agent coding platform for production quality code. — 原文提取

归属与范围：已从 Latent Space 官方 Beehiiv 页面取回 32:22 完整文字逐字稿（2026-11-27），并交叉核验 G2i 官网（g2i.ai）、SkillsBench 样本研究报告（ai-skills-augmentation）及 ORC 官网（orc.ai）；同时保留自报营收未经审计与基准未开源明细的缺口记录。

来源缺口：

- `not_disclosed`：G2i 创始人自报 2025 年营收 USD 15M、2026 年预计约 USD 100M 且无 VC 融资并保持盈利，但未披露毛利率、工程师分成比例、前 5–6 家实验室客户的收入集中度及已签合同在手余额（Backlog），属未经独立审计的单方面口径。 [线索](https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i)
- `not_disclosed`：ORC 官网披露 SWE-bench Pro（GPT 5.4 High）实现 +8.6% 增益，以及复杂任务对比 Claude Code 的 92% vs 22% 规格匹配率与 31 分钟 vs 66 分钟耗时，但未公开具体题集切片、运行方差与独立第三方复现日志；且 G2i 同时为 AI Engineer CODE 2026 联合主办方与本集赞助商。 [线索](https://orc.ai/)
- `unavailable`：YouTube 原网页（lCtMq8jegvo）因反爬校验未直接返回字幕，本工作台已通过 Latent Space 官方 Beehiiv 页取回全部 32:22 逐字稿；视频 23:50 画面演示及 Show notes 中的两段 LinkedIn 演示视频未在本批次逐帧提取。 [线索](https://www.youtube.com/watch?v=lCtMq8jegvo)
- `unverified_claim`：实体关系入库跳过 (Gabe Greenberg --founded--\> G2i)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）

[返回赛道总览](../赛道总览.md#digest-d26083b8ad32bca2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
