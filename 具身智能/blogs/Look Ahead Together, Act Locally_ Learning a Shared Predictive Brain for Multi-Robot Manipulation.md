---
title: "Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation"
type: blog_digest
sector: "具身智能"
source: "NTU & NVIDIA · arXiv:2612.45387v1"
published_at: "2026-12-28"
raw_sha256: "ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf"
material_version: "digest-material-ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf@1"
origin_url: "https://arxiv.org/abs/2612.45387v1"
trigger_source: "Chi-Pin Huang"
trigger_url: "https://arxiv.org/abs/2612.45387v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9226
doc_kind: "paper"
research_lens: "tech_arch"
---

<a id="digest-ca17312d2505efe8"></a>
# Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation

2026-12-28 · NTU & NVIDIA · arXiv:2612.45387v1 · 有来源缺口

[本地原件归档](../../../raw/ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf) · 固定材料版本 `digest-material-ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf@1` · [一手原站](https://arxiv.org/abs/2612.45387v1)

## 观点
- 观点：==通过冻结的共享预测 Brain 输出分机器人引导向量==，在不耦合联合动作空间的前提下补齐全局协同视野；RoboFactory 平均成功率 86.8%（领先 CLS-DP 49.1 个百分点、GauDP 67.1 个百分点），RoboTwin 2.0 达 73.5%，且支持单臂策略热替换至 GR00T N1.7 而免重训其余模块。
- 定义：Look Ahead Together, Act Locally 是将多机协作拆分为「集中式多视角未来表征预测」与「分布式单机动作生成」两阶段解耦的具身策略框架。
- 背景与归属：台湾大学通讯工程研究所与 NVIDIA 联合研究（arXiv:2612.45387v1，2026-12-28，通讯共同指导 Sheng-Yu Huang、Chi-Pin Huang、Yu-Chiang Frank Wang）。

## 385M 共享预测 Brain 推理期丢弃教师，冻结残差引导本地独立执行器

![原论文 p.2 · Figure 1: Illustration of different coordination paradigms for multi-robot manipulati…](assets/auto_pdf_ca17312d_fig1.webp)

![原论文 p.4 · Figure 2: Overview of our method. (a) The shared predictive Brain maps all robots’ cu…](assets/auto_pdf_ca17312d_fig2.webp)

多机协作长期卡在两难：去中心化策略保留单机控制器复用性但缺队友进展视野，中心化联合动作策略共享观测却把所有机器人动作强耦合。本文的解法是「先一起向前看，再各自本地动」。

- 第一阶段（Shared Predictive Brain，385M 可训练参数）：基于冻结 DINOv2 与 SigLIP 视觉编码器及 Qwen2.5-0.5B（24 层，隐层 896 维）的 Prismatic VLM 初始化。Brain 联合接收全部机器人当前 RGB 视角与语言指令，通过每视角 4 个可学习查询 token 生成分机器人引导特征。训练期仅用未来 8 帧（20 Hz 下对应 0.4 s）的多视角 3D 基础模型 VGGT 末层特征做多层隐状态对齐（第 8、13、18、23 层），==推理期完全丢弃未来帧与 3D 教师模型==。
- 第二阶段（Local Action Experts）：冻结 Brain 参数，为每台机器人独立加载预训练单机策略，通过残差适配器（residual adapter）将对应 Brain 引导注入本地观测、本体状态与语言指令的动作生成流中。预测动作块 16 步、执行 8 步，每 8 步重规划一次。

## RoboFactory 达 86.8% 领先基线 49.1pp，RoboTwin 2.0 达 73.5%

![原论文 p.7 · Figure 3: Qualitative comparison on Three Robots Stack Cube. The robots must place cu…](assets/auto_pdf_ca17312d_fig3.webp)

![Look Ahead Together, Act Locall…：Lift Barrier对比](assets/auto_ca17312d_bar.svg)

RoboFactory 评测涵盖 2—4 机共 6 项任务（每任务 300 轮 × 3 次独立训练）：

| 方法 | Lift Barrier | Place Food | Stack Cube (2R) | Align Camera | Stack Cube (3R) | Take Photo (4R) | 平均成功率 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Centralized-DP | 35% | 22% | 18% | 5% | 0% | 10% | 15.0% |
| Decentralized-DP | 70% | 32% | 20% | 12% | 40% | 28% | 33.7% |
| GauDP | 72% | 15% | 2% | 26% | 0% | 3% | 19.7% |
| CLS-DP | 61% | 43% | 39% | 55% | 20% | 8% | 37.7% |
| 本文方法 | 97.0% | 81.3% | 80.8% | 97.4% | 85.4% | 78.6% | 86.8% ± 3.0% |

- 时序强依赖收益最大：在 3 机叠方块与 4 机拍照两项长序协作任务上，本文达 85.4% 与 78.6%（此前最佳基线分别仅 20% 与 11%）。
- 跨基准泛化（RoboTwin 2.0 双臂 4 任务，各 100 轮）：本文平均 73.5%（Handover Block 77%、Put Object Cabinet 62%、Place Dual Shoes 56%、Lift Pot 99%），分别领先 Decentralized-DP（55.0%）18.5 个百分点、GauDP（53.0%）20.5 个百分点。
- 关键消融：去掉多层对齐改仅末层对齐降至 81.2%；Brain 仅喂单视角本地观测（保持多视角 3D 教师监督）降至 80.8% 且 4 机拍照跌至 60%；替换对齐教师为 Depth Anything 3 得 76.5%，替换为逐视角 DINOv2 得 83.8%，证明==VGGT 联合几何 3D 先验对跨视角空间对齐最具增益==。

## 单臂热替换 GR00T N1.7 升至 78%，H200 上共享 Brain 仅占 12% 延迟

![原论文 p.10 · Figure 6: Action expert upgrade with a frozen Brain. (a) A common failure pattern in…](assets/auto_pdf_ca17312d_fig6.webp)

- 局部专家热替换：在 4 机拍照任务中，基线常因夹爪滑脱导致相机掉落。实验保持共享 Brain 与另外两台机器人策略完全冻结，仅将持相机两臂替换为预训练 VLA 模型 GR00T N1.7（仅微调动作头与引导适配器），配对评测（100 轮）成功率从 72% 升至 78%；在双臂叠方块与放食物上全量替换同样从 75.7% 升至 84.7%、从 83.3% 升至 89.0%。
- 通信与推理延迟（单卡 NVIDIA H200，4 机 Take Photo 50 次更新中位数）：每次重规划上传未压缩 RGB 共 900 KB、下发 FP32 引导张量共 224 KB。==共享 Brain 仅耗时 72.37 ms（占总延迟 599.15 ms 的 12%）==，本地动作生成耗时 526.52 ms；总延迟与 CLS-DP（487.84 ms）量级相近，低于 GauDP（848.26 ms）。
- 已知边界：Brain 训练目标完全依赖冻结 3D 教师特征，重度遮挡或少重叠视角下的教师几何误差会直接写入引导向量；目前所有结论限定在仿真环境，真机安全与碰撞监控尚未验证。

---

## 原文摘录与一手信源存证

> Abstract:Multi-robot manipulation requires robots to coordinate their actions while reliably performing their individual operations.
> — 原文摘录，文字段落 1；证据 `digest-material-ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf-excerpt-3@1`

一手材料：

- Look Ahead Together, Act Locally: Learning a Shared Predictive Brain for Multi-Robot Manipulation · Chi-Pin Huang · [原站](https://arxiv.org/abs/2612.45387v1) · [主体档案：Chi-Pin Huang](../entities/companies/Chi-Pin%20Huang.md) · [本地原件](../../../raw/ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf)
  材料版本 `digest-material-ca17312d2505efe848f3516be6d46a6eebdf017bcbfe60cf06c8a0576dc36acf@1`；获取方式 `tg_approved_full_text`。
  > Abstract:Multi-robot manipulation requires robots to coordinate their actions while reliably performing their individual operations. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已抓取 arXiv HTML 完整正文（60,991 字符），完整核对方法设计、Table 1/2 基准数据、消融实验、GR00T N1.7 局部升级、H200 延迟与局限性。

来源缺口：

- `not_disclosed`：论文仅在 RoboFactory 与 RoboTwin 2.0 仿真基准评测，未包含真机多臂部署实验，也未验证网络抖动或相机标定漂移下的表现。

[返回赛道总览](../赛道总览.md#digest-ca17312d2505efe8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
