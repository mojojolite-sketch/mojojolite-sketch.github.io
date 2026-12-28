---
title: "Perplexity 转型企业级 Agent：ARR 破 10 亿美元、估值 350 亿美元与模型中立边界"
type: blog_digest
sector: "AI产业与商业"
source: "Perplexity · Aravind Srinivas · PYMNTS · Latent Space · Sacra"
published_at: "2026-12-14"
raw_sha256: "b9ca4ec3ce8a9f5cf9343c20f8bbb9e9c9dce85b83ffa0903594553c5300d429"
material_version: "digest-material-b9ca4ec3ce8a9f5cf9343c20f8bbb9e9c9dce85b83ffa0903594553c5300d429@1"
origin_url: "https://www.pymnts.com/news/artificial-intelligence/2026/perplexity-secures-35-billion-dollar-valuation-pivots-enterprise-work-agents/"
trigger_source: "Founder Park"
trigger_url: "https://mp.weixin.qq.com/s/PTVaEmMuhHqgfnzl4iscdg"
trigger_title: "AI 搜索和浏览器都黄了，Perplexity 现在是一家 ARR 过 10 亿的 Agent 公司了"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["模型经济学与护城河", "AI并购运营与企业转型"]
topic_confidence: 0.353
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-b9ca4ec3ce8a9f5c"></a>
# Perplexity 转型企业级 Agent：ARR 破 10 亿美元、估值 350 亿美元与模型中立边界

2026-12-14 · Perplexity · Aravind Srinivas · PYMNTS · Latent Space · Sacra · 有来源缺口

[本地原件归档](../../../raw/b9ca4ec3ce8a9f5cf9343c20f8bbb9e9c9dce85b83ffa0903594553c5300d429) · 固定材料版本 `digest-material-b9ca4ec3ce8a9f5cf9343c20f8bbb9e9c9dce85b83ffa0903594553c5300d429@1` · [一手原站](https://www.pymnts.com/news/artificial-intelligence/2026/perplexity-secures-35-billion-dollar-valuation-pivots-enterprise-work-agents/) · [触发线索（Founder Park）](https://mp.weixin.qq.com/s/PTVaEmMuhHqgfnzl4iscdg)

## 观点

- 观点：Perplexity 已从答案引擎转型为==云端多模型 Agent 平台==，年化收入突破 10 亿美元，估值升至 350 亿美元。
- 定义：按用量计费（Credits）取代封顶月费订阅，底层转向==模型中立编排 + 自有企业后训练==。
- 背景与归属：综合 Aravind Srinivas 2026 年 12 月 X 公开更新、11 月 Semafor 活动发言、Perplexity 官方文档及第三方追踪。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_b9ca4ec3_fig1.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、旧业务失效与转型路径

2025 年 8 月 Perplexity 曾报价 345 亿美元竞购 Chrome 未果。随后 16 个月内，消费级 AI 搜索与独立浏览器同步承压，公司转向云端工作 Agent。

- 消费级搜索同质化 → 2024 年 10 月 ChatGPT 上线搜索、2025 年 5 月 Google 推 AI Mode（引用与追问格式趋同），用户仅愿为复杂研究（Deep Research、Labs）和代办任务续费 Pro 或 Max（月费 200 美元）。
- 聊天内广告失灵 → 2024 年 11 月试水赞助追问破坏答案可信度，且 Amazon、Booking.com、Expedia 依赖比价浏览场景；2026 年 2 月确认停掉对话内广告，首席商务官 Dmitry Shevelenko 明确转向订阅与企业销售。
- 独立浏览器份额收缩 → 2025 年 7 月推出的 Comet 曾为第一代网页 Agent，2026 年 6 月在监测 Agent 请求中占 47.6%，11 月跌至 0.82%（流量向 Meta、OpenAI Atlas、xAI 自有 Agent 集中）。

## Computer 与 Teammates：重构旧资产并切入按量计费

2025 年 12 月 Claude Opus 4.5 上线后，团队由 Cursor 转向 Claude Code。约 20 名工程师冻结代码库 2 个月，将本地 Coding Agent 搬至云端沙盒，2026 年 2 月底向 Max 用户发布 Computer，11 月再推常驻持久化 Agent Teammates（接入 Slack、GitHub、Linear）。

- 旧资产转为 Agent 基础设施 → 检索从单次人问转为多步 Agent 调 API（与 You.com、Exa、Tavily 方向趋同）；2026 年 6 月 Deep Research 并入 Computer 原生能力，Comet 网页操作能力留作端侧回退。
- 多模型编排降低切换摩擦 → 子任务在规划、调研（Grok）、写作（GPT）、音频（Gemini）、代码拼接（Sonnet）间按约每 48 小时迭代的模型能力动态路由。
- 个人存量向企业转化 → Enterprise Pro 自助账号一半由个人工作账号迁入；2026 年 3 月数万家企业客户仅靠 6 人团队转化，Computer 上线周末即有 100 多家企业索取权限。
- 商业模式切向 Credits 按量计费 → 突破月费 200 美元天花板；中小企业与中型市场率先放量（Get Maine Lobster 试点：Perplexity 提供 3 万美元预算接管 Meta 广告与 Shopify 数据，回报率提升 63%，获客成本下降 14%）。

## 2026 财务跃迁、Nvidia 注资与上游依赖边界

| 指标 | 2026 披露值 | 对比基准与说明 |
| --- | --- | --- |
| 年化收入（ARR） | 破 10 亿美元（11 月） | 年初低于 2.5 亿美元；FT 称 3 月估超 4.5 亿美元；8 月超 7.5 亿美元 |
| 收入与毛利变动 | 收入同比 4.5 倍、毛利 +19pt | 资金消耗（burn）降 47%，员工规模仅增 10%–20% |
| 收入结构 | 企业占 48%、按量付费超 50% | 含 52 家财富 100 强；全年处理超 10^15 Token，74% 来自 Agent 任务 |
| 估值与战投 | 350 亿美元（12 月） | 较 2025 年 9 月 200 亿美元涨 75%；获 Nvidia 战略支持 |

- 上游模型厂商正面竞合 → 2026 年 7 月 OpenAI 推 ChatGPT Work、Anthropic 推 Claude Code 与 Claude Cowork，均自带 Harness 绑定自家 Token（Claude Code 缺 GPT-5，Codex 缺 Claude Opus）。
- 模型中立脆弱点 → Computer 的 Agent 用量中 Opus 5.5（含后续版本）一度占 60%–70%；若单一模型长期领先，独立编排层议价受压。
- 补强护城河三项投入 → 企业场景多 Agent 持久化后训练（并宣布反哺 Nvidia Nemotron 开源权重）、销售团队从年初约 5 人扩至二三十人（新销售成单周期 30–60 天）及派驻 FDE 沉淀标准工作流。

## 交叉核查与口径边界

- 本工作台核查（自报与审计边界）：ARR 破 10 亿美元（11 月 16 日 Semafor 现场）、收入 4.5 倍、毛利 +19pt、burn 降 47%、企业占比 48% 及按量付费超 50% 均为 CEO 自报（未经审计 GAAP）；350 亿美元轮次融资金额与 Nvidia 持股比例未披露。
- 本工作台核查（案例与流量口径）：Get Maine Lobster 的 ROAS +63% 与 CAC -14% 为单案例试点结果（含 Perplexity 提供 3 万美元预算）；Comet 47.6% 至 0.82% 为特定监测样本下请求占比变动（HUMAN Security 原文正文未直接抓回）。
- 本工作台推断（关键增量）：12 月 14 日 X 原帖明确披露 Nvidia 实质性注资及后训练反哺 Nemotron 开源权重，可作为后续追踪 Perplexity 算力成本与模型自研边界的锚点。

---

## 原文摘录与一手信源存证

> 2025 年 8 月，Perplexity 向 Google 开价 345 亿美元，想买下 Chrome。这个价格，比 Perplexity 自己当时的估值还高出近一倍。
> — 原文摘录，文字段落 1；证据 `digest-material-b9ca4ec3ce8a9f5cf9343c20f8bbb9e9c9dce85b83ffa0903594553c5300d429-excerpt-1@1`

> 16 个月过去，Chrome 没买成，Perplexity 的估值倒是涨到了 350 亿美元。但这家靠 AI 搜索起家的公司，搜索也不做了，浏览器也不做了，已经换了一门生意。
> — 原文摘录，文字段落 2；证据 `digest-material-b9ca4ec3ce8a9f5cf9343c20f8bbb9e9c9dce85b83ffa0903594553c5300d429-excerpt-2@1`

一手材料：

- Perplexity Secures \$35 Billion Valuation as It Pivots to Enterprise Work Agents (embedding Aravind Srinivas Dec 14, 2026 X thread) · PYMNTS / Aravind Srinivas · [原站](https://www.pymnts.com/news/artificial-intelligence/2026/perplexity-secures-35-billion-dollar-valuation-pivots-enterprise-work-agents/) · [主体档案：PYMNTS](../entities/labs/PYMNTS.md) / [主体档案：Aravind Srinivas](../entities/people/Aravind%20Srinivas.md) · [本地原件](../../../raw/1b921fef0eb7ebc9e053d3d0ac1c05f040fb802b5cb17d34fa92b7bd203033a4)
  材料版本 `digest-material-1b921fef0eb7ebc9e053d3d0ac1c05f040fb802b5cb17d34fa92b7bd203033a4@1`；获取方式 `http_full_text`。
  > Artificial intelligence company Perplexity was valued at \$35 billion in its latest funding round, Co-Founder and CEO Aravind Srinivas said in a Monday (Dec. — 原文提取
  > Perplexity was previously valued at \$20 billion in a September 2025 funding round in which the company raised \$200 million, The Information reported at the time. — 原文提取
- Perplexity hits a \$1B revenue run rate, up 4x in 2026 · Latent Space · [原站](https://latent.space/p/ainews-perplexity-hits-a-1b-revenue-run-rate-up-4x-in-2026/) · [主体档案：Latent Space](../entities/labs/Latent%20Space.md) · [本地原件](../../../raw/8667e2a795308b8b477310e45dae532e8863a717a9e90e6de249945d7657be0e)
  材料版本 `digest-material-8667e2a795308b8b477310e45dae532e8863a717a9e90e6de249945d7657be0e@1`；获取方式 `http_full_text`。
  > November 16, 2026 — Computer gets Teammates, Perplexity ships Monitor API, and a new research lab launches. — 原文提取
  > Perplexity crossed a \$1B annual revenue run rate today, CEO Aravind Srinivas told Semafor at a live event. — 原文提取
- Perplexity Revenue, Valuation & News Tracker · Sacra · [原站](https://sacra.com/c/perplexity/news/) · [主体档案：Sacra](../entities/companies/Sacra.md) · [本地原件](../../../raw/57ed0a085ba38f2e7e2adf5f97722199bf6911d22af7d4bacea3f41cffe263d5)
  材料版本 `digest-material-57ed0a085ba38f2e7e2adf5f97722199bf6911d22af7d4bacea3f41cffe263d5@1`；获取方式 `http_full_text`。
  > Home \> Companies \> Perplexity Perplexity Follow Save AI-powered search tool for answering complex, multi-sentence queries with cited — 原文提取
  > Rate (y/y) 268.3% 2025 View PDF Embed PDF View Model Details Headquarters San Francisco, United States CEO Aravind Srinivas Website perplexity.ai Milestones FOUNDING YEAR 2022 Listed In #ai #ai-search Try — 原文提取

归属与范围：已穿透至 Aravind Srinivas 2026-12-14 X 原帖（PYMNTS 完整嵌引）、2026-11-16 Semafor 现场活动（Latent Space / Dealroom）、Perplexity 官方 Computer 与 Teammates 文档、Get Maine Lobster 官方案例及 Sacra 跟踪记录。Financial Times 2026-04 报道与 HUMAN Security 2026-11 报告正文存在访问拦截/付费墙，已显式登记 unavailable 缺口；所有自报 ARR、毛利与融资数据均标注口径归属。

来源缺口：

- `unavailable`：Perplexity 官方 Computer 发布博客在当前抓站环境触发 Cloudflare/JS 挑战，未取回完整 HTML 正文。 [线索](https://www.perplexity.ai/hub/blog/introducing-perplexity-computer)
- `unavailable`：Perplexity Teammates 帮助中心文档在当前抓站环境触发 Cloudflare/JS 挑战，未取回完整 HTML 正文。 [线索](https://www.perplexity.ai/help-center/en/articles/2026102601-perplexity-teammates)
- `unavailable`：Perplexity Get Maine Lobster 官方案例页在当前抓站环境触发 Cloudflare/JS 挑战，未取回完整 HTML 正文。 [线索](https://www.perplexity.ai/hub/customers/get-maine-lobster)
- `unavailable`：Financial Times 2026 年 4 月关于 Perplexity 月营收增 50%、3 月估算年化超 \$450M 的报道受付费墙限制，未抓回原文正文。 [线索](https://www.ft.com/)
- `unavailable`：HUMAN Security 2026 年 11 月 Agentic Traffic 报告页面在当前环境返回 JS 挑战/空正文，Comet 份额从 47.6% 跌至 0.82% 的具体统计周期与分母口径待二次核验。 [线索](https://www.humansecurity.com/learn/blog/november-2026-agentic-traffic/)
- `not_disclosed`：Perplexity 2026 年 12 月 \$35B 估值轮次的具体融资金额、Nvidia 持股比例与优先股条款，以及未经审计 ARR 对应的 GAAP 收入、NDR 与绝对毛利率未公开。

[返回赛道总览](../赛道总览.md#digest-b9ca4ec3ce8a9f5c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
