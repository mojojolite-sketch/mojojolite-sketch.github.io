---
title: "Anthropic, PBC 向 SEC 提交 Form S-1/A 第二次修订版（IPO 定价 $70–$78，代码 ANT）"
type: blog_digest
sector: "分布式计算"
source: "Anthropic, PBC"
published_at: "2026-11-10"
raw_sha256: "8d954827cf7efe9a2ac55c5f0cec88c00dc39afd6b0bae5c566d005f1ad01935"
material_version: "digest-material-8d954827cf7efe9a2ac55c5f0cec88c00dc39afd6b0bae5c566d005f1ad01935@1"
origin_url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm"
trigger_source: "Anthropic, PBC"
trigger_url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "云厂扩张、CapEx与信贷"
topic_confidence: 0.6571
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "sec"
stack_claims: [{"layer_id": "silicon_memory_arch", "pattern_id": "custom_asic_tpu", "system": "Anthropic 多芯片统一调度与 Google-Broadcom 定制 TPU 底座", "entity": "Anthropic", "mechanism": "通过软件路由层跨 Google/Broadcom 定制 TPU（1612 亿美元主机设备直租）、AWS Trainium、NVIDIA GPU 及 AMD GPU 动态调度负载，并将纯 CPU 沙盒负载剥离至 Akamai 7 年集群。", "metric_or_tradeoff": "压低单位训推 TCO 并规避单一芯片断供，但将硬件折旧转化为刚性租金契约，短期需求超规划采购现货算力已令 26Q3 营业利润再度转负（-5.67 亿美元）。", "source_url": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm"}, {"layer_id": "capex_orbital_frontier", "pattern_id": "neocloud_rpo_take_or_pay", "system": "Anthropic 表外重资产算力承诺与上游 Class N 循环注资", "entity": "Anthropic", "mechanism": "以 260 亿美元上游芯片与云厂商定向 Class N 股本认购反哺需求侧，配合 846-937 亿美元 IPO 净募资兜底至 2045 年的 8954 亿美元表外算力与电力承诺。", "metric_or_tradeoff": "9M26 经营现金流为 +66 亿美元，但未来 12 个月到期算力兑付约 700 亿美元，且 2138 亿美元（23.9%）附先决条件取决于机房融资与通电。", "source_url": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm"}]
---

<a id="digest-8d954827cf7efe9a"></a>
# Anthropic, PBC 向 SEC 提交 Form S-1/A 第二次修订版（IPO 定价 \$70–\$78，代码 ANT）

2026-11-10 · Anthropic, PBC · 有来源缺口

[本地原件归档](../../../raw/8d954827cf7efe9a2ac55c5f0cec88c00dc39afd6b0bae5c566d005f1ad01935) · 固定材料版本 `digest-material-8d954827cf7efe9a2ac55c5f0cec88c00dc39afd6b0bae5c566d005f1ad01935@1` · [一手原站](https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm)

## 观点

- 观点：==Anthropic 定价 \$70–\$78 净募 \$84.6B–\$93.7B，\$895.4B 租约显资本依赖==。
- 定义：Anthropic（ANT）S-1/A 修正案，披露定价与算力承诺。
- 背景与归属：SEC 2026-11-10 法定申报，核附注。

## 触发起因与主体业务锚定

2026-11-10，Anthropic, PBC 呈报 S-1/A 二号修正案，拟于纳斯达克（ANT）发 8.25 亿股 Class A 普通股（Common Stock，1 票/股，新股 8.0135 亿），定价 \$70–\$78，授 30 天（30-Day）超额配售权（Overallotment Option，1.2375 亿股绿鞋）。公开总募资（Proceeds）\$57.75B–\$64.35B，配 7 家上游伙伴 \$26B 零票 Class N 私募（Private Placement，Google/NVIDIA 各 \$10B、AMD \$2.5B 等），合并净募资（Combined Net Proceeds）\$84.6B（含绿鞋 \$93.7B），用于算力与员工限制性股票（RSU）预扣税；隐含估值（Valuation）完全摊薄 \$1.26T–\$1.41T。

- 租约压顶与现金垫付：9M26 营收 \$33.24B、经营现金流 +\$6.6B，但 Q3 现划算力致营业转亏 -\$567M → 需借新募资加 \$131.8B 现金垫付总采购承诺（Aggregate Purchase Commitments，\$895.4B） → ==备考现金超 \$216B 可撑两三年，2028 年前毛利须覆盖千亿租约==（边界：23.9% 附先决条件）。

| 实体 | 事件与机制 | 量化口径 | 边界与核查 |
| --- | --- | --- | --- |
| 治理与估值 | Class F 创始人 50.1% 票、Class T 信托控董事会 | 15.6x–17.4x 十月 \$81B ARR | 本工作台核查：单月年化高于 9M26 实收口径 |
| 算力承诺 | 调度 Trainium/TPU/NVIDIA 与 AMD 显卡（AMD GPUs） | Broadcom \$161.2B、Fluidstack \$125.2B、三大云 ≥\$276.2B、OnePWR \$3.4B | 本工作台核查：Class N 认购方与大单重叠；9M26 净亏 -\$104B 含 \$94.3B 重估 |

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Anthropic, PBC（CIK 0002130357，File No. 333-299633）继 2026-10-26 公开提交 Form S-1 及 11-02 Amendment No. 1 后，于 2026-11-10 提交 Form S-1/A Amendment No.
> — 原文摘录，文字段落 1；证据 `digest-material-8d954827cf7efe9a2ac55c5f0cec88c00dc39afd6b0bae5c566d005f1ad01935-excerpt-1@1`

一手材料：

- Anthropic, PBC Form S-1/A Amendment No. 2 (File No. 333-299633, CIK 0002130357, 2026-11-10) · Anthropic, PBC · [原站](https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/faeeddd900d2ecd696b2e8ad6dc61b6452fad34f6be8f8d20060e81d318a5107)
  材料版本 `digest-material-faeeddd900d2ecd696b2e8ad6dc61b6452fad34f6be8f8d20060e81d318a5107@1`；获取方式 `search_web_verified_summary`。
  > 1. Offering Structure, Pricing & Proceeds: - Estimated IPO Price Range: \$70.00 to \$78.00 per share of Class A common stock (midpoint \$74.00/share). — 原文提取
  > 3. Governance & Multi-Class Share Structure: - Class A Common Stock: public shares (1 vote/share). — 原文提取

归属与范围：Anthropic, PBC（CIK 0002130357，File No. 333-299633）于 2026-11-10 向美国 SEC 提交 Form S-1/A Amendment No. 2（Accession 0001628280-26-072484），拟以 \$70–\$78/股在 Nasdaq（代码 ANT）公开发行 8.25 亿股 Class A 股并同步向 7 家上游芯片与云供应商推进 \$260 亿 Class N 定向私募（Google、NVIDIA 各 \$100 亿，AMD \$25 亿，Broadcom/Micron/Microsoft 各 \$10 亿，TSMC \$5 亿）。受沙箱网络隔离无法直连解析完整 SEC HTML 原件，本条目基于多源 search\_web 核验招股书核心条款与财务/算力承诺数据并关联站内交叉档案完成分诊，完整 HTML 附注列为来源缺口。

来源缺口：

- `unavailable`：SEC Form S-1/A Amendment No. 2 全文 HTML（anthropicpbc-sx1ax2.htm，Accession 0001628280-26-072484）尚未在本地沙箱完整下载解析（受网络隔离与 SEC 反爬限制），当前归档快照基于 search\_web 对 sec.gov 及财报披露端点的多源核验；Amendment No. 2 相对 No. 1 的逐段修订差额与完整附注表待本地取得原始 HTML 后补全。 [线索](https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm)
- `not_disclosed`：检索所得 Form S-1/A Amendment No. 2 公开摘要未完整列示 2026Q3 单季 GAAP 营业成本与研发费用中“预训练算力 vs 付费推理算力 vs 股权激励”的三维拆分数额、各云/设备商承诺在 2027–2045 年的逐年兑付排期，以及 \$213.8B 附先决条件算力合同按单一对手方拆分的生效触发阈值（部分细目如 9M26 COGS/R&D 分项仅见于本地已收录路演 PPT 互证）。

[返回赛道总览](../赛道总览.md#digest-8d954827cf7efe9a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
