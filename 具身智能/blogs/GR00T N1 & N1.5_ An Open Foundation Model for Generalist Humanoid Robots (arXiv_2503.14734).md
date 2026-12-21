---
title: "GR00T N1 & N1.5: An Open Foundation Model for Generalist Humanoid Robots (arXiv:2503.14734)"
type: blog_digest
sector: "具身智能"
source: "arXiv:2503.14734 · GR00T N1 & N1.5"
published_at: "2026-06-15"
raw_sha256: "c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e"
material_version: "digest-material-c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e@2"
origin_url: "https://arxiv.org/abs/2503.14734"
trigger_source: "NVIDIA GEAR Lab"
trigger_url: "https://arxiv.org/abs/2503.14734"
user_comments: ""
status: "processed"
primary_topic: "模型与策略架构"
topic_confidence: 0.9112
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "GR00T N1 & N1.5", "entity": "NVIDIA GEAR Lab", "mechanism": "2.2B双系统架构：System 2(Eagle-2 1.34B，截取第12层隐藏态)提取空间语义特征，System 1(0.86B流匹配DiT，4步欧拉去噪)输出16步动作块；N1.5升级Eagle-2.5并引入adaLN适配器与FLARE未来潜表征对齐。", "metric_or_tradeoff": "单卡L40 BF16端到端推理延迟63.9 ms，支撑50-100Hz底层插值；N1.5未见物体零样本再提15%-20%，但下肢行走仍由GR00T-WholeBodyControl独立承担。", "source_url": "https://arxiv.org/abs/2503.14734"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "GR00T N1 Three-Tier Data Pyramid", "entity": "NVIDIA GEAR Lab", "mechanism": "底座用VQ-VAE逆动力学模型(IDM)从人类视频提取离散潜动作，中层用DexMimicGen合成78万条仿真轨迹(折合6500h)及Cosmos神经生成100h操作视频，塔尖融合OXE/Agibot-Alpha与82h GR-1真机数据。", "metric_or_tradeoff": "10%真机少样本微调下Fourier GR-1成功率达42.6%(4.18倍于Diffusion Policy的10.2%)；但Cosmos生成视频缺乏刚体接触力学约束，仅提供粗粒度趋近先验。", "source_url": "https://arxiv.org/abs/2503.14734"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "GR00T N1 Sim & Real Eval", "entity": "NVIDIA GEAR Lab", "mechanism": "在RoboCasa、DexMimicGen、GR-1数字孪生三大仿真套件及Fourier GR-1真机四类桌面双臂灵巧操作任务上进行10%少样本与100%全量微调对比评测。", "metric_or_tradeoff": "仿真三大套件综合平均成功率45.0%(相对Diffusion Policy提升34.7%)，GR-1全量真机微调达76.8%(+30.4 pct)；评测局限于站立固定上肢操作。", "source_url": "https://arxiv.org/abs/2503.14734"}]
---

<a id="digest-c9a0741e776758e7"></a>
# GR00T N1 & N1.5: An Open Foundation Model for Generalist Humanoid Robots (arXiv:2503.14734)

2026-06-15 · arXiv:2503.14734 · GR00T N1 & N1.5 · 已整理

[本地原件归档](../../../raw/c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e) · 固定材料版本 `digest-material-c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e@2` · [一手原站](https://arxiv.org/abs/2503.14734)

## 观点
- 观点：GR00T N1 & N1.5 确立了开源人形 VLA 参考架构：以 2.2B 双系统（Eagle VLM 1.34B 截第 12 层特征 + Flow-Matching DiT 0.86B 4 步去噪）将 L40 端到端推理压至 63.9 ms，并借 VQ-VAE 潜动作打通人类视频、Cosmos 与 DexMimicGen 78 万条仿真轨迹。其护城河在于模型与 Isaac Lab/Cosmos/Jetson Thor 的算力生态绑定。
- 定义：NVIDIA GEAR Lab 开源通用人形基础模型（`arXiv:2503.14734`），采用慢思考 System 2 与快思考 System 1 解耦设计。
- 背景与归属：Jim Fan 与 Yuke Zhu 团队开源于 `NVIDIA/Isaac-GR00T` 与 `GR00T-WholeBodyControl`；须剥离仿真迁移损耗审视其商业生态诉求。

## 双系统解耦、N1.5 升级与三层数据金字塔

![GR00T N1 & N1.5 双系统架构（Eagle-2 VLM System 2 + DiT System 1）数据金字塔与真机评测对比](assets/gr00t_n1_dual_system_benchmark.svg)

- 延迟拆解：L40 BF16 运行 4 步去噪生成 16 步动作块耗时 63.9 ms（视觉编码 17 ms + 语言/LLM 前向 19 ms + 4 步 DiT 27.9 ms），支撑底层 50–100 Hz（最高 120 Hz）插值。跨本体 MLP 投影适配 Franka Panda 7-DoF、Fourier GR-1 29-DoF、Unitree G1 与 1X NEO。
- N1 至 N1.5 四项升级：视觉换 SigLIP-2 + SmolLM2 重构 Eagle-2.5；预训练冻结 VLM 防遗忘；VLM 与 DiT 间增 4 层 adaLN 适配器；引入 FLARE 未来潜表征对齐，令未见物体零样本泛化再升约 15%–20%。
- 数据金字塔：底座为 Ego4D/Epic-Kitchens/Something-Something-v2（经 VQ-VAE 逆动力学提取潜动作）；中层为 DexMimicGen 780,000 条仿真轨迹（等效 6,500 小时）与 Cosmos 约 100 小时神经生成视频；塔尖为 OXE、Agibot-Alpha 与自采约 82 小时 GR-1 真机轨迹。

## 仿真与 Fourier GR-1 真机评测表

| 评测基准 / 任务 | 数据设置 | BC-Transformer | Diffusion Policy | GR00T N1 (2B) | 提升锚点 |
| --- | --- | --- | --- | --- | --- |
| RoboCasa 厨房仿真 | 100 轨迹/任务 | 26.3% | 25.6% | 32.1% | +6.5 pct |
| DexMimicGen 双臂 | 100 轨迹/任务 | 53.9% | 56.1% | 66.5% | +10.4 pct |
| GR-1 数字孪生 | 100 轨迹/任务 | 16.1% | 32.7% | 50.0% | +17.3 pct |
| 仿真三套件均值 | 100 轨迹/任务 | 26.4% | 33.4% | 45.0% | 相对 +34.7% |
| GR-1 真机 10% 微调 | 少样本 | — | 10.2% | 42.6% | 4.18 倍 |
| 抓取/铰接/工业/协同 (10%) | 少样本细分 | — | 3.0/14.3/6.7/27.5% | 35.0/62.0/31.0/50.0% | 接近基线全量 |
| GR-1 真机 100% 微调 | 全量 | — | 46.4% | 76.8% | +30.4 pct |

## 核查边界

- 本工作台核查：真机主表系下肢固定或轻平移的上半身桌面操作，全身动态行走由独立 `GR00T-WholeBodyControl` 强化学习负责，非单个 2.2B VLA 直出 1000 Hz 踝关节力矩。
- 本工作台推断：Cosmos 生成视频缺乏刚体接触力学约束，IDM 提取的潜动作只贡献趋近先验，难以替代力位混合真机接触轨迹。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 NVIDIA GEAR Lab 发布通用人形机器人开源基础模型 GR00T N1 与 N1.5 技术报告（https://arxiv.org/abs/2503.14734）及官方代码库 https://github.com/NVIDIA/Isaac-GR00T 与全身控制框架 https://github.com/NVlabs/GR00T-WholeBodyControl 。
> — 原文摘录，文字段落 1；证据 `digest-material-c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e-excerpt-1@1`

一手材料：

- GR00T N1 & N1.5: An Open Foundation Model for Generalist Humanoid Robots (arXiv:2503.14734) · NVIDIA GEAR Lab · [原站](https://arxiv.org/abs/2503.14734) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) / [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：Jim Fan](../entities/people/Jim%20Fan.md) · [本地原件](../../../raw/c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e)
  材料版本 `digest-material-c9a0741e776758e779354cc88a1fd8559e8046bff55f8b58cd12e7937629373e@2`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 NVIDIA GEAR Lab 发布通用人形机器人开源基础模型 GR00T N1 与 N1.5 技术报告（https://arxiv.org/abs/2503.14734）及官方代码库 https://github.com/NVIDIA/Isaac-GR00T 与全身控制框架 https://github.com/NVlabs/GR00T-WholeBodyControl 。 — 原文提取

归属与范围：NVIDIA GEAR Lab 发布通用人形机器人开源基础模型 GR00T N1 与 N1.5 技术报告（https://arxiv.org/abs/2503.14734）及官方代码库 https://github.com/NVIDIA/Isaac-GR00T 与全身控制框架 https://github.com/NVlabs/GR00T-WholeBodyControl 。架构采用 Eagle VLM (System 2) + Diffusion Transformer (System 1) 双系统设计，融合真机…

[返回赛道总览](../赛道总览.md#digest-c9a0741e776758e7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
