---
title: "Notion 创始人：AI 时代最大的缺口，已经不在模型本身了"
type: blog_digest
sector: "AI应用与开发工具"
source: "Notion"
published_at: "2026-12-11"
raw_sha256: "4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7"
material_version: "digest-material-4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7@1"
origin_url: "https://www.notion.com/blog/the-next-era-of-notion"
trigger_source: "深思圈"
trigger_url: "https://mp.weixin.qq.com/s/Rd9Nn05TCbLBFqjS0ABygg"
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
# Notion 创始人：AI 时代最大的缺口，已经不在模型本身了

2026-12-11 · Notion · 有来源缺口

[本地原件归档](../../../raw/4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7) · 固定材料版本 `digest-material-4f054fd0dfb9335009e152dc4175e0619b65297fb778621d347b2b1de43890f7@1` · [一手原站](https://www.notion.com/blog/the-next-era-of-notion) · [触发线索（深思圈）](https://mp.weixin.qq.com/s/Rd9Nn05TCbLBFqjS0ABygg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界
- ==Notion 第四章与企业级 Agent 上下文层（核心定义）==：Notion 于 2026 年 11 月正式确立创立十三年来的第四阶段战略定位，即从面向人类协作的文档与通用数据库工作台，演进为连接外部多方 Agent（如 Claude Code、Codex、ChatGPT、Claude）与自研 Custom Agents 的==模型中立企业级共享上下文系统（Context System）与权限控制层==，通过双向 MCP 连接与按工作量计费的 Notion Credits，解决基础模型推理能力与企业分散业务上下文脱节的结构性缺口。
- 背景与归属：本导读直接基于 Notion 联合创始人兼 CEO Ivan Zhao 于 2026 年 11 月 5 日发表的纲领文章《The Next Era of Notion》，并交叉核对 Notion 任命新任 CTO Max Schoening 的官方公告（2026 年 9 月 24 日）、Ivan Zhao 年末长文《Steam, Steel, and Infinite Minds》（2025 年 12 月）、Notion 3.3 与 3.8 产品发布日志，以及 Meta（2026 年 4 月）、Stripe（2026 年 7 月）与 Uber（2026 年 8 月）工程团队的一手实践。==场景与利益披露==：Ivan Zhao 作为估值 110 亿美元且现金流为正的企业掌舵人，在 2026 年完成老股回购并推进产研、市场与财务全线重构之际发布该文，具有明确的生态卡位意图（确立 Notion 作为外部 Agent 通用上下文底座的行业标准，进而拉动席位留存与 Credits 消耗）；Meta、Stripe 与 Uber 的工程博文亦均代表各家内部平台团队的技术披露，侧重展示落地收益而较少公开失败样本。
- 核心实证与边界：Notion 披露目前每日新建页面约半数由 AI agent 自动生成，过去一年内部 AI 用量增长 ==9 倍==，而外部 AI 工具通过 MCP 读写 Notion 数据的调用量暴涨 ==60 倍==；自 2026 年 10 月起，Notion 已通过 MCP 预置连接超 150 个外部工具，前期公测阶段客户共创建逾 21,000 个 Custom Agents（其中 Ramp 部署超 300 个，Remote 靠派单 Agent 每周节省 ==20 小时== 并替代原 IT 服务台）。横向基准中，Meta 调度 50 余个 AI agent 遍历 4 个仓库、3 种语言及超 4,100 个文件，提炼 59 份约 1,000 Token 的导航文件使单任务工具调用减少约 40%；Stripe 知识平台 Kai 全员周活达 ==83%==，日均支撑超 5,000 次数据分析会话；Uber 超 70% 的 PR 关联本地或云端 Agent，沉淀超 3,600 项技能且日均执行超 3 万次。==实证边界==：Notion 未披露 2026 年最新经审计 ARR 与毛利率（公开基准为 2025 年下半年跨过 5 亿至 6 亿美元区间，且逾半数 ARR 来自启用 AI 客户）；Meta 的 40% 工具调用降幅源于 6 项初步测试且限定于模型预训练未覆盖的专有配置代码；Uber 的 70% PR 口径包含人类审核与升级接管闭环。

<!-- primary-visual-gallery:begin -->
![原站图表 · The most popular form of AI today look like Google search of the past. To quote Marshall…](assets/auto_web_4f054fd0_fig1.webp)
![原站图表 · A 1970s Scientific American study on locomotion efficiency inspired Steve Jobs's famous…](assets/auto_web_4f054fd0_fig2.webp)
![原站图表 · Organizational chart for the New York and Erie Railroad, 1855. The modern corporation an…](assets/auto_web_4f054fd0_fig3.webp)
![原站图表 · Write a skill once. Use it with every agent.](assets/auto_web_4f054fd0_fig4.webp)
![原站图表 · See every change by every person and agent](assets/auto_web_4f054fd0_fig5.webp)
![原站图表 · Don’t pay twice.](assets/auto_web_4f054fd0_fig6.webp)
![原站图表 · Column permissions in databases](assets/auto_web_4f054fd0_fig7.webp)
![原站图表 · Reintroducing synced databases](assets/auto_web_4f054fd0_fig8.webp)
![原站原图](assets/auto_web_4f054fd0_fig9.webp)
![原站原图](assets/auto_web_4f054fd0_fig10.webp)
![原站图表 · Weekly active users and agent requests rose sharply from February to August 2026; costs…](assets/auto_web_4f054fd0_fig11.webp)
![原站图表 · Unit costs for 2026: cost per 1,000 requests drops 34%, cost per session drops 52% from…](assets/auto_web_4f054fd0_fig12.webp)
![原站图表 · Dashboard categorizing agent types for code generation, validation, deployment, observat…](assets/auto_web_4f054fd0_fig13.webp)
![原站图表 · Formula for total spend: users × sessions/user × turns/session × requests/turn × tokens/…](assets/auto_web_4f054fd0_fig14.webp)
![原站图表 · Scatter plot comparing cost per review and F1 score for 10 model configurations, highlig…](assets/auto_web_4f054fd0_fig15.webp)
![原站图表 · Comparison of 5-minute and 1-hour TTL caching costs for main thread and subagent scenari…](assets/auto_web_4f054fd0_fig16.webp)
![原站图表 · Comparison of token usage: installing each server uses ~50-70,000 tokens, tool search pl…](assets/auto_web_4f054fd0_fig17.webp)
![原站图表 · Comparison of MCP tool use and code-mode workflows, highlighting model turns, token usag…](assets/auto_web_4f054fd0_fig18.webp)
![原站图表 · Single shell command accesses multiple SaaS tools via MCP Gateway, including workspace…](assets/auto_web_4f054fd0_fig19.webp)
![原站图表 · Query with the graph took 38s and was correct; without the graph took 20m 09s and was wr…](assets/auto_web_4f054fd0_fig20.webp)
<!-- primary-visual-gallery:end -->

### 一、十三年四章演进与“上下文缺口”的显现
Ivan Zhao 借其偏爱的歌手 David Bowie（出道第十三年迁往柏林开启创作巅峰，次年发布 Ivan 婚礼曲目《Sound and Vision》）隐喻 Notion 第十三年的自我重塑，将公司历程划分为四个约四年一轮的章节：
- ==第一章（2013–2018 年）：从个人计算理想折戟到京都重启==。团队最初立意让非程序员也能塑造自己的思维工具，先后废弃了一款可视化编程软件与一款效率工具，甚至在旧金山转租公寓、迁往日本京都从头重写代码，直至推出 Notion 1.0 才得以存活。
- ==第二章（2018–2022 年）：Notion 2.0 确立产品市场契合度==。通过将文档与通用数据库合二为一，Notion 解决了团队协作的单一工作台诉求，依托全球社区自发扩散实现规模化增长，至今仍有约 70% 的业务位于美国以外市场。
- ==第三章（2022–2026 年）：防御性拥抱 AI 与 Agent 化转型==。2022 年底 Notion 出于防御性自我颠覆入局 AI（避免被新兴的“带 AI 的 Notion”替代），从最初自嘲为 GPT 套壳的写作助手起步，逐步叠加企业搜索、AI 会议纪要与 Notion 3.0 的 Agents 功能；2026 年 2 月上线可 7×24 小时在后台监听频道、分派任务并撰写周报的 Custom Agents，并于 5 月正式启用按工作量计费的 Notion Credits。
- ==第四章（2026 年起）：所有 Agent 的共享上下文底座==。过去一年外部 MCP 调用量飙升 ==60 倍==，显著高于内部 AI 用量 ==9 倍== 的增速。随着 Claude Code、Codex 等外部编程 Agent 及企业自建客服、销售、运营 Agent 每周密集涌现，行业对中立、可协作、权限受控的资料存取底座产生强烈需求。Notion 凭借前十年积累的业务上下文沉淀与近四年打磨的 Agent 调度及控制层，于 2026 年 10 月将 MCP 扩展至 150 多个预置工具，试图卡位全球所有 AI agent 共享的上下文系统。

这一判断源于程序员与普通办公室职员的工作环境分化。Notion 联合创始人 Simon Last 曾是典型的十倍工程师，如今极少手敲代码，而是同时排队调度三四个 coding agent 在后台并行开发，原因在于软件工程的上下文高度集中于 IDE、代码库与终端，且具备编译器与测试集作为即时验证闭环。相比之下，撰写产品立项文档等办公室事务高度依赖 Slack 讨论串、战略文档、数据看板及老员工脑中的隐性默契，过去全靠人工在十余个标签页间充当信息胶水；若缺乏收敛后的结构化上下文，高智商模型在企业内部依然难以承接核心事务。

### 二、科技巨头自建上下文基建的实证与中小企业缺口
2026 年以来，头部科技公司已用重工程投入验证了上下文层与权限护栏的决定性作用，但也暴露出极高的自建门槛：
- ==Meta 数据管道隐性知识地图==：Meta 工程团队（2026 年 4 月披露）在跨 4 个仓库、3 种语言（Python、C++、Hack）、4,100 余个文件的数据管道中发现，缺少地图的编码 Agent 虽能生成通过编译的代码，却会因误删标为“已废弃”实则维系下游序列化兼容的枚举字段而引发致命故障。Meta 随后调度 50 余个分工明确的只读、分析、写作与审查 Agent 作为预计算引擎，从代码注释与配置依赖中提炼出 50 余条隐性规则，压缩为 59 份每份 25–35 行（约 1,000 Token）的“指南针”导航文件，并辅以定期自动巡检修复过期路径。该方案将模块 AI 导航覆盖率从 5% 提升至 100%，初步测试中单任务工具调用与 Token 消耗下降约 40%；Meta 同时指出，学术界关于上下文文件降低开源 Python 库（如 Django）表现的结论主要适用于模型预训练已熟知的公开代码，在专有配置代码中精简且经质量门禁校验的导航文件具有显著正收益。
- ==Stripe 知识平台 Kai==：针对销售、财务与法务等非工程团队，Stripe 早期内部无代码工具催生了 4,000 余个提示词质量参差且难以维护的微型 Agent，而部分员工改用 coding agent 又触及数据安全红线。2026 年 4 月 Stripe 推出 Knowledge AI Platform（Kai），两周内覆盖全公司多数员工，至 7 月全员周活达到 ==83%==（营销团队达 95%、GTM 团队达 87%），接入 1,000 余项技能与工具并跑出长达 932 轮的复杂会话。Kai 的关键工程设计在于==任务级上下文隔离==（即便同一名员工拥有访问两家客户数据的独立权限，系统在底层依然严格禁止在同一分析会话中混用两家客户数据）。
- ==Uber 智能软件工厂==：Uber 工程团队（2026 年 8 月披露）已将 Agent 嵌入软件生命周期各环节，超 70% 的 PR 归因于本地或云端 Agent（与人工审查及升级闭环协同），工程师自建超 3,600 项技能且日均执行超 3 万次；尽管 2026 年 2 至 8 月周活增长 7 倍、周请求量增长 9.4 倍，团队通过构建六因子成本方程（覆盖用户数、会话数、轮次、请求数、Token 量及单价）并结合 CLI 按需加载工具与上下文图谱，在固定模型口径下将单次会话成本压降 52%，使 4 月以来总 AI 支出保持平稳。

| 组织 | 核心定位与代表系统 | 上下文与权限工程机制 | 公开量化实证 | 主要局限与边界 |
| :--- | :--- | :--- | :--- | :--- |
| Meta | 专有数据管道知识地图 | 50+ Agent 预计算生成 59 份 ~1,000 Token 导航文件；定期自动巡检 | 模块覆盖 5%→100%；工具调用与 Token 降约 40% | 40% 降幅来自 6 项初步测试，仅面向专有配置代码 |
| Stripe | 面向非工程全员的 Kai 平台 | Kubernetes 会话沙盒；1,000+ 技能；任务级跨客户数据硬隔离 | 周活达 83%；日均 5,000+ 数据分析会话 | 千余技能的路由精度与收益审计依赖内部自测 |
| Uber | 托管式 AI 软件工厂 | 6 因子成本方程；CLI 延迟解析 Schema；上下文图谱与人工升级门禁 | 超 70% PR 关联 Agent；3,600+ 技能；支出企稳 | 70% PR 包含人机协同与人工审查，含人工介入 |
| Notion | 通用外部 Agent 上下文层 | 双向 MCP（150+ 外部工具）；Custom Agents；写前人工/模型确认门禁 | 外部 MCP 增 60 倍；内部 AI 增 9 倍；Ramp 300+ Agent | 高敏企业对第三方托管核心上下文的安全顾虑 |

==本工作台推断==：Meta、Stripe 与 Uber 动用专职基础设施团队方能构建代码地图、任务级隔离沙盒与六因子成本引擎，而精品咖啡批发商或数百人规模的中型企业根本无力从零开发同类设施。Notion 试图将“结构化上下文存储 + 细粒度权限护栏 + 跨工具 MCP 连接”封装为开箱即用的公共基础设施，这正是其外部 MCP 流量得以在一年内放大 60 倍的核心商业逻辑。

### 三、110 亿美元估值下的组织三刀：产研合流、市场拆分与 Tokenomics 财务
2026 年 1 月，Notion 完成约 2.7 亿美元员工老股要约收购，新加坡主权财富基金 GIC 首次入局，红杉美国与 Index Ventures 跟投，公司估值达 110 亿美元（公司特批免除在职员工期权一年的归属锁定期以扩大套现覆盖面）。在年化收入（ARR）跨过五六亿美元且现金流持续为正的节点，Ivan Zhao 选择在 2026 年内推动三项激进的内部重构：
- ==第一刀：研发、产品与设计合并为单一“建造（Building）”部门==。2026 年 9 月，Notion 任命 Max Schoening 为新任 CTO，接替此前三年稳健支撑扩张期工程团队的 Fuzzy Khosrowshahi（Google Sheets 创建者、前 Slack 产品工程高管）。Max Schoening 于 2025 年 4 月加入 Notion 执掌产品与设计，主导了 Custom Agents 与 2026 年 5 月开发者平台两大核心发布。他自称“Tüftler”（反复动手鼓捣直至顺手的人），曾两度创业，早期负责 Heroku 设计，参与 Google Cloud Run 研发，并在 GitHub 深耕六年多（经手 Issues、Actions 与云端开发环境）。在 AI 模糊产品、设计与工程边界的背景下，Notion 直接在汇报线与绩效体系层面拆除部门墙，选择用模型与原型直接思考的跨界技术领袖统领全技术组织——==本工作台推断==，该架构高度依赖复合型中层管理者的供给，若中层执行力跟不上跨界节奏，合并部门亦可能面临权责边界模糊的磨合风险。
- ==第二刀：市场部一分为二==。2026 年初，Notion 将市场部拆分为贴近产品团队的“创意与叙事”团队（统一社交梗图、户外广告与产品发布叙事），以及紧贴销售团队的“营收营销（Revenue Marketing）”团队，消除品牌愿景传播与销售打单线索需求之间的长期内耗，以配合多样化的企业级签单实验。
- ==第三刀：财务评审高频化与启动新 CFO 招聘==。过去四年，曾任 Instacart 财务副总裁及 Credit Karma 企业发展与战略财务高级副总裁的前任 CFO Rama Katkar，为 Notion 搭建了稳健高效的财务机器，支撑了正向现金流与 110 亿美元老股回购。但随着 Custom Agents 引入按工作量计费的 Notion Credits（配合 2026 年 10 月上线的新版 Auto 模型路由与分池额度体系），Notion 自身千余名员工旁已运行着逾千个内部 Agent（2026 年初内部代理量已达两千余量级），企业客户的失控循环或底层大模型数周一次的迭代降价/调价，均会直接冲击算力毛利。传统 SaaS 依靠 80% 左右静态毛利与按月/按季复盘的财务节奏已难以适应 Tokenomics 时代，促使 Notion 将财务评审加密至每周数次，并正式启动新 CFO 遴选以操盘下一步混合计费转型。

### 四、商业与治理隐忧（本工作台核查与推断）
围绕 Ivan Zhao 在 2025 年底提出的“从水车替换蒸汽机到按新动力重构工厂”及“钢结构取代木质摩天大楼”组织隐喻，==本工作台核查与推断==指出 Notion 第四章仍面临三道现实关卡：
1. ==MCP 开放生态下的安全与权限爆炸半径==：当外部 150 余种工具与第三方 Agent 可通过 MCP 自动读写工作区时，一次藏匿于网页或邮件的间接提示词注入（Prompt Injection）或越权调用所引发的数据泄露风险远高于人工误操作；Meta、Stripe 与 Uber 宁可重金自建内部平台，某种程度上反映出大型企业对核心业务上下文外包托管的审慎态度。
2. ==席位费与 Credits 的预算左手倒右手==：客户在发现数十个 Custom Agents 可替代部分岗位日常协调工作后，可能压缩按人头购买的 SaaS 席位，将既有 IT 预算转投按量计费的 Credits，如何在不侵蚀毛利率的前提下完成收入结构平滑过渡，是新任 CFO 的核心考题。
3. ==交互入口旁落与管道化风险==：若用户日常交互高度停留在 Claude、ChatGPT 或 Slack 等外部入口，仅将 Notion 视作后台 MCP 存储库，Notion 长期面临界面存在感与定价权被稀释的风险，因此其自研 Custom Agents（如 24 小时自主运行与跨工具调度能力）必须维持足够的不可替代性，方能将核心工作流留驻在自有工作台内。

### 核心观点
- ==观点==：Notion 第四章的核心战略价值在于率先将“多方 Agent 共享的结构化上下文层与权限控制面”确立为继基础模型之后的企业级刚需基础设施（由外部 MCP 调用量 60 倍的爆发增速所印证），并通过合并产研设计、拆分市场与高频化 Tokenomics 财务评审率先重构组织骨架构以匹配 Agent 时代；然而该模式能否从中小团队顺利穿透至头部大企业，最终取决于其 MCP 跨系统安全治理能力、混合计费下的毛利稳态，以及防止自身沦为纯后台存储管道的产品粘性。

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
