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
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "DASH (Decoupled Asynchronous System for Humanoids)", "entity": "XPENG Robotics", "mechanism": "冻结 Qwen3.5/Qwen3-VL（System 2）取 25/50/75/100% 路由隐藏态，经 LCM 三进程最新值总线接入 ResNet-152 + 12 层 4 步流匹配 DiT 动作头（System 1），配随机帧偏移失步训练与分数步长自适应聚合。", "metric_or_tradeoff": "RTX 4090 上 0.8B–8B 动作路径锁 50 ms / 20 Hz（较同步 9.7→4.1 Hz 提速 2.1×–4.9×），4B 异步 RoboTwin 达 69.5%（+5.9 pp），但 8B 降至 65.9% 且仅测准静态任务。", "source_url": "https://arxiv.org/abs/2611.11854"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Asynchronous RoboTwin Benchmark", "entity": "XPENG Robotics", "mechanism": "改造暂停等待推理的原版 RoboTwin（50 任务 × 5 种子，250 回合），按真实推演耗时在仿真时间轴计费延迟，内生暴露执行延迟 δ_exec 与语义陈旧度 δ_ctx。", "metric_or_tradeoff": "揭示无失步训练的纯异步运行较同步降 0.9–2.7 pp；真机 24 次抓放对比（23/24 vs 16/24）混杂了固定偏移与自适应聚合器变量。", "source_url": "https://arxiv.org/html/2611.11854v1"}]
---

<a id="digest-3887ceb2d7df791c"></a>
# DASH：快慢解耦击穿 VLA 延迟瓶颈，人形机器人 “分层扩容” 的路径跑通了？

2026-12-01 · XPENG Robotics · University of Washington (arXiv:2611.11854) · 有来源缺口

[本地原件归档](../../../raw/3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2) · 固定材料版本 `digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2@1` · [一手原站](https://arxiv.org/abs/2611.11854) · [触发线索（机器人产业应用 INNOLINK）](https://mp.weixin.qq.com/s/ohrODmivbaebVThu_TYsLw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==DASH 是什么（核心定义）==：DASH（Decoupled Asynchronous System for Humanoids，见 [arXiv:2611.11854v1 HTML 全文](https://arxiv.org/html/2611.11854v1)）是一套面向人形机器人灵巧操作的快慢双系统异步 Vision-Language-Action（VLA）推理与训练框架，将高延迟的视觉语言主干（System 2）移出实时控制关键路径，由独立的 ResNet-152 视觉编码器与 12 层 Flow-Matching DiT 动作头（System 1）按固定高频周期融合过期语义与实时视觉，并通过异步错帧训练与自适应分步时间聚合实现控制频率与 VLM 参数规模的延迟无关解耦（Latency-Agnostic Scaling）。
- 背景与归属：论文由 XPENG Robotics（美国加州 Santa Clara）与 University of Washington（西雅图）联合署名发布；通讯作者 Bingzhang Wang 同时隶属 XPENG Robotics 与 University of Washington，其余作者中 Nathan Zhao、Jialeng Ni、Jiayin Zheng（v1 正文作 Jiajin Zheng）、Yin Zhang 与 Jian Yao 均隶属 XPENG Robotics，Kehua Chen 隶属 University of Washington；预印本于 2026-11-09 提交 v1、2026-11-12 更新 v2，元数据与摘要见 [arXiv:2611.11854 摘要页](https://arxiv.org/abs/2611.11854)（DOI 10.48550/arXiv.2611.11854）。
- 核心实证与边界：在按模拟时间计入推理延迟的异步 RoboTwin（aloha 构型，50 个任务各 5 轮共 250 条测试轨迹，含未见测试任务）基准上，当 VLM 主干从 0.8B 扩至 8B 时，同步基线控制频率由 9.7 Hz 降至 4.1 Hz（单步延迟 103 ms 增至 243 ms），DASH 动作通路延迟恒定在 50 ms（图像预处理 15 ms + 动作头 35 ms，RTX 4090，480×640 分辨率），控制频率稳定在 20 Hz（2.1× 至 4.9× 提速），任务成功率在 0.8B / 2B / 4B / 8B 分别高出同步基线 +1.0 / +2.7 / +5.9 / +3.2 个百分点，并在 4B 取得最高成功率 69.5%（8B 回落至 65.9%）；真机双灵巧手人形桌面语言指令抓放测试（4 类物品，各 24 次试验）中，DASH 搭配自适应时间聚合器取得 23/24（95.8%），同步固定偏移基线为 16/24（66.7%）。实证边界方面，论文未披露真机人形平台具体型号、灵巧手自由度与机载端侧算力配置，未公开代码仓库与项目主页，真机 24 次对比同时更换了异步运行时与自适应聚合器两个变量（缺少单变量对照），且全部实验局限于准静态桌面操作，尚未验证双足动态行走或长程强接触扰动场景。

> 口径与利益披露：本文全部事实与实验数据源自 XPENG Robotics 与 University of Washington 联合署名的 arXiv 预印本（2611.11854 v1/v2）；5/7 作者完全隶属企业研发团队 XPENG Robotics，论文在 arXiv 永久非独占许可下公开，正文未披露外部资助基金或硬件供应商赞助，尚未经过同行评审。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 2. (a) Uncertainty grows along the prediction horizon: the early portion of an a…](assets/auto_pdf_3887ceb2_fig2.webp)
![原论文 p.4 · Fig. 3. DASH architecture. The policy is split into a slow VLM (System 2) and a fast…](assets/auto_pdf_3887ceb2_fig3.webp)
![原论文 p.5 · Fig. 4. Desynchronized training data. The two visual channels are sampled at differen…](assets/auto_pdf_3887ceb2_fig4.webp)
![原论文 p.5 · Fig. 5. Adaptive interpolation for temporal aggregation. The fractional offset measur…](assets/auto_pdf_3887ceb2_fig5.webp)
![原论文 p.6 · Fig. 6. Success rate by backbone size (Table I): synchronous inference, Async (w/o de…](assets/auto_pdf_3887ceb2_fig6.webp)
![原论文 p.7 · Fig. 7. Matched simulation episodes, synchronous inference (top) vs. DASH (bottom). F…](assets/auto_pdf_3887ceb2_fig7.webp)
![原论文 p.7 · Fig. 8. DASH on the real humanoid: three of the language-conditioned pick-and-place i…](assets/auto_pdf_3887ceb2_fig8.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 问题重述：将「执行延迟」转化为可吸收的「语义过期」

传统单体同步 VLA 策略 a_{t:t+H} = π(o_t, s_t, ℓ_t) 的推理-执行过期延迟 δ_exec = L(N) 随模型参数量 N 单调增长（∂L/∂N > 0），导致大模型泛化能力与闭环控制响应频率直接冲突。DASH（[arXiv:2611.11854v1 §III-A](https://arxiv.org/html/2611.11854v1)）将策略拆分为两个独立时钟模块：慢速语义模块 π_VLM(o_t, s_t, ℓ_t) → c_t（System 2）与快速动作模块 π_action(s_t, o_t, c_{t−Δ_VLM}) → a_{t:t+H}（System 1）。解耦后控制频率 f_ctrl = f_action 与参数量 N 无关（f_ctrl ⟂ N），主干扩容仅改变上下文过期时间 δ_ctx = Δ_VLM，令原本卡在控制关键路径上的计算延迟退出高频执行环。

#### 2. 三进程 LCM 异步总线与跨时间尺度特征融合

- 非阻塞三进程拓扑（§III-B）：环境进程（Environment）、VLM 服务端与动作服务端作为三个并发进程运行在 LCM（Lightweight Communications and Marshalling）UDP 发布/订阅总线上，速率满足 f_env ≥ f_action ≥ f_VLM。环境进程持续以传感器上限频率发布预处理后的图像与本体状态张量，两端订阅者维护 FIFO 队列并在每次推理循环开始前排空队列取最新一帧，进程间无阻塞等待，张量传输耗时在毫秒级。
- 跨层路由与 Fresh Vision 注入（§III-C）：System 2 采用预训练 Qwen3.5-0.8B 或 Qwen3-VL-2B/4B/8B；System 1 为 12 层 cross-only 流匹配 DiT（L_dit = 12，隐藏维度 D = 1024，8 头注意力，推理积分步数 K = 4）配合 Action-Head Vision Encoder（ResNet-152）。各 DiT 块通过映射 φ(d) = ⌈((⌊4d/L_dit⌋ + 1)/4) L_vlm⌉ 从 VLM 的 25/50/75/100 % 深度读取四段连续层的缓存隐藏状态（同一动作块内 K = 4 步复用同一份投影后的语义特征），并在交叉注意力键/值端拼接 ResNet-152 在当前动作时钟提取的实时视觉特征 V^fresh_t = E_v(o_t)。
- 冻结主干训练配方与消融（§III-C & §IV-D）：训练阶段冻结 VLM 主干参数（保持 web 尺度语义对齐且令可训练参数量不随主干扩容上升），仅训练 DiT 与 ResNet-152。在 4B 模型异步 RoboTwin 消融测试（Table IV，50 任务 / 250 轨迹）中，冻结主干且无独立视觉编码器仅得 55.0%，全量微调无编码器恢复至 62.6%，而冻结 VLM + ResNet-152 的 DASH 配方达到 69.5%（较冻结无编码器高 +14.5 pp，较全量微调高 +6.9 pp）。

#### 3. 错帧训练（Desynchronized Training）与自适应时间聚合（Temporal Aggregation）

- 隐式过期对齐（§III-D）：标准对齐训练假设 Δt = 0，部署时动作头却面对过期 δ_ctx 的 VLM 上下文。DASH 在训练采样阶段对同一录制序列错开两路观测时间戳：动作端保持 (o_t, s_t) 与锚定在 t 的监督动作块 a_{t:t+H}，VLM 端回退至 (o_{t−Δ}, s_{t−Δ})，其中 Δ ~ U{0, 1, …, Δ_max}、Δ_max = ⌈Δ^max_obs / τ_data⌉（按部署最大观测时差与数据采样周期换算帧数）。模型不引入额外显式延迟输入或门控分支，推理图结构与同步版本一致，零附加推理开销。Table I 显示，若使用异步运行时但保留对齐训练（Async w/o desynced training），0.8B / 2B / 4B / 8B 成功率为 61.8% / 65.5% / 62.3% / 62.7%，低于或持平同步基线；加入错帧训练后各档提升 +3.2 至 +7.2 pp。
- 累积小数偏移插值（§III-E）：由于异步动作块到达间隔 T_k 存在抖动，相对执行周期 T_exec 的偏移 ρ_k = T_k / T_exec 为实数，传统整数取整会令动作缓存超前推进引发顿挫。DASH 对 ρ_k 做累积求和，以整帧增量 n_k = ⌊∑_{j≤k} ρ_j⌋ − ⌊∑_{j<k} ρ_j⌋ 决定队列步进，以小数部分 f_k = {∑_{j≤k} ρ_j} 在相邻动作间做线性插值 ã = (1 − f_k) a_i + f_k a_{i+1}，将高频异步输出转化为平滑轨迹。

#### 4. 分规模延迟实测与仿真/真机基准数据（Table I–III）

- RTX 4090（480×640）分组件实测延迟（Table II）：图像预处理 15 ms，动作头（ResNet-152 + 4 步 DiT）35 ms；VLM 主干分别为 Qwen3.5-0.8B（53 ms）、Qwen3-VL-2B（82 ms）、Qwen3-VL-4B（133 ms）、Qwen3-VL-8B（193 ms）。
- 异步 RoboTwin 50 任务（250 轨迹）主干扩容对比（Table I）：0.8B 同步 103 ms / 9.7 Hz / 64.5% vs DASH 50 ms / 20 Hz / 65.5%（+1.0 pp）；2B 同步 132 ms / 7.6 Hz / 66.4% vs DASH 50 ms / 20 Hz / 69.1%（+2.7 pp）；4B 同步 183 ms / 5.5 Hz / 63.6% vs DASH 50 ms / 20 Hz / 69.5%（+5.9 pp）；8B 同步 243 ms / 4.1 Hz / 62.7% vs DASH 50 ms / 20 Hz / 65.9%（+3.2 pp）。
- 真机双灵巧手桌面抓放测试（Table III，指令包含指定物体、左右手与目标容器，如可乐罐、薯片袋、玩具车、牛奶盒）：同步 + 固定偏移聚合器成功率 16/24（66.7%），DASH + 自适应时间聚合器成功率 23/24（95.8%），运行过程无丢包且在人工扰动下保持实时响应。

### 横向对比

| 架构路线（代表系统） | 快慢解耦与控制频率决定因素 | 过期特征处理机制 | 块间对齐方式 | 数据来源与核心权衡 |
| --- | --- | --- | --- | --- |
| 单体同步 VLA（RT-2、OpenVLA、π0、本文同步基线） | 未解耦，控制频率直接受 VLM + 动作头总延迟限制（0.8B→8B 从 9.7 Hz 降至 4.1 Hz） | 无过期处理，执行动作即承担完整 δ_exec 延迟 | 固定步长或无重叠 | [arXiv:2611.11854v1](https://arxiv.org/html/2611.11854v1) Table I；实现简单，但主干扩容直接恶化闭环抖动 |
| 同步或固定偏置双系统（GR00T N1、Helix、HiRT、FiS-VLA） | 拆分 System 2/System 1，但多为同步训练或依赖标定固定延迟偏置 | GR00T N1 冻结语言部分并训练端到端 DiT；Helix 固定快慢步数偏移 | 固定整数步进（ACT 式） | [arXiv:2611.11854v1 §II-B/C](https://arxiv.org/html/2611.11854v1)；对实际运行时推理耗时波动适应弱 |
| 推理时/状态前推异步法（RTC、SmolVLA、VLASH、TTAC） | 通过服务端重叠或动作前缀修复掩盖延迟，VLM 仍常绑定主通路或聚焦动作边界 | VLASH 前推机器人状态；RTC 冻结已提交前缀并补全余段 | 动作块边界修补或固定步进 | [arXiv:2611.11854v1 §II-C](https://arxiv.org/html/2611.11854v1)；主要缓解动作/状态过期，未直接解决慢系统视觉特征过期 |
| DASH（XPENG Robotics · UW） | 三进程 LCM 异步总线，控制频率由 ResNet-152 + 4 步 DiT 锁定在 20 Hz（50 ms） | 冻结 VLM 25/50/75/100 % 层特征 + 实时 ResNet-152 视觉 + 均匀分布错帧训练 | 实数到达间隔累积小数线性插值 | [arXiv:2611.11854v1 Table I–IV](https://arxiv.org/html/2611.11854v1)；解耦主干规模与延迟，但未验证动态双足全身与 8B 以上持续增益 |

### 核心观点

- ==观点==：本工作台推断，DASH 的工程价值在于把「快慢双系统」从概念拆分推进到训练与时序接口的系统协同——单靠异步进程拆分在对齐训练下反而掉点（Table I 四档规模均未超越同步基线），真正兑现收益的是 ResNet-152 实时视觉旁路、均匀错帧采样以及小数累积插值三者配合；不过在机器人基准从准静态桌面抓放跨入全身动态平衡、且 8B 模型未在冻结配方下跑出高于 4B（69.5% 降至 65.9%）的单调收益之前，「主干参数扩容自动换取更高真机成功率」仍需要更大规模跨场景任务分布与开源实测复现来验证。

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
