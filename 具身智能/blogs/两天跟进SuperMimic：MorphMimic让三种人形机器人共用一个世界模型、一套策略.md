---
title: "MorphMimic: One World, One Policy（跨本体人形机器人共享可微世界模型与全身控制策略）"
type: blog_digest
sector: "具身智能"
source: "Caltech & Georgia Tech · MorphMimic"
published_at: "2026-10-25"
raw_sha256: "99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e"
material_version: "digest-material-99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e@1"
origin_url: "https://lzyang2000.github.io/morphmimic/"
trigger_source: "SourceMind"
trigger_url: ""
trigger_title: "两天跟进SuperMimic：MorphMimic让三种人形机器人共用一个世界模型、一套策略"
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
# MorphMimic: One World, One Policy（跨本体人形机器人共享可微世界模型与全身控制策略）

2026-10-25 · Caltech & Georgia Tech · MorphMimic · 有来源缺口

[本地原件归档](../../../raw/99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e) · 固定材料版本 `digest-material-99cf9ef36e1e68da7d8c5b49db3399d0f4dfdbdd41a9d7953e035bf810f20d0e@1` · [一手原站](https://lzyang2000.github.io/morphmimic/)

## 观点

- 观点：Caltech 与 Georgia Tech 的 MorphMimic 证明，凭借同源重定向、规范关节与 FiLM 形态条件可微世界模型，双足人形能以 <0.02 回报代价共享动力学；==但 128,786 片段全为共训交集、Unified 算力反高 17%，跨硬件成败仍卡死在 IMU 位姿与标定==。
- 定义：基于 SuperMimic 的跨本体全身控制框架，使 Unitree G1、AgiBot X2 Ultra 与 Booster T2 共用单一世界模型与策略。
- 背景与归属：Caltech（Lizhi Yang、Yisong Yue、Aaron D. Ames）与 Georgia Tech（Lu Gan）；获 Dow Chemical #227027AW 资助，真机仅测 G1。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. One world model and one policy shared across humanoids. Full- motion latent…](assets/auto_pdf_99cf9ef3_fig1.webp)
![原论文 p.2 · Figure 2. Shared policy and command interfaces. Robot-specific normalizers feed a sha…](assets/auto_pdf_99cf9ef3_fig2.webp)
![原论文 p.5 · Figure 3. Five-point tracking with the shared policy during the walking (left) and wa…](assets/auto_pdf_99cf9ef3_fig3.webp)
![原论文 p.5 · Figure 4. Broad jump, jogging, and dance (pirouette) with the same shared full-motion…](assets/auto_pdf_99cf9ef3_fig4.webp)
![原论文 p.7 · Figure 5. MorphMimic on a real Unitree G1. (a) Dance, (b) walking, and (c) teleoperat…](assets/auto_pdf_99cf9ef3_fig5.webp)
<!-- primary-visual-gallery:end -->

## 旧跨本体方案瓶颈与三层共享机制

过往跨本体控制多依赖与机械拓扑绑定的图网络或局部自适应（如 MetaMorph、GenLoco、URMA、Embodiment Randomization、XHugWBC、MS-PPO、Any2Any），或仅在局部模块做形态条件化（PWM、MS-HGNN、QWM、WestWorld）。MorphMimic 将可微动力学模型、双命令编码器与解码器统一到同一组共享权重上：

1. 规范关节与 125 维形态描述符：针对三款仿真器共有的 29 个策略关节（X2 Ultra 与 T2 另有 2 个策略外头部关节），通过置换、正负号与偏置映射至统一运动学槽位；执行器目标按力矩上限与比例增益折算位移（动作尺度 κ_a = 0.25），使单位动作在各本体产生同比例扭矩变化。125 维 Morphology Descriptor 拼接对数化驱动参数（动作尺度、k_p、k_d、最大力矩）与几何质量参数——三款编译模型质量分别为 G1 33.3 kg、X2 Ultra 43.5 kg、T2 42.0 kg，大腿/小腿长 (0.341, 0.300)、(0.327, 0.282)、(0.347, 0.336) m，上臂/前臂长 (0.185, 0.184)、(0.205, 0.203)、(0.218, 0.212) m——并归一化至 [-1, 1]。动作库源自 Bones Studio BONES-SEED 与 NVIDIA SOMA Retargeter（120 Hz 降至 50 Hz，按 90% 软关节限位过滤，由 129,398 条源动作生成 128,981 条 X2 与 129,048 条 T2 片段）；93 维本体观测与 67 维/帧全动作目标（K=10 帧计 670-D）均在骨盆局部参考帧定义，部署仅需关节编码器与 IMU。
2. 形态条件共享世界模型与 FiLM 解码：沿用 SuperMimic 交替训练，每款本体独立跑 4,096 并行环境（50 Hz、执行器延迟随机化 0–40 ms）及各自回放缓冲区，对共享权重做跨进程梯度平均。世界模型接收 472 维输入（含 33 维随机化上下文与 125 维形态描述符），在骨盆局部系做 H_m = 8 步自回归残差预测，并配单调终止头（锚点高度误差阈值 0.25 m、倾斜误差 0.8）。策略在冻结世界模型上做 32 步想象展开（γ = 0.99、单步最大奖励 0.1），将梯度回传至共享 32 维运动编码器与 FiLM 逐层调制解码器（初始调制权重归零）。
3. 跨本体潜指令对齐与五点遥操接口：每次更新从三机共同片段交集抽 1,024 组同帧配对，以三者 32 维潜变量均值（stop-gradient）施加 0.05 权重对齐损失，隔离运动意图与本体执行差异。另设 Five-Point 编码器输入骨盆、双踝、双腕（槽位 0, 3, 6, 10, 13）10 帧位置与 6D 朝向及掩码（465-D），采样 4,096 想象起点（f_kp = 0.5）以 0.1 权重对齐全动作潜变量，并注入目标抖动（水平 ±0.05 m、垂直 ±0.01 m、滚转俯仰 ±0.1 rad、偏航 ±0.2 rad）以适配人类遥操误差。

## 128,786 共同片段仿真与零样本迁移诊断

在三款机器人共同训练集交集的 128,786 个片段确定性仿真评测中，4 种配置在 6 组机器人-接口上的平均归一化回报差距均不超过 0.02（最大差 0.018，见于 G1 五点接口 Unified 0.8626 对比 Specialist 0.8807）；但算力并未因共享而省钱：3 张 H100 NVL 跑 40,000 迭代耗时 5 h 26 min（16.3 GPU-h），反比 3 套单机 Specialist 合计 13.9 GPU-h 高出 17%。

| 接口 | 配置方案 | Unitree G1 存活率/回报 | AgiBot X2 Ultra 存活率/回报 | Booster T2 存活率/回报 | 机制与诊断注记 |
| --- | --- | --- | --- | --- | --- |
| Full motion | Specialist（单机专家） | 99.797% / 0.9306 | 99.818% / 0.9253 | 99.860% / 0.9448 | 三套独立训练共 13.9 GPU-h |
| Full motion | Unified（全统一共享） | 99.747% / 0.9358 | 99.891% / 0.9304 | 99.886% / 0.9398 | 单套共 16.3 GPU-h，X2/T2 存活率超单机 |
| Full motion | Shared-WM / Shared-Policy | 99.734%/0.9274；99.806%/0.9317 | 99.845%/0.9269；99.861%/0.9278 | 99.861%/0.9401；99.775%/0.9404 | 单模块共享均稳在 0.02 回报差内 |
| Full motion | G1 单机零样本迁移（目标/G1 参数） | – | 7.7%/0.213；87.7%/0.724 | 1.9%/0.048；1.6%/0.042 | T2 躯干 IMU 移至腰部偏航连杆后升至 64.0% / 83.4% |
| Five-point | Specialist / Unified | 99.849%/0.8807；99.729%/0.8626 | 99.841%/0.8689；99.880%/0.8774 | 99.857%/0.9014；99.852%/0.8890 | 稀疏五点回报降 0.04–0.07；G1 差 0.018 全场最大 |
| Five-point | G1 单机零样本迁移（目标/G1 参数） | – | 17.2%/0.264；76.8%/0.401 | 2.6%/0.047；2.1%/0.027 | 共享 WM 下 T2 移 IMU 后达 67.6%（目标）/ 74.2%（G1 参数） |

单机零样本迁移实验暴露了跨本体的真实物理雷区：G1 Specialist 直接迁往 Booster T2 时存活率骤降至 1.6%–2.6%，根因在于 T2 将 IMU 安装于躯干，而 G1/X2 锚点基准不同；仅把 T2 IMU 重映射到腰部偏航连杆（waist-yaw），无需重训即可将存活率拉回 64.0%–83.4%。

## 真机与消融验证边界

- 真机仅覆盖单一硬件：40,000 迭代 ONNX 共享权重目前仅在物理 Unitree G1 上跑通 Dance、Walk 与 PICO 遥操作（论文 §IV-E 记为五点接口，项目页标注略有差异待核验），AgiBot X2 Ultra 与 Booster T2 仍处 hardware pending。
- 无留出第 4 本体与模块消融：128,786 片段全属共同训练集，未测未见第 4 种人形的零样本泛化，附录 Appendix A-A 亦缺少单独剥离 FiLM 或潜指令对齐损失的消融实验。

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
