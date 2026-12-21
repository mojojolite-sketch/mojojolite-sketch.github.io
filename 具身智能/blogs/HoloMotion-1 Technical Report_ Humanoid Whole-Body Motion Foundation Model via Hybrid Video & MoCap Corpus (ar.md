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
- 观点：地平线 HoloMotion-1 证明在人形全身运动追踪（WBMT）中，「野外单目视频 3D 重建 + 仿真 RL 过滤 + Sparse MoE 时序策略」可低成本突破光学 MoCap 稀缺瓶颈，并将 OOD 追踪存活率从 56.4% 提至 91.8%；借 KV-Cache 将推理复杂度降至 O(L)，首次稳态落地 Unitree G1 100Hz 闭环。但当前局限于自由空间姿态模仿，尚未打通带未知外力反馈的灵巧操作。
- 定义：融合 MoCap 与野外单目视频的因果自回归 Sparse MoE 人形全身运动基座模型（`arXiv:2605.15336`）。
- 背景与归属：地平线（9660.HK）开源 `HorizonRobotics/HoloMotion` 与 `EmbodiedGen`；具绑定具身端侧算力工具链生态的商业诉求。

![HoloMotion-1 混合语料管线、Sparse MoE + KV-Cache 架构与真机跟踪误差对比](assets/holomotion1_architecture_benchmark.svg)

## 混合语料、Sparse MoE 与 KV-Cache 机制

- 驯服单目噪声：将 AMASS/LAFAN1 等 MoCap 与 GVHMR/SMPL-X 野外视频重建混合，经逆运动学重定向至 Unitree G1（29-DoF），再用仿真闭环与 EmbodiedGen 剔除自碰撞及失衡片段。本工作台核查确认，跳过仿真 RL 特权物理奖励与局部根坐标系对齐直接做行为克隆，真机 1 秒内即失衡摔倒。
- 专家分流与长时序训练：将 FFN 改为 Top-K Sparse MoE，解耦总容量与单步 FLOPs（隐式隔离视频抖动与高动态重心转移）；采用非对称 Actor-Critic（Critic 享地面摩擦与外扰特权信息），注入质量 ±15%、KP/KD ±20%、摩擦 0.4–1.2 域随机化。
- 实时增量推理：引入 KV-Cache 将注意力重算从 O(L²) 压至 O(L)，在 G1 端侧跑出 100Hz 稳态闭环（极限 200–300Hz），输出关节偏置驱动 PD 力矩控制。

## 基线横比与边界

| 评估维度 | 稠密 MLP 基线 | 稠密 Transformer | HoloMotion-1 (Sparse MoE) |
| --- | --- | --- | --- |
| 训练语料 | 仅 MoCap | 混合语料 | MoCap + 野外视频 + EmbodiedGen |
| 全局误差 E_g-mpjpe | 1.00× | 0.78× (-22%) | 0.59× (-41%) |
| 端侧闭环频率 | 50–100 Hz | <40 Hz | 100 Hz（峰值 200–300 Hz） |

- 本工作台推断：Sparse MoE 与 KV-Cache 解决了自由空间动态全身运控，但面向仓储/工厂的未知负载与强接触作业仍需与腕部力控或高层 VLA 策略耦合。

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
