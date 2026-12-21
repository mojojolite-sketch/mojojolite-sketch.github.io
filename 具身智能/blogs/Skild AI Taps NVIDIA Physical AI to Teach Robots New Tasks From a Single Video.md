---
title: "Skild AI Taps NVIDIA Physical AI to Teach Robots New Tasks From a Single Video"
type: blog_digest
sector: "具身智能"
source: "NVIDIA & Skild AI"
published_at: "2026-09-10"
raw_sha256: "669a05e83a31e1feb98196ed480dab989edb34bbfbadaee3cc7b1d4d10213c50"
material_version: "digest-material-669a05e83a31e1feb98196ed480dab989edb34bbfbadaee3cc7b1d4d10213c50@1"
origin_url: "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"
trigger_source: "NVIDIA & Skild AI"
trigger_url: "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.4123
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Skild AI S1 / Cosmos + Isaac Lab", "entity": "Skild AI / NVIDIA", "mechanism": "用 NVIDIA Cosmos 与 Cosmos Curator 生成并清洗多形态合成视频，在 Omniverse/Isaac Sim/Isaac Lab（Newton）中运行接触与力控 RL 闭环。", "metric_or_tradeoff": "单条短视频物理上下文学习零微调执行长达 10 分钟任务（等效约 380 条实操样本），但新任务单步成功率仅 66%。", "source_url": "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Skild Brain (Blackwell Assembly)", "entity": "Skild AI / Foxconn / NVIDIA", "mechanism": "将 Skild Brain 部署于双臂机械臂产线，执行 NVIDIA Blackwell 节点汇流排安装、限位块放置、16 颗螺钉紧固与接触动态纠偏。", "metric_or_tradeoff": "10 个月年化营收运行率达 1 亿美元并获 60+ 合作，但运行率未拆解系统集成服务与纯模型订阅占比。", "source_url": "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Skild AI S1 TensorRT Stack", "entity": "Skild AI / NVIDIA", "mechanism": "使用 NVIDIA Nsight 分析训练瓶颈并联合共研 Newton GPU 接触求解器，真机端侧通过 NVIDIA TensorRT SDK 压缩闭环推理延迟。", "metric_or_tradeoff": "全栈绑定 CUDA/Omniverse/TensorRT 提升部署速度，但抬高了向非 NVIDIA 端侧推理芯片迁移的重写成本。", "source_url": "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"}]
---

<a id="digest-669a05e83a31e1fe"></a>
# Skild AI Taps NVIDIA Physical AI to Teach Robots New Tasks From a Single Video

2026-09-10 · NVIDIA & Skild AI · 有来源缺口

[本地原件归档](../../../raw/669a05e83a31e1feb98196ed480dab989edb34bbfbadaee3cc7b1d4d10213c50) · 固定材料版本 `digest-material-669a05e83a31e1feb98196ed480dab989edb34bbfbadaee3cc7b1d4d10213c50@1` · [一手原站](https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/)

## 观点
- 观点：NVIDIA 官宣 Skild AI 合作揭示了头部具身基模的工程范式——用 Cosmos/Isaac Lab/Newton 仿真合成接触数据、靠 S1 单视频上下文学习做冷启动，再以 Foxconn 产线回流修正 Sim-to-Real 误差；但 66% 单步成功率与未拆解的 \$100M 自报年化运行率，仍不足以证明单条视频可无介入接管高节拍工位。
- 定义：拆解 Skild AI（S1 / Skild Brain）绑定 NVIDIA Physical AI 全栈（Cosmos、Omniverse、Isaac Lab、Newton、TensorRT）并落地 Foxconn Blackwell 装配线的路径。
- 背景与归属：NVIDIA 官方博客（2026-09-10，Sasa Docca），属标杆生态背书稿，须严格区分可核验合作与单方财务/指标口径。

## Blackwell 产线实景与 NVIDIA 全栈绑定

- 工业产线披露：Skild AI、NVIDIA 与 Foxconn 正把 Skild Brain 部署至双臂产线执行 NVIDIA Blackwell 算力系统装配，覆盖汇流排（Busbar）安装、限位块放置、16 颗螺钉紧固及接触力控纠偏；盆栽测试中 S1 从录视频到真机执行耗时 11 分钟。
- 仿真强化学习闭环：使用 NVIDIA Cosmos 生成多形态数据、经 Cosmos Curator 清洗标注，在 Omniverse 与 Isaac Sim 内依托基于 Newton 引擎的 Isaac Lab 运行强化学习，聚焦接触、碰撞与力控建模。
- 底层共研与锁定效应：双方联合研发 GPU 加速刚体接触与抓握求解器（计划经 Newton 开源），训练分析用 Nsight、高频闭环部署用 TensorRT SDK，强化中间件标准的同时抬高了向非 NVIDIA 端侧芯片迁移的重写成本。

## \$100M ARR 与单步 66% 口径核查

- 本工作台核查：官方宣称首个商业部署 10 个月后年化营收运行率（Run Rate）达 \$100M、累计 60 余项部署合作（覆盖制造、物流、巡检、安防、备餐），且协议允许客户部署经验回流反哺模型。但 \$100M 属初创自报运行率（非审计 GAAP 营收），未拆解硬件集成与软件授权占比，也未区分付费量产与 POC 试点。
- 单步与样本边界：宣称 1 条视频零微调执行最长 10 分钟任务、新多步任务单步成功率 66%（对照同类 9%），约等效 380 条人工示教（省 50–100 小时），但未披露对照基线名称、测试全集、传感器配置及多步串联端到端通过率。外部「170 亿估值」传闻不在本篇 NVIDIA 原文内。
- 本工作台推断：缺乏高鲁棒误差恢复时，66% 单步成功率难以支撑 10 步以上无人值守产线，后续成色须盯紧 Foxconn 连续班次稼动率。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Manufacturing floors, warehouses and production lines rarely stay fixed — tasks change, layouts shift and new products arrive, and most robots can’t keep up without significant reprogramming.
> — 原文摘录，文字段落 1；证据 `digest-material-669a05e83a31e1feb98196ed480dab989edb34bbfbadaee3cc7b1d4d10213c50-excerpt-1@1`

一手材料：

- Skild AI Taps NVIDIA Physical AI to Teach Robots New Tasks From a Single Video · NVIDIA & Skild AI · [原站](https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d460d74c38a7a61d7e187872de6d80787e77a5139931c92a58e123f97c3f5951)
  材料版本 `digest-material-d460d74c38a7a61d7e187872de6d80787e77a5139931c92a58e123f97c3f5951@1`；获取方式 `official_blog_full_text`。
  > Skild AI’s S1 robotic foundation model harnesses NVIDIA technologies spanning synthetic data generation, model training, simulation and real-world deployment. — 原文提取
  > Manufacturing floors, warehouses and production lines rarely stay fixed — tasks change, layouts shift and new products arrive, and most robots can’t keep up without significant reprogramming. — 原文提取

归属与范围：NVIDIA 2026-09-10 官方博文披露 Skild AI 首个商业部署 10 个月达 \$100M 年化营收运行率、60+ 部署合作及 S1 新任务单步 66% 成功率，并与 NVIDIA、Foxconn 推进 Blackwell 双臂装配及共建 Newton GPU 物理仿真接触求解器。

来源缺口：

- `not_disclosed`：原文自报的 S1 单步 66% 成功率未披露对照“同类 AI 系统”（9%）的具体模型名称、任务集数量、重复试验次数与端到端长程成功率；\$100M 年化营收运行率亦未拆解软件订阅与硬件集成/工程交付占比，且未涵盖外部传闻的 170 亿级估值明细。 [线索](https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/)

[返回赛道总览](../赛道总览.md#digest-669a05e83a31e1fe) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
