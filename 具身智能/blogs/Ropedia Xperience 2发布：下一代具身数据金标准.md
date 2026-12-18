---
title: "Ropedia Xperience 2 拆解（arXiv:2611.17060）：KOSMO + HOMIE 两阶段米制配准与 3D 紧致检测短板"
type: blog_digest
sector: "具身智能"
source: "Ropedia Official Release · GitHub & HuggingFace (arXiv:2611.17060)"
published_at: "2026-11-13"
raw_sha256: "4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4"
material_version: "digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4@1"
origin_url: "https://ropedia.com/xperience/2-research/"
trigger_source: "Ropedia"
trigger_url: "https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ"
trigger_title: "Ropedia Xperience 2发布：下一代具身数据金标准"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
secondary_topics: ["数据采集与数据基建"]
topic_confidence: 0.4897
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "xperience-register / Ropedia Batch 1", "entity": "Ropedia", "mechanism": "开源 Apache-2.0 配准工具 xperience-register CLI 将 HOMIE 录制位姿配准至 KOSMO 重力对齐坐标系；首期上线 126 场景（约 1.07 TB）。", "metric_or_tradeoff": "CC BY-NC 4.0 禁止商用，首期文件未预合并扫描与 SLAM 坐标系，LMM 动作标注存在物体名称/数量误标。", "source_url": "https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Ropedia Real-to-Sim & 7-Step Office Eval", "entity": "Ropedia", "mechanism": "交互研究页构建 107 物体（73 可交互）Real-to-Sim 住宅并新增办公室饮水机 7 步长程生成（43 项检查），水流按阀门角度规则模拟。", "metric_or_tradeoff": "107 物体重建中位误差 2.5 cm（79% <= 5 cm），7 步任务 7/7 通过，但非真实流体仿真且无真机策略微调增益对比。", "source_url": "https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ"}]
---

<a id="digest-4868b8ab971fb4a3"></a>
# Ropedia Xperience 2 拆解（arXiv:2611.17060）：KOSMO + HOMIE 两阶段米制配准与 3D 紧致检测短板

2026-11-13 · Ropedia Official Release · GitHub & HuggingFace (arXiv:2611.17060) · 有来源缺口

[本地原件归档](../../../raw/4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4) · 固定材料版本 `digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4@1` · [一手原站](https://ropedia.com/xperience/2-research/) · [触发线索（Ropedia）](https://mp.weixin.qq.com/s/FZInKyb7mgFxeuDwlDwjFQ)

## 观点

- 观点：Ropedia Xperience 2（arXiv:2611.17060）以手持 LiDAR 静态建图叠加第一视角穿戴采集与开源配准管线，==交付 1,589 个真实家居场景与 131 小时交互视频，却在 20 场景三项基准上暴露前沿 3D 重建、目标检测与空间问答仍存在严重度量断层==。
- 定义：一套面向具身空间智能的双级单人真实场景数据基建与评测基准，涵盖静态几何、动态第一视角视频、手部/全身姿态标注及四条机器人复用验证。
- 背景与归属：Ropedia 联合 Hao Li、Zhaoxi Chen、Fangzhou Hong 与 Ziwei Liu 于 2026-11 发布，配准工具 `xperience-register` 采用 Apache-2.0 协议，数据集遵循 CC BY-NC 4.0 协议。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1 | Ropedia Xperience 2 overview. The pipeline can register egocentric HOMIE r…](assets/auto_pdf_4868b8ab_fig1.webp)
![原论文 p.3 · Figure 2 | From composite-scene modalities to robot data. Left: scene assets from the…](assets/auto_pdf_4868b8ab_fig2.webp)
![原论文 p.4 · Figure 3 | Overview of data collection. (a) Before capture, each scene (Level 1) is a…](assets/auto_pdf_4868b8ab_fig3.webp)
![原论文 p.6 · Figure 4 | Tasks by scene and action in the collection inventory. (a, b) Number of ta…](assets/auto_pdf_4868b8ab_fig4.webp)
![原论文 p.7 · Figure 5 | Egocentric recordings registered into 3D Gaussian scene scans. Top: synchr…](assets/auto_pdf_4868b8ab_fig5.webp)
![原论文 p.10 · Figure 6 | QC decisions and released-scene composition. Of 1,610 completed, graded s…](assets/auto_pdf_4868b8ab_fig6.webp)
![原论文 p.10 · Figure 7 | Released scene grades, Delete decisions, and collection sites. Left: coun…](assets/auto_pdf_4868b8ab_fig7.webp)
![原论文 p.14 · Figure 8 | Real-to-sim conversion of a scanned scene. (a) The converted simulator sc…](assets/auto_pdf_4868b8ab_fig8.webp)
![原论文 p.15 · Figure 9 | Human-robot retargeting in a 3D scan. Left: one frame of a HOMIE recordin…](assets/auto_pdf_4868b8ab_fig9.webp)
![原论文 p.16 · Figure 10 | Virtual teleoperation in a converted scene. (a) The operator setup, with…](assets/auto_pdf_4868b8ab_fig10.webp)
![原论文 p.16 · Figure 11 | Long-horizon trajectory generation. Rollouts of one eight-subtask task i…](assets/auto_pdf_4868b8ab_fig11.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

当前前沿多模态模型在纯导航任务上已逼近实用，但在真实家居长程操作中仍频频失手：作者在 RoboDojo 42 项真实室内任务上实测 GPT-6 Astra，整体成功率仅 22.48%（RxR 导航 92%、HM3D 82%，但 11 项插头插拔任务全员 0 成功，23 项导航搜索仅通过 9 项）。症结在于既有具身数据割裂为两段：一端是缺乏人类精细手物交互的纯静态 3D 扫描，另一端是缺少厘米级全局场景坐标的第一视角穿戴视频。Xperience 2 设计了两级单操作员（single-operator）采集与对齐管线来弥合断层：
- Level 1 静态建图：单人手持禾赛（HESAI）KOSMO 激光雷达扫描器（配 2 路鱼眼 + 2 路广角卷帘快门相机，rolling shutter 逐行曝光在高速运动时易产生果冻畸变），经 COLMAP 稀疏重建产出稠密网格 `mesh.obj` 与 0 阶 3D 高斯泼溅（0th-order 3DGS，用不带视角相关球谐光影的高斯椭球表征静态场景）。
- Level 2 动态交互采集：佩戴自研 HOMIE Gen 2 头显（4 路 1920×1088 全局快门鱼眼相机，30 fps，硬件同步误差 <50 µs，配 200 Hz IMU 与 4 声道音频，标定重投影误差 <0.5 px），同步输出 1452×824 去畸变针孔图、480×272 深度图、30 Hz MANO 21 关节手部网格、EgoAllo 52 关节 SMPL-H 全身姿态（腿部由上身运动先验推断，无下肢穿戴传感器）以及 LMM 语义动作标注。
- 跨级配准管线 `xperience-register`（Apache-2.0）：提取 SIFT 特征经 RANSAC 与 PnP 求解动态帧位姿，再用 Umeyama 算法拟合全局相似变换（轨迹跨度 >=2.5 m 时启用尺度求解）；硬质检通过线（PASS）为中位平移误差 <=5 cm、P90 <=12 cm、重力倾角 <=2°、ICP 误差 <=10 cm 且 <=2°；有效帧 <8 或误差 >30 cm 直接判 FAIL。该单一全局刚体/相似变换无法消除长轨迹内部的局部 SLAM 漂移。

全库共采集 1,780 个原始场景，经人工质检裁定 1,610 个，最终留存 1,589 个（留存率 98.7%：Perfect 148 个占 9.3%、Usable 934 个占 58.8%、Reuse 507 个占 31.9%），删除 21 个（门体开关形变 12、重建失败 8、移动行人或车辆 1）。留存场景覆盖 596 处独立地点、74 类任务、4,230 段视频切片、总计 131 小时，其中室内家居占 1,389 个（87.4%，卧室 637 与客厅 339 合计 61.4%；厨房 81.6% 与浴室 58.0% 因反光及窄空间落入 Reuse 档）。

## 二十场景三项基准断层与四条下游复用实测

在 20 个精选基准场景（15 室内 + 5 室外）上评测主流空间模型，各项能力仍距真机闭环存在显著鸿沟：

| 评测维度 | 领跑模型与最佳成绩 | 其余基线与失效现象 | 工程含义 |
| --- | --- | --- | --- |
| 几何与深度重建 | `π^3` ATE 0.3916–0.4569 m、5 cm F-score 0.3901；DA3-Giant Dense AUC@30° 0.8074 | CUT3R 随序列拉长从 0.4103 跌至 0.0625；DUSt3R、MASt3R、MASt3R-SLAM 全部显存溢出（OOM） | 真实长序列室内建图仍卡在显存墙与分米级漂移 |
| 开放词汇 3D 检测 | Boxer 录得 AP25 24.69%、AP50 6.09%、mIoU@0.25 49.48% | 其余 6 个基线 AP25 全部低于 7%；LLaVA-3D 与 SceneScript 直接 0% | 真实杂乱家居对 3D 边界框精度近乎毁灭性打击 |
| 空间问答（500 题） | Gemini-2.5-Pro 74.20%、GPT-6 Astra High 71.80% | HoliWorld-VL-4B 67.80%、Qwen2.5-VL-72B 60.40%；绝对距离题 <=33.33%、平移估计 <=54.76% | 大模型擅长定性语义，缺乏厘米级度量空间直觉 |

作者进一步用 Xperience 2 数据跑通四条机器人下游复用链路，验证场景资产可落地性：
- Real-to-Sim 资产化：将静态网格转为可交互仿真环境，共重建 217 件物体（Web 公开展示子集含 107 件物体、其中 73 件带铰接可交互部件）。
- 人形全身重定向（Retargeting）：在长达 10.3 分钟、底盘移动 96 米的连续家居轨迹上，指尖中位跟踪误差 0.40–0.55 cm（P95 <2 cm），速度与力矩约束满足率达 90%/89%，零力矩点（ZMP，判断双足是否倾倒的静态稳定边界指标）余量 >=0.46 cm。
- VR 遥操与策略代码生成（Code as Policy）：支持 VR 水壶倒水等灵巧遥操；在 Code as Policy 验证中，8 子任务场景跑出 30/30 满通（单次执行 2.2 分钟，对应前期规划计算 10–16 分钟），办公室 7 子任务场景耗时 2.9 分钟，完成 135 ml 液体倒取与 43 次状态校验。

## 工程边界与可复现条件

| 核查项 | 论文宣称口径 | 本工作台一手核查与边界 |
| --- | --- | --- |
| 开源实际体量 | 1,589 个留存场景、131 小时交互 | Hugging Face 首批（Batch 1）实际仅释出 126/1,589 场景（约 1.07 TB），且各场景坐标系未全局合并。 |
| 商用与许可红线 | 配准代码与数据集开放共享 | `xperience-register` 为 Apache-2.0，但数据集本体受 CC BY-NC 4.0 约束，商业具身团队无法直接用于闭源模型训练。 |
| 质检数据修补口径 | 1,610 裁定、98.7% 留存 | 本工作台核查元数据发现 91 条缺失质检记录被默认覆写为 Usable，另有 33 条冲突标注采取择优（best-of）裁决。 |
| 精度与物理边界 | 配准 PASS 线中位 <=5 cm | 5 cm 误差足以支撑导航与粗抓放，但对毫米级插拔装配明显偏粗；下肢 SMPL-H 系算法推断，缺乏真实足底接触与力觉通道。 |

---

## 原文摘录与一手信源存证

> 当前发布的1,589个场景覆盖12类真实空间，其中住宅内部场景有1,389个，占87.4%；卧室和客厅合计976个，占61.4%。整体采集共覆盖596处地点，其中443处为整户住宅（地点数量采用整体采集统计，与本次发布的场景数量分别计算）。
> — 原文摘录，文字段落 1；证据 `digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4-excerpt-1@2`

> 表现最好的模型Boxer，AP@0.25为24.69%，AP@0.5为6.09%。真实环境中的精确定位仍然困难，也凸显了更多开放真实场景数据的需求：让训练与评测覆盖更广泛的布局、遮挡和物体差异，并为模型提供可靠的三维标注。
> — 原文摘录，文字段落 2；证据 `digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4-excerpt-2@2`

一手材料：

- Ropedia Xperience 2 — Official Interactive Research Page · Ropedia Research Team · [原站](https://ropedia.com/xperience/2-research/) · [主体档案：Ropedia](../entities/labs/Ropedia.md) · [本地原件](../../../raw/3106c503f6f51969a3ccab053ffa8996ff355bed3dcfabd519cfde5f8cb987a2)
  材料版本 `digest-material-3106c503f6f51969a3ccab053ffa8996ff355bed3dcfabd519cfde5f8cb987a2@1`；获取方式 `http_full_text`。
  > A handheld LiDAR scanner captures the whole space in one pass, in 3D and at metric scale. — 原文提取
  > Then the operator wears HOMIE Gen 2 and records every task assigned to the scene. — 原文提取
- Ropedia/Ropedia-Xperience-2: Scene Registration CLI & Official Repository · Ropedia (GitHub) · [原站](https://github.com/Ropedia/Ropedia-Xperience-2) · [主体档案：Ropedia](../entities/companies/Ropedia.md) · [本地原件](../../../raw/e7dc2e6e0eb0393fcb57b7e8876847e8678bea06cb17ca0d65de030a98050b4f)
  材料版本 `digest-material-e7dc2e6e0eb0393fcb57b7e8876847e8678bea06cb17ca0d65de030a98050b4f@1`；获取方式 `http_full_text`。
  > Align a processed \*\*HOMIE recording → KOSMO scene\*\* and export trajectories and estimated hand/body motion in the scene frame. — 原文提取
- ropedia-ai/Ropedia-Xperience-2 Hugging Face Dataset Card · ropedia-ai (Hugging Face) · [原站](https://huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2) · [主体档案：Ropedia](../entities/companies/Ropedia.md) · [本地原件](../../../raw/15248c96e4fc2a3773bed0213408fe4e5283a2c459e382055e6a62b97aa435f5)
  材料版本 `digest-material-15248c96e4fc2a3773bed0213408fe4e5283a2c459e382055e6a62b97aa435f5@1`；获取方式 `http_full_text`。
  > \*\*A Gold Standard for Scaling Physical AI Environments and Behaviors.\*\* 1,500+ scanned scenes and 4,000+ egocentric recordings, registered in one metric frame. — 原文提取
  > \> \*\*First batch online.\*\* Xperience 2 is being published in batches. The first batch (126 scenes, about 1.07 TB) is \> complete and listed in the tables below with thumbnails. — 原文提取
- Ropedia Xperience 2: A Gold Standard for Scaling Physical AI Environments and Behaviors · Ropedia Research Team · [原站](https://arxiv.org/abs/2611.17060) · [主体档案：Ropedia](../entities/companies/Ropedia.md) / [主体档案：Ropedia](../entities/labs/Ropedia.md) / [主体档案：Fangzhou Hong](../entities/people/Fangzhou%20Hong.md) · [本地原件](../../../raw/504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0)
  材料版本 `digest-material-504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0@2`；获取方式 `arxiv_http_fulltext`。
  > Large foundation models such as GPT-6 Astra and Claude Fable 5.1 have recently been shown to control robots directly from visual observations. They nevertheless remain brittle on long-horizon, contact-rich tasks in real-world environments. Further progress depends on two complementary resources: demonstrations of human behavior that supervise how tasks are performed, and interactive environments in which policies can be rolled out, evaluated, and improved in closed loop. — 原文提取
  > Ropedia Xperience 2 is collected with a two-stage protocol that requires a single operator and no robot or motion-capture infrastructure on site. Each scene is first scanned once with a handheld 3D scanner, and its assigned tasks are then recorded with the HOMIE head-mounted recorder, so that one scan provides the spatial context for multiple recordings. — 原文提取

归属与范围：已穿透并实际抓回此前 arXiv 单篇入库时缺失的三大官方一手入口：ropedia.com/xperience/2-research/ 交互研究页、github.com/Ropedia/Ropedia-Xperience-2（Apache-2.0 配准 CLI）与 huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2（Batch 1 仅上线 126 场景 / 1.07 TB、CC BY-NC 4.0 协议且扫描与录制坐标系尚未在文件层合并），同时交叉核验 arXiv:2611.17060 与库内 Maxinsights / 2027 具身数据调研，暴露中文官微把 Gemini-2.5-Pro 改写为 Gemini 3.8 Flash 等口径偏差。

来源缺口：

- `not_disclosed`：Hugging Face 首期（Batch 1）仅上线 126 / 1,589 场景（约 1.07 TB）且扫描与录制文件坐标系尚未预合并，余下约 1,463 个场景上线排期、商业授权报价及基于 Xperience 2 训练真机策略的成功率增益消融均未公开。 [线索](https://huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2)
- `conflict`：中文官微稿件将 500 题空间推理榜首 74.2% 写作 Gemini 3.8 Flash，与英文研究主页 ropedia.com/xperience/2-research/ 明确标注的 Gemini-2.5-Pro 存在型号不一致；且已有同题英文主稿（504378c6）在库，需避免重复建档。 [线索](https://ropedia.com/xperience/2-research/)

[返回赛道总览](../赛道总览.md#digest-4868b8ab971fb4a3) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
