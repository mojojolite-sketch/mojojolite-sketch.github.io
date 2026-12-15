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

- 观点：在数据、损失与优化配方不变前提下，MetaCircle AI 用元模型搜出的信号分流与时序差分（Δt）计算图替换 MLP、ViT 与 U-Net，跨三类世界模型以更少或同等参数取得平均 49.6% 指标提升，但元模型本身未开源且未验真机。
- 定义：MetaCircle AI 联合复旦物理系与清华 AI 学院研究者发起的受控架构消融实验，覆盖控制类（SuperMimic）、表征类（V-JEPA）与生成类（DIAMOND）三类世界模型。
- 背景与归属：依据 MetaCircle AI 2026-11 研究博客与开源仓库 `MetaCircleAI/supermimic-speedrun` 整理；作者正开发闭源元模型并对外征集任务，搜索算力成本未公开。

<!-- primary-visual-gallery:begin -->
![原站图表 · Figure 2 The two policy architectures. Left: the original SuperMimic architecture. An ML…](assets/auto_web_da057e99_fig1.webp)
![原站图表 · Figure 3 Return versus training time on a single H100. The gray line is taken from the S…](assets/auto_web_da057e99_fig2.webp)
![原站图表 · Figure 5 The two video encoders. Left: the scaled-down V-JEPA, in which patch tokens pas…](assets/auto_web_da057e99_fig3.webp)
![原站图表 · Figure 6 The same test video under the five kinds of perturbation (each at its strongest…](assets/auto_web_da057e99_fig4.webp)
![原站图表 · Figure 7 The two denoisers. Left: the original DIAMOND architecture, in which the histor…](assets/auto_web_da057e99_fig5.webp)
<!-- primary-visual-gallery:end -->

## 三类世界模型的架构重构与受控实测

三组重构均指向同一原则：默认结构将异质信号混入同构模块从头处理，而元模型独立搜出的结构利用独立投影、SwiGLU 与相邻帧差 Δt 先分路加工，再在合适节点交互。

控制类（SuperMimic · Unitree G1 动作追踪）：原版 4 层 MLP（9.12M 参数）先将 10 帧参考动作压至 32 维向量再拼观测历史，易丢落脚细节。新 Joint 策略将 10 帧参考与 10 帧观测转为 20 个 token，经单层独立投影联合注意力交互并分路进 SwiGLU，参数骤降至 1.67M。单卡 A100 45 分钟训练均值回报由 0.897 升至 0.938；单卡 H100 80 GB 跑通 129,487 条 BONES-SEED 动作库达标 0.9363 的耗时由工程基线 65 分钟缩至 26.6/27.57 分钟（Adam），切 Muon 优化器后进一步缩至 16.08 分钟。

表征类（V-JEPA · CLEVRER 3D 物理推理）：该计算图先在极简 2D 碰撞世界搜得（准确率由 67.4% 升至 95.8%），随后零修改迁移至 128×128 CLEVRER（同为 19.9M 参数，无需 warmup）：一路对帧差 Δt 做时空卷积与时间注意力捕捉速度轨迹，另一路全时空自注意力经交叉注意力读取运动特征。碰撞预测平衡准确率由 59.0% 升至 85.7%（约 86%），AUC 由 67.0 升至 93.4；五类强扰动下四题均分维持 41.8（保留约 70% 分数，基线跌至 13.3）。

生成类（DIAMOND · Atari Krull 50 帧扩散想象）：原版单一 4 层 U-Net（4.41M）拼接历史与带噪帧下采样，新去噪器（4.19M）拆为两条分支：历史与 Δt 走 W 形多尺度主干并在 16×16 尺度做三次注意力，带噪当前帧全分辨率直通末端汇合。50 帧 FVD 由 13.62 降至 11.11（-18.4%），LPIPS 由 0.0383 降至 0.0355（-7.4%）。

| 模型类别 | 基线架构与参数 | 重构机制与参数 | 受控实测变化 |
| --- | --- | --- | --- |
| SuperMimic（控制） | 4 层 MLP 32 维瓶颈（9.12M） | 20 token 联合注意力 + 分组 SwiGLU（1.67M） | A100 回报 0.897 升至 0.938；H100 80 GB 达标 65 分钟缩至 16.08 分钟 |
| V-JEPA（表征） | 4 层标准 ViT（19.9M，需 warmup） | 帧差 Δt 分支 + 全时空交叉注意力（19.9M） | 碰撞准确率 59.0% 升至 85.7%（约 86%），AUC 67.0 升至 93.4 |
| DIAMOND（生成） | 单一通道拼接 U-Net（4.41M） | 历史+Δt W 形主干 + 当前帧全分辨率直通（4.19M） | FVD 13.62 降至 11.11（-18.4%），LPIPS 降 7.4% |

## 交叉核查与口径边界

本工作台核查提示三处边界：其一，生成三套架构的 meta-model 本身网络、搜索空间、试错轮次与搜索 GPU 算力账本均未开源，GitHub 仅含 SuperMimic 复现代码；其二，SuperMimic 全程在仿真内运行无真机验证，V-JEPA 与 DIAMOND 限于低分辨率仿真与 Atari 帧，尚未验证开放世界高清视频；其三，外链 `just-change-the-architecture` 返回 404。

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
