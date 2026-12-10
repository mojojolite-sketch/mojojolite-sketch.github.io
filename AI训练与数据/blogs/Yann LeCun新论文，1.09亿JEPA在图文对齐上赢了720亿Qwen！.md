---
title: "Yann LeCun新论文，1.09亿JEPA在图文对齐上赢了720亿Qwen！"
type: blog_digest
sector: "AI训练与数据"
source: "arXiv:2610.39302 · LeCun & Balestriero"
published_at: "2026-11-09"
raw_sha256: "07a1c4f2102ccf174458161851bf36b04ac7b64bb29b4c4c019b68fc6ce6f06c"
material_version: "digest-material-07a1c4f2102ccf174458161851bf36b04ac7b64bb29b4c4c019b68fc6ce6f06c@1"
origin_url: "https://arxiv.org/abs/2610.39302"
trigger_source: "智猩猩AI"
trigger_url: "https://mp.weixin.qq.com/s/a_tHUmotMXHllMY8KLJ3hg"
user_comments: "这篇论文在说啥？ 用/r看看和微信公众号的总结是不是对的"
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.9317
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "pretraining_arch_scaling", "pattern_id": "jepa_latent_world_model", "system": "Text JEPA (LeJEPA + SIGReg, arXiv:2610.39302)", "entity": "AMI Labs / NYU / Brown University", "mechanism": "从零初始化双向BERT编码器，在同一场景多段独立描述间采样2全局+6局部裁剪视图，以LeJEPA多视图均值对齐配合SIGReg谱各向同性高斯正则在潜空间剥离句法干扰项", "metric_or_tradeoff": "109M BERT-B在WIT-1024对齐DINOv2-B均值0.184超越Qwen2.5-72B的0.154，但依赖LLaVA视觉重标注且第4种子在SIGReg权重翻倍后跌至0.121", "source_url": "https://mp.weixin.qq.com/s/a_tHUmotMXHllMY8KLJ3hg"}]
---

<a id="digest-07a1c4f2102ccf17"></a>
# Yann LeCun新论文，1.09亿JEPA在图文对齐上赢了720亿Qwen！

2026-11-09 · arXiv:2610.39302 · LeCun & Balestriero · 有来源缺口

[本地原件归档](../../../raw/07a1c4f2102ccf174458161851bf36b04ac7b64bb29b4c4c019b68fc6ce6f06c) · 固定材料版本 `digest-material-07a1c4f2102ccf174458161851bf36b04ac7b64bb29b4c4c019b68fc6ce6f06c@1` · [一手原站](https://arxiv.org/abs/2610.39302) · [触发线索（智猩猩AI）](https://mp.weixin.qq.com/s/a_tHUmotMXHllMY8KLJ3hg)

> [!IMPORTANT]
> 用户关注点（TG）：这篇论文在说啥？ 用/r看看和微信公众号的总结是不是对的

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==柏拉图表征定理与好视角 LeJEPA（Proving and Improving the Platonic Representation Hypothesis with JEPAs）是什么（核心定义）==：Randall Balestriero 与 Yann LeCun 将柏拉图表征假说（Platonic Representation Hypothesis, PRH）证明为有限世界状态下的数学定理（Platonic Representation Theorem），即多个独立模态的联合嵌入预测架构（JEPA）只要在同一世界状态的两次独立观测（Good Views）上构造正样本对并用各向同性高斯正则（SIGReg）防坍塌，其白化表征必收敛至仅差一个正交旋转（Orthogonal Procrustes Rotation）的同一马尔可夫算子谱特征空间；同时证明自回归 Next-Token Prediction 等价于单文档局部切片（Bad Views）的 JEPA，因特征维度被单模态措辞与句法干扰项（Nuisance）占据而只能靠万亿级 Token 规模缓慢向视觉表征对齐。
- 背景与归属：一手材料为布朗大学（Brown University）计算机科学助理教授 Randall Balestriero（前 Meta FAIR 博士后）与纽约大学（New York University, NYU）教授、AMI Labs 联合创始人兼执行董事长 Yann LeCun 于 2026 年 10 月 29 日联合发布的预印本论文（[arXiv:2610.39302](https://arxiv.org/abs/2610.39302)）及开源复现仓（[galilai-group/prh-proof](https://github.com/galilai-group/prh-proof)）。全部 345 次训练登记于 `paper/runs.csv`（含抢占重排累计约 5,500 GPU-hours），训练生命周期基于 `stable-pretraining`（revision `ab836bf699a2be712dfcf980a5eb70d36391e876`）。两位作者均隶属于聚焦 JEPA 世界模型路线的商业创企 AMI Labs。
- 核心实证与边界：在 `UCSC-VLAA/Recap-DataComp-1B`（940M 张网页图像的文本描述，共 4,627 个分片文件、492 GB 文本）上训练的 109M 参数好视角文本 LeJEPA（BERT-B + SIGReg，上下文窗口 64 tokens），在 WIT-1024 上与冻结 DINOv2 ViT-B（CLS）的 10-NN 互近邻（Mutual 10-NN）对齐 3 种子均值达 0.184（seed 0/1/2 分别为 0.191 / 0.181 / 0.179），高于 Qwen2.5-72B（0.154）、Llama-3-70B（0.151）及 CLIP text 编码器；在相同语料上达到同水准对齐仅需 21.6M 样本（2.77B tokens），样本效率为 Next-Token Prediction（900M 样本、38.52B tokens，WIT 0.111）的 42 倍（Token 效率约 14 倍）。仅通过单个正交旋转即可将独立训练的图像与文本编码器组合为图像描述器（COCO CIDEr 达 0.838）；在无配对样本（Pair-Free，采用 Schnaus 等人基于 `pylibmgm 1.1.2` 的方法）ImageNet-100 上零样本 Top-5 准确率达 64 %（对比 8B 参数以内语言模型最高 56 %）。边界与未解缺口包括：（1）940M 规模文本训练的 Good Views 依赖 LLaVA-LLaMA-3 视觉重述（recaption）与 alt-text 配对，在 2.24M 图像文本源消融中，无视觉锚点的纯文本改写（alt-text + Qwen2.5-7B-Instruct 同义改写）WIT 对齐仅得 0.058–0.061（单句遮盖 bad views 为 0.054–0.056），大幅落后于含 LLaVA 视觉描述的三文本混合组（0.095–0.115）；（2）长程文本训练存在显著超参脆弱性，Flickr30k 消融中提高 SIGReg 权重（`lamb` = 0.05 或 0.1）或撤除梯度裁剪（`--clip 1.0`）会引发多组完整坍塌（R@1 跌至 0.000–0.001），且 940M 第 4 组种子因每卡 batch 缩放导致有效 SIGReg 权重翻倍至 0.02，WIT 得分骤降至 0.121（对应 `clip-b` 对齐亦由 0.215 降至 0.145）；（3）模型最大输入长度限于 64 tokens，论文与仓库均未提供通用推理、长上下文或指令遵循评测。

> 口径与利益披露：本导读事实与数据全部取自 Randall Balestriero 与 Yann LeCun 公开的一手预印本（arXiv:2610.39302）及官方实验代码仓（galilai-group/prh-proof）；Yann LeCun 兼任 AMI Labs 执行董事长，Randall Balestriero 兼任 AMI Labs 研究员，该团队长期主张以 JEPA 非生成式世界表征替代自回归大语言模型路径，读数时需纳入技术路线竞争利益背景。

### 一、核心机制与关键数据

#### 1. 数学证明链条：从经验假说到 Platonic Representation Theorem

论文在 [prh/theory.py](https://github.com/galilai-group/prh-proof/blob/main/prh/theory.py) 与 [tests/test_theory.py](https://github.com/galilai-group/prh-proof/blob/main/tests/test_theory.py) 中用 NumPy（float64）对有限世界状态 `z`（边缘分布 `p`，对称正样本联合分布 `pi`）下的 Theorem 1–4 与 Proposition 1–3 给出形式化陈述及 3,000 个随机世界的数值验证：

- Proposition 1（谱解唯一性）：在白化约束（均值零、协方差为单位阵）下，最小化平方预测损失的 k 维 JEPA 编码器唯一收敛至马尔可夫转移算子（`S = D^-1/2 pi D^-1/2`）在正交补空间上对应最大 k 个特征值 `mu_1 >= ... >= mu_k` 的特征函数张成子空间，且允许任意正交旋转。
- Theorem 1（好视角旋转等价性）：当各模态通过单射渲染函数观测同一世界状态 `z`，且各自采用同一世界关系核 `pi` 生成的好视角（Good Views）正样本对独立训练 JEPA 时，其最优解 `f_m(g_m(z))` 在观测支撑集上必定仅差一个正交 Procrustes 旋转（数值误差小于 1e-8）。
- Theorem 2（核失配的 Davis-Kahan 上界）：当两模态正样本核 `pi_1` 与 `pi_2` 存在偏差（误差算子 `E = T_pi1 - T_pi2`，用算子范数与 Hilbert-Schmidt 范数衡量）时，最佳正交旋转后的跨模态表征距离受限于 `2 * sqrt(2) / delta * min(sqrt(k) * ||E||_op, ||E||_HS)`，其中 `delta = mu_k - mu_{k+1}` 为谱隙（spectral gap）。
- Proposition 2 & 3（旋转可辨识性与自回归损失分解）：仅靠二阶矩白化无法确定旋转矩阵 `Q`，精确恢复 k 维旋转至少需要 k 个处于一般位置的跨模态配对（k-1 个配对仍留有反射自由度）；自回归 Next-Token Prediction 交叉熵可拆解为负内积预测项与 `logsumexp` 配分函数反坍塌项，存在 `GL(k)` 线性可逆对称性，零温度极限下退化为间隔损失。
- Theorem 3（干扰项下界与好/坏视角分化）：将观测拆分为世界状态 `z` 与模态私有干扰项 `nu ~ q`（如英文用词习惯或局部视角），好视角 `pi (x) q q^T` 的正样本对在两次采样间独立抽取干扰项，使状态解释协方差特征值全部等于 1、干扰维数 `r = 0`；坏视角（如同一句子的遮盖局部切片或自回归上文预测下文）沿同一观测的干扰核 `B` 保持相关性（`C = A (x) B`），只要 `B` 的次大特征值保留较强相关性，前 k 个主方向就会被 `r` 个纯干扰维（`C_f` 特征值为 0）占据，跨模态旋转误差下界被锁死在 `2 * (k - tr C^{1/2}) >= 2r`。
- Theorem 4（任意正样本对的覆盖度定理）：针对混合视角构建一般观测分布 `W` 与诱导世界核 `pi_W`，通过 Sinkhorn 迭代（`with_marginal`）构造对称联合分布并分解状态子空间与干扰子空间的正交基 `Qs`、`Qn`，当谱隙 `delta = mu_k - max(mu_{k+1}, eta) > 0` 且覆盖跨块误差 `eps_op`、`eps_hs` 受控时，表征与理想世界谱解的距离受 `coverage_bound` 约束（在 `line_alignment` 合成世界中，坏视角在 `reach = 0.005` 下每状态仅 1 个样本时对齐低于 0.5，需增至 64 个样本才能越过 0.9，而好视角在单样本下即大于 0.999999999）。

#### 2. 主体实验与效率对比：样本效率 42 倍与跨模态迁移

- 同源小规模可控验证（Flickr30k 与 MSR-VTT）：在 Flickr30k（29k 训练 / 1,014 验证 / 1,000 测试图像，每图 5 条人类标注，8 GB）上从零训练 ViT-S/16 图像 JEPA（约 2 GPU-hours）与文本模型（约 1 GPU-hour），用 1,014 个验证对拟合单正交旋转并在 1,000 条测试文本上检索（随机基准 0.001）：好视角文本 JEPA（同一图像不同标注作视角）与冻结 DINOv2 ViT-B/14 对齐 R@1 约 0.25（3 种子均值对照：bad-view 遮盖片段 0.133，Next-Token 0.118）；与从零训练的图像 JEPA 双向对齐 R@1 达 0.044（bad-view 0.027，Next-Token 0.021），Mutual 10-NN 达 0.062（bad-view 0.047，Next-Token 0.042）。在 `nuisance_fraction.csv`（`k=128`）实测中，好视角场景方差解释率（`scene_explained`）为 0.648–0.658，而 bad-view 降至 0.505–0.510，Next-Token 仅 0.438–0.442（超过 55 % 方差被单文档干扰项占用）。在 MSR-VTT 视频多视角对照（6.3 GB 视频 + 1.9 GB 抽帧，每片段抽 8 帧与 20 条标注）中，图像与文本双端同时采用好视角（`msrvtt-image-good` × `msrvtt-text-good`）比单边或双边坏视角取得最高跨模态对齐与检索（seed 2 Mutual 10-NN 0.0671 / R@1 0.039，对比双边坏视角 0.0426 / 0.018）。
- 规模化对比（Recap-DataComp-1B 到 WIT-1024 与 COCO-5k）：将文本端扩展至 Recap-DataComp-1B 全量 940M 网页图像文本（4,627 个 parquet 文件，每文件约 203k 图像、占内存约 0.3 GB），109M 参数好视角 BERT-B（`rtall-b64` / `l01-s1` / `l01-s2`，训练 900M 样本 / 115.56B tokens）在 WIT-1024 上与 DINOv2-B Mutual 10-NN 达 0.184（3 种子 0.191 / 0.181 / 0.179），unbiased-CKA 达 0.518；在 COCO-5k（1.6 GB，跨数据集旋转拟合于 Flickr）上与 DINOv2-B Mutual 10-NN 达 0.169、CKA 达 0.620（超越 Qwen2.5-72B 的 0.108 / 0.534 与 Llama-3-70B 的 0.113 / 0.587）。在 CLIP 视觉族（`clip-b`/`clip-l`/`clip-h`）上，109M 好视角文本 JEPA seed 0 WIT 得分分别达 0.221 / 0.224 / 0.233，超越 Qwen2.5-72B（0.193 / 0.203 / 0.210）、Llama-3-70B（0.188 / 0.201 / 0.206）与 CLIP 原生文本编码器（0.151 / 0.154 / 0.159）。此外在冻结视觉编码器横向对比（`image_encoders.csv`）中，文本 JEPA（BERT-B, 50M）对不同视觉族的兼容度排序为 `DINOv2-g + DINOv3-7B`（CLS + mean patch RMS 归一化拼接，R@1 0.535 / R@5 0.824 / m-kNN 0.256）> `DINOv3 ViT-7B/16`（0.531）> `DINOv2 ViT-g/14`（0.460）> `I-JEPA ViT-g/16`（IN-22k，0.246）> `MAE-L`（WIT 0.126）。
- 标度律预测、单旋转描述与无配对对齐：在 10.2M 图像、混合好视角比例 `q`（0.001 至 1）与样本数（5M 至 320M）的相图网格上拟合对齐标度律，并在训练前预注册 85 组随机 `(q, M)` 实验（`phase_law_predictions.csv`），实测预测均方根误差为 0.0093（95 % 区间评估支持 `--subsample 200`）。在下游应用上，冻结文本 JEPA 后接轻量解码器（`CaptionDecoder` / `LMDecoder`）并在训练时匹配线性映射残差注入高斯噪声（`sigma` = 0.5–4.0），单凭一个正交旋转即可将视觉特征译为描述文本（COCO CIDEr 达 0.838）。在无配对（Pair-Free）设定下（加载 Schnaus 等人 37 GB `rosetta` 嵌入缓存或 1.7 GB `no-qwen` 子集，2–3 CPU-hours 单线程求解），无需任何跨模态配对样本拟合分布对齐，在 ImageNet-100 上零样本 Top-5 达 64 %（超越 8B 以内 LLM 的 56 % 上限），但负对照实验（`--shuffle` 打乱或部分随机种子）也表明无配对优化存在局部最优失败风险。

#### 3. 工程实现与超参/数据边界（`prh-proof` 架构与消融细节）

- 代码复用与定制边界：训练框架直接调用 `stable_pretraining.methods.lejepa.LeJEPA`（全局视角均值不变性损失 + SIGReg）、`spt.Module` / `spt.Manager`（DDP 与 SLURM 抢占恢复）、`MultiViewTransform`、`RankMe` 与 `OnlineWriter`。因上游视觉库缺乏分词与文本采样能力，作者在 `prh` 中补充了 `TextView`（默认 2+6 视角、span 裁剪与 15 % 掩码）、`EpochSampler`（解决 Lightning DDP 强制将 Torch `RandomSampler` 替换为全量 `DistributedSampler` 的问题）、`RecapText` / `RecapImages` / `CocoCaptions` / `MSRVTTClips`（对比 `LanceVideoSegments` 全帧存储需 45 GB，抽 8 帧方案仅需 1.9 GB）、`prh.views.Photometric`（规避 Kornia 在 CPU 采参导致的每视角约 130 ms 延迟，把 8 视角 ViT-S 单步耗时从 0.76 s 压至 0.29 s）以及 `prh.views._rgb`（修正 CMYK ImageNet JPEGs 4 通道残留）。另外，Recap-DataComp-1B 全量图像拉取达 28 TB、ImageNet-1k 为 150 GB，而纯文本训练可跳过图像下载。
- 文本源依赖与纯文本瓶颈（`text_sources.csv`）：在 2.24M 图像（11 个分片）消融中，`all three`（alt-text + 两条 LLaVA-LLaMA-3 重述）好视角 WIT 均值 0.107（0.095–0.115），`LLaVA recaptions` 两组均值 0.080（R@1 0.348），而用 Qwen2.5-7B-Instruct 对 alt-text 做纯文本同义改写（`alt-text + text-only paraphrase`）WIT 仅得 0.060（0.058–0.061），相比单句遮盖 bad views 的 alt-text（0.055）提升极微，证明目前方案仍高度依赖由视觉描述器注入跨模态语义的文本视角，尚未解决从无配对纯文本语料中自动构造 Good Views 的难题。
- 稳定性消融（`ablations.csv`）：在 Flickr30k（默认 2+6 视角、15 % 掩码，R@1 0.230–0.260）上，不做片段裁剪（whole captions）会导致 R@1 下滑 25 %（跌至 0.180–0.193），温和裁剪下滑 18 %（0.191–0.211）；将掩码增至 30 %（seed 1）或减少视角为 2+2（seed 1、2）时出现坍塌（R@1 0.000）；启用非融合 AdamW 梯度裁剪（`--clip 1.0`，避开 `fused=False` 与 `cudnn_sdp` 规划报错）可将 2+2 视角 R@1 恢复至 0.258–0.267；但即使开启裁剪，将 `lamb` 设为 0.05 仍坍塌（0.001），`lr = 1e-3` 亦完全坍塌（无可用检查点），同时 BERT-T/S/B/L 中更大宽度（Post-LN BERT）必须将学习率降至 `1e-4` 并配合梯度裁剪才能避免后期崩溃。

### 横向对比

| 模型 / 训练目标 | 参数量 | 训练语料 / Token 量 | WIT-1024 (vs DINOv2-B m-kNN) | WIT-1024 CKA (vs DINOv2-B) | WIT-1024 (vs CLIP-B m-kNN) | COCO-5k (vs DINOv2-B m-kNN) | Flickr30k 30k-pair R@1 |
|---|---|---|---|---|---|---|---|
| Good-view Text LeJEPA (BERT-B, 940M) | 109M | Recap 940M 图像文本 / 115.56B tokens | 0.184 (3 种子均值; seed 0: 0.191) | 0.518 (seed 0) | 0.221 (seed 0) | 0.169 (seed 0) | 0.464–0.485 |
| Good-view Text LeJEPA (BERT-B, 2.16M) | 109M | Recap 2.16M 图像文本 / 2.77B tokens (21.6M 样本) | 0.109 (3 种子均值) | — | — | — | 0.372–0.399 |
| Next-Token Prediction (BERT-B, 940M) | 109M | Recap 940M 图像文本 / 38.52B tokens (900M 样本) | 0.111 (3 种子均值) | — | 0.136–0.137 | — | 0.328–0.346 |
| Bad-view Text LeJEPA (BERT-B, 940M) | 109M | Recap 940M 图像文本 / 38.52B tokens (900M 样本) | 0.087 (3 种子均值) | — | 0.103–0.108 | — | 0.309–0.348 |
| Qwen2.5-72B (NTP) | 72B | 18T tokens | 0.154 | 0.418 | 0.193 | 0.108 | — |
| Llama-3-70B (NTP) | 70B | 15T tokens | 0.151 | 0.380 | 0.188 | 0.113 | — |
| Llama-3-8B (NTP) | 8B | 15T tokens | 0.145 | 0.377 | 0.187 | 0.109 | — |
| Mistral-7B (NTP) | 7B | 未披露 | 0.140 | 0.349 | 0.180 | 0.112 | — |
| Qwen2.5-0.5B (NTP) | 0.5B | 18T tokens | 0.102 | 0.318 | 0.135 | 0.100 | 0.240 |
| CLIP Text Encoder | — | 400M 图文对 (对比学习) | — | — | 0.151 | — | 0.489 |

### 核心观点

- ==观点==：本工作台推断，这篇论文的真正贡献在于用马尔可夫算子谱理论精确拆解了自回归 Next-Token Prediction 在跨模态世界建模中的结构性低效（单文档局部切片将超过半数表示维度浪费在句法与措辞干扰项上，被迫以 42 倍样本量和百倍参数量硬换表征对齐），同时以公开实验代码验证了正样本视角质量决定多模态几何收敛上限；但该方案目前仍未跨过两道工程门槛——其 940M 规模的好视角实质上依赖 LLaVA 视觉重述模型注入的跨模态先验（纯文本改写消融效果接近失效），且受限于 64 tokens 短上下文与对 SIGReg 权重/梯度裁剪的极高坍塌敏感度，短期内尚无法直接取代具备长程推理与指令遵循能力的自回归大模型底座。

---

## 原文摘录与一手信源存证

> 10 月 29 日，Randall Balestriero 和Yann LeCun在 arXiv 上发布论文 《Proving and Improving the Platonic Representation Hypothesis with JEPAs》 。
> — 原文摘录，文字段落 1；证据 `digest-material-07a1c4f2102ccf174458161851bf36b04ac7b64bb29b4c4c019b68fc6ce6f06c-excerpt-1@1`

> 论文证明，在特定条件下，如果图像模型和文本模型各自从同一场景的不同观察中学习，即使分开训练，它们学到的表征也可以通过一次旋转对齐。
> — 原文摘录，文字段落 2；证据 `digest-material-07a1c4f2102ccf174458161851bf36b04ac7b64bb29b4c4c019b68fc6ce6f06c-excerpt-2@1`

一手材料：

- Proving and Improving the Platonic Representation Hypothesis with JEPAs · Randall Balestriero, Yann LeCun / Brown University, New York University (NYU), AMI Labs · [原站](https://arxiv.org/abs/2610.39302) · [主体档案：Brown University Computer Science](../entities/labs/Brown%20University%20Computer%20Science.md) / [主体档案：GalilAI Group](../entities/labs/GalilAI%20Group.md) / [主体档案：NYU Courant Institute](../entities/labs/NYU%20Courant%20Institute.md) · [NotebookLM](https://notebook.google.com/notebook/a5a6cb11-e073-464c-ae6c-a945ef70f174) · [Drive](https://drive.google.com/file/d/107bhS1-0SG3qCeGw6iuE17ZzjKh5xRZB/view?usp=drivesdk)
  材料版本 `digest-material-06a5fc823460253bd81c09437f31342c8e90c4e0220d396ef1e41f2b933d6883@1`；获取方式 `http_pdf_download`。
  > Everything is read from \`data/\<name\>\`, a folder or a symbolic link to an existing copy; \[\`docs/data.md\`\](https://github.com/galilai-group/prh-proof/blob/main/docs/data.md) gives every download command and the expected layouts. — PDF p.3

归属与范围：完成一手信源追溯与 /r 逐项事实复核：获取 Randall Balestriero 与 Yann LeCun（布朗大学 / NYU / AMI Labs）发布的《Proving and Improving the Platonic Representation Hypothesis with JEPAs》（arXiv:2610.39302）及官方开源代码与实验数据库（github.com/galilai-group/prh-proof），构建包含完整理论证明代码、复现指南、全量 CSV 实验数据表与 13 张原始矢量图的 1.62MB 归档 PDF；完成论文四大定理与实验结果拆解，并对微信公众号（智猩猩AI）总结的 10 项核心主张进行逐条核查（确认核心数字 100% 匹配，同时揭示第 4 种子退化至 0.121、训练坍塌敏感性、1样本=3倍Token/8视图计算代价、Captioner 背后挂载 DINOv2-g+DINOv3-L+Qwen2.5-1.5B/3B 重型组件等 4 处口径偏差，并补充 AMI Labs 背景、定理 3 干扰项方差占比、预注册标度律公式与零配对对齐实验等 5 项一手增量发现）。

来源缺口：

- `unavailable`：如何从无配对、无视觉锚点的纯文本语料（如 Common Crawl 原始网页文本）中自动挖掘或构造不携带单文档措辞干扰项（Nuisance）的“好视角（Good Views）”样本对，目前论文与作者团队均承认尚未解决（纯文本同义改写在 224 万图消融中仅得 0.060，相比单句遮盖 0.055 提升微弱，远低于包含 LLaVA 视觉描述的 0.107）。
- `pending_verification`：109M 文本 LeJEPA（BERT-B + SIGReg）在 9.4 亿张图规模下的训练稳定性与向超长上下文（\>64 tokens）及通用推理/指令遵循任务的迁移能力尚待验证：官方仓库披露第 4 个随机种子（有效 SIGReg 权重翻倍至 0.02）WIT 对齐得分从 0.184 骤降至 0.121，且 Flickr 消融显示调整正则权重或去掉梯度裁剪极易引发完整表征坍塌（R@1 跌至 0.000–0.001）。

[返回赛道总览](../赛道总览.md#digest-07a1c4f2102ccf17) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
