---
title: "清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能"
type: blog_digest
sector: "具身智能"
source: "Tsinghua University · Peking University · Galbot (arXiv:2611.37854)"
published_at: "2026-12-01"
raw_sha256: "e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8"
material_version: "digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8@1"
origin_url: "https://arxiv.org/abs/2611.37854v1"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/kuPzuoctuGFo19P4i87lRg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9579
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "ALV (Action-Language-Vision)", "entity": "Galbot (银河通用)", "mechanism": "先用跟踪器过滤的可执行轨迹训练 4 流 RVQ 词表（304 维 / 638 bits），再以冻结 Qwen3-VL 前 16 层配 32 层 DiT 生成动作，最后迁移至头腕视觉 VLA。", "metric_or_tradeoff": "Noitom 执行 MPJPE 12.08 mm（因果版 12.78 mm vs 参考 12.01 mm），100 N 推力跌倒率 0.0%；Vision 代码未开源。", "source_url": "https://arxiv.org/html/2611.37854v1"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "ALV-L-S 滚动重规划与有界前瞻解码器", "entity": "Galbot (银河通用)", "mechanism": "每 0.56 s 重规划 3.2 s 窗口并锁定 0.96 s 已提交前缀（d=7 + l=3 <= 12），配切换链与自回放后训练实现运动中改指令。", "metric_or_tradeoff": "SwitchBench 周期/中断规则成功率 40.0%/48.8%（参考上限 88.6%）；周期首次生效耗时 1.22 s（中断 0.80 s）。", "source_url": "https://github.com/GalaxyGeneralRobotics/ALV"}]
---

<a id="digest-e265cf8aa968a2a1"></a>
# 清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能

2026-12-01 · Tsinghua University · Peking University · Galbot (arXiv:2611.37854) · 有来源缺口

[本地原件归档](../../../raw/e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8) · 固定材料版本 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8@1` · [一手原站](https://arxiv.org/abs/2611.37854v1) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/kuPzuoctuGFo19P4i87lRg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==ALV 是什么（核心定义）==：ALV（Action-Language-Vision）是一套面向人形机器人的自底向上全身智能框架，将传统从视觉到动作的策略训练顺序倒置为动作（Action）→ 语言（Language）→ 视觉（Vision），先基于物理跟踪器验证可执行的轨迹构建四流残差量化动作词表，再训练支持流式重规划的语言条件流匹配扩散策略，最后通过门控交叉注意力与少量遥操作数据迁移至视觉条件全身控制。
- 背景与归属：论文 [arXiv:2611.37854](https://arxiv.org/html/2611.37854v1) 发布于 2026 年 11 月 27 日，由清华大学（Tsinghua University）、北京大学（Peking University）与银河通用（Galbot）联合发表，共 10 位作者（Zhuo Cao、Yingsheng Zhang、Zekun Qi、Xuchuan Chen、Zekai Li、Dairu Liu、Ruixi Yu、Luyang Niu、He Wang、Li Yi，其中 He Wang 与 Li Yi 为末位及通讯作者），配套公开了 [ALV 项目主页](https://galaxygeneralrobotics.github.io/alv/) 与 [GalaxyGeneralRobotics/ALV](https://github.com/GalaxyGeneralRobotics/ALV) 官方仓库。
- 核心实证与边界：在 Action 阶段，ALV RVQ 在 638 bits / 80 ms 行码率下取得 2.53 × 10⁻³ rad 关节 MAE，在 Noitom 测试集编解码-跟踪闭环回环中执行 MPJPE 为 12.08 mm（因果解码器 ALV RVQ-L3 为 12.78 mm，基准真值直接跟踪为 12.01 mm）。在 Language 阶段，ALV 在 Noitom 测试集取得 FID 0.088 与 R@3 90.4%，在 100 N 随机推力下 5 倍时长开环最大跌倒率为 0.0%，跨越 Humanoid-GPT、SONIC 与 ScaleBFM 三种跟踪器 5 倍时长成功率维持在 98.4%–100.0%（1 倍时长为 99.1%–100 %）；经转换感知后训练的 ALV-L-S 在 SwitchBench 周期性/中断指令切换规则成功率分别为 40.0% / 48.8%（基础版 ALV-L 为 26.6% / 35.8%）。在 Vision 阶段，基于语言阶段运动先验初始化的策略在 HumanoidArena 七项任务总体成功率达 79.0%（随机初始化 62.4%），在 SIMPLE 九任务四难度共 360 个回合中完成 239/360（66.4%，随机初始化 165/360），并在 Unitree G1 真机四项家务单任务各 5 次测试中合计完成 15/20 次（同数据微调的 GR00T N1.7 动作头为 10/20 次）。实验与开放边界方面：其一，[GalaxyGeneralRobotics/ALV](https://github.com/GalaxyGeneralRobotics/ALV) 目前仅以 Apache 2.0 协议开源 Action 分词器与 Language 阶段（ALV-L / ALV-L-S）代码，Vision 阶段后训练管线（HumanoidArena、SIMPLE 与真机家务控制）未随本次发布公开，且自采 2,530 小时人体动捕数据与 11.1 小时物理 Unitree G1 遥操作数据未提供下载；其二，SwitchBench 的指令切换起始响应间隔（周期模式 1.22 s、中断模式 0.80 s）仅在仿真 Humanoid-GPT 时钟下测得，论文 Appendix C.5 明确注明物理 Unitree G1 真机上的切换起始延迟（onset latency）未在该基准中实测；其三，物理 Unitree G1 四项家务（Table S11）均为单任务独立微调且每项仅测试 5 次，未报告跨任务统一策略、未见物体泛化或多随机种子方差。

> 口径与利益披露：该研究由清华大学、北京大学与商业具身智能企业银河通用（Galbot）联合完成，训练依赖自采 2,530 小时动捕数据与 11.1 小时 Unitree G1 遥操作数据；仿真基准 HumanoidArena 与 SIMPLE 的部分外部基线分数引自对应官方榜单或前人论文，真机测试仅在小样本单任务微调设定下与 GR00T N1.7 动作头做同数据对照。

### 一、核心机制与关键数据

#### 1. 三阶段倒置范式与工程动机

传统视觉-语言-动作（VLAs）与世界动作模型（WAMs）通常先继承视觉语言或视频预训练先验，再从稀缺的机器人示教中同步学习感知定位与全身运动控制。对于双足人形机器人，全身示教采集成本高，且微小平衡、足底接触或重心误差极易累积为跌倒。[arXiv:2611.37854](https://arxiv.org/html/2611.37854v1) 根据社区数据可得性梯度（纯动作最多、动作-语言配对次之、含第一视角视觉的遥操作最少），将学习次序倒置为三阶段：

- Action（怎么动）：用 2,530 小时自采人体动捕数据通过 GMR 重定向到 Unitree G1（50 Hz 重采样），在 MuJoCo 中由冻结的全身跟踪器 Humanoid-GPT 执行，仅保留稳定且跟踪误差满足阈值条件的真实执行轨迹（而非原始运动学参考），训练执行落地的运动词表。
- Language（做什么）：在 1,175 小时带文本标注动作数据（自采数据与 OMG、MotionMillion 子集）上训练语言条件流匹配（FM）策略，学习无需视觉输入的广泛全身语义动作与在线指令切换能力。
- Vision（去哪做）：迁移 Language 阶段的生成主干与文本细化器，接入头部与腕部图像观测及目标本体状态/动作投影层，在少量遥操作数据上做端到端视觉条件后训练。

#### 2. Action 阶段：四流 RVQ 词表与有界前瞻解码

在编码层，编码器与残差向量量化器（RVQ）将通过跟踪器验证的轨迹映射为四个独立码本流——根节点（64 维）、下肢（96 维）、上肢（128 维）与足底接触（16 维），拼接形成每 80 ms 一行、总计 304 维的潜向量（65 个离散码，638 bits）。连续流匹配生成的潜变量通过码本投影算子映射后由共享时序解码器还原全身动作。为满足在线低延迟控制，作者将 7 行上下文感知解码器（560 ms 前瞻）蒸馏为 3 行有界前瞻的因果解码器 ALV RVQ-L3（240 ms 前瞻）。

- 量化保真度（Table 1a，TK-test 1,696 段 / 15.5 小时，638 bits / 80 ms）：ALV RVQ 关节 MAE 为 2.53 × 10⁻³ rad、关键点误差 1.44 mm、根位移漂移 0.052 m、根偏航角误差 0.102°、接触 F1 0.9993、死码率 0%，通过 47 项静态/动态/一致性门禁中的 46 项；同码率下 Product VQ 关节 MAE 为 3.93（43/47 项），FSQ 与 Residual FSQ 关节 MAE 分别为 15.79 与 14.54、死码率达 35% 与 54%。
- 编解码-跟踪器闭环回环（Table 1b，Codec-to-tracker round trip）：在仅提供初始锚点（MotionBricks 与 SONIC tokens 均接收真值根轨迹输入）的条件下，ALV RVQ 在 Noitom test、未见动态数据集 LAFAN1-G1（1,024 段）与物体交互数据集 OmniRetarget（327 段）上的执行 MPJPE 分别为 12.08 mm、71.55 mm 与 37.38 mm，与基准真值直接跟踪（12.01 mm / 72.84 mm / 33.08 mm）接近；因果解码器 ALV RVQ-L3 为 12.78 mm / 75.37 mm / 40.61 mm，而 MotionBricks（延迟 2,133 ms）为 22.29 mm / 95.00 mm / 50.46 mm，SONIC tokens（延迟 1,000 ms）为 43.70 mm / 143.81 mm / 110.73 mm。
- 学习动作空间对生成的价值（Table S6）：在相同数据与调度下，直接预测原始 71 维状态帧的策略在 Noitom、OMG 与 ReactiveBFM 上的跃度（Jerk）为 ALV 学习隐空间的 53–87 倍、足底滑移（Foot sliding）为 11–21 倍。

#### 3. Language 阶段：流式滚动重规划与跨跟踪器鲁棒性

语言阶段使用冻结的 Qwen3-VL-2B-Instruct 前 16 层语言层（关闭图像输入）提取指令特征，配合 4 层文本细化器与 32 层 DiT（宽度 1,536，每 4 层含文本与图像交叉注意力）作为流匹配动作头，输入包含指令、4 帧相对最新根姿态的 71 维本体状态以及已提交的动作前缀（推理采用 32 步 Euler 积分，离线文本到动作 CFG 引导系数为 3.0，流式推理为 1.5）。

- 语义对齐与细粒度规则遵循（Table 2a）：在 Noitom test 上，ALV 取得 FID 0.088、R@3 90.4%；在 OMG 独立评估器（OMG test）上取得 FID 0.157、R@3 85.0%；在 1,024 条未见密封规则测试集上，主要指令遵循均值达 63.4%（手势 84.8%、左右侧方位 68.0%、时序顺序 37.5%、移动 75.0%）。
- 强扰动与跨跟踪器迁移（Table 2b、Table 3、Table S7）：在 100 N 水平随机推力下，ALV 在 5 倍时长开环与闭环测试中的最低成功率分别为 98.8% 与 98.6%，最大跌倒率为 0.0%（基线最大跌倒率在 2.2%–63.2% 之间）。将同一生成策略切换给 Humanoid-GPT、SONIC 与 ScaleBFM 三套不同全身跟踪器执行时，1 倍时长全部 9 项评估成功率均在 99.1%–100%，5 倍时长在 98.4%–100.0%；在 300 N 强推力（Table S7）下，跨 Humanoid-GPT 与 SONIC 的 1 倍与 5 倍时长成功率仍维持在 95.6%–99.9%。
- 滚动重规划与转换感知后训练（ALV-L → ALV-L-S，Table 4、Table S8–S10）：部署时策略每 P = 7 行（0.56 s）预测一个 W = 40 行（3.2 s）窗口，保留前 C = 12 行（0.96 s）已提交动作，以覆盖规划延迟 d = 7 行（RTX 4090 上 32 步批引导 P95 推理耗时 442 ms，加解码 32.5 ms 与传输 20 ms 合计约 494.5 ms）与解码器前瞻 ℓ = 3 行（d + ℓ = 10 ≤ C）。为解决中途改指令时已提交前缀与新意图冲突，作者引入三类采样（完整片段 0.35、短续写窗口 0.40、三步指令切换链 0.25）及自生成前缀 roll-in 训练 3 万步（8 卡约 3.2 小时，零新增参数），使 SwitchBench（253 回合、752 次切换）周期/中断规则成功率从 ALV-L 的 26.6% / 35.8% 提升至 40.0% / 48.8%，旧指令残留（Residue）从 34.4% / 24.8% 降至 26.6% / 18.0%。

#### 4. Vision 阶段：视觉条件迁移与真机家务表现

视觉阶段解除图像通路屏蔽，将头部与腕部相机输入经 Qwen3-VL-based 主干注入 DiT，主干权重由 ALV-L 初始化，并新增适配目标机器人自由度与灵巧手的投影头（HumanoidArena：64 维状态 / 40 维动作；物理 Unitree G1：48 维状态 / 51 维动作，每次预测 20 步动作块）。

- HumanoidArena（Table 5，7 任务 × 60 回合，SONIC 执行）：在完全相同的 VLM 主干、100 条示教/任务与训练配方下，ALV 运动先验初始化将总成功率从随机初始化的 62.4% 提升至 79.0%（+16.7 个百分点，所有 7 项任务均正提升，其中 P&PBox 提升 +38.3 个百分点、Football 提升 +26.7 个百分点），平均跌倒率（AFR）由 5.5% 降至 3.8%；在官方榜单对比中领先 HuGe-GR00T（66.7%）、DP（60.0%）、π0.5（51.2%）与 ACT（47.6%），仅次于基于视频预测的世界动作模型 WB-WAM（81.9%）。
- SIMPLE 仿真基准（Table 6，9 任务 × 4 难度，共 360 回合）：ALV 总体成功 239/360 回合（66.4%），比同配方随机初始化（165/360，45.8%）多完成 74 个回合；其中 5 项核心任务 L0–L2 均值为 63.3%（低于部分单任务专用策略如 λ0 的 91.3% 与 Ψ0 单任务版的 91.3%），4 项额外任务 L0–L2 均值达 80.8%（与 StarVLA QwenPI 并列，优于 Ψ0 多任务版的 66.7% 与 Ψ0 单任务版的 56.7%）。
- 物理 Unitree G1 真机家务（Table S11）：在 11.1 小时自采双目/腕部遥操作数据上对 4 项家务分别做单任务微调并各测试 5 次，ALV 总体完成 15/20 次（扔垃圾入箱 4/5、拉椅子 4/5、拉窗帘 5/5、衣柜取衣 2/5），同数据微调的 GR00T N1.7 动作头完成 10/20 次（3/5、2/5、4/5、1/5）；两侧单步推理中位耗时均在 69–85 ms 之间，全部 40 次试运行中骨盆高度均维持在 0.74 m 以上（无跌倒）。

### 横向对比

| 阶段 / 评估维度 | 代表模型 / 基线 | 核心机制或初始化差异 | 一手实测关键指标 |
| --- | --- | --- | --- |
| Action 编解码闭环 (Noitom / LAFAN1 / Omni) | ALV RVQ (560 ms) / ALV RVQ-L3 (240 ms) | 跟踪器过滤轨迹 + 四流 RVQ；仅给初始根锚点 | Noitom Exec. MPJPE 12.08 / 12.78 mm；LAFAN1 71.55 / 75.37 mm；Omni 37.38 / 40.61 mm |
| Action 编解码闭环对比 | MotionBricks / SONIC tokens | 原始动捕或通用 FSQ 词表；需输入真值根轨迹 | Noitom Exec. MPJPE 22.29 / 43.70 mm；延迟 2,133 / 1,000 ms |
| Language 控制与鲁棒性 (Table 2–3) | ALV | 可执行四流潜空间 + 流匹配 DiT | Noitom FID 0.088、R@3 90.4%；密封套件 63.4%；100 N 推力 5× 开环跌倒率 0.0%；三跟踪器 5× 成功率 98.4%–100.0% |
| Language 文本到动作基线 | ARDY-G1 / Kimodo-G1 / OMG-500M / TextOp | 运动学参考生成 + 下游跟踪器解耦执行 | Noitom R@3 70.3% / 82.2% / 41.7% / 31.2%；100 N 推力 5× 最大跌倒率 2.2% / 63.2% / 9.2% / 5.8% |
| 流式指令切换 (SwitchBench) | ALV-L-S vs ALV-L / ARDY-G1 / TextOp | 增设切换链与自预测 roll-in 后训练（零增参） | 周期规则成功率 40.0% vs 26.6% / 25.1% / 23.9%；ALV-L-S 中断模式 48.8% |
| Vision 人形控制 (HumanoidArena) | ALV vs 同 VLM 随机初始化 / WB-WAM | 语言-动作 DiT 主干迁移 vs 从零初始化动作头 | 总成功率 79.0% (AFR 3.8%) vs 62.4% (AFR 5.5%)；WB-WAM 为 81.9% |
| Vision 仿真与真机 (SIMPLE / 物理 G1) | ALV vs 随机初始化 / Ψ0 / GR00T N1.7 head | 运动先验迁移；真机同数据单任务微调各 5 次 | SIMPLE 总计 239/360 vs 随机 165/360（Ψ0 单/多任务 245/360 与 167/360）；真机 15/20 vs GR00T N1.7 动作头 10/20 |

### 核心观点

- ==观点==：本工作台推断，ALV 的核心工程贡献在于将“全身跟踪器物理可执行性”从后验筛选指标前移为动作潜空间的构造约束，并通过四流 RVQ 词表与有界前瞻重规划，在未改变底层全身跟踪器接口的前提下显著压低了长程扰动跌倒率并提升了少样本 VLA 迁移上限（HumanoidArena +16.7 个百分点、SIMPLE +74 个回合）；但在商业与工程落地验证上，该框架仍有三项关键缺口待后续公开数据补齐——Vision 阶段后训练管线及 2,530 小时动捕/11.1 小时遥操作数据尚未开源导致端到端视觉复现受阻，SwitchBench 真机指令切换延迟尚无实测，且物理 G1 仅完成单任务 5 次试运行的窄样本对比，不足以直接外推至跨任务统一视觉策略的泛化能力。

---

## 原文摘录与一手信源存证

> 清华大学、北京大学与银河通用提出的 ALV，把人形机器人的学习顺序倒了过来：先学会稳定地运动，再根据文字指令做动作，最后结合相机完成眼前的任务。动作、语言、视觉，正好对应 ALV 的三个阶段。
> — 原文摘录，文字段落 1；证据 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8-excerpt-1@1`

> 为什么重要：要采集一段人形机器人能用的示范，既要让双臂、双腿和躯干配合起来，也要保证平衡和接触稳定。这样的数据很难大量获得。ALV 先利用更丰富的人体动作学会运动，再用稀缺的视觉示范教机器人做具体任务，让已有的全身运动能力成为后续 VLA 学习的基础。
> — 原文摘录，文字段落 2；证据 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8-excerpt-2@1`

一手材料：

- ALV: Advancing Whole-Body Intelligence in Reverse, from Action to Language to Vision (arXiv:2611.37854) · Tsinghua University · Peking University · Galbot · [原站](https://arxiv.org/html/2611.37854v1) · [主体档案：Tsinghua University](../entities/labs/Tsinghua%20University.md) / [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) / [主体档案：Peking University](../entities/labs/Peking%20University.md) · [本地原件](../../../raw/26824771b76648e4fd9d976d7b6f3602e004be7929f1ba2ed0fb37f9c89b7462)
  材料版本 `digest-material-26824771b76648e4fd9d976d7b6f3602e004be7929f1ba2ed0fb37f9c89b7462@2`；获取方式 `http_full_text`。
  > Vision-language-action and world-action models have advanced robotic manipulation by learning from large-scale demonstrations. — 原文提取
  > ALV progressively learns Action, Language, and Vision: how to move, what to do, and where to act. — 原文提取
- ALV Project Page: Advancing Whole-Body Intelligence in Reverse · Tsinghua University · Peking University · Galbot · [原站](https://galaxygeneralrobotics.github.io/alv/) · [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) · [本地原件](../../../raw/b1724b666f328b314ea48fc38a25927bac2d4c3ca3fe3a7f713dc06d39a8c460)
  材料版本 `digest-material-b1724b666f328b314ea48fc38a25927bac2d4c3ca3fe3a7f713dc06d39a8c460@2`；获取方式 `http_full_text`。
  > A flow-matching diffusion transformer learns to generate motion in this space from 1,175 h of captioned motion, acquiring a broad repertoire of whole-body behaviors without visual demonstrations. — 原文提取
- GalaxyGeneralRobotics/ALV Official GitHub Repository · Tsinghua University · Peking University · Galbot · [原站](https://github.com/GalaxyGeneralRobotics/ALV) · [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) · [本地原件](../../../raw/9f0f5f60d9199281d49ebc5bcf0f734f2b88a8185b1a714af77a7274b15f340b)
  材料版本 `digest-material-9f0f5f60d9199281d49ebc5bcf0f734f2b88a8185b1a714af77a7274b15f340b@3`；获取方式 `http_full_text`。
  > realized trajectories: an action space grounded in what the robot can actually perform. — 原文提取
  > and post-trained on scarce teleoperated demonstrations, so visual grounding builds on an established motion prior. — 原文提取

归属与范围：已穿透核验 arXiv:2611.37854v1（含正文及 Appendix A–C / Table S1–S11 全文）、官方项目页及 GitHub 仓库 GalaxyGeneralRobotics/ALV。核实全部实验数值（12.08 mm / 12.78 mm MPJPE、Noitom R@3 90.4、SwitchBench 40.0%/48.8%、HumanoidArena 79.0%、SIMPLE 239/360、物理 G1 四任务 4/5、4/5、5/5、2/5），同时确认 GitHub 暂未释放 Vision 阶段代码与私有数据集，物理 G1 切换延迟未量化，SIMPLE 核心五任务 L0–L2 仍落后 Holo-M / λ0 / Ψ0 等同业方法。

来源缺口：

- `not_disclosed`：GitHub 官方仓库 GalaxyGeneralRobotics/ALV 明确声明仅开源 Action 分词器与 Language 阶段（ALV-L / ALV-L-S）代码，Vision 阶段后训练代码（HumanoidArena / SIMPLE / 真机家务 VLA 管线）未包含在本次开源发布中，且自采 2,530 小时人体动捕数据与 11.1 小时物理 G1 遥操作数据未公开下载。 [线索](https://github.com/GalaxyGeneralRobotics/ALV)
- `not_disclosed`：SwitchBench 在线指令切换耗时（周期 1.22 秒、中断 0.80 秒）仅在仿真 Humanoid-GPT 时钟下测得，论文 Appendix C.5 明确披露物理 Unitree G1 真机的指令切换起始响应延迟（onset latency）未在该基准中实测；同时真机四项家务（Table S11）仅做单任务微调各 5 次测试，未报告跨任务统一策略、未见物体泛化或多随机种子方差。 [线索](https://arxiv.org/html/2611.37854v1)
- `unverified_claim`：实体关系入库跳过 (王鹤 (He Wang) --founded--\> Galbot (银河通用))：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）
- `unverified_claim`：实体关系入库跳过 (王鹤 (He Wang) --affiliated\_with--\> Peking University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (弋力 (Li Yi) --affiliated\_with--\> Tsinghua University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-e265cf8aa968a2a1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
