---
title: "Sergey Levine：想采更好的机器人数据？竟然也可以用强化学习"
type: blog_digest
sector: "具身智能"
source: "UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · arXiv:2610.39054"
published_at: "2026-11-04"
raw_sha256: "53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347"
material_version: "digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347@1"
origin_url: "https://arxiv.org/pdf/2610.39054"
trigger_source: "具身信号站"
trigger_url: "https://mp.weixin.qq.com/s/No2tS7KcVDPz60LPXiGqHw"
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
# Sergey Levine：想采更好的机器人数据？竟然也可以用强化学习

2026-11-04 · UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · arXiv:2610.39054 · 有来源缺口

[本地原件归档](../../../raw/53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347) · 固定材料版本 `digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347@1` · [一手原站](https://arxiv.org/pdf/2610.39054) · [触发线索（具身信号站）](https://mp.weixin.qq.com/s/No2tS7KcVDPz60LPXiGqHw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Data Inoculation（DI，机器人数据接种）是什么（核心定义）==：一种面向真机遥操作的共享控制（shared-control）数据采集框架。操作员全程维持反应式遥操作指令 a_t，在线异步训练的残差策略 π_θ 同步叠加 L_∞ 有界扰动 αΔ_t（ã_t = a_t + αΔ_t），诱发人手实时纠偏，使单次采集直接封装「近失败状态 + 人类恢复动作」。
- 背景与归属：主论文 [Robotic Data Inoculation](https://arxiv.org/pdf/2610.39054)（arXiv:2610.39054v1，2026-10-28）与[官方项目主页](https://data-inoculation.github.io)由 UC Berkeley（BAIR / RAIL Lab）Qiyang Li、Zhiyuan Zhou、Charles Xu 与 Sergey Levine 发布（ONR 资助 N00014-25-1-2060，致谢 Seohong Park 命名）。虽 Sergey Levine 同为 Physical Intelligence 联合创始人且文内引用 π0.5 与 π*0.6，本研究属高校实验工作，无商业绑定。
- 核心实证与边界：在 Franka Emika Panda 单臂（10 Hz、5D 增量空间、SpaceMouse、双腕相机）三项精密任务上，DI 提升下游 BC 与 Q-chunking 离线 RL（N=4）成功率：cable（5 种子×20 轮）离线 RL 由 35% ± 7% 升至 67% ± 6%（BC 37%→66%）；t-cube（9 种子）离线 RL 由 42% ± 6% 升至 59% ± 2%（BC 38%→50%）；keycap（5 种子）离线 RL 达 84% ± 6% 对 Clean 81% ± 6%（Random 跌至 67% ± 9%）。边界在于仅验证单臂 3k–10k 步小样本，残差冷启动初期压低采集成功率且需全程人工遥操作。
> 口径与利益披露：本研究由 UC Berkeley RAIL Lab / BAIR 在 ONR 资助下完成，作者聚焦真机数据采集方法学实证，无商业软硬件销售利益绑定；Sergey Levine 同为 Physical Intelligence 联合创始人，文中仅引用 π0.5 与 π*0.6 作问题背景参照。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Data inoculation (DI). Left: During data collection, we train a residual in…](assets/auto_pdf_53b44df4_fig1.webp)
![原论文 p.8 · Figure 2: Task success rates. The results for \{t-cube/cable/keycap\} are averaged over…](assets/auto_pdf_53b44df4_fig2.webp)
![原论文 p.8 · Figure 3: Success rate over the course of data collection. DI starts at a lower succe…](assets/auto_pdf_53b44df4_fig3.webp)
![原论文 p.9 · Figure 4: Amount of human corrective demonstrations over different phases. DI elicits…](assets/auto_pdf_53b44df4_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

![Sergey Levine：想采更好的机器人数据？竟然也可以用…：采集期累计成功率（成功/总回合）对比](assets/auto_53b44df4_bar.svg)

#### 1. 问题切口与共享控制架构：突破纯示范分布窄化与被动干预滞后

- 既有四类数据采集路径的结构性缺陷：论文与项目主页系统归纳了现有真机数据采集的两难困境——① 纯离线遥操作中熟练操作员轨迹高度一致且缺乏偏离恢复样本，策略部署时毫米级误差累积（compounding error）即滑入分布外（OOD）状态；② 纯在线 RL（如 HIL-SERL）虽能自主探索，但真机探索存在硬件安全风险与样本效率低下的瓶颈；③ DAgger / HG-DAgger / RaC 等事后干预（after-the-fact）属于被动修补，必须等待策略自然出错后才能人工接管，稀疏失败模态极难撞出，易碎物体一旦失手即不可逆损坏，且接管后轨迹迅速偏离策略自身分布，仅交接点后少数几步对策略纠错有效；④ DART 等均匀随机动作噪声（zero-mean Gaussian / uniform noise）虽可诱发人类纠偏，但在任务不敏感维度（如简单抓取中的偏航角 yaw 旋转）浪费大量采集预算，甚至干扰精细接触动作。
- 共享控制设计原则：DI 令人类操作员与残差策略并行共驾——操作员每步提供闭环指令 a_t，接种策略 π_θ(· | o_t, a_t) 结合当前观测 o_t 与实时人工指令 a_t 输出单位 L_∞ 范数有界残差 Δ_t，机器人实际执行 ã_t = a_t + αΔ_t（论文设定上限 ‖Δ_a‖_∞ ≤ 0.1，其中 0.1 动作单位对应末端位移 3 mm 或旋转 0.01 rad，且夹爪维度与 10% 概率步骤不叠加扰动，保证操作员始终掌握安全主导权）。

#### 2. 在线接种策略、合作目标悖论与延时感知算法（Algorithm 1 & Appendix D）

- 为何「最大化任务成功」的协助型 RL 能制造恰当干扰：表面上看，π_θ 的训练目标是最大化累积稀疏奖励（目标到达前每步 r = −1，即尽快完成任务），与下游离线 RL 目标一致，直观上似乎只应提供正向协助。论文给出两层机制解释：① 目标同构性——正因 π_θ 优化与下游策略完全相同的目标函数，它在状态空间中产生的偏差恰恰镜像了未来部署策略在相同数据分布下最容易出现的手抖与误判方向；② 早期价值误差驱动探索——在采集初期，价值网络 Q_φ 尚未收敛、估值不准，π_θ 会主动沿着 Q_φ 的高估误区施压，从而将机械臂推向极易失手的临界近失败状态，迫使人类示范恢复动作；随着采集推进与 Q_φ 变准，π_θ 的残差幅度收敛并由干扰转向实质协助。
- 直接评估执行动作的 Critic 与流匹配 BC 辅助器：为兼容混采的无扰动干净轨迹（un-perturbed transitions），DI 的价值网络 Q_φ(o, ã) 直接对实际执行动作 ã 估值（区别于常规残差定义下的 Q(o, a, Δ)）。计算 TD 目标时需要在下一观测 o' 构造受扰动作 ã' = a' + αΔ'，若直接使用轨迹里录制的人类未来动作 a' 会引入对 (o, a) 的非马尔可夫依赖；为此团队在共享数据集 D 上同步训练一个流匹配行为克隆模型 π_β(· | o) 来逼近人类基准指令 a' ~ π_β(· | o')，得到 TD 损失 L(φ) = (Q_φ(o, ã) − r − γ Q_φ̄(o', a' + αΔ'))^2，策略损失则为 L(θ) = −E[Q_φ(o, a + αΔ) − λ‖Δ‖_2^2]，通过超参 λ（Table 7 中写作惩罚系数 β：t-cube 取 10，cable 取 0.03，keycap 取 0.01）在高刚性精密任务中压制不必要的大幅扰动。
- 延时感知动作分块与双卡异步工程实现：由于 π_θ 必须先读取人类当前指令 a_t 再推理扰动，执行存在固有延时；团队设定固定动作执行延时 δ = 0.05 s，并将观测构造为 o_t = (I_t, p_t, a_{t−Δt})（冻结预训练 ResNet-18 提取的双腕图像特征 I_t、末端位姿与夹爪本体状态 p_t，以及上一时间步执行动作 a_{t−Δt}）以确保信息足以覆盖 t + δ 时刻状态。工程调研发现高频切换扰动方向会让操作员来不及反应，因此 π_θ 每 0.5 秒（10 Hz 下每 h = 5 步）仅更新一次残差并在该 5 步窗口内保持恒定，留足人类视觉反馈与反纠正时间窗口。整套系统运行于单台双卡 RTX 4090 工作站（GPU 1 异步执行 Q_φ / π_θ / π_β 训练并周期性落盘权重，GPU 2 加载最新权重实时推理），4 层 512 宽 MLP、Critic 集成数 10、悲观备份 ρ = 2、γ = 0.97、Adam 学习率 3×10^-4、批大小 256、流采样 T = 10 步，下游离线 RL 采用 Q-chunking BFN 变体（N = 4 候选动作择优）。

#### 3. 真机实验全量结果、采集期动态与纠偏阶段归因（Table 1–5 & Figures 2–4）

| 任务与配置（数据集步数 / 种子数） | 方法 | BC 成功率（均值 ± SE） | 离线 RL 成功率（均值 ± SE） | 采集期累计成功率（成功/总回合） |
| --- | --- | --- | --- | --- |
| cable：USB-C 线穿机箱侧板窄孔（4,000 步 / 5 种子×20 轮） | Clean（纯遥操作） | 37% ± 6% | 35% ± 7% | 96.9%（252 / 260） |
| cable：随机扰动上限 c = 0.05 | Random（均匀噪声） | 48% ± 9% | 56% ± 4% | 57.7%（432 / 749） |
| cable：残差惩罚 0.03 | Data Inoculation (DI) | 66% ± 4% | 67% ± 6% | 95.8%（113 / 118） |
| t-cube：两块亚克力方块斜叠平衡于底座（10,000 步 / 9 种子×20 轮） | Clean（纯遥操作） | 38% ± 4% | 42% ± 6% | 95.5%（233 / 244） |
| t-cube：随机扰动上限 c = 0.05 | Random（均匀噪声） | 40% ± 5% | 42% ± 3% | 45.3%（311 / 686） |
| t-cube：残差惩罚 10 | Data Inoculation (DI) | 50% ± 3% | 59% ± 2% | 99.2%（122 / 123） |
| keycap：工具卡扣微晃拔除 Q 键帽（3,000 步 / 5 种子×20 轮） | Clean（纯遥操作） | 63% ± 9% | 81% ± 6% | 94.2%（178 / 189） |
| keycap：随机扰动上限 c = 0.10 | Random（均匀噪声） | 69% ± 6% | 67% ± 9% | 54.4%（361 / 663） |
| keycap：残差惩罚 0.01 | Data Inoculation (DI) | 72% ± 5% | 84% ± 6% | 94.0%（110 / 117） |

- 关键实验发现与分母细节核查（本工作台核查）：在最需要接触搜索与防失稳的 cable 与 t-cube 任务上，DI 无论搭配 BC 还是离线 RL 均取得最高成功率（cable 离线 RL 净提升 +32 pp，t-cube 离线 RL 净提升 +17 pp 且标准误降至 ±2% 显著收窄种子间方差）；在 keycap 任务上，Clean 离线 RL 本身已达 81% ± 6%，随机噪声 Random 反而将离线 RL 拖垮 14 pp 至 67% ± 9%（过大的无方向噪声破坏撬动角度与力控），而 DI 在不损伤采集质量的前提下微升至 84% ± 6%。同时对比 Table 5 与 Table 7 固定过渡步数可见，Random 因频繁失败提前中止，消耗了 663–749 回合才凑够相同步数（成功率仅 45.3%–57.7%），而 DI 单回合更长但成功率高达 94.0%–99.2%（t-cube 仅失败 1 回合）。
- 采集期「由扰转助」曲线（Figure 3）：随采集进度推进（0%→100%），Clean 采集成功率全程走平、Random 持续滑坡；DI 起步成功率最低，但在约 25% 采集进度时迅速反超 Clean 与 Random，并持续维持最高采集成功率，同时残差平均幅值从约 0.06 单调收敛至 0.01–0.02 区间。
- t-cube 五阶段纠偏密度归因（Figure 4 & Section 6 Q3）：作者将 t-cube 划分为接近（Approach）、抓握（Grasp）、搬运（Transport）、放置释放（Place/release）与撤离（Retreat）五个阶段，定义纠偏强度 c_s = max(0, − Σ Δ_t^T Δa_t / Σ ‖Δ_t‖_2) 及加权纠偏量 c_a = c_s Σ ‖Δ_t‖_1（其中 Δa_t = a_{t+5} − a_t）。量化统计显示，DI 将约 40% 以上的有效纠偏集中在全任务最脆弱的 Place/release 阶段（几乎所有方块倾倒都发生在该时刻），而 Random 有超过 30% 的人类纠偏被浪费在任务实质已结束、方块已落稳后的 Retreat 撤离阶段。

#### 4. 论文局限与后续演进方向（Section 7）

- 从零启动的冷启动代价：由于 π_θ 与 Q_φ 在采集开始时随机初始化，前段轨迹仍接近无方向扰动，作者提出后续可利用既有离线数据集对残差策略与价值网络进行预热（bootstrapping）。
- 全程人工时间成本约束：DI 虽将策略纠偏融入单次正常遥操作流程而不增加额外接管人员，但仍假定操作员全程在场；未来需探索在训练后期逐步将部分常规分段交由自主策略完成，仅把关键恢复阶段留给人类。

### 二、横向对比

| 数据采集/纠偏范式 | 代表工作与机构 | 干扰/纠偏生成机制 | 相比 DI 的工程优势与适用场景 | 相比 DI 的主要短板与约束 |
| --- | --- | --- | --- | --- |
| 共享控制在线残差接种 | Data Inoculation (DI, UC Berkeley, arXiv:2610.39054) | 在线异步训练与下游同目标的 RL 残差策略 π_θ，每 0.5 s 注入 L_∞ 有界偏差诱发实时人手恢复 | 无需等策略彻底失败、不依赖仿真环境、不增加第二名人力，且自适应锁定关键失败阶段 | 需人工全程在线遥操作；冷启动初期近似随机扰动；目前仅在单臂 5D 小样本验证 |
| 纯遥操作 + 随机噪声注入 | DART (UC Berkeley Ken Goldberg Lab, CoRL 2017) | 在示教指令上叠加各向同性零均值高斯/均匀噪声 | 实现极简、零训练开销，在简单容错抓取场景有效 | 噪声无状态选择性，易浪费在撤离等无效阶段并在高精度接触任务（如 keycap）损伤离线 RL 性能 |
| 人工门控交互式模仿学习 | HG-DAgger / [I3L JoyLo+](I3L_%20Iterative%20Interactive%20Imitation%20Learning%20for%20Whole-Body%20Mobile%20Manipulation.md) / [Mulligan](机器人需要多少训练数据？如何真正提升策略成功率？.md)（Stanford / PI） | 策略自主部署，操作员在将错未错或高失败初始位姿处物理接管并筛选纠偏帧迭代重训 | 可结合随动主手（JoyLo+）与失败位姿定向采样（Mulligan）将 2 分钟长程双臂任务推升至 90%–100% | 属于事后被动干预，依赖策略自然出错或人工盯屏等待；易碎物体一旦失手即无法挽回 |
| 倒带回溯与双人对抗数采 | RaC (CMU, T-RO 2026) / ADC (智元·交大·MMLab, arXiv:2503.11646) | RaC 接管后先倒带至分布内状态再纠正；ADC 额外配置第二名捣乱员物理挪动物体或改指令 | ADC 以 20% 数据量超越全量常规采集，RaC 在双臂叠衣/封盒减少 10 倍采样耗时 | ADC 需双倍现场人力且扰动依赖人为直觉；RaC 仍以策略自主跑出故障为前提 |
| 仿真预训残差副驾 | Residual Copilot (哥伦比亚大学 Yunzhu Li 组, arXiv:2603.17016) | 先以 5 分钟人类数据建行为替身，在仿真中用 RL 训好固定残差副驾再迁移真机辅助 | 提升操作员遥操作成功率（如拧螺母 40%→100%）并显著提高后续扩散策略效率 | 强依赖预先搭建的高保真物理仿真环境，部署期副驾基本冻结不再随真机新数据演进 |

### 核心观点

- ==观点==：本工作台推断，UC Berkeley 这套 Data Inoculation 机制的核心突破是把「误差曝光与恢复示范」从昂贵的多轮部署—失败—人工接管外部循环（DAgger 范式），压缩进了单轮闭环遥操作的每 0.5 秒共享控制步长之内，从而以零额外人力成本同时提升了行为克隆的纠偏覆盖与离线 RL 的价值函数边界质量；但其当前仅在 7-DoF 单臂 5 维动作空间与 3,000–10,000 步单任务中完成验证，对于企业级大规模数据工厂而言，真正决定能否进入主产线的关键在于能否用既有离线数据集预热接种策略以消除冷启动噪音，并验证该残差共驾是否与 π0.5 等高频多视角动作分块 VLA 的高维动作流形兼容。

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
