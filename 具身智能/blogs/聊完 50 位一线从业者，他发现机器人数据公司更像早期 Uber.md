---
title: "聊完 50 位一线从业者，他发现机器人数据公司更像早期 Uber"
type: blog_digest
sector: "具身智能"
source: "Yoni Rechtman / 99% Derisible (Slow Ventures)"
published_at: "2026-12-11"
raw_sha256: "e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d"
material_version: "digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d@1"
origin_url: "https://99d.substack.com/p/building-the-robot-corpus"
trigger_source: "深思SenseAI"
trigger_url: "https://mp.weixin.qq.com/s/1yfjFViGSLHriyhVSFIVBg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.5096
doc_kind: "research"
research_lens: "sector_macro"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "System 2 + System 1 分层控制 (Astranomy Orchestrated)", "entity": "NVIDIA Research / OpenAI", "mechanism": "Codex 持久化会话中的 GPT-6 Astra 担任高层慢思考监工，定期审核并按需改写 Cosmos3-Nano-Policy 生成的 15 步低层动作块。", "metric_or_tradeoff": "RoboLab-120 成功率达 66.5%（完成分 79.1%），较纯 Cosmos3-Nano-Policy 提升 29.7 个百分点，单成功回合 API 成本 17.72 USD。", "source_url": "https://research.nvidia.com/labs/srl/projects/astranomy/"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "GPT-6 Astra Agentic Policy (Codex 托管策略)", "entity": "NVIDIA Research / OpenAI", "mechanism": "零机器人微调下将 GPT-6 Astra 接入持久化 Codex 会话，保留历史观测与执行反馈并以动态步长直接输出末端位姿目标。", "metric_or_tradeoff": "RoboLab-120 成功率达 74.8%（领先 Lakeside 23.8 个百分点），但单次调用延迟 13.37 秒且单回合消耗 3,090 万 token（36.40 USD）。", "source_url": "https://research.nvidia.com/labs/srl/projects/astranomy/"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "跨区域人类第一视角采集与 DAgger 现场纠偏管线", "entity": "Robotics Data Vendors", "mechanism": "全球分布式采集员佩戴头戴相机、手持 UMI 夹爪、肌电腕带与触觉手套生产百万小时级第一视角视频，后训练结合遥操作与 DAgger 人工即时接管纠偏。", "metric_or_tradeoff": "幻灯片引述单小时采集成本 1 至 200 USD；现有硬件遗漏 20% 至 50% 手部细节且缺力反馈，机器人数据规模仍落后 GPT-3 约 8,000 倍。", "source_url": "https://99d.substack.com/p/building-the-robot-corpus"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Real-to-Sim 物理仿真与 Task Factory 长尾故障放大回路", "entity": "Waymo / Robotics Labs", "mechanism": "借鉴自动驾驶先例，从真实产线捕获极端长尾故障作为物理锚点，由编码智能体快速搭建仿真环境并千百倍放大训练。", "metric_or_tradeoff": "当前 Real-to-Sim 视觉演示已成熟，但摩擦力、形变与质量等物理参数尚未对齐，纯仿真策略直接迁移真机仍易失效。", "source_url": "https://99d.substack.com/p/building-the-robot-corpus"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "独立机器人部署服务公司 (Customer-Centric Deployco)", "entity": "Robotics Deployment Integrators", "mechanism": "由早期进厂布设采集硬件切入企业客户，待模型跨过拐点后演进为中立系统集成商，统筹多品牌选型、运维、车队融资与现场数据回流。", "metric_or_tradeoff": "纯卖数据买家集中且终局价值低；转型业务结果交付与场地专属数据沉淀可形成复利壁垒，初期可配遥操作员兜底窄场景。", "source_url": "https://99d.substack.com/p/building-the-robot-corpus"}]
---

<a id="digest-e9d96eee5cc8cfea"></a>
# 聊完 50 位一线从业者，他发现机器人数据公司更像早期 Uber

2026-12-11 · Yoni Rechtman / 99% Derisible (Slow Ventures) · 有来源缺口

[本地原件归档](../../../raw/e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d) · 固定材料版本 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d@1` · [一手原站](https://99d.substack.com/p/building-the-robot-corpus) · [触发线索（深思SenseAI）](https://mp.weixin.qq.com/s/1yfjFViGSLHriyhVSFIVBg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==机器人训练数据供应链与部署公司（Deployco）演进路径（核心定义）==：由于物理世界缺少可供免费抓取的互联网语料库，机器人训练数据必须由人类穿戴采集硬件、遥操作与现场接管纠偏（DAgger）在真实或模拟工业场景中逐小时「原生创造（Originated）」。这种重线下履约、重硬件运维与脉冲式买方需求的供应链结构，决定了纯售卖训练数据属于高现金流、低终局价值（Low Terminal Value）的阶段性生意；胜出者将借助早期入厂积累的交付团队、实验室信誉与客户关系，在仿真与强化学习（RL）跨过可用性拐点后演进为对产线结果负责的机器人部署公司（Deployco）。

- 背景与归属：正文核心观点直接取自纽约早期风投机构 Slow Ventures 合伙人 Yoni Rechtman（负责管理约 3.25 亿美元早期基金）于 2026-12-10 在个人 Substack 专栏 99% Derisible 发布的一手长文《There is no internet for robots》（99d.substack.com/p/building-the-robot-corpus ，同步释出伴随演示文稿 docsend.com/view/ep78qivf4anzyr4w ，系前作《Data to deployment》的续篇）。该文基于作者一个月内对约 50 位机器人数据供应链从业者（覆盖数据供应商、硬件厂商、标注商、仿真团队、前沿实验室与部署公司）的一手访谈，并对照其此前对 60 余位大模型人类数据从业者的调研；双层策略对比数据源自 NVIDIA Seattle Robotics Lab 于 2026 年 10 月发布的 CoRL 2026 LBR 研究《Astranomy》（Jenai Xuning Yang 等人）。场景与利益披露方面，Yoni Rechtman 作为早期风险投资人倾向寻找具备网络效应、企业客户独占关系与非稀释性数据变现能力的部署层与企业转型标的，对纯数据中介的终局估值持审慎判断；NVIDIA 团队则在自有 RoboLab-120 仿真基准与 Cosmos3-Nano-Policy 上开展零样本评测。

- 核心实证与边界：Yoni 一手全文与嵌入幻灯片给出以下关键边界指标：穿戴采集硬件在复杂手部动作中仍会遗漏 20% 至 50% 的细微特征且普遍缺乏力与触觉感知；百万小时以上第一人称（Egocentric）视频已迅速大宗商品化，10 万小时级中后训练订单通常要求跨越多类异构环境（即便是 8,000 名工人的单一大型工厂也仅计为 1 个环境并快速饱和）；文中嵌入幻灯片引用 Science Robotics 测算指出机器人数据规模仍落后 2020 年 GPT-3 约 8,000 倍、单小时采集成本区间为 1 至 200 USD（具体折算口径未在正文展开）。在策略层《Astranomy》实证中，未经机器人微调的通用大模型 GPT-6 Astra 在 RoboLab-120 基准上取得 74.8% 成功率（Agentic，完成分 83.6%）、66.3%（Direct）与 66.5%（Orchestrated），领先榜单最佳专用模型 Lakeside（51.0%）、Cosmos3-Nano-Policy（36.8%）及 π0.5（28.0%）。该评测存在明确边界，与 Yoni 在文中指出的「现有基准几乎局限于干净桌面简单抓取放置」相互印证：RoboLab-120 仅为桌面级多步抓取仿真，且==仿真环境在模型推理期间会暂停等待==；GPT-6 Astra 在 Agentic 模式下单次调用延迟达 13.37 秒（Direct 高达 18.56 秒）、单回合消耗 3,090 万 token（API 成本 36.40 USD），远未能满足 15 Hz 真机实时控制所需的毫秒级响应（π0.5 为 46.96 毫秒，Cosmos3-Nano-Policy 为 713.76 毫秒）。

### 一、没有现成的互联网：机器人数据从零生产的运营现实

大模型爆发受益于公开互联网沉淀的网页、书籍与代码语料，实验室几乎以零边际成本抓取即可完成预训练；ChatGPT 上线后数亿用户的日常交互自然回流为低成本生产轨迹，后期私有数据采购也多属存量数据库（现成 CSV 或结构化记录）的批量导出。机器人行业从供应链起点就完全缺失这类免费存量：既无公开物理动作网络可爬，也无上亿台家用机器人回传运行日志。Yoni 在文中直白点出这一约束：==机器人数据在纳入模型之前必须先被原生创造（The data must be originated before it can be incorporated），买方在预训练阶段就必须自掏腰包采购下单前尚不存在的数据，市面上没有现成 CSV 可供倒卖==。

为了每小时硬造出可训练的动作轨迹，机器人数据商业高度类似早期 Uber 的线下双边调度与履约网络（比纯软件或代码 RL 创业公司重得多，无法靠几名专家闭门造车）：组织数以千计的一线采集员佩戴头戴或胸挂相机拍摄日常任务，将触觉手套与多机位支架派发至合作工厂，在自建模拟车间（「训练房 training gyms」）布设工位，或雇佣遥操作员操控半成品机器人。核心竞争壁垒落在一线运营敏捷性、成本管控与全球交付调度上。

| 比较维度 | 大模型人类数据供应链 | 机器人训练数据供应链 |
| :--- | :--- | :--- |
| 预训练数据来源 | 免费抓取公开互联网文本与代码，后期批量导出存量数据库 | 无现成语料，预训练起即需人工逐小时拍摄与传感采集（「没有 CSV 可卖」） |
| 数据规模与采购量级 | 2020 年 GPT-3 起步即具备万亿级 token 储备 | 相对效用下的采购量更大（仍在补预训练）；幻灯片引述规模落后 GPT-3 约 8,000 倍 |
| 履约与生产形态 | 纯软件环境、线上众包与专家评估（如代码 RL 环境） | 全球重线下履约、场地租赁与硬件调度（早期 Uber 模式） |
| 工资套利与场景张力 | 全球远程高智商外包套利顺畅 | 工资套利（亚非拉/欧）与美国高人力成本标准产线逼真度存在错配 |
| 硬件与传感损耗 | 仅需通用计算终端，几乎无专用物理损耗 | 「遥测」实指物理传感器：支架、夹爪与手套高频丢失/损坏/被盗，漏掉 20% 至 50% 手部细节 |
| 稀缺性与复购周期 | 专家长程推理与行业私有库持续演进 | 百万小时第一视角视频已成标品；需求呈脉冲式，单一 8,000 人大厂仅算 1 个环境 |

==工资套利与场景逼真度的结构性矛盾==进一步压缩了简单降本空间。供应商普遍向欧洲、拉美、印度、非洲与东南亚转移采集人力以压低时薪，然而在当下经济账上最先成立的部署市场集中在人力最昂贵的美国标准化工厂与仓库，低成本地区简陋环境拍出的数据往往难以迁移至北美产线。与此同时，Yoni 指出==机器人领域的「telemetry（遥测）」是字面意义的实体传感硬件==：头戴多机位支架、手持夹爪（UMI）、触觉手套、肌电（EMG）与肌腱腕带不仅长期缺货、损坏、丢失甚至被盗，即便顶级设备仍无法稳定测出接触力度与真实触感，导致约 20% 至 50% 的手部细微动作失真。

在数据品类与价值链排序上，任何能标准化量产的品类单价都在快速归零。2026 年初第一人称视角（Egocentric）视频曾是最抢手的商品，如今单价已明显滑落，仅因它是目前唯一能规模化堆到百万小时以上的基础底座而保持巨大出货量。真正形成溢价的是==环境多样性==与==后训练纠偏数据==：中后训练阶段买方需求呈==脉冲式（Episodic）且不可持续复购==，往往一口气采购某类特定任务数千小时即宣布饱和；一个 10 万小时的大单常常分散到大量异构场景，哪怕一座拥有 8,000 名工人的工厂也只算单一环境。采集原片仍需经过清洗、任务切分与姿态/抓握轨迹标注，而遥操作（Teleop）、外视角（Exocentric）、触觉/UMI 及产线实机数据（尤其是机器人自主运行即将出错时由人工接管纠偏的 DAgger 记录）构成了截然不同的高价值数据层级；至于最末端的仿真强化学习（RL），目前在机器人领域仍属未攻克阶段。

### 二、双层大脑架构兴起：通用大模型做规划，小模型管手脚

![聊完 50 位一线从业者，他发现机器人数据公司更像早期 Uber：成功率 (SR)对比](assets/auto_e9d96eee_bar.svg)

前沿实验室与专用机器人模型阵营长期争论控制权归属：到底应该训练端到端的通用机器人大模型（General Robotics Models），还是直接让前沿多模态大语言模型统筹行动。一线实证与工程实践正快速指向==双层机器人心智（Bicameral Robot Mind）三层架构==：

1. ==大脑（System 2）==：由前沿通用大模型（如 GPT-6 Astra）担任慢思考规划与工具调度层，负责长程语义理解与技能编排。

2. ==肌肉记忆（System 1）==：由一批小而快的专用策略模型构成，每个策略绑定特定技能与身体构型，如人类的「肌肉记忆」般在无意识高频率下将意图转化为连续关节与末端动作。

3. ==物理本体层（Body）==：机械臂、灵巧手、夹爪或人形整机负责真实物理执行。

==本工作台核查==：Yoni 原文直接引用了 NVIDIA Seattle Robotics Lab 于 2026 年 10 月发布的《Astranomy》实证结果（测试条件为 RoboLab-120 的 120 项多步桌面抓取任务、每任务 5 个随机种子、DROID 机器人 15 Hz 仿真），零微调的前沿通用模型在推理规划上开箱即用击败了专用机器人视觉-语言-动作模型（VLA）：

| 策略形态 / 模型 | 架构角色 | 成功率 (SR) | 完成分 (Score) | 单次调用平均延迟 | 单成功回合 Token / API 成本 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| GPT-6 Astra (Agentic Policy) | Codex 持久化会话 + 历史上下文 + 工具 | 74.8% | 83.6% | 13.37 秒 | 3,090 万 tokens / 36.40 USD |
| GPT-6 Astra (Orchestrated Policy) | Codex + Astra 审核/改写 Cosmos3 提议 | 66.5% | 79.1% | 11.50 秒 / 2.74 秒 | 1,100 万 tokens / 17.72 USD |
| GPT-6 Astra (Direct Policy · EEF) | 无历史上下文，API 直接输出末端位姿 | 66.3% | 76.7% | 18.56 秒 | 16 万 tokens / 1.96 USD |
| Lakeside (既有榜单最佳 RFM) | 专用机器人基础模型（LWM） | 51.0% | 65.3% | 1.28 秒 | 本地部署（无公开 API 计费） |
| Cosmos3-Nano-Policy (16B WAM) | 经 DROID 微调的世界动作模型 | 36.8% | 51.9% | 713.76 毫秒 | 本地部署 |
| π0.5 (Physical Intelligence VLA) | 专用视觉-语言-动作策略模型 | 28.0% | 43.4% | 46.96 毫秒 | 本地部署 |

Yoni 基于「Scaling Laws 与苦涩的教训（Bitter Lesson）」明确看多 System 2 统筹架构：前沿大模型实验室每年投入数百亿美元算力与语料提升多模态推理能力，等于为机器人行业提供源源不断的「免费外挂大脑（Found Money）」，即便这一趋势会挤压独立「通用机器人大脑」创业公司的空间，对机器人产业整体却明确利好。然而就像人类脑中具备通用推理能力却无法不经练习直接从叠衣服切换去电焊，真实产线也绝不可能容忍机械臂每次动作等待 13 至 18 秒并耗费 36.40 USD；拧旋钮、捏纸杯等高频力控技能依然高度依赖特定任务数据训练出来的 System 1 策略。

因此，Yoni 判断机器人行业眼下真正的头号风险==在于机器人本身还不够好用==，远大过「被大模型实验室顺手吞并」的担忧。==本工作台核查==：除了模型层，物理本体层的可靠执行同样构成双层架构落地的底层约束——以国内力控操作基础设施商==天机（广东天机智能系统有限公司）==为代表的企业正专注于 MEMS 关节扭矩传感器、力控人形双臂（Marvin 系列）及 21 自由度直驱灵巧手等本体与底层控制部件，为上层大模型提供毫秒级稳定力位执行载体（截至 2026 年初已覆盖全球 45 家人形整机客户）。

### 三、打破部署死循环：物理仿真、The Task Factory 与真实故障数据的咬合

机器人规模化落地的最大障碍是一重死亡循环：==机器人不够好用，工厂就不敢引入产线；无法进入真实产线，就拿不到真实环境运行与纠偏数据；缺乏现场数据，机器人就变不好用==。指望靠采购尚未成熟的低效真机铺设现场攒数据，在经济上完全无法自洽。

突破这一死循环的唯一出口是==物理仿真与机器人 RL 环境==。Yoni 预测大模型与编程智能体（Coding Agents）将复制软件领域的降本轨迹：一年前为简单电脑操作或知识工作构建一套 RL 环境还是沉重的工程项目，如今几乎可用提示词一次性克隆出完整 SaaS 仿真环境。物理仿真眼下正处于 AI 视频生成的早期「威尔·史密斯吃意大利面」时刻：给几张工厂照片生成的 Real-to-Sim 画面在视觉上已经足够逼真，但摩擦力、材料形变与质量等底层物理参数尚未校准对齐，导致仿真学到的动作无法有效迁移至真机（Sim-to-Real）。一旦物理校准与基准体系（目前机器人评测仍普遍停留在干净桌面上的简单抓取放置）跨过门槛，复杂物理 RL 环境的构建成本将出现断崖式下跌。

同时，Yoni 将此前文章提出的==「任务工厂（The Task Factory）」（99d.substack.com/i/223766685/building-the-task-factory）==机制直接套用到机器人学习中：将 AI 部署进真实企业的业务重组过程，本质上在持续发明全新且贴近现实工况的故障用例（Failure Cases），并顺带产出极高价值的连续运行遥测轨迹（无论是外部变现还是内部回流迭代均具极高复利）。借鉴自动驾驶领域的 Waymo 先例，第一视角视频适合搭建通用底座，而校准物理仿真器极其依赖多样化、富含上下文的真实故障参考数据——==真实世界负责捕获边缘故障，仿真环境负责将其放大演化并反复训练==。

### 四、终局商业形态：从卖数据外包走向机器人部署公司（Deployco）

从商业终局审视，纯售卖训练数据（乃至环境与 RL 包）与大模型人类数据类似，属于==高现金流但低终局价值==的生意：资产难以随时间持续复利沉淀，买家高度集中在少数几家前沿实验室，且订单随研究方向与融资节奏剧烈摆动，低门槛与寡头买方持续压低长期利润率。

因此，机器人数据赛道最有价值的终局形态是演进为==机器人部署公司（Deployco）==——兼具深度企业客户关系、一线实验室紧密度与高密度工程人才，以端到端机器人转型合作伙伴的身份掌控「数据收集 -> 仿真训练 -> 现场部署」学习回路。更关键的是，这一跃迁在机器人赛道会比大模型人类数据发生得更快：人类数据公司往往要给实验室做了多年外包才攒够信誉敲开企业客户大门，而机器人数据公司为了采集工业数据，从第一天起就必须驻场工厂，天然在第一时间建立了企业客户关系，且现场产出的场地专属数据（Site-specific Data）会直接让模型更适配该客户的具体业务。

Yoni 引用其前作《Spiritual Salvation Through AI》（99d.substack.com/p/theres-only-one-company）指出企业客户的真实付费逻辑：==企业买家根本不想买孤立的软件或设备，他们只愿为可验证的业务改造与生产力跃迁买单==。而在物理 AI 周期中，由于机器人采购资本开支高昂、试错机会成本与产线停机代价巨大，将理论能力送入真实产线的「部署环节」成为极其狭窄的价值咽喉，部署即服务（Deployment-as-a-Service）公司绝非单纯的传统外包顾问，它们以软件体系为内核，持续从==运维管理、车队融资（Financing）与现场数据==三端赚取经常性收入（Recurring Revenue）。

成功的机器人部署公司将分化出两类主导模式，并在各自极端情形下走向一体化：

1. ==绑定上游厂商的代理型部署公司（Vendor-Captive Deployco）==：类似汽车 4S 店或卡特彼勒（Caterpillar）的区域独家经销商，无论股权是否由主机厂持有，均在特定地理区域或垂直行业深度绑定单一模型或硬件巨头，换取廉价硬件、早期模型权限与导流线索。仅当上游出现像 Caterpillar 般的绝对支配厂商且具备区域排他壁垒时，该模式收益显著。

2. ==站在客户侧的独立部署公司（Customer-Centric Deployco）==：当上游模型与本体如同云数据仓库 Snowflake 般多强竞争且缺乏地域壁垒时，大客户需要中立伙伴跨品牌选型、统筹维保并对业务结果全权负责。Yoni 默认更看好客户中心型模式；而其最极致形态便是==机器人化产业控股平台（Roboticized Holdco / 实体转型平台）==——放弃上游厂商补贴，直接控股并改造传统运营公司，独享全部效率利润并将每次部署产出的现场数据彻底留作内部护城河。

==本工作台推断==：对照 Yoni Rechtman 于 2026-12-04 发布的《The secret third way to build a data business》（提出「顺带生产者 Incidental Producers」框架，指主营实体或企业服务的公司将日常作业副产的 RL 环境与现场数据外部化变现，以补贴主业扩张），独立 Deployco 正处在数据商业化与实体改造的交汇枢纽：企业驻场部署持续副产独一无二的场地专属数据，既可内部反哺模型精度，也可作为高毛利副产品回售给前沿实验室，反过来贴补早期真机落地的硬件折旧与人工成本。

### 五、入局路径、市场空间与三大看空检验

面向当下想切入机器人赛道的创业者，Yoni 拆解了三条现实路径及「黄金通道（The Golden Path）」：

- ==等模型彻底成熟再进场==：几乎必败，待拐点到来时先行者早已凭前期数据业务积累起运维人才、客户信任与交付渠道。

- ==当下直接做纯粹部署公司==：存在可行性但对判断精度要求极高，必须同时选对「当下机器人勉强能胜任的窄工位与环境」（如简单抓取、码垛）以及「用后端遥操作员随时兜底交付 SLA」的履约机制。在此模式下，==数据同时承担两项职能（Data does two jobs）==：对外出售作为 GTM 加速器直接补贴单次部署成本并改善毛利，对内则作为研发燃料打磨专属工况的模型表现；若在单一垂直领域扎得足够深，甚至应直接转型为垂直整合的机器人运营实业公司（Robot-native Opco）。

- ==先做数据公司、再转型 Deployco（面向多数创业者的默认黄金路径）==：机器人正处于由仿真与 RL 驱动的能力 S 曲线前夜，创业者应借当下前沿实验室的采购现金流养活线下履约团队并进入客户车间；待「物理世界的 ChatGPT 时刻」触发能力垂直爬升时，即可凭借已有团队、客户通道、资金与信用直接完成角色切换。Yoni 预测这一市场有望孕育出千亿美元（1000 亿美元级）的龙头 Deployco 及一批百亿美元（100 亿美元级）竞争者——正如 LLM 数据龙头 Mercor 正向企业 AI 转型演进，机器人赛道的创业者应效仿这一渐进轨迹（「Be the Mercor of robotics」），先靠数据现金流蓄力再自然进入部署终局，避免过早跳过中间阶段。

针对上述黄金路径可能失效的风险，Yoni 在文末正面拆解了三大看空假设（The Bear Case）：

1. ==实验室数据预算在 Sim-to-Real 拐点前枯竭==：机器人数据买方高度集中且预算随技术路线摇摆，许多中小交付商将在接单履约的泥泞中淘汰；但与人类文本数据已跨过预训练峰值相比，机器人仍在补预训练基础设施阶段，且继编码智能体（Coding Agents）之后，机器人与生物制药是少数能支撑前沿实验室下一轮百亿级营收增长的实体赛道，采购资金窗口期大概率显著长于大模型人类数据。

2. ==机器人本体厂（OEM）亲自下场自建部署团队，独立方无生存空间==：如同传统 ERP、汽车经销网络以及 LLM 领域的附属/自营部署团队（如 The Deployment Company / Ode 与 OpenAI 前线部署工程师 FDE），硬件厂必然扶植自有或绑定式服务体系。但专属服务商的北极星指标始终是推销自家硬件与改进自家能力，而工业客户为避免单一供应商单点故障风险，依然需要中立角色担任系统集成商、跨品牌管理方与车队融资方。

3. ==纯仿真彻底消除真实采集价值，现场数据不再值钱==：随着仿真与 RL 成熟，单小时普通真实视频的边际价格的确会急剧贬值，但在人机混杂的动态复杂产线中，物理仿真器始终需要真实参考数据与长尾故障样本来对齐校准；更重要的是，即便全部策略都只在仿真中练就，昂贵的机器硬件仍须由专业团队选型、搬进车间、接入产线并长期维保——无论训练数据从何而来，实体部署本身的物理壁垒不会消失。

### 核心观点

- ==观点==：Yoni Rechtman 认为即使不考虑第二幕向千亿级 Deployco 的商业跃迁，仅凭物理环境复杂度、硬件本体多样性、任务关键性与当前极度匮乏的数据存量这四重壁垒，机器人原生数据供应链本身的长期市场纵深也明显优于大模型人类数据；而对于真正瞄准实体世界改造的创业者而言，数据订单是最现实的非稀释性燃料与进厂通行证——大模型免费继承了互联网，机器人产业则必须靠一线运营亲手筑起属于自己的物理语料基础设施。

---

## 原文摘录与一手信源存证

> 机器人没有免费语料，所有训练数据都得靠人在现实世界一小时一小时硬造出来。也正因为这个看似笨重的起点，机器人数据公司很难一直只当卖数据的外包商，最后跑出来的赢家，大概率都会长成帮工厂把机器人真正用起来的部署公司。
> — 原文摘录，文字段落 1；证据 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d-excerpt-1@2`

> 他们在 120 个多步抓取任务的评测集 RoboLab-120 上做了一次正面对比，把通用大模型 GPT-6 Astra 直接拿来当机器人策略，不经额外的机器人数据微调。
> — 原文摘录，文字段落 2；证据 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d-excerpt-2@2`

一手材料：

- There is no internet for robots (99% Derisible) · Yoni Rechtman / 99% Derisible (Slow Ventures) · [原站](https://99d.substack.com/p/building-the-robot-corpus) · [主体档案：Slow Ventures](../entities/funds/Slow%20Ventures.md) / [主体档案：99% Derisible (Yoni Rechtman)](../entities/people/99%25%20Derisible%20%28Yoni%20Rechtman%29.md) · [本地原件](../../../raw/af67cd2e0156747dbd1b3b57ab89260ee62a5a28e499f20673e6a7ab6e3bfe05)
  材料版本 `digest-material-af67cd2e0156747dbd1b3b57ab89260ee62a5a28e499f20673e6a7ab6e3bfe05@1`；获取方式 `curl_full_text`。
  > Over the last month I've met ≈50 people across the robotics data supply chain: data vendors, hardware makers, annotators, sim shops, labs, and deploy cos. — 原文提取
  > This is a follow-up to Data to deployment. Everything happening in LLM data is coming for robotics data, a few years behind and with one critical difference: there's no internet for robots. — 原文提取
- Astranomy: An empirical study of GPT-6 Astra as a native robot policy (NVIDIA SRL / CoRL 2026 LBR) · NVIDIA Seattle Robotics Lab · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：NVIDIA Seattle Robotics Lab](../entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · [本地原件](../../../raw/6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1)
  材料版本 `digest-material-6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1@1`；获取方式 `web_fetch_full_text`。
  > Overview 1. Introduction 2. Study Design 2.1. Policy Configurations 2.2. Inference-time ablations 3. Results 3.1. What information and action choices affect Astra's behavior? 3.1.1. — 原文提取
  > Key takeaways A general-purpose model has the capability of operating as a native robot policy for general-purpose pick-and-place. — 原文提取

归属与范围：已直接抓取并完整归档一手英文全文：Slow Ventures 合伙人 Yoni Rechtman 于 2026-12-10 在个人 Substack《99% Derisible》发布的《There is no internet for robots》（https://99d.substack.com/p/building-the-robot-corpus ，正文 3,899 词 / 23,855 字符，含 11 个完整章节、12 张嵌入式演示幻灯片、伴随 DocSend 演示稿 https://docsend.com/view/ep78qivf4anzyr4w ，以及《Data to deployment》《The Task Factory》《Spiritual Salvation Through AI》站内超链接），并结合 NVIDIA Seattle Robotics Lab 的 CoRL 2026 LBR 实证报告《Astranomy》（https://research.nvidia.com/labs/srl/projects/astranomy/）与硬件执行层「天机」（广东天机智能系统有限公司）核查及《Incidental Producers》跨文章推演完成全量改写；已合并同源 X 长文镜像 https://x.com/yrechtman/status/2131042026183434657 （@yrechtman，X 版 DocSend 链接 https://docsend.com/view/853rehdptchfh9se ）

来源缺口：

- `not_disclosed`：Yoni Rechtman 一手长文嵌入幻灯片引用 Science Robotics 测算提及机器人训练数据规模落后 2020 年 GPT-3 约 8,000 倍、单小时采集成本区间 1 至 200 USD，但全文正文及伴随链接未披露该 Science Robotics 文献的具体卷期及跨模态折算口径（视频小时数与文本 token 的换算基准）。
- `not_disclosed`：一手资料未披露早期机器人部署公司（Deployco）采用遥操作兜底时的具体人机配比、单工位硬件回本周期及不同制造行业场景下的实际毛利率区间。

[返回赛道总览](../赛道总览.md#digest-e9d96eee5cc8cfea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
