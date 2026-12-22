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
- 观点：==GR00T延迟63.9 ms且合成提效35%==。
- 定义：NVIDIA GEAR基模与WholeBodyControl。
- 背景与归属：NVlabs（arXiv:2503.14734）。

## 旧范式痛点与工程基线对照
NVIDIA/Isaac-GR00T（开源库）发Generalist Humanoid Robots（人形）Open Foundation Model（基模），VLM配Transformer控50–100Hz。
![GR00T N1 & N1.5 双系统架构（Eagle-2 VLM System 2 + DiT System 1）数据金字塔与真机评测对比](assets/gr00t_n1_dual_system_benchmark.svg)
真机贵 → 金字塔 → ==少样本42.6%==。本工作台核查下肢RL，推断缺接触力。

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
