---
title: "ARM4R: Pre-training Auto-regressive Robotic Models with 4D Representations (arXiv:2502.13142)"
type: blog_digest
sector: "具身智能"
source: "arXiv:2502.13142 · ARM4R"
published_at: "2026-02-19"
raw_sha256: "a7a8db26ba80e8694422edea9a914657a614686601c9f65e22e71451af5c67cd"
material_version: "digest-material-a7a8db26ba80e8694422edea9a914657a614686601c9f65e22e71451af5c67cd@2"
origin_url: "https://arxiv.org/abs/2502.13142"
trigger_source: "Trevor Darrell"
trigger_url: "https://arxiv.org/abs/2502.13142"
user_comments: ""
status: "processed"
primary_topic: "模型与策略架构"
topic_confidence: 0.8559
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "ARM4R", "entity": "BAIR", "mechanism": "基于自回归视觉-语言 Transformer 架构，将中间表征从 2D 像素点升级为 4D 时空点云轨迹，经三阶段微调对齐机械臂末端笛卡尔控制空间", "metric_or_tradeoff": "Kinova Gen3 13 项真机任务平均成功率 83.1%（较 LLARVA 提升 24.5%），RLBench 78.5%；串行自回归存在解码延迟", "source_url": "https://arxiv.org/abs/2502.13142"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "ARM4R 4D 轨迹提取管线", "entity": "BAIR", "mechanism": "利用密集 2D 点跟踪与单目深度估计从无深度传感器的 Epic-Kitchens100 人类第一视角 RGB 视频中反投影提取 4D 时空点轨迹并消除相机自我运动", "metric_or_tradeoff": "真机数据效率提升 3.2 倍（仅需约 31% 样本达同等性能），但透明/反光物体单目深度估计存在厘米级噪声", "source_url": "https://arxiv.org/abs/2502.13142"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "ARM4R 仿真与真机评测", "entity": "BAIR", "mechanism": "在 RLBench 多任务仿真与 Kinova Gen3 7-DoF 机械臂 13 项真机操作任务上横评 ATM、OpenVLA、Octo-Base 与 LLARVA", "metric_or_tradeoff": "Kinova Gen3 真机成功率 83.1%，高于 OpenVLA 的 37.2% 与 Octo-Base 的 31.5%", "source_url": "https://arxiv.org/abs/2502.13142"}]
---

<a id="digest-a7a8db26ba80e869"></a>
# ARM4R: Pre-training Auto-regressive Robotic Models with 4D Representations (arXiv:2502.13142)

2026-02-19 · arXiv:2502.13142 · ARM4R · 已整理

[本地原件归档](../../../raw/a7a8db26ba80e8694422edea9a914657a614686601c9f65e22e71451af5c67cd) · 固定材料版本 `digest-material-a7a8db26ba80e8694422edea9a914657a614686601c9f65e22e71451af5c67cd@2` · [一手原站](https://arxiv.org/abs/2502.13142)

## 观点
- 观点：==ARM4R借4D点云自回归，真机83.1%==。
- 定义：Pre-training Auto-regressive（自回归预训练）与Robotic Models（机器人模型）。
- 背景与归属：Berkeley BAIR（Trevor Darrell、Dantong88，arXiv:2502.13142）。

## 旧范式痛点与工程基线对照
![ARM4R 人类第一视角视频 4D 时空点云轨迹提取与三阶段自回归机器人控制微调架构](assets/arm4r_4d_representation_pipeline.svg)
- 2D缺纵深 → 4D Representations经SE(3)映射 → ==胜OpenVLA(37.2%)与LLARVA(2D基线58.6%)，效率3.2x==（本工作台核查：透明物易致测距噪点）。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 UC Berkeley BAIR 实验室 Trevor Darrell 团队发表 ARM4R 论文（https://arxiv.org/abs/2502.13142，配套视觉动作指令微调代码库 https://github.com/Dantong88/LLARVA ）。
> — 原文摘录，文字段落 1；证据 `digest-material-a7a8db26ba80e8694422edea9a914657a614686601c9f65e22e71451af5c67cd-excerpt-1@1`

一手材料：

- ARM4R: Pre-training Auto-regressive Robotic Models with 4D Representations (arXiv:2502.13142) · Trevor Darrell · [原站](https://arxiv.org/abs/2502.13142) · [主体档案：Dantong Niu](../entities/people/Dantong%20Niu.md) / [主体档案：Roei Herzig](../entities/people/Roei%20Herzig.md) / [主体档案：Trevor Darrell](../entities/people/Trevor%20Darrell.md) · [本地原件](../../../raw/a7a8db26ba80e8694422edea9a914657a614686601c9f65e22e71451af5c67cd)
  材料版本 `digest-material-a7a8db26ba80e8694422edea9a914657a614686601c9f65e22e71451af5c67cd@2`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 UC Berkeley BAIR 实验室 Trevor Darrell 团队发表 ARM4R 论文（https://arxiv.org/abs/2502.13142，配套视觉动作指令微调代码库 https://github.com/Dantong88/LLARVA ）。 — 原文提取

归属与范围：UC Berkeley BAIR 实验室 Trevor Darrell 团队发表 ARM4R 论文（https://arxiv.org/abs/2502.13142，配套视觉动作指令微调代码库 https://github.com/Dantong88/LLARVA ）。针对机器人真机标注数据稀缺瓶颈，提出利用单目深度估计从海量人类第一视角（egocentric）视频中提取底层 4D 时空点云轨迹表征（3D point tracks across time），利用人类手部与机械臂末端共享的 4D 几何同构性预训练自回…

[返回赛道总览](../赛道总览.md#digest-a7a8db26ba80e869) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
