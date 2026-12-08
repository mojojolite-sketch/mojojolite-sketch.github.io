---
title: "Skild AI营收破1亿美元、收购自动化解决方案提供商｜CEO最新拆解数据飞轮与真实部署账"
type: blog_digest
sector: "具身智能"
source: "Deepak Pathak (Skild AI)"
published_at: "2026-11-30"
raw_sha256: "5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3"
material_version: "digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3@1"
origin_url: "https://www.skild.ai/blogs/s1"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/1EcvLeYGUR6ua2nvzul5Cg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.6382
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "Skild Brain / S1 (100 Hz End-to-End)", "entity": "Skild AI", "mechanism": "视觉等传感器直接向关节输出 100 Hz 电机指令（末端 PD 衔至 2 kHz），经中期训练映射不同硬件至统一表征，支撑跨 15–20 种形态上下文学习。", "metric_or_tradeoff": "已见任务约 96%，未见长程（超 10 分钟）单视频等效 VLA 50–100 小时且半秒试错 50 次；真实场景单示范仅约 70%，落地仍需 3 小时微调。", "source_url": "https://www.skild.ai/blogs/s1"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Skild Multi-Stage Data & Deployment Flywheel", "entity": "Skild AI", "mechanism": "仿真（力学/接触）加人类视频预训练，少量 UMI/遥操作后训练，再用现场部署回流与真机在线 RL 及足球自博弈持续优化或蒸馏。", "metric_or_tradeoff": "S1 仅用数百万小时中筛选出的 10 万小时（盲目堆量有害）；仓库抓取在线 RL 从 4 月 83% 自主升至 6 月底 100%，但高精密产线零容错。", "source_url": "https://www.skild.ai/blogs/s1"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Skild + Zebra Robotics Deployment Stack", "entity": "Skild AI", "mechanism": "用 5 万美元纯视觉夹爪硬件（回避寿命 30–40 小时灵巧手）直嵌原有工位装配 10 万美元 GPU，并收购 Zebra 机器人业务补充安全认证与部署团队。", "metric_or_tradeoff": "绕开传统自动化 10 个月定制，早期 S1 用 3 小时微调即入休斯敦工厂（1% 错因系来料螺丝不良）；代价是重人力交付与蒸馏压低 ARPU。", "source_url": "https://www.skild.ai/blogs/s1"}]
---

<a id="digest-5777e8d9259315ea"></a>
# Skild AI营收破1亿美元、收购自动化解决方案提供商｜CEO最新拆解数据飞轮与真实部署账

2026-11-30 · Deepak Pathak (Skild AI) · 有来源缺口

[本地原件归档](../../../raw/5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3) · 固定材料版本 `digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3@1` · [一手原站](https://www.skild.ai/blogs/s1) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/1EcvLeYGUR6ua2nvzul5Cg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==S1（Skild AI 视频上下文具身基础模型）是什么（核心定义）==：S1 是 Skild AI 面向机器人操作任务推出的具身基础模型，通过大规模多源数据预训练习得视频上下文学习（In-Context Learning，ICL）能力，在推理阶段仅凭单条演示视频提示即可在不更新模型权重（无 SFT 后训练）的条件下跨本体执行长达 10 分钟的未见长程操作任务，旨在替代传统视觉-语言-动作（VLAs）模型每逢新任务便需重采遥操作数据并微调的部署范式。
- 背景与归属：本文核心内容严格依据 [Introducing S1: In-Context Learning for Robotics](https://www.skild.ai/blogs/s1)（Skild AI 官方技术博客，2026 年 8 月发布）。模型训练基于 NVIDIA AI 加速计算基础设施完成；技术脉络承接该公司 2025 年 9 月发布的移动控制上下文学习模型 LocoFormer（Liu et al., 2025，arXiv:2509.23745）。
- 核心实证与边界：在 1k 至 100k 小时受控预训练规模对比实验中，S1 的 ICL 范式在已见任务上从 43% 提升至约 96% 累积步成功率，在未见长程任务（4–8 分钟）上达到 66%（语言提示 VLA 仅 9%，差距约 7×）；单条视频上下文提示在未见任务上的表现相当于在 VLA 上收集约 380 条遥操作演示（耗时 50–100 小时）进行后训练，而在 2,000 条后训练演示下 VLA 可达 86%。边界方面，上述缩放定律与 L1–L5 扰动评测均基于 Skild AI 内部基准套件，且长程评测在发生失败时引入了人工干预恢复以便统计累积每步成功率（官方说明该机制主要用于避免 VLA 基线直接归零）；同时，关于公开演讲视频原件、会议日程与 PPT 图表（见研究者主页 [deepakpathak.com](https://deepakpathak.com/)），以及多垂直领域营收结构、纯模型软件与部署集成服务占比、收购 Zebra Technologies 机器人自动化业务（原 Fetch Robotics）的交易对价与并表时间点均缺一手公开披露原件，本篇不予转引或纳入实证结论。
> 口径与利益披露：核心技术报告由模型研发方 Skild AI 官方自发布，用于展示 S1 模型能力与商业化合作进展（文中声明 S1 已在商业伙伴侧投入使用），且文中提及与 NVIDIA AI 基础设施的合作关系；对比实验所用的内部评测套件与数据筛选管线尚未开源复现。

<!-- primary-visual-gallery:begin -->
![原站图表 · Fig. 2The task demonstration enters the context window and the policy translates it to i…](assets/auto_web_5777e8d9_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

Skild AI 在 [Introducing S1: In-Context Learning for Robotics](https://www.skild.ai/blogs/s1) 中将具身智能的当前阶段类比为自然语言处理早期的 BERT 时期（Devlin et al., 2019）：虽然深度神经网络已能学习复杂动作，但每迁移至一个新任务仍需收集数十至数百小时部署态数据并微调专用策略。结合外部力感知研究 FACTR 2（Oh et al., 2026，arXiv:2606.12406）的结论——当任务后训练数据足够密集时，从零训练的策略也能追平微调后的基础模型峰值——Skild AI 认为预训练的核心价值在于催生类似于从 GPT-1/GPT-2 到 GPT-3（Brown et al., 2020）及 ChatGPT 的上下文学习（ICL）范式迁移。

#### 1. 视频上下文推理机制与时间线

- 视频提示替代语言提示：对于原子动作（如递杯子），语言指令通常足够；但面对长程或精细技能（叠床单、打发蛋白、打结或翻煎饼），语言描述粒度过粗且存在多种合法执行路径的歧义。文中引用 Jim Fan 对零样本与上下文学习的界定：当训练分布相似时，抓取新物体可依赖零样本泛化，但测试与训练分布的距离决定了真正 ICL 的边界。S1 在推理上下文窗口中输入一段任务演示视频，由同一组冻结的模型权重隐式提取演示者意图、跨视角与跨本体功能对应关系及任务进度，直接输出当前本体下的动作序列（全程零微调、零后训练）。
- 元学习视角的内外循环：高任务多样性的情景数据预训练构成外循环，迫使策略在场景存在歧义时必须依赖上下文消歧，从而学会「如何从演示中学习」；推理阶段的视频提示驱动内循环，在不改写权重的情况下完成新行为适配。
- 演进里程碑（Fig. 8）：2025 年 9 月发布面向移动控制（Locomotion）的 LocoFormer → 2026 年 2 月获得首批域内操作结果（In-Domain ICL Results）→ 2026 年 5 月完成首个分布外翻煎饼任务 → 2026 年 8 月正式发布 S1。

#### 2. 多源数据引擎（Data Engine）与 1:3 质控投入

Skild AI 指出单一数据源无法同时兼顾硬件贴近度（Hardware proximity）、多样性（Diversity）与可扩展性（Scalability），因此公司内部同步扩建四类数据管线（Fig. 3）：
- 机器人遥操作（Robot teleop）：硬件贴近度高、多样性低、可扩展性低。
- 手持夹爪采集（UMI）：硬件贴近度、多样性与可扩展性均处于中等水平。
- 人类第一视角视频（Egocentric video）：硬件贴近度低，但多样性高、可扩展性高。
- 物理仿真（Simulation）：硬件贴近度中等、多样性低、可扩展性高。

为防止低质量或噪声数据在缩放时产生负向作用，Skild AI 对进入预训练池的每条数据进行底层精度、任务连贯性与标注保真度筛查，其官方披露的投入比例为：每投入 \$1 采集数据，需配套投入 \$3 用于质量控制。

- 本工作台核查（Skild AI 1:3 数据质控已知做法与未公开边界）：
  - 高淘汰率漏斗筛选：Deepak Pathak 在本次演讲问答中披露，S1 预训练使用的 10 万小时是从数百万小时原始数据池中筛选出的子集，低质轨迹堆量会直接损害策略收敛。
  - 三项公开准入筛查维度（据 [S1 博客](https://www.skild.ai/blogs/s1)）：进入预训练池的每条轨迹均须通过底层精度（low-level precision，排查运动学与控制抖动）、任务连贯性（task coherence，确保长程步骤连续且无异常中断）与标注保真度（annotation fidelity，校验动作标签与视觉任务语义对齐）三道筛选。
  - 自动化清洗管线与多源分工（据站内归档 [NVIDIA × Skild AI 官方博客](Skild%20AI%20Taps%20NVIDIA%20Physical%20AI%20to%20Teach%20Robots%20New%20Tasks%20From%20a%20Single%20Video.md) 与本次 Q&A）：预训练主力为仿真（Isaac Lab / Newton 接触求解器）与人类视频，叠加少量 UMI 与遥操作；海量视频的结构化描述、自动化标注、过滤与整理依托 NVIDIA Cosmos 与 Cosmos Curator 管线执行。
  - 跨源机制对照：该投入结构与 [硅谷101圆桌](%E2%80%9C%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8Bmay%20work%E3%80%81WAM%E4%B8%8Dwork%E2%80%9D%EF%BC%9F%E7%A1%85%E8%B0%B7%E8%81%8A%E6%9C%BA%E5%99%A8%E4%BA%BA%E7%9A%84%E4%B8%8B%E4%B8%80%E6%AD%A5%EF%BD%9C%E7%A1%85%E8%B0%B7101%E5%B9%B4%E5%BA%A6%E7%BA%BF%E4%B8%8B%E5%A4%A7%E4%BC%9A.md) 中 PrismaX CEO Bayley Wang 提及的「严筛语料让 3B 语言模型在多数实用任务上超过早期 GPT-3」、站内 [Beyond 1M Hours](Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md) 拆解的「标定 × 同步 × 标注 × QC 四关串联良率决定每可用训练小时真实单价」，以及 [机器人需要多少训练数据](%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md) 整理的 [CUPID（arXiv:2506.19121）](https://arxiv.org/abs/2506.19121) / [DataMIL（arXiv:2505.09603）](https://arxiv.org/abs/2505.09603) 影响函数剔除有害轨迹高度同源。
  - 未公开边界：Skild AI 尚未公开内部自动评分/打分模型的具体架构、\$3 质控预算中自动化算力过滤与人工复核的成本拆分，以及四类数据源各自的精确淘汰率与配比权重。

#### 3. 长程部署速度与 ICL 缩放定律（1k–100k 小时）

- 10 分钟级未见长程任务与 11 分钟上线实录：在零样本/单演示条件下，S1 在长达 10 分钟、跨数十步的未见任务上完成执行，涵盖煎饼制作与翻面、手冲咖啡（含将滤纸压入漏斗）、套件装配以及盆栽换盆（含挖土留出根系空间）。在办公室盆栽换盆计时测试中，20:54 物料到位，21:16 场景搭毕并开始录制，21:22 录完一条第一视角人类演示视频，21:27 S1 即在真机上自主启动执行，从演示录制定格至自主运行仅耗时 11 分钟。
- 缩放定律受控对照（Fig. 4）：在 1k 至 100k 小时过滤子集上，以相同数据、计算量与架构（仅提示嵌入方式不同）训练 ICL 与语言条件 VLA 模型，并按累积每步成功率评测 4–8 分钟长程任务：
  - 已见任务（Seen tasks）：1k 小时规模下语言 VLA 录得 53%，高于 ICL 的 43%（作者解释小样本高维视频条件易过拟合）；扩至 100k 小时后，S1 ICL 达到约 96% 成功率并反超 VLA。
  - 未见任务（Unseen tasks）：1k→10k→30k→100k 小时规模下，语言提示 VLA 成功率仅从 0% 缓升至 2% / 4% / 9%，S1 ICL 对应为 1% / 10% / 28% / 66%（100k 时约 7× 差距；已见任务 100k 时 ICL 96% 对 VLA 89%），且未见任务剪刀差随预训练规模呈扩大趋势。作者归因于两项优势：其一，翻煎饼等全新动作原语缺少语言到动作的接地映射，ICL 依赖跨视觉对应迁移；其二，新技能组合很难用简短文本精确指定，视频演示可直接定义组合结构。

![原站图表 · Fig. 4 预训练规模（1k–100k 小时）下 ICL 与语言提示 VLA 在已见/未见任务上的成功率对比](assets/skild_s1_fig4_scaling.webp)

#### 4. 分布偏移定量鲁棒性（L1–L5）与样本效率折算

- 涌现行为：在执行阶段外部施加位置移动、目标物替换与光照变化扰动时，S1 仍能完成任务；在滑板轮装配等未见任务中出现自主重试纠错；具备物理常识替换（缺水壶时改用桌面水杯浇花、果汁杯已近满时仅补倒收尾）及对有瑕疵演示的纠偏（演示者提前打碎鸡蛋，S1 以受控动作完整完成）。
- 五级分布偏移测试（Fig. 5 & Fig. 6）：
  - L1 为同物体同摆位；L2 为物体随机平移 15 cm 与旋转 30°；L3 为平移 30 cm 与旋转 45°；L4 替换为同功能（affordance）新物体并叠加约 15 cm 垂直位移；L5 摆位迫使机器人将半数动作切换至对侧手臂执行。
  - 当部署环境偏离预训练分布至 L5 级别时，语言提示 VLA 的性能衰减幅度最高达 ICL 策略的 3 倍；当固定预训练条件而拉开实机场景与上下文视频演示之间的差异时，ICL 在 L1 至 L4 区间保持高鲁棒性，仅在 L5 需要大幅切换执行臂规划时才出现明显下降。图表逐档读数显示：偏离训练条件时（Fig. 5），L1→L5 成功率 VLA 为 89%/82%/82%/68%/33%，ICL 为 96%/91%/86%/86%/75%（L5 领先 +42 个百分点）；固定训练条件而偏离上下文视频演示时（Fig. 6），ICL 在 L1→L5 分别为 96%/93%/89%/75%/46%。

![原站图表 · Fig. 5 部署场景偏离训练条件（L1–L5）下 ICL 与语言提示 VLA 成功率对比](assets/skild_s1_fig5_shift_train.webp)

![原站图表 · Fig. 6 固定训练条件时部署场景偏离上下文视频演示（L1–L5）下的 ICL 成功率](assets/skild_s1_fig6_shift_demo.webp)
- 单条提示对标 SFT 演示数（Fig. 7）：在不做任何后训练的前提下，S1 单条视频提示在未见长程任务（4–10 分钟）上的 66% 成功率，通过插值测算约等价于为 VLA 基线采集 380 条遥操作后训练样本（采集 380 条超 4 分钟长程演示需 50–100 小时遥操作）；VLA 在增至 2,000 条后训练演示后可达 86% 成功率，Skild AI 预期通过继续放大 ICL 预训练规模与引入 ICL 后训练可进一步缩小该上限差。

![原站图表 · Fig. 7 未见长程任务下单条 ICL 视频提示（66%）对标 VLA 后训练演示数（约 380 条匹配、2,000 条达 86%）](assets/skild_s1_fig7_icl_vs_sft.webp)

### 横向对比

![机制横向对比：Skild AI S1 vs 传统语言提示 VLA vs 同期操作/移动 ICL 工作](assets/auto_5777e8d9_matrix.svg)

| 维度 | Skild AI S1（ICL 范式） | 传统语言提示 VLA（+ SFT 微调） | 同期操作/移动 ICL 工作（LocoFormer / Generalist AI / RoboTTT） |
| --- | --- | --- | --- |
| 任务指定方式 | 单条视频演示入上下文，推理期权重冻结 | 文本指令提示；新任务需遥操作采数与 SFT 微调 | 上下文适应/单样本提示（如 LocoFormer 用于移动，RoboTTT 与 Generalist AI 用于操作） |
| 100k 小时未见长程成功率 | 66%（4–8 分钟任务，单视频提示） | 9%（需人工干预恢复以防归零）；单条 ICL 约等价 380 条 SFT（2,000 条 SFT 可达 86%） | 同期操作研究（Generalist AI, 2026；Jiang et al., 2026）主要受限于短程（5–25 秒）或分布内任务 |
| 100k 小时已见任务表现 | 约 96%（1k 小时时为 43%） | 1k 小时时 53% 领先，随后被规模化 ICL 反超 | LocoFormer（2025）主要验证未知本体与环境下的移动控制（Locomotion）自适应 |
| L5 分布偏移抗性 | L1–L4 保持稳定，仅跨臂换手（L5）明显下降 | 偏离训练集至 L5 时性能衰减最高达 ICL 的 3 倍 | 未在 [S1 博客](https://www.skild.ai/blogs/s1) 的统一 L1–L5 套件下披露对齐指标 |

### 核心观点

- ==观点==：本工作台推断，S1 展示出极具说服力的长程上下文学习缩放曲线（100k 小时下未见任务 66% 对 9%、1:3 数据质控配比及 11 分钟演示即上线流程），标志着具身操作模型正从「每任务重采集重微调」向「视频提示即部署」迁移；但现阶段该范式的真实商业边界仍受两重约束限制：其一是 66% 的未见单次成功率距高可靠性工业节拍（及 2,000 条 SFT 的 86%）仍有差距，长程任务一旦跨臂重组规划（L5）仍明显掉点；其二是评测依赖内部套件与人工失败恢复统计口径，且公司关于多垂直行业营收构成及收购原 Fetch Robotics 自动化业务后的软件与集成服务拆分账目尚缺一手披露，商业化现金流验证仍待更多外部财务与产线实测原件补齐。

---

## 原文摘录与一手信源存证

> 从 1957 年的主从机械臂遥操作算起，过去近 70 年，机器人行业反复上演着相似的演示，身边却依然没有机器人。Skild AI 联合创始人兼 CEO、卡内基梅隆大学副教授 Deepak Pathak\[1\] 在最新演讲中直言：机器人缺的不是硬件，而是一个跨本体、跨任务共享的大脑；而这个行业最有价值的数据，是现在还不存在的部署数据。
> — 原文摘录，文字段落 1；证据 `digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3-excerpt-1@1`

> 为什么重要：具身智能当下正卡在两道现实拷问上——烧掉几十亿美元做预训练，为什么每换一个场景仍要采几十上百小时数据？靠什么建起像大模型那样的数据飞轮？Pathak 在现场披露，Skild 来自多个垂直领域的收入已突破 1 亿美元，模型已进入 NVIDIA 休斯敦工厂和仓库产线。这场演讲少见地把技术路线、数据账和商业部署放到同一张桌上讲透，也直指行业里不少流行误区。
> — 原文摘录，文字段落 2；证据 `digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3-excerpt-2@1`

一手材料：

- Introducing S1: In-Context Learning for Robotics · Skild AI · [原站](https://www.skild.ai/blogs/s1) · [主体档案：Skild AI](../entities/companies/Skild%20AI.md) · [本地原件](../../../raw/f939f79d4ceed788cc73a7cb354fbd0125e5dc667d20b1ade7476f693920dc50)
  材料版本 `digest-material-f939f79d4ceed788cc73a7cb354fbd0125e5dc667d20b1ade7476f693920dc50@1`；获取方式 `http_full_text`。
  > The evolution of language modeling provides a blueprint for turning capable models into useful general-purpose tools. — 原文提取
  > Robotics thus far has been stuck in the BERT era. The past few years of robotics research have shown that we can learn a range of complex behaviors using deep neural networks. — 原文提取

归属与范围：经查站内已有 2026-09-10 NVIDIA 官方博客与 2026-09-15 GEN-1.5/S1 横评，本篇系 SourceMind 整理的 Deepak Pathak 最新专场演讲与 Q&A 实录，新增了收购 Zebra 机器人自动化业务（原 Fetch Robotics）部署团队逻辑、NVIDIA 休斯敦工厂 3 小时微调接入细节、仓库 4 月 83% 到 6 月底 100% 真机 RL 爬坡及三井食品包装/西海岸配送等增量账本，故单独立档并与既有档案交叉链接。已拉取参考链接 skild.ai/blogs/s1 官方全文并登记未公开演讲原始录像与并购财务拆分缺口。

来源缺口：

- `unavailable`：SourceMind 编译的 Deepak Pathak 演讲与问答实录未提供原始英文演讲视频或会议主办方一手网页链接，演讲具体举办日期、主办场合及 PPT 图表原件暂未取回。 [线索](https://deepakpathak.com/)
- `not_disclosed`：收购 Zebra Technologies 机器人自动化业务（原 Fetch Robotics）的交易对价、并表时间点以及 1 亿美元多垂直领域营收中纯模型软件与部署/集成服务占比未在演讲中拆解披露。 [线索](https://www.skild.ai/blogs/s1)

[返回赛道总览](../赛道总览.md#digest-5777e8d9259315ea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
