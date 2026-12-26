---
title: "Progress-Think：面向视觉-语言导航的语义进度推理框架"
type: blog_digest
sector: "具身智能"
source: "Horizon Robotics · arXiv:2511.17097"
published_at: "2026-04-14"
raw_sha256: "48db28275f17a74234a08d5ff7640348253db844888713f22030c332275d0eaa"
material_version: "digest-material-48db28275f17a74234a08d5ff7640348253db844888713f22030c332275d0eaa@1"
origin_url: "https://arxiv.org/abs/2511.17097"
trigger_source: "HorizonRobotics RobotLab"
trigger_url: "https://horizonrobotics.github.io/robot_lab/main/_static/publications/progress-think.gif"
trigger_title: "Progress Think.Gif"
user_comments: ""
status: "processed"
primary_topic: "模型与策略架构"
topic_confidence: 0.9077
doc_kind: "paper"
research_lens: "tech_arch"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "Progress-Think", "entity": "HorizonRobotics RobotLab", "mechanism": "以指令前缀形式的语义进度推理替代标量完成度回归，经自对齐进度预训练、进度引导策略预训练与进度-策略联合微调三阶段训练", "metric_or_tradeoff": "仅用单目 RGB 且 0K 外部数据，在 R2R-CE Val-Unseen 达到 SR 60.1 / SPL 53.6，零样本迁移 RxR-CE 达到 SR 27.5 / SPL 22.7", "source_url": "https://arxiv.org/abs/2511.17097"}]
---

<a id="digest-48db28275f17a742"></a>
# Progress-Think：面向视觉-语言导航的语义进度推理框架

2026-04-14 · Horizon Robotics · arXiv:2511.17097 · 已整理

[本地原件归档](../../../raw/48db28275f17a74234a08d5ff7640348253db844888713f22030c332275d0eaa) · 固定材料版本 `digest-material-48db28275f17a74234a08d5ff7640348253db844888713f22030c332275d0eaa@1` · [一手原站](https://arxiv.org/abs/2511.17097) · [触发线索（HorizonRobotics RobotLab）](https://horizonrobotics.github.io/robot_lab/main/_static/publications/progress-think.gif)

## 观点
- 观点：==将导航进度从标量百分比改写为指令风格语义前缀==，仅用单目 RGB 与 0K 外部数据即在 R2R-CE 与 RxR-CE 取得 SR 60.1 与 27.5。
- 定义：Progress-Think 是面向连续环境视觉-语言导航（VLN-CE）的语义进度推理框架，利用视觉观测与指令语义的单调共进特性对齐长程步骤。
- 背景与归属：Horizon Robotics 与中国人民大学联合发表于 arXiv:2511.17097v2（2026 年 4 月 14 日修订），作者含 Shuo Wang、Yucheng Wang 等。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Our key structural insight in VLN: visual observations and instruction sema…](assets/auto_pdf_48db2827_fig1.webp)
![原论文 p.3 · Figure 2. Overview of the Progress-Think framework and annotation-free training pipel…](assets/auto_pdf_48db2827_fig2.webp)
![原论文 p.8 · Figure 3. Qualitative comparison of progress reasoning quality. Across two representa…](assets/auto_pdf_48db2827_fig3.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架
- 既有瓶颈 → 端到端 VLA 导航模型直接预测动作（隐含进度信息埋藏在权重中），早期进度方法回归数值百分比 → ==忽略视觉观测序列与语言指令序列之间的单调共进关系==。
- 三阶段无标注训练流（依赖 R2R-CE、RxR-CE 与 ScaleVLN 仿真轨迹共 1200K 状态-动作对）：
  - 自对齐进度预训练（SAPP）：通过视觉历史与指令前缀的可微对齐自举推理模块，免除昂贵的人工语义进度标注。
  - 进度引导策略预训练：将学到的语义进度状态注入导航上下文，引导动作策略保持阶段一致。
  - 进度-策略联合微调（PPCF）：用进度感知强化学习目标联合优化推理与动作两模块，动作空间为前进、左转、右转等离散步进。

## 基准对比与消融实证

| 基准 / 变体 | 传感器与外部数据 | NE ↓ | OSR ↑ | SR ↑ | SPL ↑ |
| --- | --- | --- | --- | --- | --- |
| R2R-CE：BEVBert（无 LLM） | 全景 + 深度，无外部数据 | 4.57 | 67.0 | 59.0 | 50.0 |
| R2R-CE：NaVILA | 单目 RGB，2215K 外部数据 | 5.22 | 62.5 | 54.0 | 49.0 |
| R2R-CE：MonoDream | 单目 RGB，0K 外部数据 | 5.45 | 61.5 | 55.8 | 49.1 |
| R2R-CE：Progress-Think | 单目 RGB，0K 外部数据 | 4.68 | 63.6 | 60.1 | 53.6 |
| RxR-CE 零样本：MonoDream | 仅 R2R-CE 训练 | 8.57 | 35.9 | 25.1 | 21.6 |
| RxR-CE 零样本：Progress-Think | 仅 R2R-CE 训练 | 8.30 | 38.3 | 27.5 | 22.7 |

- 进度表征消融（Table 3，R2R-CE）→ 数值进度回归 SR 33.4 / SPL 26.2，全指令重建推理 SR 37.7 / SPL 32.1 → ==语义前缀进度提升至 SR 43.8 / SPL 38.5==（失败边界：定性对比显示 GPT-4o 与 NVILA 易生成与指令弱对齐的通用视觉描述）。

---

## 原文摘录与一手信源存证

一手材料：

- Progress-Think: Semantic Progress Reasoning for Vision-Language Navigation · HorizonRobotics RobotLab · [原站](https://arxiv.org/abs/2511.17097) · [主体档案：Horizon Robotics](../entities/companies/Horizon%20Robotics.md) / [主体档案：HorizonRobotics RobotLab](../entities/companies/HorizonRobotics%20RobotLab.md) · [本地原件](../../../raw/ffe3c4035d012a22cb95e6b13f56ed974f1ffdfcf4475b874aaf3f9d76a35dfd)
  材料版本 `digest-material-ffe3c4035d012a22cb95e6b13f56ed974f1ffdfcf4475b874aaf3f9d76a35dfd@1`；获取方式 `http_full_text`。
  > Abstract:Vision-Language Navigation requires agents to act coherently over long horizons by understanding not only local visual context but also how far they have advanced within a multi-step instruction. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：原巡检 URL 为项目静态动图 progress-think.gif，已穿透至对应 arXiv:2511.17097v2 HTML 全文（2025 年 11 月 21 日首次提交，2026 年 4 月 14 日修订）核对架构与 Table 1/2/3 实测指标。

[返回赛道总览](../赛道总览.md#digest-48db28275f17a742) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
