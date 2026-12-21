---
title: "I3L: Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation"
type: blog_digest
sector: "具身智能"
source: "Stanford University · Northwestern · Lambda (arXiv:2610.17748v2)"
published_at: "2026-10-13"
raw_sha256: "d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6"
material_version: "digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6@1"
origin_url: "https://arxiv.org/pdf/2610.17748v2"
trigger_source: "Yunfan Jiang"
trigger_url: "https://arxiv.org/abs/2610.17748v2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.6915
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "I3L / JoyLo+", "entity": "Stanford University", "mechanism": "Dynamixel 随动主手跟踪策略关节目标，铜箔电容感应触发零按键接管并切换重力补偿，Joy-Con 控制底盘躯干，仅聚合纠偏帧执行 HG-DAgger", "metric_or_tradeoff": "双臂主手 BOM 约 2,515 美元；8 项任务均值 25.6% 升至 93.9%，4 轮后接管时长降 72%", "source_url": "https://arxiv.org/pdf/2610.17748v2"}]
---

<a id="digest-d80e314b6a6e8d42"></a>
# I3L: Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation

2026-10-13 · Stanford University · Northwestern · Lambda (arXiv:2610.17748v2) · 有来源缺口

[本地原件归档](../../../raw/d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6) · 固定材料版本 `digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6@1` · [一手原站](https://arxiv.org/pdf/2610.17748v2) · [触发线索（Yunfan Jiang）](https://arxiv.org/abs/2610.17748v2)

## 观点
- 观点：长程全身移动操作跨过 90% 可靠性门槛的核心杠杆在于「迭代式失败分布纠偏（多轮 HG-DAgger）+ 零对齐摩擦的随动接管硬件」，其单位轨迹效率显著高于盲目追加离线示教；但当前方案仍属重监督人工盯屏与每轮全量重训，距离低人工干预的规模化产线自适应仍有工程距离。
- 定义：研究对象为《I3L: Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation》所涉核心产品、交易或技术方案，正文拆解其结构路径与关键指标。
- 背景与归属：论文（arXiv:2610.17748v2，2026-10-29 更新）由 Stanford University 团队主导，共一作者包括 Wensi Ai、Christopher Luey，核心作者涵盖 Karthik Dharmarajan、Evans Han、Yunfan Jiang、Stef Ren。
- 续前：并由 Jiajun Wu、李飞飞（Fei-Fei Li）与 Ruohan Zhang（兼署 Northwestern University）联合指导，Jianwen Xie 隶属 Lambda Inc.。
- 续前：真机主力移动操作平台采用星海图（Galaxea AI）R1 Pro 轮式双臂人形（23 维全身指令空间，运行 π0.5 VLA 底座），定点精操作采用 7-DoF Franka Panda（Diffusion Policy, DP），仿真基于 OmniGibson 运行 BEHAVIOR 场景。
- 续前：本文属高校主导的开源系统与算法实证研究，不涉及商业硬件销售绑定，但硬件 BOM 与 83 秒长程任务表现高度依赖特定机械结构与人工盯屏监管条件。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1. I3L combines interactive correction with iterative policy refinement. Left: 1…](assets/auto_pdf_d80e314b_fig1.webp)
![原论文 p.3 · Fig. 2. JoyLo+ correction interface. Motorized arm leaders track policy targets durin…](assets/auto_pdf_d80e314b_fig2.webp)
![原论文 p.4 · Fig. 3. Evaluation tasks and initialization randomization. Representative images show…](assets/auto_pdf_d80e314b_fig3.webp)
![原论文 p.5 · Fig. 4. Intervention burden and task completion across correction rounds. In (a–c), t…](assets/auto_pdf_d80e314b_fig4.webp)
![原论文 p.6 · Fig. 5. Task-stage intervention patterns across correction rounds. Orange curves show…](assets/auto_pdf_d80e314b_fig5.webp)
![原论文 p.7 · Fig. 6. Body-part activation shares during JoyLo+ corrections. Bars pool four 25-epis…](assets/auto_pdf_d80e314b_fig6.webp)
![原论文 p.7 · Fig. 7. Operator study on Mug Hanging. (a) Cumulative intervention share. (b) Cumulat…](assets/auto_pdf_d80e314b_fig7.webp)
<!-- primary-visual-gallery:end -->

### 定义、背景归属与实证边界

- I3L 与 JoyLo+ 定义：I3L（Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation）是面向长程全身移动操作「最后一公里可靠性缺口」的一体化硬件与交互式模仿学习（IIL）系统。
- 续前：硬件端开源低成本可反驱遥操作主手 JoyLo+（自主执行时由电机实时跟随策略关节目标，操作员轻触铜箔电容电极即触发接管并切换至重力补偿顺应模式，配合 JoyCon 同步控制躯干、移动底盘与夹爪）；学习端采用多轮部署—局部纠偏—聚合重训循环（4 轮 HG-DAgger 过滤），仅将主动纠偏帧与初始示教聚合重训，消除复合误差分布偏移。
- Empirical 关键结果与实证边界：在 3 种机器人本体共 8 项任务（29 个标注子任务：2 项 OmniGibson 仿真 Pick-and-Place Strawberries 与 Open Fridge and Pick Up Radio；2 项 Franka 真机 Mug Hanging 与 Peg Insertion；
- 续前：4 项 R1 Pro 真机长程 BEHAVIOR 任务 Prepare Make-Ahead Breakfast Bowls、Boxing Books up for Storage、Make Microwave Popcorn、Turning on Radio，均长约 83 秒、早餐与装箱接近 2 分钟）上，起始底座平均成功率仅 25.6%，经 4 轮共 100 条纠偏轨迹迭代后。
- 续前：8 项任务全部达到 90% 以上（均值 93.9%，提升 +68.3 个百分点），在相同新增 100 条轨迹预算下较纯新增示范（均值 58.3%）领先 +35.6 个百分点；4 项 R1 Pro 真机任务（每项每条件 25 次评测）从平均 15% 跃升至 92%–100%（领先纯示范 +30 个百分点）。
- 续前：同时，Round 1 到 Round 4 平均单集接管次数下降 63.4%、干预帧占比下降 69.5%、单集干预时长缩短 72.0%。实证边界在于：每轮重训仍需从同一初始权重或预训练检查点重启（DP 200k 步、π0.5 40k 步），且作者明确指出目前仅统计主动接管时长，未计入操作员全程监控执行的人力时间；仿真对比中脚本化 Oracle 使用 cuRobo 规划且 R1 Pro 仿真采用了辅助抓取。

### 1. JoyLo+ 硬件架构、传感器与 BOM 成本核查（Appendix A & B-D）

- 控制拓扑与 BOM 成本：R1 Pro 单侧 7 自由度主手采用 4 颗 Dynamixel XM430-W350-T（\$220/颗）与 3 颗 XC330-M288-T（\$50/颗）舵机。
- 续前：配 U2D2 USB 适配器 2 个、12V/5V 电源、3D 打印连杆、JoyCon 手柄（\$80）、Adafruit MPR121 电容传感板（\$7.95）、LILYGO T-Display ESP32-S3 控制器（\$9.54）与铜箔胶带（\$5），单臂估算物料成本 \$1,257.49，双臂套件约 \$2,515；
- 续前：Franka 单臂版本采用 3 颗 XM430 + 4 颗 XC330，估算成本 \$1,087.49（不含机器人本体、税费与紧固件）。
- 动作空间与切换机制：Franka 真机为 8 维（7 关节绝对弧度目标 + 夹爪，80 mm 全开行程）；
- 续前：R1 Pro 真机为 23 维（3 维底盘平面速度 vx/vy/ω 经 brs-ctrl 限幅至 ±0.3 m/s 与 ±0.4 rad/s、4 维躯干关节、双侧各 7 维机械臂关节与 2 维夹爪），VLA 策略读取 26 维实测状态（补齐至 32 维）与三路机载相机，在运行中同步记录状态标签（1=原示范、2=主动干预、3=干预前 15 帧窗口、4=自主执行），电容触控延迟低于 16 ms 级采样周期。

### 2. 主实验与算法消融核查（Table II & Table III）

| 任务与平台 | 底座策略（Base） | +100 条纯示范（Demos） | +100 条 4 轮纠偏（I3L / HG-DAgger） | 关键增量核查（✅/⚠️） |
| :--- | :--- | :--- | :--- | :--- |
| 仿真：A1 Pick-and-Place Strawberries（DP，ImageNet-initialized ResNet-18 + UNet + DDIM + AdamW，5 种子×50 次） | 53.2% | 55.6% | 92.8% ± 2.7% | ✅ 纯增 100 条示范几乎无收益（+2.4 pp），4 轮 HG-DAgger 提升 +39.6 pp |
| 仿真：R1 Pro Open Fridge and Pick Up Radio（VLA，5 种子×50 次） | 39.6% | 30.4% | 90.0% ± 2.4% | ✅ 纯增离线示范反降 9.2 pp；单轮 100 条纠偏仅 80.0%，4 轮迭代达 90.0%（+10.0 pp） |
| 真机 Franka：Mug Hanging / Peg Insertion（DP，各 25 次） | 24% / 28% | 68% / 48% | 92% / 92%（23/25） | ✅ 3 名不同经验操作员研究（Operator Study）显示累计干预占比分别从 16.1%→11.8%、34.6%→19.9%、16.4%，进而14.7%，Round 3 无接管完整集占比升至 40%–55% |
| 真机 R1 Pro：Prepare Make-Ahead Breakfast Bowls（6 子任务，~2 min） | 4%（1/25） | 76%（19/25） | 96%（24/25） | ✅ 长程高难度早餐制备由近乎零成功跃升至 96% |
| 真机 R1 Pro：Boxing Books up for Storage（5 子任务，~2 min） | 12%（3/25） | 52%（13/25） | 92%（23/25） | ⚠️ 第 4 轮其余阶段干预显著收敛，但双手协调提篮柄仍保留明显干预峰值 |
| 真机 R1 Pro：Make Microwave Popcorn / Turning on Radio（4 / 3 子任务） | 20% / 24% | 80% / 56% | 100%（25/25）/ 96%（24/25） | ✅ 微波炉爆米花达 25/25 满贯；Radio 领先纯示范 +40 pp |

- ✅ 纠偏数据清洗算法的决定性差异（Table III 本工作台核查）：在 Pick-and-Place Strawberries 仿真上，不加过滤吞入全部部署帧的 BC (all data) 仅得 10.8% ± 5.0%（对比 Open Fridge 的 88.0% ± 3.7% 波动极大），Residual Policy 停滞于 46.8% ± 9.7%（Open Fridge 仅 19.6% ± 6.2%。
- 续前：难以拟合大跨度纠偏残差），SIRIUS（50% 干预加权采样）为 78.8% ± 5.8%（Open Fridge 71.6% ± 7.9%），而仅聚合主动纠偏帧与原示范的 HG-DAgger 分别达到 92.8% ± 2.7% 与 90.0% ± 2.4%。
- ✅ 全身协同纠偏分布量化（Fig. 6 本工作台复核）：在 4 项 R1 Pro 长程真机任务中，底盘移动激活占全部位投票的 34.2%，躯干关节在涉及的 3 项任务中平均贡献 8.2%，说明移动底盘定位漂移与躯干俯仰协同是长程任务失败的隐形主因。

### 三、赛道横向对比与工程定位

在具身遥操与纠偏硬件演化路径中，ALOHA/2、GELLO、Mobile ALOHA、TeleMoMa、JoyLo 与 UME 主要解决静态初始示范采集，而 CR-DAgger（单臂力控手柄）、HACTS、FACTR、RoboCopilot 与 DexHiL 开始探索在策略运行中顺应接管；I3L 的 JoyLo+ 进一步补齐了「电机目标跟随 + 电容零按键接管 + 底盘躯干 23 维全身联动」的完整硬件拼图，并区别于纯离线 BC-Z / DART 路线及 LazyDAgger / SafeDAgger / ThriftyDAgger / HIL-SERL / RECAP / TRANSIC 等交互式基线（含对比 IWR、FlowCorrect、XR-2、HITL-TAMP 等迭代方案）。对星海图 R1 Pro 这类轮式双臂商业本体而言，该实验揭示：即便采用 π0.5 这类预训练 VLA，离线示范在 2 分钟级家务长程任务上的基线成功率也仅 4%–24%，通过「人在回路 HG-DAgger 迭代 × 可随动低成本硬件」推进纠偏分布收敛，其单位轨迹边际效率显著高于继续堆砌初始离线示范（本工作台推断）。

---

## 原文摘录与一手信源存证

> Abstract:Policies trained offline from teleoperated demonstrations can degrade outside their training distribution.
> — 原文摘录，文字段落 1；证据 `digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6-excerpt-2@1`

一手材料：

- I3L: Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation (arXiv PDF Full Text) · Stanford University · Northwestern · Lambda · [原站](https://arxiv.org/pdf/2610.17748v2) · [主体档案：Lambda Inc.](../entities/companies/Lambda%20Inc..md) / [主体档案：Northwestern University](../entities/labs/Northwestern%20University.md) / [主体档案：Stanford University](../entities/labs/Stanford%20University.md) · [本地原件](../../../raw/8c611137bc64600a8581b23a9c102c06ca4c6650b7aa6cc6fa5fb75d489a5046)
  材料版本 `digest-material-8c611137bc64600a8581b23a9c102c06ca4c6650b7aa6cc6fa5fb75d489a5046@1`；获取方式 `notebooklm_indexed_text`。
  > Equal advising. Correspondence: Wensi Ai (wsai@stanford.edu). — 原文提取
  > Policies trained offline from teleoperated demonstrations can degrade outside their training distribution. — 原文提取

归属与范围：已抓全 arXiv:2610.17748v2 HTML 全文（104,850 字符），完整核验 JoyLo+ 硬件参数与 BOM（单臂 \$1,087.49、双臂 \$2,515）、23 维 R1 Pro 全身指令空间、8 项仿真/真机任务与 Table II/III 消融数据，并补齐全部 10 位作者及机构实体档案与隶属关系。

来源缺口：

- `not_disclosed`：论文明确说明仅统计主动接管（active takeover）帧数与耗时，未统计操作员全程监控部署过程的总人工监管时间；且每轮重训均从同一初始权重/预训练检查点重启，尚未评估增量热更新微调的遗忘边界。 [线索](https://arxiv.org/pdf/2610.17748v2)
- `pending_verification`：实体关系入库跳过 (Christopher Luey --affiliated\_with--\> Stanford University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Karthik Dharmarajan --affiliated\_with--\> Stanford University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Evans Han --affiliated\_with--\> Stanford University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Stef Ren --affiliated\_with--\> Stanford University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Jiajun Wu --affiliated\_with--\> Stanford University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Ruohan Zhang --affiliated\_with--\> Stanford University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Ruohan Zhang --affiliated\_with--\> Northwestern University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-d80e314b6a6e8d42) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
