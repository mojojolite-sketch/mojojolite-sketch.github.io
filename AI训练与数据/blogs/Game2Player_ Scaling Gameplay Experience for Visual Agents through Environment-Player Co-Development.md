---
title: "Game2Player 拆解：Builder + 双玩家协同除错管线与 \\$0.13/小时代码轨迹扩增飞轮"
type: blog_digest
sector: "AI训练与数据"
source: "UIUC & UCSB (Tong Zhang / Huan Zhang Lab) · arXiv:2611.24154"
published_at: "2026-11-18"
raw_sha256: "872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10"
material_version: "digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10@1"
origin_url: "https://arxiv.org/abs/2611.24154v1"
trigger_source: "Tong Zhang"
trigger_url: "https://arxiv.org/abs/2611.24154v1"
trigger_title: "Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
topic_confidence: 0.652
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "Game2Player 环境-玩家协同开发管线", "entity": "UIUC", "mechanism": "Builder 挂载引擎技能封装 568 款网页游戏并暴露 state probe 与 player observation，Coding Player 与 VLM Player 试玩回传缺陷修复环境并联合录制 307 小时双模态轨迹", "metric_or_tradeoff": "代码策略单小时录 7775 步且成本 0.13 美元/小时（对比 VLM 玩家 354 步、54.7 美元/小时）；联合报告将 Builder 误建任务从 51 降至 40 个", "source_url": "https://arxiv.org/abs/2611.24154v1"}, {"layer_id": "synthetic_expert_data", "pattern_id": "compute_bounded_synthetic", "system": "Progress-weighted SFT 轨迹重采样训练", "entity": "UIUC", "mechanism": "按状态进度增量赋予正步信用权重 c_t 并对失败末端与无效重复动作施加惩罚 rho_t，经随机取整重采样把 2.05M 候选步压缩为 1.56M 平衡训练样本微调 Qwen3.5", "metric_or_tradeoff": "Game2Player-9B 在 PlayerBench 进度由 14.3% 升至 31.2%，外部 GameWorld 由 30.0% 升至 53.1%；相对均匀采样 9B 进度高出 4.7 个百分点", "source_url": "https://arxiv.org/abs/2611.24154v1"}]
---

<a id="digest-872cf1b4ef28f7aa"></a>
# Game2Player 拆解：Builder + 双玩家协同除错管线与 \$0.13/小时代码轨迹扩增飞轮

2026-11-18 · UIUC & UCSB (Tong Zhang / Huan Zhang Lab) · arXiv:2611.24154 · 有来源缺口

[本地原件归档](../../../raw/872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10) · 固定材料版本 `digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10@1` · [一手原站](https://arxiv.org/abs/2611.24154v1)

## 观点

- 观点：Game2Player 通过「Builder 环境封装 + VLM/代码双玩家协同除错」管线，将可验证游戏轨迹边际采集成本由 VLM 在线推演的 \$54.7/小时压至代码策略重放的 \$0.13/小时，但仍依赖闭源强模型构建且局限于暂停时钟回合制。
- 定义：UIUC（Tong Zhang、Huan Zhang 课题组）与 UCSB 等机构提出的视觉智能体游戏经验扩展框架（arXiv:2611.24154v1），以双接口 State API 隔离探针与可见观测，实现免人工打分。
- 背景与归属：2026-11-18 学术论文，开源代码与 4B/9B 模型，聚焦小参数 VLM 蒸馏增益。

## 机制与关键实证

1. 双接口与协同闭环：Builder 依托 Unity WebGL、Flash、Godot、PICO-8 等七大引擎技能库包装离线网页游戏，State API 下分评测状态探针与仅暴露屏幕可见坐标的玩家观测；VLM Player 与 Coding Player 试玩并提交缺陷报告与观测请求，Builder 回放核实并修复至清零。
2. 规模与成本剪刀差：建成 568 款游戏、3,436 个任务（50 款/287 任务划为 PlayerBench），录制 15.7K 轨迹（306.58 小时）。Coding Player 贡献 12.9K 条（217.69 小时，成功率 96.5%），重采样后占 1,563.6K 样本的 87.7%；VLM Player 贡献 2.9K 条（88.89 小时，成功率 21.8%），占 12.3%。GPT-6.1 Sol 写代码策略一次性成本 \$10.8，后续 \$0.13/小时录 7,775 步，对比 VLM \$54.7/小时录 354 步，超 12 分钟即具经济优势。
3. 微调与消融表现：经进度加权 SFT（1.56M 样本，8 张 80GB GPU 单轮 9,237 步），Game2Player-4B/9B 在 PlayerBench 进度达 31.1%/31.2%（基座 15.9%/14.3%），GameWorld 达 49.5%/53.1%（基座 26.9%/30.0%）；开启 thinking 为 9B 在 GameWorld 带来 +19.2 个百分点增益。

## 交叉核查与口径边界

- 本工作台核查：\$10.8 除以每小时差额 \$54.57 得 11.9 分钟，与论文 12 分钟盈亏平衡点吻合；换用 GPT-6.1 Sol 任 Builder 时有无报告均建成 136/145（93.8%）正确环境，报告仅把代码通关数由 62 抬至 82。
- 本工作台推断：Game2Player-9B 在 PlayerBench（31.2%）仍远低于 GPT-6.1 Sol（62.7%），全量仅对 287 个测试任务做人工零错审计；若打通实时控制，代码回放范式可外溢至计算机操作代理。

---

## 原文摘录与一手信源存证

> Games are a rich testbed for visual agents, demanding perception, long-horizon planning, and precise control. However, collecting human gameplay is costly, and learning from gameplay videos requires inferring missing actions.
> — 原文摘录，文字段落 1；证据 `digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10-excerpt-1@1`

一手材料：

- Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development · Tong Zhang · [原站](https://arxiv.org/abs/2611.24154v1) · [主体档案：Game2Player](../entities/companies/Game2Player.md) / [主体档案：Feng Luo](../entities/people/Feng%20Luo.md) / [主体档案：Huan Zhang](../entities/people/Huan%20Zhang.md) · [本地原件](../../../raw/872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10)
  材料版本 `digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10@1`；获取方式 `tg_approved_rss_full_text`。
  > Games are a rich testbed for visual agents, demanding perception, long-horizon planning, and precise control. However, collecting human gameplay is costly, and learning from gameplay videos requires inferring missing actions. — 原文提取

归属与范围：UIUC 与 UCSB 等机构在 arXiv:2611.24154v1 提出 Game2Player 框架：由 Builder 封装网页游戏并暴露状态探针（state probe）与玩家观测（player observation），联合 VLM Player 与实时运行 Python 策略的 Coding Player 进行「环境—玩家协同开发（Environment-Player Co-Development）」，把玩的过程同时转化为环境除错与轨迹采集。流水线共构建 568 个经验证网页游戏环境、3,436 个任务，录制 15.7K 条轨迹（306.58 小时、经分段过滤重采样得 1.56M 训练样本，其中 Coding Player 占 87.7%、VLM Player 占 12.3%），并留出 50 款游戏（287 任务）组成 PlayerBench。通过 Progress-weighted SFT（进度加权监督微调）训练 Qwen3.5-9B，Game2Player-9B 在 PlayerBench 的进度由 14.3% 提升至 31.2%（成功率 5.2% 升至 15.0%），在外部独立基准 GameWorld 上由 30.0% 提升至 53.1%（成功率 13.5% 升至 29.4%）。

来源缺口：

- `not_disclosed`：环境构建与数据录制依赖闭源前沿模型（GPT-6.1 Terra / GPT-6.1 Sol 作为 Builder 与主要 Player，Claude Haiku 5.5 贡献 72.53 小时 VLM 轨迹），开源仅发布 4B/9B SFT 策略权重，未验证开源模型独立承担 Builder 的可用率与稳定复现率。 [线索](https://arxiv.org/abs/2611.24154v1)
- `pending_verification`：VLM Player 采集与 PlayerBench / GameWorld 评测均在「每次决策暂停游戏时钟」设定下进行（100 步预算），未衡量实时无暂停下的时延退化；且微调仅在冻结视觉编码器的 Qwen3.5-4B/9B 上验证 Progress-weighted SFT，未包含基于自建 568 个环境的在线 RL 对照。 [线索](https://arxiv.org/abs/2611.24154v1)

[返回赛道总览](../赛道总览.md#digest-872cf1b4ef28f7aa) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
