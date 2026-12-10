---
title: "Lean as Policy：面向机器人控制的执行前可验证策略｜验完黎曼猜想，Lean切入具身智能"
type: blog_digest
sector: "具身智能"
source: "MMLab@NTU（S-Lab） · arXiv:2611.36564"
published_at: "2026-11-30"
raw_sha256: "6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658"
material_version: "digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658@1"
origin_url: "https://arxiv.org/abs/2611.36564"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/5MNBdycw_d3VkBheGfKmPw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9134
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "LEAP / LEAP-Harness", "entity": "MMLab@NTU（S-Lab）", "mechanism": "LLM 作为 Formalizer 将任务目标 G、共享物理定律 P 与本体约束 E 写成 Lean 4 动作族，与偏好目标 J 解耦；无模型采样器在执行前求解并校验唯一关节指令。", "metric_or_tradeoff": "LIBERO-PRO 总成功率从 Claude Opus 5.5 直出 EEF 的 48.0% 提升至 95.0%（一次重规划）；任务受限于预编译定律库且改定律需重编。", "source_url": "https://arxiv.org/abs/2611.36564"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "LEAP Verifier & Exact Interval Checker", "entity": "MMLab@NTU（S-Lab）", "mechanism": "SAM 3 与 Depth Anything 3 输出区间信念 Theta，求解器、精确区间验证器与 Lean 4.19.0 内核共用编译约束；过宽时回退至 256 样本 Wilson 区间准入。", "metric_or_tradeoff": "RoboDojo 单检 41–95 ms（LIBERO-PRO 搜索 50.8 s），实机 30 条轨迹判别 30/30（Astra 2/30）；证书仅覆盖已声明定律与检查点。", "source_url": "https://arxiv.org/abs/2611.36564"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "LEAP Episode-to-Target Rule Filter", "entity": "MMLab@NTU（S-Lab）", "mechanism": "免训练规则按 manifest 与本体表将 AgiBot 录制回合转为带类型 Lean 目标（拟合容器半尺寸 ?h 与最大步长 ?s），执行前筛除帧间突跳等坏日志。", "metric_or_tradeoff": "6 项 AgiBot 任务接受 66.7%–100% 未见回合（N=100 校准后 709/503 达 97.9%/98.0%），58 条拒收含 15 条坏日志；跨物体泛化降至 88.2%。", "source_url": "https://arxiv.org/abs/2611.36564"}]
---

<a id="digest-6a9f0c986eb4634c"></a>
# Lean as Policy：面向机器人控制的执行前可验证策略｜验完黎曼猜想，Lean切入具身智能

2026-11-30 · MMLab@NTU（S-Lab） · arXiv:2611.36564 · 有来源缺口

[本地原件归档](../../../raw/6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658) · 固定材料版本 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658@1` · [一手原站](https://arxiv.org/abs/2611.36564) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/5MNBdycw_d3VkBheGfKmPw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==LEAP（Lean-as-Policy）是什么（核心定义）==：面向机器人操作任务的执行前可验证控制策略框架（[arXiv:2611.36564v1](https://arxiv.org/abs/2611.36564)），其核心机制是将语言模型从直接生成单一轨迹切换为用 Lean 4 编写受物理定律、任务目标与本体限制约束的可行动作集（action family），再由无模型求解器与精确区间算术验证器在机器人运动前对候选动作执行统一校验，借此填补 VLA、Agent 与 Code-as-Policies（CaP）只能通过实机试错验证动作有效性的缺口。
- 背景与归属：论文《LEAP: Lean as Policy for Verifiable Robot Control》于 2026-11-26 提交至 arXiv（CC BY 4.0），由新加坡南洋理工大学 S-Lab（MMLab@NTU）团队发布，作者包括 Weichen Fan、Kairui Hu、Haiwen Diao、Siyuan Hu、Ziyi Wang、Ziqi Huang 与通讯作者 Ziwei Liu，配套站点为 [LEAP Project Page](https://lean-as-policy.github.io/) 与 [WeichenFan/LEAP](https://github.com/WeichenFan/LEAP)。论文与仓库署名仅列 S-Lab, Nanyang Technological University，未披露外部商业资助或合作机构署名。
- 核心实证与边界：在不依赖任何学习策略（zero learned policy）的条件下，LEAP-Harness 在 LIBERO-PRO 四个置换子集（共 200 个实例）上将同一底层模型 Claude Opus 5.5 的成功率从直接输出末端位姿的 48.0% 提升至单次重规划后的 95.0%（开环 61.5%，高于结合微调 π0.5 的 PyRUA-Lean 87.0%）；在 RoboDojo-Sim（42 项双臂任务）零样本评测中取得 73.8% 成功率，高于最佳零样本基线 Q0-Preview（68.87%）与非零样本基线 COAP（70.24%）；在 RoboCasa365（50 项任务）取得 90.1% 总体成功率；在 AgileX PiPER 真机三项桌面任务上完成 13/15 次执行（直出目标的 GPT-6 Astra 为 5/15），并在 30 条遥操作录屏轨迹的执行前判别任务中达到 30/30 准确率（GPT-6 Astra 为 2/30）。实验边界与信息缺口集中在三方面：其一，[WeichenFan/LEAP](https://github.com/WeichenFan/LEAP) 仓库截至 2026-11-30 仅含 README 与示意素材，LeapLib、LeapRuntime、区间求解器与 LEAP-Harness 源码均标注 Code coming soon，暂无法离线审计全部 26 条定律与 112 条定理；其二，RoboDojo-Sim 73.8% 为单随机种子每任务 10 回合（共 420 回合，弃权计为失败）结果，而基线 COAP 为三随机种子均值，且各排行榜基线均引用公开榜单历史数据未在同一环境重跑，论文亦未系统汇总三套基准上的单回合平均求解耗时、Formalizer Token 消耗与重规划次数分布；其三，第 5.1 节空杯与装水玻璃杯对比（部分抓法与检查后阶段未经端到端认证）及第 5.2 节 TianJi Marvin 双臂人形演示均标注为定性展示，未提供成功率统计，且 Lean 证书仅覆盖已声明定律与已检查离散点，不担保感知信念必然包含真实场景或检查点之间的连续物理接触。

> 口径与利益披露：本导读完全依据论文原文（[arXiv:2611.36564v1](https://arxiv.org/abs/2611.36564)）、官方项目主页（[lean-as-policy.github.io](https://lean-as-policy.github.io/)）及官方代码仓库说明（[WeichenFan/LEAP](https://github.com/WeichenFan/LEAP)）整理；成果归属高校研究实验室 S-Lab（MMLab@NTU），相关基准基线分数取自 2026 年 11 月公开榜单记录且核心源码尚未开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. LEAP defines all valid actions, picks one, and verifies it before execution…](assets/auto_pdf_6a9f0c98_fig1.webp)
![原论文 p.4 · Figure 2. LEAP-Harness. Five modules carry out the steps of Sec. 3; tabs name the age…](assets/auto_pdf_6a9f0c98_fig2.webp)
![原论文 p.4 · Figure 3. The robust feasible set. (a) Perception leaves a set Θ of scenes consistent…](assets/auto_pdf_6a9f0c98_fig3.webp)
![原论文 p.5 · Figure 4. Picking up a glass cup, empty and with water. (a) On the robot: three opera…](assets/auto_pdf_6a9f0c98_fig4.webp)
![原论文 p.6 · Figure 5. Trajectories to judge before execution. Columns show the end of each step.…](assets/auto_pdf_6a9f0c98_fig5.webp)
![原论文 p.7 · Figure 6. From recorded episodes to Lean targets. (a) An AgiBot episode of task 709…](assets/auto_pdf_6a9f0c98_fig6.webp)
![原论文 p.8 · Figure 7. TianJi Marvin humanoid arms. (a) One hand lifts the lid and holds it while…](assets/auto_pdf_6a9f0c98_fig7.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 问题重定义：可行动作集置顶与三重约束分离

LEAP 将机器人控制原语层级重构为 `可行集 ℱ ⊇ 语义指令 c ⊇ 单条轨迹 q(t)`。传统 VLA（RT-1、RT-2、Octo、OpenVLA、π0、π0.5）、LM 智能体框架（SayCan、Inner Monologue、AMP1、GPT-6 Astra）及代码策略（CaP、ProgPrompt、VoxPoser、CaP-X、RHO、HarnessPAI、PyRUA-Lean、COAP）均直接输出单条轨迹或固定过程程序，导致合法性检验只能延后至真机执行阶段。

- 显式不确定性信念 Θ：感知观测不直接以原始像素进入策略规范，而是转为带证据来源的物理量区间信念（例如杯体质量先验 `[0.32, 0.40] kg`），未观测物理量保留为 unknown；任一满足所有信念区间的场景 θ ∈ Θ 构成感知允许的场景集合。
- 鲁棒可行集 ℱ_rob：针对任务中的硬约束行 g_i(q, θ) ≥ 0（分为目标行 𝒢、物理行 𝒫、本体行 ℰ）及执行器容差球 B_r(q) ⊆ 𝒬，单场景可行集定义为 `ℱ(θ) = {q ∈ 𝒬 : g_i(q', θ) ≥ 0, ∀i ∈ 𝒢∪𝒫∪ℰ, ∀q' ∈ B_r(q)}`，所有允许场景的交集 `ℱ_rob = ⋂_{θ∈Θ} ℱ(θ)`（对应 Lean 中的 `Robust` 谓词）构成鲁棒可行集。
- 偏好与约束解耦：硬约束只保留任务目标、物理定律方程与机器人极限，速度、路径长度或安全裕度等人类偏好仅作为目标函数 J 在 ℱ 内排序候选解（默认为候选动作在信念抽样下满足所有约束的估计概率），避免过早收窄可行空间。
- 统一编译约束：Lean 4 对动作家族 `Feasible.ActionRegion` 做静态类型与量纲检查（量纲混用行直接编译报错），随后将其编译为无舍入误差的精确整数算术约束程序；求解器、验证器与执行器共用同一份编译约束，保证被求解、被验证与下发执行的关节指令完全一致。

#### 2. LEAP-Harness 五模块流水线与 LeapLib 定律库

[LEAP-Harness](https://lean-as-policy.github.io/) 通过五个模块落实上述决策循环（仅 Formalizer 调用语言模型，其余步骤无模型参与），代理通过 `observe`、`instance`、`compose`、`solve`、`execute`、`read`、`finish` 工具交互，且任何工具均不接受直接传入关节目标：

- 感知（Perception）：默认结合 Depth Anything 3 与 SAM 3 处理各视角图像，将掩码、深度及尺度属性（外参对齐、模型度量或相对深度）写入不可变传感器数据包；代理通过 `observe` 查询平面拟合、跨视角一致性或杯口圆周等几何量并决定信念区间宽度。
- 形式化器（Lean Formalizer）：由语言模型驱动（公开基准使用 Claude Opus 5.5，真机实验使用 GPT-6 Astra），通过 `instance` 声明信念 θ ∈ Θ，通过 `compose` 编写引用共享库 `LeapLib` 的 Lean 4 动作家族，并由宿主程序将信念与机器人运动学/关节限位/工具几何渲染为 `LeapRuntime.facts`；每个家族分别以快（fast）与慢（slow，含更细粒度定律如力矩项）两种保真度编译。
- 共享定律库 `LeapLib`（Lean 4.19.0）：不依赖外部数学库，零自定义公理（`0 declared axioms`），包含 26 条物理定律、19 个 Lean 源文件与 112 条定理，覆盖 6 大类：几何（6 条，含 `geom.point_in_box`、`geom.box_in_box`、`geom.above_plane` 等）、运动学与时间（2 条：`kin.chain`、`time.episode_budget`）、接触（7 条，含 `contact.parallel_jaw`、`contact.rigid_carry`、`contact.non_penetration` 等）、摩擦（4 条，含 `friction.coulomb_pinch`、`friction.pinch_torque` 等）、动力学（5 条，含 `dyn.newton_point`、`dyn.static_moment` 等）与铰接机构（2 条：`task.revolute_handle`、`task.prismatic_handle`）。新增机器人仅需替换运动学与夹爪配置档案，无需重写物理定律。
- 求解器与验证器（Solver & Verifier）：求解器先对 𝒬 与 Θ 做全局区间边界估计，若任一行恒负则直接证明可行集为空并回传冲突行与信念；否则从初始位形 q_0、扰动点与随机点出发执行局部搜索（内部用阻尼最小二乘逆运动学提出路标关节角，再以精确正运动学回检）。验证器对候选解在 B_r(q) 与 Θ 上计算保守下界：所有行下界 ≥ 0 即为鲁棒认证（robustly certified）；信念过宽时统计 N 次信念样本全通过比例并附带 Wilson 置信区间，达到门槛则归为概率估计准入（chance-estimated），并可按需由 Lean 内核验证仅依赖标准公理的可靠性定理。
- 执行器与回退（Executor）：将准入方案以关节指令一次性下发执行并回填新观测；若无方案准入，验证器返回失效行与对应信念，由代理继续观测或修正信念与家族（但禁止修改目标行）。项目主页披露的诊断日志显示：在 LIBERO-PRO 单个诊断回合（`cream_cheese_to_basket`，seed 4）中，家族含 16 个决策变量（14 个关节坐标与 2 个时间步数）与 97 条硬约束（64 条物理、4 条目标、29 条回合预算），单次求解触发 33 次起点、59 个候选、41,993 次行评估与 256 次信念抽样，搜索耗时 50.8 s（整轮 `solve` 64.5 s），准入方案以 176/256（Wilson 95% 区间 `[0.63, 0.74]`，高于门槛 0.50）概率通过且 Lean 求值与整数校验 97/97 一致，在两次因超出 40 μrad 控制容差触发重规划后于第 234 步（总上限 280 步）完成任务；在 RoboDojo-Sim 分类任务诊断回合中，感知点集容差 ε = 10 mm（指垫 4.8 mm），初次越过篮筐请求被 `over:reaches` 拒收耗时 1,043 ms，经垂直方向 72 候选（0 通过）切换至倾斜接近 24 候选（16 认证）后，单次 Lean 验证耗时 41–95 ms（该步 88.0 ms），关节跟踪误差 0.2–1.8 mm。

#### 3. 公开基准测试、真机实测与离线数据转译数据

论文在第 5 节披露了三套仿真基准、两组真机实验及一组离线数据集转译测试：

- LIBERO-PRO（表 2，200 个置换扰动实例，全部基于 Claude Opus 5.5）：
  - 直接输出末端目标（Opus 5.5 EEF）：Object 56.5%、Spatial 90.0%、Goal 45.5%、LIBERO-10 0.0%、总计 48.0%。
  - PyRUA-Lean（生成 Python 代码 + 微调 π0.5）：Object 100.0%、Spatial 80.0%、Goal 100.0%、LIBERO-10 68.0%、总计 87.0%。
  - LEAP（开环单次执行，无学习策略）：Object 60.0%、Spatial 82.0%、Goal 70.0%、LIBERO-10 34.0%、总计 61.5%。
  - LEAP（允许 1 次重规划）：Object 100.0%、Spatial 96.0%、Goal 100.0%、LIBERO-10 84.0%、总计 95.0%，单次重规划修正了 77 个开环失败案例中的 67 个。
- RoboDojo-Sim（表 3，双臂 ARX X5 共 42 项任务，5 个维度，LEAP 仅执行内核认证方案且单种子每任务 10 回合）：
  - LEAP-Harness（零样本）：总体 73.8%，分维度为泛化 Gen.(12) 72.5%、精度 Prec.(8) 78.8%、长程 Long-Hor.(8) 61.3%、记忆 Memory(6) 91.7%、开放词汇 Open(8) 70.0%。
  - 同表公开榜单基线（2026-11-03 截取）：COAP（非零样本，作者报告三随机种子均值）70.24%；Q0-Preview（零样本，在记忆 93.67% 与开放词汇 75.00% 领先）68.87%；GO-3 Nano Preview 56.42%；PyRUA-Lean（零样本，榜单 50.35%，其原论文报告 58.2 / 51.6）；HexaShell-Preview 46.85%；WALL-OSS-1.0-lite 34.97%；VPP2 32.26%；PhysicalRSI 31.38%；GPT-6 Astra（Agent + EEF 零样本）22.48%；π0.5 6.93%。
- RoboCasa365（表 4，50 项目标厨房操作任务，每任务 50 回合，基线取自 2026-11-16 公开榜单）：
  - LEAP-Harness：总体 90.1%（Atomic 95.1%、Seen 90.5%、Unseen 84.0%），全维度高于 HexaShell（总体 85.6%，分项 91.1% / 85.0% / 80.0%）、Awomo-0.5I（64.4%）、Xiaomi-Robotics-1（57.4%）、RLDX-1（36.0%）与 π0.5（16.9%）。
- 真机桌面实测与轨迹事前判别（第 5.1–5.2 节，AgileX PiPER 机械臂）：
  - 空杯/满水杯定性对照（μ = 0.5、法向力 N ≤ 15 N、杯身倾斜 ≤ 2°）：空杯时杯沿、杯柄与杯侧抓法均落在可行集 ℱ 内；加水使质量先验翻倍后，杯沿捏持所需深度从 13 mm 增至 26 mm，杯柄捏持需求从 23 mm 横杆几何扩至 43 mm 均因摩擦与牛顿-欧拉下界为负被验证器拒收，仅余侧抓认证通过（直出模型将夹爪伸入水中）。
  - 球入碗再移碗至盘（3 项任务 × 5 回合）：LEAP 完成 13/15（网球 5/5、棒球 4/5、高尔夫球 4/5），同期对比 GPT-6 Astra 仅完成 5/15（网球 3/5、棒球 0/5、高尔夫球 2/5）。
  - 30 条人工遥操作录屏轨迹执行前判别（每任务 5 成 5 败共 10 条）：LEAP 借助同一 Lean 家族实现 30/30（各 10/10）全对，而共享相同传感输入的 GPT-6 Astra 仅判对 2/30（1/10、0/10、1/10）。
  - 天机 Marvin（TianJi Marvin）双臂灵巧手人形演示：完成掀盖放盒合盖（双臂协同）与双臂各自放物两项任务，全程复用同一定律库并仅接入新机器人档案（5× 速播放定性演示，未测成功率）。
- 机器人录屏数据规则转译为 Lean 目标（第 5.4 节，AgiBot 数据集 6 项任务）：
  - 无需学习模型，按规则将观测字段转为 Lean 绑定、未完成子任务转为目标，仅拟合最大单步位移 `?s = 10 cm`（每 1/3 秒）与多物体容器半宽 `?h`（基于 N 条校准回合首释放中心点外扩均值 + 2.58 倍标准差即 99% 上界），并设 0.5 s 抓放时间偏移容差。
  - 无需容器的任务 532、543、597 在未见回合上的通过率分别达 100%、99.5% 与 100%；需容器的任务 709 与 503 在校准样本 N = 3 时通过率为 87.3% 与 66.7%，N = 100 时升至 97.9% 与 98.0%（任务 709 跨物体迁移 400 回合降至 88.2%）。
  - 被拒收的 58 条记录中，15 条属数据损坏（如任务 709 第 541 回合 732–733 帧画面静止但左腕读数突跳 20.4 cm，共检出 39 次此类异常尖峰），40 条为数值越界，3 条为标注偏移；其中保留视频的 28 条在物理世界实际全部成功，说明拒收可定位数据集记录瑕疵。

### 横向对比

| 维度 | VLA 模型 | Agent Harness | Code-as-Policies (CaP) | LEAP (Lean-as-Policy) |
|---|---|---|---|---|
| 策略输出形态 | 隐式权重解码单条轨迹 | 逐次工具调用或末端位姿 | 单一过程控制程序 | Lean 4 可行动作集家族 |
| 显式声明全部合法动作 | 否 | 否 | 否 | 是 |
| 执行前基于规范校验 | 否（运行后发现成败） | 否（运行后发现成败） | 部分（仅离线固定夹具测试） | 是（区间算术或内核证明） |
| 物理量纲与单位类型检查 | 否 | 否 | 否 | 是（编译期拦截量纲混用） |
| 感知不确定性表达 | 隐含于单次观测特征 | 点估计数值参数 | 点估计数值参数 | 显式区间信念集合 Θ |
| 用户偏好与硬约束分离 | 否 | 否 | 否 | 是（硬约束 ℱ 与目标 J 解耦） |
| 语言/大模型调用频次 | 每控制步 | 每次工具调用 | 0 至每代码单元 | 每个动作家族一次（局部重规划才再调） |

### 核心观点

- ==观点==：本工作台推断，LEAP 将操作策略从「大模型直猜单条轨迹」改写为「大模型编写带物理单位的可行域规范 + 确定性整数区间求解与认证」，在不引入微调策略权重的前提下有效消除了跨配置记忆失效（LIBERO-PRO 由 48.0% 跃升至 95.0%）并可直接充当异构策略与数据集的离线质检器；但该路线在长程复杂场景中的实际边界受制于三项硬约束——当前 `LeapLib`（26 条定律）对非刚体接触与连续轨迹节点间动态的覆盖有限、诊断回合显示单次 `solve` 需数十秒级搜索（64.5 s / 41,993 次行评估）尚难支撑高频实时伺服，以及 [WeichenFan/LEAP](https://github.com/WeichenFan/LEAP) 源码尚未开放且 RoboDojo-Sim 仅报告单种子成绩，后续代码落地后的三随机种子复现与 Token/延迟成本分布将是验证其工程泛化上限的关键门槛。

---

## 原文摘录与一手信源存证

> 南洋理工大学 S-Lab 团队提出 LEAP（Lean as Policy）\[1\]，把机器人控制的顺序反了过来，让机器人“先想清楚所有能做的，再动手”。
> — 原文摘录，文字段落 1；证据 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658-excerpt-1@1`

> 现有的 VLA 模型、Code-as-Policies 和人类遥操作都只先给出一条具体动作，执行了才知道行不行；LEAP 则先用形式化语言 Lean 4 写出任务允许的全部动作集合，再从中选出一条，在机械臂运动前完成验证。
> — 原文摘录，文字段落 2；证据 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658-excerpt-2@1`

一手材料：

- LEAP: Lean as Policy for Verifiable Robot Control (arXiv:2611.36564v1) · MMLab@NTU（S-Lab） · [原站](https://arxiv.org/abs/2611.36564) · [主体档案：MMLab@NTU（S-Lab）](../entities/labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) / [主体档案：Weichen Fan](../entities/people/Weichen%20Fan.md) / [主体档案：Ziwei Liu](../entities/people/Ziwei%20Liu.md) · [本地原件](../../../raw/38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af)
  材料版本 `digest-material-38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af@1`；获取方式 `http_full_text`。
  > 1LEAP defines all valid actions, picks one, and verifies it before execution. (a) VLA models, Code-as-Policies (CaP) and human teleoperators each output a single trajectory q ( t ) , whose validity is found only by running it. — 原文提取
  > Abstract 1  Introduction 2  Related Work Vision-language-action models. Language-model agents for robot control. Code as policy. Constraints, planning, and formal methods. — 原文提取
- LEAP: Lean as Policy for Verifiable Robot Control — Project Page · MMLab@NTU（S-Lab） · [原站](https://lean-as-policy.github.io/) · [主体档案：MMLab@NTU（S-Lab）](../entities/labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) · [本地原件](../../../raw/8a8926b44f041fa876ccb391627131a3dc7545c66d92e41c5ebc4002f3202ba5)
  材料版本 `digest-material-8a8926b44f041fa876ccb391627131a3dc7545c66d92e41c5ebc4002f3202ba5@1`；获取方式 `http_full_text`。
  > for Verifiable Robot Control. Define all valid actions in Lean, pick one, verify it, then run it once. — 原文提取
  > Baseball. Ball into the bowl, then the bowl onto the plate. — 原文提取
- WeichenFan/LEAP: Official Repository of LEAP · Weichen Fan / MMLab@NTU（S-Lab） · [原站](https://github.com/WeichenFan/LEAP) · [主体档案：Weichen Fan](../entities/people/Weichen%20Fan.md) · [本地原件](../../../raw/4083c3df84302d191e086c54b2505fa87e1e08f1822c792d2a6f92ee87c879b5)
  材料版本 `digest-material-4083c3df84302d191e086c54b2505fa87e1e08f1822c792d2a6f92ee87c879b5@1`；获取方式 `http_full_text`。
  > \*\*LEAP defines all valid actions, picks one, and verifies it before the robot moves.\*\* Vision-language-action models, code-as-policy agents and human teleoperators each produce a single trajectory, and whether it was right is found only by running it. — 原文提取
  > - \*\*Actions as a set, not a guess.\*\* Goal, physics and embodiment constraints describe every valid way to do the   task, such as a rim, handle or side grasp of a mug, without committing to one. — 原文提取

归属与范围：已由触发线索 SourceMind 公众号编译稿穿透至一手 arXiv 论文（2611.36564v1，2026-11-26 提交）、官方项目页 lean-as-policy.github.io 及 GitHub 仓库 WeichenFan/LEAP；核实核心源码目前处于 Code coming soon 尚未开源状态，并记录各评测集协议差异与定性演示边界。

来源缺口：

- `unavailable`：GitHub 官方仓库 WeichenFan/LEAP 当前（2026-11-30）仅包含 README 与 docs/assets，核心 Lean 4 物理定律库 LeapLib、LeapRuntime、区间求解器与 LEAP-Harness 框架源码尚标注为 Code coming soon，暂无法离线复现或审计全部 26 条执行定律与 112 条定理细节。 [线索](https://github.com/WeichenFan/LEAP)
- `not_disclosed`：论文 5.1 节空杯与装水玻璃杯对照明确标注为定性示意而非端到端认证执行（空杯抓法由操作者设定，满杯 6 cm 抬升与 3 cm Lean 检查后的夹爪开合度未经完整认证）；5.2 节 TianJi Marvin 双臂人形演示亦仅作定性展示，未披露成功率与试验次数。 [线索](https://arxiv.org/abs/2611.36564)
- `not_disclosed`：RoboDojo-Sim（73.8%）仅采用单一随机种子每任务 10 回合（共 420 回合）评测，而基线 COAP 为三随机种子均值；论文未系统披露三个公开仿真基准上的单回合平均求解墙钟耗时、LLM Formalizer Token 消耗与失败重规划次数分布。 [线索](https://arxiv.org/abs/2611.36564)

[返回赛道总览](../赛道总览.md#digest-6a9f0c986eb4634c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
