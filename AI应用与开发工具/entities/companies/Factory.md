# Factory

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：—
- 关联账号与官方入口：
  - official\_site（Factory）：[机构／作者主页](https://factory.com/) · 登记对象 `digest-publisher-d541ce1d1f6fc8bb37bc5f49`

<!-- curated-profile:begin -->
## 公司概况与核心档案

- 创立与创始团队：Factory（Factory AI）于 2023 年 4 月在旧金山创立，联创兼 CEO Matan Grinberg 此前在 UC Berkeley 攻读理论物理 PhD（据 [TechCrunch 2026-09-30 报道](https://techcrunch.com/2026/09/30/factory-ceo-just-accused-his-vc-board-advisor-of-spying-for-cognition/)，因冷邮件结识同专业背景的 Sequoia Capital 合伙人 Shaun Maguire 后退学创业）；联创兼 CTO Eno Reyes 此前在 Hugging Face 与 Microsoft 担任机器学习/数据科学家（[TechCrunch 2023-11-02](https://techcrunch.com/2023/11/02/factory-wants-to-use-ai-to-automate-the-software-dev-lifecycle/)）。自 2023 年在主页提出「The future is IDE-free」起，Factory 主攻端到端软件研发周期自主代理（Droid），涵盖需求拆解、编码、测试、PR 审查、活文档与线上排障。
- 融资阶梯与双重绑定资本（12 个月估值由 \$300M 跃升至 \$5B）：
  - Seed（2023-11-02）：融资 \$5M，Sequoia Capital 与 Lux Capital 领投，SV Angel、BoxGroup 及个人投资方 Ali Ghodsi（Databricks）、Clem Delangue（Hugging Face）等参投（[官方 Seed 公告](https://factory.com/news/announcing-our-5m-fundraise)）。
  - Series A（2024）：完成 \$15M A 轮融资，Sequoia Capital 继续领投。
  - Series B（2025-09-25）：融资 \$50M、投后估值 \$300M，NEA 领投，Sequoia、NVIDIA、J.P. Morgan、Abstract Ventures、Mantis VC 及 Frank Slootman、Nikesh Arora、Aaron Levie 参投；披露 2025 全年保持 200% 季度环比增速，早期企业客户包括 MongoDB、EY、Bayer、Zapier、Clari（[官方 B 轮公告](https://factory.com/news/series-b)，[NEA 投资笔记](https://www.nea.com/blog/factory-the-platform-for-agent-native-development)）。
  - Series C（2026-04-16）：融资 \$150M、投后估值 \$1.5B，Khosla Ventures 领投（Keith Rabois 入董事会），Sequoia、Blackstone、Insight Partners、Evantic、20VC、NEA、Mantis VC 跟投；披露前连续 6 个月收入月环比翻倍、数十万名开发者日常使用并发布 Factory 2.0（[官方 C 轮公告](https://factory.com/news/series-c)）。
  - 2026-09 增资（2026-09-15）：融资 \$200M、投后估值 \$5B（累计融资超 \$400M），参投方包含 Blackstone、Khosla Ventures、Sequoia、Insight Partners、Evantic、Sound Ventures、NEA、Mantis VC 与 Clearlake（[官方 \$5B 公告](https://factory.com/news/5-billion-valuation)）。其中 NVIDIA（自 B 轮起）与 Blackstone（自 C 轮起）形成「投资方+企业部署客户」双重绑定；Sound Ventures 参投早于其合伙人 Alex Heath 发布《Sources》专访仅 14 天。
- Factory 2.0 技术栈与公开实测基准：
  - 产品组件矩阵：以 Droid 为统一入口（Terminal CLI、Desktop、Web、Slack、Linear、GitHub/GitLab），下设四核心层——① Factory Router（异构商用与开源模型动态路由，Custom Models 自带权重/API 当前仅限 Droid CLI 与 Desktop，托管 Web/移动端尚未开放）；② Droid Computers（2026-04-22 发布，云端托管与 BYOM 本地工作站双形态，跨异步长会话保留文件系统、环境变量、凭证与进程内存，见 [Droid Computers 公告](https://factory.com/news/droid-computers)）；③ Missions & Automations（多代理长周期异步交付）；④ Code Review、AutoWiki 与 Agent Readiness（自动化 PR 门禁、代码库活文档与仓库可读性评分）。企业部署支持本地、私有云与气隙（air-gapped）环境（[Factory 官网](https://factory.com/)）。
  - Code Review Benchmark（2026-04-29）：评测 13 款模型在 Sentry、Grafana、Keycloak、Discourse 与 Cal.com 五大开源仓库共 50 个真实 PR 的缺陷检测表现（高推理预算每题测至少 3 次、LLM 裁判对照人工金标）：GPT-5.2 均值 F1 居首达 60.5% ± 3%（Precision 65%、Recall 57.6%，单 PR \$1.25），Claude Opus 4.6 为 59.8% ± 2.1%（\$3.11/PR），Opus 4.7（55.9%、\$4.18/PR）与 GPT-5.5（47.9%、\$5.63/PR，4.2M tokens/PR）边际收益递减；低价梯队 Kimi K2.5（51.9% ± 1.6%、\$0.41/PR，Precision 71.5%）、Gemini 3 Flash（49.5%、\$0.34/PR）与 MiniMax M2.7（45.6%、\$0.15/PR）体现帕累托性价比区间，单模型价格仅解释约 21% 质量方差（[Code Review Benchmark](https://factory.com/news/code-review-benchmark)）。
  - Terminal-Bench 与缓存失效边界（2025-09 起至 2026-10 更新）：Core v0.1.1（80 题）上 Droid 配 Opus 4.1 达 58.75%（图表 58.8%），领先同模型 Claude Code（43.2%）与 Codex CLI（42.8%）；Terminal-Bench 4（厂商自测口径）中 Droid 配 Opus 5.5 达 65.2%（\$4.73/任务，对比 Cursor 62.1%、OpenCode 62.1%、Devin 59.6%、Claude Code 57.6%），配 GPT-6.1 Sol 达 57.6%（\$0.79/任务）。Terminal-Bench 2（89 题）上 Factory Router 达 Opus 4.7 基线通过率的 99% 且全会话省本 20%、生产总账单降 43%；但 2026-08 内部实验同时披露，会话中途将强模型切换至弱模型会击穿既有 Prompt Cache，引发前缀重算惩罚（[Terminal-Bench 官方对比](https://factory.com/articles/terminal-bench-agent-comparison)）。
- 商业客户、估值边界与 Cognition 竞品冲突：
  - 客户与估值透明度：\$5B 融资时列明大型客户覆盖 RBC、Blackstone、NVIDIA、Palo Alto Networks、Adobe、Adyen、HP、Wipro、DoorDash、T-Mobile、MongoDB、EY、Bayer、Zapier、Clari；但 B 轮 31x 交付提速与 C 轮「连续 6 个月月环比翻倍」均未附绝对 ARR 与样本分母，官方亦未披露净毛利率与私有库 PR 合入率。按第三方数据库 Dealroom 对其 \$50M–\$100M 年收入估算，\$5B 估值隐含 50–100 倍市销率，容错空间高度依赖大客净扩与多模型透传后的真实留存毛利。
  - 2026-09-30 Chris Degnan 倒戈风波：前 Snowflake 首任销售及十年 CRO Chris Degnan 于 [2025-11-06](https://factory.com/news/degnan) 出任 Factory 顾问及董事会观察员；在《Sources》专访上线次日（2026-09-30），Factory CEO Matan Grinberg 公开指控其与 [Cognition](Cognition.md) 密谈并发出解雇声明，约 1 小时后 Cognition 宣布任命 Chris Degnan 为 CRO（Degnan 与 Scott Wu 否认不当行为并称已于周一主动辞任）。事件引爆共同股东 Khosla Ventures 内部分歧——Vinod Khosla 公开称 Factory 为「挣扎中的二线竞品（struggling second tier competitor）」，而 Keith Rabois 公开力挺 Factory（[TechCrunch 2026-09-30](https://techcrunch.com/2026/09/30/factory-ceo-just-accused-his-vc-board-advisor-of-spying-for-cognition/)）。相比估值 \$48B（传以 \$75B 洽谈）、自建 SWE 模型并重资本绑定 CoreWeave/Cerebras 的 [Cognition](Cognition.md)，Factory（\$5B）以模型中立控制面+气隙合规切入大客，直接面对基础模型原厂 CLI 内嵌持久沙盒与企业直客争夺双重挤压。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [NVIDIA](../companies/NVIDIA.md) · 投资 / 领投 [2025-09-25..至今]（rule_verified/verified）
- ← Eno Reyes · 创立 · Co-founder & CTO（rule_verified/verified）
- ← Khosla Ventures · 投资 / 领投 [2026-04-16..至今]（rule_verified/verified）
- ← Matan Grinberg · 任职 / 隶属（decision1_verified/verified）
- → [Cognition](../companies/Cognition.md) · 竞争 / 对标（rule_verified/verified）
- ← [Sequoia Capital](../companies/Sequoia%20Capital.md) · 投资 / 领投 [2023-11-02..至今]（rule_verified/verified）
- ← [NEA](../funds/NEA.md) · 投资 / 领投 [2025-09-25..至今]（rule_verified/verified）
- ← Blackstone · 投资 / 领投 [2026-04-16..至今]（rule_verified/verified）
- ← Chris Degnan · 任职 / 隶属 · Advisor & Board Observer（曾任） [已离任/曾任 · 截止 2026-09-30]（rule_verified/verified）
- ← Matan Grinberg · 创立 · Co-founder & CEO（rule_verified/verified）
- ← Sound Ventures · 投资 / 领投 [2026-09-15..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [AI coding CEO isn't sure "engineering" will exist in the future](../../blogs/AI%20coding%20CEO%20isn%27t%20sure%20_engineering_%20will%20exist%20in%20the%20future.md)

2026-11-28 · 来源：Sources (Alex Heath) · Factory · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/AI%20coding%20CEO%20isn%27t%20sure%20_engineering_%20will%20exist%20in%20the%20future.md) · [微信原件](../../../../raw/14c56442fc9a8c3056c22a0b1e2db4abf9e66140d0ca5c90bee9ba51a64e7033) · 固定版本 `digest-material-14c56442fc9a8c3056c22a0b1e2db4abf9e66140d0ca5c90bee9ba51a64e7033@1`

> 【信源巡检核心摘要】 Thanks to the show's premier sponsors: Granola, Atlassian, and Mercury.

关联一手材料：

- Factory | Agent-Native Software Development（Factory）· [原站](https://factory.com/) · [本地原件](../../../../raw/5c23422dc8c1b436009ac259673e5e00be3d0ee6fc002cf15631f5986e72bde1) · 版本 `digest-material-5c23422dc8c1b436009ac259673e5e00be3d0ee6fc002cf15631f5986e72bde1@1`
  > A I C o d i n g A g e n t s f o r t h e E n t e r p r i s e M o d e l a g n o s t i c . D e p l o y e d a n y w h e r e . — 原文提取
- Factory raises \$200M at \$5B valuation（Factory）· [原站](https://factory.com/news/5-billion-valuation) · [本地原件](../../../../raw/c015521878bcc9f5afcb25784a97ec45cb92a7c3d55c049606024cb9f3d68d1c) · 版本 `digest-material-c015521878bcc9f5afcb25784a97ec45cb92a7c3d55c049606024cb9f3d68d1c@1`
  > Go back Factory raises \$200M at \$5B valuation By Matan Grinberg, Eno Reyes - September 15, 2026 - 1 minute read Company Share Factory has raised \$200M at a \$5B valuation to scale self-improving software development in the enterprise. — 原文提取
- Factory raises \$150M Series C（Factory）· [原站](https://factory.com/news/series-c) · [本地原件](../../../../raw/f30992024860705e83c9972560df3a3a50b2a33a8662a840cbeaf050594ffd10) · 版本 `digest-material-f30992024860705e83c9972560df3a3a50b2a33a8662a840cbeaf050594ffd10@1`
  > Go back Factory raises \$150M Series C By Matan Grinberg, Eno Reyes - April 16, 2026 - 2 minute read Company Share Update: Factory has raised a new \$200M round at \$5B valuation. — 原文提取
- Factory Raises \$50M Series B（Factory）· [原站](https://factory.com/news/series-b) · [本地原件](../../../../raw/1b7b707459159591211d84a57b7ef5df7c85c9c2e46bd2c859bc9876d604f852) · 版本 `digest-material-1b7b707459159591211d84a57b7ef5df7c85c9c2e46bd2c859bc9876d604f852@1`
  > Go back Factory Raises \$50M Series B September 25, 2025 - 1 minute read Company Share Factory Raises \$50M Series B We have raised \$50M for our Series B at a valuation of \$300M. — 原文提取
- Announcing our \$5M fundraise from Sequoia and Lux to Bring Autonomy to Software Engineering（Factory）· [原站](https://factory.com/news/announcing-our-5m-fundraise) · [本地原件](../../../../raw/67fc4d8f4ba960ab5deaf41eb042e0425065732ff25e2fca95a38bc3fbd5bafc) · 版本 `digest-material-67fc4d8f4ba960ab5deaf41eb042e0425065732ff25e2fca95a38bc3fbd5bafc@1`
  > Go back Announcing our \$5M fundraise from Sequoia and Lux to Bring Autonomy to Software Engineering November 2, 2023 - 1 minute read Company Share Software is the foundation of modern society. — 原文提取
- Which Model Reviews Code Best? | Factory Research（Factory）· [原站](https://factory.com/news/code-review-benchmark) · [本地原件](../../../../raw/ba752623d52d4e6339bd8600ed1ad012a5b7e54d227496db8b258cddb2b41ec6) · 版本 `digest-material-ba752623d52d4e6339bd8600ed1ad012a5b7e54d227496db8b258cddb2b41ec6@1`
  > Go back Which Model Reviews Code Best? By Factory Research, Nizar Alrifai - April 29, 2026 - 4 minute read Research Share Every code review Droid produces is backed by a model. — 原文提取
- What is the best harness for AI coding? | Factory（Factory）· [原站](https://factory.com/articles/terminal-bench-agent-comparison) · [本地原件](../../../../raw/f08632cfcb0738da72c584e612b4c1dd0ec82a7dda3d3e1763e12019b87fe9f1) · 版本 `digest-material-f08632cfcb0738da72c584e612b4c1dd0ec82a7dda3d3e1763e12019b87fe9f1@1`
  > All articles AI Coding Agents Testing What is the best harness for AI coding? — 原文提取
- Droid Computers | Factory（Factory）· [原站](https://factory.com/news/droid-computers) · [本地原件](../../../../raw/ddfa4128ea0d58cfc63bbbaff41865b186e4c0b7a046835a65e05ca751515de6) · 版本 `digest-material-ddfa4128ea0d58cfc63bbbaff41865b186e4c0b7a046835a65e05ca751515de6@1`
  > Go back Droid Computers By Factory Team - April 22, 2026 - 3 minute read Product Share Today, we're opening up access to Droid Computers : persistent machines for remotely orchestrating Droids. — 原文提取
- Welcome Chris Degnan | Factory（Factory）· [原站](https://factory.com/news/degnan) · [本地原件](../../../../raw/9a6f75d9c7784eac0a1ce3d27c08c6c65225eacd70963fbf9abc7a618a39ba13) · 版本 `digest-material-9a6f75d9c7784eac0a1ce3d27c08c6c65225eacd70963fbf9abc7a618a39ba13@1`
  > Go back Welcome Chris Degnan November 6, 2025 - 1 minute read Company Share Welcome Chris Degnan We are excited to share that Chris Degnan is joining Factory as an advisor. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：YouTube Shorts 原切片 extD2yfr2uc 字幕接口遭反爬拦截，且完整节目视频 IMxtXy2SnH0 在无浏览器 Cookie 环境下触发人机校验拦截，完整视频逐字稿仍未直接取回 [线索](https://www.youtube.com/watch?v=IMxtXy2SnH0)（关联：[《AI coding CEO isn't sure "engineering" will exist in the future》](../../blogs/AI%20coding%20CEO%20isn%27t%20sure%20_engineering_%20will%20exist%20in%20the%20future.md)）
- `unavailable`：Sources (Alex Heath) Substack 页面完整播客逐字稿位于付费订阅墙后，公开页仅展露 4,907 字符节目纲要与核心引述 [线索](https://sources.news/p/factory-ceo-agi-is-already)（关联：[《AI coding CEO isn't sure "engineering" will exist in the future》](../../blogs/AI%20coding%20CEO%20isn%27t%20sure%20_engineering_%20will%20exist%20in%20the%20future.md)）
- `not_disclosed`：Factory 官方及 \$5B 融资新闻稿未披露经审计 ARR（第三方 Dealroom 估测区间为 \$50M–\$100M）、企业业务净毛利率（多模型透传后抽佣留存），以及金融/大型企业私有仓库上的真实 PR 端到端合并通过率（关联：[《AI coding CEO isn't sure "engineering" will exist in the future》](../../blogs/AI%20coding%20CEO%20isn%27t%20sure%20_engineering_%20will%20exist%20in%20the%20future.md)）

- [《AI coding CEO isn't sure "engineering" will exist in the future》](../../blogs/AI%20coding%20CEO%20isn%27t%20sure%20_engineering_%20will%20exist%20in%20the%20future.md)：已完成 Canonical 导读就地实证复核：补齐 Factory 创立与 5 轮融资背景（Seed \$5M → \$50M@\$300M → \$150M@\$1.5B → \$200M@\$5B）、Code Review 13 模型 F1/成本基准（GPT-5.2 60.5% @ \$1.25/PR vs MiniMax M2.7 45.6% @ \$0.15/PR vs GPT-5.5 47.9% @ \$5.63/PR）、Terminal-Bench 4 对比、Sound Ventures 于 2026-09-15 参投即先于 09-29 访谈的利益关联，以及次日（09-30）前顾问 Chris Degnan 离任转投 Cognition 任 CRO 风波。
