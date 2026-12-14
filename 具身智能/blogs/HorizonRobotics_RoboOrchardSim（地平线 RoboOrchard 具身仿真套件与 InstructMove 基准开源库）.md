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


<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 2: Overview of the InstructMove benchmark instantiation pipeline. The benchmar…](assets/auto_pdf_d9486a9f_fig2.webp)
![原论文 p.8 · Figure 3: Qualitative examples in simulated and real evaluation cases.](assets/auto_pdf_d9486a9f_fig3.webp)
<!-- primary-visual-gallery:end -->

## 观点

- 观点：Horizon Robotics 开源的 RoboOrchardSim 以 多候选干扰与分阶段指标暴露 VLA 视觉捷径，将语言理解与底层抓取控制解耦评测。
- 定义：基于 Isaac Sim 5.1.0 与 Isaac Lab 的具身操作仿真底座，承载 InstructMove 评测基准与 MCAP 轨迹合成管线。
- 背景与归属：地平线机器人实验室开源发布，场景与利益指向其 RoboOrchard 与 HoloBrain 生态推广。

## 技术栈与仓库工程架构

HorizonRobotics/RoboOrchardSim（GitHub Repository，Apache-2.0 协议，主要 Language 为 Python）是 Horizon Robotics 旗下 RoboOrchard 全栈具身基础设施的仿真侧模块。截至 2026-10-22 的本次 Update，仓库处于早期开源推进期（21 Stars），同时支撑地平线开发者社区的指令跟随操作竞赛与 robo_orchard_server 评测服务。

- 运行时依赖：本地环境要求 Python 3.11、适配 Isaac Sim 5.1.0 的 NVIDIA 驱动、Isaac Lab、robo_orchard_core 与单独编译的 cuRobo v0.7.6（需 CUDA 工具链、C++ 编译器与 Git LFS）；官方推荐直接使用预装 PyTorch、CUDA、Isaac Sim 与 cuRobo 的 Docker 镜像以降低部署摩擦。
- 资产管理与数据流：仿真资产托管于 Hugging Face 数据集 HorizonRobotics/robo_orchard_sim_assets（instructmove_v2 分支），运行时通过 ASSETS_DIR 与 NV_ASSET_ROOT_DIR（适配 NVIDIA Isaac 4.1 资产目录结构）挂载。
- 脚本化工作流：提供面向无头运行与脚本化评测的启动器，支持通过 --task（如 place_a2b）与自定义 YAML 覆写场景配置；data_synthesis_example.py 可按指定种子与数据划分（--splits）自动执行原子动作规划，并将配置与轨迹直接输出为 MCAP 格式录包。

## InstructMove 评测基准与资产管线

RoboOrchardSim 落地了地平线团队于 2026-08-24 在 arXiv（2608.22990）发布的 InstructMove 基准。该基准围绕 Text-Indispensable（文本不可缺失） 原则设计：每个场景中均布置多个视觉合理且物理可抓的候选物体或放置目标，使语言指令成为唯一消歧依据。

- 资产筛选闭环：地平线联合无问智科，基于自研 3D 世界生成引擎 EmbodiedGen 构建了 3,253 个候选 3D 资产（覆盖 7 个生活领域、18 个大类、106 个候选类别），经大模型语义交叉验证、物理尺度与碰撞体稳定性检测及人工复核后，最终保留 1,757 个精选资产（103 个细粒度类别）。
- 四类互补任务：类别辨认（Pick Category，1 目标配 5 个跨类干扰物，区分 seen、unseen-category 与 unseen-instance 划分）、属性区分（Pick Attribute，1 目标配 2 个同类异属性干扰物，覆盖颜色、尺寸、形状与材质）、空间关系理解（Pick Spatial，左右、前后与远近参照物定位）以及组合式抓取放置（place_a2b）。
- 分阶段诊断指标：抓取任务按 Reach 与 Lift 等权重计分，抓放任务拆分 ReachPick、LiftPick、ReachPlace 与 Place 四个阶段；接近干扰物指向语言落地失败，精准接近目标却未能提起或放置则指向底层控制缺陷。

## 主流策略评测与真机迁移实证

论文在 RoboOrchardSim 中对四款代表性 VLA 策略进行了统一训练评测（类别与属性任务在双臂 PiperX 上运行，空间与组合任务在单臂 Franka 上运行，各任务 100 条训练轨迹与 100 条留出测试轨迹）：

| 策略模型 | Pick Category Seen (PiperX) | Pick Attribute (PiperX) | Pick Spatial (Franka) | Place A2B (Franka) |
| --- | --- | --- | --- | --- |
| pi0 | 0.34 / 0.04 (0.19) | 0.44 / 0.05 (0.24) | 0.36 / 0.02 (0.19) | 0.64 / 0.07 / 0.05 / 0.03 (0.19) |
| pi0.5 | 0.82 / 0.57 (0.69) | 0.81 / 0.62 (0.71) | 0.46 / 0.15 (0.30) | 0.88 / 0.48 / 0.37 / 0.36 (0.52) |
| GR00T N1.7 | 0.76 / 0.17 (0.47) | 0.76 / 0.07 (0.41) | 0.50 / 0.01 (0.25) | 0.60 / 0.06 / 0.05 / 0.05 (0.19) |
| Motus | 0.41 / 0.10 (0.26) | 0.69 / 0.17 (0.43) | 0.51 / 0.02 (0.26) | 0.57 / 0.02 / 0.02 / 0.01 (0.16) |

- 定位与执行的剪刀差：GR00T N1.7 在类别任务中 Reach 达 0.76，但 Lift 仅为 0.17，说明高层语义定位与稳定抓取控制之间存在显著断层；所有模型在空间关系任务上均偏低，最高的 pi0.5 综合得分仅为 0.30。
- 反事实指令暴露抓取惯性：在空指令或目标不存在的反事实条件下，现有策略仍高频发起抓取动作，反映出模型已具备一定程度「抓什么」的语言调制能力，但尚未掌握「何时不该抓」的语言门控约束。
- Sim-to-Real 增量验证：在双臂 PiperX 与 pi0.5 的真机实验中，在 200 条真实轨迹基础上叠加 2,000 条 RoboOrchardSim 合成轨迹，真实环境目标 Reach 从 19/50 提升至 34/50，Lift 从 11/50 提升至 18/50。

## 生态位与工程边界

- 本工作台核查：RoboOrchardSim 与地平线此前开源的 RoboOrchardCore、RoboOrchardLab、EmbodiedGen 及 HoloBrain-0 / HoloBrain-0.5 形成闭环，补齐了 RoboOrchard 体系中从 3D 资产生成、物理仿真数据合成到策略评测的中间层。
- 本工作台推断：当前仓库（21 Stars）尚处社区冷启动阶段，且本地部署对 Isaac Sim 5.1.0 与 cuRobo v0.7.6 版本绑定较紧，限制了轻量级研究团队的即插即用体验；同时，现阶段 InstructMove 任务仍集中于桌面刚体抓取与放置，铰接物体操作、柔性体形变与长程多步任务尚未覆盖，后续扩展进度值得持续跟踪。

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
