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
- 观点：具身基模正收敛出「两阶段自适应标准流」——先用 GEN-1.5 或 Skild S1 的单次物理提示（One-Shot Physical Prompting）在 10 秒内冷启动新工位（零梯度微调），再靠在线强化学习或自博弈在运行中推高可靠性；但纯视觉与运动学提示无法传递摩擦与内应力，精密装配仍需小批量力控微调。
- 定义：比较 Generalist AI GEN-1.5（3–12 s 短演示零微调提示）与 Skild AI S1（单条人类操作视频驱动 10 分钟任务加仿真自博弈）的新技能适应范式。
- 背景与归属：Generalist AI 与 Skild AI 官方模型发布博客，均处高估值商业竞速阶段，演示天然偏向成功轨迹，需独立核查泛化边界。

## 2026 四大具身基模适应范式横评

| 模型与团队 | 预训练数据底座 | 新任务适应机制 | 样本需求 | 是否需梯度微调 | 代表能力跨度 |
| --- | --- | --- | --- | --- | --- |
| Generalist AI GEN-1.5 | 数十万小时多形态真机交互（GEN-0/1） | Physical Prompting 物理上下文提示 | 单次 3–12 s 演示 | 零梯度（可选小批量提分） | 即插即用新物体抓取装配（GEN-1 基准 99%） |
| Skild AI S1 + Self-Play | 跨本体真机轨迹 + 仿真合成数据 | Video ICL + Physical Self-Play RL | 1 条人类演示视频 | 推理零微调；后训练自博弈 RL | 10 分钟未见长程操作，解锁超人类灵巧动作 |
| PI π0.7 + MEM | 跨本体遥操 + VLM 互联网先验 | 多尺度具身记忆 + 在线 RL / Pi API | 数十条演示 | 支持云端微调与 RL 提炼 | 10–15 分钟厨房清理跨工序任务 |
| NVIDIA DreamZero / VFlash | 世界动作模型视频生成底座 | 14B 扩散蒸馏 + 推测解码并行验证 | 少量跨形态锚定 | 需蒸馏高频动作头 | 降低世界模型延迟，提供物理常识先验 |

## 产线换型经济学与力控边界核查

- 换线停机时间压缩（本工作台核查）：传统 VLA 下工厂每换一个零件 SKU 须采集数百条遥操轨迹、云端微调数小时并重新验证；GEN-1.5 与 Skild S1 把 NLP 大模型在 GPT-3 时代的 One-Shot In-Context Learning 引入物理控制空间，工人示范一次 5 秒动作即可提取运动学轨迹并复现，显著压低冷启动换线成本。
- 物理接触边界（本工作台推断）：单条 3–12 秒视频或轨迹 Prompt 可传递运动学形状与抓握位姿，但面对毫米级盲插、过盈配合或柔性线束装配时，视觉上下文无法获知接触面摩擦系数与内应力分布；Generalist AI 自身亦承认加入小批量真机力控梯度微调可进一步大幅提分。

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
