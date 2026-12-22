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

## 观点

- 观点：==将物理仿真与策略梯度全驻留单卡 GPU，把四足机器人复杂地形训练从数十小时缩至二十分钟内==；极短采样视界须配套超时自举与课程方能收敛。
- 定义：大规模并行 Deep Reinforcement Learning（DRL，多层神经网络强化学习）指在单卡显存并行数千仿真实例以消除主机通信开销。
- 背景与归属：综合 Sutton & Barto《强化学习导论》、John Schulman（舒尔曼）PPO 论文及 ETH（苏黎世联邦理工）Marco Hutter（胡特）与 NVIDIA 的 Isaac Gym 论文。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1: Plots showing one term (i.e., a single timestep) of the surrogate function…](assets/auto_pdf_770ec999_fig1.webp)
![原论文 p.4 · Figure 2: Surrogate objectives, as we interpolate between the initial policy paramete…](assets/auto_pdf_770ec999_fig2.webp)
![原论文 p.7 · Figure 3: Comparison of several algorithms on several MuJoCo environments, training f…](assets/auto_pdf_770ec999_fig3.webp)
![原论文 p.7 · Figure 4: Learning curves from PPO on 3D humanoid control tasks, using Roboschool.](assets/auto_pdf_770ec999_fig4.webp)
![原论文 p.8 · Figure 5: Still frames of the policy learned from RoboschoolHumanoidFlagrun. In the ﬁ…](assets/auto_pdf_770ec999_fig5.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

强化学习将序贯决策抽象为马尔可夫决策过程（MDP）五元组 (S, A, P, R, gamma) 与四元转移分布 p(s', r | s, a)。状态转移要求满足马尔可夫性，即当前状态充分概括历史信息；一旦真实机器人遭遇传感器噪声、视野遮挡或地面摩擦未知，问题即退化为 POMDP（部分可观测马尔可夫决策过程，智能体仅能借观测历史或信念状态推断真实环境），工程上常借堆叠历史 Observations（观测值）或循环网络逼近完备状态。

智能体与环境的边界划定遵循控制权原则：凡智能体无法任意改写的物理部件——包括关节电机、底层 PD 控制器、机械连杆乃至奖励计算逻辑——皆归入环境，智能体仅输出目标关节角或力矩指令。通过引入零回报吸收态，有限回合与持续任务统一到折扣累计回报 G_t = sum gamma^k R_{t+k+1}，进而由贝尔曼期望方程 V^pi 与最优方程 V* 刻画价值函数。由于真实控制的状态空间极其庞大（即便西洋双陆棋也达约 10^20 量级），精确动态规划不可行，必须依靠无模型神经网络强化学习进行函数近似。

在时间尺度上，折扣因子 gamma 决定的有效视界 1/(1-gamma) 计量的是控制步数，对应物理秒数随控制频率变化：在 50 Hz 控制频率下 gamma=0.99 对应 2 秒（100 步），若提频至 200 Hz 而保持 gamma 不变，有效前瞻将骤缩至 0.5 秒。

## 从标准 PPO 到大规模 GPU 并行训练

Schulman 在 2017 年论文（arXiv:1707.06347）中提出的 Proximal Policy Optimization（PPO，近端策略优化算法，通过裁剪新旧策略概率比限制单步更新幅度以兼顾稳定性与样本效率）长期依赖 CPU 运行多进程物理仿真再经 PCIe 总线拷贝回 GPU 更新网络。由于 PCIe 传输开销最高可达 GPU 计算耗时的 50 倍，传统训练常需 12 至 120 小时。

Hutter 与 NVIDIA 团队（arXiv:2109.11978）借助 Isaac Gym 将 PhysX 刚体仿真与 PyTorch 神经网络共同置于单张 RTX A6000（配 i9-11900K）显存中，实现零主机拷贝的 Simulation Throughput（仿真吞吐量，单位时间内并行生成的环境交互步数）：

物理步进与策略推理全驻留 GPU 显存 → 消除 CPU-GPU 通信瓶颈 → 4,096 台机器人并行采样在 1,500 次更新内完成收敛

| 关键超参数与硬件开销 | 标准 PPO（MuJoCo 1M 基准） | 大规模并行 PPO（Isaac Gym 行走） |
| --- | --- | --- |
| 控制与仿真频率 | 单环境逐帧步进 | 50 Hz 策略（每次含 4 步 0.005 s 仿真） |
| 并行规模与采样批大小 | 1 环境 × 2,048 步 = 2,048 | 4,096 机器人 × 24 步 = 98,304 |
| Minibatch 与优化轮次 | 64 / 10 epochs | 24,576 / 5 epochs |
| 折扣、GAE 与裁剪参数 | gamma=0.99，lambda=0.95，clip=0.2 | gamma=0.99，lambda=0.95，clip=0.2 |
| 学习率策略 | 固定或线性衰减 3e-4 | 自适应学习率（目标 KL 散度 0.01） |
| 显存与训练耗时（A6000） | CPU 瓶颈明显，复杂地形需 12–120 小时 | 4,096 实例占 6 Gb 无头 / 9 Gb 渲染；平地 <4 分钟，崎岖地形 <20 分钟 |

实验显示吞吐量在 4,000 台机器人以内呈近似线性扩展；平地场景下 4,096 台机器人显存占用进一步降至 5 Gb（无头）与 7 Gb（渲染）。

## 短视界适配、自动课程与 Sim-to-real 迁移

把并行规模拉升三个数量级后，直接套用标准 PPO 会因采样几何结构改变而失效，论文为此引入三项关键工程改造：

- 短视界下界与批大小平衡：总批大小满足 B = n_robots * n_steps。若单机连续步数低于 25 步（0.5 秒；表 3 实测用 24 步），广义优势估计（GAE）难以回传延迟奖励；而机器人数过少会破坏样本独立同分布多样性，最优甜点区间落在 2,048–4,096 台机器人与 100k–200k 批大小。
- 超时自举（Time-out Bootstrapping）：单回合最长 20 秒，横跨多个 24 步采样批次。面对正常到达时间上限的截断回合（区别于摔倒碰撞终止），必须用评论家网络对末态估值进行自举回传，否则价值函数会产生系统性低估；开启该机制后评论家损失显著下降，总 Reward（奖励）提升 10% 至 20%。
- 游戏化自动地形课程与九项 Rewards（奖励函数项）：在 8m × 8m 网格区块内布置平地、0–25 度斜坡、0.1 m 崎岖面、正负 0.2 m 离散障碍与 Stairs（楼梯地形，踏面宽 0.3 m、台阶高度 5–20 cm）。机器人依指令速度达标率自动升降地形难度，配合包含速度跟踪、力矩与加速度惩罚及腾空时间的 9 项 Rewards，以及本体感知叠加 108 个局部高程采样点的 Observations。

自动地形难度分级 + 域随机化（摩擦 0.5–1.25 / 每 10 秒 ±1 m/s 外力推搡） → 结合 LSTM 执行器网络拟合电机滞后 → 策略零微调迁移至实体机器人

在瑞士苏黎世研发的四足平台 ANYmal（安尼玛，ETH 与 ANYbotics 推出的工业级四足机器人）C 型真机测试中，策略在最高 0.2 m 的 Stairs 上取得接近 100% 的 Success（通关成功率），并顺利泛化至 ANYmal B、加装机械臂增重 20% 的 ANYmal C、重量仅四分之一的 Unitree A1，以及补充单足支撑奖励后的双足机器人 Cassie。==真机激光雷达高程图噪声迫使工程团队将实测最高线速度从仿真中的 0.75 m/s 下调至 0.6 m/s==，反映出感知误差仍是 Sim-to-real 落地的现实约束。

## 交叉核查与口径边界

- 本工作台核查：论文正文表述“低于 25 步影响 GAE 收敛”，而表 3 标准并行配置实取 4,096 × 24 步（0.48 秒），属 0.5 秒阈值附近的工程折中，两者并无实质矛盾。
- 本工作台核查：部分二级解读提及 gamma=0.995，但核查 Schulman（2017）与 Rudin/Hutter（2021）两篇一手原稿，实际均采用 gamma=0.99 与 GAE lambda=0.95。
- 本工作台推断：标量加权 Rewards 适合在单卡上高效优化通用步态，但若面向核电巡检等硬安全约束场景，仍需引入约束马尔可夫决策过程（CMDP）或安全滤波层兜底，无法仅靠调参保证零违规。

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
