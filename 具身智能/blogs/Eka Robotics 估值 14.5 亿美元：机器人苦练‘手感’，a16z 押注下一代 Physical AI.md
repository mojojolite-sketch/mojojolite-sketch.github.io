---
title: "Eka Robotics 估值 14.5 亿美元：机器人苦练‘手感’，a16z 押注下一代 Physical AI"
type: blog_digest
sector: "具身智能"
source: "Eka Robotics 官方公告 · a16z (Raghu Raghuram & Yoko Li)"
published_at: "2026-10-21"
raw_sha256: "d535506b9883b2f01e9ef759c05fdf2cd64fb5fee0fe9ee01cb64b6c85e4419d"
material_version: "digest-material-d535506b9883b2f01e9ef759c05fdf2cd64fb5fee0fe9ee01cb64b6c85e4419d@1"
origin_url: "https://www.ekarobotics.com/blog/eka-robotics-raises-150m-to-build-superhuman-intelligence-for-the-physical-world"
trigger_source: "Vibehood"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "本体、灵巧手与触觉硬件"
topic_confidence: 0.6004
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "Eka VFA Force-Sensing Gripper", "entity": "Eka Robotics", "mechanism": "放弃24自由度仿人五指手的高磨损与布线复杂度，改用低自由度定制力感知夹爪并与VFA模型协同设计，使接触阻力直接调节运动轨迹而非触发停机。", "metric_or_tradeoff": "夹爪硬件成本低于1000美元, 额定500万次循环(较五指手30万次高16.7倍, 按双班算约208天), 目标2000万次; 测试负载<=1kg。", "source_url": "https://www.ekarobotics.com/blog/eka-robotics-raises-150m-to-build-superhuman-intelligence-for-the-physical-world"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Eka Physical Self-Play RL", "entity": "Eka Robotics", "mechanism": "仿照AlphaZero零人类示范自博弈路线，借助高刚度低自由度夹爪降低接触动力学仿真失真，用物理仿真强化学习(SAC基因)在数分钟内生成数千小时失败恢复经验。", "metric_or_tradeoff": "避开昂贵且缺乏失败恢复样本的人类遥操瓶颈; 但进入多股柔性线束与非标紧固件旋拧时仿真接触失真度将放大。", "source_url": "https://www.ekarobotics.com/blog/eka-robotics-raises-150m-to-build-superhuman-intelligence-for-the-physical-world"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Eka VFA Sim-to-Real Manipulation", "entity": "Eka Robotics", "mechanism": "通过物理仿真强化学习训练Vision-Force-Action(VFA)策略直接零样本/低示范迁移至定制力感知夹爪，完成分布外分拣、拧灯泡与电线插接。", "metric_or_tradeoff": "实验室料箱分拣达1500次/小时(人工约600次的2.5倍)、抓取成功率>95%; 但连续8小时工业产线稼动率与跨SKU换型调试尚待验证。", "source_url": "https://www.ekarobotics.com/blog/eka-robotics-raises-150m-to-build-superhuman-intelligence-for-the-physical-world"}]
---

<a id="digest-d535506b9883b2f0"></a>
# Eka Robotics 估值 14.5 亿美元：机器人苦练‘手感’，a16z 押注下一代 Physical AI

2026-10-21 · Eka Robotics 官方公告 · a16z (Raghu Raghuram & Yoko Li) · 有来源缺口

[本地原件归档](../../../raw/d535506b9883b2f01e9ef759c05fdf2cd64fb5fee0fe9ee01cb64b6c85e4419d) · 固定材料版本 `digest-material-d535506b9883b2f01e9ef759c05fdf2cd64fb5fee0fe9ee01cb64b6c85e4419d@1` · [一手原站](https://www.ekarobotics.com/blog/eka-robotics-raises-150m-to-build-superhuman-intelligence-for-the-physical-world)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Eka Robotics 与 Vision-Force-Action (VFA) 是什么（核心定义）==：Eka Robotics 是一家专注于通用物理操作（dexterous manipulation）的具身智能公司，通过将视觉感知与机械手接触力反馈耦合的 Vision-Force-Action（VFA）软硬协同模型，结合物理仿真中的大规模强化学习（Reinforcement Learning），解决制造业、电子装配、物流与食品加工中兼顾高速度与跨任务泛化的灵巧操作缺口。
- 背景与归属：本篇拆解基于 2026-10-20 发布的两份一手文本——[a16z 官方投资备忘录《Investing in Eka Robotics》](https://www.a16z.news/p/investing-in-eka-robotics)（作者为 Andreessen Horowitz General Partner Raghu Raghuram 与 Partner Yoko Li）与[Eka Robotics 官方公告《Eka Robotics Raises \$150M to Build Superhuman Intelligence for the Physical World》](https://www.ekarobotics.com/blog/eka-robotics-raises-150m-to-build-superhuman-intelligence-for-the-physical-world)。公司由 MIT CSAIL Improbable AI Lab 创始人 Pulkit Agrawal 与前 Berkeley Soft Actor-Critic (SAC) 算法共同提出者、前 Google DeepMind 研究员 Tuomas Haarnoja 联合创立，团队汇聚了来自 MIT、Berkeley、DeepMind、Boston Dynamics、Microsoft、CMU、UPenn、Harvard、Northeastern、Caltech 与 Oxford 的研发人员；\$150M A 轮融资由 Andreessen Horowitz (a16z) 与 FMR LLC（Fidelity Investments 母公司）旗下风投基金 F-Prime 联合领投，种子轮领投方 Obvious Ventures（Partner Kahini Shah）与 E14 Fund（Founding Managing Partner Habib Haddad）继续跟投，其他参投方包括 MFV Partners、Bison Ventures、Glasswing Ventures、Fine Structure Ventures（Managing Director Shyam Kamadolli）、Samsung Next 及多家 Fortune-500 产业战略方。
- 核心实证与边界：实测基线方面，两份一手文本披露 Eka Robotics 在实验室料箱分拣与导入（induction and bin-picking）测试中，面对训练集分布外（out-of-distribution）多类物体时操作速度最高达 1,500 次/小时（1,500 operations/picks per hour），约为人类基线（约 600 次/小时）的 2.5 倍，同一系统并演示了拧灯泡（screwing in a light bulb）、电线与连接器插接（inserting wires / connectors），以及处理草莓/树莓等易碎品和光滑工业零件的能力；Eka 公告亦引述 WIRED（2026-04-29）对其早期模型机械爪的评价（称其接近物理世界的 ChatGPT 时刻）。实证边界与未披露缺口包括：① 产线耐力尚待验证——a16z 备忘录与 Eka 公告均明确指出将实验室速度转化为完整工业生产班次（full production shifts）中的持续可靠表现是下一阶段核心测试，目前未公开连续多班次无故障稼动率（uptime）、报错率与跨 SKU 换型集成工时；② 实验分母与硬件细节缺口——官方未披露 1,500 次/小时测试所覆盖的物体 SKU 数量分母、单次成功率与测试负载上限、失败恢复耗时占比，以及定制力感知机械手的传感模态构成与量产 BOM 成本拆分；③ 估值与早期轮次披露边界——两份一手全文均未披露投后估值、前期种子轮融资金额及 SEC Form D 备案（仅 Eka 博客底部延伸阅读栏附有一条标题提及 \$1.45B 估值的 TechCrunch 2026-10-20 报道链接，该第三方全文未在一手材料中归档核验）。

> 口径与利益披露：上述两份一手材料分别发布于本轮领投机构 a16z 通讯平台（文末声明仅作信息参考、不构成投资或法律建议）及融资方 Eka Robotics 官网博客（内含多家既有股东与本轮投资人引语），均服务于 A 轮融资官宣、客户拓展与人才招募，存在明确商业激励；性能数据均属公司实验室受控测试自述口径，尚未附带第三方客户现场验收报告。

### 一、核心机制与关键数据

#### 1. 现实变异性与「通用性—性能」剪刀差（Generality-Performance Gap）

物理经济的核心环节（制造业、电子装配、物流分拣、食品包装如脆弱草莓装箱与 GPU 服务器机架装配）长期依赖人手操作，症结在于真实物理世界充满变数：零件位移、材料形变、物体打滑以及连接器对准偏差。传统工业机器人依靠精密夹具（fixtures）约束环境并重复固定轨迹，牺牲通用性换取高节拍与高精度；现代通用机器人研究虽能完成泛化演示，却难以达到商业部署所需的速度与可靠性，停留在实验室演示阶段（generality without performance）。正如投资方在公告中所言，工业自动化在工厂车间的记分牌归结为四项硬指标：每小时产出件数（units per hour）、报错率（error rates）、稼动率（uptime）与单件成本（cost per unit）。

#### 2. Vision-Force-Action (VFA) 软硬协同与触力反馈机制

视觉模型、语言模型与世界模型擅长解决「做什么（what to do）」以及在空间中定位目标（如识别插座位置），但一旦发生物理接触，决定成败的关键信息转移至接触点本身：连接器单边是否卡滞、插接是否开始别劲、应当加大推力、微调旋转还是回撤重来。人类手部拥有约 24 个自由度（roughly two dozen degrees of freedom），指尖与手掌分布数千个特化感受器，分别感知持续压力与形状、轻触与初期打滑、高频振动以及皮肤拉伸，并与肌肉关节的本体感觉协同形成反馈回路，使人无需预先精确计算每一步轨迹即可拿起鸡蛋不捏碎、在水杯滑落瞬间收紧握力或凭手感旋入盲区螺纹。

在机器人手中逐一复刻数千个生物感受器会带来高昂成本、复杂布线、额外算力开销与故障风险。Eka Robotics 选择放弃高复杂度仿生复刻路线，转而==将算法模型、传感硬件、控制器与执行机构进行一体化协同设计（co-design）==，构建 Vision-Force-Action (VFA) 模型：把物理接触与力反馈直接作为与视觉并列的原生控制输入，利用接触表面辅助物体定位、在抓握开始打滑时实时修正、在插接遇阻时动态改变运动轨迹（跳过传统控制器的直接报错停机）。其工程目标是让机器人无需工程师为每种新物料、物体或公差配合重新调参，即可在条件变化时保持作业性能。

#### 3. 物理仿真强化学习（RL）与 Founders 互补技术底座

在技能获取路径上，主流机器人路线依赖人类示范（human demonstrations）学习策略（policy），面临两重结构性瓶颈：人类工时昂贵且不可扩展（无法让人类演示一百万次拾取鸡蛋的微小变体），同时人类很难演示「抓取失败的过程及如何从失败中恢复」。Eka Robotics 参照 AlphaZero（零人类棋谱数据，依靠自我对弈强化学习在 Chess 与 Go 超越人类）以及大规模 RL 驱动编程智能体（coding agents）的技术范式，转向在物理仿真中进行大规模强化学习训练：虚拟机器人可在数分钟内生成数千小时交互经验，遍历物体位姿、摩擦系数、接触形态与物理环境的百万级随机变化，在仿真中充分经历人类罕见示范的失败模式并习得恢复动作，从而让==机器人经验随算力（compute）扩展而摆脱对人类劳动力的线性依赖==。

仿真迁移至真实物理世界（sim-to-real）的长期障碍在于接触动力学（contact dynamics）中摩擦、柔顺性或执行器特性的微小建模误差，极易导致仿真中的高分策略在真机失效。Eka Robotics 两位联合创始人在该方向具备直接互补的研究积累：

- Pulkit Agrawal：MIT CSAIL Improbable AI Lab 负责人（Associate Professor），计算感觉运动学习（computational sensorimotor learning）领域代表学者，长期聚焦强化学习、力感知控制（force-aware control）、灵巧操作及将仿真策略迁移至真实机器人。
- Tuomas Haarnoja：曾于 Berkeley 共同提出现代强化学习基石算法 Soft Actor-Critic (SAC)，随后在 Google DeepMind 负责在仿真环境中训练复杂人形机器人行为并部署到真机硬件。

#### 4. 商业经济性与生态位

若灵巧操作成为可跨任务泛化的通用能力，工业自动化的经济账本将随之改写：以往只有大批量、单一工序才能摊销治具设计与系统集成费用，而能够自主适应物体、物料与工艺变化的机器人可让制造商在不从零重做集成工程的前提下导入新产品，使中小批量及长尾手工作业具备自动化经济性。结合本工作台关系图谱观察，联合领投方 a16z 在具身智能链条上已布局多层节点，包括工业装箱 RaaS 方案 Tutor Intelligence（\$75M B 轮）、具身世界模型 Embo（\$110M 种子轮）、机器人数据工具链 Foxglove 与 PrismaX（\$11M 种子轮）；Eka Robotics 对应其在「触力控操作基础模型 + 仿真 RL 训练回路」层位的核心配置，后续商业验证关键在于 \$150M 资金能否支撑 VFA 从单工位高节拍演示走向客户真实产线的长期稳态运行。

### 横向对比

![机制横向对比：传统固定工位工业机器人 vs 主流人类示范模仿学习 / 纯视觉路线 vs Eka Robotics VFA + 物理仿真 RL](assets/auto_d535506b_matrix.svg)

| 维度 | 传统固定工位工业机器人 | 主流人类示范模仿学习 / 纯视觉路线 | Eka Robotics VFA + 物理仿真 RL |
| --- | --- | --- | --- |
| 感知与软硬架构 | 预编程轨迹 + 刚性夹具约束 | 视觉感知主驱动 + 独立控制器 | Vision-Force-Action 一体协同，接触力直驱轨迹修正 |
| 经验扩展方式 | 人工工程编程与现场示教 | 人类遥操作示范，工时成本高且缺失败恢复样本 | 物理仿真 RL 分钟级生成数千小时经验，随算力扩展 |
| 速度与泛化表现 | 高速高稼动率，但跨 SKU 通用性极低 | 具备一定跨物体泛化，但商用节拍与精度不足 | 实验室分布外分拣达 1,500 次/小时（2.5 倍人工），产线班次待验 |
| 主要工程卡点 | 长尾与多品种工序无法摊销集成成本 | 接触后卡滞/打滑仅靠视觉难实时纠偏 | 接触动力学 sim-to-real 误差与连续生产班次稼动率 |

### 核心观点

- ==观点==：本工作台推断，Eka Robotics 的核心工程命题在于用「视觉-力觉耦合输入 + 简化硬件协同 + 物理仿真强化学习」同时避开人类遥操示范的产能瓶颈与高自由度仿人五指手的硬件复杂度成本；其实验室 1,500 次/小时（2.5 倍人工）分布外分拣成绩已初步证明 sim-to-real 在短时节拍上的可行性，但在官方补充传感模态与 BOM 拆分、连续多班次无故障稼动率及客户现场验收数据前，该路线仍处于从实验室高吞吐样机向工业级产线可靠性跨越的早期验证阶段。

---

## 原文摘录与一手信源存证

> 机器人已经能够识别物体、理解指令，甚至规划复杂任务，但要让它快速抓起一颗树莓而不将其压碎，依然不是一件容易的事。
> — 原文摘录，PDF p.1；证据 `digest-material-d535506b9883b2f01e9ef759c05fdf2cd64fb5fee0fe9ee01cb64b6c85e4419d-excerpt-1@1`

> 问题出在视觉与真实物理世界之间的距离。摄像头能够识别物体的位置，却无法单独判断夹爪是否抓稳；模型可以规划动作，却不一定知道接触发生后该增加力度、调整角度还是立即松手。精细操作需要的不只是对环境的理解，还有对接触、阻力和运动结果的持续感知。
> — 原文摘录，PDF p.1；证据 `digest-material-d535506b9883b2f01e9ef759c05fdf2cd64fb5fee0fe9ee01cb64b6c85e4419d-excerpt-2@1`

> 近日，这家由 MIT 教授 Pulkit Agrawal 与前 Google DeepMind 研究员 Tuomas Haarnoja创立的机器人公司 Eka 宣布完成 1.5 亿美元 A 轮融资，由 a16z和 F-Prime 领投，Obvious Ventures、E14 Fund 等早期投资方继续参与。TechCrunch 报道称，本轮融资后，Eka 的投后估值达到 14.5 亿美元。
> — 原文摘录，PDF p.1；证据 `digest-material-d535506b9883b2f01e9ef759c05fdf2cd64fb5fee0fe9ee01cb64b6c85e4419d-excerpt-3@1`

一手材料：

- Investing in Eka Robotics - by Raghu Raghuram and Yoko Li · Raghu Raghuram and Yoko Li / a16z · [原站](https://www.a16z.news/p/investing-in-eka-robotics) · [主体档案：a16z News](../entities/funds/a16z%20News.md) / [主体档案：Raghu Raghuram](../entities/people/Raghu%20Raghuram.md) / [主体档案：Yoko Li](../entities/people/Yoko%20Li.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1Fx0X4AXLBg8IWvFcgCz_ViM-vn4YUxoo/view?usp=drivesdk)
  材料版本 `digest-material-abf1a732f8eb96b73c0a6a30868178b61623684472c4aaf0afc9c9bcca8f9d8f@1`；获取方式 `http_full_text`。
  > The human hand may be the most economically important machine ever built. — 原文提取
  > Much of the world’s physical economy—from manufacturing and electronics assembly to logistics and food production—still depends on people using their hands. — 原文提取
- Eka Robotics Raises \$150M to Build Superhuman Intelligence for the Physical World · Eka Robotics · [原站](https://www.ekarobotics.com/blog/eka-robotics-raises-150m-to-build-superhuman-intelligence-for-the-physical-world) · [主体档案：Eka Robotics](../entities/companies/Eka%20Robotics.md) · [本地原件](../../../raw/67235914c631bf78d128d5806178f2979cd110855e14462626251f29a00f38f2)
  材料版本 `digest-material-67235914c631bf78d128d5806178f2979cd110855e14462626251f29a00f38f2@1`；获取方式 `http_full_text`。
  > We founded Eka Robotics to make general-purpose robots that perform beyond human capabilities and work safely alongside people. Our mission is to fundamentally reimagine how physical work gets done. — 原文提取
  > Today, weâre announcing our \$150M Series A, led by Andreessen Horowitz (a16z) and F-Prime, a venture capital fund affiliated with FMR LLC, the parent company of Fidelity Investments, with continued support from our seed lead investors Obvious Ventures and E14 Fund. — 原文提取

归属与范围：本条目为 Vibehood 中文编译稿（2026-10-21），与库内已归档的英文原备忘录《Investing in Eka Robotics》（2026-10-20）形成视角互补：本轮新增抓回 Eka Robotics 官网 2026-10-20 官方博客原文，正式实证确认 \$150M A 轮融资由 a16z 与 F-Prime 联合领投及全量跟投方阵容，并将 TechCrunch 采访披露的 \$1.45B 投后估值、2025 年 5 月约 \$11M 种子轮、\<\$1,000 夹爪成本、500 万次额定寿命（目标 2,000 万次）、\<=1 公斤测试负载与 \>95% 成功率与官方书面公告严格分层隔离；真实产线连续班次稼动率及硬件 BOM 明细保留未披露缺口。

来源缺口：

- `pending_verification`：a16z 备忘录与 Eka Robotics 官网 \$150M 官方博客均未披露 \$1.45B 投后估值及 2025 年 5 月约 \$11M 种子轮金额，亦未附带 SEC Form D 备案；\$1.45B 估值、\<\$1,000 夹爪硬件成本、500 万次额定工作循环、\<=1 公斤测试负载与 \>95% 成功率出自 TechCrunch 记者 Tim Fernholz 对创始人及投资人的采访报道，仍待后续融资法定披露或第三方客户验收交叉核验。 [线索](https://www.a16z.news/p/investing-in-eka-robotics)
- `not_disclosed`：Eka Robotics 未公布定制力感知夹爪的传感模态细节与量产 BOM 拆分、1,500 次/小时测试涵盖的物体种类分母与失败恢复耗时占比，以及工业试点客户连续 8 小时完整班次的无故障稼动率（uptime）与跨 SKU 换型调试工时。 [线索](https://www.ekarobotics.com/blog/eka-robotics-raises-150m-to-build-superhuman-intelligence-for-the-physical-world)

[返回赛道总览](../赛道总览.md#digest-d535506b9883b2f0) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
