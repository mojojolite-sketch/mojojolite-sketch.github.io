---
title: "番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争"
type: blog_digest
sector: "具身智能"
source: "@David_yc607（X 原创深度综述 · 穿透核查 Tesla / 小米 / 小鹏 / 引望 / 理想一手资料）"
published_at: "2026-12-02"
raw_sha256: "c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac"
material_version: "digest-material-c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac@1"
origin_url: "https://x.com/David_yc607/status/2128110702141534404"
trigger_source: "X (@David_yc607)"
trigger_url: "https://x.com/David_yc607/status/2128110702141534404"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9346
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "x"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Tesla FSD V15 (UVE + 3B Driving + 1B Reality View)", "entity": "Tesla", "mechanism": "以 18 Hz 运行的共享 Universal Vision Encoder（UVE）同时向 3B 驾驶策略模型与 1B 条件均值流扩散渲染分支（8 帧 @ 36 fps）供电，实现感知特征跨任务复用", "metric_or_tradeoff": "Reality View 仅耗费约半颗 AI4 TRIP 加速器，但共享表征不等于共享语义解读，渲染画面受生成式世界先验补全且存在刷新滞后，不能直接充当驾驶决策安全窗口", "source_url": "https://x.com/elonmusk/status/2124458557525397780"}, {"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Xiaomi Auto World Model 2.0 & DriveLaW", "entity": "Xiaomi EV", "mechanism": "DriveLaW 将 2B 视频世界模型的隐空间特征直接注入 133M 扩散轨迹规划器；World Model 2.0 结合 VTA、GLA 与前馈 WorldRec 2.0（3D Gaussian 场景记忆）统一 1-7 路车端多视角与机器人世界建模", "metric_or_tradeoff": "1,260 万片段（12.6M）训练规模下 PAI-Bench-G 驾驶视频质量达 78.0，DriveLaW 在 NAVSIM Navtest 达 89.1 PDMS（FID 4.6 / FVD 81.3）；学术论文指标尚不等同于量产车端部署", "source_url": "https://arxiv.org/abs/2611.01677"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "XPeng X-Mind & X-Foresight", "entity": "XPeng", "mechanism": "X-Foresight 在统一 Token 空间以分块自回归联合预测未来画面与自车动作；X-Mind 将 BEV 布局与交规导航先验融为抽象思维草图，经 Deep Compression Autoencoder（DC-AE）压缩并配合循环块扩散在单次前向中完成隐式未来推演", "metric_or_tradeoff": "基于约 28 万小时（34M 片段）七路视频训练，将 12 帧未来推演压缩至 96 Token，6 秒横向/纵向 ADE 降至 0.1765 / 1.1849 且推理开销仅为基线 1.1 倍（对比 3DGS 19.0 倍与稠密图像 22.0 倍）", "source_url": "https://arxiv.org/abs/2606.28758"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "DynVLA (Dynamics CoT)", "entity": "Yinwang Intelligent Technology", "mechanism": "引入 Dynamics Tokenizer 将未来世界动态压缩为紧凑离散 Token 形成 Dynamics Chain-of-Thought，在动作生成前显式拆分 Ego-centric Dynamics 与 Environment-centric Dynamics 并经 SFT 与 RFT 联合优化", "metric_or_tradeoff": "在 NAVSIM 与 Bench2Drive 上优于文本 CoT 与稠密视觉 CoT，训练仍保留未来图像与 BEV Map 重建约束；论文成果尚不能直接等同于量产 ADS 全量能力", "source_url": "https://arxiv.org/abs/2603.11041"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Li Auto MindVLA-o1", "entity": "Li Auto", "mechanism": "于 2026 NVIDIA GTC 发布，采用原生 3D ViT 融合相机与激光雷达几何信息，结合前馈 3DGS 场景理解、VLA-MoE 动作生成、MindSim 闭环强化学习与自研芯片软硬协同完成隐空间未来预测", "metric_or_tradeoff": "强调将算力集中于动作相关隐空间而非逐像素视频生成，但截至 2026-12-03 尚缺公开技术论文与可复现基准表", "source_url": "https://x.com/David_yc607/status/2128110702141534404"}]
---

<a id="digest-c655ee480949beb6"></a>
# 番外篇：从 BEV 到 UVE：重新理解 Tesla FSD V15 与下一代自动驾驶的技术竞争

2026-12-02 · @David\_yc607（X 原创深度综述 · 穿透核查 Tesla / 小米 / 小鹏 / 引望 / 理想一手资料） · 有来源缺口

[本地原件归档](../../../raw/c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac) · 固定材料版本 `digest-material-c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac@1` · [一手原站](https://x.com/David_yc607/status/2128110702141534404)

## 观点

- 观点：下一代自动驾驶的竞争落脚于车端算力与带宽约束下的隐空间动态预测、几何先验锚定与不确定性校准，不在于形式上抛弃 BEV/Occupancy 或单看车机画面逼真度。
- 定义：Universal Vision Encoder（UVE）是 [Tesla](../entities/companies/Tesla.md) FSD V15 部署的 18 Hz 共享视觉主干；本篇综述拆解 BEV、Occupancy、End-to-End、UVE 与世界模型的层级分工及中美路线。
- 背景与归属：独立技术作者 [David Chang](../entities/people/David%20Chang.md)（`@David_yc607`）2026-12-02 长文，本工作台穿透核查了 [Elon Musk](../entities/people/Elon%20Musk.md) 原帖与小米、小鹏、引望、理想的一手披露。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: We propose BEVFormer, a paradigm for autonomous driving that applies both T…](assets/auto_pdf_c655ee48_fig1.webp)
![原论文 p.4 · Figure 2: Overall architecture of BEVFormer. (a) The encoder layer of BEVFormer conta…](assets/auto_pdf_c655ee48_fig2.webp)
![原论文 p.10 · Figure 3: The detection results of subsets with different visibilities. We divide th…](assets/auto_pdf_c655ee48_fig3.webp)
![原论文 p.11 · Figure 4: Visualization results of BEVFormer on nuScenes val set. We show the 3D bbo…](assets/auto_pdf_c655ee48_fig4.webp)
<!-- primary-visual-gallery:end -->

## 架构正交拆解：BEV、Occupancy 与 UVE 的层级分工

原文指出，BEV、Occupancy、End-to-End、UVE 与 World Model 分属不同抽象层级，不存在单向取代关系。BEV 将多目图像投影至统一地平面网格；Occupancy 与 Occupancy Flow 弥补目标检测框难以刻画散落货物、特种车等异形障碍物的短板，转向空间三维占用与运动预测；End-to-End（如 CVPR 2023 最佳论文 UniAD）消除感知、跟踪、预测与规划间的人工接口误差累积；UVE 充当多任务共享视觉主干；World Model 刻画环境在动作条件下的状态演化。

以 ECCV 2022 的 BEVFormer（`arXiv:2203.17270`，nuScenes test 56.9% NDS）为例，其经 Spatial Cross-Attention 与 Temporal Self-Attention 生成张量 `F_BEV ∈ R^(H × W × C)`，本身就是承载语义、几何与时序的隐表征，可绕过检测框直连规划网络。对于 UVE 内部组织，作者倾向 Hybrid Latent：驾驶需要距离、速度与可通行空间几何约束，而 Reality View 需要纹理与光影连续性。整体演进主轴是从早期人工压缩损失走向通用与可预测世界表征，互联网视频预训练（Tesla FSD V15 使用数百万互联网视频升级编码器）可补充遮挡与交互先验，但缺少传感器标定与控制反馈，仍须与车队时空动作数据互补。

## 车端边界：Reality View 证明了什么，没证明什么

对照 Elon Musk 公开账本，Tesla FSD V15 的 18 Hz UVE 输出共享特征，分叉供给 3B 参数驾驶模型与 1B 参数独立渲染模型（Conditional MeanFlow / Diffusion）；生成分支结合历史画面去噪，每次输出 8 帧 @ 36 fps，约占 1/2 颗 AI4 SoC TRIP 引擎。渲染画面实际混合了 UVE 观测特征、历史生成帧与渲染网络自身学得的世界先验。

由此引出两条工程边界：

- 画面逼真度不等于几何精度：生成模型可靠先验补全树皮或积水倒影，却无法证明 UVE 编码了积水深度与路面摩擦系数。
- 视觉可解码不等于决策语义：3B 驾驶模型与 1B 渲染模型参数与输出空间独立，网友已观测到 Reality View 红绿灯变化相对实景存在分组生成滞后，难以作为透视驾驶策略大脑的直接窗口。
- 算力指标重心迁移：半颗 TRIP 依赖上游已算完的 UVE 特征，车端芯片竞争正从标称 TOPS 转向实际有效吞吐、SRAM/带宽利用率与端到端延迟。

云端世界模型与车端编码器存在四种耦合路径：合成数据（生成长尾高危样本，最成熟）、知识蒸馏（云端向车端迁移，Tesla 尚未披露实证）、联合训练（同时服务未来状态预测与动作反馈）与隐空间世界模型（在隐空间直接按 `z(t+1) = f(z(t), a(t))` 推演，跳过无关像素重建）。

## 中美物理世界建模路线对照与一手实证

| 主体与体系 | 一手依据 | 技术机制与表征 | 公开量化指标与工程边界 |
| --- | --- | --- | --- |
| [Tesla](../entities/companies/Tesla.md) FSD V15 | 官方 X（2026-11） | 18 Hz UVE 分叉供给 3B 驾驶与 1B 条件均值流渲染 | 8 帧 @ 36 fps，占半颗 AI4 TRIP；宣称安全接管改善 25x 但缺基线与总里程 |
| [Xiaomi EV](../entities/companies/Xiaomi%20EV.md) + HUST | `arXiv:2611.01677` / `2512.23421` | DriveLaW（2B Video DiT + 133M 规划器）；WM 2.0（VTA+GLA+WorldRec 2.0） | 1,260 万片段；NAVSIM 89.1 PDMS、FID 4.6；PAI-Bench-G 78.0、闭环碰撞率 0.4% |
| [XPeng](../entities/companies/XPeng.md) PWM | `arXiv:2605.24892` / `2606.28758` | X-Mind 以 BEV+交规草图经 DC-AE 将 12 帧压为 96 Token | 28 万小时数据；1.1x 基线耗时降 6s ADE 至 0.1765/1.1849，远快于 3DGS（19.0x） |
| CASIA + [Yinwang Intelligent Technology](../entities/companies/Yinwang%20Intelligent%20Technology.md) | `arXiv:2603.11041`（ICML 2026） | DynVLA 经 Dynamics Tokenizer 解耦自车与环境动态，保留 BEV 监督 | NAVSIM 与 Bench2Drive 优于文本/图像 CoT；论文模型独立于 ADS 量产包 |
| [Li Auto](../entities/companies/Li%20Auto.md) MindVLA-o1 | GTC 2026 演讲（2026-03） | 原生 3D ViT + 前馈 3DGS + 隐空间世界模型 + VLA-MoE | 宣称支持 500 米以上 3D 感知并跳过逐像素生成；暂无公开论文与评测表 |

可反驳条件：若截至 2027-06-30，Tesla 实测证实 UVE 已完全舍弃显式几何监督且无动作条件推演下接管里程反超同代几何约束架构 2 倍以上，或上述国内隐空间世界模型均未落地任何量产车端 OTA 链路，则需修正上述判断。

## 交叉核查与口径边界

本工作台核查确认 Elon Musk 原帖 18 Hz/3B/1B/半颗 TRIP 参数与原帖一致，并对两处口径纠偏：一是原帖将 DynVLA 笼统归为华为团队，实为中科院自动化所与 [Huawei](../entities/companies/Huawei.md) 车 BU 独立实体引望联合署名；二是理想 MindVLA-o1 截至 2026-12 仅有发布会宣言而无公开论文，不可与开源论文基准直接等价。Tesla 未公开 UVE 隐空间结构与车队接管统计，国内方案多停留在离线或仿真基准。

---

## 原文摘录与一手信源存证

> 随着前几篇文章的发布，收到了很多好评，感谢大家。我也收到了很多提问，其中最有意思的一种观点就是从BEV → Occupancy → End-to-End → UVE，是一个线性进化的过程。说实话这些英文缩写对于大部分人来说确实很绕口，硅谷和AI界是我见过在喜欢创造新概念和新词汇的领域。远超过保健品行业。那么今天我们就沿着特斯拉当年说过的这些词语来梳理一下。
> — 原文摘录，文字段落 1；证据 `digest-material-c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac-excerpt-1@1`

> 这个叙事听起来非常符合 AI 的发展规律，但如果我们真正从自动驾驶系统架构、神经网络和物理世界建模的角度去分析，就会发现，这几个技术概念都不在一个维度，从何拿来硬比较呢？
> — 原文摘录，文字段落 2；证据 `digest-material-c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac-excerpt-2@1`

> BEV 不一定已经消失，Occupancy 也不一定已经消失。它们甚至有可能依然存在于 UVE 的内部，或者参与 UVE 的训练过程。
> — 原文摘录，文字段落 3；证据 `digest-material-c655ee480949beb605b317e6064d77c2034e15ad87e49c707459d5409e71efac-excerpt-3@1`

一手材料：

- Elon Musk on FSD v15 Reality View, Universal Vision Encoder & Conditional Mean-Flow Diffusion Architecture · Elon Musk (@elonmusk) / Tesla · [原站](https://x.com/elonmusk/status/2124458557525397780) · [主体档案：Tesla](../entities/companies/Tesla.md) / [主体档案：Tesla AI](../entities/companies/Tesla%20AI.md) / [主体档案：Elon Musk](../entities/people/Elon%20Musk.md) · [本地原件](../../../raw/36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec)
  材料版本 `digest-material-36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec@1`；获取方式 `fxtwitter_api`。
  > We’ve had a ~pixel-perfect world model since last year, which is critical for synthetic data generation. — 原文提取
  > The (much) smaller version of that in the car is a conditional mean-flow model, based on the recent sequence of Tesla Universal Vision Encoder features, which are the same ones that are plugged into the 3B encoder model that produces the driving actions. — 原文提取
- Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View · Tesla (@Tesla) · [原站](https://x.com/Tesla/status/2124222447855743019) · [主体档案：Tesla](../entities/companies/Tesla.md) · [本地原件](../../../raw/8d24db6d1900f62477218318796761cb0851f032f02baebb21825f660f387dda)
  材料版本 `digest-material-8d24db6d1900f62477218318796761cb0851f032f02baebb21825f660f387dda@1`；获取方式 `tg_approved_full_text`。
  > Navigation for start & end of the trip now learns end-to-end from fleet route preferences. Later v15 releases will expand this to the entire route. — 原文提取
  > You also should notice better detection of signs, animals, debris, potholes and standing water, plus more natural speed handling in school zones and inclement weather. — 原文提取
- BEVFormer: Learning Bird's-Eye-View Representation from Multi-Camera Images via Spatiotemporal Transformers · Zhiqi Li et al. (Shanghai AI Lab / Nanjing University / SenseTime) · [原站](https://arxiv.org/abs/2203.17270) · [主体档案：Shanghai AI Lab (上海人工智能实验室)](../entities/labs/Shanghai%20AI%20Lab%20%28%E4%B8%8A%E6%B5%B7%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%AE%9E%E9%AA%8C%E5%AE%A4%29.md) / [主体档案：Zhiqi Li](../entities/people/Zhiqi%20Li.md) · [本地原件](../../../raw/17557e1233466b1415d0f0c5898f836974556bdd34ac0421cf8103722df2f9ca)
  材料版本 `digest-material-17557e1233466b1415d0f0c5898f836974556bdd34ac0421cf8103722df2f9ca@1`；获取方式 `http_full_text`。
  > Abstract:3D visual perception tasks, including 3D detection and map segmentation based on multi-camera images, are essential for autonomous driving systems. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Planning-oriented Autonomous Driving (UniAD) · OpenDriveLab (Shanghai AI Lab / Wuhan University / SenseTime) · [原站](https://arxiv.org/abs/2212.10156) · [主体档案：Hongyang Li](../entities/people/Hongyang%20Li.md) · [本地原件](../../../raw/b5d5db7a54ea2ae30b6d0a055142f13fe075955ec38906c8663bd146ea751e06)
  材料版本 `digest-material-b5d5db7a54ea2ae30b6d0a055142f13fe075955ec38906c8663bd146ea751e06@1`；获取方式 `http_full_text`。
  > Abstract:Modern autonomous driving system is characterized as modular tasks in sequential order, i.e., perception, prediction, and planning. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Xiaomi Auto World Model 2.0: Causal World Models for Real-World Driving and Embodied Intelligence · Xiaomi EV / Xiaomi Auto · [原站](https://arxiv.org/abs/2611.01677) · [主体档案：Xiaomi EV](../entities/companies/Xiaomi%20EV.md) · [本地原件](../../../raw/33565411d08cfe2c62d33011cd52c8dff721fdbd3970bcfde78e8ab218450063)
  材料版本 `digest-material-33565411d08cfe2c62d33011cd52c8dff721fdbd3970bcfde78e8ab218450063@1`；获取方式 `http_full_text`。
  > Abstract:We present Xiaomi Auto World Model 2.0, a unified streaming causal world model for Physical AI. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- DriveLaW: Unifying Planning and Video Generation in a Latent Driving World · Huazhong University of Science and Technology (HUST) & Xiaomi EV · [原站](https://arxiv.org/abs/2512.23421) · [主体档案：Xiaomi EV](../entities/companies/Xiaomi%20EV.md) / [主体档案：HUST](../entities/labs/HUST.md) · [本地原件](../../../raw/6f393d3a0e0cc30ae401b9e8ba614eaea50abf66fd9458200cd33eb3087eff57)
  材料版本 `digest-material-6f393d3a0e0cc30ae401b9e8ba614eaea50abf66fd9458200cd33eb3087eff57@1`；获取方式 `http_full_text`。
  > Abstract:World models have become crucial for autonomous driving, as they learn how scenarios evolve over time to address the long-tail challenges of the real world. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- X-Foresight: A Joint Vision-Action Causal Forecasting Network via Predictive World Modeling · PWM Team, XPeng Inc. · [原站](https://arxiv.org/abs/2605.24892) · [主体档案：XPeng](../entities/companies/XPeng.md) · [本地原件](../../../raw/38440409281e4b898e12eec8c5c4b7fd952a67b1dd115f4610db7c9b0020055f)
  材料版本 `digest-material-38440409281e4b898e12eec8c5c4b7fd952a67b1dd115f4610db7c9b0020055f@1`；获取方式 `http_full_text`。
  > Abstract:Physical world knowledge resides mainly in videos. Equipping Vision-Language-Action (VLA) models with such knowledge is fundamental for safe and generalizable planning. — 原文提取
  > To learn world knowledge effectively, we introduce X-Foresight, a predictive world model integrated directly into the VLA architecture to jointly learn world modeling and real-time action control. — 原文提取
- X-Mind: Efficient Visual Chain-of-Thought via Predictive World Model for End-to-End Driving · PWM Team, XPeng Inc. · [原站](https://arxiv.org/abs/2606.28758) · [主体档案：XPeng](../entities/companies/XPeng.md) · [本地原件](../../../raw/c016eb91cf1eb5dd5e42c308f9941628e6c90ff5eb9e2aa3dd0c782bce5c6b30)
  材料版本 `digest-material-c016eb91cf1eb5dd5e42c308f9941628e6c90ff5eb9e2aa3dd0c782bce5c6b30@1`；获取方式 `http_full_text`。
  > Abstract:Predicting future states is essential for autonomous agents, yet current Vision-Language-Action (VLA) models fundamentally lack this capability, relying instead on reactive perception-action mapping. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- DynVLA: Learning World Dynamics for Action Reasoning in Autonomous Driving · NLPR (CASIA) & Yinwang Intelligent Technology Co. Ltd. · [原站](https://arxiv.org/abs/2603.11041) · [主体档案：Huawei](../entities/companies/Huawei.md) / [主体档案：CASIA](../entities/labs/CASIA.md) · [本地原件](../../../raw/79888441a98c247f663ed2d5deb11f4aeac1296df600e7219a75c1f443063a83)
  材料版本 `digest-material-79888441a98c247f663ed2d5deb11f4aeac1296df600e7219a75c1f443063a83@1`；获取方式 `http_full_text`。
  > Abstract:We propose DynVLA, a driving VLA model that introduces a new CoT paradigm termed Dynamics CoT. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已完成 @David\_yc607 2026-12-02 番外篇长文与全部引用技术路线的一手论文/官方披露穿透核查：（1）核验 BEVFormer（arXiv:2203.17270）、UniAD（arXiv:2212.10156）、Tesla FSD v15（status/2124222447855743019 及 Musk status/2124458557525397780）、DriveLaW（arXiv:2512.23421 / CVPR 2026）、Xiaomi Auto World Model 2.0（arXiv:2611.01677）、X-Foresight（arXiv:2605.24892）、X-Mind（arXiv:2606.28758）与 DynVLA（arXiv:2603.11041 / ICML 2026）；（2）纠正原帖对 DynVLA 机构归属的笼统表述（论文第一完成单位为中科院自动化所 NLPR，企业合作方为深圳引望智能技术有限公司 Yinwang Intelligent Technology Co. Ltd.，对应华为车BU独立新主体）；（3）补全各家论文公开量化指标（X-Mind 12 帧压缩至 96 Token 带来 1.1x 推理开销 vs 3DGS 19.0x 与图像 22.0x；DriveLaW NAVSIM PDMS 89.1；Xiaomi WM 2.0 12.6M 片段与 WorldRec 2.0 深度精度 96.3%）并单列理想 MindVLA-o1 缺纸质论文/公开评测的证据边界。

来源缺口：

- `not_disclosed`：Tesla 尚未公开 Universal Vision Encoder（UVE）内部隐空间结构（BEV / 3D-4D / Scene Tokens / Hybrid Latent 具体配比）、损失函数权重、3B 驾驶网络是否内置隐空间未来推演分支，以及 Reality View 的几何幻觉率与不确定性标定基准。 [线索](https://x.com/elonmusk/status/2124458557525397780)
- `not_disclosed`：理想汽车于 2026-03-17 NVIDIA GTC 发布的 MindVLA-o1 截至 2026-12-03 尚未发布可核查的同行评审 arXiv 论文或开源评测表，其原生 3D ViT、前馈 3DGS 与隐空间世界模型的具体算力预算与真实道路指标仅依赖发布会及媒体转述口径。 [线索](https://x.com/David_yc607/status/2128110702141534404)
- `unavailable`：原帖末尾附带的 X Article 链接（article/2128097273993375744）与作者 @David\_yc607（David Chang）自身行业履历均无公开机构背书；其中 Article 正文已随推文主体完整捕获入库。 [线索](https://x.com/i/article/2128097273993375744)
- `pending_verification`：实体关系入库跳过 (Xiaomi EV --produces--\> Xiaomi Auto World Model 2.0)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `pending_verification`：实体关系入库跳过 (XPeng --produces--\> X-Mind)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `pending_verification`：实体关系入库跳过 (Yinwang Intelligent Technology --affiliated\_with--\> Huawei)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Li Auto --produces--\> MindVLA-o1)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `pending_verification`：实体关系入库跳过 (Zhiqi Li --produces--\> BEVFormer)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-c655ee480949beb6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
