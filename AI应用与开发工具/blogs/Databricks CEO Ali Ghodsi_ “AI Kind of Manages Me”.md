---
title: "Databricks CEO Ali Ghodsi: “AI Kind of Manages Me”"
type: blog_digest
sector: "AI应用与开发工具"
source: "a16z (The a16z Show)"
published_at: "2026-12-07"
raw_sha256: "cd30efc8361f53710d6619051f5adff65f35beb2d6c55718d10159623a973be7"
material_version: "digest-material-cd30efc8361f53710d6619051f5adff65f35beb2d6c55718d10159623a973be7@1"
origin_url: "https://a16z.com/podcast/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me/"
trigger_source: "a16z · YouTube频道"
trigger_url: "https://a16z.com/podcast/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.8844
doc_kind: "dialogue"
research_lens: "framework_bio"
origin_domain: "other"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "deterministic_ontology_boundary", "system": "Databricks Genie Ontology & Access Control", "entity": "Databricks", "mechanism": "Genie 将企业财务数据、组织架构汇报线、在研项目与全量会议纪要统一接入本体图谱（ontology），并严格继承既有访问控制权限（谁可见、谁可执行、可向谁披露）。", "metric_or_tradeoff": "覆盖 12,000 名员工决策上下文与每日晨会前自动简报；代价是传统受监管企业因合规留存限制（如全量会议录音）导致扩散周期拉长至 5 至 10 年。", "source_url": "https://a16z.com/podcast/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me/"}]
---

<a id="digest-cd30efc8361f5371"></a>
# Databricks CEO Ali Ghodsi: “AI Kind of Manages Me”

2026-12-07 · a16z (The a16z Show) · 有来源缺口

[本地原件归档](../../../raw/cd30efc8361f53710d6619051f5adff65f35beb2d6c55718d10159623a973be7) · 固定材料版本 `digest-material-cd30efc8361f53710d6619051f5adff65f35beb2d6c55718d10159623a973be7@1` · [一手原站](https://a16z.com/podcast/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me/)

## 观点
- 观点：==企业级智能体落地卡点在组织上下文与权限治理，单纯拔高底座智商难破局==；原生企业与传统巨头明显分化。
- 定义：本文提炼 Databricks CEO Ali Ghodsi（数据与 AI 平台 Databricks 联合创始人兼首席执行官）关于内部智能体治理与企业扩散的访谈要点。
- 背景与归属：出自 The a16z Show 2026 年 12 月 7 日 TomorrowX 峰会访谈（时长 23 分 19 秒），a16z 为其重要股东。

## 命题界定、主旨定义与操作框架
这期题为 AI Kind of Manages Me（“AI 在某种程度上管理着我”，后文简称 Manages Me）的对谈中，CEO Ali Ghodsi（数据湖仓平台 Databricks 掌舵人）抛出了一个反直觉的内部实践：Databricks 已在全公司 12000 名员工（含约 200 名使用日语的日本团队成员）中全面铺开企业级智能体 Genie。

Genie 的价值来自打通财务数据、组织架构、项目进度、会议纪要以及权限控制与网络安全边界（Access Control / Cyber Risk），构建出统一的企业本体论（Ontology）。Ghodsi 坦言，哪怕模型能解开纳维-斯托克斯方程，只要它没进过业务会议室，就无法替管理者做判断。

打通权限隔离与全量会议上下文 → 沉淀可机读的企业本体论 → 智能体替代周会循环，用晨间简报与后台任务反向驱动高管决策。

在管理动作上，Ghodsi 要求高管团队停止微操指令，改提顶层业务问题。一次他向 Genie 提问如何压降攀升的研发算力开支，Genie 自动分析各团队的 Token 消耗曲线并推送 Databricks Smart Router（智能模型路由），据称在目标群体实现了最高 60% 的 Token 成本节省。

## 企业扩散的二八分化与行业绿芽
放眼外部客户，Ghodsi 将企业级 AI 采纳划分为清晰的二八格局：约 20% 成立于近 10 至 15 年的数字原生企业（DNB）推进极快；剩余 80% 传统巨头背着历年并购留下的“百磅背包”——数据孤岛林立、历史合规包袱沉重。他举例称，一家全美前五大银行的 CEO 因合规顾虑断然拒绝录制全部内部会议，这与十多年前抵制上云如出一辙，而数字原生银行已通过分级摘要与留存期限规则完成落地。

目前多数企业仍停留在把聊天机器人当成增强版搜索或辅助写代码阶段，但工程师日常真正写代码的时间只占 20% 至 30%。不过垂直行业已长出实质绿芽：

| 行业领域 | 已落地高价值场景 | 代表案例或技术路径 |
| --- | --- | --- |
| 金融服务 | 监管报送、实时压力测试（CCAR）、财富顾问客户匹配、信用卡反欺诈 | 从离线批处理转向近实时风险监控 |
| 生物医药 | 临床试验加速与基因调控网络建模 | 诺和诺德 GLP-1 试验；默沙东联合 Databricks 打造 TEDDY 基因调控模型 |

## 软件定价重构与 RSI 降温判断
谈及软件与咨询生态，Ghodsi 认为 Salesforce、HubSpot 等高粘性 SaaS 不会轻易消亡，但收费模式将逐步转向面向智能体调用的按量计费；Palantir、Cognition、Factory 与正在苏醒的埃森哲、德勤、凯捷等大型系统集成商（GSI），将在未来 5 至 10 年共同分食企业流程现代化改造红利。

传统巨头背负并购遗留孤岛 → 单靠模型能力无法直接接管流程 → 催生长期系统集成与按量计费重塑窗口。

对于行业热议的递归自我改进（RSI），Ghodsi 给出明显降温判断：尼克·博斯特罗姆在《超级智能》中设想的 RSI 要求模型训练时间与成本呈指数级骤降（如从 1 亿美元依次跌至 5000 万、2500 万、1000 万、500 万美元），但现实恰恰相反——前沿集群越建越大、单次训练成本持续走高。他认为市场高估了短期 RSI，却低估了普通智能体在全经济范围内释放的生产力红利；由于权责归属与法律责任无法外包，人类仍将长期以管理者身份留在回路中。

## 交叉核查与口径边界
- 股东披露与站内导流：本工作台核查发现，a16z（AH Capital Management）披露了合伙人 David George 与持股关系，并指引查阅美国证监会 Form ADV（投资顾问注册披露表，简称 ADV），访谈具备显著股东背书属性。
- 关联推荐边界：页面附带合伙人 Ben Horowitz（本·霍洛维茨）、Seema Amble（西玛·安布尔）、Alex Rampell（亚历克斯·兰佩尔）及嘉宾 Joe Schmidt（乔·施密特，下称 Schmidt）关于 Acquisition Strategy（并购战略）的导流栏，不构成 Databricks 业务声明。
- 数据口径缺口：Smart Router 最高 60% 的 Token 成本节省仅指特定目标群组，未披露样本基数与总账单降幅；本工作台推断，Genie 依赖全员会议录制与统一权限治理，其在强监管大行的复制周期将明显长于数字原生企业。

---

## 原文摘录与一手信源存证

> What happens when AI doesn’t just help employees, but starts helping run the company? Databricks CEO Ali Ghodsi says its AI system now prepares his meetings, analyzes the business, suggests decisions, and, as he puts it, “kind of manages me.”
> — 原文摘录，文字段落 1；证据 `digest-material-cd30efc8361f53710d6619051f5adff65f35beb2d6c55718d10159623a973be7-excerpt-1@2`

> Speaking at the TomorrowX Summit, Ali explains how Databricks is using AI across its 12,000-person organization and why the biggest constraint on enterprise AI isn’t model intelligence, but context.
> — 原文摘录，文字段落 2；证据 `digest-material-cd30efc8361f53710d6619051f5adff65f35beb2d6c55718d10159623a973be7-excerpt-2@2`

一手材料：

- Databricks CEO Ali Ghodsi: “AI Kind of Manages Me” · a16z · YouTube频道 · [原站](https://a16z.com/podcast/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me/) · [主体档案：a16z](../entities/funds/a16z.md) · [本地原件](../../../raw/cd30efc8361f53710d6619051f5adff65f35beb2d6c55718d10159623a973be7)
  材料版本 `digest-material-cd30efc8361f53710d6619051f5adff65f35beb2d6c55718d10159623a973be7@1`；获取方式 `tg_approved_full_text`。
  > What happens when AI doesn’t just help employees, but starts helping run the company? Databricks CEO Ali Ghodsi says its AI system now prepares his meetings, analyzes the business, suggests decisions, and, as he puts it, “kind of manages me.” — 原文提取
  > Speaking at the TomorrowX Summit, Ali explains how Databricks is using AI across its 12,000-person organization and why the biggest constraint on enterprise AI isn’t model intelligence, but context. — 原文提取
- Databricks CEO Ali Ghodsi: “AI Kind of Manages Me” (23m19s Full Audio Transcript) · a16z (The a16z Show) · [原站](https://player.simplecast.com/f81c8b82-c962-475e-97a5-5b03b7cf1167) · [主体档案：a16z](../entities/funds/a16z.md) · [本地原件](../../../raw/446beb2009b21fb07121db41b3ab4fbc3f7b8b13c1074ecc99930d1ea689bc24)
  材料版本 `digest-material-446beb2009b21fb07121db41b3ab4fbc3f7b8b13c1074ecc99930d1ea689bc24@1`；获取方式 `podcast_audio_transcript`。
  > \*\*00:00 — Ali Ghodsi\*\* It kind of manages me, honestly. So I feel like it's this new CEO of Databricks, and I'm just working for it. I think it's going to change how organizations are completely run in the future. — 原文提取
  > \*\*00:25 — Host\*\* What happens when AI becomes part of the management layer of a 12,000-person company? — 原文提取

归属与范围：基于 a16z 官方页面与 Simplecast 23m19s 完整播客逐字稿整理：Ali Ghodsi 披露 Databricks 12,000 人组织内部如何以 Genie 接入组织架构、财务数据、权限控制与全量会议纪要管理日常经营，同时拆解 20% 数字原生企业与 80% 传统企业的 5 至 10 年扩散分化、SaaS 按量计费转型与 RSI 过度炒作论。

来源缺口：

- `not_disclosed`：Ali Ghodsi 披露 Genie Smart Router 在部分工程团队节省高达 60% Token 成本，但未公开具体工程团队样本规模、路由切换的模型组合明细及端到端延迟变化。 [线索](https://a16z.com/podcast/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me/)
- `not_disclosed`：访谈引用 Top-5 全球银行 CEO 对全量会议录音的合规顾虑以及 Novo Nordisk、Merck TEDDY 案例，但未披露 Databricks Genie 独立对外商业化定价、毛利率及企业客户内部部署渗透率分母。 [线索](https://a16z.com/podcast/databricks-ceo-ali-ghodsi-ai-kind-of-manages-me/)

[返回赛道总览](../赛道总览.md#digest-cd30efc8361f5371) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
