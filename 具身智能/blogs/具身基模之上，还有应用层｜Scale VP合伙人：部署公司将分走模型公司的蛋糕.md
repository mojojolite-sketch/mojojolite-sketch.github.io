---
title: "具身基模之上，还有应用层｜Scale VP合伙人：部署公司将分走模型公司的蛋糕"
type: blog_digest
sector: "具身智能"
source: "Scale Venture Partners (Siddharth Ramakrishnan)"
published_at: "2026-10-28"
raw_sha256: "a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b"
material_version: "digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b@1"
origin_url: "https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics"
trigger_source: "SourceMind"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.8866
doc_kind: "research"
research_lens: "sector_macro"
origin_domain: "other"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Locus Robotics AMR仓储系统", "entity": "Locus Robotics", "mechanism": "用LiDAR导航AMR直接接入客户既有WMS系统，免改货架并通过按月订阅替代临时工预算，在存量仓储流程中叠加安全论证与现场维保实现放量。", "metric_or_tradeoff": "在DHL站点将拣选效率从78件/小时提至约150件/小时，累计完成10亿次拣选；非标柔性拆零抓取能力受限。", "source_url": "https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics"}]
---

<a id="digest-a910bfc982e0d464"></a>
# 具身基模之上，还有应用层｜Scale VP合伙人：部署公司将分走模型公司的蛋糕

2026-10-28 · Scale Venture Partners (Siddharth Ramakrishnan) · 有来源缺口

[本地原件归档](../../../raw/a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b) · 固定材料版本 `digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b@1` · [一手原站](https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==具身部署与应用层（Neo Systems Integrators）是什么（核心定义）==：指处于具身基础模型之上的工程交付与流程集成层，通过将通用视觉动作策略接入具体建筑动线、WMS 仓储系统、安全认证、保险与现场运维体系，把演示级（95% 可靠性）能力爬坡至客户签署多年期全额合同所需的五个九（99.999%）可用度并直接承接算账结果。
- 背景与归属：本文源自风险投资机构 Scale Venture Partners 合伙人 Siddharth Ramakrishnan 于 2026-10-23 在机构官网发布的行业评论 [What it will take to win in robotics](https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics)，代表长期关注企业级软件与自动化部署的机构买方视角；文中显式披露 Locus Robotics 为 Scale Venture Partners 投资组合公司。
- 核心实证与边界：原文引用多组跨厂商与行业公开数据——工业机械臂均价在过去 20 年下降超 80%（2010 年约 \$46,000、2017 年 \$27,000、当前约 \$10,000），Generalist 的 GEN-1.5 零样本未见任务成功率约 60%（补充 5 分钟任务数据后升至 80% 以上）、训练数据在不到一年内从 27 万小时增至超 50 万小时，Ultra 现场装箱机器人在客户场地从约 70% 自主率爬坡至 90% 区间，Locus Robotics 在 DHL 站点将分拣效率从每小时 78 件提升至约 150 件并累计完成 10 亿次拣选。商业边界与披露缺口在于，原文及所举代表案例（Watney、Bedrock、Ultra、Foundry、Locus Robotics）均未披露各部署站点经审计的单小时贡献毛利率、远程人工兜底与机器人托管配比（1:N），以及从试点（pilot）爬坡至多年期全额合同的周期与留存分母。
> 口径与利益披露：Scale Venture Partners 在正文中明确标注 Locus Robotics 为其被投企业；对于文中同时提及的其余具身模型实验室、数采公司与垂直部署企业（包括 Generalist、Physical Intelligence、Skild、Watney、Bedrock、Ultra、Foundry 等），原文未逐一列明是否存在机构持股或业务关联，相关事实以原文公开陈述为限。

### 一、核心机制与关键数据

1. 采购决策铁律与演示鸿沟（Demo vs. Deployment Gap）
- 客户购买的是确定性产出指标（每件拣选成本 cost per pick、峰谷吞吐韧性与对 CFO 可辩护的回本周期），试运行演示仅能换取早期试点，多年期合同取决于现场人工兜底能否撤出且全口径账面算平。
- 历史参照标准来自汽车工业：20 世纪 70–80 年代 GM 与 Ford 引入 \$50,000 级工业机器人，前提是单台小时成本仅为熟练工人的三分之一且可在 3 年内回本。
- 算账容错率极低：一款 2 分钟学会新任务但仅达 90% 可靠性的机器人无法通过商业测算，因为剩余 10% 的异常仍需专人现场盯守；同理，作业准确但速度仅有人工一半的设备在物流主管筛选阶段即被淘汰（物流主管通常仅观看约 5 秒演示视频便直接核对单位成本与峰值风险）。

2. 推动帕累托前沿（Pareto's Frontiers）外扩的双曲线
- 硬件与端侧算力成本坍塌（参考 [Construction Physics 工业机器人进展分析](https://www.construction-physics.com/p/what-progress-has-there-been-in-industrial)）：过去 150,000 美元（\$150,000）的传统集成工站必须依赖汽车与电子制造等超高吞吐场景摊销；如今 \$10,000 级机械臂仅相当于一名时薪 \$20 工人约 3 个月的薪酬成本，使低频班次或每日仅需上下料 40 次的工位首次具备自动化经济性。传感与计算同步降价：早期自动驾驶车顶 LiDAR 约 \$75,000，当前同等传感模块降至数百美元；端侧 Jetson 计算板卡从 2019 年 \$99（0.5T ops/s）演进至 \$249 继任型号（67T ops/s），按作者口径单位算力成本下降 25 倍（25x cheaper per flop）。
- 具身基础模型泛化与在岗示教：Generalist 的 GEN-1.5 观看单次人类示范即可在未见（out-of-distribution）任务中达到约 60% 成功率，补充 5 分钟任务数据后超过 80%；Skild 的 S1 支持单段视频/单条提示词驱动 10 分钟无人工干预长程作业（装盆、手冲咖啡、套件组装）；Physical Intelligence 的 π0.7 可在未训练过的机器人本体上操作未见过的意式咖啡机；Astra 演示了全身人形机器人控制。这使得非标品退货（如混装毛衣与搅拌机）、无固定轨迹的货架补货及微小装配偏差场景得以绕过长达 6 个月的传统系统集成周期，向半天级在岗示教收敛。

3. 应对最后一公里缺口的三类路径阵营
- 阵营一（模型实验室与数据基建方）：代表为 Physical Intelligence、Skild、Generalist，以及上游数采公司 Mecka、XDOF、Micro1、Mercor 与 Scale AI。自 2023 年以来该方向累计融资超 \$60B，核心假设在于“可靠性本质是数据与算力缩放问题”（如 Generalist 将数据规模在一年内由 27 万小时扩至超 50 万小时），通过大规模第一视角视频与数十万小时遥操作供给换取策略可靠度提升。
- 阵营二（全栈垂直部署方）：代表为 Watney、Bedrock、Ultra 与 Foundry。该阵营判断即便优质模型进场达到 95% 可靠性，距离商业签单所需的五个九（99.999%）仍有跨越现场边界的工程鸿沟，必须在真实运营中掌握客户、动线与异常数据流。具体实践包括：Watney 在数据中心部署换盘插线机器人并采用远程遥操作在环（teleop in the loop）积累任务数据；Bedrock 改装挖掘机并在驾驶室保留人类操作员运行整整一年后，于当年 8 月启动首批无驾驶室人员部署；Ultra 装箱机器人在客户现场从约 70% 自主率起步并逐步爬升至 90% 以上；Foundry 则采取极致重资产路线，自建围绕机器人运转的工厂以控制全部环境变量。
- 阵营三（古典自动化渐进升级方）：以 Scale VP 投资组合 Locus Robotics 为代表，先用已算平账的成熟方案切入客户既有的临时工预算，待基础模型成熟后再作为增量能力加载。Locus 通过自带 LiDAR 建图与人行通道路径规划的自主小车接管仓库长距离行走（人类保留抓取环节），屏幕提示拣选数量并直连客户既有 WMS，无需改造地面或货架、无需长达一年的集成项目、按月租赁计入临时工费用科目；在 DHL 站点实现每小时拣选件数由 78 件提升至约 150 件（达临时工的 2–3 倍）、新员工上手时间由数周缩短至数天，累计完成 10 亿次拣选。

4. 价值分配归属与新老势力胜负分界
- 物理世界的集成层壁垒远高于纯软件 LLM：OpenAI 与 Anthropic 等大模型可通过 API、提示词与 UI 迅速触达终端用户；而具身机器人即便首日任务动作达标，仍需逐个建筑完成工序测绘、WMS 与安全联锁及班表对接、安全认证、投保与凌晨 2 点夹爪故障抢修，且下一座建筑的布局必然不同。因此部署侧“新系统集成商（neo systems integrators）”有望切走比传统集成商更大比例的产业利润。
- 流程优先于纯粹技术堆砌（GM 与 Toyota 1980 年代案例）：GM 当年投入约 \$40B 推进自动化后工厂生产率反而下滑；Toyota 投入远少于 GM，围绕既有工艺节拍选择性自动化，接管 GM 表现最差的 Fremont 工厂并沿用同一批工人与新设备后，一年内将品质拉升至日本本土水平。
- 胜负分界条件：当不存在可继承的稳定流程、必须围绕机器人重构作业模式时，初创公司胜出（如从未有过运维机器人的数据中心、从零设计的新建机器人专属工厂、以及以货架找人 pod 模式重构仓储的 Kiva）；当客户现场已跑通且账面盈利、流程与安全体系完备时，存量自动化厂商胜出（具备客情、WMS 接口、安全案例与维保服务车队的仓库 AMR 厂商叠加机械臂，胜算高于单卖裸臂的初创公司）。这也决定了未来十年行业规模预测出现巨大分歧（Goldman 预测 2035 年人形机器人 650 万台，Elon 预测十年内达 10 亿台）：最终兑现速度受制于“将视频能力逐栋复制到具体建筑且让 CFO 签字”的部署转化人数。

### 横向对比

![机制横向对比：阵营一：模型与数采方 vs 阵营二：全栈垂直部署方 vs 阵营三：古典自动化升级方](assets/auto_a910bfc9_matrix.svg)

| 维度 | 阵营一：模型与数采方 | 阵营二：全栈垂直部署方 | 阵营三：古典自动化升级方 |
| --- | --- | --- | --- |
| 代表主体 | Physical Intelligence、Skild、Generalist；Mecka、XDOF、Micro1、Mercor、Scale AI | Watney、Bedrock、Ultra、Foundry | Locus Robotics（Scale VP 组合） |
| 核心切入假设 | 27 万至 50 万+ 小时数据与算力缩放驱动泛化 | 现场接管 95% 至 99.999% 的长尾异常与安全认证 | 先按既有预算交付正 ROI 环节，再渐进加载模型 |
| 关键量化实证 | 累计融资超 \$60B；GEN-1.5 零样本 60%、5 分钟数据超 80% | Ultra 现场自主率 70% 升至 90%+；Bedrock 随车 1 年后无人化 | DHL 单小时 78 件升至约 150 件，累计 10 亿次拣选 |
| 主要商业边界 | 缺乏单一站点 WMS 联调、合规保险与夜间维保能力 | 早期单位经济账未平，需承担重运营与人工兜底成本 | 初期依赖半自动人机协同，受限于既有工艺重构边界 |

### 核心观点

- ==观点==：本工作台推断，具身智能下一阶段的超额利润与估值锚点将从单一基座模型参数竞争迁移至“端到端现场部署密度”，在存量成熟工位上拥有客户接口、WMS 集成与现场维保网络的老牌自动化厂商，其商业化确定性高于脱离工艺流程单独售卖通用大脑或裸臂的纯模型/硬件团队；而新入局者的唯一结构性窗口在于无需兼容旧产线的绿地重构场景。

---

## 原文摘录与一手信源存证

> 风投机构 Scale Venture Partners 合伙人 Siddharth Ramakrishnan 在 10 月 23 日的文章中判断，随着机器人基础模型变强，掌握客户、工作流程和现场数据的部署公司，有望在产业中分到更大的收益份额。
> — 原文摘录，PDF p.1；证据 `digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b-excerpt-1@1`

> 为什么重要： 模型能力提升正在扩大机器人能做的任务范围，但客户签下长期合同，还要看每次作业的总成本、速度，以及出错时需要多少人工接手。谁能持续满足这些要求，关系到技术进步最终变成谁的生意。
> — 原文摘录，PDF p.1；证据 `digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b-excerpt-2@1`

> 快速跟上： 和处在上游的纯大脑公司不同，下游的部署公司负责把机器人接进客户的实际业务：选择任务、适配现场、接入系统，并承担持续运营和维护。它们也可能自研模型。
> — 原文摘录，PDF p.1；证据 `digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b-excerpt-3@1`

一手材料：

- What it will take to win in robotics | Insights | Scale · Scale Venture Partners · [原站](https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics) · [主体档案：Scale Venture Partners](../entities/funds/Scale%20Venture%20Partners.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1NGK2HKLSt6Bx_C_HtBkgwT1zu4A536om/view?usp=drivesdk)
  材料版本 `digest-material-9e1a661eae9a38ec5b30bda40e3f26d5894e5b84f2e3d1abc238937ccbd0e18b@5`；获取方式 `notebooklm_indexed_text`。
  > We've never seen anything like this before, and so when robotics companies are raising at \$5B, \$15B, \$30B+ valuations, it's hard to argue the money is wrong. — 原文提取
  > But talk to anyone actually putting robots into a customer's building and the picture changes fast. Businesses buy outcomes, not robots. — 原文提取

归属与范围：已穿透核验 Scale Venture Partners 合伙人 Siddharth Ramakrishnan 2026-10-23 一手英文原文（19,518 字符，scalevp.com）及旗下组合公司披露（Locus Robotics 公开披露于原文、Generalist 列示于官网组合页并与 SourceMind 译稿互证）；同步交叉核查 Watney（\$80M A 轮）、Bedrock Robotics（2026-08 无驾驶员施工部署 / \$600M C 轮）、Ultra（\$50M A 轮 / PI 合作）、Foundry Robotics（13 万平方英尺自建工厂 / \$100M A 轮）、Mecka（\$60M B 轮）与 XDOF，并纠正 Jetson FLOP/TOPS 算力精度量纲混淆；各部署商经审计单店贡献毛利与人工接管比保留未披露缺口。

来源缺口：

- `not_disclosed`：Scale VP 原文与代表案例（Watney、Bedrock、Ultra、Foundry、Locus Robotics）未披露各部署站点经审计的单小时贡献毛利率、远程人工兜底与机器人托管配比（1:N），以及从试点（pilot）爬升至多年期全额合同的周期与留存分母。 [线索](https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics)
- `not_disclosed`：Scale VP 英文原博客仅在正文中显式标注 Locus Robotics 为其投资组合，未在文中同步标注同为官网组合页成员的 Generalist AI（系中文触发稿 SourceMind 补充披露）。 [线索](https://www.scalevp.com/portfolio)

[返回赛道总览](../赛道总览.md#digest-a910bfc982e0d464) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
