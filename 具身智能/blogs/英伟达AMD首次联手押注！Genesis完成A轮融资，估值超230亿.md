---
title: "英伟达AMD首次联手押注！Genesis完成A轮融资，估值超230亿"
type: blog_digest
sector: "具身智能"
source: "Genesis AI"
published_at: "2026-11-18"
raw_sha256: "53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594"
material_version: "digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594@1"
origin_url: "https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.4723
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "press"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "GENE-26.5 三源混合数据引擎", "entity": "Genesis AI", "mechanism": "采用第三视角视频、外采 Maxinsights 20 万小时第一视角人类视频与自研 1:1:1 EMF 触觉手套的三源混合数据引擎训练单一共享权重模型 GENE-26.5", "metric_or_tradeoff": "扩展至百万小时级规模，但外部采购与自有手套/仿真精确配比及真机样本效率曲线未公开", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Genesis World (Nyx / Quadrants)", "entity": "Genesis AI", "mechanism": "通过自研路径追踪渲染器 Nyx、跨平台编译器 Quadrants（支持 CUDA/ROCm/Metal/Vulkan）与统一多物理引擎及自动任务奖励生成加速仿真评测", "metric_or_tradeoff": "将超 200 小时真机评测压至 30 分钟内（算力放大超 400 倍），官方对照 Pearson r=0.8996，未拆解高接触不确定性子类边界", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Eno 轮式折叠双臂本体与 20 DoF 灵巧手", "entity": "Genesis AI", "mechanism": "Eno 采用非人形轮式可升降折叠躯干配双臂及 20 DoF 仿生柔性表皮灵巧手与 1:1:1 EMF 触觉映射，放弃双足换取续航与工作台高度适配", "metric_or_tradeoff": "计划 2026 年底切入制造、物流与实验室部署回流，但单机 BOM、量产良率及台阶狭窄工位物理上限待验证", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}]
---

<a id="digest-53bf5c55620f343d"></a>
# 英伟达AMD首次联手押注！Genesis完成A轮融资，估值超230亿

2026-11-18 · Genesis AI · 有来源缺口

[本地原件归档](../../../raw/53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594) · 固定材料版本 `digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594@1` · [一手原站](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html) · [触发线索（量子位）](https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Genesis AI 是什么（核心定义）==：一家全栈具身智能（Full-Stack Embodied Native）与通用机器人公司，致力于通往物理通用人工智能（Physical AGI），通过将轮式可折叠双臂本体 Eno、20 自由度（20-DoF）仿生柔顺触觉灵巧手、基于电磁场与高密度触觉手套的 1:1:1 人机动作映射数据引擎、通用操作基础模型 GENE-26.5 以及开源多物理仿真平台 Genesis World 耦合设计，解决通用机器人在长程、富接触灵巧操作与大规模真机验证之间的效率与可靠性缺口（[Genesis AI 官方公告](https://genesis.ai/blog/genesis-raises-500m-series-a-to-fund-its-next-chapter)）。
- 背景与归属：由周宪（Zhou Xian，CEO，CMU 机器人学博士）与 Théophile Gervet（President，前 Mistral AI 研究员，CMU PhD）于 2025 年 3 月联合创立，运营横跨美国加州 San Carlos（California）与法国巴黎（Paris）；继 2025 年 7 月由 Eclipse 与 Khosla Ventures 联合领投的 \$105M 种子轮后，公司于 2026 年 11 月 17 日宣布完成 \$500M Series A 融资，投后估值 \$3.5B，累计披露融资额达 \$605M（[PR Newswire 新闻稿](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html)）。本轮由 Premji Invest、Khosla Ventures 与 Eclipse 联合领投，机构与产业战略投资方涵盖 NVIDIA、AMD Ventures、Durable Capital Partners、T. Rowe Price Associates、Bpifrance、HSG、Zoom、Samsung Next 与 Ericsson，个人天使投资人包括 Eric Schmidt、Eric Yuan、Jerry Yang、Xavier Niel 与 Zach Kirkhorn。
- 核心实证与边界：在模型与仿真侧，2026 年 5 月发布的 GENE-26.5 使用单一共享权重完成单手打蛋、切番茄（超过 20 个子任务）、实验室移液与离心管封口及弹钢琴等长程富接触任务（[GENE-26.5 技术博客](https://genesis.ai/blog/gene-26-5-advancing-robotic-manipulation-to-human-level)）；Genesis World 自动化生成任务、环境、物体与奖励函数，可将通常需要超过 200 小时连续真机与人工操作员投入的数万次测试压缩至 30 分钟以内，Sim-to-Real 皮尔逊相关性（Sim-to-Real Pearson r）达 0.8996，开源主仓库 [Genesis-Embodied-AI/genesis-world](https://github.com/Genesis-Embodied-AI/genesis-world) 截至 2026 年 11 月 18 日在 GitHub 累计 30,253 Stars 与 2,919 Forks（156 Open Issues）。实证与披露边界方面，各方出资比例与治理席位、GENE-26.5 中外部采购语料（如向 Maxinsights 采购的 20 万小时第一视角人类视频）与自有 EMF 手套及仿真数据的精确配比、r = 0.8996 对应的任务覆盖明细，以及 Eno 的单机 BOM 成本、定价/RaaS 模式、2026 年底工业/物流/实验室首批交付台数与 MTBF 均未公开；受运行环境外网访问白名单限制，PR Newswire 与 Genesis AI 官网完整 HTML 未直连抓取，相关数据基于多源检索交叉核验的一手快照，GitHub 仓库元数据与 README 为官方 API 直采原件。

> 口径与利益披露：本篇基于 Genesis AI 官方 Series A 新闻稿、公司博客、GENE-26.5 技术公告及官方开源仓库 README 整理。融资披露与商业化时间表源自公司及其股东背书口径，Maxinsights 供货关系经 Maxinsights 工程报告（MI-RSCH-001）交叉印证；NVIDIA 与 AMD Ventures 作为战略股东同时对应底层算力生态（CUDA 与 ROCm）合作利益方。

<!-- primary-visual-gallery:begin -->
![原站图表 · Genesis World stack](assets/auto_web_53bf5c55_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

1. 资本结构与商业化路径：\$500M Series A 与 Eno 量产节点
- 融资与股东结构：2026 年 11 月 17 日公布的 \$500M Series A 投后估值 \$3.5B，联合领投方 Premji Invest、Khosla Ventures 与 Eclipse 延续了资本与产业协同（[PR Newswire 新闻稿](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html)）。NVIDIA 与 AMD Ventures 同时出现在战略投资方名单中，与公司自研编译器 Quadrants 原生同时支持 NVIDIA CUDA 与 AMD ROCm 形成软件生态对应。
- 非人形轮式折叠构型：旗舰通用机器人 Eno 采用轮式底盘配合可垂直折叠躯干、双臂与 20-DoF 仿生柔顺皮肤灵巧手（20-DoF compliant-skin dexterous hands），放弃双足步态构型，以换取续航时间、移动效率、整机成本控制与可调工作站高度（[Genesis AI 官方公告](https://genesis.ai/blog/genesis-raises-500m-series-a-to-fund-its-next-chapter)）。本轮资金将优先用于扩大 Eno 生产与客户部署，目标在 2026 年底前率先落地制造、物流与实验室场景，后续再向酒店服务、医疗健康与家庭消费场景延伸。

2. 基础模型 GENE-26.5 与三源混合数据引擎（Hybrid Data Engine）
- 单权重多任务与五维评测：2026 年 5 月发布的 GENE-26.5 采用单一共享权重执行跨场景长程操作，覆盖厨房多步骤任务（单手打蛋、切番茄，含 20 个以上子任务）、实验室精密操作（移液、微量离心管封盖）及钢琴演奏（[GENE-26.5 技术博客](https://genesis.ai/blog/gene-26-5-advancing-robotic-manipulation-to-human-level)）。官方将其操作能力拆解为五项评测轴：空间精度（spatial precision）、时间编排（temporal orchestration）、接触丰富度（contact richness）、双臂协同（bimanual coordination）与工具交互（tool interaction）。
- 1:1:1 映射与百万小时级语料扩张：GENE-26.5 的三源混合数据引擎结合第三视角视频（覆盖广度）、第一视角人类视频（自然手物交互）与传感器手套数据（高保真手部运动学与接触力信号），在超过 20 万小时第一视角及多模态数据底座上向百万小时级扩展。硬件层通过人类手部、电磁场（EMF）与高密度触觉数据手套、20-DoF 机械手之间的 1:1:1 结构与感知映射降低重定向损失；供应链核验显示，Genesis AI 已向 Maxinsights 采购 20 万小时第一视角人类视频，并与自研 1:1:1 EMF 手套并行完成 MaxGlove 联合测试。

3. 开源仿真底座 Genesis World 的四层架构与仓库生态
- 从学术项目到全栈验证基建：Genesis World 前身为 2024 年 12 月启动的学术项目 Genesis，现由 Genesis AI 官方维护并采用 Apache 2.0 协议开源（PyPI 包 genesis-world 要求 Python 3.12 至 3.14 区间，基于 PyTorch 运行，支持 Linux、Windows 与 Apple Silicon MPS/CPU 及数据中心 GPUs，[Genesis-Embodied-AI/genesis-world](https://github.com/Genesis-Embodied-AI/genesis-world)）。系统按自上而下四层构建，上层可接入如 Eden 等机器人学习框架：
  - 仿真接口层（Simulation Interface）：支持 URDF、MJCF、OBJ、GLB、USD 等资产解析，提供实体访问器、Diff-IK 与批量逆运动学（Batched IK）控制器、深度相机/IMU/激光雷达/触觉与接触力/表面距离/温度网格传感器、异构与并行环境接口及内置 ImGui 调试界面（问题与讨论维护于 [GitHub Issues](https://github.com/Genesis-Embodied-AI/genesis-world/issues) 与 [GitHub Discussions](https://github.com/Genesis-Embodied-AI/genesis-world/discussions)）。
  - 统一多物理引擎（Physics）：在同一场景与同一状态空间内集成刚体（Rigid）、有限元（FEM）、物质点法（MPM）、粒子法（Particle: PBD / SPH）、基于 libuipc 的增量势接触求解器（IPC / pyuipc，面向 Linux/Windows x86 与 NVIDIA GPU）、显式耦合器及半解析惩罚接触（SAP），实现刚体、布料、流体与沙粒等跨介质耦合。
  - 渲染层（Render）：相机传感器可接入三种后端，包括自研机器人专用光线追踪渲染器 [Genesis-Embodied-AI/genesis-nyx](https://github.com/Genesis-Embodied-AI/genesis-nyx)（142 Stars，[examples 示例目录](https://github.com/Genesis-Embodied-AI/genesis-nyx/tree/main/examples) 涵盖 [01_hello_nyx](https://github.com/Genesis-Embodied-AI/genesis-nyx/blob/main/examples/01_hello_nyx.py)、[02_attached_camera](https://github.com/Genesis-Embodied-AI/genesis-nyx/blob/main/examples/02_attached_camera.py)、[03_materials](https://github.com/Genesis-Embodied-AI/genesis-nyx/blob/main/examples/03_materials.py) PBR 材质、[04_light_types](https://github.com/Genesis-Embodied-AI/genesis-nyx/blob/main/examples/04_light_types.py)、[05_gaussian_splat](https://github.com/Genesis-Embodied-AI/genesis-nyx/blob/main/examples/05_gaussian_splat.py) 3D Gaussian Splat、[06_object_picking](https://github.com/Genesis-Embodied-AI/genesis-nyx/blob/main/examples/06_object_picking.py) 与 [07_multi_camera_multi_env](https://github.com/Genesis-Embodied-AI/genesis-nyx/blob/main/examples/07_multi_camera_multi_env.py)）、DSL 光线追踪器 Luisa 与光栅化器 Pyrender。
  - 跨平台编译器（Compiler）：自研编译器 [Genesis-Embodied-AI/quadrants](https://github.com/Genesis-Embodied-AI/quadrants)（240 Stars，2025 年 6 月从 Taichi 分支演进，配套 [quadrants-sdk-builds](https://github.com/Genesis-Embodied-AI/quadrants-sdk-builds)、[SPIRV-Cross](https://github.com/Genesis-Embodied-AI/SPIRV-Cross) 对 SPIR-V 反编译反射及 [eigen](https://github.com/Genesis-Embodied-AI/eigen) 镜像依赖）将 Python 核函数编译映射至 NVIDIA CUDA、AMD ROCm、Apple Metal、Vulkan、x86 与 ARM64 后端，内置自动微分（autodiff）、GPU Graphs 与 fastcache 加速机制。
- 关联开源工具链：Genesis-Embodied-AI 组织下还公开维护了 [RoboGen](https://github.com/Genesis-Embodied-AI/RoboGen)（1,231 Stars，生成式自主技能探索智能体）、[DiffTactile](https://github.com/Genesis-Embodied-AI/DiffTactile)（317 Stars，ICLR 2024 Differentiable Tactile Simulator）、[ThinShellLab](https://github.com/Genesis-Embodied-AI/ThinShellLab)（63 Stars，ICLR 2024 Differentiable Physics Simulations）、[gs-madrona](https://github.com/Genesis-Embodied-AI/gs-madrona)（Madrona 集成）、[lerobot](https://github.com/Genesis-Embodied-AI/lerobot)（LeRobot 端到端学习适配）、[libsurvive](https://github.com/Genesis-Embodied-AI/libsurvive)（Open Source Lighthouse Tracking System）、[real-time-monitor](https://github.com/Genesis-Embodied-AI/real-time-monitor)、[img2dataset](https://github.com/Genesis-Embodied-AI/img2dataset)（单机 20 小时处理 1 亿 URL）、[proto-plugins](https://github.com/Genesis-Embodied-AI/proto-plugins)、[genesis-doc](https://github.com/Genesis-Embodied-AI/genesis-doc) 与 [genesis-embodied-ai.github.io](https://github.com/Genesis-Embodied-AI/genesis-embodied-ai.github.io)。

### 横向对比

![机制横向对比：方案 / 路径 vs 一手披露定位与技术特性 vs 工程取舍与公开边界](assets/auto_53bf5c55_matrix.svg)

| 维度 | 方案 / 路径 | 一手披露定位与技术特性 | 工程取舍与公开边界 |
|---|---|---|---|
| 机器人本体构型 | Eno（轮式折叠双臂 + 20-DoF 灵巧手）对比 双足人形构型 | 轮式底盘 + 可垂直升降折叠躯干 + 20-DoF 柔顺皮肤手，瞄准 2026 年底工业/物流/实验室部署 | 放弃双足跨台阶通用性，换取续航、移动效率、成本与工位高度适配；BOM 与首批台数未披露 |
| 灵巧操作训练语料 | 第三视角视频 + 第一视角视频（含 Maxinsights 20 万小时）+ EMF/MaxGlove 触觉手套 | 结合互联网/外部视角广度、人类自然手物交互与 1:1:1 高保真力位轨迹，基础池超 20 万小时并向百万小时扩展 | 三类数据源在 GENE-26.5 预训练中的精确配比及真机样本效率曲线未公开 |
| 策略评估与物理验证 | Genesis World 仿真测试（Quadrants + Nyx + 多物理引擎）对比 真机连续实测 | 将超过 200 小时连续真机与人工操作员测试压缩至 30 分钟以内，Sim-to-Real 皮尔逊相关性 r = 0.8996 | 相关性评测的任务集合明细与跨材料长时漂移误差尚未披露 |
| 底层算力编译生态 | Quadrants 多后端编译器（CUDA / ROCm / Metal / Vulkan） | 2025 年 6 月基于 Taichi 分支重构，兼容 NVIDIA 与 AMD 双方 GPU 架构并支持自动微分与 GPU Graphs | 商业客户部署侧 NVIDIA 与 AMD 芯片的实际算力占比未披露 |

### 核心观点

- ==观点==：本工作台推断，Genesis AI 能够吸引 NVIDIA 与 AMD Ventures 同轮入股并获得 \$3.5B 估值，核心支撑在于其以 Quadrants 编译器与 Genesis World 仿真底座确立了跨芯片后端的物理仿真标准入口，并用非人形轮式 Eno 配合 1:1:1 EMF 触觉映射率先切入工业、物流与实验室等结构化可付费工位；后续估值兑现的关键观测点在于 2026 年底 Eno 首批真实交付规模、r = 0.8996 仿真相关性在长程高接触产线任务中的复现率，以及百万小时级混合语料中触觉实采数据的边际缩放效率。

---

## 原文摘录与一手信源存证

> 刚刚，美国具身智能公司Genesis AI，完成了一笔新融资—— 5亿美金A轮，投后估值来到35亿美金。 投资方阵容也是相当豪华： NVIDIA、AMD、前谷歌CEO Eric Schmidt、Zoom创始人袁征、雅虎创始人Jerry Yang……一众大佬赫然在列。 值得一提的是，这是AMD和英伟达第一次联手投资具身智能公司。
> — 原文摘录，文字段落 1；证据 `digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594-excerpt-1@2`

> 一次模型评估可能涉及数百个任务，每个任务重复数百次。在现实世界中，这需要一名操作员和一台机器人连续工作超过200个小时。 而在Genesis World中，同样的数万次测试，可以在不到半小时内完成，且无需任何人工或硬件介入。 当然，这一切的前提，是「可信」。 为了缩小Sim-to-Real的差距，Genesis投入巨大精力，自研了渲染引擎Nyx、跨平台编译器Quadrants和统一的物理引擎。 最终，在官方开展的对照实验中，仿真评测与真实机器人测试结果表现出较强相关性，Pearson相关系数达到0.8996。
> — 原文摘录，文字段落 2；证据 `digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594-excerpt-2@2`

一手材料：

- Genesis AI Raises \$500M Series A at \$3.5B Valuation to Master Human-Level Dexterity in General-Purpose Robots and Deploy at Scale · Genesis AI · [原站](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html) · [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) · [本地原件](../../../raw/f6325ddcf08fbf5a11292e64f036c615e5b9404d97ac7c97efd2854b557f6ba8)
  材料版本 `digest-material-f6325ddcf08fbf5a11292e64f036c615e5b9404d97ac7c97efd2854b557f6ba8@1`；获取方式 `web_search_verified_primary`。
  > - Company: Genesis AI, full-stack physical AI and general-purpose robotics company co-founded in March 2025 by Zhou Xian (CEO, CMU robotics PhD) and Théophile Gervet (President, former Mistral AI researcher, CMU PhD), operating out of San Carlos, California and Paris, France. — 原文提取
  > - Series A Financing (2026-11-17): \$500M Series A at a \$3.5B post-money valuation, co-led by Premji Invest, Khosla Ventures, and Eclipse. — 原文提取
- Genesis Raises \$500M Series A to Fund Its Next Chapter · Genesis AI · [原站](https://genesis.ai/blog/genesis-raises-500m-series-a-to-fund-its-next-chapter) · [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) · [本地原件](../../../raw/d5b692e1d11227a0e420e4934fbfe20fc9be531f3a62076a688ee691e13915a8)
  材料版本 `digest-material-d5b692e1d11227a0e420e4934fbfe20fc9be531f3a62076a688ee691e13915a8@1`；获取方式 `web_search_verified_primary`。
  > - Core Thesis (Full-Stack Embodied Native): Physical AGI requires co-designing robot hardware, data capture, physics simulation/evaluation, and foundation models in a closed loop rather than optimizing any single layer in isolation. — 原文提取
  > - Robot Body (Eno): Adopts a non-humanoid wheeled base with a vertically foldable torso, dual arms, and 20-DoF bionic compliant-skin dexterous hands — trading bipedal form factor for endurance, mobility efficiency, cost, and adjustable workstation height. — 原文提取
- GENE-26.5: Advancing Robotic Manipulation to Human Level · Genesis AI · [原站](https://genesis.ai/blog/gene-26-5-advancing-robotic-manipulation-to-human-level) · [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) · [本地原件](../../../raw/34963b1ae13b2ed5428cfe6b795b938851fc8b1ce9ba57adf1abf5571127eebb)
  材料版本 `digest-material-34963b1ae13b2ed5428cfe6b795b938851fc8b1ce9ba57adf1abf5571127eebb@1`；获取方式 `web_search_verified_primary`。
  > - Five Evaluation Axes: Spatial precision, temporal orchestration, contact richness, bimanual coordination, and tool interaction. — 原文提取
  > - Three-Source Hybrid Data Engine: Combines third-person video for breadth, egocentric human video for natural hand-object interaction, and instrumented tactile/EMF gloves for high-fidelity hand motion and force signals (over 200,000 hours of egocentric/multimodal training foundation expanding toward million-hour scale). — 原文提取
- Genesis-Embodied-AI/genesis-world · Genesis AI · [原站](https://github.com/Genesis-Embodied-AI/genesis-world) · [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) · [本地原件](../../../raw/b7cb6b25d683cf0c0ee6020d00a03bb1e1fe440602fa01ad205a4f41a53117ff)
  材料版本 `digest-material-b7cb6b25d683cf0c0ee6020d00a03bb1e1fe440602fa01ad205a4f41a53117ff@1`；获取方式 `http_full_text_snapshot`。
  > - \*\*Pull requests\*\* for new features or bug fixes. - \*\*Bug reports\*\* through GitHub Issues. - \*\*Suggestions\*\* to improve Genesis's usability. — 原文提取
  > Refer to our \[contribution guide\](https://github.com/Genesis-Embodied-AI/genesis-world/blob/main/.github/contributing/PULL\_REQUESTS.md) for more details. — 原文提取

归属与范围：主信源穿透至 Genesis AI 官方 Series A 博客与 PR Newswire 正式通稿（2026-11-17），并关联 GENE-26.5 官方技术博客与 Genesis-Embodied-AI 开源仓库；量子位（QbitAI）编译稿退居 trigger\_source。同时与本工作台既有 Maxinsights 供应链实证档案交叉核查，勘误创始人大名、合投历史口径及 20 万小时数据来源边界。

来源缺口：

- `not_disclosed`：Series A \$500M 中三大领投方（Premji Invest、Khosla Ventures、Eclipse）与 NVIDIA、AMD Ventures、Bpifrance、HSG、Durable Capital、T. Rowe Price 等各自出资比例与治理席位未公开。
- `not_disclosed`：GENE-26.5 百万小时级训练语料中，外部采购（如 Maxinsights 20 万小时第一视角人类视频）与自有 EMF 触觉手套实采、仿真合成数据的精确配比及真机样本效率曲线未公开；Genesis World 仿真与真机对照相关性 r = 0.8996 的任务覆盖明细未公开。
- `not_disclosed`：轮式通用机器人 Eno 的单机 BOM 成本、商业定价/RaaS 模式、2026 年底工业/物流/实验室首批交付台数、营收合同与长时无故障率（MTBF）均未公开。
- `unavailable`：受沙箱外网白名单限制，PR Newswire 与 Genesis AI 官网域名无法直连抓取完整 HTML，已通过多源检索交叉核验标题、日期、股东名单与技术参数并归档核验快照；GitHub 开源仓 genesis-world 已通过 GitHub 官方 API 直拉完整元数据与 README 归档。

[返回赛道总览](../赛道总览.md#digest-53bf5c55620f343d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
