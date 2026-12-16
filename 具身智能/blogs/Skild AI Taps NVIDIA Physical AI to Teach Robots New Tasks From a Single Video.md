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

- 观点：NVIDIA 官宣的 Skild AI 合作揭示了 2026 年头部具身基模的真实工程范式——用 Cosmos/Isaac Lab/Newton 物理仿真生成接触动力学数据、以 S1 单视频上下文学习解决冷启动，再借 Foxconn 产线回流数据修正 Sim-to-Real 误差；但 66% 单步成功率与未拆解的 \$100M 年化运行率，仍不足以证明纯靠单条视频即可无工程介入稳定接管高节拍工位。
- 定义：本篇拆解 Skild AI 将单视频上下文学习基础模型（S1 / Skild Brain）绑定至 NVIDIA Physical AI 全栈工具链（Cosmos、Omniverse、Isaac Lab、Newton 与 TensorRT）并联合 Foxconn 装配 Blackwell 系统的工程路径。
- 背景与归属：出自 NVIDIA 官方博客（2026-09-10，Sasa Docca 撰，引述 Skild AI CEO Deepak Pathak 证言），属标杆生态伙伴背书稿，须严格区分可核验工程合作与单方自报财务/指标口径。

## Blackwell 产线实景与 NVIDIA Physical AI 四段式绑定

- 工业产线实景首披：区别于泛化演示，Skild AI、NVIDIA 与 Foxconn 正将 Skild Brain 部署于双臂机械臂产线，执行 NVIDIA Blackwell 算力系统精密装配，覆盖汇流排（Busbar）安装、限位块放置、16 颗螺钉紧固及产线扰动下的接触力控纠偏；在盆栽测试中，S1 从录视频到真机执行总耗时压缩至 11 分钟。
- 合成数据与仿真强化学习闭环：Skild 以 NVIDIA Cosmos 生成并转写多形态训练数据、经 Cosmos Curator 清洗标注，在 Omniverse 与 Isaac Sim 虚拟环境中依托基于 Newton 引擎的 Isaac Lab 运行强化学习，专攻接触、碰撞与力控建模以弥合 Sim-to-Real 鸿沟。
- 底层求解器共研与端侧推理加速：双方正联合开发 GPU 加速刚体接触与抓握仿真求解器并计划通过 Newton 开源；训练分析用 Nsight、真机高频闭环部署用 TensorRT SDK，双向强化了 NVIDIA 在具身中间件生态中的事实标准，但也抬高了未来向非 NVIDIA 端侧芯片迁移的重写成本。

## 商业化运行率与单步成功率口径对账

- \$100M ARR 与客户数据飞轮：官方称首个商业部署 10 个月后自报年化营收运行率（Run Rate）达 \$100M，积累 60 余项覆盖制造、物流、巡检、安防与备餐的部署合作；文章披露客户协议允许将真实部署经验回流反哺模型，长尾接触失败数据回流才是推高工业良率的关键燃料。
- 单步 66% 与 380 条等效样本边界：官方宣称 S1 可凭 1 条演示视频零微调执行最长 10 分钟任务，新多步任务单步成功率达 66%（对照同类 9% 提升超 7 倍），1 条视频约等效 380 条人工示教（省 50–100 小时），但未披露对照基线名称、测试全集、传感器配置及多步串联后的端到端整程通过率。

## 交叉核查与口径边界

- 本工作台核查确认：\$100M 属初创公司自报年化运行率（非审计 GAAP 营收），未拆解硬件集成交付与纯软件授权占比，亦未区分 60+ 合作中付费量产与 POC 试点比例。
- 针对外部“170 亿估值”传闻，本篇 NVIDIA 一手原文未披露任何股权估值或融资条款，不可混同信源。
- 本工作台推断：单步 66% 若无高鲁棒误差恢复难以支撑 10 步以上无人值守产线，后续成色需看 Foxconn 产线的连续班次稼动率。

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
