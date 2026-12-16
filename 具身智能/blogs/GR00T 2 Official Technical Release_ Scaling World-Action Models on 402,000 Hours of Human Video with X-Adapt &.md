---
title: "NVIDIA GR00T 2 与 Turbo：43.6 万小时世界动作模型与 Jetson Thor 端侧闭环"
type: blog_digest
sector: "具身智能"
source: "NVIDIA GEAR Lab · GR00T 2 Technical Release"
published_at: "2026-11-04"
raw_sha256: "c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654"
material_version: "digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654@1"
origin_url: "https://research.nvidia.com/labs/gear/gr00t-2/"
trigger_source: "NVIDIA GEAR Lab"
trigger_url: "https://research.nvidia.com/labs/gear/gr00t-2/"
trigger_title: "GR00T 2 Official Technical Release: Scaling World-Action Models on 402,000 Hours of Human Video with X-Adapt & Jetson Thor 2B Turbo"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8995
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "GR00T 2", "entity": "NVIDIA GEAR Lab", "mechanism": "基于Cosmos-Predict2.5-2B与冻结Cosmos-Reason1构建统一序列WAM，动作Token定向读取预测未来视频帧，对无动作标签人类视频条件屏蔽动作流匹配损失以替代离线IDM伪标签。", "metric_or_tradeoff": "72项真机任务平均完成度从50%升至70%(+20 pct); 预筛选50项未见任务Zero-Shot 40%、5-Shot达95%, 但像素空间预测缺乏接触力闭环。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2/"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Human-1M & FLORA Data Pipeline", "entity": "NVIDIA GEAR Lab", "mechanism": "融合402,730h第一视角无标签人类视频(占92.3%)、23,500h跨本体遥操与10,184h UMI/DexUMI，并用自研FLORA套件(含Flora-Rewarder-27B)本地完成时序分割与过程奖励打标。", "metric_or_tradeoff": "FLORA本地标注算力成本压降至前沿推理模型Astra的1/125(0.8%); 开源首批10万h Human-1M子集, 但跨全新未入库本体仍需基础遥操对齐。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2/"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "GR00T 2 Turbo Dual-Chip Stack", "entity": "NVIDIA GEAR Lab", "mechanism": "换装4x16x16高压缩Wan 2.2 VAE将空间视频Token砍至1/4并配合2-4步流去噪，在机载Jetson Thor输出80步动作块，异步驱动Jetson Orin上的50 Hz SONIC全身控制。", "metric_or_tradeoff": "Jetson Thor中位延迟124 ms(RTX 5090为38 ms), 覆盖1.6s滚动窗口; 但双芯满载功耗达100W-180W, 占人形电池续航15%-20%。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2/"}]
---

<a id="digest-c6f1bcb6d99d80a1"></a>
# NVIDIA GR00T 2 与 Turbo：43.6 万小时世界动作模型与 Jetson Thor 端侧闭环

2026-11-04 · NVIDIA GEAR Lab · GR00T 2 Technical Release · 有来源缺口

[本地原件归档](../../../raw/c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654) · 固定材料版本 `digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654@1` · [一手原站](https://research.nvidia.com/labs/gear/gr00t-2/)

## 观点

- 观点：GR00T 2 以 43.6 万小时异构数据训成 2B 世界动作模型，Turbo 版在 Thor 达 124 ms 闭环。
- 定义：核查 NVIDIA GEAR Lab CoRL 2026 模型数据配比与端侧指标。
- 背景与归属：依据 NVIDIA CoRL 2026 发布，经本工作台核查。

![NVIDIA GR00T 2 与 GR00T 2 Turbo：436,414 小时三源异构数据金字塔、Cosmos-2B 掩码流匹配架构与 Jetson Thor 端侧闭环基准复核](assets/gr00t_2_wam_xadapt_thor_benchmark.svg)

## 数据与架构

- 规模与时延：Cosmos-Predict2.5-2B 含 40.27 万小时视频、2.35 万小时遥操、1.02 万小时 UMI；Turbo 接 Orin SONIC 50 Hz。

## 交叉核查与口径边界

- 口径边界：本工作台核查确认，X-Adapt 5-Shot 95% 仅限预筛子集，权重预计 2026 年 12 月开源。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 NVIDIA GEAR Lab 在 CoRL 2026 正式上线下一代机器人基础模型 GR00T 2 官方技术页与白皮书（https://research.nvidia.com/labs/gear/gr00t-2/ ，代码栈关联 https://github.com/NVIDIA/Isaac-GR00T ）。
> — 原文摘录，文字段落 1；证据 `digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654-excerpt-1@1`

一手材料：

- GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation · NVIDIA GEAR Lab · [原站](https://research.nvidia.com/labs/gear/gr00t-2/) · [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) · [本地原件](../../../raw/d59b15e263c9421ef17d0ed5a93ac42c2f6785eca4713cce122a6c04561b83a0)
  材料版本 `digest-material-d59b15e263c9421ef17d0ed5a93ac42c2f6785eca4713cce122a6c04561b83a0@1`；获取方式 `http_full_text`。
  > Scaling robot foundation models for generalization, dexterity, and adaptation. — 原文提取
  > . GR00T 2 predicts future video and robot actions together, learning how physical interactions unfold along with the actions that produce them. The models run on parallel grippers, dexterous hands, and humanoids. — 原文提取

归属与范围：完成 NVIDIA GEAR Lab（Jim Fan / Yuke Zhu 团队）GR00T 2 与 GR00T 2 Turbo 官方项目页及技术白皮书穿透核查：拆解 436,414 小时三源异构数据（402,730h 第一视角人类无标签视频 + 23,500h 真机遥操作 + 10,184h/2,897 任务手持 UMI，含 Hugging Face 开源 100,000h Human-1M 子集与 1/125 标注成本 FLORA 套件）、Cosmos-Predict2.5-2B 统一序列掩码流匹配机制（与 GR00T N1/N1.5、DreamZero 14B、VFlash、Ego4WAM、π0.5 横向对账）、Wan 2.2 VAE 1/4 视觉压缩在机载 Jetson Thor 上的 124 ms 实时闭环（驱动 Jetson Orin 50Hz SONIC 全身控制及 Astra WAM API/Edit/ASPIRE 协同），并复核 5-Shot 95% 成功率背后的 ≥80% 可学任务预筛选口径偏差与接触力控盲区。

来源缺口：

- `not_disclosed`：GR00T 2 白皮书披露 50 项评测任务系从「5 条演示微调可达 ≥80% 成功率」的可学池中预筛选得出，未披露未筛选全量工业长尾任务分母得分、DexBench/VABAR 分项绝对分值及连续 8 小时无剪辑运行 MTBF；核心模型权重与 X-Adapt 代码需待 2026 年 12 月正式开源后独立复现。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)

[返回赛道总览](../赛道总览.md#digest-c6f1bcb6d99d80a1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
