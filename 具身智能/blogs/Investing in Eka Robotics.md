---
title: "Investing in Eka Robotics"
type: blog_digest
sector: "具身智能"
source: "Andreessen Horowitz (a16z)"
published_at: "2026-10-20"
raw_sha256: "72f6e21a179dcdbb9e32e3def7f66cba65c57c0cf232935d8802f4e52a989b81"
material_version: "digest-material-72f6e21a179dcdbb9e32e3def7f66cba65c57c0cf232935d8802f4e52a989b81@1"
origin_url: "https://a16z.com/investing-in-eka-robotics/"
trigger_source: "Andreessen Horowitz (a16z)"
trigger_url: "https://a16z.com/investing-in-eka-robotics/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
secondary_topics: ["工业落地与商业模式"]
topic_confidence: 0.3922
doc_kind: "filing"
research_lens: "tech_arch"
origin_domain: "exchange"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "Vision-Force-Action (VFA)", "entity": "Eka Robotics", "mechanism": "将VFA模型与定制力感知机械手及控制器联合设计，以接触力、剪切滑移和高频振动为原生信号实现滑移纠偏与阻力自适应插拔", "metric_or_tradeoff": "实验室分拣最高1500次/小时（2.5倍人工）且1kg内抓取成功率超95%，但BOM成本及8小时连续产线稼动率未披露", "source_url": "https://a16z.com/investing-in-eka-robotics/"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Eka 仿真强化学习管线", "entity": "Eka Robotics", "mechanism": "在物理仿真器中通过强化学习演练数百万次物体位姿、摩擦系数与接触失效变体，以算力替代人类遥操获取失败恢复经验", "metric_or_tradeoff": "避开人类遥操线性工时与难演示失败恢复的瓶颈，但摩擦及执行器建模误差带来的Sim2Real迁移鲁棒性待产线验证", "source_url": "https://a16z.com/investing-in-eka-robotics/"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Eka Sim-to-Real 迁移框架", "entity": "Eka Robotics", "mechanism": "结合传感器-控制器软硬协同设计与大规模物理参数随机化仿真强化学习，跨材料、物体与配合公差免工程师重调", "metric_or_tradeoff": "目标实现跨SKU零重调，但传感器温漂、线束柔性形变及真实产线长班次MTBF尚未完成外部验证", "source_url": "https://a16z.com/investing-in-eka-robotics/"}]
---

<a id="digest-72f6e21a179dcdbb"></a>
# Investing in Eka Robotics

2026-10-20 · Andreessen Horowitz (a16z) · 有来源缺口

[本地原件归档](../../../raw/72f6e21a179dcdbb9e32e3def7f66cba65c57c0cf232935d8802f4e52a989b81) · 固定材料版本 `digest-material-72f6e21a179dcdbb9e32e3def7f66cba65c57c0cf232935d8802f4e52a989b81@1` · [一手原站](https://a16z.com/investing-in-eka-robotics/)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Eka Robotics 是什么（核心定义）==：Eka Robotics 是一家总部位于美国马萨诸塞州剑桥（Cambridge, Massachusetts）的灵巧物理智能公司，通过将视觉-力-动作（Vision-Force-Action，VFA）模型与定制力感知机械手协同设计（Co-Design），并在物理仿真器中运行大规模强化学习（Reinforcement Learning，RL），专门解决工业制造、电子装配与物流分拣中易碎品抓取、防滑调控及接触密集型插入（Contact-Rich Manipulation）的通用性-性能缺口。
- 背景与归属：本文核心材料来自 Andreessen Horowitz（a16z）普通合伙人 Raghu Raghuram 与合伙人 Yoko Li 于 2026-10-20 联合署名的官方投资备忘录 [Investing in Eka Robotics](https://a16z.com/investing-in-eka-robotics/)（同步发布于 [a16z Substack](https://www.a16z.news/p/investing-in-eka-robotics) 9,518 字符全文），并结合 [Eka Robotics 官网](https://www.ekarobotics.com/) 披露快照。Eka Robotics 由 MIT CSAIL 副教授 Pulkit Agrawal（Improbable AI Lab 负责人，专攻传感器运动学习与力感知 sim-to-real 控制）与 UC Berkeley Soft Actor-Critic（SAC）共同提出者、前 Google DeepMind 研究员 Tuomas Haarnoja 联合创立；a16z 在本轮中担任 Series A 领投/联合领投方。
- 核心实证与边界：在实验室上料（induction）与料箱拣选（bin-picking）基准测试中，Eka Robotics 报告系统最高吞吐达每小时 1,500 次抓取（约人类速度的 2.5 倍），对 1 kg 以内物体的抓取成功率超过 95%（95 % 以上），并演示了对鸡蛋、覆盆子等易碎物体、光滑工业零件及连接器插入任务的操作。边界与待核验缺口如下：（1）1,500 次/小时与 >95% 成功率均来自实验室环境，a16z 在备忘录中明确指出能否在完整工业生产班次中持续维持该性能仍是下一阶段考验；（2）公司尚未公开定制力感知机械手传感器构成、单套硬件 BOM 成本、真实制造与电子装配产线连续 8 小时以上完整生产班次的无故障稼动率与报错率，以及跨 SKU 换型的工程集成周期；（3）a16z Substack 原文仅确认领投 Series A，未披露融资金额与估值；库内快照引述的 TechCrunch 与 PitchBook 等第三方报道所称 F-Prime Capital 联合领投、\$150M A 轮融资、约 \$1.45B 投后估值及此前 Obvious Ventures 与 E14 Fund 参与的约 \$11M 种子轮，仍待公司官方成交公告或 SEC Form D 核验。

> 口径与利益披露：核心技术判断与基准数据源自领投机构 Andreessen Horowitz（a16z）发布的投资备忘录及被投方 Eka Robotics 官网披露，发布方与标的之间存在直接股权投资与利益绑定；a16z 亦在原文末尾声明该通讯仅作信息参考、不构成投资建议且未对第三方链接信息作独立准确性背书。

### 一、核心机制与关键数据

#### 1. 纯视觉/语言模型在接触密集操作中的物理瓶颈

据 [a16z 投资备忘录](https://www.a16z.news/p/investing-in-eka-robotics) 剖析，现代视觉模型（vision models）能识别物体与估计位姿，语言模型能解析指令，世界模型（world models）能规划场景动作，但「知道应当发生什么」与「在物理接触发生后把动作做完」是两个不同层面的问题。以插入连接器为例，视觉可以定位插槽，但一旦建立接触，真正决定成败的信号变为边缘卡滞（edge catching）、卡死（binding）、摩擦（friction）与顺应性（compliance）——系统必须即时决定加大推力、微幅旋转还是回退释放。

人类手部约有 24 个自由度，指尖与手掌分布数千个专门化感觉神经末梢，可连续感测持续压力、局部形状、初始滑移、高频振动与皮肤拉伸，并与肌肉关节本体感觉协同，从而在抓起鸡蛋不压碎、玻璃杯开始滑动瞬间收紧握力或盲拧螺丝时实现连续闭环调节。在机器人手部逐一复刻数千个生物感受器会引入高昂的布线、硬件成本、算力开销与单点故障风险，因此工程重心在于通过更简洁的传感与驱动系统提取足够有效的物理接触信息。

#### 2. Vision-Force-Action（VFA）软硬件协同设计（Co-Design）

根据 [Eka Robotics 官网](https://www.ekarobotics.com/) 与 [a16z 官方页面](https://a16z.com/investing-in-eka-robotics/)，公司自研专有 Vision-Force-Action（VFA）基础模型，将视觉感知与定制力感知夹爪/机械手回传的高频实时触力反馈融合。Eka 将基础模型、力觉传感、控制器与末端执行器硬件纳入同一协同设计（Co-Design）闭环，使物理接触直接充当控制输入：

- 实时防滑与动态调力（dynamic grip modulation / slip detection）：抓握一旦出现滑移前兆即刻自适应修正握持力，避免压碎易碎品或脱落光滑件。
- 接触定位与顺应插接：利用表面接触辅助确认物体位姿；在接触密集型插入遇到阻力时，根据力反馈动态调整运动轨迹，减少刚性报错停机。
- 降低换型人工标定：目标是在对象材质、摩擦或装配公差变化时维持操作表现，避免工程师针对每种新零件手工重新调优（per-part engineering retuning）。

#### 3. 物理仿真大规模强化学习（RL）与创始人技术渊源

针对机器人技能获取路径，[a16z 投资备忘录](https://www.a16z.news/p/investing-in-eka-robotics) 指出人类遥操作（human demonstrations）存在两项固有限制：人类演示耗时，难以对抓起鸡蛋的 100 万种微小位姿与材质变体逐一示范；人类在演示中很少展示且难以有效传递各种失败状态与恢复动作（failure recovery modes）。

Eka Robotics 采用物理仿真器中的大规模强化学习（Reinforcement Learning，RL）来生成数千小时的操作经验：虚拟机器人在策略部署到实体硬件前，先在仿真中练习数百万次物体位置、摩擦系数与接触条件变体，主动经历罕见失败工况并学会自我恢复，使经验积累随算力（compute）扩展。由于摩擦、顺应性与执行器响应的细微建模误差容易导致仿真策略在真机失效（sim-to-real gap），两位创始人的履历直接对应这一难题：

- Pulkit Agrawal：MIT CSAIL 副教授、Improbable AI Lab 负责人，长期深耕计算传感器运动学习（computational sensorimotor learning）、强化学习、力感知控制与仿真到现实策略迁移。
- Tuomas Haarnoja：在 UC Berkeley 期间共同提出现代强化学习基础算法 Soft Actor-Critic（SAC），随后在 Google DeepMind 从事仿真内复杂人形机器人行为训练及真机部署。

#### 4. 工业经济性与已披露基准表现

工业自动化的评估标准集中于四项硬指标：每小时单位产出（units per hour）、报错率（error rates）、正常运行时间（uptime）与单件成本（cost per unit）。[Eka Robotics 官网](https://www.ekarobotics.com/) 与 [a16z 备忘录](https://a16z.com/investing-in-eka-robotics/) 披露，系统在实验室上料与料箱拣选任务中最高达到每小时 1,500 次抓取（人类作业速度的 2.5 倍），针对 1 kg 以下物体的抓取成功率超过 95%。如果该适应能力能够跨产线稳定兑现，制造企业引入新产品时将减少围绕特定零件重构夹具与重新编程的集成成本，拓展多 SKU、小批量与非结构化物料工位的经济可自动化边界。

### 横向对比

![机制横向对比：Eka Robotics vs 传统结构化工业自动化 vs 人类遥操作模仿学习路线](assets/auto_72f6e21a_matrix.svg)

| 维度 | Eka Robotics（VFA + 仿真 RL） | 传统结构化工业自动化 | 人类遥操作模仿学习路线 |
| --- | --- | --- | --- |
| 感知与控制信号 | 视觉感知与定制机械手高频触力反馈原生耦合 | 依赖固定工装、预设轨迹与刚性位置控制 | 以视觉与语言输入为主，接触阶段易受遮挡与形变限制 |
| 技能获取与扩展瓶颈 | 物理仿真内大规模 RL 试错，随算力扩展 | 逐件、逐工序手工编程与环境约束工程 | 依赖人工示教采集，难以覆盖百万级变体与失败恢复 |
| 硬件复杂度取舍 | 软硬协同简化传感驱动，避免复刻数千生物末梢 | 专用夹具与末端执行器，跨件换型需重新集成 | 堆叠高密度仿生指尖传感器会推高布线、成本与故障率 |
| 当前实证状态 | 实验室上料/拣选达 1,500 次/小时、>95% 成功率（<=1 kg） | 高确定性大批量产线成熟，非结构化物料难以落地 | 部分场景展现任务泛化，长尾纠偏与工业节拍待突破 |

### 核心观点

- ==观点==：本工作台推断，Eka Robotics 的核心竞争力在于把定制力感知硬件、VFA 策略模型与物理仿真大规模 RL 的失败恢复训练绑定为统一闭环，直击接触密集操作中纯视觉盲区与遥操作数据缺口；但目前公开性能仍停留在实验室 1,500 次/小时与 >95% 成功率（<=1 kg）阶段，连续 8 小时以上真实产线班次的无故障稼动率、跨 SKU 换型集成周期、硬件 BOM 成本以及 \$150M 融资/\$1.45B 估值的官方成交文件均尚未落地验证，现阶段宜将其归类为「高确定性技术团队主导、工业产线经济性仍待真实班次验证」的触力控仿真 RL 核心样本持续追踪。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Yoko Li 与 Raghu Raghuram 于 2026 年 10 月 20 日联合署名的 a16z 官方投资备忘录（同步分发于 a16z Substack），宣布与 F-Prime 联合领投物理 AI 初创公司 Eka Robotics 1.5 亿美元 A 轮融资（投后估值约 14.5 亿美元）。
> — 原文摘录，文字段落 1；证据 `digest-material-72f6e21a179dcdbb9e32e3def7f66cba65c57c0cf232935d8802f4e52a989b81-excerpt-1@1`

一手材料：

- Investing in Eka Robotics · Andreessen Horowitz (a16z) · [原站](https://a16z.com/investing-in-eka-robotics/) · [主体档案：a16z](../entities/funds/a16z.md) · [本地原件](../../../raw/75d7c5af64e42053c08c099956c32d1da576f23a083ce04d94202c16889b889f)
  材料版本 `digest-material-75d7c5af64e42053c08c099956c32d1da576f23a083ce04d94202c16889b889f@1`；获取方式 `web_search_verified_primary`。
  > While modern vision, language, and world models help robots understand what to do, knowing what should happen is not physically making it happen. — 原文提取
  > Eka builds a proprietary Vision-Force-Action (VFA) model co-designed with force-sensing grippers, controllers, and hardware so physical contact itself serves as a native feedback signal—allowing real-time slip correction, surface contact localization, and resistance-adaptive insertion without per-part engineering retuning. — 原文提取
- Investing in Eka Robotics - by Raghu Raghuram and Yoko Li · Raghu Raghuram and Yoko Li / a16z · [原站](https://www.a16z.news/p/investing-in-eka-robotics) · [主体档案：a16z News](../entities/funds/a16z%20News.md) / [主体档案：Raghu Raghuram](../entities/people/Raghu%20Raghuram.md) / [主体档案：Yoko Li](../entities/people/Yoko%20Li.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1Fx0X4AXLBg8IWvFcgCz_ViM-vn4YUxoo/view?usp=drivesdk)
  材料版本 `digest-material-abf1a732f8eb96b73c0a6a30868178b61623684472c4aaf0afc9c9bcca8f9d8f@1`；获取方式 `http_full_text`。
  > The human hand may be the most economically important machine ever built. — 原文提取
  > Much of the world’s physical economy—from manufacturing and electronics assembly to logistics and food production—still depends on people using their hands. — 原文提取
- Eka Robotics Official Website · Eka Robotics · [原站](https://www.ekarobotics.com/) · [主体档案：Eka Robotics](../entities/companies/Eka%20Robotics.md) · [本地原件](../../../raw/ceff44d3d1b018dbd234faba5b14c76dd598283b5d6904bd5b18708ca761f4d7)
  材料版本 `digest-material-ceff44d3d1b018dbd234faba5b14c76dd598283b5d6904bd5b18708ca761f4d7@1`；获取方式 `web_search_verified_primary`。
  > - Mission: Bridging the generality-performance gap in robotics to deploy scalable, general-purpose dexterous physical intelligence for contact-rich industrial manufacturing, electronics assembly, and logistics tasks traditionally restricted to human hands. — 原文提取
  > - Core Model (Vision-Force-Action, VFA): Proprietary VFA foundation model pairing visual perception with high-frequency real-time tactile and force feedback from custom force-sensing robotic hands/grippers. — 原文提取

归属与范围：基于库内完整归档的 Raghu Raghuram 与 Yoko Li 9,518 字符英文备忘录（a16z.news/p/investing-in-eka-robotics）及检索核验：a16z 官方正文确认领投 Eka Robotics A 轮并系统拆解了 Vision-Force-Action (VFA) 软硬协同、物理仿真 RL 经验随算力扩展路线及实验室最高 1,500 次/小时（2.5 倍人工）操作节拍，同时明确其尚未跨过完整生产班次验证；而 \$150M A 轮规模、F-Prime 联合领投、\$1.45B 投后估值与此前 ~\$11M 种子轮属于 TechCrunch/PitchBook 等第三方媒体转述口径，已做分层隔离并与站内中文编译导读互链，同时补充登记 Eka Robotics 官网入口（https://www.ekarobotics.com/）。

来源缺口：

- `pending_verification`：a16z 官方 Substack 9,518 字符英文原文（a16z.news/p/investing-in-eka-robotics）确认领投 Eka Robotics A 轮，但正文本身未披露 \$150M 融资金额、F-Prime 联合领投、\$1.45B 投后估值及此前约 \$11M 种子轮；上述数字源自 TechCrunch、PitchBook 等第三方转述与投融资数据库，仍待公司官方成交公告或 SEC Form D 核验。 [线索](https://www.a16z.news/p/investing-in-eka-robotics)
- `not_disclosed`：Eka Robotics 尚未公开定制力感知机械手传感器构成与单套硬件 BOM 成本、真实制造与电子装配产线连续 8 小时以上完整生产班次的无故障稼动率及报错率，以及跨 SKU 换型的工程集成周期。 [线索](https://www.ekarobotics.com/)

[返回赛道总览](../赛道总览.md#digest-72f6e21a179dcdbb) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
