---
title: "聚焦｜走进20户家庭后，Sunday的难题从数据换成了评测、硬件与控制"
type: blog_digest
sector: "具身智能"
source: "Sunday Robotics"
published_at: "2026-12-09"
raw_sha256: "acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce"
material_version: "digest-material-acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce@1"
origin_url: "https://www.sunday.ai/blog/beta"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/5zmiQQj4_bydcpEX6GA5ig"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["模型与策略架构", "工业落地与商业模式"]
topic_confidence: 0.3354
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Skill Capture Glove + Skill Transform", "entity": "Sunday Robotics", "mechanism": "穿戴与 Memo 三指手几何及传感器布局对齐的 Skill Capture Glove 采集人类家庭动作，经 Skill Transform 消除人机外观与运动学差异转化为机器人训练轨迹。", "metric_or_tradeoff": "Skill Transform 转化成功率 90%，零遥操作数据训练 ACT-1；要求手部与手套硬件形态严格预对齐", "source_url": "https://www.sunday.ai/blog/no-robot-data"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "ACT-2", "entity": "Sunday Robotics", "mechanism": "在大规模多样化人类手套数据预训练以消除域内外泛化落差，再以内部精选小样本后训练叠衣长尾，并将 App 分类偏好作为条件输入实现跨户零微调部署。", "metric_or_tradeoff": "7 月 785 次测试达 99.1% 成功率与 4.72/5 质量分，12 月 20 户 Beta 无遥操作时间占比 99.8%；目前仅叠衣通过 Solve 评测", "source_url": "https://www.sunday.ai/blog/act-2-preview"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "三层评测体系与 A/A 控制变量去噪", "entity": "Sunday Robotics", "mechanism": "先做机群出厂标定对齐执行一致性，再通过 A/A 实验量化机器/环境/标注员固有方差并在 A/B 对比中做控制变量去噪，按指标仿真、定向验证、全栈耐力三层门控。", "metric_or_tradeoff": "Beta 前完成 4,400+ 小时真机评测与 2,000+ 件衣物测试，单轮策略迭代压缩至最快 5 小时；高度依赖自建真机与 Memory Developers 团队", "source_url": "https://www.sunday.ai/blog/beta"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Memo 轮式双臂家庭本体", "entity": "Sunday Robotics", "mechanism": "采用轮式底座配合可调高度躯干与三指手，围绕手套动作分布协同设计运动学与端侧 MCU/CPU/GPU 算力分配，Beta 期临时加装 LiDAR 采集深度真值以训练后续纯视觉感知。", "metric_or_tradeoff": "加州自建产线每台出厂执行 50 小时老化与震动冲击测试，Beta 20 户零硬件故障；单件叠衣中位 2 分 13 秒且去雷达纯视觉尚待验证", "source_url": "https://www.sunday.ai/blog/beta"}]
---

<a id="digest-acaa19db555aea00"></a>
# 聚焦｜走进20户家庭后，Sunday的难题从数据换成了评测、硬件与控制

2026-12-09 · Sunday Robotics · 有来源缺口

[本地原件归档](../../../raw/acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce) · 固定材料版本 `digest-material-acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce@1` · [一手原站](https://www.sunday.ai/blog/beta) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/5zmiQQj4_bydcpEX6GA5ig)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Sunday Robotics 2026 家庭 Beta（Memo + ACT-2）是什么（核心定义）==：家用机器人公司 Sunday Robotics 将轮式双臂三指手机器人 Memo 与第二代操作模型 ACT-2 首次送入 20 户非受控真实家庭执行自主叠衣与分类任务的全栈部署项目，验证「穿戴式手套零遥操作预训练 + 单一检查点零逐户微调 + 自建产线老化标定」在真实客厅环境的可行性。
- 背景与归属：发布主体为加州家用机器人公司 Sunday Robotics（CEO Tony Z. Zhao、CTO Cheng Chi，2026 年 3 月完成 Coatue 领投 \$165M B 轮融资、估值 \$1.15B）。本文直接基于公司一手资料写作：[官方 Beta 报告 Bringing Intelligence Home](https://www.sunday.ai/blog/beta)（2026-12-03）、[ACT-2 Preview 技术报告](https://www.sunday.ai/blog/act-2-preview)（2026-07-17）、[B 轮公告](https://www.sunday.ai/blog/series-b)（2026-03-12）、[ACT-1 博文](https://www.sunday.ai/blog/no-robot-data)（2025-11-19）及创始团队 X 工程复盘（[Tony Zhao](https://x.com/tonyzzhao/status/2128958564257677754)、[Cheng Chi](https://x.com/chichengcc/status/2128564074443321830)）。
- 核心实证与边界：实证指标上，Memo 在 20 户真实家庭数周内完成 121 次叠衣任务、处理 1,860 件衣物，99.8% 运行时间无需遥操作（Autonomy，其余 0.2% 远程接入均值不足 3 分钟），零逐户后训练、零硬件故障；开箱 20 分钟内即可按 App 设定的 20 余类衣物 4 堆偏好工作，语音指令占比从首周 77% 升至 91%，平均每周推送 2 次 OTA 更新。对照 2026 年 7 月 ACT-2 预览基准，未见环境 785 次尝试按件成功率 99.1% ± 0.3%（778 次成功）、5 星质量均分 4.72/5、中位耗时 2 分 13 秒。实证边界上，Beta 任务收敛至叠衣单一品类并取消用户教学（数据由内部 Memory Developers 采集），12 月未公开单件失败数、质量分与单件速度，样机仍临时外挂 LiDAR，且叠后挂衣或入柜尚未打通。

> 口径与利益披露：上述一手报告与帖文均发布于 Sunday Robotics 开放下一批 Founding Beta Family 申请与多岗位（ML、HRI、Eval Ops、Robotics Systems、Mechanical）招聘窗口期；12 月 99.8% 按运行时间计，与 7 月 99.1% 按件计数分母不同。

<!-- primary-visual-gallery:begin -->
![原站图表 · Skill Capture Glove (left) and Memo's hand (right)](assets/auto_web_acaa19db_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 从「数据瓶颈」到「智能充裕（Abundant Intelligence）」的三重制约

- 零遥操作数采与预训练缩放：ACT-1（2025-11）以穿戴式 Skill Capture Glove 配合 Skill Transform（90% 转化成功率）实现零遥操作数采，完成 33 个独特动作/68 次交互、21 种物体、超 130 英尺的装洗碗机及 Airbnb 陌生房间 3D 地图泛化、叠袜、咖啡机操作。ACT-2 预览（2026-07）进一步量化表明，随预训练规模提升，域内与域外泛化落差从 0% 预训练的 82 个百分点（96% vs 14%）降至 12% 时的 10 个百分点（100% vs 90%）、25% 时的 8 个百分点（100% vs 92%）、50% 时的 4 个百分点（100% vs 96%）直至 100% 旗舰模型归零（100% vs 100%）；50% 规模下高质量子采样达 92.3% 成功率（验证损失 0.0668）优于均匀子采样的 64.1%（0.0682），100% 模型验证损失 0.0653 且与成功率线性相关（$R^2 = 0.98$ vs $0.90$），并解锁单演示微调泛化（One-Shot SFT）。
- 12 月瓶颈迁移：随着训练变快、成本下降，Sunday 提出「智能充裕（Abundant Intelligence）」命题——瓶颈从数据采集转向三项：产品判断（Knowing what to build）、高置信度真机评测（Performing rigorous evaluations）与可靠硬件规模化（Scaling reliable hardware）。

#### 2. 产品交互收敛与三层真机评测体系

- 任务收敛与交互发现：家庭 Beta 放弃早先多任务演示（吸尘、玩具整理、拉拉链、翻裤子、咖啡）与用户自教设想，专注唯一通过 Solve 标准（Performance / Scope / Adaptation cost）的叠衣任务，将 App 分类偏好作为 ACT-2 条件输入。针对家庭难以预判机器人意图的问题，App 新增「意识流（stream of consciousness）」实时状态播报。
- 4,400+ 小时评测与 A/A 去噪：入户前针对 2,000+ 件衣物完成 4,400+ 小时真机评测，单轮策略迭代（后训练 + 标注评测 + 显著性分析）压缩至最快 5 小时。团队通过出厂机群一致性标定、标准化实验条件、A/A 实验量化机台/环境/操作员方差并在 A/B 中作为控制变量扣除，配合指标与仿真、定向验证、全栈耐力（Endurance）三层架构检验微小增益。Tony Z. Zhao 在 X 补充称，20% 到 60% 可靠「聪明技巧（clever tricks）」拉升，但走向 99% 需拆除技巧回归无偏数据与简洁系统，95% 至 99% 的算法信号噪音更低。

#### 3. 全栈集成排障与加州自建产线制造

- 8–9 月跨层集成危机：B 轮后团队从 30 人扩至 120+ 人（Eng 3x、Research 4x、Data Ops 5x）。2026 年 8 月运抵 Tony Z. Zhao 家中的首批 Memo 落地即因运输震动震裂 MLCC 电容引发右臂硬短路；更换后又接连暴露新全身控制器引发手臂震动、叠衣精度下降、语音失灵及 ML 模型挤压端侧系统进程等问题，9 月险些取消 Beta，首台外部家庭交付当日仍有 20 名员工在门外待命。
- 加州产线与协同妥协：Sunday 在加州总部自建产线实施零部件至整机数百万次循环压测，每台出厂经 50 小时老化（Burn-in）、震动与冲击测试及标定；运动学围绕 Skill Capture Glove 协同设计，MCU/CPU/GPU 配合编译、算子融合与量化分层负载；Beta 期临时外挂 LiDAR 采深度真值用于后续训练纯视觉系统。Sheng Zhong（@johnson_zhsh）与 Cheng Chi（@chichengcc）指出，1x 原速叠衣平滑演进归功于底层软件基建与全身控制器的联合升级。

### 二、披露口径核查与关键分歧（本工作台核查）

- 统计分母切换（本工作台核查）：7 月 ACT-2 预览 99.1%（±0.3%，778/785）为按件尝试成功率，并披露质量分 4.72/5★（98.3% 达 4–5★、73.8% 满分 5★，按 2 英寸错位/悬挑 1/3 扣星）与速度（中位 2 分 13 秒 / 均值 2 分 19 秒），且品类中 Shorts/Polos/Long-sleeved/Sleeveless 达 100%，T-shirts 99.0%（n=312）、Pants 98.8%（n=85）、Leggings 96.3%（n=54）、Blouses 94.7%（n=19）；而 12 月 99.8% 为按任务运行时长计的无遥操作时间占比，未公开真实家庭的失败件数、质量分与单件耗时。
- 速度与传感妥协（本工作台核查）：9 月播客期团队曾淡化速度，12 月已将提速列为下一阶段重点并发布 1x 原速对比；同时当前 Beta 样机仍临时外挂 LiDAR（尚未切换纯视觉），去雷达后纯视觉在深色床单（7 月 98.0% 低于彩色 99.6% 与浅色 99.2%）等复杂光照下的表现尚待实证。
- 商业与隐私边界（本工作台推断）：加州产线 50 小时老化、4,400+ 小时真机评测与 0.2% 远程介入团队构成较重固定成本；规模扩大后远程查看家庭画面的隐私边界，以及 Steve Crowe（@SteveCrowe）追问的叠后挂衣或入柜流程，仍待下一阶段验证。

### 横向对比

| 公司与系统 | 数采与预训练路线 | 评测与家庭落地现状 | 硬件与工程取舍 | 主要未解边界 |
| :--- | :--- | :--- | :--- | :--- |
| Sunday Robotics（Memo + ACT-2） | Skill Capture Glove + Skill Transform（90% 转化率），Memory Developers 补后训练 | 7 月 785 次 99.1% 按件成功（4.72/5★）；12 月 20 户 1,860 件 99.8% 无遥操作时间占比 | 软硬件与加州产线全栈自研，50 小时老化与 4,400+ 小时评测；Beta 外挂 LiDAR | 未公开 12 月失败件数与耗时；仅限叠衣，去雷达纯视觉与重产线经济性待验 |
| Physical Intelligence（π0.7 + MEM / Pi API Beta） | 跨本体遥操作与人类视频混合预训练 + 在线 RL，短期视频配百 Token 文本记忆 | 连续操作推升至 10–15 分钟（厨房清理、装配），推出 Pi API Beta 云端微调 | 聚焦跨本体通用大脑层，不自建消费级整机产线；高频力控需边缘闭环 | 外部本体硬件一致性不受控；产线数据上云存在隐私博弈 |
| Generalist AI（GEN-1.5 / GEN-1.6） | 百万小时 UMI 与多本体数据预训练（10 PB AV1），71 倍预训练效率 | 留出验证集动作误差 0.006747，长上下文记忆召回 20% 升至 99% | 专注超算预训练基建，强调 1 天重训周期与 3–12 秒单样本适应 | 未披露算法细节、绝对 GPU-hours 及未见真实家庭无监督连续运行测试 |

### 核心观点

- ==观点==：==Sunday Robotics 20 户家庭 Beta 的实质拐点，在于家庭机器人的主约束已从「获取操作数据」迁移至「真机评测置信度、全身控制一致性与硬件出厂可靠性」==；本工作台推断，Memo 以零逐户微调与 99.8% 无遥操作时间占比验证了 Solve 适配成本维度的可行性，但其商业闭环仍取决于 2027 年在撤除临时 LiDAR、扩展至收桌洗碗与衣物归位并维持 99% 以上自主率的同时，能否将产线老化与远程运维成本压入家庭付费意愿区间。

---

## 原文摘录与一手信源存证

> 整整一年后的 2026 年 12 月 3 日，Sunday 交出了它的“2026 答卷”：Memo 没有全面开售，而是走进 20 户真实家庭做封闭 Beta 测试。数周内在 121 次任务中处理了 1,860 件衣物，到家零逐户微调、零硬件故障，99.8% 的运行时间无需人工遥操作介入，但全程只做叠衣服这一件事，也不再让用户教一条数据。
> — 原文摘录，文字段落 1；证据 `digest-material-acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce-excerpt-1@2`

> 在 Beta 启动之前，Sunday 运行了 4,400 多小时真机评测、覆盖 2,000 多件不同衣物，将包含后训练、人工标注评测与统计显著性分析在内的一轮策略迭代压缩至最快 5 小时\[1\]。
> — 原文摘录，文字段落 2；证据 `digest-material-acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce-excerpt-2@2`

一手材料：

- Bringing Intelligence Home: The Full Stack Behind Memo’s First Autonomous Deployments · Sunday Robotics · [原站](https://www.sunday.ai/blog/beta) · [主体档案：Sunday Robotics](../entities/companies/Sunday%20Robotics.md) · [本地原件](../../../raw/6507d56145e0915c7de6db8fcdd1d97949a5f6f9a06a064d7cf952268fa4a6a1)
  材料版本 `digest-material-6507d56145e0915c7de6db8fcdd1d97949a5f6f9a06a064d7cf952268fa4a6a1@1`；获取方式 `http_full_text`。
  > This fall, Memo began living and working with real families through our Beta program. — 原文提取
  > We put the same care into making Memo delightful to live with. Within 20 minutes of arrival, he can begin folding and sorting laundry according to each family’s preferences. — 原文提取
- ACT-2 Preview: Generalizing Reliability · Sunday Robotics · [原站](https://www.sunday.ai/blog/act-2-preview) · [主体档案：Sunday Robotics](../entities/companies/Sunday%20Robotics.md) · [本地原件](../../../raw/75b122a64fbc959ee052876827d7e9cd59c8230f3adf44bdee8553db23d6b081)
  材料版本 `digest-material-75b122a64fbc959ee052876827d7e9cd59c8230f3adf44bdee8553db23d6b081@1`；获取方式 `http_full_text`。
  > In 1903, the Wright brothers’ first flight lasted twelve seconds. It proved powered flight was possible, decades before flying became safe and commonplace. — 原文提取
  > Today, we preview ACT-2, the first robotics model to achieve reliability by unifying broad generalization with high performance. — 原文提取
- Sunday's Series B: No More Demos · Sunday Robotics · [原站](https://www.sunday.ai/blog/series-b) · [主体档案：Sunday Robotics](../entities/companies/Sunday%20Robotics.md) · [本地原件](../../../raw/7fc38011fe0cdf4362bee444ab91d2a7d0ccc93aebf70cf5e55eabe628f86d3d)
  材料版本 `digest-material-7fc38011fe0cdf4362bee444ab91d2a7d0ccc93aebf70cf5e55eabe628f86d3d@1`；获取方式 `http_full_text`。
  > We’re moving beyond demos to focus entirely on real-world deployment of our robot, Memo. — 原文提取
  > For too long, the robotics industry has been defined by impressive demos. No matter how awe-inspiring, these demos are inherently constrained and designed to impress through the screen. — 原文提取
- ACT-1: A Robot Foundation Model Trained on Zero Robot Data · Sunday Robotics · [原站](https://www.sunday.ai/blog/no-robot-data) · [主体档案：Sunday Robotics](../entities/companies/Sunday%20Robotics.md) · [本地原件](../../../raw/e8851beb172368b5f674644ced41fae2c1ea8877360c4bf52c04c113bcaf8b8d)
  材料版本 `digest-material-e8851beb172368b5f674644ced41fae2c1ea8877360c4bf52c04c113bcaf8b8d@1`；获取方式 `http_full_text`。
  > We present a step-change in robotic AI: solving ultra long-horizon tasks, generalizing room-scale mobile manipulation to new environments, and advancing the dexterity frontier, all without a single trajectory of teleoperation data. — 原文提取
  > Sunday’s mission is simple: Put a robot in every home. This is an exciting future—one that returns time to people for family, friends, and the passions they love. — 原文提取
- Tony Zhao (@tonyzzhao): We almost cancelled Beta back in September · Tony Z. Zhao · [原站](https://x.com/tonyzzhao/status/2128958564257677754) · [主体档案：Tony Z. Zhao](../entities/people/Tony%20Z.%20Zhao.md) · [本地原件](../../../raw/650976357595983b7601dde6edc058ae2f05a68a6dc51b852176ab40dca907b1)
  材料版本 `digest-material-650976357595983b7601dde6edc058ae2f05a68a6dc51b852176ab40dca907b1@1`；获取方式 `http_full_text`。
  > \{"code":200,"message":"OK","tweet":\{"url":"https://x.com/tonyzzhao/status/2128958564257677754","id":"2128958564257677754","text":"We almost cancelled Beta back in September… \\n\\nHere is the full story.\\n\\nBeta was a difficult — 原文提取
  > the finish line.\\n\\nBeta is a big milestone we achieved as a team.\\n\\nMemo is the first robot to enter real households and perform dexterous tasks with 99.8% autonomy.\\n\\nBut we know this is just the beginning.\\n\\nWe are already — 原文提取
- Cheng Chi (@chichengcc): Full-stack roboticist & Beta out-of-the-box deployment · Cheng Chi · [原站](https://x.com/chichengcc/status/2128564074443321830) · [主体档案：Cheng Chi](../entities/people/Cheng%20Chi.md) · [本地原件](../../../raw/1ff002ffdc8f30913e3f3e9dac71d7978c51a1f69c2b4ddb997ea408e46fd4e0)
  材料版本 `digest-material-1ff002ffdc8f30913e3f3e9dac71d7978c51a1f69c2b4ddb997ea408e46fd4e0@1`；获取方式 `http_full_text`。
  > \{"code":200,"message":"OK","tweet":\{"url":"https://x.com/chichengcc/status/2128564074443321830","id":"2128564074443321830","text":"When grad students asked me for career advice, I aways say the same: the value of become a full-stack roboticist keep going up. — 原文提取

归属与范围：主线依据 Sunday Robotics 官方 Beta 报告（sunday.ai/blog/beta，2026-12-03）、ACT-2 预览技术报告（sunday.ai/blog/act-2-preview，2026-07-17）、B 轮公告（sunday.ai/blog/series-b，2026-03-12）、ACT-1 发布博文（sunday.ai/blog/no-robot-data，2025-11-19）及创始人 Tony Z. Zhao、Cheng Chi 与工程师 Sheng Zhong 在 X 平台发布的一手工程复盘；原触发线索来自微信公众号 SourceMind（2026-12-09）。已将 7 月 ACT-2 按件成功率（99.1%）与 12 月 Beta 按运行时间无遥操作占比（99.8%）口径分离核验。

来源缺口：

- `not_disclosed`：2026 年 12 月 20 户家庭 Beta 官方报告（sunday.ai/blog/beta）按运行时间口径披露 99.8% 无遥操作时间占比，未公开逐件叠衣失败次数、5 星折叠质量评分与单件耗时分布；叠衣后的挂衣或入抽屉收纳链路亦尚未打通。 [线索](https://www.sunday.ai/blog/beta)
- `not_disclosed`：ACT-2 模型参数量、推理控制频率、端侧计算平台芯片规格与整机 BOM 成本、加州自建产线产能规模，以及 Beta 期间 0.2% 远程脱困介入所涉家庭画面隐私边界与合规方案均未公开。 [线索](https://www.sunday.ai/blog/beta)
- `unavailable`：2026-07-13 悉尼 RSS 2026 Workshop 赵子豪与 Toru Lin 对谈原始会议记录及 2026-09-18 Automated 播客专访逐字稿未在本次一手中获取全文，仅作时间线背景参考。 [线索](https://www.youtube.com/watch?v=YIlwT2Xx6io)

[返回赛道总览](../赛道总览.md#digest-acaa19db555aea00) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
