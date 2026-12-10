---
title: "对话千寻高阳：GPT-6 之后，具身公司还有独立存在的必要吗？"
type: blog_digest
sector: "具身智能"
source: "晚点LatePost (晚点AI · 原创专访)"
published_at: "2026-12-08"
raw_sha256: "60efd11dcc1eaab2897693171c315dcba6b3f76ff10a3529d393dfec6f58c15e"
material_version: "digest-material-60efd11dcc1eaab2897693171c315dcba6b3f76ff10a3529d393dfec6f58c15e@1"
origin_url: "https://mp.weixin.qq.com/s/hnJnSWly6I9YPOGa8qXgVQ"
trigger_source: "晚点AI"
trigger_url: "https://mp.weixin.qq.com/s/hnJnSWly6I9YPOGa8qXgVQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.7506
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "press"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Spirit v1.8 (Qwen3-VL-4B + MoT Action Expert) 与规划执行融合路线", "entity": "千寻智能 (Spirit AI)", "mechanism": "以 Qwen3-VL-4B-Instruct 作为视觉语言前缀提供高层语义规划（System 2），联动 18 层宽度 1024 的 MoT 流匹配动作专家输出 60 步 30 Hz 末端执行轨迹（System 1），并计划将双系统合并至单一神经网络共享上下文。", "metric_or_tradeoff": "避免第三方基础模型 API（如 GPT-6 Astra）自回归推理十几秒级延迟与双系统上下文割裂；但开源 README 技术报告链接尚空缺，受访者提及的 20 万小时训练与 95% 人机接管成功率待第三方复测。", "source_url": "https://github.com/Spirit-AI-Tech/spirit-v1.8"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "千寻智能 WiFi 实时质检数采平台（UMI / Ego / 真机对齐）", "entity": "千寻智能 (Spirit AI)", "mechanism": "通过多台联网采数设备以 WiFi 实时上传采集轨迹至云端数据平台进行自动化质量提示，强化位置、时间同步及传感器与真机本体对齐，同时控制互联网视频比例防止稀释机器人操作数据。", "metric_or_tradeoff": "高阳自述采数员有效数据产出率约 50%，新模型将微调步数由三四万步降至约 5,000 步（后训练降本约 80%）、现场采数由上百小时缩至约 10 小时；依赖重资产自建采数与平台治理，对众包多样性存疑。", "source_url": "https://mp.weixin.qq.com/s/hnJnSWly6I9YPOGa8qXgVQ"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "千寻智能 Moz1 轮式双臂加夹爪本体平台", "entity": "千寻智能 (Spirit AI)", "mechanism": "放弃短期可靠性仅 3 至 6 个月的双足人形加多指灵巧手方案，先行锁定机械结构成熟的轮式移动底盘、双臂与工业夹爪，集中算力与数据预算抬升模型在受限形态下的泛化上限。", "metric_or_tradeoff": "避开灵巧手遥操高难度与硬件折旧瓶颈并已在宁德时代中州工厂实现常态化使用；代价是放弃双足跨地形与五指精细内操作上限，需与大厂通用人形方案争夺时间窗口。", "source_url": "https://www.spirit-ai.com/"}]
---

<a id="digest-60efd11dcc1eaab2"></a>
# 对话千寻高阳：GPT-6 之后，具身公司还有独立存在的必要吗？

2026-12-08 · 晚点LatePost (晚点AI · 原创专访) · 有来源缺口

[本地原件归档](../../../raw/60efd11dcc1eaab2897693171c315dcba6b3f76ff10a3529d393dfec6f58c15e) · 固定材料版本 `digest-material-60efd11dcc1eaab2897693171c315dcba6b3f76ff10a3529d393dfec6f58c15e@1` · [一手原站](https://mp.weixin.qq.com/s/hnJnSWly6I9YPOGa8qXgVQ)

## 深度拆解与复核

### GPT-6 之后具身智能创业公司的定位与护城河是什么（核心定义）

- ==大模型时代具身智能创业公司的护城河重构（核心定义）==：在 GPT-6 Astra 展现跨环境零样本规划（System 2）与初步动作生成（System 1）能力后，具身智能创业公司的独立价值落在「本体适配下的高频物理执行（System 1）、真实力控/触觉数据闭环以及将规划与执行合并为单一共享上下文网络」，从而解决通用基础模型自回归推理延迟高（十几秒 vs 人类 2 秒）与精细手感缺失的结构瓶颈。

### 访谈背景、发布主体与立场归属

- 发布主体与核心受访者：本篇为《晚点AI》（晚点LatePost 旗下栏目，李梓楠采写、程曼祺编辑）于 2026 年 12 月 8 日首发的独家专访，对话千寻智能（Spirit AI）联合创始人兼首席科学家、清华大学交叉信息研究院助理教授高阳。千寻智能由韩峰涛与高阳于 2024 年创立，2026 年 4 月估值突破 200 亿元人民币。
- 场景与利益披露：本次专访发布节点与千寻智能同日全球开源新一代具身基础模型 Spirit v1.8（2026-12-08）高度重合；高阳作为具身创业公司联合创始人，其对「通用大模型无法替代物理真机数据」「自建数采优于众包」「先轮式双臂夹爪后人形灵巧手」等论断天然带有维护自家技术路线与商业节奏的立场归属。文中提及的 OpenAI 采购数据规模、千寻内部百万小时数据池与客户部署成功率均由受访者单方陈述，本工作台另行调取 Spirit v1.8 官方 GitHub 仓库（`Spirit-AI-Tech/spirit-v1.8`）、Hugging Face 模型卡（`Spirit-AI-robotics/Spirit-v1.8-Moz1`）及库内 HandsOn、GDPx 与 Core Matter 追踪报告进行交叉核对。

### 核心实证与边界

- 实证结果与边界条件（本工作台核查）：可验证硬件与基准实测证实 Spirit v1.8 已开源 Qwen3-VL-4B-Instruct 加 18 层宽度 1024 MoT 流匹配专家（30 Hz 输出 60 步 20 维轨迹）、GPT-6.2 Astra 在 HandsOn All 66 零样本仅 7.73%（42.4% 局耗尽 100 次额度）且 GDPx 长程仅 9.6% pass@1（\$53.99/次）、千寻智能轮式机器人在宁德时代中州工厂进入常态化使用（2025-12 至 2026-02）；边界在于 Spirit v1.8 技术报告链接仍空缺，高阳自述的 20 万小时对比 200 万小时曲线、500 小时对比 v1.5 5,000 小时通稿口径、95% 人机接管成功率与 200 亿元估值均缺独立审计或消融明细，而 OpenAI 两千万小时数采为业内转述。
- 开源架构规格核对：Spirit v1.8 GitHub 仓库 `modeling_spirit.py` 与 Hugging Face `config.json` 确认模型接收头部 360x480 与双腕 240x320 三路图像及 20 维状态，输出 60 步 `eef_vec` 动作块，但 `README.md` 内 Tech Report URL 栏留空，同步媒体报道所称 Moz1 零样本 66 场景 970 次试验 40.4% 及 Franka 66.2% 成功率尚待完整技术报告支撑。
- 通用大模型控制延迟互证：高阳指出 Astra「先算鸡蛋重心、写 Python 算距离」导致人类 2 秒动作耗时十几秒且缺乏精细力控，这与库内 [HandsOn: GPT-6.2 Astra Zero-Shot Benchmark](HandsOn_%20GPT-6.2%20Astra%20Zero-Shot%20Benchmark%20Results%20and%20Leaderboard%20Update.md) 及 NVIDIA Seattle Robotics Lab《Astranomy》（平均 13.37–18.56 秒/次、单回合 \$36.40）实测交叉对齐。
- 商业与规模披露边界：专访中提及的几千套数采设备、接近百万小时内部数据、客户现场 10 小时微调（约 5,000 步）及 95% 接管成功率均未披露产线节拍（UPH）、连续无故障时间（MTBF）与接管人机比分布，尚不能等同于经审计无人产线经济账。

### 一、GPT-6 Astra 冲击：恐慌来源与自回归延迟的物理上限

高阳在访谈中区分了业内对 GPT-6 Astra 的情绪反应与技术本质：部分具身公司创始人看到 Astra 在零样本下几乎无幻觉地规划并直接发送「手往前移 6 厘米、捏夹爪」的动作指令后陷入存在主义恐慌；高阳坦言自身恐慌的焦点在于 OpenAI 是否掌握了未知的精细操作训练范式，推动千寻团队展开同类实验（该部分探索尚未进入此次开源的 Spirit v1.8）。

但高阳给出两项硬约束说明通用基础模型短期难以直接取代专用 System 1：
1. 自回归推理的物理时延极限：即便调用第三方的云端 API，大语言模型逐词（token-by-token）自回归生成导致每词均需完整前向推理，平均输出耗时难以压缩至毫秒级实时控制需求；人类 2 秒完成的操作，Astra 规划加执行需十几秒，类似「先用 Python 测算鸡蛋重心与桌面距离再移动 17.8 厘米」的低效求解。
2. 语言不可描述的触觉与力控门槛：打开耳机盒、插拔插头等动作高度依赖毫米级力矩反馈与手感，纯语言和互联网视觉数据无法给出连续力学边界；且跨本体迁移存在根本障碍（如成人手与儿童手、不同构型夹爪的力学与触觉差异），OpenAI 若想补齐这一短板，仍需自研标准化本体并采集大规模真机物理数据（OpenAI 已于 2026 年 11 月将独立机器人团队并入首席研究官 Mark Chen 领导的主研究组）。
3. System 2 与 System 1 的合二为一趋势：千寻当前双系统并行但重心仍在 System 1（自研 System 2 主因第三方 API 响应太慢）；高阳以做三明治放面包为例说明双系统接口的上下文漏斗瓶颈——面对两个盘子时，System 2 若未用冗长语言指明盘位，System 1 便会误放到空盘上。因此两套系统最终须整合为共享内部隐层上下文的单一神经网络（本工作台核查确认 Spirit v1.8 已采用 Qwen3-VL-4B 前缀与 MoT 专家共训结构，即沿此合一路径演进）。

### 二、Scaling Law 斜率重估：从「堆数据时长」转向「真机对齐与信息密度」

高阳推翻了行业早期唯小时数论的扩张惯性，披露千寻在 2025 年左右发现单纯追逐采集总量会导致数采员「像强化学习一样破解考核指标」（用最省力但对模型无益的动作凑时长）：

1. 数据配比与稀释效应：千寻实测表明，过量掺入互联网视频反而会稀释真实机器人操作数据，导致真机性能下降；有效预训练须在保持足够比例机器人本体数据的前提下，搭配 UMI（手持夹爪数采）、图文预训练与第一视角（Ego）数据。
2. 采集品控与质检平台：千寻据称在外部署数千套采数设备，通过 WiFi 连接云端数据平台实时上传并在端侧发出质量提示，将重点放在空间位置对齐、时间同步性与传感器图像/真机状态的一致性上。高阳透露其数采员每小时有效数据比例约为 50%，虽看似不高，但在单位小时信息量与对齐度上明显高于外采平均水平。
3. 行业共识与方法分歧：业内已就「数据越多样、对齐越严密越好」达成共识，分歧在于如何低成本获取高多样性数据。高阳对智元觅蜂等众包数采模式持保留态度，认为兼职众包人员难以频繁切换真实场景且设备日均利用率偏低（每天仅一两小时），在产业界「优化数据往往带来 20% 以上提升，远超学术界修改网络结构带来的 2% 增益」。
4. 端到端落地收敛指标（受访者口径，须区分统计口径）：相比 Spirit v1.5 仅能在干净白桌面处理 2 到 3 个物体、进入杂乱桌面即失效，新模型在混杂场景泛化显著抬升，微调收敛步数从三四万步缩减至约 5,000 步（高阳折算后训练成本下降 80%），客户现场采数从上百小时压至约 10 小时，在后端 1 人监控多台机器人接管条件下成功率约 95%（注：专访提及新模型用 20 万小时数据胜过上版按 Scaling Law 推算的 200 万小时曲线，与 Spirit v1.8 开源通稿中「500 小时对比 v1.5 5,000 小时预训练误差」属不同测试集与总数据池口径，尚待官方技术报告统一拉通）。

### 三、资本刹车与硬件取舍：务实派的「轮式双臂 + 夹爪」时间窗口

面对 2026 年一级市场融资降温（高阳认为这一被动刹车早该在一年至一年半前到来，此前部分押注已脱离宇树科技等厂商以科研、教育及少量表演为主的主营基本面），高阳按技术与商业取向将具身玩家划为三类，并解释千寻的折中赌注：

1. 具身智能 GPT-3 / GPT-3.5 时刻的定义落差：高阳将具身 GPT-3 定义为「在任意地点、任意高度面对任何指令完成 60% 至 70% 任务」，坦言此前行业宣称已达 GPT-3 均属过誉，当前最接近该泛化门槛的反而是 GPT-6 Astra；而达到 GPT-3.5 仍需约 100 亿条有效数据、1 亿条操作数据及千万级强化学习数据量级，千寻内部数据目前接近百万小时量级，尚无听说国内企业投入千万小时级训练。
2. 激进时间表下的形态务实主义：高阳最激进预测半年内（正常情况一年至一年半，王兴兴 10 月预测 GPT-7 击穿）大模型公司即可推出较好操控轮式双臂的模型。在无法像美国公司那样享有 10 倍至 100 倍估值与容错周期的约束下，千寻放弃短期平均 3 至 6 个月即易损坏、且遥操极度困难的多指灵巧手（高阳认为商用至少需连续 1 至 2 年不坏的可靠性），也放弃了双足人形，选择「轮式双臂加夹爪」这一成熟硬件平台先行冲刺受限场景的 GPT-3.5 与 GPT-4 时刻。
3. 对特斯拉与开源微调派的批评边界：高阳认为 Tesla Optimus 依赖数万台量产先跑遥操再转自主的路线，在全人形加灵巧手遥操可行性与人工自干活比遥操更快且更便宜的成本账上存在双重疑点；同时指出部分估值超 200 亿元的明星公司仅拿开源模型微调交付或纯粹写规则卖硬件，短期落地快但难以触及模型通用能力上限。

### 横向对比

| 公司 / 路线代表 | 本体与执行器策略 | 模型与数据路线 | 资本容错与时间窗判断 |
| :--- | :--- | :--- | :--- | 
| 千寻智能 (Spirit AI · 务实基模派) | Moz1 轮式双臂加夹爪（避开 3–6 个月寿命瓶颈的灵巧手） | Qwen3-VL + MoT 动作专家（Spirit v1.8），自建 WiFi 实时质检数采与对齐平台（内部近百万小时） | 2026-04 估值破 200 亿元，已在宁德时代中州工厂常态化使用，以受限形态抢先追求 GPT-3.5/4 |
| OpenAI (GPT-6 Astra · 大模型下探派) | 现阶段依托外部机械臂/灵巧手 API 控制，传闻自研标准化本体 | 多模态大模型直接推理或分层调度，传闻采购两千万小时具身数据（未获官方确认） | 2026-11 将机器人研究并入 Mark Chen 主研究组；强在跨场景规划，受限于十几秒自回归延迟与缺手感 |
| Physical Intelligence (纯软件泛化派) | 跨本体适配（不绑定自有单一硬件） | 端到端 VLA（π0 / π0.5 / π0.7）与 Pi API 托管微调服务 | 估值约 \$5.6B（2026-10 传闻洽谈 \$20B），资本耐受度比中国创业公司高 10 至 100 倍 |
| Tesla Optimus (量产遥操派) | 全尺寸双足人形加高自由度灵巧手 | 借规模化硬件先做遥操采集与人类接管，再逐步迭代自主策略（类智驾） | 高阳质疑全人形灵巧手遥操难度及人工成本倒挂风险 |
| 开源微调 / 规则卖硬件派 | 聚焦既定客户工位硬件交付（如部分科研/教育/单工位厂商） | 不训练自研基座模型，微调开源模型或编写确定性规则代码 | 商业回款周期短，但高阳判断其受制于底层模型泛化天花板 |

### 核心观点

- ==观点==：本工作台推断，GPT-6 Astra 的出现使具身智能行业从「通用规划缺位」转向「通用大脑已具备雏形但高频物理执行（System 1）、力控触觉数据与本体对齐仍是真壁垒」；千寻智能选择轮式双臂夹爪配合 Spirit v1.8 融合架构与强品控自建数采，是在中美资本耐受度相差 10 至 100 倍约束下的理性生存解，但其最终护城河能否在未来 6 至 18 个月大厂模型下探前兑现，取决于宁德时代等工业工位能否在脱离人机接管下跑出可审计的连续无故障产线账本，以及千寻能否及时补齐开源 Spirit v1.8 缺失的技术报告实证消融。

---

## 原文摘录与一手信源存证

> 人类两秒钟能完成的动作，Astra 现在需要十几秒。打开一个耳机盒、插拔一个插头，这些需要恰到好处的力度和手感的动作，也很难通过语言来描述。
> — 原文摘录，文字段落 1；证据 `digest-material-60efd11dcc1eaab2897693171c315dcba6b3f76ff10a3529d393dfec6f58c15e-excerpt-1@2`

> 我们现在两个系统都做，但重点还是 System 1。之所以也做 System 2，是因为用第三方的 API 响应速度不够。以后我们会把它们组合起来，变成一个模型。
> — 原文摘录，文字段落 2；证据 `digest-material-60efd11dcc1eaab2897693171c315dcba6b3f76ff10a3529d393dfec6f58c15e-excerpt-2@2`

一手材料：

- 对话千寻高阳：GPT-6 之后，具身公司还有独立存在的必要吗？ · 晚点LatePost · [原站](https://mp.weixin.qq.com/s/hnJnSWly6I9YPOGa8qXgVQ) · [主体档案：晚点LatePost](../entities/labs/%E6%99%9A%E7%82%B9LatePost.md) · [本地原件](../../../raw/3ac381f64725e7ffa4f880d551b0cf48b92b1ad227eff6669b610131235f4e24)
  材料版本 `digest-material-3ac381f64725e7ffa4f880d551b0cf48b92b1ad227eff6669b610131235f4e24@1`；获取方式 `wechat_original_interview`。
  > GPT-6 Astra 发布后，一位具身智能公司的创始人对千寻智能联合创始人高阳说：“哎呀，现在还在这做啥？Astra 太厉害了，我们试了一下，好像啥都能干。” — 原文提取
  > 过去几年，具身智能公司一直在解决机器人的泛化问题——如何让机器人在一个从未见过的环境里，完成一件从未做过的事。现在，一家主要通过语言、图像等数据训练模型的公司，在这件事上走到了他们前面。 — 原文提取
- Spirit-AI-Tech/spirit-v1.8 Official Implementation & README · 千寻智能 (Spirit AI) · [原站](https://github.com/Spirit-AI-Tech/spirit-v1.8) · [主体档案：千寻智能 (Spirit AI)](../entities/companies/%E5%8D%83%E5%AF%BB%E6%99%BA%E8%83%BD%20%28Spirit%20AI%29.md) · [本地原件](../../../raw/b71b9910594be3b4c16234b71be5abaed10f6f23d9c332238af3197ace21ad8b)
  材料版本 `digest-material-b71b9910594be3b4c16234b71be5abaed10f6f23d9c332238af3197ace21ad8b@1`；获取方式 `http_full_text`。
  > The official PyTorch implementation of \*\*Spirit v1.8\*\*, a vision-language-action model for robotic manipulation. This repository provides model checkpoints, inference interfaces, a Franka robot example, and fine-tuning code. — 原文提取
  > 1. From the repository root, create a virtual environment with Python 3.10 or later. — 原文提取
- Spirit-AI-robotics/Spirit-v1.8-Moz1 Model Card & Config · 千寻智能 (Spirit AI) · [原站](https://huggingface.co/Spirit-AI-robotics/Spirit-v1.8-Moz1) · [主体档案：千寻智能 (Spirit AI)](../entities/companies/%E5%8D%83%E5%AF%BB%E6%99%BA%E8%83%BD%20%28Spirit%20AI%29.md) · [本地原件](../../../raw/159c3f402d058398732b353b99b90ad48ce92824a75b6499d1e9375b7b6dda7d)
  材料版本 `digest-material-159c3f402d058398732b353b99b90ad48ce92824a75b6499d1e9375b7b6dda7d@1`；获取方式 `http_full_text`。
  > Spirit v1.8 is a \*\*Vision-Language-Action (VLA)\*\* model for robotic manipulation. — 原文提取
  > This checkpoint is the \*\*base model trained on Moz1 data\*\*. — 原文提取

归属与范围：已通读晚点AI（晚点LatePost）2026-12-08 原创独家专访全文，并交叉穿透千寻智能同日开源的 Spirit v1.8 GitHub 仓库（Spirit-AI-Tech/spirit-v1.8）与 Hugging Face 模型卡（Spirit-AI-robotics/Spirit-v1.8-Moz1），核实其 Qwen3-VL-4B-Instruct 底座与 MoT 流匹配动作专家架构；同时联动库内 HandsOn GPT-6.2 Astra 评测、SemiAnalysis GDPx、Physical Intelligence 及 Core Matter 年度复盘（宁德时代中州工厂常态化部署），严格区分受访者自述/业内传闻与已核实开源代码及第三方实测证据。

来源缺口：

- `not_disclosed`：Spirit v1.8 官方 GitHub 仓库（Spirit-AI-Tech/spirit-v1.8）中 Tech Report URL 尚为空白；专访提及的「内部接近百万小时数据池」「几千套数采设备」「20 万小时训练对比按 Scaling Law 推测的 200 万小时」「微调步数由三四万步降至约 5,000 步、客户现场采数由上百小时降至约 10 小时、人机接管下成功率约 95%」以及同步发布通稿中的「500 小时预训练误差低于 Spirit v1.5 5,000 小时、Moz1 零样本 40.4%、Franka 66.2%」均缺乏完整技术报告消融明细与第三方硬件独立复测。 \[线索\](https://github.com/Spirit-AI-Tech/spirit-v1.8)
- `pending_verification`：专访中关于「OpenAI 正在采购两千万小时具身数据并设计制造自研机器人本体」属于高阳转述的业内消息，尚未获 OpenAI 官方公开证实；千寻智能 2026 年 4 月估值突破 200 亿元人民币及后续商业化回款体量亦无经审计财务披露（库内 Core Matter 仅核实宁德时代中州工厂进入常态化使用阶段，未披露部署台数与合同金额）。
- `unverified_claim`：实体关系入库跳过 (千寻智能 (Spirit AI) --produces--\> Spirit v1.8)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (千寻智能 (Spirit AI) --produces--\> Moz1)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-60efd11dcc1eaab2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
