---
title: "信息量巨大，OpenRouter年度报告"
type: blog_digest
sector: "AI产业与商业"
source: "OpenRouter · State of AI 2026"
published_at: "2026-12-09"
raw_sha256: "5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc"
material_version: "digest-material-5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc@1"
origin_url: "https://openrouter.ai/state-of-ai/2026"
trigger_source: "2030FY"
trigger_url: "https://mp.weixin.qq.com/s/wf8AfTA21IgeHnxfAPcR8w"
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
# 信息量巨大，OpenRouter年度报告

2026-12-09 · OpenRouter · State of AI 2026 · 有来源缺口

[本地原件归档](../../../raw/5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc) · 固定材料版本 `digest-material-5b0a51b5e2a12e28eaeed7c3c4f529d057da234a2a2e3b2788f36b0ef70c2fcc@1` · [一手原站](https://openrouter.ai/state-of-ai/2026) · [触发线索（2030FY）](https://mp.weixin.qq.com/s/wf8AfTA21IgeHnxfAPcR8w)

## 深度拆解与复核

### OpenRouter State of AI 2026 是什么（核心定义）

- ==OpenRouter State of AI 2026（核心定义）==：多模型 LLM API 统一路由平台 OpenRouter 发布的年度平台级推理实证报告，基于 2025 年 12 月至 2026 年 11 月 30 日期间跨越 131 家推理供应商、832 个有流量模型（3,073 个模型-供应商端点）的 3.13 千万亿（3.13Q）tokens 与 2,093 亿（209.3B）次请求，量化拆解自主 Agent 接管推理流量、开源与闭源权重份额错配、Prompt 缓存驱动的单位成本塌陷以及实时多目标路由机制。

### 报告背景、发布主体与立场归属

- 发布主体与历史沿革：OpenRouter 创立于 2023 年初（联合创始人 Alex Atallah、Louis Vichy、Chris Clark），截至 2026 年平台月均处理超 1,000T tokens、服务 1,500 万+ 全球用户。2025 年末 OpenRouter 曾联合 a16z 发布首份 100T Token 年度实证研究《State of AI 2025》；2026 年 5 月 28 日 OpenRouter 完成 CapitalG 领投的 1.13 亿美元 B 轮融资（NVentures、Databricks Ventures、Snowflake Ventures、MongoDB Ventures、ServiceNow Ventures、a16z、Menlo Ventures 参投），2026 年 8 月支付基础设施巨头 Stripe 宣布协议收购 OpenRouter。本次《State of AI 2026》由 OpenRouter 独立署名发布于 2026 年 12 月 8 日（openrouter.ai/state-of-ai/2026）。
- 场景与利益披露：本报告属于第三方聚合网关的生态监测白皮书，其核心商业主张天然倾向「多模型协同（平均付费账户月用 4.6 个模型）、动态路由优于单一模型锁死、缓存优化与开源竞争持续拉低推理成本」的平台中间层立场。数据层面仅反映通过 OpenRouter API 路由的开发者与企业工作负载，对各模型实验室自营直连订阅（ChatGPT/Claude 个人与企业席位）及自带密钥（BYOK）大客户合同存在样本截断。

### 核心实证与边界

- 核心量化实证：2025-12 至 2026-11 平台总 tokens 从 127.1T 增至 3.13Q（同比 +2,365%，25 倍），请求数从 30.1B 增至 209.3B（+595%），账单总支出增长约 9 倍；11 月最后完整周处理 250T tokens（自 9 月 28 日起每个完整周均超过上一年度全年总和，近半数全年 tokens 集中在最后 8 个完整周）。2026 年 2 月 6 日成为 Agent 每日 Token 用量首次反超人类的拐点，11 月 Agentic API keys 贡献 79% tokens 与 54% 支出（仅占 21% 请求生成次数），11 月 23 日当周 Agent 用量达人类的 8.3 倍。1 月至 11 月付费每百万 tokens 混合均价暴跌 84%（\$0.88 降至 \$0.14），付费 tokens 增 52 倍而付费支出增 8.4 倍。
- 样本口径与方法论边界（Part VIII Fig. VIII.2）：报告时间窗为 2024-12 至 2026-11-30（Y1 对比 Y2），周度序列截断至最后完整周（11 月 9 日或 11 月 23 日）。Part III 至 Part V 的「付费使用（Paid Usage）」严格限定 Completions API，剔除了免费模型、BYOK（自带密钥）、转售商、内部/封禁账户以及匿名 Stealth 测试模型。Agentic（>=0.5）、Mixed（0.25–0.5）与 Human（<0.25）依据工具调用率、请求间隔、单会话轮次等 7 项行为信号月度打分界定，属于行为聚类（其中被标为 Human 的请求仍有 25% 请求结构化输出，Agentic 仅 5%，表明部分简单自动化脚本仍被计入 Human 分母，实际 Agent 占比可能更高）。

### Agentic 流量接管与输入输出比结构剧变

1. 长上下文复读与推理主导：2026 年 10 月 Agentic keys 平均单次请求携带 86,200 tokens，为人类的 24 倍（约 3,500 tokens，2025 年 12 月为 11 倍）；单次对话平均 112 轮（人类 6 轮）、工具调用率 80%（人类 1%）、请求间隔中位数 8.5 秒（人类 47 秒）。因 Agent 每步需将历史指令、文件与工具返回重新送回上下文，输入 tokens 在 10 月占 Agentic 总量的 99%，同时单次输出长度自 12 月至 10 月翻倍，其中推理过程（reasoning）占输出 tokens 的 59%。
2. 输入/输出比四倍扩张：付费流量整体输入输出比从 1 月初 11.5 升至 11 月末 45.7；人类 keys 全年稳定在 8:1 左右，而 Agentic keys 从 1 月 61:1 跃升至 11 月 94:1。由于未缓存输入单价约为缓存输入的 8 倍、输出单价高达缓存输入的 28 倍，输入占比飙升机械性地压低了混合单价。
3. 实验室 Agentic 化节奏分化：2025 年 12 月初 Opus 4.5 上线后，Anthropic 全家族 Agentic tokens 占比一周内由 24% 跳升至 42%；Anthropic 与 Moonshot AI 在 1 月均突破 50%；2–3 月小米（41%→89%）与 NVIDIA（46%→88%）放量跟进；DeepSeek 直到 4 月末 V4 Flash 发布才摆脱个位数滞后（4 月 16%→5 月 52%）；OpenAI 于 7–8 月从 44% 升至 71%；截至 11 月仅 Google 整体仍低于 50%，但其最新 Gemini 4 Argon 单模型 Agentic 占比已达 80% 以上。场景分工上，Moonshot AI 72% 分类 tokens 集中于软件工程，Google 软件仅占 17%（数据处理占 31%），OpenAI 数据（38%）与软件（36%）近乎均分，专精模型如 TypeSafe 的 Jev 有 99% 用量属于数据分类任务。

### 开源与闭源：78% 流量 vs 75% 支出的量价错配

![机制横向对比：开源权重阵营 vs 闭源前沿阵营 vs 关键结构变化与代表模型](assets/auto_5b0a51b5_matrix.svg)

| 观察维度 | 开源权重阵营（Open-weight） | 闭源前沿阵营（Closed-weight） | 关键结构变化与代表模型 |
| :--- | :--- | :--- | :--- |
| 平台 Token 份额 | 2025-12-01 占 31% → 2026-11-09 达 73% → 11-23 达 78% | 11 月下旬降至 22%（Stealth 模型另计） | 2 月 Kimi K2.5 与 MiniMax M2.5 首破 50%，3 月因小米 MiMo-V2-Pro 与阿里 Qwen3.6 Plus 闭源版回调至 31%，4 月末永久反超 |
| 平台支出份额 | 3 月前维持约 10%，7 月两周内从 15% 翻倍至 29% | 仍拿走每美元支出的近四分之三（约 75%） | 闭源支出 1 月至 11 月中仍增长超 6 倍（开源支出同期增 26 倍），闭源绝对盘子继续扩大 |
| 编程用例（Tokens） | DeepSeek 全年从 3% 升至 36%（11-09 峰值 38%），9 月下旬起领跑 | 全年 14 个模型轮流周冠（Grok Code Fast 1 前九周起步 42%） | 小米 MiMo-V2.5 连霸 11 周（峰值 44%），腾讯 Hy4 Flash 11-16 当周达 42% |
| 编程用例（Spend） | 11-09 当周 Moonshot AI（13%）+ Z.ai（12%）+ DeepSeek（9%）合计 34%（2025-12 为 4%） | Anthropic 52 周内 44 周第一（1 月 Opus 4.5 占 74% → 11-09 降至 39%） | 仅 4 个非 Claude 模型夺过周冠（GPT-5.2、GLM 5.2、GPT-6 Astra、Gemini 4 Neon 11-23 占 17%） |

- 中国开源实验室占主导与分化：按 Token 计前十大开源实验室中有 7 家位于中国，全期贡献开源 tokens 的 83%（最后 8 周升至 87%）；由于开源权重可由全球任何供应商托管，开发地与推理运行地已解耦（美国阵营中 NVIDIA 于 8 月与 Poolside 达成非独家技术授权）。Meta Llama 从 2025 年 1 月占开源 tokens 三分之一塌陷至 2026 年 11 月不足 0.1%（4 月推闭源 Muse Spark 时已跌破 2%）。DeepSeek 在 3 月一度回落至 17%（落后于 MiniMax 22%、Kimi 19%），凭借 4 月末 V4 Flash 开启 Flash 系列连胜于 11 月攀升至 65%（V4.1 Flash 1017 单周处理近半开源 tokens，全期 DeepSeek 占开源总量的 46% 与开源支出的 31%）；相反小米 MiMo（1 月 15%→2 月 1%）等早期脉冲未能沉淀份额。开源内部同样出现高端化，Moonshot AI 凭借 Kimi K3（均价 \$0.66/M，高于 GPT-6.1 Sol 的 \$0.53/M）以 4% 开源 tokens 拿走 21% 开源支出；NVIDIA 位居开源 Token 第三（Nemotron 3 Ultra 均价低于 \$0.01/M）但支出占比不足 1%。
- 闭源前沿四强拉锯：6 月 Anthropic 在四大闭源实验室（Anthropic、OpenAI、Google、xAI）合计支出中占 68%；9 月 3 日 OpenAI 发布 GPT-6 Astra（标价 \$10/\$50）首月单品拿下四家支出的 15%，将格局压缩至 Anthropic 40% 对 OpenAI 39%；三周后 Anthropic 以不到半价的 Claude Opus 5.5（输入 \$4/M、输出 \$20/M）反击，10 月单品夺下 23% 支出并带回 52% 份额；最后 30 天 Google 凭借 Gemini 4 Neon 在 11 月 9 日至 23 日两周内将四家支出占比从 19% 拉升至 34%（Neon 单品占 12%），同期 OpenAI 从 11 月 2 日的 36% 回落至 22%（期末保留 27%，较一年前 12% 翻倍有余），Anthropic 自 10 月起每周稳守 42%–54%。
- 跑分榜脱节与模型半衰期缩短：Artificial Analysis Intelligence Index 前十名高分模型中，11 月仅 Claude Opus 5.5 与 Sonnet 5.5 在 OpenRouter 取得超过 1% 的 Token 份额（前十中六款发布于 11 月）；排名第 19 位的 DeepSeek V4.1 Flash 1017（有效均价 \$0.02/M，Opus 5.5 为 \$0.59/M，价差 30 倍）与初代 V4.1 Flash 合计处理超三分之一平台流量，而 Opus 5.5 仍以 14% 拿下全平台单模型支出第一。10 月 82%（11 月 84%）的 tokens 流向发布不足 3 个月的模型（2025 年 11 月为 52%），43% 流向不到 1 个月的新模型，超 6 个月老模型份额由 19% 萎缩至 6%。GPT-5.6 Luna 峰值 18% 在两周后腰斩，DeepSeek V4.1 Flash（28%）两周后被 V4.1 Flash 1017（约 20%）分流至 10%。开源模型具备「超生命周期」韧性（DeepSeek 下线 V4 Flash 自营 API 后第三方仍在 11 月中维持 V4 Flash 0731 约 2% 流量），而角色扮演（roleplay）中发布逾一年的 Claude Sonnet 4.5 仍以 17% 居支出榜首。
- 留存与「灰姑娘效应」：2025-12 至 2026-04 首次试用某实验室（月用量 >=100K tokens）的队列中，第 6 个月仍活跃比例最高为 DeepSeek（41%），其后依次为 Google（38%）、Anthropic（37%）、Z.ai（20%）、小米（16%）；后期 5–6 月队列中 DeepSeek 第 3 个月留存达 65% 与 68%（高于 Anthropic 的 51% 与 53%）。跨 11 款主流新模型，首周尝鲜用户的 4 周留存显著高于后续跟进队列（GPT-5.6 Luna 34% vs 11%、Kimi K3 21% vs 10%），且核心切换几乎总由同家族后继版本触发；10 月月支出 >=\$10,000 账户平均使用 44 个模型（6 月为 23 个）。

### 价格暴跌 84% 的 Shapley 分解与 Jevons 悖论十月钝化

- 结构动因压倒官方降价：虽然 11 个主力家族中 7 个后继型号调低标价（Haiku 5.5 较 Haiku 4.5 降 85% 至 \$0.16、GPT-6 Luna 较 GPT-5 mini 降 68% 至 \$0.11、V4.1 Flash 1017 较 V3.2 降 37% 至 \$0.16、Sonnet 5.5 降 34%、Opus 5.5 降 20%；Kimi K3.1 Pro 反涨 175% 至 \$1.91、Gemini 3.8 Flash 涨 38%、GLM 5.3 涨 36%），但 Shapley 分解（1 月 5 日 vs 11 月 9 日）显示，平台 84% 混价跌幅中：Prompt 缓存贡献 33 个百分点（付费输入缓存率 28%→85%）、流量转向开源贡献 28 个百分点、更偏输入的流量形态贡献 16 个百分点，而新模型低价发布仅贡献 3 个百分点。Agentic 流量混价降 88%（\$1.00→\$0.12），而人类流量从 \$0.82 降至 \$0.41，Agent 完成了从最贵到最便宜的反转。
- 实验室定价与用量弹性分化：前十大实验室加权均价跨度达 36 倍（xAI \$0.98、Anthropic \$0.86 至 MiniMax \$0.027）。DeepSeek 降幅达 90%（\$0.34→\$0.03，新品降价贡献 43 点、缓存率 8%→91%）；Anthropic 降 70%（\$2.72→\$0.82，标价下调贡献 31 点，旗舰 Opus 占比升至 47% 与 Haiku 升至 24% 相互抵消）；Moonshot AI 虽因产品上移带来 +62 点压力，仍靠缓存率（37%→91%）与长输入把有效均价压低 30%（\$0.63→\$0.44）；Google 降幅最小仅 27%（\$0.72→\$0.52）。细分任务上，主流文本集中在 \$0.07–\$0.28/M（软件实现占分类 tokens 的 18%、均价 \$0.15），数学逻辑因长推理链达 \$1.01/M，多媒体（图像 \$3.15、视频 \$6.32、语音合成 \$9.53、语音转录 \$10.87）以 1% Token 占 12% 分类支出。
- Jevons 悖论的十月停滞：1 月 5 日至 11 月 23 日付费 tokens +52x、价格 -84%、付费支出 +8.4x；但自 10 月 5 日当周周支出触及 1 月的 8.2 倍后横盘六周（11 月 16 日回落至 7.6 倍而 tokens 从 31 倍续增至 44 倍），11 月下旬月环比支出增速仅低个位数（Token 月环比仍达 33%）。报告指出企业预算约束强化或超低价 Agent 模型（如 \$0.02/M 的 V4.1 Flash 1017）分流高价档需求均可能是原因，并对比 2025 年 10–11 月（约 6 周）与 2024 年末（约 7 周）的两次类似停滞——此前两次停滞后均在四个月内录得约 4 倍反弹。

### 推理市场路由革新与企业护栏行为

- 推理供应商幂律与路由算法重构：活跃服务供应商从 2025 年 12 月 65 家增至 2026 年 11 月 108 家（全年累计 131 家）；单个开源模型平均供应商从 3.3 家升至 4.4 家，按 Token 加权则从 9 家四倍增至 38 家（DeepSeek V4.1 Flash 1017 达 50 家，11 月有效价格跨度达 17 倍，\$0.0064 至 \$0.107/M，加权均价 \$0.019）。前七大开源推理云中六家曾轮流登顶月度第一（MiniMax、Novita、Relace、DeepInfra 等剧烈轮动）。10 月末 OpenRouter 废弃单纯按输入标价排名的旧路由，全面上线综合有效价格（含缓存）、首字延迟与吞吐、稳定性、限流与工具调用格式的「实时 Routing Cost」，将主要流量导向距最优端点 1.3 倍总成本以内的「绿区」（11 月 V4.1 Flash 1017 有 27/51 家供应商进入绿区，GLM 5.3 Flash 有 22/41 家），倒逼高性价比高并发缓存：开源 Agentic 缓存率达标供应商从 1 月 14 家（中位 55%）增至 11 月 75 家（中位 91%），DeepSeek（99%）、Databricks（98%）、Pareto Inference（98%）、Inferact vLLM（96%）领跑，SiliconFlow 从 16% 跃升至 91%、NVIDIA 从 11% 升至 91%。
- 组织多模型采纳与「断路器」护栏：付费账户月均模型数从 1 月 3.2 个升至 11 月 4.6 个；前 10% 初创 11 月单月调用 19 个模型与 8 家实验室（1 月 15/7），前 10% 企业从 14 升至 18 个，约 60% 组织采用「单模型主力 + 周边模型分流」的枢纽-辐条模式。针对 2,734 家连续付费企业（6 月与 11 月均 >=\$100）的追踪显示，57% 增加了日均 Token 用量，但其中 31% 支出持平甚至下降（初创 52% 放量、三分之一未增支）。在 24.7 万条护栏配置中，支出上限最普遍（大企业 49%、初创 46%、开发者 45%），但 10 月 95% 的限额 key 用量保持在上限 80% 以下、仅 2% 触顶，表明预算上限充当防失控断路器（实际生产并未被人为限流）。零数据留存（ZDR）成为大企业核心准入门槛（37% 大企业护栏启用 ZDR；ZDR 账户虽少数却贡献 16% 全平台 tokens 与 22% 支出，较上年 9% 翻倍以上），严格数据区域绑定仍仅占大企业护栏的 4%。

### 跨报告口径核查与工作台既有档案互证

- 2025 版（100T）与 2026 版（3.13Q）演进对照：本工作台核查 OpenRouter 2025 年末与 a16z 合著的 100T 研究（openrouter.ai/state-of-ai），彼时报告曾判断开源权重在 ~30% 份额处达成阶段性均衡；2026 年平台全年体量从 127.1T 放大 25 倍至 3.13Q 后，Agent 长上下文循环与 DeepSeek Flash/Kimi K3 等高性价比模型直接击穿了 30% 均衡线，推动开源 Token 占比冲至 78%，但闭源仍守住近 75% 付费收入，验证商业变现分化进一步拉大。
- 与 Ramp / Databricks 统计分母差异互证：本工作台核查既有导读《Charts of the Week: There is No Gen Z》（2026-11-20）记录的「Databricks 显示 ~70% 闭源占比、Ramp 显示非头部 1% 企业 AI 支出趋平、OpenRouter 显示开源占优」的三方口径冲突——本次一手报告证实三者分别度量不同样本母体：Databricks 偏重企业托管数据与人工端工作流，Ramp 统计企业信用卡全员人头均摊支出，而 OpenRouter 反映开发者与自动化 Agent 的跨供应商 API 路由（剔除 BYOK 与直连席位），因此 OpenRouter 上「57% 企业 Token 扩容但 31% 支出未增」恰好在微观上解释了 Ramp 曲线后段支出平缓的成因（缓存率 91% 与开源替换稀释了单价）。
- 与 Anthropic S-1/A 财报交叉印证边界：工作台已归档的《Anthropic, PBC · SEC Form S-1/A (2026-11-17)》显示 Anthropic 9M26 营收达 332.42 亿美元（2026 年 10 月末 ARR 约 810 亿美元、NRR 约 900%、约 80% 为按量 API 计费）。本工作台推断：OpenRouter 报告中 Opus 5.5 凭 \$4/\$20 标价对冲 GPT-6 Astra（\$10/\$50）并维持 Anthropic 42%–54% 闭源前沿周度份额，印证了 Anthropic 在开发者 API 端的价格与编程粘性；然而 OpenRouter 10 月后周支出放缓及 OpenAI 期末跌至 22%，仅反映公开聚合路由侧的边际竞争与价格弹性，无法直接等同于 OpenAI ChatGPT 企业订阅或直连大客户合同的整体营收停滞。

### 核心观点

- ==观点==：基于 OpenRouter《State of AI 2026》一手实证与工作台跨档案核查，2026 年大模型产业已切换至「自主 Agent 主导 79% Token 消耗、91% 缓存命中与 78% 开源占比将平台混价压低 84%」的工业化推理周期；多模型路由与「绿区」实时成本竞争正在抹平底层同质化算力的超额溢价，而闭源前沿阵营虽以 22% 流量拿走约 75% 支出（Anthropic 暂居 42%–54% 领先），也已面临开源编码支出追近至 34%（仅差 5 个百分点）与企业预算「增量不增支」（31% 扩量企业费用持平或下降）的直接挤压。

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
