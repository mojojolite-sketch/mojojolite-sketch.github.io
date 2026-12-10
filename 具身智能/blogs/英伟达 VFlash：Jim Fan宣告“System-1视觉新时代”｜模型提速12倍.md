---
title: "英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型提速12倍"
type: blog_digest
sector: "具身智能"
source: "NVIDIA LPR Lab · VFlash (Jim Fan)"
published_at: "2026-11-06"
raw_sha256: "eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0"
material_version: "digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0@1"
origin_url: "https://research.nvidia.com/labs/lpr/vflash/"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA"
user_comments: "这个蛮有趣的，实现约 12 倍的视觉规划解码加速，我感觉是不是比VFA和VLM快了，怎么做到进步这么快的"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9567
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "VFlash (FPD + Cosmos-Predict2.5)", "entity": "NVIDIA", "mechanism": "以冻结 MoonViT-SO-400M 与 Qwen3-4B 为底座，先由工具调用声明图元长度，再用 537M 双向草稿器单步并行生成 1 cm 网格轨迹驱动 Cosmos-Predict2.5 WAM", "metric_or_tradeoff": "Jetson Thor 解码提速 12 倍至 258.2 ms、MolmoSpaces 成功率达 70.2%，但密集框高精召回仍需 AR 回退", "source_url": "https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "VFlash (MolmoSpaces / NAVSIM / Waymo)", "entity": "NVIDIA", "mechanism": "在 MolmoSpaces、PointMotionBench、NAVSIM 与 Waymo 评测轨迹误差与端到端规划延迟，并用地面真值几何标注直接训练草稿器避免自回归误差漂移", "metric_or_tradeoff": "3D 轨迹平均位移误差比 4B AR 底座降 42.6%、NAVSIM PDMS 90.7，但下游控制实验均在仿真或离线数据集完成", "source_url": "https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "VFlash on Jetson Thor (TensorRT-Edge-LLM)", "entity": "NVIDIA", "mechanism": "在 Jetson Thor 部署带零开销词表掩码与结构边界对齐的并行几何解码流水线，将 O(B) 次串行解码压成单次前向并交由 WAM 执行动作", "metric_or_tradeoff": "Thor 全流水线耗时由 3552.7 ms 降至 703.3 ms（5.1 倍），但定制 TensorRT-Edge-LLM 插件未开源且未计入相机 I/O 耗时", "source_url": "https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA"}]
---

<a id="digest-eb02a2476c3b0673"></a>
# 英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型提速12倍

2026-11-06 · NVIDIA LPR Lab · VFlash (Jim Fan) · 有来源缺口

[本地原件归档](../../../raw/eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0) · 固定材料版本 `digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0@1` · [一手原站](https://research.nvidia.com/labs/lpr/vflash/) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA)

> [!IMPORTANT]
> 用户关注点（TG）：这个蛮有趣的，实现约 12 倍的视觉规划解码加速，我感觉是不是比VFA和VLM快了，怎么做到进步这么快的

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==VFlash 是什么（核心定义）==：VFlash 是面向具身操作与自动驾驶等物理 AI（Physical AI）任务的通用视觉规划并行解码框架，通过核心算法 Flash Primitive Decoding（FPD）将边界框、变长 2D/3D 轨迹及单帧稠密 3D 点运动作为完整几何原语进行单次前向并行生成并跳过逐 token 一致性核对直接接受，从而打破自回归视觉语言模型（AR VLM）逐坐标串行解码的吞吐与空间精度瓶颈（详细设计见 [VFlash 技术报告与官方项目页](https://research.nvidia.com/labs/lpr/vflash/)）。
- 背景与归属：由 NVIDIA LPR（Learning and Perception Research）与 GEAR 实验室领衔，联合 Johns Hopkins University、Hong Kong Polytechnic University（HKPolyU）、Purdue University 及 The University of Hong Kong（HKU）团队共同发布，核心作者包括 Yu-Cheng Chou、Shihao Wang、Jin Huang、Linxi "Jim" Fan、Jan Kautz、Zhiding Yu 等（Johan Bjorck、Zhiqi Li、Ruijie Zheng 等共同参与）。
- 核心实证与边界：在 3D 机器人轨迹预测（InternA1、AgiBot、MolmoBot）上相对同底座 4B AR 模型将平均位移误差（ADE）降低 18%–61%，并在 MolmoSpaces 仿真基准上将 Cosmos-Predict2.5 衍生世界动作模型（WAM）平均成功率从原生基线 62.6%（AR 规划为 61.0%）提升至 70.2%；在 Jetson AGX Thor（SM110）与 DGX Spark（GB10，SM121）上实现机器人视觉规划解码阶段 12.0 倍提速、端到端推理流水线 5.1–5.2 倍提速（3,552.7 ms 降至 703.3 ms），自动驾驶（NAVSIM、Waymo）解码阶段实现 19.2–48.8 倍提速、端到端提速 2.6–5.7 倍。边界约束在于：12–49 倍提速仅统计解码子阶段，且评测中声明长度的 Tool-Call JSON 为预置提供、未计入图像 CPU I/O 与反 token 化耗时；在无 AR 回退保护的 Dense200 密集检测上纯并行直接接受会导致 Mean F1 跌落约 20 个百分点（39.09% 对 AR 60.10%）；全部下游控制与驾驶评测均在仿真器（MolmoSpaces、LIBERO-PRO）或离线数据集（NAVSIM、Waymo）完成，尚未开展真实物理机器人接触密集型任务或实车闭环独立验证；且论文标注的 [NVlabs/Eagle Embodied 代码入口](https://github.com/NVlabs/Eagle/tree/main/Embodied) 目前仅含前序工作 LocateAnything（ECCV 2026）及 LocateAnything-3B 权重，VFlash 4B 具身底座权重、537M 扩散草稿器（Drafter）权重与定制修改的 TensorRT-Edge-LLM 0.9.0/0.10.1 C++ 运行时插件均未正式开源。

> 口径与利益披露：本报告与项目页由 NVIDIA 研究团队（LPR 与 GEAR 实验室）及合作高校发布；实测硬件平台（Jetson AGX Thor、DGX Spark、H100 80 GB）及底层推理运行时（[NVIDIA/TensorRT-Edge-LLM](https://github.com/NVIDIA/TensorRT-Edge-LLM)）均属 NVIDIA 自研生态栈，论文致谢 NVIDIA TSE 团队协助 TensorRT 部署，并披露写作与代码开发过程中使用了生成式 AI 辅助工具（所有技术结论与实验数据由作者核验承担）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: VFlash is a generalist decoding framework for fast, accurate visual plannin…](assets/auto_pdf_eb02a247_fig1.webp)
![原论文 p.4 · Figure 2: FPD design. A primitive-start token triggers a prediction block layout dete…](assets/auto_pdf_eb02a247_fig2.webp)
![原论文 p.8 · Figure 3: LIBERO family. Average success (%) of the same PIv3 head conditioned on a f…](assets/auto_pdf_eb02a247_fig3.webp)
![原论文 p.10 · Figure 4: VFlash latency across different downstream tasks on Jetson Thor, DGX Spark…](assets/auto_pdf_eb02a247_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 底座模型与 Flash Primitive Decoding（FPD）架构

- 冻结 4B 具身 VLM 底座与 537M 轻量草稿器：主实验底座采用 27 层 MoonViT-SO-400M 视觉编码器（宽度 1,152、14 像素 patch、2×2 空间合并）经 2 层 MLP 连接至 36 层 Qwen3-4B（宽度 2,560），渐进预训练覆盖图文问答、目标定位与 2D/3D 轨迹规划，微调后全程冻结参数。在其之上训练 5 层非因果（双向）Qwen3 架构扩散草稿器（32 个 query head、8 个 KV head、128 维 head、9,728 维 FFN），从目标 VLM 第 1、9、17、25、33 层抽取 12,800 维隐藏状态线性映射至 2,560 维并做 RMS-norm，共享目标模型的输入嵌入层与输出投影层，总可训练参数为 537M。针对稠密 3D 点运动任务，直接冻结已发布的 MolmoMotion-AR（MolmoMotion-4B-H3-F30）并保留其文本词表。
- Tool Calling 触发与边界对齐（Boundary Alignment）：普通文本与子任务描述继续沿用 DFlash 的 16-token 块扩散投机解码（按最匹配前缀与 target 校验核对，在 MolmoSpaces 上平均每轮提交 5.5 个文本 token）。当生成流产出结构化工具调用（如 `{"name":"atomic_decoding","arguments":{"block_size":54}}`）及原语起始 token a_0 时，解码器立即切换至 FPD 模式，将完整几何原语映射为单一连续掩码块 B(s)（例如边界框 6 token、单臂 3D 轨迹 3P+2、单臂 2D+3D 轨迹 5P+4、双臂 2D+3D 为 10P+8、驾驶 3D 为 2P+2、驾驶 2D+3D 为 4P+4、稠密 3D 点运动每帧 19P+3），单次前向并行预测全部 B(s)-1 个掩码位。
- 位置对齐（Position Alignment）与双坐标格式支持：
  1. 专用离散坐标 token：底座 VLM 扩充 1,001 个专用数字 token（编号 0 至 1000）、原语定界符及视场外标记（oof）与掩码标记（text_mask）。2D 图像坐标归一化至 0–1,000；机器人 3D 坐标在当前主相机 OpenCV 坐标系（X 向右、Y 向下、Z 向前）的 [-5, 5]×[-5, 5]×[0, 10] m 空间内均匀量化，对应 1 cm 空间分辨率；驾驶 3D 坐标在自车坐标系下取 X 轴 [-10, 200] m、Y 轴 [-50, 50] m。
  2. 定宽文本数字网格：面向不改动词表的纯文本坐标模型（如 MolmoMotion-AR），为每个坐标分配 1 位符号位与 5 位数字位（19P+3 块长包含帧分隔符、2 位时间戳与 P=8 个查询点），高位空位及缺省点以掩码填充以锁定每个槽位的语义角色，并行解码完成后再渲染回目标模型的原始文本格式。
- 免目标一致性直接接受与空间训练目标：AR 与 DFlash 需逐 token 核对草稿与目标模型贪心输出是否完全一致；在 MolmoSpaces 轨迹段中，只要坐标偏差 1 个量化格即触发拒绝，导致 DFlash 每轮仅提交 2.2 个轨迹 token（全句平均 3.0 token/轮），解码耗时仅约减半（3,107.6 ms 降至 1,383.3 ms）。VFlash 在推理时对预测 logits 施加零额外神经网络开销的词表合法性、视场外成对约束与角点顺序约束，一旦整块通过格式校验（边界框额外叠加 LocateAnything 空间置信度守卫，仅当候选中缺少数字或 top-1 概率低于 0.9 且跨度超 60 个量化格时按 r 截断回退受限 AR）即直接接受全块，随后目标 VLM 仅运行 1 次前向预填充（prefill）以更新 KV cache 并提取下游动作头所需的隐藏状态（MolmoSpaces 抽取全部 36 层共 512 个非图像位置，驾驶任务抽取末层）。训练阶段，VFlash 损失函数直接监督真实标注坐标（而非拟合 AR target 生成的序列），并对原语槽位施加均匀权重 w_j=1（文本段维持 exp(-(j-1)/7) 指数衰减权重，oof 标签降权至 0.1）。

#### 2. 上游空间视觉原语实证（2D/3D 轨迹、边界框与稠密运动）

- 2D 轨迹预测（ShareRobot-Bench 与 VABench-V）：在相同 4B 底座与训练数据下，VFlash 在两项基准的全部 6 个误差指标上均优于 AR 解码器（HD 降低 7%，DFD 与 RMSE 降低 3%–6%）。在 VABench-V 上相对此前最优公开模型 LoHo-Manip（4B）各项误差下降约 40%（DFD 0.126 对 0.212、HD 0.116 对 0.182、RMSE 0.089 对 0.147）；在 ShareRobot-Bench 上取得 DFD 0.194、HD 0.162、RMSE 0.133，仅次于 7B 参数的 RoboBrain-2.0（0.167 / 0.158 / 0.125）。
- 3D 机器人轨迹预测（InternA1、AgiBot、MolmoBot）：在 InternA1（1,000 条）、AgiBot（999 条）与 MolmoBot（4,221 条）统一单视角评测下，VFlash 全面超越 AR 解码。在 3D-only 配置下 ADE 降低 18%–49%（AgiBot ADE 由 0.083 m 降至 0.042 m，5 cm 航点命中率 SR@5 由 50% 升至 73%）；在 2D+3D 联合输出配置下，AR 模型的 3D ADE 反较 3D-only 恶化 15%–51%（InternA1 由 0.101 m 升至 0.153 m），而 VFlash 通过单次并行联合预测保持空间一致性，使 ADE 下降 28%–61%（InternA1 由 0.153 m 降至 0.062 m，AgiBot 由 0.105 m 降至 0.041 m、SR@5 由 40% 升至 74%、SR@10 达 91.9%）。加入腕部相机多视角训练后，单视角评估下的 VFlash ADE 再降 3%–12%（AgiBot 降至 0.036 m，SR@5 达 79.4%、SR@10 达 93.7%）。
- 2D 边界框生成（COCO val2017 与 Dense200）：采用 LocateAnything 空间置信度守卫触发部分 AR 回退时，VFlash 在保持均值 F1 与 AR 持平或反超的同时实现 2.6–2.8 倍加速（COCO 吞吐由 3.15 BPS 提至 8.76 BPS，Mean F1 为 47.79% 对 AR 48.68%；Dense200 吞吐由 6.73 BPS 提至 17.46 BPS，Mean F1 由 60.10% 升至 61.78%、IoU 0.50 F1 由 76.70% 升至 82.64%）。但细粒度定位指标 IoU 0.95 F1 低于 AR（COCO 13.48% 对 16.09%，Dense200 12.11% 对 16.95%），且若移除 AR 回退采用纯直接接受，Dense200 Mean F1 会下降约 20 个百分点至 39.09%（吞吐升至 22.66 BPS）。
- 稠密 3D 点运动预测（PointMotionBench）：基于冻结的 MolmoMotion-AR，在 H100 单卡 batch=1 下，单次 rollout 耗时在 HOT3D/WorldTrack/DAVIS 上分别由 79.8/90.6/99.6 s 降至 3.21/3.86/3.78 s（提速 24.8×、23.5×、26.4×，即约 25 倍）。精度方面，DAVIS 上 ADE 降低 27%（1.227 m 降至 0.893 m）、FDE 降低 19%（2.108 m 降至 1.716 m），HOT3D 上 FDE 降低 8%（0.217 m 降至 0.200 m）；但在 WorldTrack 上 FDE 上升 15%（0.261 m 升至 0.300 m），且三数据集上的 PWT 指标均低于 AR 7%–12%。

#### 3. 下游机器人操作、自动驾驶与全栈推理延迟

- MolmoSpaces 仿真操作（Cosmos-Predict2.5 衍生 WAM）：将 WAM 原生 Cosmos-Reason 文本编码器替换为冻结 4B VLM 的 36 层隐藏状态线性投影（每 60 步、即 3 个 20 步动作块同步更新 1 次规划，全 3,915 个评测回合），VFlash 将平均成功率从原生基线 62.6% 提升至 70.2%，高出同期公开榜首 PrimeR0（60.3%）9.9 个百分点（亦高于 WALL-OSS-0.5 的 53.8%、Cosmos3-Nano-Policy 的 53.0% 与 π0.5 DROID 的 34.5%）。分任务看，长程复合任务增益最大：Pick & Place 由 55.7% 升至 67.3%（+11.6 个百分点），Close 由 64.2% 升至 77.0%（+12.8 个百分点），Open 由 49.3% 升至 52.8%，Pick 由 81.1% 升至 83.6%。消融实验（Table 7）显示：同为该 4B VLM 与 2D+3D 规划，改用 AR 解码器使成功率跌回 61.0%，仅保留图像隐藏状态（Q+S+I）为 63.7%，3D-only 规划为 69.3%，联合 2D+3D 规划最优（70.2%）。
- LIBERO 抗扰动操作基准（StarVLA PIv3 流匹配动作头）：以 634M 参数的 36 层 PIv3 动作头（每次 8 步动作块前生成子任务与 10 点 2D+3D 轨迹）对比冻结 Qwen3-VL-4B 基线，VFlash 在标准 LIBERO（2,000 回合）仅微增 0.8 个百分点（93.4% → 94.2%），在 LIBERO-Plus（10,030 实例）提升 1.9 个百分点（60.7% → 62.6%），而在强泛化扰动基准 LIBERO-PRO（8,000 回合）提升达 6.8 个百分点（40.2% → 47.0%，其中 Spatial/Object/Goal 维度分别高出基线 11.1/9.4/6.9 个百分点，且较仅提供子任务的无原语消融组 45.3% 再高 1.7 个百分点）。
- 自动驾驶（NAVSIM 与 Waymo WOD-E2E）：冻结规划 VLM 分别生成 8 点（NAVSIM，2 Hz，36 token）与 20 点（Waymo，4 Hz，84 token）2D+3D 驾驶轨迹，驱动 ReCogDrive 衍生扩散变换器（5 步 DDIM）及 DiffGRPO 强化学习微调。NAVSIM 上由 SFT 的 87.1 PDMS 升至 RL 的 90.7 PDMS（追平 Qwen-Drive-1.0-RL 的 90.7）；Waymo 上由 SFT 的 7.79 RFS 升至 RL 的 7.86 RFS（接近 Qwen-Drive-1.0-RL 的 7.91，ADE3s/ADE5s 为 1.22/2.70 m）。
- 三平台 TensorRT-Edge-LLM 延迟拆分（FP16 引擎、batch size=1，含视觉预处理、ViT、Prefill、解码与下游动作头）：
  1. MolmoSpaces 机器人流水线：在 Jetson AGX Thor 上端到端总延迟由 AR 的 3,552.7 ms 降至 703.3 ms（降幅 80.2%，整体提速 5.1×），其中解码子阶段由 3,107.6 ms 降至 258.2 ms（提速 12.0×，占原 AR 总耗时 87.5%）；在 DGX Spark 上总延迟由 3,356.5 ms 降至 649.9 ms（降幅 80.6%，提速 5.2×），解码由 2,950.9 ms 降至 244.3 ms（提速 12.1×）；在 H100 上总延迟由 516.1 ms 降至 142.3 ms（提速 3.6×），解码由 411.8 ms 降至 38.0 ms（提速 10.8×）。
  2. NAVSIM 与 Waymo 自动驾驶流水线：在 NAVSIM 上，Thor 端到端由 1,842.5 ms 降至 534.4 ms（提速 3.4×，解码由 1,380.0 ms 降至 71.9 ms 提速 19.2×），Spark 由 1,893.1 ms 降至 529.3 ms（提速 3.6×，解码 1,428.2 → 64.4 ms 提速 22.2×），H100 由 302.6 ms 降至 115.5 ms（提速 2.6×）；在输出长达 84 token 的 Waymo 上，Thor 端到端由 3,949.7 ms 降至 774.0 ms（提速 5.1×，解码由 3,254.0 ms 降至 78.3 ms 提速 41.6×），Spark 由 4,020.8 ms 降至 700.3 ms（提速 5.7×，解码由 3,390.0 ms 降至 69.5 ms 提速 48.8×），H100 由 617.3 ms 降至 136.6 ms（提速 4.5×），显著快于同平台实测的 Qwen-Drive-1.0（Thor 1,381.3 ms、Spark 1,249.2 ms、H100 180.3 ms）及论文口径的 Fast-dDrive（H100 665.0 ms）。从 36 token 增至 84 token 时，Thor 上的解码总耗时仅从 71.9 ms 微增至 78.3 ms，体现并行原语随轨迹密度增长近乎恒定的延迟特性。

### 横向对比

| 架构 / 解码方案 | 视觉规划生成机制 | 验证与接受规则 | 实测解码与端到端延迟（batch=1） | 空间精度与下游控制表现 |
| --- | --- | --- | --- | --- |
| Baseline (AR) 4B VLM | 逐 token 串行生成全部文本与坐标 | 无草稿，每 token 跑 1 次 4B 前向（Thor 35–39 ms/token） | Thor MolmoSpaces 总计 3,552.7 ms（解码 3,107.6 ms）；Waymo 总计 3,949.7 ms | 2D+3D 联合规划时 3D ADE 反较 3D-only 恶化 15%–51%；MolmoSpaces WAM 成功率 61.0% |
| DFlash 投机扩散解码 | 5 层块扩散草稿器每轮预测 16 个 token | 必须与 AR target 逐 token 严格一致；轨迹段仅提交 2.2 token/轮 | Thor MolmoSpaces 总计 1,828.4 ms（解码 1,383.3 ms）；Waymo 总计 3,127.3 ms | 分布严格对齐 AR target，无法修正 AR 在多坐标联合输出中的序列漂移 |
| Qwen-Drive-1.0 (4B) | Qwen3.5-4B 串行生成文本推理 + 1.04B 流匹配规划头 | 自回归推理模式（贪心解码） | Thor Waymo 总计 1,381.3 ms（解码 749.7 ms）；H100 180.3 ms | NAVSIM RL 90.7 PDMS，Waymo RL 7.91 RFS（代表纯文本推理型驾驶 VLM 上限） |
| VFlash (FPD，本工作) | 文本用 16-token 块；原语经 Tool Call 声明长度后由 537M 草稿器单次前向并行生成 | 跳过逐 token 目标一致核对，通过结构化几何校验直接接受（边界框叠置信度 guard 回退）+ 1 次缓存/特征前向 | Thor MolmoSpaces 总计 703.3 ms（解码 258.2 ms，12.0×）；Waymo 总计 774.0 ms（解码 78.3 ms，41.6×）；H100 136.6 ms | 3D 轨迹 ADE 降 18%–61%，MolmoSpaces WAM 成功率升至 70.2%，NAVSIM 90.7 PDMS，Waymo 7.86 RFS |

### 核心观点

- ==观点==：本工作台推断，VFlash 打破具身 VLM 视觉规划延迟与精度天花板的核心原因，在于利用几何原语的先验结构用确定性格式与空间校验取代了与自回归目标的逐 token 一致性核对（类似 Jev 等 System-1 模型将连续决策转为确定性类型化输出的工程范式），使 537M 非因果草稿器能够脱离 AR 的序列漂移直接拟合标注真值，但当前 12–49 倍解码加速仍建立在预置 Tool-Call 边界长度与专用坐标词表之上，在开放长文本混合多目标检测（需回退 AR）以及真实物理机器人接触控制与实车闭环场景中的稳健性仍有待开源代码释放与跨本体真机测试验证。

---

## 原文摘录与一手信源存证

> 为什么重要 ： 机器人抓取物体、汽车规划行驶路线，都需要随着环境变化不断更新计划。视觉语言模型逐个生成坐标，会让更细致的规划伴随更长的等待。VFlash 压缩了感知与行动之间的这段计算时间，也回应了 Jim Fan 强调的方向：自主机器需要在自己的芯片上完成思考，让视觉能力跟上行动的节奏。
> — 原文摘录，文字段落 1；证据 `digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0-excerpt-1@1`

> 快速跟上 ： VFlash 利用的是几何输出已有的结构。Jim Fan 举例，在相应编码方式下，一个边界框占 6 个 token，一条包含 10 个路径点的机械臂轨迹占 54 个，输出格式可以提前确定。VFlash 先按任务指定长度和坐标布局，再让一个轻量模型一次并行预测完整结构。轨迹需要多少个点可以变化，确定结构后就能整体生成。
> — 原文摘录，文字段落 2；证据 `digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0-excerpt-2@1`

一手材料：

- VFlash: Fast, Accurate Visual Planning via Flash Primitive Decoding · Yu-Cheng Chou, Shihao Wang, Jin Huang, Linxi "Jim" Fan, Jan Kautz, Zhiding Yu et al. / NVIDIA, Johns Hopkins University, HKPolyU, Purdue, HKU · [原站](https://research.nvidia.com/labs/lpr/vflash/) · [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：NVIDIA LPR Lab](../entities/labs/NVIDIA%20LPR%20Lab.md) / [主体档案：NVlabs](../entities/labs/NVlabs.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1E-b3yha4VNic3TjQprqkAr_OKWb7Rzdu/view?usp=drivesdk)
  材料版本 `digest-material-4850e501621a8d3c5d234dacad88a714335f51f887decb795af7616286387b95@1`；获取方式 `http_pdf_download`。
  > Figure 1: VFlash is a generalist decoding framework for fast, accurate visual planning across Physical AI tasks such as robotics and autonomous driving. — PDF p.1
  > Models for physical AI tasks, such as robotics and autonomous driving, need not reason solely in language. They can use visual plans—points, bounding boxes, and trajectories—to represent spatial goals and anticipate motion. — PDF p.1

归属与范围：完成一手信源追溯与深度分诊：获取 NVIDIA LPR / GEAR 实验室发布的《VFlash: Fast, Accurate Visual Planning via Flash Primitive Decoding》28页完整技术报告 PDF 与官方项目页，核查 NVlabs/Eagle GitHub 仓库开源状态；围绕用户关于“12倍视觉规划解码加速机制及与 VLA/VLM 对比”的提问完成逐页逐表拆解（明确 12x 解码加速 vs 5.1x 全流水线加速口径、对比 Qwen-Drive-1.0 与 Fast-dDrive 的端到端优势、以及免逐 token 验证整块接受+边界/位置对齐+537M 双向草稿器直接拟合真实几何标注超越 AR 底座 42.6% 的四大机制）；登记 NVIDIA GEAR Lab、NVIDIA LPR Lab、NVlabs、Jim Fan、Yu-Cheng Chou、Zhiding Yu 6 个发布主体入口并完成向上分组。

来源缺口：

- `unavailable`：论文与项目页指向的 GitHub 代码入口（https://github.com/NVlabs/Eagle/tree/main/Embodied）经核查目前仅包含前序工作 LocateAnything（ECCV 2026）及 nvidia/LocateAnything-3B 权重，VFlash 的 4B 具身底座权重、537M 扩散草稿器（Drafter）权重、训练配方脚本以及定制修改的 TensorRT-Edge-LLM 0.9.0/0.10.1 C++ 运行时插件尚未正式上传开源。 [线索](https://github.com/NVlabs/Eagle/tree/main/Embodied)
- `pending_verification`：VFlash 报告的 12–49 倍加速仅针对 VLM 解码子阶段（计入 ViT、Prefill 与下游动作头后模型流水线整体提速为 2.6–5.7 倍，且评测中声明长度的 Tool-Call JSON 为预置提供、不含相机 I/O 与反 token 化耗时）；同时其 1 cm 空间量化网格（\[-5,5\]×\[-5,5\]×\[0,10\] m 内 1,001 个 bin）下的下游控制实验（MolmoSpaces、LIBERO-PRO、NAVSIM、Waymo）均在仿真器或离线数据集上完成，在真实物理机器人接触密集型任务与实车闭环控制中的鲁棒性有待跨本体真机独立验证。

[返回赛道总览](../赛道总览.md#digest-eb02a2476c3b0673) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
