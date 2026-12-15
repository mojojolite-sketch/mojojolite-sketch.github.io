---
title: "现场｜CoRL现场李飞飞 × 苏姿丰：世界模型、算力与机器人的下一步"
type: blog_digest
sector: "具身智能"
source: "CoRL 2026 · Fei-Fei Li × Lisa Su 对谈"
published_at: "2026-11-12"
raw_sha256: "fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96"
material_version: "digest-material-fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96@1"
origin_url: "https://www.corl.org/program"
trigger_source: "具身纪元"
trigger_url: "https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w"
user_comments: "corl是啥，含金量高吗，我们有没有收录类似的大会？"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.6436
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Atlas", "entity": "World Labs", "mechanism": "从零预训练的多模态自回归扩散 Transformer（基于 Rectified Flow），以显式 3D 相机位姿序列为条件统一生成 1440p RGB 视频与深度、法线、3DGS 与 GLB 碰撞网格。", "metric_or_tradeoff": "Rapidata 盲测 1469 Elo 居首、Frameboy 蒸馏跑通 15 FPS（66.7 ms），但不内置接触动力学求解器。", "source_url": "https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "AMD 云边异构算力栈", "entity": "AMD", "mechanism": "采用云端 Instinct GPU + EPYC CPU 训练空间世界模型，边缘端由 CPU + Ryzen AI NPU + Xilinx Versal FPGA 协同执行传感器低延迟预处理与工业关节实时推理。", "metric_or_tradeoff": "1440p 扩散单卡功耗仍达 300W-700W 而机载预算仅 15W-100W；ROCm 仍缺对标 Isaac ROS + TensorRT 的端侧工具链。", "source_url": "https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "BEHAVIOR 基准", "entity": "Stanford", "mechanism": "面向家庭非结构化长程家务任务的评测基准，用于检验三维几何约束、遮挡一致性与与人类共处时的容错安全性。", "metric_or_tradeoff": "指出纯 VLM 末端轨迹存在深度尺度漂移与穿模缺陷，但家用高安全性与 99.99% 可靠性仍缺完整长程验证。", "source_url": "https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w"}]
---

<a id="digest-fcb359fd7cfec452"></a>
# 现场｜CoRL现场李飞飞 × 苏姿丰：世界模型、算力与机器人的下一步

2026-11-12 · CoRL 2026 · Fei-Fei Li × Lisa Su 对谈 · 有来源缺口

[本地原件归档](../../../raw/fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96) · 固定材料版本 `digest-material-fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96@1` · [一手原站](https://www.corl.org/program) · [触发线索（具身纪元）](https://mp.weixin.qq.com/s/CuhnoPBcC_F9qPmhXPoC7w)

> [!IMPORTANT]
> 用户关注点（TG）：corl是啥，含金量高吗，我们有没有收录类似的大会？

## 针对性追查与回应

### 定义、背景归属与实证边界

- ==CoRL 2026 李飞飞 × 苏姿丰专场与 Atlas 世界模型是什么（核心定义）==：在 2026 年第 10 届机器人学习大会（CoRL 2026）奥斯汀全体大会上，World Labs 联合创始人兼 CEO 李飞飞与 AMD 董事长兼 CEO 苏姿丰联合阐释了统一三维空间智能世界模型 Atlas 与"云端多 GW 集群预训练—端侧低功耗异构芯片推理"协同算力栈，旨在系统解决机器人环境状态表征、动作后果推演与长尾真实交互数据稀缺三大工程缺口。
- 背景与归属：会议主办与发布主体为 [CoRL 2026](https://www.corl.org/program)（10th Annual Conference on Robot Learning，2026-11-09 至 2026-11-12 于美国德克萨斯州奥斯汀举办，双盲同行评审依托 [OpenReview](https://openreview.net/group?id=robot-learning.org/CoRL/2026/Conference) 并归档于 [PMLR](https://proceedings.mlr.press/)）；2026-11-11 第三日全体大会由 UT Austin 教授、CoRL 2026 组织者兼李飞飞在斯坦福大学培养的首位机器人与具身智能博士生 Yuke Zhu 开场介绍，李飞飞（World Labs 联合创始人兼 CEO、斯坦福大学计算机科学红杉讲席教授及 Stanford HAI 联合主任）发表主题演讲，随后与苏姿丰（Advanced Micro Devices / AMD 董事长、总裁兼 CEO）在 UT Austin 与 Sony AI 教授 Peter Stone 主持下展开炉边对谈（Fireside Chat）。资本与商业归属上，AMD（NASDAQ: AMD，SEC CIK 0000002488）此前已通过 AMD Ventures 投资 World Labs（由李飞飞、Justin Johnson、Christoph Lassner、Ben Mildenhall 联合创立）并推进世界模型在 AMD Instinct GPUs 上的训练与推理优化；2026-09-28 双方宣布签署约 \$8.2B 全股票收购最终协议，预计 2026 年底完成监管交割，届时李飞飞将出任 AMD 执行副总裁（Executive Vice President / EVP）兼首席科学家（Chief Scientist）直接向苏姿丰汇报。
- 实证与边界：学术规模与门槛方面，CoRL 2026 共收到 2,094 篇 Active Submissions（接近历史均值 3 倍），录用 687 篇，总体录用率 32.8%（单轨 Oral Spotlights 仍保持高选拔标准），斯坦福学生共有 6 篇论文入选。模型基准方面，[World Labs Atlas](https://www.worldlabs.ai/blog/atlas-generate-and-interact-with-worlds)（2026-09-01 发布）可生成 1440p 分辨率、连贯时长超 60 秒的 RGB 视频帧与三维高斯溅射（3DGS）/碰撞网格；在 Rapidata 独立相机控制基准评测（涵盖 19 个前沿视频/世界模型、600 个固定提示词及约 500,000 次人工偏好判断）中，Atlas 获 1469 Elo 排名第一（高于 Google Gemini Omni Flash v1.2 的 1342 Elo 与 v1.1 的 1246 Elo）；实时交互蒸馏版本 Frameboy（Atlas in Real-time）实现 15 FPS（单帧 66.7 ms）。实证与披露边界方面：CoRL 2026 官方尚未公开本次炉边对谈的完整视频录像与逐字英文速记稿；Atlas 技术博客尚未放出完整 arXiv 论文权重及 7 个深度预测数据集 / 6 个 3DGS 重建数据集的逐表数值明细；World Labs 专注空间几何生成与可导出碰撞网格，将摩擦锥、布料自碰撞与执行器阻抗等接触动力学求解交给 Newton、Isaac Lab 与 MuJoCo 等专用物理引擎；AMD 收购案在会期尚待监管交割，Atlas 与 ROCm、Ryzen AI 及 Versal FPGA 在机器人实时控制中间件上的具体软件栈整合时间表与端侧实测功耗延迟参数均未披露。

> 口径与利益披露：依据 [CoRL 2026 官方议程](https://www.corl.org/program)、[World Labs 技术发布](https://www.worldlabs.ai/blog/atlas-generate-and-interact-with-worlds) 与 [AMD 官方收购公告](https://ir.amd.com/news-events/press-releases)，本次同台发生于 AMD 宣布约 \$8.2B 收购 World Labs 至交割前的窗口期，双方均具有将前沿三维/四维空间世界模型工作负载绑定 AMD 云边算力体系的商业动机，直接对标 NVIDIA 在 Isaac Sim/Lab、SimFoundry、Cosmos、GR00T 2 与 Jetson Thor/Orin 上的全栈机器人布局。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_fcb359fd_fig1.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig2.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig3.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig4.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig5.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig6.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig7.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig8.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig9.webp)
![触发稿配图](assets/auto_web_fcb359fd_fig10.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

#### 1. CoRL 2026 会议定位、评审机制与规模指标

- 会议归属与场地：CoRL 2026 为第 10 届机器人学习年度会议，主会于 2026-11-09 至 2026-11-11 在奥斯汀 Hilton Austin、UT Austin Bass Concert Hall 及 JW Marriott Austin 举行，2026-11-12 举办专题 Workshops（包含第 2 届 BEHAVIOR Challenge）。
- 评审与论文规模：大会在 [OpenReview](https://openreview.net/group?id=robot-learning.org/CoRL/2026/Conference) 采用双盲同行评审，正式论文集归档于 [PMLR](https://proceedings.mlr.press/)；本届共提交 2,094 篇有效稿件（约为历史均值的 3 倍），录用 687 篇，总体录用率为 32.8%，单轨 Oral Spotlights 延续高选择性。
- 工作区本体关联：本次开场人 Yuke Zhu 在工作区关系图谱中同时关联 UT Austin 教员与 NVIDIA GEAR Lab 联合负责人（涉及 GR00T 2 与 GR00T N1.5）；斯坦福大学亦已有 ACT、RT-H 及联合 NVIDIA 发布的 Cosmos Policy 等记录，本届 CoRL 2026 全体大会进一步凸显空间世界模型与具身策略学习在产学两界的交汇。

#### 2. Atlas 与 Marble 的空间智能架构及实证边界

- 三类机器人问题映射：李飞飞在题为《Atlas: A Unified World Model for Generation and Reconstruction》的演讲中，将世界模型映射到机器人落地的三项基础需求——环境状态理解与表征（Rendering）、动作后果预测（Planning）以及缓解真实交互长尾数据稀缺（Simulation）。
- Marble 与 Atlas 架构演进（"Viewpoint is All You Need"）：World Labs 于 2025 年底发布的 [Marble](https://www.worldlabs.ai/blog/atlas-generate-and-interact-with-worlds) 可从单张图像、多视角照片或文本提示生成持久、可导航的三维环境，支持同时导出 3D Gaussian Splatting（3DGS）视觉表征与可转入 OpenUSD 的低模 GLB 三角碰撞网格，对接 NVIDIA Isaac Sim 与 MuJoCo 仿真器。2026-09-01 发布的下一代基础模型 Atlas 从零预训练为原生全模态自回归矫正流扩散 Transformer（Multimodal Autoregressive Rectified-Flow Diffusion Transformer），以显式三维相机位姿（3D camera pose）作为条件，接收文本、单图/稀疏/稠密多图、视频、深度图、灰盒布局（greybox layouts）及三维结构信号输入，联合建模空间与时间一致性，输出 1440p RGB 视频帧（连贯时长超 60 秒）并重建 3DGS、点云与碰撞网格。
- 重建—生成连续谱（Reconstruction-Generation Continuum）实测：演讲以 Stanford Main Quad 地面照片展示模型随输入密度变化的特性——输入 2 张照片时柱廊主要依靠模型生成补全；输入 8 张照片可还原大致庭院布局，但未覆盖视角的 Memorial Church 缺失；输入 33 张涵盖教堂视角的地面照片可完成完整三维重建，并合成航拍俯视视角。现场还演示了 8 张照片公寓重建、单图 3DGS 生成、双场景无缝拼接、灰盒转 RGB 场景合成及 3 部 iPhone 拍摄的动态 4D"子弹时间"重建。
- 独立相机控制与三维视觉基准：在 Rapidata 独立相机控制基准（19 个视频/世界模型、600 个固定提示词、约 500,000 次人工偏好投票）中，Atlas 取得 1469 Elo 居首，高于 Google Gemini Omni Flash v1.2（1342 Elo）与 v1.1（1246 Elo）。在 7 个深度预测数据集与 6 个 3DGS 重建误差数据集上，Atlas 与 Pi3X、VGGT、Depth Anything、MapAnything 等专用三维视觉基线进行了对比（各数据集逐表分数尚未在公开博客释出）。
- 实时蒸馏与物理仿真边界：Atlas 的实时交互蒸馏版本 Frameboy（Atlas in Real-time）运行速率达 15 FPS（单帧 66.7 ms），早期机器人测试聚焦室内导航仿真及与外部 real-to-sim-to-real 操作流水线耦合。在具身 AI 栈分工上，World Labs 专注持久三维空间几何、照片级视图合成与可导出碰撞网格，主动将接触丰富的刚体与柔性体动力学求解（摩擦锥、布料自碰撞、执行器阻抗）留给 Newton、Isaac Lab 与 MuJoCo 等专用物理引擎，避免以 VLM 启发式参数猜测替代经校准的物理仿真。

#### 3. 硬件-模型-系统协同设计与多尺度算力栈

- 并购驱动的全栈协同：根据 [AMD 2026-09-28 官方披露](https://ir.amd.com/news-events/press-releases)，约 \$8.2B 全股票交易将把 World Labs 研发与工程团队整体纳入 AMD，双方在 CoRL 2026 对谈中明确以硬件-模型-系统协同设计（Hardware-Model-System Co-Design）为主线，用世界模型负载牵引 AMD 算力软硬件迭代。
- 具身智能架构多元化：对谈双方判断 VLM/LLM 驱动机器人正处于拐点，但 System 2 推理与物理 AI 难题仍未解决；垂直行业应用将组合使用前沿基础模型与低功耗、低延迟的专用模型，在单一整体式模型之外构建分层协同系统。
- 云端集群到端侧芯片的多尺度算力：云端由多 GW 级 AMD Instinct GPUs 与 EPYC CPUs 集群支撑三维/四维世界模型预训练；端侧则依靠已在工业机器人与自动化场景部署的 Xilinx/AMD Versal FPGAs、自适应 SoC、嵌入式处理器及 Ryzen AI 引擎满足严格功耗与实时延迟约束。
- 公共研究算力倡议与能耗类比纠偏：围绕 2019 年 NAIRR（National AI Research Resource）倡议以来学术界公共算力投入不足的瓶颈，AMD 承诺向高校机器人研究者开放算力配额与开放生态支持。李飞飞同时指出，将人类大脑约 20W 的运行时推理功耗直接等同于数据中心预训练能耗属于认知误区，生物智能已将数十亿年的演化能量支出分摊在前序过程中。

### 横向对比

| 维度 | World Labs + AMD 协同路线 | NVIDIA 机器人全栈生态（对标参考） |
| --- | --- | --- |
| 世界模型与策略层 | Marble（3DGS/GLB/OpenUSD 导出）+ Atlas（1440p 自回归矫正流扩散）+ Frameboy（15 FPS / 66.7 ms） | Cosmos 世界基础模型 + GR00T 2 / GR00T N1.5 |
| 物理仿真职责切分 | 仅输出三维空间几何与碰撞网格，接触动力学交由 Newton / Isaac Lab / MuJoCo 求解 | Isaac Sim / Isaac Lab / SimFoundry 一体化仿真与合成训练 |
| 云端训练算力 | 多 GW 级 AMD Instinct GPUs 集群 + EPYC CPUs（\$8.2B 收购协同优化） | NVIDIA 数据中心 GPU 集群 |
| 端侧部署芯片 | Xilinx/AMD Versal FPGAs、自适应 SoC、嵌入式处理器、Ryzen AI | Jetson Thor / Jetson Orin |
| 学术与生态立场 | 承诺向高校机器人研究者配额算力（回应 NAIRR 缺口）、强调开放生态与异构分层 | 垂直整合软硬件闭环栈 |

### 观点

- ==观点==：本工作台推断，AMD 以约 \$8.2B 全股票收购 World Labs 并在 CoRL 2026 主会共同定位"云端多 GW 训练—端侧 FPGA/Ryzen AI 推理"路线，核心工程意义在于以显式三维几何生成解耦物理动力学引擎、并借助工业自动化存量嵌入式芯片切入 NVIDIA 全栈闭环之外的异构替代路径；后续该路线能否转化为真机部署优势，将取决于 2026 年底交割后 Atlas 与 ROCm 及端侧实时控制中间件的软件栈落地进度，以及 15 FPS（66.7 ms）交互蒸馏模型与高频力控策略之间的接口实测表现。

---

## 原文摘录与一手信源存证

> 讲者： 李飞飞 、 苏姿丰 （ Lisa Su ）。开场介绍人： Yuke Zhu ；对谈主持人： Peter Stone 。
> — 原文摘录，文字段落 1；证据 `digest-material-fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96-excerpt-1@1`

> 机器人有三个核心问题，对应世界模型的渲染、规划和仿真。 李飞飞 从“给定世界状态、目标和机器人，此刻应该做什么”出发，提出理解并表示环境、预测动作后果并规划动作，以及补足长尾场景数据三个问题。它们分别联系到 rendering、planning、simulation；三者彼此关联，可以走向统一。
> — 原文摘录，文字段落 2；证据 `digest-material-fcb359fd7cfec452d4817188a39ad2e0cce3c1304c4fc26c5af2871d80b1da96-excerpt-2@1`

一手材料：

- CoRL 2026 (10th Conference on Robot Learning, Austin) Keynote & Fireside Chat: Fei-Fei Li (World Labs) × Lisa Su (AMD) · CoRL 2026 · Fei-Fei Li × Lisa Su 对谈 · [原站](https://www.corl.org/program) · [主体档案：Peter Stone](../entities/people/Peter%20Stone.md) / [主体档案：Yuke Zhu](../entities/people/Yuke%20Zhu.md) / [主体档案：李飞飞 (Fei-Fei Li)](../entities/people/%E6%9D%8E%E9%A3%9E%E9%A3%9E%20%28Fei-Fei%20Li%29.md) · [本地原件](../../../raw/da2a9b642e13355199453ee13c76e5af7f4886454e95c773e5ffcba5ff3f15c2)
  材料版本 `digest-material-da2a9b642e13355199453ee13c76e5af7f4886454e95c773e5ffcba5ff3f15c2@1`；获取方式 `workbench_verified_event_dossier`。
  > - Dates & Location: November 9–12, 2026 (Main Conference: Nov 9–11; Workshops: Nov 12), Austin, Texas (Hilton Austin, Bass Concert Hall at UT Austin, JW Marriott Austin). — 原文提取
  > \* Total Active Submissions: 2,094 papers (nearly 3x historical average). — 原文提取
- World Labs: Atlas & Marble 3D Spatial Intelligence Models · World Labs · [原站](https://www.worldlabs.ai/blog/atlas-generate-and-interact-with-worlds) · [主体档案：World Labs](../entities/companies/World%20Labs.md) · [本地原件](../../../raw/920e4e0c1b2308feba34936504e8d763deeab490fd901181c0495e2390320e7f)
  材料版本 `digest-material-920e4e0c1b2308feba34936504e8d763deeab490fd901181c0495e2390320e7f@2`；获取方式 `primary_dossier_verified_snapshot`。
  > - Organization: World Labs (https://www.worldlabs.ai/), co-founded by Fei-Fei Li, Justin Johnson, Christoph Lassner, and Ben Mildenhall. — 原文提取
  > 1) Marble (Late 2025): Multimodal 3D world model generating persistent, navigable 3D environments from single images, multi-view photos, or text prompts. — 原文提取
- AMD Definitive Agreement to Acquire World Labs (\$8.2B All-Stock Transaction) · AMD · [原站](https://ir.amd.com/news-events/press-releases) · [主体档案：AMD](../entities/companies/AMD.md) · [本地原件](../../../raw/d56eb45153c768de324c52f61cd677c6dae89316af96cdb09fc0f5596e895787)
  材料版本 `digest-material-d56eb45153c768de324c52f61cd677c6dae89316af96cdb09fc0f5596e895787@1`；获取方式 `workbench_verified_deal_dossier`。
  > \* Transaction Structure: Definitive agreement for an all-stock acquisition valued at approximately \$8.2 billion. — 原文提取
  > \* Expected Closing: By the end of calendar year 2026, subject to customary regulatory approvals (in-progress during the Nov 11, 2026 CoRL Austin Fireside Chat). — 原文提取

归属与范围：微信原文为公众号「具身纪元」作者 Marilyn Liu 在奥斯汀 CoRL 2026 Day 3 现场的一手旁听速记；本工作台已穿透核实上游 CoRL 2026 官方议程（Yuke Zhu 介绍、李飞飞 Keynote、苏姿丰炉边对谈、Peter Stone 主持）、World Labs 官方 Atlas 技术报告（2026-09-01）及 AMD 约 82 亿美元全股票收购 World Labs 官方交易公告（2026-09-28），并将 CoRL、RSS、ICRA、IROS、Hot Chips、CVF 六大同行评议顶会论文集（role=data）结构化补齐至工作台信源库。

来源缺口：

- `not_disclosed`：CoRL 2026 官方尚未公开李飞飞 × 苏姿丰炉边对谈的完整官方视频录像与逐字英文速记稿；World Labs Atlas 官方技术博客虽给出 Rapidata 1469 Elo 与 15 FPS 指标，但尚未放出完整 arXiv 论文权重及 7 个深度数据集 / 6 个 3DGS 数据集的逐表数值明细。 [线索](https://www.corl.org/program)
- `not_disclosed`：AMD 82 亿美元收购 World Labs 预计 2026 年底交割，双方尚未披露 Atlas 世界模型与 AMD ROCm / Ryzen AI / Versal FPGA 在机器人实时控制中间件上的具体软件栈整合时间表与端侧实测功耗延迟参数。 [线索](https://ir.amd.com/news-events/press-releases)

[返回赛道总览](../赛道总览.md#digest-fcb359fd7cfec452) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
