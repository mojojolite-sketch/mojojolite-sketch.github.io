---
title: "Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development"
type: blog_digest
sector: "AI训练与数据"
source: "UIUC & UCSB (Tong Zhang / Huan Zhang Lab) · arXiv:2611.24154"
published_at: "2026-11-18"
raw_sha256: "872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10"
material_version: "digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10@1"
origin_url: "https://arxiv.org/abs/2611.24154v1"
trigger_source: "Tong Zhang"
trigger_url: "https://arxiv.org/abs/2611.24154v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
topic_confidence: 0.652
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "Game2Player 环境-玩家协同开发管线", "entity": "UIUC", "mechanism": "Builder 挂载引擎技能封装 568 款网页游戏并暴露 state probe 与 player observation，Coding Player 与 VLM Player 试玩回传缺陷修复环境并联合录制 307 小时双模态轨迹", "metric_or_tradeoff": "代码策略单小时录 7775 步且成本 0.13 美元/小时（对比 VLM 玩家 354 步、54.7 美元/小时）；联合报告将 Builder 误建任务从 51 降至 40 个", "source_url": "https://arxiv.org/abs/2611.24154v1"}, {"layer_id": "synthetic_expert_data", "pattern_id": "compute_bounded_synthetic", "system": "Progress-weighted SFT 轨迹重采样训练", "entity": "UIUC", "mechanism": "按状态进度增量赋予正步信用权重 c_t 并对失败末端与无效重复动作施加惩罚 rho_t，经随机取整重采样把 2.05M 候选步压缩为 1.56M 平衡训练样本微调 Qwen3.5", "metric_or_tradeoff": "Game2Player-9B 在 PlayerBench 进度由 14.3% 升至 31.2%，外部 GameWorld 由 30.0% 升至 53.1%；相对均匀采样 9B 进度高出 4.7 个百分点", "source_url": "https://arxiv.org/abs/2611.24154v1"}]
---

<a id="digest-872cf1b4ef28f7aa"></a>
# Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development

2026-11-18 · UIUC & UCSB (Tong Zhang / Huan Zhang Lab) · arXiv:2611.24154 · 有来源缺口

[本地原件归档](../../../raw/872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10) · 固定材料版本 `digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10@1` · [一手原站](https://arxiv.org/abs/2611.24154v1)

## 深度拆解与复核

- 口径与利益披露：本篇论文《Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development》（arXiv:2611.24154v1，2026-11-18 提交）由 UIUC（并列一作 Xirui Jiang、Yuxi Chen、项目负责人 Rui Yang，资深作者 Tong Zhang、Huan Zhang）联合 UC Santa Barbara（并列一作 Feng Luo、Shiyu Chang）、Georgia Tech、Northwestern University 与 IBM 完成，项目主页公布于 [game2player.github.io](https://game2player.github.io/) 并声明开放代码（github.com/game2player/Game2Player）与模型（huggingface.co/game2player）。激励与方法论立场上，作者团队着力解决「人工采集游戏轨迹成本高、纯视频学习缺乏动作标签且既有交互环境覆盖面窄」的数据基建瓶颈；由于团队自身并未直接发布通用大模型产品，评测重点集中在开源小参数 VLM（4B/9B）的轨迹蒸馏增益与跨基准迁移。

### 一、核心机制：Builder 与双玩家协同演化闭环

1. 双接口状态抽象（State API）：Game2Player 将离线单机网页游戏包装为可复现沙盒（决策时自动暂停），同一 State API 向下拆出两条严格隔离的视图——专供评测用的状态探针（state probe）读取游戏内部变量以计算连续进度 p_t in [0,1] 与二元通关谓词 g_t，从而彻底免除人工或裁判模型打分；专供代码策略读取的玩家观测（player observation）仅暴露屏幕可见物体坐标等人类可感知字段，严禁透传暗牌等隐藏状态。
2. 协同开发四阶段闭环（Co-Development Loop）：Builder 依托 Unity WebGL、Flash、Godot、PICO-8 等七大引擎技能库完成游戏适配与冻结任务计划，随后同时交由 VLM Player（纯看截图、在暂停窗口推理并附带一句动作理由 note）和 Coding Player（编写仅读 player observation 的实时 Python 策略）试玩全部任务。玩家遇阻时向 Builder 提交两类结构化报告——功能缺陷报告（defect report，如按键无效、进度条锁死或提前误判通关）与观测请求（observation request，仅限 Coding Player 请求补充屏幕可见但未暴露的字段）；Builder 先回放录像与状态轨迹核实，证伪则驳回、属实则修复代码或接口后再重测，直至所有报告清零并通过防作弊脚本门控才准予入库（[arXiv:2611.24154v1 §3.2](https://arxiv.org/abs/2611.24154v1)）。
3. 双玩家互补采集与成本剪刀差：从 itch.io、Newgrounds 等门户共计建成 568 个已验收网页游戏环境、3,436 个任务（覆盖超 25 个游戏品类），留出 50 款游戏（287 个任务）作为独立测试集 PlayerBench，其余 518 款用于录制 15.7K 条轨迹（306.58 小时有效游玩时长，不含模型推理暂停时间）。其中 Coding Player 贡献 12.9K 条轨迹（217.69 小时、任务成功率 96.5%），经重采样后占全部 1,563.6K 训练样本的 87.7%（1,372.1K 条）；VLM Player（主由 Claude Haiku 5.5 贡献 72.53 小时，辅以 DeepSeek-V4.1-Flash、GPT-6 Luna、MiniMax-M3.1）贡献 2.9K 条轨迹（88.89 小时、成功率 21.8%），占样本 12.3%（191.5K 条），保留了人类式文本推理注记（169.1K 含 note、22.5K 含原生 thinking）并覆盖代码策略无法攻克的关卡。
4. 进度加权监督微调（Progress-weighted SFT）：针对游戏轨迹中大量等待或试错步的问题，管线先把连续键鼠流按 26 档时长（0.05 至 7.8 秒）切分对齐，在 2,088.5K 候选步中剔除 13.6K 无效动作与 20.8K 零权重步，再按公式 w_t propto rho_t * max(1, c_t) 对推动进度实质上升前几步赋以信用乘数 c_t，对超时、失败结尾与无效重复按键施以惩罚 rho_t 并做游戏级体量均衡，经随机整数重采样输出 1.56M 条样本（1,164.9K 动作 + 398.8K 显式等待），以冻结视觉编码器与对齐器的全参微调配方（BF16、学习率 1e-5、单轮 9,237 步、8 张 80GB GPU）训练出 Game2Player-4B 与 Game2Player-9B。

### 二、核心实验数据、消融对比与工程边界

| 对比基准 / 模型 | PlayerBench 进度 (%) | PlayerBench 成功率 (%) | GameWorld 进度 (%) | GameWorld 成功率 (%) |
| --- | --- | --- | --- | --- | --- |
| 人类首玩参考（15 名受试者 / GameWorld 专家） | 69.4 | 51.8 | 82.6 | 77.1 |
| GPT-6.1 Sol（低推理 / 闭源） | 62.7 | 39.0 | 64.3 | 44.1 |
| Claude Opus 5.5（低推理 / 中推理） | 58.9 / 62.0 | 38.3 / 41.1 | 65.5 / 65.6 | 47.6 / 47.6 |
| Qwen3.8-Flash / DeepSeek-V4.1-Flash | 45.1 / 39.5 | 24.7 / 23.3 | 44.4 / 57.2 | 22.4 / 34.1 |
| Qwen3.5-4B / Qwen3.5-9B（基座） | 15.9 / 14.3 | 5.6 / 5.2 | 26.9 / 30.0 | 8.2 / 13.5 |
| PLAYER-1-9B / PLAYER-1-35B-A3B（专用模型） | 19.0 / 19.2 | 7.0 / 9.1 | 34.5 / 38.8 | 15.9 / 17.3 |
| Game2Player-4B（本文微调） | 31.1 | 14.6 | 49.5 | 27.6 |
| Game2Player-9B（本文微调） | 31.2 | 15.0 | 53.1 | 29.4 |

1. 协同开发受控对照（20 款游戏 / 145 个冻结任务，GPT-6.1 Terra 为 Builder）：无专用技能与玩家闭环的通用编程智能体仅建对 25 个任务（120 个出错、仅解出 1 个）；启用 Builder 但关闭玩家报告（no-reports）后误建任务降至 51 个、解出 34 个；开启完整协同报告（full loop）进一步把误建降至 40 个、解出任务增至 46 个，而每款游戏构建模型成本仅增加 20%（由 \$17.7 升至 \$21.3）。在录制端，GPT-6.1 Sol 驱动 Coding Player 的一次性写策略成本为 \$10.8，随后零模型调用每小时仅耗 \$0.13 即可录得 7,775 步；而 VLM Player 每小时需耗 \$54.7 却仅录得 354 步，超过 12 分钟录制时长后代码策略即显现显著经济优势。
2. 来源与采样消融（关闭 thinking 模式评测）：单独使用 0.19M VLM Player 样本在 PlayerBench 效率极高（4B 进度 12.7% 升至 25.1%，胜过 1.37M Coding Player 样本的 17.3%），因推理格式与评测完全同构；但在外部无重叠的 GameWorld（34 款游戏 / 170 任务）上，纯 Coding Player 样本反而在 4B（36.8%）和 9B（38.0%）拿下最高分，反映精准按键时长控制（如平台跳跃与弹珠游戏显式按住时长占比由基座 1% 升至 47%）具备跨游戏泛化力。9B 模型合流双源后以 Progress-weighted SFT 录得 PlayerBench 28.6%（均匀采样仅 23.9%），且经微调后开启推理思考（thinking on）对 9B 在 GameWorld 带来 +19.2 个百分点增益（未微调前仅 +1.3 点）。

### 三、本工作台核查与赛道位置

1. ✅ 成本与吞吐量纲复核：按正文 Section 4.2 口径，Coding Player 写策略一次性成本 \$10.8、运行成本 \$0.13/小时，对比 VLM Player 的 \$54.7/小时，每小时差额 \$54.57，盈亏平衡点为 10.8 / 54.57 = 0.198 小时即约 11.9 分钟，与论文宣称的 12 分钟完全吻合；306.58 小时总录制中代码策略占 217.69 小时、VLM 占 88.89 小时，单游平均代码策略时长约 25 分钟（全集按 518 训练游戏折算），有效落在经济区间内。
2. ⚠️ 协同开发修复效率的基座依赖性与环境正确率边界：虽然论文在 Section 4.2 重点突出 GPT-6.1 Terra 下完整闭环把正确任务从 94/145（64.8%）抬升至 105/145（72.4%），但同节末与 Limitations 披露另一细节——当 Builder 换用更强的 GPT-6.1 Sol 时，有报告与无报告两组均建成 136/145（93.8%）正确环境，报告环节未再提高环境正确率（仅把代码策略通关数由 62 抬至 82）。这说明环境—玩家协同修复在能力稍弱的 Builder 上补齐了 11 个硬缺陷，但对强推理 Builder 更多起补全 player observation 字段而非修正判定逻辑的作用；且即便是已验收环境，全集未做全量人工逐条审计（仅对 287 个 PlayerBench 测试任务做了全数人工复核并确认零错误）。
3. ⚠️ 跨基准与架构边界核查：Table 3 显示 Game2Player-9B 在 GameWorld（53.1%）上接近 Claude Sonnet 5.5（54.7%），但在更贴近真实野生网页生态的 PlayerBench（31.2%）仍明显落后于闭源前沿模型（GPT-6.1 Sol 62.7%、Claude Opus 5.5 中推理 62.0%），且 Game2Player 全部训练与测试均处于「决策暂停时钟」的理想回合制封装中（该局限直接促成了同课题组下一篇实时间脚手架 AutoPILOT）。
- 本工作台推断：把 Game2Player 置入「AI训练与数据」既有的环境基建版图（Mercor 收购 Deeptune 克隆企业软件并开源 Archipelago、ScaleAI/HSS、Skild/Generalist 视频动作模型），==其真正的方法论贡献不在于把小模型刷上某张游戏榜，而在于验证了「自动环境生成 + 代码/视觉双智能体协同验收 + 零推理成本代码策略扩增」这一低成本数据飞轮的可行性==。与依赖百万级高价人力标注或直接从无动作标签 YouTube 视频逆推隐式动作相比，将可运行软件/网页游戏代码库反向改造成带有精确状态探针的可验证环境，把边际轨迹采集成本压低至 \$0.13/小时（400 倍以上降本），同时借助 Coding Player 的时序精度反哺视觉模型的连续控制时长学习；如果这一「环境封装 Agent + 领域脚本策略 + VLM 异常兜底」的协同范式进一步与 AutoPILOT 的实时闭环控制器打通，游戏沙盒积累的时序控制与状态追踪训练信号有望低成本外溢至真实计算机操作（Computer-Use）与工业交互界面代理训练中。

### 观点与可反驳条件

- ==观点==：Game2Player 证明基于现有软件/网页游戏代码的「Builder + 双玩家协同除错」管线能在极低人工介入下规模化产出于状态层面可验证的交互轨迹，并把边际采集成本由 VLM 在线推演的 \$54.7/小时压降至代码策略重放的 \$0.13/小时；其价值锚点在于用低成本可编程交互沙盒替代高成本人类演示与无标签视频反演，但当前仍强依赖强闭源模型担任环境构建者且尚未跨越实时无暂停控制门槛。
- ==推翻条件==：
  1. 截至 2027 年 Q3，若第三方在开源权重模型（例如 30B–100B 级别开源代码/多模态模型）上复现 Game2Player 构建闭环时，500 款以上网页游戏的平均环境通过人工抽检的正确率持续低于 60%，且无法通过多轮玩家报告收敛，说明该管线对闭源超大规模前沿模型存在结构性锁死，难以作为通用开放数据基建推广。
  2. 在同等计算预算下，2027 年内出现纯无动作标签互联网视频（Latent Action / Inverse Dynamics）预训练接少量真实交互微调的新路线，在 PlayerBench 与 GameWorld（以及 Computer-Use 实时桌面基准）上以低于 \$10/游戏的综合数据成本超越本文「环境构建 + 代码策略采集 + Progress-weighted SFT」方案 10 个百分点以上，则证实重封装现有代码环境的工程成本不如直接规模化视频表征。
  3. 若在剥离游戏暂停机制的实时基准（如同组后续提出的 AFK-Bench 敌对实时分组）上评测发现，基于暂停时钟录制并训练的 Game2Player-9B 策略在真实推理延迟（>1 秒/步）下成功率跌至与未微调 Qwen3.5-9B 无显著差异（差值 < 3 个百分点），则表明仅靠暂停步 SFT 学到的动作时长控制无法自动转化为实时闭环抗延迟能力。

---

## 原文摘录与一手信源存证

> Games are a rich testbed for visual agents, demanding perception, long-horizon planning, and precise control. However, collecting human gameplay is costly, and learning from gameplay videos requires inferring missing actions.
> — 原文摘录，文字段落 1；证据 `digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10-excerpt-1@1`

一手材料：

- Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development · Tong Zhang · [原站](https://arxiv.org/abs/2611.24154v1) · [主体档案：Tong Zhang](../entities/people/Tong%20Zhang.md) / [主体档案：Huan Zhang](../entities/people/Huan%20Zhang.md) / [主体档案：Xirui Jiang](../entities/people/Xirui%20Jiang.md) · [本地原件](../../../raw/872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10)
  材料版本 `digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10@1`；获取方式 `tg_approved_rss_full_text`。
  > Games are a rich testbed for visual agents, demanding perception, long-horizon planning, and precise control. However, collecting human gameplay is costly, and learning from gameplay videos requires inferring missing actions. — 原文提取

归属与范围：UIUC 与 UCSB 等机构在 arXiv:2611.24154v1 提出 Game2Player 框架：由 Builder 封装网页游戏并暴露状态探针（state probe）与玩家观测（player observation），联合 VLM Player 与实时运行 Python 策略的 Coding Player 进行「环境—玩家协同开发（Environment-Player Co-Development）」，把玩的过程同时转化为环境除错与轨迹采集。流水线共构建 568 个经验证网页游戏环境、3,436 个任务，录制 15.7K 条轨迹（306.58 小时、经分段过滤重采样得 1.56M 训练样本，其中 Coding Player 占 87.7%、VLM Player 占 12.3%），并留出 50 款游戏（287 任务）组成 PlayerBench。通过 Progress-weighted SFT（进度加权监督微调）训练 Qwen3.5-9B，Game2Player-9B 在 PlayerBench 的进度由 14.3% 提升至 31.2%（成功率 5.2% 升至 15.0%），在外部独立基准 GameWorld 上由 30.0% 提升至 53.1%（成功率 13.5% 升至 29.4%）。

来源缺口：

- `not_disclosed`：环境构建与数据录制依赖闭源前沿模型（GPT-6.1 Terra / GPT-6.1 Sol 作为 Builder 与主要 Player，Claude Haiku 5.5 贡献 72.53 小时 VLM 轨迹），开源仅发布 4B/9B SFT 策略权重，未验证开源模型独立承担 Builder 的可用率与稳定复现率。 [线索](https://arxiv.org/abs/2611.24154v1)
- `pending_verification`：VLM Player 采集与 PlayerBench / GameWorld 评测均在「每次决策暂停游戏时钟」设定下进行（100 步预算），未衡量实时无暂停下的时延退化；且微调仅在冻结视觉编码器的 Qwen3.5-4B/9B 上验证 Progress-weighted SFT，未包含基于自建 568 个环境的在线 RL 对照。 [线索](https://arxiv.org/abs/2611.24154v1)

[返回赛道总览](../赛道总览.md#digest-872cf1b4ef28f7aa) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
