---
title: "How AI Agents are Transforming Healthcare | Dhruv Parthasarathy, Commure"
type: blog_digest
sector: "AI应用与开发工具"
source: "Latent Space"
published_at: "2026-12-30"
raw_sha256: "794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a"
material_version: "digest-material-794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a@1"
origin_url: "https://latent.space/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure/"
trigger_source: "Latent Space · YouTube频道"
trigger_url: "https://latent.space/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure/"
user_comments: ""
status: "processed"
primary_topic: "其他/独立议题"
secondary_topics: ["企业交付、评测与FDE治理", "垂直与工业物理工作流"]
topic_confidence: 0.376
doc_kind: "dialogue"
research_lens: "company_deal"
---

<a id="digest-794114712a25d9d2"></a>
# How AI Agents are Transforming Healthcare | Dhruv Parthasarathy, Commure

2026-12-30 · Latent Space · 已整理

[本地原件归档](../../../raw/794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a) · 固定材料版本 `digest-material-794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a@1` · [一手原站](https://latent.space/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure/)

## 观点
- 观点：==美国医疗账单摩擦将独立诊所占比从 60% 压至 42%，单点 AI 病历工具窗口已关闭，赢家须以全流程平台直面 Epic==。
- 定义：Commure（2023 年 10 月与 Athelas 合并，估值 \$6B；2026 年 5 月 \$7B 估值融 \$70M）提供 AI 原生医疗运营与收入周期平台。
- 背景与归属：Latent Space（Basil Chatha 访谈 Commure 联创兼 CTO Dhruv Parthasarathy，87 分钟完整逐字稿，立场偏供应商）。

## 美国医疗第三方付款错位制造「不对称战争」，独立诊所 12 年缩水 18 个百分点

美国医疗异于餐饮等直付交易，接受服务者与付费方分离。诊所在问诊前须核验保险有效性、确认子保单覆盖与预先授权（prior authorization，保险方事前审批），并在患者离店前收清自付额（copay、共同保险或免赔额）。一旦患者离店，账单追讨难度骤升（逾期欠款转交催收机构通常只能折价回收极小比例）。

付款端博弈直接侵蚀诊所现金流。即便运营良好的诊所，首轮理赔通过率（first pass rate）仍仅 80%–90%，余下 15%–20% 遭拒赔；合同约定支付 \$20 的项目可能实际只打款 \$15，缺口须由诊所自行核对、申诉乃至诉诸仲裁。Dhruv 将此称作「不对称战争」：保险方拒赔的边际成本远低于诊所人工追讨成本，大型诊所每月普遍走本地仲裁强制回款。

行政负荷叠加医院买断导流，改写了美国执业结构：

- 独立执业医生占比从 2012 年的 60% 降至 2024 年的 42%，余量转向医院自有与私募股权收购。
- 医院主要靠肿瘤、心脏手术与膝关节手术等高客单价科室盈利，收购基层诊所意在堵住「漏出」（leakage）→ 目标让患者每花 \$100 医疗费有 \$99 留在院内体系（锁定院内转诊链）。
- 定价锚定 CMS（联邦医疗保险与医疗补助服务中心）发布的 Medicare 费率表，商保常按 1.1x–1.3x 锚定报价；Stanford 等大系统凭品牌议价力抬高倍数，小诊所缺乏筹码。
- 公私付费边界实际高度流动：Medicare Advantage 由政府向商保拨款托底管理，Medicaid 亦常由 Molina 等私营机构分销执行。
- 高免赔额计划（high-deductible plans）在近 5–10 年普及，商保借此把定价压力传导给患者，推动手术流向门诊手术中心（ASC，规避医院高额设施费）。
- 通胀调整后医生收入基本持平（仍属美国前 1% 群体），医疗总支出膨胀主因落在行政与楼宇成本；约 50% 个人破产与医疗债务相关。

## 单点 AI 病历助手窗口关闭，全链条运营与计费平台成为新战场

Athelas 约十年前借卷积神经网络切入居家血细胞计数（CBC 面板），用自动化显微镜替代人工病理涂片与流式细胞仪（flow cytometer）获得 FDA 批准，服务化疗后粒细胞缺乏症与部分精神科用药需实时监测的患者。替诊所代办远程监测报销（RPM）时，团队发现美国医疗缺乏可靠的「完成服务到稳定收款」交易基建，继而自建计费平台、文档工具与 EHR（电子病历系统）。

2023 年 10 月 Athelas 与 General Catalyst（GC）孵化的 Commure 合并（双方营收与人数相近，Commure 约大 20%，均属等量级合并）。Athelas 强在 200 名医生以下独立/中型诊所，Commure 服务 HCA、Jefferson Health 等大型医院系统。Dhruv 复盘合并四条教训：尽早拍板战略与产品取舍（减少悬念损耗）、先在对方组织建立互信、迅速拿下双方共同战果、果断且透明地完成冗余岗位调整。

AI 病历记录（ambient scribe）是最早爆发的采购周期，同时已率先见顶：

- 早期痛点极清晰，省下的每一分钟均属医疗系统最昂贵的医生工时 → 但 Epic 等主流 EHR 已内置同类功能，单点创业窗口彻底关闭。
- 平台竞争涵盖诊前至到账全链条：
  - 诊前获客与排期：AI 语音接线（替代离岸菲律宾客服，解决医生排班规则与 Medicare 并发限制）及传真转诊分诊（谁先回电谁赢下患者）。
  - 资格核验与事前收费：仅 UnitedHealthcare 即有数千种（文中另一处称 5,000 种）子保单变体；若误收未覆盖患者，诊所几乎白做工。部分诊所亦因赔付过低拒收 Medicaid。
  - 诊前摘要与诊中文档：汇聚往期病历、化验与通话生成简报，诊中录音直出合规病历（既作诊疗真源，更作向保险方证明收费合法性的凭据）。
  - 编码与理赔对账：将病历转为 CPT 编码（高复杂度问诊费率可达中复杂度约 1.5x，须医生签字确认）；经清算所（clearinghouse）路由提交，面对主/次/三级多保险协调、15–60 天长尾反馈、EOB/ERA 电子汇款单核对与银行流水匹配，逐笔裁定属合同核减（contractual adjustment）、核销还是继续申诉。
- 医院下一轮采购周期已由外部顾问推动转向 AI 呼叫中心、转诊管理与 AI 原生收入周期（RCM），再往后回归 EHR 平台本体与患者留存增长工具。

## 代理对代理博弈压制电话外呼，首轮清洁提交比事后追讨更值钱

Commure 披露当前 AI Agent 在账单端已承担主力工作量：

- 约 70% 的保险申诉信（appeals）由 Agent 撰写并发送。
- 约 90% 的保险门户（payer portals）理赔进度查询与状态判定由 Agent 自动完成。
- 电话外呼存在双重约束：部分保险合同明确禁止机器人致电（若被捕获可取消合作协议），接听端亦多为远离决策权的离岸外包客服 → 仅靠语音 Agent 难以撼动拒赔结果。

Dhruv 对「全自动打电话」保持克制，给出两项关键判断。其一，保险方同步部署 AI 接听与审核 Agent，双方演变为均势军备竞赛，未配备 Agent 的中小诊所反而面临回款恶化。其二，理赔如同新车落地即贬值，拖延越久回收概率越低 → 首轮提交时把编码与医学必要性材料做对（clean claim）的收益高于事后反复追讨。

对大型医疗系统账单团队的影响落在产能释放：过去医院扩张受限于招聘稀缺专业账单员（billers），现在现有团队可支撑更多门诊量并降低总计费支出，部分人员转向导诊、患者留存与本地需求拓展（如与周边最大雇主政府实验室签合作折扣、维护医生转诊网络与 Google Maps 评价）。

## GC 斥资 \$515M 收购医院示范落地，但寄生 Epic 的工具终将直面正面竞争

针对投资方 General Catalyst 收购俄亥俄州 Summa Health（标题所示 \$515M 交易），Dhruv 反驳将其称作「实验室」——重症救治容错率极低，GC 此举属重资产示范押注（类比 Anthropic 在内部重度使用自家模型写代码并公开 10x 提效数据），借此打破传统学术医疗中心规避风险的采购惯性。

目前 Summa 全量 AI 病历与部分编码由 Commure 支撑，管理层大多沿用原团队以维持社区信任。Summa 底层仍运行 Epic，集成摩擦与内部跨部门推动依旧存在，优势主要在于领导层愿意更快试水。

长期看，依赖 Epic 生态的创业公司注定与 Epic 正面碰撞。Epic 聚焦学术医疗中心与大型医院，已将外挂 AI 平台视为直接威胁；Dhruv 强调仍有约 50% 市场停留在老旧 EHR 上，Commure 目标在未来数年承接这批替换需求，走一体化系统路线（其自比为医疗界 Apple）。

## AI 放大工程团队「错误方向速度」，前线部署工程师成为制度性刚需

Dhruv 引用 Elon Musk 的「向量管理模型」解释 AI 对研发组织的影响：管理者职责是让所有人的向量同向，AI 把每根向量拉长 → 方向一旦选错，团队跑偏更快、错误决策代价陡增。

- 研发前置投入转向产品设计与技术方案评审；AI 使原型构建压缩至 1 天内，旧式粗制 MVP 阶段可大幅缩短，项目押注把握度提升。
- 岗位边界刻意模糊化：前端工程师横跨设计系统与后端开发，组织偏好具备通才视野的构建者。
- 前线部署工程师（FDE）已运行至少 3 年，职责是将医院 CEO 模糊的「用 AI 提效」指令转化为具体工作流落地。Dhruv 呼应 Decagon CEO Jesse 观点：防止沦为外包咨询的关键，在于挑选像创始人一样思考、能把单客户定制方案抽象回平台通用模块的人才。参照云计算与大数据周期的 Palantir（自建类 Retool 应用平台与数据仓库解决买了 Snowflake/Databricks 却无产出的落差），每逢范式转换均需要 FDE 弥合技术与行业鸿沟。

---

## 原文摘录与一手信源存证

> Commure’s AI agents now write and send 70% of insurance appeals. And when an agent calls an insurance company, the voice on the other end might be another AI agent.
> — 原文摘录，文字段落 1；证据 `digest-material-794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a-excerpt-1@1`

> Almost ten years ago, Dhruv helped start Athelas. The team built an FDA-cleared device that lets patients check their blood counts at home. Then they offered to help doctors bill for it.
> — 原文摘录，文字段落 2；证据 `digest-material-794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a-excerpt-2@1`

> A few things caught us off guard. An insurer can agree in writing to pay a doctor \$20, pay \$15, and leave it up to the doctor to notice the missing \$5.
> — 原文摘录，文字段落 3；证据 `digest-material-794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a-excerpt-3@1`

一手材料：

- How AI Agents are Transforming Healthcare | Dhruv Parthasarathy, Commure · Latent Space · YouTube频道 · [原站](https://latent.space/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure/) · [主体档案：Latent Space (@LatentSpacePod)](../entities/labs/Latent%20Space%20%28%40LatentSpacePod%29.md) · [本地原件](../../../raw/794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a)
  材料版本 `digest-material-794114712a25d9d2c4657acf552a1e2dbc77deb54f99893c5bb7fa45ba84f93a@1`；获取方式 `tg_approved_podcast_transcript`。
  > Commure’s AI agents now write and send 70% of insurance appeals. And when an agent calls an insurance company, the voice on the other end might be another AI agent. — 原文提取
  > Almost ten years ago, Dhruv helped start Athelas. The team built an FDA-cleared device that lets patients check their blood counts at home. Then they offered to help doctors bill for it. — 原文提取

归属与范围：已获取并读完全部 120,533 字官方逐字稿，按 Narrative V5 完整保留医疗账单博弈、合并复盘、Summa Health 与工程组织演变。

[返回赛道总览](../赛道总览.md#digest-794114712a25d9d2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
