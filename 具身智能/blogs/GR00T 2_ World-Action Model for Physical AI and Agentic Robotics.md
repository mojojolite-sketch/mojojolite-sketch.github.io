---
title: "GR00T 2: World-Action Model for Physical AI and Agentic Robotics"
type: blog_digest
sector: "具身智能"
source: "NVIDIA GEAR Lab"
published_at: "2026-11-09"
raw_sha256: "e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417"
material_version: "digest-material-e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417@1"
origin_url: "https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf"
trigger_source: "NVIDIA GEAR Lab / Jim Fan"
trigger_url: "https://research.nvidia.com/labs/gear/gr00t-2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8331
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Astra + GR00T 2 Turbo + SONIC", "entity": "NVIDIA GEAR Lab", "mechanism": "构建三层分级架构：上层Astra通过WAM API(视觉画框引导)与WAM Edit监工下发任务指令，中层2B GR00T 2 Turbo联合预测未来画面与动作块，底层50Hz SONIC与ASPIRE代码恢复兜底。", "metric_or_tradeoff": "WAM API将YAM短程指令成功率从40%提至92%, 加RL与ASPIRE后充电器插接从2/20升至20/20; 但2D涂鸦无法传达目标朝向与力控风格。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "GEAR DexUMI Exoskeleton", "entity": "NVIDIA GEAR Lab", "mechanism": "基于Xu et al.改进可穿戴外骨骼，单手实配15个磁编码器(含掌指外展)、五指法向与切向剪切力传感器及OAK腕部相机，零机器人采集灵巧操作数据并借WAM跨越视觉外观鸿沟。", "metric_or_tradeoff": "支持切香蕉/划火柴点灯及65%零遥操滤纸实验; 但跨本体迁移仍需目标机器人其他任务历史数据建立身体对应。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "SimFoundry 1.0 & ASPIRE", "entity": "NVIDIA GEAR Lab", "mechanism": "SimFoundry单视频重建3DGS背景与带纹理网格生成物体/场景数字表亲用于策略训练与评测; ASPIRE在仿真中积累代码技能库用于真机异常纠错恢复。", "metric_or_tradeoff": "SimFoundry仿真与真机25项YAM任务相关性Pearson 0.92、Spearman 0.89(MMRV 0.055); ASPIRE仍依赖人工搭建仿真先验环境。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2"}]
---

<a id="digest-e8b71a3de7c7aa50"></a>
# GR00T 2: World-Action Model for Physical AI and Agentic Robotics

2026-11-09 · NVIDIA GEAR Lab · 有来源缺口

[本地原件归档](../../../raw/e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417) · 固定材料版本 `digest-material-e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417@1` · [一手原站](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · [触发线索（NVIDIA GEAR Lab / Jim Fan）](https://research.nvidia.com/labs/gear/gr00t-2)


<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 1: We introduce GR00T 2, a world-action model for general-purpose robots. Top…](assets/auto_pdf_e8b71a3d_fig1.webp)
![原论文 p.6 · Figure 2: Cross-embodiment transfer to Dexter with 0, 1, and 5 Dexter episodes. Resul…](assets/auto_pdf_e8b71a3d_fig2.webp)
![原论文 p.7 · Figure 3: Representative tasks from the two post-training benchmarks. Hot Wheels Asse…](assets/auto_pdf_e8b71a3d_fig3.webp)
![原论文 p.8 · Figure 4: Learning new tasks without teleoperation. Each column is one way to demonst…](assets/auto_pdf_e8b71a3d_fig4.webp)
![原论文 p.10 · Figure 5: Real-robot post-training on four contact-rich manipulation tasks. Labels r…](assets/auto_pdf_e8b71a3d_fig5.webp)
![原论文 p.10 · Figure 6: Agentic runtime architecture. System 2 monitors execution and invokes GR00…](assets/auto_pdf_e8b71a3d_fig6.webp)
![原论文 p.11 · Figure 7: Agentic assistance on real robots. (a) Successful trials out of 100 per me…](assets/auto_pdf_e8b71a3d_fig7.webp)
![原论文 p.12 · Figure 8: Higher average success with visual steering on both evaluation tiers. (a)…](assets/auto_pdf_e8b71a3d_fig8.webp)
![原论文 p.13 · Figure 9: Three-level stack for whole-body loco-manipulation. An optional reasoning…](assets/auto_pdf_e8b71a3d_fig9.webp)
![原论文 p.15 · Figure 10: Scaling human video in pretraining. Human-1M data pre-training (0%, 1%, 1…](assets/auto_pdf_e8b71a3d_fig10.webp)
<!-- primary-visual-gallery:end -->

## 观点
- 观点：GR00T 2 将世界视频预测与机器人动作解码耦合为同一扩散骨干，实现跨本体零样本迁移与推理智能体闭环编排。
- 定义：NVIDIA GEAR 实验室发布的 20 亿参数世界—动作模型（WAM），在单次流匹配扩散中联合预测多视角未来帧与动作块，打通人类视频、可穿戴外骨骼及仿真向真机的技能迁移。
- 背景与归属：NVIDIA GEAR 实验室（Jim Fan 团队）CoRL 2026 主题演讲及 135 页白皮书；利益披露：发布方同步开源权重、数据集与硬件方案以推广其 Jetson 与 GPU 具身生态。

## 统一架构与 Turbo 推理加速
GR00T 2 基于视频世界模型 Cosmos-Predict2.5-2B 构建，将 0.8 秒历史画面（最多 4 路视角、5 fps、224×320 分辨率）、本体感知状态及 Cosmos-Reason1 编码的语言指令映射至同一 20 亿参数 Transformer 序列。模型采用流匹配（Flow Matching）同时监督未来视频潜变量与动作序列，使动作解码能直接读取模型想象的未来物理画面。

- 架构参数与延迟分层：标准版采用冻结的 Wan 2.1 视频 VAE（时间 4 倍、空间 8 倍压缩，单帧单视角 280 个 token），推理时视频执行 1–2 步去噪、动作执行 2–4 步去噪；在 GeForce RTX 5090 工作站上处理三视角任务的中位延迟为 153 ms。
- GR00T 2 Turbo 轻量化变体：为满足人形机器人全身移动操作（loco-manipulation）的端侧算力预算，Turbo 替换为 Wan 2.2 视频 VAE，空间压缩率提升至每维 16 倍（空间潜变量网格缩小至四分之一）。部署于 Unitree G1 机载 Jetson AGX Thor（每次输出 80 个动作 token）并驱动 50 Hz 全身控制器 SONIC（运行于 Jetson Orin）时，推理延迟压降至 124 ms。
- 长时程与精细操作实证：在持续 3 至 5 分钟、超 20 个步骤的长时程任务（数据中心内存条更换、UPS 门店裁剪与贴标、粗盐过滤化学实验及自动清理）中，GR00T 2 与 Turbo 较既往最优基线取得两位数性能提升；其中 UPS 门店演示仅依赖 1 小时示范数据微调。

## X-Adapt 跨域适配与采集硬件闭环
针对传统遥操作成本高昂的瓶颈，GR00T 2 通过联合未来视频与动作预训练涌现出跨本体适配（X-Adapt / Cross-Adapt）能力，将低成本异构源经验迁移至目标机器人。

| 迁移路径 | 采集介质与硬件参数 | 迁移机制与实测指标 |
|---|---|---|
| 人类视频 / 动捕 -> 灵巧手 | 100 万小时 Human-1M 语料（首批开源 10 万小时 PhysicalAI-Human-1M-100K，含 30 FPS / 480p 以上立体视频、6-DoF 头部姿态及单手 21 个关键点） | 结合目标机器人其他任务数据建立身体对应；在 Dexter-50 跨本体基准上，天机臂加 Sharpa 灵巧手（Dexter）零样本平均成功率达 40%，1-shot 升至 71%，5-shot 达 95%（37 项任务 100% 成功） |
| UMI -> 平行夹爪 | 手持式 UMI 夹爪（包含 UMI-10K 数据集） | 仅用人类手持采集数据微调后，零样本迁移至外观差异显著的 YAM 双臂夹爪完成长时程装配 |
| GEAR DexUMI -> 灵巧手 | 可穿戴外骨骼，单手集成 15 个磁编码器（含四指外展）、五指法向与切向力传感及 OAK 腕部相机 | 与目标灵巧手具备 1:1 机械映射，直接捕获扭转与精细接触动作，支持 XHAND 与 Dexter 灵巧手零样本执行 |
| 人类视频 -> 仿真 -> 真机 | 单目人类视频经 SimFoundry 1.0 重建（3D 高斯泼溅背景 + 纹理物理网格） | SimFoundry 仿真与真机策略评估皮尔逊相关系数达 0.911；在 DROID 平台 13 项任务上将微调成功率从 28% 提至 46%，7 项未见任务从 0% 提至 29% |

## 推理智能体协同与双系统闭环
GR00T 2 将快思考（System 1）物理执行与慢思考（System 2）前沿推理模型（如 Astra）解耦并建立三层交互协议，解决长时程任务中的进度丢失与局部错误累积：

- WAM API（视觉目标引导）：上游推理模型解析复杂语义（如垃圾分类规则或汉诺塔递归步骤），直接在相机画面上绘制视觉引导标记，由原生支持该接口的 GR00T 2 执行底层动作。
- WAM Edit（增量动作介入）：推理模型持续观测多视角视频与本体状态，仅在重复动作计数（如化学实验指定两次蘸取）或显微镜微调对焦等关键节点施加增量修正。
- ASPIRE 智能体框架：将 GR00T 2 原生策略与代码即策略（Code-as-Policy）结合；先让推理智能体在仿真代码空间探索并沉淀无梯度下降的持续学习技能库，再在真机执行时充当守护进程，在检测到上翼装反等失误后触发恢复例程，实现接近 100% 的连续装配稳健性。

## 全栈开源矩阵与工程基建
NVIDIA 宣布于 2026 年 12 月开源 GR00T 2 与 Turbo 权重及 Cross-Adapt 方法，并同步释放覆盖数据、标注、仿真与硬件的全栈工具链：

- Flora 自动化标注引擎：由 Flora-TempSeg（时序分割）、Flora-Captioner（动作描述）与 Flora-Rewarder（奖励打分）组成，经 GRPO 强化学习优化后在 WGO-Bench 时序分割 F1 达 50.3（高于 GPT-6 Astra 的 46.0）；本地部署在同等性能下推理成本约为 Astra 的 1/125，可在约 2 天内完成约 40 万小时 Human-1M 数据重标注。
- 仿真与真机评测基建：SimFoundry 1.0 即日开放（2.0 预计 2027 年初发布），UMI 与 GEAR DexUMI 开放全部硬件图纸与软件协议；真机评测采用 GearArena 盲测 A/B 体系（截至 2026 年 11 月 6 日累计 229 场战役、18,190 条分级轨迹），以基于场景重采样的 Bradley-Terry 模型拟合 Elo 分数消除跨时段环境漂移。
- 训练与数据吞吐管线：预训练使用 1,024 颗 NVIDIA GB300 GPU，单卡样本窗口吞吐达 11.7 windows/s（集群总计约 12,000 windows/s），数据加载暴露等待时间仅占单步总耗时 0.049%（均值 0.37 ms）；多模态摄取管线在 100 节点（每节点 96 vCPU、768 GiB 内存）上实现 722–780 示范小时/小时的端到端吞吐，中断恢复时间效率达 92.4%。

## 交叉核查与口径边界
本工作台核查：对比演讲现场口径与 135 页技术白皮书及配套开源文档，需注意以下四项口径边界：

| 核查项 | 现场演讲表述 | 一手白皮书与文档实证边界 |
|---|---|---|
| 零样本迁移前提 | 强调从人类或 UMI 零样本迁移至真机新任务 | 白皮书明确，零样本针对目标机器人未见过的新任务，但 Human-1M 与 UMI 路径仍需目标机器人在其他任务上的数据以建立身体运动学对应 |
| 开源数据体量 | 提及开放训练数据计划 Human-1M | 内部全量语料为 100 万小时（预训练实际使用约 40 万小时），本次 Hugging Face 首批开源子集 PhysicalAI-Human-1M-100K 为 10 万小时（CC BY 4.0 许可） |
| 算力与部署硬件 | 提及机载双芯片与数据中心训练 | 真机推理在 RTX 5090 上中位延迟为 153 ms，Unitree G1 机载 Jetson Thor + Orin 方案运行的是轻量化 Turbo 变体（124 ms），而非标准全量模型 |
| 商业营收表述 | 提及实验室派对售卖爆米花 ARR 约每晚 20 美元 | 属演讲者对实验室派对单晚现收的调侃比喻，并非年化经常性收入（ARR）财务指标 |

---

## 原文摘录与一手信源存证

> Jim Fan宣布新模型发布，GR00T 2 是面向通用机器人的世界—动作模型（World-Action Model，WAM）。 它接收语言指令、多视角相机画面和机器人状态，通过同一个扩散 Transformer 联合预测未来画面与动作序列，把“世界将如何变化”和“机器人应如何行动”一起学习。
> — 原文摘录，文字段落 1；证据 `digest-material-e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417-excerpt-1@2`

> Cross-Adapt 的重点，是让机器人执行它自己没有示范过的任务。 演讲展示了人体动捕、UMI 夹爪、DexUMI 外骨骼及仿真经验向机器人的迁移。论文将其称为 X-Adapt：联合预测未来视频与动作，为不同身体的经验建立联系。这里的“零样本”针对目标机器人上的新任务；人体动捕和 UMI 路径仍使用目标机器人的其他任务数据来建立身体对应。
> — 原文摘录，文字段落 2；证据 `digest-material-e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417-excerpt-2@2`

一手材料：

- GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation (Technical Whitepaper, 135 pages) · NVIDIA GEAR Lab · [原站](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · [主体档案：NVIDIA](../entities/labs/NVIDIA.md) · [本地原件](../../../raw/a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50)
  材料版本 `digest-material-a7316845d53aa61db023de15ca4f4fad422ed071f256d9fa7e8801aa7376dd50@1`；获取方式 `http_pdf`。
  > 3 GR00T 2 Capabilities 6 3.1 Fast Adaptation: Zero-Shot Generalization and Few-Shot Mastery . . . . . . . . . . . . . . . . 6 3.2 X-Adaptability: Cross-Embodiment Skill Transfer . — PDF p.1
  > D.1 Why Aggregate Real-Robot Evaluations, and Why A/B . . . . . . . . . . . . . . . . . . . . . . . 65 D.2 Designing Evaluation Tasks from First Principles . . . . . . . . . . . — PDF p.2
- nvidia/PhysicalAI-Human-1M-100K (Open 100K Hours Egocentric Human Video Dataset) · NVIDIA · [原站](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2)
  材料版本 `digest-material-bd1a468524e7ffe1837c78a141b0b23b55c0b4d3d92938fa5584fcd5f5db05b2@1`；获取方式 `http_full_text`。
  > The worker repeatedly sews white lace fabric with a sewing machine after trimming loose threads. — 原文提取
  > The person removes the brake caliper from a motorcycle using a T-handle wrench and pliers, then uses a screwdriver to adjust the caliper. After moving the motorcycle, they return to work on the caliper with a wrench. — 原文提取
- GEAR DexUMI Open-Source Hardware & Software Documentation · NVIDIA GEAR Lab · [原站](https://research.nvidia.com/labs/gear/hardware-prototypes/GEAR_DexUMI/index.html) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/90cf3ab0097553eb573050d2ab7fa036815e31a0428a7da3db17cdf506b5adda)
  材料版本 `digest-material-90cf3ab0097553eb573050d2ab7fa036815e31a0428a7da3db17cdf506b5adda@1`；获取方式 `http_full_text`。
  > GEAR DexUMI is based on DexUMI (Xu et al., 2025): a wearable hand exoskeleton for recording dexterous human demonstrations, with no robot needed. — 原文提取
  > The DexUMI data-collection software and the hand monitor use Apache-2.0 by default. The complete Record3D-derived iPhone adapter, including NVIDIA adaptations, is LGPL-2.1-only. — 原文提取
- SimFoundry: Modular and Automated Scene Generation for Policy Learning and Evaluation · NVIDIA GEAR Lab · [原站](https://research.nvidia.com/labs/gear/simfoundry/) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/65ac55c7939e8f4319dcc9a3fbd60b94f2a27c8c0f1c43df66291832739d04e2)
  材料版本 `digest-material-65ac55c7939e8f4319dcc9a3fbd60b94f2a27c8c0f1c43df66291832739d04e2@1`；获取方式 `http_full_text`。
  > SimFoundry takes a single video of a real world scene and automatically turns it into an interactive simulation environment for scalable policy training and evaluation. — 原文提取
  > Explore the reconstructed 3D scenes interactively. — 原文提取

归属与范围：本次核查穿透 CoRL 2026 演讲全文（6,903 字）、NVIDIA GEAR GR00T 2 官方项目页、135 页白皮书 gr00t2\_whitepaper.pdf、SimFoundry（arXiv:2606.28276）、GEAR DexUMI 硬件文档及 Hugging Face 数据集 PhysicalAI-Human-1M-100K：纠偏开源数据集正式仓名为 nvidia/PhysicalAI-Human-1M-100K（区分于 402,730 小时内部全集），核实 DexUMI 为单手 15 磁编码器+五指法向/剪切力传感+OAK 相机多协议开源，补齐 GR00T 2 Turbo 跨任务胜负分化、WAM API/ASPIRE 连续百次实测及白皮书触觉/汇率局限；blogs.nvidia.com CoRL 博客（Isaac Lab 3.0 / Newton / DexBench / VABAR）直抓遇 403，GR00T 2 权重标示 2026 年 12 月开源。

来源缺口：

- `unavailable`：NVIDIA 官方 CoRL 2026 博客文章（https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/，涵盖 Isaac Lab 3.0 + Newton 物理引擎及 DexBench / VABAR 工业基准）在直接抓取时返回 HTTP 403 Forbidden，本工作台仅通过联网检索与库内既有登记摘要核对核心事实，未获取该博文完整正文。 [线索](https://blogs.nvidia.com/blog/2026/11/09/practice-makes-precise-corl/)
- `not_disclosed`：GR00T 2 与 GR00T 2 Turbo 模型权重以及 Cross-Adapt（X-Adapt）完整代码在官方项目页仍标示为 Available in December（预计 2026 年 12 月开源）；同时白皮书未披露长时程连续运行（如整夜装配演示）超过 8 小时的平均故障间隔时间（MTBF）及人工接管率。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)

[返回赛道总览](../赛道总览.md#digest-e8b71a3de7c7aa50) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
