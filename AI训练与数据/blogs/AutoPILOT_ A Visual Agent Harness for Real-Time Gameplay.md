---
title: "AutoPILOT: A Visual Agent Harness for Real-Time Gameplay"
type: blog_digest
sector: "AI训练与数据"
source: "UIUC & Georgia Tech (Huan Zhang / Tong Zhang Lab) · arXiv:2611.28202v2"
published_at: "2026-11-20"
raw_sha256: "001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca"
material_version: "digest-material-001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca@1"
origin_url: "https://arxiv.org/abs/2611.28202v2"
trigger_source: "Tong Zhang"
trigger_url: "https://arxiv.org/abs/2611.28202v2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
secondary_topics: ["数据基建与交互RL环境"]
topic_confidence: 0.4755
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "AutoPILOT 三模时序执行脚手架", "entity": "UIUC", "mechanism": "每次模型调用可选原语动作 act、开环宏 run_macro 或无网沙箱闭环 Python 控制器 run(api)（约 0.4s/步读屏），经 6 类唤醒事件交还控制权", "metric_or_tradeoff": "GPT-6.1 Sol 在 AFK-Bench 实时胜率 68.6%（VISTA 38.3%），单局成本 0.89 美元（VISTA 1.50 美元），五分之一总预算即追平 VISTA 最终胜率", "source_url": "https://arxiv.org/abs/2611.28202v2"}, {"layer_id": "evaluation_contamination", "pattern_id": "intuitive_multimodal_eval", "system": "AFK-Bench 实时与暂停双时钟评测基准", "entity": "UIUC", "mechanism": "以 60 秒无操作探针将 120 款网页游戏三分为敌对实时、良性实时与回合制，并在 100 次调用/2000 秒/2000 步预算下对照实时与暂停时钟剥离推理延迟损失", "metric_or_tradeoff": "从暂停切实时后 VISTA 在 AFK-Bench 掉 17.8 点、GameWorld 掉 41.2 点（84.1% 降至 42.9%），AutoPILOT 仅掉 4.5 与 2.9 点（保持 80.0%）", "source_url": "https://arxiv.org/abs/2611.28202v2"}]
---

<a id="digest-001ae372e9cf0733"></a>
# AutoPILOT: A Visual Agent Harness for Real-Time Gameplay

2026-11-20 · UIUC & Georgia Tech (Huan Zhang / Tong Zhang Lab) · arXiv:2611.28202v2 · 有来源缺口

[本地原件归档](../../../raw/001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca) · 固定材料版本 `digest-material-001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca@1` · [一手原站](https://arxiv.org/abs/2611.28202v2)

## 观点

- 观点：AutoPILOT 将视觉智能体从单步按键重构为「运行时编写闭环 Python 控制器 + 事件唤醒接管」，在 AFK-Bench 120 款游戏上将实时胜率翻倍且成本压至五分之一，开源 DeepSeek-V4.1-Flash（39.2%）正面击败单步脚手架下的 GPT-6.1 Sol（38.3%）。
- 定义：UIUC 与 Georgia Tech 提出的无训练三模时序委派视觉脚手架（arXiv:2611.28202v2），支持单步原语、开环宏与 120 秒沙箱闭环控制器动态切换。
- 背景与归属：UIUC（Mark Zhao、Tong Zhang、Huan Zhang 等）与 Georgia Tech、Northwestern 完成。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1 Existing harnesses vs. AutoPILOT on Praxis Fighter X in real time. (a) Exist…](assets/auto_pdf_001ae372_fig1.webp)
![原论文 p.6 · Figure 3 The three environment types of AFK-Bench. Each row shows three of the 40 gam…](assets/auto_pdf_001ae372_fig3.webp)
![原论文 p.9 · Figure 4 Recovery, model-call budget, generation speed and cost. (a) Success within k…](assets/auto_pdf_001ae372_fig4.webp)
![原论文 p.11 · Figure 5 Low vs. high reasoning effort (AutoPILOT and VISTA, real time). Overall suc…](assets/auto_pdf_001ae372_fig5.webp)
<!-- primary-visual-gallery:end -->

## 三模委派与 AFK-Bench 双时钟实测

VISTA 中位延迟 6.1s（GPT-6.1 Sol），画面陈旧且触 100 次上限。AutoPILOT 结合 `act`、`run_macro` 与 120s `python` 控制器（0.4s 步频，6类Wake Events）在 AFK-Bench 领先：

| 模型（低推理） | 脚手架（实时） | 敌对实时 | 良性实时 | 回合制 | 综合胜率 |
| --- | --- | --- | --- | --- | --- |
| GPT-6.1 Sol（3 种子） | VISTA / AutoPILOT | 16.7% / 62.5% | 37.5% / 60.0% | 60.8% / 83.3% | 38.3% / 68.6% |
| Claude Opus 5.5 | VISTA / AutoPILOT | 17.5% / 47.5% | 27.5% / 42.5% | 45.0% / 70.0% | 30.0% / 53.3% |
| DeepSeek-V4.1-Flash | VISTA / AutoPILOT | 10.0% / 40.0% | 25.0% / 30.0% | 25.0% / 47.5% | 20.0% / 39.2% |

同等胜率下 AutoPILOT 仅耗五分之一成本（\$37 vs \$180）；高推理将 Opus 5.5 推至 69.2%；GameWorld（170 题）切实时 VISTA 由 84.1% 暴跌至 42.9%，AutoPILOT 保持 80.0%。

## 交叉核查与口径边界

本工作台核查：敌对首局胜率仅 11.7%，2D 阈值难迁 3D，5 模型仅 1 种子。本工作台推断：慢思考配闭环代码正重塑实时智能体。

---

## 原文摘录与一手信源存证

> Multimodal foundation models can play video games well when the game waits for them, but often fail when it keeps running.
> — 原文摘录，文字段落 1；证据 `digest-material-001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca-excerpt-1@1`

一手材料：

- AutoPILOT: A Visual Agent Harness for Real-Time Gameplay · Tong Zhang · [原站](https://arxiv.org/abs/2611.28202v2) · [主体档案：AutoPILOT](../entities/companies/AutoPILOT.md) / [主体档案：Huan Zhang](../entities/people/Huan%20Zhang.md) / [主体档案：Jiarui Yao](../entities/people/Jiarui%20Yao.md) · [本地原件](../../../raw/001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca)
  材料版本 `digest-material-001ae372e9cf0733a1e6f6f2a4e258c15b2292ad075ffe828ce9c62b7f3f2eca@1`；获取方式 `tg_approved_rss_full_text`。
  > Multimodal foundation models can play video games well when the game waits for them, but often fail when it keeps running. — 原文提取

归属与范围：UIUC 与 Georgia Tech 团队在 arXiv:2611.28202v2 指出多模态大模型在「等待模型思考的暂停环境」与「时钟持续推进的实时环境」之间存在巨大落差，症结在于现有视觉脚手架（如 VISTA）每次模型调用至多输出一个动作，既造成动作按模型延迟（GPT-6.1 Sol 中位 6.1 秒）陈旧失效，又耗尽调用预算。团队提出无训练脚手架 AutoPILOT，在保留 VISTA 视觉检查与记忆工具之上新增两类时序委派工具——开环宏（run\_macro）与沙箱闭环 Python 屏幕控制器（python run(api)，约 0.4 秒/步直接读屏决策），并配合 6 类唤醒事件安全交还控制权；同时构建含 120 款网页游戏、按 60 秒无操作探针三分为「敌对实时 / 良性实时 / 回合制」且支持实时与暂停双时钟对照的 AFK-Bench。实验表明，在相同预算（100 次调用 / 2,000 秒 / 2,000 步）下，GPT-6.1 Sol 配合 AutoPILOT 在 AFK-Bench 实时成功率达 68.6%（VISTA 仅 38.3%），在 GameWorld 实时保持 80.0%（VISTA 从暂停 84.1% 骤降至 42.9%），增益跨闭源与开源模型（DeepSeek-V4.1-Flash、GLM-5.3-Flash、Hy4-flash）成立，并以 VISTA 五分之一的 API 成本达成相同最终胜率。

来源缺口：

- `not_disclosed`：论文项目主页已上线但正文未提供可直接拉取的开源代码库地址，且主表除 GPT-6.1 Sol 跑满 3 个随机种子（360 局）外，Claude Opus 5.5、Qwen4-Max、DeepSeek-V4.1-Flash、GLM-5.3-Flash 与 Hy4-flash 均为节省成本仅评测 1 个种子（1 episode/task）。 [线索](https://arxiv.org/abs/2611.28202v2)
- `pending_verification`：闭环控制器依赖模型编写基于像素颜色/连通域等启发式 Python 代码，在 2D 浏览器游戏表现突出但面对纹理杂乱的 3D 场景尚待验证；此外在敌对实时环境中零重开首局即胜率仅 11.7%（多数胜利依靠失败重开后的控制器迭代），在不可重开的现实高风险控制中适用性受限。 [线索](https://arxiv.org/abs/2611.28202v2)

[返回赛道总览](../赛道总览.md#digest-001ae372e9cf0733) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
