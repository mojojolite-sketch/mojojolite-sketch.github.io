---
title: "Notion 第四章：从协作工作台转向多方 Agent 共享上下文层与组织重构"
type: blog_digest
sector: "AI应用与开发工具"
source: "Notion"
published_at: "2026-12-11"
raw_sha256: "4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7"
material_version: "digest-material-4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7@1"
origin_url: "https://www.notion.com/blog/the-next-era-of-notion"
trigger_source: "深思圈"
trigger_url: "https://mp.weixin.qq.com/s/Rd9Nn05TCbLBFqjS0ABygg"
trigger_title: "Notion 创始人：AI 时代最大的缺口，已经不在模型本身了"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "创始人与产品增长"
secondary_topics: ["企业交付、评测与FDE治理"]
topic_confidence: 0.5401
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "parallel_readonly_subagent", "system": "Meta Data Pipeline Context Engine", "entity": "Meta", "mechanism": "调度50余个分工明确的只读与审查Agent遍历4个仓库与4100余个文件，提炼59份约1000 Token的精简导航文件并定期自检修复过期路径。", "metric_or_tradeoff": "模块AI导航覆盖率由5%升至100%，沉淀50余条隐性规则，初步测试单任务工具调用与Token减少约40%。", "source_url": "https://engineering.fb.com/2026/04/06/developer-tools/how-meta-used-ai-to-map-tribal-knowledge-in-large-scale-data-pipelines/"}, {"layer_id": "sandbox_isolation", "pattern_id": "cloud_microvm_sandbox", "system": "Stripe Kai Knowledge AI Platform", "entity": "Stripe", "mechanism": "基于Kubernetes每会话隔离沙盒与虚拟文件系统接入1000余项技能，并在底层强制实施任务级跨客户上下文访问隔离边界。", "metric_or_tradeoff": "上线后全员周活达83%，单次会话支持932轮长程协作，但千余技能的路由精度与持续治理成本显著上升。", "source_url": "https://stripe.dev/blog/meet-stripes-knowledge-ai-platform"}, {"layer_id": "state_lineage", "pattern_id": "deterministic_ontology_boundary", "system": "Notion Context Layer and Custom Agents", "entity": "Notion", "mechanism": "以结构化文档与数据库为权限受控上下文底座，通过双向MCP连接150余种外部工具并结合Auto模型路由与写前确认门禁。", "metric_or_tradeoff": "外部MCP调用量年增60倍、内部AI用量增9倍，支持24小时长程任务，但按Credits计量带来毛利波动与审计压力。", "source_url": "https://www.notion.com/blog/the-next-era-of-notion"}, {"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Uber Agentic Software Factory", "entity": "Uber", "mechanism": "将本地与云端Agent嵌入CI自愈、AI代码审查与人工升级闭环，并以CLI延迟解析工具Schema及上下文图谱压缩单轮Token消耗。", "metric_or_tradeoff": "超70% PR关联Agent且日均执行超3万次技能，周请求量增9.4倍而总AI支出自4月起保持平稳。", "source_url": "https://www.uber.com/us/en/blog/efficient-software-factory/"}]
---

<a id="digest-4f054fd0dfb93350"></a>
# Notion 第四章：从协作工作台转向多方 Agent 共享上下文层与组织重构

2026-12-11 · Notion · 有来源缺口

[本地原件归档](../../../raw/4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7) · 固定材料版本 `digest-material-4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7@1` · [一手原站](https://www.notion.com/blog/the-next-era-of-notion) · [触发线索（深思圈）](https://mp.weixin.qq.com/s/Rd9Nn05TCbLBFqjS0ABygg)

## 观点

- 观点：Notion 第四章卡位==多方 Agent 共享的企业级上下文与权限控制层==（外部 MCP 调用年增 60 倍印证需求），但大企业渗透受限于托管安全顾虑、席位与 Credits 预算互搏及界面管道化风险。
- 定义：Notion 自 2026-11 确立第四阶段定位，借双向 MCP（150+ 工具）与 Custom Agents 连接 Claude Code、Codex 等外部 Agent，填补基础模型与分散企业上下文的缺口。
- 背景与归属：基于 Notion CEO Ivan Zhao《The Next Era of Notion》（2026-11-05）及 Meta/Stripe/Uber 工程实践；利益披露：Ivan Zhao 在 \$110 亿估值重构期发声具明确生态卡位意图。

<!-- primary-visual-gallery:begin -->
![原站图表 · The most popular form of AI today look like Google search of the past. To quote Marshall…](assets/auto_web_4f054fd0_fig1.webp)
![原站图表 · A 1970s Scientific American study on locomotion efficiency inspired Steve Jobs's famous…](assets/auto_web_4f054fd0_fig2.webp)
![原站图表 · Organizational chart for the New York and Erie Railroad, 1855. The modern corporation an…](assets/auto_web_4f054fd0_fig3.webp)
![原站图表 · Write a skill once. Use it with every agent.](assets/auto_web_4f054fd0_fig4.webp)
![原站图表 · See every change by every person and agent](assets/auto_web_4f054fd0_fig5.webp)
![原站图表 · Don’t pay twice.](assets/auto_web_4f054fd0_fig6.webp)
![原站图表 · Column permissions in databases](assets/auto_web_4f054fd0_fig7.webp)
![原站图表 · Reintroducing synced databases](assets/auto_web_4f054fd0_fig8.webp)
<!-- primary-visual-gallery:end -->

## 一、十三年四章演进与上下文缺口

Ivan Zhao 借 David Bowie 第十三年迁柏林转型隐喻 Notion 第十三年重塑，划分四阶段：

- 第一章（2013–2018）：个人计算理想折戟，废弃可视化编程与效率工具，迁往日本京都重写代码推出 Notion 1.0 存活。
- 第二章（2018–2022）：Notion 2.0 将文档与通用数据库合一确立 PMF，全球社区驱动增长，至今约 70% 业务在美国以外。
- 第三章（2022–2026）：2022 年底防御性入局 AI，演进至企业搜索、会议纪要与 Notion 3.0 Agents；2026-02 上线 7×24 Custom Agents（公测逾 21,000 个，Ramp 超 300 个，Remote 派单每周省 20 小时），5 月启用 Notion Credits。
- 第四章（2026 年起）：每日新建页面约半数由 AI 生成，过去一年内部 AI 用量增 9 倍，而外部工具经 MCP 读写 Notion 暴涨 ==60 倍== → 2026-10 预置连接超 150 个外部工具，定位中立共享上下文底座。
- 办公与编程环境分化：联合创始人 Simon Last 可并行调度三四个 coding agent，因代码库与编译器构成闭环；而立项文档散落于 Slack、看板与隐性默契中，缺乏收敛上下文则高智商模型难以承接实际事务。

## 二、巨头自建上下文基建与中小企业缺口

头部科技公司已验证上下文层与权限护栏的决定性作用，同时暴露出极高自建门槛：

- Meta 隐性知识地图（2026-04）：跨 4 仓库、3 语言（Python、C++、Hack）、4,100+ 文件的管道中，无地图 Agent 误删标为废弃却维系序列化的枚举字段 → 调度 50+ Agent 预计算 59 份 ~1,000 Token 导航文件并自动巡检 → ==覆盖 5% 升至 100%，单任务工具调用与 Token 降约 40%==（限 6 项专有配置初测，不同于开源 Django）。
- Stripe 知识平台 Kai（2026-07）：早期内部无代码工具催生 4,000+ 难维护微型 Agent → 2026-04 推 Kai（Kubernetes 沙盒 + 1,000+ 技能） → ==全员周活 83%（营销 95%、GTM 87%），日均 5,000+ 分析会话（最长 932 轮）==，底层强制任务级跨客户数据硬隔离。
- Uber 智能软件工厂（2026-08）：超 70% PR 关联本地或云端 Agent（含人类审核闭环），沉淀 3,600+ 技能且日均执行超 3 万次；2026-02 至 08 周活增 7 倍、周请求增 9.4 倍 → 靠六因子成本方程与 CLI 延迟解析 Schema 压降单次会话成本 ==52%==，总 AI 支出自 4 月企稳。

| 组织 | 代表系统 | 上下文与权限工程机制 | 公开量化实证 | 主要边界 |
| --- | --- | --- | --- | --- |
| Meta | 专有数据管道知识地图 | 50+ Agent 预计算 59 份 ~1,000 Token 导航文件 + 自动巡检 | 覆盖 5%→100%；工具调用与 Token 降约 40% | 40% 来自 6 项初测，限专有配置代码 |
| Stripe | 非工程全员 Kai 平台 | Kubernetes 沙盒；1,000+ 技能；任务级跨客户硬隔离 | 周活 83%；日均 5,000+ 分析会话 | 千余技能路由精度依赖内部自测 |
| Uber | 托管式 AI 软件工厂 | 六因子成本方程；CLI 延迟解析 Schema；上下文图谱 | 超 70% PR 关联 Agent；3,600+ 技能；单次降本 52% | 70% PR 含人工审查与升级接管 |
| Notion | 外部 Agent 上下文层 | 双向 MCP（150+ 工具）；Custom Agents；写前确认门禁 | 外部 MCP 增 60 倍；内部 AI 增 9 倍；Ramp 300+ | 高敏企业对第三方托管数据的顾虑 |

本工作台推断：中小企业无力组建专职基建团队开发知识地图与沙盒，Notion 将「结构化存储 + 权限护栏 + MCP 连接」封装为公共设施，是外部 MCP 流量放大 60 倍的商业动因。

## 三、110 亿美元估值下的组织三刀

2026-01 Notion 完成约 \$2.7 亿老股要约收购（GIC 首次入局，红杉美国与 Index Ventures 跟投），估值 \$110 亿（2025 下半年 ARR 跨过 \$5 亿–\$6 亿区间、现金流为正，逾半数 ARR 来自启用 AI 客户，2026 经审计 ARR 未披露）。在此节点 Notion 实施三项组织重构：

- 产研设计合流为「建造（Building）」部门：2026-09 任命 Max Schoening 为新任 CTO（接替 Fuzzy Khosrowshahi）。Max 曾负责 Heroku 设计、参与 Google Cloud Run 并在 GitHub 深耕六年（Issues、Actions），2025-04 入职主导 Custom Agents 与开发者平台；本工作台推断，拆除部门墙高度依赖复合型中层供给。
- 市场部一分为二：2026 年初拆分为贴近产品的「创意与叙事」团队与贴近销售的「营收营销（Revenue Marketing）」团队，消除品牌传播与企业打单线索的内耗。
- Tokenomics 高频财务与新 CFO 遴选：前任 CFO Rama Katkar（前 Instacart、Credit Karma）搭建的传统 SaaS 80% 静态毛利与按月/季复盘体系，难应对逾两千个内部 Agent 与模型调价带来的算力波动 → 财务评审加密至每周数次并启动新 CFO 招聘。

## 四、商业与治理隐忧（本工作台推断）

- MCP 安全爆炸半径：150+ 外部工具与第三方 Agent 自动读写工作区 → 网页或邮件中的间接提示词注入（Prompt Injection）风险远超人工误操作，这也解释了 Meta、Stripe、Uber 宁愿重金自建内部平台。
- 席位费与 Credits 互搏：Custom Agents 替代日常协调岗位后，客户可能压缩人头 SaaS 席位并将预算转投 Credits，混合计费下的毛利稳态系新 CFO 关键考题。
- 入口管道化风险：若用户交互留在 Claude、ChatGPT 或 Slack，仅把 Notion 当后台 MCP 存储库，其定价权将被稀释，需靠自研 Custom Agents 跨工具调度粘性守住工作台入口。

---

## 原文摘录与一手信源存证

> 过去一年，Notion 自家的 AI 用量涨了 9 倍，可外部各种 AI 工具通过 MCP 连进 Notion 读写资料的调用量，直接涨了 60 倍。
> — 原文摘录，文字段落 1；证据 `digest-material-4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7-excerpt-1@2`

> 它要做全球所有 AI agent 共享的上下文系统，同时用自家的 agent 替人和外部工具随时把这份资料维护好、更新好。
> — 原文摘录，文字段落 2；证据 `digest-material-4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7-excerpt-2@2`

一手材料：

- The Next Era of Notion · Notion · [原站](https://www.notion.com/blog/the-next-era-of-notion) · [主体档案：Notion](../entities/companies/Notion.md) / [主体档案：Ivan Zhao](../entities/people/Ivan%20Zhao.md) · [本地原件](../../../raw/82d5a5621df948bb528e948141aaa2a03b753fff19217c7a4ebfe714a642bcdd)
  材料版本 `digest-material-82d5a5621df948bb528e948141aaa2a03b753fff19217c7a4ebfe714a642bcdd@1`；获取方式 `http_full_text`。
  > I love David Bowie. “Sound and Vision” was our wedding song. But what I love most is his courage to keep reinventing himself. He had four or five distinct chapters. So did Miles Davis, Pablo Picasso, and Georgia O’Keeffe. — 原文提取
  > A lot of people forget Notion’s early struggles. — 原文提取
- Meet (again) Max Schoening, Notion's new CTO · Notion · [原站](https://www.notion.com/blog/meet-max-schoening-notion-cto) · [主体档案：Notion](../entities/companies/Notion.md) · [本地原件](../../../raw/0c790f3f0d33ea2d465d5d108f5ab788dcaabfedf7a6f2b0cb47f04fa236bbe1)
  材料版本 `digest-material-0c790f3f0d33ea2d465d5d108f5ab788dcaabfedf7a6f2b0cb47f04fa236bbe1@1`；获取方式 `http_full_text`。
  > Notion’s ethos has always been technology meets the liberal arts. To build the best tools for thought, we refuse to treat engineering and design as separate jobs. This shapes what we build and who we hire. — 原文提取
  > And almost no one represents that ethos better than Max Schoening. — 原文提取
- Steam, Steel, and Infinite Minds · Notion · [原站](https://www.notion.com/blog/steam-steel-and-infinite-minds-ai) · [主体档案：Notion](../entities/companies/Notion.md) · [本地原件](../../../raw/6f82746535e97d67b395bc96b13e08f297bbc602a76ef986758f49debb828819)
  材料版本 `digest-material-6f82746535e97d67b395bc96b13e08f297bbc602a76ef986758f49debb828819@1`；获取方式 `http_full_text`。
  > Every era is shaped by its miracle material. Steel forged the Gilded Age. Semiconductors switched on the Digital Age. Now AI has arrived as infinite minds. — 原文提取
  > Left: teenage Andrew Carnegie and his younger brother. Right: Pittsburgh steel factories during the Glided Age. — 原文提取
- Introducing Custom Agents · Notion · [原站](https://www.notion.com/blog/introducing-custom-agents) · [主体档案：Notion](../entities/companies/Notion.md) · [本地原件](../../../raw/3ee8efccc3475752096b344640b83eb7edba37e86617d57d186eadd5d19612d4)
  材料版本 `digest-material-3ee8efccc3475752096b344640b83eb7edba37e86617d57d186eadd5d19612d4@1`；获取方式 `http_full_text`。
  > Custom Agents are available now. Autonomous AI teammates that handle recurring work 24/7 across Notion, Slack, Mail, Calendar, Figma, Linear, and your custom MCP servers. — 原文提取
  > Automate your team’s most repetitive tasks. Agents answer repeat questions, route tasks, compile status updates, and automate workflows. Just describe what you need and set triggers. — 原文提取
- Notion 3.8: Context for your agents · Notion · [原站](https://www.notion.com/releases/2026-10-13) · [主体档案：Notion](../entities/companies/Notion.md) · [本地原件](../../../raw/9b6a5af5ba5c1a32076addff25d7635357d1d8071e5ed91293ce8efaa9a8025c)
  材料版本 `digest-material-9b6a5af5ba5c1a32076addff25d7635357d1d8071e5ed91293ce8efaa9a8025c@1`；获取方式 `http_full_text`。
  > Your agents and teams run on context. If you switch agents, add a new tool, or welcome a new teammate, you shouldn’t have to explain everything again. With Notion, there’s a durable, shared place to remember what matters. — 原文提取
  > This update is all about context. Connecting data, tools, and skills so you’re free to use any agent or model. — 原文提取
- How Meta Used AI to Map Tribal Knowledge in Large-Scale Data Pipelines · Engineering at Meta · [原站](https://engineering.fb.com/2026/04/06/developer-tools/how-meta-used-ai-to-map-tribal-knowledge-in-large-scale-data-pipelines/) · [主体档案：Engineering at Meta](../entities/companies/Engineering%20at%20Meta.md) · [本地原件](../../../raw/1f574b67737a97ae6f51082d286f51bfa6f62c53e5cf121a6c821ed1e18ed1c9)
  材料版本 `digest-material-1f574b67737a97ae6f51082d286f51bfa6f62c53e5cf121a6c821ed1e18ed1c9@1`；获取方式 `http_full_text`。
  > AI coding assistants are powerful but only as good as their understanding of your codebase. — 原文提取
  > We fixed this by building a pre-compute engine: a swarm of 50+ specialized AI agents that systematically read every file and produced 59 concise context files encoding tribal knowledge that previously lived only in engineers’ heads. — 原文提取
- Meet Stripe's Knowledge AI Platform · Stripe · [原站](https://stripe.dev/blog/meet-stripes-knowledge-ai-platform) · [主体档案：Stripe Developers](../entities/companies/Stripe%20Developers.md) · [本地原件](../../../raw/1b7d3a32b9be31efac03c2ca1e041bd62a7f7ca12169cae8988e41dba58a5c84)
  材料版本 `digest-material-1b7d3a32b9be31efac03c2ca1e041bd62a7f7ca12169cae8988e41dba58a5c84@1`；获取方式 `http_full_text`。
  > Coding agents transformed engineering at Stripe, but non-engineers like sales reps, finance analysts, technical account managers, and others felt left behind by the AI wave of Claude Code and Codex. — 原文提取
  > Within two weeks of our April launch, most of Stripe was using Stripe's Knowledge AI Platform, also known as Kai. — 原文提取
- Running a Software Factory Efficiently at Uber Scale · Uber Engineering · [原站](https://www.uber.com/us/en/blog/efficient-software-factory/) · [主体档案：Uber Engineering Blog](../entities/companies/Uber%20Engineering%20Blog.md) · [本地原件](../../../raw/fc289a763784a9dbbdc7092e4a54d9224adeabba25942b20d3537ca0bed7ee25)
  材料版本 `digest-material-fc289a763784a9dbbdc7092e4a54d9224adeabba25942b20d3537ca0bed7ee25@1`；获取方式 `http_full_text`。
  > AI tools are now embedded in every phase of software development at Uber. More than 70% of pull requests are attributed to local or cloud agents. — 原文提取
  > At the AI Engineer 2026 conference, we shared our vision for the Software Factory and the building blocks and managed agents we are building across the lifecycle. — 原文提取

归属与范围：已穿透定位并核读全部上游一手原件：Notion CEO Ivan Zhao 于 2026 年 11 月 5 日发布的《The Next Era of Notion》、2026 年 9 月 24 日任命 CTO Max Schoening 的官方公告、2025 年 12 月《Steam, Steel, and Infinite Minds》、Notion 3.3（Custom Agents）与 3.8（150+ MCP）发布日志，以及 Meta 工程博客（2026 年 4 月 6 日）、Stripe 开发者博客（2026 年 7 月 30 日）与 Uber 工程博客（2026 年 8 月 27 日）一手技术文献。

来源缺口：

- `not_disclosed`：Notion 为未上市私营公司，未公开披露 2026 年最新经审计 ARR、毛利率及 Notion Credits 对原席位收入的替代比例（公开确认的基准停留在 2025 年下半年跨过 5 亿至 6 亿美元区间及现金流为正）。 [线索](https://www.notion.com/blog/the-next-era-of-notion)
- `not_disclosed`：Meta 工程博客测算的约 40% 工具调用与 Token 降幅来自针对专有数据管道的 6 项初步测试任务；Stripe Kai 披露的 83% 周活与销售转化提升源于企业内部统计，缺乏外部第三方独立审计。 [线索](https://engineering.fb.com/2026/04/06/developer-tools/how-meta-used-ai-to-map-tribal-knowledge-in-large-scale-data-pipelines/)
- `not_disclosed`：Uber 工程博客披露的超 70% PR 归因于本地或云端 Agent 的统计口径涵盖在人类审查与升级闭环辅助下完成的 PR，官方未单独拆分完全无人监督自动合入的比例。 [线索](https://www.uber.com/us/en/blog/efficient-software-factory/)

[返回赛道总览](../赛道总览.md#digest-4f054fd0dfb93350) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
