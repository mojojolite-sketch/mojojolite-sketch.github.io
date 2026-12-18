---
title: "源策未来发布 Anchor 1：以 5 部位稀疏参考与误差解耦重构人形全身控制，全局与真机口径差异核查"
type: blog_digest
sector: "具身智能"
source: "Archon Robotics (源策未来 · arXiv:2611.00193)"
published_at: "2026-11-03"
raw_sha256: "cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f"
material_version: "digest-material-cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f@1"
origin_url: "https://www.archon.tech/research/anchor1"
trigger_source: "SourceMind"
trigger_url: ""
trigger_title: "源策未来发布Anchor 1：面向全身操作的精准、稳定人形机器人控制"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9222
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "Anchor 1 (5部位稀疏控制)", "entity": "Archon Robotics", "mechanism": "绕过在线IK/点云重定向，仅以50 Hz输入T-pose校准的骨盆、双腕、双踝5部位稀疏参考，用PPO训练全身其余自由度协同控制。", "metric_or_tradeoff": "Unitree G1前瞻仅需0.06秒，72段实机手腕全局误差75.69 mm；但仅测单本体且未建模物体几何与接触力。", "source_url": "https://www.archon.tech/research/anchor1"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Anchor 1 解耦编解码器 + VLA", "entity": "Archon Robotics", "mechanism": "隔离FSQ运动编码器与解码器，编码器仅吃稀疏意图参考，FK手腕脚踝跟踪误差直接注入解码器并配轨迹重建头供上层VLA下发动作token。", "metric_or_tradeoff": "踢纸箱VLA自主成功率0.90，但取拖鞋仅0.45，且re-locate模式全局轨迹成功率跌至35.5%。", "source_url": "https://www.archon.tech/research/anchor1"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "WBI 混合动捕与多端遥操数采", "entity": "Archon Robotics", "mechanism": "整合Chingmu/Nokov光学动捕、Xsens惯性动捕、PN-LINK与PICO VR多端数采，将稀疏参考与离线筛选复核的机器人轨迹配对训练。", "metric_or_tradeoff": "混合语料达1,081.37小时（77.28%自采），踢纸箱遥操数采效率从9条/小时提至43条/小时（98.03%）。", "source_url": "https://www.archon.tech/research/anchor1"}]
---

<a id="digest-cb3892fbac439534"></a>
# 源策未来发布 Anchor 1：以 5 部位稀疏参考与误差解耦重构人形全身控制，全局与真机口径差异核查

2026-11-03 · Archon Robotics (源策未来 · arXiv:2611.00193) · 有来源缺口

[本地原件归档](../../../raw/cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f) · 固定材料版本 `digest-material-cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f@1` · [一手原站](https://www.archon.tech/research/anchor1)

## 观点

- 观点：源策未来（Archon Robotics）推出的 Anchor 1 绕过传统在线关节重定向，改以 5 部位稀疏人体参考叠加解码器显式误差解耦，显著压低 Unitree G1 真机漂移并提升遥操数采效率，但上层自主复杂取物成功率仍偏低且权重尚未开源。
- 定义：本篇核查源策未来第一方官网研究页与 32 页技术论文 arXiv:2611.00193，拆解 Anchor 1 的稀疏指令接口、动作词元解耦机制及仿真与真机评测之间的口径落差。
- 背景与归属：Archon Robotics 由具备 UniAD 与华为 ADS 4.0 背景的李弘扬、陈立、李天羽与乔宇等领衔（含 VLA 集成成员 Modi Shi），论文于 2026 年 11 月初发布，经本工作台交叉核查。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1. Anchor 1– Precise, responsive, and stable whole-body manipulation. (A) Prec…](assets/auto_pdf_cb3892fb_fig1.webp)
![原论文 p.5 · Figure 2. Benchmark construction and motion coverage. (A) Construction of the In-hous…](assets/auto_pdf_cb3892fb_fig2.webp)
![原论文 p.7 · Figure 3. Tracking accuracy and reachability across three tracks. All results are eva…](assets/auto_pdf_cb3892fb_fig3.webp)
![原论文 p.9 · Figure 4. Real-world task success across position thresholds on a curated subset of t…](assets/auto_pdf_cb3892fb_fig4.webp)
![原论文 p.10 · Figure 5. Wrist reference fidelity before motion encoding. (A) Right-wrist trajector…](assets/auto_pdf_cb3892fb_fig5.webp)
![原论文 p.11 · Figure 6. Motion intent preservation and control stability under retargeting failure…](assets/auto_pdf_cb3892fb_fig6.webp)
![原论文 p.13 · Figure 7. Motion token interpolation with coupled and decoupled feedback. Top: refer…](assets/auto_pdf_cb3892fb_fig7.webp)
![原论文 p.14 · Figure 8. Precise and stable teleoperation across operators and input devices. (A) C…](assets/auto_pdf_cb3892fb_fig8.webp)
![原论文 p.15 · Figure 9. Autonomous execution of downstream whole-body manipulation tasks. The robo…](assets/auto_pdf_cb3892fb_fig9.webp)
<!-- primary-visual-gallery:end -->

## 绕过在线重定向的 5 部位稀疏控制与误差解耦

- 5 部位稀疏参考替代在线逆解：传统 GMR 与 UMR 在线关节空间重定向在低矮取物或半跪时极易触发姿态奇异与跌倒；Anchor 1 仅提取骨盆、双手腕与双脚踝 5 个刚体位姿作为稀疏指令，经 T-pose 尺度校准对齐不同身高操作员（实测覆盖 165–188 厘米），仅需 0.06 秒前瞻（50 赫兹下 4 帧）即可由 PPO 策略自主协调全身自由度。
- 逾千小时精选混合数据引导：为避免多余自由度出现异常构型，训练期将稀疏指令与离线筛选的机器人轨迹配对，总语料达 406,222 条（1,081.37 小时，含 142,342 条镜像序列），其中自采占 77.28%（835.67 小时）、开源数据集（AMASS、OMOMO、LAFAN 等）占 22.72%（245.70 小时）。
- 编码器与误差反馈显式解耦：沿袭并改造 NVIDIA GEAR Lab SONIC 的有限标量量化（FSQ）动作词元，研究发现将实时执行误差喂入编码器会导致同一指令漂移为不同词元（消融版 Anchor 1* 在自主词元接口直接归零）；Anchor 1 让编码器仅接收稀疏参考生成纯粹意图词元，将正向运动学算出的腕踝误差旁路直连解码器，并增设轨迹重建头供上层 VLA 灵活调用。

## 实机精度、数采效率与同业路线横向对比

![源策未来发布 Anchor 1：以 5 部位稀疏参考与误差解耦…：G1 实机手腕全局误差对比](assets/auto_cb3892fb_bar.svg)

- 实机手腕跟踪误差大幅收敛：在 Unitree G1 72 段全身操作测试中，Anchor 1 将手腕全局误差压低至 75.69 毫米（可达性子集 44.58 毫米），显著优于 MimicLite v1.1（105.74 毫米）、ScaleBFM-14（218.62 毫米）及 SONIC-G1（234.37 毫米）。
- 遥操数采良率与吞吐跃升：依托四类动捕与 VR 设备（Chingmu、Xsens、PN-LINK、PICO）开展实机数采，踢纸箱有效产出从 SONIC 的 9 条每小时（成功率 37.50%）跃升至 43 条每小时（98.03%），取拖鞋从 41 条（68.33%）提至 62 条每小时（97.37%）。
- 自主 VLA 集成消融表现：接入上层策略后，Anchor 1 在动作词元接口下踢纸箱成功率达 0.90、取拖鞋为 0.45，大幅领先 SONIC v1.1 的 0.10 及未解耦版本 Anchor 1* 的 0.00，验证了解耦设计对高层策略规划的必要性。
- 同业工程分岔定位：对比开源敏捷运动底座 SONIC（需 0.90 秒全关节或 0.18 秒 SMPL 前瞻、无显式接触建模）以及清华与香港中文大学仅在仿真验证手物接触的 41 自由度策略 Weave，Anchor 1 聚焦抑制全局漂移与提升真机数采良率，在低延迟全身位置跟踪上建立差异化优势。

| 控制器配置 | MuJoCo 全局 SR | MuJoCo 局部 SR | G1 实机手腕全局误差 | 前瞻时间与在线重定向 |
| :--- | :--- | :--- | :--- | :--- |
| Anchor 1（本文） | 88.7%（Global）/ 35.5%（重定位） | 88.4% / 85.0% | 75.69 mm | 0.06 s / 无需 |
| MimicLite v1.1 | 11.3% | 26.3% | 105.74 mm（局部 25.63 mm） | 0.08 s / 需要 |
| ScaleBFM-14 | 22.8% | 54.9% | 218.62 mm | 0.10 s / 需要 |
| SONIC v1.1 (G1) | 10.0% | 32.5% | 234.37 mm | 0.90 s / 需要 |

- 全身智能技术栈的分层定位：源策未来团队具备端到端自动驾驶 UniAD 与华为 ADS 4.0 工程背景，其 Whole-Body Intelligence（WBI）路线试图将大规模人类动作预训练沉淀为通用的底层执行器（System 0），既作为前端高频遥操的稳态底座以压低废片率，又通过离散动作词元向上对接视觉语言动作大模型。
- 从运动学跟踪向接触操作演进的鸿沟：尽管稀疏五部位控制与误差直连解码器有效消除了传统在线逆解的奇异跌倒问题，但在低矮弯腰拾取柔性物体或推拉重物等真实场景中，纯位置跟踪仍无法替代关节力矩与指尖触觉反馈，这也是后续工程迭代必须攻克的难关。同时，在多款不同自由度与连杆比例的人形本体之间验证稀疏参考的跨机迁移能力，将决定 Anchor 1 能否从单一机型专用控制器成长为行业级通用全身下盘。

## 人形全身控制路线演进与开源兑现观察

从人形机器人全身运动控制的技术演进看，Anchor 1 以骨盆、双腕与双踝 5 部位稀疏参考替代传统在线逆运动学关节重定向，配合编码器与误差反馈显式解耦设计，确实在 Unitree G1 遥操数采的防奇异跌倒与手腕全局跟踪误差（75.69 毫米）上交出优于同类基线的工程指标。不过，将遥操级下盘控制器升级为可供上层 VLA 稳定调用的通用自主运动接口，仍须跨过无全局真值重定位下的成功率断崖（88.7% 跌至 35.5%/24.3%）以及缺乏物体接触力建模的硬约束，后续开源权重与多本体适配进度将是验证其平台化潜力的关键标尺。

## 交叉核查与口径边界

- 官网高亮数字的口径裂隙：本工作台核查论文 Table 2 发现，官网突出的 88.7% 成功率系仿真 Global 模式下接收全局根部真值的理想上限；而在真机不输入全局状态的重定位模式下，全局成功率回落至 35.5%，叠加重建反馈进一步降至 24.3%；且实机局部手腕误差 MimicLite（25.63 毫米）反而略优于 Anchor 1（29.43 毫米）。
- 单一本体、无力控与闭源边界：本工作台推断，论文第 3.2 节自述三大局限——实验限于 Unitree G1 单一本体、缺乏物体几何与接触力建模（自主取拖鞋仅 0.45 远未达工业门槛）及跨引擎落差；其能否成为通用下盘取决于后续开源兑现度与灵巧接触补齐。

---

## 原文摘录与一手信源存证

> 源策未来（Archon Robotics ）发布面向全身操作的人形机器人控制器 Anchor 1，让机器人在弯腰、半跪和移动时，更准确地控制手脚位置并保持身体稳定。团队的真机演示覆盖了按电饭煲按钮、半跪拿水瓶，以及边走边扶稳篮筐、堆放物品等操作。
> — 原文摘录，PDF p.1；证据 `digest-material-cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f-excerpt-1@1`

> 为什么重要： 从低层货架取物、端着托盘行走，都需要把手部操作、躯干姿态和脚下支撑协调起来。身体的一次晃动或多余迈步，就会改变手与物体的位置关系；全身控制的精度，直接影响任务能否完成。
> — 原文摘录，PDF p.1；证据 `digest-material-cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f-excerpt-2@1`

> 这也是源策未来的切入点。这家公司专注研发通用人形机器人基础模型，创始团队包括李弘扬、李天羽和陈立，拥有 UniAD、华为 ADS 4.0 等端到端自动驾驶研发经历。其WBI （Whole-Body Intelligence，全身智能）路线是：先用大规模人类全身动作数据预训练，学习身体协调与环境交互，再通过真机数据后训练，将这些能力转化为机器人技能。
> — 原文摘录，PDF p.1；证据 `digest-material-cb3892fbac439534f34bdd119befb2c85b71ee7a1080076591373e7cf1ace27f-excerpt-3@1`

一手材料：

- Anchor 1: Precise and Stable Humanoid Control for Whole-Body Manipulation · Archon Robotics · [原站](https://www.archon.tech/research/anchor1) · [主体档案：Archon Robotics](../entities/companies/Archon%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1ASfSndoH7nvSalvYmy4tZPHS7e4GFDIH/view?usp=drivesdk)
  材料版本 `digest-material-81ba4d6bd8f81810f2b3d506a775e41260851028de7ae0188eed420cd63ec103@2`；获取方式 `http_full_text`。
  > Reaching into a low shelf requires precise hand placement and coordinated changes in posture and support. A small drift or an unexpected step can interrupt the task, even when the overall movement looks right. — 原文提取
  > Anchor 1 is a whole-body controller built around these demands. It preserves task-relevant human motion through a sparse command interface and uses explicit feedback to correct execution. — 原文提取
- Anchor 1: Precise and Stable Humanoid Control for Whole-Body Manipulation (arXiv:2611.00193 Full Paper) · Archon Robotics (Li Chen, Tianyu Li, Yu Qiao, Hongyang Li et al.) · [原站](https://arxiv.org/abs/2611.00193) · [主体档案：Archon Robotics](../entities/companies/Archon%20Robotics.md) / [主体档案：Hongyang Li](../entities/people/Hongyang%20Li.md) / [主体档案：Li Chen](../entities/people/Li%20Chen.md) · [本地原件](../../../raw/fd964804a2652f617e18cfba15e5a3ee4dc19ae222b2aacea0e3fc81f18b4135)
  材料版本 `digest-material-fd964804a2652f617e18cfba15e5a3ee4dc19ae222b2aacea0e3fc81f18b4135@1`；获取方式 `http_full_text`。
  > --- PAGE 1 --- Anchor 1: Precise and Stable Humanoid Control for Whole-Body Manipulation Archon Robotics\* \* For detailed authorship, see Contributions section. — 原文提取
  > tr  ¯R𝑏(𝑡) TR𝑏(𝑡)  −1 2 ! . (1) Here R𝑏 is the executed orientation after the same fixed yaw alignment and ¯R𝑏 the reference orientation; both scores use the same orientation error. — 原文提取

归属与范围：已同步归档 Archon Robotics 官方研究页（https://www.archon.tech/research/anchor1，2026-10-30 发布）及配套 32 页 arXiv 论文全文（arXiv:2611.00193，105,376 字符）；穿透核实真机部署硬件为 Unitree G1、50 Hz 控制频率、1,081.37 小时训练语料构成、李弘扬/陈立/李天羽/乔宇及 Modi Shi 等核心署名，以及 3.2 节单本体、无接触力建模与自主 Pick Up Slippers 45% 成功率边界。

来源缺口：

- `unavailable`：Anchor 1 模型权重、部署代码、PICO 遥操作配置及排行榜尚未公开发布（官方页面标注预期 2026 年底发布模型与代码、2027 年初举办挑战赛），第三方暂无法离线复现。
- `pending_verification`：arXiv:2611.00193 展示的 Unitree G1 实机跟踪误差、遥操作采集效率（43/62 条/小时）及 VLA 下游任务表现均为官方单机实测口径，尚未经过跨人形本体迁移与独立第三方真机评测；同时论文明确指出稀疏运动学目标未显式建模物体几何与接触力，且仿真存在 MuJoCo 与 Isaac Sim 跨引擎差异。

[返回赛道总览](../赛道总览.md#digest-cb3892fbac439534) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
