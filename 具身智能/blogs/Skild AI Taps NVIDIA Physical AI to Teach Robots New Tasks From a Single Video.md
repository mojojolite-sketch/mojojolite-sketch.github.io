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

- 观点：==Skild AI借NVIDIA四段栈跑通S1单视频泛化，单步66%且10个月达\$100M年化收入==；属自报非GAAP口径。
- 定义：零权重更新单视频模型S1及NVIDIA仿真推理栈产线落地。
- 背景与归属：NVIDIA 2026-09-10官宣，引述CEO Deepak Pathak。

## 旧范式痛点与工程基线对照

传统机器人落地每接入新任务需数百条遥操作示范并重训权重，耗费50至100小时。Skild AI联手NVIDIA推出的S1采用单视频上下文学习，零权重更新即可泛化执行最长10分钟未见过任务（如11分钟录制到执行的盆栽移栽、摊煎饼、手冲咖啡与套件组装）。S1单步成功率达66%，较同类AI基线9%高出7x以上，单段视频约等价380条人工示范。在Manufacturing（电子总装制造）现场，Skild AI联合NVIDIA与Foxconn在Blackwell服务器产线部署双臂机器人，完成母线排与限位块安装、16颗螺钉锁附及扰动后自主恢复。

## NVIDIA四段物理AI栈与商业飞轮

Skild AI CEO Deepak Pathak拆解了支撑其Intelligence（具身通用策略）的四段NVIDIA栈：

- 合成数据：用NVIDIA Cosmos与Cosmos Curator（NVIDIA大规模清洗与筛选视频及合成轨迹的数据策展工具）驱动Data Generation（规模化合成数据生成）。
- 仿真与训练：在Omniverse与Isaac Sim中完成工位Design（产线布局设计），再进Isaac Lab配开源引擎Newton做并行训练，双方正联合开发GPU接触抓取求解器回馈Newton。
- 端侧推理：通过Nsight剖析并以TensorRT编译加速，压低双臂实时控制延迟。

单视频上下文学习省去380条遥操作 → NVIDIA四段栈叠加客户产线数据回流条款 → ==首次部署10个月后自报年化收入运行率达\$100M，签约超60家伙伴==（失效边界：若10步长程串联良率远低于66%单步指标，商业复购将承压）。

同期NVIDIA博客侧栏的Supercomputing（高性能超算）与SC26（2026年国际超算大会）议程还串联了CUDA-X（科学计算与AI加速软件库）、Buck Kicks Off NVIDIA（Ian Buck大会开场演讲）、Accelerate Scientific Discovery（AI加速科研议题）、Bring Quantum Computing Into（量子接入经典超算进展）、Boosts AI Factory Resiliency（AI工厂高可用升级）、Awards（行业年度奖项）与Demand（算力需求动向），与GTC生态呼应。

## 交叉核查与口径边界

- 本工作台核查（营收口径）：\$100M为厂商自报年化运行率（非GAAP审计营收），未拆硬件与软件占比，也未区分POC与长期采购合同。
- 本工作台核查与推断（指标留白）：原文未提外界流传的170亿估值；66%仅系单步成功率，本工作台推断10步长程端到端良率与Blackwell工位节拍仍待实测验证。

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
