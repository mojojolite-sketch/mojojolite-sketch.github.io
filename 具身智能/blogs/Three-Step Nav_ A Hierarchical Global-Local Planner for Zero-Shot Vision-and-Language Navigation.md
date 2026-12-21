---
title: "Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation"
type: blog_digest
sector: "具身智能"
source: "arXiv:2604.26946v2 (AISTATS 2026) · USC & NVIDIA Research"
published_at: "2026-04-29"
raw_sha256: "798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99"
material_version: "digest-material-798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99@1"
origin_url: "https://arxiv.org/abs/2604.26946v2"
trigger_source: "Yunhao Ge"
trigger_url: "https://arxiv.org/abs/2604.26946v2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9001
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Three-Step Nav 三视图分层导航规划器", "entity": "University of Southern California", "mechanism": "免微调挂载于 Open-Nav TRM 航点预测器之上，循环执行 Look Forward 地标拆分、Look Now 候选视角对齐与 Look Backward 轨迹回放（触发 continue/stay/backtrack/look-around 四元技能）。", "metric_or_tradeoff": "GPT-5 在 R2R-CE 100 回合达 SR 34% / SPL 29.12%（较纯局部视图 20% 升 14 pct），但未验证开源端侧模型及实体机器人动态避障延迟。", "source_url": "https://arxiv.org/html/2604.26946v2"}]
---

<a id="digest-798da790a73787a9"></a>
# Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation

2026-04-29 · arXiv:2604.26946v2 (AISTATS 2026) · USC & NVIDIA Research · 有来源缺口

[本地原件归档](../../../raw/798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99) · 固定材料版本 `digest-material-798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99@1` · [一手原站](https://arxiv.org/abs/2604.26946v2)

## 观点
- 观点：Three-Step Nav 在冻结 GPT-5 上借「前瞻拆解 + 局部对齐 + 轨迹回放审计」协议将 R2R-CE 零样本 SR 从 20% 拉至 34%、SPL 提至 29.12%，证明显式进度核验是长程导航短板之一。但其强依赖闭源 GPT-5、仅测 100 回合静态仿真且缺延迟与 Token 账本，短期难直接端侧部署。
- 定义：面向连续环境零样本视觉语言导航（VLN-CE）的免训练分层全局—局部规划器（AISTATS 2026，`arXiv:2604.26946v2`）。
- 背景与归属：USC（Wanrong Zheng、Laurent Itti）与 NVIDIA Research 时期 Yunhao Ge 合作，NEI/NSF 资助，MIT 开源 `ZoeyZheng0/ThreeStepNav`。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 2: Illustration of the overall pipeline of the proposed methodology. We have t…](assets/auto_pdf_798da790_fig2.webp)
![原论文 p.4 · Figure 3: One successful example in the R2R-CE dataset. (a) Look now. Display the cur…](assets/auto_pdf_798da790_fig3.webp)
<!-- primary-visual-gallery:end -->

## 三视图协议与 Open-Nav 底座

- 底座管线：输入 12 张 30° 拼成的 360° 全景 RGB-D（RGB 224×224、Depth 256×256，判定阈值 3.0 m，MAX_EPISODE_STEPS=8），经 `gibson-2plus-resnet50.pth` 与 TRM 航点预测器输出候选点，可选 RAM 与 SpatialBot-3B 补局部语义。
- 三步协同：Look Forward 切分原子子指令并抽持久地标；Look Now 对齐局部方向截图选航点并估距；Look Backward 汇总已访地标与距离交 MLLM 审计，调用 `continue`、`stay`、`backtrack` 或 `look-around` 四元技能。

## 基准与消融对照（100 回合子集）

| 基准与方法 | 路线 | NE (m) | nDTW | OSR | SR (%) | SPL (%) |
| --- | --- | --- | --- | --- | --- | --- |
| R2R-CE：BEVBert / ETPNav | 有监督 | 5.13 / 5.15 | 61.40 / 61.15 | 64 / 58 | 60 / 52 | 53.41 / 52.18 |
| R2R-CE：Open-Nav / SmartWay | 零样本 | 6.70 / 7.01 | 45.79 / — | 23 / 51 | 19 / 29 | 16.10 / 22.46 |
| R2R-CE：Three-Step Nav（GPT-5） | 零样本 | 5.87 | 57.70 | 39 | 34 | 29.12 |
| RxR-CE：ETPNav | 有监督 | 5.64 | 61.9 | — | 54.8 | 44.9 |
| RxR-CE：AO-Planner / CA-Nav | 零样本 | 10.75 / 10.37 | 33.1 / 13.5 | — | 22.4 / 19.0 | 15.1 / 6.0 |
| RxR-CE：Three-Step Nav（GPT-5） | 零样本 | 9.21 | 45.7 | — | 22.0 | 16.1 |

## 核查边界

- 消融归因（本工作台核查）：R2R-CE 仅用 Look Now 为 SR 20%，加 Look Forward 升至 28%（+8 pct），再加 Look Backward 达 34%（+6 pct）；但 OSR 仅 39%（低于 SmartWay 51%），探索偏保守，且 RxR-CE SR（22.0%）未超 AO-Planner（22.4%），距有监督方法仍差逾 30 pct。
- 闭源依赖（本工作台推断）：骨干由 GPT-5（34%）降至 GPT-4o（28%）与 GPT-4v（26%）；仓库列出的本地模型（qwen3-vl:32b 等）均无成绩，亦未测实体机器人与动态障碍。

---

## 原文摘录与一手信源存证

> Abstract:Breakthrough progress in vision-based navigation through unknown environments has been achieved by using multimodal large language models (MLLMs).
> — 原文摘录，文字段落 1；证据 `digest-material-798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99-excerpt-3@1`

一手材料：

- Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation (Full Paper HTML) · University of Southern California · [原站](https://arxiv.org/html/2604.26946v2) · [主体档案：University of Southern California](../entities/labs/University%20of%20Southern%20California.md) / [主体档案：Laurent Itti](../entities/people/Laurent%20Itti.md) / [主体档案：Wanrong Zheng](../entities/people/Wanrong%20Zheng.md) · [本地原件](../../../raw/5d779032d69ce8474539e2bc7ab988bee69ebbcec1681b8f4b1e3a1cf4ede79c)
  材料版本 `digest-material-5d779032d69ce8474539e2bc7ab988bee69ebbcec1681b8f4b1e3a1cf4ede79c@1`；获取方式 `http_full_text`。
  > (a) Prior LLM-core planners rely only on the current RGB-D view and textual action history, often misjudging progress and getting distracted by irrelevant objects. — 原文提取
  > Breakthrough progress in vision-based navigation through unknown environments has been achieved by using multimodal large language models (MLLMs). — 原文提取
- ZoeyZheng0/ThreeStepNav Official GitHub Repository · ZoeyZheng0 · [原站](https://github.com/ZoeyZheng0/ThreeStepNav) · [主体档案：ZoeyZheng0](../entities/people/ZoeyZheng0.md) · [本地原件](../../../raw/a45ff8f0ad08106334162cab7520ef163f8268bedabf9f3f8ddefb2b8bcc31e2)
  材料版本 `digest-material-a45ff8f0ad08106334162cab7520ef163f8268bedabf9f3f8ddefb2b8bcc31e2@1`；获取方式 `http_full_text`。
  > Zero-shot Vision-and-Language Navigation (VLN) agents powered by multimodal large language models still tend to drift off course, halt prematurely, and achieve low overall success rates. — 原文提取
  > — extract global landmarks from the instruction and sketch a coarse plan. — 原文提取

归属与范围：已抓取 arXiv:2604.26946v2 HTML 全文（47,984 字符）及开源仓库 github.com/ZoeyZheng0/ThreeStepNav（AISTATS 2026, PMLR Vol. 300, pp. 4645–4653）。论文由南加州大学 Wanrong Zheng、Laurent Itti 与时任 NVIDIA Research 的 Yunhao Ge（现已离任任 Dream Labs 联合创始人兼 CTO）合作发表，在 Open-Nav VLN-CE 航点预测管线上构建免微调三阶段循环（Look Forward 分解指令与地标、Look Now 对齐当前全景候选项与子目标并估计距离、Look Backward 回放已访航点触发 continue/stay/backtrack/look-around 自纠）。基于 GPT-5 在 R2R-CE val-unseen（100 采样回合）取得 SR 34%、SPL 29.12%、NE 5.87m、nDTW 57.70（较强零样本基线 SmartWay 提升 5 pct SR / 6.66 pct SPL，较 Open-Nav 降 12.4% NE）；在 RxR-CE（100 回合）取得 SR 22.0%、SPL 16.1%、nDTW 45.7、NE 9.21。局限在于全为 Habitat 静态仿真 100 回合子集、依赖闭源 GPT-5 API（切 GPT-4o 降 6 pct SR）且未披露单回合延迟与 Token 成本。

来源缺口：

- `not_disclosed`：实验仅在 Habitat / Matterport3D 静态仿真环境运行，且仅截取 R2R-CE val-unseen 100 回合与 RxR-CE 英文 val-unseen 随机 100 回合子集（非全量验证集），未开展任何实体机器人真机测试或动态障碍物测试；此外 R2R-CE 上 OSR（39%）显著低于基线 SmartWay（51%）与 CA-Nav（48%），RxR-CE 上 SR（22.0%）略低于 AO-Planner（22.4%）。 [线索](https://arxiv.org/html/2604.26946v2)
- `not_disclosed`：论文与开源仓库未披露 GPT-5（gpt-5-2025-08-07）单回合平均 API 耗时、Token 消耗与回溯（backtrack / look-around）触发频次分布；虽 README 列出 Ollama 本地开源模型接入（如 qwen3-vl:32b、llama3.2-vision:90b），但全文未提供任何开源/端侧小模型的定量评测成绩。 [线索](https://github.com/ZoeyZheng0/ThreeStepNav)

[返回赛道总览](../赛道总览.md#digest-798da790a73787a9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
