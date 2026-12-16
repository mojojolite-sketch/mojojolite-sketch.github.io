---
title: "Fusion Fund 三层网络方法论与 SpaceX 2026Q3 算力扩表实证拆解"
type: blog_digest
sector: "分布式计算"
source: "Fusion Fund (Lu Zhang) 行研报告与专访"
published_at: "2026-11-09"
raw_sha256: "2d8b7e14fbce1dd8962b07f9b4cd38d4b744756cd73fb4e816e880a989930d2c"
material_version: "digest-material-2d8b7e14fbce1dd8962b07f9b4cd38d4b744756cd73fb4e816e880a989930d2c@1"
origin_url: "https://www.fusionfund.com/insights"
trigger_source: "腾讯科技"
trigger_url: "https://mp.weixin.qq.com/s/RZZT2Jk0SFuApuoEsMXBjA"
trigger_title: "对话SpaceX投资人张璐：马斯克的5000亿美元增长目标，靠什么支撑？"
user_comments: "fusion fund好强，他们有啥文章披露他们的方法论和逻辑框架？"
status: "processed_with_gaps"
primary_topic: "轨道算力与商业航天"
topic_confidence: 0.7787
doc_kind: "dialogue"
research_lens: "framework_bio"
origin_domain: "other"
stack_claims: [{"layer_id": "capex_orbital_frontier", "pattern_id": "neocloud_rpo_take_or_pay", "system": "SpaceX 地面 AI 算力与 Google Cloud 桥接租约", "entity": "SpaceX", "mechanism": "整合xAI与Cursor后建立地面Super Intelligence分部，向Google Cloud长租约11万张NVIDIA GPU作为Gemini Enterprise过渡算力，以星链现金流支撑重GPU资本开支。", "metric_or_tradeoff": "26Q3 Google租约月付9.2亿美元(年化110.4亿美元)，但单季GPU CapEx高达164.4亿美元且分部营业利润仅4.31亿美元。", "source_url": "https://mp.weixin.qq.com/s/RZZT2Jk0SFuApuoEsMXBjA"}]
---

<a id="digest-2d8b7e14fbce1dd8"></a>
# Fusion Fund 三层网络方法论与 SpaceX 2026Q3 算力扩表实证拆解

2026-11-09 · Fusion Fund (Lu Zhang) 行研报告与专访 · 有来源缺口

[本地原件归档](../../../raw/2d8b7e14fbce1dd8962b07f9b4cd38d4b744756cd73fb4e816e880a989930d2c) · 固定材料版本 `digest-material-2d8b7e14fbce1dd8962b07f9b4cd38d4b744756cd73fb4e816e880a989930d2c@1` · [一手原站](https://www.fusionfund.com/insights) · [触发线索（腾讯科技）](https://mp.weixin.qq.com/s/RZZT2Jk0SFuApuoEsMXBjA)

> [!IMPORTANT]
> 用户关注点（TG）：fusion fund好强，他们有啥文章披露他们的方法论和逻辑框架？

## 观点

- 观点：Fusion Fund 依托 45–60+ 位 Fortune 500 CTO 网络前置验证技术采购，而 SpaceX 上市后 2026Q3 营收虽增 161% 至 \$145.75 亿，实为星链 45.1% 高毛利反哺单季 \$164.40 亿地面 GPU 资本开支，2027 年 \$5,000 亿营收目标尚缺积压合同与轨道散热验证。
- 定义：深科技风投 Fusion Fund（张璐创立）的 Tri-Network 投资体系，结合其早期参投项目 SpaceX（NASDAQ: SPCX）合并 xAI/Cursor 后的 2026Q3 财报与远期增长边界核查。
- 背景与归属：综合 Fusion Fund 官网与 Insights 摘要、SpaceX 2026Q3 Form 10-Q（2026-10-20）、第 33 届巴伦投资峰会（2026-11-06）及 Seraphim Q3 2026 航天报告核验；GP 与创始人谈话均具募资及远期叙事激励。

## Fusion Fund 三层网络与退出核验

1. 基金规模与三层网络：Fusion Fund 创立于 2015 年，截至 2025–2026 年 AUM 超 \$500M（投资美加约 90 家公司），2025 年 3 月完成 \$190M Fund IV（机构 LP 占 >70%）。基金由张璐与前 HP 全球 CTO Shane Wall 搭建三层架构：CXO Network（45–60+ 位 Global 1000 CTO/CIO，将企业 PoC 至签约由 12–18 个月缩至 3–6 个月）、Expert Network（大厂 AI/基建负责人评估推理 TCO 与落地摩擦）与 Distinguished Scholar Network（锁定斯坦福、MIT 等高校分拆源头）。四份季度报告覆盖金融受控自治代理、药企下游运营 AI（战略优先 60%–70% 但运营渗透 <10%）、光互连/模拟存内计算及因果物理世界模型。
2. 近期退出记录：2025–2026 年代表退出包括 Voyage AI（2025-02 约 \$220M 售予 MongoDB）、Lepton AI（售予 NVIDIA 整合为 DGX Cloud Lepton）及 Nexusflow 核心团队并入 NVIDIA；2017 年于 Series H（轮次约 \$350M、估值约 \$21B）切入 SpaceX。

## SpaceX 2026Q3 财报拆解与 5,000 亿美元叙事边界

SpaceX 于 2026-06-12 以 \$135/股赴纳斯达克上市（基础募资约 \$75B、初估约 \$1.75T），上市前并入 xAI 并于 8 月收购 Cursor；11 月初股价自高点 \$225–\$230 回落并一度跌破发行价至 \$123.62。

| SpaceX 2026Q3 分部 | 单季营收与占比 | 同比增速 | 营业利润与利润率 | 资产与业务支撑 |
| :--- | :--- | :--- | :--- | :--- |
| Super Intelligence（xAI + Cursor） | \$7.560B（51.9%） | +830% | \$431M（5.7%） | 含 Cursor \$608M 及 Google 每月 \$920M 租约；单季吞噬 \$16.440B CapEx |
| Connectivity（Starlink） | \$5.248B（36.0%） | +69% | \$2.367B（45.1%） | 超 10,000 颗在轨卫星、1,360 万用户；\$17B 收购 EchoStar 频谱 |
| Space（发射与航天器） | \$1.767B（12.1%） | 未单列 | 未单列 | Starship Flight 14 部署 26 颗 Starlink V3 卫星 |

单季合并营收 \$14.575B（年化 \$58.3B）、GAAP 净利 \$4.404B，但总 CapEx 高达 \$19.593B（83.9% 投向地面 GPU）。Google 2026-10 至 2029-06 年化 \$11.04B 算力租约（约 11 万张 NVIDIA GPU）为当前最明确第三方现金流锚点。同期 Seraphim 数据显示 Q3 2026 全球私募航天融资 \$20.8B，但 Blue Origin 单笔独占 \$10.0B。

## 交叉核查与口径边界

- 本工作台核查：Fusion Fund 完整版 40–50 页季度报告仅向 LP/CXO 定向分发，其 2017 年 SpaceX SPV 出资额、费率及解禁后留存比例未公开；马斯克在巴伦峰会提出 2027 年 12 月年化营收破 \$500B（需 14 个月较 \$58.3B 放大 8.5 倍）及 2027Q3 发射轨道超算属个人推演，无在手 Backlog 或空间辐射散热验证。
- 本工作台推断：SpaceX 短期估值锚仍取决于 Google 租约之外的新增第三方算力长约与星链现金流覆盖能力，而非轨道算力远期故事。

---

## 原文摘录与一手信源存证

> 【编者按】本系列聚焦全球商业航天产业的新一轮变革。本期为该系列02期，对话Fusion Fund 创始合伙人、SpaceX投资人张璐，从长期投资视角解读SpaceX股价波动背后的估值逻辑与商业化前景。
> — 原文摘录，文字段落 1；证据 `digest-material-2d8b7e14fbce1dd8962b07f9b4cd38d4b744756cd73fb4e816e880a989930d2c-excerpt-1@1`

> 美国当地时间11月5日，美国三大股指集体重挫。纳斯达克综合指数暴跌5.52%，标普500指数下跌4.36%，道琼斯工业平均指数下跌超过1800点，创下2025年4月以来最剧烈的单日跌幅之一。
> — 原文摘录，文字段落 2；证据 `digest-material-2d8b7e14fbce1dd8962b07f9b4cd38d4b744756cd73fb4e816e880a989930d2c-excerpt-2@1`

一手材料：

- Fusion Fund Investment Methodology, CXO Network & Industry Reports Dossier (Fund IV, AI in Finance, Pharma AI, Next-Gen Compute & World Models) · Fusion Fund (Lu Zhang & Shane Wall) / Official Website & SEC/Financial Filings Cross-Check · [原站](https://www.fusionfund.com/insights) · [主体档案：SpaceX](../entities/companies/SpaceX.md) / [主体档案：Fusion Fund](../entities/funds/Fusion%20Fund.md) / [主体档案：Seraphim Space](../entities/funds/Seraphim%20Space.md) · [本地原件](../../../raw/b9e56f29ae1490bff04c75c132fa62db8c61e61f3654396eb3ff5c17a1491146)
  材料版本 `digest-material-b9e56f29ae1490bff04c75c132fa62db8c61e61f3654396eb3ff5c17a1491146@1`；获取方式 `primary_source_dossier_compilation`。
  > # Primary Source Dossier: Fusion Fund (Lu Zhang) Investment Methodology, Industry Reports & SpaceX Q3 2026 / IPO Fact-Check Compiled: 2026-11-09 Target Article ID: 2d8b7e14fbce1dd8962b07f9b4cd38d4b744756cd73fb4e816e880a989930d2c Title: 《对话SpaceX投资人张璐：马斯克的5000亿美元增长目标，靠什么支撑？ — 原文提取
  > 4. Verified Portfolio & Recent Strategic M&A Exits (2025–2026) - Voyage AI (Enterprise RAG embedding & reranking models, founded by Stanford Prof. — 原文提取

归属与范围：完成腾讯科技专访《对话SpaceX投资人张璐：马斯克的5000亿美元增长目标，靠什么支撑？》的一手事实复核（/r）与 Fusion Fund 投资方法论及公开研究框架深挖（/w）：（1）系统梳理 Fusion Fund（Fund I–IV 总 AUM \>5 亿美元）的「三网合一（CXO Network 45+ 财富 500 强 CTO + Expert Network + Distinguished Scholar Network）+ 季度 40–50 页行研」漏斗、三大支柱（Enterprise AI / 工业与太空深科技 / 不赌单分子临床的工程化医疗 AI）、五条筛选铁律（20/80 商业化法则、TCO 四维算账、提前半步时机验证、一代移民科学家网络、\$200M–\$1B 战略并购与 IPO 双轨退出）及 10 份代表性公开报告/访谈清单；（2）交叉核实 SpaceX 2026 年 6 月 12 日 IPO（\$135/股）与 2026Q3 Form 10-Q 财报，指出专访隐去的关键结构事实——26Q3 营收 145.75 亿美元中 51.9%（75.60 亿美元）来自合并 xAI 与 Cursor 后的地面 AI 分部 Super Intelligence（含 Google Cloud 每月 9.2 亿美元租用 11 万张 GPU 合同），星链贡献 52.48 亿美元营收与 23.67 亿美元营业利润，而单季资本开支高达 195.93 亿美元；（3）勘误专访第 258 行并购归属偏差（Voyage AI 系被 MongoDB 以 2.2 亿美元收购，而非英伟达或苹果）。

来源缺口：

- `not_disclosed`：Fusion Fund 内部每季度向 LP 与 CXO 网络定向分发的 40–50 页完整版行业研究报告 PDF 原件（官網 Insights 门户仅公开精简版图文摘要与核心框架结论），以及其 2017 年参与 SpaceX H 轮/SPV 投资的具体出资额、底层 SPV 费率结构与 2026 年 SpaceX 上市解禁后的实际持仓留存比例均未对外公开披露。
- `unavailable`：马斯克在 2026 年 11 月 6 日第 33 届巴伦投资大会上提出的「SpaceX 2027 年 12 月年化营收突破 5000 亿美元（隐含较 2026Q3 年化 583 亿美元在 14 个月内暴增 8.5 倍）」及「2027Q3 发射与英伟达联合设计的太空超级计算机星座」属于个人远期乐观推演，尚无在手合同积压（Backlog）或热辐射/在轨维护工程验证支撑。

[返回赛道总览](../赛道总览.md#digest-2d8b7e14fbce1dd8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
