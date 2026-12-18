---
title: "SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）"
type: blog_digest
sector: "具身智能"
source: "UC Berkeley BAIR · HybridRobotics"
published_at: "2026-10-20"
raw_sha256: "03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32"
material_version: "digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32@1"
origin_url: "https://supermimic.github.io/"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/bV_nfKU6a_8pcxeGFALI1w"
trigger_title: "CoRL2026 SuperMimic：用世界模型加速人形机器人控制"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8804
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "SuperMimic", "entity": "UC Berkeley HybridRobotics", "mechanism": "在线采集仿真转移拟合单一可微 MLP 世界模型，采用 SHAC 沿 32 步想象轨迹反向传播一阶梯度，并由 Critic 引导长期回报更新全身策略。", "metric_or_tradeoff": "单张 H100 训练 3 小时归一化回报超 0.90，较 SONIC 减少超 1000 倍 GPU-h，但拟合依赖仿真特权状态。", "source_url": "https://supermimic.github.io/"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "SuperMimic-GenCoord-G1", "entity": "UC Berkeley HybridRobotics", "mechanism": "以单一通用策略在广义坐标或最大坐标表征下统一跟踪大规模人类动作库，省去分动作专家策略训练与师生蒸馏阶段。", "metric_or_tradeoff": "2 张 H100 训练 9.8 小时在 129,514 条 BONES-SEED 动作上达成 0 失败（SONIC 失败 179 条），零样本迁移至真机 Unitree G1。", "source_url": "https://github.com/HybridRobotics/supermimic"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "SuperMimic World Model", "entity": "UC Berkeley HybridRobotics", "mechanism": "不对物理仿真器求导，直接对 MuJoCo Warp 非光滑接触转移拟合可微动力学与连续终止概率，在 TF32 精度下执行高速想象推演。", "metric_or_tradeoff": "50 Hz 控制步长下想象 rollout 较 MuJoCo Warp 快 10 倍以上，1 h 至 264 h 数据扩增时预测误差稳定在 0.007-0.011。", "source_url": "https://arxiv.org/abs/2610.28480"}]
---

<a id="digest-03109bfc4a15336d"></a>
# SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（单可微世界模型扩展人形全身控制）

2026-10-20 · UC Berkeley BAIR · HybridRobotics · 有来源缺口

[本地原件归档](../../../raw/03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32) · 固定材料版本 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32@1` · [一手原站](https://supermimic.github.io/) · [触发线索（human five）](https://mp.weixin.qq.com/s/bV_nfKU6a_8pcxeGFALI1w)

## 观点

- 观点：SuperMimic 用单一可微 MLP 世界模型吸收人形机器人共享刚体动力学，以一阶解析梯度绕开仿真器求导与大集群采样，==将通用全身动作跟踪训练算力压低超 1,000 倍，单张 H100 训练 3 小时即超越 128 卡 L40 训练 7 天的 SONIC 基线==。
- 定义：UC Berkeley HybridRobotics 发布的模型辅助强化学习框架，结合 MuJoCo Warp 采样与 SHAC 想象反向传播训练单一通用控制策略。
- 背景与归属：Qiayuan Liao 等发表于 CoRL 2026（Oral），代码以 Apache-2.0 协议开源，属人形全身运动控制基础研究。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: A learned differentiable world model trains a humanoid whole-body controlle…](assets/auto_pdf_03109bfc_fig1.webp)
![原论文 p.4 · Figure 2: SuperMimic training loop. (1) The current policy πθ collects transitions in…](assets/auto_pdf_03109bfc_fig2.webp)
![原论文 p.7 · Figure 3: SuperMimic surpasses SONIC’s tracking return with far fewer GPU-hours. (a)…](assets/auto_pdf_03109bfc_fig3.webp)
![原论文 p.7 · Figure 4: In controlled comparisons, SuperMimic reaches a higher return sooner than P…](assets/auto_pdf_03109bfc_fig4.webp)
![原论文 p.8 · Figure 5: Imagined rollouts are fast and differentiable. (a) On an H100, over the bat…](assets/auto_pdf_03109bfc_fig5.webp)
![原论文 p.9 · Figure 6: One general motion tracker, trained through the learned world model, transf…](assets/auto_pdf_03109bfc_fig6.webp)
![原论文 p.9 · Figure 7: The policy with the RL-trained velocity encoder tracks step commands more a…](assets/auto_pdf_03109bfc_fig7.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

通用人形机器人动作跟踪迈向十万级动作库时，视觉社区已缓解数据来源，前序工作 BeyondMimic 解决了多动作通用策略训练，剩下最后一道硬门槛是算力墙。三条既有路线各自卡死在不同物理与优化瓶颈上：
- 集群级无模型 PPO（以 SONIC 为代表）：直接在刚体仿真器内靠零阶蒙特卡洛采样估计策略梯度 → 样本利用率低，须动用 128 张 L40 GPU 跑满 168 小时（约 21,000 GPU-h） → ==即便耗费万卡时级算力，在 129,514 条动作测试集上仍出现 179 条失败==。
- 可微物理仿真器直训：试图让梯度直接穿过刚体碰撞求解器 → 地面足端接触属非光滑阶跃物理，易触发梯度爆炸或消失，工程上难以稳定扩展至海量接触动作。
- 世界模型内跑 PPO（PPO-WM）：虽用神经网络替代仿真器加速 rollout，但仍沿用零阶策略梯度 → 达到同等回报所需想象步数比一阶解析梯度多约 64 倍。

SuperMimic 的破局假设极简：数十万条人类动作形态迥异，但执行动作的人形本体共享同一套刚体动力学。因此只需训练一个轻量 MLP 可微世界模型（Differentiable World Model，即用连续可导神经网络近似下一帧物理状态与跌倒概率的动力学代理）吸收共享动力学，再配合 SHAC（Short-Horizon Actor-Critic，短视界行动者-评论家算法，沿世界模型雅可比矩阵反向传播一阶解析梯度更新策略，同时用 Critic 估计推演窗口之外的长期回报），即可同时绕开非光滑仿真器求导与低效零阶采样。

## 单一可微世界模型与 SHAC 在线同步闭环

系统采用单闭环双学习器在线同步迭代，梯度全程不穿过物理仿真器：
1. 仿真采样：策略在刚体引擎 MuJoCo Warp 中以 50 Hz 控制频率（每步拆为 4 个 5 ms 物理子步）执行带探索噪声的动作，将状态转移写入定长回放缓冲区（Replay Buffer，滚动保存近期交互样本的内存队列）。
2. 动力学拟合：从回放窗口持续更新 MLP 世界模型，同步预测下一状态与连续终止概率（以连续存活权重替代离散摔倒截断，保持全程可微）。
3. 想象更新：策略在世界模型内展开 32 步想象推演，以 SHAC 反向传播一阶解析梯度更新策略，由 Critic 补足 32 步视界之外的远期价值。

四项可量化杠杆共同撑起千倍算力降幅：
- 动力学均摊：数据规模从 1 小时扩至 264 小时，世界模型 8 步预测误差稳定维持在 0.007–0.011 区间，新增动作持续喂养共享动力学而无须成比例扩容模型。
- 推演加速：在 TF32 精度与实际批大小（2k–16k 并行环境）下，世界模型想象 rollout 速度较 MuJoCo Warp 快 10 倍以上，64k 并行环境时差距拉大至 62 倍。
- 一阶梯度效率：LAFAN1 走跑冲刺对比显示，SHAC 达到 PPO-WM 同等训练回报所需想象步数减少约 64 倍。
- Critic 抗扰收益：引入 Critic 后 16 步想象即可匹配无 Critic 的 32 步回报；静态 T-pose 承受 0.5–4 m/s 速度推力测试中，带 Critic 策略 0.5–2.4 s 恢复稳定，无 Critic 策略在 0.5 m/s 即持续踉跄并于 4 m/s 跌倒。
- 物理泛化实证：在线 Web 演示中关闭控制策略后，即便训练不含零动作样本，世界模型仍准确预测倒地；刹车瞬间将地面摩擦系数降至 0.3，模型同样准确预测足部打滑。

## 129,514 条动作基线对照、真机迁移与开源栈

在过滤后的 129,514 条 BONES-SEED 动作集（264.56 小时）上对标 SONIC 开源权重：

| 指标 | SONIC（开源权重） | SuperMimic（1×H100 · 3 h） | SuperMimic（2×H100 · 9.8 h） |
| --- | --- | --- | --- |
| 训练范式与硬件 | 无模型 PPO · 128 张 L40 | SHAC + 世界模型 · 1 张 H100 | SHAC + 世界模型 · 2 张 H100 |
| 挂钟时长 / GPU-h | 168 h / 约 21,000 GPU-h | 3 h（快超 50 倍）/ 3 GPU-h | 9.8 h / 19.6 GPU-h |
| 训练动作数据 | 611 h（完整集） | 264.56 h（BONES-SEED 公开子集） | 264.56 h（BONES-SEED 公开子集） |
| 归一化回报 / 失败数 | 0.90 / 179 条失败 | >0.90 / 25 条失败 | 高于单卡 / 0 条失败 |

- 失败动作拆解：SONIC 在全部 44 条空翻（360°/180°/90°）、22 条侧滚翻与 8 条舞蹈动作上全军覆没，另在 24 条立定跳远失手 15 条、10 条交叉腿失手 9 条、99 条躺卧起立失手 28 条；SuperMimic 单卡 3 h 将总失败压至 25 条（空翻 1、侧滚翻 2、躺卧起立 8、其余 14），双卡 9.8 h 归零。
- 真机迁移与开源生态：完全在想象空间训练出的单一策略可零样本部署至真实 Unitree G1 执行高难度杂技动作；仓库 `HybridRobotics/supermimic`（292 次提交，超 2.3k 星标）基于 `mjlab` 与 `mjlab_research`（Python 3.13 / uv），提供广义坐标表征（GenCoord，以关节角描述运动链）与最大坐标表征（MaxCoord，直接追踪各连杆世界坐标）两套配置；社区已出现 2.5 小时复现、PH 1 约 2 小时数据集不到 3 分钟速通及 700 块肌肉生物力学迁移；实验室正向 100 物体灵巧搬运、安全受限 RL 与无视觉地形动力学估计拓展。

## 工程边界与可复现条件

| 核查项 | 原文口径 | 一手实证与边界 |
| --- | --- | --- |
| 算力与数据对标 | 算力压低超 1,000 倍 | 本工作台核查：数据少 2.3 倍（264.56h 对 611h），H100 算力高于 L40（0.74 倍 FP32 / 5.5 倍 Tensor Core），但仍远不足以解释 7,200 倍 GPU-h 差，核心增益确来自方法。 |
| 零失败评测边界 | 129,514 条动作 0 失败 | 本工作台核查：属训练集内覆盖评测，固定摩擦系数 1.0 且无域随机化与观测噪声，不等同于分布外姿态泛化率（作者指出 OOD 泛化需靠 actor 架构正交升级）。 |
| 3 小时统计口径 | 单卡 3 小时达标 | 本工作台核查：含采样、世界模型拟合与策略更新完整闭环，不含训练后评测耗时；单卡仍留 25 条失败，双卡 9.8 h 方实现零失败。 |
| 真实世界直训前提 | 可拓展至真机动力学拟合 | 本工作台核查：当前依赖仿真特权状态（完整无噪关节/接触/位姿真值），作者明确真机直训需千台真机配千套动捕系统提供特权观测。 |

---

## 原文摘录与一手信源存证

> 相比当时最先进的方法，我们将训练所需的 GPU 小时数降低了三个数量级。
> — 原文摘录，文字段落 1；证据 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32-excerpt-1@3`

> 因此，SuperMimic 可以在一张 GPU 上用三个小时完成训练，而 SONIC 使用超过一百张 GPU 训练了一周。
> — 原文摘录，文字段落 2；证据 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32-excerpt-2@3`

一手材料：

- SuperMimic Official Project Page & Compute Accounting FAQ · UC Berkeley BAIR · SuperMimic · [原站](https://supermimic.github.io/) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：UC Berkeley Hybrid Robotics Lab](../entities/labs/UC%20Berkeley%20Hybrid%20Robotics%20Lab.md) · [本地原件](../../../raw/d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0)
  材料版本 `digest-material-d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0@1`；获取方式 `http_full_text`。
  > Humanoid whole-body control, trained with one differentiable world model. — 原文提取
  > SONIC, a state-of-the-art motion tracker, trains for 7 days on 128 GPUs. — 原文提取
- SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model · Qiayuan Liao, Pieter Abbeel, Koushil Sreenath et al. (UC Berkeley BAIR) · [原站](https://arxiv.org/abs/2610.28480) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：Qiayuan Liao](../entities/people/Qiayuan%20Liao.md) · [本地原件](../../../raw/beba569fed61f92d6d54d6581c4fc0701862da6416310218f3ab26c831fd4e92)
  材料版本 `digest-material-beba569fed61f92d6d54d6581c4fc0701862da6416310218f3ab26c831fd4e92@1`；获取方式 `http_full_text`。
  > \[Page 2\] policies to track reference motion clips \[2\] drawn from large motion-capture (mocap) datasets \[1\]. — 原文提取
  > \[Page 4\] (1)Collect data (2)Fit world model (3)Improve policy Replay bufferB Sim πθ gt at+ϵt ot+1 (st,a t+ϵt,ξ) fω LWM (Eq. 1) ˆsj sj ∇ω (s0,a 0:k−1,ξ) fω πθ gt ˆJ(θ) (Eq. — 原文提取
- HybridRobotics/supermimic: Official Open-Source Code Repository · BAIR (UC Berkeley) · HybridRobotics · [原站](https://github.com/HybridRobotics/supermimic) · [主体档案：HybridRobotics](../entities/labs/HybridRobotics.md) / [主体档案：Qiayuan Liao](../entities/people/Qiayuan%20Liao.md) · [本地原件](../../../raw/25a0989d24e0bc70a9eabd927a67682b3e9a94d5f4a239a41f3670c571fad709)
  材料版本 `digest-material-25a0989d24e0bc70a9eabd927a67682b3e9a94d5f4a239a41f3670c571fad709@1`；获取方式 `http_full_text`。
  > SuperMimic trains a humanoid whole-body motion tracker with one differentiable world model, built on mjlab. — 原文提取
  > Humanoid whole-body motion tracking with one differentiable world model. — 原文提取

归属与范围：已穿透定位上游一手信源，包括 CoRL 2026 Oral 论文（arXiv:2610.28480，2026-10-20 首版提交，2026-11-19 v3 更新）、官方项目页与算力核算 FAQ（supermimic.github.io）以及 Apache-2.0 开源代码库（HybridRobotics/supermimic），并核验全部量化数据、评测口径与开源实现细节。

来源缺口：

- `not_disclosed`：官方项目页与论文未披露 SONIC 在 L40 集群与 SuperMimic 在 H100 单卡上的实际算力峰值利用率，以及真机 Unitree G1 端侧推理延迟与大样本实机成功率。 [线索](https://supermimic.github.io/)
- `not_disclosed`：129,514 条动作对比基准全部来自双方训练集内部，公开数据未提供大规模未见分布外（OOD）动作库的量化失败率对比。 [线索](https://supermimic.github.io/)
- `unverified_claim`：实体关系入库跳过 (HybridRobotics --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (Qiayuan Liao --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-03109bfc4a15336d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
