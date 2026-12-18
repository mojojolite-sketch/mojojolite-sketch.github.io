---
title: "SuperMimic（UC Berkeley BAIR / CoRL 2026）：单个可微世界模型将人形全身控制算力降低超 1,000 倍"
type: blog_digest
sector: "具身智能"
source: "BAIR (UC Berkeley) · SuperMimic (arXiv:2610.28480)"
published_at: "2026-10-20"
raw_sha256: "86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207"
material_version: "digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207@1"
origin_url: "https://arxiv.org/abs/2610.28480"
trigger_source: "BAIR"
trigger_url: "https://arxiv.org/abs/2610.28480"
trigger_title: "SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9686
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "SuperMimic", "entity": "BAIR", "mechanism": "用单个在线同步更新的确定性可微世界模型（MLP 2048×3，k=8 步自回归）对 H=32 步想象轨迹执行 BPTT 获取一阶策略梯度，辅以软存活权重与 GAE Critic 自举。", "metric_or_tradeoff": "1 张 H100 训练 3 小时（3 GPU-h）超越 128 张 L40 训 7 天的 SONIC（算力降 >1,000 倍）；确定性模型难拟合瞬态碰撞跃变。", "source_url": "https://arxiv.org/abs/2610.28480"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "SuperMimic Whole-Body Controller", "entity": "BAIR", "mechanism": "Motion Encoder 读取 K=10 未来帧输出 32 维潜变量，由 Shared Decoder 在 50 Hz 控制下输出全身关节动作并零样本部署至 Unitree G1。", "metric_or_tradeoff": "2 卡 H100 训 9.8 小时在 129,514 段动捕库达 0 失败并跑通空翻与侧滚，但限平地无物体交互且 129K 为训练集覆盖评测。", "source_url": "https://arxiv.org/abs/2610.28480"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "SuperMimic Dyna Loop (MuJoCo Warp)", "entity": "BAIR", "mechanism": "在 MuJoCo Warp（单卡 4,096 并行环境，50 Hz）按基于回报的重置采样（40% 聚焦低分难点）收集轨迹进池，并向世界模型输入域随机化参数以解耦随机源。", "metric_or_tradeoff": "在 2k–16k 批大小下想象推演比 MuJoCo Warp 快 10 倍以上，达最优回报所需想象步数较 PPO-WM 降约 64 倍。", "source_url": "https://arxiv.org/abs/2610.28480"}]
---

<a id="digest-86303046c579baa2"></a>
# SuperMimic（UC Berkeley BAIR / CoRL 2026）：单个可微世界模型将人形全身控制算力降低超 1,000 倍

2026-10-20 · BAIR (UC Berkeley) · SuperMimic (arXiv:2610.28480) · 有来源缺口

[本地原件归档](../../../raw/86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207) · 固定材料版本 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207@1` · [一手原站](https://arxiv.org/abs/2610.28480)

## 观点

- 观点：UC Berkeley BAIR 提出的 SuperMimic 用单个可微世界模型摊销共享刚体动力学，在单张 NVIDIA H100 上训练 3 小时即超越 128 张 L40 训练 7 天的 SONIC，将训练算力压低超 1,000 倍（实测约 7,200 倍）。
- 定义：SuperMimic 是面向人形机器人的基于模型强化学习（MBRL）全身动作跟踪框架，通过对短时域想象轨迹执行时间反向传播（BPTT）获取解析梯度，替代高方差无模型 PPO 采样。
- 背景与归属：UC Berkeley BAIR（Qiayuan Liao、Pieter Abbeel、Koushil Sreenath 等）发表于 CoRL 2026。利益披露：本研究获 Komatsu、Apple、RAI Institute 资助及 Lambda 算力赞助，通讯作者兼任 Amazon Scholar（论文声明与 Amazon 无关）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: A learned differentiable world model trains a humanoid whole-body controlle…](assets/auto_pdf_86303046_fig1.webp)
![原论文 p.4 · Figure 2: SuperMimic training loop. (1) The current policy πθ collects transitions in…](assets/auto_pdf_86303046_fig2.webp)
![原论文 p.7 · Figure 3: SuperMimic surpasses SONIC’s tracking return with far fewer GPU-hours. (a)…](assets/auto_pdf_86303046_fig3.webp)
![原论文 p.7 · Figure 4: In controlled comparisons, SuperMimic reaches a higher return sooner than P…](assets/auto_pdf_86303046_fig4.webp)
![原论文 p.8 · Figure 5: Imagined rollouts are fast and differentiable. (a) On an H100, over the bat…](assets/auto_pdf_86303046_fig5.webp)
![原论文 p.9 · Figure 6: One general motion tracker, trained through the learned world model, transf…](assets/auto_pdf_86303046_fig6.webp)
![原论文 p.9 · Figure 7: The policy with the RL-trained velocity encoder tracks step commands more a…](assets/auto_pdf_86303046_fig7.webp)
<!-- primary-visual-gallery:end -->

## Dyna 风格闭环与短时域解析梯度架构

传统大规模动作跟踪（如 SONIC）依赖无模型近端策略优化（PPO）在仿真器中反复试错，将共享人形动力学的学习完全转化为算力堆砌。SuperMimic 在单一迭代循环中交替执行三阶段更新（共 320,000 次迭代，更新数据比 0.4）：

1. 物理采样与缓冲区维护：策略在 GPU 仿真器 MuJoCo Warp（50 Hz 控制步长，含 4 个 5 ms 子步）中注入高斯动作噪声后收集轨迹，存入固定容量回放缓冲区（每环境 1,000 步），并采用基于回报的重置采样（50% 均匀采样、40% 倾斜向低回报片段的 softmax 采样、10% 历史权重采样）加速攻克高难动作。
2. 确定性世界模型拟合：世界模型以 3 层 2048 宽 MLP 构建，条件输入包含每回合仿真上下文（摩擦系数 0.3–1.2、关节校准偏置及躯干质心偏移），在 8 步自回归回放窗口上拟合下一状态、奖励、无噪声本体观测及可微终止概率，无需仿真器本身提供梯度，兼容非光滑接触碰撞。
3. 批评家引导的想象策略更新：冻结世界模型权重后，策略与价值批评家在 H=32 步想象轨迹上通过 BPTT 计算一阶解析梯度。批评家网络基于广义优势估计（GAE，折扣因子 0.99、lambda 0.95）自举估计 H 步之后的长期回报；消融实验表明，若移除批评家，短时域策略在遭遇 0.5–4 m/s 速度外推扰动时持续踉跄并在 4 m/s 下跌倒，而带批评家的策略可在 0.5–2.4 s 内恢复稳定。

## 算力效率、缩放律与机制拆解

在过滤后的公开动捕数据集 BONES-SEED（原始 142,220 段经名称与 MuJoCo 运动学可行性过滤后保留 129,514 段，总长 264.56 小时）上，SuperMimic 展现出显著的算力压缩与数据缩放效率：

| 对比维度 | SONIC（已发布检查点） | SuperMimic（1× H100） | SuperMimic（2× H100） |
| :--- | :--- | :--- | :--- |
| 优化范式 | 仿真器内无模型 PPO | 可微世界模型 BPTT | 可微世界模型 BPTT |
| 硬件与耗时 | 128 张 NVIDIA L40 × 168 小时 | 1 张 NVIDIA H100 × 3 小时 | 2 张 NVIDIA H100 × 9.8 小时 |
| 总 GPU 小时数 | 约 21,000 GPU-h | 3 GPU-h（降幅约 7,200 倍） | 19.6 GPU-h |
| 训练数据规模 | 611 小时动捕库 | 264.56 小时（BONES-SEED） | 264.56 小时（BONES-SEED） |
| 归一化回报（129,514 段） | 0.90 | 大于 0.90 | 高于单卡基线 |
| 失败动作数（总计 129,514） | 179（含全部 44 个空翻与 22 个侧滚） | 25（空翻仅 1 败、侧滚 2 败） | 0（全部通过） |

据官方计算核算说明与消融实验，超 1,000 倍的 GPU 小时削减源于三项可量化的世界模型特性：

- 跨动作动力学摊销：当数据集长度从 1 小时扩展至 264 小时（增长 264 倍）时，世界模型的 8 步归一化状态预测误差稳定维持在 0.007–0.011 区间，达成目标回报所需的 GPU 小时数随数据量增长极为平缓。
- 想象推理高吞吐：在训练常用的 2k–16k 并行环境规模下，TF32 精度世界模型的步进速度超过 MuJoCo Warp 的 10 倍；在 64k 并行环境规模下，吞吐差距扩大至 62 倍。
- 一阶梯度低样本复杂度：在 LAFAN1 跑跳基准的同构世界模型对比中，SuperMimic 仅需约 64 倍更少的想象步数即可达到世界模型上 PPO（PPO-WM）的最佳训练回报；在完整 LAFAN1（40 段、2.45 小时）上，单卡 SuperMimic 1.2 小时即达 0.82 评估回报，而 8 卡 PPO-Sim 训练 18 小时最高仅达 0.72。

## 真机零样本迁移与下游任务扩展边界

训练完成的单一通用跟踪策略无需针对单条动作微调，即可零样本部署至物理 Unitree G1 人形机器人，在真机上成功复现跨步跳跃、躯干与四肢大面积触地的侧滚翻、90 度空翻及原地 360 度空翻等高动态动作。

在下游控制接口的初步验证中，研究团队在同一共享世界模型与解码器基础上，分别使用任务奖励强化学习（RL 编码器）与动作跟踪蒸馏（蒸馏基线）训练速度指令编码器，并在覆盖三平面指令空间的 672 组阶跃响应中测试：RL 编码器在 650 组测试中稳态误差更低（中位相对误差 0.16 对比蒸馏基线的 0.49），而蒸馏基线在 7 组缺乏动捕数据覆盖的急转弯（偏航角速度不低于 2.8 rad/s）指令中全部跌倒。同时，当前框架仍存在三项明确边界：世界模型完全基于仿真数据拟合，尚未引入真机数据在线校准；训练环境局限于平地，暂未覆盖复杂地形与物体交互；下游速度编码器梯度止步于共享解码器，联合端到端更新解码器的增益尚待验证。

## 交叉核查与口径边界

| 核查项 | 原文/标题口径 | 一手实证/边界 |
| :--- | :--- | :--- |
| 算力倍比硬件与数据分母 | 宣称 GPU 小时降低超 1,000 倍（实测约 7,200 倍） | 本工作台核查：SONIC 用 128 张 L40 训 611 小时数据，SuperMimic 用 1 张 H100（Tensor Core 峰值 5.5 倍于 L40）训 264.56 小时子集，扣除硬件与数据差异后算法级净增益仍超百倍。 |
| 129,514 段基准测试性质 | 9.8 小时双卡实现 0 跟踪失败 | 本工作台核查：该 129,514 段（过滤后 BONES-SEED）同为双方训练集，0 失败衡量的是大规模训练集覆盖率，尚未证明对未见动作的零样本泛化率。 |
| 论文获奖头衔 | 题名标注 CoRL 2026 最佳论文 | 本工作台核查：arXiv v3（2026-11-19）及官方项目页仅标注录用于第 10 届 CoRL 2026（Austin TX），已归档原件正文未见最佳论文奖项字样。 |

---

## 原文摘录与一手信源存证

> SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍  一手发布主体：BAIR 原始链接：https://arxiv.org/abs/2610.28480 发布日期：2026-10-20 归属赛道：具身智能  【信源巡检核心摘要】 BAIR（Qiayuan Liao、Pieter Abbeel、Koushil Sreenath 等）提出基于单个可微世界模型的人形机器人全身动作跟踪框架
> — 原文摘录，文字段落 1；证据 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207-excerpt-1@1`

> Liao、Pieter Abbeel、Koushil Sreenath 等）提出基于单个可微世界模型的人形机器人全身动作跟踪框架 SuperMimic：通过对短时域想象轨迹进行时间反向传播（BPTT）获取解析梯度，仅在 1 张 GPU 上训练 3 小时即可超越需 128 张 GPU 训练 7 天的 SOTA 无模型 PPO 基线（GPU 小时算力消耗减少超 1,000 倍）；在 129,514 段动捕动作基准上经 2 张 GPU 训练 9.8 小时实现
> — 原文摘录，文字段落 2；证据 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207-excerpt-2@1`

> 无模型 PPO 基线（GPU 小时算力消耗减少超 1,000 倍）；在 129,514 段动捕动作基准上经 2 张 GPU 训练 9.8 小时实现 0 跟踪失败，并完成对 Unitre…  【分诊与中枢定位】 【具身智能】BAIR：涉及 BAIR, Pieter Abbeel；含指标 000 倍, 3 小时, 9.8
> — 原文摘录，文字段落 3；证据 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207-excerpt-3@1`

一手材料：

- SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model · Qiayuan Liao, Pieter Abbeel, Koushil Sreenath et al. (UC Berkeley BAIR) · [原站](https://arxiv.org/abs/2610.28480) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：Qiayuan Liao](../entities/people/Qiayuan%20Liao.md) · [本地原件](../../../raw/beba569fed61f92d6d54d6581c4fc0701862da6416310218f3ab26c831fd4e92)
  材料版本 `digest-material-beba569fed61f92d6d54d6581c4fc0701862da6416310218f3ab26c831fd4e92@1`；获取方式 `http_full_text`。
  > \[Page 2\] policies to track reference motion clips \[2\] drawn from large motion-capture (mocap) datasets \[1\]. — 原文提取
  > \[Page 4\] (1)Collect data (2)Fit world model (3)Improve policy Replay bufferB Sim πθ gt at+ϵt ot+1 (st,a t+ϵt,ξ) fω LWM (Eq. 1) ˆsj sj ∇ω (s0,a 0:k−1,ξ) fω πθ gt ˆJ(θ) (Eq. — 原文提取
- SuperMimic Official Project Page & Compute Accounting FAQ · UC Berkeley BAIR · SuperMimic · [原站](https://supermimic.github.io/) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：UC Berkeley Hybrid Robotics Lab](../entities/labs/UC%20Berkeley%20Hybrid%20Robotics%20Lab.md) · [本地原件](../../../raw/d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0)
  材料版本 `digest-material-d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0@1`；获取方式 `http_full_text`。
  > Humanoid whole-body control, trained with one differentiable world model. — 原文提取
  > SONIC, a state-of-the-art motion tracker, trains for 7 days on 128 GPUs. — 原文提取

归属与范围：已抓取并归档 SuperMimic 19 页 arXiv:2610.28480v3 论文 PDF 全文及官方项目页 supermimic.github.io；穿透核查 SONIC（128 张 L40 GPU 训练 168 小时、约 21,000 GPU-h、611 小时数据）与 SuperMimic（1 张 H100 训练 3 小时超越 0.90 归一化回报，2 张 H100 训练 9.8 小时在 129,514 段 BONES-SEED 264.56 小时动作实现 0 失败）的硬件与数据口径折算，拆解 0.007–0.011 动力学误差稳定性、\>10 倍至 62 倍想象吞吐加速与 ~64 倍步数降幅，并标注仅平地无地形物体交互、129,514 片段仅测训练集覆盖率与省略外力冲击扰动等边界。

来源缺口：

- `pending_verification`：129,514 段动作（BONES-SEED 264.56 小时）上对比 SONIC 的 0 失败（vs 179 失败）测试均为两者的训练集动作且锁定了确定性仿真环境（摩擦 1.0、无观测噪声与域随机化），仅证明动作库记忆覆盖能力而非未见动作泛化能力；另官方尚未开放可复现的完整训练代码仓与多随机种子真机连续稳定性日志。 [线索](https://arxiv.org/abs/2610.28480)

[返回赛道总览](../赛道总览.md#digest-86303046c579baa2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
