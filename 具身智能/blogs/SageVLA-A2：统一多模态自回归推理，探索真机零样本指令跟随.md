---
title: "SageVLA-A2：统一多模态自回归与真机零样本操作实证"
type: blog_digest
sector: "具身智能"
source: "Shanghai AI Laboratory (Physical Intelligence Team)"
published_at: "2026-12-07"
raw_sha256: "6887097a8b261fde1566f152c2e970d41b2c407fb93972bcb2831f67fc88e0c8"
material_version: "digest-material-6887097a8b261fde1566f152c2e970d41b2c407fb93972bcb2831f67fc88e0c8@1"
origin_url: "https://arxiv.org/abs/2612.06090"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/39SvA2PpD8A9w9XYzXiIjQ"
trigger_title: "SageVLA-A2：统一多模态自回归推理，探索真机零样本指令跟随"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8833
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "SageVLA-A2", "entity": "Shanghai AI Lab (上海人工智能实验室)", "mechanism": "以 Qwen3.5-4B 为统一自回归主干并在同一离散词表内建模 32 帧视觉历史、结构化文本推理（Memory/Scene/Subtask）、IBQ 未来图像与 FAST 动作 Token，同时以 1:1 比例交错混合前向 FDM 与逆向 IDM 动力学顺序，配合共享 Full-Attention 键值状态的 825M 流匹配专家输出 50 步连续动作块", "metric_or_tradeoff": "四项真机零样本均分 80.7%（π0.5 为 40.9%、OpenWAM 为 16.1%）；开启文本推理延迟 764.5 ms（多步三明治由 10.0% 升至 70.0%），跳过推理降至 128.6 ms 且倾倒升至 91.1%。", "source_url": "https://arxiv.org/abs/2612.06090"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "SageVLA-A2 数据配方与规范化标注管线", "entity": "Shanghai AI Lab (上海人工智能实验室)", "mechanism": "汇集 9 大数据源共 210 万条轨迹（约 18,000 小时、17 亿帧），通过两级分组采样按真机 55%、手持 UMI 27%、仿真 18% 分配预算，统一映射至 32 维规范化相对末端位姿/关节动作空间并与 300 万多模态 VQA 按 7:1 混训；结合夹爪速度变化锚点与 Qwen3.8 生成 18 种规范技能的步级推理标注，经三项确定性规则自动质检", "metric_or_tradeoff": "消除多源 UMI 与真机数据集间旋转格式与坐标系冲突，但两级预算对高帧数大数据集进行了降权（如 InternVLA-real 仅占原始帧数的 3.3%，分配了 12% 的采样权重）", "source_url": "https://arxiv.org/abs/2612.06090"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "SageVLA-A2 推理模式按需切换引擎", "entity": "Shanghai AI Lab (上海人工智能实验室)", "mechanism": "部署时支持三种推理模式（none / text / text_image）及 CUDA Graph 加速，允许跳过文本和未来图像自回归生成，直接复用前缀键值由 825M 动作专家执行欧拉积分连续控制", "metric_or_tradeoff": "单张 RTX 5090 上跳过文本生成可将每块 50 步动作推理延时从 764.5 ms 压缩至 128.6 ms（满足 30 Hz 实时控制），但会牺牲复杂语义指代与长程多步进度追踪能力", "source_url": "https://github.com/Sage-PhysicalAI/SageVLA-A-series"}]
---

<a id="digest-6887097a8b261fde"></a>
# SageVLA-A2：统一多模态自回归与真机零样本操作实证

2026-12-07 · Shanghai AI Laboratory (Physical Intelligence Team) · 有来源缺口

[本地原件归档](../../../raw/6887097a8b261fde1566f152c2e970d41b2c407fb93972bcb2831f67fc88e0c8) · 固定材料版本 `digest-material-6887097a8b261fde1566f152c2e970d41b2c407fb93972bcb2831f67fc88e0c8@1` · [一手原站](https://arxiv.org/abs/2612.06090) · [触发线索（human five）](https://mp.weixin.qq.com/s/39SvA2PpD8A9w9XYzXiIjQ)

## 观点
- 观点：SageVLA-A2 验证了「32 帧视觉历史 + 显式文本进度推理 + FDM/IDM 双向未来图像自回归」对单权重泛化的杠杆效应，真机零样本均分 80.7%（π0.5 为 40.9%）；但零样本限于已见双臂平台，RoboDojo/WET-OP 低于 30% 及 764.5 ms 延迟仍是门槛。
- 定义：上海 AI 实验室开源的统一多模态自回归具身基座，以 Qwen3.5-4B 配 825M 流匹配动作专家（MoT 架构），将视觉历史、文本推理、IBQ 未来图像与 FAST 动作联合训练。
- 背景与归属：arXiv:2612.06090（2026-12-03），负责人马浩翔，通讯姚木、张伟楠，CC BY-NC-SA 4.0 开源；利益披露：InternRobotics 团队发布，真机基于自建环境。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Overview of SageVLA-A2. Pre-trained with unified autoregressive reasoning o…](assets/auto_pdf_6887097a_fig1.webp)
![原论文 p.3 · Figure 2: Architecture of SageVLA-A2. Conditioned on visual context, task specificati…](assets/auto_pdf_6887097a_fig2.webp)
![原论文 p.5 · Figure 3: An embodied sequence from a robot demonstration. The upper panel expands th…](assets/auto_pdf_6887097a_fig3.webp)
![原论文 p.6 · Figure 4: Zero-shot instruction-following reasoning and future-image prediction from…](assets/auto_pdf_6887097a_fig4.webp)
![原论文 p.7 · Figure 5: Attention masks for FDM training, IDM training, and inference. Rows are que…](assets/auto_pdf_6887097a_fig5.webp)
![原论文 p.8 · Figure 6: SageVLA-A2 pre-training data. The outer ring shows each dataset’s share of…](assets/auto_pdf_6887097a_fig6.webp)
![原论文 p.11 · Figure 7: Automated language annotation pipeline. (a) State-aware hybrid sampling co…](assets/auto_pdf_6887097a_fig7.webp)
![原论文 p.13 · Figure 9: Zero-shot instruction following results. We report picking success rate fo…](assets/auto_pdf_6887097a_fig9.webp)
![原论文 p.13 · Figure 10: Task-specific fine-tuning on three real-world tasks. Top: real-world eval…](assets/auto_pdf_6887097a_fig10.webp)
![原论文 p.14 · Figure 11: Visual following in sandwich assembly. A trial succeeds when the robot pl…](assets/auto_pdf_6887097a_fig11.webp)
![原论文 p.14 · Figure 12: Memory-based adaptation in nail grasping. The bars show cumulative succes…](assets/auto_pdf_6887097a_fig12.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

通用具身操作模型（VLA，视觉-语言-动作端到端控制模型）长期面临三项结构性短板：

- 短期记忆缺失：传统模型仅看当前单帧或极短历史，机械臂在未知桌面高度抓空后无法记住失败位置，只能重复落空。
- 规划与动作割裂：对语言主干与连续动作头做梯度隔离（阻断动作损失反向传回主干）或分阶段训练，易在长程任务中失忆，面对未见隐含指令时直接偏离工作区。
- 多源异构难对齐：真机、手持采集与仿真语料在旋转格式、坐标系与夹爪极性上不统一，直接混训易引发策略震荡。

同等对齐训练 20 万步基线对照中，π0.5 与 OpenWAM 在四项定量真机零样本任务上均分仅 40.9% 与 16.1%；SageVLA-A2 通过统一因果流将单权重均分提至 80.7%。

## 统一自回归架构、双向动力学与多源数据对齐

SageVLA-A2 采用混合变换器（MoT，语言主干与动作专家共享关键注意力上下文、同时保留专属网络层）：主干为 Qwen3.5-4B（3 层 Gated DeltaNet 交替 1 层 Full-Attention），保留原生视觉编码器；825M 动作专家共享 Full-Attention 层 K/V 状态并独立运行 Gated DeltaNet 层，单阶段联合训练不做梯度隔离，以 4 流样本流匹配（Flow Matching，用连续向量场把噪声平滑映射为轨迹）去噪输出 50 步连续动作块。

- 统一词表与历史前缀：冻结图像量化编码器 IBQ 编码 t+H 未来目标图、动作分词器 FAST 编码离散动作块，与文本共享输出头；前缀含最长 32 帧头部相机历史（30 fps 下覆盖 16 秒，长边 192）、指令、控制模式标记与当前多视角观测。
- 结构化推理与 FDM/IDM 交错：自回归输出 R_t = [Memory; Scene Caption; Subtask] 后，以 1:1 混合前向动力学 FDM（先动作后预测未来帧）与逆向动力学 IDM（先生成未来帧再反推动作）。未见厨房隐含指令消融显示，去掉文本推理会导致机械臂撤出工作区。
- 18,000 小时多源对齐：汇总 9 大数据源共 210 万条轨迹、约 18,000 小时（17 亿帧），涵盖仿真 InternData-A1 及 8 个真实与手持语料（AgiBotWorld、FastUMI、DROID、Galaxea、ABC-130k、Hy-UMI、HiFi-UMI、InternVLA-real）。两级采样预算为真机 55%、手持 UMI 27%、仿真 18%（68% 关节空间、32% 末端位姿），每批以 7:1 混入 300 万条多模态 VQA（General/Box/Point/Trajectory QA），基于 ZeRO-2（分布式显存切分优化）与 Muon 优化器、1,600 全局批次训练 260,000 步。全部语料统一至 32 维相对末端执行器（EEF）布局，依夹爪锚点与停顿帧由 Qwen3.8 切分 18 种规范技能并经三项确定性规则质检，空闲区间冻结 Memory 文本稳定长程追踪。

## 真机实测、记忆纠错与仿真基准表现

单权重直接部署于 ARX-ACONE（ROS2）与 ARX-LIFT2（ROS1），定量对照如下：

| 评测维度 | 测试任务 / 赛道 | SageVLA-A2 | 对照基线 / 消融 | 口径与限制 |
| :--- | :--- | :--- | :--- | :--- |
| 真机零样本 | 四项定量任务均分 | 80.7% | π0.5 40.9% / OpenWAM 16.1% | 平台在预训练集出现，物体与指令未见 |
| 推理链消融 | 目标抓取 / 三明治 / 倾倒液体 | 85.7% / 70.0% / 82.2% | 关推理 47.6% / 10.0% / 91.1% | 关推理延迟 128.6 ms，开启 764.5 ms |
| 记忆纠错微调 | 未知白布高度抓钉子（两步） | 93.3% | 无历史 40.0% / 从头训 33.3% | 12 次首抓落空后成功纠错 11 次 |
| 专项微调迁移 | 数据线解缠 / MOF / Wuji 拧盖 | 80.0% / 70.0% / 100.0% | π0.5 46.7% / 60.0% / 0.0% | 解缠 152 秒（提速 26%）；MOF 进度 90.0% |
| 仿真基准微调 | X2Real 移动 / RoboDojo / WET-OP | 76.7% / 26.5% / 26.4% | X2Real 移动 Wall-OSS 58.3% | 均为对应基准微调成功率 |

## 工程边界与可复现条件

- 推理延迟与任务分化：单张 RTX 5090 开启文本推理耗时 764.5 ms（约 70% 耗于文本自回归），关闭推理降至 128.6 ms；语义与多步任务强依赖推理链，而连续动态倾倒在跳过推理后成功率反而升至 91.1%。
- 跨本体迁移与外接大脑：未见 Wuji 灵巧手人类视频配方跟随中，已知配方成功率 55.4%（36/65）、未见配方仅 33.3%（5/15）；冻结 4B 动作头并外接 Qwen3.8-27B 或 125B 提供语义引导可进一步提升复杂分类准确率。
- 许可与算力限制：开源协议为 CC BY-NC-SA 4.0 非商业许可；完整预训练复现需承载 1,600 全局批次与 17 亿帧数据吞吐。

## 交叉核查与口径边界

- 本工作台核查：真机零样本平台 ARX-ACONE 与 ARX-LIFT2 已包含在 InternVLA-real 预训练子集（600 小时、35,445 条轨迹、占 12% 采样权重），故零样本仅指未见任务、指令与物体组合；未见本体 Galbot G1 仅展示 IDM 定性推演，无闭环定量成功率。
- 本工作台核查：Hugging Face 模型卡显示，X2Real 三项赛道微调均居第一（桌面推理 68.82%、操作 52.33%、移动 76.67%），但高难度 RoboDojo（26.5%）与 WET-OP（26.4%）绝对成功率仍低，距工业高可靠尚有距离。

---

## 原文摘录与一手信源存证

> SageVLA-A2 是由上海人工智能实验室物理智能中心开源的新一代具身操作基座模型。该模型以统一多模态自回归推理为核心，在单一视觉语言主干内对长程视觉历史、结构化文本推理、未来图像预测与离散动作进行联合建模，并辅以轻量级流匹配动作专家输出连续控制。
> — 原文摘录，文字段落 1；证据 `digest-material-6887097a8b261fde1566f152c2e970d41b2c407fb93972bcb2831f67fc88e0c8-excerpt-1@2`

> 在四项定量真机零样本评测中，SageVLA-A2 综合均分达到 80.7%，较对齐训练后的 π0.5 的 40.9% 提升近一倍，亦显著优于 OpenWAM 的 16.1%。
> — 原文摘录，文字段落 2；证据 `digest-material-6887097a8b261fde1566f152c2e970d41b2c407fb93972bcb2831f67fc88e0c8-excerpt-2@2`

一手材料：

- SageVLA-A2: Zero-Shot Instruction Following with Unified Autoregressive Reasoning · Shanghai AI Laboratory (Physical Intelligence Team) · [原站](https://arxiv.org/abs/2612.06090) · [主体档案：Shanghai AI Lab (上海人工智能实验室)](../entities/labs/Shanghai%20AI%20Lab%20%28%E4%B8%8A%E6%B5%B7%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%AE%9E%E9%AA%8C%E5%AE%A4%29.md) · [本地原件](../../../raw/dbff2adbf1fd7ea47a840acf0d1b94a26db7d880901a215f612a16a3fe958487)
  材料版本 `digest-material-dbff2adbf1fd7ea47a840acf0d1b94a26db7d880901a215f612a16a3fe958487@1`；获取方式 `http_full_text`。
  > Abstract:How training data are organized shapes what a model learns. We introduce SageVLA-A2, an embodied foundation model centered on unified any-to-any autoregressive reasoning. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- SageVLA-A2: Zero-Shot Instruction Following with Unified Autoregressive Reasoning (Project Page) · Shanghai AI Laboratory (Physical Intelligence Team) · [原站](https://sage-physicalai.github.io/sagevla-a2/) · [主体档案：Sage-PhysicalAI](../entities/labs/Sage-PhysicalAI.md) · [本地原件](../../../raw/f31f543ab2593fa22e32312dd102e1b31cfba173b563065741ca6e26887cbdd8)
  材料版本 `digest-material-f31f543ab2593fa22e32312dd102e1b31cfba173b563065741ca6e26887cbdd8@1`；获取方式 `http_full_text`。
  > single-modality motor target and limits zero-shot generalization. — 原文提取
  > centered on unified any-to-any autoregressive reasoning. — 原文提取
- Sage-PhysicalAI/SageVLA-A-series · Sage-PhysicalAI · [原站](https://github.com/Sage-PhysicalAI/SageVLA-A-series) · [主体档案：Sage-PhysicalAI](../entities/companies/Sage-PhysicalAI.md) · [本地原件](../../../raw/2f8770a3a542e210e8d04ac2aad24c6e4f89114daeda3bfc1d150f044bc8c383)
  材料版本 `digest-material-2f8770a3a542e210e8d04ac2aad24c6e4f89114daeda3bfc1d150f044bc8c383@1`；获取方式 `http_full_text`。
  > This repository hosts the SageVLA-A series (formerly InternVLA-A series). For earlier models, see InternVLA-A1.5 (internvla-a15 branch) and the InternVLA-A1 branch. — 原文提取
  > Out-of-the-Box Zero-Shot Real-Robot Deployment: If you have an ARX-ACONE or ARX-LIFT2 (ARX Robotics / 方舟无限), you can deploy the pre-trained SageVLA-A2-base checkpoint directly without any task-specific data collection or fine-tuning via deploy/infer\_sagevla\_a2.py (supports text, text\_image, and none reasoning modes, defaulting to text). — 原文提取
- SageVLA-A2 - InternRobotics Collection · InternRobotics · [原站](https://huggingface.co/collections/InternRobotics/sagevla-a2) · [主体档案：InternRobotics](../entities/companies/InternRobotics.md) · [本地原件](../../../raw/f75c4edb1a1bc2cb0369cd05843704bcaa2d3d6dec71941b71f73049356f3174)
  材料版本 `digest-material-f75c4edb1a1bc2cb0369cd05843704bcaa2d3d6dec71941b71f73049356f3174@1`；获取方式 `http_full_text`。
  > InternRobotics  's Collections  Collection actions  RoboAtom  SageVLA-A2  SageVLA-D0  EgoExplorer  ІnternW0  InternW0-Δ  InternVLA-A1.5  EBench  World Model  Humanoid  Navigation  Manipulation  SageVLA-A2  updated  3 days — 原文提取
  > 7 hours ago  •  73  •  2  Robotics  •  5B  •  Updated  3 days ago  •  32  Robotics  •  5B  •  Updated  about 7 hours ago  •  33  Robotics  •  5B  •  Updated  3 days ago  •  28  Robotics  •  5B  •  Updated  3 days — 原文提取

归属与范围：已定位并穿透读取上游一手文献与开源仓库：arXiv 论文 2612.06090v1（2026-12-03 提交）、官方项目主页 sage-physicalai.github.io/sagevla-a2/、GitHub 代码仓 Sage-PhysicalAI/SageVLA-A-series 及 Hugging Face 模型集合 InternRobotics/SageVLA-A2-base 等，核实了网络架构、训练超参、数据配比、真机零样本前提条件及仿真基准数据。

来源缺口：

- `not_disclosed`：论文与开源仓库未披露 260,000 步（全局批次 1,600）预训练所使用的具体 GPU 卡数、集群总训练小时数及算力 FLOPs 消耗。
- `not_disclosed`：对预训练未见本体 Galbot G1 仅在项目主页展示了零样本 IDM 未来帧预测的交互式推演，未披露闭环真机操作定量成功率测试结果。
- `unavailable`：截至收录核查时，GitHub 仓库中的 RoboDojo、X2Real 与 WET-OP Bench 专项微调脚本及评测入口在 README TODO 列表中仍标注为即将发布（coming soon）。 [线索](https://github.com/Sage-PhysicalAI/SageVLA-A-series)

[返回赛道总览](../赛道总览.md#digest-6887097a8b261fde) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
