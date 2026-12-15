---
title: "DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）"
type: blog_digest
sector: "具身智能"
source: "XPENG Robotics · University of Washington (arXiv:2611.11854)"
published_at: "2026-12-01"
raw_sha256: "3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2"
material_version: "digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2@1"
origin_url: "https://arxiv.org/abs/2611.11854"
trigger_source: "机器人产业应用 INNOLINK"
trigger_url: "https://mp.weixin.qq.com/s/ohrODmivbaebVThu_TYsLw"
trigger_title: "DASH：快慢解耦击穿 VLA 延迟瓶颈，人形机器人 “分层扩容” 的路径跑通了？"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.989
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "DASH (Decoupled Asynchronous System for Humanoids)", "entity": "XPENG Robotics", "mechanism": "冻结 Qwen3.5/Qwen3-VL（System 2）取 25/50/75/100% 路由隐藏态，经 LCM 三进程最新值总线接入 ResNet-152 + 12 层 4 步流匹配 DiT 动作头（System 1），配随机帧偏移失步训练与分数步长自适应聚合。", "metric_or_tradeoff": "RTX 4090 上 0.8B–8B 动作路径锁 50 ms / 20 Hz（较同步 9.7→4.1 Hz 提速 2.1×–4.9×），4B 异步 RoboTwin 达 69.5%（+5.9 pp），但 8B 降至 65.9% 且仅测准静态任务。", "source_url": "https://arxiv.org/abs/2611.11854"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Asynchronous RoboTwin Benchmark", "entity": "XPENG Robotics", "mechanism": "改造暂停等待推理的原版 RoboTwin（50 任务 × 5 种子，250 回合），按真实推演耗时在仿真时间轴计费延迟，内生暴露执行延迟 δ_exec 与语义陈旧度 δ_ctx。", "metric_or_tradeoff": "揭示无失步训练的纯异步运行较同步降 0.9–2.7 pp；真机 24 次抓放对比（23/24 vs 16/24）混杂了固定偏移与自适应聚合器变量。", "source_url": "https://arxiv.org/html/2611.11854v1"}]
---

<a id="digest-3887ceb2d7df791c"></a>
# DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）

2026-12-01 · XPENG Robotics · University of Washington (arXiv:2611.11854) · 有来源缺口

[本地原件归档](../../../raw/3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2) · 固定材料版本 `digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2@1` · [一手原站](https://arxiv.org/abs/2611.11854) · [触发线索（机器人产业应用 INNOLINK）](https://mp.weixin.qq.com/s/ohrODmivbaebVThu_TYsLw)

## 观点

- 观点：DASH 通过三进程异步总线、冻结 VLM 加独立 Action-Head Vision Encoder（ResNet-152）、错帧训练与小数累积插值，将 VLA 控制频率锁在 20 Hz，但 8B 主干未延续 4B 收益。
- 定义：DASH（[arXiv:2611.11854](https://arxiv.org/abs/2611.11854)）是面向 Dexterous Humanoid 与 Humanoid Manipulation 的快慢（Fast/Slow）异步 VLA 框架，实现控制频率与 VLM 规模的 Latency-Agnostic Scaling。
- 背景与归属：XPENG Robotics（占 5/7 作者）与 University of Washington 2026-11 联合预印本（HTML 原文公开），未经同行评审，未公开代码仓库与真机具体硬件型号。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 2. (a) Uncertainty grows along the prediction horizon: the early portion of an a…](assets/auto_pdf_3887ceb2_fig2.webp)
![原论文 p.4 · Fig. 3. DASH architecture. The policy is split into a slow VLM (System 2) and a fast…](assets/auto_pdf_3887ceb2_fig3.webp)
![原论文 p.5 · Fig. 4. Desynchronized training data. The two visual channels are sampled at differen…](assets/auto_pdf_3887ceb2_fig4.webp)
![原论文 p.5 · Fig. 5. Adaptive interpolation for temporal aggregation. The fractional offset measur…](assets/auto_pdf_3887ceb2_fig5.webp)
![原论文 p.6 · Fig. 6. Success rate by backbone size (Table I): synchronous inference, Async (w/o de…](assets/auto_pdf_3887ceb2_fig6.webp)
![原论文 p.7 · Fig. 7. Matched simulation episodes, synchronous inference (top) vs. DASH (bottom). F…](assets/auto_pdf_3887ceb2_fig7.webp)
![原论文 p.7 · Fig. 8. DASH on the real humanoid: three of the language-conditioned pick-and-place i…](assets/auto_pdf_3887ceb2_fig8.webp)
<!-- primary-visual-gallery:end -->

## 问题重述（Formulation）与三进程异步总线架构

传统单体同步 VLA 的推理-执行延迟随 VLM 参数量 N 单调增长，令大模型泛化与高频闭环直接冲突。针对 Asynchronous Robot Control 与 Asynchronous Inference，DASH 将策略拆为慢速语义模块（System 2，冻结预训练 Qwen3.5-0.8B 或 Qwen3-VL-2B/4B/8B）与快速动作模块（System 1，12 层 cross-only Flow-Matching DiT，隐藏维度 1024、8 头注意力、4 步积分，搭配 ResNet-152 实时视觉编码器 Action-Head Vision Encoder），令控制频率仅由 Fast 动作头决定，主干扩容仅改变语义上下文过期时间。

系统在 LCM（Lightweight Communications and Marshalling）UDP 发布/订阅总线上并行运行 Environment、VLM 服务端与动作服务端三个无阻塞进程，各端维护 FIFO 队列并在每次推理前取最新帧，张量传输耗时毫秒级。跨时间尺度特征融合（Fusion）方面，DiT 从冻结 VLM 的 25%、50%、75%、100% 深度读取四段缓存隐藏状态，在交叉注意力键/值端拼接 ResNet-152 提取的当前帧 Fresh Vision 特征。在 4B 异步 RoboTwin 消融测试（Ablation，Table IV，50 任务 / 250 轨迹）中，冻结 VLM 且无独立视觉编码器仅得 55.0%，全量微调（Adapting VLM Backbones）恢复至 62.6%，而冻结 VLM 加 ResNet-152 的 DASH 配方达 69.5%（高出全量微调 +6.9 个百分点），同时保持可训练参数量不随主干扩容上升。

## 错帧训练与累积小数时间聚合

单纯拆分异步进程在标准对齐训练下会因部署期语义过期而掉点。DASH 引入两项零额外推理开销的时序一致性（Consistency）机制：

- 均匀错帧训练（Desynchronized Training）：训练采样时保持动作端为当前帧及锚定动作块，将 VLM 端输入随机回退 0 至最大观测时差对应的帧数，不增额外延迟输入或门控分支，使模型隐式适配过期语义；Table I 显示未加错帧训练的异步基线在四档规模均低于或持平同步基线，加入后各档提升 +3.2 至 +7.2 个百分点。
- 累积小数偏移插值（Temporal Aggregation）：针对异步动作块到达间隔抖动，对相对执行周期的实数偏移做累积求和，以整数增量步进队列、以小数部分在相邻动作间做线性插值，消除整数取整导致的轨迹顿挫。

## 延迟、仿真与真机实测结果

在 RTX 4090（480×640）实测（Table II）中，图像预处理 15 ms、动作头 35 ms，VLM 主干从 0.8B（53 ms）升至 8B（193 ms）。在计入推理延迟的异步 RoboTwin 50 任务（250 条轨迹，Table I）上，同步基线随主干扩容从 9.7 Hz（103 ms）跌至 4.1 Hz（243 ms），DASH 始终稳态运行于 20 Hz（50 ms，提速 2.1×–4.9×），成功率在 0.8B / 2B / 4B / 8B 分别达 65.5% / 69.1% / 69.5% / 65.9%，较同步基线高 +1.0 / +2.7 / +5.9 / +3.2 个百分点，但 8B 较 4B 回落 3.6 个百分点。真机双灵巧手桌面抓放测试（Table III，4 类物品各 24 次试验）中，DASH 加自适应聚合器达 23/24（95.8%），同步固定偏移基线为 16/24（66.7%）。

| 架构路线（Architectures） | 控制频率决定因素 | 过期特征处理 | 块间对齐与边界 |
| --- | --- | --- | --- |
| 单体同步 VLA（RT-2/OpenVLA/π0） | 受 VLM+动作头总延迟限制（9.7→4.1 Hz） | 无过期处理 | 固定步长，主干扩容恶化抖动 |
| 固定偏置双系统（GR00T N1/Helix） | 拆双系统但同步训练或固定偏移 | 冻结语言或固定步数偏置 | 固定整数步进，抗延迟波动弱 |
| 推理时前推异步（RTC/VLASH） | 服务端重叠或修补动作前缀 | 前推状态或补全前缀 | 主要缓解动作过期，未治视觉特征过期 |
| DASH（XPENG · UW） | LCM 异步总线锁死 20 Hz（50 ms） | 冻结 VLM 四层 + 实时 ResNet-152 + 错帧训练 | 累积小数插值；8B 掉点且缺全身动态验证 |

## 交叉核查与口径边界

本工作台核查显示，论文未披露真机人形型号、灵巧手自由度与机载算力配置，亦未开源代码；真机 24 次对比同时更换了异步运行时与自适应聚合器两个变量（缺少单变量对照），且全部实验限于准静态桌面抓放，尚未验证双足动态行走、强接触扰动及 8B 以上持续扩容规律。

---

## 原文摘录与一手信源存证

> 人形机器人大模型化的产业进程中，「延迟诅咒」始终是端到端视觉语言动作（VLA）路线绕不开的底层矛盾。基座模型的参数规模越大，语义理解、任务规划的上限就越高，但推理延迟会随参数规模扩大显著增长，直接拉低整条控制链路的响应频率，最终让 “更强的模型” 反而难以适配真实场景的实时性要求。
> — 原文摘录，文字段落 1；证据 `digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2-excerpt-1@1`

> 11 月 9 日，小鹏机器人与华盛顿大学团队联合提交的 DASH 论文（arXiv:2611.11854），为这一矛盾给出了新的工程解法：通过将慢速语义模块与快速动作头解耦并发，在 0.8B 到 8B 的全参数规模下，系统动作路径均可维持约 50 毫秒延迟与 20Hz 的动作输出频率，相较传统同步架构提升 2.1 至 4.9 倍。
> — 原文摘录，文字段落 2；证据 `digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2-excerpt-2@1`

一手材料：

- Decoupled Asynchronous System for Humanoids (DASH): Latency-Agnostic Scaling of Vision-Language-Action Models for Humanoid Manipulation (HTML Full Text) · XPENG Robotics · University of Washington · [原站](https://arxiv.org/html/2611.11854v1) · [主体档案：XPeng](../entities/companies/XPeng.md) / [主体档案：University of Washington](../entities/labs/University%20of%20Washington.md) / [主体档案：Bingzhang Wang](../entities/people/Bingzhang%20Wang.md) · [本地原件](../../../raw/32c3bac1549761569dd0c746829d334e9775bc376ae308c2102b4f6478b471e8)
  材料版本 `digest-material-32c3bac1549761569dd0c746829d334e9775bc376ae308c2102b4f6478b471e8@1`；获取方式 `http_full_text`。
  > Affiliation:  XPENG Robotics, Santa Clara, CA, USA. — 原文提取
  > Affiliation:  University of Washington, Seattle, WA, USA. — 原文提取
- arXiv:2611.11854 Abstract & Metadata (v1 2026-11-09, v2 2026-11-12) · XPENG Robotics · University of Washington · [原站](https://arxiv.org/abs/2611.11854) · [主体档案：XPeng](../entities/companies/XPeng.md) / [主体档案：University of Washington](../entities/labs/University%20of%20Washington.md) / [主体档案：Bingzhang Wang](../entities/people/Bingzhang%20Wang.md) · [本地原件](../../../raw/22216cfa867d9a15a47c1b541e655e38a02812dfc194f98da4ed59093dbf25e5)
  材料版本 `digest-material-22216cfa867d9a15a47c1b541e655e38a02812dfc194f98da4ed59093dbf25e5@1`；获取方式 `http_full_text`。
  > Abstract: Vision-language-action (VLA) models pair a vision-language backbone with an action head, but in closed-loop control the backbone sits on the control-critical path: while it computes, the robot keeps moving, so each executed action is conditioned on an increasingly stale observation. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已穿透微信二手解读稿（机器人产业应用 INNOLINK，2026-12-01）并完整取回 arXiv:2611.11854 摘要页与 v1 HTML 论文全文（v1 2026-11-09 提交，v2 2026-11-12 修订）。核验确认：论文原题 Decoupled Asynchronous System for Humanoids (DASH)，由 XPENG Robotics（Santa Clara）与 University of Washington 团队联合发表；逐项校准了 RTX 4090 上 0.8B–8B 模型的 VLM/动作头分拆延迟、250 回合异步 RoboTwin 消融数据（揭示 8B 组较 4B 峰值回落 3.6 个百分点），以及真机 24 次抓放对比中的聚合器变量混杂与硬件未披露缺口。

来源缺口：

- `not_disclosed`：arXiv:2611.11854 论文未披露真机实验所用具体人形机器人型号、灵巧手自由度与机载端侧算力配置（Table II 仅列 RTX 4090 测算延迟），亦未公开代码仓库或项目主页链接。 [线索](https://arxiv.org/html/2611.11854v1)
- `pending_verification`：真机 24 次桌面抓放对比中，DASH（23/24）与同步基线（16/24）同时改变了异步架构与自适应时间聚合器两个变量，且全篇测试集中于准静态桌面操作，双足动态行走与长程接触扰动场景尚无实证数据。 [线索](https://arxiv.org/abs/2611.11854)

[返回赛道总览](../赛道总览.md#digest-3887ceb2d7df791c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
