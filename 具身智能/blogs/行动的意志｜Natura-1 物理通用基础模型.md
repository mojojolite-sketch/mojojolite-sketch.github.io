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

### 定义、背景归属与实证边界

- ==Natura-1 是什么（定义）==：[Nature Will (自然意志)](https://www.naturewill.com/about) 推出的首个面向物理世界的通用基础模型，采用 50B 参数 MoE Transformer 架构，通过超 100 万小时第一人称人类操作视频-语言-动作联合预训练与少量真机后训练，在 100 毫秒控制闭环内直接驱动 20-DoF 灵巧手执行零样本自然语言指令与长程灵巧操作，着力打通通用策略泛化能力与高自由度灵巧手控制精度之间的行业断层。
- 背景与归属：发布机构为 [Nature Will (自然意志)](https://www.naturewill.com/about)（网站备案号 京ICP备2026055952号-2），技术报告 [Natura-1: The Will to Act (NW-TR-2026-001)](https://www.naturewill.com/blog/natura-1) 署名为 Nature Will Team，发布时间为 2026-10-13。该机构将自身定位为研究驱动型物理通用智能团队，聚焦感知、预测、推理与行动闭环；真机评估主要在 ROKAE AR5 双臂配 20-DoF Wuji 灵巧手平台上进行，并以 ARX AC One 双臂夹爪作为对照平台。一手报告与官方关于页未披露公司工商股权结构、股东名单、具体融资轮次或经审计财务信息。
- 实证与边界：在 12 维度灵巧操作零样本基准上，Natura-1 在 ROKAE AR5 配 20-DoF Wuji 灵巧手平台分别取得 53.4（Base）与 59.1（Agentic）分；同平台下经灵巧手数据微调的 VLA 基线 π0.5 与作为编码式策略运行的前沿多模态模型 GPT-6-Astra（单任务 60 分钟时限）均未获得有效分数；在 ARX AC One 双臂夹爪平台（π0.5 经对应一般任务集的夹爪演示微调）上，π0.5 与 GPT-6-Astra 分别得分 13.5 与 16.7。Scaling 曲线显示，训练语料从约 44,000 小时增至 100 万小时后（teacher forcing 条件下无需额外微调），留出人类测试集 Action MSE 下降 47.7%、Action MAE 下降 37.3%，留出真机验证集 Action MSE 下降 67.7%、Action MAE 下降 49.3%。实证边界与信息缺口如下：模型权重、训练代码及 100 万小时语料子集均未开源；50B MoE 每次前向激活参数量、训练所用具体 GPU 型号与总卡时、推理端部署于机载计算单元还是远端 GPU 服务器，以及后训练阶段真机机器人数据的精确小时数与条目数均未公布；12 维度基准各维度测试题量、单次试验成功判定标准、Base 与 Agentic 版本的架构或外部规划器差异，以及 6 项额外微调长程演示（文中标有 †）的成功率与失败重试分布亦未披露。

> 口径与利益披露：本条目依据 Nature Will 官方发布的技术报告 NW-TR-2026-001 与官方关于页撰写，机构自身存在向研究界及产业生态展示其全栈数据管线、训练基建与通用灵巧操作能力的技术传播诉求；文中基准得分、内部动捕对比与算子吞吐测试均由研发团队自测得出，目前尚缺独立第三方复现、开源权重核验或公开商业交付数据。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_83023a87_fig1.webp)
![触发稿配图](assets/auto_web_83023a87_fig2.webp)
![触发稿配图](assets/auto_web_83023a87_fig3.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

1. 统一序列建模与视频-动作联合去噪（Model）

- 整条轨迹自回归建模：[NW-TR-2026-001](https://www.naturewill.com/blog/natura-1) 将 Natura-1 设计为单一的 50B（50-billion-parameter）标准混合专家（MoE）Transformer，将语言、图像、视频与动作 token 组织为统一序列对整条轨迹做自回归建模，使每次前向与反向传播直接监督轨迹全过程每一步，取代只采样局部观测-动作窗口的传统方式。跨模态归纳偏置仅置于序列排布与注意力模式（attention pattern）中，保持主干结构硬件对齐以接近前沿语言及视频模型的训练吞吐效率。
- 视频与动作状态统一与联合去噪：模型把相机观测与手部动作视为同一物理状态的两个投影，利用历史视频充当记忆（memory）并联合预测未来视频与动作；训练采用 flow matching 与联合去噪（joint denoising），同时为视频与动作模态设置独立损失函数，借高密度视频 token 弥补稀缺昂贵的动作标注。
- 语言负载预训练：针对多模态模型易仅靠视觉场景惯性预测后续帧而忽略语言指令的问题，Natura-1 在预训练阶段结合细粒度分层语言标注，使不同意图指令在预测分布中直接对应不同的未来视频与动作轨迹，再结合视觉先验定位指令指代物体，将零样本指令遵循建立在语义-物理映射之上。

2. 百万小时第一人称人类经验数据引擎（Data System）

- 语料规模与构成：预训练采用超过 100 万小时第一人称（egocentric）人类操作数据，经清洗过滤后形成 61,702,471 条 episodes、317,842 类任务、14,286 个场景的语言条件动作轨迹库，覆盖单目、双目（stereo）、多视角及腕部相机画面；数据主体通过围绕结构化任务分类体系（task taxonomy）的受控采集获取，并叠加互联网第一人称人类活动视频以补充开放世界场景与长尾物体。
- 分布分析与主动配额调度：数据系统构建了数据库驱动的 agentic 工作流，利用语义检索将供应商采集提案映射至任务分类树，并结合语义嵌入聚类与 VLM 语义分析生成任务与场景层级结构，持续识别过采样与欠采样分布区间，反哺采样权重与新增采集配额。
- 三步处理管线：第一阶段清洗跨供应商与互联网渠道执行视频级和片段级视觉特征去重，校验视频与传感器流的完整性与时间连续性，并对互联网视频叠加镜头切分、手部可见性筛选、模型评分及 VLM 质检；第二阶段运动重建使用自研单目/双目稠密 3D 手部与人体姿态重建管线，在带动作捕捉真值的内部基准上相比既有开源方案将 MPJPE 降低 41%；第三阶段语言标注采用共享 episode 上下文的 agentic 标注架构，保证单条轨迹的总目标、子任务与单步动作描述语义一致。
- 数据基础设施吞吐：执行层依托 Kubernetes 构建高并发弹性流水线并支持自动扩缩容与故障恢复，存储层采用 Lakehouse 统一管理数十 PB 原始视频、传感器流与中间处理产物，周处理吞吐达 350,000 小时第一人称数据并随计算资源线性扩展。

3. 自研训练、算子与 Rust 低延迟推理全栈（Infrastructure & Kernels）

- 共享融合算子层：Nature Will 从零自研训练、推理与 GPU 算子（Kernel）层，训推两端复用同一套融合 CUDA kernel 以消除部署数值漂移。定制注意力算子在前向与反向基准测试中平均吞吐约 1,200 TFLOP/s，达到调优后 FlexAttention 基线的 6× 以上；系统层优化带来超过 1.7× 的端到端训练加速与 2× 推理加速。
- 高吞吐训练栈：框架对研究人员保留原生 PyTorch 灵活性，专用数据加载器可直接从远端对象存储流式拉取训练 batch，绕开共享文件系统依赖；在实测生产配置下，数百张 GPUs 上的模型算力利用率（Model FLOPs Utilization, MFU）超过 50%，GPU 利用率达到 98%。
- 100 毫秒真机推理运行时：为应对多台物理机器人异步到达观测流与严格实时控制预算，推理侧采用 Rust 从零重写控制面调度器（orchestrator control plane）与张量运行时（tensor runtime），将控制消息与大负载分离，配合 GPU 常驻状态、可复用缓存及捕获执行图（captured execution graphs），在真实机器人硬件上稳定实现 100 毫秒（100-millisecond）以内端到端观测-动作闭环。

4. 真实世界四类能力评估与经验缩放曲线（Real-World Capabilities）

- 经验规模扩展曲线：随着预训练经验从约 44,000 小时扩展到 100 万小时，在 teacher forcing 评估且不附加微调的条件下，留出人类验证集 Action MSE 下降 47.7%、Action MAE 下降 37.3%；同一权重在留出真机机器人验证集上的 Action MSE 下降 67.7%、Action MAE 下降 49.3%。
- 12 维度灵巧操作基准（Section 3.1）：全部测试使用同一组固定真机轨迹训练权重，测试任务的场景、物体与动作组合均未出现在后训练数据中，考核组合泛化、工具与物体泛化、空间与场景泛化及新动作泛化四类能力。报告展示的 4 个零样本代表任务包括托盘装运（0:33）、抽纸擦拭水渍并丢弃（0:18）、舀白糖并用吸管搅拌（0:45，训练仅见宽口烧杯配细玻璃棒，评测迁移至窄口陶瓷杯与塑料吸管）以及备锅加花椒揭保鲜膜倒料盖盖（0:51）。
- 长程柔性/工具工作流（Section 3.2，标有 †）：在 Natura-1 主权重基础上做针对性任务微调后，单策略连续自主完成 6 项单镜到底任务——包馄饨（1:12，左手掌托变形面皮防撕裂）、打包封箱（2:21，拉菲草/毛绒玩具/书本多材质抓取、双臂协同压住回弹箱盖拉断胶带、捏贴打印面单并扫码）、泡茶（1:42，勺取茶叶、稳角倒热水、指尖捏玻璃盖小钮、用夹子取点心与金属壶倒茶）、毛笔书法（0:50，单手控笔压变化粗细同时另手按压宣纸并在末尾完成指间转笔；报告注明写好书法仍困难）、手机贴膜（3:01，擦屏、紧配定位框对齐、顶住支撑抽出背膜并逐边按压排气泡）与制作酸奶碗（2:20，倒燕麦、持刀切香蕉、单手托盘传递防滑落、倾倒水果与浓稠酸奶）。
- 开放式零样本指令与未预设涌现恢复（Section 3.3–3.4，均采用同一主权重）：日常无脚本交互展示出对语言约束与干扰的闭环适应，包括受口头指令切换双臂同时抓取或严格按左右手先后顺序执行（牙刷盒与水瓶入桶）、窄隙中改用四指尖顶推关闭抽屉、排除六种颜色后递出目标小瓶、使用吃剩椰壳作非典型容器勺豆、长棍三次干扰拨动柠檬与垃圾桶下的动态重定位放置、实时跟随人手移动柠檬、纸巾三度左右手交接后铺上书本、按体积从大到小排列物体、三步连续指令叠杯放橙子盖纸巾、在T恤上放橙子并折叠，以及一条近 30 分钟连续一镜日常交互实录。此外，团队在未预先设计的异常场景中观察到 6 类涌现操作：拉动穿过提手的长杆把超臂展高台篮筐拽入工作区取出毛线；立起长塑料杆作手臂延伸触碰高台橙子；将平铺纸牌推过黄盒边缘悬空后从下方滑手托起；在真机训练未覆盖笔记本电脑与键盘的情况下用食指精准按下空格键点亮屏幕；叠杯倒塌后抓起倒扣双杯在空中自主旋转手腕近 180° 尝试复位；识别研究者无声指向手势捡起掉落橙子并改从领口向下反向叠好衬衫。

### 横向对比

以下对比全部依据 [NW-TR-2026-001](https://www.naturewill.com/blog/natura-1) 第 3.1 节披露的 12 维度真机基准设置与结果整理：

| 模型 / 策略 | 评测平台与末端执行器 | 适应与调用方式 | 12 维度基准得分 | 可比性与边界备注 |
| :--- | :--- | :--- | :--- | :--- |
| Natura-1 (Base) | ROKAE AR5 双臂 + 20-DoF Wuji 灵巧手 | 超 100 万小时人类数据预训练 + 固定真机集后训练 | 53.4 | 评测任务与物体组合均未出现在后训练集中 |
| Natura-1 (Agentic) | ROKAE AR5 双臂 + 20-DoF Wuji 灵巧手 | 同上并启用 Agentic 形态 | 59.1 | 报告未披露 Base 与 Agentic 具体架构或规划器差异 |
| π0.5 (VLA 基线) | ROKAE AR5 双臂 + 20-DoF Wuji 灵巧手 / ARX AC One 双臂夹爪 | 灵巧手真机数据微调 / 同任务集夹爪演示微调 | 灵巧手未得分 / 夹爪 13.5 | 高自由度灵巧手平台全失败；仅在跨平台夹爪上取得非零分 |
| GPT-6-Astra (前沿 LMM) | ROKAE AR5 双臂 + 20-DoF Wuji 灵巧手 / ARX AC One 双臂夹爪 | 直接作为编码式策略（coding-based policy），单任务限时 60 分钟 | 灵巧手超时未得分 / 夹爪 16.7 | 跨机器人本体与末端形态对比，非完全同硬件对照组 |

### 观点

- ==观点==：本工作台推断，Natura-1 的核心工程贡献在于将百万小时第一人称人类视频管线、50B MoE 视频-动作联合去噪训练与 Rust/CUDA 100 毫秒真机推理栈打通为统一可扩展架构，并在 20-DoF 灵巧手上给出了开放指令泛化与零样本恢复的早期实证；但在模型权重、激活参数、后训练真机样本规模及 12 维度基准细则公开前，外部尚无法剥离预训练人类视频迁移与真机后训练、Agentic 规划各自贡献的比重，其与 π0.5、GPT-6-Astra 跨平台得分差距的绝对可比性仍有待同硬件、同评分细则下的独立复现检验。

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
