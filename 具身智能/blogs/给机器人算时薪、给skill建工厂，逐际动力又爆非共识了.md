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
- 观点：逐际动力（LimX Dynamics）在 2026-11-30 LIMX DAY 提出以机器人净值 RNV 替代单一硬件参数竞赛，并试图通过双产线与数字技能工厂将运动控制和 VLA 技能的量产周期压缩 2 个数量级。
- 定义：RNV（Robot Net Value）用于衡量人形机器人在真实岗位上的每日净产出，计算公式为岗位工时收益减去人类陪护成本，配套 COSA 0.5 三层架构与 Skill Store 技能分发体系。
- 背景与归属：本篇围绕创始人张巍在 LIMX DAY 的发布内容整理，公司此前半年累计融资 \$400M（2 月 B 轮 \$200M、7 月 Pre-IPO 近 \$200M）。利益披露：发布会属公司官方路演，效率倍增指标多为内部测试口径。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_ce794381_fig1.webp)
![触发稿配图](assets/auto_web_ce794381_fig2.webp)
![触发稿配图](assets/auto_web_ce794381_fig3.webp)
![触发稿配图](assets/auto_web_ce794381_fig4.webp)
![触发稿配图](assets/auto_web_ce794381_fig5.webp)
![触发稿配图](assets/auto_web_ce794381_fig6.webp)
<!-- primary-visual-gallery:end -->

## RNV 商业模型与 COSA 0.5 架构
- RNV 净值公式：RNV = Σ(有效工时 × 岗位时薪) - 陪护人时 × 人力时薪；官方给出餐饮服务员示例，在当前陪护比例下 RNV 为 -560 元/天，意在揭示降低人工干预才是盈利拐点。
- COSA 0.5 三层解耦：系统划分为 S2（任务规划与推理）、S1（VLA 视觉语言动作策略）与 S0（底层全身运动控制），使上层技能开发与底层硬件控制解耦。
- 硬件矩阵与生态：产品线涵盖双足/轮足 TRON 2、通用人形 Oli（起售价 15.8 万元）及 Luna，并通过 X-World 开放生态联合英汉思动力、阿加犀等供应链伙伴。

## 数字技能工厂与量产提效路径
- 双产线协同：公司将物理本体产线与数字技能工厂并列，围绕 Data Recipe、DreamActor 与 FluxVLA Engine 构建从仿真合成到真机部署的闭环。
- 官方提效口径：运动技能开发周期从 1 个月缩至 20 分钟（宣称提效 1,000x），VLA 策略训练提效近 100x，自动数据标注成本降至 1/50，模型推理部署成本降至 1/10。
- 极速技能迁移演示：通过 ShowMe 应用，用户仅用手机拍摄视频即可在 5 至 10 分钟内让机器人学会新舞蹈；借助 Skill Store，下发并跑通递水技能耗时低于 30 秒。

## 横向对比
| 玩家 | 路线侧重 | 商业化或交付信号 | 主要瓶颈 |
| --- | --- | --- | --- |
| 逐际动力（LimX） | RNV 净值导向 + COSA 0.5 + 数字技能工厂 | 半年融资 \$400M，Oli 15.8 万元起 | 陪护成本导致当前服务员场景 RNV 为负 |
| Path / Dyna-2.1 | 端到端通用操作模型与工业场景闭环 | 聚焦高客单价重复工序交付 | 长尾泛化与跨本体迁移数据成本 |
| Rhoda AI | 物理仿真与大规模技能合成 | 强调仿真到真机（Sim2Real）压缩 | 复杂接触力学与非结构化环境鲁棒性 |
| Figure AI | 垂直自研本体（F.02/F.04）+ 车厂试点 | 2026-09-30 销毁 F.02 转向 F.04 | 硬件迭代周期与专利防逆向成本 |

## 交叉核查与口径边界
- 本工作台核查：原稿提及 Figure AI 于 10 月在 1500℃ 熔炉销毁 F.02；核查一手报道，实为 2026-09-30 于芬兰伊马特拉 75 吨电弧炉销毁，系防外部拆解专利硬件拖延 F.04 进度，原文未提 1500℃。
- 本工作台推断：RNV 示例仅扣除人类陪护时薪，未计入 Oli 15.8 万元购置折旧、维保与能耗，真实回本周期显著长于单日毛利口径。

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
