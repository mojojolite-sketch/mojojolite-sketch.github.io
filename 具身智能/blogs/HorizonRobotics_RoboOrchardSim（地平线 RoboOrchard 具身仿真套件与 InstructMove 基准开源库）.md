---
title: "HorizonRobotics/RoboOrchardSim（地平线 RoboOrchard 具身仿真套件与 InstructMove 基准开源库）"
type: blog_digest
sector: "具身智能"
source: "Horizon Robotics"
published_at: "2026-10-22"
raw_sha256: "d9486a9f6448ef83a779604d6c9157162cb6316d81b1fdd60fb201bc72a47f71"
material_version: "digest-material-d9486a9f6448ef83a779604d6c9157162cb6316d81b1fdd60fb201bc72a47f71@1"
origin_url: "https://github.com/HorizonRobotics/RoboOrchardSim"
trigger_source: "Horizon Robotics"
trigger_url: "https://github.com/HorizonRobotics/RoboOrchardSim"
trigger_title: "HorizonRobotics/RoboOrchardSim — GitHub Repository Update"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.8366
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "RoboOrchardSim / InstructMove", "entity": "Horizon Robotics", "mechanism": "在 Isaac Sim 5.1.0 与 Isaac Lab 上引入多候选语义干扰物与反事实空指令测试，以分阶段指标拆解语言落地与抓取控制失败来源", "metric_or_tradeoff": "4类任务评测 pi0/pi0.5/GR00T N1.7/Motus；pi0.5 类别 Reach/Lift 为 0.82/0.57，GR00T N1.7 为 0.76/0.17", "source_url": "https://github.com/HorizonRobotics/RoboOrchardSim"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "RoboOrchardSim Data Synthesis", "entity": "Horizon Robotics", "mechanism": "基于 EmbodiedGen 筛选 1,757 个物理可操作 3D 资产，结合约束布局生成与 cuRobo v0.7.6 运动规划自动合成 MCAP 专家轨迹", "metric_or_tradeoff": "双臂 PiperX 真机测试中，200 条真实轨迹叠加 2,000 条仿真轨迹后 Reach 从 19/50 升至 34/50，Lift 从 11/50 升至 18/50", "source_url": "https://arxiv.org/abs/2608.22990"}]
---

<a id="digest-d9486a9f6448ef83"></a>
# HorizonRobotics/RoboOrchardSim（地平线 RoboOrchard 具身仿真套件与 InstructMove 基准开源库）

2026-10-22 · Horizon Robotics · 有来源缺口

[本地原件归档](../../../raw/d9486a9f6448ef83a779604d6c9157162cb6316d81b1fdd60fb201bc72a47f71) · 固定材料版本 `digest-material-d9486a9f6448ef83a779604d6c9157162cb6316d81b1fdd60fb201bc72a47f71@1` · [一手原站](https://github.com/HorizonRobotics/RoboOrchardSim)

## 观点

- 观点：地平线开源 RoboOrchardSim 与 InstructMove（arXiv:2608.22990），以强干扰场景迫使语言成为唯一消歧依据，==暴露主流 VLA 定位与抓取执行存在严重剪刀差（GR00T N1.7 接近 0.76 但提起仅 0.17），且空指令下仍以 0.99–1.00 比例盲目抓取==。
- 定义：基于 Isaac Sim 5.1.0、Isaac Lab 与 cuRobo v0.7.6 的 Apache-2.0 具身仿真套件，内置 InstructMove 基准与 MCAP 轨迹管线。
- 背景与归属：地平线机器人实验室联合无问智科推出（2026-08 论文、2026-10 开源），服务于 RoboOrchard 与 HoloBrain 生态。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 2: Overview of the InstructMove benchmark instantiation pipeline. The benchmar…](assets/auto_pdf_d9486a9f_fig2.webp)
![原论文 p.8 · Figure 3: Qualitative examples in simulated and real evaluation cases.](assets/auto_pdf_d9486a9f_fig3.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

传统桌面操作基准往往在画面中只放一个视觉显著或唯一可抓的目标物，导致 VLA 策略根本不需要真正理解语言指令，仅靠视觉捷径即可刷出高分。RoboOrchardSim 落地的 InstructMove 基准提出「Text-Indispensable（文本不可缺失）」准则：每个场景强制摆放多个视觉合理且物理可抓的候选物体，令自然语言指令成为区分目标的唯一依据。

这套仿真与评测基座由三层工程组件拼合：
- 运行时与录包栈：基于 Python 3.11、Isaac Sim 5.1.0、Isaac Lab、`robo_orchard_core` 与 CUDA 编译的 GPU 运动规划库 `cuRobo v0.7.6`（推荐 Docker 预装镜像以规避驱动/编译摩擦）；支持无头脚本与 YAML 覆写（如 `--task place_a2b`），经 `data_synthesis_example.py` 自动规划原子动作并导出为机器人行业标准多模态容器格式 MCAP。
- EmbodiedGen 资产漏斗：联合无问智科用自研 3D 生成引擎 EmbodiedGen 造出 3,253 个候选资产（7 大生活域、18 大类、106 候选类），经大模型语义交叉验证、物理尺度与碰撞体稳定性检测及人工复核后沉淀 1,757 件精选资产（103 细粒度类），托管于 Hugging Face `HorizonRobotics/robo_orchard_sim_assets`（`instructmove_v2` 分支，挂接 `ASSETS_DIR` 与 `NV_ASSET_ROOT_DIR`）。
- 四维任务与分阶段诊断：拆分为类别辨认（Pick Category，1 目标配 5 跨类干扰物，分 seen / unseen-category / unseen-instance）、属性区分（Pick Attribute，1 目标配 2 同类异属性干扰物）、空间关系（Pick Spatial，左右/前后/远近参照）与组合抓放（Place A2B）；抓取按 Reach 与 Lift 拆解、抓放按 ReachPick / LiftPick / ReachPlace / Place 四段拆解，直接把「听错指令（接近干扰物）」与「手笨没抓起（接近目标但 Lift 失败）」解耦。

## 四款 VLA 分阶段评测与 Sim-to-Real 缩放实证

统一训练评测（类别与属性在双臂 PiperX，空间与组合在单臂 Franka，每任务 100 条训练 + 100 条留出测试，括号内为综合得分）：

| 策略模型 | Pick Category Seen (PiperX) | Pick Attribute (PiperX) | Pick Spatial (Franka) | Place A2B (Franka) |
| --- | --- | --- | --- | --- |
| pi0 | 0.34 / 0.04 (0.19) | 0.44 / 0.05 (0.24) | 0.36 / 0.02 (0.19) | 0.64 / 0.07 / 0.05 / 0.03 (0.19) |
| pi0.5 | 0.82 / 0.57 (0.69) | 0.81 / 0.62 (0.71) | 0.46 / 0.15 (0.30) | 0.88 / 0.48 / 0.37 / 0.36 (0.52) |
| GR00T N1.7 | 0.76 / 0.17 (0.47) | 0.76 / 0.07 (0.41) | 0.50 / 0.01 (0.25) | 0.60 / 0.06 / 0.05 / 0.05 (0.19) |
| Motus | 0.41 / 0.10 (0.26) | 0.69 / 0.17 (0.43) | 0.51 / 0.02 (0.26) | 0.57 / 0.02 / 0.02 / 0.01 (0.16) |

- 定位与执行断层及空间盲区：GR00T N1.7 在类别任务 Reach 达 0.76 但 Lift 骤降至 0.17，证实「看懂目标」远不等于「抓稳目标」；全部模型在空间关系任务普遍失灵，榜首 pi0.5 综合分亦仅 0.30。
- 反事实指令暴露抓取惯性：保持场景不变，将指令改为空白、模糊或不存在物体时，pi0.5 接近任意物体的比例仍高达 0.99–1.00，强行抓起任意物体达 0.64–0.66 → ==现有策略虽能受语言调制「抓哪一个」，却缺乏「何时不该出手」的语言门控约束==。
- Sim-to-Real 互补增益：双臂 PiperX + pi0.5 在 50 次含 >=5 个相似干扰物的真机测试中，同为 200 条轨迹时纯仿真组 Reach（26/50）优于纯真机组（19/50），Lift 持平（11/50）；仿真扩至 2,000 条后 Reach/Lift 升至 28/50 与 15/50；将 2,000 条仿真与 200 条真机联合训练达最佳表现（Reach 34/50、Lift 18/50）。

## 工程边界与可复现条件

- 统计口径与社区成熟度：本工作台核查确认，反事实无有效目标实验会跑满整段评测时长，而常规任务在抓取成功后即提前终止，因此两类 Lift 比例不可直接比高低；仓库截至 2026-10-22 仅 21 Stars，属早期冷启动期，且紧耦合 Isaac Sim 5.1.0 与 cuRobo v0.7.6。
- 生态定位与任务边界：本工作台推断，RoboOrchardSim 补齐了地平线 RoboOrchardCore/Lab、EmbodiedGen 与 HoloBrain-0/0.5 之间的仿真中台，但当前仅覆盖受控桌面刚体抓放，铰接件操作、柔性体形变与长程多步任务尚未纳入。

---

## 原文摘录与一手信源存证

> GitHub 仓库更新： (Stars: 21, Language: Python)
> — 原文摘录，文字段落 1；证据 `digest-material-d9486a9f6448ef83a779604d6c9157162cb6316d81b1fdd60fb201bc72a47f71-excerpt-1@1`

一手材料：

- HorizonRobotics/RoboOrchardSim · Horizon Robotics · [原站](https://github.com/HorizonRobotics/RoboOrchardSim) · [主体档案：Horizon Robotics](../entities/companies/Horizon%20Robotics.md) · [本地原件](../../../raw/479e814a66639ab3e1dd12f09600bdbef3f1e49bb54edb4c47fe1a7669890b7e)
  材料版本 `digest-material-479e814a66639ab3e1dd12f09600bdbef3f1e49bb54edb4c47fe1a7669890b7e@1`；获取方式 `http_full_text`。
  > dataset. Adjust it if the NVIDIA assets are stored in a different directory. — 原文提取
  > Choose either the local virtual environment or Docker installation path. — 原文提取
- InstructMove: A Text-Indispensable Benchmark for Instruction-Following Manipulation · Horizon Robotics · [原站](https://arxiv.org/abs/2608.22990) · [主体档案：HorizonRobotics RobotLab](../entities/companies/HorizonRobotics%20RobotLab.md) · [本地原件](../../../raw/f3cdf68887a33e51544fc1aa8d4d851dc7078e662372c8a794fc584496aa57d3)
  材料版本 `digest-material-f3cdf68887a33e51544fc1aa8d4d851dc7078e662372c8a794fc584496aa57d3@1`；获取方式 `http_full_text`。
  > Abstract:Vision-language-action (VLA) models have made general-purpose robot manipulation increasingly plausible by conditioning robot actions on natural-language instructions. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- 开发者说｜机器人真的听懂指令了吗？InstructMove 让语言成为动作选择的必要条件 · Horizon Robotics · [原站](https://www.horizon.auto/news/technology/480) · [主体档案：Horizon Robotics](../entities/companies/Horizon%20Robotics.md) · [本地原件](../../../raw/d16f193641d8f50a67a3a409c3a835fab945204f8eff0deb001fc1dda6e3ad2a)
  材料版本 `digest-material-d16f193641d8f50a67a3a409c3a835fab945204f8eff0deb001fc1dda6e3ad2a@1`；获取方式 `http_full_text`。
  > 机器人成功完成动作，就意味着它听懂了指令吗？在一些测试场景中，场景里只有一个明显目标，机器人即使不理解指令，也可能仅凭“视觉捷径”完成任务。但在真实生活中，面对多个合理候选目标，机器人必须根据指令判断“操作谁、如何操作”。 — 原文提取
  > InstructMove正是围绕这一问题展开：让机器人必须结合指令，才能完成任务。为此，我们提出机器人指令理解与操作评测基准InstructMove，在同一场景中设置多个可操作候选目标，让语言成为确定正确目标的必要信息。我们进一步构建高质量资产库，以及可规模化生成训练轨迹和开展评测的仿真套件；评分体系覆盖“找对目标—正确操作—完成任务”等关键环节，帮助研究者判断问题究竟出在“没听懂”，还是“没做好”。 — 原文提取

归属与范围：已穿透核查 GitHub 上游仓库 HorizonRobotics/RoboOrchardSim、Hugging Face 资产数据集 HorizonRobotics/robo\_orchard\_sim\_assets、上游 arXiv 论文（2608.22990，2026-08-24 提交）及地平线官方技术解读（2026-09-23），确认该仓库以 Apache-2.0 协议开源，采用 Python 3.11 + Isaac Sim 5.1.0 + Isaac Lab + cuRobo v0.7.6 技术栈，承载 InstructMove 指令跟随评测基准与 MCAP 专家轨迹合成管线。

来源缺口：

- `not_disclosed`：GitHub 仓库未公开 2026-10-22 当次更新的结构化 Release Notes，亦未披露更长程铰接/柔性体任务路线图及大规模合成数据的算力成本。

[返回赛道总览](../赛道总览.md#digest-d9486a9f6448ef83) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
