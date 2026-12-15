---
title: "给机器人算时薪、给skill建工厂，逐际动力又爆非共识了"
type: blog_digest
sector: "具身智能"
source: "LimX Dynamics (LIMX DAY · 张巍 / 官网档案) & Figure AI"
published_at: "2026-12-05"
raw_sha256: "ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6"
material_version: "digest-material-ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6@1"
origin_url: "https://www.limxdynamics.com/en/about"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/8461eO0tqOEu4MMTUMs0_g"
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
# 给机器人算时薪、给skill建工厂，逐际动力又爆非共识了

2026-12-05 · LimX Dynamics (LIMX DAY · 张巍 / 官网档案) & Figure AI · 有来源缺口

[本地原件归档](../../../raw/ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6) · 固定材料版本 `digest-material-ce7943816837ad70862aea9e4748f6f9e0992a27351228d3969a1393bef4aed6@1` · [一手原站](https://www.limxdynamics.com/en/about) · [触发线索（量子位）](https://mp.weixin.qq.com/s/8461eO0tqOEu4MMTUMs0_g)

### 定义、背景归属与实证边界

> 口径与利益披露：本导读主体事实锚定逐际动力（LimX Dynamics）2026-11-30 深圳 LIMX DAY 创始人张巍演讲与现场实测报道（42HOW、36Kr），并交叉核对逐际动力官网公司里程碑/技术公告及 Figure AI 官方 F.02 退役公告；涉及 1,000 倍与 100 倍提效、1/50 标注成本及 1/10 模型成本源自企业现场披露（待官网白皮书补证），逐际动力作为融资近 4 亿美元（2026 年半年内完成 B 轮及 Pre-IPO 轮）的具身智能创业公司，其 RNV 标尺与双产线叙事服务于自身「算法+OS+工具链」平台定位。

- ==定义==：逐际动力（LimX Dynamics）在首届 LIMX DAY（2026-11-30，深圳）提出「机器人净值（Robot Net Value, RNV）」商用标尺与具身智能「制造业双产线」架构——在物理本体产线之外构建数字技能产线，依托三层具身操作系统 LimX COSA 0.5 实现去遥控自主作业，并借 LimX Skill Studio（含零代码工具 ShowMe）与 LimX Skill Store 形成「角色+技能」的技能复用与商业化闭环。
- 背景与归属：报告主体为深圳具身智能公司 LimX Dynamics（2022 年 1 月由南方科技大学教授张巍创立，2026 年 2 月及 7 月先后完成 B 轮 2 亿美元与 Pre-IPO 近 2 亿美元融资，半年累计融资 4 亿美元）。演讲与发布立场聚焦于解决机器人上岗后陪护人力过高、新技能开发周期过长导致商业化停滞的痛点；产品与融资时间线核对自逐际动力官网（limxdynamics.com）及 Figure AI 官方公告。
- 实证与边界：官方及现场公开量化数据包括运动类技能训练周期从 1 个月压缩至 20 分钟（效率提升 1,000 倍）、VLA 类技能效率提升近 100 倍、自动标注平台成本降至人工 1/50、模型选型与适配成本降至行业平均 1/10、ShowMe 舞蹈动作还原用时 5–10 分钟（此前需两周）、Skill Store 下发递水技能耗时低于 30 秒。实证边界方面，官网新闻中心截至 2026-12-05 尚未发布当日技术白皮书，上述提效倍数为企业自报工坊数据且缺泛化成功率基准，RNV 示例算账显式未计入本体采购（如 Oli 起售价 15.8 万元）、折旧与日常运维成本。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_ce794381_fig1.webp)
![触发稿配图](assets/auto_web_ce794381_fig2.webp)
![触发稿配图](assets/auto_web_ce794381_fig3.webp)
![触发稿配图](assets/auto_web_ce794381_fig4.webp)
![触发稿配图](assets/auto_web_ce794381_fig5.webp)
![触发稿配图](assets/auto_web_ce794381_fig6.webp)
<!-- primary-visual-gallery:end -->

### 机制与关键数据

#### 1. 机器人净值（RNV）标尺与正负转换路径

- 衡量公式：RNV = Σ岗位（工作时长 × 岗位时薪）− 陪护人时 × 人力时薪。以餐厅服务员为例，若真人时薪 30 元、机器人日工作 8 小时产生 240 元岗位价值，但现场需配备时薪 100 元工程师全程值守 8 小时（陪护成本 800 元），单日 RNV 即为 -560 元（尚不包括设备采购、折旧及运维）。
- 减项收敛（去遥控器）：通过 LimX COSA 0.5 三层架构将决策与执行解耦——S2 认知层决定任务规划、S1 技能层调用对应动作模型、S0 运控层完成全身协同控制，令全尺寸人形机器人 Oli 自主决定收拾房间时的物品归位顺序，压缩现场陪护工时。
- 加项扩容（一机多岗与技能筛选）：同一台全尺寸交互人形机器人 Luna 在发布会现场兼任入口迎宾员、网球体验区讲解员与互动猜拳接待员，提升单日有效工时；张巍给出技能立项三项筛选维度——RNV 增量大、数据成本低、可大规模复制（例如「取快递」技能同时服务前台代收、商务收样与快递配送多类岗位，摊薄数采投入）。

#### 2. 制造业双产线与数字技能工厂（Skill Studio / Store / X-World）

- 双产线划分：物理制造产线决定硬件交付台数，数字制造产线决定单机可承担工种——将数据视作原材料、清洗标注视作原料加工、模型训练视作组装、测试质检视作下线。过去 3 个月，运动类技能产线周期由 1 个月压至 20 分钟（提升 1,000 倍），含感知与运动闭环的 VLA 类技能生产效率提升近 100 倍。
- 降本双杠杆：原料端自 2024 年推进 Data Recipe 多元配方（视频、仿真与异构数据替代高价真机数采，并发布结合 Real2Sim2Real 与真机强化学习的 DreamActor 及零真机预训练 VGM 探索）；工艺端更新自动标注平台将标注成本降至人工 1/50，配合开源底座 FluxVLA Engine（2026-04 发布）及模型选择适配将相关算力模型成本降至行业平均 1/10。
- 工具开发与商城分发：LimX Skill Studio 同时面向专业开发者提供全链路工具链，并面向无编程基础的一线场景人员推出零代码工具「ShowMe」——现场采集志愿者室外 2–3 分钟舞蹈手机视频，5–10 分钟内即可完成动作迁移并由 Luna 还原（此前耗时约两周）；LimX Skill Store 则实现与 App 不同的「角色+技能」加载范式，现场由张巍通过 LimX Studio 在 30 秒内为 Oli 远程下发桌面抓取递水技能，无需现场补采数据或重训模型。
- 生态外延与技能飞轮：X-World 全球生态计划联合英汉思动力（基于模块化机器人 TRON 2 落地网球陪练）与阿加犀（基于 TRON 2 落地工业质检）跑通跨场景复用；逐际动力提出先凭单一正 RNV 技能上岗并借工作流沉淀真实数据反哺基座模型，形成「技能飞轮」（Scaling 有价值的技能，靠商业化推动 AGI 实现，将 2026 年定为场景落地元年，2027 年定为产品市场契合度 PMF 关键验证年）。

#### 3. 本体演进取舍与阶段错配判断

- 克制硬件指标的逆向工程：逐际动力在设计 Oli（2025-07 发布，15.8 万元起）时主动放弃内卷极限负载、跑跳与三防参数，锁定服务于移动操作算法迭代，使两年前架构定型的本体承接了 2026 年 COSA 0.5 认知系统。
- 现阶段定位判断：张巍将当前阶段人形机器人比作「高中生」，核心使命是服务科研、开发者与 PoC 概念验证以筛选技术路径与场景需求（硬件形态将在 PMF 验证后重塑，完成探索使命的当代机器人本体最终会退役淘汰，算法与技能资产留存）。

### 事实核查与跨文对齐

- ✅ 核查一（逐际动力官网产品与融资时间线核验，本工作台核查）：核对 LimX Dynamics 官网（limxdynamics.com/en/about 与新闻中心），Oli（2025-07-30）、Data Recipe 与 DreamActor（2025-09-02）、TRON 2（2025-12-18）、COSA（2026-01-12）、B 轮 2 亿美元（2026-02-02）、FluxVLA Engine 开源（2026-04-30）、Luna（2026-05-26）、Pre-IPO 近 2 亿美元（2026-07-14）与 COSA 0.5（2026-07-15）全部有官方一手记录支撑；11-30 LIMX DAY 现场演示的 Skill Store 30 秒下发与 ShowMe 视频学舞获 42HOW 与 36Kr 报道交叉印证。
- ⚠️ 核查二（Figure AI 二代机退役时间与销毁动机的官方口径校准，本工作台核查）：LIMX DAY 现场引述称 Figure AI 于「今年 10 月」让二代机器人跳入约 1500℃ 钢水炉。经核对 Figure AI 官网一手公告《F.02 Decommission》（https://www.figure.ai/news/f-02-decommission），官方实际发布日期为 2026-09-30，地点为芬兰伊马特拉（Imatra）钢厂 75 吨电弧炉（24 小时 6 炉次、每炉 20 分钟窗口），官方销毁原因为防止人工拆解定制执行器等专利硬件拖延 F.04 发布进度（官方并未否定全尺寸通用形态价值，且公告原文未直接给出 1500℃ 炉温数字）。
- ⚠️ 核查三（RNV 核算边界与技能提效数据口径提示，本工作台核查）：张巍给出的服务员示例（-560 元/天）仅计入工程师现场陪护人力成本，已明确剔除机器人的购置成本（Oli 起售价 15.8 万元）、折旧、维护及现场集成改造成本，商业闭环对实际硬件故障率与单机工时利用率的要求显著高于公式纸面临界点；此外 1,000 倍运动提效与 100 倍 VLA 提效暂缺跨任务泛化成功率与真机无故障时间（MTBF）披露。

### 横向对比与工作区锚点

- 对比工作区已有标的（[纳斯达克上市机器人基金创始人：可规模化的机器人商业化场景将从洗衣、搬货开始](纳斯达克上市机器人基金创始人：可规模化的机器人商业化场景将从洗衣、搬货开始.md)）：
  1. 商业形态路线分化：Path Robotics 与 Dyna Robotics（Dyna-2.1 轮式双臂）通过放弃双足功耗、锁定焊接与商洗等结构化单一工位追求即时正 ROI；逐际动力坚持保留全尺寸双足通用本体（Oli/Luna）与模块平台（TRON 2），转而把成本压缩赌注下在「一机多岗技能叠加（Skill Store）」与「去遥操操作系统（COSA）」。
  2. 数据缩放哲学分化：Rhoda AI 依靠亿级互联网视频预训练将新工位遥操压至 10–15 小时但部署中自动学习仍处于低位；工作区主线 T1/T2 判断指出千万小时真机触觉数据与 1 ms 视触力反馈是跨过工业精密操作门槛的关键壁垒，而逐际动力用视频/仿真 Data Recipe 与 ShowMe 零代码提取先行解决的是粗粒度移动操作与交互表演/递送技能的快速供给问题，两者在「先铺高复用泛化技能」与「攻坚高壁垒触觉工业节拍」上处于不同象限。

### 观点

- ==观点==：LimX Dynamics（张巍）认为现阶段机器人商业化的真正阻塞点不在通用智力而在可低成本复用的技能供给与去陪护自主性，主张通过 RNV 标尺与「物理本体+数字技能」双产线先凭单一高复用技能上岗盈利（本工作台提示：RNV 转正仍受制于尚未披露的硬件折旧运维 TCO 与视频/仿真迁移在精密力控场景的物理上限，2027 年 PMF 验证期需重点跟踪 Skill Store 真实复购工时与真机无故障率）。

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
