---
title: "How to Win Bots and Influence Purchases"
type: blog_digest
sector: "AI产业与商业"
source: "a16z (Olivia Moore & Justine Moore) · The Prompting Company"
published_at: "2026-11-23"
raw_sha256: "e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9"
material_version: "digest-material-e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9@1"
origin_url: "https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents"
trigger_source: "The a16z Show (a16z Podcast)"
trigger_url: "https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "分发渠道、平台与支付"
topic_confidence: 0.9246
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-e2060220af905db8"></a>
# How to Win Bots and Influence Purchases

2026-11-23 · a16z (Olivia Moore & Justine Moore) · The Prompting Company · 有来源缺口

[本地原件归档](../../../raw/e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9) · 固定材料版本 `digest-material-e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9@1` · [一手原站](https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents)

## 观点

- 观点：==个人 Agent 购物正将电商控制点重塑为“目录直连与全包定价”及“聚合密度与令牌支付网关”两层架构。==
- 定义：基于 11,307 次个人 Agent 购物实测与 YipitData 真实刷卡数据，对 B2A（Business-to-Agent，企业面向智能体销售）流量分发与支付清算重构的实证拆解。
- 背景与归属：穿透 a16z 原文（Olivia & Justine Moore，2026-11-23）、The Prompting Company 实测（11-10）、Stripe Link 与 OpenAI ChatGPT Wallet 官方发布核验；a16z 与实测方均具生态与工具销售激励。

## 命题界定、主旨定义与操作框架

本文聚焦 B2A 经济的关键实战问题：当消费者开始把比价、选型与下单委托给个人 AI 代理时，旧时代依托“关键词竞价 + 视觉落地页”建立的增长漏斗正迅速失效，品牌与软件商究竟该如何把商品卖给算法买家。a16z 合伙人 Olivia Moore 与 Justine Moore 联合实测机构 The Prompting Company，围绕 1,270 条购物提示词，对 Grok Bot、Muse、Instinct 与 Dots 四家个人 Agent 完成了 11,307 次实测（同时以 ChatGPT、Gemini、Perplexity 作为传统大模型对照），并叠加 YipitData 消费者真实刷卡支出（Top 50 商户榜单）交叉验证。

实验覆盖实体商品与软件采购两类场景（例如对比 Adobe 与音视频编辑软件 Descript 的选型测试），并拆解了无品牌泛问、正面一对一比拼（Head-to-Head，即直接比较 X 与 Y 两个品牌）以及指令直购三类任务。基于实测，作者提炼出一套五步操作框架：一是抢占细分场景的“尖峰翻转”优势；二是面向 Agent 爬虫开放结构化商品页、API 与 MCP 文档；三是公开运费、退货期与续费的透明全包价格；四是针对不同 Agent 的检索偏好与防爬策略差异化运营；五是打通无登录墙访客结账（Guest Checkout）与令牌化支付网关。

- 窄候选池筛选机制：Muse 等个人 Agent 优先扫内部目录抓最多 50 项且平均仅打开 3 个网页 → 任一商品被单家选中后有 73% 概率被至少另一家选中 → ==近 25% 场次四家榜首完全一致，挤入短名单成为决定性门槛==

## 窄候选池趋同、场景翻转与机器冷算全包成本

在宽泛提问下，个人 Agent 默认选中平价高性价比单品，但只要用户叠加具体的物理或业务约束，推荐结果便会发生剧烈的“尖峰翻转”。以美发电器 Shark FlexStyle 对比 Dyson Airwrap 为例：无任何限定时，较便宜的 Shark 胜率高达 91%（126 组样本）；一旦用户声明细软或受损发质，Dyson 胜率跃升至 51%；若进一步声明需要每日使用，Dyson 胜率飙升至 88%（Muse、Instinct、Dots 三家均达 100%）。软件选型呈现相同规律：常规平面设计提问下 Canva 占 78%、Adobe 为 0%；声明需要团队共享模板后 Adobe 升至 43%（Dots 达 100%）；要求专业级输出时 Adobe 取得 41 胜 0 负（100%）的绝对统治。

检索链路上，传统 LLM（ChatGPT 有 6.1% 引用 NBC News、Gemini 有 4.9% 引用 Reddit，商店占比 61.6%，仅 59% 与 57% 的回答给出购买商店）偏重评测媒体与论坛；个人 Agent 则先读取用户记忆（User Memory），再调用内部目录与外部搜索（Muse 与 Dots 使用自研搜索，Grok Bot 与 Instinct 调用 Exa），将 76.2% 的商店与评测引用直连至可购买页面，可买覆盖率高达 97%–99%。软件任务中，Dots 读到 Midjourney 无通用 API 且几乎全面禁止自动化后，立即转向在官网显著暴露 API 与官方 MCP 接入代码的 Ideogram。

- 机器冷算全包成本：同价测试中 86% 倒向免退货运费或退货期更优商户且 72% 愿为授权商付溢价 → 折扣 <10% 无效、10%–50% 仅 24% 转向非授权低价、超 50% 因反欺诈全部避开 → ==Porkbun 凭平坦续费拿科技类第 1（总榜第 9），击败 Cloudflare 与 GoDaddy==

在注册量落后 Cloudflare（第 17）2.6 倍、落后 GoDaddy（第 112）4.8 倍的情况下，Porkbun 仍靠无首年诱导涨价胜出；同样受益于透明全包定价的还有零售商 Quince，其凭 \$50 羊绒衫商品页顶部的结构化价格、包邮、库存与评分披露挤入代理消费 Top 15。而在跨 275 组真实商店比价中，Grok Bot 宁可舍弃 \$200 低价而选择 \$250 的 Sonos 授权经销商以换取官方保修，印证品牌信任、外链与保修条款依然构成机器定价模型中的权重因子。

## 四大 Agent 渠道分化、聚合回流与令牌清算网关

| 个人 Agent | 外部检索与防爬特征 | 渠道与合作生态倾斜 | 主要采信依据（Prompting Co） |
| --- | --- | --- | --- |
| Grok Bot | 调用 Exa；Amazon 结账 100% 到购物车 | 17.5% 外链 Amazon（其余 <=1.6%）；5%（115/2,286）主动提议连 App | 价格 48%、评论 30%、库存 8%、配送 6%；支持 Shopify Catalog 与 Stripe Link |
| Muse (Meta) | 自研搜索；先扫 Commerce Manager 50 项 | 26.4% 链 Walmart、21.5% 链 Best Buy；与 Walmart 建 A2A 通道 | 价格 57%、评论仅 10%（其余 30%–41%）；集成 Stripe Link 与 Shop Pay |
| Instinct | 调用 Exa；Amazon 受阻；75.3% 引官网（45% 仅官网） | 仅 13.9% 跳转大零售商，最强 DTC 倾向 | 价格 53%、评论 40%、库存 37%、退换 14%；26 次评分决胜仅 4 次选高分 |
| Dots (OpenAI) | 自研搜索；接 ChatGPT Wallet；Nordstrom 15 次全拦截 | 63.2% 引官网，依赖 11-10 Businesses in ChatGPT feed | 评论 41%、RTINGS 11.4%（其余 <=3.7%）；软件任务重易用性 |

真实消费流向显示，聚合平台正在夺回主导权。YipitData Top 50 榜单中，近三分之一消费流向市场与聚合平台，计入自营叠加第三方零售商达 46%，含传统多品牌零售商高达 55%（Expedia 与 Booking.com 位居前二，American Airlines 列第 4、United 列第 6）。以旧金山 Hotel Zelos（2026-12-04 至 12-06）为例，官网报价 \$476.20，而 Expedia 报价 \$476 且支持到店付及 PayPal，Agent 必然流向选项密度更高的聚合商。

- 结账墙拦截与网关重构：支持访客结账时到达表单末尾率达 81%，强制登录时 100% 停摆或换店 → Stripe Link（3 亿+ 用户、100 万+ 商户）与 OpenAI ChatGPT Wallet（联手 Amex/Chase/Mastercard/Visa 发一次性令牌、配 Face ID 与 Web Bot Auth/WebMCP）绕开传统登录壁垒 → ==令牌化云端支付网关正取代传统端侧钱包成为 B2A 新清算入口==

## 交叉核查与口径边界

本工作台核查确认，The Prompting Company 11,307 次运行（2026-10-22 至 11-08，含 80 无品牌、334 软件、393 店面与 15 结账测试）仅测推荐率与表单可达率，未披露 81% 到达表单后的最终支付转化；YipitData（截至 11-11）包含人类点击成交且完全剔除了 Amazon，会系统性抬高 Expedia 与 Walmart 份额；且 OpenAI 已悄然删去“商业合作不影响推荐”承诺，实测方自身亦售卖 Agent 优化软件（客户含 NVIDIA、Cloudflare、Vercel）。本工作台推断，2027 年商业中立性将向目录白名单与协议竞价退化，具备专有库存、直连协议与透明全包报价的厂商才能在短名单中留存。

---

## 原文摘录与一手信源存证

> In our first piece on the B2A economy, we argued that agents will increasingly influence what products we buy, which apps we use, and where we spend money - and tokens.
> — 原文摘录，文字段落 1；证据 `digest-material-e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9-excerpt-1@1`

> We partnered with The Prompting Company - whose customers include NVIDIA, Google, Databricks, Cloudflare, Kalshi, Vercel, Snapchat, Exa, Clay, and many more - to test Grok Bot, Muse, Instinct, and Dots across 1,270 prompts and 11,307 completed agent runs.
> — 原文摘录，文字段落 2；证据 `digest-material-e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9-excerpt-2@1`

> The tests covered physical products (“find me noise-canceling headphones under \$150”) and software (“should I use Adobe or Descript to edit this video?”) We paired these experiments with YipitData’s consumer spending data, to see where purchases facilitated by Muse and other consumer agents are already happening.
> — 原文摘录，文字段落 3；证据 `digest-material-e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9-excerpt-3@1`

一手材料：

- How to Win Bots and Influence Purchases · The a16z Show (a16z Podcast) · [原站](https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents) · [主体档案：a16z (@a16z)](../entities/companies/a16z%20%28%40a16z%29.md) / [主体档案：a16z](../entities/funds/a16z.md) / [主体档案：a16z News](../entities/funds/a16z%20News.md) · [本地原件](../../../raw/e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9)
  材料版本 `digest-material-e2060220af905db8cba6c40c3966b1759fc6b901426bc6401144aa0e01ed67e9@1`；获取方式 `tg_approved_full_text`。
  > In our first piece on the B2A economy, we argued that agents will increasingly influence what products we buy, which apps we use, and where we spend money - and tokens. — 原文提取
  > We partnered with The Prompting Company - whose customers include NVIDIA, Google, Databricks, Cloudflare, Kalshi, Vercel, Snapchat, Exa, Clay, and many more - to test Grok Bot, Muse, Instinct, and Dots across 1,270 prompts and 11,307 completed agent runs. — 原文提取
- How personal agents choose · The Prompting Company · [原站](https://promptingcompany.com/research/how-personal-agents-choose) · [主体档案：The Prompting Company](../entities/companies/The%20Prompting%20Company.md) · [本地原件](../../../raw/98dadb56e40892426e9bea3475b828a4adf6bd6a18878f17d565987cf32dd348)
  材料版本 `digest-material-98dadb56e40892426e9bea3475b828a4adf6bd6a18878f17d565987cf32dd348@1`；获取方式 `http_full_text`。
  > Where Grok Bot, Muse, Instinct and Dots send shoppers, which products they pick, and what changes the pick. — 原文提取
  > Personal agents send 76.2% of their store and review citations to stores, against 61.6% for regular LLMs. — 原文提取
- Stripe helps Muse, Meta's new personal AI agent, shop across the internet with Link · Stripe · [原站](https://stripe.com/newsroom/news/stripe-helps-meta-muse-shop-with-link) · [主体档案：Stripe](../entities/companies/Stripe.md) · [本地原件](../../../raw/d18ca479f967dc93d976a9f44c2597a99d78e5f534d27fb2714dfc307197a12e)
  材料版本 `digest-material-d18ca479f967dc93d976a9f44c2597a99d78e5f534d27fb2714dfc307197a12e@1`；获取方式 `http_full_text`。
  > -At more than 1 million businesses that accept Link, Muse can check out instantly using a US consumer's preferred payment method saved in Link. — 原文提取
  > SAN FRANCISCO AND DUBLIN – Stripe, the programmable financial services company, today announced that Meta has integrated Link's wallet for agents with Muse, its new personal AI agent. — 原文提取
- Introducing ChatGPT Wallet · OpenAI · [原站](https://openai.com/index/introducing-chatgpt-wallet/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) · [本地原件](../../../raw/432bec37ee35e677c21adb1f95f992f5546351fd7447f7f75b102f9f110e4567)
  材料版本 `digest-material-432bec37ee35e677c21adb1f95f992f5546351fd7447f7f75b102f9f110e4567@1`；获取方式 `http_full_text`。
  > Building trusted agentic payments with networks, banks, and businesses. — 原文提取
  > We’re introducing ChatGPT Wallet, setting a new bar for secure payments by agents. — 原文提取

归属与范围：已完整核验 a16z《How to Win Bots and Influence Purchases》（2026-11-23，Olivia Moore & Justine Moore）原文 16,242 字符，并穿透抓取联合实验方 The Prompting Company 原始实测报告《How personal agents choose》（2026-11-10，16,320 字符）以及 Stripe Link × Meta Muse 与 OpenAI ChatGPT Wallet 官方一手发布稿。同时厘清两套核心口径：The Prompting Company 测试 1,270 条提示、11,307 次完成运行（2026-10-22 至 2026-11-08），YipitData 信用卡/借记卡面板（截至 2026-11-11）统计「由个人 Agent 促成（facilitated by）」的交易且剔除 Amazon、未拆分 Muse 与 Instinct。文章正文所称按 Agent 消费额排名的 Top 50 商家榜单在原网页以嵌入式图片图表展示，未附可检索纯文本全表，故 Top 50 完整明细与各家最终成交转化漏斗保留为规范缺口。

来源缺口：

- `not_disclosed`：YipitData 银行卡消费面板（截至 2026-11-11）的样本总金额、Top 50 商家完整 50 席明细（原网页以图表图片嵌入）、Muse 与 Instinct 各自独立交易份额，以及剔除 Amazon 后造成的渠道集中度高估幅度均未披露。 [线索](https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents)
- `not_disclosed`：Meta Commerce Manager、Walmart A2A 通道、Shopify Catalog 与 OpenAI Businesses in ChatGPT 等商业目录合作对各家 Agent 推荐排序的具体加权权重，以及测试中到达结账表单（81%）之后的真实支付成功转化率未公开量化。 [线索](https://promptingcompany.com/research/how-personal-agents-choose)

[返回赛道总览](../赛道总览.md#digest-e2060220af905db8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
