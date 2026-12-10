---
title: "两天跟进SuperMimic：MorphMimic让三种人形机器人共用一个世界模型、一套策略"
type: blog_digest
sector: "具身智能"
source: "Caltech & Georgia Tech · MorphMimic"
published_at: "2026-10-25"
raw_sha256: "99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e"
material_version: "digest-material-99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e@1"
origin_url: "https://lzyang2000.github.io/morphmimic/"
trigger_source: "SourceMind"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9203
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "MorphMimic", "entity": "Caltech / Georgia Institute of Technology", "mechanism": "将 29 关节与 14 刚体语义对齐，把 125 维驱动/几何形态描述符及 33 维上下文输入共享 8 步可微世界模型，并通过 FiLM 调制与 32 维跨本体均值潜指令对齐驱动共享解码器。", "metric_or_tradeoff": "128,786 段共同动作集三机型存活率均超 99.7%，与单机专用模型回报差在 0.0181 内；联合训练 16.3 GPU-h 反高于三专模合计 13.9 GPU-h。", "source_url": "https://lzyang2000.github.io/morphmimic/"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "MorphMimic (G1 / X2 Ultra / Booster T2)", "entity": "Caltech / Georgia Institute of Technology", "mechanism": "保留各机型原生 IMU 坐标系（G1/X2 在骨盆、T2 在躯干）与独立归一化统计量，按 0.25 × tau_max / k_p 统一力矩比例缩放动作，实现全动作与 5 点稀疏全身追踪。", "metric_or_tradeoff": "仅在 Unitree G1 完成 ONNX 真机行走舞蹈与 PICO 遥操部署；AgiBot X2 Ultra 与 Booster T2 真机未测，且未验证第 4 种未见机型零样本泛化。", "source_url": "https://lzyang2000.github.io/morphmimic/"}]
---

<a id="digest-99cf9ef36e1e68da"></a>
# 两天跟进SuperMimic：MorphMimic让三种人形机器人共用一个世界模型、一套策略

2026-10-25 · Caltech & Georgia Tech · MorphMimic · 有来源缺口

[本地原件归档](../../../raw/99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e) · 固定材料版本 `digest-material-99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e@1` · [一手原站](https://lzyang2000.github.io/morphmimic/)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==MorphMimic（Morphology-Conditioned World Model and Policy Sharing Across Humanoids）是什么（核心定义）==：由 Caltech 与 Georgia Tech 联合提出的跨本体人形机器人全身运动追踪框架（基于可微世界模型系统 [SuperMimic](https://lzyang2000.github.io/morphmimic/) 扩展），通过规范关节与刚体映射（Canonical Joints & Tracked Bodies）、显式物理形态描述符（Morphology Descriptor）以及跨本体潜指令对齐（Latent Command Alignment），使 Unitree G1、AgiBot X2 Ultra 与 Booster T2 三款构型、质量、驱动参数与 IMU 安装位姿不同的人形机器人共用同一个可微世界模型（Shared World Model）与同一套全动作/五点追踪策略。
- 背景与归属：发布方为 California Institute of Technology（Lizhi Yang、Fengze Xie、Yuyang Wang、Yisong Yue、Aaron D. Ames；通讯作者 lzyang@caltech.edu）与 Georgia Institute of Technology（Lu Gan），项目获 The Dow Chemical Company（项目编号 #227027AW）资助，论文、代码与视频演示发布于 [MorphMimic 项目主页](https://lzyang2000.github.io/morphmimic/)。
- 核心实证与边界：在三款机器人共同训练集交集的 128,786 个动作片段确定性仿真评测中，4 种共享配置（单机 Specialist、共享世界模型 WM、共享策略 P、全统一 Unified）在 6 组机器人–接口组合上的平均归一化回报与单机 Specialist 差距均不超过 0.02（最大差值 0.018，出现在 G1 五点接口：Unified 0.8626 对比 Specialist 0.8807）；Unified 存活率在 X2 Ultra 与 Booster T2 双接口上均达到 99.9% 量级，且在 X2 双接口和 T2 全动作上高于单机 Specialist，其余 3 组差距在 0.12 个百分点以内；3 张 H100 NVL GPU 完成 40,000 次迭代耗时 5 小时 26 分钟（16.3 GPU-hours，3 个单机 Specialist 合计 13.9 GPU-hours）。单本体零样本迁移对照中，G1 Specialist 直接迁往 X2 Ultra 在目标参数下存活率仅 7.7%（全动作）和 17.2%（五点），保留 G1 参数下为 87.7% 和 76.8%；迁往 T2 在各参数下均低于 2.1%（主因 T2 采用躯干 IMU；将其移至腰部偏航连杆后，G1 Specialist 与 WM actor 在 G1 参数下升至 83.4% / 81.5% 与 75.4% / 74.2%，目标参数下为 64.0% / 79.8% 与 67.6% / 66.4%）。真机边界方面，仅在物理 Unitree G1 上以 40,000 迭代 ONNX 共享权重完成舞蹈、行走与 PICO 遥操作（论文 §IV-E 记载遥操作通过五点接口运行，项目页标注口径与此存在待核验差异），AgiBot X2 Ultra 与 Booster T2 真机部署尚待完成；此外 128,786 片段评测全为共同训练集，未对未见第 4 种人形机器人做留出零样本测试，也缺少单独剥离 FiLM 或对齐损失的消融实验。

> 口径与利益披露：本工作为 Caltech 与 Georgia Tech 的学术研究产出（受 The Dow Chemical Company #227027AW 资助），作者同步公开了论文、项目页与代码入口；真机验证目前仅覆盖 Unitree G1 单机型，AgiBot X2 Ultra 与 Booster T2 真机尚在后续计划中，仿真对比基于作者自建的共同训练片段集。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. One world model and one policy shared across humanoids. Full- motion latent…](assets/auto_pdf_99cf9ef3_fig1.webp)
![原论文 p.2 · Figure 2. Shared policy and command interfaces. Robot-specific normalizers feed a sha…](assets/auto_pdf_99cf9ef3_fig2.webp)
![原论文 p.5 · Figure 3. Five-point tracking with the shared policy during the walking (left) and wa…](assets/auto_pdf_99cf9ef3_fig3.webp)
![原论文 p.5 · Figure 4. Broad jump, jogging, and dance (pirouette) with the same shared full-motion…](assets/auto_pdf_99cf9ef3_fig4.webp)
![原论文 p.7 · Figure 5. MorphMimic on a real Unitree G1. (a) Dance, (b) walking, and (c) teleoperat…](assets/auto_pdf_99cf9ef3_fig5.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

- ==统一机器人表征与无位置目标（Common Robot Representation & Position-Free Goals）==：针对三款仿真器均开放的 29 个策略关节（X2 Ultra 与 T2 在策略外另有 2 个头部关节），Canonical Joints 通过关节置换、正负号与角度偏置将原生关节映射到统一运动学槽位，执行器目标（Actuator Targets）从各自默认姿态出发叠加基于力矩上限与比例增益计算的位移（动作尺度 κ_a = 0.25），使单位动作在各关节产生同比例扭矩变化。Tracked Bodies 覆盖骨盆等价刚体（槽位 0）、双腿各 3 刚体、躯干等价刚体（槽位 7）及双臂各 3 刚体。125 维 Morphology Descriptor 拼接对数化驱动参数（动作尺度、k_p、k_d、最大力矩）与几何质量参数（3 款编译模型总质量分别为 G1 33.3 kg、X2 Ultra 43.5 kg、T2 42.0 kg；大腿/小腿长度分别为 (0.341, 0.300)、(0.327, 0.282)、(0.347, 0.336) m；上臂/前臂长度分别为 (0.185, 0.184)、(0.205, 0.203)、(0.218, 0.212) m），并跨平台归一化至 [-1, 1]。参考动作来自 Bones Studio 的 BONES-SEED 数据集及 NVIDIA SOMA Retargeter（120 Hz 重定向后降至 50 Hz 控制率，按 90% 软关节限位与可行性过滤，从 129,398 条源动作生成 128,981 条 X2 与 129,048 条 T2 片段）。Observations（93 维/帧）与全动作目标（67 维/帧）均取 K-frame 窗口（K = 10，全动作输入 670-D），位置目标定义在参考骨盆朝向帧、朝向相对机器人当前躯干锚点，仅依赖机载关节编码器与 IMU 姿态估计即可部署。
- ==形态条件共享世界模型与想象策略学习（Shared World Model & Imagined Policy Learning）==：MorphMimic 沿用 SuperMimic 的交替训练循环，每款机器人保留独立仿真进程（各 4,096 环境、控制周期 0.02 s / 50 Hz、执行器延迟随机化 0–40 ms）、独立动作库归一化器、1 步预热 RMS 残差尺度及重放缓冲区，对共享权重执行跨进程梯度平均与 Adam 更新。共享世界模型接收 472 维输入（含 33 维随机化上下文：足底摩擦、编码器偏置、质心偏移，以及 125 维形态描述符），在骨盆局部坐标系下以 Hm-step 自回归（H_m = 8 步）预测状态残差，并配有基于锚点高度误差（阈值 0.25 m）与倾斜误差（阈值 0.8）的单调终止头。策略更新通过 32 步冻结世界模型想象展开（折扣因子 γ = 0.99，单步最大奖励 0.1）将梯度回传至共享运动编码器（输出 32 维潜变量）与共享解码器；解码器除拼接形态描述符外，还通过 FiLM（Feature-wise Linear Modulation，初始调制权重为零）逐层调制隐层特征，而训练期评论家网络（Critic）额外读取相对机器人当前锚点的参考位置并裁剪目标于最大折现回报。
- ==跨本体潜指令对齐与五点接口（Latent Command Alignment & Five-Point Command Interface）==：为隔离运动意图与本体执行差异，策略每次更新从三款机器人的共同片段交集中抽取 1,024 组同帧配对，计算三者 32 维潜指令均值并施加 stop-gradient，以权重 0.05 施加对齐损失（Aligned Commands），将同一参考动作拉入统一的潜空间表征（类似 X-WBC 的命令–执行分离）。Five-Point Command Interface 引入第二个目标编码器（Keypoint Encoder Training），输入骨盆、双踝与双腕（槽位 0, 3, 6, 10, 13）的 10 帧位置与 6D 朝向及 K-bit/5-bit 掩码（共 465-D），复用同一个 FiLM 形态条件解码器。该编码器在独立更新步中采样 4,096 个想象起点（收集环境占比 f_kp = 0.5），以权重 0.1 对齐各自全动作编码器的潜变量，并在演员侧注入目标抖动（水平 ±0.05 m、垂直 ±0.01 m、滚转俯仰 ±0.1 rad、偏航 ±0.2 rad）以增强对人类遥操作误差的鲁棒性。相比与机械结构绑定的对称/图网络或局部自适应方案（如 MetaMorph、GenLoco、URMA、Embodiment Randomization、XHugWBC、MS-PPO、Any2Any）以及过往形态条件世界模型（PWM、MS-HGNN、QWM、WestWorld），MorphMimic 将可微动力学模型、双命令编码器与解码器统一到同一组共享权重上。

### 横向对比

下表汇总 [MorphMimic](https://lzyang2000.github.io/morphmimic/) 在 128,786 个共同动作片段上对单机专家、全统一共享、模块消融与单机零样本迁移的仿真对比（存活率 ↑ / 平均归一化回报 ↑）：

| 接口 | 配置方案 | Unitree G1 存活率 / 回报 | AgiBot X2 Ultra 存活率 / 回报 | Booster T2 存活率 / 回报 | 关键机制与边界注记 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Full motion | Specialist（单机专家） | 99.797% / 0.9306 | 99.818% / 0.9253 | 99.860% / 0.9448 | 三套独立模型与策略共耗 13.9 GPU-hours |
| Full motion | Unified（全统一共享） | 99.747% / 0.9358 | 99.891% / 0.9304 | 99.886% / 0.9398 | 一套模型+策略+评论家共耗 16.3 GPU-hours，X2/T2 存活率超单机 |
| Full motion | Shared-WM / Shared-Policy | 99.734% / 0.9274（WM）；99.806% / 0.9317（P） | 99.845% / 0.9269（WM）；99.861% / 0.9278（P） | 99.861% / 0.9401（WM）；99.775% / 0.9404（P） | 仅共享世界模型或仅共享策略均保持在 Specialist 0.02 回报差内 |
| Full motion | G1 单机零样本迁移（目标参数 / G1 参数） | – | 7.7% / 0.213；87.7% / 0.724 | 1.9% / 0.048；1.6% / 0.042 | T2 躯干 IMU 移至 waist-yaw 后升至 64.0%（目标）/ 83.4%（G1 参数） |
| Five-point | Specialist（单机专家） | 99.849% / 0.8807 | 99.841% / 0.8689 | 99.857% / 0.9014 | 稀疏五点输入下相对全动作回报降 0.04–0.07 |
| Five-point | Unified（全统一共享） | 99.729% / 0.8626 | 99.880% / 0.8774 | 99.852% / 0.8890 | 复用全动作解码器，G1 回报差 0.018（全场最大） |
| Five-point | Shared-WM / Shared-Policy | 99.720% / 0.8681（WM）；99.769% / 0.8781（P） | 99.851% / 0.8788（WM）；99.847% / 0.8855（P） | 99.875% / 0.8979（WM）；99.766% / 0.8976（P） | 共享 WM 下 G1 迁移至 T2 移 IMU 后达 67.6%（目标）/ 74.2%（G1 参数） |
| Five-point | G1 单机零样本迁移（目标参数 / G1 参数） | – | 17.2% / 0.264；76.8% / 0.401 | 2.6% / 0.047；2.1% / 0.027 | 未见躯干 IMU 与跨本体参数差异导致 T2 零样本失效 |

### 核心观点

- ==观点==：本工作台推断，MorphMimic 验证的关键工程命题是「同源重定向 + 规范关节/局部朝向表征 + 形态条件可微世界模型」能够在多款结构相近的双足人形机器人之间以低于 0.02 的回报代价共享动力学模型与潜在动作空间，但该结果尚不能外推为对未见第 4 本体的零样本泛化能力（128,786 片段全为共同训练集交集，且缺少 FiLM 与对齐损失独立消融）；跨本体部署真正的工程门槛集中在传感器物理安装差异（如 T2 躯干 IMU 导致未共训策略存活率从 81–83% 量级跌至 2.1% 以下）与底层执行器 PD/力矩标定，在 AgiBot X2 Ultra 与 Booster T2 的真机验证落地前，这套统一策略的跨硬件可迁移性仍只完成仿真与 Unitree G1 单机侧的半程检验。

---

## 原文摘录与一手信源存证

> 加州理工学院与佐治亚理工学院团队提出 MorphMimic，让宇树 G1、智元 X2 Ultra 和Booster T2 共用一个世界模型和一套全身动作追踪策略。这套策略已在三种机器人的仿真中运行，并在真实 G1 上展示了行走、舞蹈与遥操作。
> — 原文摘录，PDF p.1；证据 `digest-material-99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e-excerpt-1@1`

> 为什么重要： 第一作者 Lizhi Yang 用“One world, one policy”概括这项工作：三种机器人共享形态条件世界模型和策略，从仿真中跳同一段舞，走到浏览器实时演示和 G1 真机。他也特别感谢 SuperMimic 团队带来的启发。
> — 原文摘录，PDF p.1；证据 `digest-material-99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e-excerpt-2@1`

> SuperMimic 第一作者 Qiayuan Liao 则感叹：“仅仅两天，就有了 SuperMimic 的第一篇后续论文！”
> — 原文摘录，PDF p.1；证据 `digest-material-99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e-excerpt-3@1`

一手材料：

- MorphMimic: One World, One Policy · MorphMimic authors · [原站](https://lzyang2000.github.io/morphmimic/) · [主体档案：Lizhi Yang](../entities/people/Lizhi%20Yang.md) / [主体档案：Lizhi Yang (arXiv)](../entities/people/Lizhi%20Yang%20%28arXiv%29.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1Fj0uV_IhyWbBR0lsG14cr7bd5dLLyCK6/view?usp=drivesdk)
  材料版本 `digest-material-b4259b6c9f569a477a65775b9fc264351ec3eb45212d13ec9eb391274f790467@2`；获取方式 `http_pdf`。
  > Abstract—As more humanoid platforms become available, training a separate whole-body motion tracker for each robot becomes costly. — PDF p.1
  > Index Terms—Humanoid robot systems, reinforcement learn- ing, transfer learning, whole-body motion planning and control. — PDF p.1

归属与范围：已复用已归档的 MorphMimic 官方 9 页技术报告 PDF（43,720 字符）及项目页（lzyang2000.github.io/morphmimic/），穿透核查 29 关节规范映射、125 维物理形态描述符、FiLM 调制、跨机器人均值潜变量对齐及五点接口扰动训练细节；纠偏单机零样本迁移在 Booster T2 躯干 IMU 坐标系下骤降至 1.6%–2.6% 的物理根因与重映射后恢复至 64.0%–83.4% 的诊断表，明晰 Unified 模型 16.3 GPU 小时反高于三套 Specialist 合计 13.9 GPU 小时（+17%）及仅 Unitree G1 上真机的实证边界。

来源缺口：

- `pending_verification`：MorphMimic 仅在真实 Unitree G1 上导出 ONNX 跑通舞蹈、行走与遥操作（且博客标注与论文 §IV-E 对 PICO 遥操作使用全动作还是五点接口存在表述差异），AgiBot X2 Ultra 与 Booster T2 真机部署显式标记为待完成（hardware pending）；同时 128,786 片段评测全为共同训练集，未对未见第 4 种人形机器人做留出零样本测试，亦缺少单独剔除 FiLM 或对齐损失的模块消融。 [线索](https://lzyang2000.github.io/morphmimic/)

[返回赛道总览](../赛道总览.md#digest-99cf9ef36e1e68da) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
