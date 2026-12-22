---
title: "逐际动力 LIMX DAY 拆解：机器人净值模型 RNV 与数字技能工厂"
type: blog_digest
sector: "具身智能"
source: "LimX Dynamics (LIMX DAY · 张巍 / 官网档案) & Figure AI"
published_at: "2026-12-05"
raw_sha256: "ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6"
material_version: "digest-material-ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6@1"
origin_url: "https://www.limxdynamics.com/en/about"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/8461eO0tqOEu4MMTUMs0_g"
trigger_title: "给机器人算时薪、给skill建工厂，逐际动力又爆非共识了"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.8611
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "LimX COSA 0.5", "entity": "LimX Dynamics", "mechanism": "将人形大脑拆为 S2 认知规划层、S1 VLA 技能调用层与 S0 全身运动控制层，去掉现场遥控器实现全自主长时程作业", "metric_or_tradeoff": "2026-07 更新至 COSA 0.5 并在 Oli 验证自主长程任务，但复杂场景连续成功率与人工接管频次尚未量化披露", "source_url": "https://www.limxdynamics.com/en/news/limx-cosa-agentic-os-humanoid-robots"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "LimX Data Recipe / DreamActor", "entity": "LimX Dynamics", "mechanism": "整合互联网人类视频、物理仿真与真机 RL 闭环（Real2Sim2Real + RL in real），降低对高成本真机遥操数据的依赖", "metric_or_tradeoff": "自动标注成本压至人工 1/50、模型选型降至行业 1/10，运动技能训练提效 1,000 倍，但跨环境泛化边界待独立评测", "source_url": "https://www.limxdynamics.com/en/news/limx-dreamactor-multi-source-training"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "LimX Skill Studio & Skill Store", "entity": "LimX Dynamics", "mechanism": "通过 Skill Studio 零代码视频模仿工具（ShowMe）构建技能，经 Skill Store 按「角色+技能」范式向端侧本体快速下发", "metric_or_tradeoff": "演示态动作复现压至 5–10 分钟、Skill Store 部署耗时低于 30 秒，商业抽成与长期运维 TCO 尚未公开", "source_url": "https://www.limxdynamics.com/en/about"}]
---

<a id="digest-ce7943816837ad70"></a>
# 逐际动力 LIMX DAY 拆解：机器人净值模型 RNV 与数字技能工厂

2026-12-05 · LimX Dynamics (LIMX DAY · 张巍 / 官网档案) & Figure AI · 有来源缺口

[本地原件归档](../../../raw/ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6) · 固定材料版本 `digest-material-ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6@1` · [一手原站](https://www.limxdynamics.com/en/about) · [触发线索（量子位）](https://mp.weixin.qq.com/s/8461eO0tqOEu4MMTUMs0_g)

## 观点
- 观点：==逐际动力把具身商用卡点锁在“去陪护自主性”与“低成本技能供给”==，借 RNV 标尺与双产线先凭高复用技能上岗，但转正仍受硬件全周期成本约束。
- 定义：拆解 LIMX DAY 发布的机器人净值公式、三层操作系统 COSA 0.5 与零代码技能工厂工作流。
- 背景与归属：深圳具身企业 LimX Dynamics（2026-11-30 发布及官网一手公告）；提效倍数出自厂商现场宣发。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_ce794381_fig1.webp)
![触发稿配图](assets/auto_web_ce794381_fig2.webp)
![触发稿配图](assets/auto_web_ce794381_fig3.webp)
![触发稿配图](assets/auto_web_ce794381_fig4.webp)
![触发稿配图](assets/auto_web_ce794381_fig5.webp)
![触发稿配图](assets/auto_web_ce794381_fig6.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架
LimX Dynamics（中文名逐际动力，简称 LimX，2022 年 1 月由南方科技大学教授张巍即 Zhang Wei、英文名 Will Zhang 在深圳创立）试图回答一个行业真问题：当通用人形机器人走出演示舞台，究竟该用什么标尺衡量商业可用性。创始人提出机器人净值（RNV，Robot Net Value）作为统一核算公式：

RNV 等于机器人覆盖各岗位的工作时长乘以岗位时薪之和，减去后台人类遥控与陪护工时乘以人力时薪。现场给出的餐厅服务员测算极具冲击力：真人时薪 30 元、日工 8 小时产值 240 元，若需配一名时薪 100 元的工程师值守 8 小时（陪护成本 800 元），单日 RNV 即落入 -560 元。

单机产值被高价工程师陪护吞噬 → 必须先“去掉遥控器”再靠一机多岗拉长工时 → ==RNV 转正取决于自主率与跨岗复用度==（失效边界：上述 -560 元算例尚未计入 Oli 15.8 万元起售价、折旧、维修与现场改造 TCO）。

围绕 RNV 的减项与加项，逐际动力搭起一套三层架构加两项分发工具的操作框架：
- LimX COSA（Cognitive OS of Agents，简称 COSA，具身智能体原生操作系统，2026 年 1 月首发、7 月更新 0.5 版）：把“智能”与“技能”分层解耦——System 0 负责全身运动控制基座，System 1 承载 VLA/WAM 技能与训练底座，System 2 融合大模型与世界模型做认知规划、语义记忆与自主决策，压低现场陪护工时。
- 一机多岗与技能立项：全尺寸交互人形 Luna 在现场兼任迎宾、网球区讲解与猜拳接待，拉高单日有效工时；技能研发按三把尺子筛选——RNV 增量大、数据成本低、可跨岗复用（例如“取快递”可同时覆盖前台代收、商务收样与园区配送）。
- Skill Store 与 Skill Studio（含 ShowMe）：前者类似机器人应用商店，采用“角色+技能”加载，Zhang Wei 现场用平板 30 秒内给全尺寸人形 Oli 远程下发桌面抓取递水技能；后者面向一线无编程人员，手机拍 2 至 3 分钟舞步可在 5 至 10 分钟内迁移至 Luna 还原（过去需两周），并凭执行记录形成“边干边学”技能飞轮。

## 制造业双产线与数字技能工厂
Will Zhang 将具身智能的本质归纳为“双产线制造”：物理产线把金属与塑料加工成机器人本体，数字产线把数据当原料、清洗标注当加工、模型训练当组装、测试验证当下线，最终把技能灌装进本体交付客户。

高价真机遥操制约技能扩张 → 切换多元 Data Recipe 与自动标注流水线 → ==运动类技能周期由 1 个月压至 20 分钟（提效 1000 倍），VLA 技能提效近 100 倍==（失效边界：现场宣发口径，未公开测试集与跨场景成功率）。

数字产线的四处关键布局均围绕降本与扩生态展开：
- 原料端替代真机数采：自 2024 年推进视频、仿真与异构数据混合的 Data Recipe；2025 年 2 月推出聚焦视频数据的 VGM 框架，2025 年 9 月发布 LimX DreamActor（简称 DreamActor，融合 Real2Sim2Real 与真机强化学习的训练范式）。它用消费级相机采集多视角实景，重建带质量、摩擦与碰撞网格的三维仿真场景，经域随机化与模仿学习预训练后，仅需少量真机强化学习微调即可稳健部署。
- 工艺端自动标注与开源底座：升级后的自动标注平台把标注成本降至人工 1/50；2026 年 4 月开源的 FluxVLA Engine 抽象掉 VLA 训练部署工程复杂度，配合模型适配把相关算力与模型成本降至行业均值 1/10。
- 生态协同落地：公司通过 IDS（Innovators、Developers、System Integrators，创新者、开发者与系统集成商协同战略）及 X-WORLD 全球伙伴计划（联手基石资本设生态基金）推进落地，已与英汉思动力（基于模块化 TRON 2 做网球陪练）、阿加犀（基于 TRON 2 做工业质检）跑通案例。
- 资本弹药与订单：2026 年 2 月完成 B 轮 \$200M、7 月完成近 \$200M Pre-IPO（半年 \$400M，IDG、蓝思科技、GGG Group、Redstone VC 等新进，老股东跟投）；2025 年 7 月获京东领投并与上汽签 MoU（合作备忘录，共建联合 AI 实验室）；全系订单数千台，海外过半。

## 本体克制取舍与行业路线对照
硬件演进上，逐际动力刻意克制参数内卷。2025 年 7 月推出的 Oli（15.8 万元起）主动放弃极限负载、剧烈跑跳与严苛三防，专注承接移动操作算法迭代，使早期定型本体能直接跑通 2026 年的 COSA 0.5；2026 年初在 CES（国际消费电子展）凭舞蹈展示自然全身运控，随后获 ABC 电视网主播在百度 Create 2026 现场报道。模块化 TRON 2 则允许开发者按场景自由选配双臂、双足或轮足形态。

Zhang Wei 将当下具身行业比作 2000 年门户网站时代，把当代人形比作“高中生”——此时按出货量排名如同按年收入给高中生排座次。他预计 2026 年从技术演示转向具体场景验证，2027 年决出能拿持续付费订单的 PMF 玩家；未来本体形态会随场景重塑并淘汰旧代，算法与技能资产则持续沉淀，最终指向接管人类 80% 重复危险劳动且优于 80% 人类的物理 AGI。

| 对比维度 | 逐际动力（Oli / Luna / TRON 2） | 轮式专用派（Path / Dyna-2.1） | 视触力工业派（工业精密主线） |
| --- | --- | --- | --- |
| 商业形态赌注 | 保留通用双足或模块化本体，靠一机多岗与 COSA 压降陪护 | 放弃双足功耗，锁定焊接或商洗单一工位求即时正 ROI | 攻坚高壁垒精密装配与工业节拍 |
| 数据与技能路径 | Data Recipe 混合数据 + DreamActor 与 ShowMe 快供粗粒度技能 | 结构化场景专采与定向微调 | 千万小时真机触觉数据 + 1 ms 视触力反馈 |
| 关键验证门槛 | 2027 年 PMF 期的 Skill Store 复购工时与硬件 MTBF | 跨品类扩场景天花板 | 触觉硬件成本与跨厂泛化 |

## 交叉核查与口径边界
- 官网里程碑与提效缺口：本工作台核查确认，Oli（2025-07）、TRON 2（2025-12）、COSA（2026-01）、B 轮 \$200M（2026-02）、FluxVLA（2026-04）、Luna（2026-05）及 Pre-IPO 近 \$200M（2026-07）均获官网一手印证；但 1000 倍与 100 倍提效缺乏白皮书与泛化成功率基准。
- Figure AI 销毁事件纠偏：本工作台核查 Figure 官网 2026-09-30 公告《F.02 Decommission》，F.02 确在芬兰伊马特拉 75 吨电弧炉销毁（24 小时 6 炉、每炉 20 分钟窗口），动因为防人工拆解专利硬件拖延 F.04 进度，原文未提 1500℃ 与 10 月时间口径。

---

## 原文摘录与一手信源存证

> 退役方式致敬电影《终结者》：让机器人自己走到芬兰一家钢厂的电弧炉边，纵身跳进约1500℃的滚滚钢水中。
> — 原文摘录，文字段落 1；证据 `digest-material-ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6-excerpt-1@1`

> 张巍在LIMX DAY上打了这么一个比方：今天的人形机器人就好比高中生，主要任务是服务科研、开发者和PoC（概念验证），验证算法、硬件和场景路径，为未来规模化应用做准备。
> — 原文摘录，文字段落 2；证据 `digest-material-ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6-excerpt-2@1`

一手材料：

- About Us & Milestones | LimX Dynamics Official Website · LimX Dynamics · [原站](https://www.limxdynamics.com/en/about) · [主体档案：LimX Dynamics (X)](../entities/companies/LimX%20Dynamics%20%28X%29.md) / [主体档案：LimX Dynamics 官网](../entities/companies/LimX%20Dynamics%20%E5%AE%98%E7%BD%91.md) / [主体档案：limxdynamics](../entities/companies/limxdynamics.md) · [本地原件](../../../raw/e437d6805d5627bda2f71ff0896a0dd92bdbd311ecbf3ce27bd44934ae9155e9)
  材料版本 `digest-material-e437d6805d5627bda2f71ff0896a0dd92bdbd311ecbf3ce27bd44934ae9155e9@2`；获取方式 `http_full_text`。
  > LimX Dynamics is a robotics company advancing Physical AI with general-purpose robots. Our products include the humanoid robots LimX Oli and LimX Luna, as well as the modular-design robot TRON series. — 原文提取
  > Our approach to Physical AI is built on three core technologies: hardware design and manufacturing, the integration of cognitive and motion intelligence, and the humanoid brain system LimX COSA. — 原文提取
- LimX COSA, the First-of-Its Kind Agentic OS for Humanoid Robots · LimX Dynamics · [原站](https://www.limxdynamics.com/en/news/limx-cosa-agentic-os-humanoid-robots) · [主体档案：LimX Dynamics 官网](../entities/companies/LimX%20Dynamics%20%E5%AE%98%E7%BD%91.md) · [本地原件](../../../raw/2e525fa6b0586192e882d3b63f2398d670f0597c808f4156dda5bbab8330e5e5)
  材料版本 `digest-material-2e525fa6b0586192e882d3b63f2398d670f0597c808f4156dda5bbab8330e5e5@2`；获取方式 `http_full_text`。
  > LimX Dynamics officially announces the release of LimX COSA (Cognitive OS of Agents), the first-of-its-kind physical-world-native Agentic OS. — 原文提取
  > As the crucial link between robots and the physical world, LimX COSA is designed as an Agentic OS, managing all models, skills, memory, and even emotions built into the robot, coupling high-level cognitive planning with low-latency motion control loops. — 原文提取
- LimX DreamActor: A New Paradigm for Multi-Source Data Training in Embodied AI · LimX Dynamics · [原站](https://www.limxdynamics.com/en/news/limx-dreamactor-multi-source-training) · [主体档案：LimX Dynamics 官网](../entities/companies/LimX%20Dynamics%20%E5%AE%98%E7%BD%91.md) · [本地原件](../../../raw/75581a4e0c6fe4dcfa8cdacf343b3d15b2978cf35b5a8faba7fb0197b25c4157)
  材料版本 `digest-material-75581a4e0c6fe4dcfa8cdacf343b3d15b2978cf35b5a8faba7fb0197b25c4157@2`；获取方式 `http_full_text`。
  > LimX Dynamics has introduced LimX DreamActor, a new paradigm for embodied AI training that builds on the LimX Data Recipe, an approach that integrates real-world, simulated, and internet-level video data. — 原文提取
  > Data has always been the driving force behind breakthroughs in embodied AI. Yet the industry continues to face persistent challenges in acquiring high quality, training-friendly data at reasonable cost. — 原文提取
- LimX Dynamics Closes US\$200 Million Pre-IPO Round · LimX Dynamics · [原站](https://www.limxdynamics.com/en/news/limx-pre-ipo-funding-round) · [主体档案：LimX Dynamics 官网](../entities/companies/LimX%20Dynamics%20%E5%AE%98%E7%BD%91.md) · [本地原件](../../../raw/2866ef109f0ed43d3673dfd1c134565d3a4e8a979b441128f7051be4605ed04e)
  材料版本 `digest-material-2866ef109f0ed43d3673dfd1c134565d3a4e8a979b441128f7051be4605ed04e@2`；获取方式 `http_full_text`。
  > The funding is backed by investors from China, Europe, Middle East, and North America. — 原文提取
  > LimX Dynamics, an embodied AI and general-purpose humanoid robotics company, recently announced a nearly US\$200 million Pre-IPO financing round. — 原文提取
- F.02 Decommission · Figure AI · [原站](https://www.figure.ai/news/f-02-decommission) · [主体档案：Figure AI 官网](../entities/companies/Figure%20AI%20%E5%AE%98%E7%BD%91.md) · [本地原件](../../../raw/ff712442380f3d44f25100edce20414fc2db0c825c21446222918464fa1dd20b)
  材料版本 `digest-material-ff712442380f3d44f25100edce20414fc2db0c825c21446222918464fa1dd20b@1`；获取方式 `curl_official_snapshot`。
  > F.02 marked many firsts for the company: our first deployment at BMW, the birth of Helix, our first robot doing household chores, and our first logistics deployment. — 原文提取
  > Decommissioning a fleet of robots full of custom-built actuators and other intellectual property is no easy task. We needed to dispose of the robots in a way that protected our proprietary hardware. — 原文提取
- LimX Dynamics Launches Skill Store to Deploy Robot Tasks in Under 30 Seconds · 42HOW Robotics · [原站](https://ai.42how.com/en/article/limx-oli-robot-skill-store) · [主体档案：42HOW Robotics](../entities/labs/42HOW%20Robotics.md) · [本地原件](../../../raw/685992569998f8266d816e44411782a8447026b450c667dfc95a2e13b9050af7)
  材料版本 `digest-material-685992569998f8266d816e44411782a8447026b450c667dfc95a2e13b9050af7@2`；获取方式 `http_full_text`。
  > On November 30, LimX Dynamics introduced the LimX Skill Store and LimX Skill Studio, enabling users to deploy aggregated robotic skills and customize task parameters directly to robot hardware. — 原文提取
  > Deploying a skill to a robot takes just 30 seconds? — 原文提取

归属与范围：逐际动力（LimX Dynamics）2026-11-30 LIMX DAY 深度拆解：核验官网产品/融资里程碑（2026 年 B 轮+Pre-IPO 累计 4 亿美元）、COSA 0.5 与 Data Recipe/DreamActor 官方档案、42HOW/36Kr 现场报道及 Figure AI F.02 官方退役公告（校准时间与动机口径），并显式登记 LIMX DAY 白皮书待上线及 Skill Store 定价/TCO 未披露缺口。

来源缺口：

- `unavailable`：2026-11-30 深圳 LIMX DAY 官方演讲逐字稿及 RNV / Skill Studio 技术白皮书尚未在官网上线：逐际动力官网中英文新闻中心截至 2026-12-05 尚未发布当日通稿；1000 倍运动技能提效、100 倍 VLA 提效、1/50 标注成本及 1/10 模型成本源自现场演讲与 42HOW/36Kr 交叉报道，测试样本量与任务集合边界待官方白皮书披露。 [线索](https://www.limxdynamics.com/en/news)
- `not_disclosed`：LimX Skill Store 定价与分成机制、X-World 商用部署订单规模及 Oli/Luna 硬件 TCO 明细未披露：公开信息仅覆盖 Oli（15.8 万元起）与 TRON 2（4.98 万元起）起步售价及部分场景试点案例，未披露单机维保折旧、Skill Store 收费模式及客户付费工时留存数据。

[返回赛道总览](../赛道总览.md#digest-ce7943816837ad70) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
