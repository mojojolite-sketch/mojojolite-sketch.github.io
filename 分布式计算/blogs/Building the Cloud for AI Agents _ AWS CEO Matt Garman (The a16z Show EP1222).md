---
title: "Building the Cloud for AI Agents | AWS CEO Matt Garman (The a16z Show EP1222)"
type: blog_digest
sector: "分布式计算"
source: "The a16z Show"
published_at: "2026-10-08"
raw_sha256: "50b8fa565bd5131b53b20e5049ba85e8239dced9cd260ba2da4be863305eefc9"
material_version: "digest-material-50b8fa565bd5131b53b20e5049ba85e8239dced9cd260ba2da4be863305eefc9@1"
origin_url: "https://a16z.com/podcast/building-the-cloud-for-ai-agents-aws-ceo-matt-garman/"
trigger_source: "The a16z Show"
trigger_url: "https://a16z.com/podcast/building-the-cloud-for-ai-agents-aws-ceo-matt-garman/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "云厂扩张、CapEx与信贷"
topic_confidence: 0.5227
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-50b8fa565bd5131b"></a>
# Building the Cloud for AI Agents | AWS CEO Matt Garman (The a16z Show EP1222)

2026-10-08 · The a16z Show · 有来源缺口

[本地原件归档](../../../raw/50b8fa565bd5131b53b20e5049ba85e8239dced9cd260ba2da4be863305eefc9) · 固定材料版本 `digest-material-50b8fa565bd5131b53b20e5049ba85e8239dced9cd260ba2da4be863305eefc9@1` · [一手原站](https://a16z.com/podcast/building-the-cloud-for-ai-agents-aws-ceo-matt-garman/)

## 观点

- 观点：==AWS 约 \$220B 资本开支的护城河在于面向 Agent 的瞬时沙箱、限时权限与低尾延迟统一存储==。
- 定义：拆解 AWS 面向代理的云原语重构、瓶颈轮动与初创算力预留。
- 背景与归属：a16z 播客 EP1222（2026-10-08），AWS CEO Matt Garman 访谈。

## 命题界定、主旨定义与操作框架

在面向代理世界 Agentic World（指百万自主代理高频调用云的范式）的 Show EP1222（指 a16z 56 分 18 秒访谈，Raghu Raghuram 对话 Garman）中，Garman 指出传统 Cloud Infrastructure（指人工配网与静态密钥的公有云底座）不适配机器速度，大企业亦卡于信任与流程构成的 Adoption Friction（指企业不敢放权代理的采纳摩擦）。AWS 据此重构四项原语：

- 瞬时供给与限时权限：极简凭据 30 秒开受控沙箱，配 Firecracker 毫秒隔离与瞬时库；淘汰长期 IAM，改为单任务数十秒最小权限切片并自动吊销。
- 统一上下文与压尾延迟：跨 S3 与云库 Aurora（指 AWS 分布式关系数据库）建统一层 AWS Context（指代理跨库检索数据层），严控 P99（指 99% 请求尾部耗时）及 P999 延迟 Latency（指端到端读写响应时延）。

代理常串行调用 20–50 次 → 单步 1% 的 P99 尾延迟在 30 步串联中触发卡顿概率达 26.0%（1-0.99^30） → ==低尾延迟统一底座筑起小型新云难逾越的数据重力壁垒==（边界：无状态推理仍面临裸金属低价竞争）。

## 资本开支轮动与跨月对账

访谈录于三季报前 Earnings Window（指 26Q3 财报前预期窗口）：当时 AWS 年化营收 \$169B–\$170B（+37%），2026 年 CapEx 约 \$220B，瓶颈按季在电力、土建与 HBM 封装轮动；芯片涵盖 NVIDIA GPU、Trainium 与 Graviton，并设初创 Capacity Reservation（指专留给早期初创的算力配额）。对照 26Q3 10-Q 与 11 月访谈，TTM 现金 CapEx 达 \$215.19B（Q3 \$77.26B），年化营收跳至 \$183.94B（+39.3%）并开放 Trainium 外销。

头部买家集中叠加初创外流 → AWS 砸 \$220B 扩产并硬留初创配额 → ==26Q3 年化营收加速至 \$183.94B（+39.3%）==（边界：高折旧下若代理变现滞后将压利润率）。

## 交叉核查与口径边界

- 本工作台核查 26Q3 10-Q：OpenAI（\$138B）与 Anthropic（>=\$110B）占 AWS \$578B 剩余履约义务超 42.9%。
- 本工作台推断：宣示初创配额既防大客户反客为主，亦阻击初创流向 Modal、CoreWeave 或 GCP。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Raghu Raghuram 专访 AWS CEO Matt Garman，探讨智能体取代人类成为云平台核心租户后的架构演进（瞬时数据库、上下文细粒度权限与计算沙箱）。
> — 原文摘录，文字段落 1；证据 `digest-material-50b8fa565bd5131b53b20e5049ba85e8239dced9cd260ba2da4be863305eefc9-excerpt-1@1`

一手材料：

- Building the Cloud for AI Agents | AWS CEO Matt Garman (The a16z Show EP1222) · The a16z Show · [原站](https://a16z.com/podcast/building-the-cloud-for-ai-agents-aws-ceo-matt-garman/) · [主体档案：a16z](../entities/funds/a16z.md) · [本地原件](../../../raw/4e9a2d75b98f355f380510692e920f05c6dfafeed3a7d0fac5ed40541e9bd985)
  材料版本 `digest-material-4e9a2d75b98f355f380510692e920f05c6dfafeed3a7d0fac5ed40541e9bd985@1`；获取方式 `web_search_verified_primary`。
  > - Garman noted AWS was operating at an annualized revenue run rate of approximately \$169-\$170 billion, growing roughly 37% year-over-year. — 原文提取
  > - Amazon's projected 2026 capital expenditure (CapEx) sits around \$220 billion with no signs of slowing down, driven by enterprise AI and agent workloads. — 原文提取

归属与范围：The a16z Show EP1222（2026-10-08，时长 56 分 18 秒）由 a16z 普通合伙人、前 VMware CEO Raghu Raghuram 专访 AWS CEO Matt Garman。与 2026-11-10 Sources 访谈侧重中期选举后州级合规、太空算力否定、每 14 秒装一卡与 Trainium 外销不同，EP1222 发布于 Amazon 26Q3 财报前夕（当时年化营收约 \$169B-\$170B、增速 37% YoY），聚焦云架构原语的技术细节：Agent 取代人类开发者后需要 \<30 秒无信用卡极速开户、Firecracker 微虚拟机沙箱、瞬时数据库、按任务自动过期的时间限制细粒度上下文权限（time-boxed permissions）以及对 P99/P999 尾延迟极其敏感的 AWS Context 数据层；同时拆解了 2026 年约 \$220B 资本开支下电力、土建施工、内存与芯片组件的动态轮动瓶颈，以及 AWS 为初创公司硬性预留 NVIDIA GPU、Trainium 与 Graviton 算力的生态逻辑。受沙箱环境限制未能直拉完整音视频逐字稿，已基于多路检索核验关键事实并交叉关联库内 Sources 访谈及主体档案。

来源缺口：

- `unavailable`：受沙箱环境网络隔离限制，未能直拉 a16z 官网页面及 YouTube 56 分 18 秒全片音频流与完整逐字稿（Transcript）；当前一手存证基于多路 search\_web 交叉核验的 EP1222 关键议题、财务指标与架构原语摘要。 [线索](https://a16z.com/podcast/building-the-cloud-for-ai-agents-aws-ceo-matt-garman/)
- `not_disclosed`：本期播客未披露 AWS 向初创公司预留 NVIDIA GPU、Trainium 与 Graviton 算力配额的具体比例或卡数门槛，亦未公布 AWS Context 面向 S3/Aurora 的 P99/P999 尾延迟 SLA 承诺阈值及时间限制权限（time-boxed permissions）的企业生产渗透率。 [线索](https://a16z.com/podcast/building-the-cloud-for-ai-agents-aws-ceo-matt-garman/)

[返回赛道总览](../赛道总览.md#digest-50b8fa565bd5131b) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
