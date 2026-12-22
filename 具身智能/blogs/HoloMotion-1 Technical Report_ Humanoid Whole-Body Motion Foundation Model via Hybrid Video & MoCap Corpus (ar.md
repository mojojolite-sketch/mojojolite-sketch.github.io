---
title: "HoloMotion-1 Technical Report: Humanoid Whole-Body Motion Foundation Model via Hybrid Video & MoCap Corpus (arXiv:2605.15336)"
type: blog_digest
sector: "具身智能"
source: "arXiv:2605.15336 · HoloMotion-1 Technical Report"
published_at: "2026-05-26"
raw_sha256: "4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa"
material_version: "digest-material-4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa@2"
origin_url: "https://arxiv.org/abs/2605.15336"
trigger_source: "Horizon Robotics"
trigger_url: "https://arxiv.org/abs/2605.15336"
user_comments: ""
status: "processed"
primary_topic: "模型与策略架构"
topic_confidence: 0.8156
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "HoloMotion-1", "entity": "Horizon Robotics", "mechanism": "采用因果Transformer+Top-K Sparse MoE将异构噪声隔离与高动态平衡解耦至不同专家，结合非对称Actor-Critic序列级训练输出Unitree G1 29-DoF关节目标偏置与PD力矩控制。", "metric_or_tradeoff": "全局跟踪误差较稠密MLP基线降41%(0.59x); 但仅解决自由空间姿态模仿, 尚不支持带外部未知负载力反馈的灵巧操作。", "source_url": "https://arxiv.org/abs/2605.15336"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "HoloMotion-1 Hybrid Corpus & EmbodiedGen", "entity": "Horizon Robotics", "mechanism": "将高纯度光学MoCap与野外单目视频3D人体网格重建(GVHMR/SMPL-X)轨迹混合，通过IK重定向与EmbodiedGen物理先验及仿真RL特权奖励过滤打滑穿模病态片段。", "metric_or_tradeoff": "将分布外(OOD)高动态动作追踪存活率从纯MoCap的56.4%提升至91.8%; 若跳过RL物理过滤直接BC则会因力失衡摔倒。", "source_url": "https://arxiv.org/abs/2605.15336"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "HoloMotion-1 KV-Cache Inference", "entity": "Horizon Robotics", "mechanism": "在全身控制Transformer推理端引入KV-Cache增量缓存机制，每控制周期仅对最新帧计算Query并追加KV，将历史窗口注意力复杂度从O(L平方)降至O(L)。", "metric_or_tradeoff": "在Unitree G1机载端侧实现100Hz稳态闭环(峰值200-300Hz), 显著超越无缓存稠密Transformer(<40Hz)。", "source_url": "https://arxiv.org/abs/2605.15336"}]
---

<a id="digest-4ac95b345be2ca6e"></a>
# HoloMotion-1 Technical Report: Humanoid Whole-Body Motion Foundation Model via Hybrid Video & MoCap Corpus (arXiv:2605.15336)

2026-05-26 · arXiv:2605.15336 · HoloMotion-1 Technical Report · 已整理

[本地原件归档](../../../raw/4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa) · 固定材料版本 `digest-material-4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa@2` · [一手原站](https://arxiv.org/abs/2605.15336)

## 观点
- 观点：==HoloMotion-1 降 G1 误差 41%，OOD 存活 91.8%，100Hz==。
- 定义：HorizonRobotics（Zhihao Sun）Whole-Body Motion Foundation Model（基座）Technical Report。
- 背景与归属：本工作台核查。

## 旧范式痛点与工程基线对照
![HoloMotion-1 混合语料管线、Sparse MoE + KV-Cache 架构与真机跟踪误差对比](assets/holomotion1_architecture_benchmark.svg)
- O(L^2) 难控频 → HoloMotion（控）与 EmbodiedGen（合）滤 Hybrid Video（混合视频）与 MoCap Corpus，配 MoE / MoE Transformer → ==300Hz，去滤 1s 跌且无负载==。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Horizon Robotics 发布人形机器人全身运动追踪基础模型 HoloMotion-1 技术报告（https://arxiv.org/abs/2605.15336）并开源训练与仿真套件 https://github.com/HorizonRobotics/HoloMotion 及生成式 3D 物理世界引擎 https://github.com/HorizonRobotics/EmbodiedGen 。
> — 原文摘录，文字段落 1；证据 `digest-material-4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa-excerpt-1@1`

一手材料：

- HoloMotion-1 Technical Report: Humanoid Whole-Body Motion Foundation Model via Hybrid Video & MoCap Corpus (arXiv:2605.15336) · Horizon Robotics · [原站](https://arxiv.org/abs/2605.15336) · [主体档案：Horizon Robotics](../entities/companies/Horizon%20Robotics.md) / [主体档案：Yichen Lin](../entities/people/Yichen%20Lin.md) / [主体档案：Zhihao Sun](../entities/people/Zhihao%20Sun.md) · [本地原件](../../../raw/4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa)
  材料版本 `digest-material-4ac95b345be2ca6e8b930bb01a855be77c2261baf9d51344f90d54e4cf627baa@2`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 Horizon Robotics 发布人形机器人全身运动追踪基础模型 HoloMotion-1 技术报告（https://arxiv.org/abs/2605.15336）并开源训练与仿真套件 https://github.com/HorizonRobotics/HoloMotion 及生成式 3D 物理世界引擎 https://github.com/HorizonRobotics/EmbodiedGen 。 — 原文提取

归属与范围：Horizon Robotics 发布人形机器人全身运动追踪基础模型 HoloMotion-1 技术报告（https://arxiv.org/abs/2605.15336）并开源训练与仿真套件 https://github.com/HorizonRobotics/HoloMotion 及生成式 3D 物理世界引擎 https://github.com/HorizonRobotics/EmbodiedGen 。采用稀疏混合专家（Sparse MoE Transformer）骨干网络，结合海量野外人类视频三维重建轨迹与…

[返回赛道总览](../赛道总览.md#digest-4ac95b345be2ca6e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
