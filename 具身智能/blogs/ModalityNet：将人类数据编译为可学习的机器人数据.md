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

- 观点：诺亦腾机器人（Noitom Robotics）的 ModalityNet 与 World Compiler 切中了 2026 年具身数据采购的真矛盾——瓶颈已从“采不到视频”转向“无法低成本验证哪些小时数能真正降低 VLA/WAM 损失并跨本体映射”；先用万平米动捕基地筑造 HiPHI 真值底座再向便携头显编译的逻辑自洽，但商业溢价仍待 World Compiler 荒野独立评测与客户真实算力预算兑现。
- 定义：ModalityNet 与 World Compiler 是诺亦腾推进的具身多模态数据基础设施，先以高精度动捕基地验证数据可学习性（Learnability），再借助人体先验将便携设备稀疏信号编译为全模态物理真值。
- 背景与归属：整理自 2026-07-20 对诺亦腾创始人戴若犁的专访，并结合 2026-08-18 官方 Episode 3（`arXiv:2608.16222`）开源进展对账；受访人为商业数据供应商创始人，须区隔开源实证与产能宣讲。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · 比如，NVIDIA最近发布的两个模型，SONIC](assets/auto_pdf_ab453c5e_p4.webp)
![原论文 p.5 · MOV数据采集方式示例](assets/auto_pdf_ab453c5e_p5.webp)
![原论文 p.17 · “具身数据公司本质上是在蒸馏物理世界和人类的能力，它的价值在于通过将各类传感器采集到的物理世](assets/auto_pdf_ab453c5e_p17.webp)
<!-- primary-visual-gallery:end -->

## 验证前置机制、三层硬件轴线与 World Compiler

- “1/20 开源验证、19/20 商业变现”：针对纯原始人类视频外包（约 200 元/小时毛利见底且模型成功率常卡在 40%）引发的 4–6 个月交付扯皮，诺亦腾保留约百人团队（含 20+ 算法研究员），切出 1/100 至 1/10 资产先行微调 VLA、VPP 与 WAM，以可量化 Learnability 取代小时数作验收锚点。
- 模态权重排序为 Vision > Tactile > Whole-body Pose > Hand Pose（接触阶段可依柔性顺应微调，不必盲目堆手部毫米精度）。
- 三层采集硬件体系：全身动捕矩阵 HiPHI-MOV 落于深圳龙华约 10,000 平米基地（多套 20 m × 20 m 场地），借 FrameNet 语义动词与 LLM 生成脚本，以光惯磁混合动捕输出 BVH、21 处末端 6-DoF SMPL-X 及标定 Object Mesh/Trajectory。
- 近身交互舱 HiPHI-OM 为 3 m × 3 m 高密度舱（造价近大场馆级），集成亚毫米光惯磁、重耐用量程的柔性触觉、RGB-D、空间音频与温度；荒野便携设备 ITW/ITW+ 与 Ego Vision Plus 配双 210° 鱼眼相机与 4 颗全局快门黑白 VSLAM 传感器实现全天续航。
- World Compiler 退化回溯验证：先以全模态 HiPHI 真值训练基于 Human Prior 与三维前馈几何模型（对标 VGGT）的时空补全编译器；验证时故意遮蔽 HiPHI 深度或关节通道以模拟 ITW+ 稀疏输入，校验还原误差并同步完成多构型 Retargeting（区隔仅输出单模态身体位姿、服务 SONIC 的 Bones Studio）。

## Episode 3 实证核查与商业数采路线横评

- HiPHI 开源兑现与物理清洁度：2026-08-18 Episode 3（`arXiv:2608.16222`）在 Hugging Face 开源 617.5 小时（200.1M 帧 @ 90 Hz、132 名演员、215 GB；含 308.7h 原始镜像扩增、371.8h 纯全身与 245.7h/39.8% 覆盖 40 件 0.45–6.25 kg 物体的 HOI 交互、46.3% 长尾复杂动作）。
- 实测网格占用率 1,443/1,620 胜出 BONES-SEED（1,114/1,438），P95 地面穿透 8 mm、悬空率 0.015%、漂移 64 mm/s；HOI 非穿模率 98.1% 与近地贴合率 95.7% 远超 HIMO（79.0%）与 OMOMO（50.4%）。
- 在 3h 至 300h 数据扩增实验中，引入该语料使 Unitree G1 控制策略在 AMASS、BONES-SEED、Motion-X++ 与 LAFAN1 四个基准上的 MPJPE 均呈单调下降。
- 四条商业数采路线定位：诺亦腾押注重资产动捕底座向荒野编译溢出；Maxinsights（MaxSLAM 4.24 mm、融资 \$30M、宣称交付 150 万h）强在海外直营交付但承压于客户自建；By Crux / Eidon AI 复盘揭示单目 \$5/h 已难变现、高保真触觉定价 \$100–\$120/h；Pico 4 Ultra / EgoScale 等现成头显起量快，但缺高精先验时常卡在 40% 上限。
- 行业痛点与可学习性前置验证：针对传统纯原始视频外包约 200 元/小时毛利见底、且交付 4–6 个月后因瑕疵导致下游模型 Loss 停滞与成功率卡在 40% 的后验扯皮，诺亦腾保留约百人团队（含 20 余名算法研究员），切出 1/100 至 1/10 资产先行微调 VLA、VPP 与 World Action Models（WAM），以可学习性（Learnability）替代单纯小时数作为验收锚点。
- 模态工程排位与开源兑现：创始人戴若犁提出 Vision > Tactile > Whole-body Pose > Hand Pose 的权重排序，认为接触阶段依赖柔性触觉与物理顺应，不必盲目堆砌手部毫米级绝对位姿。
- 2026 年 8 月 Episode 3（arXiv:2608.16222）在 Hugging Face 开源 617.5 小时 HiPHI-MOV（200.1M 帧 @ 90 Hz、132 名演员、215 GB）及 245.7 小时 HOI 数据，兑现了 7 月开源承诺。

## 交叉核查与口径边界

- 本工作台核查确认：617.5h HiPHI 开源质量指标过硬，但“仿真跟踪 MPJPE 降低”不等同于复杂真机灵巧操作成功率；且访谈所称 8,000+h 内部库与“百万/千万小时海外问询”缺第三方审计，戴若犁亦坦承市场缺乏消化千万小时数据的 GPU 算力。
- 截至 Episode 3，官方尚未释出 HiPHI-OM 开源包及 ITW+ 荒野数据经 World Compiler 补全后的开源评测集与真机消融表。
- 本工作台推断：万平米基地 Capex 沉重，编译器能否在独立荒野设备上守住误差并赢得客户真金白银买单，仍是 2026–2027 年关键试金石。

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
