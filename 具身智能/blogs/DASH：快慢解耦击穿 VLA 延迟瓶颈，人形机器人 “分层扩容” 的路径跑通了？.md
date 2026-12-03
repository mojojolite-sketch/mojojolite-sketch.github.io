---
title: "DASH：快慢解耦击穿 VLA 延迟瓶颈，人形机器人 “分层扩容” 的路径跑通了？"
type: blog_digest
sector: "具身智能"
source: "XPENG Robotics · University of Washington (arXiv:2611.11854)"
published_at: "2026-12-01"
raw_sha256: "3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2"
material_version: "digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2@1"
origin_url: "https://arxiv.org/abs/2611.11854"
trigger_source: "机器人产业应用 INNOLINK"
trigger_url: "https://mp.weixin.qq.com/s/ohrODmivbaebVThu_TYsLw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.989
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "DASH (Decoupled Asynchronous System for Humanoids)", "entity": "XPENG Robotics", "mechanism": "冻结 Qwen3.5/Qwen3-VL（System 2）取 25/50/75/100% 路由隐藏态，经 LCM 三进程最新值总线接入 ResNet-152 + 12 层 4 步流匹配 DiT 动作头（System 1），配随机帧偏移失步训练与分数步长自适应聚合。", "metric_or_tradeoff": "RTX 4090 上 0.8B–8B 动作路径锁 50 ms / 20 Hz（较同步 9.7→4.1 Hz 提速 2.1×–4.9×），4B 异步 RoboTwin 达 69.5%（+5.9 pp），但 8B 降至 65.9% 且仅测准静态任务。", "source_url": "https://arxiv.org/abs/2611.11854"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Asynchronous RoboTwin Benchmark", "entity": "XPENG Robotics", "mechanism": "改造暂停等待推理的原版 RoboTwin（50 任务 × 5 种子，250 回合），按真实推演耗时在仿真时间轴计费延迟，内生暴露执行延迟 δ_exec 与语义陈旧度 δ_ctx。", "metric_or_tradeoff": "揭示无失步训练的纯异步运行较同步降 0.9–2.7 pp；真机 24 次抓放对比（23/24 vs 16/24）混杂了固定偏移与自适应聚合器变量。", "source_url": "https://arxiv.org/html/2611.11854v1"}]
---

<a id="digest-3887ceb2d7df791c"></a>
# DASH：快慢解耦击穿 VLA 延迟瓶颈，人形机器人 “分层扩容” 的路径跑通了？

2026-12-01 · XPENG Robotics · University of Washington (arXiv:2611.11854) · 有来源缺口

[本地原件归档](../../../raw/3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2) · 固定材料版本 `digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2@1` · [一手原站](https://arxiv.org/abs/2611.11854) · [触发线索（机器人产业应用 INNOLINK）](https://mp.weixin.qq.com/s/ohrODmivbaebVThu_TYsLw)

## 深度拆解与复核

- ==DASH是什么（核心定义）==：DASH 是一种快慢解耦的异步视觉—语言—动作（VLA）控制框架，通过将冻结的 Qwen3.5/Qwen3-VL 主干（System 2）移出控制关键路径，配合 LCM 无阻塞三进程总线、ResNet-152 与 12 层 4 步流匹配 DiT 动作头（System 1）及失步训练（Desynchronized Training），解决大模型参数扩容导致机器人闭环控制频率下降的工程延迟瓶颈。
- 背景与归属：论文由小鹏机器人（XPENG Robotics，Santa Clara 团队与核心负责人 Jian Yao）联合华盛顿大学（第一兼通讯作者 Bingzhang Wang、Kehua Chen 等）于 2026 年 11 月 9 日提交、11 月 12 日修订并发布于 [arXiv:2611.11854](https://arxiv.org/abs/2611.11854)（[HTML 全文](https://arxiv.org/html/2611.11854v1)）。该研究在产业侧与 XPENG 自研人形平台落地推进高度关联，目前尚未公开完整源码与真机本体型号。
- Empirical 核心结果与实证边界：在 RTX 4090 上实测，DASH 将 0.8B 至 8B 全尺度模型的动作路径延迟锁定在 50 ms（对应 20 Hz 控制频率，较同步架构 9.7 Hz 至 4.1 Hz 提速 2.1 倍至 4.9 倍），250 回合异步 RoboTwin 成功率较同步基线提升 +1.0 至 +5.9 个百分点，真机桌面抓放实现 23/24 次成功。实证边界在于 DASH 仅解耦了模型参数规模与控制频率的绑定，尚未解除参数扩容与语义陈旧度之间的精度约束（8B 成功率 65.9% 低于 4B 峰值 69.5%），且现有仿真与真机评测全部局限于准静态桌面操作。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 2. (a) Uncertainty grows along the prediction horizon: the early portion of an a…](assets/auto_pdf_3887ceb2_fig2.webp)
![原论文 p.4 · Fig. 3. DASH architecture. The policy is split into a slow VLM (System 2) and a fast…](assets/auto_pdf_3887ceb2_fig3.webp)
![原论文 p.5 · Fig. 4. Desynchronized training data. The two visual channels are sampled at differen…](assets/auto_pdf_3887ceb2_fig4.webp)
![原论文 p.5 · Fig. 5. Adaptive interpolation for temporal aggregation. The fractional offset measur…](assets/auto_pdf_3887ceb2_fig5.webp)
![原论文 p.6 · Fig. 6. Success rate by backbone size (Table I): synchronous inference, Async (w/o de…](assets/auto_pdf_3887ceb2_fig6.webp)
![原论文 p.7 · Fig. 7. Matched simulation episodes, synchronous inference (top) vs. DASH (bottom). F…](assets/auto_pdf_3887ceb2_fig7.webp)
![原论文 p.7 · Fig. 8. DASH on the real humanoid: three of the language-conditioned pick-and-place i…](assets/auto_pdf_3887ceb2_fig8.webp)
<!-- primary-visual-gallery:end -->

#### 一、业务切口与核心机制

1. 为什么传统同步 VLA 无法靠堆参数扩容？
   - 端到端 VLA 在开环验证集上对延迟不敏感，但在闭环真机控制中，模型推理耗时 L 直接转化为执行陈旧度 δ_exec = L：机器人动作基于过期观测输出，导致预测动作块（Action Chunk）尾部出现空间错位、迟疑与抖动。
   - 在同步串行链路中，视觉图像与本体状态必须穿过完整 VLM 主干才能进入动作头，导致端到端延迟随参数规模 N 线性恶化。原文 Table II 在 RTX 4090（480×640 分辨率）实测显示，VLM 前向延迟从 Qwen3.5-0.8B 的 53 ms 增至 Qwen3-VL-8B 的 193 ms；叠加 15 ms 图像预处理与 35 ms 动作头耗时后，同步链路总延迟从 103 ms 升至 243 ms，控制频率从 9.7 Hz 跌至 4.1 Hz（降幅接近 60%）。

2. DASH 的三层解耦闭环（[HTML 全文 Section III](https://arxiv.org/html/2611.11854v1)）
   - 第一层（LCM 三进程异步拓扑）：系统拆分为 Environment、VLM Server 与 Action Server 三个独立进程，通过轻量级 UDP 发布订阅总线 LCM（Lightweight Communications and Marshaling）以最新值非阻塞语义通信。环境进程持续以传感器极限速率发布图像与状态；Action Server 仅读取最新帧与缓存的 VLM 上下文，单步耗时锁定为 15 ms（预处理）+ 35 ms（动作头）= 50 ms，控制率恒定 20 Hz。
   - 第二层（跨时间尺度融合 + 冻结骨干）：VLM 主干权重完全冻结以保留 Web 级语义定位并固定训练成本，其第 25%/50%/75%/100% 深度隐藏态路由映射至 12 层 1024 维 cross-only DiT 动作头（K=4 步流匹配积分）；动作头内嵌可训练的 ResNet-152 视觉编码器，按动作头自身 20 Hz 时钟提取最新视觉特征并与陈旧 VLM 隐藏态拼接做交叉注意力。
   - 第三层（隐式失步训练 + 分数步长自适应聚合）：训练期不添加显式延迟编码或门控分支，仅对 VLM 输入随机采样时间偏移 Δ（均匀分布于 0 至最大部署帧延迟 Δ_max），强迫动作头学会以新鲜视觉校准过期语义；部署期依据真实块到达间隔 T_k 计算分数偏移 ρ_k = T_k / T_exec 并累积余数，以线性插值对齐重叠动作块，消除固定整数偏移带来的步态漂移与边界抖动。

#### 二、核心数据核查、口径纠偏与工程边界

- 场景与利益标注：DASH 论文由小鹏汽车旗下人形机器人研发主体 XPENG Robotics（Santa Clara 团队）与华盛顿大学联合发布，核心作者在产业侧推进自研人形平台 XPENG IRON 商业化落地，具有强化异步 VLA 工程可行性以支撑端侧降本叙事的动机（同时未披露真机本体型号与开源代码）；触发线索为微信媒体「机器人产业应用 INNOLINK」2026-12-01 二手编译稿（已退居线索），以下全部数值均直接核对 [arXiv:2611.11854](https://arxiv.org/abs/2611.11854) 原文 Table I–IV。

| VLM 主干规格 | VLM 单体延迟 | 同步总延迟 / 频率 | DASH 动作延迟 / 频率 | 同步成功率 | 异步无失步训练成功率 | DASH 成功率（差值） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Qwen3.5-0.8B | 53 ms | 103 ms / 9.7 Hz | 50 ms / 20 Hz (2.1 倍) | 64.5% | 61.8% | 65.5% (+1.0 pp) |
| Qwen3-VL-2B | 82 ms | 132 ms / 7.6 Hz | 50 ms / 20 Hz (2.6 倍) | 66.4% | 65.5% | 69.1% (+2.7 pp) |
| Qwen3-VL-4B | 133 ms | 183 ms / 5.5 Hz | 50 ms / 20 Hz (3.6 倍) | 63.6% | 62.3% | 69.5% (+5.9 pp) |
| Qwen3-VL-8B | 193 ms | 243 ms / 4.1 Hz | 50 ms / 20 Hz (4.9 倍) | 62.7% | 62.7% | 65.9% (+3.2 pp) |

- ✅ 延迟拆解与「纯异步反降」复核（本工作台核查）：二级编译稿将 53 ms 与 193 ms 简述为“单步推理延迟”，经核对原文 Table II，53 ms 至 193 ms 仅是 VLM 自身前向耗时，加上 15 ms 预处理与 35 ms 动作头才是同步全链路 103 ms 至 243 ms（对应 9.7 Hz 至 4.1 Hz，降幅 57.7% 接近 60%）。同时 Table I 证实“硬开双线程异步”确实劣于同步基线：在 0.8B / 2B / 4B 规模下，未做失步训练的纯异步运行成功率分别比同步组低 2.7 / 0.9 / 1.3 个百分点；引入失步训练后，DASH 较纯异步组反超 +3.2 至 +7.2 个百分点，Table IV 消融亦证明冻结 VLM + ResNet-152（69.5%）优于全量微调无额外编码器（62.6%）及冻结无编码器（55.0%）。
- ⚠️ 「无延迟瓶颈扩容」与 8B 性能拐点纠偏（本工作台核查）：Table I 显露了两个关键边界——其一，在传统同步架构下，VLM 从 2B 扩至 8B 时成功率不升反降（66.4% 降至 62.7%），说明大模型的语义增益已被延迟惩罚彻底吞噬；其二，即便在 DASH 下，8B 模型成功率（65.9%）仍较 4B 甜点位（69.5%）回落 3.6 个百分点。这是因为 8B 组 VLM 刷新间隔拉长至约 193 ms（约 4 个动作头周期），语境陈旧度 δ_ctx 扩大且冻结的 8B 表征未针对当前控制分布微调，证明 DASH 并非支持无限无损扩容。
- ⚠️ 真机对照双变量混杂与准静态局限（本工作台推断）：原文 Table III 在真机 4 类桌面物品（可乐罐、薯片袋、玩具车、牛奶盒）语言指令抓放测试中录得 DASH 23/24（95.8%）vs 同步组 16/24（66.7%）。但对照组同时使用了「同步执行 + 固定偏移聚合器」，而实验组使用了「异步解耦 + 自适应插值聚合器」，未能单独剥离异步架构与自适应聚合器各自的净贡献；加之全篇 50 项 RoboTwin 任务与 24 次真机试验均属于环境变化平缓的准静态桌面操作，对高动态双足平衡、抗外力冲击及高速接物场景尚无实证。

#### 三、赛道横向对比与定位

| 代表方案与机构 | 快慢解耦与通信机制 | 延迟适配核心手段 | 控制频率 / 硬件与主要边界 |
| :--- | :--- | :--- | :--- | :--- |
| DASH（XPENG Robotics · UW，arXiv:2611.11854） | 冻结 Qwen3-VL（System 2）+ ResNet-152/DiT（System 1），LCM 三进程并发 | 随机帧偏移失步训练 + 分数步长自适应聚合 + 新鲜视觉交叉注意力 | RTX 4090 上 0.8B–8B 恒定 20 Hz；4B 异步 RoboTwin 达 69.5%，8B 回落且仅测准静态 |
| Figure Helix（Figure AI，2025） | 7B VLM（System 2，7–9 Hz）+ 80M 视觉运动策略（System 1，200 Hz） | 训练期采用按部署延迟标定的固定时间偏移 | 面向双足全身与双臂协作商业场景；闭源权重与工程细节未公开全文消融 |
| VLASH（arXiv:2512.01031）与 TTAC（arXiv:2512.05964） | 单体或块级异步 VLA 推理重叠 | VLASH 前滚机器人状态至执行时刻；TTAC 条件化于已执行动作前缀 | 聚焦单体动作/状态延迟对齐，不解决双系统跨时钟语义特征过期问题 |
| NVIDIA GR00T N1.5（arXiv:2503.14734） | Eagle-2.5 VLM（截取中间层）+ 流匹配 DiT 动作专家，同步为主 | adaLN 适配器 + FLARE 未来潜表征对齐，底层插值 50–100 Hz | 单卡 L40 全链路 63.9 ms；下肢步态另由 GR00T-WholeBodyControl 独立承担 |

### 核心观点
- ==观点==：==DASH 的实质产业贡献不在于“消除 VLA 延迟诅咒”，而在于将双系统（System 2/1）工程接口从“硬拆双线程 + 经验手调固定延迟”推进到可复制的训练-部署一致性闭环（冻结 VLM + 实时 ResNet 补偿 + 随机失步采样 + 分数插值聚合）==。这一范式把推理延迟成本从“每增加十亿参数就必须升级端侧芯片”的同步困局中剥离出来，使 4B 级 VLM 配合轻量动作头即可在消费级单卡上稳态跑出 20 Hz 桌面灵巧操作；但在 8B 成功率倒挂与准静态测试边界未突破前，将异步快慢解耦泛化为“人形机器人大模型分层扩容已跑通”仍属过度外推。

![DASH：快慢解耦击穿 VLA 延迟瓶颈，人形机器人 “分层扩…：VLM 单体延迟对比](assets/auto_3887ceb2_bar.svg)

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
