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
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "LEAP / LEAP-Harness", "entity": "MMLab@NTU（S-Lab）", "mechanism": "LLM 作为 Formalizer 将任务目标 G、共享物理定律 P 与本体约束 E 写成 Lean 4 动作族，与偏好目标 J 解耦；无模型采样器在执行前求解并校验唯一关节指令。", "metric_or_tradeoff": "LIBERO-PRO 总成功率从 Claude Opus 5.5 直出 EEF 的 48.0% 提升至 95.0%（一次重规划）；任务受限于预编译定律库且改定律需重编。", "source_url": "https://arxiv.org/abs/2611.36564"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "LEAP Verifier & Exact Interval Checker", "entity": "MMLab@NTU（S-Lab）", "mechanism": "SAM 3 与 Depth Anything 3 输出区间信念 Theta，求解器、精确区间验证器与 Lean 4.19.0 内核共用编译约束；过宽时回退至 256 样本 Wilson 区间准入。", "metric_or_tradeoff": "RoboDojo 单检 41–95 ms（LIBERO-PRO 搜索 50.8 s），实机 30 条轨迹判别 30/30（Astra 2/30）；证书仅覆盖已声明定律与检查点。", "source_url": "https://arxiv.org/abs/2611.36564"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "LEAP Episode-to-Target Rule Filter", "entity": "MMLab@NTU（S-Lab）", "mechanism": "免训练规则按 manifest 与本体表将 AgiBot 录制回合转为带类型 Lean 目标（拟合容器半尺寸 ?h 与最大步长 ?s），执行前筛除帧间突跳等坏日志。", "metric_or_tradeoff": "6 项 AgiBot 任务接受 66.7%–100% 未见回合（N=100 校准后 709/503 达 97.9%/98.0%），58 条拒收含 15 条坏日志；跨物体泛化降至 88.2%。", "source_url": "https://arxiv.org/abs/2611.36564"}]
---

<a id="digest-6a9f0c986eb4634c"></a>
# Lean as Policy：面向机器人控制的执行前可验证策略｜验完黎曼猜想，Lean切入具身智能

2026-11-30 · MMLab@NTU（S-Lab） · arXiv:2611.36564 · 有来源缺口

[本地原件归档](../../../raw/6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658) · 固定材料版本 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658@1` · [一手原站](https://arxiv.org/abs/2611.36564) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/5MNBdycw_d3VkBheGfKmPw)

## 深度拆解与复核

- ==LEAP（Lean-as-Policy）是什么（核心定义）==：LEAP 是一种在机械臂运动前先做形式化验证的控制范式，语言模型仅基于共享物理定律库（LeapLib，Lean 4）编写包含允许动作族的形式化约束程序，经编译器类型检查、区间可行性认证与目标函数择优后再下发指令，从而替代「先预测单条轨迹再执行试错」带来的分布外失控隐患。
- 背景与归属：口径与利益披露：本导读由触发线索 [SourceMind 微信公众号编译稿](https://mp.weixin.qq.com/s/5MNBdycw_d3VkBheGfKmPw) 穿透至上游一手信源完成核查——南洋理工大学 MMLab@NTU（S-Lab）于 2026-11-26 提交的 [arXiv:2611.36564v1 论文](https://arxiv.org/abs/2611.36564)、[LEAP 官方项目主页](https://lean-as-policy.github.io/) 与 [GitHub 仓库 WeichenFan/LEAP](https://github.com/WeichenFan/LEAP)。论文通信作者为刘子纬（Ziwei Liu），第一作者为在读博士生 Weichen Fan，全部 7 位作者（Weichen Fan、Kairui Hu、Haiwen Diao、Siyuan Hu、Ziyi Wang、Ziqi Huang、Ziwei Liu）均署名同一实验室；需注意公号原稿撰写时标注论文“即将上线”，而当前 arXiv 与 Hugging Face 已正式发布。
- Empirical 核心结果与实证边界：PiPER 机械臂三类多步容器转移真机测试合计成功 13/15 次（直接输出末端目标的 GPT-6 Astra 为 5/15），30 条已录制人类遥操作轨迹的执行前成败判别准确率为 30/30（GPT-6 Astra 仅 2/30）；基于 Claude Opus 5.5 的 200 例 LIBERO-PRO 扰动评测集上，单次开环成功率为 61.5%，加入一轮冲突归因重规划后达 95.0%（直出末端目标为 48.0%）。实证边界包括公开仓库源码尚未放出（Code coming soon）、仿真基线直接引用榜单历史成绩未同机重跑，以及当感知信念区间过宽无法完成全称鲁棒验证时需降级为 256 次抽样概率准入。

### 一、业务切口与核心机制

传统视觉—语言—动作模型（VLA，如 π0.5）、Code-as-Policies（CaP）及遥操作均遵循“先生成一条具体轨迹，再在真机或仿真器里试错”的范式，导致策略只在训练分布内流畅，一旦场景、物体或机器人本体发生变化，就只能在执行失败后暴露问题。==LEAP（Lean-as-Policy）将控制顺序反转：语言模型不输出任何关节目标或单条路径，而是基于共享物理定律库写出任务允许的全部有效动作集合（Lean 4 动作族），再由独立目标函数 J 选出最优候选，并在机械臂运动前完成精确区间与内核检查==。

在抽象层级上，LEAP 把可行集置于语义指令与单条轨迹之上（可行集 ⊇ 语义指令 ⊇ 轨迹），并将“哪些动作可接受（可验证约束）”与“选哪一个可接受动作（用户偏好目标函数，如最快、最短路径或最大安全裕量）”彻底分离。实际落地系统 LEAP-Harness 包含五个模块：

1. 感知模块（Perception）：默认结合 SAM 3 语义分割与 Depth Anything 3（或双目立体深度）恢复三维几何，将物体位姿、质量或摩擦系数等不确定量封装为显式区间信念集合 Θ，而非强行猜测单点估计；未观测到的量保留为 unknown。
2. Lean 形式化模块（Lean Formalizer）：全系统唯一调用语言模型（仿真基准主要使用 Claude Opus 5.5，实机玻璃杯示例接入 GPT-6 Astra）的环节。智能体通过 observe、instance、compose 等工具陈述信念并编写 `Feasible.ActionRegion` 动作族，约束分为目标行 G（引用任务指令）、物理定律行 P（来自共享库）与机器人本体行 E（关节限位、运动速率、静态力矩）。
3. 共享物理定律库与编译检查器：执行框架内含 26 条定律，底层共享 LeapLib 由 19 个 Lean 4.19.0 文件、112 条定理构成且无外部数学库依赖（0 声明公理，如 Kinematics.lean 的 `reaches` 与 Laws.lean 的 `widthFits` 及其可靠性定理 `widthFits_sound`）。Lean 类型系统在编译期即可拦截量纲混用（如用力减去质量），并将动作族编译为基于精确整数算术的同一份约束程序，使求解器、验证器与执行器严格绑定。
4. 求解与验证（Solver & Verifier）：考虑执行器容差球 B_r(q)，只有对所有信念场景 θ ∈ Θ 与执行集合均满足约束下界 g_i >= 0 的计划才获鲁棒认证（Robust）；若信念区间过宽（如 LIBERO-PRO 诊断回合中 9 行未通过鲁棒验证），则退化为基于 256 个信念样本的概率估计并给出 Wilson 95% 置信区间（例如该回合 176/256 满足、估计值 0.69、置信区间 0.63–0.74，超过 0.50 准入下限后获准执行）。
5. 执行与归因重规划（Executor）：无工具允许 LLM 直接下发关节目标，执行器仅单次运行已绑定编译计划的关节指令；若被拒或未达门限，验证器会精确指明冲突约束行与信念，驱动智能体重新观测或修订计划（图 2 虚线闭环）。

### 二、核心数据核查、口径纠偏与工程边界

- ✅ 真机桌面任务与先验判别能力（本工作台核查自 [arXiv:2611.36564 §5.2](https://arxiv.org/abs/2611.36564)）：在 AgileX PiPER 机械臂的三项多步容器转移任务（网球、棒球、高尔夫球先入碗，再将碗放到盘子上）上，每项各测 5 次共 15 次试验，LEAP-Harness 成功 13/15（网球 5/5、棒球 4/5、高尔夫球 4/5），而同等传感器输入下直接输出末端执行器（EEF）目标的 GPT-6 Astra 仅成功 5/15（3/5、0/5、2/5）。在另一组“执行前判别”对照中，面对 30 条已记录的人类遥操作轨迹（每任务 10 条、成功失败各半），LEAP 在不动机械臂的情况下全部判断正确（30/30），GPT-6 Astra 仅判对 2/30。
- ✅ 仿真基准成绩与抗记忆扰动增益（本工作台核查自 [arXiv:2611.36564 §5.3 & §5.5](https://arxiv.org/abs/2611.36564)）：在 LIBERO-PRO 扰动测试集（200 实例，均使用 Claude Opus 5.5）中，Opus 5.5 直出 EEF 总体仅 48.0%（LIBERO-10 为 0.0%），LEAP 开环单次执行为 61.5%，加入一次重规划（修正 77 次开环失败中的 67 次）后跃升至 95.0%，超越依赖微调 π0.5 策略的 PyRUA-Lean（87.0%）。在 RoboDojo-Sim 42 项双手 ARX X5 任务上，LEAP 零样本取得 73.8% 总体成功率（Gen. 72.5%、Prec. 78.8%、Long-Hor. 61.3%、Memory 91.7%、Open 70.0%），领先零样本智能体 Q0-Preview（68.87%）与代码智能体 COAP（70.24%），而纯 VLA 基线 π0.5 仅 6.93%、VPP2 为 32.26%、WALL-OSS-1.0-lite 为 34.97%、GPT-6 Astra 为 22.48%、PhysicalRSI 为 31.38%、HexaShell-Preview 为 46.85%、PyRUA-Lean 榜单为 50.35%、GO-3 Nano Preview 为 56.42%。在 RoboCasa365 的 50 项厨房任务上，LEAP 取得 90.1%（原子任务 95.1%、已见复合 90.5%、未见复合 84.0%），高于 HexaShell（85.6%）、Awomo-0.5I（64.4%）、Xiaomi-Robotics-1（57.4%）、RLDX-1（36.0%）与 π0.5（16.9%）。
- ✅ 机器人数据自动转 Lean 目标与异常清洗（本工作台核查自 [arXiv:2611.36564 §5.4](https://arxiv.org/abs/2611.36564)）：无需学习模型，按规则将 AgiBot 录制回合转为 Lean 目标后，在 6 项任务上无需容器拟合的 3 项（532/543/597）接受 99.5%–100% 未见正确回合；需拟合容器半尺寸 ?h 的任务 709 与 503 在校准样本 N=3 时接受率为 87.3% 与 66.7%，N=100 时升至 97.9% 与 98.0%。被拒的 58 条记录中包含 15 条传感器损坏日志（如任务 709 第 541 回合在画面静止时记录左手腕单帧突跳 20.4 cm），证明形式化可行集具备清洗真实数采脏数据的工程价值。
- ⚠️ 核心口径纠偏与定性演示边界（本工作台核查自 [arXiv:2611.36564 §5.1, §5.2 & §5.5](https://arxiv.org/abs/2611.36564)）：第一，最直观的空杯与装水玻璃杯对照（空杯抓法灵活，加水使质量翻倍后杯沿夹持深度需从 13 mm 增至 26 mm 从而仅剩侧面抓取）在原文 5.1 节明确声明“只是定性示意，并非端到端认证执行”，空杯抓法由人工设定且满杯 6 cm 抬升未经端到端验证；第二，TianJi Marvin 双臂人形开盖放盒与双物分类仅为定性演示，未披露成功率；第三，RoboDojo-Sim 为单随机种子（每任务 10 回合，弃权计失败），而领跑基线 COAP 报告三随机种子均值，且各基准基线均取自 2026-11-03 / 2026-11-16 公开榜单未重跑；第四，[WeichenFan/LEAP](https://github.com/WeichenFan/LEAP) 源码尚处于 Code coming soon 状态，且在计算开销上，虽然 RoboDojo 单次 Lean 检查仅需 41–95 毫秒，但 LIBERO-PRO 诊断回合中 16 个决策变量、97 行硬约束、41,993 次约束求值对应单次搜索耗时 50.8 秒（总求解 64.5 秒，全回合共请求 11 次计划），距离高频动态闭环控制仍有数量级差距。
- ⚠️ 形式化证伪边界（本工作台推断）：Lean 内核证明与区间证书严格依赖于“动作族已写明的物理定律”与“检查点采样”——若真实世界出现动作族未建模的软体形变、液体晃动、检查点之间的碰撞或感知信念盒未包含真实物理参数（例如未测量的未知摩擦系数与质量先验偏差），即使通过了 Lean 检查依然会在真机上失败。此外，AgiBot 任务 709 拟合的容器半尺寸在换用其他物体时接受率从 97.9% 跌至 88.2%，说明规则拟合参数仍面临跨物体几何泛化瓶颈。

### 三、赛道横向对比

==在具身智能推理与控制分层（System 2 + System 1）路线上，LEAP 与同实验室前作 COAP（Code-Only-as-Policy）及 PyRUA-Lean、HexaShell 等代码智能体形成了清晰分化：代码策略仍是在写“单一执行过程”，而 LEAP 写的是“带物理量纲与区间不确定性的可验证集合规范”==。

1. 对比 VLA 与世界动作模型（π0.5 / VPP2 / WALL-OSS-1.0-lite / Awomo-0.5I）：端到端策略将有效动作隐式编码在权重中，在分布内（如熟悉厨房）具备高频推理优势，但面对 LIBERO-PRO 物体/目标替换或 RoboDojo 长时序精确任务时零样本崩溃（π0.5 在 RoboDojo 仅 6.93%、RoboCasa365 仅 16.9%）。LEAP 零依赖训练好的运动策略即实现大幅领先，但其上限受制于人类预置的 26 条物理定律覆盖面，目前主要聚焦刚体几何、平面/抓持接触与准静态动力学。
2. 对比代码智能体与直接 EEF 智能体（GPT-6 Astra / PyRUA-Lean / COAP）：GPT-6 Astra 直接输出 EEF 坐标缺乏几何与接触约束（RoboDojo Prec. 仅 4.00%、Long-Hor. 仅 8.25%）；PyRUA-Lean 与 COAP 虽用大模型编写 Python 控制代码（COAP 同出自 NTU S-Lab 团队），但 Python 缺乏强制量纲类型检查与最坏情形区间定理证明。LEAP 用 Lean 4 将求解器、验证器与执行器编译锁定为同一份规范，在 RoboDojo 精确度（78.8% vs COAP 75.1%）和泛化（72.5% vs COAP 65.7%）上更胜一筹，代价是每条新定律需预先编译进检查器且单次多变量优化耗时达数十秒。
3. 互补生态位而非替代关系：LEAP 论文明确指出，VLA、CaP 与遥操作产生的轨迹均可作为候选输入送入 Lean 动作族做“执行前安全与目标闸门”（如 5.2 节 30/30 遥操作判别与 5.4 节 AgiBot 数据清洗）。未来更具工程价值的落点并非用高耗时 Lean 搜索替代高速控制策略，而是用 LEAP 作为高层任务规划/数据清洗的可信裁判与安全护栏。

### 观点与可反驳条件

- ==观点==：==在具身智能向开放场景泛化的阶段，用形式化规范（Lean 4 动作族 + 区间信念检查）替代大模型直接输出动作或 Python 过程脚本，能显著消除末端盲猜与不可追溯失败，但其更适合作为“执行前安全验证闸门、低频长程规划器与数据清洗过滤器”，短期内受制于 50 秒级求解延迟与刚体定律覆盖边界，尚无法取代端到端高频闭环控制策略==。
- ==推翻条件==：① [WeichenFan/LEAP](https://github.com/WeichenFan/LEAP) 开源后，若第三方在 RoboDojo-Sim 多随机种子及复杂柔性体/液态/高速动态操作任务（超出当前刚体与准静态定律库范围）上复现发现：在不显著降低验证覆盖度或放宽为启发式 Python 检查的前提下，Lean 编译与局部求解耗时仍无法压低至亚秒级，或定律库扩展维护成本随任务复杂度呈指数爆炸，则其作为通用策略主干的路线需收缩为离线数据验证与低频安全护栏。② 若新一代原生 VLA / 世界动作模型在 LIBERO-PRO 与 RoboCasa365 Unseen 维度上不借助外挂形式化验证器即可稳定突破 90%+ 零样本成功率，且能输出可解释的失败归因与执行前自检边界，则外置 Lean 形式化规范层在主流控制栈中的边际必要性将被大幅压缩。

---

## 原文摘录与一手信源存证

> 南洋理工大学 S-Lab 团队提出 LEAP（Lean as Policy）\[1\]，把机器人控制的顺序反了过来，让机器人“先想清楚所有能做的，再动手”。
> — 原文摘录，文字段落 1；证据 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658-excerpt-1@1`

> 现有的 VLA 模型、Code-as-Policies 和人类遥操作都只先给出一条具体动作，执行了才知道行不行；LEAP 则先用形式化语言 Lean 4 写出任务允许的全部动作集合，再从中选出一条，在机械臂运动前完成验证。
> — 原文摘录，文字段落 2；证据 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658-excerpt-2@1`

一手材料：

- LEAP: Lean as Policy for Verifiable Robot Control (arXiv:2611.36564v1) · MMLab@NTU（S-Lab） · [原站](https://arxiv.org/abs/2611.36564) · [主体档案：MMLab@NTU（S-Lab）](../entities/labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) / [主体档案：Ziwei Liu](../entities/people/Ziwei%20Liu.md) / [主体档案：Weichen Fan](../entities/people/Weichen%20Fan.md) · [本地原件](../../../raw/38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af)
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
