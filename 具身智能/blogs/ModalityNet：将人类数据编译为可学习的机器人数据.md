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

- 观点：==具身智能的数据瓶颈在于可学习性（Learnability）与物理真值密度，决定规模化上限的是人类数据编译管线==；诺亦腾机器人（Noitom Robotics）通过 ModalityNet 开源 617.5 小时全身与手物交互数据并实证跨开源集的单调缩放效应，但精细手物触觉库与商业闭环仍未完全公开验证。
- 定义：ModalityNet 是面向具身策略的「人类数据编译器（World Compiler）」，通过物理约束重建把人类行为转化为可迁移机器人训练数据。
- 背景与归属：诺亦腾机器人创始人兼 CEO 戴若犁（Dr. Tristan Ruoli Dai）2026 年 7 月专访及 Episode 1–3 技术报告（arXiv:2608.16222），含商业数据商立场。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · 比如，NVIDIA最近发布的两个模型，SONIC](assets/auto_pdf_ab453c5e_p4.webp)
![原论文 p.17 · “具身数据公司本质上是在蒸馏物理世界和人类的能力，它的价值在于通过将各类传感器采集到的物理世](assets/auto_pdf_ab453c5e_p17.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

大量互联网视频与廉价外包采集在训练机器人策略时频频卡在约 40% 成功率瓶颈。戴若犁提出的真问题是：人类数据为何难以直接驱动具身模型收敛？其操作框架围绕「可学习性（Learnability）」展开，将训练数据有效性拆解为四条正面标尺与一条对立权衡轴：

- 监督信号质量（Supervision）：动作标签须具备毫米级几何真值，避免单目视频反推三维姿态引入系统性重投影噪声。
- 成败物理锚定（Grounding of success/failure）：轨迹须显式保留接触、力反馈与任务完成边界，使策略区分有效接触与悬空伪动作。
- 物理可预测性（Predictability）：人体与物体运动须满足连续动力学约束，减少穿模、漂浮与帧间抖动对世界模型的破坏。
- 跨本体可迁移性（Transferability）：人体运动须通过标准化骨架重定向至异构人形或双臂机器人；与之权衡的第五轴是视觉泛化性（Visual generalization），即棚拍高保真与开放野外背景间的天然张力。

在此框架下，诺亦腾将自身定位于世界编译器（World Compiler，把非结构化人类多模态记录编译为物理一致机器人语料的系统，文中简称 Compiler），推出 ModalityNet（多模态人体与交互数据基础设施，涵盖 Cross-Ontology Annotation / Compatibility 与 Sim-to-Real Alignment 的数据集 Datasets 管线）与日志化标定链路（LOG，全链路时空同步与物理质检规范）。团队同时给出按策略信息量排序的模态优先级：视觉（Vision）> 触觉（Tactile）> 全身姿态（Whole-body Pose）> 手部姿态（Hand Pose）。

低成本单目视频缺乏三维接触真值与物理约束 → 策略训练常在约 40% 成功率处停滞 → ==以混合动捕与物理编译器先筑高纯度底座，再反哺野外轻量采集==（失效边界：高纯度棚拍底座难以单独覆盖长尾视觉背景，须与野外数据混合训练）。

## 四层数据金字塔、Episode 3 开源集与 Scaling 实证

为平衡物理真值与视觉多样性，ModalityNet 构建四层数据金字塔，对应三大数据集产品：

- HiPHI-MOV（高精度全身与大物体移动交互库）：依托深圳龙华约 10,000 平方米基地与 20m×20m 动捕棚，融合光学-惯性-电磁混合传感，输出 BVH、21 末端 6-DoF SMPL-X 与物体网格，按 FrameNet 切分 22 框架 / 214 词元。
- HiPHI-OM（高精度精细手物操作库）：部署于 3m×3m 采集舱，同步采集亚毫米级手物追踪、手部触觉压力、第一视角与侧视 RGB-D、音频与温度，主攻灵巧手接触操作。
- ITW 与 ITW+（In-The-Wild，野外真实环境穿戴采集）：采用自研 Ego Vision Plus（双 210 度鱼眼 + 4 颗全局快门 VSLAM）配合稀疏绑带，走出实验室采集开放场景，再由基座模型编译补全物理真值。

2026 年 8 月发布的 Episode 3（arXiv:2608.16222）已在 Hugging Face 以 ModalityNet Open Research License v1.0 开源首批 HiPHI-MOV 数据：

- 规模与覆盖：总时长 617.5 小时（308.7 小时原始叠加左右镜像），含 2.001 亿帧 90 Hz 序列、132 名演员、215 GB；纯全身 371.8 小时，人-物交互（HOI）245.7 小时（39.8%，12 类 40 件物体，0.45–6.25 kg），46.3% 落在 Top-50 Frame-LU 之外。
- 物理洁净度：网格占据 1,620 格（BONES-SEED 为 1,438）、有效占据 1,443（vs 1,114）、长尾占比 14.1%（vs 10.7%）；P95 地面穿透 8 mm、悬空率 0.015%、漂移 64 mm/s；HOI 无穿模率 98.1%，近表面接触锚定率 95.7%（HIMO 79.0%、OMOMO 50.4%）。
- 缩放实证：在宇树 Unitree G1 重定向基准上，训练量由 3 小时增至 300 小时，跨 AMASS、BONES-SEED、Motion-X++、LAFAN1 四套外部集的平均每关节位置误差（MPJPE）持续单调下降。

高密度 90 Hz 混合动捕叠加 FrameNet 长尾规划 → 将 HOI 近表面锚定推升至 95.7% 并压低穿透至 8 mm → ==Unitree G1 3h 扩至 300h 实现跨四套外部基准 MPJPE 单调下降==（失效边界：当前缩放验证聚焦运动学重定向，尚未给出闭环灵巧手任务成功率）。

## 商业化切分、同业路线对照与未验证边界

诺亦腾约 100 人团队（含 20 余名研究员）采取「1/20 开源验证 + 19/20 商业交付」策略。横向对比全球具身数据供应链，各路线权衡如下：

| 机构 / 路线 | 采集形态与传感配置 | 公开价格 / 融资锚点 | 实测精度或主要短板 |
| --- | --- | --- | --- |
| 诺亦腾 ModalityNet | 光学-惯性-电磁棚拍（HiPHI）+ 鱼眼 VSLAM 野外（ITW） | 商业定制（1/20 开源 617.5h） | P95 穿透 8 mm、HOI 锚定 95.7%；触觉库未开源 |
| 常规外包视频标注 | 普通第一视角 RGB 录屏 + 人工切分 | 约 200 人民币/小时 | 缺三维力触真值，策略常卡在约 40% 成功率 |
| Maxinsights | 便携式多视角 MaxSLAM 空间追踪 | 公开融资约 \$30M | 定位误差约 4.24 mm，偏重视觉定位链路 |
| By Crux / Eidon AI | 单目普通采集与触觉手套分层众包 | 单目约 \$5/h；触觉 \$100–\$120/h | 低价缺接触真值，高价触觉难大规模铺量 |
| Pico 4 Ultra / EgoScale | 消费级 XR 头显第一视角采集 | 硬件边际成本低 | 手部遮挡与力反馈缺失，精细操作保真受限 |

## 交叉核查与口径边界

| 核查项 | 访谈或报告口径 | 边界与未验证点（本工作台核查） |
| --- | --- | --- |
| 开源完整度 | 提出 HiPHI-MOV/OM 与 ITW+ | 本工作台核查仓库：目前仅开源 617.5h HiPHI-MOV；HiPHI-OM 触觉库与编译版 ITW+ 尚未公开发布。 |
| 产能与需求 | 披露内部 8,000+h、规划年产 10 万 h 与百万 h 需求 | 本工作台核查：存量、产能与需求量级均来自创始人访谈口述，缺少独立审计与合同披露。 |
| 闭环验证 | 证明跨开源集 MPJPE 缩放收益 | 本工作台推断：MPJPE 下降证明运动学重定向有效，尚未提供真机端到端操作成功率对照。 |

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
