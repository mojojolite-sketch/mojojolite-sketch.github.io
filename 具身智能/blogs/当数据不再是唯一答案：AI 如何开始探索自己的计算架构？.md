---
title: "当数据不再是唯一答案：AI 如何开始探索自己的计算架构？"
type: blog_digest
sector: "具身智能"
source: "MetaCircle AI (元环智能)"
published_at: "2026-11-30"
raw_sha256: "da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0"
material_version: "digest-material-da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0@1"
origin_url: "https://metacircleai.github.io/better-world-models/"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/vANYMFE_1aYbX0wDzliDYA"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9688
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "MetaCircle SuperMimic Joint-Attention Policy", "entity": "MetaCircle AI", "mechanism": "参考动作与本体观测各转为 10 个帧级 Token，先经分 Q/K/V 投影的 Joint Attention 交互，再各自经 SwiGLU 精炼并由 MLP 输出 29 关节角。", "metric_or_tradeoff": "A100 45 分钟同配 Return 0.897 升至 0.938，参数 912 万降至 167 万（降 82%）；H100 3 小时达标缩至 26.6 分钟（仓库纪录 16.08 分钟）。", "source_url": "https://metacircleai.github.io/better-world-models/"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "MetaCircle V-JEPA & DIAMOND World Models", "entity": "MetaCircle AI", "mechanism": "V-JEPA 将显式帧差 Δt 支路经 Cross-Attention 注入时空注意；DIAMOND 将干净历史+Δt 走 W 形主干，带噪当前帧全分辨率直通末端融合。", "metric_or_tradeoff": "CLEVRER 碰撞准确率 59.0% 升至 85.7%（19.9M 参数、免 Warmup）；DIAMOND Krull FVD 降 18.4%、LPIPS 降 7.4%（419 万参数）。", "source_url": "https://metacircleai.github.io/better-world-models/"}]
---

<a id="digest-da057e9902c2928e"></a>
# 当数据不再是唯一答案：AI 如何开始探索自己的计算架构？

2026-11-30 · MetaCircle AI (元环智能) · 有来源缺口

[本地原件归档](../../../raw/da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0) · 固定材料版本 `digest-material-da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0@1` · [一手原站](https://metacircleai.github.io/better-world-models/) · [触发线索（human five）](https://mp.weixin.qq.com/s/vANYMFE_1aYbX0wDzliDYA)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==MetaCircle AI 世界模型架构重构实验是什么（核心定义）==：由 MetaCircle AI 联合复旦大学物理系与清华大学 AI 学院研究者发起的一组受控架构消融与基准复现实验，在保持训练数据、损失目标与优化配方不变的条件下，将元模型（meta-model）搜索出的分流交互与时序差分计算图分别替换控制类（SuperMimic）、表征类（V-JEPA）与生成类（DIAMOND）三类世界模型的默认骨干网络（MLP、ViT、U-Net），在更少或同等参数量下实现跨三类任务平均 49.6% 的指标提升。
- 背景与归属：核心技术路线与数据出自 [MetaCircle AI 官方研究博客](https://metacircleai.github.io/better-world-models/)（2026-11，采用 CC BY 4.0 协议）及开源基准仓库 [MetaCircleAI/supermimic-speedrun](https://github.com/MetaCircleAI/supermimic-speedrun)，第一作者为 Bangzhe Huang（MetaCircle AI、复旦大学物理系 Fudan University），合作作者为 Ziming Liu（MetaCircle AI、清华大学 AI 学院 Tsinghua University）。一手博客与开源仓库均未披露商业赞助或外部资助方；研究团队公开邀请外部提交任务以测试其 meta-model 架构搜索能力。
- 核心实证与边界：在受控条件下，SuperMimic 策略网络于单卡 A100 相同 45 分钟训练内将 10,000 条分层采样动作的均值回报（return）从 0.897 提升至 0.938（参数量由 9.12M 降至 1.67M）；叠加 CUDA graph 等工程优化后，单卡 H100 80 GB 达到目标回报 0.9363（覆盖 129,487 条 BONES-SEED 动作库）的用时在博客阶段缩短至 26.6 分钟，并在 GitHub 公开榜单进一步推进至 27.57 分钟（Adam）与 16.08 分钟（切换 Muon 优化器，2026-11-26 记录）；V-JEPA 缩减版在 CLEVRER 测试集 1,000 段视频上的碰撞预测平衡准确率（chance 为 50%）由 59.0%（约 59%）升至 85.7%（约 86%），AUC 由 67.0 升至 93.4，参数量维持 19.9M；DIAMOND 在 Atari Krull 512 段测试片段上的 50 帧连续想象 FVD 由 13.62 降至 11.11（降幅 18.4%），LPIPS 由 0.0383 降至 0.0355（降幅 7.4%），参数量由 4.41M 降至 4.19M。实证边界与缺口在于：（1）生成三组结构的 meta-model 本身网络架构、搜索空间定义、试错轮次与搜索阶段 GPU 算力成本均未公开或开源，GitHub 仓库仅覆盖 SuperMimic Speedrun 策略训练与评测；（2）SuperMimic 训练与评测完全在物理仿真器内针对 Unitree G1 模型执行，未包含真机部署验证，V-JEPA 与 DIAMOND 分别基于 128×128 桌面刚体仿真视频 CLEVRER 与 64×64 Atari 游戏帧，尚未验证至更高分辨率真实开放世界视频；（3）另有外链 https://metacircleai.github.io/just-change-the-architecture/ 返回 HTTP 404，全部技术细节以实际可访问的一手英文博客与 GitHub 仓库为准。

> 口径与利益披露：本导读全部事实与数据取自 MetaCircle AI 署名博客与开源代码库；作者团队正开发并对外征集任务的闭源 meta-model 工具，当前公开仅覆盖最终产出架构与 SuperMimic 复现代码，搜索阶段的算力开销与失败候选分布未予披露。

<!-- primary-visual-gallery:begin -->
![原站图表 · Figure 2 The two policy architectures. Left: the original SuperMimic architecture. An ML…](assets/auto_web_da057e99_fig1.webp)
![原站图表 · Figure 3 Return versus training time on a single H100. The gray line is taken from the S…](assets/auto_web_da057e99_fig2.webp)
![原站图表 · Figure 5 The two video encoders. Left: the scaled-down V-JEPA, in which patch tokens pas…](assets/auto_web_da057e99_fig3.webp)
![原站图表 · Figure 6 The same test video under the five kinds of perturbation (each at its strongest…](assets/auto_web_da057e99_fig4.webp)
![原站图表 · Figure 7 The two denoisers. Left: the original DIAMOND architecture, in which the histor…](assets/auto_web_da057e99_fig5.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 控制类世界模型：SuperMimic 与 Unitree G1 全身动作追踪

[MetaCircle AI 研究博客](https://metacircleai.github.io/better-world-models/)指出，SuperMimic（原论文将 SONIC 所需的 128 卡 7 天训练压缩至单卡 H100 约 3 小时）通过学习可微世界模型预测 Unitree G1 人形机器人执行动作后的下一状态，并在世界模型想象中前滚 32 步将追踪误差直接反向传播给策略网络。

- 原架构瓶颈：策略每步接收未来 10 帧参考动作与过去 10 帧本体感知观测，原版 Uni-SuperMimic 先用 4 层 MLP 将 10 帧参考动作强行压缩为单一 32 维向量，再与展平的观测历史拼接后送入另一组 4 层 MLP 输出 29 个关节目标角（总参数量 9.12M）。这种在观测当前机器人状态前就预先丢弃参考细节的压缩顺序，会导致机器人接近失衡时丢失近期落脚关键帧信息。
- 重构后 Joint token 策略：将 10 帧参考动作与 10 帧历史观测分别映射为每帧 1 个 token（共 20 个 token），先通过单层联合注意力（joint-attention），双方在保留各自独立 Q/K/V 投影的前提下直接交互筛选相关帧，再拆分为两组分别经由独立 SwiGLU 层精炼，最后展平并由小型 MLP 输出 29 个关节目标。该结构去除 32 维瓶颈，参数量降至 1.67M（约为原版五分之一）。
- 受控实验与 Speedrun 演进：在单卡 A100 相同配方下训练 45 分钟（学习率 8e-4、EMA 0.98、10,000 条分层采样动作评测），原版 MLP 因单步更快多跑出超 1,000 步，最终均值回报仅 0.897；Joint 策略达到 0.938。结合 [MetaCircleAI/supermimic-speedrun](https://github.com/MetaCircleAI/supermimic-speedrun) 仓库公布的固定规则（单卡 H100 80 GB、固定 Uni-SuperMimic d78a5e2 评测器与 129,487 条 BONES-SEED 动作库、种子 1、最终检查点全库回报需高于 0.9363）：在共享 BF16、torch.compile、融合旋转与 no-sync 训练循环，以及将世界模型更新捕获为单一 CUDA graph、合并有限性检查减少主机等待并修复片段末帧重置边界等工程优化后，原版 MLP 基线达到目标回报约需 65 分钟（2026-11-09），Joint 策略配 Adam（lr 8e-4、2,600 次迭代）用时 27.57 分钟（博客中对应工程版本为 26.6 分钟）；2026-11-26 进一步将策略与世界模型优化器统一切换为 Muon（lr 1.2e-3、1,600 次迭代）后，达标时间缩短至 16.08 分钟。

#### 2. 表征类世界模型：V-JEPA 与 CLEVRER 物理推理

在基于无标签视频掩码预测的 V-JEPA 框架下，实验采用 CLEVRER 3D 物理推理数据集（8,000 段视频自监督预训练，冻结主干后训练相同读出网络，在 1,000 段未见测试视频上评估），模型观看 32 帧并预测未来 16 帧事件。

- 基线与重构计算图：基线为缩减版 V-JEPA，将 128×128 视频切分为时空 patch token 后送入 4 个标准 Transformer 块（总参数量含读出网络为 19.9M），需依赖学习率 warmup 避免早期表征坍缩。新架构接收完全相同的 patch token，将由常规算子组成的双路径计算图重复应用两次（总参数量同为 19.9M，且无需 warmup）：一条路径显式计算相邻时间步 token 的帧差 Δt，依次接时间维卷积、空间维卷积、仅沿时间轴的自注意力与 MLP，直接组织物体速度与轨迹变化；另一条路径对全时空 token 执行自注意力，再通过交叉注意力读取 Δt 下游运动特征，最后合并输出至相同预测器与读出网络。
- 跨世界迁移来源与评测结果：该计算图由 meta-model 最初在极简 2D 红球匀速撞击静止方块世界搜得（该 2D 任务准确率由 67.4% 升至 95.8%），随后结构零修改直接迁移至 128×128 CLEVRER 并从头训练。测试集碰撞发生预测平衡准确率由 59.0% 升至 85.7%，AUC 由 67.0 升至 93.4；在涵盖碰撞发生、次数、首次时间与空间位置的四类问题综合评分（0 为随机基准、100 为全对）上，原视频得分由 21.1 升至 60.3（全对率得分由 13.1 升至 51.8），在施加平移、局部遮挡、降帧率、放大及换色换光照五类最强测试集外扰动后，新架构四题均分维持 41.8、全对率得分维持 35.6（保留约 70% 分数），基线则跌至 13.3 与 6.1（接近随机水平）。

#### 3. 生成类世界模型：DIAMOND 与 Atari Krull 扩散帧想象

DIAMOND（NeurIPS 2024）通过扩散去噪网络基于过去 4 帧与玩家动作逐帧想象未来画面。实验使用 DIAMOND 官方智能体在 Atari 游戏 Krull 中采集约 500,000 帧并按回合划分数据集，双方均采用相同的 EDM 扩散目标、3 步采样与 100,000 训练步数，在 512 段固定测试片段上连续自回归想象 50 帧（3 个随机种子均值）。

- 双分支去噪解耦：原版 DIAMOND 采用单一 4 层 U-Net，将 4 帧历史与带噪当前帧沿通道拼接后一并下采样至 8×8 再上采样至 64×64（4.41M 参数），迫使同一组卷积同时承担多尺度运动推断与像素级去噪细节恢复两项互相干扰的任务。新去噪器（4.19M 参数）拆分为两条分支：历史分支仅接收干净历史帧、上一帧与相邻帧差 Δt，在 64×64 至 8×8 间执行 W 形（W-shaped）多尺度反复重采样并在 16×16 尺度执行三次注意力，承担主要计算量以推断场景演进；当前帧分支将带噪当前帧与历史及 Δt 经单层卷积处理，全程保持全分辨率直通，仅在末端与历史分支汇合一次输出去噪结果。
- 量化表现：在参数量微降的情况下，50 帧想象视频的 FVD 由 13.62 降至 11.11（降低 18.4%），逐帧感知差异 LPIPS 由 0.0383 降至 0.0355（降低 7.4%）。

#### 4. 跨任务结构共性

博客总结指出，三组由 meta-model 独立生成的架构在设计原则上高度收敛：默认结构均将异质信息（参考动作与当前状态、静态空间外观与跨帧动态变化、历史干净帧与带噪当前帧）混入同构模块从头处理到底；新架构则利用 SwiGLU、分离投影注意力与 Δt 帧差算子先对不同性质的信号分路加工，再在合适节点交互汇总。值得注意的是，元模型在视频表征（V-JEPA）与视频生成（DIAMOND）两类不同任务中均独立选出了相邻帧差 Δt 算子。

### 横向对比

![机制横向对比：控制类 vs 表征类 vs 生成类](assets/auto_da057e99_matrix.svg)

| 世界模型类别 | 基线代表与任务 | 原默认架构与参数量 | 重构后核心机制与参数量 | 受控实验关键量化结果 | 对应一手来源 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 控制类 | SuperMimic（Unitree G1 动作追踪，BONES-SEED 129,487 动作库） | 4 层 MLP 先将 10 帧参考压至 32 维再解码（9.12M） | 20 token 独立投影联合注意力 + 分组 SwiGLU（1.67M） | A100 45 分钟均值回报 0.897 → 0.938；H100 达 0.9363 耗时由约 65 分钟工程基线缩至 26.6 / 27.57 分钟（Muon 进一步至 16.08 分钟） | [研究博客](https://metacircleai.github.io/better-world-models/) / [Speedrun 仓库](https://github.com/MetaCircleAI/supermimic-speedrun) |
| 表征类 | V-JEPA 缩减版（CLEVRER 128×128 3D 物理碰撞推理） | 4 层标准 Transformer 块，需学习率 warmup（19.9M） | 帧差 Δt 时空卷积/时间注意力分支 + 全时空交叉注意力，重复两次，无需 warmup（19.9M） | 碰撞平衡准确率 59.0% → 85.7%；AUC 67.0 → 93.4；强扰动下全对率得分 6.1 → 35.6（保留约 70% 能力） | [研究博客](https://metacircleai.github.io/better-world-models/) |
| 生成类 | DIAMOND（Atari Krull 64×64 50 帧扩散想象） | 单一 4 层通道拼接 U-Net（4.41M） | 干净历史与 Δt 走 W 形多尺度主干 + 带噪当前帧全分辨率直通分支末端汇合（4.19M） | FVD 13.62 → 11.11（-18.4%）；LPIPS 0.0383 → 0.0355（-7.4%） | [研究博客](https://metacircleai.github.io/better-world-models/) |

### 核心观点

- ==观点==：本工作台推断，当具身控制、物理表征与扩散世界模型在数据规模与训练目标之外仍普遍沿用通用 MLP、标准 ViT 与单通道拼接 U-Net 时，针对物理信号特性（时序差分 Δt、状态与参考条件解耦、高低频信息分流）的归纳偏置重构能够以更低参数量释放接近半个量级的样本与收敛效率红利；不过在 meta-model 本身的搜索空间、试错算力账本以及高维真实物理场景（真机迁移与高分辨率真实视频）的缩放代价公开之前，当前实证仍属于面向中小型受控模型的结构效率验证，其作为通用自动化架构发现引擎的净投资回报率尚待后续算力明细与真机数据检验。

---

## 原文摘录与一手信源存证

> 过去十几年，人工智能的发展，很大程度上建立在数据、算力和模型规模的持续增长之上。从 CNN 到 Transformer，从大规模预训练到 Scaling Law，模型能力不断突破，人类也逐渐建立起一套成熟的神经网络设计范式。
> — 原文摘录，文字段落 1；证据 `digest-material-da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0-excerpt-1@1`

> 但当 AI 开始进入更加复杂的任务，一个问题正在变得值得重新审视：在不断扩大模型规模之外，模型本身的计算结构，是否还有尚未被充分探索的空间？
> — 原文摘录，文字段落 2；证据 `digest-material-da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0-excerpt-2@1`

一手材料：

- How Much Better Can World Models Get by Changing Only the Architecture? · MetaCircle AI · [原站](https://metacircleai.github.io/better-world-models/) · [主体档案：MetaCircle AI](../entities/companies/MetaCircle%20AI.md) · [本地原件](../../../raw/9a1eca5cf6b9f362e76f2ffd72a09b1e5ee2f17738397d8255ad361dda9e852a)
  材料版本 `digest-material-9a1eca5cf6b9f362e76f2ffd72a09b1e5ee2f17738397d8255ad361dda9e852a@1`；获取方式 `http_full_text`。
  > How Much Better Can World Models Get by Changing Only the Architecture? — 原文提取
  > Most world models fall into three categories. Some learn the dynamics of an environment and use them to train embodied control policies, some learn how the physical world works from video, and some directly generate future frames. — 原文提取
- MetaCircleAI/supermimic-speedrun: How fast can one H100 train a humanoid to track 129,487 human motions? · MetaCircle AI · [原站](https://github.com/MetaCircleAI/supermimic-speedrun) · [主体档案：MetaCircle AI](../entities/companies/MetaCircle%20AI.md) · [本地原件](../../../raw/453ddc0a6c3f9d7850fdf0618927f153ec22cde36758d45cd2cb0d9d5cc9cc87)
  材料版本 `digest-material-453ddc0a6c3f9d7850fdf0618927f153ec22cde36758d45cd2cb0d9d5cc9cc87@1`；获取方式 `http_full_text`。
  > How fast can one H100 train a humanoid to track 129,487 human motions? — 原文提取
  > \*\*Current record: 16.08 minutes.\*\* The single-H100 training curve of the \[SuperMimic paper\](https://arxiv.org/abs/2610.28480) reaches this level at about 3 hours, and the original \[Uni-SuperMimic\](https://github.com/Motphys/Uni-SuperMimic) policy takes about 65 minutes with the same engineering used here. — 原文提取

归属与范围：已沿公众号 candidate\_links 穿透至 MetaCircle AI 官方英文研究博客（Bangzhe Huang, Ziming Liu, 2026-11）及 GitHub 开源仓库 supermimic-speedrun；原附带链接 just-change-the-architecture 返回 404 已记录为 unavailable 缺口，元模型生成器实现与探索算力开销记录为 not\_disclosed。

来源缺口：

- `not_disclosed`：生成三组新网络结构的元模型（meta-model）本身架构、搜索空间定义、试错轮次与探索阶段 GPU 算力成本尚未开源或公开论文细节，GitHub 仓库仅覆盖 SuperMimic Speedrun 策略训练与评测。 [线索](https://metacircleai.github.io/better-world-models/)
- `unavailable`：公众号文末所附链接 https://metacircleai.github.io/just-change-the-architecture/ 返回 HTTP 404，已穿透至实际生效的一手英文研究博客 https://metacircleai.github.io/better-world-models/。 [线索](https://metacircleai.github.io/just-change-the-architecture/)

[返回赛道总览](../赛道总览.md#digest-da057e9902c2928e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
