---
title: "RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation"
type: blog_digest
sector: "具身智能"
source: "arXiv:2612.10470 · RoboCodeVerse"
published_at: "2026-12-07"
raw_sha256: "4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992"
material_version: "digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992@1"
origin_url: "https://arxiv.org/abs/2612.10470v1"
trigger_source: "Yunhao Ge"
trigger_url: "https://arxiv.org/abs/2612.10470v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
secondary_topics: ["模型与策略架构", "数据采集与数据基建"]
topic_confidence: 0.4119
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "RoboCodeVerse", "entity": "Ziyao Zeng / Yunhao Ge et al.", "mechanism": "Planner LLM 将单句产品描述展开为部件、关节与物理声明，Coding LLM 输出 Blender 几何与 URDF 运动树，MuJoCo 闭环返修并产出 19,849 个可交互关节资产", "metric_or_tradeoff": "10 至 10,000 资产使点云策略 RoboCasa 成功率从 20.5% 升至 58.1%（PartNet-Mobility 从 3.1% 升至 50.6%）；Gemini 4 Argon 单资产成本 9.49 美元", "source_url": "https://arxiv.org/html/2612.10470v1"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "RoboCodeVerse 独立物理验证器与结构守卫", "entity": "Ziyao Zeng / Yale / USC", "mechanism": "5 项 MuJoCo 测试（加载、静息碰撞、全限位驱动、重力稳态、Franka Hand 等多末端夹爪抓拉）加结构守卫防删改零件，并经 Isaac Sim 回放与缺陷注入反测", "metric_or_tradeoff": "闭环仿真使资产验证通过率从 7.5% 升至 51.0%，MuJoCo 通过任务在 Isaac Sim 复现率 95.1%；静检与视觉裁判漏检 40.9% 物理失败", "source_url": "https://arxiv.org/html/2612.10470v1"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "RoboCodeVerse + MimicGen + π0.5", "entity": "Ziyao Zeng / Yunhao Ge et al.", "mechanism": "利用程序化资产已知的关节名与任务区域自动转写为 RoboCasa fixture，经 MimicGen 适配人类示教微调 π0.5（LoRA）", "metric_or_tradeoff": "每任务生成资产从 10 扩至 100 时，56 个未见 RoboCasa 测试夹具成功率从 15.8% 升至 45.4%（未微调 0.3%），但仅单次训练运行", "source_url": "https://arxiv.org/html/2612.10470v1"}]
---

<a id="digest-4f543ac50801f8f7"></a>
# RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation

2026-12-07 · arXiv:2612.10470 · RoboCodeVerse · 有来源缺口

[本地原件归档](../../../raw/4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992) · 固定材料版本 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992@1` · [一手原站](https://arxiv.org/abs/2612.10470v1)

## 深度拆解与复核


<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. RoboCodeVerse generates sim-verified articulated assets as code, and policy…](assets/auto_pdf_4f543ac5_fig1.webp)
![原论文 p.4 · Figure 2. RoboCodeVerse writes articulated assets as code and revises them with feedb…](assets/auto_pdf_4f543ac5_fig2.webp)
![原论文 p.7 · Figure 3. Static checks miss 40.9% of the failures identified by physics simulation.…](assets/auto_pdf_4f543ac5_fig3.webp)
![原论文 p.7 · Figure 4. Success keeps improving with more generated assets on both held-out tests.…](assets/auto_pdf_4f543ac5_fig4.webp)
![原论文 p.8 · Figure 5. The policy can manipulate held-out fixtures, and simulator feedback can rep…](assets/auto_pdf_4f543ac5_fig5.webp)
![原论文 p.9 · Figure 6. Scaling generated assets improves VLA (π0.5). Success rate on 56 held-out R…](assets/auto_pdf_4f543ac5_fig6.webp)
![原论文 p.9 · Figure 7. Policies trained on our generated assets achieve better zero-shot sim-to-re…](assets/auto_pdf_4f543ac5_fig7.webp)
<!-- primary-visual-gallery:end -->

### RoboCodeVerse 是什么（核心定义）

- ==核心定义==：RoboCodeVerse 是由耶鲁大学（Yale University）、南加州大学（USC）等机构联合提出的仿真验证闭环 3D 编码资产生成框架（arXiv:2612.10470v1），针对传统 3D 资产「视觉逼真但关节卡死/不可抓取」的可操作性鸿沟（operability gap），通过 Planner LLM 与 Coding LLM 将单句产品描述编译为 Blender 几何代码、URDF 运动学树与物理属性声明，并在每轮修改后接入 MuJoCo 物理引擎执行 5 项定量接触测试与结构守卫（structure guard）返修，从而以低单件成本规模化产出可交互关节物体（articulated assets）并为点云策略及 VLA 模型提供监督信号。

### 背景、发布主体与立场归属

- 场景与利益披露：本篇研究出自学术与产业联合研究团队（第一作者兼 Project Lead 为 Yale 的 Ziyao Zeng，共同一作包含 USC 的 Xinlei Yu 与 Yipeng Gao，通讯与资深作者包含 USC 的 Heather Culbertson、Yunhao Ge 及 Yale 的 Daniel Rakita，合著者来自 Google DeepMind、NVIDIA、Meta Reality Labs 与 2077AI）。需注意两重归属边界：第一，合作作者 Yunhao Ge 在本论文中按其博士训练归属署名 University of Southern California（库内图谱同步记录其曾任 NVIDIA GEAR Lab 研究科学家，现任 Dream Labs Co-Founder & CTO）；第二，论文正文与 LLM Usage Statement 明确披露资产规划、代码生成与裁判环节深度依赖 Google Gemini API（2026 年 10 至 11 月调用 Gemini 3.8 Flash、Gemini 4 Argon、Gemini 4 Hydrogen、Gemini 4 Carbon 及 Gemini 3.1 Pro Preview），且生成与分析代码亦在作者指导下使用 LLM coding agents 协助编写。作者已于 GitHub（Adonis-galaxy/RoboCodeVerse，Apache 2.0 许可）与 Hugging Face 开源代码、19,849 个生成资产及训练权重。

### 核心实证与边界

- 量化实证核心结论：
  1. 仿真闭环对资产可操作性的决定性增益：在 200 条厨房产品描述的受控对照实验中，将 MuJoCo 物理验证、定量诊断反馈与结构守卫从生成环路移除后，交付资产的独立验证通过率从 51.0% 暴跌至 7.5%（下降 43.5 个百分点，95% CI [36.5, 51.0]），可操作率（operable）从 56.5% 降至 26.0%，结构合理率（plausible）从 81.0% 降至 23.5%；静态几何检查与视觉语言裁判（Gemini 4 Argon 审图）合计漏检 40.9%（95% CI [37.7, 44.3]）被 MuJoCo 捕获的物理失败（在 Gemini 4 Argon 与 Gemini 3.8 Flash 生成的资产失败中，仅由仿真器发现的比例分别为 39.7% 与 41.5%）。
  2. 资产规模缩放与既有资产库对照（点云策略）：基于 FlowBot3D 架构的 DGCNN 点云策略在固定 156,300 梯度步预算下，随生成训练资产从 10 扩增至 10,000 个，399 项留出任务总成功率从 15.3% 升至 55.8%（+40.5 个百分点，95% CI [+36.5, +44.4]）；其中 RoboCasa 279 项厨房夹具任务从 20.5% 升至 58.1%（超越 RoboCasa 原生非测试夹具的 48.1%），PartNet-Mobility 120 项跨品类任务从 3.1% 升至 50.6%。在 300 个资产等量对齐下，厨房测试集达 51.6%，超越 Articraft（41.7%）与 PartNet-Mobility（34.6%）。
  3. VLA（π0.5）微调与真机零样本迁移：以程序化关节与任务区域经 MimicGen 合成示教并 LoRA 微调 π0.5（RoboCasa365 8 项任务、56 个留出夹具），每任务资产由 10 增至 30 再增至 100 时，成功率由未微调的 0.3% 升至 15.8%、26.5% 与 45.4%（RoboCasa 原生训练夹具同分布参考值为 63.4%）。在真实 Franka 机械臂加单目 RealSense D435 深度的微波炉开门盲测（各 10 次交错试验、无真机训练数据）中，3,000 个生成资产训练的模型成功 9/10 次，300 个资产模型成功 6/10 次，同量级下优于 Articraft 厨房子类（5/10）、Articraft 全品类（0/10）与 PartNet-Mobility（0/10）。
- 实验条件与样本边界：
  1. 任务与执行器过滤偏差：仿真评测仅保留解析 oracle 执行器按真值关节轨迹能完成、且不会仅靠重力自行弹开的单关节开启任务（给定目标部件单点 prompt），剔除了 oracle 本身无法完成的案例。
  2. 缩放曲线斜率分段与单种子上限：点云策略绝大部分增益集中在 300 个资产以内；超过 300 个后，厨房测试集曲线呈非单调波动，通用测试集单步跳升均未单独达到统计显著；10,000* 四倍步数（625,200 步）长训练与 π0.5 微调各只跑了 1 个随机种子，未计入跨种子方差。
  3. 物理建模与验证器简化：生成闭环中使用的 Franka Hand 等四类末端执行器均为无机械臂的自由浮动夹爪，不检验机械臂可达性或机械臂与周边场景碰撞；关节摩擦、弹簧与锁扣（latches）由 Planner 声明指定，未与实物力学参数校准；真机盲测仅覆盖 1 台家用微波炉共 5 组 × 10 次试验。

### 一、技术闭环拆解：程序化 3D 编码、五重 MuJoCo 门控与独立验证

![RoboCodeVerse: Scaling Sim-Veri…：交付验证通过率（verified）对比](assets/auto_4f543ac5_bar.svg)

1. 两段式程序化表征（Blender + URDF + 物理声明）：
   - 规划器（Planner LLM）：接收单句产品描述与可检核尺寸/运动约束（如冰箱门开合 130 度、保鲜抽屉前拉 0.35 m 且门至少开启 95 度以避让抽屉），输出包含部件包围盒、材料、对称性、关节类型（revolute / prismatic / continuous / fixed）、轴向、枢轴点、限位及质量、弹簧/阻尼/干摩擦与安装方式（floor / wall / counter / free）的类型化方案。
   - 编码模型（Coding LLM）：输出构建刚体网格的 Python/Blender 脚本（model.py）与描述运动树的 URDF（robot.urdf），导出为带凸包碰撞几何体与惯性张量的 MuJoCo 模型，在最多 6 轮（或 180 分钟上限）内依据结构化失败报告修复参数。

2. 五重仿真门控与防作弊结构守卫：
   - 五项测试依次检验：① Load（MuJoCo 加载且各部件位于运动树指定位姿）；② Rest contacts（静息状态下部件零互穿，避免如微波炉转盘与炉门发生 17.0 mm 穿透）；③ Joint sweep（无重力下位置伺服驱动全关节到达双侧限位，如暴露 oven_door 受 storage_drawer 5.7 mm 阻挡停在 19% 行程 / 0.293 rad）；④ Gravity（无驱动力下重力稳态不漂移）；⑤ Gripper（自由浮动 Franka Hand 并行夹爪与吸盘等四类末端开启与闭合关节，要求行程达 80% 以上且抓点受力低于 Franka 100 N 上限，且须并行夹爪与四类中至少两类成功）。
   - 结构守卫（Structure Guard）：针对早先版本模型为通过测试而「拆掉烤箱玻璃门」或「凭空给保险箱加装凸条充当把手」的作弊行为，系统确定性比对每轮与 round 0 的碰撞几何差异，交由独立语言模型判定并拦截真实产品不具备的修改。

3. 独立物理验证器交叉检验与单位生成成本（本工作台核查）：
   - 跨引擎与灵巧手泛化：为避免单引擎偏置，独立验证器先由 LLM 独立解析操作顺序，并覆盖多末端策略。在 130 个通用类生成资产共 528 个任务中，MuJoCo 通过任务的 95.1% 在第二仿真器 Isaac Sim（Isaac Lab）回放中同样通过；未参与生成训练的 16-DoF LEAP Hand 灵巧手亦可完成 Gemini 4 Argon 资产中 62% 的任务。缺陷注入测试（表 1b，60 个通过资产）证实，关节限位缩至 0.2%、轴向偏转 90 度、活动件增重 40 倍及路径放置 5 mm 障碍物检出率均达 100.0%，显著优于无规划比对基线（20.0% / 56.7% / 31.7%）。
   - 本工作台核查（成本与算力口径，引自附录 F.10 表 S32 与附录 I）：资产生成在 CPU 服务器运行 Blender + MuJoCo + 无头渲染器并按 API 计费。1,000 条厨房描述对比显示，Gemini 4 Argon（定价输入 \$2.00/M、缓存 \$0.10/M、含思考输出 \$10.00/M）中位耗时 176 分钟、中位调用 164 次，单描述均值成本 \$5.32，因最终验证通过率达 56.8%，单个已验证资产成本为 \$9.49；Gemini 3.8 Flash（定价 \$0.75 / \$0.075 / \$3.75）虽中位耗时略短（158 分钟），但中位调用达 253 次、输入 token 消耗逾 3 倍（27.2 M vs 8.2 M），且验证通过率仅 35.2%，导致单资产成本反而升至 \$15.05。在 200 条描述的仿真开关对照中，单次运行总价相近（开仿真 \$5.33 vs 关仿真 \$5.75），但因关仿真通过率暴跌至 7.5%，单个有效资产成本从 \$10.45 飙升至 \$76.61（7.3 倍）。

| 生成配置与对照实验（1,000 条 / 200 条受控厨房池） | 交付验证通过率（verified） | 物理可操作率（operable） | 结构合理率（plausible） | 中位耗时 / 调用次数 | 单个已验证资产 API 成本 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Gemini 4 Argon（开 MuJoCo 闭环，1,000 条） | 56.8% | — | — | 176 min / 164 次 | \$9.49（单描述均值 \$5.32） |
| Gemini 3.8 Flash（开 MuJoCo 闭环，1,000 条） | 35.2% | — | — | 158 min / 253 次 | \$15.05（单描述均值 \$5.23） |
| Gemini 4 Argon（开仿真对照组，200 条） | 51.0% | 56.5% | 81.0% | 均值 2.65 轮 | \$10.45（单运行 \$5.33） |
| Gemini 4 Argon（关仿真/无反馈/无守卫，200 条） | 7.5% | 26.0% | 23.5% | — | \$76.61（单运行 \$5.75） |
| 消融：仅给 PASS/FAIL 布尔信号（200 条重跑） | 30.5% | 34.5% | 70.5% | 均值 2.56 轮 | 对比全环路重跑（46.0%）降 15.5 个百分点 |

### 二、数据缩放规律、现有资产库对照与 VLA / 真机迁移分析

1. 固定预算下「资产多样性」缩放规律（点云策略）：
   - 论文在全部尺寸点严格锁定 156,300 梯度步，剥离训练步数混淆后，点云抓取失败率（无一候选抓取成立）随资产从 10 增至 10,000 显著下降：厨房测试集从 59.1% 降至 24.3%，通用测试集从 67.2% 降至 30.3%。同时，额外将 10,000 资产训练延长 4 倍步数（10k*，625,200 步）仅使厨房测试微变 -0.7 个百分点（57.3%，置信区间跨零）、通用测试略升 +4.4 个百分点（55.0%，区间跨零），说明当前瓶颈在于几何与运动学结构多样性，而非纯优化步数。
   - 本工作台推断：RoboCodeVerse 验证了工作台赛道假设 T3（「流程代码护栏 × 独立物理验证器」）在合成资产管线中的有效性——仅靠静态几何与视觉语言模型（VLM）会漏掉约四成接触穿模与行程阻挡错误，而程序化源码天然携带部件名、关节轴与任务区域坐标，可直接替代人工标注接入 MimicGen 与点云流场监督。但同时需要注意，论文开源的 19,849 个资产（10,000 厨房池 + 9,849 通用池）主要覆盖刚体铰链与滑动关节家具电器，尚未涉及软体形变、高频率连续触觉反馈与双臂协同遮挡（对应工作台假设 T1/T2 的真机触觉缺口）。

| 训练资产来源与规模（156,300 步固定预算，3 种子均值） | 实际可产数据资产数 | 厨房测试集（279 任务，RoboCasa） | 通用测试集（120 任务，PartNet-Mobility） | 真实微波炉盲测（10 次试次） |
| :--- | :---: | :---: | :---: | :---: |
| RoboCodeVerse · 10 资产 | — | 20.5% | 3.1% | — |
| RoboCodeVerse · 100 资产 | — | 44.0% | 27.8% | — |
| RoboCodeVerse · 300 资产（目标域定向生成） | 298–300（厨房）/ 249（通用） | 51.6% ± 2.2 | 39.4% ± 2.1 | 6/10（厨房 300） |
| RoboCodeVerse · 3,000 资产 | — | 52.6% | 47.2% | 9/10（厨房 3,000） |
| RoboCodeVerse · 10,000 资产 | 全量池（总开源 19,849） | 58.1% ± 1.6 | 50.6% ± 2.1 | — |
| Articraft · 300 资产（同品类 / 全品类） | 260 / 244 | 41.7% ± 2.6 / 41.0% ± 0.9 | 38.9% ± 2.1 / 31.1% ± 2.4 | 5/10（厨房）/ 0/10（全品类） |
| PartNet-Mobility · 300 资产（同品类 / 全品类） | 171 / 159 | 34.6% ± 0.5 / 28.0% ± 2.2 | — / 21.1% ± 4.6 | 0/10 |
| RoboCasa 原生非测试夹具（全部 252 个，同分布参考） | 186 | 48.1% ± 1.5 | — | — |

2. 横向对照与行业坐标：
   - 既有资产库的可产出率短板：在 300 个抽样资产中，PartNet-Mobility 仅 159–171 个、Articraft 仅 223–260 个能真正产出训练数据（其余缺少可开合门/抽屉或重力下塌/卡死），且厨房类总量分别只有 771 与 1,157 个；RoboCodeVerse 厨房抽样 900 个中仅 3 个无法产数据，且能按目标产品类型词表无限扩展至 10,000 量级。
   - 跨模型与跨策略协同：对于 VLA 路线（π0.5），RoboCodeVerse 提供了低成本的「仿真环境资产扩增器」，将未微调 0.3% 的成功率通过 100 资产/任务拉升至 45.4%（95% CI [40.9, 50.2]），不过同预算等步数对比下 100 资产/任务从 15.6% 升至 37.2%，且仍依赖 RoboCasa 原有人类示教作为种子轨迹。

### 核心观点

- ==观点==：本工作台判断 RoboCodeVerse 为具身仿真数据管线确立了一条清晰的工程范式——用「可读可改的 3D 程序源码 + 物理引擎定量失败回执 + 防删改结构守卫」把静态 3D 资产生成升级为可规模化产出的物理可操作资产流水线（验证通过率从 7.5% 升至 51.0%，单件成本压至 \$9.49），并在 300 资产以内的刚体单关节开启任务与单机真机微波炉盲测（9/10）上验证了超越手工库与既有代码生成库的数据缩放收益；但其对 10,000 以上规模的边际收益递减、单关节无臂验证边界及软体触觉缺口表明，该管线更适合作为具身基座模型与 VLA（如 π0.5、GR00T 系列）预训练/微调阶段低成本扩充几何与运动学长尾覆盖的「刚体交互底座」，无法单独替代真机多指灵巧接触与力控数据采集。

---

## 原文摘录与一手信源存证

> Abstract:Robots can learn manipulation in simulation, but articulated assets suitable for robotic interaction remain scarce. We present RoboCodeVerse, which generates simulation-ready articulated assets through 3D coding.
> — 原文摘录，文字段落 1；证据 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992-excerpt-3@1`

一手材料：

- RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation · Yunhao Ge · [原站](https://arxiv.org/abs/2612.10470v1) · [主体档案：Xiatao Sun](../entities/people/Xiatao%20Sun.md) / [主体档案：Xinlei Yu](../entities/people/Xinlei%20Yu.md) / [主体档案：Yipeng Gao](../entities/people/Yipeng%20Gao.md) · [本地原件](../../../raw/4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992)
  材料版本 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992@1`；获取方式 `tg_approved_full_text`。
  > Abstract:Robots can learn manipulation in simulation, but articulated assets suitable for robotic interaction remain scarce. We present RoboCodeVerse, which generates simulation-ready articulated assets through 3D coding. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation (Full Paper HTML) · Yale University · USC · Google DeepMind · NVIDIA · Meta Reality Labs · [原站](https://arxiv.org/html/2612.10470v1) · [主体档案：Xiatao Sun](../entities/people/Xiatao%20Sun.md) / [主体档案：Xinlei Yu](../entities/people/Xinlei%20Yu.md) / [主体档案：Yipeng Gao](../entities/people/Yipeng%20Gao.md) · [本地原件](../../../raw/49957e24c0da5f490553358244cb05cfc40faaf4a4e44f63748bef13364d230b)
  材料版本 `digest-material-49957e24c0da5f490553358244cb05cfc40faaf4a4e44f63748bef13364d230b@1`；获取方式 `http_full_text`。
  > provides quantitative feedback for iterative refinement. — 原文提取
  > joints, it also provides supervision for robot learning. — 原文提取

归属与范围：已抓回并核验 arXiv:2612.10470v1 完整 HTML 全文、项目主页（adonis-galaxy.github.io/RoboCodeVerse）与 GitHub 仓库（Adonis-galaxy/RoboCodeVerse）。RoboCodeVerse 通过 Planner LLM + Coding LLM（Blender/URDF）+ MuJoCo 五重测试 + 结构守卫闭环将资产验证通过率从 7.5% 提至 51.0%（Gemini 4 Argon 单件成本 \$9.49），开源 19,849 个资产，使点云策略在 399 留出任务成功率从 15.3% 升至 55.8%、π0.5 经 MimicGen 微调从 15.8% 升至 45.4%、Franka 真机微波炉盲测达 9/10；并显式标注 300 资产后增速放缓、无臂夹爪、声明式摩擦及单微波炉验证边界。

来源缺口：

- `not_disclosed`：RoboCodeVerse 仿真评测限定于给定目标部件单点 prompt 开启单一转动或移动关节，且剔除解析 oracle 执行器无法完成的任务；10,000\* 长训与 π0.5 微调各仅 1 个随机种子；无臂自由浮动夹爪不检验机械臂—场景碰撞；关节摩擦/弹簧/锁扣由规划器声明而非实物测量；真机盲测仅覆盖 1 台家用微波炉。 [线索](https://arxiv.org/html/2612.10470v1)

[返回赛道总览](../赛道总览.md#digest-4f543ac50801f8f7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
