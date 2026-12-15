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
- 观点：==逐际动力把机器人商业化阻塞点锚定在「去陪护自主性」与「低成本技能供给」==，借机器人净值（RNV）标尺与物理/数字双产线先凭单一高复用技能上岗，但 RNV 转正仍受制于未计入的硬件折旧运维 TCO。
- 定义：LIMX DAY（2026-11-30）发布 RNV 商用公式、三层操作系统 LimX COSA 0.5、零代码工具 ShowMe（Skill Studio）与 Skill Store，构成「角色+技能」复用闭环。
- 背景与归属：深圳具身智能公司 LimX Dynamics（2022-01 由南科大教授张巍创立，2026 年半年完成 B 轮 \$200M 与 Pre-IPO 近 \$200M 融资）；提效倍数源自现场发布，服务其平台定位。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_ce794381_fig1.webp)
![触发稿配图](assets/auto_web_ce794381_fig2.webp)
![触发稿配图](assets/auto_web_ce794381_fig3.webp)
![触发稿配图](assets/auto_web_ce794381_fig4.webp)
![触发稿配图](assets/auto_web_ce794381_fig5.webp)
![触发稿配图](assets/auto_web_ce794381_fig6.webp)
<!-- primary-visual-gallery:end -->

## 机器人净值（RNV）标尺与去遥控路径
- 量化公式与负值现实：RNV = Σ岗位（工作时长 × 岗位时薪）− 陪护人时 × 人力时薪；以餐厅服务员为例，真人时薪 30 元、日工 8 小时产值 240 元，若配时薪 100 元工程师值守 8 小时（陪护 800 元），单日 RNV 为 -560 元。
- 成本核算的显式边界：上述 -560 元/天示例尚未计入机器人购置（Oli 起售价 15.8 万元）、折旧、维修与现场集成改造成本，商业闭环对硬件无故障时间（MTBF）与单机工时利用率的要求远高于纸面临界点。
- 减项收敛（LimX COSA 0.5 去遥操）：通过三层架构解耦决策与执行——S2 认知层规划任务、S1 技能层调用动作模型、S0 运控层全身协同，令全尺寸人形 Oli 自主决定收拾房间的物品归位顺序，压低现场陪护工时。
- 加项扩容（一机多岗与技能立项）：全尺寸交互人形 Luna 现场兼任迎宾员、网球区讲解员与猜拳接待员拉长有效工时；技能立项遵循三维度筛选——RNV 增量大、数据成本低、可跨岗复制（如「取快递」兼顾前台代收、商务收样与配送）。

## 制造业双产线与数字技能工厂
- 物理与数字双产线：物理产线决定硬件交付台数，数字产线把数据当原料、清洗标注当加工、训练当组装、质检当下线；近 3 个月运动类技能产线由 1 个月压至 20 分钟（提效 1,000 倍），含感知与运动闭环的 VLA 技能提效近 100 倍。
- 原料端 Data Recipe 替代真机数采：自 2024 年推进视频、仿真与异构数据多元配方替代高价真机数采，并发布结合 Real2Sim2Real 与真机强化学习的 DreamActor 以及零真机预训练 VGM 探索。
- 工艺端标注与模型降本：更新后的自动标注平台将标注成本降至人工 1/50，配合开源底座 FluxVLA Engine（2026-04 发布）及模型选型适配，将相关算力与模型成本降至行业平均 1/10。
- ShowMe 零代码与 Skill Store 分发：Skill Studio 面向一线非编程人员推出 ShowMe，手机拍 2–3 分钟室外舞步可在 5–10 分钟内迁移至 Luna 还原（原需两周）；Skill Store 采用「角色+技能」加载，30 秒远程给 Oli 下发桌面递水技能。
- X-World 生态与技能飞轮：联合英汉思动力（基于模块化 TRON 2 落地网球陪练）与阿加犀（基于 TRON 2 落地工业质检）跑通跨场景复用；主张先凭正 RNV 技能上岗沉淀真实数据反哺基座（2026 落地元年、2027 PMF 验证年）。

## 本体取舍与赛道横向对照
- 克制硬件指标的逆向工程：Oli（2025-07 发布，15.8 万元起）主动放弃内卷极限负载、跑跳与三防，锁定服务移动操作算法迭代，使两年前定型本体得以承接 2026 年 COSA 0.5 认知系统。
- 阶段定位与资产留存：张巍将当代人形比作「高中生」，承担科研、开发者与 PoC 概念验证以筛选技术路径与场景需求；硬件形态将在 PMF 验证后重塑，完成探索使命的当代本体会退役淘汰，算法与技能资产持续留存。
- 跨文路线对照（商业形态）：对比库内 [纳斯达克上市机器人基金创始人访谈](纳斯达克上市机器人基金创始人：可规模化的机器人商业化场景将从洗衣、搬货开始.md)，Path 与 Dyna-2.1 放弃双足锁焊接/商洗单一工位求正 ROI，逐际动力押注通用双足 + 一机多岗。
- 跨文路线对照（数据哲学）：Rhoda AI 靠亿级视频预训练把新工位遥操压至 10–15 小时，逐际动力以 Data Recipe 与 ShowMe 快供粗粒度移动交互技能，与千万小时真机触觉 + 1 ms 视触力工业精密路线处于不同象限。

| 对比维度 | 逐际动力（Oli / Luna / TRON 2） | 轮式专用派（Path / Dyna-2.1） | 视触力工业派（工作区 T1/T2 主线） |
| --- | --- | --- | --- |
| 商业形态赌注 | 保留双足通用本体，靠一机多岗与 COSA 降陪护 | 放弃双足功耗，锁焊接/商洗单一工位求即时正 ROI | 攻坚高壁垒精密装配与工业节拍 |
| 数据与技能路径 | 视频/仿真 Data Recipe + ShowMe 粗粒度快供 | 结构化场景专采与定向微调 | 千万小时真机触觉数据 + 1 ms 视触力反馈 |
| 关键验证门槛 | 2027 PMF 期的 Skill Store 复购工时与 MTBF | 跨品类扩场景天花板 | 硬件触觉成本与跨厂泛化 |

## 交叉核查与口径边界
- 本工作台核查（官网里程碑）：Oli（2025-07）、TRON 2（12）、COSA（2026-01）、B 轮 \$200M（02）、FluxVLA（04）、Luna（05）、Pre-IPO 近 \$200M（07）与 COSA 0.5 均获官网印证；1,000 倍/100 倍提效缺白皮书与泛化成功率基准。
- 本工作台核查（Figure AI 纠偏）：现场称 Figure AI 10 月让二代机跳入 1500℃ 钢水炉；官网公告《F.02 Decommission》实发于 2026-09-30，地点为芬兰伊马特拉 75 吨电弧炉，销毁动因为防人工拆解专利硬件拖延 F.04 进度，原文未提 1500℃。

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
