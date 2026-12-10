---
title: "CoRL2026 SuperMimic：用世界模型加速人形机器人控制"
type: blog_digest
sector: "具身智能"
source: "UC Berkeley BAIR · CoRL 2026 Oral & HybridRobotics"
published_at: "2026-11-11"
raw_sha256: "03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32"
material_version: "digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32@1"
origin_url: "https://github.com/HybridRobotics/supermimic"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/bV_nfKU6a_8pcxeGFALI1w"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8804
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "SuperMimic Open-Source Stack", "entity": "BAIR / HybridRobotics", "mechanism": "基于 mjlab_research 开源 GenCoord 与 MaxCoord 两套 G1 任务，用简单可微 MLP 世界模型替代可微物理引擎做短时域 BPTT。", "metric_or_tradeoff": "避开物理引擎反向传播高开销并于 20 天内促成 200+ 跟进（PH1 <3 分钟速通）；仍强依赖仿真特权态而难在真机直接拟合。", "source_url": "https://github.com/HybridRobotics/supermimic"}]
---

<a id="digest-03109bfc4a15336d"></a>
# CoRL2026 SuperMimic：用世界模型加速人形机器人控制

2026-11-11 · UC Berkeley BAIR · CoRL 2026 Oral & HybridRobotics · 有来源缺口

[本地原件归档](../../../raw/03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32) · 固定材料版本 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32@1` · [一手原站](https://github.com/HybridRobotics/supermimic) · [触发线索（human five）](https://mp.weixin.qq.com/s/bV_nfKU6a_8pcxeGFALI1w)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==SuperMimic 是什么（核心定义）==：一种面向人形机器人全身动作跟踪的在线模型强化学习框架，用单个随策略同步更新的可微 MLP 世界模型替代可微物理引擎或大规模无模型 PPO 采样器，并在短时域想象轨迹上执行 SHAC 解析梯度反向传播，从而将全身控制训练从百卡多日集群压缩至单卡数小时。
- 背景与归属：核心工作由 UC Berkeley BAIR 与 Hybrid Robotics Lab（Qiayuan Liao 一作，Koushil Sreenath、Pieter Abbeel 等联合团队）完成并斩获 CoRL 2026 最佳论文奖（Best Conference Paper Award, Oral O7）；本篇对应 2026-11-11 会议现场报告实录，且实验室组织 HybridRobotics 已于 2026-11-10 在 GitHub 以 Apache-2.0 协议开源完整代码及提交历史（HybridRobotics/supermimic 与 HybridRobotics/mjlab_research），项目主页为 supermimic.github.io。
- 核心实证与边界：基准性能与预印本完全一致——1 张 NVIDIA H100 训练 3 小时（3 GPU-h）即超越 SONIC（128 张 L40 训 168 小时 / 约 21,000 GPU-h）的 0.90 归一化回报，2 张 H100 训练 9.8 小时在 129,514 段 BONES-SEED（264.56 小时）动作库上达成 0/129,514 失败（vs 3 小时 25/129,514 失败与 SONIC 179/129,514 失败）并完成 Unitree G1 零样本真机部署。现场报告新增实证为论文发布 20 天内引发超 200 项社区跟进、无开源代码条件下的 2.5 小时个人复现、PH1（约 2 小时动捕子集）不到 3 分钟的极速训练，以及浏览器端关闭策略仍可准确预测摔倒的反事实物理检验。实证边界在于 129,514 段零失败评测仅衡量训练集覆盖率（非分布外动作泛化），世界模型训练强依赖仿真特权状态，且 700 肌肉模型、稀疏奖励操作与 100 物体搬运等延伸尚属实验室演示阶段。

> 口径与利益披露：本材料为获奖一作 Qiayuan Liao 在 CoRL 2026 最佳论文 Oral 环节的现场技术演讲与开源发布宣讲，天然强调“算力瓶颈已被彻底移除”与社区快速扩散效应；其中未发表的实验室延伸方向（700 肌肉模型、100 种物体灵巧搬运等）与社区跟进统计尚属演讲口述与演示级别，仍需对应后续独立论文与基准验证。

### 一、CoRL 2026 新增披露与技术问答边界

#### 1. 开源工程栈落地：HybridRobotics/supermimic 与完整提交历史

- 填补此前代码开源缺口（本工作台核查）：工作区前序导读（2026-10-20）曾登记“官方尚未开放可复现的完整训练代码仓”缺口；随着 2026-11-10 HybridRobotics/supermimic（Apache-2.0 协议）及配套 HybridRobotics/mjlab_research 公开，训练与回放管线已可直接复现，仓库内置广义坐标与最大坐标两套 G1 任务配置：SuperMimic-GenCoord-G1（广义坐标表征）与 SuperMimic-MaxCoord-G1（最大坐标表征），代码致谢明确标注借鉴自 ControlVAE（BSD-3-Clause）、robotic_world_model（Apache-2.0）与 DreamerV3（MIT），并完整保留了去年未借助 Coding Agent 编写的原始提交历史以供社区追溯架构演进。
- 浏览器端反事实检验（Policy Off 测试）：演讲现场在浏览器内直接运行学到的世界模型并拖动机器人躯干验证通用策略平衡恢复；为排除世界模型只是“死记硬背当前策略行为”的质疑，作者当场关闭策略输出（zero-action），虽然训练集中从未刻意采集零动作倒地样本，世界模型仍准确预测机器人摔倒在地，配合光滑地面（Friction 0.3）与标准仿真器对比，证明学到的是通用物理动力学先验。

#### 2. 论文发布 20 天内的社区扩散与实验室下游延伸

- 算力门槛下移触发的极速迭代：论文 2026-10-20 上线后，在官方尚未放码的 20 天内社区已产生超过 200 条跟进（over 200 posts follows），已有学生仅凭论文细节在 2.5 小时内完成复现；更有研究者将其当成类似 Karpathy nanochat 的“速通”基准，在包含约 2 小时动作数据的 PH1 数据集上将训练压到 3 分钟以内。
- 跨任务与跨形态延伸：由于 SuperMimic 无需计算策略似然（likelihood-free），易于替换各类策略结构并跳过繁琐的 Teacher-Student 蒸馏或直接网格搜索超参。社区与 BAIR 实验室内部已将该框架拓展至五条方向：① 迁移到拥有 700 块肌肉的类人生物力学模型（如 MS-Human-700 类超冗余驱动）；② 去掉参考动作输入，直接应用于稀疏奖励下的灵巧操作任务；③ 让全尺寸人形用灵巧手搬运物体，实现单个策略与世界模型覆盖 100 种物体；④ 将安全约束写为 Constrained RL 并接高层优化；⑤ 在无视觉输入盲走人形上，用快速可微世界模型充当本体状态与地形估计的动力学先验。

#### 3. 现场 Q&A 揭示的三大物理与工程边界

- 为何不用可微仿真器而用 MLP 世界模型：Qiayuan Liao 明确指出，可微物理引擎在穿越密集刚体接触时的反向传播算力代价极高，而 SuperMimic 的世界模型只是简单 MLP，雅可比反向传播成本极低（此前论文测算在 2k–16k 批大小下推演比 MuJoCo Warp 快 10 倍以上，相比 PPO-WM 想象步数降约 64 倍，且在 1–264 小时数据缩放下 8 步预测误差稳定在 0.007–0.011）。
- 能否直接在真实世界训练可微世界模型：面对“若有充裕资金买 1,000 台真机能否直接现实拟合”的提问，演讲者给出硬条件——必须同时配备 1,000 套动作捕捉系统以获取无遮挡的特权状态信息（privileged state），即当前世界模型仍强依赖仿真提供的完整状态观测。
- 分布外（OOD）构型失衡的应对：当操作任务将机器人带入未见过的身体姿态时，泛化能力仍主要取决于 Actor 网络设计与底层跟踪器架构；SuperMimic 作为高效优化底座与鲁棒动作跟踪方法（如后续结合其他全身稳健表征或跨本体工作 MorphMimic）互不冲突、可直接正交叠加。

### 二、与库内前序 SuperMimic / MorphMimic 档案的增量对齐（本工作台核查）

- 核心口径完全对齐，不重复记账（本工作台核查）：本篇披露的 1 GPU × 3h（3 GPU-h）vs SONIC 128 GPU × 7 天（约 21,000 GPU-h）、3 小时后失败动作 <30 个（论文精确为 25 个，其中 44 个翻滚失败 1 个、22 个侧滚失败 2 个）、继续训练超十万动作 0 失败（论文为 2 卡 H100 × 9.8h 覆盖 129,514 段，SONIC 失败 179 段）以及 99.9% 成功率在十万级库上仍意味着上百次失败，与站内 2026-10-20《SuperMimic》精读及 2026-10-25《MorphMimic》（Caltech & Georgia Tech，3×H100 NVL 5h26m / 16.3 GPU-h 统一 G1、X2 Ultra 与 Booster T2，共同集 128,786 段）数值完全咬合。本篇的实质信息增量在于补齐代码开源仓（HybridRobotics/supermimic）、工程任务 ID、20 天 200+ 社区跟进与 700 肌肉/无参考操作等新前沿分支。

### 横向对比

| 阶段 / 演化版本 | 核心载体与数据规模 | 算力成本与代表效率 | 物理覆盖与关键约束边界 |
| :--- | :--- | :--- | :--- |
| SuperMimic 预印本（2026-10-20） | arXiv:2610.28480；264.56h BONES-SEED（129,514 段） | 1×H100 3h 超 SONIC（21,000 GPU-h）；2×H100 9.8h 达成 0 失败 | 当时代码尚未公开；平地动捕复现、无外力推搡、129K 为训练集覆盖评测 |
| MorphMimic 跟进（2026-10-25） | 三机型共同集 128,786 段；125 维形态描述符 + FiLM | 3×H100 NVL 5h26m（16.3 GPU-h，高于三专模合计 13.9 GPU-h） | 跨 G1 / X2 Ultra / Booster T2 共享策略，真机仅完成 G1 验证 |
| SuperMimic CoRL Oral 与开源（2026-11-10/11） | HybridRobotics/supermimic（GenCoord/MaxCoord-G1）+ mjlab_research | 20 天 200+ 社区跟进；2.5h 无码复现；PH1（2h）<3 分钟速通 | 代码与完整提交历史开源；延伸至 700 肌肉模型、稀疏奖励操作与 100 物体，真机仍依赖仿真特权态 |

### 核心观点

- ==观点==：==CoRL 2026 现场真正把 SuperMimic 从“单篇高效算法”推成“行业底座原语”的，是它与 mjlab_research 同步开源后将人形运动跟踪实验压入分钟级（PH1 <3 分钟）与个人学生 2.5 小时复现门槛==；本工作台推断，随着计算瓶颈被 MLP 世界模型与短时域 BPTT 解除，人形全身控制下一步的稀缺壁垒将迅速回流到物理接触精细度（如 Unitree G1 推杆踝关节等真实传动约束）、复杂带力物体交互（100 物体灵巧操作）以及如何摆脱对动捕特权状态的依赖。

---

## 原文摘录与一手信源存证

> 相比当时最先进的方法，我们将训练所需的 GPU 小时数降低了三个数量级。每次我这么说，大家都会听成“三倍”，连我的导师也不例外。所以我想说清楚：是一千倍，不是三倍。
> — 原文摘录，文字段落 1；证据 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32-excerpt-1@2`

> 这里展示了大量不同的人类动作。它们差异很大，但执行这些动作的身体没有改变，它们共享同一套动力学。
> — 原文摘录，文字段落 2；证据 `digest-material-03109bfc4a15336de3ce34b4d023b54bd8b97819b21f87a293c1a83e1f8bda32-excerpt-2@2`

一手材料：

- HybridRobotics/supermimic: Official Open-Source Code Repository · BAIR (UC Berkeley) · HybridRobotics · [原站](https://github.com/HybridRobotics/supermimic) · [主体档案：HybridRobotics](../entities/labs/HybridRobotics.md) / [主体档案：Qiayuan Liao](../entities/people/Qiayuan%20Liao.md) · [本地原件](../../../raw/25a0989d24e0bc70a9eabd927a67682b3e9a94d5f4a239a41f3670c571fad709)
  材料版本 `digest-material-25a0989d24e0bc70a9eabd927a67682b3e9a94d5f4a239a41f3670c571fad709@1`；获取方式 `http_full_text`。
  > SuperMimic trains a humanoid whole-body motion tracker with one differentiable world model, built on mjlab. — 原文提取
  > Humanoid whole-body motion tracking with one differentiable world model. — 原文提取
- SuperMimic Official Project Page & Compute Accounting FAQ · UC Berkeley BAIR · SuperMimic · [原站](https://supermimic.github.io/) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) · [本地原件](../../../raw/d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0)
  材料版本 `digest-material-d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0@1`；获取方式 `http_full_text`。
  > Humanoid whole-body control, trained with one differentiable world model. — 原文提取
  > SONIC, a state-of-the-art motion tracker, trains for 7 days on 128 GPUs. — 原文提取

归属与范围：已定位 CoRL 2026 Oral O7 演讲关联的官方项目主页 supermimic.github.io 与同步开源仓库 HybridRobotics/supermimic（2026-11-10 创建，Apache-2.0，依赖 HybridRobotics/mjlab\_research）；与站内 2026-10-20 SuperMimic 精读及 2026-10-25 MorphMimic 精读逐项校对算力（1×H100 3h / 2×H100 9.8h vs SONIC 128×L40 168h）与失败率（179/25/0），聚焦开源任务配置与 20 天社区/实验室新进展并更新代码开源状态。

来源缺口：

- `unavailable`：CoRL 2026 Oral O7 现场演讲原声视频尚未直接提取英文字幕逐字稿，演讲现场的‘20 天内 200+ 社区跟进’、2.5 小时无码复现与实验室未发表延伸方向（700 肌肉模型、100 种物体灵巧搬运等）以现场实录转写为线索，具体指标待对应单篇论文发布后逐一核验。 [线索](https://supermimic.github.io/)
- `pending_verification`：HybridRobotics/supermimic 已于 2026-11-10 开源完整代码与提交历史（关闭此前代码未开源缺口），但 129,514 段零失败仍为训练集确定性仿真覆盖评测，未见动作泛化率与多随机种子真机连续稳定性日志仍待第三方复现验证。 [线索](https://github.com/HybridRobotics/supermimic)

[返回赛道总览](../赛道总览.md#digest-03109bfc4a15336d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
