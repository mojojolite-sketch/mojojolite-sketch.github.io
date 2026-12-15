---
title: "NVIDIA 在 CoRL 2026 发布 GR00T 2 世界动作模型、Isaac Lab 3.0 与 10 万小时开源人类操作数据集"
type: blog_digest
sector: "具身智能"
source: "NVIDIA · CoRL 2026 (GR00T 2 / Isaac Lab 3.0)"
published_at: "2026-11-09"
raw_sha256: "a9a0c7f0b641c24ae7d02b4233b17baaaeb6b162b4d4fb3764f4aa749fb83793"
material_version: "digest-material-a9a0c7f0b641c24ae7d02b4233b17baaaeb6b162b4d4fb3764f4aa749fb83793@1"
origin_url: "https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/"
trigger_source: "Jim Fan"
trigger_url: "https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/"
trigger_title: "Jim Fan 与 NVIDIA 在 CoRL 2026 发布 GR00T 2 世界动作模型（WAM）及 10 万小时开源示范数据集"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9047
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "GR00T 2", "entity": "NVIDIA GEAR Lab", "mechanism": "基于Cosmos用单一扩散Transformer联合去噪未来视频帧与动作块，并通过X-Adapt从手套/UMI/DexUMI跨本体迁移至Dexter、YAM与Tianji臂", "metric_or_tradeoff": "X-Adapt需目标本体其他历史任务遥操作对齐运动学，缺少手指触觉与六维力原生反馈，Turbo版在双臂精细任务略逊完整版", "source_url": "https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Isaac Lab 3.0 + Newton + DexBench", "entity": "NVIDIA", "mechanism": "将Isaac Lab 3.0、Newton多物理引擎、Video to Data、EgoHand与DexBench/VABAR/GaP绑定为统一仿真训练与工业评测管线", "metric_or_tradeoff": "Isaac Lab 3.0+Newton视觉灵巧操作吞吐达2.5倍于2.3+PhysX，但合作方产线良率、UPH与8小时MTBF均未披露", "source_url": "https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "GEAR UMI / GEAR DexUMI", "entity": "NVIDIA GEAR Lab", "mechanism": "除10万小时开源第一视角人类视频外，结合10184小时手持UMI夹爪与穿戴式外骨骼DexUMI及23500小时遥操作完成跨本体任务迁移", "metric_or_tradeoff": "GEAR UMI迁移至YAM完成4分钟自卸卡车装配成功率60%，Dexter化学滤纸20次65%，全套权重延迟至12月开源", "source_url": "https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/"}]
---

<a id="digest-a9a0c7f0b641c24a"></a>
# NVIDIA 在 CoRL 2026 发布 GR00T 2 世界动作模型、Isaac Lab 3.0 与 10 万小时开源人类操作数据集

2026-11-09 · NVIDIA · CoRL 2026 (GR00T 2 / Isaac Lab 3.0) · 有来源缺口

[本地原件归档](../../../raw/a9a0c7f0b641c24ae7d02b4233b17baaaeb6b162b4d4fb3764f4aa749fb83793) · 固定材料版本 `digest-material-a9a0c7f0b641c24ae7d02b4233b17baaaeb6b162b4d4fb3764f4aa749fb83793@1` · [一手原站](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/) · [触发线索（Jim Fan）](https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/)

## 观点

- 观点：NVIDIA 在 CoRL 2026 推出基于 Cosmos 架构的世界动作模型 GR00T 2，通过联合去噪预测未来视频与电机动作，结合 10 万小时开源第一视角人类视频与仿真评测栈，打通跨本体灵巧操作与长程自主执行。
- 定义：GR00T 2 是采用单一扩散 Transformer 联合预测未来视觉帧与动作块的机器人基础模型，依托 X-Adapt 跨形态迁移与智能体 API 编排，弥补传统策略依赖单一本体遥操作数据的泛化缺口。
- 背景与归属：NVIDIA 及旗下 GEAR Lab（联合负责人 Jim Fan）于 2026 年 11 月 CoRL 会议发布官方博客与技术报告，场景与利益：推广其开源物理 AI 生态及 Jetson Thor、RTX 5090、Omniverse 算力与仿真栈。

## GR00T 2 架构与多模态预训练数据

- 联合扩散架构：单一扩散 Transformer 读取近期 0.8 s 历史视觉帧（头部与双腕相机 320×224 分辨率）、任务指令与机器人本体状态，同步去噪生成未来视觉画面与动作块，再由轻量级单机器人适配头映射为具体电机指令。
- 三源预训练配比：模型在三类混合数据上完成预训练，包括 402,730 小时人类第一视角操作视频（源自 100 万小时级 Human-1M 数据集）、10,184 小时手持 UMI 夹爪示范（覆盖 2,897 项任务）以及 23,500 小时多形态机器人遥操作数据（涵盖 YAM、Franka 平行夹爪、Sharpa 与 Wuji 灵巧手及宇树 Unitree G1 人形机器人）。
- 规模效应实证：在 72 项下游 Dexter 双手任务上对比 0%、1%、10% 与 100% 人类视频预训练比例，视频推演任务进度由 64% 升至 77%，真机执行进度由 50% 升至 70%。
- 开源数据集规格：同期以 CC BY 4.0 协议在 Hugging Face 开源 10 万小时子集 PhysicalAI-Human-1M-100K（底层整体切片覆盖 406,815 个任务簇、81,557 个场景、41,288 名采集员与 9 类环境），采用 LeRobot v3.0 格式封装，要求单集至少 30 FPS / 480p 且单手或双手在画率 >=95%，附带 T1/T2 双层时序动作语义标注及 6-DoF 头部姿态与单手 21 个关键点 3D 追踪。

## X-Adapt 跨本体迁移与少样本真实世界强化学习

- 零遥操作跨形态迁移（X-Adapt）：目标机器人无需采集同类任务遥操作数据，即可直接继承人类或手持设备示范技能：
  - 人类视频直迁双臂灵巧手（Dexter 配双 22 自由度 Sharpa 手）：仅看人类示范完成漏斗滤纸铺设与洗瓶润湿任务，20 次测试中实现 65% 成功率。
  - 手持 UMI 夹爪迁至 YAM 机械臂：仅凭手持夹爪示范，YAM 机械臂端到端完成最长耗时 4 分钟的玩具翻斗车装配，成功率达 60%。
  - 外骨骼手套 DexUMI 迁至机器人手：Tianji 双臂搭载 ROBOTERA 灵巧手直接学会制作香蕉酸奶燕麦早餐及划火柴点灯等高动态双臂协作任务。
- 零样本泛化与快速微调：在 50 项目标机器人从未见过的任务上，GR00T 2 零样本平均成功率达 40%（其中 40 项任务至少成功一次）；每项任务仅补充 1 条示范（1-shot）成功率升至 71%，补充 5 条示范（不足 3 分钟真机数据）并在单张 RTX 5090 上进行 30 分钟 LoRA 微调后，平均成功率达到 95%（37 项任务实现全胜）。
- 真机强化学习与端侧部署：借助基于 GRPO 的真机自模仿强化学习，三项高接触插接任务（含 GB300 内存模组安装等）成功率从监督微调后的 40%–76% 跃升至 88%–96%；轻量化版本 GR00T 2 Turbo 采用 20 亿（2B）参数与高压缩视频编码器，经推理优化后延迟较未优化 BF16 降低 66%–86%（提速 2.9–7.2 倍），在 RTX 5090 上单次预测耗时 38 ms，在宇树 Unitree G1 机载 Jetson Thor 上仅需 124 ms 即可每秒规划 1.6 s 全身运动潜变量，驱动 SONIC 全身控制器以 50 Hz 运行，完成 48 次爆米花铲装零失误及 93% 桌面杂物清理。

## 智能体编排与仿真评测闭环

- 智能体控制与视觉引导（Visual Steering）：前沿推理模型作为系统 2（S2）通过 WAM API 调用 GR00T 2 并结合策略即代码（CaP）处理异常恢复，使 YAM 机械臂在杂乱桌面连续完成玩具飞机、拖拉机与风火轮小车各 100 次装配中分别成功 98、97、97 次（合计 292/300 次，显著高于纯监督微调的 23–69 次）；在多线缆插接任务中，结合真机强化学习将 5 根以太网线连续插入成功率从 12/20 提至 19/20，5 个充电器连续插入从 2/20 提至 20/20。若规划器在相机画面标注抓取与释放目标点，YAM 短程指令遵循率由 40% 提升至 92%，长程垃圾分拣完成率达 17/20。
- 物理仿真加速与生态落地：Isaac Lab 3.0 深度集成开源物理引擎 Newton，可精确模拟草莓受压形变、线缆与织物等软体物理，在视觉灵巧操作基准中较 Isaac Lab 2.3（PhysX）实现最高 2.5 倍训练吞吐量；结合华盛顿大学联合提出的成功引导采样（SGS），AlphaNIST 单一策略在 NIST 任务板 20 项毫米级装配任务上训练成功率超 98%（分任务策略为 81%），GPU 耗时减少约 39 倍。此外，NVIDIA 联合 RLWRLD 与加州大学伯克利分校推出工业评测基准 DexBench（4 大场景 15 项任务）、VABAR（6 项工业任务）及 Graph-as-Policy（GaP）框架，Foxconn、Siemens、Skild AI、FieldAI、Dyna Robotics、Bosch Research 等已接入验证，高保真数字孪生仿真与真机任务成功率皮尔逊相关系数达 0.92。

## 交叉核查与口径边界

- 本工作台核查：摘要中「支撑超 20 步、5 分钟以上长程操作」与主文「10 万小时开源数据」需区分数据全集与开源子集口径，GEAR Lab 技术页明确全量预训练人类视频为 402,730 小时（源自百万小时级 Human-1M），Hugging Face 公开仓库 PhysicalAI-Human-1M-100K 为其中 10 万小时商业可用子集，且单集物理工作标准时长通常为 5–10 分钟。
- 本工作台核查：主文博客统称模型达成「71% 单示范、95% 五示范成功率」，GEAR Lab 细分了双版本能力边界——GR00T 2 Turbo 专攻机载低延迟（Jetson Thor 124 ms），在固定管件（90%）与断路器插线（100%）领先基础版，但在其余 4 项 YAM 任务与 5 项 Dexter 灵巧手任务中精度略逊于标准版 GR00T 2。
- 本工作台推断：视觉引导（Visual Steering）虽将 YAM 垃圾分拣长程完成率推高至 85%（17/20），但在五指灵巧手（Dexter）上仍罕见完整通关，且画面标点无法传递物体最终朝向与倾倒、擦拭等中间轨迹约束，复杂姿态操作仍需依赖语言指令与底层动作先验。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 NVIDIA 机器人总监 Jim Fan（@DrJimFan）于 2026 年 11 月 9–12 日 CoRL 2026 联合推出基于 Cosmos 架构的新一代世界动作模型（WAM）GR00T 2，采用单一扩散 Transformer 联合预测未来视觉帧与电机动作，支持超 20 步、5 分钟以上长程灵巧操作及 X-Adapt 跨本体迁移。
> — 原文摘录，文字段落 1；证据 `digest-material-a9a0c7f0b641c24ae7d02b4233b17baaaeb6b162b4d4fb3764f4aa749fb83793-excerpt-1@1`

一手材料：

- Practice Makes Precise: At CoRL, NVIDIA and Partners Reveal How Robots Rehearse Delicate Work in Simulation · NVIDIA · [原站](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/) · [主体档案：NVIDIA Official Blog](../entities/companies/NVIDIA%20Official%20Blog.md) · [本地原件](../../../raw/1a6f06e59cb80aa4c84669c4b9646ea8bc3addf100d60808a7641427c4380583)
  材料版本 `digest-material-1a6f06e59cb80aa4c84669c4b9646ea8bc3addf100d60808a7641427c4380583@1`；获取方式 `http_full_text`。
  > At the Conference on Robot Learning, NVIDIA is introducing GR00T 2, Isaac Lab 3.0 and new open benchmarks, built in collaboration with partners, bringing precision and scale to robot training. — 原文提取
  > Simulation, which has long been the proving ground for robots learning to walk, roll and hop, is now helping researchers teach robots tasks that require a finer touch: aligning gears, connecting cables and assembling small components. — 原文提取
- GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation · NVIDIA GEAR Lab · [原站](https://research.nvidia.com/labs/gear/gr00t-2/) · [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) · [本地原件](../../../raw/d59b15e263c9421ef17d0ed5a93ac42c2f6785eca4713cce122a6c04561b83a0)
  材料版本 `digest-material-d59b15e263c9421ef17d0ed5a93ac42c2f6785eca4713cce122a6c04561b83a0@1`；获取方式 `http_full_text`。
  > Scaling robot foundation models for generalization, dexterity, and adaptation. — 原文提取
  > . GR00T 2 predicts future video and robot actions together, learning how physical interactions unfold along with the actions that produce them. The models run on parallel grippers, dexterous hands, and humanoids. — 原文提取
- nvidia/PhysicalAI-Human-1M-100K (Open 100K Hours Egocentric Human Video Dataset) · NVIDIA · [原站](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2)
  材料版本 `digest-material-bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2@1`；获取方式 `http_full_text`。
  > The worker repeatedly sews white lace fabric with a sewing machine after trimming loose threads. — 原文提取
  > The person removes the brake caliper from a motorcycle using a T-handle wrench and pliers, then uses a screwdriver to adjust the caliper. After moving the motorcycle, they return to work on the caliper with a wrench. — 原文提取

归属与范围：已穿透纠正原巡检失效链接并抓取 NVIDIA CoRL 2026 官方发布页（blogs.nvidia.com/blog/robotics-simulation-advancements-corl/）、NVIDIA GEAR Lab GR00T 2 技术发布页（research.nvidia.com/labs/gear/gr00t-2/）与 Hugging Face PhysicalAI-Human-1M-100K 数据集页面；系统梳理 100,000 小时开源子集与 402,730 小时内部全集层级、2B 参数 GR00T 2 Turbo 在 Unitree G1 机载 Jetson Thor 的 124 ms / 80 步动作块控制回路，以及 Nexuni、Foxconn、Siemens、MicroAGI、Skild AI、RLWRLD 等生态合作矩阵；权重预计 2026 年 12 月开源与 5-Shot 95% 任务池预筛选偏差保留缺口。

来源缺口：

- `unavailable`：原巡检条目标注链接 https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/ 返回失效错误，已穿透定位并归档官方实际发布页 https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/ 与 GEAR Lab 项目页全文。 [线索](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)
- `not_disclosed`：GR00T 2 与 GR00T 2 Turbo 模型权重及 Cross-Adapt 代码在官网仍标示为 Available in December（预计 2026 年 12 月开源）；白皮书 50 项少样本任务来自至少达 80% 可学性的预筛选池，且合作企业 Foxconn、Siemens、Nexuni 等未披露产线良率、UPH 节拍与多小时连续运行 MTBF。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)

[返回赛道总览](../赛道总览.md#digest-a9a0c7f0b641c24a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
