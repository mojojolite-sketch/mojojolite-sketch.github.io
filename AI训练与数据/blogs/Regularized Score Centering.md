---
title: "Regularized Score Centering"
type: blog_digest
sector: "AI训练与数据"
source: "UIUC & CMU · arXiv:2611.21791v1"
published_at: "2026-11-16"
raw_sha256: "c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35"
material_version: "digest-material-c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35@1"
origin_url: "https://arxiv.org/abs/2611.21791v1"
trigger_source: "Tong Zhang"
trigger_url: "https://arxiv.org/abs/2611.21791v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
secondary_topics: ["架构、表征与缩放定律"]
topic_confidence: 0.4003
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "long_horizon_async_rl", "system": "Regularized Score Centering (RSC)", "entity": "UIUC", "mechanism": "在 Score Centering（扣除行为策略条件得分均值）基础上引入以行为策略为参考的 token 级逆向 KL 惩罚及蒙特卡洛辅助抽样（MC32–MC128），抑制多步 Agent 分支与高陈旧度 MoE/SWE 异步训练下的策略漂移。", "metric_or_tradeoff": "6 项交互式 Agent 任务全胜（AppWorld +14.3%、BabyAI 达 IS-PPOClip 的 9.9 倍），高学习率 SWE（2e-6）达 54.47% vs SC+TIS 36.04%；代价是每步需额外抽取辅助 token 计算中心与 KL。", "source_url": "https://arxiv.org/abs/2611.21791v1"}]
---

<a id="digest-c4dca0f58acb4916"></a>
# Regularized Score Centering

2026-11-16 · UIUC & CMU · arXiv:2611.21791v1 · 有来源缺口

[本地原件归档](../../../raw/c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35) · 固定材料版本 `digest-material-c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35@1` · [一手原站](https://arxiv.org/abs/2611.21791v1)

## 观点
- 观点：RSC 把「Score Centering 消除基线偏置 + 蒙特卡洛无偏中心 + 行为策略锚定逆向 KL」拼成了一套在理论与多步交互基准上自洽的异步 RL 稳定器，但其 SWE 数据表明该正则在低离策略度场景会压抑上限，实质定位是高并发/高陈旧度 Agent 训练的稳定性保险丝，低离策略度场景下未必为最优替换。
- 定义：研究对象为《Regularized Score Centering》所涉核心产品、交易或技术方案，正文拆解其结构路径与关键指标。
- 背景与归属：一手来源为 UIUC & CMU · arXiv:2611.21791v1；口径、样本与利益相关方披露见正文核查。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Regularization strengthens score centering. (a) RSC adds reverse KL to SC o…](assets/auto_pdf_c4dca0f5_fig1.webp)
![原论文 p.8 · Figure 2: Weighting and KL shape logit gradients. Curves show the derivative coeffici…](assets/auto_pdf_c4dca0f5_fig2.webp)
![原论文 p.9 · Figure 3: Weighting, centering and KL shape the update. We hold the learner and behav…](assets/auto_pdf_c4dca0f5_fig3.webp)
![原论文 p.12 · Figure 4: Monte Carlo centering improves on Top-128. Rows show training (top) and ev…](assets/auto_pdf_c4dca0f5_fig4.webp)
![原论文 p.13 · Figure 5: Learning on math tasks and Crafter at the same refresh interval. The left…](assets/auto_pdf_c4dca0f5_fig5.webp)
![原论文 p.14 · Figure 6: Score centering under increasing staleness. Columns show Countdown reward…](assets/auto_pdf_c4dca0f5_fig6.webp)
![原论文 p.15 · Figure 7: Training reward across six interaction tasks. Curves show mean ± sample st…](assets/auto_pdf_c4dca0f5_fig7.webp)
![原论文 p.16 · Figure 8: Fully asynchronous SWE training. Each method and configuration uses one se…](assets/auto_pdf_c4dca0f5_fig8.webp)
<!-- primary-visual-gallery:end -->

## 口径与利益披露

本文为伊利诺伊大学厄巴纳-香槟分校（UIUC）Tong Zhang 课题组（共同一作 Hao Bai、Chenlu Ye，合著者 Xuanchang Zhang）联合卡内基梅隆大学（CMU）Aviral Kumar 发布的学术预印本（[arXiv:2611.21791v1](https://arxiv.org/abs/2611.21791v1)，2026-11-16），算力由 NSF（OAC-2005572 / OAC-2320345 等 Delta 与 DeltaAI 集群）与 ONR 资助，作者公开了双语项目博客（[biechi.github.io/blog/rsc](https://biechi.github.io/blog/rsc/)）与开源实现（[github.com/BiEchi/rsc](https://github.com/BiEchi/rsc)）。作者在异步 RL 与离策略修正方向存在连续方法线（此前工作含 AsyncWebRL、Proximal KL 与 ALP），本文基线对比主要围绕 SC / SC+TIS（Marek & Ryabinin 2026）、IS-PPOClip、Seq-MIS、IS 与 TIS（CISPO 形式）展开。

## 一、关键机制拆解：为什么 Score Centering 在长程异步场景仍会失效

异步强化学习（Asynchronous RL）与训练-推理数值失配（TIM，如 BF16 训练配 FP8 推理）会导致生成数据的行为策略 μ 与当前学习策略 πθ 分离。传统重要性采样（IS）通过连乘或单 token 比率 ρ = πθ(a|h)/μ(a|h) 修正偏差，但低概率行为 token（μ < 0.01）会触发梯度爆炸（Figure 3 显示 Raw IS 的 logit 梯度范数 p99 高达 25.928，而 SC+TIS 压降至 3.784、RSC (TIS) 降至 3.627、RSC (w/o IS) 降至 2.415）。截断重要性采样（TIS / CISPO 双向裁剪）虽压制极端权重，却破坏了得分期望为零的性质，使与动作无关的奖励基线 Vt^μ 混入梯度漂移。

Score Centering（SC）通过减去行为策略下的条件均值 E_μ[ρ_TIS ψ_θ | h] 消除了基线漂移项，但论文诊断出两重剩余失效机制：
- Top-k 近似偏差：原始 SC 仅用 Top-128 最高概率 token 加尾部建模估算中心，存在系统性有偏误差。本文改用行为策略 μ(·|h) 独立抽取 32–128 个辅助 token 做蒙特卡洛（MC32 / MC64 / MC128 / MC512）反向传播估计，无需额外环境 rollout 即可获得无偏条件中心（Figure 4 显示 Qwen3-32B 在 BF16 与 FP8 rollout 的 DAPO-Math-17K 训练及 Qwen3-0.6B Countdown 上。所有 MC 变体均稳定优于 Top-128）。
- 行为续写分布失配（Continuation Mismatch）：SC 仅消除基线偏置，其 token 优势 A_t^μ = Q_t^μ - V_t^μ 仍依赖行为策略 μ 后续生成的轨迹续写（continuation）与历史访问分布 d_t^μ。在单轮数学推理（Qwen3-8B-Base 训 DAPO-Math-17K，R = 64）中，不同动作对后续状态改变有限，加不加 KL 对最终平均准确率影响小于 1%；但在交互式 Agent 任务（如 Crafter 采集资源打开新分支）或高刷新间隔 R（Countdown R = 65、Qwen3-30B-A3B-Base MoE 训 INTELLECT-2 R = 512）下，A_t^πθ 与 A_t^μ 迅速分离，继续优化旧代理目标会拉崩真实策略奖励。

为此，Regularized Score Centering（RSC）在 SC / SC+TIS 目标中直接加入以当前行为策略 μ 为参考（π_ref = μ，随采样器同步刷新）的 token 级逆向 KL 惩罚项 -β KL(πθ(·|h) ∥ μ(·|h))，形成 RSC (w/o IS) 与 RSC (TIS) 两支。

### 1. 理论收敛改进（Appendix C，Theorem C.1 / C.2 vs Theorem C.29）
在有限确定性 token 树与二值终端奖励设定下（β = 2，响应长度 H）：无 KL 正则时，为防止前缀概率比随长度指数爆炸，允许的 token 对数比率半径须缩窄至 r = O(1/H) = 1/(8H)，达到 Best-of-N 近似所需外循环轮数为 O(H log(N/ε))；引入逆向 KL 后，KL 强凸性把最优拟合目标锁定在 π*(a|h) ∝ μ(a|h) exp(A_t^μ(h,a)/β)，不仅将采样方差收紧为与目标间隙成正比（快收敛率），且在常数级半径 r = O(1) = 1/2 下所有前缀比率一致有界，外循环轮数降至与长度 H 无关的 O(log(N/ε))。

✅ 本工作台核查（理论条件边界）：Theorem C.1 的收敛保证明确建立在「得分中心化存在」之上（正文第 10–11 页作者坦承，若存在 TIS 裁剪而未做 SC 去中心化，现有证明无法建立 TIS+KL 的奖励单调改进）。同时，理论推导要求每次外循环刷新前完成足够充分的内循环拟合（β = 2），而实际实验使用的 β = 0.01（受控实验）或 β = 0.001（SWE）远小于理论值 2，属于实践启发式外推。

### 2. 受控异步交互基准与陈旧度消融（Figure 6 / Figure 7 / Table 1）
- 高陈旧度消融：Countdown（Qwen3-0.6B，MC128，R = 65）上，RSC (TIS) 在最高陈旧度下最终验证集奖励领先 SC 约 65% 绝对幅度；MoE（Qwen3-30B-A3B-Base，INTELLECT-2 子集，R ∈ {64, 256, 512}）在 R = 64 时 SC 略高于 SC+TIS，但在 R = 512 时 SC 明显衰退，SC+TIS 与 RSC 保持稳健。
- 6 项交互式 Agent 基准（Qwen3-4B-Base，R = 64，3 种子均值±标准差，Table 1）：
- WebShop：RSC (TIS) 74.80±1.15% vs IS-PPOClip 74.81±0.28% vs RSC (w/o IS) 60.46±9.02% vs SC+TIS 52.21±30.06%（比 SC+TIS 高 43%）vs SC 41.42±35.57%。
- TextWorld Cooking：RSC (TIS) 99.95±0.08% vs IS-PPOClip 99.73±0.25% vs SC 99.06±0.80% vs Seq-MIS 96.95±3.22%。
- AppWorld dev（经 49 任务 539 样本 SFT 初始化后 RL）：RSC (TIS) 14.04±1.75% vs SC 12.28±1.75%（+14.3%）vs SC+TIS 12.28±4.64% vs IS-PPOClip 9.36±3.65%。
- BabyAI：RSC (TIS) 18.06±1.77% vs RSC (w/o IS) 7.32±5.80% vs IS-PPOClip 1.83±1.36%（达 9.9 倍）vs Seq-MIS 1.71±1.75% vs SC 0.80±0.95% vs SC+TIS 0.30±0.32%。
- Crafter（几何成就分）：RSC (TIS) 14.21±3.40 vs IS-PPOClip 9.34±0.46（+52%）vs SC+TIS 3.27±1.89 vs SC 1.12±1.12。
- Craftax（回合总奖励）：RSC (TIS) 4.71±0.03 vs IS-PPOClip 4.04±0.27（+16%）vs SC+TIS 3.20±0.58 vs SC 1.58±1.10。

⚠️ 本工作台核查（口径与胜出结构）：1）摘要强调的「BabyAI 达 9.9 倍」源于所有基线均未有效学会该多步环境（IS-PPOClip 仅 1.83%、SC+TIS 仅 0.30%），绝对分也仅 18.06%；2）在 WebShop（74.80% vs 74.81%）与 TextWorld Cooking（99.95% vs 99.73%）上，RSC (TIS) 与工程界常用的 IS-PPOClip 实质打平，主要优势集中于需要更高样本效率的 Crafter / Craftax / AppWorld / BabyAI。

### 3. 全异步软件工程训练（SWE-Gym → SWE-bench Verified，Figure 8 / Table 2）
采用 Qwen3.5-35B-A3B-Base 在 2,394 个 SWE-Gym 任务上全异步训练（最多 1,024 并发轨迹、128K 轨迹预算、200 轮调用上限），并在 498 个 SWE-bench Verified 任务评测 Average@8（%）：
- Configuration A（LR = 1e-6）：RSC (w/o IS) 61.14% 最高，其次 SC+TIS 59.06%、SC 58.48%、IS 57.08%、RSC (TIS) 54.77%、TIS 52.33%。
- Configuration B（LR = 2e-6，|log πθ - log μ| 约为 A 的 2 倍）：IS 彻底崩溃至 0.40%，SC 跌至 21.13%，SC+TIS 跌至 36.04%，TIS 为 51.51%，RSC (w/o IS) 达 47.89%（+127% vs SC），RSC (TIS) 达 54.47%（+51% vs SC+TIS）。

❌ 本工作台核查（高学习率收益的真实代价）：Table 2 清晰暴露出一个被正向叙事淡化的细节——全部 SWE 实验均仅跑单种子（single seed），且把学习率从 1e-6 翻倍至 2e-6 后，表现最好的 RSC (TIS)（54.47%）仍显著低于低学习率 Config A 下更简单的 RSC (w/o IS)（61.14%）、SC+TIS（59.06%）甚至 SC（58.48%）。换言之，RSC (TIS) 在 SWE 上主要扮演「高学习率失稳保险丝」，并未在最优学习率下超越无 KL 的 SC+TIS（Config A 中 RSC (TIS) 54.77% 反而落后 SC+TIS 4.29 个百分点）。

## 三、赛道横向对比与工程部署权衡

与同类异步/离策略 RL 方案对比（IMPALA、AReaL / AsyncWebRL 的 IS-PPOClip、Sequence MIS / GSPO、CISPO / IcePop、ALP、Future-KL、Proximal KL，以及 TRPO / RLHF / DPO 等 KL 正则化马尔可夫决策过程 MDP 贝尔曼算子 Bellman 谱系）：
- 相比工程端统一精度方案（如 Thinking Machines Lab 的批不变核与 FP16 一致性推理）：工程对齐能压缩 TIM 但无法消除异步队列带来的策略陈旧度（staleness）；RSC 直接在算法层容忍 FP8/BF16 混合精度与异步滞后。
- 相比 Sequence MIS / GSPO：序列级裁剪在长轨迹（如 SWE 32K–128K token）下丢弃率急剧放大；RSC 留在 token 级操作，结合 TIS 避免整条轨迹梯度作废。
- 相比 IS-PPOClip：IS-PPOClip 一旦触发 [0.8, 1.2] 裁剪即把奖励梯度置零，且需额外维护近端快照 π_prox；RSC 直接锚定行为策略 μ 并保留全 token 得分梯度，在局部异步 Agentic 环境显著优于 IS-PPOClip，但在多样本成本上多了 Monte Carlo（MC）条件均值反传开销（每 token 位置需对 MC32–MC128 辅助词表概率聚合求导）。
- 本工作台推断：RSC 最有价值的生产落点不止于替换温和学习率下的常规数学/代码训练，更在于用于大并发异步 Agent 系统（吞吐队列滞后不可控、多机推理精度混合 FP8/BF16、且必须使用较高学习率压缩训练墙钟时间的场景）。

## 交叉核查与口径边界

本工作台核查确认论文为 UIUC 与 CMU 学术预印本（arXiv:2611.21791v1），公开了博客与代码仓库，但 SWE 低离策略度场景显示正则项会压抑部分上限且每 token 位置增加 MC32–MC128 条件均值反传开销。本工作台推断，RSC 最佳落点在于大并发异步 Agent 训练与 FP8/BF16 混合精度防崩场景。

---

## 原文摘录与一手信源存证

> Abstract:Asynchronous reinforcement learning increases training throughput, but data from stale policies and numerical mismatch between training and inference can destabilize learning.
> — 原文摘录，文字段落 1；证据 `digest-material-c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-c4dca0f58acb4916523dbe5f76acb74ed37d877553626cbbc8591e01377dda35-excerpt-3@1`

一手材料：

- Regularized Score Centering (arXiv:2611.21791v1 PDF) · UIUC & CMU · [原站](https://arxiv.org/pdf/2611.21791v1) · [主体档案：Aviral Kumar](../entities/people/Aviral%20Kumar.md) / [主体档案：Chenlu Ye](../entities/people/Chenlu%20Ye.md) / [主体档案：Hao Bai](../entities/people/Hao%20Bai.md) · [本地原件](../../../raw/2e9f66303d00112fa890bb1b724c66cabbd5bcbd705c80ec30c735a0c69293d3)
  材料版本 `digest-material-2e9f66303d00112fa890bb1b724c66cabbd5bcbd705c80ec30c735a0c69293d3@2`；获取方式 `http_pdf`。
  > Asynchronous reinforcement learning increases training throughput, but data from stale policies and numerical mismatch between training and inference can destabilize learning. — PDF p.1
  > Figure 1: Regularization strengthens score centering. (a) RSC adds reverse KL to SC or SC+TIS, comparing distributions over next actions under the learner πθ and behavior policy µ at the same history. — PDF p.1

归属与范围：UIUC 与 CMU 团队提出 Regularized Score Centering（RSC），在 Score Centering（SC / SC+TIS）基础上加入以行为策略 μ 为参考的 token 级逆向 KL 惩罚（β KL(πθ ∥ μ)），并用无偏蒙特卡洛辅助采样替代 Top-128 截断估计条件均值。理论证明 KL 曲率使 token 对数比率半径维持 O(1) 而不随序列长度 H 收缩，外循环收敛轮数由 O(H log(N/ε)) 降至 O(log(N/ε))。实验显示 RSC (TIS) 在 6 个交互式 Agent 基准全部登顶（AppWorld +14.3%、BabyAI 达最强基线 IS-PPOClip 的 9.9 倍），并在高学习率异步 SWE-bench Verified（LR 2e-6）中取得 54.47%（SC+TIS 为 36.04%、SC 为 21.13%、IS 崩溃至 0.40%）。

来源缺口：

- `not_disclosed`：全异步 SWE 实验（Figure 8 与 Table 2）因算力成本仅运行单随机种子（single seed），且低学习率 Configuration A（LR 1e-6）下 RSC (TIS) 54.77% 低于 SC+TIS 59.06% 与 SC 58.48%，仅在高学习率 Configuration B（LR 2e-6）保持稳定性优势（54.47% vs SC+TIS 36.04%）。 [线索](https://arxiv.org/pdf/2611.21791v1)

[返回赛道总览](../赛道总览.md#digest-c4dca0f58acb4916) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
