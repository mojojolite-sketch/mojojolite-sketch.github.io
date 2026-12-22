---
title: "Sunday Robotics 20 户家庭 Beta 复盘：Memo 与 ACT-2 验证零逐户微调及评测硬件新瓶颈"
type: blog_digest
sector: "具身智能"
source: "Sunday Robotics"
published_at: "2026-12-09"
raw_sha256: "acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce"
material_version: "digest-material-acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce@1"
origin_url: "https://www.sunday.ai/blog/beta"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/5zmiQQj4_bydcpEX6GA5ig"
trigger_title: "聚焦｜走进20户家庭后，Sunday的难题从数据换成了评测、硬件与控制"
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
# Sunday Robotics 20 户家庭 Beta 复盘：Memo 与 ACT-2 验证零逐户微调及评测硬件新瓶颈

2026-12-09 · Sunday Robotics · 有来源缺口

[本地原件归档](../../../raw/acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce) · 固定材料版本 `digest-material-acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce@1` · [一手原站](https://www.sunday.ai/blog/beta) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/5zmiQQj4_bydcpEX6GA5ig)

## 观点

- 观点：==Sunday Robotics 20 户家庭 Beta 表明家用机器人主约束正从「获取操作数据」转向「真机评测置信度、全身控制一致性与硬==件可靠性」；Memo 以 99.8% 无遥操作时间占比与零逐户微调通过适配检验，但商业闭环仍待 2027 年去雷达、扩品类与压低产线运维成本。
- 定义：加州家用机器人公司将轮式双臂三指手 Memo 与 ACT-2 模型送入 20 户真实家庭自主叠衣分类的全栈 Beta 项目。
- 背景与归属：核自 Sunday Robotics（Tony Z. Zhao、Cheng Chi，2026-03 获 Coatue 领投 \$165M B 轮、估值 \$1.15B）12-03 报告、ACT-2/ACT-1 博文及 X 复盘；正值 Beta 招募与招聘窗口。

<!-- primary-visual-gallery:begin -->
![原站图表 · Skill Capture Glove (left) and Memo's hand (right)](assets/auto_web_acaa19db_fig1.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

家用灵巧操作机器人的旧范式长期困在两重瓶颈：数据侧高度依赖昂贵且低效的遥操作（Teleoperation，指由人类操作员实时远程操控机械臂示范动作的采数方式），导致采集规模受限于真机数量；部署侧则面临严重的域外泛化衰减，每进入一个陌生家庭往往需要针对新光照、新家具与新衣物重新做逐户微调，无法形成消费级开箱即用体验。

Sunday Robotics 通过两代模型建立了可量化的缩放基线。2025-11 发布的 ACT-1 借助穿戴式数据采集手套 Skill Capture Glove 与动作映射框架 Skill Transform（实现 90% 转化率）完成零遥操作数采，在真机上跑通 33 个独特动作、68 次交互、21 种物体、超 130 英尺的装洗碗机长程任务，并实现 Airbnb 陌生房间的 3D 地图泛化。2026-07 发布的 ACT-2 预览进一步验证了预训练缩放规律（Pre-training Scaling，指持续扩大基础训练数据规模以系统性提升陌生场景泛化能力的现象）：当预训练规模从 0% 依次扩增至 12%、25%、50% 与 100% 时，域内与域外泛化落差由 82 个百分点（96% vs 14%）依次收窄至 100% vs 90%、100% vs 92%、100% vs 96%，直至 100% vs 100% 归零。

数据筛选质量同样显著影响基线效率：在 50% 数据规模下，高质量子采样的成功率达 92.3%（验证损失 0.0668），明显高于均匀采样的 64.1%（验证损失 0.0682）；当模型扩至 100% 规模时，验证损失进一步降至 0.0653（拟合优度 R² = 0.98 vs 0.90），并解锁了单演示微调（One-Shot SFT，指仅靠单次示范即可让模型学会新习惯的监督微调方法）。基于上述缩放实证，团队提出「智能充裕（Abundant Intelligence）」命题：当基础操作智能可随数据稳定供给后，家用机器人商业化的主约束已转移至产品判断、真机评测置信度与硬件可靠性。

## 20 户家庭 Beta 实证与横向对比

为在真实家庭验证商业闭环，团队将任务严格收敛至唯一通过 Solve 标准（同时衡量 Performance 性能、Scope 覆盖范围与 Adaptation cost 适配成本）的叠衣场景，取消让终端用户自行示教的路线，改由内部专职的 Memory Developers 集中采数。在 20 户家庭 Beta（含 Founding Beta Family 招募窗口）中，Memo 共完成 121 次任务、处理 1,860 件衣物，运行时间中 99.8% 处于无遥操作自主状态（剩余 0.2% 远程介入均值 <3 分钟），全程实现零逐户微调与零硬件故障。机器开箱 20 分钟即可按 App 内设定的 20 余类衣物与 4 堆分类偏好独立工作，语音指令理解率由 77% 提升至 91%，并支持每周 2 次空中固件升级（OTA，指通过无线网络远程推送软件与策略更新）以及上线「意识流」状态播报。

| 公司与系统 | 数采与预训练路线 | 家庭/长程落地现状 | 工程取舍与未解边界 |
|---|---|---|---|
| Sunday Robotics（Memo + ACT-2） | Skill Capture Glove（90% 转化）+ Memory Developers | 7 月 785 次按件 99.1%（4.72/5★）；12 月 20 户 99.8% 时间无遥操 | 全栈自研 + 50h 老化；仅限叠衣，去 LiDAR 与重产线成本待验 |
| Physical Intelligence（π0.7 + MEM） | 跨本体遥操 + 人类视频 + 在线 RL | 连续操作推至 10–15 分钟，推 Pi API Beta | 聚焦通用大脑不自建消费产线；外部本体一致性与上云隐私受限 |
| Generalist AI（GEN-1.5 / 1.6） | 百万小时 UMI 与多本体（10 PB AV1） | 动作误差 0.006747，记忆召回 20% 升至 99% | 强调 1 天重训；缺未见真实家庭无监督连续运行测试 |

## 工程边界与可复现条件

将 99.8% 无遥操作表现推向规模化量产，高度依赖三项重资产工程基建作为可复现前提：
- 高置信度真机评测与 A/A 去噪：入户前团队针对 2,000+ 件衣物累计执行 4,400+ 小时真机评测，将单轮策略迭代周期压缩至最快 5 小时；通过出厂一致性标定、A/A 实验（用两套完全相同的策略对比运行，专门剥离机台、环境与操作员带来的测量方差）以及 Endurance 耐力三层架构完成评测去噪。CEO Tony Z. Zhao 明确指出，迈向 99% 以上高可靠性必须拆除临时工程技巧，回归无偏数据本身。
- 产线级硬件排障与老化筛选：团队扩至 120+ 人后，2026 年 8 月首批样机因物流运输震裂贴片多层陶瓷电容（MLCC，电路板上用于滤波储能的微型陶瓷元件）引发右臂短路，叠加全身控制震动险些导致 Beta 取消。此后加州自建产线全面推行每台 50 小时老化测试（Burn-in，指机器出厂前长时间连续满载运转以提前暴露早期硬件缺陷）与震动冲击测试，并采用微控制器/中央处理器/图形处理器（MCU/CPU/GPU）分层负载设计。
- 传感器降本与软硬协同演进：Beta 阶段机台仍临时外挂激光雷达（LiDAR，通过激光测距生成三维空间点云的传感器）以采集深度真值，用于后续训练纯视觉方案；Sheng Zhong 与 CTO Cheng Chi 均强调，下一阶段能否在去掉 LiDAR 后保持稳定，取决于底层软件基建与全身控制算法的联合演进。

## 交叉核查与口径边界

- 本工作台核查（分母切换与品类细分）：7 月 99.1%（±0.3%，778/785）为按件成功率，含 4.72/5★ 评分（98.3% 达 4–5★、73.8% 满分 5★）与中位耗时 2 分 13 秒（T-shirts 99.0%、Pants 98.8%、Leggings 96.3%、Blouses 94.7%）；12 月 99.8% 切换为无遥操时长占比，未公开失败件数与单件速度。
- 本工作台核查（去雷达与商业边界）：Beta 仍外挂 LiDAR，纯视觉在深色织物（7 月 98.0%，低于彩色 99.6%、浅色 99.2%）的表现待验；重产线老化成本、远程隐私与 Steve Crowe 追问的叠后挂衣入柜均待验证。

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
