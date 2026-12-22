---
title: "OpenRouter State of AI 2026：3.13Q Token 路由实证、Agentic 流量接管与 84% 均价塌陷"
type: blog_digest
sector: "AI产业与商业"
source: "OpenRouter · State of AI 2026"
published_at: "2026-12-09"
raw_sha256: "5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc"
material_version: "digest-material-5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc@1"
origin_url: "https://openrouter.ai/state-of-ai/2026"
trigger_source: "2030FY"
trigger_url: "https://mp.weixin.qq.com/s/wf8AfTA21IgeHnxfAPcR8w"
trigger_title: "信息量巨大，OpenRouter年度报告"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
secondary_topics: ["分发渠道、平台与支付"]
topic_confidence: 0.6175
doc_kind: "research"
research_lens: "sector_macro"
origin_domain: "other"
---

<a id="digest-5b0a51b5e2a12e28"></a>
# OpenRouter State of AI 2026：3.13Q Token 路由实证、Agentic 流量接管与 84% 均价塌陷

2026-12-09 · OpenRouter · State of AI 2026 · 有来源缺口

[本地原件归档](../../../raw/5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc) · 固定材料版本 `digest-material-5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc@1` · [一手原站](https://openrouter.ai/state-of-ai/2026) · [触发线索（2030FY）](https://mp.weixin.qq.com/s/wf8AfTA21IgeHnxfAPcR8w)

## 观点

- 观点：==Agentic 接管 79% Token 消耗且混价塌陷 84%，闭源以 22% 流量守住 75% 支出==
- 定义：本篇为多模型 API 路由平台 OpenRouter 于 2026 年 12 月 8 日发布的《State of AI 2026》年度实证报告纪要，覆盖 131 家供应商、832 个模型（3,073 个端点）的 3.13Q tokens 与 209.3B 次请求。
- 背景与归属：OpenRouter 独立发布（2026 年 5 月完成 \$1.13 亿 B 轮融资，8 月获 Stripe 协议收购）；聚合网关立场天然倾向多模型动态路由与降本叙事，样本不含厂商直连订阅与自带密钥（BYOK）。

## 命题界定、主旨定义与操作框架

2026 年大模型商业化面临的首要追问在于：当全网推理 Token 消耗量呈数量级爆发时，行业整体 API 支出为何未能同步线性膨胀，且开源权重模型与闭源前沿模型的量价结构为何出现剧烈分化。OpenRouter 2026 年度报告（覆盖 2024 年 12 月至 2026 年 11 月多模型路由实测）给出了清晰的基线锚点：2025 年 12 月 1 日当周全平台流量为 5.4T tokens（由 Grok 4.1 Fast 以 652B tokens 领跑）；到 2026 年 11 月末，单周流量已跃升至 250T tokens，全年累计流量从 127.1T 暴涨 25 倍至 3.13Q tokens。自 2026 年 9 月 28 日起，每一个完整单周的 Token 消耗量均超过了 2024 年 12 月至 2025 年 11 月的整年总和。

报告以四层可复现的观测框架拆解这场工业化推理周期：第一层通过七信号行为分类器区分 Agentic 与人类对话流量；第二层测算单次请求长度、上下文重读比例与缓存命中率；第三层用 Shapley 归因量化 84% 混价塌陷背后的结构性驱动因子；第四层结合动态路由成本（Routing Cost）与企业护栏（含零数据留存 ZDR）追踪开源与闭源阵营的真实收入留存。

单周流量从 5.4T 跃升至 250T tokens → 全年流量暴涨 25 倍至 3.13Q tokens → ==2026 年 9 月 28 日起单周用量已超越此前一整年总和==

## Agentic 接管流量、Shapley 均价塌陷与量价错配

2026 年 2 月 6 日成为标志性分水岭，Agent 日用量首次超越人类对话。全年 Agentic 流量占比从 2025 年 12 月的 19% 攀升至 2026 年 11 月的 79%，虽仅占 21% 请求次数，却贡献了 54% 平台支出，11 月末单周消耗量达到人类流量的 8.3 倍。2026 年 10 月数据显示，单次 Agentic 请求平均消耗 86,200 tokens，相比人类单次请求约 3,500 tokens 形成 24 倍差距；该差距源于 Agent 工作流平均跨越 112 轮交互、工具调用率高达 80%，在多轮工具调用过程中反复重读历史上下文，使输入占比推高至 99%，Agentic 输入输出比升至 94:1（全平台整体为 45.7），同时推理过程占输出 Token 的 59%。

在价格端，2026 年 1 月至 11 月，付费混价由每百万 tokens \$0.88 跌至 \$0.14（降幅 84%），导致付费 Token 量暴增 52 倍的同时总支出仅增长 8.4 倍。Shapley 归因分解显示，结构性降本远大于厂商牌价下调：Prompt 缓存命中贡献 33 个百分点、流量转向开源模型贡献 28 个百分点、输入偏重结构贡献 16 个百分点，而新模型发布带来的纯降价仅贡献 3 个百分点（如 Claude Haiku 5.5 降 85%、GPT-6 Luna 降 68%、Claude Opus，即 Anthropic 旗舰闭源推理模型系列，其 5.5 版降 20%）。

Prompt 缓存命中（33pp）、开源迁移（28pp）与输入偏重（16pp）叠加 → 混价从 \$0.88 跌至 \$0.14（-84%） → ==付费 Token 量暴涨 52 倍但总支出仅增 8.4 倍==

10 月末 OpenRouter 将路由排序切换为含缓存实时 Routing Cost，推动 GLM（智谱推出的通用语言模型系列）5.3 Flash 等达标供应商中位缓存率达到 91%。与此同时，平台在开源权重与闭源前沿之间呈现鲜明的量价分化：

| 维度 | 开源权重阵营 | 闭源前沿阵营 | 关键分化与代表 |
| --- | --- | --- | --- |
| Token 份额 | 11 月下旬升至 78% | 降至 22% | 中国（China）7 家前十开源实验室占 83%（末 8 周 87%），Meta Llama 跌破 0.1%，Alibaba Qwen3.6 Plus 曾推闭源回调 |
| 支出份额 | 7 月跃升至 29% | 仍占约 75% | DeepSeek V4（深度求索第四代开源模型系列）Flash 11 月占开源流量 65%（全年量 46%、支 31%），Moonshot AI（月之暗面）Kimi K3 走高价路由，MiniMax 与 NVIDIA 分流低价档 |
| 编程与四强 | 11-09 达 34%（Moonshot+Z.ai+DeepSeek） | Anthropic 稳守 42%–54% | GPT-6 Astra 9 月抢单后 Claude Opus 5.5（\$4/\$20）反击，Google Gemini 4 Neon 与 Gemini 4 Argon 11 月拉升份额至 34% |

## 跑分脱节、杰文斯悖论钝化与企业合规溢价

跑分领先与真实流量脱节成为显著特征。Artificial Analysis Intelligence Index 前十名模型中，仅 Claude Opus 5.5 与 Claude Sonnet 5.5 的路由流量超过 1%。同时平台呈现显著的灰姑娘效应（Cinderella）——82% 至 84% 的流量集中在发布不足 3 个月的新模型上，首周尝鲜队列留存率远高于后续队列（例如 GPT-5，即 OpenAI 第五代大语言模型系列，其 GPT-5.6 Luna 首周队列四周留存 34% 对比后续队列 11%）。这背后的隐含假设在于，开发者在路由层对综合延迟、缓存成本与编码实效的敏感度，已高于静态综合跑分排名。

杰文斯悖论（Jevons Paradox）则出现阶段性钝化。自 2026 年 10 月起，平台周支出横盘六周，在 57% 持续扩大 Token 用量的企业中，有 31% 并未增加总支出。这一现象说明缓存复利与开源替代在短期内消化了放量红利；若开源编码支出（已于 11-09 追近至 34%）继续上探，闭源厂商以 22% 流量守住 75% 支出的溢价结构将承受更强挤压。合规层面，零数据留存（ZDR，Zero Data Retention，要求推理供应商不记录或保留提示词与输出）已获 37% 大企业启用，贡献 16% 流量与 22% 支出，说明高客单企业愿为合规支付溢价。

91% 缓存复利叠加开源编码支出追近至 34% → 57% 扩量企业中有 31% 未增加总支出 → ==闭源阵营以 22% 流量守住 75% 支出的溢价结构面临挤压==

## 交叉核查与口径边界

本工作台核查：付费统计仅限 Completions API，剔除免费与 BYOK；Agentic 与 Human 划分属行为聚类，Human 流量中仍有 25% 为结构化输出，实际 Agent 占比可能更高。跨档案比对显示，本报告与库内 Databricks（约 70% 闭源）、Ramp（企业支出趋平）分母不同，且 31% 扩量不增支直接解释了 Ramp 支出趋平现象；OpenAI 末期份额回落仅反映公开聚合路由侧，不可直接等价于直连营收。本工作台推断：聚合路由侧已进入极致比价与 3 个月半衰期轮动周期，闭源厂商唯有依托官方直连大客、ZDR 合规及高频编码闭环才能对冲公开路由层的开源量价侵蚀。

---

## 原文摘录与一手信源存证

> 一、年度数字：25 倍 tokens，9 倍支出 • 总tokens 从 127 万亿增至 3.13 千万亿（25 倍），一年支出增长 9 倍 • 2026 年 11 月最后一个完整周，平台处理 250 万亿 tokens；自 9 月 28 日以来，每个完整周的 tokens 都超过 2024 年 12 月–2025 年 11 月整整一年的量。
> — 原文摘录，文字段落 1；证据 `digest-material-5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc-excerpt-1@1`

> 二、Agents 的崛起 • Agent 已超越人类成为主要 token 消费者：2025 年 12 月 agentic keys 约占 tokens 和支出的五分之一；到 11 月，agentic keys 发送了 79% 的 tokens（12 月为 19%）、54% 的支出，但只占总请求生成数的 21%。
> — 原文摘录，文字段落 2；证据 `digest-material-5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc-excerpt-2@1`

一手材料：

- State of AI 2026 · OpenRouter · [原站](https://openrouter.ai/state-of-ai/2026) · [主体档案：OpenRouter](../entities/companies/OpenRouter.md) · [本地原件](../../../raw/2af239deb887e67a9cead5ce1cdca106efaa697eb47f3c33a24ab3b46871eac1)
  材料版本 `digest-material-2af239deb887e67a9cead5ce1cdca106efaa697eb47f3c33a24ab3b46871eac1@1`；获取方式 `http_full_text`。
  > OpenRouter · December 2026. Published December 2026. Data through 2026-11-30. — 原文提取
  > For agents: every figure's chart data is at https://openrouter.ai/state-of-ai-2026.json. Reading guide: https://openrouter.ai/state-of-ai/2026/llms.txt. — 原文提取

归属与范围：已穿透至 OpenRouter 官方报告原站（https://openrouter.ai/state-of-ai/2026）及 JSON-LD 声明的官方 Markdown 原文（state-of-ai-2026.md）与结构化数据（state-of-ai-2026.json），并交叉核对 OpenRouter 2025 版 100T 报告、Series B 与 Stripe 收购公告及工作台已有 Anthropic S-1/A、Charts of the Week 档案；原微信触发链接已退居 trigger\_source，绝对美元营收规模与 BYOK/直连端数据等未披露口径已显式登记缺口。

来源缺口：

- `not_disclosed`：OpenRouter《State of AI 2026》全篇披露比例、增速倍数（25x tokens、9x spend）与加权单价，但未公布平台绝对美元计费总额、抽成/毛利率及各模型实验室在平台上的绝对美元收入。
- `not_disclosed`：方法论明确限定统计仅覆盖 OpenRouter 路由流量，且 Part III 付费口径排除免费模型、自带密钥（BYOK）、转售商、内部/封禁账户及 Stealth 匿名测试模型，未涵盖 ChatGPT/Claude 官方直连订阅与企业私有协议盘子。
- `unavailable`：报告官网未提供可离线下载的完整 PDF 文档或全量底层 CSV 明细表，Part VIII 中 Fig. VIII.1 与 Fig. VIII.2 仅在交互端及结构化 state-of-ai-2026.json 中暴露完整字段。

[返回赛道总览](../赛道总览.md#digest-5b0a51b5e2a12e28) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
