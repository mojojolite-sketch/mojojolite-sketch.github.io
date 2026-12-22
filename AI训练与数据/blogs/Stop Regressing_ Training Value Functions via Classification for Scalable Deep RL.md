---
title: "Stop Regressing: Training Value Functions via Classification for Scalable Deep RL（停止回归：通过分类训练价值函数以实现可扩展深度强化学习）"
type: blog_digest
sector: "AI训练与数据"
source: "arXiv:2403.03950 · Stop Regressing"
published_at: "2024-03-06"
raw_sha256: "6541a8fc0fa3b45b66e93c25c0e5e43c4f5099f6121d7b53b471b069fe637113"
material_version: "digest-material-6541a8fc0fa3b45b66e93c25c0e5e43c4f5099f6121d7b53b471b069fe637113@1"
origin_url: "https://arxiv.org/abs/2403.03950v1"
trigger_source: "一手信源"
trigger_url: "https://arxiv.org/abs/2403.03950v1"
trigger_title: "Stop Regressing: Training Value Functions via Classification for Scalable Deep RL"
user_comments: ""
status: "processed"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.9505
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "classification_value_verifiable", "system": "HL-Gauss 分类价值函数训练 (arXiv:2403.03950)", "entity": "Google DeepMind", "mechanism": "将RL价值网络Bellman目标MSE回归替换为HL-Gauss正态平滑离散分桶交叉熵损失TD_CE，用erf计算bin积分概率恢复期望Q值，阻断非平稳TD自举导致的特征秩与可塑性坍塌", "metric_or_tradeoff": "多任务Atari ResNet-101相对MSE提升1.8x-2.1x、SoftMoE提升约30% IQM、仿真机器人抓取提升67%；需预设v_min/v_max边界以防越界截断偏差", "source_url": "https://arxiv.org/abs/2403.03950v1"}]
---

<a id="digest-6541a8fc0fa3b45b"></a>
# Stop Regressing: Training Value Functions via Classification for Scalable Deep RL（停止回归：通过分类训练价值函数以实现可扩展深度强化学习）

2024-03-06 · arXiv:2403.03950 · Stop Regressing · 已整理

[本地原件归档](../../../raw/6541a8fc0fa3b45b66e93c25c0e5e43c4f5099f6121d7b53b471b069fe637113) · 固定材料版本 `digest-material-6541a8fc0fa3b45b66e93c25c0e5e43c4f5099f6121d7b53b471b069fe637113@1` · [一手原站](https://arxiv.org/abs/2403.03950v1)

## 观点
- 观点：==将RL价值函数的MSE回归替换为HL-Gauss分类交叉熵，可在ResNet、SoftMoE与Transformer中释放达2.1倍增益==；无噪环境优势收敛。
- 定义：HL-Gauss（高斯直方图损失）将连续标量时序差分目标投影至均匀分箱的高斯分类分布，以概率期望恢复动作价值。
- 背景与归属：Google DeepMind与Mila联合发表（Jesse Farebrother、Rishabh Agarwal、Sergey Levine等，原始PDF收录），无商业绑定。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1 | Performance gains from HL-Gauss cross-entropy loss (§3.1) over MSE regress…](assets/auto_pdf_6541a8fc_fig1.webp)
![原论文 p.3 · Figure 2 | Regression as Classification. Data points 𝒙𝑖are transformed by a neural ne…](assets/auto_pdf_6541a8fc_fig2.webp)
![原论文 p.5 · Figure 3 | Visualizing target-value categorical distribution in cross-entropy based T…](assets/auto_pdf_6541a8fc_fig3.webp)
![原论文 p.7 · Figure 4 | Regression vs cross-entropy losses for (Left) Online RL and (Right) Offlin…](assets/auto_pdf_6541a8fc_fig4.webp)
![原论文 p.8 · Figure 5 | MoE scaling curves for HL-Gauss and MSE on Online RL. HL-Gauss, with a sin…](assets/auto_pdf_6541a8fc_fig5.webp)
![原论文 p.8 · Figure 6 | Scaling curves on Multi-task Online RL. Results for actor-critic IMPALA wi…](assets/auto_pdf_6541a8fc_fig6.webp)
![原论文 p.9 · Figure 7 | Scaling curves on Multi-game Atari (Offline RL). IQM human normalized scor…](assets/auto_pdf_6541a8fc_fig7.webp)
![原论文 p.10 · Figure 8 | Regression vs cross-entropy loss for Wordle (Offline RL). Comparing HL-Ga…](assets/auto_pdf_6541a8fc_fig8.webp)
![原论文 p.11 · Figure 9 | Grandmaster-level Chess without Search. (Left) Dataset generation for Q-v…](assets/auto_pdf_6541a8fc_fig9.webp)
![原论文 p.11 · Figure 10 | Generalist robotic manipulation with offline data: (Left) Robot platform…](assets/auto_pdf_6541a8fc_fig10.webp)
![原论文 p.12 · Figure 11 | Evaluating the learning stability of softmax parameterization (§5.1.1) i…](assets/auto_pdf_6541a8fc_fig11.webp)
![原论文 p.12 · Figure 12 | Evaluations of the learning stability of MSE+Softmax (§5.1.1) in Offline…](assets/auto_pdf_6541a8fc_fig12.webp)
![原论文 p.12 · Figure 13 | Sweeping the ratio 𝜎/𝜍for different number of bins in Online RL on Atari…](assets/auto_pdf_6541a8fc_fig13.webp)
![原论文 p.13 · Figure 14 | HL-Gauss vs. MSE when trained using noisy rewards in an offline RL setti…](assets/auto_pdf_6541a8fc_fig14.webp)
![原论文 p.13 · Figure 15 | Cross-entropy vs regression losses when varying environment stochasticit…](assets/auto_pdf_6541a8fc_fig15.webp)
![原论文 p.14 · Figure 16 | Evaluating representations using linear probing (§5.2.2) on Atari. This…](assets/auto_pdf_6541a8fc_fig16.webp)
![原论文 p.15 · Figure 17 | Synthetic magnitude prediction experiment to simulate non-stationarity o…](assets/auto_pdf_6541a8fc_fig17.webp)
![原论文 p.15 · Figure 18 | Offline QL vs SARSA to ablate policy non- stationarity on Atari (§5.2.3)…](assets/auto_pdf_6541a8fc_fig18.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
在传统基于价值的强化学习（Value-Based RL，亦作Value-based RL，如DQN与Actor-Critic框架）中，预测动作价值函数（Value Functions，即估计状态-动作未来累积回报的打分器）普遍沿用均方误差回归（MSE / L2回归）。当网络从轻量CNN扩至数千万乃至数亿参数的ResNets（残差卷积网络）或Transformers（自注意力变换器）时，标量回归暴露出严重扩展墙：在多任务Atari Games（雅达利街机基准游戏）中参数从2M增至44M反而性能倒退，且在离线长训中出现表征坍缩。

- 既有分布基线短板：C51分布强化学习虽采用分类头，但须通过随机分布贝尔曼算子投影完整回报分布，计算与建模复杂度偏高；Two-Hot线性插值编码虽能无损还原期望，却忽略连续数值的邻域序数结构，在Atari单任务在线与离线实测中反弱于MSE。
- 新方案切入点与代价转换：论文主张全面改用Classification Losses（分类交叉熵损失，Classification即离散分箱概率预测），将连续TD目标建模为m个均匀分箱上的正态分布积分（HL-Gauss，默认平滑比例σ/ς为0.75，将概率质量分散至约6个相邻分箱）。该方法几乎零额外结构成本，仅需预先校准任务值域范围[v_min, v_max]与绝对标准差σ。

## 跨架构与多模态基准的扩展性实证
团队在在线与离线设置下，横跨CNN、ResNets、SoftMoE与Transformers开展了系统扩展基准测试：

| 评测任务与模型架构 | 实验设定与数据规模 | HL-Gauss 相对基线量化结果 | 关键对照与边界 |
| --- | --- | --- | --- |
| 单任务 Atari 2600（CNN） | 60款在线DQN(200M帧) / 17款离线CQL(10%回放) | 在线约3/4游戏胜MSE（半数升超10%）且胜C51；离线保持稳定 | MSE离线长训退化，Two-Hot得分低于MSE |
| SoftMoE 专家扩展（Atari 20款） | Impala倒数第二层换1/2/4/8专家 | 全专家规模较MSE带来约30%稳定增益 | 随专家数增加收益持续保持 |
| 多任务/多游戏 ResNet 扩展 | 在线IMPALA(15B帧) / 离线40款Atari(80M ResNet-101) | 离线人类归一化IQM达MSE的1.8–2.1倍，超C51最优约45% | 在线从2M扩至44M时MSE下滑而HL-Gauss续涨 |
| 高容量 Transformers 多模态 | 125M Wordle / 270M国际象棋 / 60M机械臂抓取 | Wordle成功率+40%；国际象棋缩减至AlphaZero差距70%；机械臂峰值+67% | 机械臂为50万含噪轨迹7-DoF抓取17类厨房物 |

- 国际象棋蒸馏细项：270M因果Transformer蒸馏Stockfish 16（1,000万局、150亿样本、128分箱），在10,000道Lichess谜题上无Search（无树搜索直出）对弈，较单热目标缩小与AlphaZero（400次MCTS）差距达70%。
- 具身抓取细项：60M Q-Transformer在离线Robotic Manipulation（机器人操作）50万条含噪轨迹上学习7-DoF机械臂抓取17类厨房物体，HL-Gauss令峰值成功率跃升67%。

## 增益归因：非平稳适应、噪声鲁棒与表征容量
研究通过三组受控诊断剥离了分类交叉熵生效的底层机理：

- 标量L2回归面对自举目标漂移丧失可塑性 → 用HL-Gauss高斯平滑交叉熵约束梯度并维持表征秩 → ==在Non-Stationarity（目标非平稳性）与高噪声环境下保持稳定收敛，离线多游戏得分翻倍==（失效边界：切至固定策略的离线SARSA或关闭25%粘性动作的确定性Atari后，相对MSE优势显著收窄或持平）。
- 损失函数决定一切：仅给Q网络套上Softmax分类输出层但保留MSE损失（MSE+Softmax），在在线与离线Atari上均无任何增益，证伪“Softmax结构红利”假说。
- 非平稳性与表征验证：在CIFAR-10高频合成目标（偏置b由0升至32）中，L2回归随幅值膨胀丧失拟合速度，HL-Gauss误差保持平稳；在奖励注入(0, η)均匀噪声（η取0.1/0.3/1.0）时HL-Gauss退化显著更缓；对200M帧冻结Representations（内部特征表征）做线性探针评估，HL-Gauss的下游策略重训最优性差距最小。

## 交叉核查与口径边界
- 本工作台核查确认三处易被忽略的实验边界：其一，在关闭25% sticky actions的确定性Atari环境中，HL-Gauss与MSE打成平手（仅胜过C51）；其二，Two-Hot虽属分类交叉熵家族，但在单任务Atari中弱于MSE，不可直接平替；其三，国际象棋70%改进的分母是相对Stockfish 16教师与1-Hot目标的差距缩减比例，对比基线是1-Hot且非MSE。
- 超参迁移方面，消融证实最优平滑标准差σ与分箱数（21至201）解耦，但迁移新任务须按回报值域校准绝对σ；本工作台推断，将大模型后训练与具身控制中的标量价值头改为高斯平滑分类头，是极低改造成本、高通用性的基础工程杠杆。

---

## 原文摘录与一手信源存证

> Value functions are a central component of deep reinforcement learning (RL). These functions, parameterized by neural networks, are trained using a mean squared error regression objective to match bootstrapped target values.
> — 原文摘录，文字段落 1；证据 `digest-material-6541a8fc0fa3b45b66e93c25c0e5e43c4f5099f6121d7b53b471b069fe637113-excerpt-1@2`

一手材料：

- Stop Regressing: Training Value Functions via Classification for Scalable Deep RL · Google DeepMind & Mila (arXiv:2403.03950v1) · [原站](https://arxiv.org/abs/2403.03950v1) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) · [本地原件](../../../raw/7bf054ca1af38487fc83addc9196aad624576861c026bb418c77b6cf445de4e2)
  材料版本 `digest-material-7bf054ca1af38487fc83addc9196aad624576861c026bb418c77b6cf445de4e2@1`；获取方式 `arxiv_html_full_text`。
  > Ablation Study: What Components of Classification Losses Matter? — 原文提取
  > Are Categorical Representations More Performant? — 原文提取

归属与范围：已读取 arXiv:2403.03950v1 完整论文文本，核对 12 位署名作者与机构、HL-Gauss 公式及误差函数实现、Atari/SoftMoE/IMPALA ResNet/Wordle/Chess/Q-Transformer 全量实验数据及 §5 消融诊断；并校正了外部对作者名单与 DMC 基准的常见误引。

[返回赛道总览](../赛道总览.md#digest-6541a8fc0fa3b45b) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
