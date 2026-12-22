---
title: "Arista Networks 2026 Q3 10-Q：营收飙升 58.5% 至 36.6 亿美元与 114 亿采购承诺对账"
type: blog_digest
sector: "分布式计算"
source: "Arista Networks, Inc. (SEC 10-Q)"
published_at: "2026-11-04"
raw_sha256: "2e2bd5a70300d763f4c6aaa59a9fc59980fe8bd3024ecd8d96f2b16bb44418b0"
material_version: "digest-material-2e2bd5a70300d763f4c6aaa59a9fc59980fe8bd3024ecd8d96f2b16bb44418b0@1"
origin_url: "https://www.sec.gov/edgar/browse/?CIK=0001596532"
trigger_source: "Arista Networks, Inc. (SEC 10-Q)"
trigger_url: "https://www.sec.gov/edgar/browse/?CIK=0001596532"
trigger_title: "Arista Networks Q3 2026 Form 10-Q: Revenue $3.66B (+58.5% YoY), Q4 Guide $3.90B–$4.00B & FY27 ~$18.5B Outlook (AI Fabrics ~$7B)"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.8011
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "sec"
stack_claims: [{"layer_id": "interconnect_networking", "pattern_id": "high_radix_ethernet_ib", "system": "Arista ESUN / Etherlink SU-144 与 7800 AI Spine 互联栈", "entity": "Arista Networks", "mechanism": "基于开放以太网 ESUN 标准推出 Etherlink SU-144 将高基数以太网切入 144-1024 颗 XPU 的 Scale-Up 域，并以 7800 AI Spine 结合 SRv6 跨城互联支持最高 100 万颗 XPU Scale-Across。", "metric_or_tradeoff": "递延收入升至 68.4 亿美元且账外采购承诺达 114 亿美元（1 年内 93 亿美元），但若非英伟达 ASIC 改用 UALink 或全光直连将限制 SU-144 渗透。", "source_url": "https://www.sec.gov/edgar/browse/?CIK=0001596532"}]
---

<a id="digest-2e2bd5a70300d763"></a>
# Arista Networks 2026 Q3 10-Q：营收飙升 58.5% 至 36.6 亿美元与 114 亿采购承诺对账

2026-11-04 · Arista Networks, Inc. (SEC 10-Q) · 有来源缺口

[本地原件归档](../../../raw/2e2bd5a70300d763f4c6aaa59a9fc59980fe8bd3024ecd8d96f2b16bb44418b0) · 固定材料版本 `digest-material-2e2bd5a70300d763f4c6aaa59a9fc59980fe8bd3024ecd8d96f2b16bb44418b0@1` · [一手原站](https://www.sec.gov/edgar/browse/?CIK=0001596532)

## 观点

- 观点：==Arista 借开放以太网 AI 互联驱动 Q3 营收激增 58.5% 至 \$3.66B==；但 \$11.4B 采购承诺与 42% 双寡头占比绑定云厂验收。
- 定义：Arista 以 ESUN 与 SRv6 开放以太网切入百万 XPU 集群并重库存锁产能。
- 背景与归属：ARISTA NETWORKS（ANET）2026-11 SEC 8-K EX-99.1 与 Form 10-Q。

## 触发起因与主体业务锚定

2026 年 11 月 3–4 日，云与 AI 网络龙头 Arista Networks（Arista）披露 Third Quarter 2026 Financial Results（Three/Nine Months Ended September 30, 2026，即截至 2026 年 9 月末三及九个月会计期）及 Form 10-Q。受超大规模 AI 集群建设提速推动，Q3 总营收达 \$3,657.6M（约 \$3.66B），同比飙升 58.5%、环比增 20.5%，超出原上限指引约 \$360M，并于 2026 年 9 月获纳入 S&P 100 指数。

| 财务指标（Condensed Income Statements） | 2026 Q3 实绩 | 2025 Q3 对比 | 同比变动 | 2026 Q4 指引 |
| --- | --- | --- | --- | --- |
| 总营收（产品 \$3,190.0M / 服务 \$467.6M） | \$3,657.6M | \$2,308.3M | +58.5%（产品 +66.9%） | \$3.90B–\$4.00B |
| GAAP / Non-GAAP 毛利率 | 63.6% / 64.0% | 64.6% / 65.2% | -1.0 pct / -1.2 pct | — |
| GAAP / Non-GAAP 营业利润率 | 44.9% / 49.1% | 42.4% / 48.6% | +2.5 pct / +0.5 pct | Non-GAAP 48%–49% |
| GAAP / Non-GAAP 净利润 | \$1,560.4M / \$1,530.8M | \$853.0M / \$979.4M | +82.9% / +56.3% | — |
| GAAP / Non-GAAP 摊薄 EPS | \$1.22 / \$1.20 | \$0.67 / \$0.77 | +82.1% / +55.8% | Non-GAAP \$1.26–\$1.30 |

在财务报表（Statements，指利润表、资产负债表与现金流量表）口径下，前三季度累计营收 \$9,402.3M（上年 \$6,517.9M）；现金流方面，经营活动现金流（CASH FLOWS FROM OPERATING ACTIVITIES，指主营业务产生的现金净流入）达 \$3,977.4M（上年 \$3,110.0M），推动期末现金及受限现金录得 NET INCREASE（净增加额）\$324.3M。

## AI 以太网扩张、百亿采购承诺与资产负债表缓冲

技术侧，Arista 联合 AMD、Arm、Broadcom、d-Matrix、Meta、Microsoft 与 Qualcomm 推出基于 ESUN 的液冷 Etherlink SU-144 机柜（单跳 144 颗 XPU、跨柜扩至 1,024 颗），并依托 7800 AI Spine、EOS、SRv6 多平面转发及 Arista AVA（Autonomous Virtual Assist，自动化网络智能体与安全运维栈）支撑最高 100 万颗 XPU 跨数据中心集群，同时携手 Anthropic、Google 与 OpenAI 嵌入 AI 安全测试。

为锁定紧缺芯片与代工产能，Arista 资产负债表与表外义务同步攀升：季末 CURRENT ASSETS（流动资产）达 \$22,132.3M（含现金 \$2,288.1M 与有价 Securities \$12,070.9M，合计 \$14,359.0M），存货增至 \$3,209.8M（2025 年末 \$2,247.1M）；CURRENT LIABILITIES（流动负债）为 \$6,722.0M、总 LIABILITIES（负债）\$8,817.4M、股东 EQUITY（权益）\$16,446.7M，递延收入合计 \$6,839.5M（增 27.3%）。表外不可撤销采购 Commitments（承诺）飙升至 \$11.4B（其中 \$9.3B 预计 12 个月内交货），代工厂保证金由 \$53.0M 增至 \$152.8M。

云厂 AI 互联需求激增 → 前置签下 \$11.4B 刚性采购并扩充 \$3.21B 存货 → ==确保交付放量，但将业绩高度绑定双寡头验收周期==

管理层在 10-Q 风险披露中明确，2025 年前两大客户分别贡献 16% 与 26% 营收（合计 42%）；大单折扣、存储与硅片通胀及关税正压低毛利率，且 AI 以太网新品处于密集验收期，若未通过测试将触发退货与存货减值。

## 交叉核查与口径边界

- 本工作台核查：电话会提及的 FY27 约 \$18.5B 及 AI Fabrics 约 \$7B 属管理层口头展望，未写入 EX-99.1 正式书面指引。
- 本工作台核查：Q3 出现 GAAP EPS（\$1.22）反超 Non-GAAP（\$1.20），源于 Non-GAAP Financial Measures（非通用会计准则财务指标，Measures 即管理层剔除非经常项后的口径）扣除了 \$134.5M 战略投资公允价值收益及 \$40.0M 股权激励税收优惠。
- 本工作台推断：未来 12 个月 \$9.3B 硬性采购义务叠加 42% 客户集中度，一旦头部云厂调整资本开支或验收节奏，盈利弹性与回撤均会被显著放大。

---

## 原文摘录与一手信源存证

> Arista Networks Q3 2026 Form 10-Q: Revenue \$3.66B (+58.5% YoY), Q4 Guide \$3.90B–\$4.00B & FY27 ~\$18.5B Outlook (AI Fabrics ~\$7B)  一手发布主体：Arista Networks, Inc. (SEC
> — 原文摘录，文字段落 1；证据 `digest-material-2e2bd5a70300d763f4c6aaa59a9fc59980fe8bd3024ecd8d96f2b16bb44418b0-excerpt-1@1`

> Networks (NYSE: ANET, SEC CIK 0001596532) 2026Q3 Form 10-Q（2026-11-04 递交）：单季营收创纪录达 \$3.66B（+58.5% YoY），显著高于 \$3.3B 原先指引上限；管理层给出 2026Q4 营收指引 \$3.90B–\$4.00B（中值 \$3.95B），并首次披露 2027 全年营收展望约 \$18.5B（隐含 +38%–40% 年增速），其中超大规模云厂商与 AI
> — 原文摘录，文字段落 2；证据 `digest-material-2e2bd5a70300d763f4c6aaa59a9fc59980fe8bd3024ecd8d96f2b16bb44418b0-excerpt-2@1`

> 营收指引 \$3.90B–\$4.00B（中值 \$3.95B），并首次披露 2027 全年营收展望约 \$18.5B（隐含 +38%–40% 年增速），其中超大规模云厂商与 AI 后端交换网络规模预计达约 \$7B，持续推进 800G/1.6T 高…  【分诊与中枢定位】 【分布式计算】Arista Networks, Inc. (SEC 10-Q)：含指标 \$3.66B, 58.5%,
> — 原文摘录，文字段落 3；证据 `digest-material-2e2bd5a70300d763f4c6aaa59a9fc59980fe8bd3024ecd8d96f2b16bb44418b0-excerpt-3@1`

一手材料：

- Arista Networks, Inc. (NYSE: ANET) Q3 2026 Form 10-Q (2026-11-04) & Form 8-K Ex-99.1 (2026-11-03) Dossier · Arista Networks, Inc. (SEC 10-Q) · [原站](https://www.sec.gov/edgar/browse/?CIK=0001596532) · [主体档案：Arista Networks](../entities/companies/Arista%20Networks.md) · [本地原件](../../../raw/52890f6b3eb42910b87461a30629379850e7fa5c0b53e1e42e3836afcd95ecf0)
  材料版本 `digest-material-52890f6b3eb42910b87461a30629379850e7fa5c0b53e1e42e3836afcd95ecf0@1`；获取方式 `sec_edgar_dossier`。
  > •Delivered total revenues in Q3 2026 of approximately \$3.66 billion, exceeding guidance of \$3.3 billion while growing 58.5%, the highest year-over-year revenue growth since our IPO. — 原文提取
  > proactive vulnerability discovery, building on the company’s track record of low CVEs and no-downtime upgrades. — 原文提取

归属与范围：已用 ANET Q3 2026 Form 10-Q 与 8-K Ex-99.1 一手完整原文替换占位文本：核实 3,657.6M 美元单季营收（+58.5%）、6,839.5M 递延收入、114 亿美元账外采购承诺、16%/26% 大客户集中度及 Etherlink SU-144/7800 AI Spine，并将 FY27 185 亿与 AI Fabrics 70 亿明确区分为电话会口径（gap 已登记）。

来源缺口：

- `not_disclosed`：FY27 全年约 185 亿美元营收展望（+38%–40%）与其中 AI Fabrics 约 70 亿美元口径来自 Q3 2026 业绩电话会管理层发言，Form 10-Q 与 Form 8-K Ex-99.1 书面正文并未收录，尚缺正式财报电话会文字实录（Transcript）一手快照 [线索](https://investors.arista.com/)

[返回赛道总览](../赛道总览.md#digest-2e2bd5a70300d763) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
