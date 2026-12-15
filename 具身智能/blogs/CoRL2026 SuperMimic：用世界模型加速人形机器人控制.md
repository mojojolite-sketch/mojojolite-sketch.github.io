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


<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: A learned differentiable world model trains a humanoid whole-body controlle…](assets/auto_pdf_03109bfc_fig1.webp)
![原论文 p.4 · Figure 2: SuperMimic training loop. (1) The current policy πθ collects transitions in…](assets/auto_pdf_03109bfc_fig2.webp)
![原论文 p.7 · Figure 3: SuperMimic surpasses SONIC’s tracking return with far fewer GPU-hours. (a)…](assets/auto_pdf_03109bfc_fig3.webp)
![原论文 p.7 · Figure 4: In controlled comparisons, SuperMimic reaches a higher return sooner than P…](assets/auto_pdf_03109bfc_fig4.webp)
![原论文 p.8 · Figure 5: Imagined rollouts are fast and differentiable. (a) On an H100, over the bat…](assets/auto_pdf_03109bfc_fig5.webp)
![原论文 p.9 · Figure 6: One general motion tracker, trained through the learned world model, transf…](assets/auto_pdf_03109bfc_fig6.webp)
![原论文 p.9 · Figure 7: The policy with the RL-trained velocity encoder tracks step commands more a…](assets/auto_pdf_03109bfc_fig7.webp)
<!-- primary-visual-gallery:end -->

## 观点
- 观点：SuperMimic 用单一可微 MLP 世界模型复用人形共享动力学，将通用全身动作跟踪训练算力压低超 1000 倍，单张 H100 三小时超越 128 卡集群基线。
- 定义：UC Berkeley 发布的模型辅助强化学习框架，以 SHAC 穿过可微世界模型反向传播，跳过可微仿真器与师生蒸馏瓶颈。
- 背景与归属：利益披露为 UC Berkeley HybridRobotics 学术开源（Qiayuan Liao 等，CoRL 2026 Oral），属具身控制基础研究。

## 架构机制：单一可微世界模型与 SHAC 闭环

通用 Humanoid 底层动作跟踪走向规模化面临数据、多动作训练方法与算力三道关卡：视觉社区已解决数据问题，UC Berkeley 前序工作 BeyondMimic 解决了多动作通用训练方法，CoRL2026 SuperMimic 聚焦移除算力瓶颈。海量人类动作形态迥异，但执行动作的机器人本体共享同一套刚体动力学，SuperMimic 据此用单一可微 MLP 世界模型吸收共享动力学，取代昂贵的专用策略蒸馏或大集群无模型 PPO 训练。

训练闭环在线同步迭代，分为三步：
1. 仿真采样：当前策略在标准刚体仿真器 MuJoCo Warp 中执行带探索噪声的动作，以 50 Hz 控制步长（每步 4 个 5 ms 子步）采集状态转移写入定长回放缓冲区。
2. 模型拟合：用回放窗口持续更新 MLP 可微世界模型，同步预测下一时刻状态与连续终止概率（维持存活权重可微），全程不对仿真器求导，兼容非光滑接触物理。
3. 想象更新：策略在世界模型中执行 32 步想象推演，采用 SHAC 沿世界模型雅可比矩阵反向传播一阶解析梯度更新策略，由 Critic 引导推演窗口之外的长期回报。

该闭环带来三项可量化效率来源：
- 动力学均摊：数据规模从 1 小时扩增至 264 小时，世界模型预测误差稳定维持在 0.007–0.011 区间，达成目标回报所需 GPU 小时数增长缓慢。
- 推演加速：在训练实际使用的批次大小与 TF32 精度下，世界模型想象 rollout 速度较 MuJoCo Warp 快 10 倍以上。
- 一阶梯度收益：相比在同一世界模型上运行 PPO（PPO-WM），SHAC 达到同等训练回报所需想象步数减少约 64 倍。
- Critic 抗扰作用：引入 Critic 后，16 步想象窗口即可匹配无 Critic 的 32 步回报；静态 T-pose 承受 0.5–4 m/s 速度推力测试中，带 Critic 策略在 0.5–2.4 s 内恢复稳定，无 Critic 策略在 0.5 m/s 即持续踉跄并在 4 m/s 跌倒。

浏览器端在线 Web 演示进一步验证了世界模型的物理泛化能力：关闭控制策略后，即便训练数据不含零动作轨迹，世界模型仍准确预测机器人倒地；当刹车瞬间将地面摩擦系数下调至 0.3，世界模型可预测足部打滑。

## 算力与覆盖率实测：单卡 3 小时对比 128 卡集群

官方项目页在过滤后的 129,514 条 BONES-SEED 动作集（264.56 小时）上，将 SuperMimic 与集群级无模型基线 SONIC 的开源权重进行横向对标：

| 指标 | SONIC（开源权重） | SuperMimic（1 卡 × 3 h） | SuperMimic（2 卡 × 9.8 h） |
|---|---|---|---|
| 训练范式 | 仿真器内无模型 PPO | 单一可微世界模型反向传播（SHAC） | 单一可微世界模型反向传播（SHAC） |
| 训练硬件 | 128 张 NVIDIA L40 GPU | 1 张 NVIDIA H100 GPU | 2 张 NVIDIA H100 GPU |
| 挂钟训练时长 | 168 h（7 天） | 3 h（提速超 50 倍 / 约 56 倍） | 9.8 h |
| 累计 GPU-h | 约 21,000 GPU-h | 3 GPU-h（压低超 1000 倍 / 约 7200 倍） | 19.6 GPU-h |
| 训练动作数据 | 611 h（完整集） | 264.56 h（BONES-SEED 公开子集） | 264.56 h（BONES-SEED 公开子集） |
| 归一化回报（0–1） | 0.90 | 大于 0.90 | 高于单卡 3 h 检查点 |
| 129,514 条动作失败数 | 179 条 | 25 条 | 0 条 |

在高规模动作库下，99.9% 的成功率仍对应逾百次失误。按动作类别拆解，SONIC 开源权重在全部 44 条空翻（360°、180°、90°）、全部 22 条侧滚翻与全部 8 条舞蹈动作上全数失败，另在 24 条立定跳远中失败 15 条、10 条交叉腿中失败 9 条、99 条躺卧起立中失败 28 条；SuperMimic 单卡 3 小时即把总失败数压至 25 条（空翻 1 条、侧滚翻 2 条、躺卧起立 8 条、其余动作 14 条），双卡 9.8 小时在全部 129,514 条动作上实现零失败。

## 开源工程栈、真机迁移与社区扩展

- 开源仓库规格：HybridRobotics/supermimic 以 Apache-2.0 协议开源完整提交历史（292 次提交，逾 2.3k 星标），基于 mjlab（需同级克隆 mjlab_research）与 Python 3.13 / uv 构建，内置广义坐标表征（SuperMimic-GenCoord-G1）与最大坐标表征（SuperMimic-MaxCoord-G1）两套任务配置，代码致谢 ControlVAE、robotic_world_model 与 DreamerV3。
- 真机零样本迁移：完全在世界模型想象中训练出的单一通用策略，无需逐动作微调即可零样本部署至真实 Unitree G1 执行多类高难度杂技动作。
- 社区复现与延伸：代码尚未公开前已有学生凭论文细节在 2.5 小时内完成复现，发布后 20 天社区产出超 200 条跟进帖；社区将其发展为类似 Karpathy nanochat 的速通挑战，在约 2 小时体量的 PH 1 动作集上不到 3 分钟完成训练；亦有研究者将其迁移至 700 块肌肉的类人生物力学模型，以及去掉参考动作后的稀疏奖励操作任务。
- 实验室后续方向：团队已将框架拓展至全尺寸 Humanoid 灵巧手搬运（单策略单模型处理 100 种物体）、无似然约束下的策略替换与受限强化学习安全控制、以及无视觉输入机器人的自身状态与地形动力学先验估计。Qiayuan Liao 在问答中指出，面向未见身体姿态的分布外泛化主要依赖 actor 网络架构设计，可与 SuperMimic 框架正交组合。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 算力与数据对标 | 降低三个数量级（超 1000 倍） | 本工作台核查：数据少 2.3 倍（264.56h 对 611h），H100 峰值达 L40 的 0.74 倍 FP32/5.5 倍 Tensor Core，仍难解释 7200 倍 GPU-h 差距。 |
| 零失败评测范围 | 超十万动作零失败 | 本工作台核查：129,514 条动作均属训练集内覆盖测试，固定摩擦 1.0 且无域随机化与观测噪声，不代表分布外泛化率。 |
| 3 小时统计边界 | 单卡 3 小时完成训练 | 本工作台核查：含仿真采样、世界模型拟合与策略更新完整闭环，不含训练后检查点评测耗时；单卡失败 25 条，双卡 9.8 小时 0 失败。 |
| 真实世界直训前提 | 可迁移至真实世界拟合 | 本工作台核查：依赖仿真特权状态，作者明确真实世界直训需千台真机配千套动捕系统提供特权状态。 |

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
