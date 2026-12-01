---
title: "HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation"
type: blog_digest
sector: "具身智能"
source: "Tsinghua University · Nature Will (arXiv:2610.26765)"
published_at: "2026-10-19"
raw_sha256: "67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2"
material_version: "digest-material-67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2@1"
origin_url: "https://arxiv.org/abs/2610.26765"
trigger_source: "arXiv"
trigger_url: "https://arxiv.org/abs/2610.26765"
user_comments: "重点核查多灵巧手支持与实验范围：平台宣称支持 5 款机械臂与 6 款灵巧手（含 Wuji Gen-1/Gen-2 与 Sharpa），但仿真打分实验仅跑 ROKAE AR5-08 + Wuji Gen-1，真机部分（Appendix F）仅单平台定性迁移视频、无成功率打分。关联现有主体 Nature Will (自然意志)、丁宁 (Ning Ding)、Sharpa。"
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.8915
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "HandsOn Benchmark (Core-50 + Transfer-16)", "entity": "Nature Will (自然意志)", "mechanism": "基于 NVIDIA Isaac Sim 5.1 (PhysX) 与 EEF52 30 Hz 控制接口构建 66 项人类验证任务，按原语、功能理解、富接触与技能组合划分并内嵌分阶段状态机失败诊断。", "metric_or_tradeoff": "8 个多任务 VLA/WAM 最高 Core-50 成功率仅 29.1%（OpenWAM），工具使用仅 2.9%、精密配合 2.2%，且全量打分仅跑 ROKAE AR5-08 + Wuji Hand 1。", "source_url": "https://arxiv.org/abs/2610.26765"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "HandsOn PhysX/Wuji1 & Newton/Wuji2 Trajectory Corpora", "entity": "Nature Will (自然意志)", "mechanism": "在评测同一物理仿真器内采集 18,000 条清洗后人类遥操轨迹（56 小时、3 同步视角、6,053,555 步），并支持视效域随机化与保留约束的指令重渲染，后续追加 10,000 条 Newton + Wuji2 原始 Zarr 轨迹。", "metric_or_tradeoff": "确保状态动作监督可对齐仿真物理，但增加示范量后工具与精密任务仍比抓握搬运低 20–25 个百分点，且无触觉传感器反馈。", "source_url": "https://github.com/TsinghuaC3I/HandsOn"}]
---

<a id="digest-67cb95c703f29423"></a>
# HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation

2026-10-19 · Tsinghua University · Nature Will (arXiv:2610.26765) · 有来源缺口

[本地原件归档](../../../raw/67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2) · 固定材料版本 `digest-material-67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2@1` · [一手原站](https://arxiv.org/abs/2610.26765)

> [!IMPORTANT]
> 用户关注点（TG）：重点核查多灵巧手支持与实验范围：平台宣称支持 5 款机械臂与 6 款灵巧手（含 Wuji Gen-1/Gen-2 与 Sharpa），但仿真打分实验仅跑 ROKAE AR5-08 + Wuji Gen-1，真机部分（Appendix F）仅单平台定性迁移视频、无成功率打分。关联现有主体 Nature Will (自然意志)、丁宁 (Ning Ding)、Sharpa。

## 针对性追查与回应

### 一、业务切口与核心机制

- ==HandsOn 是什么（核心定义）==：HandsOn（arXiv:2610.26765，2026-10-19）是一套面向高自由度五指灵巧手的开源仿真评测基准与人类遥操数据集——将 66 项需要多指精细配合的桌面任务（50 项带示范训练测试 Core-50 + 16 项零示范泛化迁移 Transfer-16）放入统一物理仿真器（NVIDIA Isaac Sim 5.1 / PhysX），配套 18,000 条人类遥操轨迹（56 小时、3 同步视角）与分阶段失败诊断状态机，用于给 VLA、WAM、DP 与 VLM 策略提供统一的可复现打分尺子（解决既有基准偏重二指夹爪、灵巧手模型成绩无法横向比较的缺口）。
- 背景与归属：由清华大学 C3I 实验室（第一作者 Tianwei Luo）、北京自然意志科技有限公司（Nature Will / NatureWill，通讯作者丁宁 `Ning Ding`）、北京邮电大学与北京大学联合发布（联合作者含 `Haozhan Li` 等），开源仓库 [TsinghuaC3I/HandsOn](https://github.com/TsinghuaC3I/HandsOn) 同步标注 NatureWill 与 TsinghuaC3I 标识，主实验硬件（ROKAE AR5-08 + Wuji 20-DoF 手）与自然意志同月发布的 [NW-TR-2026-001](行动的意志｜Natura-1%20物理通用基础模型.md) 真机平台同源。
- Empirical 核心结果与实证边界：
  - 实测能力上限偏低：在统一仿真下评测 10 种主流策略（5 款 VLA、3 款 WAM、单任务 DP、零微调 GPT-6 Astra），最佳多任务模型 OpenWAM 的 Core-50 成功率仅 29.1%（π0.5 为 24.9%、LingBot-VLA 为 19.7%、无微调 GPT-6 仅 5.2%）；未见任务迁移 Transfer-16 各训练策略接近 0%（最高 DM0.5 0.9%，3 项柔性体任务全员 0.0%）；手持工具使用仅 2.9%、精密插装仅 2.2%，65%–83% 超时局停滞在接触建立与释放保位。
  - 多灵巧手与真机实证边界（核查 4.6 节、Appendix F 与仓库 [docs/robot-assets.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md)）：资产目录确已列载多款工业臂与灵巧手（含 Wuji Hand 1、Wuji Hand 2、Sharpa Wave 等），但全文 18,000 条 PhysX 轨迹及全部 Core-50 / Transfer-16 打分实验均仅运行于单一固定配置（ROKAE AR5-08 双臂 + 第一代 20-DoF Wuji Hand + NVIDIA PhysX），其余手型尚未完成控制器适配与评测认证；真机部分（Appendix F）仅为单物理平台少数定性迁移录像，未配对可控基线，亦未报告真机成功率。

1. 平台资产、数采系统与执行解耦架构（HandsOn Data Platform & HandsOn Benchmark）：
   - 仿真底座与动作契约：基于 NVIDIA Isaac Sim 5.1 与 Isaac Lab v2.3.2（PhysX 物理后端）搭建，控制频率 30 Hz，采用原生 52 维状态与末端/关节动作适配器（`EEF52` / `RGB-plus-state`），物理对应配置为 7 自由度 ROKAE AR5-08（额定负载 5 kg、臂展 683 mm）配 20 主动自由度 Wuji Hand 1。
   - 遥操作采集链路（4.1 节）：操作员佩戴 MANUS Prime I 数据手套采集手部关节屈伸，配合腕部 HTC VIVE Trackers 捕捉全局腕部空间位姿，经坐标系配准与时间对齐转化为以手掌为中心的 21 关键点表征并驱动仿真内可行动作生成。
   - 平台宣称规模与任务结构（表 2 / 表 3）：收录约 200 个刚体、铰接与可变形资产，构建 66 项经人类验证（Feasibility Verification）的桌面与双臂任务（源码含 54 个原生任务 ID / 52 个配额组，评测目录排除 `Chinese Chess`）。其中 Core-50 为 50 项带示范训练与测试任务（每任务 46 至 463 条轨迹、中位数 268 条），涵盖 `Align Blocks in Midair`、`Connect Charger and Cable`、`Cover Box`、`Cover Pitcher`、`Fill Cup`、`Fit Device Cover`、`Flip Sponge`、`Hammer Nail`、`Load and Start Microwave`、`Open Latched Door`、`Open Laptop`、`Click Mouse`、`Set Dual Knobs`、`Place Wine Glass`、`Place Ball in Bowl`、`Place Fruit`、`Place Tableware`、`Stir Pot`、`Lift Carton`、`Stack Boxes`、`Spray Shoe`、`Scrub Bottle`、`Open Drawers`、`Trigger Drill`、`Slide Knife Blade`、`Squeeze Scissors`、`Press Soap Pump`、`Water Plant`、`Pour Seasonings`、`Prepare Coffee`、`Sort Nested Cups`、`Unfold Fan`、`Unfold Ruler`、`Set Timer`、`Store Charger`、`Load Cans`、`Pass Block`、`Pass Glue Stick`、`Pass Screwdriver`、`Orient Bottle Upright`、`Orient Cup Upright`、`Orient Pen`、`Scoop Marbles`、`Rotate Propeller`、`Roll Ball Through Gate` 等；Transfer-16 为 16 项零目标示范泛化评测任务，包含 7 项资产/关系迁移 `EVAL-Gen`、6 项技能组合 `EVAL-Comb` 与 3 项柔性体操作 `EVAL-Flex`（如 `Fold Towel Twice`）。
   - 人类示范语料：在评测同一仿真器内直采 18,000 条清洗后轨迹（训练集 15,178 条、验证集 2,822 条），累计 6,053,555 步（约 56 小时有效交互），每条轨迹同步渲染 3 路机位视角（主视角、腕部视角、全局视角，共 54,000 段视频），并叠加视效域随机化（Re-rendering）与保留目标约束的语言指令改写（Prompt Sampling：20% 规范指令 + 80% 训练改写，每目标 32 条训练改写 + 8 条留出测试改写）。

2. 论文后开源动态（GitHub 2026-10-20 至 2026-11-17 迭代核查）：
   - 权重与榜单开放：2026-11-03 于 Hugging Face 公开 8 个多任务模型检查点（`Cyan666/HandsOn-Checkpoints`）；2026-11-17 开放基于冻结 `handson-eval-v1` 协议的 PR 榜单提交通道。
   - 新增 Newton + Wuji Hand 2 原始数据集：2026-11-08 团队在 [docs/newton-wuji2-dataset.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md) 额外释放 10,000 条基于 NVIDIA Newton 后端与 Wuji Hand 2 的原始 Zarr 回放轨迹（按 Core-50 每任务取最短时长前 200 条，共 7,077,577 步、约 65.53 小时），明确标注该批数据尚未渲染为 LeRobot 视频集，且不沿用 PhysX 语料的 `EEF52` 归一化统计或重跑 10 基线评测。

---

### 二、核心数据核查、口径纠偏与合规/工程边界

![HandsOn: A Large-Scale Simulati…：Core-50 SR (%)对比](assets/auto_67cb95c7_bar.svg)

- 场景与利益标注：HandsOn 由 Nature Will（2026 年 1 月成立的纯软件具身大脑创业公司）研发团队与清华大学 C3I 实验室联合发布，通讯作者丁宁同时担任清华大学电子工程系助理教授与 Nature Will 创始人，且平台主实验硬件（ROKAE AR5-08 + Wuji Hand 1）与 Nature Will 同月发布的技术报告 [NW-TR-2026-001](行动的意志｜Natura-1%20物理通用基础模型.md) 真机平台一致；本工作台对照论文 HTML 原文与 GitHub 文档逐项核实以下边界。

1. 多机械臂 / 多灵巧手支持实情核查（宣称目录 vs 实际可跑与已测边界）：
   - ⚠️ 资产目录存在 ≠ 评测器可运行：论文摘要宣称支持「5 款机械臂与 6 款灵巧手」，4.6 节列举机械臂品牌包括 ROKAE、KUKA、UR、ABB 与 FANUC，灵巧手点名第一代 Wuji Hand、第二代 Wuji Hand 与 Sharpa Hand。本工作台核查 GitHub [docs/robot-assets.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md) 确认，仓库实际捆绑 10 个预置描述文件（含 `rokae_ar5` AR5-5_08、`kuka_kr6_r700`、`ur5e`、`abb_irb120`、`fanuc_lrmate200id`、`wuji1` 20-DoF、`wuji2` 20-DoF beta1、`sharpa_wave` 22-DoF、`panda` 夹爪、`allegro` 16-DoF）及 1 个需外部手动导入的天机 `tianji_m6_ccs`（共列 4 款灵巧手描述与 1 款二指夹爪，论文摘要所称「6 款灵巧手」其余具体型号未在正文或资产清单中逐一列出）。
   - ✅ 论文 4.6 节单配置声明原文核实：第 4.6 节明确写明「All experiments reported in this paper use one configuration: the ROKAE AR5-08 arms and first-generation Wuji Hands of Section 4.5, with NVIDIA PhysX as the physics back-end」（全文所有 18,000 条轨迹、每次采集会话及第 5 章全部 Core-50 / Transfer-16 分数均仅基于 ROKAE AR5-08 + Wuji Hand 1 + PhysX），同时提示其余臂、手与物理后端不得直接按本文分数解读。
   - ⚠️ 资产文档明示切换阻断项：`docs/robot-assets.md` 进一步指出，`benchmark_qualified` 标记仅覆盖上述单一论文配置；引入 Sharpa Wave 等其他灵巧手前仍须自行补齐安装变换（mounting transforms）、控制器或重定向（retargeting）、碰撞/接触资格认证、复位与任务成功判定校验，当前 `handson.evaluation` 评测器开箱仅支持 `ROKAE AR5-5_08 + Wuji Hand 1 + PhysX`。
   - ❌ 真机迁移边界（Appendix F）：论文仅提供挂在 GitHub 仓库的单物理平台定性视频（覆盖单手抓放与双臂同步保持两类任务），原文直言「The recordings are not a scored evaluation」，既无受控同预算真机对照实验，亦未披露任何真机成功率数字。

2. 10 种策略基线 Core-50 与 Transfer-16 实测全表（核自论文表 5 与表 6，附 95% Wilson / Bootstrap 区间口径）：

| 模型与类别 | 规划步长 (30 Hz) | Core-50 SR (%) | 达 50% 任务数 | 原语 P / 功能 F / 富接触 CR (%) | @1× P75 耗时达标 | 提前失败 Early / 卡死 Stall (%) | Transfer-16 SR / 有序进度 Prog. (%) | 评测条件与口径备注 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| OpenWAM (WAM) | 16 | 29.1% | 11 | 40.8 / 23.8 / 22.1 | 8.3% | 10.9% / 65% | 0.4% / 12.9% | 70k updates；`Stir Pot` 最高 21% |
| FastWAM (WAM) | 16 | 26.4% | 9 | 42.7 / 20.2 / 15.3 | 10.2% | 13.0% / 72% | 0.0% / 11.8% | 100k updates；1 倍专家时长达标率最高 |
| π0.5 (VLA) | 30 | 24.9% | 10 | 40.4 / 14.6 / 19.7 | 14.6% | 14.1% / 78% | 0.1% / 11.9% | 120k updates；`Open Latched Door` 达 29.1% |
| DM0.5 (DM0 VLA) | 30 | 21.4% | 9 | 37.7 / 10.0 / 16.7 | 10.9% | 13.9% / 80% | 0.9% / 11.2% | 86k updates；Transfer-16 成功率最高仍不足 1% |
| LingBot-VLA (VLA) | 30 | 19.7% | 8 | 26.9 / 14.3 / 17.9 | 12.0% | 12.7% / 83% | 0.0% / 9.3% | 151k updates；卡死率最高 83% |
| HY-Embodied-0.5-VLA (VLA) | 30 | 18.9% | 8 | 27.1 / 13.3 / 16.4 | 11.0% | 14.4% / 81% | 0.0% / 6.9% | 125k updates；`Place Wine Glass` 有效 99 局 |
| Motus (WAM) | 16 | 18.1% | 5 | 30.1 / 11.5 / 12.3 | 5.4% | 15.6% / 70% | 0.1% / 12.4% | 100k updates；Asset/relation 进度 15.8% |
| Spatial Forcing (VLA) | 16 | 12.4% | 3 | 17.9 / 8.5 / 10.9 | 5.6% | 16.5% / 75% | 0.1% / 10.3% | 90k updates；单臂 3.8% 低于双臂 14.5% |
| Diffusion Policy (单任务 DP) | — | 9.7% | 3 | — | — | — | 未运行 | 每任务 30k updates；11 匹配任务 9.9%（对比 22.7%–34.5% 与 9.3%） |
| GPT-6 Astra (`move_eef`) | 1–300 | 5.2% (26/500) | 1 | 7.6 / 1.1 / 7.3 | — | — | 1.9% (3/160) / — | 零基准微调，660 次试验总计 29/660 (4.4%)，12 任务有成功 |

3. ✅ 失败模式、相关性回归与数据缩放一手诊断（5.2 / 5.3 节）：
   - 若按任务逐一挑选最佳检查点，Core-50 理论上限为 35.4%，在 50 项任务中有 47 项至少被某一检查点成功完成过 1 次；但 Transfer-16（50 局/任务，`Stack Boxes` 37 与 `Spray Shoe` 43 因缺失重置全员失败）各训练策略成功率接近 0%，3 项柔性体任务 `EVAL-Flex` 全员 0.0%，仅能靠有序进度（Prog. 6.9%–12.9%）区分部分完成度。
   - 能力断层集中在接触保持与指端精细力学：推拨无抓握均分 51%，铰链/抽屉/拉杆 43%，抓握-搬运-释放 35%；但按钮/旋钮/滑块降至 14%，倒水 13%，手内重抓握 11%；手持工具作用于第三物体在 4,800 次评测中仅成功 137 次（2.9%，锤/勺/三角尺/锅铲合计仅 9/3,200），精密插装/堆叠在 4,800 次中仅成功 107 次（2.2%）。
   - 协变量控制后差距依然显著： across 50 tasks，平均成功率与训练轨迹数的 Spearman 相关系数为 0.27，与专家 P75 时长相关系数为 -0.71（任务组别回归解释方差 R2 = 0.62）；即便精密配合每任务示范中位数（413 条）高于抓握搬运（392 条），控制样本数与时长后工具与精密组仍落后 20–25 个百分点。
   - 阶段状态机定位与数据缩放曲线：阶段诊断暴露三类共性失效——移动鼠标（`Click Mouse`）过早误触点击、双旋钮（`Set Dual Knobs`）未能同时稳住 5 度内、笔记本翻盖（`Open Laptop`）松手移位，超 65%–83% 超时局在 1 倍 P75 后卡死不动。在 Task 24（`Place Ball in Bowl`）按冻结训练帧先验加权的 5 档数据规模消融中，随示范递增成功率依次为 6.99%、22.89%、30.88%、64.67%、82.80%。
   - GPT-6 (`gpt-6-astra`) 接口瓶颈暴露：受 API-cost 与时间预算限制每任务仅测 10 次（Core-50 共 500 次、Transfer-16 共 160 次），API 推理期间仿真暂停；因缺乏学习型抓握原语且只能通过 `move_eef` 直接发 20 维独立指关节目标，总成功率仅 4.4%（12 项任务有成功，95% 区间窄幅披露），暴露出高层 VLM 规划与高维灵巧指关节连续控制之间缺乏底层技能抽象层。

---

### 三、赛道横向对比（仿真灵巧操作基准与实机验证定位）

结合论文表 1 对照基准（DexJoCo、DexVerse、Bench2Dex、LabDex、DexMimicGen `DMG`、SPD，以及 LIBERO、CALVIN、DexArt、RoboDojo、RoboTwin；基线算法覆盖 `ACT`、`BC-RNN`、`DP`、`VLA`、`WAM`）及本工作台已跟踪项目，HandsOn 的方法论坐标与局限清晰可辨：

| 对比维度 | HandsOn (本文 · arXiv:2610.26765) | [Nature Will · Natura-1 (NW-TR-2026-001)](行动的意志｜Natura-1%20物理通用基础模型.md) | [Sharpa · UVTA (arXiv:2609.34182)](触觉灵巧操作杀出一匹黑马：人类触觉数据终于被规模化地用起来了？.md) | DexMimicGen (DMG) / DexVerse / Bench2Dex / SPD (表 1 对照) |
| :--- | :--- | :--- | :--- | :--- |
| 评测载体与物理场 | NVIDIA Isaac Sim 5.1 (PhysX)，纯视觉 RGB + 本体关节状态（无触觉传感器反馈） | 真机评测（ROKAE AR5 + Wuji 20-DoF 手）配 12 维度闭源打分集 | 真机评测（Sharpa Wave 22-DoF 视触觉灵巧手 + 穿戴触觉动捕手套） | 仿真为主（DexJoCo 11 任务、DexVerse 100 任务、Bench2Dex 26 任务、DMG 9 任务、SPD 6 场景） |
| 数据规模与收集机制 | 18,000 条仿真人类遥操（56h，3 视角）；GitHub 追加 10,000 条 Newton/Wuji2 原始轨迹 | 100 万小时第一人称人类视频 + 少量未公开小时数真机后训练 | 人类穿戴式视触觉手套外骨骼直采 + SharpaDex v1.0 (300h) | 人类遥操 1,100–3,180 条（DMG 靠 60 条种子生成 21,000 条；SPD 约 2,000 条） |
| 基线覆盖与量化分数 | 开源统一评测器测 10 方法（DP、5 VLA、3 WAM、GPT-6）；最佳 OpenWAM 仅 29.1% (Core-50) / 0.4% (Transfer-16) | Natura-1 Agentic 自报 59.1%，但同条件灵巧手上 π0.5 与 GPT-6-Astra 无计分，被迫跨夹爪对照 | 5 项单任务独立策略真机回滚加权均分 70%（采用阶段部分计分） | 多测 ACT、BC-RNN、DP、3D DP 或单一 VLA，缺乏大规模多 VLA/WAM 跨家族统一对比 |
| 核心短板与结构缺口 | 多灵巧手仅停留在资产收录层、全量打分锁死 ROKAE+Wuji1；缺视触觉模态；真机无计分 | 闭源权重与基准，手内操作仅 16.7%，长程演示需单任务微调 | 依赖定制外骨骼手套，尚未经多任务统一大模型与跨实验室独立复现 | 缺乏零示范任务迁移套件或真机定性/定量受控对照 |

本工作台推断：HandsOn 最大的产业价值在于打破了「灵巧手 VLA/WAM 演示视频即通用能力」的乐观滤镜——同一套主流开源 VLA/WAM（π0.5、DM0.5、LingBot-VLA、OpenWAM 等）在统一物理仿真基准下，面对纯视觉 20-DoF 灵巧手的工具使用与精密插装几乎全军覆没（2.2%–2.9%），而缺乏触觉与力反馈的仿真环境恰恰放大了接触建立、防误触与释放保位等真实难点；但从资产可信度审视，若要真正把「跨灵巧手通用基准」做实，团队仍须补齐 Sharpa Wave、Wuji Hand 2 等异构灵巧手的控制器适配与公开打分，否则基准结论仍受限于单一硬件形态。

### 观点与可反驳条件

- ==观点==：HandsOn 是目前数据规模（18,000 条人类仿真遥操、56 小时三视角）与基线覆盖面（10 种主流策略含 VLA、WAM、DP 与 GPT-6）最完整的纯仿真灵巧操作基准之一，其 29.1%（Core-50）与 0.4%（Transfer-16）的实测天花板有力证伪了当前开源 VLA/WAM 在高自由度工具操作（2.9%）与精密插装（2.2%）上的泛化成熟度；不过其「支持 5 臂 6 手」当前主要体现为资产与接口目录（`docs/robot-assets.md`），核心评测协议与全部公开分数仍锁定于 ROKAE AR5-08 + Wuji Hand 1 + PhysX 单一配置，且真机缺乏受控定量成功率，跨本体通用性与 Sim-to-Real 闭环增益尚未在本文内完成实证。
- ==推翻条件==：① 若截至 2027 年 6 月 30 日，HandsOn 官方在 GitHub 评测器及公开排行榜上正式合入至少 2 款非 Wuji Hand 1 灵巧手（如 Sharpa Wave `sharpa_wave` 与 Wuji Hand 2 `wuji2`）的控制器适配与碰撞认证，并发布至少 3 个跨手型同任务多策略对比打分表，则「多灵巧手支持现阶段主要停留在资产收录、评测结果受限于单一硬件配置」的判断将被推翻。
- ==推翻条件==：② 若截至 2027 年 9 月 30 日，研究团队或独立第三方实验室按论文 Appendix B.5 提出的数据预算受控协议完成真机评测，证明 HandsOn 仿真预训练配合等预算真机微调在至少 5 项工具使用或精密配合任务上将真机二元成功率提升 25 个百分点以上且达到 50% 以上可用水平，同时公布完整可复现检查点，则「HandsOn 的 Sim-to-Real 定量迁移价值及纯视觉仿真对精密接触任务的真实帮助尚未被证成」的保留判断将被推翻。

---

## 原文摘录与一手信源存证

> It supports five robotic arms, six dexterous hands, and approximately 200 rigid, articulated, and deformable assets in randomized scenes.
> — 原文摘录，文字段落 1；证据 `digest-material-67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2-excerpt-1@2`

> All experiments reported in this paper use one configuration: the ROKAE AR5-08 arms and first-generation Wuji Hands of Section 4.5 , with NVIDIA PhysX as the physics back-end.
> — 原文摘录，文字段落 2；证据 `digest-material-67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2-excerpt-2@2`

> Across diffusion, vision-language-action, world-action, and prompted VLM-based methods, the best trained multi-task policy achieves 29.1% Core-50 success.
> — 原文摘录，文字段落 3；证据 `digest-material-67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2-excerpt-3@2`

> The recordings are not a scored evaluation. They cover a small number of episodes on one physical platform, they are not paired with a controlled simulation-plus-real or real-only training condition under a matched data budget, and no success rate is reported.
> — 原文摘录，文字段落 4；证据 `digest-material-67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2-excerpt-4@1`

一手材料：

- HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation (arXiv:2610.26765v1) · Tsinghua University · Nature Will (自然意志) · [原站](https://arxiv.org/abs/2610.26765) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) / [主体档案：Tsinghua C3I Lab](../entities/labs/Tsinghua%20C3I%20Lab.md) · [本地原件](../../../raw/226097bd9f5c5370fc86b4275289dffb2656648cfc84ea7f2859c869fbb3cf92)
  材料版本 `digest-material-226097bd9f5c5370fc86b4275289dffb2656648cfc84ea7f2859c869fbb3cf92@1`；获取方式 `http_full_text`。
  > General-purpose manipulation requires reliable behavior across embodiments, objects, and task demands. — 原文提取
  > We introduce HandsOn, a composable simulation platform and benchmark for cross-embodiment dexterous manipulation. — 原文提取
- TsinghuaC3I/HandsOn Official Repository README · Tsinghua C3I Lab · Nature Will (自然意志) · [原站](https://github.com/TsinghuaC3I/HandsOn) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) / [主体档案：Tsinghua C3I Lab](../entities/labs/Tsinghua%20C3I%20Lab.md) · [本地原件](../../../raw/6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda)
  材料版本 `digest-material-6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda@1`；获取方式 `http_full_text`。
  > HandsOn is a simulation data platform and benchmark for dexterous manipulation, built on NVIDIA Isaac Sim 5.1 with a ROKAE–Wuji bimanual platform. — 原文提取
  > \> \*\*Dataset releases:\*\* The paper corpus contains \*\*18,000 PhysX/Wuji1 demonstrations\*\*. — 原文提取
- HandsOn Robot Assets and Attribution (docs/robot-assets.md) · Tsinghua C3I Lab · Nature Will (自然意志) · [原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md) · [主体档案：Tsinghua C3I Lab](../entities/labs/Tsinghua%20C3I%20Lab.md) · [本地原件](../../../raw/a0d4c8db268b1343631ef2d9feab3b551ce93b92fca6291bba641e1d116eef07)
  材料版本 `digest-material-a0d4c8db268b1343631ef2d9feab3b551ce93b92fca6291bba641e1d116eef07@1`；获取方式 `http_full_text`。
  > The catalog identifies the arm models used in the paper's overview figure and three paper hand families, plus the existing Panda and Allegro descriptions. Ten models are bundled. — 原文提取
  > \*\*Asset availability and benchmark execution are separate.\*\* The released 66-task evaluator, EEF52 action interface and reported experiments use \*\*ROKAE AR5-5\_08 + Wuji Hand 1 + PhysX\*\*. — 原文提取

归属与范围：已完整抓取并核查 arXiv:2610.26765v1 HTML 全文（142,850 字符）及开源仓库 github.com/TsinghuaC3I/HandsOn（README.md 与 docs/robot-assets.md、docs/newton-wuji2-dataset.md）；精准核实 10 种基线在 Core-50（最佳 OpenWAM 29.1%，GPT-6 move\_eef 5.2%）与 Transfer-16（最高 0.9%，GPT-6 1.9%）的全量成绩，并依据论文 4.6 节、Appendix F 与 robot-assets.md 界定多机械臂/多灵巧手「资产收录 vs 单一配置评测」及真机定性无计分边界，关联 Nature Will (自然意志)、丁宁 (Ning Ding)、Sharpa 与清华大学实体网络。

来源缺口：

- `not_disclosed`：论文摘要宣称支持 6 款灵巧手，但正文 4.6 节仅点名第一代 Wuji Hand、第二代 Wuji Hand 与 Sharpa Hand（共 3 款），仓库 docs/robot-assets.md 仅列出 Wuji Hand 1、Wuji Hand 2 beta1、Sharpa Wave、Wonik Allegro V3（4 款灵巧手）及 Franka Panda 夹爪，其余手型尚未在公开文档中完整列明或启用评测适配。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md)
- `not_disclosed`：多机械臂与多灵巧手（含 Wuji Hand 2 与 Sharpa Wave）尚未在已发布的 handson.evaluation 评测器中跑通完整碰撞、控制器与成功率打分；论文全量 18,000 条语料与 10 基线评测均锁死 ROKAE AR5-08 + Wuji Hand 1 + PhysX，2026-11-08 追加的 10,000 条 Newton + Wuji Hand 2 原始轨迹亦未附带策略对比分数。 [线索](https://arxiv.org/html/2610.26765v1)
- `not_disclosed`：真机迁移部分（Appendix F）仅公开单物理平台的少数定性录像，缺少真机成功率量化表格及论文 Appendix B.5 所建议的同数据预算（sim-plus-real vs real-only）受控对照实验结果。 [线索](https://arxiv.org/html/2610.26765v1)
- `unverified_claim`：实体关系入库跳过 (Nature Will (自然意志) --produces--\> HandsOn)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (丁宁 (Ning Ding) --produces--\> HandsOn)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (HandsOn --uses\_artifact--\> Wuji Hand 1)：谓词 'uses\_artifact' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-67cb95c703f29423) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
