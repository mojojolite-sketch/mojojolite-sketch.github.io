---
title: "MetaCircle AI 世界模型架构重构：元模型搜索分流计算图在 SuperMimic、V-JEPA 与 DIAMOND 上的实测"
type: blog_digest
sector: "具身智能"
source: "MetaCircle AI (元环智能)"
published_at: "2026-11-30"
raw_sha256: "da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0"
material_version: "digest-material-da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0@1"
origin_url: "https://metacircleai.github.io/better-world-models/"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/vANYMFE_1aYbX0wDzliDYA"
trigger_title: "当数据不再是唯一答案：AI 如何开始探索自己的计算架构？"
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
# MetaCircle AI 世界模型架构重构：元模型搜索分流计算图在 SuperMimic、V-JEPA 与 DIAMOND 上的实测

2026-11-30 · MetaCircle AI (元环智能) · 有来源缺口

[本地原件归档](../../../raw/da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0) · 固定材料版本 `digest-material-da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0@1` · [一手原站](https://metacircleai.github.io/better-world-models/) · [触发线索（human five）](https://mp.weixin.qq.com/s/vANYMFE_1aYbX0wDzliDYA)

## 观点

- 观点：在数据、损失与优化配方保持不变的前提下，MetaCircle AI 用元模型搜出的信号分流与时序差分（Δt）计算图替换 MLP、ViT 与 U-Net，跨三类世界模型以更少或同等参数取得平均 49.6% 指标提升，但元模型本身未开源且未经真机验证。
- 定义：由 MetaCircle AI 联合复旦大学物理系与清华大学 AI 学院研究者发起的受控架构消融实验，覆盖控制类（SuperMimic）、表征类（V-JEPA）与生成类（DIAMOND）三类世界模型。
- 背景与归属：依据 MetaCircle AI 2026-11 研究博客（作者 Bangzhe Huang、Ziming Liu）与开源仓库 `MetaCircleAI/supermimic-speedrun` 整理；团队正开发闭源元模型并对外征集任务，搜索算力成本未公开。

<!-- primary-visual-gallery:begin -->
![原站图表 · Figure 2 The two policy architectures. Left: the original SuperMimic architecture. An ML…](assets/auto_web_da057e99_fig1.webp)
![原站图表 · Figure 3 Return versus training time on a single H100. The gray line is taken from the S…](assets/auto_web_da057e99_fig2.webp)
![原站图表 · Figure 5 The two video encoders. Left: the scaled-down V-JEPA, in which patch tokens pas…](assets/auto_web_da057e99_fig3.webp)
![原站图表 · Figure 6 The same test video under the five kinds of perturbation (each at its strongest…](assets/auto_web_da057e99_fig4.webp)
![原站图表 · Figure 7 The two denoisers. Left: the original DIAMOND architecture, in which the histor…](assets/auto_web_da057e99_fig5.webp)
<!-- primary-visual-gallery:end -->

## 行业基线与架构盲区

世界模型（让智能体在内部模拟物理环境演化与动作后果的预测模型）近年来主要依靠堆叠数据规模与训练算力推进性能，底层的神经网络拓扑往往直接沿用 MLP、标准 ViT 或通道拼接 U-Net 等通用模板。MetaCircle AI 的这组受控消融指向一个长期被忽视的架构盲区：这类默认结构习惯把物理含义截然不同的异质信号（例如机器人本体状态与未来参考轨迹、静态背景像素与瞬时运动速度、干净历史帧与带噪目标帧）直接混入同构模块从头处理，迫使网络浪费大量参数去重新解耦本可前置分离的物理信息。

元模型（用于自动搜索和生成下游神经网络拓扑结构的上层设计模型）在三个差异显著的领域独立收敛到了同一套结构归纳偏置：利用独立投影保留信号组别身份，显式引入相邻帧差 Δt（用相邻两帧相减直接提取物体运动速度与位移变化的时序差分特征），并在合适节点先交互、后分路精炼。以人形机器人控制基线 SuperMimic 为例，原版架构在单卡 H100 上训练 3 小时即可收敛，相较 SONIC 在 128 张 GPU 上训练 7 天已属极轻量方案，但其内部「先压缩、后决策」的信息流依然埋下了明显瓶颈：在看到机器人当前本体感觉（机器人通过关节编码器与惯性单元感知自身姿态和速度的内部信号）之前，原版 4 层 MLP（9.12M 参数）就先把未来 10 帧参考动作硬压缩成单一 32 维向量，再与观测历史拼接。当机器人处于奔跑中侧向急闪并紧接 270 度旋转等失衡边缘时，未来 1–2 帧的落脚细节起决定作用，而姿态稳定时才需要放眼更长步态窗口；提前压缩机制把细粒度时序线索过早碾平，导致控制精度受限。

## 三类世界模型架构重构与受控实测

为确保收益全部来自计算图拓扑改动，研究在三类任务中均锁定数据集、损失函数与基础训练超参，对控制、表征与生成三条路线分别实施了架构替换与量化评测。

在控制类任务（SuperMimic · Unitree G1 动作追踪）中，新 Joint 策略彻底反转了原版的信息顺序，改为「先交互、后精炼」。系统把 10 帧参考动作与 10 帧观测历史转化为 20 个 token，送入单层联合注意力层，并通过各自独立的 Q、K、V 线性投影严格保留参考与观测的组别身份（group identity）；完成跨帧动态对齐后，再将两路表征分流送入独立的 SwiGLU（带门控机制的前馈激活单元，能按需筛选通道信息）层各自精炼，最终由轻量 MLP 输出 29 个关节控制目标，总参数量由 9.12M 骤降至 1.67M。在完全一致的配方（学习率 lr=8e-4、指数移动平均 EMA=0.98、单卡 A100 训练 45 分钟，并于 10,000 条分层采样动作上评估）下，原版多跑了超过 1,000 个训练步，均值回报仅达 0.897，而新架构达到 0.938。扩展至 129,487 条 BONES-SEED 动作库并在单卡 H100 80 GB 上追平 3 小时基线回报 0.9363 时，工程基线耗时 65 分钟，新架构配合 Adam 缩至 26.6 至 27.57 分钟，切换 Muon 优化器（面向矩阵参数的二阶近似优化算法，常用于加速深度网络收敛）后进一步压缩至 16.08 分钟。

在表征类任务（V-JEPA · CLEVRER 3D 物理推理）中，评测遵循 8,000 段视频自监督预训练（观看前 32 帧、预测后续 16 帧）加冻结编码器配读出网络的范式。新计算图先在极简 2D 碰撞世界搜得（准确率由 67.4% 升至 95.8%），随后零修改直接迁移至 128×128 分辨率的 CLEVRER 数据集，总参数量维持 19.9M 且无需学习率 warmup（训练初期逐步调高学习率以防梯度震荡的预热策略）。其双路结构将相邻帧差 Δt 送入时空卷积与时间注意力分支专门提取速度与轨迹特征，另一路全时空自注意力分支则经由交叉注意力按需读取运动信息。实测显示，碰撞预测平衡准确率由 59.0% 升至 85.7%（约 86%），AUC 由 67.0 升至 93.4；在五类强扰动压力测试下，四类问答均分仍维持 41.8（保留约 70% 基准分），而原版 4 层标准 ViT 跌至 13.3。

在生成类任务（DIAMOND · Atari Krull 50 帧扩散想象）中，原版采用单一 4 层 U-Net（4.41M 参数）将历史帧与带噪当前帧拼接后统一降采样，容易模糊精细边缘。新去噪器（4.19M 参数）拆分为两条物理职责分明的通路：历史帧与帧差 Δt 沿 W 形多尺度主干演化，并在 16×16 空间尺度执行三次注意力交互以捕捉长程动态；带噪当前帧则以全分辨率直通末端与主干特征汇合完成去噪。在 50 帧连续推演中，衡量视频分布连贯性的 FVD（越低越好）由 13.62 降至 11.11（降幅 18.4%），衡量单帧感知失真的 LPIPS（越低越好）由 0.0383 降至 0.0355（降幅 7.4%）。

| 模型类别 | 基线架构与参数 | 重构机制与参数 | 受控实测变化 |
| --- | --- | --- | --- |
| SuperMimic（控制） | 4 层 MLP 32 维瓶颈（9.12M） | 20 token 联合注意力 + 分组 SwiGLU（1.67M） | A100 回报 0.897 升至 0.938；H100 80 GB 达标 65 分钟缩至 16.08 分钟 |
| V-JEPA（表征） | 4 层标准 ViT（19.9M，需 warmup） | 帧差 Δt 分支 + 全时空交叉注意力（19.9M） | 碰撞准确率 59.0% 升至 85.7%（约 86%），AUC 67.0 升至 93.4 |
| DIAMOND（生成） | 单一通道拼接 U-Net（4.41M） | 历史+Δt W 形主干 + 当前帧全分辨率直通（4.19M） | FVD 13.62 降至 11.11（-18.4%），LPIPS 降 7.4% |

## 落地边界与选型约束

工程团队在借鉴这组架构思路时，需要清晰区分「可复用拓扑原则」与「可复现元搜索工具」两件事。一方面，信号分流、独立投影保组别以及显式帧差 Δt 注入均属轻量无外部依赖的模块改动，在具身控制策略网络、低分辨率物理预测器与小尺度视频扩散模型中可直接手写迁移，尤其适合显存和训练时长受限的团队。另一方面，整套实验对算力账本隐藏了上游搜索成本：能够产出这三套计算图的元模型处于闭源开发状态，外部团队无法评估「搜索一次架构所耗 GPU 小时」与「单任务训练节省的数十分钟」之间的投入产出平衡。

在场景外推维度上，三项测试均落在受控闭环基准内：SuperMimic 仅在仿真物理引擎中跑通，尚未面对真实 Unitree G1 硬件的电机延迟、足底打滑与传感器漂移；V-JEPA 与 DIAMOND 停留在 128×128 合成物理块和 Atari 像素帧，面对真实世界复杂光照、遮挡与高分辨率长视频时，简单帧差 Δt 极易受相机抖动与背景噪声污染，能否维持同等收益仍待实证。

## 交叉核查与口径边界

本工作台核查确认：开源仓库 `MetaCircleAI/supermimic-speedrun` 仅包含 SuperMimic 复现代码与相关训练脚本，生成三套架构的元模型网络结构、搜索空间、试错轮次与搜索 GPU 算力账本均未公开；博客提及的外链 `just-change-the-architecture` 返回 404 状态码。SuperMimic 的 45 分钟 A100 对比（10,000 条分层动作）及 H100 达标耗时均与原博客口径一致。本工作台推断：当前结果足以证明通用同构网络在多模态时序控制与物理推演中存在显著结构冗余，但在元模型搜索成本透明化及真机部署、高清开放世界视频验证补齐前，该方案宜作为局部架构改造参考，尚不足以支撑端到端自动架构替换的量产选型。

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
