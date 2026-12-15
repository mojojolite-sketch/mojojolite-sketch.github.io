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

- ==定义==：Universal Vision Encoder（UVE）是 [Tesla](../entities/companies/Tesla.md) 在 FSD V15 中部署的 18 Hz 共享视觉编码器主干；本篇为独立技术作者 [David Chang](../entities/people/David%20Chang.md)（`@David_yc607`）面向自动驾驶表征层级（BEV 空间网格、Occupancy 三维占用、End-to-End 联合训练、UVE 共享编码器与 World Model 状态推演）及中美世界模型驾驶路线的机制综述。
- 实证与边界：穿透原帖引用的一手披露与 arXiv 论文可见，车端实测层面 Tesla 公开了 18 Hz UVE 同步驱动 3B 驾驶模型与 1B Conditional MeanFlow 渲染分支（8 帧 @ 36 fps、约占 1/2 颗 AI4 SoC TRIP 引擎）且编码器经数百万互联网视频预训练；学术验证层面，[Xiaomi EV](../entities/companies/Xiaomi%20EV.md) × HUST 的 DriveLaW 在 NAVSIM 达 89.1 PDMS、Xiaomi Auto World Model 2.0 在 PAI-Bench-G 达 78.0，[XPeng](../entities/companies/XPeng.md) 的 X-Mind 将 12 帧未来推演压缩至 96 个 Token 并以 1.1 倍基线开销降低 6 秒规划误差。实证边界在于：Tesla 未公开 UVE 隐空间组织方式、3B 网络是否内置未来推演及 FSD V15 车队接管统计，国内方案多停留在 nuScenes / NAVSIM / Bench2Drive 离线或闭环仿真基准（[Li Auto](../entities/companies/Li%20Auto.md) MindVLA-o1 截至 2026-12 尚无公开论文与评测表），且 1B 生成式 Reality View 的画面保真度不构成对 3B 驾驶策略内部决策或物理精确几何的直接验证。
- 口径与利益：原件为中文个人技术博主 `@David_yc607`（2026-12-02 粉丝约 1.10 万）的独立长文（`https://x.com/David_yc607/status/2128110702141534404`，文末链接同源 X Article `2128097273993375744`），属上篇 FSD V15 拆解的「番外篇」，作者自述具备工程背景但无官方机构背书；本工作台对照的 [Elon Musk](../entities/people/Elon%20Musk.md) 原帖与 Tesla 公告带有产品宣发及人才招揽口径，小米、小鹏、引望与中科院自动化所的 arXiv 论文代表各团队公开科研口径，理想 MindVLA-o1 则目前仅有 GTC 2026 发布会公开披露口径。

### 一、架构正交拆解：为什么 BEV 与 Occupancy 没有被 UVE 消灭

![原论文 p.1 · Figure 1: We propose BEVFormer, a paradigm for autonomous driving that applies both T…](assets/auto_pdf_c655ee48_fig1.png)

1. 五个概念分属不同抽象层级，不存在单向取代关系
   - 空间与占用表征层：BEV（Bird's-Eye-View）解决多目图像向统一地平面网格投影；Occupancy 及 Occupancy Flow 解决「Object-centric 检测框无法描述异形障碍物（散落货物、建筑垃圾、特种工程车）」的缺陷，转向 Space-centric 的三维占用与运动预测。
   - 训练范式与表征主干层：End-to-End 解决感知、跟踪、预测、规划之间人工接口割裂造成的误差累积（如 2023 年 CVPR 最佳论文 UniAD，由 [Hongyang Li](../entities/people/Hongyang%20Li.md) 等主导）；UVE（Universal Vision Encoder）是面向多任务的 Foundation Encoder；World Model 则回答环境在动作条件下的状态演化规律。
2. BEV 本身即可作为 Latent Representation，Hybrid Latent 是物理约束折中
   - 以 [Zhiqi Li](../entities/people/Zhiqi%20Li.md) 等在 ECCV 2022 提出的 BEVFormer（`arXiv:2203.17270`）为例，其通过 Spatial Cross-Attention 与 Temporal Self-Attention 生成张量 `F_BEV ∈ R^(H × W × C)`（空间网格 H×W 承载神经网络自学习的 C 维语义、几何与时序隐特征），完全可以绕过 Bounding Box 与显式车道线直接喂给下游规划网络。
   - 针对 UVE 内部究竟采用 BEV Latent、3D/4D Latent、Scene Tokens 还是 Hybrid Latent，作者倾向混合表征：驾驶需要精确的距离、速度与可通行空间几何约束，Reality View 需要纹理、色彩与光影连续性；保留适当几何先验有利于提升 Physical AI 的空间泛化效率。
3. 真正的演进主轴：从「过早压缩信息损失」走向「通用与可预测世界表征」
   - 演进序列为：Object-centric Representation → Space-centric Representation → Task-oriented Latent Representation → Universal Representation → Predictive World Representation。
   - 互联网视频预训练（Tesla 官方披露 FSD V15 使用数百万互联网视频升级编码器）可补充物体遮挡与自然交互先验，但缺少传感器标定、精确深度与控制反馈，未来仍须与车队精确时空动作数据互补。

### 二、车端工程边界：Reality View 证明了什么，没证明什么

![原论文 p.4 · Figure 2: Overall architecture of BEVFormer. (a) The encoder layer of BEVFormer conta…](assets/auto_pdf_c655ee48_fig2.png)

1. Shared Representation 不等于 Shared Interpretation
   - 对照 Elon Musk 公开账本：UVE 以 18 Hz 输出特征，供 3B 参数驾驶模型与 1B 参数独立生成模型（Conditional MeanFlow / Diffusion）复用；生成分支结合历史画面加入噪声去噪，每次输出 8 帧 @ 36 fps，占用约 1/2 颗 AI4 SoC TRIP 加速器。
   - 生成画面实际混合了三个信息源：UVE 近期观测特征、Previous Generation 时序连续画面、以及生成网络自身的 Learned World Prior（外加不构成观测证据的随机噪声）。
2. 两条安全红线与算力评价重构
   - Perceptual Realism 不等于 Geometric Accuracy：生成模型可以靠世界先验补全路边树皮树叶或光滑积水倒影，却无法证明 UVE 编码了积水深度与路面摩擦系数。
   - Visual Decodability 不等于驾驶决策语义：3B 驾驶模型与 1B 渲染模型参数、目标和输出空间各自独立，且现实中网友已观察到 Reality View 红绿灯变化相对实景存在时延（分组生成与计算滞后）。因此 Reality View 是共享特征驱动的实时可视化系统，难以充当直接透视 FSD 大脑决策的窗口。
   - 芯片竞赛转向有效吞吐与内存带宽：半颗 TRIP 依赖上游已算完的 UVE 特征，脱离共享编码器无法独立成环；车端芯片竞争重点应从标称 TOPS（500 / 1,000 / 2,000 TOPS）转向实际有效吞吐、SRAM/带宽利用率与端到端延迟。

### 三、云端世界模型与车端编码器的四种耦合模式

1. Synthetic Data（合成数据）：云端生成长尾高危交互与极端天气样本反哺感知与规划训练，是目前最成熟的工程路径。
2. Knowledge Distillation（知识蒸馏）：将云端大模型世界知识对齐迁移至算力受限的车端小模型，但 Tesla 尚未公开云端世界模型向 UVE 蒸馏的具体实现证据。
3. Joint Training（联合训练）：在统一框架内要求 Vision Encoder 同时服务未来状态预测与驾驶动作反馈，主动塑造特征保留方向。
4. Latent World Modeling（隐空间世界模型）：直接在编码器隐空间 `z(t+1) = f(z(t), a(t))` 推演动作条件下的未来状态变化，把算力集中到影响决策的动态交互，跳过无关像素纹理重建。

### 四、本工作台核查与机构口径纠偏（✅ / ⚠️ / ❌）

- ✅ 架构定位与一手数据核实（本工作台核查）：核验 `arXiv:2203.17270`（BEVFormer 在 nuScenes test 达 56.9% NDS，较前代高 9.0 个百分点）与 `arXiv:2212.10156`（UniAD 获 CVPR 2023 Best Paper），确认原文「BEV 为高维隐特征张量、UniAD 早于概念炒作即完成感知-占用-规划端到端打通」完全成立；同时核验 Elon Musk 原帖 `2124458557525397780`，18 Hz UVE / 3B 驾驶 / 1B 条件均值流 / 8 帧 @ 36 fps / 半颗 TRIP 等关键工程参数均准确吻合。
- ⚠️ DynVLA 机构归属精确纠偏（本工作台核查）：原帖第四节 03 将 DynVLA 笼统归为「华为相关研究团队」，经核查 ICML 2026 官方论文 `arXiv:2603.11041` 与项目主页，其第一署名单位为中国科学院自动化研究所模式识别国家重点实验室（CASIA NLPR），企业联合单位为独立运营的深圳引望智能技术有限公司（[Yinwang Intelligent Technology](../entities/companies/Yinwang%20Intelligent%20Technology.md)，[Huawei](../entities/companies/Huawei.md) 车BU独立实体）。论文在 NAVSIM、Bench2Drive 与私有数据集优于 Textual CoT 与 Visual CoT，但与量产 ADS 软件版本之间仍存在工程映射边界。
- ✅ 小米与小鹏论文量化基准补全（本工作台核查）：经核查原帖遗漏的公开实验指标——（1）DriveLaW（`arXiv:2512.23421`，CVPR 2026）由 2B Video DiT 与 133M 扩散规划器构成，在 nuScenes 验证集取得 FID 4.6（较此前最优降低 33.3%）与 FVD 81.3，并在 NAVSIM Navtest 取得 89.1 PDMS（高于 WoTE 的 88.3 与 PWM 的 88.1）；（2）Xiaomi Auto World Model 2.0（`arXiv:2611.01677`）基于 1,260 万训练片段引入 View-Temporal Attention、Gated Linear Attention 与前馈 WorldRec 2.0，在 PAI-Bench-G 驾驶视频质量达 78.0，WorldRec 2.0 在 Waymo 深度重建达 δ1 精度 96.3%；（3）小鹏 X-Mind（`arXiv:2606.28758`）在约 28 万小时（34M 片段）七路相机数据上验证，相比纯图像（3,584 Token / 22.0x 推理开销）与 3DGS（3,072 Token / 19.0x 开销），其 96-Token 隐式思维草图仅需 1.1x 推理开销即把 6 秒横向/纵向 ADE 分别降至 0.1765 与 1.1849。
- ⚠️ 理想 MindVLA-o1 一手资料缺口与研究阶段边界（本工作台核查）：[Li Auto](../entities/companies/Li%20Auto.md) 于 2026-03-17 NVIDIA GTC 发布的 MindVLA-o1 确实主推原生 3D ViT（融合相机与激光雷达）、前馈 3D 重建、隐空间预测世界模型及 VLA-MoE，但截至 2026-12-03 未公开同行评审论文或开源代码基准；将其与已发布详细消融实验及开源代码的 DriveLaW / DynVLA / X-Mind 并列时，须明确区分「发布会架构宣言」与「可复现实验基准」。

### 五、跨主体与同业对照：中美物理世界建模的四条路线

| 主体与代表体系 | 一手依据与时间 | 核心技术机制与表征选择 | 公开量化指标与工程取舍 | 当前验证阶段与边界 |
| :--- | :--- | :--- | :--- | :--- |
| [Tesla](../entities/companies/Tesla.md) FSD V15（UVE + Reality View） | 官方 X 披露（2026-11-21/22） | 18 Hz UVE 共享视觉特征分叉喂给 3B 驾驶模型与 1B Conditional MeanFlow 渲染分支；百万互联网视频预训练 | 8 帧 @ 36 fps，渲染支路仅占 1/2 颗 AI4 TRIP 加速器；官方宣称安全关键接管改善 25x（缺基线与总里程） | 已向早期 AI4 量产车队推送，但未披露 3B 驾驶头是否内置未来世界推演与渲染幻觉率 |
| [Xiaomi EV](../entities/companies/Xiaomi%20EV.md) + HUST（World Model 2.0 + DriveLaW） | `arXiv:2611.01677` / `arXiv:2512.23421`（CVPR 2026） | DriveLaW 将 2B Video DiT 隐特征注入 133M 扩散规划器；WM 2.0 用 VTA + GLA + WorldRec 2.0 统一 1-7 路车与机器人建模 | 12.6M 视频片段；DriveLaW NAVSIM PDMS 89.1、FID 4.6；WM 2.0 PAI-Bench-G 78.0、闭环碰撞率降至 0.4% | 论文与代码开源扎实，跨越驾驶与具身机器人，但尚未等价披露量产车型全量上车状态 |
| [XPeng](../entities/companies/XPeng.md) PWM（X-Foresight + X-Mind） | `arXiv:2605.24892` / `arXiv:2606.28758`（2026-05/06） | X-Foresight 分块自回归联合预测多视角与动作；X-Mind 以 BEV + 交规草图经 DC-AE 将 12 帧压缩为 96 Token，循环块扩散单次前向推理 | 28 万小时七路数据（34M 片段）；X-Mind 仅 1.1x 基线推理耗时即降 6s ADE 至 0.1765 / 1.1849，远快于 3DGS（19.0x） | 专门针对车端算力与延迟墙做极致压缩，保留 BEV 几何草图作为压缩锚点 |
| CASIA + [Yinwang Intelligent Technology](../entities/companies/Yinwang%20Intelligent%20Technology.md)（DynVLA） | `arXiv:2603.11041`（ICML 2026） | Dynamics CoT 经 Dynamics Tokenizer 将未来压缩为离散动态 Token，显式解耦 Ego-centric 与 Environment-centric Dynamics 并结合 SFT/RFT | 在 NAVSIM、Bench2Drive 与私有数据集中均优于文本 CoT 与图像级 Visual CoT，训练保留 BEV Map 重建监督 | 学术代码开源，精准解决视觉 CoT 像素冗余问题，但论文模型独立于 ADS 量产包 |
| [Li Auto](../entities/companies/Li%20Auto.md)（MindVLA-o1） | NVIDIA GTC 2026 演讲（2026-03-17） | 原生 3D ViT 融合相机与激光雷达深度，结合前馈 3DGS、VLA-MoE、MindSim 闭环 RL 与 Mach 芯片软硬协同 | 宣称支持 500 米以上 3D 空间感知与隐空间预测推理，把算力聚焦于动作决策（跳过逐像素视频生成） | 尚未发布公开 arXiv 论文或开源评测表，技术指标待公开审计 |

### 观点与可反驳条件
- ==观点==：本工作台判断，下一代自动驾驶（以及 FSD 向 Robotaxi 与 Optimus 演进的 Physical AI 底座）的竞争焦点落脚于谁能在有限车端算力与带宽约束下构建「高保真隐空间动态预测 + 显式几何先验锚定 + 可量化 Uncertainty 校准」的 Foundation Encoder 体系（胜负手在决策可用性与几何稳定性，不在形式上抛弃 BEV/Occupancy 或单看车机画面逼真度）；Tesla FSD V15 领先在百万视频预训练 UVE 与 AI4 车端多任务算力复用的大规模量产闭环工程，而小米 DriveLaW/WM 2.0、小鹏 X-Mind、中科院/引望 DynVLA 已经在「世界模型隐特征直接耦合规划」与「极致 Token 压缩」两条研究路径上跑通了比纯渲染更具决策针对性的机制原型。
- ==推翻条件==：若截至 2027-06-30（1）Tesla 公开披露 FSD V15/V16 车端架构实测数据证实 3B 驾驶模型与 1B Reality View 共享的 UVE 已完全舍弃所有显式几何监督且在无动作条件未来推演下安全接管里程反超同代有几何约束架构 2 倍以上，或（2）小米（WM 2.0 / DriveLaW）、小鹏（X-Mind）、引望（DynVLA）及理想（MindVLA-o1）截至 2027-06-30 均未将论文中的隐空间世界模型推演模块部署至任何量产车端智驾版本（OTA 城市 NOA 实测无对应延迟内推理链路），则上述「隐空间世界推演 + 几何先验融合将在车端成为主流决定性护城河」的判断需修正。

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
- `unverified_claim`：实体关系入库跳过 (Xiaomi EV --produces--\> Xiaomi Auto World Model 2.0)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (XPeng --produces--\> X-Mind)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (Yinwang Intelligent Technology --affiliated\_with--\> Huawei)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Li Auto --produces--\> MindVLA-o1)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (Zhiqi Li --produces--\> BEVFormer)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-c655ee480949beb6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
