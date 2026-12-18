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

- 观点：NVIDIA 在 CoRL 2026 发布 Cosmos 底座 GR00T 2 与 Isaac Lab 3.0，以单一扩散网络联合去噪视频与动作块，==将 50 项未见任务 5-shot 成功率推至 95%、Jetson Thor 延迟压至 124 ms，但 402,730 小时内部视频与 10 万小时开源子集存在明显落差==。
- 定义：含 GR00T 2/Turbo、10 万小时开源视频集 PhysicalAI-Human-1M-100K、Newton 版 Isaac Lab 3.0 及 DexBench/VABAR。
- 背景与归属：NVIDIA 与 GEAR Lab（Jim Fan 领衔）2026-11-09 发布，服务 Jetson Thor、RTX 5090 与 Omniverse 生态。

## 规格增量全景与联合扩散代际跃迁

传统视觉-语言-动作策略高度依赖目标本体的同构遥操作轨迹，跨形态迁移与长程异常处理脆弱。NVIDIA 在 CoRL 2026 的核心技术增量，是用基于 Cosmos 的单一扩散 Transformer（世界动作模型 WAM）读取 0.8 s 历史视觉（头+双腕 320×224）、指令与本体状态，同步去噪预测未来视频帧与动作块，再经轻量适配头输出电机指令。同期两篇 NVIDIA 论文 GRAIL（世界模型生成可仿真 3D 场景）与 RoboTTT（推理延迟不增前提下将视觉运动上下文扩大三个数量级）入围 CoRL 最佳论文六强。

此次发布涵盖三类关键新机制：
- X-Adapt 零遥操作跨形态迁移：直接用人类第一视角视频或手持 UMI/DexUMI 示范迁移到异构机器人本体，跳过目标机遥操采集。
- 真机 GRPO 自模仿强化学习：在监督微调（SFT）后于真机跑群组相对策略优化（GRPO），利用成功/失败回报把高接触插接任务推向产线级可靠度。
- System 2 智能体编排与策略即代码（CaP）：前沿推理大模型通过 WAM API 调用 GR00T 2 执行接触密集动作，一旦零件掉落或卡滞即调用 ASPIRE 习得的 CaP 技能修复现场再交回控制权。

## 数据层级、模型实测与仿真栈规格对照

| 模块与指标维度 | 本次发布规格与实测数据 | 对比基线与关键增量 |
| --- | --- | --- | 
| 内部预训练三源配比 | 402,730 h 人类第一视角视频（源自 Human-1M）+ 10,184 h 手持 UMI（2,897 任务）+ 23,500 h 多形态遥操（YAM、Franka、Sharpa/Wuji 灵巧手、Unitree G1） | 72 项 Dexter 双手任务中，人类视频比例由 0% 升至 100%，视频进度 64%→77%，真机执行 50%→70% |
| 开源子集 PhysicalAI-Human-1M-100K | CC BY 4.0 协议、100,000 h（LeRobot v3.0 封装）、406,815 任务簇、81,557 场景、41,288 采集员、9 类环境；>=30 FPS / 480p、手部在画 >=95%、附 T1/T2 标注与 21 点 3D 手姿 | 生产期 25 周 T1 质检累计录用 561K h、拒收 461K h（近半粗采被剔除） |
| X-Adapt 与 50 任务少样本 | 人类视频迁 22-DoF Sharpa 铺滤纸 65%（20 次）；UMI 迁 YAM 4 分钟装车 60%；DexUMI 迁 ROBOTERA 做早餐/划火柴；50 未见任务 0-shot 40% → 1-shot 71% → 5-shot 95%（37 项全胜） | 5-shot 仅需 <3 分钟真机数据 + 单卡 RTX 5090 30 分钟 LoRA 微调 |
| 真机 GRPO 与 2B Turbo 端侧推理 | GB300 内存模组等三项插接 SFT 40%–76% → GRPO 88%–96%；2B Turbo 延迟较 BF16 降 66%–86%（提速 2.9–7.2×），RTX 5090 耗时 38 ms，G1 机载 Jetson Thor 124 ms 规划 1.6 s（80 步）驱动 50 Hz SONIC | 爆米花铲装 48/48（100%）、桌面清理 93% |
| System 2 编排与视觉引导 | 杂乱桌面连续装配飞机/拖拉机/风火轮各 100 次达 98/97/97（292/300）；5 根网线连插由 12/20 升至 19/20、5 充电器由 2/20 升至 20/20；画面标点视觉引导使 YAM 短程遵循 40%→92%、垃圾分拣 17/20 | 无智能体纯后训练仅 71–84/100，纯 SFT 仅 23–69/100 |
| Isaac Lab 3.0 与工业基准 | 集成开源引擎 Newton 支持草莓/线缆/织物软体；结合华盛顿大学成功引导采样（SGS）的 AlphaNIST 在 NIST 20 项毫米装配达 >98%；联手 RLWRLD 与 UC Berkeley 推 DexBench（15 任务）、VABAR（6 任务）与 GaP | 视觉灵巧操作较 Isaac Lab 2.3（PhysX）快至多 2.5×；AlphaNIST 单策略超分任务 81% 且省 GPU 时约 39×；数字孪生与真机相关性 r=0.92 |

- 产业生态接入广度：Foxconn、Siemens、Skild AI、FieldAI、Dyna Robotics、Bosch Research、Nexuni 与 MicroAGI 等已接入评测或数字孪生验证，进一步巩固 NVIDIA 仿真—训练—机载推理三层闭环。

## 工程边界与可复现条件

- 开源层级与权重时间差：本工作台核查确认，开源数据集为 10 万小时子集（约占 GR00T 2 内部 402,730 h 人类预训练视频的 1/4），且 GR00T 2 模型权重预计 2026 年 12 月方开放下载，发布当日尚无法独立复现全量预训练。
- 端侧加速与视觉引导失效边界：2B Turbo 虽在插管（90%）与断路器（100%）领先，但在其余 4 项 YAM 与 5 项 Dexter 任务上精度略逊于标准版；5-shot 95% 任务池存在预筛选偏差风险；本工作台推断，画面标点式视觉引导仅能传递二维抓取/释放位置，在五指灵巧手 Dexter 上难以表达终态朝向与中间接触轨迹，仍无法通关复杂灵巧操作。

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
