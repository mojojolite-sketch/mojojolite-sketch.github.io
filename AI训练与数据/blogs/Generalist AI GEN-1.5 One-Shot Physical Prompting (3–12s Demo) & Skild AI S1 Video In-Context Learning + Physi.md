---
title: "Generalist AI GEN-1.5 One-Shot Physical Prompting (3–12s Demo) & Skild AI S1 Video In-Context Learning + Physical Self-Play RL"
type: blog_digest
sector: "AI训练与数据"
source: "Generalist AI & Skild AI"
published_at: "2026-09-15"
raw_sha256: "42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1"
material_version: "digest-material-42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1@1"
origin_url: "https://generalistai.com/blog/gen-1-5"
trigger_source: "Generalist AI & Skild AI"
trigger_url: "https://generalistai.com/blog/gen-1-5"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.464
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "Skild AI S1 + Physical Self-Play", "entity": "Skild AI", "mechanism": "结合跨本体真机轨迹与大规模物理仿真合成数据，推理时以单条人类视频作上下文Prompt，后训练通过仿真物理自博弈RL突破遥操作数据上限", "metric_or_tradeoff": "实时执行长达10分钟未见长程操作；受限于Sim-to-Real摩擦建模失真及高频力控反馈缺失", "source_url": "https://generalistai.com/blog/gen-1-5"}, {"layer_id": "synthetic_expert_data", "pattern_id": "domain_expert_feedback", "system": "Generalist AI GEN-1.5", "entity": "Generalist AI", "mechanism": "基于数十万小时多形态真机物理交互预训练底座，在上下文窗口输入3-12秒单次动作演示完成零梯度更新的One-Shot物理技能提示学习", "metric_or_tradeoff": "GEN-1基准成功率达99%且产线换型从数天压缩至数秒；毫米级盲插与高反光柔性体仍需小批量力控微调", "source_url": "https://generalistai.com/blog/gen-1-5"}]
---

<a id="digest-42129386af82268a"></a>
# Generalist AI GEN-1.5 One-Shot Physical Prompting (3–12s Demo) & Skild AI S1 Video In-Context Learning + Physical Self-Play RL

2026-09-15 · Generalist AI & Skild AI · 有来源缺口

[本地原件归档](../../../raw/42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1) · 固定材料版本 `digest-material-42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1@1` · [一手原站](https://generalistai.com/blog/gen-1-5)

## 观点
- 观点：==Generalist AI GEN-1.5 与 Skild AI S1 以物理上下文提示零微调冷启动，将换线压至数秒==。
- 定义：单次演示驱动物理技能的基础模型范式，缺高频力控。
- 背景与归属：两家公司 2026-09 官方发布，属商业路演。

## 旧范式痛点与工程基线对照
- 传统 VLA 换线须采数百轨迹跑数小时微调；纯离线模仿受限于人类数据天花板。
- 换线慢 → GEN-1.5（承 GEN-1，99%）用 One-Shot Physical Prompting（3–12 秒物理提示零微调），Skild AI S1 单视频 Prompt 做 Video In-Context Learning（10 分钟长程）配 Physical Self-Play（仿真自博弈） → ==冷启动 70%–85%，在线 >99%==（边界：盲插需力控微调）。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Generalist AI 发布 GEN-1.5 基础模型（基于数十万小时真机物理交互预训练的 GEN-1 演进，特定基准成功率达 99%），仅需上下文窗口内单次 3–12 秒演示即可实现零梯度更新的 One-Shot 物理技能泛化（Physical Prompting）；同期 Skild AI 发布 S1 基础模型与 Physical Self-Play 强化学习后训练（2026-08/09），将单条人类演示视频作为上下文 Prompt 直接驱动长达 10 分钟的未见长程操作任务。
> — 原文摘录，文字段落 1；证据 `digest-material-42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1-excerpt-1@1`

一手材料：

- Generalist AI GEN-1.5 One-Shot Physical Prompting (3–12s Demo) & Skild AI S1 Video In-Context Learning + Physical Self-Play RL · Generalist AI & Skild AI · [原站](https://generalistai.com/blog/gen-1-5) · [主体档案：Generalist AI](../entities/companies/Generalist%20AI.md) / [主体档案：Skild AI](../entities/companies/Skild%20AI.md) · [本地原件](../../../raw/42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1)
  材料版本 `digest-material-42129386af82268ad1db86e120cd393ad13b888c4f32f6b87a576161865099d1@1`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 Generalist AI 发布 GEN-1.5 基础模型（基于数十万小时真机物理交互预训练的 GEN-1 演进，特定基准成功率达 99%），仅需上下文窗口内单次 3–12 秒演示即可实现零梯度更新的 One-Shot 物理技能泛化（Physical Prompting）；同期 Skild AI 发布 S1 基础模型与 Physical Self-Play 强化学习后训练（2026-08/09），将单条人类演示视频作为上下文 Prompt 直接驱动长达 10 分钟的未见长程操作任务。 — 原文提取

归属与范围：Generalist AI 发布 GEN-1.5 基础模型（基于数十万小时真机物理交互预训练的 GEN-1 演进，特定基准成功率达 99%），仅需上下文窗口内单次 3–12 秒演示即可实现零梯度更新的 One-Shot 物理技能泛化（Physical Prompting）；同期 Skild AI 发布 S1 基础模型与 Physical Self-Play 强化学习后训练（2026-08/09），将单条人类演示视频作为上下文 Prompt 直接驱动长达 10 分钟的未见长程操作任务。

来源缺口：

- `not_disclosed`：GEN-1.5 在零梯度 Physical Prompting 模式下面对高反光/透明柔性物体或毫米级插拔公差时的失败率边界尚未公开完整评测表。

[返回赛道总览](../赛道总览.md#digest-42129386af82268a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
