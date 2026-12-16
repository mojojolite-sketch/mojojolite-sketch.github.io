---
title: "Perceptron Egocentric 1.0 拆解：每小时 29 美元的第一视角标注与无标定尺度边界"
type: blog_digest
sector: "具身智能"
source: "Perceptron Inc. · Egocentric 1.0"
published_at: "2026-11-05"
raw_sha256: "05032fcf70d9374308f50313ccb8d2332cfe3d1b1d546a488fb2362c9f278093"
material_version: "digest-material-05032fcf70d9374308f50313ccb8d2332cfe3d1b1d546a488fb2362c9f278093@1"
origin_url: "https://perceptron.inc/blog/introducing-perceptron-egocentric-1-0"
trigger_source: "human five"
trigger_url: ""
trigger_title: "每小时29美元，egocentric video转为机器人训练数据"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.9721
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Perceptron Egocentric 1.0 + Mk1.5", "entity": "Perceptron", "mechanism": "通过7端点异步批处理API将无标定单目第一视角人手与双臂视频切分为亚秒级子任务时间线、单手活动标签，并用Mk1.5重建免标定3D手部网格与焦距估计。", "metric_or_tradeoff": "全套标价29美元/小时（时间线9美元）；HOT3D PA-MPJPE 5.21 mm，但手腕对齐MPJPE 15.62 mm弱于ACE-Ego-Hand，且缺世界系SLAM与触觉。", "source_url": "https://perceptron.inc/blog/introducing-perceptron-egocentric-1-0"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "EgoHome / WGO-Bench评测基准", "entity": "Perceptron", "mechanism": "自建137片段EgoHome基准（含24段<0.5 s动作）采用permissible subsegment Jaccard与Gemini 3.5 Flash评判亚秒级事件分割精度。", "metric_or_tradeoff": "EgoHome总分0.787（8 fps 0.798），但自测跑2至3次取均值而竞品仅跑1次，且对机器人夹爪不输出关键点或网格。", "source_url": "https://perceptron.inc/blog/introducing-perceptron-egocentric-1-0"}]
---

<a id="digest-05032fcf70d93743"></a>
# Perceptron Egocentric 1.0 拆解：每小时 29 美元的第一视角标注与无标定尺度边界

2026-11-05 · Perceptron Inc. · Egocentric 1.0 · 有来源缺口

[本地原件归档](../../../raw/05032fcf70d9374308f50313ccb8d2332cfe3d1b1d546a488fb2362c9f278093) · 固定材料版本 `digest-material-05032fcf70d9374308f50313ccb8d2332cfe3d1b1d546a488fb2362c9f278093@1` · [一手原站](https://perceptron.inc/blog/introducing-perceptron-egocentric-1-0)

## 观点
- 观点：Perceptron 推出的自助异步批处理 API（Egocentric 1.0）将第一视角人手与双臂机器人视频转为亚秒级子任务时间线、单手标签与无标定 3D 手部网格，全套标价 \$29/视频小时（基础切分 \$9/小时，约 GPT-6 Astra 同任务的八分之一）；实测局部手部形态误差领先 12%–25%，但保留全局朝向与尺度的手腕对齐指标仍落后于 ACE-Ego-Hand，证明纯软件无标定后处理尚无法替代物理标定。
- 定义：PA-MPJPE 指消除全局平移、旋转与尺度后的局部手部关节误差；wrist-aligned MPJPE 则保留绝对朝向与空间尺度惩罚，直接决定机器人下游重定向可用性。
- 背景与归属：本文基于 Perceptron Inc. 2026 年 11 月 4 日官方发布博客及评测表（含自建基准 EgoHome、WGO-Bench、HOT3D 与 ARCTIC）复核整理，归属具身智能数据基建赛道。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · 每小时29美元，egocentric video转为机器人训练数据](assets/auto_pdf_05032fcf_p1.webp)
![原论文 p.2 · 制造业：装箱](assets/auto_pdf_05032fcf_p2.webp)
![原论文 p.9 · 图 4 ： Perceptron Egocentric 生成的单手活动标签：（a ）图 3 中的徒手洗碗片段，以半](assets/auto_pdf_05032fcf_p9.webp)
![原论文 p.5 · † 由相关团队自行报告，我们未复现。](assets/auto_pdf_05032fcf_p5.webp)
![原论文 p.10 · 图 5 ： Perceptron 控制台中的一个批次，展示按输出类型划分的标注费用，包括子任务时](assets/auto_pdf_05032fcf_p10.webp)
![原论文 p.8 · † 数据来自 ACE-Ego-Hand 论文的表 1 ，我们未复现。该论文仅报告了 HaMeR 、WiLoR](assets/auto_pdf_05032fcf_p8.webp)
<!-- primary-visual-gallery:end -->

## 模块化计价与 7 端点异步接口
- 批处理架构：升级为免商务对接的自助 REST API（`/v1/egocentric/` 含 7 个端点），单次最多提交 1,000 个视频 URL 并支持 `Idempotency-Key` 幂等校验，按作业成功后的视频小时扣费（不足 1 分钟按 1 分钟计，官方示例批次含 240 作业、172.8 计费小时）。
- 三层模块化定价：必选 4 fps 子任务时间线 \$9/小时（8 fps 约 \$15/小时）；2D 手部关键点加收 \$12/小时，基于自研 Mk1.5 的无标定 3D 手部网格加收 \$14/小时；单手/夹爪独立活动时间线（含 Action/Object/Contact/Visibility 字段）加收 \$6/小时，全套合计 \$29/小时。
- 夹爪能力限定：官方播放器显式注明机器人夹爪不输出手部关键点或 3D 网格（仅输出并行活动时间线），示例涵盖 Galaxea Open-World 与 Build AI Egocentric-10K。

## 基准对账与物理口径剪刀差
- WGO-Bench 定位与语义：在 100 段视频的 WGO-Bench 上，Perceptron Segment F1 达 0.583、Semantic F1 达 0.474，领先 GPT-6 Astra 的 0.394，仅次于 Midcentury Optimized Argus 的 0.502。
- EgoHome 成本与极短片段短板：自建 EgoHome（137 片段）上，4 fps 得 0.787（\$9/h）、8 fps 得 0.798（约 \$15/h），低于 Astra（\$76/h）与 FLORA（\$35.39/h），但 <0.5 s 极短片段（0.559）略逊于 1 fps Astra（0.595）与 FLORA（0.579）。
- 局部形态领先：本工作台核查确认，Perceptron 在 HOT3D（5.21 mm）与 ARCTIC（6.61 mm）的 PA-MPJPE 确较 ACE-Ego-Hand（6.44–6.77 / 7.47–8.76 mm）降错 12%–25%。
- 全局尺度反超失利：切换至不消除朝向与尺度的 wrist-aligned MPJPE 后，Perceptron（15.29–15.65 mm）在 HOT3D 标定/未标定及 ARCTIC 标定三项均落后于 ACE-Ego-Hand（12.89–15.26 mm），仅在 ARCTIC 未标定占优。

## 交叉核查与口径边界
- 厂商自测边界：本工作台核查指出，EgoHome 为厂商自建基准，第三方对比数据含未独立复现的引用值，且表格尚未覆盖跨帧世界坐标系相机轨迹误差。
- 产业链议价推演：本工作台推断，后端语义切分与局部手型标注迅速商品化后，上游具备双目硬同步与精准空间标定的稀缺传感硬件与真实场景数据将掌握更高议价权。

---

## 原文摘录与一手信源存证

> 今天，我们发布 Perceptron Egocentric 1.0 。这是一款自助式 API ，可将人类和机器人的第一视角视频转化为机器人训练所需的结构化数据。它提供具有前沿水平的子任务时间线、每只手的连续活动标签，以及最先进的 3D 手部重建，每小时视频收费 29 美元，不到 GPT- 6 Astra仅生成子任务时间线费用的一半，后者约为 76 美元。
> — 原文摘录，PDF p.1；证据 `digest-material-05032fcf70d9374308f50313ccb8d2332cfe3d1b1d546a488fb2362c9f278093-excerpt-1@1`

> 按手分别提供结构化标注。 很少有 pipeline 能够同时提供每只手的连续活动标签、一致的动作分类体系、精确的 2D 关键点和 3D 手部重建。我们提供上述全部功能，其中包括一个新的 3D 手部重建模型，其手部形状精度在 HOT3D 和 ARCTIC 上达到最先进水平。
> — 原文摘录，PDF p.3；证据 `digest-material-05032fcf70d9374308f50313ccb8d2332cfe3d1b1d546a488fb2362c9f278093-excerpt-2@1`

> 简单、自助式的接入。 开源工具将计算、扩展和部署工作留给你的工程师，而托管服务提供商通常需要定制化合作。通过我们的 API ，你可以提交视频、跟踪作业并下载结构化标注，价格透明，无需人工协助开通。
> — 原文摘录，PDF p.3；证据 `digest-material-05032fcf70d9374308f50313ccb8d2332cfe3d1b1d546a488fb2362c9f278093-excerpt-3@1`

一手材料：

- Introducing Perceptron Egocentric 1.0 · Perceptron AI · [原站](https://perceptron.inc/blog/introducing-perceptron-egocentric-1-0) · [主体档案：Perceptron](../entities/companies/Perceptron.md) / [主体档案：perceptron-ai-inc](../entities/companies/perceptron-ai-inc.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1G5dJo66Oc3eUUX2eTCnu4HZx8eiLPIGp/view?usp=drivesdk)
  材料版本 `digest-material-d30c8a2328407de82a32187a2df30a4343b5e55b8bf34e890407e9ae2c40b63c@1`；获取方式 `http_full_text_snapshot`。
  > Today we're releasing Perceptron Egocentric 1.0, a self-service API that turns first-person human and robot video into structured training data for robotics. — 原文提取
  > Dish washing, bare hands (phone video, no calibration): rinsing a frying pan while the other hand works the faucet with a sponge. — 原文提取

归属与范围：完成一手信源核验与分诊：复用 Perceptron 官方博客《Introducing Perceptron Egocentric 1.0》(2026-11-04) 完整正文，核对 WGO-Bench、EgoHome、HOT3D 与 ARCTIC 各项基准口径、API 7 个端点及按输出拆分的 \$9–\$29/h 定价结构；识别单目无标定方案在手腕对齐绝对姿态 MPJPE 上仍逊于 ACE-Ego-Hand 的几何约束，模型权重与下游真机策略微调增益保留为缺口。

来源缺口：

- `unavailable`：Perceptron 官方未披露 3D 手部重建底座 Mk1.5 的模型权重、训练语料配比以及企业私有化部署授权费率，且 EgoHome 基准代码与完整标注集尚未在博客发布当日公开下载。
- `pending_verification`：Egocentric 1.0 在 EgoHome（自建 137 片段）与 HOT3D/ARCTIC 上的分数均为厂商报告结果（且 ACE-Ego-Hand 片段列表未公开导致测试切片存在差异）；该 API 标注对下游真机模仿学习策略（如 VLA/WAM）实际成功率的增益及严重遮挡工业装配工况鲁棒性待第三方实测复核。

[返回赛道总览](../赛道总览.md#digest-05032fcf70d93743) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
