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

## 观点

- 观点：66 任务各 10 次试验、100 次调用封顶（`medium` 推理）下，GPT-6.2 Astra 录得 Core-50 9.20%（46/500）、Transfer-16 3.13%（5/160）、All 66 7.73%（51/660，280 次触上限，660 局与 1,980 视频审完）。边界在于等 API 时仿真暂停、仅跑单硬件与 `PhysX`，未披露费用。
- 定义：清华 C3I 与 Nature Will 在 TsinghuaC3I/HandsOn 发布的 `gpt-6.2-astra` 零样本灵巧操作评测及 `1ba76dd` 榜单更新。
- 背景与归属：HandsOn 团队 2026-11-28 发布并于 11-30 升级规则，自研 Natura-1 与 OpenAI API 及开源 VLA/WAM 直接对照。

## 评测协议与任务级成功剖面

据 `results/gpt62-astra-call100.json`，观测含三路 RGB、本体状态、指令、静态指导与执行反馈（留压缩历史与近 2 轮图像）。控制经 `move_eef`（末端位姿接口，输出双掌位姿与最多 40 路指关节目标）在 `PhysX`（物理仿真引擎）以 30 Hz 运行，单局封顶 100 次调用（中断与重放计入额度）。等 API 时仿真暂停且未公布 token 与美元开销，成绩剥离了推理延迟与成本约束。

66 任务仅 18 项至少成功 1 次（Core-50 15 项、Transfer-16 3 项），48 项 0/10。Core-50 共 211 次触上限，居前项为 `Open Drawers`（7/10）、`Open Micropipette Box`（5/10）、`Pour Seasonings`（5/10）、`Lift Carton`（4/10，1 次触上限）、`Orient Cup Upright`（4/10）、`Place Cup on Plate`（4/10）、`Rotate Propeller`（4/10，3 次触上限）；`Unfold Ruler`（1/10，7 次触上限）与 `Set Dual Knobs`（2/10，4 次触上限）频耗额度。Transfer-16 共 69 次触上限，破零项为 `Orient Bottle Upright`（3/10）、`Open Trash Bin`（1/10）及 `Open Laptop and Click Mouse`（1/10，2 次触上限）。

## 榜单口径审计与 `1ba76dd` 协议变化

GPT-6.2 Astra（7.73%）高于 `GPT-6`（5.2%/1.9%/4.4%，29/660，早期混合配置）及 `Fable 5.2`（5.2%/1.9%/4.4%，29/660），但三者非同口径：`Fable 5.2` 原上限 500 次按第 100 次事后截断（如 `Lift Carton` trial 009 第 179 次成功计负），快照仅审完 656/660 局、4 条仍在跑。

`1ba76dd` 修订四项：取消隐藏种子、`verify` 与 `verifications.json`；公开种子仅在原生 reset 抛 `RecordingOriginStabilityError`（初始位姿稳定性异常）时跳过补测（最多 2x 候选）；外部 `handson-eval-v1` 提交标 Self-reported（自报口径）并强交报告、代码、权重与校验和；修复 `T10`（`Lift Carton`）首帧误杀（Issue #13）。

## 全榜单横向对照与 `GDPx` 交叉印证

Newton 与 `Wuji Hand 2` 虽补 10,000 条轨迹，官方 Newton 评测器仍仅 2 任务且沿用 Wuji1 外观，全榜 12 条目锁死在 `ROKAE AR5-08 + Wuji Hand 1 + PhysX`。联动 SemiAnalysis `GDPx` v1.0（11 域 206 项 8 小时任务基准），`GPT-6 Astra` 9.6% pass@1（单次通过率，\$53.99/任务）、`Fable 5.1` 8.5%（\$67.16），印证无领域原语时通用推理易在 10% 下失速；但 Transfer-16 上 GPT-6.2 Astra（3.13%）反超全部 8 个微调 VLA（视觉语言动作模型）与 WAM（世界动作模型）。

| 模型 / 基线 | 口径 | Core-50 SR | Transfer-16 SR | All 66 / 边界 |
| --- | --- | ---: | ---: | --- |
| OpenWAM | 18k 轨迹微调，30 Hz 16 步 | 29.1% | 0.4% | 22.1% / 未见骤降 |
| FastWAM | 18k 轨迹微调，100k updates | 26.4% | 0.0% | 20.0% / 未见 0.0% |
| π0.5 | 18k 轨迹微调，30 Hz 30 步 | 24.9% | 0.1% | 18.9% / 泛化近零 |
| DM0.5 | 18k 轨迹微调，86k updates | 21.4% | 0.9% | 16.4% / 监督泛化最高 <1% |
| LingBot-VLA / HY-Embodied / Motus / Spatial Forcing | 18k 微调（90k–151k） | 19.7%/18.9%/18.1%/12.4% | 0.0%/0.0%/0.1%/0.1% | 14.9%/14.3%/13.7%/9.4% |
| GPT-6.2 Astra (`move_eef`) | 零样本 medium，100 次封顶 | 9.20% (46/500) | 3.13% (5/160) | 7.73% (51/660) / 280 耗尽 |
| GPT-6 / Fable 5.2 | 零样本（早期/事后截断） | 5.2% (26/500) | 1.9% (3/160) | 4.4% (29/660) |

## 交叉核查与口径边界

本工作台核查：GPT-6.2 Astra 660 局与 1,980 视频已在 `results/gpt62-astra-call100.json` 审完，但与 `GPT-6` 早期配置、`Fable 5.2` 事后截断及 4 局未完结快照属异口径；全榜 12 项仅跑单硬件与 `PhysX`，缺延迟与费用明细。

本工作台推断：纯通用推理在已知任务落后 18k 微调基线，但 Transfer-16 反超印证高层泛化优势，结合低层灵巧原语更具潜力。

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
