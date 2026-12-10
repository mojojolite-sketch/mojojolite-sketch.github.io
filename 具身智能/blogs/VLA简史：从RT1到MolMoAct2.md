---
title: "VLA简史：从RT1到MolMoAct2"
type: blog_digest
sector: "具身智能"
source: "human five（穿透 RT-1 / RT-2 / RT-X / Octo / OpenVLA / π0 / SmolVLA / MolmoAct2 八篇 arXiv 论文）"
published_at: "2026-11-02"
raw_sha256: "337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc"
material_version: "digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc@1"
origin_url: "https://arxiv.org/abs/2212.06817"
trigger_source: "human five"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9794
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "RT-1 至 MolmoAct2 VLA 演进架构", "entity": "Google DeepMind / Physical Intelligence / Ai2", "mechanism": "从256-Bin离散自回归(RT-1/RT-2/OpenVLA)转向VLM底座外挂Flow Matching连续Action Chunk专家(π0、SmolVLA及MolmoAct2逐层KV条件+自适应深度token)", "metric_or_tradeoff": "MolmoAct2在LIBERO达97.2%(Think 98.1%)、chunk均摊55.79 Hz，但存在块内开环盲区与跨未知本体需微调限制", "source_url": "https://arxiv.org/abs/2212.06817"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "SmolVLA 异步推理与 MolmoAct2 CUDA Graph 加速", "entity": "SmolVLA / Allen Institute for AI (Ai2)", "mechanism": "SmolVLA裁剪SmolVLM2至450M(每图64视觉token)并引入AsyncInfer解耦感知与动作；MolmoAct2以CUDA Graph加速Flow Matching专家吞吐", "metric_or_tradeoff": "SmolVLA训练快40%、显存省6倍、SO100达78.3%；AsyncInfer与30步开环chunk均摊均引入旧观测滞后", "source_url": "https://arxiv.org/abs/2212.06817"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "LIBERO 843步动作离散化消融与跨本体基准", "entity": "human five / Allen Institute for AI (Ai2)", "mechanism": "在843步LIBERO轨迹消融16-256 Bins下Full Range与1%-99% Clipped Range动作离散化误差，并对照SimplerEnv与SO100真机评估", "metric_or_tradeoff": "256 Bins下Full Range单步RMSE比1%-99%截断低5.5倍，但离线单步误差更小不代表长程偏差更小", "source_url": "https://arxiv.org/abs/2212.06817"}]
---

<a id="digest-337c806104419757"></a>
# VLA简史：从RT1到MolMoAct2

2026-11-02 · human five（穿透 RT-1 / RT-2 / RT-X / Octo / OpenVLA / π0 / SmolVLA / MolmoAct2 八篇 arXiv 论文） · 有来源缺口

[本地原件归档](../../../raw/337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc) · 固定材料版本 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc@1` · [一手原站](https://arxiv.org/abs/2212.06817)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==视觉-语言-动作模型（VLA，RT-1 至 MolmoAct2）是什么（核心定义）==：将互联网尺度预训练的视觉-语言理解能力直接接入机器人底层闭环控制的多模态策略范式，技术机制从早期在单一 Transformer 内将 6-DoF 末端动作离散化为 256 个分桶词元（RT-1 / RT-2 / OpenVLA），演进为以视觉-语言模型作语义与空间骨干、外挂扩散或流匹配（Flow Matching）连续动作专家生成多步动作块（Octo / π0 / SmolVLA / MolmoAct2），并通过逐层 KV 条件注入与自适应深度缓存解决高频率灵巧操控与推理延迟矛盾。
- 背景与归属：八篇一手 arXiv 论文跨越三类研发阵营——Google 系团队（[RT-1: Robotics Transformer for Real-World Control at Scale](https://arxiv.org/abs/2212.06817) 由 Robotics at Google、Everyday Robots 与 Google Research Brain Team 联合署名，作者按字母序包括 Anthony Brohan、Noah Brown、Justice Carbajal、Yevgen Chebotar、Joseph Dabis、Chelsea Finn、Keerthana Gopalakrishnan、Karol Hausman、Alex Herzog、Jasmine Hsu、Julian Ibarz、Brian Ichter、Alex Irpan、Tomas Jackson、Sally Jesmonth、Ryan Julian、Dmitry Kalashnikov、Yuheng Kuang、Isabel Leal、Kuang-Huei Lee、Sergey Levine、Yao Lu、Utsav Malla、Deeksha Manjunath、Igor Mordatch、Ofir Nachum、Carolina Parada、Jodilyn Peralta、Emily Perez、Karl Pertsch、Jornell Quiambao、Kanishka Rao、Michael Ryoo、Grecia Salazar、Pannag Sanketi、Kevin Sayed、Jaspiar Singh、Sumedh Sontakke、Austin Stone、Huong Tran、Vincent Vanhoucke、Steve Vega、Quan Vuong、Fei Xia、Ted Xiao、Sichun Xu、Tianhe Yu、Brianna Zitkovich；[RT-2](https://arxiv.org/abs/2307.15818) 归属 Google DeepMind；[Open X-Embodiment / RT-X](https://arxiv.org/abs/2310.08864) 由 21 家机构联合协作）；学研开源联盟（UC Berkeley、Stanford、CMU 与 Google DeepMind 联合推出 [Octo](https://arxiv.org/abs/2405.12213)；Stanford、UC Berkeley、TRI、Google DeepMind、Physical Intelligence 与 MIT 联合推出 [OpenVLA](https://arxiv.org/abs/2406.09246)）；以及商业与开源 AI 独立团队（Chelsea Finn、Sergey Levine、Karol Hausman、Brian Ichter 等联合创立的 Physical Intelligence 发布 [π0](https://arxiv.org/abs/2410.24164)；Hugging Face 与 Sorbonne University / valeo.ai / ENS Paris-Saclay 发布 [SmolVLA](https://arxiv.org/abs/2506.01844)；Allen Institute for AI (Ai2) 联合华盛顿大学等发布 [MolmoAct2](https://arxiv.org/abs/2605.02881)）。
- 核心实证与边界：在实机与仿真基准上，RT-1（35M）在 744 项技能上实现 97% 已见任务成功率与 76% 未见指令泛化率，但受限于模仿学习分布且仅覆盖单机刚性抓取；RT-2-PaLI-X-55B 将未见泛化均值提升至 62%、涌现语义任务提升至 60%（约为 RT-1 17% 的 3×），但 55B 参数需依赖云端多 TPU 服务以 1–3 Hz 运行且不开放权重；RT-X（OXE 汇集 22 本体、60 数据集、1M+ 轨迹）在 3,600 次试验中验证跨本体正迁移，但仅粗对齐单相机与 7-DoF 末端动作，未提供正负迁移判定准则；Octo（27M/93M，800k 轨迹）首次以扩散动作头实现观测与动作空间灵活微调，但在 OXE 中仅 27% 轨迹含腕部相机、56% 含语言标注，导致多相机与语言条件控制弱于目标图像条件；OpenVLA（7B，970k 轨迹）在 29 项真机任务上平均成功率领先 RT-2-X（55B）16.5%（BridgeV2 70.6% vs 50.6%，Google Robot 85.0% vs 78.3%），但单帧输入、无本体感知与无动作块限制了 50 Hz 双臂灵巧作业；π0（3.3B，903M 专属时间步 + 9.1% OXE/Bridge/DROID）以流匹配 50 步动作块实现 73 ms 本地 / 86 ms 离板推理，完成衣物折叠与桌面清理等 5–20 分钟长程任务，但核心预训练数据未开源；SmolVLA（0.45B）仅凭 481 个社区数据集（22.9K 条轨迹、10.6M 帧）与异步推理栈在 LIBERO 达 87.3%、SO100 真机均值达 78.3%，但预训练仅基于 SO-100 单一低成本平台；MolmoAct2（4B Molmo2-ER + 621M 专家）全量开源权重与 720 小时 BimanualYAM 等数据，在 LIBERO 达 97.2%（MolmoAct2-Think 达 98.1%）、真实 DROID 零样本达 87.1%（高于 π0.5-DROID 的 45.2%），但 55.79 Hz 为单卡 H100 上 10 步动作块摊销吞吐且缺乏块间连续性约束，零样本部署仍限定于 YAM、SO-100/101 与 DROID 三类本体。
> 口径与利益披露：八篇论文涵盖闭源科技巨头团队（Google DeepMind 对 RT-2/RT-2-X 仅提供受限 API 访问）、商业机器人初创公司（Physical Intelligence 的 π0 未公开其 10,000 小时核心双臂数据集及完整训练管线）以及全栈开源阵营（OpenVLA 获 Toyota Research Institute、Stanford CRFM、Volkswagen、ONR/NSF/DARPA 资助并调用 Google DeepMind 的 RT-2-X alpha API 评测；SmolVLA 获 Hugging Face 与法国 GENCI/IDRIS 算力 2025-[A0181016235] 及 PostGenAI@Paris ANR-23-IACL-0007 资助；MolmoAct2 由非营利机构 Ai2 借助 Cirrascale 集群及 A*STAR 资助完成）。各论文评测环境、动作频率口径与微调设定存在显著差异（如单步闭环 vs 动作块开环执行、各论文复现 π0 在 LIBERO 上的 86.0% 与 94.2% 口径差异），下文数据均严格按原论文实验口径标注。

<!-- primary-visual-gallery:begin -->
![原论文 p.5 · Figure 2: (a) Robot classroom where we collect data at scale; (b) a real office kitch…](assets/auto_pdf_337c8061_fig2.webp)
![原论文 p.6 · Figure 3: The architecture diagram of RT-1. The instruction is transformed into a USE…](assets/auto_pdf_337c8061_fig3.webp)
![原论文 p.9 · Figure 4: Evaluation scenarios for distractors (first row), from left to right: easy…](assets/auto_pdf_337c8061_fig4.webp)
![原论文 p.11 · Figure 5: Example evaluation trajectories for RT-1 across various instructions.](assets/auto_pdf_337c8061_fig5.webp)
![原论文 p.13 · Figure 6: In Table 5, RT-1 is trained with data from two robotics platforms and lear…](assets/auto_pdf_337c8061_fig6.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 架构起点与词表统一：从专有编码器到端到端 VLA（RT-1 → RT-2 → RT-X）

- [RT-1: Robotics Transformer for Real-World Control at Scale](https://arxiv.org/abs/2212.06817) 确立了实时 Transformer-based 策略基线：在 Everyday Robots（EDR）移动操作臂（7-DoF 手臂 + 两指夹爪 + 3-DoF 移动底盘）上，以 6 帧历史图像（300×300 分辨率）经 ImageNet 预训练 EfficientNet-B3 与零初始化 FiLM 层（即 FiLM-EfficientNet / FiLM EfficientNet-B3，共 16M 参数，包含 26 层 MBConv 与 FiLM）融合 Universal Sentence Encoder（USE）文本嵌入，产出 81 个视觉-语言词元后由 TokenLearner 压缩为每帧 8 个词元（6 帧共 48 词元），再交由 8 层纯解码器 Transformer（19M 参数，总计 35M）输出 11 维均匀离散化至 256 个分桶的动作词元。为保证 >=3 Hz 实时控制并消除抖动，系统模型推理预算控制在 <100 ms，TokenLearner 与重叠窗口词元复用分别带来 2.4× 与 1.7× 推理加速，并在状态采集后设置 280 ms 固定等待缓冲以对齐全链路最大组件延迟。数据集在称为 Robot Classroom 的办公厨房模拟隔间用 13 台机器人历时 17 个月采集约 130k 轨迹，覆盖 744 项技能（含 Pick Object 130 项、Move Object Near Object 337 项、Place Object Upright 8 项、Knock Object Over 8 项、Open/Close Drawer 各 3 项、Place Object into Receptacle 84 项、Pick Object from Receptacle and Place on the Counter 162 项及长指令技能 9 项）。在 >3,000 次真机试验中，对比同数据重训的 Gato（Reed 等，37M 参数以匹配 RT-1 速度，原始 1.2B 版本真机推理需 1.9 s）、ResNet 架构 BC-Z（Jang 等）及放大版 BC-Z XL：RT-1 已见任务（>200 指令）成功率达 97%（BC-Z 72%、Gato 65%、BC-Z XL 56%，分别领先 25% 与 32%），未见任务 76%（Gato 52%、BC-Z XL 43%、BC-Z 19%，领先 24%），干扰物鲁棒性 83%（BC-Z 47%、Gato 43%、BC-Z XL 23%，领先 36%），背景泛化 59%（BC-Z 41%、Gato 35%、BC-Z XL 35%，领先 18%）；在真实办公厨房 L1/L2/L3 三级泛化中均值 70%（L1 88%、L2 75%、L3 50%，对比 BC-Z XL 55%/63%/75%/38%、BC-Z 45%/38%/50%/50%、Gato 30%/63%/25%/0%）。接入 SayCan（Ahn 等）规划框架后，Kitchen1 与 Kitchen2 两组长程厨房任务规划成功率均为 87%（原版 SayCan 73% 规划 / 47% 执行），SayCan-RT1 在 Kitchen1 与 Kitchen2 均保持 67% 执行成功率并可完成 50 步超长任务（SayCan w/ BC-Z 在 Kitchen1 53%、Kitchen2 跌至 13%，Gato 从 33% 跌至 0%）。异构数据吸纳测试显示：加入仿真物体数据（Real + Sim）使实机已见保持 90%（-2% vs Real Only 92%），仅仿真见过物体真实迁移从 23% 跃升至 87%（+64%），未见指令从 7% 升至 33%（+26%）；混入 Kuka IIWA 在 QT-Opt 强化学习中采集的 209k 散乱抓箱（Bin-picking）数据后，Classroom 评估微降 2%（90% vs EDR Only 92%），Bin-picking 评估从 EDR Only 22% 几乎翻倍至 39%（+17%，纯 Kuka 数据直接零样本迁移至 EDR 为 0%）。数据缩放消融（Table 7）表明：保持 100% 任务多样性而将数据量降至 51%、37%、22.5%（Table 7 简记 22%）时，已见任务从 97% 降至 71%/55%/59%，全部未见均值从 73% 降至 50%/46%/29%；而保留 97% 数据量但将任务数砍至 75% 时，已见跌至 86%、未见均值跌至 54%（未见任务 67%、干扰物 42%、背景 53%），证明任务多样性比纯数据规模更具决定性（先期领域研究包括 Ebert、Dasari、Lynch、Nair、Pinto、Raffin、Gupta、Huang、Jiang、Devin、Fox、Lenz、Viereck 等人探索的多任务与抓取表征）。
- [RT-2](https://arxiv.org/abs/2307.15818) 首次提出 Vision-Language-Action（VLA）范式：不新增独立动作网络权重，直接将 8 维离散动作字符串（terminate 与 6-DoF 末端位移/旋转、夹爪开合各 256 个桶）映射到 VLM 词表（PaLI-X 直接使用整数词元，PaLM-E 覆盖 256 个最低频词元），将机器人轨迹与互联网 VQA/图文数据按加权比例联合微调（co-fine-tuning），并在动作推理时约束解码词表仅采样合法动作词元。在约 6,000 次真机评测中，RT-2-PaLI-X-55B 与 RT-2-PaLM-E-12B 在已见任务保持 91% 与 93%（RT-1 为 92%），未见物体/背景/环境平均成功率双双达到 62%（RT-1 为 32%、MOO 35%、R3M 12%、VC-1 10%）；在符号理解、视觉数学/多语推理与人物识别三类涌现技能评测中，RT-2-PaLI-X-55B 平均达 60%（RT-2-PaLM-E-12B 40%、RT-1 17%、VC-1 11%），配合思维链（CoT）"Plan + Action"数据增强可执行多步语义推理（如选取石头充当锤子），在开源仿真 Language-Table（RT-2-PaLI-3B）达到 90±10%（LAVA 77±4%、RT-1 74±13%、BC-Zero 72±3%）。规模与策略消融（Table 6）显示 5B PaLI-X 从头训仅 9%、纯微调 42%、共微调 44%。代价是推理算力高企：55B 版本需部署于云端多 TPU 服务以 1–3 Hz 控制，5B 版本约 5 Hz，且物理动作范围仍受限于机器人训练集本身。
- [Open X-Embodiment / RT-X](https://arxiv.org/abs/2310.08864) 验证跨本体正迁移的条件边界：联合 21 家机构整合 34 个实验室的 60 个数据集构建 OXE（1M+ 真实轨迹、22 种机器人本体、527 项技能、160,266 个任务，统一 RLDS 格式），并选取 9 种机械臂数据训练 RT-1-X（35M）与 RT-2-X（5B/55B）。在 6 种机器人的 3,600 次评估中，RT-1-X 在小数据集域平均成功率比原方法高 50%（4/5 域胜出），但在 Bridge（WidowX）与 RT-1 等大数据域出现欠拟合（Bridge IRIS/RAIL 分别降至 27%/27%，低于单域 RT-1 的 40%/30%；Google Robot 6 技能从 92% 降至 73%）；唯有高容量 RT-2-X（55B）在大数据域维持优势（Bridge IRIS 50%、Google Robot 91%），并在 Google Robot 上执行仅存于 WidowX Bridge 数据中的跨本体涌现技能时达到 75.8% 成功率（仅为 55B RT-2 的 27.3% 的约 3×；剔除 Bridge 后跌至 42.8%）。Table II 消融还证明短历史帧与互联网预训练不可或缺：5B RT-2-X 保留 2 帧历史在涌现/泛化分别获 44.4% / 52%（无历史仅 14.5% / 30%），从头训则归零至 0% / 1%，不共训网页数据但保留历史为 48.7% / 47%（55B RT-2-X 全量泛化 61%）。

#### 2. 开源架构分岔：柔性微调接口 vs 融合视觉表征的自回归大模型（Octo → OpenVLA）

- [Octo](https://arxiv.org/abs/2405.12213) 放弃大参数量 VLM 骨干，转向"Transformer-first"轻量积木式策略：基于 OXE 精选 25 个数据集约 800k 条轨迹（淘汰无图像/非末端控制/低分辨率及重复样本，对高多样性数据集加倍采样），使用 t5-base（111M）编码语言或结合事后目标重标注（Hindsight Goal Relabeling）的图像目标，搭配浅层 CNN 图像块编码器（2 帧历史）与块级因果掩码 Transformer（Octo-Tiny 10M / Octo-Small 27M / Octo-Base 93M，ViT-B 级主体在 TPU v4-128 上 300k 步耗时 14 小时），末段通过只读 readout tokens 驱动轻量 DDPM 条件扩散动作头输出连续动作块。跨 4 家机构 9 个平台实测显示，93M Octo 零样本均值高出 RT-1-X（35M）29%，与 RT-2-X（55B）相近；目标图像条件比语言条件高 25%；在 6 个含新传感器（力矩传感 Berkeley Insertion 70%）、新动作空间（关节位置控制 Berkeley Pick-Up 60% / Berkeley Bimanual 80%）的微调域中（每域 ~100 条演示、单张 NVIDIA A5000 24 GB VRAM 微调 <5 小时），Octo 平均成功率达 72%（ResNet+Transformer 从头训 20%、VC-1 15%）。Table II 消融（Octo-Small 83%）表明：改用 11 集 RT-X 混合降至 60%、单机 Bridge 降至 43%；离散动作头仅 18%、MSE 连续头 35%；ResNet-50+Transformer 降至 70%。短板在于 OXE 数据中仅 27% 含腕部相机、56% 含语言标注，导致多视角融合与纯语言指令显著弱于目标图像。
- [OpenVLA](https://arxiv.org/abs/2406.09246) 重新走回 VLM 路线并首次跑通开源 7B VLA 全流程训练与消费级部署：采用 Prismatic-7B（600M 双路融合视觉编码器 SigLIP + DINOv2 + 2 层 MLP 投影 + Llama 2 7B），覆盖 Llama 词表最后 256 个词元作为动作分桶（改用训练集 1%–99% 分位数边界替代 min-max 以抑制异常值压缩粒度）。从 OXE 70+ 数据集（>2M 轨迹）中筛选出带第三人称相机与单臂末端控制的 970k 轨迹（训练末期 1/3 移除拟合不佳的 DROID 10% 权重子集），在 64× A100 上训练 27 个 epoch 共 14 天（21,500 A100-hours；输入分辨率经消融定为 224×224px 以避免 384×384px 的 3× 训练耗时，且全程解冻微调视觉编码器，学习率恒定 2e-5）。实测结果显示，OpenVLA 以 7B 参数在 29 项任务中绝对成功率超越 55B RT-2-X 达 16.5%（BridgeV2 170 次 rollout：70.6±3.2% vs RT-2-X 50.6±3.5%、Octo 20.0±2.6%、RT-1-X 18.5±2.7%；Google Robot 60 次 rollout：85.0±4.6% vs RT-2-X 78.3±5.4%、RT-1-X 33.3±6.1%、Octo 26.7±5.8%），仅在未共训互联网图文的纯语义泛化单项略逊于 RT-2-X；在 Franka-Tabletop（5 Hz，99 次 rollout）与 Franka-DROID（15 Hz，30 次 rollout）7 项微调任务（10–150 条演示）中，平均领先从头训练的 Diffusion Policy 20.4%（Tabletop 67.2±4.0% vs 48.5±4.9%、Octo 43.4±4.4%、OpenVLA scratch 43.4±4.6%；DROID 58.3±7.2% vs 35.0±8.0%、Octo 38.3±8.5%、OpenVLA scratch 21.7±6.6%）。参数高效微调对比（Table 1，33 次 rollout）显示：Full FT 7,188.1M 需 163.3 GB VRAM 获 69.7±7.2%，Last layer only（465.1M / 51.4 GB）仅 30.3±6.1%，Frozen vision（6,760.4M / 156.2 GB）仅 47.0±6.9%，Sandwich（914.2M / 64.0 GB）达 62.1±7.9%，而 LoRA rank=32 仅训 1.4% 参数（97.6M / 59.7 GB）即达 68.2±7.5%（rank=64 为 195.2M / 60.5 GB / 68.2±7.8%），单张 A100 10–15 小时完成（算力降 8×）；推理端（Table 2，80 次 rollout）bfloat16 占 16.8 GB（RTX 4090 上约 6 Hz）获 71.3±4.8% 成功率，int4 量化压至 7.0 GB 显存（A5000 可达 3 Hz）保持 71.9±4.7%，而 int8 占 10.2 GB 但因量化算子拖慢在 A5000 跌至 1.2 Hz 并引发系统动力学失配，成功率降至 58.1±5.1%。

#### 3. 连续流匹配动作块与双专家分流（π0）

- [π0](https://arxiv.org/abs/2410.24164) 针对离散自回归模型无法输出高频连续动作块的痛点，提出基于 PaliGemma（3B）+ 独立初始化 300M 参数动作专家（Action Expert，宽度 1024、MLP 4096）的 3.3B 混合专家型 Transformer 架构：同一网络内图像与文本词元走 PaliGemma 权重，机器人本体状态 qt 与带流匹配时间步 τ 的加噪 50 步未来动作块（H=50）走动作专家权重，注意力采用三段式块因果掩码（[图像, 语言] → [qt] → [噪声动作块]），从而缓存前缀 KV 并仅用 10 步欧拉积分（步长 δ=0.1，时间步 τ 从截断 Beta 分布 s=0.999 采样以偏重高噪声区间）生成连续动作。在 RTX 4090 上三视角推理总耗时仅 73 ms（图像编码 14 ms + 观测前向 32 ms + 10 步流匹配 27 ms；离板 Wi-Fi 加 13 ms 网络延迟合计 86 ms），在 20 Hz UR5e/Franka 上每 0.8 s（执行 16 步）推理一次，在 50 Hz 平台每 0.5 s（执行 25 步）推理一次（弃用时序集成改用动作块开环执行以避免伤害灵巧度）。预训练混合 9.1% 开源数据（OXE Magic Soup / Bridge v2 / DROID）与自采 903M 时间步灵巧操控数据（含 106M 单臂与 797M 双臂，覆盖 7 种本体、68 项广义任务约 10,000 小时，统一填充至 18 维动作空间并按 n^0.43 加权平衡）。实测表明：在直出提示词的 5 项基准上（叠衬衫、桌清易/难、装杂货、烤面包出炉），π0（700k 步）与算力对齐版（160k 步）乃至非 VLM 基线 π0-small（470M）全面超越同训练集上重训的 OpenVLA（160k 步）与 Octo（320k 步）；在 5 项全新灵巧技能微调（1/5/10 小时数据）中，预训练 π0 较从头训版本最高提升 2× 且显著压过 ACT 与 Diffusion Policy；配合高阶 VLM 规划器（π0-HL）或 5–100+ 小时后训练，在 10 次试验评测中对皱褶衣物折叠、烘衣机取衣、桌面清理、纸箱折叠组装、装盒鸡蛋（6 枚）及外卖盒打包等长程（5–20 分钟）任务全部取得 >50% 最高分。

#### 4. 轻量社区生态与异步控制解耦（SmolVLA）

- [SmolVLA](https://arxiv.org/abs/2506.01844) 验证了小参数（0.45B）模型借助层剪枝与社区数据对标大模型的工程路径：基于 SmolVLM-2（SigLIP + SmolLM2），关闭图像切片仅保留全局图并经 pixel shuffle 将单帧压缩至 64 个视觉词元，直接裁去后半 LLM 层仅取前 N=L/2=16 层特征，再将其连接至宽度缩减为 0.75×d 的 100M 参数流匹配动作专家（H=50，10 步推理，交叉注意力 CA 与因果自注意力 SA 交替堆叠）。预训练阶段冻结 VLM 仅训练动作专家（4 卡共约 30k GPU-hours），完全采用 Hugging Face 上筛选的 481 个开源社区数据集（22.9K 条轨迹、10.6M 帧，注：论文 Table 1 图注误写作 "~10M episodes"，正表与正文 5.1 节均明确为 22.9K episodes / 10.6M frames），并用 Qwen2.5-VL-3B-Instruct 自动重写"lerobot_test"等无效指令及手动统一相机命名至 OBS_IMAGE_1/2/3。为消除传统同步块执行的空闲等待，SmolVLA 设计了跨模型复用的异步推理栈（Async Inference）：控制周期 Δt=33 ms（30 FPS）下，当本地队列剩余比例 |At|/n < g（实操取 g=0.7）且关节空间相似度过滤器判定非重复帧时，非阻塞向远程 PolicyServer 请求新块并做重叠聚合。LIBERO 40 任务（1,693 轨迹）实测：SmolVLA-0.45B（未做机器人数据预训练）达 87.3% 平均成功率（Spatial 90%、Object 96%、Goal 92%、Long 71%），SmolVLA-0.24B 达 82.75%，SmolVLA-2.25B 达 88.75%，同口径优于 π0-3.3B（86.0%）、π0-PaliGemma-3B（71.8%）、OpenVLA-7B（76.5%）、Octo-0.09B（75.1%）与 Diffusion Policy（72.4%）；Meta-World 50 任务（2,500 轨迹）达 57.3%（0.24B 为 56.95%、2.25B 为 68.24%，高于 π0 3.5B 的 47.9%、TinyVLA 31.6% 与 Diffusion Policy 10.5%），训练速度比 π0 快约 40% 且显存占用少 6×。LIBERO 消融（Table 6–13）确立关键机制：交错 CA+SA（85.5%）优于纯 CA（79.0%，Long 仅 54%）和纯 SA（74.5%）；因果掩码（74.5%）优于双向掩码（67.5%）；截取前 N=16 层（78.5%）接近 N=32（80.3%）且优于隔层跳过（75.5%）与更小 VLM-256M（75.8%）；流匹配目标（80.25%）优于 L1 回归（75.25%）；将本体状态喂入 VLM 前缀（80.3%）优于直接喂入动作专家后缀（73.3%）；动作块大小 n=10 达 84.0%、n=50 达 80.3%（n=1 跌至 50.0%）；每执行 10 步更新观测（82.8%）高于每 30 步（70.8%）与每 50 步全块开环（51.8%）。SO-100 真机 3 任务多任务微调均值达 78.3%（优于 π0 的 61.7% 与 ACT 的 48.3%，且社区预训练本身贡献了从 51.7% 跃升至 78.3% 的增益），SO-101 乐高抓放达 90% ID / 50% OOD；异步模式（73.3%）与同步模式（78.3%）成功率相近，但单次完成时间从 13.75 s 降至 9.70 s（提速约 30%），60 秒内完成数从 9 个翻倍至 19 个。

#### 5. 具身推理骨干、逐层 KV 注入与自适应深度思考（MolmoAct2）

- [MolmoAct2](https://arxiv.org/abs/2605.02881) 在骨干专精化、全透明开源数据、网络接口与空间推理延迟四方面同步推进：
  - 骨干与全开源数据管线：以 Molmo2-4B（SigLIP2 ViT 380M + V/L Connector 57M + LLM 4.0B，36 层，合计 4.44B）为基底，使用 3.3M 样本具身推理语料经两阶段"先专精后联合排练"（Stage 1 20K 步混合 8% Tulu-3，Stage 2 1.5K 步以 p=0.5 平衡一般多模态与具身任务，总多模态语料 12.5M 且序列拉长至 16,384）得到 Molmo2-ER，在 13 项具身推理基准取得 63.8% 均值（较 Molmo2 46.8% 提升 17 个百分点，领先 Gemini Robotics-ER 1.5 Thinking 61.3%、GPT-5 57.9% 与 Qwen3-VL-8B 61.0%）。机器人数据全部开源：双臂硬件总成本 <\$6,000 USD 的 MolmoAct2-BimanualYAM（34.5k 轨迹、>720 小时、28+ 任务，Cortex AI 协作质控）、四阶段 TOPReward 门控筛选 1,222 个 LeRobot 集得到的 MolmoAct2-SO100/101（38,059 轨迹、19.8M 帧、~184 小时）与去静止帧的 MolmoAct2-DROID（74,604 轨迹、17,758,044 帧），并经 Qwen3.5-27B 重标注使独特指令比例从 22%（71,121 条）翻倍至 46%（146,485 条；对比 BC-Z 39,350 条轨迹仅 104 条独特指令即 0.26%）。同时开源基于 100 万条 5 本体轨迹（YAM/SO100/DROID 各 30%、Fractal/BC-Z/Bridge 各 3.33%，统一填充至 32 维、1–99 分位数归一化）训练的 2048 词表 MolmoAct2-FAST Tokenizer。
  - 三阶段训练与逐层 KV 接口：Stage 1 预训练（64× H100 训 200K 步约 5,760 GPU-hours，90% 机器人离散动作 + 10% 多模态数据）统一用 FAST 词元对齐；Stage 2 后训练（64× H100 训 100K 步约 2,304 GPU-hours）挂载同深度 36 层、621M 参数 DiT 流匹配动作专家（hidden dim 768），通过独立线性适配器（PK/PV）在每层跨注意力读取 VLM 对应层 KV 状态（LIBERO 均值 95.9% 优于 per-head KV 的 94.8% 与顶层隐状态条件的 94.0%），配合 K=4 多时间步采样与知识隔离；Stage 3 本体微调取消知识隔离并将 K 增至 8（LIBERO 从 K=1 的 94.15% 升至 95.90%），纯动作专家微调仅 93.05%、LoRA 96.25% 而全量协同微调达 97.20%。
  - 自适应深度推理（MolmoAct2-Think）与实证：将 Depth Anything V2 深度图经 VQ-VAE 量化为 10×10 网格（100 个位置，128 码本）作为推理前缀，相邻帧对比 32×32 RGB 块余弦相似度，仅当 <0.996 时自回归重预测变化栅格并从缓存回放静态区域，配合 10% 深度词元噪声注入与每层门控。实证显示：零样本仿真 MolmoSpaces 均分 37.7%（π0.5-DROID 34.5%、π0-DROID 23.2%）、MolmoBot 均分 20.6%（π0.5-DROID 10.0%、LAP-VLA 4.8%）；真机随机相机零样本评测中，MolmoAct2-DROID 达 87.1%（领先 MolmoBot 48.4% 达 38.7%、π0.5-DROID 45.2%），MolmoAct2-SO100/101 达 56.7%（领先 π0-SO100/101 45.3% 达 11.4%、SmolVLA 2.3%）；微调后 LIBERO 达 97.2%（Spatial 97.8%、Object 100.0%、Goal 97.8%、Long 93.2%），MolmoAct2-Think 达 98.1%（98.8% / 99.8% / 98.5% / 95.4%），超越 GR00T N1.7（97.0%）、π0.5（96.9%）、NORA-1.5（94.5%）、π0（94.2%）、MolmoAct-7B-D（86.6%）、ThinkAct（84.4%）、CoT-VLA（83.9%）、SpatialVLA（78.1%）与 OpenVLA（76.5%）；RoboEval 达 44.3%（领先 π0.5 3.8%），8 项真机 Bimanual YAM 任务平均 50.1%（高出亚军 OpenVLA-OFT 15%），4 类 OOD 扰动均分 50.69%（领先 OpenVLA-OFT 39.89% 达 +10.80%，其中空间位置扰动最低为 26.25%）。开启中间态缓存与 CUDA Graph 后，单 H100 上 10 步块生成摊销吞吐 MolmoAct2 从 23.02 Hz 提至 55.79 Hz（离散路径 14.17 Hz），MolmoAct2-Think 从 8.04 Hz 提至 12.71 Hz（离散路径 6.82 Hz）。

### 横向对比

| 模型 | 骨干与动作头机制 | 总参数量 | 训练数据规模与核心构成 | 动作表示与控制频率口径 | 开源边界与核心实测定位 |
| --- | --- | --- | --- | --- | --- |
| RT-1 | EfficientNet-B3 + FiLM + TokenLearner + 8 层 Transformer | 35M | ~130k 轨迹（13 机 17 个月，744 技能） | 256 桶离散 11 维，3 Hz 单步闭环（<100 ms / 280 ms 缓冲） | 代码开源；已见 97%、未见 76%、跨任务多样性消融奠基 |
| RT-2 | PaLI-X (5B/55B) / PaLM-E (12B) 文本词表共微调 | 5B–55B | Web VQA/图文 + RT-1 130k 机器人轨迹 | 256 桶离散文本词元，云端 TPU 1–5 Hz | 闭源权重与数据；未见泛化 62%、涌现技能 60%（3× RT-1） |
| RT-X | RT-1-X / RT-2-X 跨本体联合训练 | 35M / 55B | OXE 60 数据集（9 臂训练、22 本体归档 1M+ 轨迹） | 256 桶离散 7-DoF 末端，3–10 Hz | OXE 数据集与 RT-1-X 权重开源；RT-2-X 跨本体涌现 75.8% |
| Octo | t5-base + 浅层 CNN + 块因果 Transformer + 扩散头 | 27M / 93M | OXE 精选 25 数据集 800k 轨迹 | 连续扩散动作块（2 帧历史），单 A5000 <5h 微调 | 全开源；零样本超 RT-1-X 29%，跨传感器/动作空间微调均值 72% |
| OpenVLA | SigLIP+DINOv2 + Llama 2 7B（覆盖最后 256 词元） | 7B | OXE 精选单臂第三视角 970k 轨迹 | 256 桶分位数离散，单帧输入 6 Hz（4090 bf16） | 全开源（LoRA/int4 7.0 GB）；29 任务超 RT-2-X 16.5% |
| π0 | PaliGemma 3B + 300M 流匹配专家（块因果 MoE） | 3.3B | 10,000h（903M 自采时间步 + 9.1% OXE/Bridge/DROID） | H=50 连续流匹配（10 步欧拉），4090 耗时 73 ms，20–50 Hz 开环块 | 权重部分开放，核心 903M 数据闭源；5–20 分钟双臂灵巧任务 >50% |
| SmolVLA | SmolVLM-2（剪枝前 16 层）+ 100M 交错 CA/SA 专家 | 0.45B | 481 个开源社区数据集（22.9K 轨迹、10.6M 帧） | H=50 连续流匹配 + 异步推理栈（g=0.7） | 全开源；LIBERO 87.3%、SO100 78.3%、异步提速 ~30% |
| MolmoAct2 | Molmo2-ER 4B + 621M DiT 专家（逐层 KV + 自适应深度） | ~5.06B（4.4B VLM + 621M 专家） | 720h YAM + 38k SO100/101 + 74.6k DROID + OXE 子集 + 12.5M 多模态 | H=10–30 连续流匹配（10 步），H100 摊销 55.79 Hz / Think 12.71 Hz | 数据/权重/代码/FAST 分词器全开源；LIBERO 97.2%/98.1%，真机 DROID 87.1% |

### 核心观点

- ==观点==：本工作台推断，VLA 演进的主轴已经从早期将离散动作词元塞入单一自回归大模型的路径，全面转向「VLM 骨干负责语义与三维空间对齐、独立流匹配专家负责连续动作块生成」的双系统解耦架构；模型参数量本身不再构成代差护城河（55B RT-2-X 已被 7B OpenVLA 与 0.45B–5B 流匹配模型超越），真正决定真实世界部署上限的瓶颈在于三件事：高质无静止帧的多本体数据清洗与指令重标注密度、支持块内高频闭环修正（替代纯开环执行）的异步/重规划控制栈，以及像自适应深度缓存这样只为动态变化区域付推理延迟的增量计算机制。

---

## 原文摘录与一手信源存证

> 刚开始在 Twitter 上关注机器人学习社区时，Vision-Language-Action Model （VLA ）是我经常看到的一个词。到了 2026 年，随着每一次所谓的「机器人领域 GPT 时刻」到来，我逐渐发现一件有意思的事情：机器人领域至今仍未就最值得 Scaling 的方向形成共识，不同研究者对不同技术路线有着各自坚定的判断，其中一条路线就是 VLA。
> — 原文摘录，PDF p.1；证据 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc-excerpt-1@1`

> 我想弄清楚我们是如何走到今天这一步的，从 RT-1 到 MolmoAct 2 这样的新模型，究竟发生了哪些变化？又是哪些架构设计让这些系统真正发挥作用？这篇 Blog 是我追溯这一演进过程、理解其中技术权衡，并尝试开展一些小型实验的记录。说到底，这也是我更新自己对机器人学习领域认知的一种方式。
> — 原文摘录，PDF p.1；证据 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc-excerpt-2@1`

> 设想这样一个场景：机器人手臂正在执行抓取并放置（Pick-and-Place ）任务，此时有人将目标收纳箱向左移动了几厘米。一个围绕固定位置设计的系统可能会抓空，甚至直接执行失败。
> — 原文摘录，PDF p.1；证据 `digest-material-337c8061044197579ff7f572a9c11aa6d2ca7b2e8d2cd1fb0e3e80ee95ddc2cc-excerpt-3@1`

一手材料：

- RT-1: Robotics Transformer for Real-World Control at Scale · Anthony Brohan et al. · [原站](https://arxiv.org/abs/2212.06817) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) / [主体档案：Anthony Brohan](../entities/people/Anthony%20Brohan.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1Qj4ls1vFvCxpbzxQZCXf3UCNc6X8xFHf/view?usp=drivesdk)
  材料版本 `digest-material-81efe669c8fa50ffc7097886dc78a442fa7a8f7f2451684b93069cb9fbeda767@1`；获取方式 `http_pdf`。
  > By transferring knowledge from large, diverse, task-agnostic datasets, modern ma- chine learning models can solve specific downstream tasks either zero-shot or with small task-specific datasets to a high level of performance. — PDF p.1
  > End-to-end robotic learning, with either imitation or reinforcement, typically involves collecting task-specific data in either single-task (Kalashnikov et al., 2018; Zhang et al., 2018) or multi- task (Kalashnikov et al., 2021b; Jang et al., 2021) settings that are narrowly tailored to the tasks that the robot should perform. — PDF p.1
- RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control · Anthony Brohan et al. · [原站](https://arxiv.org/abs/2307.15818) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) / [主体档案：Anthony Brohan](../entities/people/Anthony%20Brohan.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1ENu2dfhC8NR5zA8TDpCzQrplRQIcCZco/view?usp=drivesdk)
  材料版本 `digest-material-0a62dc36bbbfdea232ad45a0ab75c82e9cf535b55333ff22c02d5da1897ccac3@1`；获取方式 `http_pdf`。
  > We study how vision-language models trained on Internet-scale data can be incorporated directly into end-to-end robotic control to boost generalization and enable emergent semantic reasoning. — PDF p.1
  > Figure 1 | RT-2 overview: we represent robot actions as another language, which can be cast into text tokens and trained together with Internet-scale vision-language datasets. — PDF p.2
- Open X-Embodiment: Robotic Learning Datasets and RT-X Models · Open X-Embodiment Collaboration · [原站](https://arxiv.org/abs/2310.08864) · [主体档案：Open X-Embodiment Collaboration](../entities/labs/Open%20X-Embodiment%20Collaboration.md) / [主体档案：Open X-Embodiment Collaboration (arXiv)](../entities/people/Open%20X-Embodiment%20Collaboration%20%28arXiv%29.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/19M5icHRCE3T5KASJXMwT2m0b2eK48yp7/view?usp=drivesdk)
  材料版本 `digest-material-13f16aff5afdee583dc25b3c570e9bb0cf6baefb59b539928d919588cd8d9246@1`；获取方式 `http_pdf`。
  > Fig. 1: We propose an open, large-scale dataset for robot learning curated from 21 institutions across the globe. — PDF p.1
  > Abstract— Large, high-capacity models trained on diverse datasets have shown remarkable successes on efficiently tackling downstream applications. — PDF p.1
- Octo: An Open-Source Generalist Robot Policy · Octo Model Team · [原站](https://arxiv.org/abs/2405.12213) · [主体档案：octo-models](../entities/companies/octo-models.md) / [主体档案：Octo Model Team](../entities/labs/Octo%20Model%20Team.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1IoTQKTKKSxa59p9X0XpwL5GTHjk3uIeo/view?usp=drivesdk)
  材料版本 `digest-material-73bff297cfafe523319162124e6b7f96919c0930e0a380f307255c4c7464ac93@1`；获取方式 `http_pdf`。
  > Fig. 1: We introduce Octo, an open-source, generalist policy for robotic manipulation. Octo is a transformer-based policy pretrained on 800k diverse robot episodes from the Open X-Embodiment dataset \[67\]. — PDF p.1
  > experiments across 9 robotic platforms, we demonstrate that Octo serves as a versatile policy initialization that can be effectively finetuned to new observation and action spaces. — PDF p.1
- OpenVLA: An Open-Source Vision-Language-Action Model · Moo Jin Kim et al. · [原站](https://arxiv.org/abs/2406.09246) · [主体档案：openvla](../entities/companies/openvla.md) / [主体档案：Moo Jin Kim](../entities/people/Moo%20Jin%20Kim.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1pi9i_PbPfiEjgzaKLitqQ5Vn-pCqqDz6/view?usp=drivesdk)
  材料版本 `digest-material-353c37df34458f12f969b14dfd8b77175b727b9cddea7bb891759beddeefe1be@1`；获取方式 `http_pdf`。
  > Figure 1: We present OpenVLA, a 7B-parameter open-source vision-language-action model (VLA), trained on 970k robot episodes from the Open X-Embodiment dataset \[1\]. — PDF p.1
  > Towards this goal, existing work has explored integrating pretrained language and vision-language models for robotic representation learning \[12–14\] and as a component in modular systems for task planning and execution \[15, 16\]. — PDF p.2
- π0: A Vision-Language-Action Flow Model for General Robot Control · Kevin Black et al. · [原站](https://arxiv.org/abs/2410.24164) · [主体档案：Physical Intelligence](../entities/companies/Physical%20Intelligence.md) / [主体档案：Kevin Black](../entities/people/Kevin%20Black.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1az7mwbOijLIvbLN0L8DCNxkA5rz3AYWE/view?usp=drivesdk)
  材料版本 `digest-material-fbdfba56258bdbd220207ba63410c6c943e43a73e97a7a5a47ca0bc74204f821@1`；获取方式 `http_pdf`。
  > Fig. 1: Our generalist robot policy uses a pre-trained vision-language model (VLM) backbone, as well as a diverse cross- embodiment dataset with a variety of dexterous manipulation tasks. — PDF p.1
  > Abstract—Robot learning holds tremendous promise to unlock the full potential of flexible, general, and dexterous robot systems, as well as to address some of the deepest questions in artificial intelligence. — PDF p.1
- SmolVLA: A vision-language-action model for affordable and efficient robotics · Mustafa Shukor et al. · [原站](https://arxiv.org/abs/2506.01844) · [主体档案：huggingface](../entities/companies/huggingface.md) / [主体档案：Mustafa Shukor](../entities/people/Mustafa%20Shukor.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1db5cj0-W33lJbSc05_TdUmdy_rpjliLi/view?usp=drivesdk)
  材料版本 `digest-material-cb1bb9a8f824187fcdc32af8c290214487c524f139a3c2def1c6d97adb1fa40c@1`；获取方式 `http_pdf`。
  > Vision-language models (VLMs) pretrained on large-scale multimodal datasets encode rich visual and linguistic knowledge, making them a strong foundation for robotics. — PDF p.1
  > Figure 1 ∣SmolVLA. SmolVLA consists of a compact pretrained vision-language model, discarding the last L −N layers (scissors icon). — PDF p.1
- MolmoAct2 · Haoquan Fang et al. · [原站](https://arxiv.org/abs/2605.02881) · [主体档案：allenai](../entities/labs/allenai.md) / [主体档案：Haoquan Fang](../entities/people/Haoquan%20Fang.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/10mVTKcU5KYnggYKjEElYH4F8mT5Q0iBt/view?usp=drivesdk)
  材料版本 `digest-material-3029bc601e4d71ebc2e45ce996cbe35649b24eeb26b5925a73c83cb83e7fadad@1`；获取方式 `http_pdf`。
  > Vision-Language-Action (VLA) models aim to provide a single generalist controller for robots, but today’s systems fall short for real-world deployment. — PDF p.1
  > Figure 1 Overview of MolmoAct2. MolmoAct2 is a fully open action reasoning model for real-world deployment. — PDF p.2

归属与范围：逐项核验 RT-1 至 MolmoAct2 八篇 arXiv 原始论文 PDF（64K–178K 字符），精准校准参数规模、LIBERO / SO100 / 跨本体指标及 MolmoAct2 55.79 Hz 开环均摊吞吐限制；保留博主 843 条 LIBERO 离散化实验（5.5 倍 RMSE 差异）并补足离线/真机边界。

来源缺口：

- `not_disclosed`：human five 个人博文提及的自测 843 条 LIBERO 轨迹离散化脚本、各 Bin 下多步漂移定量曲线及 SmolVLA Checkpoint 语言扰动测试细节尚未随本文公开，留待作者后续博文释放。

[返回赛道总览](../赛道总览.md#digest-337c806104419757) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
