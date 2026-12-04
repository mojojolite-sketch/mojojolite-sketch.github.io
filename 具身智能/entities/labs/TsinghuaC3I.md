# TsinghuaC3I

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：联合自然意志维护 HandsOn 基准仓库与统一榜单流水线
- 关联账号与官方入口：
  - GitHub（TsinghuaC3I）：[账号主页](https://github.com/TsinghuaC3I) · 登记对象 `digest-publisher-4ab7e58adcadc234bba8dbd1` — 联合自然意志维护 HandsOn 基准仓库与统一榜单流水线

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [HandsOn: GPT-6.2 Astra Zero-Shot Benchmark Results and Leaderboard Update](../../blogs/HandsOn_%20GPT-6.2%20Astra%20Zero-Shot%20Benchmark%20Results%20and%20Leaderboard%20Update.md)

2026-11-28 · 来源：TsinghuaC3I/HandsOn · GitHub · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/HandsOn_%20GPT-6.2%20Astra%20Zero-Shot%20Benchmark%20Results%20and%20Leaderboard%20Update.md) · [微信原件](../../../../raw/dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a) · 固定版本 `digest-material-dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a@1`

> HandsOn evaluated gpt-6.2-astra at medium reasoning effort without benchmark demonstrations or finetuning. Each of the 66 tasks has ten fixed trials.

> The model receives three RGB views, measured robot state, the task instruction, static task guidance, and execution feedback. The controller retains compact feedback and the latest two image turns. The move\_eef function specifies palm poses and up to 40 finger-joint targets. The native executor runs at 30 Hz and pauses simulation while awaiting the API.

关联一手材料：

- HandsOn: GPT-6.2 Astra Zero-Shot Benchmark Results and Leaderboard Update（GitHub (TsinghuaC3I/HandsOn)）· [原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md) · [本地原件](../../../../raw/dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a) · 版本 `digest-material-dd686779c6e5d0fb7501c14cf68ee98e12dccb439c138679fd2ed54b54eb3f2a@1`
  > HandsOn evaluated gpt-6.2-astra at medium reasoning effort without benchmark demonstrations or finetuning. Each of the 66 tasks has ten fixed trials. — 原文提取
- HandsOn Unified Leaderboard & Commit 1ba76dd Protocol（GitHub (TsinghuaC3I/HandsOn)）· [原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/leaderboard.md) · [本地原件](../../../../raw/d234f96e96d3a7fe6c352761b3a9d77c14e75a87bf79ab2b647c47b9f34365cf) · 版本 `digest-material-d234f96e96d3a7fe6c352761b3a9d77c14e75a87bf79ab2b647c47b9f34365cf@1`
  > The single leaderboard reports native task success on Core-50, Transfer-16 and all 66 tasks. Overall is the task-macro mean across the full catalog: (50 x Core + 16 x Transfer) / 66. — 原文提取

### [HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)

2026-11-08 · 来源：Tsinghua C3I Lab · Nature Will (GitHub) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md) · [微信原件](../../../../raw/7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e) · 固定版本 `digest-material-7efd15b6d3d0c65845a41126aaa43647b3276a36821f6b2cd7a19b01ec49ac9e@1`

> layout. This release does not claim 30,000 completed training videos.

> then lexicographically by the original episode ID, and retain the first 200.

关联一手材料：

- HandsOn: Newton + Wuji Hand 2 Trajectories Documentation（Tsinghua C3I Lab · Nature Will (自然意志)）· [原站](https://raw.githubusercontent.com/TsinghuaC3I/HandsOn/main/docs/newton-wuji2-dataset.md) · [本地原件](../../../../raw/3d27978475c4ffb34d24758e5730460bf42d610c7f121708f77c0bc6590ddfff) · 版本 `digest-material-3d27978475c4ffb34d24758e5730460bf42d610c7f121708f77c0bc6590ddfff@1`
  > This release contains 10,000 complete raw trajectories: 200 from each of the 50 Core tasks, selected from 11,678 recordings. — 原文提取
- TsinghuaC3I/HandsOn Official Repository README（Tsinghua C3I Lab · Nature Will (自然意志)）· [原站](https://raw.githubusercontent.com/TsinghuaC3I/HandsOn/main/README.md) · [本地原件](../../../../raw/6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda) · 版本 `digest-material-6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda@2`
  > HandsOn is a simulation data platform and benchmark for dexterous manipulation, built on NVIDIA Isaac Sim 5.1 with a ROKAE–Wuji bimanual platform. — 原文提取
- HandsOn-Datasets newton\_wuji2/ Dataset Card（Tsinghua C3I Lab · Nature Will (自然意志)）· [原站](https://huggingface.co/datasets/Cyan666/HandsOn-Datasets/raw/main/newton_wuji2/README.md) · [本地原件](../../../../raw/3c3e50a561935c25bb85423dd6305485fa1ac7e0267000dc95d987b56fecf53b) · 版本 `digest-material-3c3e50a561935c25bb85423dd6305485fa1ac7e0267000dc95d987b56fecf53b@1`
  > 10,000 complete raw trajectories across 50 Core tasks, 200 per task. Within each task, recordings are sorted by duration ascending, with original episode ID as the deterministic tie-breaker; the shortest 200 are retained. — 原文提取
- HandsOn Newton Physics Backend Evaluation Documentation（Tsinghua C3I Lab · Nature Will (自然意志)）· [原站](https://raw.githubusercontent.com/TsinghuaC3I/HandsOn/main/docs/newton-evaluation.md) · [本地原件](../../../../raw/292297209c7d44ee8a459ae21d235c56bb12cdfe49f79afa76612b3d76e35d8a) · 版本 `digest-material-292297209c7d44ee8a459ae21d235c56bb12cdfe49f79afa76612b3d76e35d8a@1`
  > The unified evaluator accepts --physics-backend newton for t09\_insert\_peg and t26\_place\_fruit\_in\_bucket. — 原文提取

### [HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)

2026-10-19 · 来源：Tsinghua University · Nature Will (arXiv:2610.26765) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md) · [微信原件](../../../../raw/67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2) · 固定版本 `digest-material-67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2@1`

> It supports five robotic arms, six dexterous hands, and approximately 200 rigid, articulated, and deformable assets in randomized scenes.

> All experiments reported in this paper use one configuration: the ROKAE AR5-08 arms and first-generation Wuji Hands of Section 4.5 , with NVIDIA PhysX as the physics back-end.

关联一手材料：

- HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation (arXiv:2610.26765v1)（Tsinghua University · Nature Will (自然意志)）· [原站](https://arxiv.org/abs/2610.26765) · [本地原件](../../../../raw/226097bd9f5c5370fc86b4275289dffb2656648cfc84ea7f2859c869fbb3cf92) · 版本 `digest-material-226097bd9f5c5370fc86b4275289dffb2656648cfc84ea7f2859c869fbb3cf92@1`
  > General-purpose manipulation requires reliable behavior across embodiments, objects, and task demands. — 原文提取
- TsinghuaC3I/HandsOn Official Repository README（Tsinghua C3I Lab · Nature Will (自然意志)）· [原站](https://raw.githubusercontent.com/TsinghuaC3I/HandsOn/main/README.md) · [本地原件](../../../../raw/6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda) · 版本 `digest-material-6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda@2`
  > HandsOn is a simulation data platform and benchmark for dexterous manipulation, built on NVIDIA Isaac Sim 5.1 with a ROKAE–Wuji bimanual platform. — 原文提取
- HandsOn Robot Assets and Attribution (docs/robot-assets.md)（Tsinghua C3I Lab · Nature Will (自然意志)）· [原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md) · [本地原件](../../../../raw/a0d4c8db268b1343631ef2d9feab3b551ce93b92fca6291bba641e1d116eef07) · 版本 `digest-material-a0d4c8db268b1343631ef2d9feab3b551ce93b92fca6291bba641e1d116eef07@1`
  > The catalog identifies the arm models used in the paper's overview figure and three paper hand families, plus the existing Panda and Allegro descriptions. Ten models are bundled. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《HandsOn: A Large-Scale Simulation Benc…》

- 重点核查多灵巧手支持与实验范围：平台宣称支持 5 款机械臂与 6 款灵巧手（含 Wuji Gen-1/Gen-2 与 Sharpa），但仿真打分实验仅跑 ROKAE AR5-08 + Wuji Gen-1，真机部分（Appendix F）仅单平台定性迁移视频、无成功率打分。关联现有主体 Nature Will (自然意志)、丁宁 (Ning Ding)、Sharpa。

关联文章：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)

> 追查结论摘要：HandsOn 是什么（核心定义）：HandsOn（arXiv:2610.26765，2026-10-19）是一套面向高自由度五指灵巧手的开源仿真评测基准与人类遥操数据集——将 66 项需要多指精细配合的桌面任务（50 项带示范训练测试 Core-50 + 16 项零示范泛化迁移 Transfer-16）放入统一物理仿真器（NVIDIA Isaac Sim 5.1 / PhysX），配套 18,000 条人类遥操轨迹（56 小时、3 同步视角）与分阶段失败诊断状态机，用于给 …

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：GPT-6.2 Astra 的 660 次零样本评测未公布总计消耗的 API token 数、单次试验平均美元开销及 API 响应等待期间的墙钟耗时（wall-clock time），亦未披露与高推理档位（high reasoning effort）或更大调用预算（如 500 次上限）的消融对照。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/gpt62-astra-results.md)（关联：[《HandsOn: GPT-6.2 Astra Zero-Shot Benchmark Results and Leaderboard Update》](../../blogs/HandsOn_%20GPT-6.2%20Astra%20Zero-Shot%20Benchmark%20Results%20and%20Leaderboard%20Update.md)）
- `pending_verification`：HandsOn 官方榜单与 GPT-6.2 Astra 全量打分仍仅运行在 ROKAE AR5-08 + Wuji Hand 1 + PhysX 单一配置上（Newton 后端仅支持 t09 与 t26 两项任务且沿用 Wuji1 外观），GPT-6.2 Astra 亦尚未经过任何外部团队的独立硬件或非对称手型复测。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/leaderboard.md)（关联：[《HandsOn: GPT-6.2 Astra Zero-Shot Benchmark Results and Leaderboard Update》](../../blogs/HandsOn_%20GPT-6.2%20Astra%20Zero-Shot%20Benchmark%20Results%20and%20Leaderboard%20Update.md)）
- `not_disclosed`：本次释放的 10,000 条 Newton + Wuji Hand 2 原始轨迹未附带 train/validation 划分、未预先渲染 30,000 段 RGB 训练视频，也未在 10 种基线策略上跑出 Newton/Wuji2 的闭环基准成功率对比分数。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-wuji2-dataset.md)（关联：[《HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release》](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)）
- `not_disclosed`：HandsOn 评测器当前的 Newton 集成分支（docs/newton-evaluation.md）仅支持 t09\_insert\_peg 与 t26\_place\_fruit\_in\_bucket 两项任务且仍使用 Wuji1 外观，2026-10-15 在 RTX 5090 上的 90 步 DP 集成测试两项均未达成原生成功，Wuji Hand 2 + Newton 在 Core-50 全量任务上的控制器适配与闭环成功率尚待补齐。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/newton-evaluation.md)（关联：[《HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release》](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)）
- `not_disclosed`：论文摘要宣称支持 6 款灵巧手，但正文 4.6 节仅点名第一代 Wuji Hand、第二代 Wuji Hand 与 Sharpa Hand（共 3 款），仓库 docs/robot-assets.md 仅列出 Wuji Hand 1、Wuji Hand 2 beta1、Sharpa Wave、Wonik Allegro V3（4 款灵巧手）及 Franka Panda 夹爪，其余手型尚未在公开文档中完整列明或启用评测适配。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md)（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `not_disclosed`：多机械臂与多灵巧手（含 Wuji Hand 2 与 Sharpa Wave）尚未在已发布的 handson.evaluation 评测器中跑通完整碰撞、控制器与成功率打分；论文全量 18,000 条语料与 10 基线评测均锁死 ROKAE AR5-08 + Wuji Hand 1 + PhysX，2026-11-08 追加的 10,000 条 Newton + Wuji Hand 2 原始轨迹亦未附带策略对比分数。 [线索](https://arxiv.org/html/2610.26765v1)（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `not_disclosed`：真机迁移部分（Appendix F）仅公开单物理平台的少数定性录像，缺少真机成功率量化表格及论文 Appendix B.5 所建议的同数据预算（sim-plus-real vs real-only）受控对照实验结果。 [线索](https://arxiv.org/html/2610.26765v1)（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `unverified_claim`：实体关系入库跳过 (Nature Will (自然意志) --produces--\> HandsOn)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `unverified_claim`：实体关系入库跳过 (丁宁 (Ning Ding) --produces--\> HandsOn)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `unverified_claim`：实体关系入库跳过 (HandsOn --uses\_artifact--\> Wuji Hand 1)：谓词 'uses\_artifact' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）

- [《HandsOn: GPT-6.2 Astra Zero-Shot Benchmark Results and Leaderboard Update》](../../blogs/HandsOn_%20GPT-6.2%20Astra%20Zero-Shot%20Benchmark%20Results%20and%20Leaderboard%20Update.md)：直抓 TsinghuaC3I/HandsOn 仓库 docs/gpt62-astra-results.md、docs/leaderboard.md、docs/fable52-results.md、docs/gpt6-results.md、results/gpt62-astra-call100.json 与 2026-11-30 commit 1ba76dd 原文：核实 gpt-6.2-astra 在 100 次调用预算下 Core-50 46/500 (9.20%)、Transfer-16 5/160 (3.13%)、All 66 51/660 (7.73%，280 次预算耗尽，仅 18/66 任务有成功)；并与库内 HandsOn (Newton/Wuji2) 及 SemiAnalysis GDPx (GPT-6 Astra 9.6% pass@1 / \$53.99) 交叉对比。
- [《HandsOn: Newton + Wuji Hand 2 Trajectories Dataset Release》](../../blogs/HandsOn_%20Newton%20%2B%20Wuji%20Hand%202%20Trajectories%20Dataset%20Release.md)：2026-11-08 HandsOn 团队（清华大学 C3I × 自然意志）在 Hugging Face Cyan666/HandsOn-Datasets 的 newton\_wuji2/ 子目录释放 10,000 条基于 NVIDIA Newton 后端与 Wuji Hand 2（20-DoF）的原始轨迹（50 项 Core 任务各取最短时长 200 条，共 7,077,577 个 30 Hz 时间步、65.53 小时、191.07 GB / 200 个 tar 分片）。结合 HandsOn 主论文导读与 docs/newton-evaluation.md 交叉核查，本次释放将 Wuji Hand 2 与 Newton 推进到了真实遥操轨迹采集层，但存在四重硬边界：其一为未渲染原始 Zarr 回放归档（需用户在 Isaac Sim 5.1 / Lab v2.3.2 上离线重渲染三视角视频），其二为渲染仅恢复位姿而未重跑 Newton 动力学（collection\_meta 的 success 标签不代表新仿真或策略认证），其三为状态/动作维度与 PhysX 52 维 EEF52 不通用且按最短时长筛选会改变时长分布，其四为当前 Newton 闭环评测分支（Isaac Sim 6.0.1.0 / Newton 1.4.0）仅覆盖 2 项任务且仍绑定 Wuji1 外观。
- [《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)：已完整抓取并核查 arXiv:2610.26765v1 HTML 全文（142,850 字符）及开源仓库 github.com/TsinghuaC3I/HandsOn（README.md 与 docs/robot-assets.md、docs/newton-wuji2-dataset.md）；精准核实 10 种基线在 Core-50（最佳 OpenWAM 29.1%，GPT-6 move\_eef 5.2%）与 Transfer-16（最高 0.9%，GPT-6 1.9%）的全量成绩，并依据论文 4.6 节、Appendix F 与 robot-assets.md 界定多机械臂/多灵巧手「资产收录 vs 单一配置评测」及真机定性无计分边界，关联 Nature Will (自然意志)、丁宁 (Ning Ding)、Sharpa 与清华大学实体网络。
