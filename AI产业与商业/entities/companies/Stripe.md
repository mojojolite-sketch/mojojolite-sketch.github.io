# Stripe

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：官方新闻室承载与 Meta Muse 的集成披露。
- 关联账号与官方入口：
  - Official Website（Stripe）：[机构／作者主页](https://stripe.com/) · 登记对象 `digest-publisher-e559114825bc6226b0e526b3` — 官方新闻室承载与 Meta Muse 的集成披露。

<!-- curated-profile:begin -->
## 背景与核心定位
- 公司概况：Stripe, Inc. 由 Patrick Collison 与 John Collison 于 2010 年创立，实行美国南旧金山与爱尔兰都柏林双总部运营，为全球核心互联网支付与金融基础设施提供商。
- 核心业务产品：提供在线收单、订阅计费、风控反欺诈与一键支付钱包 Link 等开发者优先金融接口，服务全球数百万商户。
- B2A 代理商业布局：2026 年推进 AI 代理自主支付基础设施建设，官方披露 Stripe Link 与 Meta Muse 集成，使个人 AI 代理可在超 100 万家支持 Link 的商户完成即时结账。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Meta](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Meta.md) · 合作 / 联合研发 · Muse\_Link\_agent\_wallet\_checkout [2026-11-01..至今]（decision1_verified/verified）
- ← [Katelyn Lesse](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/people/Katelyn%20Lesse.md) · 任职 / 隶属 · Engineering Manager (Stripe Capital / Accounts API)（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [How to Win Bots and Influence Purchases](../../blogs/How%20to%20Win%20Bots%20and%20Influence%20Purchases.md)

2026-11-23 · 来源：a16z (Olivia Moore & Justine Moore) · The Prompting Company · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/How%20to%20Win%20Bots%20and%20Influence%20Purchases.md) · [微信原件](../../../../raw/e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9) · 固定版本 `digest-material-e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9@1`

> In our first piece on the B2A economy, we argued that agents will increasingly influence what products we buy, which apps we use, and where we spend money - and tokens.

> We partnered with The Prompting Company - whose customers include NVIDIA, Google, Databricks, Cloudflare, Kalshi, Vercel, Snapchat, Exa, Clay, and many more - to test Grok Bot, Muse, Instinct, and Dots across 1,270 prompts and 11,307 completed agent runs.

关联一手材料：

- Stripe helps Muse, Meta's new personal AI agent, shop across the internet with Link（Stripe）· [原站](https://stripe.com/newsroom/news/stripe-helps-meta-muse-shop-with-link) · [本地原件](../../../../raw/d18ca479f967dc93d976a9f44c2597a99d78e5f534d27fb2714dfc307197a12e) · 版本 `digest-material-d18ca479f967dc93d976a9f44c2597a99d78e5f534d27fb2714dfc307197a12e@1`
  > -At more than 1 million businesses that accept Link, Muse can check out instantly using a US consumer's preferred payment method saved in Link. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：YipitData 银行卡消费面板（截至 2026-11-11）的样本总金额、Top 50 商家完整 50 席明细（原网页以图表图片嵌入）、Muse 与 Instinct 各自独立交易份额，以及剔除 Amazon 后造成的渠道集中度高估幅度均未披露。 [线索](https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents)（关联：[《How to Win Bots and Influence Purchases》](../../blogs/How%20to%20Win%20Bots%20and%20Influence%20Purchases.md)）
- `not_disclosed`：Meta Commerce Manager、Walmart A2A 通道、Shopify Catalog 与 OpenAI Businesses in ChatGPT 等商业目录合作对各家 Agent 推荐排序的具体加权权重，以及测试中到达结账表单（81%）之后的真实支付成功转化率未公开量化。 [线索](https://promptingcompany.com/research/how-personal-agents-choose)（关联：[《How to Win Bots and Influence Purchases》](../../blogs/How%20to%20Win%20Bots%20and%20Influence%20Purchases.md)）

- [《How to Win Bots and Influence Purchases》](../../blogs/How%20to%20Win%20Bots%20and%20Influence%20Purchases.md)：已完整核验 a16z《How to Win Bots and Influence Purchases》（2026-11-23，Olivia Moore & Justine Moore）原文 16,242 字符，并穿透抓取联合实验方 The Prompting Company 原始实测报告《How personal agents choose》（2026-11-10，16,320 字符）以及 Stripe Link × Meta Muse 与 OpenAI ChatGPT Wallet 官方一手发布稿。同时厘清两套核心口径：The Prompting Company 测试 1,270 条提示、11,307 次完成运行（2026-10-22 至 2026-11-08），YipitData 信用卡/借记卡面板（截至 2026-11-11）统计「由个人 Agent 促成（facilitated by）」的交易且剔除 Amazon、未拆分 Muse 与 Instinct。文章正文所称按 Agent 消费额排名的 Top 50 商家榜单在原网页以嵌入式图片图表展示，未附可检索纯文本全表，故 Top 50 完整明细与各家最终成交转化漏斗保留为规范缺口。
