---
title: "聊完 50 位一线从业者，他发现机器人数据公司更像早期 Uber"
type: blog_digest
sector: "具身智能"
source: "Yoni Rechtman / 99% Derisible (Slow Ventures)"
published_at: "2026-12-11"
raw_sha256: "e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d"
material_version: "digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d@1"
origin_url: "https://99d.substack.com/"
trigger_source: "深思SenseAI"
trigger_url: "https://mp.weixin.qq.com/s/1yfjFViGSLHriyhVSFIVBg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.5096
doc_kind: "research"
research_lens: "sector_macro"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "System 2 + System 1 分层控制 (Astranomy Orchestrated)", "entity": "NVIDIA Research / OpenAI", "mechanism": "Codex 持久化会话中的 GPT-6 Astra 担任高层慢思考监工，定期审核并按需改写 Cosmos3-Nano-Policy 生成的 15 步低层动作块。", "metric_or_tradeoff": "RoboLab-120 成功率达 66.5%（完成分 79.1%），较纯 Cosmos3-Nano-Policy 提升 29.7 个百分点，单成功回合 API 成本 17.72 USD。", "source_url": "https://research.nvidia.com/labs/srl/projects/astranomy/"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "GPT-6 Astra Agentic Policy (Codex 托管策略)", "entity": "NVIDIA Research / OpenAI", "mechanism": "零机器人微调下将 GPT-6 Astra 接入持久化 Codex 会话，保留历史观测与执行反馈并以动态步长直接输出末端位姿目标。", "metric_or_tradeoff": "RoboLab-120 成功率达 74.8%（领先 Lakeside 23.8 个百分点），但单次调用延迟 13.37 秒且单回合消耗 3090 万 token（36.40 USD）。", "source_url": "https://research.nvidia.com/labs/srl/projects/astranomy/"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "跨区域人类第一视角采集与 DAgger 现场纠偏管线", "entity": "Robotics Data Vendors", "mechanism": "全球分布式采集员佩戴头戴相机与触觉手套生产百万小时级第一视角视频，后训练结合遥操作与 DAgger 人工即时接管纠偏。", "metric_or_tradeoff": "单小时采集成本 1 至 200 USD；现有硬件遗漏 20% 至 50% 手部细节且缺力反馈，现有机器人数据规模仍落后 GPT-3 约 8000 倍。", "source_url": "https://99d.substack.com/"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Real-to-Sim 物理仿真与真实长尾故障放大闭环", "entity": "Waymo / Robotics Labs", "mechanism": "借鉴自动驾驶先例，从真实产线捕获极端长尾故障作为物理锚点，由编码智能体快速搭建仿真环境并千百倍放大训练。", "metric_or_tradeoff": "当前 Real-to-Sim 视觉演示已成熟，但摩擦力、形变与质量等物理参数尚未对齐，纯仿真策略直接迁移真机仍易失效。", "source_url": "https://99d.substack.com/"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "独立机器人部署服务公司 (Customer-Centric Deployco)", "entity": "Robotics Deployment Integrators", "mechanism": "由早期进厂布设采集硬件切入企业客户，待模型跨过拐点后演进为中立系统集成商，统筹多品牌选型、运维、车队融资与现场数据闭环。", "metric_or_tradeoff": "纯卖数据买家集中且终局价值低；转型业务结果交付与场地专属数据沉淀可形成复利壁垒，初期可配遥操作员兜底窄场景。", "source_url": "https://99d.substack.com/"}]
---

<a id="digest-e9d96eee5cc8cfea"></a>
# 聊完 50 位一线从业者，他发现机器人数据公司更像早期 Uber

2026-12-11 · Yoni Rechtman / 99% Derisible (Slow Ventures) · 有来源缺口

[本地原件归档](../../../raw/e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d) · 固定材料版本 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d@1` · [一手原站](https://99d.substack.com/) · [触发线索（深思SenseAI）](https://mp.weixin.qq.com/s/1yfjFViGSLHriyhVSFIVBg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==机器人训练数据供应链与部署公司（Deployco）演进路径（核心定义）==：由于物理世界缺乏现成的互联网级语料库，机器人训练数据必须通过人工穿戴采集设备、遥操作与现场纠偏（DAgger）在真实或模拟工业场景中逐小时「原生创造（Originated）」。这一重线下履约、重硬件运维与低买方留存的供应链结构，决定了单纯售卖训练数据属于高现金流但低终局价值（Low Terminal Value）的阶段性生意，胜出者将顺着客户产线关系向负责集成、运维、融资并直接交付产线结果的机器人部署公司（Deployco）演进。
- 背景与归属：核心行业观察源自纽约风投机构 Slow Ventures 合伙人 Yoni Rechtman（负责管理约 3.25 亿美元早期基金）在个人专栏 99% Derisible（2026-12-10，《There is no internet for robots》）中披露的一手调研，该文基于其一个月内对约 50 位机器人数据供应链从业者（覆盖数据供应商、硬件制造商、标注商、仿真团队、前沿实验室与部署公司）的密集访谈，并结合此前对 60 多位大模型人类数据从业者的对比访谈而成；策略架构对比的量化实证则来自 NVIDIA Seattle Robotics Lab 于 2026 年 10 月发布的 CoRL 2026 LBR 研究《Astranomy》（Jenai Xuning Yang 等人）。场景与利益披露方面，Yoni Rechtman 作为早期风险投资人，其分析立场天然倾向于寻找具备网络效应、企业客户独占关系及非稀释性数据变现潜力的应用与部署层标的（Slow Ventures 已在企业 AI 部署与长尾网络代理赛道布局），对纯数据经纪模式持看空终局价值的态度；NVIDIA 研究团队则在自有 RoboLab-120 仿真基准及 Cosmos3-Nano-Policy 上开展零样本评测，需结合仿真前提与商业立场审视。
- 核心实证与边界：量化结论显示，目前机器人训练数据规模仍远不及 2020 年的 GPT-3（约差 8000 倍），单小时采集成本区间为 1 至 200 美元，现有穿戴采集硬件仍会遗漏人手 20% 至 50% 的细微动作；在 NVIDIA RoboLab-120 基准测试中，未经机器人数据微调的通用模型 GPT-6 Astra 在持久化 Codex 会话（Agentic Policy）下成功率达 74.8%（完成分 83.6%），Direct Policy（API 裸跑）达 66.3%（完成分 76.7%），监督 Cosmos3-Nano-Policy 的 Orchestrated Policy 达 66.5%（完成分 79.1%），分别大幅领先榜单最强专用模型 Lakeside（51.0%，差距达 23.8 个百分点）以及 Cosmos3-Nano-Policy（36.8%）与 π0.5（28.0%）。实证边界在于：RoboLab-120 仅覆盖桌面级多步抓取放置仿真任务，且==仿真环境在模型推理期间会暂停等待==；GPT-6 Astra 在 Agentic 模式下单次调用延迟达 13.37 秒（Direct 模式高达 18.56 秒），单回合平均消耗 3090 万 token（API 账单达 36.40 美元，Direct 为 1.96 美元、Orchestrated 为 17.72 美元），与 15 Hz 真机实时控制所需的毫秒级响应（π0.5 为 46.96 毫秒，Cosmos3-Nano-Policy 为 713.76 毫秒）存在巨大物理与经济鸿沟。

<!-- primary-visual-gallery:begin -->
![原站图表 · RoboLab scene for ReorientJug](assets/auto_web_e9d96eee_fig1.webp)
![原站图表 · RoboLab scene for Stack3RubiksCube](assets/auto_web_e9d96eee_fig2.webp)
![原站图表 · RoboLab scene for TakeSpatulaOffShelf](assets/auto_web_e9d96eee_fig3.webp)
![原站图表 · RoboLab scene for FoodPackingByColor](assets/auto_web_e9d96eee_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、没有现成的互联网：机器人数据从零生产的运营现实

大模型爆发受益于公开互联网沉淀的网页、书籍与代码语料，实验室近乎零边际成本抓取后即可完成预训练；ChatGPT 上线后，亿级用户每日继续回传真实交互记录，后期私有数据采购也多属现成数据库（如 CSV 或结构化记录）的打包导出。机器人行业则完全缺失此类存量资产：现实世界既无待导出的操作日志，也无亿级家用机器人回传动作轨迹，买方在预训练阶段就必须自掏腰包采购「下单前尚不存在」的原生数据。

为了每小时硬造出可训练动作，供应商必须在真实车间或自建模拟厂房（「训练房」）铺设重资产采集网络：组织数以千计的采集员佩戴头戴相机或胸挂支架拍摄第一人称日常动作，将多机位支架与触觉手套运入工厂，或雇佣遥操作员远程操控半成品机器人。这一运作模式与研究型实验室截然不同，更接近早期 Uber 的线下双边履约与调度网络，核心壁垒在于运营敏捷性与成本控制。

| 比较维度 | 大模型人类数据供应链 | 机器人训练数据供应链 |
| :--- | :--- | :--- |
| 预训练数据来源 | 免费抓取公开互联网文本与代码，后期导出存量数据库 | 无现成语料，预训练起即需人工逐小时拍摄与传感采集 |
| 数据规模差距 | 2020 年 GPT-3 起步即拥有万亿级 token 储备 | 现有规模落后 GPT-3 约 8000 倍 |
| 履约与生产形态 | 纯软件环境、线上众包与专家评估（如代码 RL 环境） | 全球重线下履约、场地租赁与硬件派发（早期 Uber 模式） |
| 工资套利与场景张力 | 全球远程高智商外包套利顺畅 | 工资套利（亚非拉/欧）与美国高人力成本标准产线逼真度存在错配 |
| 硬件与传感损耗 | 仅需通用计算终端，几乎无专用物理损耗 | 穿戴支架、触觉手套与肌电腕带高频丢失/损坏/被盗，漏掉 20% 至 50% 手部细节 |
| 稀缺性与复购周期 | 专家长程推理与行业私有库持续演进 | 百万小时第一视角视频已成标品；单一 8000 人大厂仅算 1 个环境，饱和即停单 |

==工资套利与场景逼真度的结构性矛盾==进一步压缩了简单降本空间。供应商普遍在欧洲、拉美、印度、非洲与东南亚进行人力套利，然而机器人在经济上最先算得过账的部署市场集中在人力最昂贵的美国标准化工厂与仓库，低成本地区简陋环境采集的动作在北美产线极易失效。与此同时，硬件管理成为比管人更棘手的瓶颈：头戴多机位设备、手持夹爪、触觉手套与肌电腕带长期缺货且损耗极高，即便顶级传感器也难以测出接触力度与真实触感。

在数据价值链上，原始视频正迅速大宗商品化。2026 年初第一人称视角（Egocentric）视频曾是最抢手的品类，年底单价已明显滑落，目前仅因它是唯一能堆至百万小时以上规模的基础预训练底座而维持交易量。真正稀缺且溢价高的是==环境多样性==与==后训练纠偏数据==：一个 10 万小时的订单往往要求覆盖海量异构场景与任务，即便是拥有 8000 名工人的大型工厂，一旦窄任务采满数千小时即告饱和，导致中后期采购呈脉冲式、非经常性特征。清洗、切分任务、标注姿态与抓握轨迹只是基础加工，更高价值在于遥操作与 DAgger（让机器人自主运行并在即将出错时由人工接管纠偏的记录）。

### 二、双层大脑架构兴起：通用大模型做规划，小模型管手脚

![聊完 50 位一线从业者，他发现机器人数据公司更像早期 Uber：成功率 (SR)对比](assets/auto_e9d96eee_bar.svg)

行业长期争论机器人究竟应由端到端通用机器人模型控制，还是直接接入前沿多模态大语言模型。近期实证与工程实践正迅速收敛至==快慢双层架构（Bicameral Robot Mind）==：

1. ==大脑（System 2）==：由前沿通用大模型（如 GPT-6 Astra）担任慢思考规划层，负责理解复杂自然语言指令、拆解长程任务与调用底层技能。
2. ==肌肉记忆（System 1）==：由多个小而快的专用策略模型组成，每个策略绑定特定技能与身体构型，在几十至数百毫秒级频率下将高层意图转化为连续关节或末端动作。
3. ==物理本体层==：由机械臂、灵巧手、触觉传感或人形整机承担物理执行。

==本工作台核查==：对照 NVIDIA Seattle Robotics Lab 于 2026 年 10 月发布的《Astranomy》官方技术报告（在 RoboLab-120 的 120 项多步桌面抓取任务、每任务 5 个随机种子及 DROID 机器人 15 Hz 仿真下测得），各方案的量化表现与代价边界如下：

| 策略形态 / 模型 | 架构角色 | 成功率 (SR) | 完成分 (Score) | 单次调用平均延迟 | 单成功回合 Token / API 成本 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| GPT-6 Astra (Agentic Policy) | Codex 持久化会话 + 历史上下文 + 工具 | 74.8% | 83.6% | 13.37 秒 | 3090 万 tokens / 36.40 美元 |
| GPT-6 Astra (Orchestrated Policy) | Codex + Astra 审核/改写 Cosmos3 提议 | 66.5% | 79.1% | 11.50 秒 / 2.74 秒 | 1100 万 tokens / 17.72 美元 |
| GPT-6 Astra (Direct Policy · EEF) | 无历史上下文，API 直接输出末端位姿 | 66.3% | 76.7% | 18.56 秒 | 16 万 tokens / 1.96 美元 |
| Lakeside (既有榜单最佳 RFM) | 专用机器人基础模型（LWM） | 51.0% | 65.3% | 1.28 秒 | 本地部署（无公开 API 计费） |
| Cosmos3-Nano-Policy (16B WAM) | 经 DROID 微调的世界动作模型 | 36.8% | 51.9% | 713.76 毫秒 | 本地部署 |
| π0.5 (Physical Intelligence VLA) | 专用视觉-语言-动作策略模型 | 28.0% | 43.4% | 46.96 毫秒 | 本地部署 |

上述对比清晰解释了为什么「大脑 + 肌肉记忆」成为共识：前沿实验室每年投入数百亿美元算力与数据提升通用多模态推理能力，相当于为机器人行业免费提供越来越聪明的 System 2；但正如人类会叠衣服不代表天生会电焊，真实产线绝不能容忍机械臂每次伸手前停顿 13 至 18 秒并消耗 36.4 美元推理费用，拧旋钮、捏杯子、抗干扰力控等高频动作依然高度依赖大量特定任务数据训练出的 System 1 策略。

因此，Yoni Rechtman 判断机器人行业眼下真正的风险在于==机器人本身尚未足够好用==，远大于「被大模型公司顺手吞并」的焦虑。同时，==本工作台核查==，除了模型层，物理本体层的可靠执行同样是双层架构落地的底层约束——例如在具身智能硬件侧，以国内力控操作基础设施商==天机（广东天机智能系统有限公司）==为代表的企业正专注于 MEMS 关节扭矩传感器、力控人形双臂（Marvin 系列）及 21 自由度直驱灵巧手等「小脑与双手」部件，为上游各类大模型提供毫秒级稳定力位控制与批量化真机载体（截至 2026 年初已覆盖全球 45 家人形整机客户）。

### 三、打破部署死循环：物理仿真与真实故障数据的咬合

机器人规模化落地卡在一个经典死循环：==机器人不够可靠，工厂不敢放进产线；进不了产线，就拿不到真实环境运行与纠偏数据；没有现场数据，模型就无法变好用==。硬买不成熟机器人铺设现场攒数据在商业上完全无法算账。

唯一出口在于==物理仿真与强化学习（RL）环境==。与代码和电脑操作类 AI 相似（一年前构建简单软件 RL 环境需要工程团队数周攻关，如今借助 coding agent 几乎可一句话克隆出完整 SaaS 环境），物理仿真目前正处于早期 AI 视频生成「威尔·史密斯吃意大利面」阶段：给定几张工厂照片即可生成看似像样的 Real-to-Sim 抓放画面，但摩擦力、材料形变与物体重量等关键物理参数尚未对齐，导致仿真里练熟的策略迁回真机依然抓空。一旦底层模型与代码工具推动物理参数校准跨过门槛，构建高保真仿真环境的成本将出现断崖式下降。

需要强调的是，仿真再强也离不开真实世界数据作为锚点。借鉴自动驾驶领域 Waymo 的成功先例，极端长尾路况在现实中一年可能仅出现一次，纯靠真实行驶永远攒不够样本，但只要真车捕获到这一次边缘故障，就能在仿真中放大演练十亿次直至彻底攻克。未来机器人数据飞轮也是同一逻辑：第一视角视频搭建基础认知，真实产线专门负责捕获人机混杂环境下的罕见故障案例（Failure Cases），仿真引擎再将其千百倍放大训练。

### 四、终局商业形态：从卖数据外包走向机器人部署公司（Deployco）

从商业终局看，纯卖训练数据现金流虽佳，长期复利与终局价值却很低：买方高度集中于少数几家前沿实验室，采购需求随研究路线与融资节奏剧烈摇摆，且进入壁垒偏低、资产难以复利沉淀。在大模型人类数据赛道，头部企业如 Mercor 已率先从纯数据交付转向企业 AI 转型与落地部署（类似 OpenAI 成立的 DeployCo 及 Anthropic 关联的 Ode）。

机器人数据公司向部署公司（Deployco）的演进速度会比大模型更快。原因在于大模型数据公司需先给实验室做多年外包积累口碑再敲大企业大门，而机器人数据公司从第一天起就必须进入客户工厂安装传感器与采集设备，天然手握一线客户关系与产线痛点认知。企业客户真正愿意付费购买的是==可验证的业务结果与成本下降==（孤立的软件或硬件难以独立支撑企业级付费意愿）。

Yoni Rechtman 预计未来机器人部署公司将分化出两种主流形态，此外还存在更激进的控股改造路径：

1. ==绑定上游厂商的代理型部署公司（Vendor-Captive）==：类似汽车 4S 店或工程机械巨头卡特彼勒（Caterpillar）的区域独家代理商，绑定特定本体厂或模型巨头，换取硬件补贴、早期模型权限与客源。该模式仅在上游呈现极强区域垄断或寡头格局时收益丰厚。
2. ==站在客户侧的独立部署公司（Customer-Centric）==：当上游本体与模型如同云数据仓库 Snowflake 般群雄混战且缺乏区域壁垒时，大客户为避免单点供应链风险，更需要中立集成商跨品牌选型、运维、提供车队融资并对最终产线 KPI 负责。Yoni 默认更看好独立部署模式。
3. ==极致垂直并购路径（Buyout + 机器人改造）==：若部署公司在特定垂直行业扎得足够深，甚至可直接收购传统线下运营公司，用机器人彻底改造业务流程，独享效率提升的全部利润并把现场产出的数据完全留在内部作为非稀释性资本。

==本工作台推断==：结合 Yoni Rechtman 于 2026-12-04 发布的《The secret third way to build a data business》（提出「顺带生产者 Incidental Producers」概念，即主营实体或企业服务的公司将日常作业中副产的 RL 环境与现场数据外部化变现，以补贴主业扩张）来看，Deployco 实际上正处于这一理论的交汇点——企业现场部署产生持续的场地专属数据（Site-specific Data），而这些独一无二的局部数据既可直接反哺自身模型精度，又可在特定阶段出售给实验室补贴早期低效部署的硬件与人工成本。

### 五、入局路径与核心风险评估

对于当下想进入机器人赛道的创业者，Yoni Rechtman 对比了三条入局路径：
- ==干等模型完全成熟再入场==：几乎必输，届时先行者已在泥泞中磨合出线下履约团队、实验室信任与工厂客户渠道。
- ==现在直接做纯粹部署公司==：理论上可行但容错率极低，必须同时押对「当前机器人勉强能干活的窄场景」（如简单抓取、码垛）以及「后端随时配齐遥操作员兜底保证交付 SLA」，将实时产线数据同时用作卖钱补贴与模型研发燃料。
- ==先做机器人数据公司，再转型 Deployco（最现实路径）==：用当下实验室充沛的数据采购现金流供养线下交付团队、打通前沿模型方关系并提前驻场摸透客户产线；待仿真与强化学习按动能力拐点开关时，直接将采集设备替换为干活的机器人完成身份切换。

这一演进路径面临三大现实风险与反驳检验：
1. ==实验室预算收紧风险==：在仿真拐点真正到来之前，少数大模型/机器人实验室若调整技术路线或缩减采购，中小纯数据商可能迅速断粮；不过在 coding agent 之后，机器人与制药是前沿实验室少数能撑起下一波增长的实体领域，预计数据采购窗口期仍长于纯文本数据。
2. ==本体厂商亲自下场挤压==：如同传统 ERP 厂商与汽车主机厂自建服务团队，以及 OpenAI 大规模招募前线部署工程师（FDE / DeployCo），硬件出货放量后本体厂必然扶植嫡系代理或自营团队。但本体厂天然优先推销自家硬件，大型工业客户仍需中立角色整合多品牌机器、软件与融资方案。
3. ==纯仿真彻底取代真实采集的担忧==：即便未来基础视频采集成价趋近于零，只要机器人必须在人机混杂的动态物理环境中作业，捕获极端边缘故障仍离不开真实产线；且哪怕模型在仿真里训练至满分，硬件仍需逐台搬进车间、接入产线并长期维保，部署生意本身的物理壁垒不会消失。

### 核心观点

- ==观点==：Yoni Rechtman 判断机器人数据商业的本质是「重线下运营的阶段性现金流引擎」，其真正战略意义在于帮助创业者从第一天起驻场工厂、打通实验室与客户关系并积累场地专属数据，最终在仿真与双层架构跨过可用性拐点时，顺利切换为对产线业务结果负责的独立机器人部署公司（Deployco）。

---

## 原文摘录与一手信源存证

> 机器人没有免费语料，所有训练数据都得靠人在现实世界一小时一小时硬造出来。也正因为这个看似笨重的起点，机器人数据公司很难一直只当卖数据的外包商，最后跑出来的赢家，大概率都会长成帮工厂把机器人真正用起来的部署公司。
> — 原文摘录，文字段落 1；证据 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d-excerpt-1@2`

> 他们在 120 个多步抓取任务的评测集 RoboLab-120 上做了一次正面对比，把通用大模型 GPT-6 Astra 直接拿来当机器人策略，不经额外的机器人数据微调。
> — 原文摘录，文字段落 2；证据 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d-excerpt-2@2`

一手材料：

- Astranomy: An empirical study of GPT-6 Astra as a native robot policy (NVIDIA SRL / CoRL 2026 LBR) · NVIDIA Seattle Robotics Lab · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：NVIDIA Seattle Robotics Lab](../entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · [本地原件](../../../raw/6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1)
  材料版本 `digest-material-6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1@1`；获取方式 `web_fetch_full_text`。
  > Overview 1. Introduction 2. Study Design 2.1. Policy Configurations 2.2. Inference-time ablations 3. Results 3.1. What information and action choices affect Astra's behavior? 3.1.1. — 原文提取
  > Key takeaways A general-purpose model has the capability of operating as a native robot policy for general-purpose pick-and-place. — 原文提取

归属与范围：已穿透定位上游一手信源：1）Slow Ventures 合伙人 Yoni Rechtman 个人 Substack 专栏 99% Derisible（99d.substack.com）于 2026-12-10 发布的《There is no internet for robots》（结合 Teahose 与 Alteroid 同期摘要交叉核验，并对照其 2026-10 至 2026-12 系列数据与部署文章）；2）NVIDIA Seattle Robotics Lab 于 2026-10-07/14 发布的 CoRL 2026 LBR 实证报告《Astranomy: An empirical study of GPT-6 Astra as a native robot policy》（research.nvidia.com/labs/srl/projects/astranomy/）及 RoboLab Leaderboard 官方榜单；3）针对未覆盖主体「天机」（广东天机智能系统有限公司）完成企业工商背景、核心力控产品矩阵与 2026 年融资进展核查。

来源缺口：

- `unavailable`：Yoni Rechtman 于 2026-12-10 在 99d.substack.com 发布的《There is no internet for robots》具体单篇 /p/ 永久链接尚未被公开搜索引擎完整收录，全文原句与章节架构系通过 Teahose 结构化摘要档案与 Alteroid 同期摘录交叉核验。 [线索](https://99d.substack.com/)
- `not_disclosed`：导读原文图注引用的「机器人训练数据规模落后 2020 年 GPT-3 约 8000 倍（标注来源 Yoni Rechtman / Science Robotics）」未披露具体 Science Robotics 论文卷期与数据量折算口径（视频小时数与文本 token 的跨模态换算基准）。
- `not_disclosed`：一手资料未披露早期机器人部署公司（Deployco）采用遥操作兜底时的具体人机配比、单工位硬件回本周期及不同制造行业场景下的实际毛利率区间。
- `unavailable`：一手获取失败：There is no internet for robots (99% Derisible) (HTTPError) [线索](https://99d.substack.com/)
- `unverified_claim`：实体关系入库跳过 (OpenAI --produces--\> GPT-6 Astra)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-e9d96eee5cc8cfea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
