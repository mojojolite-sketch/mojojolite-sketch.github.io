---
title: "UC Berkeley 数据接种（Data Inoculation）拆解：共享控制在线 RL 如何把真机采集成功率翻倍"
type: blog_digest
sector: "具身智能"
source: "UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · arXiv:2610.39054"
published_at: "2026-11-04"
raw_sha256: "53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347"
material_version: "digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347@1"
origin_url: "https://arxiv.org/pdf/2610.39054"
trigger_source: "具身信号站"
trigger_url: "https://mp.weixin.qq.com/s/No2tS7KcVDPz60LPXiGqHw"
trigger_title: "Sergey Levine：想采更好的机器人数据？竟然也可以用强化学习"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.6448
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Data Inoculation (DI) 共享控制在线残差数采", "entity": "UC Berkeley", "mechanism": "操作员以 10 Hz 通过 3D 鼠标提供遥操作指令 a_t，在线异步训练的残差策略 π_θ 每 0.5 秒输出 L_∞ ≤ 0.1 有界扰动叠加执行，诱发人手实时纠偏从而同步记录近失败状态与恢复轨迹。", "metric_or_tradeoff": "Franka 真机 3 项精密任务离线 RL 成功率全面领先纯示范（cable 35%→67%、t-cube 42%→59%、keycap 81%→84%）；需人类全程在线遥操作且冷启动初期略压低采集成功率。", "source_url": "https://arxiv.org/pdf/2610.39054"}]
---

<a id="digest-53b44df4e6bfdf65"></a>
# UC Berkeley 数据接种（Data Inoculation）拆解：共享控制在线 RL 如何把真机采集成功率翻倍

2026-11-04 · UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · arXiv:2610.39054 · 有来源缺口

[本地原件归档](../../../raw/53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347) · 固定材料版本 `digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347@1` · [一手原站](https://arxiv.org/pdf/2610.39054) · [触发线索（具身信号站）](https://mp.weixin.qq.com/s/No2tS7KcVDPz60LPXiGqHw)

## 观点
- 观点：UC Berkeley（Sergey Levine 等）提出数据接种（DI），在真机遥操中叠加有界残差 RL 策略诱发临界偏差并促成人手实时纠偏；在 Franka 三项精密任务上将离线 RL 成功率最高拉升 32 个百分点，同时采集成功率达 94.0%–99.2%。
- 定义：Data Inoculation（DI）指人类指令 a_t 与接种残差 Δ_t 共享控制执行 ã_t = a_t + αΔ_t（‖Δ_a‖_∞ ≤ 0.1，对应 3 mm 或 0.01 rad，夹爪与 10% 步骤不扰动），在单次正常遥操作中同时封装“近失败状态 + 人类恢复动作”。
- 背景与归属：基于 2026-10-28 UC Berkeley（Sergey Levine 等）arXiv:2610.39054 与项目主页整理（ONR 资助）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Data inoculation (DI). Left: During data collection, we train a residual in…](assets/auto_pdf_53b44df4_fig1.webp)
![原论文 p.8 · Figure 2: Task success rates. The results for \{t-cube/cable/keycap\} are averaged over…](assets/auto_pdf_53b44df4_fig2.webp)
![原论文 p.8 · Figure 3: Success rate over the course of data collection. DI starts at a lower succe…](assets/auto_pdf_53b44df4_fig3.webp)
![原论文 p.9 · Figure 4: Amount of human corrective demonstrations over different phases. DI elicits…](assets/auto_pdf_53b44df4_fig4.webp)
<!-- primary-visual-gallery:end -->

## 突破既有四类采集困境的共享控制机制
- 四类旧范式短板：纯离线遥操作轨迹过窄、部署易滑入 OOD 误差累积；纯在线 RL（如 HIL-SERL）存在真机硬件损毁风险；事后接管（HG-DAgger/RaC）被动滞后且易碎物失手不可逆；各向同性随机噪声（DART）无状态选择性，浪费预算并破坏精密接触。
- 协助型 RL 为何能精准造扰：接种策略 π_θ 以最大化稀疏任务成功（每步 r = -1）为目标，与下游策略目标同构；采集初期价值网络 Q_φ 估值未收敛，π_θ 会沿着高估误区施压把机械臂推向最易失手的临界态，迫使人类示范恢复；随采集推进 Q_φ 收敛，残差幅值由约 0.06 降至 0.01–0.02，实现“由扰转助”。
- Critic 估值与延时感知机制：Q_φ(o, ã) 直接评估实际执行动作以兼容干净轨迹，并同步训练流匹配行为克隆辅助器构造下一帧人工动作；系统设定 0.05 秒固定延时，每 0.5 秒（10 赫兹下 5 步）更新一次残差，为人眼识别与手部纠偏留足反应窗口。
- 端侧硬件部署与任务超参：观测输入整合双腕冻结 ResNet-18 视觉特征、本体关节状态与上步动作，全栈运行于单台双卡 RTX 4090（一卡异步训练、一卡实时推理），针对不同接触容差配置惩罚超参（t-cube 10、cable 0.03、keycap 0.01）。

## 真机三任务实测与五阶段纠偏归因

| 任务与步数（Franka 单臂 10 Hz） | 方法 | BC 成功率 | 离线 RL (Q-chunking) | 采集期成功率 |
| --- | --- | --- | --- | --- |
| cable：USB-C 穿窄孔（4k 步） | Clean / Random / DI | 37% / 48% / 66% | 35% / 56% / 67% | 96.9% / 57.7% / 95.8% |
| t-cube：双块斜叠平衡（10k 步） | Clean / Random / DI | 38% / 40% / 50% | 42% / 42% / 59% | 95.5% / 45.3% / 99.2% |
| keycap：工具撬拔键帽（3k 步） | Clean / Random / DI | 63% / 69% / 72% | 81% / 67% / 84% | 94.2% / 54.4% / 94.0% |

- 关键对比核查：本工作台核查发现，在高精度 keycap 任务上随机噪声 Random 反而把离线 RL 拖垮 14 pp 至 67%，且 Random 因频频失败耗时 663–749 回合才凑齐步数，而 DI 仅需百余回合即以 94.0%–99.2% 采集成功率完工，t-cube 仅失手 1 回合且下游方差收敛至 ±2%。
- 纠偏能量精准聚焦：在 t-cube 五阶段（Approach/Grasp/Transport/Place-release/Retreat）归因中，DI 将超 40% 有效纠偏集中在最易倾倒的 Place/release 阶段；反观 Random 逾 30% 纠偏浪费在任务已落稳的 Retreat 撤离段。

- 误差注入与数据效率的深层权衡：常规遥操采集往往在理想轨迹附近高度同质化，导致策略一旦在真实部署中偏离分布即无法自救；数据接种在保证单回合几乎不失败的前提下，把价值网络最不确定的高风险边缘态提前压缩进离线数据集，使有限步数（3k 至 10k 步）承载了更高密度的纠偏信息量。

- 人机协同采集闭环细节：在 Data Collection Loop 中，Human Operator 无需像传统 DAgger-style 方案那样等待机械臂明显偏离后才被动接管，而是在连续操作中实时输出 Corrective Demo；通过严格限制残差 Action 与 Action Magnitude 上界，系统既能精准试探价值函数高估边缘，又能确保人类操作员在百毫秒尺度内平滑拉回稳态，从源头杜绝精密插拔与平衡任务的不可逆损坏。

- 方法对比价值：相较纯被动事后接管，数据接种在保持 94.0%–99.2% 采集成功率的同时将临界恢复样本原生写入遥操作流，大幅提升了离线 RL 对精密接触边缘状态的覆盖效率。

## 交叉核查与口径边界
- 实验规模与冷启动边界：本工作台核查确认，本研究目前仅在 Franka 单臂 5D 增量空间、3k–10k 步小样本与 SpaceMouse 遥操作验证，缺乏双臂长程与灵巧手数据；且 π_θ 与 Q_φ 随机初始化在采集前 25% 进度仍近似随机扰动并压低初期成功率。
- 规模化人力瓶颈：本工作台推断，DI 虽消除被动接管滞后且无需仿真器，但仍要求操作员全程在场共驾，未来需结合离线数据预热与分段自主接管才能突破人力成本上限。

---

## 原文摘录与一手信源存证

> 人在遥操作给机器人采数据的时候，旁边有一个用强化学习训练出来的小模型，偷偷往人的操作里加一点点偏差，逼着人去把它纠正回来。
> — 原文摘录，文字段落 1；证据 `digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347-excerpt-1@2`

> 他说，模型想要真正有效，最重要的就是弄清楚需要什么样的数据，数据从哪里来，后续新增的数据又从哪里来。
> — 原文摘录，文字段落 2；证据 `digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347-excerpt-2@2`

一手材料：

- Robotic Data Inoculation (arXiv:2610.39054v1) · UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · [原站](https://arxiv.org/pdf/2610.39054) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：Charles Xu](../entities/people/Charles%20Xu.md) / [主体档案：Qiyang Li](../entities/people/Qiyang%20Li.md) · [本地原件](../../../raw/cdeee3543a2483da2b5573700128c0007ab7bc248eea09ba0930a04d6a2f998f)
  材料版本 `digest-material-cdeee3543a2483da2b5573700128c0007ab7bc248eea09ba0930a04d6a2f998f@1`；获取方式 `http_pdf`。
  > Abstract — Modern robot learning systems feed on high-quality demonstration data, and their performance hinges on coverage. — PDF p.1
  > Mirror a learned policy’s mistakes: “inoculating” the data distribution. — PDF p.1
- Robotic Data Inoculation — Official Project Page · UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · [原站](https://data-inoculation.github.io/) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/95d6cf373b84f07281fc25c128a0d391a92d646b1f2cbb353c33ba689fb97910)
  材料版本 `digest-material-95d6cf373b84f07281fc25c128a0d391a92d646b1f2cbb353c33ba689fb97910@1`；获取方式 `http_full_text`。
  > Data Inoculation (DI) is a new paradigm in robot learning where data collection is done by a human providing closed-loop teleoperation commands while a residual policy perturbs these commands. — 原文提取
  > — the introduction of a germ into the body to activate the immune system. — 原文提取

归属与范围：已抓取并全文核验一手论文 Robotic Data Inoculation (arXiv:2610.39054v1, 2026-10-28, 16 页 PDF, 47,449 字符) 与官方项目主页 data-inoculation.github.io；完整校验 Algorithm 1 公式、3 项 Franka 真机任务与 Table 1-7 全量逐种子实验及超参数数据，并挂接 UC Berkeley、BAIR、Sergey Levine 及三位共同作者实体与关系边。

来源缺口：

- `not_disclosed`：论文（arXiv:2610.39054v1）仅在 7-DoF Franka Panda 桌面单臂（5D 增量动作空间、3,000–10,000 步过渡数据）上实证，未披露多任务大参数 VLA（如 π0.5）或双臂移动平台上的扩展实验，且开源代码仓库链接尚未在项目主页公开。 [线索](https://arxiv.org/pdf/2610.39054)

[返回赛道总览](../赛道总览.md#digest-53b44df4e6bfdf65) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
