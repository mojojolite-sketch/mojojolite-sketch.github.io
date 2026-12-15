---
title: "NVIDIA Robota-RSI：Robot-Use Agents的统一 Harness 预训练、整合与后训练"
type: blog_digest
sector: "具身智能"
source: "NVIDIA (arXiv:2612.13193)"
published_at: "2026-12-09"
raw_sha256: "0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031"
material_version: "digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031@1"
origin_url: "https://arxiv.org/abs/2612.13193"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/x7pVsOKQ9SHEVNSzlMIheQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.7381
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Robota-RSI / Robota-Harness", "entity": "NVIDIA", "mechanism": "保持基础模型权重固定，由 Coding Agent 经三阶段循环进化共享策略 P 与工具库 L，将反复出现的感知、cuRobo 规划与有界恢复编译为原生工具（carry、stand_up、advance）供模型在线调度。", "metric_or_tradeoff": "34 项 RoboDojo 配置上 Opus 5.5 达 49.4%（GPT-6.2 Astra 65.3%），整合提速 1.49 倍且降成本 45.5%，但 RoboWild 测试原生成功率仅 15.0%。", "source_url": "https://arxiv.org/abs/2612.13193"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Robota-Harness 预执行 Dry Run 与局部恢复机制", "entity": "NVIDIA", "mechanism": "在运动执行层集成 cuRobo 逆运动学与碰撞检测 Dry Run，双端点不可达直接返回 refused；每个封装 Skill k(x) 内置阶段验证 v_i 与上限 R_i 次局部恢复 rho_i，并在接触追踪误差超阈时停止。", "metric_or_tradeoff": "避免模型输出冗长程序并降低每回合输出 Token 67.6%（18,046 降至 5,846），但当前感知仍依赖已知相机位姿与 RoMa/Depth Anything 3 融合。", "source_url": "https://arxiv.org/abs/2612.13193"}]
---

<a id="digest-0f2eb3a6cb8751f6"></a>
# NVIDIA Robota-RSI：Robot-Use Agents的统一 Harness 预训练、整合与后训练

2026-12-09 · NVIDIA (arXiv:2612.13193) · 有来源缺口

[本地原件归档](../../../raw/0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031) · 固定材料版本 `digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031@1` · [一手原站](https://arxiv.org/abs/2612.13193) · [触发线索（human five）](https://mp.weixin.qq.com/s/x7pVsOKQ9SHEVNSzlMIheQ)


<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_0f2eb3a6_fig1.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig2.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig3.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig4.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig5.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig6.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig7.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig8.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig9.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig10.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig11.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig12.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig13.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig14.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig15.webp)
<!-- primary-visual-gallery:end -->

### Robota-RSI 与 Robota-Harness 是什么（定义）

- ==Robota-RSI 与 Robota-Harness 是什么（核心定义）==：NVIDIA 研究团队于 2026-12-08 提出的 Robot-Use Agents（RUA）外部运行框架（Harness）自动化递归自我改进（RSI）体系；在保持大模型权重完全冻结的前提下，利用 Coding Agent 根据仿真执行反馈持续修订共享策略文本与可执行代码库，经「跨任务 Harness Pre-training → 工具组合编译与验证封装的 Harness Consolidation → 独立任务副本 Harness Post-training」三阶段生成共享接口 `Robota-Harness`，使通用模型能通过简洁的 Native Tools 调用实现跨任务、跨 Backbone 与跨机器人平台迁移。

### 研究背景、发布主体与立场归属

- 背景与归属：技术报告《Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents》（[arXiv:2612.13193](https://arxiv.org/abs/2612.13193)，2026-12-08 提交；[项目主页](https://robota-ai.github.io/robota-rsi/)；[GitHub 仓库](https://github.com/robota-ai/robota)）由 NVIDIA 14 位作者联合署名，共同一作为 Yunze Liu、Jing Wang、Jin Cao、Haonan Ge，作者团队涵盖 Wenkun He、Zhuoyang Zhang、Dantong Niu、Yunong Liu、Boyi Li、Zhen Dong、Yuke Zhu、Linxi "Jim" Fan、Song Han，通讯作者为 Han Cai。
- 场景与利益披露：NVIDIA 同时研发世界动作模型 `GR00T 2` / `Cosmos` 与底层 GPU 运动规划库 `cuRobo`，该研究客观测试以 `Claude Opus 5.5`、`GPT-6.2 Astra`、`Kimi K3.1 Pro` 与 `Qwen3.8-27B-PEAR` 为代表的闭源与开源模型在固定权重条件下通过外部 Harness 进化所能达到的能力上限与工程成本边界。

### 实证与边界

- 量化实证结果：在经过物理筛选的 34 种 `RoboDojo` 配置（340 个 Episode）上，整合后的 `Robota-Harness` 将 `Opus 5.5` 成功率从不使用 Harness 时的 9.1%（31/340）提升至 49.4%（168/340），在共同成功解决的 101 组布局上将端到端平均时长从 10.12 分钟压低至 6.81 分钟（1.49 倍加速），估计模型成本从 \$1.266 降至 \$0.690（降幅 45.5%）；不经目标模型专用 RSI 直接零样本迁移，将 `PEAR` 成功率从 2.1% 推升至 24.4%、`GPT-6.2 Astra` 从 40.0% 推升至 65.3%、`Kimi K3.1 Pro` 从 5.6% 推升至 25.3%。接入单臂 Panda 的 `LIBERO Adapter` 后，`Opus 5.5` 在 `LIBERO-Long` 未见初始状态上的成功率从 56% 升至 80%，中位模型调用次数从 33 次降至 5 次，单集成本从 \$1.19 降至 \$0.29；基础模型 `Qwen3.8-27B` 在 48 局 `LIBERO-Goal` + `LIBERO-Long` 评测中由 1/48 升至 18/48（38%）。在 10 项 `RoboWild`（`Mobile ALOHA`）任务上，经过 30 轮更新后，从 `Robota-Harness` 初始化的平均最终任务进度达 0.488，高于预训练初始化（0.392）与从零开始（0.293）。
- 严格实验边界：① `RoboDojo` 原 42 项任务经物理检查剔除了 15 项，仅余 27 项基础任务（其中 17 项仍存物体偏重等次级偏差）；② `Opus 5.5` 的 49.4% 属于开发集布局口径（使用开发阶段见过场景），`PEAR`/`Astra`/`Kimi` 为直接迁移，真正独立未见初态与独立测试集中在 `LIBERO`（50 局）与 `RoboWild`（40 局）；③ `RoboWild` 虽然开发阶段峰值进度达 0.682（开发成功率 47.5%），但在最终独立测试集上原生成功率仅 6/40（15.0%），10 项任务中有 7 项最终原生成功率为 0/4；④ 双臂 `YAM` 真机 `Mahjong Kong` 与 `Logo Assembly` 仅披露了 Real-to-Sim 后训练加真实失败回流仿真的定性演示，未公开真机测试总次数的分母或连续运行 MTBF，且 `robota-ai/robota` 完整源码标注两周后开源。

### 机制与三阶段演化闭环

论文将机器人 Harness 形式化定义为二元组 `H = (P, L)`，其中 `P` 为指导 `Controller` 决策的文本策略，`L` 为可执行工具与封装 `Skills` 的代码库。在多次执行之间，`Episode Memory` 每次重置，而习得的 `P` 与 `L` 持久跨任务积累。整体进化由三个明确分离的阶段组成：

1. Harness Pre-training（共享能力预训练）：从不使用 Harness 的基准 `H_0` 起步，使用最高推理强度的 `Claude Opus 5.5` 作为 `Reviser`，在 27 项 `RoboDojo` 源任务（含 Stacking、Alignment、Pressing 等）上持续比较共享 Harness 的执行轨迹、工具参数、测量读数及评分，与过往任务专用 RSI 在匹配布局上的更强参考执行结果进行对照。`Reviser` 提炼跨任务通用经验并直接编辑 `P` 与 `L`，策略检查器强制保留工具引用并拦截硬编码任务专名（要求任务事实从运行时输入动态获取），随后经定向测试与全源任务套件回归筛选选出 `H_pre`，使 `Opus 5.5` 源任务成功率从 9.1% 升至 38.5%（131/340）。
2. Harness Consolidation（整合为 Native Tools）：使用预训练 `H_pre` 时，`Controller` 仍需每步编写 `run_program` 脚本串联底层工具，导致输出冗长、耗时过长。整合阶段在满足源任务平均成功率不下降（SR(H) >= SR(H_pre)）的约束下，最小化单集预期推理货币成本 `C(H) = E[sum_t (lambda_in * n_t^in + lambda_cache * n_t^cache + lambda_out * n_t^out)]`（利用缓存输入与输出 Token 的单价剪刀差）。Coding Agent 将跨任务重复出现的「场景前置条件 → 基础操作序列 → 验证后置条件」编译封装为结构化 Skill 序列 `k(x) = <(g_1, v_1, rho_1), ..., (g_n, v_n, rho_n)>`：每一步先运行原子操作 `g_i`，再用本地检查 `v_i` 验证结果，失败时触发最多 `R_i` 次有界局部恢复（`Local Recovery`）`rho_i`，超出重试仍失败则终止并返回精准阶段索引 `i` 及原因，随后暴露为带 JSON 参数 Schema 的模型原生工具（`Native Tools`）。利用 `Simulator Microbenchmark` 从不同初始状态单测各 Skill 定位失效阶段 `i`，再配合 `End-to-End Rollout` 按成功率和成本选优生成 `Robota-Harness`（`H_RH`）。工具库按能力分为 `Perception and Geometry`、`Planning`、`Manipulation`、`Verification` 与 `Local Recovery` 五类，并沉淀出四种组合模式：
   - `Sequential Composition`：如 `carry(object, target)` 按序串联物体定位、运动规划、抓取、放置与结果验证。
   - `Feasibility-Guided Selection`：如双臂场景下执行前预检哪条机械臂同时满足抓点与放点可达性后再起步。
   - `Feedback-Driven Correction`：依据放置后验证读数触发有界的局部重新抓取与放置微调。
   - `Resumable Coordination`：在长程局部代码与模型高层决策之间保留挂起状态，例如 `stand_up` 在立起麻将牌后暂停并回传腕部视角图像，待 `Controller` 判别牌面朝向后再恢复双臂交接。
3. Harness Post-training（面向新任务的策略后训练）：针对每个新目标任务 `i` 派生独立副本 `H_i^(b)(P_i^(b), L_RH)`，初始化策略设为共享 `P_RH`，并在后续 `b` 轮 RSI 更新中锁定继承而来的固定工具库 `L_RH` 仅修订任务策略 `P_i`。这样既保留经过源任务验证的底层感知、IK 与恢复能力，又避免不同目标任务的特殊调度规则相互污染或破坏共享底座。

### Robota-Harness 系统架构与感知运动分层

- 原生工具接口与压缩反馈：在第 `t` 步，`Controller` 基于策略 `P`、任务文本、当前图像与机器人读数、以及历史交互 `h_t` 生成工具调用 `k_t(x_t)`（默认调用 Native Tools，也可调用 `run_program`），Harness 结合平台状态 `s_t` 与配置文件 `kappa` 返回压缩执行结果 `r_t = (status, summary, failure)`，其中 `status` 仅取 `ok`、`refused` 或 `failed`。中间轨迹坐标与稠密点云均保留在工具内部，仅将关键测量与失败阶段摘要返回给大模型，大幅降低上下文噪音。
- 基于 RGB 的统一感知服务 `S_perc`：不直接依赖硬件原生深度传感器，对每个已标定摄像头提取位姿与内参矩阵 `K`，结合 `Text-Prompted Segmentation` 生成目标分割 `Mask`，将 `Depth Anything 3` 提供的单目学习型深度先验与利用已知摄像头位姿进行多视角三角测量的 `RoMa` 稠密特征匹配相融合，反投影构建融合三维物体点云，直接解析物体中心坐标、尺寸范围及顶部高度。
- 预执行检查的共享运动服务 `S_motion`：基于 `cuRobo` 的并行 `Inverse Kinematics`（逆运动学）与 `Collision-Checked Planning`（碰撞检测规划），所有臂选与搬运操作必须在物体起抓位姿与目标放置位姿双端点上同时通过 `Dry Run`；若双臂均无法无碰撞规划，工具在任何物理移动发生之前直接返回 `refused`。实际执行阶段在物体邻域优先走直线 `Cartesian` 轨迹，并实时监控运动跟踪误差，一旦超过接触阈值 `tau` 即在接触点停止（供 `advance` 探测平面或瓶口接触）。
- 跨平台解耦层：感知与运动服务均通过 `Platform Adapter` 与平台配置文件 `kappa`（含工作台高度、机械臂基座位置、夹爪宽度、相机标定与深度来源）访问底层环境，从而仅需新增适配器即可将 `RoboDojo` 习得的策略与工具迁移至单臂 `LIBERO`（Panda）、`RoboWild`（`Mobile ALOHA`）与实体双臂 `YAM`。

### 关键实验数据与跨文核验

#### 1. RoboDojo 34 配置主评测与跨 Backbone 零样本迁移（Table 1、2、4）

| 模型 / 策略配置 | 评测口径 | 成功率 SR (%) | 平均任务得分 | 核心资源或增量变化 |
| :--- | :--- | ---: | ---: | :--- |
| WorldScape-R 2 SI (Agent + WAM) | 官方榜单 | 39.2% | 0.476 | 官方 Agent 赛道历史参照 |
| GPT-6 Astra (direct control) | 官方榜单 | 25.6% | 0.320 | 官方 Agent 赛道直接控制基线 |
| GPT-5.5 | 官方榜单 | 0.4% | 0.005 | 官方 Agent 赛道基线 |
| Opus 5.5（无 Harness） | 本地复现 | 9.1% | 0.117 | 31/340；单集限 \$4 预算 |
| Opus 5.5 + Harness Pre-training | 开发集（340 局） | 38.5% | 0.485 | 131/340；10.12 分钟/局，\$1.266 |
| Opus 5.5 + Robota-Harness（整合后） | 开发集（340 局） | 49.4% | 0.549 | 168/340；6.81 分钟/局（1.49 倍），\$0.690（-45.5%） |
| PEAR（无 Harness） | 本地复现 | 2.1% | 0.030 | 复用 PEAR 原提示词与 EEF 接口 |
| PEAR + Pre-training / Robota-Harness | 直接跨模型迁移 | 16.8% / 24.4% | 0.212 / 0.286 | 整合后在 32 共同布局总 Token 降 66.9%、控制步降 30.6% |
| GPT-6.2 Astra（无 Harness） | 本地复现 | 40.0% | 0.474 | 256K 上下文预算基线 |
| GPT-6.2 Astra + Pre-training / Robota-Harness | 直接跨模型迁移 | 48.5% / 65.3% | 0.563 / 0.717 | 整合配置限 100 次调用、90 分钟、\$50 预算 |
| Kimi K3.1 Pro（无 Harness / + Robota-Harness） | 直接跨模型迁移 | 5.6% / 25.3% | – | 19/340 升至 86/340（Astra 可解其中 81 局） |

- Consolidation 细项拆解（101 组共同成功布局）：整合前后，`Opus 5.5` 平均每集决策次数从 6.35 次升至 17.99 次，输入 Token 从 579,113 升至 777,017，总 Token 从 597,158（约 597K）增至 782,863（约 783K）；但因为控制器不再现场输出长脚本，单次决策输出 Token 从约 2,840 锐减至 325，整集输出 Token 从 18,046 降至 5,846（-67.6%），Native Control 步数从 503.25 降至 374.19（-25.6%），叠加输入缓存计价差异，最终端到端时间缩至 6.81 分钟，费用减半（在无 Harness 基线也成功的 28 组布局上，耗时由 12.65 分钟降至 5.19 分钟，成本由 \$1.372 降至 \$0.519）。类别分布上，六个子类五升一降：`Long-Horizon` 从 24.0% 跃升至 54.0%，`Make Kong` 通过将单臂桌面暂存改为带检查的双臂交接从 0/10 升至 10/10，`Play Tic Tac Toe` 从 3/10 升至 10/10；但 `Generalization (random)` 从 37.1% 微降至 35.7%，`Build Tower` 从 2/10 降至 0/10（整体新解 67 局同时退化 30 局）。

#### 2. 跨 Benchmark 迁移至 LIBERO 与 RoboWild 后训练（Table 3、5、8、9）

- LIBERO 单臂迁移（未见初始状态）：`Opus 5.5` 在 10 项 `LIBERO-Long` 任务（每任务 5 个未见初始状态，共 50 局，\$4 预算）上，接入 `LIBERO Adapter` 后的 `Robota-Harness` 将成功率从 56%（28/50）提升至 80%（40/50），中位模型调用从 33 次降至 5 次，成本从 \$1.19/局降至 \$0.29/局；未经 `PEAR` 机器人 RL 训练的开放权重基础模型 `Qwen3.8-27B`（10 项 `LIBERO-Goal` + 2 项 `LIBERO-Long` 共 48 局）从 1/48（2%，26 次调用）提升至 18/48（38%，5.5 次调用）。
- RoboWild 十项 Mobile ALOHA 任务后训练（600 步上限，30 次策略更新）：初始进度基本一致（从零开始 0.167 vs `Robota-Harness` 0.166），经每任务 124 局开发评估后，开发阶段最佳任务进度均值分别为从零开始 0.412（开发成功率 15.0%）、预训练 Harness 0.463（12.5%）与 `Robota-Harness` 0.682（47.5%）。在最终选定策略的 40 局独立测试中（表 3、表 9），`Robota-Harness` 平均最终进度 0.488、原生成功 6/40（15.0%），优于预训练初始化（0.392，2/40 即 5.0%）与从零开始（0.293，1/40 即 2.5%）。在 `Insert Diffuser Reeds` 任务中，`Robota-Harness` 将 `advance` 探测、接触检查与后退封装为固定 Skill，配合策略微调抓取检查、藤条位姿与触底释放，最终测试 4 次成功 2 次（另两种初始化均为 0/4）。

#### 3. 事实纠偏与实验边界核查

- ⚠️ 本工作台核查 — `RoboDojo` 42 项任务的物理缺陷剔除与开发集口径边界：核对附录 A（Table 6）可见，作者在评测前审校发现原 42 项 `RoboDojo` 任务中有 15 项存在严重物理设定失真，故仅保留 27 项（如 `Put Bottles into Dustbin` 瓶身摩擦系数设为 10,000 导致粘连夹爪、`Fold Clothes` 使用 2 倍重力与过高拉伸刚度、`Pour Liquid into Cup` 液体阻尼与速度上限异常、`Fill Egg Holder` 单颗鸡蛋重 0.3 kg 且关闭机器人自碰撞、`Cover Blocks` 2.5 cm 小方块重 0.35 kg、`Insert Key` 6 cm 钥匙重 0.2 kg）；即便保留的 27 项中仍有 17 项存在质量偏大等偏差。因此不能将该论文的 34 配置分数直接等同于其他未做物理剔除的 42 任务榜单分数。同时，`Opus 5.5` 在 `RoboDojo` 的 49.4% 属于见过开发布局的成绩，且不同模型间存在服务超时与预算不对称（`Opus 5.5` 单集限 \$4，`GPT-6.2 Astra` 整合版允许 90 分钟与 \$50/集、预训练版允许 4 小时执行）。
- ⚠️ 本工作台核查 — `RoboWild` 开发-测试衰减与 `YAM` 真机披露缺口：核对 Table 8 与 Table 9 可见，`RoboWild` 上 `Robota-Harness` 虽有 4 项任务在开发阶段触及 75%–100% 成功率，但最终测试集仅 3 项任务拿到原生成功（`Insert Diffuser Reeds` 2/4、`Move Board-Game Piece` 2/4、`Rinse Carrot` 2/4），而 `01-01 Hang Keychain`（开发 100% → 测试 0/4）与 `36-03 Pack Eggs`（开发 100% → 测试 0/4）等 7 项任务在最终测试全军覆没，反映固定工具库在复杂接触与小样本策略选择下仍有明显过拟合与方差脆弱性。此外，双臂 `YAM` 真机 `Mahjong Kong` 与 `Logo Assembly` 虽展示了真实失败回流仿真的可迁移性，但论文未给出任何真机测试总数或成功率分母。

### 横向对比

本工作台对照库内近期同类具身 Agent 研究与基座架构：

| 对比维度 | Robota-RSI / Robota-Harness (NVIDIA, arXiv:2612.13193) | Astranomy (NVIDIA SRL, CoRL 2026 LBR) | PEAR (MIT HAN Lab, arXiv:2611.18562v1) | 既有 Harness 方案 (X-Harness / RPG / COAP) |
| :--- | :--- | :--- | :--- | :--- |
| 优化对象与权重状态 | 冻结大模型权重，三阶段进化共享策略 `P` 与可执行工具库 `L` | 冻结 `GPT-6 Astra`，纯推理时提示几何 + 会话记忆 + 可选沙盒 | 无外部工具 Harness，纯仿真 RL 直接更新 `Qwen3.8-27B` 权重 | `X-Harness` 单任务进化策略代码；`RPG` 固定硬件后冻结共享库；`COAP` 脱离运行时 VLM |
| 工具与控制粒度 | 将感知/IK/校验/恢复整合为确定性 Native Tools（`carry`/`stand_up`） | 模型直出绝对 EEF 位姿块或调用 Python 拟合雅可比，单集 30.9M tokens | 推理链直出连续 EEF 动作；无外部 `cuRobo` Dry Run 防碰撞接口 | 多停留在通用脚本/文本规则提示修订，缺少跨任务编译整合阶段 |
| 实证表现与跨库对照 | `RoboDojo` 推升 `Astra` 至 65.3%、`Opus 5.5` 至 49.4%、`PEAR` 至 24.4%；单集 \$0.690 | `RoboLab-120` 达 74.8%（超微调 VLA/WAM 逾 23 pp），但每集耗 \$36.40 且单步 13–18 秒 | 无 Harness 复现 `RoboDojo` 34 配置仅 2.1%，叠加 `Robota-Harness` 跃升至 24.4%（总 Token -66.9%） | 缺少如 `Robota-Harness` 跨 `Opus`/`Astra`/`PEAR`/`Kimi` 四模型与 `LIBERO` 跨平台直接复用验证 |
| 核心瓶颈 | 固定工具库对未知精细接触/铰接任务泛化受限（`RoboWild` 测试仅 15.0%）；需相机标定 | 推理等待期间暂停仿真时钟，延迟与费用无法满足工业实时控制 | 跨新环境与跨本体仍依赖昂贵仿真 RL 重训，推理模型缺精确几何工具辅助 | `COAP` 无运行时模型难处理开放语义分支；单任务进化复用度低 |

对照库内 [Astranomy](Astranomy_%20An%20empirical%20study%20of%20GPT-6%20Astra%20as%20a%20native%20robot%20policy.md) 与 [PEAR](%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E8%BF%9B%E5%85%A5%E5%90%8E%E8%AE%AD%E7%BB%83%E6%97%B6%E4%BB%A3%EF%BC%8C%E8%B0%81%E6%9D%A5%E4%B8%BA%E6%A8%A1%E5%9E%8B%E5%BB%BA%E9%80%A0%E7%89%A9%E7%90%86%E4%B8%96%E7%95%8C%EF%BC%9F.md) 两条基线可知：`Astranomy` 中开放通用 `Codex` 沙盒仅带来 +2.0 pp 微弱增益却将单集费用推高至 \$36.40，而 `Robota-RSI` 证明当且仅当把高频感知投影（`Depth Anything 3` + `RoMa`）、逆解避障（`cuRobo` Dry Run）与局部重试编译进带明确错误码的 Native Tools 后，大模型才无需消耗输出 Token 重复编写底层脚本，从而以不到五十分之一的推理账单（\$0.690 vs \$36.40）实现跨模型的通用能力放大。

### 观点

- ==观点==：本工作台判断，`Robota-RSI` 验证了「冻结基础模型权重 + 跨任务编译固化确定性 Native Tools + 单任务轻量策略后训练」是比大模型裸写控制脚本更具经济性的 Robot-Use Agent 工程路径（Consolidation 将 `Opus 5.5` 成本压低 45.5%、`LIBERO-Long` 成本降 75.6% 至 \$0.29 并使 27B 开源模型在 `RoboDojo` 与 `LIBERO` 获得 11 倍以上绝对成功率跃升）；但受限于 `RoboWild` 独立测试 15.0% 原生成功率、`YAM` 真机未披露测试分母及源码尚未开源，当前结论仅支撑「确定性感知与运动原语封装对桌面刚体/半结构化操作极具杠杆」，尚未证明固定工具库能绕开底层灵巧接触策略或闭环物理世界模型的继续补齐。

---

## 原文摘录与一手信源存证

> Robota-RSI 实现了 robot-use harness 的递归自我改进自动化。在模型权重保持固定的情况下，Coding Agent 利用执行反馈修订 Harness 指令和可执行工具。
> — 原文摘录，文字段落 1；证据 `digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031-excerpt-1@2`

> 预训练阶段在多个源任务之间学习一套共享策略和可执行工具库。整合阶段将工具组合、检查机制和恢复机制封装为 Skills，并以原生工具的形式提供，从而生成 Robota-Harness。后训练阶段则针对每个目标任务，调整一个独立副本的策略，同时保留继承而来的 Skills。
> — 原文摘录，文字段落 2；证据 `digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031-excerpt-2@2`

一手材料：

- Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents (arXiv:2612.13193) · NVIDIA · [原站](https://arxiv.org/abs/2612.13193) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/93d9195b4827143b6d476bcb62a9d1276343e1bcc2b3b4a761e9d2df3e7cd7f0)
  材料版本 `digest-material-93d9195b4827143b6d476bcb62a9d1276343e1bcc2b3b4a761e9d2df3e7cd7f0@1`；获取方式 `http_full_text`。
  > Robota-RSI automates recursive self-improvement of robot-use harnesses. — 原文提取
  > configurations, Robota-Harness raises Opus 5.5 success from 9.1% to 49.4%. — 原文提取
- Robota-RSI Project Page & Research Blog · NVIDIA · [原站](https://robota-ai.github.io/robota-rsi/) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/3bc09945266fa91c3d85dfcee02c9cd45d71547f0c329da3047142e201ab845b)
  材料版本 `digest-material-3bc09945266fa91c3d85dfcee02c9cd45d71547f0c329da3047142e201ab845b@1`；获取方式 `http_full_text`。
  > Robota-RSI learns one shared harness from execution feedback while keeping model weights fixed. Pre-training learns a strategy and executable library across RoboDojo tasks. — 原文提取
  > With Opus 5.5, this raises RoboDojo success from 9.1% to 49.4%. On layouts solved both with and without the harness, runs become 2.44× faster at 62.2% lower estimated model cost. — 原文提取

归属与范围：已穿透核验 NVIDIA 一手技术论文 arXiv:2612.13193v1（2026-12-08 提交）HTML 全文、官方项目页及研究博客（robota-ai.github.io/robota-rsi/）与 GitHub 仓库（github.com/robota-ai/robota），完成 RoboDojo 42 选 27 物理审校明细、Consolidation 成本公式与 Token 账本、跨 Backbone 与 LIBERO 迁移、RoboWild 开发/测试落差及双臂 YAM 真机披露边界核查；触发微信编译稿退居 trigger\_source。

来源缺口：

- `not_disclosed`：GitHub 仓库 github.com/robota-ai/robota 当前仅公开 README 与展示素材，明确标注完整代码将在两周后释放；双臂 YAM 真机任务（Mahjong Kong 与 Logo Assembly）仅展示定性演示，未披露真机试次数、成功率分母及连续运行 MTBF。 [线索](https://github.com/robota-ai/robota)
- `pending_verification`：RoboDojo 评测经物理审查从 42 项剔除 15 项后余 27 项/34 配置，Opus 5.5 49.4% 成功率属开发集布局口径；RoboWild 十项 Mobile ALOHA 任务在最终独立测试集上原生成功率仅 6/40（15.0%），10 项中有 7 项测试原生成功率为 0/4。 [线索](https://arxiv.org/abs/2612.13193)

[返回赛道总览](../赛道总览.md#digest-0f2eb3a6cb8751f6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
