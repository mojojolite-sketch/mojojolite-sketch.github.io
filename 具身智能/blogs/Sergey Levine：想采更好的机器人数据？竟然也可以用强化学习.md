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

- 观点：==UC Berkeley（Sergey Levine 等）提出数据接种（Data Inoculation, DI），在真机遥操流中叠加有界==残差 RL 策略主动诱发临界偏差并促成人手实时纠偏，在 Franka 三项精密任务上将离线 RL 成功率最高拉升 32 个百分点，同时把采集期成功率稳在 94.0%–99.2%，但仍限于单臂小样本且需操作员全程共驾。
- 定义：DI 让人类指令 a_t 与接种残差 Δ_t 共享控制执行 ã_t = a_t + αΔ_t（‖Δ_a‖_∞ <= 0.1，对应 3 mm 或 0.01 rad，夹爪与 10% 步骤不扰动），在单回合正常遥操中同步写入「近失败临界态 + 人类恢复动作」。
- 背景与归属：基于 2026-10-28 UC Berkeley 论文 arXiv:2610.39054 与项目主页整理（ONR 资助）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Data inoculation (DI). Left: During data collection, we train a residual in…](assets/auto_pdf_53b44df4_fig1.webp)
![原论文 p.8 · Figure 2: Task success rates. The results for \{t-cube/cable/keycap\} are averaged over…](assets/auto_pdf_53b44df4_fig2.webp)
![原论文 p.8 · Figure 3: Success rate over the course of data collection. DI starts at a lower succe…](assets/auto_pdf_53b44df4_fig3.webp)
![原论文 p.9 · Figure 4: Amount of human corrective demonstrations over different phases. DI elicits…](assets/auto_pdf_53b44df4_fig4.webp)
<!-- primary-visual-gallery:end -->

## 击破四类采集困境的共享控制「由扰转助」机理

现有具身数据采集长期困于四难：纯离线遥操轨迹过窄，部署易滑入分布外（OOD）误差累积；纯在线 RL（如 HIL-SERL）存在真机硬碰撞损毁风险；事后接管（HG-DAgger/RaC）被动滞后，易碎或精密任务失手不可逆；各向同性随机噪声（DART）盲目施扰，既拉垮采集良率又破坏精密接触。

Data Inoculation 在连续的 Data Collection Loop 中让 Human Operator 与残差策略共驾，使操作员无需等待明显偏离再被动接管，而是在正常推进中实时给出 Corrective Demo。其核心机制拆解为三层：
- 同构稀疏奖励触发精准造扰：接种策略 π_θ 以最大化稀疏任务成功（每步奖励 r = -1）为目标，与下游策略目标完全同构。采集初期价值网络 Q_φ 估值尚未收敛，π_θ 会顺着 Q 值高估误区施压，精准把机械臂推向最易失手的临界边缘态，倒逼人手示范纠偏；随着数据累积与 Q_φ 收敛，残差幅值（Action Magnitude）自发从约 0.06 回落至 0.01–0.02，实现「前期精准试探、后期由扰转助」。
- 估值兼容与人眼延时窗口：Critic 网络 Q_φ(o, ã) 直接评估实际执行的混合动作以兼容干净轨迹，并同步训练流匹配行为克隆辅助器预测下一帧人工动作；系统引入 0.05 秒固定延时并每 0.5 秒（10 Hz 下 5 步）更新一次残差，严格锁死残差 Action 上界，为人眼识别偏差并在百毫秒尺度平稳拉回留足窗口，避免精密插拔不可逆损坏。
- 端侧硬件配置与任务惩罚超参：观测输入拼接双腕冻结 ResNet-18 视觉特征、本体关节状态与上步动作，全栈跑在单台双卡 RTX 4090（一卡异步训练、一卡实时推理），并按接触容差设置惩罚系数（t-cube 10、cable 0.03、keycap 0.01）。

## Franka 真机三任务实测与五阶段纠偏归因

| 任务与步数（Franka 单臂 10 Hz） | 方法对比 | BC 成功率 | 离线 RL（Q-chunking） | 采集期成功率 |
| :--- | :--- | :--- | :--- | :--- |
| cable：USB-C 穿窄孔（4k 步） | Clean / Random / DI | 37% / 48% / 66% | 35% / 56% / 67% | 96.9% / 57.7% / 95.8% |
| t-cube：双块斜叠平衡（10k 步） | Clean / Random / DI | 38% / 40% / 50% | 42% / 42% / 59% | 95.5% / 45.3% / 99.2% |
| keycap：工具撬拔键帽（3k 步） | Clean / Random / DI | 63% / 69% / 72% | 81% / 67% / 84% | 94.2% / 54.4% / 94.0% |

- 关键反差与采集效率：本工作台核查发现，在高精度 keycap 撬拔任务上，随机噪声（Random）反而把离线 RL 成功率拖垮 14 个百分点至 67%，且 Random 因频频失手耗费 663–749 回合才攒够步数；DI 仅需百余回合即以 94.0%–99.2% 采集成功率完工，t-cube 全程仅失手 1 回合且下游策略方差收敛至 ±2%，让 3k–10k 有限步数装入了远高于干净示教的边缘恢复信息密度。
- 五阶段纠偏能量聚焦：将 t-cube 拆解为 Approach、Grasp、Transport、Place-release 与 Retreat 五个阶段后，DI 把超 40% 有效纠偏集中在最易倾倒的 Place-release 阶段；反观 Random，逾 30% 的纠偏预算被白白浪费在物体已落稳的 Retreat 撤离段。

## 被动接管路线的成本效率权衡

将 Data Inoculation 放进真实数采产线对比可见，传统事后接管（HG-DAgger / RaC）在精密插拔与平衡任务中面临天然死结：机械臂一旦偏离到人眼察觉需要接管的程度，零件往往已经倾倒或卡死，整条回合被迫作废重摆。DI 借有界残差把高价值临界态原生压进每一条成功的遥操轨迹中，既保住 94.0%–99.2% 的产线采集良率，又让有限的 3k–10k 步离线样本携带密集的边缘恢复示范，显著抬高单位人工小时的有效信息产出。

## 交叉核查与口径边界

- 样本规模与冷启动短板：本工作台核查确认，实验目前局限于 Franka 单臂 5D 增量空间、3k–10k 步小样本与 SpaceMouse 遥操作，缺乏双臂长程与多指灵巧手验证；同时 π_θ 与 Q_φ 随机初始化导致采集前 25% 进度仍近似随机扰动，会阶段性压低初期成功率。
- 规模化人力瓶颈推断：本工作台推断，DI 虽消除被动接管滞后且不依赖仿真器，但仍要求操作员全程在场共驾，未来须结合离线历史数据预热价值网络并引入分段自主接管，才可能突破规模化人力成本天花板。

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
