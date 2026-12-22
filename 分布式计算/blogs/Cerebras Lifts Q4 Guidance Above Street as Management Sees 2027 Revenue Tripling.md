---
title: "Cerebras Lifts Q4 Guidance Above Street as Management Sees 2027 Revenue Tripling"
type: blog_digest
sector: "分布式计算"
source: "Cerebras Systems 26Q3 Form 8-K / 10-Q"
published_at: "2026-11-27"
raw_sha256: "95c5b1f8b236c0cbbd7cd4e188078967bf7cd6793e76709ae22da9b0a0fc0e7d"
material_version: "digest-material-95c5b1f8b236c0cbbd7cd4e188078967bf7cd6793e76709ae22da9b0a0fc0e7d@1"
origin_url: "https://www.sec.gov/Archives/edgar/data/2021728/000162828026073366/cbrsannouncesfinancialresu.htm"
trigger_source: "BigGo Finance"
trigger_url: "https://finance.biggo.com/news/c3c671ba-5f70-4758-83b8-08daae1c3226"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "云厂扩张、CapEx与信贷"
secondary_topics: ["芯片、算子与光互连"]
topic_confidence: 0.4563
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "sec"
stack_claims: [{"layer_id": "silicon_memory_arch", "pattern_id": "wafer_sram_near_memory", "system": "Cerebras CS-4 / CS-5 (WSE-5) 晶圆级片上 SRAM 引擎", "entity": "Cerebras Systems Inc.", "mechanism": "通过全晶圆片上 SRAM 存储权重并结合生产级异构分离推理（Disaggregated Inference），消除 HBM 访存带宽墙以提升单兆瓦吞吐与单用户解码速率。", "metric_or_tradeoff": "异构分离推理将单兆瓦输出提升至多 5 倍；CS-4 提速至 30 倍，WSE-5 已入系统测试（CS-5 拟 2027 初夏发布，10,000 tokens/s）；权证摊销压低 GAAP 毛利率至 20.0%。", "source_url": "https://www.sec.gov/Archives/edgar/data/2021728/000162828026073366/cbrsannouncesfinancialresu.htm"}]
---

<a id="digest-95c5b1f8b236c0cb"></a>
# Cerebras Lifts Q4 Guidance Above Street as Management Sees 2027 Revenue Tripling

2026-11-27 · Cerebras Systems 26Q3 Form 8-K / 10-Q · 有来源缺口

[本地原件归档](../../../raw/95c5b1f8b236c0cbbd7cd4e188078967bf7cd6793e76709ae22da9b0a0fc0e7d) · 固定材料版本 `digest-material-95c5b1f8b236c0cbbd7cd4e188078967bf7cd6793e76709ae22da9b0a0fc0e7d@1` · [一手原站](https://www.sec.gov/Archives/edgar/data/2021728/000162828026073366/cbrsannouncesfinancialresu.htm) · [触发线索（BigGo Finance）](https://finance.biggo.com/news/c3c671ba-5f70-4758-83b8-08daae1c3226)

## 观点

- 观点：==Cerebras Systems 2026Q3 法定 GAAP 营收 2.108 亿美元（+55% YoY）、毛利率 20.0%、营利率== -106.3%；剔除客户权证摊销与机房代付后 Core 营收 2.309 亿美元（+70% YoY）、毛利率 41.0%、营利率 -14.3%；期末 RPO 261 亿美元，但背负 85 亿美元未开始机房租赁。
- 定义：解析 Cerebras（NASDAQ: CBRS）2026Q3 Form 8-K 与 Form 10-Q 会计口径差异、Q4 指引（3.10–3.30 亿美元）及 700 MW 海外基建绑定结构。
- 背景与归属：Cerebras 2026-11-12 SEC 法定披露（CIK 0002021728，2026-05 IPO 净募 62.33 亿美元）；管理层偏重 Non-GAAP Core 指标与 2027 翻三倍前景。

## GAAP 与 Core Non-GAAP 会计剪刀差及 Q4 指引核查

解读 Cerebras 2026Q3 财报的首要前提，是拆解其法定 GAAP（Generally Accepted Accounting Principles，美国通用会计准则下的法定财务报表口径）与管理层主推的 Core Non-GAAP（剔除非现金激励、客户认股权证冲减及代付过账收入后的核心经营口径）之间高达 21.0 个百分点的毛利率剪刀差。公司 2026Q3 账面 GAAP 营收为 \$210.81M（同比 +55%），GAAP 毛利率仅 20.0%，GAAP 营业利润率深陷 -106.3%（营业亏损 \$224.15M）。但在 Core 口径下，管理层加回了 \$36.42M 客户权证摊销（指公司向大客户授予认股权证换取订单时，按会计准则须在合同期内分期冲减账面营收的非现金项目），同时扣除了 \$16.36M 机房代付收入（指帮客户代垫数据中心基础设施与电力的零毛利过账收入），由此得出 Core 总营收 \$230.87M（同比 +70%）、Core 毛利率 41.0%、Core 营业利润率 -14.3%（营业亏损 \$33.11M）。

| 财务科目（单位：百万美元 / %） | 2026Q3 GAAP | 2026Q3 Core (Non-GAAP) | 2025Q3 GAAP / Core | 2026 前 9 月 Core | 2026Q4 / 全年 Core 指引 | 调节项与口径核查 |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| 总营收 (Total Revenue) | \$210.81M（+55% YoY） | \$230.87M（+70% YoY） | \$135.71M | \$632.09M（GAAP \$584.32M） | Q4: \$310M–\$330M；全年: \$940M–\$960M（中值 \$950M） | Q3 加回客户权证摊销 \$36.42M，扣除机房代付收入 \$16.36M（9M26 权证摊销 \$82.74M、代付 \$34.97M） |
| 硬件收入 (Hardware) | \$68.88M | \$85.96M | \$96.79M | \$279.66M（GAAP \$233.59M） | — | 硬件同比收缩，Q3 权证摊销冲减硬件收入 \$17.08M；核心增量已转向云端算力 |
| 云及其他服务 (Cloud & Services) | \$141.93M（+265% YoY） | \$144.91M（+272% YoY） | \$38.92M | \$352.43M（GAAP \$350.73M） | — | 云业务占 Q3 Core 总营收 63%（精准 62.8%）；扣除代付 \$16.36M 后加回权证摊销 \$19.35M |
| 综合毛利率 (Gross Margin) | 20.0% | 41.0% | 40.6% / 40.7% | 42.5%（GAAP 26.3%） | Q4: 47%–49%；全年: 42%–44% | GAAP 与 Core 毛利率剪刀差 21.0 pp；硬件 GAAP/Core 11.0%/31.0%，云服务 24.3%/46.9% |
| 营业利润率 (Operating Margin) | -106.3%（-\$224.15M） | -14.3%（-\$33.11M） | -19.5% / -11.1% | -11.1%（GAAP -122.6%） | Q4: -1% 至 1%；全年: -10% 至 -8% | 差额主因 Q3 股权激励 SBC \$155.11M（9M26 \$541.71M）及权证摊销 \$36.42M；9M Core Adj. EBITDA \$2.11M |

从业务结构演进看，Cerebras 正加速从一次性硬件卖机转向云端推理算力订阅：Q3 硬件 Core 收入 \$85.96M 较去年同期的 \$96.79M 收缩，而云及其他服务 Core 收入同比激增 272% 至 \$144.91M，占 Q3 Core 总营收比重升至 62.8%（管理层口径 63%），且云服务 Core 毛利率达 46.9%，显著高于硬件的 31.0%。营业利润层面的巨额 GAAP 亏损主要由两项非现金科目造成：Q3 股权激励费用（SBC，Stock-Based Compensation，向员工授予股票期权或限制性股票产生的非现金薪酬费用）高达 \$155.11M（2026 前 9 个月累计 \$541.71M），叠加 \$36.42M 权证摊销；剔除后，2026 前 9 个月 Core Adj. EBITDA（剔除利息、税项、折旧摊销及非经常项后的核心经营现金流近似指标）已转正至 \$2.11M。指引方面，管理层给出 2026Q4 Core 营收 \$310M–\$330M、毛利率 47%–49%、营业利润率 -1% 至 1%，对应全年 Core 营收 \$940M–\$960M（中值 \$950M），意味着单季有望在 Core 口径下触及盈亏平衡线。

## OpenAI MRA、AWS 权证与超大规模云厂绑定

营收高增速背后是高度集中的大客户绑定与“以权证换长期锁单”的资本结构。Form 10-Q Note 3 显示，2026Q3 前两大客户合计占公司营收 72%，其中 Customer B 贡献约 34.3%（对应 OpenAI）。2025 年 12 月签署的 OpenAI 主关系协议（MRA，Master Relationship Agreement，约定多年期产能采购与融资安排的框架总协议）包含三层深度捆绑：第一，OpenAI 承诺采购 750 MW 推理算力（3–4 年期，可展期至最长 5 年），并拥有在 2030 年底前分批增购至多 1.25 GW 的期权（总上限达 2.0 GW）；第二，OpenAI 于 2026 年 1 月向 Cerebras 提供约 10 亿美元有担保营运资金贷款（Working Capital Loan，期末账面负债合计 8.291 亿美元、对应受限现金 4.440 亿美元专款用于基建交付）；第三，授予 OpenAI Class N 普通股认股权证（2026 年 7 月已净行权获发 1,003.35 万股，行权价 0.00001 美元/股）。截至 2026-09-30，公司资产负债表上累计确认的客户权证资产达 10.92 亿美元（流动 1.402 亿 + 非流动 9.518 亿），将在至 2031 年 10 月期间持续冲减未来账面营收。

在云厂并行生态上，Form 10-Q Note 12 明确披露 Amazon.com NV Investment Holdings LLC 持有至多 269.67 万股（2,696,678 股）Class N 认股权证（行权价 100.00 美元/股，授予日 Black-Scholes 公允价值 185.38 美元/股），其中 26.97 万股即刻归属，余下 242.70 万股随业务里程碑分批归属。同时，8-K 书面披露 Oracle Cloud Infrastructure（OCI）将于 2027 年上线 Cerebras 极速推理，并宣布与一家前三大超大规模云厂签署重磅云协议（书面未具名，电话会与外部报道指明为 Microsoft 于 2026 年 10 月签约、2027Q1 起贡献收入）；高管称 Q3 高速推理销售管道（pipeline）环比扩张逾 10 倍，新签 Bilt Neighborhood OS 平台（覆盖 800 万消费者与 5 万家商户），并已上线 AWS Marketplace、Microsoft Marketplace、IBM watsonx 与 Hugging Face 等多云渠道。

## 700 MW 海外产能布局、85 亿美元未开始租赁与 CS-4 / CS-5 工程壁垒

技术产品线上，Cerebras 于 2026 年 8 月发布 CS-4（Supernova 2026，管理层称最高提速 30 倍）并成为 Moonshot AI 2.8 万亿参数模型 Kimi K3.1 零日首发伙伴（实测达 2,000 tokens/s）；Hot Chips 2026 预览的 CS-5 目标于 2027 年初夏落地、设计单用户速度达 10,000 tokens/s，核心处理器 Wafer Scale Engine 5（WSE-5，晶圆级超大单芯片处理器）已流片回片、完成点亮并进入系统测试（从流片到系统测试不足 5 个月）。公司强调其是业界首个实现生产级「异构分离推理（Disaggregated Inference）」的方案，声称单兆瓦输出 token 较传统 GPU 集群提升至多 5 倍；代工引入 Flex 与 Sanmina 扩产，预期 2026 年末制造产能较年初放大逾 10 倍。

基建与资产负债表维度存在显著重资产约束：公司已签约锁定至 2027 年底交付的 700 MW 数据中心容量，逾 75% 布局于美国之外（包括加拿大——期末净物业设备达 2.104 亿美元，以及芬兰 Mikkeli、挪威与法国），以规避美国本土并网阻力。期末现金与受限现金合计 78.05 亿美元，RPO（剩余履约义务，已签约尚未确认的在手订单总额）高达 261 亿美元（预计前 24 个月确认 33%、第 25–48 个月确认 44%）。但 Form 10-Q Note 15 显示，截至 2026-09-30 资产负债表内经营租赁负债仅 6.211 亿美元，表外已签署尚未起租（2026–2027 年陆续交付）的不可撤销数据中心长期租赁承诺高达 85 亿美元（Q4 另新增 2.178 亿美元）。

## 交叉核查与口径边界

本工作台核查确认，Cerebras 2026Q3 营收、毛利率、SBC、权证资产（10.92 亿美元）、RPO（261 亿美元）、OpenAI 750 MW MRA 与 AWS 269.67 万股权证均源自 2026-11-12 Form 8-K 与 Form 10-Q 法定文件；微软签约身份与 2027 营收翻三倍细项源自电话会与外部报道，未具名写入 8-K 正文，且管理层宣称的 30 倍提速与单兆瓦 5 倍输出缺第三方独立基准复核。本工作台推断，2027 年营收能否由 9.5 亿美元中值翻三倍至 28.5 亿美元级，核心变量在于海外 700 MW 通电节奏与 WSE-5 量产良率，一旦交付延迟，85 亿美元高固定租金折旧将直接挤压本已承压的 GAAP 利润率。

---

## 原文摘录与一手信源存证

> The third quarter marked what the company framed as a turning point. Core revenue came in at \$230.9 million, up 70% from a year earlier, while cloud and other services revenue climbed 272% to \$144.9 million and accounted for 63% of the core total. OpenAI was the largest single contributor, at roughly 34%, or \$72.4 million.
> — 原文摘录，文字段落 1；证据 `digest-material-95c5b1f8b236c0cbbd7cd4e188078967bf7cd6793e76709ae22da9b0a0fc0e7d-excerpt-1@2`

一手材料：

- Cerebras Systems Q3 2026 Earnings Release (SEC Form 8-K Exhibit 99.1) · Cerebras Systems Inc. (Form 8-K Ex-99.1) · [原站](https://www.sec.gov/Archives/edgar/data/2021728/000162828026073366/cbrsannouncesfinancialresu.htm) · [主体档案：Cerebras Systems Inc.](../entities/companies/Cerebras%20Systems%20Inc..md) · [本地原件](../../../raw/22ef39dae40e11009d7630b85927a7c3c87f4162f1b7ae13bb0a2802f0e45d81)
  材料版本 `digest-material-22ef39dae40e11009d7630b85927a7c3c87f4162f1b7ae13bb0a2802f0e45d81@1`；获取方式 `http_full_text`。
  > SUNNYVALE, Calif. — November 12, 2026 — Cerebras Systems (NASDAQ: CBRS), maker of the world’s fastest AI infrastructure, today announced financial results for the third quarter ended September 30, 2026. — 原文提取
  > “Cerebras’ technology remains the undisputed champion of speed,” said Andrew Feldman, co-founder and CEO of Cerebras. — 原文提取
- Cerebras Systems Inc. Form 10-Q for Q3 2026 (Ended September 30, 2026) · Cerebras Systems Inc. (Form 10-Q) · [原站](https://www.sec.gov/Archives/edgar/data/2021728/000162828026073494/cbrs-20260930.htm) · [主体档案：Cerebras Systems Inc.](../entities/companies/Cerebras%20Systems%20Inc..md) · [本地原件](../../../raw/4219e52163d3f38d3f225e7817a14f972371265bf0b8bcd37f76ea7eab0bb6ec)
  材料版本 `digest-material-4219e52163d3f38d3f225e7817a14f972371265bf0b8bcd37f76ea7eab0bb6ec@1`；获取方式 `http_full_text`。
  > UNITED STATES SECURITIES AND EXCHANGE COMMISSION Washington, D.C. — 原文提取
  > Note 3 - Revenue Disaggregation of Revenue The Company recognizes revenue classified in hardware at a point in time, and revenue classified in cloud and other services either at a point in time or over time. — 原文提取

归属与范围：本条目穿透核验并基于 SEC EDGAR 原始法定披露直写：Cerebras Systems Inc.（CIK 0002021728）于 2026-11-12 提交的 Form 8-K Exhibit 99.1 财报新闻稿（0001628280-26-073366）及 Q3 2026 Form 10-Q 全本（0001628280-26-073494）（原巡检线索来自 BigGo Finance）。核对覆盖 GAAP 营收（2.108 亿美元）与 Core Non-GAAP 营收（2.309 亿美元）间的权证摊销与机房代付成本调节项、Customer A（38%）与 Customer B（OpenAI 34%，7,240 万美元）集中度、261 亿美元 RPO 结构、85 亿美元未开始机房长期租赁承诺、700 MW 国际产能与 CS-4 / CS-5 (WSE-5) 路线图，并将电话会口头披露的“微软 10 月签约”及未取回电话会全文如实记入 gaps。

来源缺口：

- `unavailable`：Cerebras 2026-11-12 Q3 财报电话会完整逐字稿未在 SEC EDGAR 或官网公开免登录页面抓回（电话会回放限于 investors.cerebras.ai 音频流）；Form 8-K Ex-99.1 仅书面向“三大超大规模云厂之一（a top three hyperscaler）”披露新签云协议，关于该客户即为 Microsoft（2026 年 10 月签约、2027 Q1 起贡献收入）的具名确认源自管理层电话会口头披露及市场转录报道，本导读予以口径隔离。 [线索](https://investors.cerebras.ai/)
- `not_disclosed`：Form 10-Q 未按 Customer A（Q3 占 38%，与其关联方 Customer C 构成 ASC 850 关联方）与 AWS 权证行权归属逐一拆分 2027 年“收入翻三倍”指引的客户分配，亦未披露 700 MW 数据中心容量中欧洲（挪威、芬兰、法国）与加拿大项目的单兆瓦电力单价与具体上线季度表。 [线索](https://www.sec.gov/Archives/edgar/data/2021728/000162828026073494/cbrs-20260930.htm)

[返回赛道总览](../赛道总览.md#digest-95c5b1f8b236c0cb) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
