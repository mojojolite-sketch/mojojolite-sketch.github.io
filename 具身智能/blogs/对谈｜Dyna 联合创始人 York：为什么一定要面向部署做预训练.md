---
title: "对谈｜Dyna 联合创始人 York：为什么一定要面向部署做预训练"
type: blog_digest
sector: "具身智能"
source: "Dyna Robotics Official Site / 具身纪元"
published_at: "2026-11-03"
raw_sha256: "0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3"
material_version: "digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3@1"
origin_url: "https://www.dyna.co/dyna-2.1"
trigger_source: "具身纪元"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.5679
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Dyna System 0 / 1 / 2 + HAL", "entity": "Dyna Robotics", "mechanism": "System 0 在执行器 MCU 运行 500-1000 Hz 底层伺服，System 1 在本地端侧 GPU 服务器 100-200 ms 推理并通过 HAL 屏蔽底层 SDK，System 2 负责上层慢速规划与长程记忆。", "metric_or_tradeoff": "采样耗时从 10,203 ms 压至 110 ms，规避 Wi-Fi 7 与 Starlink 掉线，但机械臂存在 15-30 秒零点漂移退化", "source_url": "https://www.dyna.co/dyna-2.1"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Dyna-2 百万小时 Ego 预训练与现场回收", "entity": "Dyna Robotics", "mechanism": "基于 100 万小时无本体人类第一视角视频预训练世界动作模型，并结合客户真机现场每天 1 TB+ 全量 Episode 分级质检数据改写预训练配比。", "metric_or_tradeoff": "1K 至 1M 小时预训练使 14 项未知真机任务成功率由 20% 爬坡至 53%，冷启动验收达 87% vs 46%", "source_url": "https://www.dyna.co/dyna-2.1"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Dyna-2 本地化工作站产线交付", "entity": "Dyna Robotics", "mechanism": "在客户现场机柜旁部署 On-premise 桌面级 GPU 服务器，配合全量录像磨损定位与高频重标定，推进餐饮与物流标准化工作站驻场交付。", "metric_or_tradeoff": "鼎泰丰折叠吞吐从 35 升至 95 条/小时，良品率 75% 升至 93%，最快 3 天上线，但依赖 30-50 人现场运维团队", "source_url": "https://www.dyna.co/dyna-2.1"}]
---

<a id="digest-0f7975c3b85d6fd9"></a>
# 对谈｜Dyna 联合创始人 York：为什么一定要面向部署做预训练

2026-11-03 · Dyna Robotics Official Site / 具身纪元 · 有来源缺口

[本地原件归档](../../../raw/0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3) · 固定材料版本 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3@1` · [一手原站](https://www.dyna.co/dyna-2.1)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==面向部署的物理代理与预训练体系（核心定义）==：Dyna Robotics 提出的全栈具身智能技术与商业闭环架构，以百万小时级人类第一视角视频预训练的世界动作模型（World-Action Model, WAM）为核心策略，经由任务空间统一表征接口（Unified Robot Representation, URR）与模拟强化学习全身控制器（100 Hz）解耦本体硬件迭代，并在高阶由视觉-语言编排器（Orchestrator）驱动长程工作流，同时以生产现场全量遥测与自动标注流水线反哺预训练与后训练数据筛选，解决定点单任务机器人仍需人工伴随上下料、实验室高分模型在真实客户现场退化及跨本体数据复用的核心缺口。
- 背景与归属：核心一手信源来自 Dyna Robotics 官网研究报告与联合创始人 York Yang 署名文章（2026 年 5 月至 9 月），包括 [Dyna-2.1: A Physical Agent for End-to-End Workflows](https://www.dyna.co/dyna-2.1)（2026-09）、[Dyna-2: A 1-Million-Hour Scaling Law for World-Action Models](https://www.dyna.co/dyna-2)（2026-08）、[Scaling Customer Deployments: Not Just a Model, But a Product](https://www.dyna.co/research/scaling-customer-deployments)（2026-08）及 [What 10 Months in Production Taught Us About the Robotics “Bubble”](https://www.dyna.co/news/robotics-bubble)（2026-05）。官网研究视频与文本中参与说明的团队成员包括 Ling Li、Ming Qin 与 Chet Bhateja。工作台本体关系显示 Maxinsights 向 Dyna Robotics 供应百万小时级第一视角数据（MaxSLAM），且 Dyna-2.1 亦使用开源数据集 Egocentric-100K 与仿真框架 NVIDIA Isaac Lab。
- 核心实证与边界：在模型缩放律方面，Dyna-2 预训练人类第一视角视频从 1k 增至 1M 小时，人类保留集 accuracy@0.1 提升 51%（MSE 下降 12%），未见机器人数据集零样本预测同步单调改善，14 项真机盲测后训练平均归一化得分从 20% 升至 28%、45% 至 53%（其中开锁扭钥匙任务 Lockbox Key Turning 在 100k 小时及以下均为 0%，1M 小时跃升至 90%）；在客户现场零样本部署对比中，Dyna-1 与 Dyna-2 室内测试均达 100%，但未见过现场的零样本验收通过率分别为 46% 与 87%；在鼎泰丰（Din Tai Fung）商业部署中，Dyna-2 将餐巾折叠节拍从 Dyna-1 的 35 条/小时（75% 良品率、18 小时约 480 条）提升至 95 条/小时（2.7×、93% 良品率、18 小时 1,590 条成品），新站点部署周期最短降至 3 天；在工作流层面，Dyna-2.1 在半人形轮式机器人 Taku 上完成 1 小时未剪辑酒店洗衣房端到端工作流。实证边界与信息缺口在于：其一，2026-11-03 对谈原始音频与逐字稿未能直接归档，原对谈中涉及的早期组织调整、特定未具名国产机械臂采购成本/质保期/零点漂移及 Data/Ops 运营编制等口述细节缺乏可核验原件，未纳入本文事实主线；其二，Dyna 官网所有指标均为自测与客户现场自报口径，未披露单台硬件折旧、BOM 成本、现场运维人力配比与服务净毛利率，且 Dyna-2.1 的 1 小时端到端洗衣房工作流尚属研发级演示，官方明确其下一里程碑才是将该系统推向真实客户现场建立部署飞轮。

> 口径与利益披露：上述四篇一手材料均由商业化具身智能公司 Dyna Robotics 及其联合创始人 York Yang 公开发布，核心诉求包括确立 WAM 与垂直整合路线（Model + Hardware + Deployment Channel）的行业心智、披露商业化进度（预计 2027 年上半年累计部署数百台机器人）以及在官网研究页直接发布工程与部署研究岗位招聘（dyna.co/careers）。性能对比、客户验收通过率与生产飞轮效果均由该公司自行设计并披露，存在天然技术路线偏好与商业叙事选择性。

---

### 一、核心机制与关键数据

#### 1. 商业定位与行业泡沫界定：从单任务工具到全工位角色

York Yang 在 [What 10 Months in Production Taught Us About the Robotics “Bubble”](https://www.dyna.co/news/robotics-bubble) 中披露，2022 至 2025 年机器人赛道累计完成 235 笔融资，年度融资额从 \$2.86B 增至 \$8.76B（增长超三倍），中国人形机器人厂商已出货超 330 款产品，但美国新一代机器人公司合计实现的真实工业营收仅约 \$2M。引用第三方披露：特斯拉 2026 年 1 月财报会确认其工厂内零台 Optimus 从事有效工作；宇树（Unitree）2026 年 3 月招股书显示，2025 年前 9 个月人形机器人收入中科研与教育占 73.6%、其他占 17.4%、工业部署仅占 9%（且多为企业接待与导览）。

基于 10 个月真实生产部署复盘，Dyna 将产业分歧拆解为三条路线选择与两项机制边界：
- 路线分歧：市场分为 Model-first（认为硬件与渠道将自然商品化）、Hardware-first（认为软件与模型会开源商品化）与 Integration（全栈垂直整合模型、硬件与部署渠道）。Dyna 选择 Integration 的现实原因是机器人各层接口与评测指标尚未稳定——实验室基准分无法映射到客户现场半年后的留存率，纯硬件出货无法获得闭环后训练信号。
- 泡沫定义与错误类比：泡沫是当前技术能力与人类预期之间的差距乘以时间，资本具有时间价值。机器人无法套用大语言模型（浏览器即毫秒级全球分发层）或自动驾驶（汽车本身在无自动驾驶时已具使用价值与存量装机基数）的扩散曲线；一台无智能的人形本体（60 磅、28 自由度）缺乏自带用户群与部署接口。
- 商业产品分水岭：在 [Dyna-2.1](https://www.dyna.co/dyna-2.1) 中，Dyna 指出客户付费购买的是完整岗位角色（Role / Whole Employee），单工位任务（如 Dyna-1 虽能以 99%+ 成功率连续 24 小时叠 850 条餐巾）仍需人工反复补料与清框；真正具备独立 ROI 的物理代理必须实现长达数小时的异步交接（Asynchronous Handoff）。

#### 2. Dyna-2 世界动作模型（WAM）与百万小时跨本体缩放律

在 [Dyna-2 研究报告](https://www.dyna.co/dyna-2) 中，Dyna 公布了基于视频扩散主干的混合 Transformer（Mixture-of-Transformers）世界动作模型（WAM），通过 Flow Matching 目标联合学习未来视频潜变量与动作序列（action chunk），且在推理阶段仅执行反应式动作流（不生成或依赖未来预测视频），并将较浅的动作 Transformer 仅接入视频扩散模型的早期层以降低推理延迟。

为检验无机器人数据预训练时的跨本体迁移规律，Dyna 构建了从 1,000 到 1,000,000 小时的嵌套同比例第一视角人类操作视频子集（总计 1M+ 小时，约合 170 年连续清醒人类经验，动作伪标签由 3D 手部腕关节位姿与拇指-食指开合度提取）：
- 人类保留集（100 小时独立验证集）单调缩放：预训练从 1k 扩至 1M 小时，4 项指标均符合幂律，其中 accuracy@0.1 从 0.017 升至 0.026（提升 51%），MSE 从 0.062 降至 0.054（下降 12%）。
- 零样本跨本体迁移缩放律（Human-to-Robot Transfer Scaling Law）：在预训练阶段零机器人轨迹输入的前提下，直接在 39 项未见过静止双臂 YAM 机器人任务（12 项内部基准 + 27 项外部 xdof ABC）上评估，动作预测 MSE 与 accuracy@0.5 均随人类视频小时数增长单调改善，并在 10k 至 100k 小时区间出现显著拐点。
- 真机后训练验证（14 项任务，每项不超过 10 小时机器人数据，无人类-机器人联合训练）：跨越 1k→10k→100k→1M 小时预训练阶梯，14 项任务平均归一化得分单调攀升为 20% → 28% → 45% → 53%，1M 小时版本在 14 项任务中取得 9 项最佳。其中高门槛精密任务 Lockbox Key Turning 在 100k 小时及以下成功率均为 0%，在 1M 小时达到 90%；基于五指灵巧手（WUJI-2 20-DOF）的 Bottle Cap Untwisting 仅用约 10 分钟遥操数据微调，成功率从 10%（1k/10k 小时）升至 40%（100k 小时）与 50%（1M 小时）；半人形原型机上的语言指令取饮品任务 Targeted Drink Retrieval 从 58% 升至 83%。
- 视频协同训练（Video Co-training）的关键作用：在固定 50k 小时有手部标注人类数据时，额外加入 0 至 50k 小时无动作标签的纯人类视频仅用于未来视频预测。结果显示：纯视频缩放对人类同域测试几乎无增量（归一化 MSE 为 104%），但零样本机器人域归一化 MSE 大幅降至 34%；相同机制在 250k 小时动作数据 + 0/250k/750k 小时纯视频实验（MSE 0.10 降至 0.084）中复现，证明未来视频预测与世界模型才是跨本体迁移缩放律涌现的核心驱动轴。
- WAM 对比 VLA 同条件盲测与抗扰动实测：将未采用 1M 小时预训练、仅用动作损失的早期 Dyna-2 与基于 Qwen3-VL-4B 的生产级 VLA 模型 Dyna-1 在相同数据集与超参下对比（7 项任务×3 个预训练节点），早期 Dyna-2 归一化成功率为 Dyna-1 的 1.55×，质量评分达 1.12×；一对一对比中早期 Dyna-2 胜率 65%、Dyna-1 为 29%、平局 6%。在反事实语言跟随测试（4 项任务，共 36 次评估）中，早期 Dyna-2 仅动作预训练得分为 35%，加入视频协同训练升至 67%，完整 Dyna-2 语料升至 96%。
- 一步视频生成蒸馏：针对高维视频分布匹配梯度消失问题，Dyna 将一步生成建模为跟随学生能力的动态目标追踪控制问题，在单卡 H100 上将 3 秒三视角操作视频采样时间从教师默认 100 NFE 的 10,203 ms 压缩至 110 ms（93× 加速，1 NFE），FVD 为 121、动作幅度保留 75%（明显优于教师直接截断 1 步的 210 ms / FVD 1,039 / 27% 动作与 DMD2 1 步的 109 ms / FVD 599 / 56% 动作），但仍逊于 100 步教师模型（FVD 80、94% 动作）。

#### 3. Dyna-2.1 与 Taku 物理代理：可教性（Teachability）与分层编排

在 [Dyna-2.1](https://www.dyna.co/dyna-2.1) 中，Dyna 提出长程工作流的核心矛盾在于复合概率衰减：以酒店洗衣房循环为例，单轮约需串联 79 个子步骤，若单步可靠性仅 95%（或 95.0%），整轮不靠人工协助几乎无法完成（演示曲线横跨 80% 至 99.99%）；且洗衣房工作流具备非线性特征，需在洗衣机、烘干机等待期穿插叠毛巾，全流程包含 13 个依赖数分钟至数小时前状态记忆的分支决策点。

为此，Dyna-2.1 采用硬件本体 + 三层时间尺度解耦架构（Full Stack）：
- 硬件本体 Taku（源自日语 Takumi 匠）：四全向转向轮稳定底盘 + 可折叠下肢（覆盖高处货架与低矮地面/滚筒深处取物）+ 类人尺寸上身与双 7 自由度机械臂；臂部采用低减速比行星减速器（low-ratio planetary actuators）替代传统谐波减速器以匹配人类运动速度与加速度，完成全身协同移动操作（loco-dexterous manipulation）。
- 底层全身控制器（100 Hz，RL in NVIDIA Isaac Lab）：将任务空间目标实时解算为关节位置与轮速指令。训练策略上，直接在仿真中利用海量 URR 人类轨迹作为姿态先验，并对连杆质量、关节摩擦阻尼、执行器增益与延迟做域随机化；同时遵循 Tune to Learn（[Tune to Learn](https://www.dyna.co/dyna-2.1) 引文 17）的过阻尼（overdamped）硬约束（零超调振荡），避免高频抖动破坏上游策略的模仿学习。
- 统一机器人表征接口（Unified Robot Representation, URR）：仅在局部一致坐标系下描述腕部、肘部、胸部与底盘足印位姿（footprint），具备跨本体无关性（人类、人形、半人形、桌面双臂通用）、保留任务空间接触约束、与相对位姿等格式无损互转三大特性。所有人类第一视角视频、遥操数据与 UMI 手持夹爪数据统一转入 URR 训练（遵循「Cheapest Data That Teaches」原则），硬件改版时仅需在仿真中重训控制器而无需废弃历史机器人策略数据；针对历史数据残留的不同控制器动力学差异，则通过显式控制器元数据提示词与异步推理未来指令上下文进行条件化。
- 中层技能策略（Dyna-2 Policy）：执行具体操作子步骤（含受外部干扰拨乱旋钮、抓起双条毛巾等自主错误恢复 Skill）。
- 高层工作流编排器（Orchestrator）：基于预训练视觉-语言模型并在工作流分支微调，运行于低频异步时钟，接收人类短指令并维护文本形式长期记忆（Long-term memory，记录已叠毛巾数、各洗烘机门开闭与运行状态），参考 METR（2025 年 3 月）提出的 50% 任务完成时间视界作为物理代理长程能力标尺。

#### 4. 商业落地与生产数据飞轮：Deployment Research 体系

在 [Scaling Customer Deployments](https://www.dyna.co/research/scaling-customer-deployments) 中，Dyna 披露了首个商业化闭环案例与底层数据基建：
- 鼎泰丰（Din Tai Fung）量产跨过 ROI 阈值：餐厅单班 18 小时需产出 1,500 条上桌级餐巾。2025 年 6 月上线的 Dyna-1 仅达 35 条/小时、75% 良品率（18 小时约 480 条）；2026 年 8 月的 Dyna-2 提升至 95 条/小时（2.7× 提速）、93% 良品率（18 小时达 1,590 条成品），并凭借语言跟随能力支持不同分店 5 格或 10 格餐巾筐的循环精准码放，无需为单店重训模型。鼎泰丰已启动全美门店网络铺开，叠加酒店、物流与数据中心订单，Dyna 预计 2027 年上半年部署车队规模达到数百台。
- 生产级遥测与可观测性（Deployment is the eval）：上线车队每日持续回传超 1 TB 原始数据（多路视频、机器人状态、控制指令、应用事件与硬件遥测），系统内置内存环形缓存以捕获非正式 episode 间隙的异常窗口并异步断点续传。后端混合自动标注平台（Automated Labeling）将全天操作切片为 SOP 阶梯图，直接定位吞吐下滑与硬件隐性衰退——例如某门店 Step 1 抓取超时（耗时增加 +4.4s）且周度漏抓失败（Missed grab）从 108 次激增至 210 次、380 次，最终定位为夹爪物理磨损；配合基于基线的退化指数（Dyna Degradation Index），可在硬件性能开始限制模型表现前提前派单维护，将模型退化与机械磨损彻底剥离。
- 飞轮复利效应：生产数据按 SOP 步骤、失败模式与硬件状态精细筛选后同时反哺后训练与预训练数据配比，已将单个新客户站点从进场到达到生产 ROI 标准的周期压缩至最短 3 天。

---

### 横向对比

![机制横向对比：Dyna-1 vs Dyna-2 vs Dyna-2.1 / Taku](assets/auto_0f7975c3_matrix.svg)

| 维度 | Dyna-1（2025-06） | Dyna-2（2026-08） | Dyna-2.1 / Taku（2026-09） | 来源依据 |
| --- | --- | --- | --- | --- |
| 模型架构 | VLA（Qwen3-VL-4B 基座 + MoT 动作流） | WAM（视频扩散主干 + MoT，联合预测视频与动作） | 3 层分层物理代理（VLM 编排器 + Dyna-2 + 100 Hz RL 全身控制器） | [Dyna-2](https://www.dyna.co/dyna-2) / [Dyna-2.1](https://www.dyna.co/dyna-2.1) |
| 硬件形态与工作空间 | 固定工位双臂夹爪 | 固定双臂 / 五指手 / 早期半人形 | Taku 半人形（4 转向轮 + 折叠下肢 + 双 7-DOF 低减速比行星臂） | [Dyna-2](https://www.dyna.co/dyna-2) / [Dyna-2.1](https://www.dyna.co/dyna-2.1) |
| 鼎泰丰实测效率与良品率 | 35 条/小时，75% 良品率（约 480 条/18h） | 95 条/小时（2.7×），93% 良品率（1,590 条/18h） | 定位于酒店洗衣房/服务器运维等移动长程工作流（1h 未剪辑演示） | [Deployments](https://www.dyna.co/research/scaling-customer-deployments) / [Dyna-2.1](https://www.dyna.co/dyna-2.1) |
| 未见客户现场零样本验收 | 46%（室内 100%） | 87%（室内 100%，提升 41 个百分点） | 尚处于研发验证向现场飞轮过渡阶段 | [Dyna-2](https://www.dyna.co/dyna-2) / [Dyna-2.1](https://www.dyna.co/dyna-2.1) |
| 核心护城河机制 | 生产现场长时连续运行验证 | 1M 小时人类视频缩放律 + 视频协同训练跨本体迁移 | URR 跨本体/跨硬件版本数据复用 + 非线性长程状态编排 | [Dyna-2](https://www.dyna.co/dyna-2) / [Dyna-2.1](https://www.dyna.co/dyna-2.1) |

---

### 核心观点

- ==观点==：本工作台推断，Dyna Robotics 现阶段真正的商业壁垒不在单纯的参数规模，而在以 URR 任务空间解耦与每日 TB 级 SOP 自动标注流水线为核心的「可复用部署基建」；在客户现场 87% 对 46% 的零样本验收代差证明，世界动作模型（WAM）结合大规模人类第一视角视频协同训练显著缓解了跨场景泛化衰减，但其从固定工位（餐巾折叠）迈向 Taku 半人形长程移动工作流的商业经济性，仍受制于尚未公开披露的移动本体 BOM 折旧、单站人工运维配比及服务净毛利率边界。

---

## 原文摘录与一手信源存证

> 今天的部署文章的很多aha moments 都来自和York的对话。其中他关于组织，关于面向场景部署做预训练优化的观点，让我眼前一亮。更让我意识到一些我习以为常的，沿途下蛋，数据飞轮的叙事其实都需要比较强的技术决断和组织牵引。
> — 原文摘录，PDF p.1；证据 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3-excerpt-1@1`

> 客户愿意为节省人工付费，前提是机器人能达到实际的速度和质量要求。反复重做后最终成功，并不足以衡量部署效果；模型能力、错误恢复、硬件可靠性和部署工具共同决定交付表现。
> — 原文摘录，PDF p.2；证据 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3-excerpt-2@1`

> 让人惊讶的是，后训练反哺预训练不是自然而然的，而是需要从组织和上层进行牵引。现场问题需要进入研发，由技术负责人判断哪些应转化为通用能力。
> — 原文摘录，PDF p.2；证据 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3-excerpt-3@1`

一手材料：

- Dyna-2.1: A Physical Agent for End-to-End Workflows · Dyna Robotics · [原站](https://www.dyna.co/dyna-2.1) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk)
  材料版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`；获取方式 `http_full_text_snapshot`。
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取
  > Dyna-2.1: The first physical agent to automate an end-to-end workflow—one hour, uncut. — 原文提取
- Dyna-2: A 1-Million-Hour Scaling Law for World-Action Models · Dyna Robotics · [原站](https://www.dyna.co/dyna-2) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [本地原件](../../../raw/a54c274751585a392006b9d621e87860c3fd4b582891e21a07a1ebfb843021b3)
  材料版本 `digest-material-a54c274751585a392006b9d621e87860c3fd4b582891e21a07a1ebfb843021b3@1`；获取方式 `http_full_text`。
  > A world-action model pre-trained on more than one million hours of egocentric human video. It exhibits a scaling law on held-out human data and, for the first time, a human-to-robot transfer scaling law. — 原文提取
  > Figure 1. Dyna-2 is a world-action model (WAM) pre-trained on over one million hours of human video data. — 原文提取
- Scaling Customer Deployments: Not Just a Model, But a Product · Dyna Robotics · [原站](https://www.dyna.co/research/scaling-customer-deployments) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [本地原件](../../../raw/8e1a2af10e3e8f18f0a1ec55771af296f4cbf7bf0c4f3225697be6fc7f0b1a0c)
  材料版本 `digest-material-8e1a2af10e3e8f18f0a1ec55771af296f4cbf7bf0c4f3225697be6fc7f0b1a0c@1`；获取方式 `http_full_text`。
  > is rolling out Dyna's robots across its restaurant network. — 原文提取
  > This commercial scale, together with our rollouts across hotels, logistics companies, and data centers (more on those soon), will bring our deployed fleet to hundreds of robots by the first half of 2027. — 原文提取
- What 10 Months in Production Taught Us About the Robotics “Bubble” · Dyna Robotics · [原站](https://www.dyna.co/news/robotics-bubble) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [本地原件](../../../raw/101ba5af10e6de3319ab4db24531369762f8e1ded74b1946a9f694cb4c97497d)
  材料版本 `digest-material-101ba5af10e6de3319ab4db24531369762f8e1ded74b1946a9f694cb4c97497d@1`；获取方式 `http_full_text`。
  > Total useful work performed by humanoid robots in 2025? A rounding error. — 原文提取
  > In January 2026, Elon Musk acknowledged on Tesla's earnings call that zero Optimus robots were doing useful work in Tesla's factories. — 原文提取

归属与范围：在原有 Dyna-2.1 官方页面（27,854 字符）基础上，本轮抓取 Dyna 官网三篇核心第一手技术与洞察全文：《Dyna-2: A 1-Million-Hour Scaling Law》（58,164 字符）、《Scaling Customer Deployments》（22,794 字符）与 York Yang 署名《What 10 Months in Production Taught Us About the Robotics 'Bubble'》（2026-05，11,665 字符），核实了鼎泰丰从 Dyna-1（35/75%/480）到 Dyna-2（95/93%/1,590、2.7x 吞吐、3 天部署）、1M 小时 Ego Scaling（20%→28%→45%→53%、87% vs 46% 现场验收、110ms 采样）以及行业融资与工业营收差额。访谈原发微信链接仍无法直接抓取，1.5万–3万人民币国产机械臂售价、15天–1个月质保及 15–30s 零点漂移等口述工程参数维持归属标记与待复核。

来源缺口：

- `unavailable`：媒体人 Marilyn Liu（具身纪元）于 2026-11-03 发布的对谈原始微信链接及原始音频逐字稿未能直接抓取，部分组织内情（Caper AI 经验、2025 年团队拆分调整与部分硬件吐槽）完全依赖上传 PDF 转录本与官网同期文章交叉核对。
- `pending_verification`：York 访谈提及的国产机械臂 1.5 万至 3 万人民币采购成本、15 天至 1 个月短质保、15 至 30 秒周期零点漂移以及 30 至 50 人 Data/Ops 运营规模均为创始人未具名供应商口述细节；Dyna 官方页面未披露单站硬件折旧与服务净毛利率。

[返回赛道总览](../赛道总览.md#digest-0f7975c3b85d6fd9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
