---
title: "HandsOn: GPT-6.2 Astra Zero-Shot Benchmark Results and Leaderboard Update"
type: blog_digest
sector: "具身智能"
source: "TsinghuaC3I/HandsOn · GitHub"
published_at: "2026-11-28"
raw_sha256: "dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a"
material_version: "digest-material-dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a@1"
origin_url: "https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md"
trigger_source: "GitHub (TsinghuaC3I/HandsOn)"
trigger_url: "https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.7484
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "HandsOn Unified Leaderboard (handson-eval-v1)", "entity": "GitHub (TsinghuaC3I/HandsOn)", "mechanism": "为大模型提供三视角 RGB、实测关节状态与静态指导，通过 move_eef 接口下发掌心位姿与最多 40 路指关节目标，在 30 Hz 原生执行器等待 API 期间暂停物理仿真并强制 100 次调用封顶。", "metric_or_tradeoff": "GPT-6.2 Astra 零样本 All 66 升至 7.73%（51/660，280 次因预算耗尽中止），Transfer-16 达 3.13% 超越全员监督模型（0.0%–0.9%），但 Core-50 仍以 9.20% 远低于 OpenWAM 29.1%。", "source_url": "https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md"}]
---

<a id="digest-dd686779c6e5d0fb"></a>
# HandsOn: GPT-6.2 Astra Zero-Shot Benchmark Results and Leaderboard Update

2026-11-28 · TsinghuaC3I/HandsOn · GitHub · 有来源缺口

[本地原件归档](../../../raw/dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a) · 固定材料版本 `digest-material-dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a@1` · [一手原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇解析清华大学 C3I 实验室与自然意志在 [TsinghuaC3I/HandsOn](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md) 公布的 `gpt-6.2-astra` 零样本灵巧操作全量评测及 `1ba76dd` 榜单更新——在不微调与零示范下，通过 `move_eef` 直接输出双掌位姿与最多 40 路指关节目标，测量通用多模态推理在 20-DoF 五指物理操作中的上限与调用预算约束。
- 背景与归属（口径与利益相关方披露）：数据由 HandsOn 基准团队（清华大学 C3I 与 Nature Will）于 2026-11-28 发布并在 11-30（commit `1ba76dd`）升级榜单审计规则，属「HandsOn team」官方实测（团队自研闭源 Natura-1 与 OpenAI API 及开源 VLA/WAM 形成直接路线对照）。
- 核心实证与边界：在 66 任务各 10 次固定试验、100 次调用封顶（`medium` 推理）下，GPT-6.2 Astra 录得 Core-50 9.20%（46/500，211 次触上限）、Transfer-16 3.13%（5/160，69 次触上限）、All 66 7.73%（51/660，280 次触上限，660 局与 1,980 段视频通过审计）。边界在于等 API 时仿真暂停、全量仅跑 `ROKAE AR5-08 + Wuji Hand 1 + PhysX`，且未披露 token 用量与美元开销。

### 核心机制与关键数据

1. `gpt-6.2-astra` 零样本控制协议与逐任务成功剖面（核自 `results/gpt62-astra-call100.json`）：
   - 观测与动作接口：模型每步接收三路 RGB 图像、实测机器人状态、任务指令、静态操作指导与执行反馈；控制器保留压缩反馈历史及最近 2 轮图像输入。`move_eef` 接口要求直接规划掌心空间位姿及最多 40 个独立手指关节目标，经 30 Hz 原生执行器执行，单局严格封顶 100 次模型调用（计费不确定的中断请求及同一局重放均消耗该局调用额度，触顶即判失败）。
   - 任务级分布高度偏态（本工作台核查 JSON 明细）：66 项任务中仅 18 项取得至少 1 次成功（Core-50 占 15 项、Transfer-16 占 3 项），其余 48 项全员 0/10。Core-50 最高分集中在单步开合或简单摆放：`Open Drawers`（7/10）、`Open Micropipette Box`（5/10）、`Pour Seasonings`（5/10）、`Lift Carton`（4/10，1 次触上限）、`Orient Cup Upright`（4/10）、`Place Cup on Plate`（4/10）与 `Rotate Propeller`（4/10，3 次触上限）；而 `Unfold Ruler`（1/10，7 次触上限）与 `Set Dual Knobs`（2/10，4 次触上限）大量耗尽 100 次额度。Transfer-16 成功集中在 `Orient Bottle Upright`（3/10）、`Open Trash Bin`（1/10）与组合任务 `Open Laptop and Click Mouse`（1/10，2 次触上限）。
2. 榜单口径审计与 `1ba76dd` 提交（2026-11-30）协议变化：
   - 同榜三大通用大模型口径拆解（核自 `docs/leaderboard.md` 与 `docs/fable52-results.md`）：GPT-6.2 Astra（7.73%）以清晰优势超越早先测得的 `GPT-6`（5.2% / 1.9% / 4.4%，29/660，保留了早期混合上下文与预算配置）及 `Fable 5.2`（5.2% / 1.9% / 4.4%，29/660）。值得注意的是，`Fable 5.2` 原实验上限高达 500 次调用，榜单显示的 4.4% 系事后按第 100 次响应截断计算（如 `Lift Carton` trial 009 在第 179 次才成功故被截断计为失败，且快照时 656/660 完成审计、4 条运行超 100 步的轨迹仍在跑），因此三者之间属于各声明协议下的公布结果，虽在同一榜单展示，仍不能当作完全同条件的控制变量对照。
   - 提交 `1ba76dd` 工程治理：统一取消隐藏测试种子、`verify` 命令与 `verifications.json`，公开种子流改为「仅当原生 reset 在记录初始原点前抛出 `RecordingOriginStabilityError` 时跳过该候选并补测下一候选（最多两倍候选数）」，外部提交通道 `handson-eval-v1` 统一标记为 Self-reported 并强制提交公开报告、代码、权重与产物校验和；同时修正 `T10`（`Lift Carton`）首帧检查对预抓取抬腕保护的误杀（Issue #13）。
3. 跨库联动：与 HandsOn Newton/Wuji2 演进及 SemiAnalysis GDPx 的双重印证（本工作台核查）：
   - 对照库内 [HandsOn 主基准](HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md) 与 [Newton + Wuji Hand 2 数据集](HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)：即便后续补充了 10,000 条 Newton/Wuji2 轨迹，官方 Newton 评测器目前仍仅接入 2 项任务且沿用 Wuji1 外观，导致本次 GPT-6.2 Astra 与全榜单 12 个条目依然全部锁死在单一 `ROKAE AR5-08 + Wuji Hand 1 + PhysX` 物理环境内，跨手型与跨引擎可迁移性尚待打通。
   - 联动跨赛道 [SemiAnalysis GDPx](../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/blogs/GDPx_%20Measuring%20Frontier%20Model%20Capabilities%20Across%20the%20Most%20Valuable%20Domains.md) 实测：在 GDPx v1.0 涵盖 11 域 206 项长达 8 小时的原生底座任务中，`GPT-6 Astra`（使用 Codex）录得 9.6% pass@1（单任务成本高达 \$53.99）、`Fable 5.1` 录得 8.5%（\$67.16）。两者交叉印证出一个共性规律：当模型脱离短链问答进入多步状态保持（GDPx 9.6% vs HandsOn 4.4%–7.73%）时，缺乏领域执行原语仅靠通用推理循环极易在 10% 以下失速；但耐人寻味的是，在零目标示范的 Transfer-16 上，GPT-6.2 Astra 的 3.13% 反超了全部 8 个在 Core-50 上微调过的 VLA/WAM（OpenWAM 0.4%、DM0.5 0.9%、其余 0.0%），说明通用多模态语义分解能力在未见任务构造上仍有不可替代价值。

### 横向对比

| 模型 / 评测基线 | 训练与控制接口口径 | Core-50 SR | Transfer-16 SR | All 66 总分 / 关键边界 |
| :--- | :--- | ---: | ---: | :--- |
| OpenWAM (WAM 榜首) | 18k 轨迹微调，30 Hz 闭环 16 步规划 | 29.1% | 0.4% | 22.1% / 分布内最强，未见任务骤降至 0.4% |
| FastWAM (WAM) | 18k 轨迹微调，100k updates | 26.4% | 0.0% | 20.0% / 1x 时长达标率高，未见任务 0.0% |
| π0.5 (VLA 代表) | 18k 轨迹微调，30 Hz 闭环 30 步规划 | 24.9% | 0.1% | 18.9% / 分布内 10 任务超 50%，泛化近零 |
| DM0.5 (VLA) | 18k 轨迹微调，86k updates | 21.4% | 0.9% | 16.4% / 监督模型中 Transfer-16 最高仍 <1% |
| LingBot-VLA / HY-Embodied / Motus / Spatial Forcing | 18k 轨迹微调（90k–151k updates） | 19.7% / 18.9% / 18.1% / 12.4% | 0.0% / 0.0% / 0.1% / 0.1% | 14.9% / 14.3% / 13.7% / 9.4%（单任务 DP 仅 Core-50 9.7%） |
| GPT-6.2 Astra (`move_eef` · 本文) | 零样本，medium 推理，100 次调用封顶 | 9.20% (46/500) | 3.13% (5/160) | 7.73% (51/660) / 280 次预算耗尽；Transfer 居榜首 |
| GPT-6 (`move_eef` 早期基准) | 零样本，早期混合历史上下文与调用预算 | 5.2% (26/500) | 1.9% (3/160) | 4.4% (29/660) / 同组 Fable 5.2 截断亦为 4.4% |

注：OpenWAM、π0.5、DM0.5 与 GPT-6/Fable 5.2 口径摘自 [docs/leaderboard.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/leaderboard.md)，GPT-6.2 Astra 摘自 [docs/gpt62-astra-results.md](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md) 及 `results/gpt62-astra-call100.json`。

### 核心观点

- ==观点==：本工作台核查认为，GPT-6.2 Astra 将零样本直接指关节控制从 GPT-6 的 4.4% 推高至 7.73%（Transfer-16 由 1.9% 升至 3.13%，全榜第一），同时暴露出「高层多模态推理模型直接吐 40 维连续指关节坐标」的结构性低效——42.4%（280/660）的失败直接死于 100 次 API 调用预算耗尽；与 SemiAnalysis GDPx 中 GPT-6 Astra 仅 9.6% pass@1（\$53.99/次）交叉对齐，证明通用推理模型必须下沉为「高阶任务分解与像素/子目标规划器（System 2）」，把高频接触稳定与抓取原语（System 1）让渡给底层物理策略或可验证技能库，才能打通长程灵巧操作。

---

## 原文摘录与一手信源存证

> HandsOn evaluated gpt-6.2-astra at medium reasoning effort without benchmark demonstrations or finetuning. Each of the 66 tasks has ten fixed trials.
> — 原文摘录，文字段落 1；证据 `digest-material-dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a-excerpt-1@2`

> The model receives three RGB views, measured robot state, the task instruction, static task guidance, and execution feedback. The controller retains compact feedback and the latest two image turns. The move\_eef function specifies palm poses and up to 40 finger-joint targets. The native executor runs at 30 Hz and pauses simulation while awaiting the API.
> — 原文摘录，文字段落 2；证据 `digest-material-dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a-excerpt-2@2`

> Every trial has a 100-call budget. The controller retains the budget charge for an interrupted request with uncertain billing and charges its replay to the same trial. Budget stops count as unsuccessful. Open Latched Door uses the declared instruction/source waiver. Lift Carton uses native support, lift, and hold checks and records the force magnitude without applying the 12 N threshold.
> — 原文摘录，文字段落 3；证据 `digest-material-dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a-excerpt-3@2`

一手材料：

- HandsOn: GPT-6.2 Astra Zero-Shot Benchmark Results and Leaderboard Update · GitHub (TsinghuaC3I/HandsOn) · [原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md) · [主体档案：TsinghuaC3I](../entities/labs/TsinghuaC3I.md) · [本地原件](../../../raw/dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a)
  材料版本 `digest-material-dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a@1`；获取方式 `tg_approved_full_text`。
  > HandsOn evaluated gpt-6.2-astra at medium reasoning effort without benchmark demonstrations or finetuning. Each of the 66 tasks has ten fixed trials. — 原文提取
  > The model receives three RGB views, measured robot state, the task instruction, static task guidance, and execution feedback. The controller retains compact feedback and the latest two image turns. The move\_eef function specifies palm poses and up to 40 finger-joint targets. The native executor runs at 30 Hz and pauses simulation while awaiting the API. — 原文提取
- HandsOn Unified Leaderboard & Commit 1ba76dd Protocol · GitHub (TsinghuaC3I/HandsOn) · [原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/leaderboard.md) · [主体档案：TsinghuaC3I](../entities/labs/TsinghuaC3I.md) · [本地原件](../../../raw/d234f96e96d3a7fe6c352761b3a9d77c14e75a87bf79ab2b647c47b9f34365cf)
  材料版本 `digest-material-d234f96e96d3a7fe6c352761b3a9d77c14e75a87bf79ab2b647c47b9f34365cf@1`；获取方式 `notebooklm_indexed_text`。
  > The single leaderboard reports native task success on Core-50, Transfer-16 and all 66 tasks. Overall is the task-macro mean across the full catalog: \`(50 x Core + 16 x Transfer) / 66\`. — 原文提取
  > The eight trained-model Overall entries are \*\*derived from the manuscript's suite rates rounded to one decimal place\*\*; they are not an additional 66-task evaluation. — 原文提取

归属与范围：直抓 TsinghuaC3I/HandsOn 仓库 docs/gpt62-astra-results.md、docs/leaderboard.md、docs/fable52-results.md、docs/gpt6-results.md、results/gpt62-astra-call100.json 与 2026-11-30 commit 1ba76dd 原文：核实 gpt-6.2-astra 在 100 次调用预算下 Core-50 46/500 (9.20%)、Transfer-16 5/160 (3.13%)、All 66 51/660 (7.73%，280 次预算耗尽，仅 18/66 任务有成功)；并与库内 HandsOn (Newton/Wuji2) 及 SemiAnalysis GDPx (GPT-6 Astra 9.6% pass@1 / \$53.99) 交叉对比。

来源缺口：

- `not_disclosed`：GPT-6.2 Astra 的 660 次零样本评测未公布总计消耗的 API token 数、单次试验平均美元开销及 API 响应等待期间的墙钟耗时（wall-clock time），亦未披露与高推理档位（high reasoning effort）或更大调用预算（如 500 次上限）的消融对照。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md)
- `pending_verification`：HandsOn 官方榜单与 GPT-6.2 Astra 全量打分仍仅运行在 ROKAE AR5-08 + Wuji Hand 1 + PhysX 单一配置上（Newton 后端仅支持 t09 与 t26 两项任务且沿用 Wuji1 外观），GPT-6.2 Astra 亦尚未经过任何外部团队的独立硬件或非对称手型复测。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/leaderboard.md)

[返回赛道总览](../赛道总览.md#digest-dd686779c6e5d0fb) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
