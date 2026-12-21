---
title: "行动的意志｜Natura-1 物理通用基础模型"
type: blog_digest
sector: "具身智能"
source: "Nature Will (自然意志) · NW-TR-2026-001"
published_at: "2026-10-13"
raw_sha256: "83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1"
material_version: "digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1@1"
origin_url: "https://www.naturewill.com/blog/natura-1"
trigger_source: "自然意志 Nature Will"
trigger_url: "https://mp.weixin.qq.com/s/aedMTLomdr9MuVb1sU5y5A"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8577
doc_kind: "paper"
research_lens: "company_deal"
origin_domain: "journal"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Natura-1 (50B MoE Transformer)", "entity": "Nature Will (自然意志)", "mechanism": "将语言、图像、视频与动作编码进单个 50B MoE 自回归全轨迹序列，以过去视频作记忆、未来帧作世界建模目标，经流匹配与联合去噪学习 20-DoF 控制。", "metric_or_tradeoff": "12 维度未见真机任务综合得分 59.1%（Agentic）/ 53.4%（Base）；但仍需少量真机数据后训练适配具体灵巧手硬件。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Nature Will 1M-Hour Egocentric Data Pipeline", "entity": "Nature Will (自然意志)", "mechanism": "整合定向采集与互联网第一视角视频形成 100 万小时语料（61,702,471 片段/317,842 任务），经 20+ 算子去重、单双目 3D 手部重建与分层语言标注。", "metric_or_tradeoff": "MPJPE 降 41%，数十 PB 湖仓周吞吐 35 万小时；44K 至 1M 小时预训练使真机验证 Action MSE 降 67.7%（MAE 降 49.3%）。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Nature Will Co-designed Training & Rust Stack", "entity": "Nature Will (自然意志)", "mechanism": "远端对象存储直接流式采样免共享文件系统，自研融合 Attention 算子（1,200 TFLOP/s，超调优 FlexAttention 6 倍）与 Rust 推理控制面共用核心实现。", "metric_or_tradeoff": "集群训练 MFU 超 50%、GPU 利用率 98%、训练提速 1.7 倍；推理提速 2 倍且控制回路压入 100 ms 内，但未披端侧/云端硬件拓扑。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Natura-1 12-Dim Dexterous Real-World Benchmark", "entity": "Nature Will (自然意志)", "mechanism": "在 ROKAE AR5 双臂配 20-DoF Wuji 灵巧手上评测灵巧控制、指令遵循与长程执行 12 维度，并在 ARX AC One 夹爪平台重测微调 π0.5 与 GPT-6-Astra。", "metric_or_tradeoff": "Natura-1 Agentic 59.1%（139.31 s），手内操作仅 16.7%；基线在灵巧手无得分、夹爪仅 13.5% 与 16.7%，跨本体非同构对比有局限。", "source_url": "https://www.naturewill.com/blog/natura-1"}]
---

<a id="digest-83023a87934009d2"></a>
# 行动的意志｜Natura-1 物理通用基础模型

2026-10-13 · Nature Will (自然意志) · NW-TR-2026-001 · 有来源缺口

[本地原件归档](../../../raw/83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1) · 固定材料版本 `digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1@1` · [一手原站](https://www.naturewill.com/blog/natura-1) · [触发线索（自然意志 Nature Will）](https://mp.weixin.qq.com/s/aedMTLomdr9MuVb1sU5y5A)

## 观点
- 观点：Nature Will（自然意志）的 Natura-1 打通了百万小时第一人称人类视频管线、50B MoE 视频-动作联合去噪训练与 Rust/CUDA 100 ms 真机推理栈，在 20-DoF 灵巧手上给出了开放指令泛化与零样本恢复的早期实证；但在权重、激活参数与评测细则未公开前，其跨平台领先幅度的归因仍待独立复现。
- 定义：面向物理世界的 50B 参数 MoE Transformer 通用基础模型，经超 100 万小时第一人称人类数据预训练与少量真机后训练驱动 20-DoF 灵巧手。
- 背景与归属：机构为 Nature Will，技术报告 `NW-TR-2026-001`（2026-10-13），真机基于 ROKAE AR5 双臂配 20-DoF Wuji 灵巧手（对照平台为 ARX AC One 双臂夹爪）。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_83023a87_fig1.webp)
![触发稿配图](assets/auto_web_83023a87_fig2.webp)
![触发稿配图](assets/auto_web_83023a87_fig3.webp)
<!-- primary-visual-gallery:end -->

## 模型架构与百万小时第一人称数据引擎

- 统一序列与联合去噪：50B MoE Transformer 把语言、图像、视频与动作 token 组织为统一序列对整条轨迹自回归建模，将相机观测与手部动作视为同一物理状态投影，以历史视频充当记忆；采用 flow matching 与联合去噪并设独立损失，借高密度视频 token 补足动作标注稀缺。
- 语言负载预训练：引入细粒度分层语言标注，令不同意图指令在预测分布上对应差异化的未来视频与动作轨迹，抑制多模态策略仅凭视觉惯性忽略口头指令的通病。
- 语料规模与三步处理管线：超 100 万小时第一人称人类数据清洗形成 61,702,471 条 episodes、317,842 类任务与 14,286 个场景，依托受控任务分类体系与数据库驱动 agentic 工作流动态调节过/欠采样配额。底层三步处理包括跨源视觉去重与 VLM 质检、自研单/双目 3D 手部与人体姿态重建（内部动捕基准 MPJPE 降 41%），以及共享 episode 上下文的 agentic 分层语言标注；依托 Kubernetes 与数十 PB Lakehouse，周吞吐达 350,000 小时。

## 自研全栈基建与真机实证表现

| 维度 | 实测数据与配置 | 对照基线或口径说明 |
| --- | --- | --- |
| 定制注意力算子 | 前反向均吞吐约 1,200 TFLOP/s | 超调优 FlexAttention 6× 以上 |
| 端到端训推加速 | 训练提速超 1.7×，推理提速 2×；百卡级 MFU 超 50%、GPU 利用率 98% | 训推共享算子消除部署数值漂移 |
| Rust 真机运行时 | GPU 常驻状态 + 捕获执行图，观测-动作闭环 <=100 ms | 物理真机端到端实测 |
| 预训练数据缩放（44k -> 1M 小时） | 留出人类集 Action MSE/MAE 降 47.7% / 37.3%；留出真机集降 67.7% / 49.3% | teacher forcing 免微调评估 |
| 12 维灵巧操作零样本基准 | Natura-1：53.4（Base）/ 59.1（Agentic） | 同平台 π0.5 与 GPT-6-Astra 未得分；二者在 ARX AC One 夹爪平台分别为 13.5 与 16.7 分 |

- 长程微调与涌现恢复：针对性微调后单镜完成包馄饨、封箱贴面单扫码、泡茶、毛笔书法、手机贴膜与酸奶碗 6 项长程柔性任务（时长 0:50–3:01）。主权重在无脚本交互与近 30 分钟长测中展现出拉长杆够篮筐、推纸牌悬空托起、食指按空格键亮屏、空中转腕 180° 复正倒杯等 6 类涌现恢复行为。零样本演示覆盖托盘装运、抽纸擦水、舀白糖并用吸管搅拌（从宽口烧杯迁移至窄口陶瓷杯）及备锅加花椒揭保鲜膜等任务。

## 交叉核查与口径边界

- 开放程度核查：技术报告 `NW-TR-2026-001` 与官网显示模型权重、训练代码及百万小时语料均未开源，亦未披露公司股权与融资信息。
- 关键参数缺口：未公开 50B MoE 激活参数量、训练 GPU 型号与总卡时、推理部署位置（机载或远端）、后训练真机小时数、12 维基准题量与判定细则、Base 与 Agentic 规划器差异以及 6 项微调任务的成功率分布。
- 本工作台推断：跨平台对照（20-DoF 灵巧手对比双臂夹爪）难以剥离人类视频预训练与真机后训练各自的贡献占比，领先幅度仍需同硬件独立复现检验。

---

## 原文摘录与一手信源存证

> Natura-1 是自然意志发布的首个物理世界的通用基础模型。它可以零样本遵循语言指令，并执行灵巧操作，在开放场景泛化。
> — 原文摘录，文字段落 1；证据 `digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1-excerpt-1@1`

> 自然意志的目标是通用物理智能，我们致力于构建直接从人类经验中学习、掌握通用灵巧操作，并能在物理世界中泛化的基础模型。物理世界由人手塑造，供人手取用。
> — 原文摘录，文字段落 2；证据 `digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1-excerpt-2@1`

一手材料：

- Natura-1: The Will to Act (Technical Report NW-TR-2026-001) · Nature Will (自然意志) · [原站](https://www.naturewill.com/blog/natura-1) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) · [本地原件](../../../raw/ae36973d32cfb1597e40b73b6713c69ba81ec00c7f7b11aa3a026538858b7400)
  材料版本 `digest-material-ae36973d32cfb1597e40b73b6713c69ba81ec00c7f7b11aa3a026538858b7400@1`；获取方式 `http_full_text`。
  > We introduce Natura-1, our first general foundation model for the physical world. Natura-1 is a 50-billion-parameter mixture-of-experts (MoE) model pretrained on more than one million hours of egocentric human experience. — 原文提取
  > Together, these results offer early evidence that a single foundation model can learn dexterous skills from human experience and apply them to unfamiliar tasks and environments. — 原文提取
- About Us — Nature Will · Nature Will (自然意志) · [原站](https://www.naturewill.com/about) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) · [本地原件](../../../raw/5cbd5e7753f7b163d4533b842e3ba2809d8a71bc3c1a30df61e023fda9e1ff89)
  材料版本 `digest-material-5cbd5e7753f7b163d4533b842e3ba2809d8a71bc3c1a30df61e023fda9e1ff89@1`；获取方式 `http_full_text`。
  > Nature Will is a research-driven organization dedicated to building the physical artificial general intelligence. — 原文提取
  > We focus on training general-purpose foundation models capable of closing the loop across perception, prediction, reasoning, and action in the real world, while exploring how embodied agents can achieve self-awareness and continuous learning within physically native environments. — 原文提取

归属与范围：已由微信「阅读原文」穿透至 Nature Will 官方英文技术报告 Natura-1: The Will to Act (NW-TR-2026-001, 2026-10-13) 及官方 About 页面，完整提取嵌入式 12 维度灵巧操作基准数据（含执行耗时）与 44K-1M 小时 Action MSE/MAE 缩放曲线，并交叉核查创始人丁宁学术履历、硬件测试平台（ROKAE AR5 + Wuji 20-DoF Hand vs ARX AC One）及融资报道口径边界。

来源缺口：

- `not_disclosed`：NW-TR-2026-001 未开源模型权重、训练代码或 100 万小时语料子集，亦未披露 50B MoE 每次前向激活参数量、训练所用具体 GPU 型号与总卡时、推理端部署在机载还是远端 GPU 服务器，以及后训练阶段所消耗真机机器人数据的精确小时数与条目数。
- `not_disclosed`：12 维度灵巧操作基准的各维度具体测试题目数、每次试验成功判定 rubric、Natura-1 Agentic 与 Natura-1 Base 的架构/提示或外部规划器差异，以及 6 项长程灵巧演示（包馄饨、打包封箱、泡茶、书法、贴膜、做酸奶碗）在独立额外微调下的成功率与失败重试分布均未披露。
- `unavailable`：自然意志官网与技术报告未附带官方工商股权明细或经审计的融资交割公告，公开检索到的天使轮 40 亿元人民币估值及后续红杉、宁德时代等投资信息源自国内财经与科技媒体转述，尚未获得公司官方正式公告直接核验。

[返回赛道总览](../赛道总览.md#digest-83023a87934009d2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
