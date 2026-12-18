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
- 观点：将可扩展深度强化学习（Scalable Deep RL）中价值函数（Value Functions）的均方误差回归（Regressing）替换为HL-Gauss 分类（Classification）交叉熵损失，可释放大模型参数扩展潜力。
- 定义：该方法把连续标量时序差分目标投影到均匀分箱的高斯直方图分类分布上，以概率期望恢复动作价值并消除标量回归梯度退化。
- 背景与归属：场景与利益：Google DeepMind 与 Mila 联合发布（Jesse Farebrother、Rishabh Agarwal、Sergey Levine、Yevgen Chebotar 等），聚焦大模型 RL 基础设施改进，无商业产品利益绑定。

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

## 损失函数重构：从标量回归到分类交叉熵
传统深度强化学习（RL，如 DQN 与 actor-critic）通常最小化预测价值函数（Value Functions）与自举目标间的均方误差回归（Regressing / MSE），在网络规模扩大时易出现表征退化与优化瓶颈。针对可扩展深度强化学习（Scalable Deep RL），研究团队提出用分类（Classification）交叉熵损失替代 MSE，将动作价值 Q(s,a) 建模为 m 个均匀分箱上的分类分布期望（经 Softmax 输出 logits 概率），比较了三类目标分布构建方案：
- Two-Hot 编码：仅在紧邻标量目标的上下两个分箱位置分配非零线性插值概率，虽无损还原期望但忽略了连续数值的邻域序数结构。
- HL-Gauss（高斯直方图损失）：将目标视为均值为 TD 目标、标准差为 σ 的正态分布并在各分箱区间积分，默认设置平滑比例 σ/ς=0.75（将概率质量分散至约 6 个相邻分箱），兼顾标签平滑与序数局部性。
- C51 分类分布强化学习：直接通过随机分布贝尔曼算子投影未来完整回报分布，计算开销与建模复杂度高于仅对期望回报做直方图投影的 HL-Gauss。

## 跨架构与多模态基准的扩展性实证
团队在在线与离线设置下，针对 CNN、ResNet、SoftMoE 与 Transformer 架构开展了多维度基准测试（相较 MSE 基线或同口径对比方案）：
- 单任务 Atari 2600（60 款游戏，200M 帧）：在线 DQN 下 HL-Gauss 在约 3/4 游戏中击败 MSE（半数游戏提升超 10%），且超越 C51；离线 CQL（17 款游戏、10% 回放数据、6.25M 梯度步）下 HL-Gauss 与 C51 保持稳定，而 MSE 随训练延长明显退化，Two-Hot 虽稳定但得分低于 MSE。
- Mixture-of-Experts 参数扩展（20 款 Atari 子集）：将 Impala 倒数第二层替换为 1/2/4/8 专家的 SoftMoE 后，HL-Gauss 在所有专家规模下较 MSE 带来约 30% 的稳定性能增益。
- 多任务与多游戏 ResNet 扩展：在在线 IMPALA 多变体任务（Asteroids 63 个变体、Space Invaders 29 个变体，15B 帧）中，网络从 Impala-CNN（<=2M 参数）扩至 ResNet-101（44M 参数）时 MSE 显著下滑，HL-Gauss 持续增长；在 40 款 Atari 离线多游戏基准上，ResNet-101（80M 参数）配合 HL-Gauss 的人类归一化 IQM 得分达到 MSE 基线的 1.8–2.1 倍，较 C51 最优结果再高出约 45%。
- 高容量 Transformer 任务：125M 参数 GPT 架构离线训练 Wordle 语言智能体（20K 梯度步）成功率提升 40%；270M 参数因果 Transformer 蒸馏 Stockfish 16（1,000 万局棋谱、150 亿样本，128 分箱）在 10,000 道 Lichess 谜题上无搜索对弈较单热目标缩小与 AlphaZero（400 次 MCTS 模拟）差距达 70%；60M 参数 Q-Transformer 离线训练 7 自由度机械臂抓取 17 类厨房物体（50 万条含噪声轨迹）峰值成功率提升 67%。

## 增益归因：噪声鲁棒性、表征容量与非平稳适应
通过三组受控诊断实验，研究拆解了分类交叉熵起效的底层机制：
- 损失函数主导而非 Softmax 结构：仅给 Q 网络加上 Softmax 分类输出层但保留 MSE 损失（MSE+Softmax），在在线与离线 Atari 上均无增益，证明交叉熵目标本身决定性能跃升。
- 非平稳目标下的网络可塑性：在 CIFAR-10 高频合成目标（偏置 b 从 0 增至 32）测试中，L2 回归随目标幅值增大丧失拟合速度，HL-Gauss 保持稳定的收敛误差；将离线 Q-learning 切换为策略固定的离线 SARSA 后，HL-Gauss 相对 MSE 的大部分优势消失，印证其核心价值在于应对自举策略演进带来的非平稳性。
- 动态噪声鲁棒与表征复用：在奖励叠加 (0, η) 均匀噪声（η 取 0.1、0.3、1.0）时 HL-Gauss 退化更缓；在关闭 25% 粘性动作（sticky actions）的确定性 Atari 环境中，HL-Gauss 与 MSE 表现持平；对 200M 帧冻结特征做线性探针（linear probing）评估时，HL-Gauss 的下游策略重训最优性差距最小。

## 交叉核查与口径边界
| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 确定的动力学环境 | 跨任务大幅领先 MSE | 关闭 25% sticky actions 的确定性 Atari 中，HL-Gauss 与 MSE 持平（仅胜过 C51） |
| Two-Hot 编码表现 | 属于分类交叉熵家族 | 在 Atari 单任务在线与离线实验中均弱于 MSE，工程落地不可直接替代 HL-Gauss |
| 国际象棋 70% 提升分母 | 图 1 标注 70% 改进 | 270M 模型相对 Stockfish 16 教师差距的缩减比例，基线对比对象为 1-Hot 目标（非 MSE） |
| 本工作台核查：超参敏感度 | 默认 σ/ς=0.75（约 6 分箱） | 消融证实最优 σ 与分箱数（21 至 201）无关，迁移新任务需按值域 [v_min, v_max] 校准绝对标准差 |

本工作台推断：该工作揭示了当前大模型强化学习在后训练与具身控制阶段扩展受阻的关键瓶颈在于回归损失导致的梯度病态与表征坍缩，将标量价值预测改造为高斯平滑分类头具备极低改造成本与高工程通用性。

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
