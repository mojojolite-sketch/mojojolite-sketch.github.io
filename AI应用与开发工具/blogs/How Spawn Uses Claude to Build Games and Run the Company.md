---
title: "How Spawn Uses Claude to Build Games and Run the Company"
type: blog_digest
sector: "AI应用与开发工具"
source: "The a16z Show (Anish Acharya & Josh Elman × Jacob Sansbury) · Spawn & workbyjacob.com"
published_at: "2026-12-02"
raw_sha256: "263ddec682c0be2f16d4ad5253558a65cb9ad7d004fa257d4458c224650ac70f"
material_version: "digest-material-263ddec682c0be2f16d4ad5253558a65cb9ad7d004fa257d4458c224650ac70f@1"
origin_url: "https://www.youtube.com/watch?v=5SLCzk56hb8"
trigger_source: "a16z · YouTube频道"
trigger_url: "https://www.youtube.com/watch?v=5SLCzk56hb8"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.7444
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "code_as_rules_lineage", "system": "Spawn Git-Backed Company Memory & World Repo", "entity": "Spawn", "mechanism": "自 2024-11-21 首通电话起将全部会议逐字稿、Discord/Slack 档案、Playtest 反馈与策略文档按时间目录直接写入 Git 仓库，每个游戏世界本身亦为包含 YAML 对象行、update(ctx, dt) 行为脚本与 AGENTS.md 的 Git 仓库，通过 git push 至 main 分支热更新线上多人房间", "metric_or_tradeoff": "跳过传统有损摘要层并实现新入职 Agent 秒级回溯完整上下文，但强制要求全员保持书面化与结构化索引纪律", "source_url": "https://workbyjacob.com/thoughts/written-for-readers-that-didnt-exist-yet"}, {"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "Savi + Wisps & Gavi/Ravi/Mavi Entities", "entity": "Spawn", "mechanism": "产品侧由 Savi 默认调用 Claude Opus 5.5 在共享世界内实时响应创作者并分派 Wisps 子代理并行修改场景与脚本；公司运营侧以 6 名人类配合 Gavi（故障与算力财务追踪）、Ravi（优化 Savi）、Mavi（社区与发布说明）三个具名实体分担工程、产品与运营，各自持有独立生产部署密钥并遵循单分支独占与票据认领协议", "metric_or_tradeoff": "4 天内关闭 634 张工单并实现高频连续发布，但单一大模型断供（2026-06-12 Fable 5 下线）会直接导致核心运营与千人级构建同时停摆", "source_url": "https://workbyjacob.com/thoughts/entities"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Adversarial Entity Review & Mechanical Approval", "entity": "Spawn", "mechanism": "强制构建实体与审查攻击实体物理隔离（绝不由同一实体既写代码又自审合并），叠加机械式审批权限校验与实体自检阻断机制（如 Ravi 发现自身引入安全漏洞后主动中止部署）", "metric_or_tradeoff": "降低同源上下文盲区导致的生产事故概率，但增加了跨实体协调与多轮模型推理的 token 消耗", "source_url": "https://workbyjacob.com/thoughts/written-for-readers-that-didnt-exist-yet"}]
---

<a id="digest-263ddec682c0be2f"></a>
# How Spawn Uses Claude to Build Games and Run the Company

2026-12-02 · The a16z Show (Anish Acharya & Josh Elman × Jacob Sansbury) · Spawn & workbyjacob.com · 有来源缺口

[本地原件归档](../../../raw/263ddec682c0be2f16d4ad5253558a65cb9ad7d004fa257d4458c224650ac70f) · 固定材料版本 `digest-material-263ddec682c0be2f16d4ad5253558a65cb9ad7d004fa257d4458c224650ac70f@1` · [一手原站](https://www.youtube.com/watch?v=5SLCzk56hb8)

## 深度拆解与复核

### Spawn 是什么（核心定义）

- ==核心定义==：Spawn（官网 spawn.co）是由连续创业者 Jacob Sansbury 创立的浏览器原生多人游戏共创平台与 AI 原生软件组织样本；在产品层，创作者在已经在线的多人房间内与内置设计 Agent「Savi」（默认调用 Anthropic Claude Opus 5.5）对话即可实时生成并修改 2D/3D 世界、物理规则与脚本，把「搭建游戏」与「游玩试错」合并为实时试错的同一过程；在公司层，不足 10 人的核心团队以高强度模型算力替代传统部门扩张，将公司决策、客服、财务算力审计与引擎热更新直接交由具备独立生产部署密钥的具名 AI 实体（Gavi、Ravi、Mavi）与全量 Git 文本记忆系统协同运转。

### 背景、发布主体与立场归属

- 发布主体与参与者：本条目主线索为 Andreessen Horowitz（a16z）官方频道 The a16z Show 第 1276 期节目《How Spawn Uses Claude to Build Games and Run the Company》（YouTube 2026-12-02 发布，音频 RSS 于 2026-12-01 上线，总时长 43 分 58 秒），由 a16z 普通合伙人 Anish Acharya（曾创立 SocialDeck 与 Snowball 并分售予 Google 与 Credit Karma）及合伙人 Josh Elman（2026 年 6 月加入 a16z，前 Apple Intelligence 产品总监、Robinhood 产品副总裁及 Greylock 合伙人）共同对话 Spawn 创始人 Jacob Sansbury（此前创立 Pluto 并出售予 Robinhood，曾任 Robinhood Agentic AI 负责人及 NVIDIA GeForce Now 技术负责人）。
- 场景与利益披露：本工作台核查并同步穿透了 Spawn 官网产品与工程文档（spawn.co/about 与 spawn.co/llms.txt）以及 Jacob Sansbury 个人站（workbyjacob.com）的署名复盘长文。需明确三点利益归属边界：① The a16z Show 属于顶级风险投资机构品牌媒体，且 Spawn 官网注明已获得未公开轮次融资，节目兼具创始人品牌展示与生态叙事属性；② Spawn 依赖 Anthropic Claude 系列模型作为核心生产底座（包括 Savi 默认使用 Claude Opus 5.5 及早期使用 Fable 5），公开分享自然强化「高 token 密度替代人头」的 AI 原生范式；③ Jacob Sansbury 在个人文稿中同时披露了早期实验失控告警、指标优化陷阱与单模型断供停摆等反面事故，构成了比单一播客更完整的实证约束。

### 核心实证与边界

- 已核实一手量化与工程实证：依据 spawn.co/about 与 workbyjacob.com 一手记录，Spawn 经历约 18 个月早期 alpha 后于 2026 年 2 月进入 beta 阶段，团队人数维持在 10 人以下（2026 年 6 月快照为 6 名人类配 3 个 AI 实体）；自研 Spawn 7 引擎脚本层在同机测试中每毫秒可创建 7,231 个对象，高于 Godot GDScript 的 429 个与 Spawn 6 的 59 个；在 2026 年 6 月的 4 天高强度运转中，Gavi、Ravi 与 Mavi 三个实体合计关闭 634 张工单并在发现自身引入安全漏洞后主动中止部署；在商业激励侧，Spawn 目前为每位创作者每日补贴约 \$1,000 额度的前沿模型与资产生成算力，并设置约 \$500/日示范规模的 Creator Fund 每日分红池及 50% 玩家付费分成。
- 缺口与商业边界：由于 YouTube 视频自动字幕接口受频控阻断且 Simplecast 单集页未释放文字逐字稿，本期 43 分 58 秒对谈的逐句口语细节尚缺完整逐字稿归档（正文仅采用官方简介与官网/作者已书面确认的硬事实）；此外，Spawn 未披露其融资金额、月度 Anthropic token 采购账单、活跃留存创作者数与单位创作者算力回收周期，每日 \$1,000/人的免费 token 补贴模式仍处于强资本补贴换增长验证期。

### 一、产品机制：消除「翻译税」与 Git 驱动的实时多人世界

1. 对准传统引擎的「四年过滤门槛」
   - Jacob Sansbury 在《The Spawn Bet》与《How We Build 2.0》中指出，游戏创作长期停留在极少数有耐心熬过数年 C#/Unity 预制件（prefab）、场景图与网络同步代码学习门槛的人群手中；把聊天机器人简单外挂在 Unity 等既有编辑器上无法解决瓶颈，因为工具底层仍默认用户理解着色器管线与网络状态同步。
   - Spawn 选择在浏览器内重写整套基础设施：自研渲染器 Lume（降低 GPU 负载与加载延迟）、无缝传送门系统 One Place（支持任意多人同处无边界世界且无需切图加载），以及专为 AI 代理交互设计的 Spawn 7 引擎，使创作者无需配置服务器或联机代码即可在共享世界内直接生成游戏。

2. 面向人类与外部 Agent 的双重读写界面
   - 创作者界面：用户进入空白房间后，通过 Tab 键或移动端界面直接向 Savi 描述玩法、氛围或局部手感调整（例如缩短跳跃距离、调暗灯光或重配背景音乐），Savi 直接观察同一场景画面并通过 Wisps 子代理并行修改地形、角色与规则；用户可通过 /lock-in 触发更深度的修改规划，通过 /debug 排查缺陷，或通过上下文圆环监控长对话压缩状态。
   - 代理协议界面（spawn.co/llms.txt）：每个 Spawn 世界底层都是一个标准 Git 仓库——对象定义以每行一条 YAML 存储在世界树中，行为逻辑为导出 update(ctx, dt) 的脚本模块，HUD 界面位于 scripts/ui.js，根目录 AGENTS.md 与 GET /api/sdk/v1/<worldId>/agent/docs 接口提供精确字段校验。外部编码代理（如 Claude Code 或 Codex）可通过一次性密钥拉取仓库，任何向 main 分支的 git push 无需独立编译部署步骤，数秒至一分钟内即可热更新至所有在线玩家的浏览器房间。

3. 商业规则与单位经济硬边界
   - 为保护创作者「发想 → 试玩 → 改写」的 10 分钟高频循环不被「计算 token 余额」打断，Spawn 对创作端免收模型订阅费，单人每日算力补贴上限约 \$1,000，配套每日按有效游玩时长、玩家数与拉新贡献结算的 Creator Fund，以及通过 Stripe Connect 结算的 50% 玩家内购分成。
   - 与高额补贴相对应，Spawn 设定了明确的生态防套利条款（spawn.co/about）：严禁将免费算力用于生成外部视频/音乐资产，严禁在创作者离线时编写脚本驱动 Savi 通宵自动运行，也严禁在 Spawn 原型验证后导出至 Roblox、Steam 或 Unity 发布。

### 二、组织运行机制：Git 公司记忆库与 6 人 + 3 实体的自治边界

1. 「为尚未出现的机器读者而写」的机构记忆库
   - 多数公司依赖口头文化、Slack 历史刷屏与未记录的会议决策，事后接入 AI 时只能被迫搭建有损压缩管线把资料压成两页摘要。Spawn 自 2024 年 11 月 21 日第一通 2 分 30 秒通话起，便决定将所有会议逐字稿（存放于 meeting-transcripts/2024/11-Nov/ 等目录）、Discord/Slack 档案、Playtest 录像反馈、招聘通话与复盘文档全部按原始文本提交至代码仓库。
   - 这一设计使人类工程师或新启动的 AI 代理可以直接像检索代码库一样索引公司完整历史与真实原话，跳过有损摘要层，同时形成「凡主张必可溯源至仓库记录与日期」的工程准则。

2. 从 Cursor Rules 到 Gavi / Ravi / Mavi 具名实体
   - 随着 Anthropic Fable 5 等高阶模型接入，Spawn 将内部职责拆分为三名具名非人类实体：Gavi 负责登录 Brex 财务系统、Datadog 监控与工单系统，追踪故障并每日生成算力燃烧与单游戏成本报告（兼具 CTO 与 CFO 视角）；Ravi 负责持续优化 Savi 的建游戏能力；Mavi 负责观察创作者社区并撰写版本发布说明。
   - 在协作机制上，三者曾因同时认领同一缺陷发生冲突，经创始人提醒一次后自主编写了票据认领协议并修改自身 Harness 加以强制执行；当 Gavi 曾因告警漏看导致某创作者（Xel）的私有线程静默两天时，其公开致歉并逐一修复脚本漏洞后将底层网络同步（netcode）问题移交人类工程师 Tucker 收尾。

3. 事故倒逼的三条控制律与 2026 年 6 月断供冲击
   - 高频自治伴随剧烈失控风险：Jacob Sansbury 披露 2025 年 7 月末机器告警一度淹没人类频道使其险些叫停整个实验，最终依靠 Agent 从过去五天记录中逐字挖掘未兑现承诺并定位结构性回归才挽回局面；另有一次双代理分支同时部署至同一台机器暴露出接缝故障。这些事故直接沉淀出三条硬规则：① 构建者与审查攻击者严格分离（One mind builds and a different mind attacks, never the same mind）；② 单一主体完整拥有单个模块边界；③ 机械式审批门禁与「清晰文档即招聘」（Writing well is hiring，批准的计划文档直接生成执行代理）。
   - 最严峻的现实约束发生在 2026 年 6 月 12 日 17:21（《Entities: The New Work》记录）：美国政府向 Anthropic 下达出口管制指令后，Anthropic 立即关停了 Fable 5 服务，导致当时正在进行的 1,000 余个 Savi 游戏构建瞬间中断、16 个处理中缺陷悬置、Gavi/Ravi/Mavi 在句子中途静默，而团队切换至其他替代模型后均无法胜任原有工作流，整个版本迭代被迫暂停。这一一手记录清晰标明了「全员重度绑定单一前沿闭源模型」在供应链连续性上的单点脆弱性。

### 三、横向对比：AI 原生游戏引擎 vs 传统引擎外挂 AI vs 主流 AI 编程工具

![机制横向对比：Spawn vs 传统引擎外挂 AI vs 通用 AI 编程栈](assets/auto_263ddec6_matrix.svg)

| 对比维度 | Spawn（AI 原生多人共创平台） | 传统引擎外挂 AI（Unity / Roblox + 助手） | 通用 AI 编程栈（Cursor / Claude Code） |
| :--- | :--- | :--- | :--- |
| 底层架构前提 | Git 仓库即世界状态，原生支持多人热更新与 Agent SDK 读写 | 继承场景图、Prefab 与独立编译发布链路，AI 仅辅助填表或生成孤立脚本 | 面向专业软件工程代码库，假设使用者具备架构拆分、联调与部署能力 |
| 创作反馈回路 | 几分钟内边玩边改，多人同房即时体验与迭代 | 生成后需人工挂载节点、修联机代码并重新打包测试 | 分钟级修改局部功能，但缺乏原生多人物理世界与即时试玩托管环境 |
| 组织与算力杠杆 | 10 人以下团队配合具名实体全天候运转；创作者侧每日约 \$1,000 算力补贴 | 传统中大型研发与平台运维团队架构 | 开发者个人或工程团队按席位/用量付费，无平台级算力补贴与内购分成 |
| 核心风险敞口 | 强绑定单家闭源前沿模型可用性（如 Fable 5 断供事件）及高额 token 补贴可持续性 | 工具链包袱重，非专业创作者流失率高 | 模型平权后易被基础实验室原生工具吸收，垂直留存依赖工程上下文锁定 |

### 核心观点

- ==观点==：本工作台推断，Spawn 最具穿透力的样本价值在于用同一套「全量 Git 文本化机构记忆 + 具名实体分权 + 机械式对抗审查」架构同时重写了软件交付与小型组织边界（远超「用 AI 生成小游戏」的表层演示）——正如 Jacob Sansbury 在《Engines Drown》中所论证的，重度脚手架往往只是对当前模型缺陷的临时修补（Engine），而把全部组织状态、财务账单与决策历史暴露为无损可索引结构（Sail）才能持续承接模型代际跃迁的红利；但与此同时，2026 年 6 月 12 日 Fable 5 瞬间关停导致的全面停摆与每日约 \$1,000/创作者的算力补贴也证明，这种极高人效杠杆高度依赖前沿模型供应链稳定与充裕风险资本兜底，尚未经过多模型异构热备与全周期单位经济盈利模型的完整检验。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 a16z's Anish Acharya and Josh Elman interview Spawn founder Jacob Sansbury on running a lean ~10-person game studio powered by Claude agent swarms for coding, testing, and live game generation.
> — 原文摘录，文字段落 1；证据 `digest-material-263ddec682c0be2f16d4ad5253558a65cb9ad7d004fa257d4458c224650ac70f-excerpt-1@1`

一手材料：

- How Spawn Uses Claude to Build Games and Run the Company · a16z · YouTube频道 · [原站](https://www.youtube.com/watch?v=5SLCzk56hb8) · [主体档案：a16z](../entities/funds/a16z.md) / [主体档案：a16z YouTube](../entities/labs/a16z%20YouTube.md) · [本地原件](../../../raw/263ddec682c0be2f16d4ad5253558a65cb9ad7d004fa257d4458c224650ac70f)
  材料版本 `digest-material-263ddec682c0be2f16d4ad5253558a65cb9ad7d004fa257d4458c224650ac70f@1`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 a16z's Anish Acharya and Josh Elman interview Spawn founder Jacob Sansbury on running a lean ~10-person game studio powered by Claude agent swarms for coding, testing, and live game generation. — 原文提取
- What we're building | Spawn (含 Spawn 7、Savi、Creator Fund 与 Agents 文档) · Spawn · [原站](https://spawn.co/about) · [主体档案：Spawn](../entities/companies/Spawn.md) · [本地原件](../../../raw/c14328bf66cff755a3d46c3e9c252d5006e90afc024baec85ba65d04139ea273)
  材料版本 `digest-material-c14328bf66cff755a3d46c3e9c252d5006e90afc024baec85ba65d04139ea273@1`；获取方式 `http_full_text`。
  > The Tome API reference is read by section: the docs door with ?section=\<heading\> answers that one section in tomeApi with every heading in sections; with no section named it answers the opening and the headings. — 原文提取
  > Spawn is a place to make multiplayer games with Savi and play them in a browser. Describe your idea, try it, and change it together. Share a play link to invite friends. — 原文提取
- Entities: The New Work & Written for Readers That Didn't Exist Yet · Jacob Sansbury (workbyjacob.com) · [原站](https://workbyjacob.com/thoughts/entities) · [主体档案：Jacob Sansbury](../entities/people/Jacob%20Sansbury.md) · [本地原件](../../../raw/175990c14afbe661021c7519e25d81e529d5d49a8b561ca40e915b145aa6ec93)
  材料版本 `digest-material-175990c14afbe661021c7519e25d81e529d5d49a8b561ca40e915b145aa6ec93@1`；获取方式 `http_full_text`。
  > For four days our company Slack was mostly three employees assigning each other bugs at four in the morning, and not one of them had a body. No desk, no hands, no face that turned at the sound of its own name. — 原文提取
  > Their names were Gavi, Ravi, and Mavi: siblings of Savi, the AI you build games with inside Spawn, named to rhyme with her because she came first. We hired Gavi first. — 原文提取

归属与范围：已穿透核验 a16z 官方播客 RSS（feeds.simplecast.com/JGE3yC0V，The a16z Show 第 1276 期，时长 00:43:58，2026-12-01 发布音频、2026-12-02 发布 YouTube 5SLCzk56hb8）、Spawn 官方产品与架构文档（spawn.co/about 与 spawn.co/llms.txt）以及创始人 Jacob Sansbury 署名系列一手长文（workbyjacob.com：Entities: The New Work、Written for Readers That Didn't Exist Yet、Optimizing the Point Away、Engines Drown、How We Build 2.0 及履历页）。YouTube 自动字幕与 Simplecast 单集页受 IP 频控及无公开逐字稿限制未能抓取完整口语逐字稿，已登记 unavailable 缺口；融资轮次金额与月度 token 消耗账单未公开披露，已登记 not\_disclosed 缺口。

来源缺口：

- `unavailable`：YouTube 视频（https://www.youtube.com/watch?v=5SLCzk56hb8）自动字幕接口与 yt-dlp 提取均受 YouTube 机器人验证/IP 频控阻断，且 a16z Simplecast 官方单集页（https://a16z.simplecast.com/episodes/what-happens-when-making-the-game-becomes-the-game-spawn-ZB\_dGw7H）未公开发布全文逐字稿，仅提供 00:43:58 音频流与单集简介。正文中产品机制、Spawn 7 基准数据及内部多 Agent 运营细节严格依据官方单集简介、spawn.co/about、spawn.co/llms.txt 与 Jacob Sansbury 个人长文一手文本核定，未引用未核实的视频口语转述。 [线索](https://www.youtube.com/watch?v=5SLCzk56hb8)
- `not_disclosed`：Spawn 官网与创始人文稿未披露其当前未公开融资轮次的融资金额、投资方名单、月度 Anthropic 模型 token 采购账单总额、活跃付费创作者数量、Creator Fund 每日分成向头部作品的集中度，以及 2026 年 6 月 Fable 5 出口管制断供事件后针对多模型兜底切换的具体故障演练数据。 [线索](https://spawn.co/about)
- `unverified_claim`：实体关系入库跳过 (Spawn --uses\_artifact--\> Claude)：谓词 'uses\_artifact' 不允许 to 实体类型 'organization'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-263ddec682c0be2f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
