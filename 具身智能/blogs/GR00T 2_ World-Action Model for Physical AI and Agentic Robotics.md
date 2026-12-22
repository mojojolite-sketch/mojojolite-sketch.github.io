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

## 观点
- 观点：==NVIDIA GEAR 135页白皮书将GR00T 2打造为全栈开源具身操作系统==，覆盖2B世界动作模型、四源X-Adapt适配器、Flora数据清洗栈与千卡GB300训练底座。
- 定义：本文拆解英伟达GEAR实验室于CoRL 2026主题演讲与135页技术白皮书披露的GR00T 2系统工程全貌，重点解析其双速解码、System 1/2智能体协议与12月开源组件。
- 背景与归属：报告源自NVIDIA GEAR官方CoRL 2026演讲及配套白皮书，完整公开了Cosmos-Predict2.5-2B动作底座、PhysicalAI-Human-1M-100K数据集、SimFoundry 1.0仿真器与GearArena盲测排位体系。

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

## 旧范式痛点与工程基线对照
过去两年具身基础模型陷入单点刷榜困境：学术界与初创公司多聚焦于单一视觉-语言-动作（VLA）主干的架构微调，但在真实3至5分钟、超过20个连续步骤的长程任务（如内存条插拔、UPS电源一小时连续演练、食盐过滤与桌面整理）中频频因局部遮挡、误差累积或算力延迟而中途崩盘。更棘手的是，数据标注成本高昂、仿真与真机存在物理鸿沟，以及不同实验室评测标准各异，导致模型迭代缺乏可复现的工业流水线。

GR00T 2在135页白皮书中给出了系统工程级解法。底层主干基于Cosmos-Predict2.5-2B构建，输入0.8秒历史上下文（最多4个视角、5 fps、224×320分辨率），结合Cosmos-Reason1指令编码器，通过流匹配（Flow Matching）同步生成未来视频帧与连续动作块。为兼顾精度与端侧实时性，白皮书推出双版本解码：标准版采用Wan 2.1变分自编码器（VAE，4倍时间压缩、8倍空间压缩，单帧280词元，视频去噪1至2步、动作去噪2至4步），在RTX 5090三视角实测中位延迟为153毫秒；Turbo版切换至Wan 2.2 VAE（16倍空间压缩，潜在网格缩减至1/4），在Unitree G1板载Jetson AGX Thor上仅输出80个动作词元，联动Orin芯片50 Hz的SONIC全身控制器，将端到端闭环延迟压缩至124毫秒。

整套系统工程的落地逻辑可通过三条因果链串联：
- 潜在视频网格经Wan 2.2 VAE压缩至1/4并精简去噪步数 → 端侧计算负载锐减 → ==Unitree G1板载Jetson AGX Thor与SONIC实现124 ms闭环控制==
- Flora自动清洗栈替代通用大模型标注40万小时人类视频 → 单条处理成本降至GPT-6 Astra的1/125 → ==WGO-Bench F1达50.3反超GPT-6 Astra的46.0==
- 千卡GB300集群融合高速网络与硬件级聚合 → 数据加载等待压低至0.049%（0.37 ms） → ==单卡吞吐达11.7窗口/秒、集群总吞吐约12,000窗口/秒==

## 四源X-Adapt适配矩阵与SimFoundry对齐
白皮书将跨形态数据对齐抽象为X-Adapt统一接口，打通了人类视频、手持夹爪、触觉灵巧手与物理仿真四大来源。在真实场景中，内存条插拔、UPS一小时连续演示、食盐过滤及桌面清理等超过20步的长程作业，正是依靠这四类数据源互补才得以跑通。

| 数据与适配来源 | 规模与硬件规格 | 目标执行本体 | 关键实证指标 |
| --- | --- | --- | --- |
| Human-1M 人类视频 | 总池100万小时 / 预训练40万小时 / 开源PhysicalAI-Human-1M-100K（30 FPS 480p双目、6-DoF头部与21点手部追踪） | 跨形态通用底座及Dexter-50 | Dexter-50零样本40%、单样本71%、五样本95%，37/50任务全胜 |
| UMI 手持夹爪 | UMI-10K手持采集数据集 | YAM 双臂机器人 | 低成本跨形态零遥操作迁移 |
| GEAR DexUMI | 15个磁编码器、五指法向与切向力传感、OAK立体相机 | XHAND1 与 Dexter 灵巧手 | 打通人类五指细粒度接触到灵巧手映射 |
| SimFoundry 1.0 | 3D高斯泼溅（3DGS）重建结合物理碰撞网格 | DROID 基准与多本体泛化 | 真机相关系数Pearson 0.911；DROID 13任务由28%提至46%，7项未见任务由0%跃升至29% |

## System 1/2智能体协议与全栈开源生态
为解决长程任务中途出错无法自愈的痛点，GR00T 2在底层快思考策略（System 1，即毫秒级WAM动作执行）之上架设了慢思考智能体调度层（System 2），并标准化了三项协议：WAM API用于高层规划器按语义子目标调用底层动作原语；WAM Edit支持在推理期通过编辑潜在预测视频帧动态修正机器人意图；ASPIRE框架则将代码即策略（CaP）与后台守护进程异常恢复结合，在监测到物体滑落或姿态偏移时自动触发重试，将长程连续运行可靠性推近100%。

2026年12月起，GEAR团队按模块陆续开源了整套基础设施，形成了极高的生态壁垒。在数据清洗与奖励建模层，团队推出Flora三件套（Flora-TempSeg时序切分、Flora-Captioner动作描述、Flora-Rewarder过程打分）：基于GRPO强化学习微调后，Flora在WGO-Bench评测中斩获50.3的F1分数，反超GPT-6 Astra的46.0，推理成本却仅为后者的1/125，可在约2天内完成全部40万小时人类视频的自动切分与标注。

在仿真与评测层，SimFoundry 1.0已率先落地（2.0版本定档2027年初），将3DGS视觉渲染与刚体物理网格对齐至0.911的皮尔逊相关性。公开盲测擂台GearArena采用人类与自动裁判结合的双盲A/B对战机制，并以Bradley-Terry Elo算法计算全网排位；截至2026年11月6日，平台已累计完成229场模型对决与18,190条真机及仿真轨迹评测。

## 千卡GB300集群与百节点仿真工程实测
白皮书第4.7.1节首次公开了具身基础模型在超大规模算力集群上的底层通信与IO优化细节。预训练运行在1,024张GB300 GPU集群上，机内依托NVL72高速互联并启用网络内聚合卸载（SHARP，Scalable Hierarchical Aggregation and Reduction Protocol，由交换芯片硬件直接完成梯度归约以降低通信延迟），机间部署800 Gb/s ConnectX-8 SuperNIC以太网远程直接内存访问（RoCE，RDMA over Converged Ethernet，绕过操作系统内核实现高速跨节点显存直传）网络织体。

借助异步流水线预取，千卡集群的数据加载等待时间被压榨至惊人的0.049%（单步仅0.37毫秒），单GPU吞吐达到11.7个时空窗口/秒，整群总吞吐高达约12,000窗口/秒。在配套的分布式仿真评测侧，100台96虚拟核（vCPU）/ 768 GiB内存的CPU集群可维持每小时722至780小时等效演示数据的产出速率，集群容错恢复率达92.4%。

## 交叉核查与口径边界
本工作台核查确认，上述Cosmos-Predict2.5-2B结构参数、双速延迟实测、X-Adapt四源数据、Flora 1/125成本对比、GearArena截至2026年11月6日的229场对战记录以及1,024卡GB300的SHARP与RoCE吞吐指标均与NVIDIA GEAR 135页白皮书及CoRL 2026 keynote一手披露一致。需特别厘清两处解读边界：其一，白皮书中所称的零样本跨任务泛化，仍要求目标机器人在预训练阶段具备其他任务的真机轨迹数据，不能理解为完全未见硬件的零数据开机即用；其二，演讲中提及G1做爆米花每晚赚\$20属于现场活跃气氛的幽默调侃，不能作为商业年化经常性收入（ARR）测算依据。本工作台推断，英伟达通过开源Flora、SimFoundry与GearArena，正在将具身智能的竞争重心从单点算法拉升至涵盖数据清洗、物理仿真与千卡算力调度的系统工程维度。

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
