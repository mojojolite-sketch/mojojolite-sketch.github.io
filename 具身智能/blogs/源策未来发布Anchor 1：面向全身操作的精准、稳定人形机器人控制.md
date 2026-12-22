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

- 观点：==源策未来（Archon Robotics）发布人形全身控制器 Anchor 1，以骨盆、双腕与双踝 5 部位稀疏参考替代传统在线关节重定==向，配合编码器与误差反馈显式解耦，将 Unitree G1 实机手腕全局误差压至 75.69 mm 并大幅拉升遥操数采良率，但脱离全局真值后的重定位成功率断崖回落至 35.5%/24.3%，且上层自主复杂取物仅 0.45、权重尚未开源。
- 定义：核查源策未来第一方研究页与 32 页论文 arXiv:2611.00193，拆解 Anchor 1 的稀疏指令接口、解耦动作词元机制及仿真与真机口径差异。
- 背景与归属：Archon Robotics 由具 UniAD 与华为 ADS 4.0 背景的李弘扬、陈立、李天羽、乔宇等领衔（含 VLA 集成成员 Modi Shi），论文于 2026 年 11 月初发布。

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

## 相对传统在线重定向的两大增量架构改动

在 Whole-Body Intelligence（WBI）技术栈里，源策未来试图把人类动作预训练沉淀为通用底层执行器（System 0），向上以离散动作词元承接 VLA 大模型，向下压低遥操采数废片率。针对传统 GMR 与 UMR 在线关节空间重定向在低矮取物或半跪姿态极易触发逆解奇异与跌倒的顽疾，Anchor 1 落地两处结构性改动：
- 5 部位稀疏刚体参考与 0.06 秒低前瞻：抛弃全关节在线逆解，仅提取骨盆、双手腕与双脚踝 5 个刚体位姿作为稀疏指令，借 T-pose 尺度校准兼容不同身高操作员（实测覆盖 165–188 cm），只需 0.06 秒前瞻（50 Hz 下 4 帧）即由 PPO 策略自主协调全身自由度。训练期采用 406,222 条精选离线配对轨迹（1,081.37 小时，含 142,342 条镜像序列），其中自采占 77.28%（835.67 小时）、AMASS/OMOMO/LAFAN 等开源集占 22.72%（245.70 小时），用来约束多余自由度不出现异常构型。
- 编码器与误差反馈显式解耦：在改造 NVIDIA GEAR Lab SONIC 的有限标量量化（FSQ）动作词元时，团队发现把实时执行误差直接喂入编码器会让同一意图在微扰下漂移为不同词元——消融版 Anchor 1* 在自主词元接口上成功率直接归零。Anchor 1 让编码器只看稀疏参考输出纯粹意图词元，把正向运动学算出的腕踝实时误差旁路直连解码器，并增设轨迹重建头方便上层 VLA 灵活调用。

## 仿真、G1 实机误差与遥操/自主集成横向对照

![源策未来发布 Anchor 1：以 5 部位稀疏参考与误差解耦…：G1 实机手腕全局误差对比](assets/auto_cb3892fb_bar.svg)

| 控制器配置 | MuJoCo 全局 SR | MuJoCo 局部 SR | G1 实机手腕全局误差 | 前瞻时间与在线重定向 |
| :--- | :--- | :--- | :--- | :--- |
| Anchor 1（本文） | 88.7%（Global）/ 35.5%（重定位） | 88.4% / 85.0% | 75.69 mm（可达子集 44.58 mm；局部 29.43 mm） | 0.06 s / 无需 |
| MimicLite v1.1 | 11.3% | 26.3% | 105.74 mm（局部 25.63 mm） | 0.08 s / 需要 |
| ScaleBFM-14 | 22.8% | 54.9% | 218.62 mm | 0.10 s / 需要 |
| SONIC v1.1 (G1) | 10.0% | 32.5% | 234.37 mm | 0.90 s / 需要 |

- 真机精度与遥操数采吞吐跃升：在 Unitree G1 72 段全身操作测试中，Anchor 1 把手腕全局跟踪误差压低至 75.69 mm，显著领先 MimicLite v1.1、ScaleBFM-14 与 SONIC-G1。依托 Chingmu、Xsens、PN-LINK 与 PICO 四类动捕及 VR 设备开展实机采数时，踢纸箱有效产出从 SONIC 的 9 条/小时（成功率 37.50%）跃升至 43 条/小时（98.03%），取拖鞋从 41 条/小时（68.33%）提至 62 条/小时（97.37%）。
- 自主 VLA 集成消融与同业定位：接入上层策略后，Anchor 1 动作词元接口在踢纸箱录得 0.90、取拖鞋录得 0.45，大幅拉开 SONIC v1.1 的 0.10 与未解耦版 Anchor 1* 的 0.00。横向比较行业路线，开源敏捷底座 SONIC 依赖 0.90 秒全关节或 0.18 秒 SMPL 前瞻且缺显式接触建模，清华与港中文 41 自由度策略 Weave 仍止步于仿真手物接触；Anchor 1 优先锚定抑制全局漂移与拉高真机遥操数采良率，在低延迟位置跟踪上建立了清晰差异化。

## 从运动学遥操向通用接触下盘的工程鸿沟

把遥操级全身控制器升级为可供上层 VLA 稳定调用的通用工业下盘，Anchor 1 仍横亘三道未破关卡：第一，低矮弯腰拾取柔性物或推拉重物高度依赖关节力矩与指尖触觉反馈，纯位置跟踪在接触密集任务上天花板明显（自主取拖鞋仅 0.45 远未及实用线）；第二，脱离全局定位真值后重定位成功率大幅滑坡，说明无外置动捕的自主导航—操作闭环仍脆弱；第三，跨不同自由度与连杆比例人形本体的零样本或少样本迁移尚未给出实测数据。

## 下盘接口标准化与产业落地节奏判断

把 Anchor 1 放进 2026 年人形机器人软件栈分层格局里看，其战略卡位非常清晰：上层 VLA 团队急需一个「不挑身高、不靠重型在线逆解、能在 50 Hz 控制环里稳住重心」的底层执行器（System 0），既用来把遥操采数有效产出从每小时个位数推高到 40–60 条，又作为离散动作词元的低方差落点。源策未来凭借团队在 UniAD 与华为 ADS 4.0 积累的量产端到端工程经验，在 Unitree G1 位置跟踪精度与低前瞻延迟上已建立鲜明优势。不过，若不能在下一代版本中补齐无动捕环境下的里程计融合重定位、显式力矩/触觉接触闭环，并尽快开源推理权重与多本体适配接口，Anchor 1 仍可能停留在单一机型的内部遥操加速工具，难以沉淀为跨整机厂的行业通用全身控制标准。

## 交叉核查与口径边界

- 官网高亮口径裂隙：本工作台核查论文 Table 2 确认，官网主打的 88.7% 成功率属于仿真 Global 模式下喂入全局根部真值的理想上限；切换至贴近真机的无全局状态重定位模式后，全局成功率骤降至 35.5%，叠加重建反馈进一步跌至 24.3%；此外，实机局部手腕误差上 MimicLite（25.63 mm）反而略优于 Anchor 1（29.43 mm）。
- 硬件与开源边界：本工作台推断，论文第 3.2 节自陈三大局限——仅在 Unitree G1 单一本体测试、缺乏物体几何与接触力建模、存在跨物理引擎落差；其能否成为行业通用 System 0 底座，最终取决于后续权重开源兑现度与力控接触能力补齐。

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
