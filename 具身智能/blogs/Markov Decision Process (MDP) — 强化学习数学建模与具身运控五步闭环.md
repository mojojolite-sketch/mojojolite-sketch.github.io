---
title: "Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环"
type: blog_digest
sector: "具身智能"
source: "Richard S. Sutton & Andrew G. Barto"
published_at: "2026-11-07"
raw_sha256: "770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c"
material_version: "digest-material-770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c@1"
origin_url: "http://incompleteideas.net/book/the-book-2nd.html"
trigger_source: "Robotics_Notebooks (ImChong)"
trigger_url: "https://imchong.github.io/Robotics_Notebooks/detail.html?id=wiki-formalizations-mdp"
user_comments: "MDP强化学习5步"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9222
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "legged_gym", "entity": "ETH Robotic Systems Lab (RSL)", "mechanism": "在 4096 并行仿真环境中以 50 Hz 策略与 200 Hz PD 物理仿真采样，显式区分真终止与超时截断并执行 time-out bootstrapping，配合 GAE 与 PPO 裁剪更新。", "metric_or_tradeoff": "平地不到 4 分钟、崎岖地形 20 分钟收敛；控制频率变化时必须同步重调折扣因子 gamma 维持物理视野", "source_url": "https://imchong.github.io/Robotics_Notebooks/detail.html?id=wiki-formalizations-mdp"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "SuperMimic", "entity": "BAIR", "mechanism": "针对全身动作追踪任务跳出无模型 MDP 并行采样路径，改用可微世界模型做短时域解析梯度 BPTT 优化。", "metric_or_tradeoff": "单 GPU 训练 3 小时超越 128 GPU 训练 7 天的无模型 PPO 基线，算力降超 1000 倍", "source_url": "https://imchong.github.io/Robotics_Notebooks/detail.html?id=wiki-formalizations-mdp"}]
---

<a id="digest-770ec9993b025305"></a>
# Markov Decision Process (MDP) — 强化学习数学建模与具身运控五步闭环

2026-11-07 · Richard S. Sutton & Andrew G. Barto · 有来源缺口

[本地原件归档](../../../raw/770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c) · 固定材料版本 `digest-material-770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c@1` · [一手原站](http://incompleteideas.net/book/the-book-2nd.html) · [触发线索（Robotics\_Notebooks (ImChong)）](https://imchong.github.io/Robotics_Notebooks/detail.html?id=wiki-formalizations-mdp)

> [!IMPORTANT]
> 用户关注点（TG）：MDP强化学习5步

## 针对性追查与回应


<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1: Plots showing one term (i.e., a single timestep) of the surrogate function…](assets/auto_pdf_770ec999_fig1.webp)
![原论文 p.4 · Figure 2: Surrogate objectives, as we interpolate between the initial policy paramete…](assets/auto_pdf_770ec999_fig2.webp)
![原论文 p.7 · Figure 3: Comparison of several algorithms on several MuJoCo environments, training f…](assets/auto_pdf_770ec999_fig3.webp)
![原论文 p.7 · Figure 4: Learning curves from PPO on 3D humanoid control tasks, using Roboschool.](assets/auto_pdf_770ec999_fig4.webp)
![原论文 p.8 · Figure 5: Still frames of the policy learned from RoboschoolHumanoidFlagrun. In the ﬁ…](assets/auto_pdf_770ec999_fig5.webp)
<!-- primary-visual-gallery:end -->

## 观点

- 观点：马尔可夫决策过程（MDP）将具身运控形式化为五元组序贯优化，大规模并行训练需同步调整步长窗口、超时自举与折扣频率耦合才能收敛。
- 定义：MDP 以状态、动作、转移、奖励与折扣描述序贯决策，并通过 Bellman 方程与 PPO 近似求解实现真机部署。
- 背景与归属：场景与利益：综合 Sutton & Barto 教材第 3 章与 OpenAI、ETH RSL/NVIDIA 公开论文，无商业利益冲突。

## 五元组形式化与 Bellman 最优性

依据 Sutton & Barto《Reinforcement Learning: An Introduction》（2nd ed. 第 3 章 Finite MDPs）与 Puterman 理论体系，有限 MDP 在离散时间步 t=0,1,2,... 上构成轨迹 S_0, A_0, R_1, S_1, A_1, R_2, ...，可用五元组 M=(S, A, P, R, gamma) 或四参数动力学函数 p(s', r | s, a) = Pr(S_t=s', R_t=r | S_{t-1}=s, A_{t-1}=a) 等价描述（对每个 (s, a) 满足对所有 (s', r) 求和为 1）：

- 状态空间 S 与马尔可夫性：马尔可夫性是对状态信息的完备性要求；人形与四足运控中状态通常包含关节角与角速度 (q, q_dot)、基座位置与速度 (r, r_dot)、质心 c、角速度 omega、IMU（惯性测量单元）重力投影及局部地形高程采样。传感器噪声或遮挡破坏完备性时，需引入部分可观测马尔可夫决策过程（POMDP）维护潜在状态信念分布或堆叠历史观测 H_t。
- 动作空间 A 与系统边界：Sutton & Barto 界定智能体与环境的边界为智能体可任意改变的范围，因此电机执行器模型、PD 控制器、连杆动力学与奖励计算均划归环境一侧，策略仅输出关节目标位置或力矩。
- 转移动力学 P(s' | s, a) 与仿真内核：高维连续空间下解析模型难以精确获得，工程上由 MuJoCo（Multi-Joint dynamics with Contact）或 NVIDIA IsaacGym 等刚体接触仿真器隐式采样转移。
- 奖励函数 R(s, a, s') 与累积回报：标量奖励编码控制目标；引入只转移到自身且奖励恒为 0 的吸收状态，可将有限步 episodic 与无限步 continuing 统一为折扣回报 G_t = sum_{k=0}^{inf} gamma^k R_{t+k+1}（gamma 在 [0, 1] 区间）。
- 值函数与 Bellman 递归：状态值函数 V^pi(s) = E_pi[G_t | S_t=s] 与动作值函数 Q^pi(s, a) = E_pi[G_t | S_t=s, A_t=a] 满足唯一解递归方程 V^pi(s) = sum_a pi(a | s) sum_{s'} P(s' | s, a)(R(s, a, s') + gamma V^pi(s'))；最优策略 pi* 共享同一最优值函数 V*(s) = max_a sum_{s'} P(s' | s, a)(R(s, a, s') + gamma V*(s'))。

## 策略求解路径与超参数耦合

直接精确求解 Bellman 最优方程要求动力学已知、算力充足（例如西洋双陆棋约 10^20 个状态已超出遍历算力）且状态严格满足马尔可夫性。现实运控通常采用模型未知的近似求解路径：已知模型时采用 Dynamic Programming（Policy Iteration / Value Iteration），未知模型时采用 Q-learning、Actor-Critic 与 Policy Gradient（包括无需经由 Bellman 最优方程推导的直接策略梯度方法）。

折扣因子 gamma 决定有效视野 1/(1 - gamma)，该指标以控制步数而非物理秒数计量：在 50 Hz 控制频率下 gamma = 0.99 对应约 2 s 视野（100 步），若频率升至 200 Hz 而 gamma 不变则视野缩短至约 0.5 s。

| 求解范式/基准 | 关键机制与控制频率 | 批大小与采样配置 | 折扣与优化参数 |
|---|---|---|---|
| 标准 PPO（OpenAI MuJoCo 1M 基准） | 截断代理目标函数 + Actor-Critic 多轮小批量更新 | Horizon T=2048，Minibatch 64，10 epochs | gamma=0.99，GAE lambda=0.95，Clip epsilon=0.2，学习率 3e-4 |
| 大规模并行 PPO（ETH RSL / NVIDIA） | 50 Hz 策略步（内含 4 个 0.005 s 仿真步），单卡 GPU 端到端数据采集与更新 | 4096 机器人 x 24 步 = 98304（Minibatch 24576，5 epochs） | gamma=0.99，GAE lambda=0.95，Clip epsilon=0.2，目标 KL 0.01 自适应学习率 |

## 大规模并行仿真与真机部署闭环

ETH RSL 与 NVIDIA（arXiv:2109.11978）在单张 NVIDIA RTX A6000 GPU 与 i9-11900K CPU 工作站上，通过 IsaacGym 实现 4096 个机器人并行训练 1500 次策略更新，消除 CPU-GPU 间 PCIe 传输瓶颈（PCIe 传输耗时可达纯 GPU 计算的 50 倍）：

- 训练吞吐与显存边界：并行规模在 4000 个机器人以内呈近似线性加速，平坦地形训练耗时低于 4 分钟，复杂地形低于 20 分钟（相较此前 12 至 120 小时方案提升多个数量级）。4096 机器人无图形渲染占用约 6 Gb 显存（开启渲染约 9 Gb，平坦地形对应 5 Gb 与 7 Gb）。
- 极短步长窗口下界：批大小 B = n_robots * n_steps 固定时，并行数过高会压缩单机步数 n_steps；因 GAE 依赖多步时序奖励，单次更新步数低于 25 步（对应 0.5 s 仿真时间，论文测试配置为 24 步）会损害收敛，而过少机器人则导致采样样本高度相关、偏离独立同分布假设。2048 至 4096 机器人配合约 100k 至 200k 批大小处于收敛与耗时最优区间。
- 超时截断自举（Time-out Bootstrapping）：20 s 最大回合时长横跨多次 24 步批次采集；真摔倒终止不需自举，而 20 s 超时截断必须用 Critic 预测值自举未来折扣回报，该处理可降低 Critic 损失并使平坦与崎岖地形总回报提升约 10% 至 20%。
- 游戏化自动课程与跨域泛化：在 8 m x 8 m 拼接网格上生成平地、斜坡（0 deg 升至 25 deg）、随机粗糙（0.1 m 起伏）、离散障碍（+/- 0.2 m）与楼梯（宽 0.3 m、高 5 cm 升至 20 cm）。ANYmal C 仿真爬梯成功率接近 100%，并在 ANYmal B、加装机械臂增重约 20% 的 ANYmal C、重量减为四分之一的 Unitree A1 及双足机器人 Cassie 上验证泛化；真机部署时因激光雷达高程图存在建图误差，将最大线速度指令从仿真 0.75 m/s 下调至 0.6 m/s。

## 交叉核查与口径边界

| 核查项 | 归档笔记口径 | 一手实证与边界 |
|---|---|---|
| 步长窗口下界数值 | 未区分单次更新步长与回合超时 | 本工作台核查：arXiv:2109.11978 正文指出低于 25 步（0.5 s）时 GAE 收敛变差，附录 Table 3 实际测试超参采用 4096 x 24 = 98304 步配置。 |
| 折扣因子 gamma=0.995 来源 | 标注 0.995 为社区经验取值 | 本工作台核查：PPO 原始论文（arXiv:1707.06347）MuJoCo 基准与 IsaacGym 运控论文均采用 gamma=0.99，0.995 未出现在两篇一手文献实验配置中。 |
| 单标量奖励与安全约束 | Cartpole 对照与 CMDP 扩展提及约束 | 本工作台推断：多目标与硬安全约束需引入 CMDP（带约束 MDP）或模仿与逆强化学习（Inverse Reinforcement Learning），单纯调整 9 项加权惩罚难以消除真机高动态冲击风险。 |

---

## 原文摘录与一手信源存证

> Sutton & Barto 教材（第 3 章）用一个四参数的\*\*动力学函数\*\* \$p(s',r\\mid s,a)\\doteq\\Pr\\\{S\_t=s',R\_t=r\\mid S\_\{t-1\}=s,A\_\{t-1\}=a\\\}\$ 同时刻画下一状态与奖励，对每个 \$(s,a)\$ 有 \$\\sum\_\{s',r\}p(s',r|s,a)=1\$；由它可导出 \$p(s'|s,a)\$、\$r(s,a)\$、\$r(s,a,s')\$，两种写法等价。
> — 原文摘录，文字段落 1；证据 `digest-material-770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c-excerpt-1@2`

> 50 Hz 下 \$\\gamma=0.99\$ 大约 2 s；200 Hz 下只剩约 0.5 s。运控里随控制频率一起改 \$\\gamma\$，否则策略会「变短视」。
> — 原文摘录，文字段落 2；证据 `digest-material-770ec9993b025305ae1689200ec430d6d78626009585200e002a07779124814c-excerpt-2@2`

一手材料：

- Reinforcement Learning: An Introduction (2nd ed., Ch. 3 Finite MDPs) · Richard S. Sutton & Andrew G. Barto · [原站](http://incompleteideas.net/book/the-book-2nd.html) · [主体档案：Richard S. Sutton](../entities/people/Richard%20S.%20Sutton.md) · [本地原件](../../../raw/5569c63e1d51d2a0588587e1ec3fbc8d54d73200e9d72ed83ed5b11b22304941)
  材料版本 `digest-material-5569c63e1d51d2a0588587e1ec3fbc8d54d73200e9d72ed83ed5b11b22304941@1`；获取方式 `official_html_and_book_digest`。
  > sources cited in the book (Many thanks to Daniel Plop!) — 原文提取
  > Latex Notation -- Want to use the book's notation in your own work? — 原文提取
- Proximal Policy Optimization Algorithms (arXiv:1707.06347) · OpenAI (Schulman et al.) · [原站](https://arxiv.org/abs/1707.06347) · [主体档案：John Schulman](../entities/people/John%20Schulman.md) · [本地原件](../../../raw/657aa2af5c41bee0c9d9c16a7cff2fb1d247139faa88a91a93ff82f8d51410a7)
  材料版本 `digest-material-657aa2af5c41bee0c9d9c16a7cff2fb1d247139faa88a91a93ff82f8d51410a7@1`；获取方式 `arxiv_abs_and_search_verified`。
  > Abstract:We propose a new family of policy gradient methods for reinforcement learning, which alternate between sampling data through interaction with the environment, and optimizing a "surrogate" objective function using stochastic gradient ascent. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning (arXiv:2109.11978) · ETH RSL / NVIDIA · [原站](https://arxiv.org/abs/2109.11978) · [主体档案：ETH Robotic Systems Lab (RSL)](../entities/labs/ETH%20Robotic%20Systems%20Lab%20%28RSL%29.md) / [主体档案：leggedrobotics](../entities/labs/leggedrobotics.md) / [主体档案：Nikita Rudin](../entities/people/Nikita%20Rudin.md) · [本地原件](../../../raw/cf8f9db53a38c202373fee54a3c0d56d747268cfbf25a01f7f20b09de7b604dc)
  材料版本 `digest-material-cf8f9db53a38c202373fee54a3c0d56d747268cfbf25a01f7f20b09de7b604dc@1`；获取方式 `arxiv_ar5iv_full_text`。
  > In this work, we present and study a training set-up that achieves fast policy generation for real-world robotic tasks by using massive parallelism on a single workstation GPU. — 原文提取
  > Thousands of robots learning to walk in simulation. — 原文提取

归属与范围：本导读以 Richard S. Sutton & Andrew G. Barto《Reinforcement Learning: An Introduction》(2nd ed., Ch. 3)、John Schulman et al. (arXiv:1707.06347) 与 Nikita Rudin et al. (arXiv:2109.11978) 为一手核心出处；Robotics\_Notebooks (ImChong) 的 mdp.md 与 embodied-rl-minimal-closed-loop.md 作为结构整理与触发线索。

来源缺口：

- `unavailable`：Sutton & Barto 全书 PDF（RLbook2020.pdf，548 页）及 Schulman et al. (arXiv:1707.06347) 完整 PDF 本轮未直采入库；第 3 章、§17.3 与 PPO Table 3 超参已通过官网主页、arXiv 摘要页及网页检索交叉核实后生成快照入库，全本 PDF 待按需补采。 [线索](http://incompleteideas.net/book/RLbook2020.pdf)
- `not_disclosed`：原笔记引用的二级中文博客（wechat\_robotshub\_ppo\_locomotion\_fundamentals.md）及社区经验值 0.995 未披露可直查的一手实验消融表。

[返回赛道总览](../赛道总览.md#digest-770ec9993b025305) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
