---
title: "Discrete Diffusion Models"
type: blog_digest
sector: "AI训练与数据"
source: "arXiv:2506.02070 · An Introduction to Flow Matching"
published_at: "2026-11-16"
raw_sha256: "810d5287815cb4edfa0b8f604c2f297c8ce55c1f832f3d4f47ece01834c7d6f3"
material_version: "digest-material-810d5287815cb4edfa0b8f604c2f297c8ce55c1f832f3d4f47ece01834c7d6f3@1"
origin_url: "https://arxiv.org/abs/2506.02070"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/Dar_x7Zf0axey1lPfjZnRw"
user_comments: "这个我看不懂，蛮适合用我们的认知演进框架去解释一遍的"
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.9844
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "pretraining_arch_scaling", "pattern_id": "discrete_diffusion_lm", "system": "Discrete Diffusion (CTMC / MDLM)", "entity": "MIT CSAIL", "mechanism": "用连续时间马尔可夫链CTMC及单token稀疏因子化率矩阵替换空间梯度，借助吸收态mask与边缘化交叉熵实现非自回归并行多token解码", "metric_or_tradeoff": "SEDD降困惑度25%-75%，Mercury Coder Mini在H100达1109 tok/s；双向注意力无法复用KV Cache且大步长存在分解误差", "source_url": "https://mp.weixin.qq.com/s/Dar_x7Zf0axey1lPfjZnRw"}]
---

<a id="digest-810d5287815cb4ed"></a>
# Discrete Diffusion Models

2026-11-16 · arXiv:2506.02070 · An Introduction to Flow Matching · 有来源缺口

[本地原件归档](../../../raw/810d5287815cb4edfa0b8f604c2f297c8ce55c1f832f3d4f47ece01834c7d6f3) · 固定材料版本 `digest-material-810d5287815cb4edfa0b8f604c2f297c8ce55c1f832f3d4f47ece01834c7d6f3@1` · [一手原站](https://arxiv.org/abs/2506.02070) · [触发线索（human five）](https://mp.weixin.qq.com/s/Dar_x7Zf0axey1lPfjZnRw)

> [!IMPORTANT]
> 用户关注点（TG）：这个我看不懂，蛮适合用我们的认知演进框架去解释一遍的

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==Discrete Diffusion Models（离散扩散模型）是什么（核心定义）==：在离散序列空间 S = V^d（词表 V、序列长度 d，适用于自然语言文本与 DNA 等符号序列）上直接构建迭代生成式马尔可夫过程的概率生成模型；由于离散空间缺乏欧氏导数与高斯布朗运动，无法直接套用连续 SDE/ODE 扩散或 Flow Matching，模型转而通过连续时间马尔可夫链（Continuous-Time Markov Chain, CTMC）转移率矩阵 Q_t(y|x) 或基于吸收态掩码 [MASK] 的去噪分布，把先验噪声或全掩码序列逐步演化为数据分布。
- 背景与归属：本条目核心一手信源由三篇公开学术文献构成——其一为 MIT CSAIL 博士生 Peter Holderrieth 与前 MIT CSAIL 硕士研究员（2024–2025 年，曾任 D.E. Shaw Research 机器学习工程师/科学家）Ezra Erives 合著的 MIT 6.S184 课程讲义《[An Introduction to Flow Matching and Diffusion Models](https://arxiv.org/abs/2506.02070)》第 7 章（2025-06-02 提交 arXiv，v1 共 84 页，课程主页 [diffusion.csail.mit.edu](https://diffusion.csail.mit.edu/)）；其二为 Peter Holderrieth（在 FAIR, Meta 实习期间完成）与 Marton Havasi、Jason Yim、Neta Shaul、Itai Gat、Tommi Jaakkola、Brian Karrer、Ricky T. Q. Chen、Yaron Lipman 合著发表于 ICLR 2025 的统一理论论文《[Generator Matching: Generative modeling with arbitrary Markov processes](https://arxiv.org/abs/2410.20587)》（2025-02-27 v3，作者横跨 MIT CSAIL、FAIR Meta 与 Weizmann Institute of Science）；其三为 Cornell Tech 团队 Subham Sekhar Sahoo、Marianne Arriola、Yair Schiff、Aaron Gokaslan、Edgar Marroquin、Justin T. Chiu、Alexander Rush、Volodymyr Kuleshov 发表在 NeurIPS 2024 的代表性方法与工程论文《[Simple and Effective Masked Diffusion Language Models](https://arxiv.org/abs/2406.07524)》（2024-11-10 v2，项目页 [s-sahoo.com/mdlm](https://s-sahoo.com/mdlm)）。
- 核心实证与边界：在离散语言建模（MDLM，arXiv:2406.07524）上，110M 参数 MDLM 在 LM1B（上下文长度 128，训练 33B tokens）测得测试困惑度（PPL）上界 ≤ 27.04，较同训练量 SEDD（≤ 32.79）改善 17%，训练至 327B tokens 降至 ≤ 23.00，将此前离散扩散相对自回归 Transformer（33B 时 22.32、327B 时 20.86）的差距收敛至 14% 以内（各基准综合缩小至 15–25%）；在 OpenWebText（OWT，上下文长度 1024，训练 262B tokens）取得 ≤ 23.21（SEDD 为 ≤ 24.10，自回归为 17.54）；半自回归（SAR）生成 2048 tokens 长序列时在单张 3090 GPU 上耗时 89.3 秒/序列、生成 PPL 27.18，速度较 SSD-LM（2473.9 秒/序列、生成 PPL 35.43）提升约 25–30x。在通用生成元框架（Generator Matching，arXiv:2410.20587）上，Jump + Flow 马尔可夫叠加（混合采样）在无条件 CIFAR10 与 ImageNet32（模糊人脸）分别取得 FID 2.36 与 3.33，优于单一 Flow 2nd order（2.48 / 3.59）、VP-SDE（3.01 / 6.84）与 DDPM（3.17 / 6.99）；在多模态蛋白质结构与 20 种氨基酸序列联合生成中，为预训练 MultiFlow 引入 SO(3) 跳跃过程后无需重训即可将设计性多样性（Div.）从 0.38 提升至 0.48。实证边界与归档缺口在于：扩散语言模型的 PPL 均属于变分下界（ELBO）推导的上界（≤），标准同分布似然上仍落后自回归基线；欧氏空间 Jump 模型尚无等价的 classifier-free guidance 机制且仅采用一阶 Euler 采样；此外，本地仅完整归档 arXiv:2410.20587 与 arXiv:2406.07524 全文，MIT 6.S184 讲义（arXiv:2506.02070，84 页）目前仅留存元数据、第 7 章结构化摘要与定理方程索引（方程 (85)–(87)、Theorem 33、Example 34–39、Proposition 2、Algorithm 7–8、Remark 40），完整 PDF 原件（含附录 C 证明与原始插图细节）尚待补抓归档。

> 口径与利益披露：三份文献均为公开学术讲义或同行评审顶会论文（ICLR 2025 与 NeurIPS 2024），无商业产品推销口径。arXiv:2410.20587 明确披露第一作者该项研究完成于 FAIR, Meta 实习期间并由 FAIR 研究员联合署名；arXiv:2406.07524 披露研究受美国国家科学基金会（NSF DGE-1922551、CAREER 2046760 与 2145577、DGE-2139899）、美国国立卫生研究院（NIH MIRA R35GM151243）及 Hopper-Dean/Bowers CIS Deans 奖学金资助。

<!-- primary-visual-gallery:begin -->
![原论文 p.8 · Figure 1: A flow ψt : Rd →Rd (red square grid) is defined by a velocity field ut : Rd…](assets/auto_pdf_810d5287_fig1.webp)
![原论文 p.10 · Figure 2: Sample trajectories of a Brownian motion Wt in dimension d = 1 simulated u…](assets/auto_pdf_810d5287_fig2.webp)
![原论文 p.11 · Figure 3: Illustration of Ornstein-Uhlenbeck processes (Equation (8)) in dimension d…](assets/auto_pdf_810d5287_fig3.webp)
![原论文 p.14 · Figure 4: Gradual interpolation from noise to data via a Gaussian conditional probab…](assets/auto_pdf_810d5287_fig4.webp)
![原论文 p.15 · Figure 5: Illustration of a conditional (top) and marginal (bottom) probability path…](assets/auto_pdf_810d5287_fig5.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 问题演进第一阶：从连续扩散到离散 CTMC 与线性化分解（MIT 6.S184 第 7 章）

在连续空间 S = R^d 中，DDPM 与 Flow Matching 依靠梯度算子 ∇f、速度场 u_t(x) 与 CondOT 等几何平均路径（p_t(·|z) = N(tz, (1−t)^2)）推进采样；一旦状态空间变为离散序列 S = V^d，空间微积分与高斯扩散便不再成立。在保留「未来状态仅依赖当前状态」的马尔可夫假设（Markov assumption）前提下，离散化路径将演化机制切换为连续时间马尔可夫链（CTMC，[arXiv:2506.02070](https://arxiv.org/abs/2506.02070) 第 7.1 节）：

- 转移率矩阵 Q_t(y|x) 与质量守恒（方程 (85)–(87)、Theorem 33）：非对角元 Q_t(y|x) ≥ 0（y ≠ x）刻画状态 x 向 y 的瞬时跳转速率，对角元强制取负的流出总和 Q_t(x|x) = −∑_{y≠x} Q_t(y|x)（即 1^T Q_t = 0）以维持总概率和为 1；无穷小转移满足 d/dh p_{t+h|t}(y|x)|_{h=0} = Q_t(y|x)。Theorem 33 保证任意有界时间连续率矩阵 Q_t 均对应唯一马尔可夫链 X_t。在 Example 34 的二态等率链（S = {a, b}，Q = [[-λ, λ], [λ, -λ]]）中，转移概率为 1/2 ± (1/2)e^{-2λh}，其中 e^{-2λh} 直观体现系统向均匀分布 (1/2, 1/2) 的指数记忆衰减。
- 因式分解突破 |V|^d 维度爆炸（第 7.2 节）：若允许单步同时翻转多个位置，矩阵规模将随序列长度 d 呈指数级膨胀（|V|^d）。Factorized CTMC 限定非零跳转速率仅存在于单位置邻域内，使神经网络输出维度从 |V|^d 降为线性 d · |V|。借助 Kolmogorov Forward Equation（KFE，Proposition 2）与离散边缘化定理（Theorem 36 与 Theorem 38），针对混合概率路径（Example 35 & 37）可导出解析条件率矩阵公式 Q_t(v_{i,j}|x) = (κ'_t / (1−κ_t)) · (p_{1|t}(z_j=v_i|x) − δ_{x_j}(v_i))，从而将高维马尔可夫链的训练直接归约为逐位置后验分类与交叉熵优化（Algorithm 8）。

#### 2. 问题演进第二阶：Generator Matching 对跨模态马尔可夫过程的统一（ICLR 2025）

MIT 6.S184 第 7 章 Remark 40 指出的统一底座，在《[Generator Matching](https://arxiv.org/abs/2410.20587)》中被形式化为跨越连续、离散与混合空间的通用框架（第 4–7 节）：

- 无穷小生成元抽象与空间完备刻画（Theorem 1）：通过测试函数族 T（如 S = R^d 上的光滑紧支集函数 C_c^∞），将转移核 k_{t+h|t} 的一阶变化定义为其生成元 (L_t f)(x) = lim_{h→0} (E[f(X_{t+h})|X_t=x] − f(x))/h，于是 k_{t+h|t} = I + h L_t + o(h)。Theorem 1 证明了两类关键空间上马尔可夫生成元的穷尽形式：在有限离散空间 |S| < ∞，L_t 完全等价于 CTMC 率矩阵 Q_t（L_t f = f^T Q_t^T）；在欧氏空间 S = R^d，任意正则生成元必然拆解为三项线性之和——流项 ∇f(x)^T u_t(x)、扩散项 (1/2)∇^2 f(x) · σ_t^2(x)（Hessian 矩阵与半正定扩散系数 σ_t^2(x) 的 Frobenius 内积），以及跳跃测度积分项 ∫[f(y) − f(x)] Q_t(dy; x)。其伴随 KFE 分别对应连续性方程（Continuity Equation，∂_t p_t = −∇·[u_t p_t]）、Fokker-Planck 方程（∂_t p_t = (1/2)∇^2·[p_t σ_t^2]）、以 Lebesgue 或参考测度 ν 表示的 Jump 连续性方程，以及离散质量守恒方程（∂_t p_t = Q_t p_t）。
- 边缘生成元与 Bregman Divergence 梯度等价（Proposition 1 & 2）：因 KFE 对 L_t 呈线性，边缘分布路径 p_t 对应的边缘生成元就是条件生成元的后验期望 L_t f(x) = E_{z∼p_{1|t}(·|x)}[L_t^z f(x)]。在任意线性参数化 F_t^θ 与凸空间距离度量下，Proposition 2 证明了当且仅当损失 D(a, b) = φ(a) − [φ(b) + ⟨a−b, ∇φ(b)⟩] 为 Bregman Divergence（涵盖欧氏 MSE 与离散交叉熵/KL-divergence）时，可采样学习的条件目标 L_cgm(θ) 与不可观测的边缘目标 L_gm(θ) 拥有完全一致的梯度 ∇_θ L_gm(θ) = ∇_θ L_cgm(θ)。
- 新模型发现、马尔可夫叠加与多模态实验（Proposition 3 & 4，第 9 节）：
  - 同一概率路径存在多种 KFE 解：论文为 CondOT 路径导出了欧氏空间纯跳跃模型（Example 1，公式 (13)），并为混合路径导出了无漂移项、学习状态依赖扩散系数 σ_t^2(x|z) 的「纯扩散」生成解（Example 2，公式 (14)，与固定加噪的传统去噪扩散形成对照）。
  - 马尔可夫叠加（Proposition 3）：同一路径的任意两个生成元凸组合 α_t^1 L_t + α_t^2 L'_t（α_t^1 + α_t^2 = 1）或叠加散度自由（divergence-free）Langevin 修正项仍保持边缘分布不变。在无条件图像生成基准（Table 2）上，欧氏 Jump 模型（Euler 采样）在 CIFAR10 与 ImageNet32（模糊人脸）分别取得 FID 4.23 与 7.66；与 Flow 叠加组成 Jump + Flow MS 后，Euler 采样从单纯 Flow 的 2.94 / 4.58 改善至 2.49 / 3.47；采用 Flow 2nd order 搭配 Jump Euler 的混合采样进一步降至 2.36 / 3.33，优于单一 Flow 2nd order（2.48 / 3.59）、VP-SDE（3.01 / 6.84）与 DDPM（3.17 / 6.99），仅 CIFAR10 仍高于 EDM（1.98）。
  - 多模态乘积空间（Proposition 4，Table 3）：在蛋白质骨架坐标与 20 种氨基酸序列联合空间 S = R^d × SO(3)^d × {1,...,20}^d 上，将新推导的 SO(3) 跳跃生成元直接耦合进已预训练的 MultiFlow（通过预测终点 x_1 ∈ SE(3) 做伪边缘化、无需重新训练），多模态联合生成的设计性多样性（Div.）从 MultiFlow 的 0.38 跃升至 0.48，新颖度（Nov.）从 0.39 升至 0.41（单模态结构生成 Div. 由 0.52 升至 0.63，对比 RFdiffusion 0.40、FrameFlow 0.39、FoldFlow 0.24、Protpardelle 多模态 0.10、ProteinGenerator 0.09）。

#### 3. 问题演进第三阶：MDLM 的吸收态收缩与工程现代化（NeurIPS 2024）

通用 CTMC（如 D3PM 与基于得分比率的 SEDD）虽具备任意离散转移表达力，但实证中吸收态掩码过程始终占优。Cornell Tech 的《[Simple and Effective Masked Diffusion Language Models](https://arxiv.org/abs/2406.07524)》（对应讲义 Example 39）通过聚焦单向吸收态 [MASK] 完成了一次变分与工程简化：

- 吸收态前向插值与 SUBS 参数化（第 3.1–3.2.3 节）：前向过程直接在干净 one-hot 词元 x 与掩码向量 m 之间插值，q(z_t|x) = Cat(z_t; α_t x + (1−α_t)m)，一旦词元落入 m 便保持吸收直至 t = 1 全部掩码。MDLM 在反向去噪网络 x_θ(z_t, t) 上施加两条硬替换约束（SUBS）：其一为 Zero Masking Probabilities（将 [MASK] 对应 logit 设为 −∞ 使 ⟨x_θ(z_t, t), m⟩ = 0）；其二为 Carry-Over Unmasking（对未掩码词元直接复制输入 x_θ(z_t, t) = z_t）。
- Rao-Blackwellized 连续时间目标与调度不变性（第 3.3–3.5 节）：把 SUBS 代入 D3PM 离散 KL 目标（公式 (9)）后，冗余掩码项解析归零，得到方差更低的离散公式 (8)；令步数 T → ∞，收敛为连续时间负变分下界 L^∞_NELBO = E_q ∫_0^1 (α'_t / (1−α_t)) ∑_ℓ log⟨x_θ^ℓ(z_t^{1:L}, t), x^ℓ⟩ dt（公式 (10)–(11)）。经过变量代换 γ = log(1−α_t)，积分退化为 −E_q ∫_{-∞}^0 log⟨x_θ(z_γ, γ), x⟩ dγ，证明目标值在理论上与噪声调度 α_t 的具体形式无关；且其结构等价于随机掩码率下的加权 BERT 掩码语言模型（MLM）交叉熵之和。
- 消融拆解与三项工程重构（第 3.5.1 与 5.3 节）：Table 8（LM1B，T=1000，5 组随机种子）显示，MDLM 完整版取得 PPL ≤ 27.04 ± 0.01；移除连续时间（改用 T=1000）仅小幅升至 27.19 ± 0.07；移除 Carry-Over 恶化 1.5 点至 28.56 ± 0.15；继续移除 Zero Masking 为 28.51 ± 0.15——最后一行在数学形式上完全等价于 D3PM，却远优于 D3PM 原论文的 ≤ 76.90（Table 1）。作者据此确认，性能跃迁的主力来自三项现代工程实践：弃用 D3PM 的 8k 小词表而改用标准大词表（bert-base-uncased 与 GPT2 tokenizer）、以结合 RoPE 旋转位置编码的 Diffusion Transformer（DiT）取代 T5 骨干、以及仅在掩码下标上数值稳定地计算损失并采用低差异采样器（low-discrepancy sampler）抑制 ELBO 采样方差。
- 推理缓存提速、半自回归与 DNA 迁移（第 4–5 节）：
  - 省略显式时间条件 t 后，祖先采样早期若某步未解掩新词元，可直接复用缓存的 x_θ(z_t) 跳过模型前向调用，实现 2x 推理提速（SEDD 因需预测时间相关转移率而无法缓存）。同时将已生成序列尾部作为前缀滑窗输入（L'=512），可无限续写任意长度文本（SAR 模式，Table 5：生成 2048 tokens 时 MDLM 仅需 89.3 秒/序列、GPT-2 评测生成 PPL 27.18，相比 SSD-LM 的 2473.9 秒/序列与 35.43 提速约 25–30x）。
  - 零样本与表征下游测试：在 OWT 训练 524B tokens 的零样本评测（Table 3）中，MDLM 在 Lambada（47.52 vs AR 51.28）、PubMed（41.89 vs 49.01）与 ArXiv（37.37 vs 41.73）上录得比自回归更低的困惑度上界（PTB 为 95.26 vs 82.05，Wikitext 为 32.83 vs 25.75，LM1B 为 67.01 vs 51.25，AG News 为 61.15 vs 52.09）。在 C4（37B tokens）预训练的双向 MosaicBERT 上仅以不足 1% 预训练数据量（327M tokens）做 MDLM 微调，即可将 C4 验证集生成 PPL 上界从原 BERT 的 78 降至 35（AR 为 22），同时 GLUE 8 项任务平均分维持并微升至 82.06（BERT 为 81.62，AR 为 74.88，Table 4）。在 HG38 人类参考基因组（上下文 1024，Caduceus Mamba 骨干 467K 参数，5 种子）上，MDLM 微调测试 PPL 达 ≤ 3.199 ± 0.010（优于 SEDD ≤ 3.216 与嵌入空间连续扩散 Plaid ≤ 3.240，略高于自回归 Mamba 3.067 与 HyenaDNA 3.153，Table 6），并在 Genomic Benchmarks 八项调控序列分类任务上整体保持或超越原生 MLM 预训练精度（Table 7）。

### 横向对比

| 模型 / 演进路线 | 状态空间与转移参数化 | 训练目标与核心性质 | 关键一手实证数据 | 结构边界与代价 |
| --- | --- | --- | --- | --- |
| 连续 Flow / 扩散 (Flow / DDPM / EDM) | 欧氏 R^d；速度场 u_t(x) 或固定 σ_t^2 | Continuity / Fokker-Planck 方程 + MSE | CIFAR10 FID: DDPM 3.17、Flow(2nd) 2.48、EDM 1.98 | 依赖连续梯度，无法直接定义在离散符号空间 |
| 欧氏跳跃与叠加 (Jump / Jump+Flow MS) | 欧氏 R^d；跳跃测度 Q_t(dy;x) 与 Flow 凸叠加 | Generator Matching + Bregman Divergence | ImageNet32 FID: Jump 7.66、MS(mixed) 3.33；蛋白 Div. 0.48 | 欧氏 Jump 尚无 CFG，采样暂限于 Euler 步进 |
| 通用离散扩散 (D3PM / SEDD) | 离散 V^d；一般率矩阵 Q_t 或 CTMC 得分 | 完整转移矩阵 NELBO / 时间依赖 Concrete Score | LM1B PPL: D3PM ≤ 76.90、SEDD ≤ 32.79；OWT ≤ 24.10 | SEDD 时间依赖无法缓存跳步；早期 8k 词表与矩阵实现拖累收敛 |
| 掩码离散扩散 (MDLM) | V^d ∪ {[MASK]}；SUBS 零掩码 + 保留未掩码 | Rao-Blackwellized L^∞_NELBO（等价加权 MLM；调度无关） | LM1B ≤ 23.00 (327B)；SAR 89.3 s/seq；HG38 DNA ≤ 3.199 | 同算力标准 PPL 上界仍距自回归约 10–14%（综合 14–25%） |
| 自回归模型 (AR Transformer / Mamba) | 离散 V^d；从左到右自回归条件分解 | 精确下一词元交叉熵（精确似然） | LM1B 20.86 (327B)；OWT 17.54；HG38 Mamba 3.067 | 单向因果掩码导致双向表征下游（GLUE 74.88）显著弱于双向编码器 |

### 核心观点

- ==观点==：本工作台推断，离散扩散模型近年来能够迅速逼近自回归语言模型，核心驱动力来自理论统一与工程收敛的双向解耦——理论上，Generator Matching 通过无穷小生成元 L_t 和 Bregman Divergence 证明了流模型、扩散模型、跳跃过程与离散 CTMC 只是同一马尔可夫线性演化方程（KFE）在不同状态空间上的特化实例，使得不同过程可以线性叠加（Markov Superposition）并直接按乘积空间拼接进蛋白等多模态生成；工程上，MDLM 主动收缩到单向吸收态 [MASK] 与 SUBS 硬约束，把原本需要近似矩阵乘积或得分比率的复杂目标坍缩为 DiT + RoPE 架构下的加权 MLM 交叉熵，才将离散扩散的困惑度差距从 D3PM 时代的 ≤ 76.90 压缩至距离自回归 14%–25% 以内并保留双向编码优势。但在同分布自回归似然与常规左向生成吞吐上，MDLM 目前仍落后于成熟的自回归 Transformer；该路线能否从「双向表征增强与蛋白/DNA 联合生成」迈向通用长文本主力架构，取决于无时间条件缓存采样与半自回归（SAR）块解码在真实长上下文吞吐与全局可控编辑任务中能否兑现超越自回归 KV-cache 的净收益。

---

## 原文摘录与一手信源存证

> 然而重要的是要记住，离散状态空间中不存在数学扩散过程（SDE 不存在于离散状态空间中）。我们不使用 ODE/SDE，而是使用连续时间马尔可夫链（CTMC）。
> — 原文摘录，文字段落 1；证据 `digest-material-810d5287815cb4edfa0b8f604c2f297c8ce55c1f832f3d4f47ece01834c7d6f3-excerpt-1@2`

> 事实证明，Flow Matching 的原理并非 flow 或甚至 CTMC 所独有。相反，这些是构建带马尔可夫过程的生成模型的一般学习原理。这引出了 Generator Matching 框架——一个扩展并统一离散和连续 flow 与扩散模型到一个框架的生成式建模框架。
> — 原文摘录，文字段落 2；证据 `digest-material-810d5287815cb4edfa0b8f604c2f297c8ce55c1f832f3d4f47ece01834c7d6f3-excerpt-2@2`

一手材料：

- An Introduction to Flow Matching and Diffusion Models (Chapter 7: Discrete Diffusion Models) · MIT CSAIL (Peter Holderrieth & Ezra Erives) · [原站](https://arxiv.org/abs/2506.02070) · [主体档案：Ezra Erives](../entities/people/Ezra%20Erives.md) / [主体档案：Peter Holderrieth](../entities/people/Peter%20Holderrieth.md) · [本地原件](../../../raw/ef0b5e9c5afb61af230e9d2affa57355c24568b49ee8492eae5d5b641e48c2f7)
  材料版本 `digest-material-ef0b5e9c5afb61af230e9d2affa57355c24568b49ee8492eae5d5b641e48c2f7@1`；获取方式 `search_web_verified_summary`。
  > - Section 7.1 Continuous-Time Markov Chain (CTMC) Models: Defines discrete state space S = V^d (vocabulary V, sequence length d, used for text or DNA). — 原文提取
  > - Equations (85)-(86): Off-diagonal transition rates Q\_t(y|x) \>= 0 for y != x; diagonal staying rate Q\_t(x|x) = -sum\_\{y != x\} Q\_t(y|x) to conserve total probability mass. — 原文提取
- Generator Matching: Generative modeling with arbitrary Markov processes · Peter Holderrieth et al. · [原站](https://arxiv.org/abs/2410.20587) · [主体档案：Peter Holderrieth](../entities/people/Peter%20Holderrieth.md) · [本地原件](../../../raw/5030e8979daf465261e212e9d7757f372a8166e1a93f87576fb2e8d9ee2550ee)
  材料版本 `digest-material-5030e8979daf465261e212e9d7757f372a8166e1a93f87576fb2e8d9ee2550ee@1`；获取方式 `search_web_verified_summary`。
  > Authors: Peter Holderrieth, Marton Havasi, Jason Yim, et al. — 原文提取
  > Introduces Generator Matching, a modality-agnostic generative modeling framework built on arbitrary Markov processes and their infinitesimal generators. — 原文提取
- Simple and Effective Masked Diffusion Language Models · Subham Sekhar Sahoo et al. · [原站](https://arxiv.org/abs/2406.07524) · [主体档案：Subham Sekhar Sahoo](../entities/people/Subham%20Sekhar%20Sahoo.md) · [本地原件](../../../raw/a718fc93f4926832fe012b0f8306870b5b2257a7c2e35366a50b394d9bea9334)
  材料版本 `digest-material-a718fc93f4926832fe012b0f8306870b5b2257a7c2e35366a50b394d9bea9334@1`；获取方式 `search_web_verified_summary`。
  > Authors: Subham Sekhar Sahoo, Marianne Arriola, Yair Schiff, et al. — 原文提取
  > Proposes Masked Diffusion Language Models (MDLM), a simplified and effective masked discrete diffusion framework for text generation. — 原文提取

归属与范围：本文（微信公众号 human five 于 2026-11-16 09:53 转载）系 MIT 6.S184 课程讲义《An Introduction to Flow Matching and Diffusion Models》（arXiv:2506.02070，Peter Holderrieth & Ezra Erives，2025-06-02，共 84 页）第 7 章《Discrete Diffusion Models》的逐节中文译文，因微信 HTML 转换丢失行内 LaTeX 公式；已穿透核验 MIT CSAIL 讲义主源及 Generator Matching（arXiv:2410.20587）、MDLM（arXiv:2406.07524）等一手文献，并通过概念历程五步框架重构原理拆解。

来源缺口：

- `unavailable`：arXiv PDF 全文未本地下载归档：arXiv:2506.02070（84 页 MIT 6.S184 讲义）、arXiv:2410.20587 与 arXiv:2406.07524 仅留存基于 search\_web 检索核实的元数据、章节摘要与核心定理公式，待联网后补抓完整 PDF 原件（含公式符号与附录 C 证明细节）。 [线索](https://arxiv.org/abs/2506.02070)

[返回赛道总览](../赛道总览.md#digest-810d5287815cb4ed) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
