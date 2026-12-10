---
title: "快速冲击 750 亿美元估值，Cognition凭什么？"
type: blog_digest
sector: "AI应用与开发工具"
source: "Cognition · Devin · Cognizant · Fortune"
published_at: "2026-11-27"
raw_sha256: "169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d"
material_version: "digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d@1"
origin_url: "https://cognition.com/blog/series-e"
trigger_source: "具身阿尔法"
trigger_url: "https://mp.weixin.qq.com/s/OvCZqKhzlbsnHwg445RwDg"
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
# 快速冲击 750 亿美元估值，Cognition凭什么？

2026-11-27 · Cognition · Devin · Cognizant · Fortune · 有来源缺口

[本地原件归档](../../../raw/169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d) · 固定材料版本 `digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d@1` · [一手原站](https://cognition.com/blog/series-e) · [触发线索（具身阿尔法）](https://mp.weixin.qq.com/s/OvCZqKhzlbsnHwg445RwDg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Cognition（Devin）是什么（核心定义）==：成立于 2024 年 1 月的独立 AI 软件工程实验室（Autonomous AI Software Engineer），以云端隔离虚拟机（VM）、Windsurf 收购整合后的 Devin Desktop（Agent Command Center、Spaces、Agent Client Protocol / ACP）、多模型动态路由（Devin Fusion）与持久编排代理（Devin Bots）构成全生命周期自动化软件交付栈，解决大型组织软件交付产能受制于工程人力与单模型推理成本过高的双重缺口。
- 背景与归属：本文综合 Cognition 官方公告与技术博客（Scott Wu、Jeff Wang 及 The Cognition Team 署名）、Cognizant（Nasdaq: CTSH）联合新闻稿、Fortune 专访（Wen Shao 采写）及 MLQ.ai（Peter Foy 编辑，索引 Bloomberg、Reuters、TechCrunch、The Information、Yahoo Finance 与 SpaceX SEC EDGAR 披露）的一手归档资料。Cognition 在 2026 年 9 月完成由 Andreessen Horowitz（a16z）与 Accel 领投、Founders Fund、General Catalyst、Avenir 等参投的超 \$2B E 轮融资（估值 \$48B），并自建 SWE 系列代码模型同时整合外部前沿模型，商业上既向企业出售按 Agent Compute Units（ACU / ACUs）与 API 计费的云端代理产能，又与上游模型供应商（OpenAI、Anthropic）存在供应链依赖与产品层竞争的双重关系。
- 核心实证与边界：商业端，Cognition 披露年化运行率收入（ARR / Annualized Revenue Run Rate）由 2026 年 5 月的 \$492M 增至 9 月初近 \$900M，并于 2026 年 9 月 25 日突破 \$1B（官方客户涵盖 NVIDIA、GE Aerospace、Citi、Mercedes-Benz、Modal、Rivian、Rohlik、Exa，TechCrunch 另披露 NASA 与 Goldman Sachs）；2026 年 11 月据 Bloomberg 报道正洽谈以 \$75B 估值再融 \$2B 以上。技术与客户实证方面，Devin Fusion 在 FrontierCode 1.1 Extended Benchmark 上以每任务 \$1.35 的成本取得 63.1 分（Extended Score，较同类前沿模型成本低至高 60%，Opus 5 medium 为 \$3.51 / 63.6 分，GPT-5.6 Sol high 为 \$3.41 / 58.7 分）；企业侧公开量化案例包括 Citigroup 14,000 名工程师使用 Devin 并降低 30% 年度科技外包支出、Wayfair 超 1,600 名工程师合并超 40,000 个 PR 且回归测试由 2 周缩至 1 小时、Odyssey Logistics 达成 37% 净成本节约、Tavrn 6 周内合并 PR 中后期 93% 来自 Devin 且告警响应中位数 35 秒。边界与信息缺口如下：Cognition 未公开经审计的 GAAP 确认收入、完整损益表及按产品线或非工程分析场景拆分的独立 ARR；据 MLQ.ai 转引 The Information 报道，其企业业务近 50% 毛利率口径剔除了模型训练成本且存在约 \$800M 年现金消耗与单一大客户约 10% 集中度风险；2026 年 11 月 20 日 Bloomberg 原始报道及 The Information 成本细节受订阅墙限制未能直采，仅通过 MLQ.ai 摘要及通讯社条款交叉核对；此外 Devin Fusion 文中 Fable 5（41% 降本）实测基于 2026 年 6 月 12 日美国政府指令暂停访问前的内部版本。

> 口径与利益披露：Cognition 官方博客与 devin.ai 客户页属于融资、并购与产品营销口径，客户 ROI 数据多源自联合精选案例；Cognizant 新闻稿服务于双方企业交付联合解决方案推广；MLQ.ai 摘要所引用的 The Information 与 Bloomberg 财务估算未经 Cognition 官方审计确认。

<!-- primary-visual-gallery:begin -->
![原站图表 · Chart of monthly Devin usage in Agent Compute Units (ACUs) from August 2025 to August 20…](assets/auto_web_169ee463_fig1.webp)
![原站图表 · An Early Preview of SWE-1.6 and Research Update](assets/auto_web_169ee463_fig2.webp)
![原站图表 · Sidekick architecture: a frontier main agent and a small sidekick agent running in paral…](assets/auto_web_169ee463_fig3.webp)
![原站图表 · Devin Review: AI to Stop Slop](assets/auto_web_169ee463_fig4.webp)
![原站图表 · Devin Review: AI to Stop Slop](assets/auto_web_169ee463_fig5.webp)
![原站图表 · Devin Review: AI to Stop Slop](assets/auto_web_169ee463_fig6.webp)
![原站图表 · Devin Review: AI to Stop Slop](assets/auto_web_169ee463_fig7.webp)
![原站图表 · Devin Review: AI to Stop Slop](assets/auto_web_169ee463_fig8.webp)
![原站图表 · Devin Review: AI to Stop Slop](assets/auto_web_169ee463_fig9.webp)
![原站图表 · How Eight Sleep Uses Devin as a Data Analyst](assets/auto_web_169ee463_fig10.webp)
![原站图表 · How Eight Sleep Uses Devin as a Data Analyst](assets/auto_web_169ee463_fig11.webp)
![原站图表 · How Eight Sleep Uses Devin as a Data Analyst](assets/auto_web_169ee463_fig12.webp)
![原站图表 · How Eight Sleep Uses Devin as a Data Analyst](assets/auto_web_169ee463_fig13.webp)
<!-- primary-visual-gallery:end -->

---

### 一、核心机制与关键数据

#### 1. 融资扩张轨迹与算力成本约束
- 2026 年连续三轮资本推进（[Series E 官方公告](https://cognition.com/blog/series-e)、[1B Run Rate 公告](https://cognition.com/blog/1b-run-rate)、[MLQ.ai 融资报道](https://mlq.ai/news/cognition-is-in-talks-to-raise-at-a-75-billion-valuation-two-months-after-its-48-billion-round/)）：据 Reuters 披露，Cognition 于 2026 年 5 月以 \$26B 估值融资 \$1B；2026 年 9 月 8 日宣布超 \$2B E 轮融资，估值 \$48B，由 Andreessen Horowitz 与 Accel 领投，原有股东 Founders Fund、General Catalyst、Avenir 以及 Benchmark、Bessemer、Kleiner Perkins、Greylock、Lightspeed、Altimeter、Bond Capital、Meritech、Atreides、Valor、T. Rowe Price、Lux、8VC、D1、137 Ventures、DST、Positive Sum、HOF、Soma、BoxGroup、Battery、Ribbit、Swish、Stripes、Definition、Hanabi、Journey、Bain Capital Ventures、Layer Global、A* Capital、Alpha Wave、Alkeon、Diffusion 跟投。过去一年公司在 San Francisco、New York、Austin 总部之外新设 Washington, D.C.、Tokyo、Singapore、London、São Paulo 与 Madrid 办公室。2026 年 11 月 20 日 Bloomberg 报道公司洽谈以 \$75B 估值融资 \$2B 以上（较 \$48B 溢价超 50%），若落地将使 2026 年累计融资超过 \$3B。
- 收入口径与单位经济约束（[MLQ.ai E 轮拆解](https://mlq.ai/news/cognition-raises-more-than-2-billion-at-a-48-billion-valuation-as-ai-coding-competition-widens/)）：年化运行率收入（Annualized Revenue Run Rate）5 个月内从 \$492M（5 月）升至近 \$900M（9 月 8 日）再至 \$1B（9 月 25 日）。TechCrunch 指出 Cognition 未披露具体运行率计算公式（按用量计费 ACU 模式下以单月乘以 12 存在波动性）；\$48B 估值对应约 53 倍 \$900M 运行率。The Information 披露 Cognition 每年向 NVIDIA 租赁服务器集群耗资数亿美元，2026 年现金消耗（cash burn）或达 \$800M，单一未具名客户贡献约 10% 收入，且企业业务近 50% 毛利率未计入自研模型（基于开源方案训练以降低对 OpenAI 与 Anthropic 依赖）的训练成本。

#### 2. 多层次产品与系统工程架构
- Windsurf 并购与 Devin Desktop 桌面指挥中枢（[Windsurf 并购公告](https://cognition.com/blog/windsurf)、[Devin Desktop 发布](https://cognition.com/blog/introducing-devin-desktop)）：2025 年 7 月 14 日 Scott Wu 宣布收购 agentic IDE 厂商 Windsurf（含 IP、商标与团队，100% 员工获得加速归属并取消悬崖期），并入 \$82M ARR（企业级 ARR 季度环比翻倍）、350+ 企业客户及数十万 DAU，同时恢复对最新 Claude 模型的完整访问。2026 年 6 月 2 日 Scott Wu 与 Jeff Wang 发布基于 Windsurf 底座重构的 Devin Desktop，将 Agent Command Center 设为默认界面统一编排本地与云端代理、PR 与上下文；引入 Spaces 实现关联代理间的上下文共享；原生兼容 Agent Client Protocol（ACP），支持任意 ACP-compatible 代理与 Devin 并行运行，同时保留编辑器、扩展、快捷键、LSPs 与终端的向后兼容。
- Devin Fusion：双代理 Sidekick 与压缩期零惩罚路由（[Devin Fusion 技术博客](https://cognition.com/blog/devin-fusion)）：传统单次提问型工具（Cognition 内部曾探索的 Smart Friend 及 Anthropic 的 Advisor 工具）在每次跨模型调用时难以共享缓存上下文，导致高昂的缓存未命中成本。Devin Fusion 在同一任务中并行运行两个具备完整工具链与独立持久化缓存上下文的代理——前沿大模型主代理负责规划、消除歧义与终审，低成本 Sidekick 代理承担机械性编码与测试执行（工程上绕过多数云端输入缓存仅 5 分钟过期的限制）。任务执行中由轻量分类器触发动态中段路由（Dynamic Mid-Session Routing），并选择在上下文压缩（context compaction，本就会触发缓存重算）的节点切换主导模型或升级 Sidekick 模型，避免额外缓存惩罚。内部测试中，开启 Fusion 的用户其合并 PR 中有 88% 完全由自动路由器驱动。
- FrontierCode 1.1 Extended 任务级分化（[Devin Fusion 技术博客](https://cognition.com/blog/devin-fusion)）：2026 年 6 月初版发布时报告降本 35%，8 月 7 日更新数据后在实现类任务上达至高 60% 降本。五个代表性任务揭示了 Sidekick 委派的边界：
  - `search.js` ES6 现代化改造与 Playwright 端到端测试：测试慢而代码简单，交由 Sidekick 跑测试后成本降 62%（\$3.55 降至 \$1.37），得分从 98 升至 100。
  - Mattermost Go 服务端移除 OpenTracing：跨多文件机械删除，成本降 32%（\$3.80 降至 \$2.57），得分 98 变为 97。
  - Python JSON-Schema `oneOf`-with-`const` 生成：中等难度部分完成任务，成本降 38%（\$5.08 降至 \$3.13），得分 54 变为 50。
  - Quarkus 集成 LangChain4j WebSocket MCP 传输：高难度但属机械复用上游代码，成本降 25%（\$5.25 降至 \$3.93），得分由 69 升至 81。
  - TypeScript React/Redux 跨团队搜索开关功能：高度依赖架构判断力，强行委派导致细微意图丢失，成本降 28%（\$6.84 降至 \$4.91），得分从 54 暴跌至 27。
- 多代理隔离、代码审查与持久编排（[Manage Devins](https://cognition.com/blog/devin-can-now-manage-devins)、[Devin Review](https://cognition.com/blog/devin-review)、[Fortune 专访](https://fortune.com/2026/11/17/exclusive-cognition-bets-on-devin-bots-coding-agents-in-challenge-to-anthropics-duet-and-openais-dots/)）：
  - Manage Devins（2026-03-19，Devin Can Now Manage Devins）：主 Devin 作为协调器拆分任务至多个并行子 Devin（适用于全应用 UI/QA 巡检、大规模迁移与安全审计），每个子代理独占隔离 VM、终端、浏览器与独立会话链接，防止单会话上下文堆积退化；协调器可中途发消息纠偏、读取子代理完整执行轨迹、监控 ACU 消耗、休眠或终止实例及定时自检。
  - Devin Review（2026-01-21，AI to Stop Slop）：针对生成代码激增引发的 Code Review 瓶颈与 Lazy LGTM problem，结合 AI + UX 提供逻辑分块重组（超越 GitHub PR 按字母序展示，识别移动/重命名代码）、行内 Ask Devin 对话及按严重度分级的 AI Bug Detection（红/黄/灰 FYI/commentary 三档，补足传统 CI/linting 盲区）。支持 `app.devin.ai/review`、`devinreview.com` URL 替换及 `npx devin-review`。
  - Devin Bots（2026-11-17）：整合 2026 年 7 月收购的 Interaction Company（AI 助手 Poke 开发商）技术，作为持久项目经理以独立成员身份加入 Slack 频道并通过 iMessage 跨团队协作，跨数日或数周维护项目上下文、调动多组 Devin（例如根据 iPhone/iOS 应用变更持续同步构建并更新 Android 版本），并与企业级预算、代码库权限白名单、网络防泄漏规则及自动化回归测试门禁绑定，防范恶意提示注入越权。早期试用客户（Decagon、Fireworks AI、Reducto 等数十家企业）两周内 Bots 用量增长 10 倍。配合此前发布的 Devin Auto-Triage、Devin Security Swarm 与基于 Slack、GitHub、Linear 事件触发的 Automations，Devin 进一步切入后台运维自治；同时官方推进 SWE-1 / SWE-1.6 等自研代码模型迭代，并在内部 Valkey 非原子批处理 API 改造中验证了融合路由。

#### 3. 生产级客户实证与非工程场景外溢
- 大型科技与金融工程改造：
  - Citigroup（[Fortune 专访](https://fortune.com/2026/11/17/exclusive-cognition-bets-on-devin-bots-coding-agents-in-challenge-to-anthropics-duet-and-openais-dots/)）：CEO Jane Fraser 于 2026 年 10 月 13 日财报电话会披露花旗已有 14,000 名工程师使用 Devin，通过将开发工作回流自研，公司年度科技供应商支出（tech vendor spend）同比减少 30%。
  - Wayfair（[Wayfair 客户页](https://devin.ai/customers/wayfair)）：年营收超 \$12B、服务 2,100 万活跃客户与 4,000 万 SKU，在 CTO Fiona Tan 与 Devin Center of Excellence 负责人 Victor Andreoni Paseka 推动下，从 20 人扩展至 100 人试点（含 4 年停滞的 30 TB 本地 SQL Server 数据库迁移），再通过 Okta 对接 200 余个小团队扩至 1,600+ 名工程师，累计合并超 40,000 个 Devin 编写的 PR；履约优化团队（Amanda Holland）将历史订单回放回归测试从 2 周压缩至 1 小时，6 个月周期多承接近 30% 需求，复杂度加权 PR 吞吐量提升 2.78 倍；约 20% 用量来自 Automations（自动化测试量升 9.5 倍），数据库一期 17–20 个库迁移速度达 8–12 倍；Cognition 派遣 FDE（Forward Deployed Engineer）Sam Fertig 驻场支持并上线会话内成本提示与跨团队预算控制。
  - Nubank（[Nubank 客户页](https://devin.ai/customers/nubank)）：作为服务 Latin America 地区 Brazil、Mexico、Colombia 超 1.1 亿客户的 FinServ 银行，面临 8 年历史、超 600 万行代码、依赖链深达 70 层的中心化 ETL 单体拆分（原计划 1,000+ 工程师耗时 18 个月迁移约 100,000 个数据类）。用历史手工迁移样本微调 Devin 后，评估集任务完成分翻倍、单任务耗时从 40 分钟降至 10 分钟（4 倍提速），Devin 还自建识别 `br`/`co`/`mx` 国家后缀的经典脚本固化机械步骤，Data、Collections 与 Risk 部门在数周内完成迁移，Senior Product Manager Jose Carlos Castro 确认交付 8–12 倍工时效率提升与超 20 倍成本节约。同期披露的其他案例包括 Itaú、EBANX（92% 合并 PR 来自 Devin）与 AngelList（Redshift-to-Snowflake Migration 提速 5.2 倍）。
  - Odyssey Logistics & Cognizant（[Cognizant 新闻稿](https://news.cognizant.com/2026-09-23-Cognizant-and-Cognition-put-autonomous-AI-engineering-into-production-at-Odyssey-Logistics,-with-a-37-percent-net-cost-saving)）：Cognizant（CTSH）已培训超 3,000 名员工使用 Devin，内部数据显示发布就绪代码耗时减少超 50%、绿地开发提速 5–6 倍，Americas Head of Software Engineering Group Tarun Kumar 与 Cognition VP Global Partnerships Art Levy 联合推出包含 Frontier AI Cyber Defense 在内的企业服务包。在货运规模超 \$3B 的 Odyssey Logistics，双方先以 21 天独立应用试点验证，随后 7 人 Cognizant 团队借助 Devin 将 Microsoft Access 与 Visual Basic（VBA）旧表单重构为云原生 OdysseyONE 平台（由 Cognizant 架构师逐一审批合并），交付吞吐量提升约三分之一，CIO 兼 CDO Maneet Singh 披露相对传统方案实现 37% 净成本节约。
  - GE Aerospace（[GE Aerospace 客户页](https://devin.ai/customers/geaerospace)）：引擎技术覆盖全球四分之三商业航班，VP Product Management Nate Hicks 与软件业务 President & GM Andrew Coleman 披露产品负责人直接向 Devin 输入复杂需求以生成贴合代码库的用户故事并贯通开发、测试与 DevOps 上线，受限团队近 3 个月用户故事交付能力近 2 倍提升。
- 合规强约束与非工程/数据分析场景延伸：
  - Tavrn（[Tavrn 客户页](https://devin.ai/customers/tavrn)）：仅 8 名工程师支撑约 10 名运营与约 30 名销售（服务 500+ 律所构建 AI-powered Record Retrieval 医疗记录调取设施，累计融资 \$21.6M）。为突破本地 CLI 无法跨团队审计的瓶颈并在 HIPAA 与 PHI-sensitive 合规要求下替代传统 VPN 分发凭证，公司启用独立租户、SSO、完整审计日志与按组织最小权限隔离，首 6 周运行 1,600+ 会话、发起 1,800+ PR（已裁决 PR 合并率约 80%），周合并 PR 从 96 增至 240，最近一个月 93% 合并 PR 源自 Devin，整体产出增至 6 倍（CTO Vitor Vavolizza 估整体杠杆 5–10 倍，Head of Record Retrieval & Member of Technical Staff Alex Pedersen 指出团队以 8 人实现 50 人产出）；接入 Grafana、Sentry、Temporal、PostHog 后近九成生产告警获完整排查、四分之三在 5 分钟内启动、中位数响应 35 秒；运营、客服与销售五分之四（4/5）的跨部门问题由 Devin 直接解答且公司完全省去独立 BI 层。
  - Rohlik Group（[Rohlik 客户页](https://devin.ai/customers/rohlikgroup)）：源于 Czech Republic、覆盖 5 国 12 个履约中心、17,000 个 SKU 与 15 分钟窗配送的生鲜独角兽，内部自研仓储控制系统 Arcos（效率高出同类约 10%）并对外输出技术平台 Veloq。依托 50+ MCP 集成与 Snowflake 语义层实现 SKU-level 预测并嵌入全 SDLC（从 Linear PRD 到自动审查与告警），11 月至次年 8 月工程吞吐翻倍，约 90% 代码由代理生成（约 30% 用量来自业务侧数据分析）；AutoStore 仓储机器人集成 8 个月交付（行业常态 2–3 年，4 倍提速），原型验证从 1 个月缩至 1 天（30 倍提速），购物助手 Maia 处理 90% 客服邮件聊天与 30% 语音沟通并支持基于用户负反馈自动提 PR 修复；Group CTO Michal 与仓储自动化产品负责人 Dalibor Pátek 透露资深工程师已将 80% 时间转向代码审查（配合 Devin Review）。
  - Eight Sleep（[Eight Sleep 客户页](https://cognition.com/blog/how-eight-sleep-uses-devin-as-a-data-analyst)）：Technical Chief of Staff Andrew Foong 2025 年 9 月披露将 Devin 接入 Slack、dbt、Looker/LookML、Snowflake、Amplitude 及 Metabase MCP 作为 Data Analyst 后，几小时完成配置，每周数据功能与排查交付量增至 3 倍，临时取数队列降至接近零，并提出在完全预设表口径与无约束探索（vibe context）之间通过 dbt `meta` 字段与会话反馈循环构建半结构化语义层。

---

### 横向对比

#### FrontierCode 1.1 Extended 基准得分与平均单任务成本（2026-08-07 更新，[Devin Fusion](https://cognition.com/blog/devin-fusion)）

| 模型 / 编排系统 | 基准得分 | 单任务平均成本 | 工程定位与备注 |
| :--- | :--- | :--- | :--- |
| Fable 5 (xhigh) | 64.9 | \$10.53 | 最高分单模型基准；2026-06-12 起受美国政府指令限制通用访问 |
| Opus 5 (medium) | 63.6 | \$3.51 | 前沿单模型基准；Devin Fusion 成本较其低 61.5%（同档位比对至高省 60%） |
| Devin Fusion | 63.1 | \$1.35 | 主代理 + Sidekick 双缓存并行 + 压缩期零惩罚动态路由 |
| GPT-5.6 Sol (high) | 58.7 | \$3.41 | 前沿单模型基准；成本高于 Devin Fusion 约 2.5 倍 |
| Kimi K3 | 58.2 | \$3.12 | 前沿单模型基准 |
| Grok 4.5 (high) | 56.6 | \$1.09 | 低成本单模型基准；得分较 Devin Fusion 低 6.5 分 |

#### 市场定位与估值基准对照（[Fortune](https://fortune.com/2026/11/17/exclusive-cognition-bets-on-devin-bots-coding-agents-in-challenge-to-anthropics-duet-and-openais-dots/)、[MLQ.ai](https://mlq.ai/news/cognition-raises-more-than-2-billion-at-a-48-billion-valuation-as-ai-coding-competition-widens/)）

| 公司 / 产品 | 核心切入形态 | 估值 / 交易口径与收入比对 | 模型与客户控制策略差异 |
| :--- | :--- | :--- | :--- |
| Cognition（Devin / Windsurf / Devin Bots） | 云端隔离 VM + 桌面指挥中枢 + 跨周 Slack/iMessage 持久编排 | 2026-09 融资估值 \$48B（约 53x \$900M ARR）；2026-11 传 \$75B 洽谈（突破 \$1B ARR 后） | 保持独立多模型路由（Fusion）与自研 SWE 模型并行，结合企业权限网关与 FDE 驻场交付 |
| Anysphere（Cursor） | 本地 AI 原生 IDE 为核心阵地 | 2026-08 被 SpaceX 以 \$60B 隐含股权价值收购（春季融资讨论期 >\$2B ARR，约 30x，属并购交易口径） | 侧重开发者交互式高频编码入口；投资方 a16z 与 Accel 在收购后转投 Cognition |
| OpenAI Dots（Codex） / Anthropic Duet（Claude Code） | 基础模型实验室原生内嵌的通用主动型代理 | 依托母公司模型层算力与原生订阅捆绑 | 单一实验室纵向一体化，既是 Cognition 的上游模型供应商，也是工作流层直接竞争对手 |
| GitHub Copilot / Replit | 早期代码补全与云端应用生成工具 | 上市主体或独立高估值平台体系 | 偏重单点编码辅助或轻量应用生成，与 Cognition 面向大型企业后台复杂代码库的多代理自治形成错位竞争 |

---

### 核心观点

- ==观点==：本工作台推断，Cognition 估值半年内从 \$26B 跃升至 \$48B 并冲击 \$75B 的支撑逻辑已脱离单纯代码补全工具叙事，核心定价锚在于其用「混合模型路由器（Devin Fusion）+ 隔离企业网关 + FDE 驻场交付」将上游基础模型能力转化为可审计、可限权的异步组织劳动力，从而实现高客单企业扩张（如花旗 14,000 席与 Wayfair 1,600 席）及向非工程数据分析与跨职能运维（Tavrn、Rohlik）的外溢；但高估值倍数（48x–75x 未经审计运行率收入）对推理与训练算力成本高度敏感，在约 \$800M 年现金消耗与未计入训练成本的约 50% 企业毛利率约束下，若自研 SWE 模型无法持续压低边际推理成本、或 OpenAI Dots 与 Anthropic Duet 凭借上游模型优先访问权与零加价捆绑抢占大型企业后台自动化工作流，Cognition 将面临显著的估值倍数压缩风险。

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
