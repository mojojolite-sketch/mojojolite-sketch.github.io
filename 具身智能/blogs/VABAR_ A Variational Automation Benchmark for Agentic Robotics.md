---
title: "VABAR: A Variational Automation Benchmark for Agentic Robotics"
type: blog_digest
sector: "具身智能"
source: "UC Berkeley · Siemens · NVIDIA (arXiv:2611.06881)"
published_at: "2026-11-04"
raw_sha256: "00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5"
material_version: "digest-material-00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5@1"
origin_url: "https://arxiv.org/abs/2611.06881"
trigger_source: "arXiv (UC Berkeley / Siemens / NVIDIA)"
trigger_url: "https://arxiv.org/abs/2611.06881"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.9177
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "VABAR 变体自动化工业评测基准", "entity": "UC Berkeley", "mechanism": "基于 Newton 物理引擎（扩展 BDDL 支持刚柔耦合）与 Isaac Lab-Arena（L40 GPU 集群），以 55+ 标准化资产和 33 项 MORSL 技能覆盖 6 类工业/医疗/布线双难度任务并记录物理接触历史。", "metric_or_tradeoff": "GaP 超越通用编码代理（11/12 条件占优，Gear Meshing L1 达 70.0% 对比 0.0%），但自动建图仍全面落后人工参考解且全为纯仿真未测真机。", "source_url": "https://arxiv.org/abs/2611.06881"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "VABAR 物理接触诊断与执行验证流水线", "entity": "UC Berkeley", "mechanism": "按观测估计、程序规划、物理接触历史 Ct 与验证事件 et+1 四段解耦记录特权仿真状态，定位阻塞卡死等物理归因（如注射器跨越箱盖平面）。", "metric_or_tradeoff": "精准区分感知、抓取与运动规划三类失败源（USB-C L2 失败 96.0% 源于运动对齐），依赖特权仿真状态而在真机侧缺失同等接触可观测性。", "source_url": "https://arxiv.org/abs/2611.06881"}]
---

<a id="digest-00e65d014334737c"></a>
# VABAR: A Variational Automation Benchmark for Agentic Robotics

2026-11-04 · UC Berkeley · Siemens · NVIDIA (arXiv:2611.06881) · 有来源缺口

[本地原件归档](../../../raw/00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5) · 固定材料版本 `digest-material-00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5@1` · [一手原站](https://arxiv.org/abs/2611.06881)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：VABAR（Variational Automation Benchmark for Agentic Robotics，arXiv:2611.06881v1）是面向「变体自动化（Variational Automation, VA）」场景的开源仿真操作评测基准，定位介于高度固化但缺乏泛化的传统固定自动化与自由开放式通用具身策略之间——要求机器人在工作单元、传感器与基础构型固定前提下，依靠 LLM/VLM 编码智能体调用可复用技能库与物理接触诊断流水线，持续完成对象几何形状、位姿及排布存在有界结构化变化（SE(3) 分布采样）的工业、医疗与基础设施操作任务。
- 背景与归属（口径与利益披露）：论文于 2026-11-04 提交至 arXiv（cs.RO），由 UC Berkeley（Shuangyu Xie、Kaiyuan Chen、Uksang Yoo、Xinyue Zhu、Meadow Shen、Jaimyn Drake、Ken Goldberg）、Siemens（Eugen Solowjow）及 NVIDIA（Lionel Gulich、Alexander Millane、Rafael Cathomen、Tuur Stuyck、Sangeeta Subramanian、Yichao Pan、Bruce McGowan、Michael Benedict、Linxi Fan、Yuke Zhu、Spencer Huang）共 19 位作者联合发布，配套项目主页与代码仓库（BerkeleyAutomation/VABAR、RoboSimStudio、open-robot-skills）。口径与利益披露方面，NVIDIA 研发与产品团队深度参与基准构建，底层同时绑定 NVIDIA Newton 物理引擎、NVIDIA Isaac Lab-Arena（ILA）及 NVIDIA L40 GPU 集群，Siemens 则对应工业制造与产线落地场景需求，存在明确的仿真生态推广与基准对齐激励。
- 核心实证与边界：在 6 类任务 × 2 个难度等级 × 每组 N=30 独立随机种子的 Newton 与 Isaac Lab-Arena 仿真评测中，接入 33 项 MORSL 可复用技能的自主编码基线 Graph-as-Policy（GaP，底层同为 Claude Opus 5）在 12 项条件中的 11 项超越无机器人支架的通用编码代理 Claude Code（例如 Gear Meshing Level 1 取得 70.0% 对 0.0%、Level 2 取得 60.0% 对 0.0%），但全部 12 项条件仍均显著落后于人工编写计算图 GaP（Human w/ Newton，如 Syringe Packing Level 2 12.1% 对 63.0%、Cable Insertion Level 1 36.7% 对 86.7%）；实证边界在于当前全部结果均源于纯 GPU 仿真环境，尚未披露 Franka 与双臂 YAM 真机迁移成功率、实机力触闭环节拍、连续运行 MTBF 及端到端 VLA/WAM 策略同台对照数据。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Overview. Inspired by industrial applications, VABAR includes six manipulatio…](assets/auto_pdf_00e65d01_fig1.webp)
![原论文 p.4 · Fig. 2: Overview of the VABAR evaluation framework. Left: Tasks are specified by init…](assets/auto_pdf_00e65d01_fig2.webp)
![原论文 p.6 · Fig. 4: VABAR skill library. The 33 skills span perception, grasping, motion planning…](assets/auto_pdf_00e65d01_fig4.webp)
![原论文 p.7 · Fig. 5: Example: Agent inspects Newton physics model to diagnose and fix failure due…](assets/auto_pdf_00e65d01_fig5.webp)
<!-- primary-visual-gallery:end -->

---

### 一、变体自动化（VA）形式化框架与 7 项基准设计准则

1. 变体自动化六元组与 5 项变体生成约束：
   VABAR 将每类 VA 任务形式化定义为六元组 T = (E, R, A, O, p_O, S)，分别刻画环境坐标系 E、机器人与夹爪规格 R、含物理属性与碰撞网格的合法初始资产库 A（全库超 55 件标准化资产，覆盖工业工具、机械齿轮、医疗器械、固定夹具、USB-C 连接器与柔性线缆）、合法物体构型空间 O、构型采样分布 p_O 及可度量成功判定 S。每个任务实例由物体及工装在 SE(3) 空间中的初始位姿组成，且严格遵循 5 项生成原则（区别于无约束随机域随机化）：任务不变性（Task Invariance）、物理可行性（Physical Feasibility，避免穿模与悬空）、机器人可达性（Robot Feasibility，限定于单臂 Franka 或双臂 YAM 有效工作空间）、受控难度分级（Controlled Difficulty）与技能可保留性（Skill Preservation）。
2. 针对传统操作基准饱和问题的 7 项设计准则：
   针对 LIBERO（及衍生 LIBERO-Plus / LIBERO-PRO / LIBERO-X）、ManiSkill 与 SimplerEnv 等现有套件侧重桌面抓取放置且逐步被端到端策略刷至饱和的局限，VABAR 提出智能体机器人基准的 7 项准则：对智能体架构中立且提供文档化感知/规划/控制接口（Relevance to Agentic Robotics）、贴近真实工位节拍与人工干预需求（Application Relevance）、资产与指标全开源（Accessibility and Clarity）、按轴向分级控变（Controlled Diversity）、固定随机种子复现（Repeatability）、支持批量敏感性消融的计算效率（Computational Efficiency），以及通过版本化扩展对抗基准饱和的耐久性（Durability）。
3. 四段式诊断执行流与特权物理接触记录：
   VABAR 将失败归因拆解为四步可观测映射：观测与状态估计（o_t → s_hat_t，识别感知/位姿估计失误）、决策与动作规划（s_hat_t → a_t，识别代码生成、参数化与技能选择失误）、物理交互结果（a_t → (s_{t+1}, C_t)，记录仅仿真器特权可见的真实物理状态 s_t 与物理接触历史 C_t）以及任务验证与恢复触发（(s_{t+1}, C_t) → e_{t+1}）。论文以 Syringe Packing 失败回合 t01（7/8 支投入）与 t29（6/8 支投入）为例说明：终态验证均报 blocked，单看物体位姿难以分辨原因，而 Newton 内部几何与接触历史 C_t 直接暴露出注射器横跨盒盖开孔平面的卡阻几何构型（先前已置入的注射器改变了后续插放遇到的局部接触边界）。

---

### 二、六类任务架构、33 项 MORSL 技能库与 Newton / ILA 定量基线

1. 双物理引擎实现与 33 项技能组合：
   VABAR 同时提供基于 NVIDIA Newton（借助 RoboSimStudio 扩展 BDDL 行为域定义语言以统一描述刚体与柔性体）与 NVIDIA Isaac Lab-Arena（ILA，运行于 NVIDIA L40 GPU 集群支持并行评测）的双实现版本，两套后端在贴图、光照、资产细节及机器人配置上存在工程实现差异。技能层面在已有 MORSL（Modular Open Robot Skill Library）8 项保留基础技能之上新增 25 项功能特征操作、约束放置、线缆三维中心线追踪（ordered 3D centerlines）与执行核验技能包，合计构成 33 项跨任务复用技能，底层通用组件（如末端位姿读取与 SAM3 分割）覆盖全部 6 类任务。
2. 六类任务难度梯度、基线成功率与失败源分布（N=30 独立实例/条件）：
   评测对象涵盖 (a-i) 人工编制计算图 GaP（Human w/ Newton）、(a-ii) 人工计算图 GaP（Human w/ ILA）、(b) 通用编码代理 Claude Code（底层调用 Claude Opus 5，无机器人专用支架或 MORSL 技能库），以及 (c) 自主生成计算图 GaP w/ Newton（调用同一底层语言模型驱动 MORSL）。

| 任务类别（本体与场景） | 难度梯度定义（Table I） | GaP Human-Newton 成功率 / 中位周期 | GaP Human-ILA 成功率 / 中位周期 | Claude Code (Opus 5) 成功率 / 周期 | 自主 GaP-Newton 成功率 / 周期 | 自主 GaP 失败归因占比（感知 / 抓取 / 运动，Table III） |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| 1. Tool Sorting（工具分拣，Franka） | L1 单件无干扰物；L2 杂乱堆叠 | L1: 47.1% (421.6 s)<br/>L2: 33.7% (913.8 s) | L1: 20.0% (555.0 s)<br/>L2: – | L1: 0.0% (N/A)<br/>L2: 0.0% (N/A) | L1: 26.7% (134.2 s)<br/>L2: 13.3% (232.3 s) | L1: 37.8% / 51.4% / 10.8%<br/>L2: 56.4% / 28.7% / 14.9% |
| 2. Tool Hanging（工具挂架，Franka） | L1 单工具已知挂钩位姿；L2 多工具多挂具随机位姿 | L1: 86.7% (86.1 s)<br/>L2: 81.7% (158.4 s) | L1: 67.5% (98.3 s)<br/>L2: 50.0% (138.3 s) | L1: 16.7% (96.2 s)<br/>L2: 10.0% (190.8 s) | L1: 33.3% (81.5 s)<br/>L2: 10.0% (270.9 s) | L1: 0.0% / 0.0% / 100.0%<br/>L2: 21.4% / 28.6% / 50.0% |
| 3. Gear Meshing（齿轮啮合，Franka） | L1 装配 2 枚齿轮；L2 装配 3 枚齿轮并按键激活 | L1: 100.0% (165.9 s)<br/>L2: 90.0% (235.5 s) | L1: 87.5% (198.9 s)<br/>L2: 80.0% (381.3 s) | L1: 0.0% (N/A)<br/>L2: 0.0% (N/A) | L1: 70.0% (156.6 s)<br/>L2: 60.0% (284.1 s) | L1: N/A<br/>L2: 7.1% / 21.4% / 71.4% |
| 4. Syringe Packing（注射器装箱，Franka） | L1 独立目标；L2 含干扰物与多盒型杂乱场景 | L1: 87.0% (228.8 s)<br/>L2: 63.0% (472.3 s) | L1: 52.5% (939.0 s)<br/>L2: 40.0% (1810.0 s) | L1: 0.0% (N/A)<br/>L2: 0.0% (N/A) | L1: 33.3% (371.1 s)<br/>L2: 12.1% (652.2 s) | L1: 0.0% / 0.0% / 100.0%<br/>L2: 57.9% / 0.0% / 42.1% |
| 5. Cable Insertion（USB-C 插拔，YAM） | L1 固定可见端口小偏差；L2 随机端口位姿中度偏差 | L1: 86.7% (78.8 s)<br/>L2: 30.0% (74.2 s) | L1: 97.5% (104.9 s)<br/>L2: 17.5% (118.8 s) | L1: 0.0% (N/A)<br/>L2: 0.0% (N/A) | L1: 36.7% (79.0 s)<br/>L2: 23.3% (80.5 s) | L1: 50.0% / 0.0% / 50.0%<br/>L2: 0.0% / 4.0% / 96.0% |
| 6. Cable Routing（柔性布线，双臂 YAM） | L1 2–3 宽距导柱短路径；L2 4–6 导柱多转弯与松弛变化 | L1: 46.7% (116.0 s)<br/>L2: 46.7% (189.8 s) | L1: 50.0% (145.9 s)<br/>L2: 5.0% (151.5 s) | L1: 3.3% (120.7 s)<br/>L2: 0.0% (N/A) | L1: 36.7% (50.8 s)<br/>L2: 13.3% (120.3 s) | L1: 27.3% / 45.5% / 27.3%<br/>L2: 5.3% / 31.6% / 63.2% |

---

### 三、原位核查与赛道定位判断（本工作台核查与推断）

1. 本工作台核查：Table II 实测数据直接暴露三道工业部署断层。第一，通用大模型编码代理若缺少领域支架与物理技能原语（Claude Code 对比 GaP-Newton，同用 Claude Opus 5），在 12 项条件中有 10 项成功率为 0.0%，仅在单件抓取挂置与极简布线拿少量分值；第二，自主建图的 GaP-Newton 虽然共享与人类参考图完全一致的感知、技能与执行底层，但在全部 12 项条件中均落后于 GaP（Human w/ Newton），且 L1 到 L2 降幅陡峭（Syringe Packing 33.3% 降至 12.1%、Tool Hanging 33.3% 降至 10.0%、Cable Routing 36.7% 降至 13.3%），表明当前代理在「根据实时几何变化选技能、定参数与编排容错分支」环节仍高度脆弱；第三，跨后端可移植性同样未达标——同一份人工计算图从 Newton 切换至 Isaac Lab-Arena 后，仅因纹理、光照与资产接口差异，Cable Insertion L2 即由 30.0% 跌至 17.5%、Cable Routing L2 由 46.7% 跌至 5.0%。
2. 本工作台推断：对照本赛道核心判断 T3（流程代码护栏 × 神经物理原语与独立验证）与 T1（真机高频力触控制边界），VABAR 恰恰在定量层面为「纯程序化技能库的天花板位置」划出了清晰刻度。观察 Table III 失败归因可见：一旦进入紧公差接触或柔性体交互（Gear Meshing L2 运动失败占比 71.4%、Cable Insertion L2 运动失败占比 96.0%、Cable Routing L2 运动失败占比 63.2%），即便是人类专家编写的 MORSL 技能计算图，在 USB-C L2 与柔性布线上的成功率也分别止步于 30.0% 与 46.7%。其物理根因在于，程序化计算图只负责在仿真特权状态与视觉分段上管好确定性流程与异常隔离（类似 Code-as-Policies、CaP-X、ENPIRE 与 ASPIRE 的职责象限），一旦进入毫米级对准插孔或柔性线缆张力拉扯，缺乏底层毫秒级力触觉闭环或端侧神经连续接触原语的纯视觉技能注定卡死在运动规划与接触阶段。同时，VABAR 依赖仿真器特权物理接触 C_t 诊断失败，而在真实工业产线上无法直接读取碰撞网格与真值位姿，后续验证价值取决于独立传感器/视触觉 Verifier 能否替代特权仿真反馈。

---

### 四、横向对比：VABAR 与主流机器人操作基准定位差异

| 评测基准 | 发布主体 / 底座 | 核心评测对象与代表任务 | 变体组织方式与技能抽象 | 相对 VABAR 的长板与短板（本工作台归纳） |
| :--- | :--- | :--- | :--- | :--- |
| VABAR (arXiv:2611.06881) | UC Berkeley + Siemens + NVIDIA (Newton / ILA) | Agentic Robotics（编码代理 + 计算图 + 混合策略）；6 类工业/医疗/线缆操作 | 显式 6 元组 + 5 项可行性原则；附 33 项 MORSL 技能库与特权物理接触诊断 | 长板：紧贴真实变体自动化节拍、开源技能库与接触级归因；短板：当前全为纯仿真（未验证真机迁移）且未测试端到端 VLA/WAM |
| LIBERO / LIBERO-Plus / X | UT Austin 等社区套件 | 语言条件长程操作与终身学习（多为桌面家居拾放） | 侧重场景纹理、视角与指令扰动 | 长板：VLA/IL 社区对照基线极丰富；短板：偏家居低接触任务且逐渐趋于饱和 |
| RoboDojo / ManiSkill / SimplerEnv | 社区与高校多平台 | 通用策略仿真实测对齐或规模化并行操作技能 | 随机化场景配置与大规模遥操作回放轨迹 | 长板：涵盖部分真机评测对齐与大规模 IL 数据；短板：缺少面向代理程序生成与技能参数复用的标准化诊断流 |
| DexBench (NVIDIA + RLWRLD) | NVIDIA / RLWRLD | 4 类工业场景 15 项灵巧多指手任务 | 面向端侧 WAM / 灵巧操作策略 | 长板：切入多指手灵巧接触（[GR00T 2 导读](GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md)）；短板：偏向模型策略而非编码智能体程序修复闭环 |

### 核心观点

- ==观点==：UC Berkeley、Siemens 与 NVIDIA 联合发布的 VABAR 用一组干净的对照实验证明：工业变体自动化的瓶颈已分叉为两层——没有领域支架和技能原语的纯通用编码代理在工业装配几乎全面归零（10/12 条件 0.0%），但即便配齐 33 项开源技能并接入 Newton 多物理场仿真，自主建图代理与人类参考图之间仍隔着一倍以上的落差（如 Syringe Packing L2 12.1% 对 63.0%），且紧公差插拔与柔性布线失败有 63%–96% 卡在接触运动执行段；这印证了工业落地无法单靠上层代理写代码通关，必须沿「代码/计算图管流程编排 + 端侧力触/神经原语接管连续接触 + 独立物理 Verifier 兜底」的混合架构收敛。

---

## 原文摘录与一手信源存证

> For robots to operate reliably in commercial and industrial applications, they must persistently perform specific tasks with known variations in object shape and pose. We call this Variational Automation (VA) to differentiate these settings from fixed automation.
> — 原文摘录，文字段落 1；证据 `digest-material-00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5-excerpt-1@2`

> We introduce the Variational Automation Benchmark for Agentic Robotics (VABAR), an open, easily replicable, simulation-based manipulation benchmark to systematically evaluating agentic robotics systems.
> — 原文摘录，文字段落 2；证据 `digest-material-00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5-excerpt-2@2`

> Built fully on open-source tools, VABAR features detailed implementations using the Newton physics engine, standardized task variations, difficulty tiers, success metrics, and a library of 33 generalizable skills with human-authored programmatic reference solutions.
> — 原文摘录，文字段落 3；证据 `digest-material-00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5-excerpt-3@2`

一手材料：

- VABAR: A Variational Automation Benchmark for Agentic Robotics (arXiv:2611.06881v1 Full Text) · UC Berkeley AUTOLab · Siemens · NVIDIA · [原站](https://arxiv.org/abs/2611.06881) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) / [主体档案：Siemens](../entities/companies/Siemens.md) / [主体档案：UC Berkeley Automation](../entities/labs/UC%20Berkeley%20Automation.md) · [本地原件](../../../raw/1c81f9b4eafcdde4e0df08aa3d5ba6c4fa556ba8d34b72e97f0e0aacf1482bc4)
  材料版本 `digest-material-1c81f9b4eafcdde4e0df08aa3d5ba6c4fa556ba8d34b72e97f0e0aacf1482bc4@1`；获取方式 `arxiv_html_full_text`。
  > For robots to operate reliably in commercial and industrial applications, they must persistently perform specific tasks with known variations in object shape and pose. — 原文提取
  > (VA) to differentiate these settings from fixed automation. — 原文提取
- VABAR Project Website & Open-Source Benchmark Portal (BerkeleyAutomation/VABAR) · UC Berkeley AUTOLab · [原站](https://berkeleyautomation.github.io/vabar-website/) · [主体档案：BerkeleyAutomation](../entities/labs/BerkeleyAutomation.md) · [本地原件](../../../raw/5cd93aa3e29327d7492c1ce38f4391216afcd8cc385be4f3e67c618f29c17110)
  材料版本 `digest-material-5cd93aa3e29327d7492c1ce38f4391216afcd8cc385be4f3e67c618f29c17110@1`；获取方式 `http_full_text`。
  > is a class of tasks where a robot persistently performs varying instances of a specific task, with known variation in object shape and pose: sorting tools into bins, hanging them on a pegboard, routing cables in a data centre. — 原文提取
  > instances with the same motions, as in spot welding or spray painting. Reliable and fast, but with no adaptivity. — 原文提取

归属与范围：已抓取并归档 arXiv:2611.06881v1 HTML 全文及 UC Berkeley 官方 VABAR 项目页与 GitHub 仓库元数据，完整核验 VA 形式化六元组、33 项 MORSL 技能库、Newton/ILA 双后端及 Table I–III 全部 12 项条件量化结果；论文纯仿真未含真机迁移与端到端 VLA 对照实验，已登记 not\_disclosed 缺口。

来源缺口：

- `not_disclosed`：VABAR（arXiv:2611.06881v1）全部定量基线结果均来自 Newton 与 Isaac Lab-Arena（ILA）仿真环境（N=30/条件），论文未披露 6 类任务在 Franka 与双臂 YAM 实体真机上的迁移成功率、真机力触闭环节拍与长程 MTBF，亦未对纯端到端 VLA/WAM 策略进行同台对比测试。 [线索](https://arxiv.org/abs/2611.06881)

[返回赛道总览](../赛道总览.md#digest-00e65d014334737c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
