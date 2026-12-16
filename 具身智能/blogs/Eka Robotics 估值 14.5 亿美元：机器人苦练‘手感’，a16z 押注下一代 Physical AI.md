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

## 观点

- 观点：Eka Robotics 以“视觉-力觉耦合模型（VFA）+ 简化软硬协同 + 物理仿真大规模强化学习”切入工业灵巧操作，用实验室 1,500 次/小时（2.5 倍人工）分布外分拣证明了短时 sim-to-real 吞吐潜力，但在传感 BOM 拆分与完整生产班次稼动率披露前，距离工业级稳态落地仍有关键验证缺口。
- 定义：Eka Robotics 是一家聚焦通用灵巧操作（dexterous manipulation）的具身智能公司，核心方案为将视觉感知与机械手接触力反馈一体化的 Vision-Force-Action（VFA）软硬协同系统。
- 背景与归属：基于 2026-10-20 发布的 a16z 投资备忘录（Raghu Raghuram、Yoko Li）与 Eka Robotics 官方 \$150M A 轮公告；由 MIT CSAIL Improbable AI Lab 创始人 Pulkit Agrawal 与前 DeepMind 研究员、SAC 算法共同提出者 Tuomas Haarnoja 联合创立。

## 融资阵容与实验室实证表现

- A 轮融资结构：本轮 \$150M 由 Andreessen Horowitz（a16z）与 F-Prime（Fidelity 母公司 FMR LLC 旗下基金）联合领投，种子领投方 Obvious Ventures（Kahini Shah）与 E14 Fund（Habib Haddad）跟投。
- 补充细项：参投方含 MFV Partners、Bison Ventures、Glasswing Ventures、Fine Structure Ventures、Samsung Next 及多家 Fortune-500 产业方。
- 实验室吞吐成绩：在料箱分拣与导入（induction and bin-picking）分布外（out-of-distribution）多物体测试中，最高达 1,500 次/小时，约为人类基线（约 600 次/小时）的 2.5 倍。
- 跨任务操作演示：同一系统展示了拧灯泡、电线与连接器插接，以及抓取草莓/树莓等易碎品与光滑工业零件的能力；Eka 公告并引述 WIRED（2026-04-29）对其早期机械爪的正面评价。
- 工业记分牌标准：投资方明确将工厂验收归结为四项硬指标——每小时产出件数（units per hour）、报错率（error rates）、稼动率（uptime）与单件成本（cost per unit），直指传统固定夹具机器人“有节拍无通用”与学术模型“有泛化无节拍”的剪刀差（Generality-Performance Gap）。

## VFA 软硬协同与物理仿真 RL 路径

- 接触力直驱控制：面对插接卡滞、物体打滑与形变，纯视觉与世界模型难以实时纠偏；人类手部虽具约 24 个自由度与数千生物感受器，逐一仿生复刻成本与故障率极高，Eka 转而通过算法、传感、控制器与执行器一体化协同设计（co-design），将接触力作为与视觉并列的原生输入动态修正轨迹。
- 仿真强化学习扩经验：摒弃高度依赖人类遥操示范（工时昂贵且缺乏失败恢复样本）的模仿学习主流路线，参照 AlphaZero 与 RL 编程智能体范式，在物理仿真中分钟级生成数千小时交互经验，遍历摩擦、位姿与失败恢复场景，使经验随算力扩展。
- 创始团队互补底座：Pulkit Agrawal 长期深耕力感知控制（force-aware control）与仿真到真机迁移；Tuomas Haarnoja 兼具 SAC 算法原创与 DeepMind 人形机器人真机部署履历，直接瞄准接触动力学（contact dynamics）sim-to-real 误差难题。
- a16z 具身版图卡位：对照 a16z 已布局的工业装箱 RaaS（Tutor Intelligence）、具身世界模型（Embo）及数据工具链（Foxglove、PrismaX），Eka 补齐了“触力控操作基础模型 + 仿真 RL”环节，目标是让中小批量与多品种长尾工序无需重做治具集成即可自动化。

## 交叉核查与口径边界

- 本工作台核查 a16z 备忘录与 Eka 官方公告：两份一手材料均服务于融资官宣与客户拓展，未披露投后估值与种子轮金额（\$1.45B 估值仅见于博客底部延伸阅读栏 TechCrunch 链接标题，未获一手全文核验）。
- 1,500 次/小时为实验室受控自述口径，缺失 SKU 数量分母、单次成功率、负载上限、失败恢复耗时、传感模态与量产 BOM 拆分。
- 本工作台推断：a16z 与 Eka 均坦承“实验室速度转化为完整生产班次持续可靠表现”是下阶段试金石，真实产线稼动率与换型成本才是决胜门槛。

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
