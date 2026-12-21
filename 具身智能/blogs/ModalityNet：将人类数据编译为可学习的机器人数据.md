---
title: "ModalityNet：将人类数据编译为可学习的机器人数据"
type: blog_digest
sector: "具身智能"
source: "Noitom Robotics · ModalityNet & World Compiler"
published_at: "2026-07-20"
raw_sha256: "ab453c5ec40e394f5be028fe1e40e7ddf2103b7f15da8778e9a5186618cfbe40"
material_version: "digest-material-ab453c5ec40e394f5be028fe1e40e7ddf2103b7f15da8778e9a5186618cfbe40@1"
origin_url: "https://modalitynet.com/"
trigger_source: "石麻笔记"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.8993
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "HiPHI-MOV & HiPHI-OM", "entity": "Noitom Robotics", "mechanism": "在万平米基地用光惯磁混合动捕采集全身与 HOI 交互真值，在 3m 高密度舱采集亚毫米追踪与柔性触觉，并用 1/20 数据先验微调 VLA/WAM 验证可学习性。", "metric_or_tradeoff": "开源 617.5h HiPHI(含 245.7h HOI)，非穿模率 98.1% 优于 HIMO 79.0%；重资产基地 Capex 较高", "source_url": "https://modalitynet.com/"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "World Compiler", "entity": "Noitom Robotics", "mechanism": "以 HiPHI 全模态真值训练人体先验时空补全编译器，通过刻意掩蔽深度或关节通道模拟便携头显稀疏输入，回溯校验还原误差与异构 Retargeting。", "metric_or_tradeoff": "尚未发布荒野 ITW+ 经编译后跑赢动捕或真机基准的开源定量评测表", "source_url": "https://modalitynet.com/"}]
---

<a id="digest-ab453c5ec40e394f"></a>
# ModalityNet：将人类数据编译为可学习的机器人数据

2026-07-20 · Noitom Robotics · ModalityNet & World Compiler · 有来源缺口

[本地原件归档](../../../raw/ab453c5ec40e394f5be028fe1e40e7ddf2103b7f15da8778e9a5186618cfbe40) · 固定材料版本 `digest-material-ab453c5ec40e394f5be028fe1e40e7ddf2103b7f15da8778e9a5186618cfbe40@1` · [一手原站](https://modalitynet.com/)

## 观点
- 观点：诺亦腾机器人 ModalityNet 与 World Compiler 切中具身数据采购真矛盾——瓶颈已转向低成本验证哪些小时数真能降低 VLA/WAM 损失并跨本体映射。万平米动捕基地筑造 HiPHI 真值底座再向便携头显编译逻辑自洽，但商业溢价仍待荒野独立评测兑现。
- 定义：先以高精度动捕验证可学习性（Learnability），再借人体先验将便携稀疏输入编译为全模态真值的具身数据基础设施。
- 背景与归属：综合 2026-07-20 创始人戴若犁专访与 2026-08-18 Episode 3（`arXiv:2608.16222`）开源进展；受访方系商业供应商，须区分开源实证与产能宣讲。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · 比如，NVIDIA最近发布的两个模型，SONIC](assets/auto_pdf_ab453c5e_p4.webp)
![原论文 p.5 · MOV数据采集方式示例](assets/auto_pdf_ab453c5e_p5.webp)
![原论文 p.17 · “具身数据公司本质上是在蒸馏物理世界和人类的能力，它的价值在于通过将各类传感器采集到的物理世](assets/auto_pdf_ab453c5e_p17.webp)
<!-- primary-visual-gallery:end -->

## 验证前置与三层采集体系

- 验收锚点切换：针对纯原始视频外包（~200 元/小时毛利见底、下游成功率常卡 40%）带来的 4–6 个月扯皮，团队（约百人，含 20+ 算法研究员）切出 1/100 至 1/10 资产先行微调 VLA、VPP 与 WAM，提出「1/20 开源验证、19/20 商业变现」。模态权重排位为 Vision > Tactile > Whole-body Pose > Hand Pose。
- 三层硬件：全身基地 HiPHI-MOV 落于深圳龙华约 10,000 m²（多套 20 m × 20 m 场地），光惯磁混合输出 BVH、21 处 6-DoF SMPL-X 与物体网格；近身舱 HiPHI-OM 为 3 m × 3 m，集成触觉、RGB-D、空间音频与温度；荒野设备 ITW/ITW+ 与 Ego Vision Plus 配双 210° 鱼眼与 4 颗 VSLAM 相机。
- World Compiler 退化校验：以 HiPHI 真值训练人体先验与三维前馈几何模型（对标 VGGT），测试时故意遮蔽深度或关节模拟稀疏输入，校验还原误差并完成多构型 Retargeting。

## Episode 3 实证与四条商业路线

- 开源质量兑现（`arXiv:2608.16222`）：Hugging Face 释放 617.5 小时（200.1M 帧 @ 90 Hz、132 演员、215 GB；含 371.8h 纯全身与 245.7h 覆盖 40 件 0.45–6.25 kg 物体的 HOI）。网格占用 1,443/1,620 优于 BONES-SEED（1,114/1,438）；P95 地面穿透 8 mm、悬空率 0.015%、漂移 64 mm/s；HOI 非穿模率 98.1%、贴合率 95.7%（远高于 HIMO 79.0% 与 OMOMO 50.4%）。3h 至 300h 扩增令 Unitree G1 在四个基准上 MPJPE 单调下降。
- 四条商业路线：诺亦腾重资产动捕向荒野编译溢出；Maxinsights（MaxSLAM 4.24 mm、融资 \$30M、交付 150 万h）强在海外直营但面临客户自建；By Crux / Eidon AI 揭示单目 \$5/h 难变现、触觉定价 \$100–\$120/h；Pico 4 Ultra / EgoScale 起量快但缺先验易卡 40%。

## 核查边界

- 本工作台核查确认：仿真 MPJPE 降低不等同复杂真机灵巧成功率；访谈所称 8,000+h 内部库与千万小时问询缺第三方审计，戴若犁亦坦承行业缺乏消化千万小时数据的算力。
- 截至 Episode 3 尚未释出 HiPHI-OM 开源包及 ITW+ 经编译器补全的开源评测集与真机消融。
- 本工作台推断：基地 Capex 沉重，编译器能否在独立荒野设备上守住误差并赢得付费仍是 2026–2027 年试金石。

- 数据集基准与合规管线（本工作台核查）：Episode 3 报告（arXiv:2608.16222）在 AMASS、BONES-SEED、Motion-X++ 与 LAFAN1 四个 DATASETS 基准上完成 Alignment、Annotation 与 Compatibility Assessment，并配套 Compliance Pipeline 以保障大规模人体动作数据的授权与物理一致性。

---

## 原文摘录与一手信源存证

> 石麻笔记在2024年用了10期和机器人数据相关的论文访谈来科普各类具身数据EP10 Robot Data第一季访谈总结，在2025年又用了10期和人类数据相关的论文访谈来科普机器人训练会用到的人类数据总结篇：Human Data—The “Key” to Robot Data，我一直认为数据是观察具身智能发展的一个哨点，对数据理解的深度，决定了一个具身模型公司的上限。
> — 原文摘录，PDF p.1；证据 `digest-material-ab453c5ec40e394f5be028fe1e40e7ddf2103b7f15da8778e9a5186618cfbe40-excerpt-1@1`

> 但遗憾的是，国内大多数具身模型公司，真正能够对数据有原生思考的并不多。所以，我们非常需要一个比模型公司更懂数据的数据公司，因为它可以极大地提升行业的整体水平。
> — 原文摘录，PDF p.1；证据 `digest-material-ab453c5ec40e394f5be028fe1e40e7ddf2103b7f15da8778e9a5186618cfbe40-excerpt-2@1`

> ModalityNet（https://modalitynet.com）是我认为可以加速整个具身智能行业发展，推动整个行业向前进步的一个数据工作；它是一个致力于构建全球最大的、以人为中心的具身智能全模态数据集。
> — 原文摘录，PDF p.1；证据 `digest-material-ab453c5ec40e394f5be028fe1e40e7ddf2103b7f15da8778e9a5186618cfbe40-excerpt-3@1`

一手材料：

- ModalityNet Motion Dataset Browser · ModalityNet / Noitom Robotics · [原站](https://modalitynet.com/) · [主体档案：Noitom Robotics](../entities/companies/Noitom%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1svYCZ-e2pD4fdJllS3pZtcSDRklLyes2/view?usp=drivesdk)
  材料版本 `digest-material-b466d00f8b24ecc81de2a4d1f3efd5e043df3fb6d80054d9be972d5b19e64994@1`；获取方式 `http_full_text_snapshot`。
  > Best viewed on desktop. Dataset playback and 3D viewers require a screen 1024 px wide or larger. — 原文提取
  > How humans move, captured in high fidelity: the motion prior. — 原文提取
- Episode 1. ModalityNet: The Art of Modalities in Human-Centric Data · Noitom Robotics · [原站](https://noitomrobotics.com/art-of-modalities/) · [主体档案：Noitom Robotics](../entities/companies/Noitom%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/12IIQSRwqG-o1tv4SVRkcfu29YsqFkiy9/view?usp=drivesdk)
  材料版本 `digest-material-69ff8ce0b8cd726eff9f1d9af2b627cad87b21dcc170d7950573edafbed93979@2`；获取方式 `http_full_text_snapshot`。
  > Compared to conventional AI systems, embodied intelligence necessitates a considerably richer and more diverse set of data modalities, encompassing vision, language, motion dynamics, tactile feedback, depth perception, mesh-level object tracking, scene reconstruction, audio signals, and beyond. — 原文提取
  > We propose ModalityNet — https://modalitynet.com, in tribute to the seminal contribution of ImageNet to modern computer vision, aspiring to serve as an embodied intelligence counterpart. — 原文提取
- Episode 2. The World Compiler: A Noitom Robotics Blueprint for the Next Infrastructure Layer of Physical AI · Noitom Robotics · [原站](https://noitomrobotics.com/world-compiler/) · [主体档案：Noitom Robotics](../entities/companies/Noitom%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1LiAShoWz0w_TtJs0ii3xslnQFmRbtNUU/view?usp=drivesdk)
  材料版本 `digest-material-5e9aaa9db1e330bf0ee69847c5a6d848a20f3a6dc6a55d79f0698d362ba64a7a@2`；获取方式 `http_full_text_snapshot`。
  > Every wave of AI has been unlocked by a new learnable representation. — 原文提取
  > Physical intelligence has not yet undergone this transformation. — 原文提取
- Episode 3. HiPHI: Designing the Motion Space for Humanoid Intelligence · Noitom Robotics · [原站](https://noitomrobotics.com/episode-3-hiphi-designing-the-motion-space-for-humanoid-intelligence/) · [主体档案：Noitom Robotics](../entities/companies/Noitom%20Robotics.md) · [本地原件](../../../raw/3112b539a3bd11bacb599f552e21ec9d74596c4951e0103734f46bb6e911e7dd)
  材料版本 `digest-material-3112b539a3bd11bacb599f552e21ec9d74596c4951e0103734f46bb6e911e7dd@1`；获取方式 `http_full_text`。
  > Humanoid intelligence requires learning over an enormous space of whole-body motions: walking, running, crawling, kneeling, carrying, pushing, pulling, kicking, and coordinating the whole body under diverse contact conditions. — 原文提取
  > Figure 1. Overview of HiPHI. A large-scale, high-fidelity dataset for humanoid learning. — 原文提取

归属与范围：完成专访（2026-07-20）与Noitom官网ModalityNet Episode 1/2及新增补抓Episode 3（2026-08-18，HiPHI arXiv:2608.16222）的交叉实证核查：证实团队已在Hugging Face兑现617.5小时/215 GB HiPHI开源（含245.7h 39.8% HOI、98.1%非穿模与95.7%贴合度领先HIMO 79.0%/OMOMO 50.4%），强有力背书其光学基地物理清洁度；同时对百万小时商业询问、ITW+荒野设备编译精度与HiPHI-OM实际开源留白设置严格核查缺口。

来源缺口：

- `not_disclosed`：World Compiler目前虽在Episode 2给出遮蔽真值校验思路，但尚无公开发表的开源代码、荒野ITW+编译后真实机器手/全身任务对比动捕真值的端到端定量误差报告（HiPHI-OM近身触觉库亦未同步开源）。
- `pending_verification`：访谈披露的8,000+小时内部存量、30万至100万小时（乃至海外1,000万小时）客户问询量、200 RMB/h行业外包成本线与百万小时明年产能计划均属于创始人商业口述，未见第三方审计采购合同及交付履约记录。

[返回赛道总览](../赛道总览.md#digest-ab453c5ec40e394f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
