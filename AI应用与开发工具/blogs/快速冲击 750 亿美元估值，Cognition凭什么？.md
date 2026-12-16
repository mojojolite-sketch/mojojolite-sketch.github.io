---
title: "Cognition（Devin）估值冲击 750 亿美元拆解：10 亿美元 ARR、Devin Fusion 路由与企业交付实证"
type: blog_digest
sector: "AI应用与开发工具"
source: "Cognition · Devin · Cognizant · Fortune"
published_at: "2026-11-27"
raw_sha256: "169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d"
material_version: "digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d@1"
origin_url: "https://cognition.com/blog/series-e"
trigger_source: "具身阿尔法"
trigger_url: "https://mp.weixin.qq.com/s/OvCZqKhzlbsnHwg445RwDg"
trigger_title: "快速冲击 750 亿美元估值，Cognition凭什么？"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["企业交付、评测与FDE治理"]
topic_confidence: 0.4221
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "cloud_microvm_sandbox", "system": "Devin Cloud", "entity": "Cognition", "mechanism": "独立异步云端沙盒配合 Devin Desktop 与 FDE 交付承接企业遗留系统迁移", "metric_or_tradeoff": "Wayfair 1,600+ 工程师合并 40,000+ PR；花旗技术供应商支出降 30%", "source_url": "https://cognition.com/blog/series-e"}, {"layer_id": "model_inference_routing", "pattern_id": "lead_sidekick_fusion", "system": "Devin Fusion", "entity": "Cognition", "mechanism": "前沿模型规划审查配高性价比 Sidekick 执行代码并维护双持久缓存上下文", "metric_or_tradeoff": "单任务成本约 1.35 美元，较高配前沿模型降约 60%", "source_url": "https://cognition.com/blog/devin-fusion"}]
---

<a id="digest-169ee4638425e463"></a>
# Cognition（Devin）估值冲击 750 亿美元拆解：10 亿美元 ARR、Devin Fusion 路由与企业交付实证

2026-11-27 · Cognition · Devin · Cognizant · Fortune · 有来源缺口

[本地原件归档](../../../raw/169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d) · 固定材料版本 `digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d@1` · [一手原站](https://cognition.com/blog/series-e) · [触发线索（具身阿尔法）](https://mp.weixin.qq.com/s/OvCZqKhzlbsnHwg445RwDg)

## 观点

- 观点：Cognition 半年内从 \$26B 冲向传闻 \$75B 估值的定价锚已转向「混合模型路由（Devin Fusion）+ 隔离企业网关 + FDE 驻场交付」的异步组织劳动力，但在约 \$800M 年烧钱与不含训练成本的 50% 毛利约束下，48×–75× 未审计运行率倍数面临上游实验室捆绑与成本挤压风险。
- 定义：成立于 2024-01 的独立 AI 软件工程实验室，以云端隔离 VM、收购 Windsurf 重构的 Devin Desktop、Devin Fusion 与持久编排代理 Devin Bots 构成全生命周期自动化交付栈。
- 背景与归属：综合 Cognition 官方公告、8 家客户案例页、Cognizant 新闻稿、Fortune 专访及 MLQ.ai（转引 Bloomberg/Reuters/The Information）整理；官方案例具商业推广属性，Bloomberg 与 The Information 财务估算未经审计。

<!-- primary-visual-gallery:begin -->
![原站图表 · Chart of monthly Devin usage in Agent Compute Units (ACUs) from August 2025 to August 20…](assets/auto_web_169ee463_fig1.webp)
![原站图表 · An Early Preview of SWE-1.6 and Research Update](assets/auto_web_169ee463_fig2.webp)
![原站图表 · Sidekick architecture: a frontier main agent and a small sidekick agent running in paral…](assets/auto_web_169ee463_fig3.webp)
![原站图表 · Devin Review: AI to Stop Slop](assets/auto_web_169ee463_fig4.webp)
![原站图表 · How Eight Sleep Uses Devin as a Data Analyst](assets/auto_web_169ee463_fig5.webp)
<!-- primary-visual-gallery:end -->

## 三轮估值跃迁、ARR 爬坡与算力单位经济

Cognition 在 2026 年连续推进三轮巨额融资：5 月以 \$26B 估值融 \$1B；9 月 8 日宣布由 a16z 与 Accel 领投（Founders Fund、General Catalyst、Avenir 等跟投）的超 \$2B E 轮，估值 \$48B，并在美英日新巴等地扩设 6 个新办公室；11 月 20 日 Bloomberg 传正洽谈以 \$75B 估值再融 \$2B+。商业侧，年化运行率收入（ARR）从 5 月 \$492M 增至 9 月初近 \$900M，并于 9 月 25 日突破 \$1B（客户涵盖 NVIDIA、GE Aerospace、Citi、Mercedes-Benz、NASA、Goldman Sachs 等）。

但高增长背后存在硬约束：TechCrunch 提示 ACU 按用量计费模式下未公开 ARR 计算公式；The Information 披露公司每年向 NVIDIA 租算力耗资数亿美元、2026 年现金消耗或达 \$800M、单一客户占约 10% 收入，且近 50% 企业毛利率未计入自研 SWE 系列开源底座模型的训练成本。

## 全栈产品架构：Windsurf 整合、Devin Fusion 与 Devin Bots

- Windsurf 与 Devin Desktop：2025-07-14 收购 Windsurf 并入 \$82M ARR 与 350+ 企业客户，2026-06-02 基于其底座发布 Devin Desktop，以 Agent Command Center 统筹本地与云端代理，新增 Spaces 上下文共享并原生兼容 Agent Client Protocol（ACP）。
- Devin Fusion 双缓存路由机制：并行运行前沿主代理与低成本 Sidekick 代理，各自维护持久化缓存绕开 5 分钟过期限制，并精准在上下文压缩（context compaction）节点切换模型实现零缓存惩罚，目前 88% 开启用户的合并 PR 由自动路由器驱动。
- Fusion 降本与架构边界：FrontierCode 1.1 Extended 单任务 \$1.35 得 63.1 分（对比 Opus 5 \$3.51/63.6、GPT-5.6 Sol \$3.41/58.7，最高降本 60%）；但高架构判断任务委派令得分由 54 跌至 27，划清 Sidekick 边界。
- Manage Devins 与 Devin Review：Manage Devins（2026-03）支持主代理调度多台隔离 VM 子 Devin 并监控 ACU；Devin Review（2026-01）以逻辑分块重组与三级 AI Bug Detection 缓解 Lazy LGTM 审查瓶颈。
- Devin Bots 持久项目经理：2026-11-17 整合收购的 Interaction/Poke 技术上线，驻留 Slack/iMessage 跨周推进工程并绑定企业权限与预算门禁，早期客户两周内用量增至 10 倍。

## 生产级客户实证与竞局对照

- 金融与零售案例：Citigroup 14,000 名工程师采用，年度科技外包降 30%；Wayfair 1,600+ 工程师合并 40,000+ PR，回归测试由 2 周缩至 1 小时，复杂度加权吞吐升 2.78×。
- 制造与单体拆分：Nubank 微调 Devin 拆分 600 万行单体，工时提效 8–12×、成本降 20×+；Cognizant 培训 3,000+ 人助 Odyssey Logistics 获 37% 净成本节约；GE Aerospace 用户故事交付近翻倍。
- 合规强约束与非工程外溢：Tavrn（8 名工程师、HIPAA 合规独立租户）近期 93% 合并 PR 来自 Devin、告警响应中位数 35 秒并省去独立 BI 层；Rohlik Group 90% 代码由代理生成、AutoStore 集成由 2–3 年缩至 8 个月；Eight Sleep 接入 dbt/Snowflake/Looker MCP 后每周数据交付增至 3×。

| 公司 / 产品 | 核心切入形态 | 估值与收入口径 | 上下游与控制策略差异 |
| --- | --- | --- | --- |
| Cognition（Devin/Bots） | 隔离 VM + 桌面中枢 + 跨周 Slack 编排 | \$48B（~53× \$900M ARR）；传洽谈 \$75B（破 \$1B ARR） | 多模型路由 + 自研 SWE 模型 + FDE 驻场 |
| Anysphere（Cursor） | 本地 AI 原生 IDE 高频入口 | 2026-08 传被 SpaceX 以 \$60B 隐含股权价值收购（>\$2B ARR） | 交互式开发入口；a16z/Accel 收购后转投 Cognition |
| OpenAI Dots / Anthropic Duet | 基模实验室原生通用主动代理 | 绑定母公司模型与企业订阅 | 既是 Cognition 上游模型商又是工作流层直接对手 |

## 交叉核查与口径边界

本工作台核查确认融资金额、ARR 节点、Fusion 基准及客户公开指标均有一手公告与新闻稿互证；边界在于 Cognition 未公开经审计 GAAP 收入、完整损益表与非工程场景 ARR 拆分，Bloomberg 11-20 原文与 The Information 成本明细受付费墙限制仅经 MLQ.ai 转引，且 Fusion 对照的 Fable 5（64.9 分 / \$10.53）基于 2026-06-12 受限前的内部版本。

---

## 原文摘录与一手信源存证

> 2026 年 11 月 20 日，彭博报道，Cognition 正洽谈以约 750 亿美元估值融资至少 20 亿美元。而仅仅两个月前，a16z、Accel 等领投的 E 轮融资超过 20 亿美元，估值 480 亿美元。
> — 原文摘录，文字段落 1；证据 `digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d-excerpt-1@2`

> 公司成立于 2024 年 1 月。联合创始人兼 CEO Scott Wu 曾联合创办职业社交平台 Lunchclub 并任 CTO。联合创始人兼 CTO Steven Hao 是 Scale AI 的早期工程师，联合创始人 Walden Yan 曾在早期 Cursor 做工程开发。三人都获过国际信息学奥林匹克竞赛金牌。
> — 原文摘录，文字段落 2；证据 `digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d-excerpt-2@2`

一手材料：

- Do it all with Devin: Announcing our Series E · Cognition · [原站](https://cognition.com/blog/series-e) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/8496b2a12c36532ac0542678c6b8866283b338de321bedaf4ab09aa6d8815ea5)
  材料版本 `digest-material-8496b2a12c36532ac0542678c6b8866283b338de321bedaf4ab09aa6d8815ea5@1`；获取方式 `http_full_text`。
  > Cognition has raised over \$2B at a \$48B valuation. The round was led by new investors Andreessen Horowitz and Accel, alongside existing investors Founders Fund, General Catalyst, and Avenir. — 原文提取
  > Software shapes nearly every aspect of modern life. Yet the world’s demand for software far exceeds our capacity to build it. — 原文提取
- Cognition Crosses \$1B in Annualized Revenue Run Rate · Cognition · [原站](https://cognition.com/blog/1b-run-rate) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/c9cc28868841cca5fc636cbede7b63d9424d7104963d61553e13481395d571b9)
  材料版本 `digest-material-c9cc28868841cca5fc636cbede7b63d9424d7104963d61553e13481395d571b9@1`；获取方式 `http_full_text`。
  > Today, Cognition crossed \$1B in annualized revenue run rate. — 原文提取
  > We started Cognition in January 2024 because the world needs far more software than it can build. — 原文提取
- Cognition’s acquisition of Windsurf · Cognition · [原站](https://cognition.com/blog/windsurf) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/c9cdabdb5d8095218fe8bf8c16aa9a4e5218c07122fa7aff46d365bbd05c93a0)
  材料版本 `digest-material-c9cdabdb5d8095218fe8bf8c16aa9a4e5218c07122fa7aff46d365bbd05c93a0@1`；获取方式 `http_full_text`。
  > We’re excited to share that Cognition has signed a definitive agreement to acquire Windsurf, the agentic IDE. — 原文提取
  > The acquisition includes Windsurf’s IP, product, trademark and brand, and strong business. Above all, it includes Windsurf’s world-class people, some of the best talent in our industry, whom we’re privileged to welcome to our team. — 原文提取
- Introducing Devin Desktop · Cognition · [原站](https://cognition.com/blog/introducing-devin-desktop) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/90faae522ee281d3ee2f3462a6a2b68c198f5bed48d90ff67c721711b1cc943c)
  材料版本 `digest-material-90faae522ee281d3ee2f3462a6a2b68c198f5bed48d90ff67c721711b1cc943c@1`；获取方式 `http_full_text`。
  > We’re excited to announce Devin Desktop - the next generation of Windsurf. — 原文提取
  > Earlier this year, we launched Windsurf 2.0 with the Agent Command Center and Devin inside Windsurf. Since then, one thing has become increasingly clear: the work of software engineers is shifting towards agent management. — 原文提取
- Devin Fusion: Frontier Performance at 60% Lower Cost · Cognition · [原站](https://cognition.com/blog/devin-fusion) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/525113bcd819cc0e62b9e241761c4323eba7f0c484ee0ed9c15f050fee93ab04)
  材料版本 `digest-material-525113bcd819cc0e62b9e241761c4323eba7f0c484ee0ed9c15f050fee93ab04@1`；获取方式 `http_full_text`。
  > It's no longer sustainable to use the most expensive models on every task. But existing tools for mixing models suck. They look nice on most benchmarks but fail to write code you'd actually merge. — 原文提取
  > At Cognition, we specialize in routing across frontier models without sacrificing intelligence. — 原文提取
- Devin can now Manage Devins · Cognition · [原站](https://cognition.com/blog/devin-can-now-manage-devins) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/224ebd53c3fc5b58bf66e82ad0acb601d4560487e0a28547e0464094c0a8f7a4)
  材料版本 `digest-material-224ebd53c3fc5b58bf66e82ad0acb601d4560487e0a28547e0464094c0a8f7a4@1`；获取方式 `http_full_text`。
  > Starting today, Devin can break down large tasks and delegate them to a team of managed Devins that work in parallel. — 原文提取
  > Each managed Devin is a full Devin, running in its own isolated virtual machine with its own terminal, browser, and development environment. — 原文提取
- Devin Review: AI to Stop Slop · Cognition · [原站](https://cognition.com/blog/devin-review) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/cd73f1d9b95401f1e6c702723fbeab75a4e3932b71a2de275af1710dc8cd2ade)
  材料版本 `digest-material-cd73f1d9b95401f1e6c702723fbeab75a4e3932b71a2de275af1710dc8cd2ade@1`；获取方式 `http_full_text`。
  > As coding agents proliferate, the # of PRs increases, but the quality of that code can be mixed, and the size of each PR is increasing past maintainers' ability to understand. — 原文提取
  > That's why we built Devin Review, a code review tool that uses state-of-the-art AI + UX to scale human understanding of ever-more-complex code diffs —whether authored by a human, or an agent. — 原文提取
- How Eight Sleep Uses Devin as a Data Analyst · Cognition · [原站](https://cognition.com/blog/how-eight-sleep-uses-devin-as-a-data-analyst) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/8ae8ca1808d01a47fb6549326066af6729fdc0eab87cf93752fe1944c30a52bc)
  材料版本 `digest-material-8ae8ca1808d01a47fb6549326066af6729fdc0eab87cf93752fe1944c30a52bc@1`；获取方式 `http_full_text`。
  > Building the future of sleep requires us to make data-driven product, operations, and finance decisions. But as a small team, we faced a challenge every scaling company knows well: the flood of random data asks . — 原文提取
  > "Can you pull yesterday's sales by channel? Can you check why this number looks off? Can we get a new dashboard for tomorrow's launch" Even with dbt, Looker, and Snowflake powering our analytics stack, these requests piled up. — 原文提取
- How Nubank refactors millions of lines of code to improve engineering efficiency with Devin · Cognition · [原站](https://devin.ai/customers/nubank) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/749e274859bc430c2a5961bca07037926be65325db96fa37de95ee0580cf4bda)
  材料版本 `digest-material-749e274859bc430c2a5961bca07037926be65325db96fa37de95ee0580cf4bda@1`；获取方式 `http_full_text`。
  > Nubank is the largest financial technology bank in Latin America, serving over 110 million customers across Brazil, Mexico, and Colombia since its founding in 2013. — 原文提取
  > One of Nubank’s most critical, company-wide projects for 2023-2024 was a migration of their core ETL — an 8 year old, multi-million lines of code monolith — to sub-modules. — 原文提取
- How Wayfair's 1,600+ engineers went all in on cloud agents · Cognition · [原站](https://devin.ai/customers/wayfair) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/53e459efc18780f54938a261c621f8c654d2d45460025961777475c9c06a60d5)
  材料版本 `digest-material-53e459efc18780f54938a261c621f8c654d2d45460025961777475c9c06a60d5@1`；获取方式 `http_full_text`。
  > Wayfair sells everything for the home to about 21 million active customers, with more than \$12 billion in annual revenue, a catalog of 40 million items, and a supply chain built to move large, bulky products quickly. — 原文提取
  > Fiona Tan, Wayfair's CTO, thinks home may be the hardest category to sell online. Wayfair is determined to make it easier, from helping shoppers discover and find products, to checkout, to delivery. — 原文提取
- How GE Aerospace uses Devin to invent the future of flight · Cognition · [原站](https://devin.ai/customers/geaerospace) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/9dafa33021f2c564c24785aadc62d8c9560bf975d6fbe818c5d15b7c07b71494)
  材料版本 `digest-material-9dafa33021f2c564c24785aadc62d8c9560bf975d6fbe818c5d15b7c07b71494@1`；获取方式 `http_full_text`。
  > GE Aerospace designs, manufactures, and services jet engines and integrated systems for commercial and military aircraft, powering 3 out of every 4 commercial flights worldwide. — 原文提取
  > GE Aerospace has been advancing the technology of flight for more than a century. — 原文提取
- How Rohlik Group is building the agent-driven grocery company · Cognition · [原站](https://devin.ai/customers/rohlikgroup) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/ac52ad5fb2ccdb5e923ac1206017fb4c17308cfb237b08f81fa4215d1be65bbb)
  材料版本 `digest-material-ac52ad5fb2ccdb5e923ac1206017fb4c17308cfb237b08f81fa4215d1be65bbb@1`；获取方式 `http_full_text`。
  > Rohlik Group is an online grocery company operating in five countries, founded in the Czech Republic, that delivers a full weekly shop of 17,000 products within 60 minutes or within 15-minute delivery slots. — 原文提取
  > Rohlik was one of the first unicorns founded in the Czech Republic, and after ten years on the market it remains one of the country's most loved brands. From the outside it looks like a grocery company. — 原文提取
- How Tavrn multiplies output across every function inside HIPAA constraints · Cognition · [原站](https://devin.ai/customers/tavrn) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/c3c1ec509dbfa8a6ab8fdbb9abd2c54933deb74d1b5741617e6bcf19f000da35)
  材料版本 `digest-material-c3c1ec509dbfa8a6ab8fdbb9abd2c54933deb74d1b5741617e6bcf19f000da35@1`；获取方式 `http_full_text`。
  > Tavrn builds AI-powered infrastructure for retrieving medical records across the US, serving 500+ law firms, and has raised \$21.6M since its founding in San Francisco in 2022. — 原文提取
  > Tavrn is building the retrieval layer for medical records in the US, connecting to providers nationwide — from the largest health systems to the long tail of clinics that still rely on fax, paper, and phone calls. — 原文提取
- Cognizant and Cognition put autonomous AI engineering into production at Odyssey Logistics, with a 37 percent net cost saving · Cognizant · [原站](https://news.cognizant.com/2026-09-23-Cognizant-and-Cognition-put-autonomous-AI-engineering-into-production-at-Odyssey-Logistics,-with-a-37-percent-net-cost-saving) · [主体档案：Cognizant](../entities/companies/Cognizant.md) · [本地原件](../../../raw/300af8e4ebe04ed57a6d68024132d866eddee29dbf1d519dd9649f7407aca5a2)
  材料版本 `digest-material-300af8e4ebe04ed57a6d68024132d866eddee29dbf1d519dd9649f7407aca5a2@1`；获取方式 `http_full_text`。
  > Rebuilding Odyssey's transportation management platform from legacy forms into cloud-native software, with Odyssey reporting a 37 percent net cost saving inside a fixed budget and accelerated timeline. — 原文提取
  > Enterprises modernizing their technology estates face a persistent constraint: the work is often well understood, but engineering capacity is scarce and conventional modernization programs can run for a year or more before delivering value. — 原文提取
- Exclusive: Cognition launches Devin Bots to compete with OpenAI's Dots and Anthropic's Duet · Fortune · [原站](https://fortune.com/2026/11/17/exclusive-cognition-bets-on-devin-bots-coding-agents-in-challenge-to-anthropics-duet-and-openais-dots/) · [主体档案：Fortune](../entities/labs/Fortune.md) · [本地原件](../../../raw/5372b71760e6a480bfc1938377ebc470f73ebcf02851ea9165cebb2d4f510b37)
  材料版本 `digest-material-5372b71760e6a480bfc1938377ebc470f73ebcf02851ea9165cebb2d4f510b37@1`；获取方式 `http_full_text`。
  > Cognition’s AI coder just got promoted. The startup, currently valued at \$48 billion, helped kick off the race to build coding agents with its viral product Devin. — 原文提取
  > Devin Bots is Wu’s bet that the smarter AI models get, the more the product built around them matters. — 原文提取
- Cognition is in talks to raise at a \$75 billion valuation, two months after its \$48 billion round · MLQ.ai · [原站](https://mlq.ai/news/cognition-is-in-talks-to-raise-at-a-75-billion-valuation-two-months-after-its-48-billion-round/) · [主体档案：MLQ.ai](../entities/labs/MLQ.ai.md) · [本地原件](../../../raw/26a99c2b73a4bd18bfbabf67ca389250d1f2d82166d62c3fa797669078a2e043)
  材料版本 `digest-material-26a99c2b73a4bd18bfbabf67ca389250d1f2d82166d62c3fa797669078a2e043@1`；获取方式 `http_full_text`。
  > Cognition is in funding talks at a \$75 billion valuation and is considering raising \$2 billion or more, Bloomberg reported, citing people familiar with the matter \[1\] . — 原文提取
  > It raised more than \$2 billion at a \$48 billion valuation in September; it has raised over \$3 billion so far in 2026 \[1\] . — 原文提取
- Cognition raises more than \$2 billion at a \$48 billion valuation as AI coding competition widens · MLQ.ai · [原站](https://mlq.ai/news/cognition-raises-more-than-2-billion-at-a-48-billion-valuation-as-ai-coding-competition-widens/) · [主体档案：MLQ.ai](../entities/labs/MLQ.ai.md) · [本地原件](../../../raw/ad4ab58aa8ec7e285d09e192b377b5a08802d0a08ac38f5166eae49cb3bd20a2)
  材料版本 `digest-material-ad4ab58aa8ec7e285d09e192b377b5a08802d0a08ac38f5166eae49cb3bd20a2@1`；获取方式 `http_full_text`。
  > Cognition raised more than \$2 billion in Series E funding at a \$48 billion valuation, led by Andreessen Horowitz and Accel alongside existing investors Founders Fund, General Catalyst and Avenir. — 原文提取
  > The Information reported that Cognition leases an Nvidia server cluster costing hundreds of millions of dollars annually and could burn \$800 million in cash this year. — 原文提取

归属与范围：已沿微信公众号「具身alpha」（2026-11-27）触发线索穿透抓取 Cognition 官方博客（Series E \$48B、\$1B ARR、Windsurf 收购、Devin Desktop、Devin Fusion、Devin 嵌套管理 / Bots、Devin Review、DeepWiki、Eight Sleep）、Devin 官方客户案例（Nubank、Wayfair、GE Aerospace、Rohlik Group、Tavrn、Linktree）、Cognizant 联合 Odyssey Logistics 新闻稿（2026-09-23）、Fortune 对 Scott Wu 专访及花旗 CEO 电话会披露（2026-11-17）、以及 MLQ.ai 对彭博 11-20 报道与 The Information 口径核查摘要。核查纠正了微信稿在年初 ARR 基数、企业毛利率（不含模型训练成本）与 Devin Fusion 单位成本口径上的压缩或混淆，并新建/补全 Cognition、Devin 系列产品、Windsurf 并购及客户/竞争本体边；Bloomberg 与 The Information 付费墙原文及 Rohlik 4 月单月会话细节按未获取/待核验保留缺口。

来源缺口：

- `unavailable`：2026-11-20 Bloomberg 关于 Cognition 正洽谈以约 750 亿美元估值融资至少 20 亿美元的原始报道，以及 The Information 关于企业毛利率近 50%（剔除模型训练成本）、数亿美元 NVIDIA 集群租赁与约 8 亿美元年现金消耗、单一客户占约 10% 收入的原文受付费墙限制未能直采，当前以 Reuters/TradingView 通讯社标题与 MLQ.ai 摘要交叉核对。 [线索](https://mlq.ai/news/cognition-is-in-talks-to-raise-at-a-75-billion-valuation-two-months-after-its-48-billion-round/)
- `not_disclosed`：Cognition 未公开经审计 GAAP 收入、完整损益表、DANA 数据分析与非工程用例的独立 ARR 拆分，亦未官方披露 2026 年底超越 20 亿美元 ARR 的书面指引（The Information 对年底运行率的市场估算口径差异极大）。 [线索](https://cognition.com/blog/series-e)
- `pending_verification`：触发微信稿提及的「2026 年初披露 ARR 1 亿美元」「Rohlik 于 2026-04-24 披露前一个月 371 名员工发起 1,500 次数据分析会话」「2025 年 12 月开放 DANA」「美国劳工统计局 2025 年 5 月编程岗位约 3,000 亿美元 vs 管理商业金融岗位约 2.6 万亿美元年工资总额」未在本次抓取的 Cognition 客户页直接列示，待对照 2026-04 原始发布及 BLS OES 统计表补核。 [线索](https://devin.ai/customers/rohlikgroup)

[返回赛道总览](../赛道总览.md#digest-169ee4638425e463) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
