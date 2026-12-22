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

- 观点：==Game2Player 以「Builder 环境封装 + VLM/代码双玩家除错」将游戏轨迹边际成本从 \$54.7/h 压至 \$0.==13/h，但仍依赖闭源强模型且限于暂停时钟回合制。
- 定义：UIUC/UCSB 视觉智能体游戏扩展框架（arXiv:2611.24154v1），以双接口 State API 隔离探针与可见观测。
- 背景与归属：2026-11-18 论文，开源代码与 4B/9B 模型。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1 Game2Player turns 568 in-the-wild web games into verifiable environments wit…](assets/auto_pdf_872cf1b4_fig1.webp)
![原论文 p.5 · Figure 2 Overview of Game2Player. The Scout selects games from web portals (top). In…](assets/auto_pdf_872cf1b4_fig2.webp)
![原论文 p.6 · Figure 3 Two players on the same task and one training format. The code policy reads…](assets/auto_pdf_872cf1b4_fig3.webp)
![原论文 p.7 · Figure 4 The Game2Player collection and its training data. The 568 games cover divers…](assets/auto_pdf_872cf1b4_fig4.webp)
![原论文 p.8 · Figure 5 Progress-weighted sampling. Actions receive weights from progress and repeti…](assets/auto_pdf_872cf1b4_fig5.webp)
![原论文 p.9 · Figure 6 Task outcomes of co-development on 20 games and 145 frozen tasks, with a GPT…](assets/auto_pdf_872cf1b4_fig6.webp)
![原论文 p.9 · Figure 7 Recording gameplay with GPT-6.1 Sol. The cost of recording gameplay for one…](assets/auto_pdf_872cf1b4_fig7.webp)
![原论文 p.11 · Figure 8 Base and Game2Player models with thinking on and off. Progress (top) and su…](assets/auto_pdf_872cf1b4_fig8.webp)
![原论文 p.12 · Figure 10 Training data and training steps. Progress and success on PlayerBench and…](assets/auto_pdf_872cf1b4_fig10.webp)
![原论文 p.13 · Figure 11 Qwen3.5-4B and Game2Player-4B on four held-out PlayerBench tasks, with thi…](assets/auto_pdf_872cf1b4_fig11.webp)
<!-- primary-visual-gallery:end -->

## 机制与关键实证

1. 闭环封装：Builder 借 Unity WebGL/Flash/Godot/PICO-8 等七类技能包装离线网页游戏，VLM 与 Coding Player 协同报错并修复至清零。
2. 规模与成本：建成 568 游戏/3,436 任务（PlayerBench 50 款/287 任务），录 15.7K 轨迹（306.58h）；Coding 贡献 12.9K 条（96.5% 成功率，占 1,563.6K 样本 87.7%），VLM 占 12.3%。GPT-6.1 Sol 写代码一次性 \$10.8，后续 \$0.13/h（7,775 步）对比 VLM \$54.7/h（354 步），超 12 分钟即回本。
3. 微调表现：进度加权 SFT 后，Game2Player-4B/9B 在 PlayerBench 达 31.1%/31.2%（基座 15.9%/14.3%），GameWorld 达 49.5%/53.1%（基座 26.9%/30.0%）；thinking 为 9B 增 +19.2 pp。

## 交叉核查与口径边界

本工作台核查：\$10.8/\$54.57=11.9 分钟吻合 12 分钟盈亏点；GPT-6.1 Sol 建正确环境均 136/145（93.8%），报告仅将代码通关由 62 抬至 82。本工作台推断：9B 仍远低于 GPT-6.1 Sol（62.7%），仅 287 测试任务经人工零错审计。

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
