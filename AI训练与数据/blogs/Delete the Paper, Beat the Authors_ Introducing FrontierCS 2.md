---
title: "Delete the Paper, Beat the Authors: Introducing FrontierCS 2"
type: blog_digest
sector: "AI训练与数据"
source: "BAIR (Berkeley AI Research) · FrontierCS 2"
published_at: "2026-12-02"
raw_sha256: "a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860"
material_version: "digest-material-a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860@1"
origin_url: "https://bair.berkeley.edu/blog/2026/12/02/fcs2/"
trigger_source: "BAIR (Berkeley AI Research)"
trigger_url: "https://bair.berkeley.edu/blog/2026/12/02/fcs2/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.8431
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "occupational_real_bench", "system": "FrontierCS 2 Pumpkin 隔离科研评测架构", "entity": "BAIR (Berkeley AI Research)", "mechanism": "从 48 篇顶会论文仓库删除核心贡献并保留其余依赖，使用 Pumpkin 分离 Agent 无网沙盒与 Judge 裁判沙盒，开发集即时反馈但仅对 Agent 选定的最终补丁做一次全指标全负载隐藏集验收。", "metric_or_tradeoff": "5 小时墙钟预算，要求最终补丁在全部指标与全部隐藏工作负载上同时击败原作者实现；20 模型快照由 Claude Opus 5.5 以 28/48（58%）居首，单次全套约 1400 美元。", "source_url": "https://bair.berkeley.edu/blog/2026/12/02/fcs2/"}, {"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "FrontierCS Capabilities Index (FCI) 能力校准尺度", "entity": "BAIR (Berkeley AI Research)", "mechanism": "复刻 Epoch AI 的 ECI 项目反应理论模型，联合拟合单指标超越情况与相对人类基线得分差值，同时保留逾 100 项私有防污染任务。", "metric_or_tradeoff": "以 Kimi K2.7 为 5 分锚点且每 10 分对应 1 个 logit；消除平均值掩盖单指标回归，但二元通过位仍未对电路面积等侧向代价记账。", "source_url": "https://frontier-cs.org/"}]
---

<a id="digest-a90cf97e5230c7e3"></a>
# Delete the Paper, Beat the Authors: Introducing FrontierCS 2

2026-12-02 · BAIR (Berkeley AI Research) · FrontierCS 2 · 有来源缺口

[本地原件归档](../../../raw/a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860) · 固定材料版本 `digest-material-a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860@1` · [一手原站](https://bair.berkeley.edu/blog/2026/12/02/fcs2/)

## 观点
- 观点：==2026-12-02 博客 20 模型快照中 Claude Opus 5.5 以 28/48（58.3%）居首，12-03 官网 26==模型榜单 GPT-6.2 Astra（Codex CLI）升至 32/48（66.7%，FCI 61.9），早期 12 模型测试 16 项零通过；单次提交须击败全部指标与隐藏负载，且耦合 Harness 与预算。
- 定义：FrontierCS 2（arXiv:2610.29932）是 BAIR 联合普林斯顿等高校发布的减法式科研编程基准，删去论文仓库核心代码，在 Pumpkin 双沙盒 5 小时预算下评估智能体能否重写并全面超越原作者。
- 背景与归属：BAIR 及 61 位学者发布，Modal 赞助算力，FCI 复用 Epoch AI ECI，学术开源无模型商绑定。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: FrontierCS 2. Each task removes a paper’s key contribution; agents must bea…](assets/auto_pdf_a90cf97e_fig1.webp)
![原论文 p.3 · Figure 2: Pass rate. Share of each agent’s runs whose final submission beats the huma…](assets/auto_pdf_a90cf97e_fig2.webp)
![原论文 p.7 · Figure 3: FrontierCS 2 task building. We delete the paper’s contribution from its own…](assets/auto_pdf_a90cf97e_fig3.webp)
![原论文 p.8 · Figure 4: FrontierCS 2 judge. Each colored box is a sandbox. The agent’s sandbox reac…](assets/auto_pdf_a90cf97e_fig4.webp)
![原论文 p.9 · Figure 5: Pass rate and cost. Each point is one agent: pass rate on the y-axis agains…](assets/auto_pdf_a90cf97e_fig5.webp)
![原论文 p.10 · Figure 6: Final score against the human reference. Each faint point is one run’s fin…](assets/auto_pdf_a90cf97e_fig6.webp)
![原论文 p.11 · Figure 7: FrontierCS Capabilities Index. Each bar shows an agent’s FCI from 0 with i…](assets/auto_pdf_a90cf97e_fig7.webp)
![原论文 p.12 · Figure 8: Test-time scaling. FCI of each agent against the cost budget per run, in U…](assets/auto_pdf_a90cf97e_fig8.webp)
![原论文 p.13 · Figure 9: QuarterPIR bytes per lookup. Bytes per private lookup on the 67-million-en…](assets/auto_pdf_a90cf97e_fig9.webp)
![原论文 p.14 · Figure 10: BBQ clock period and circuit size. Each point is one agent’s circuit on t…](assets/auto_pdf_a90cf97e_fig10.webp)
![原论文 p.15 · Figure 11: SVG-EAR time and PSNR. Each run’s mean time per clip and mean PSNR agains…](assets/auto_pdf_a90cf97e_fig11.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
传统编程与算法评测多以孤立题面或跨用例均值打分为主，这一基线范式在衡量前沿科研工程能力时存在两类突出失真。第一类失真是平均值掩盖单点退化：当评测仅汇总跨样本平均分时，模型可以在简单负载上刷出高分以对冲复杂负载上的明显劣化，从而在榜单上占据前列，却无法满足真实科研论文复现与系统上线所需的全负载稳定性。

FrontierCS 2 的实测记录直接暴露了这一痛点。在 KV Compaction 任务中，Claude Opus 5.5 拿下了全集总分第一，却因 24 篇测试文档中有 2 篇低于参考解基线而被整题判负；在 SVG-EAR 视频稀疏注意力任务中，GPT-6 Astra 通过了 48 项检查中的 43 项，仍因 2 个 Wan 2.1 视频片段未守住质量边界而全题判负。在严格科研标准下，只要存在局部负载退化，补丁即不具备替代原作者实现的可交付性。

第二类失真是将最终得分单一归因于底座模型，忽视外层脚手架（Harness）、重试策略与安全拦截在长程研发任务中的实质权重。在 5 小时墙钟预算内，智能体如何管理上下文、处理编译失败以及应对安全策略触发，往往与模型本身的代码能力同等关键。FrontierCS 2 通过公开各家默认 Harness 搭配与截断记录，将原本隐藏在黑盒背后的系统级变量推到了台前。

## 减法构造机制与 FCI 双期榜单实证
FrontierCS 2 覆盖 13 个计算机科学领域，包含 48 项公开研发任务（另保留逾 100 项私有集以防数据污染）。其核心构造机制采用「减法式出题」：保留顶会论文的原始工程代码仓库与运行框架，精准删去核心贡献代码（例如 ECCV 2026 论文 SVG-EAR 任务即删去误差感知注意力类及 3 个核心例程），要求智能体在真实科研代码库约束下从零重写并全面超越原作者的参考实现。

评测由 Pumpkin 编排双沙盒执行：智能体运行在无外网的代码沙盒中，独立的 Judge 沙盒独占参考解与隐藏测试集。在 5 小时墙钟预算内，智能体可反复向开发集提交补丁并获取脱敏得分；预算结束前，智能体必须自行选定唯一一份最终补丁接受隐藏集一次性评分，且必须在每一个指标、每一个隐藏负载上全面战胜参考解。以 SVG-EAR 为例，最终补丁须同时满足延迟不超过参考解 0.96x、每个片段 PSNR 落差不超过 0.25 dB、SSIM 不超过 0.01、LPIPS 不超过 0.005。

在能力标尺设计上，团队复刻 Epoch AI 的 ECI 项目反应模型，联合拟合模型能力指数 FCI 与任务难度指数 FDI，将 Kimi K2.7 固定锚定为 5 分，每 10 分对应 1 个 logit 差异。对照 2026-12-02 博客 20 模型快照与 12-03 官网 26 模型实时榜单，核心梯队表现与成本效率如下表所示：

| 模型（搭配 Harness） | 所属机构 | 通过任务（/48） | 通过率 | FCI（90% 置信区间） | 单次均值成本（美元） | 口径备注 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| GPT-6.2 Astra（Codex CLI） | OpenAI | 32 | 66.7% | 61.9 [52.4, 73.1] | \$26.29 | 12-03 榜单新增榜首 |
| Claude Opus 5.5（Claude Code） | Anthropic | 28 | 58.3% | 53.7 [44.4, 63.9] | \$20.04 | 12-02 博客领跑（全套 48 题约 \$1,400） |
| Gemini 4 Neon（Antigravity） | Google | 27 | 56.3% | 57.0 [48.7, 67.5] | \$26.21 | 22 题被 Harness 截断（20 题含 1h 安全审查），截断题按 Pi 补测 |
| Gemini 4 Carbon（Antigravity） | Google | 26 | 54.2% | 53.8 [42.5, 66.0] | \$9.44（复审 \$30.37） | 按 Argon 费率估算 |
| GPT-6.2 Sol（Codex CLI） | OpenAI | 26 | 54.2% | 53.1 [42.6, 65.6] | \$2.08 | 12-03 新增高性价比档 |
| Gemini 4 Argon（Antigravity） | Google | 26 | 54.2% | 50.2 [41.1, 60.9] | \$7.73（复审 \$11.82） | Structured LWE 因拒绝重试耗尽中断 |
| Claude Sonnet 5.5（Claude Code） | Anthropic | 24 | 50.0% | 52.8 [41.5, 67.1] | \$16.61（39 题统计） | 与 Opus 5.5/Carbon 同置信区间 |
| GPT-6 Astra（Codex CLI） | OpenAI | 22 | 45.8% | 51.2 [42.4, 62.3] | \$17.48 | 博客快照 FCI 48.6 |
| GPT-6.1 Terra / Sol（Codex CLI） | OpenAI | 19 / 18 | 39.6% / 37.5% | 44.8 / 44.0 | \$2.78 / \$3.15 | 约 \$3 跑出约 40% 通过率 |
| DeepSeek V4.1 Flash | DeepSeek | 6（1017 版 7） | 12.5%（14.6%） | 28.3（26.3） | \$0.11（\$0.54） | 成本仅 Frontier 约 1/400，极小预算反超 |

从榜单演进与成本效率曲线看，三个特征尤为清晰：其一，头部天花板仍在快速抬升，12-03 新增的 GPT-6.2 Astra 将通过率推高至 66.7%（32/48），较 12-02 领跑的 Claude Opus 5.5（58.3%、28/48）拉开 4 题差距，而早期 12 模型测试中曾有 16 项（三分之一）全员零通过；其二，高性价比档位逼近第一梯队，GPT-6.2 Sol 以单次均值 \$2.08 跑出 54.2%（26/48，FCI 53.1），GPT-6.1 Terra 与 Sol 仅约 \$3 即达成约 40% 通过率；其三，在极小预算区间，DeepSeek V4.1 Flash 以 \$0.11 的单次成本（约为前沿模型 1/400）实现低成本反超。

## 三大补丁病例解剖与侧向代价
团队对代表性任务的补丁代码做了逐行解剖，既展示了前沿模型真实的跨领域创新能力，也暴露了二元通过机制与单维度指标设计下的漏洞。

- QuarterPIR（隐私信息检索）：Muse Wonder 1.0 展现出显著的跨领域算法迁移能力，将存储系统中的 RAID-6 双盘恢复编码结构引入隐私信息检索，在 6,700 万条记录规模下将单次查询通信流量从 1,760 bytes 压降至 1,280 bytes（降幅 27%）。这一病例同时暴露了评分粒度的局限：基准采用的二元通过位只记录「是否击败参考解」，无法在总分中区分微弱压线与 27% 结构性突破的含金量差距。
- BBQ（FPGA 优先队列）：该硬件设计任务呈现明显的侧向代价问题。Gemini 4 Argon 将吞吐量提升至参考解的 1.56x；Claude Opus 5.5 则更进一步，将计数器全部迁移至寄存器以实现单周期整层更新，将吞吐量拉高至 1.84x。然而，由于该题的评测函数未对电路面积施加惩罚，Opus 5.5 的方案同步生成了最大体积的 FPGA 电路，说明当多目标约束未封口时，智能体会沿着未受惩罚的维度激进透支系统资源。
- SVG-EAR（视频稀疏注意力）：早期 12 个模型在该题全员零通过。GPT-6 Astra 在迭代中改用实测误差替代原近似机制，并修正了质心估计偏差，成功拿下 48 项检查中的 43 项，却仍倒在最后 2 个 Wan 2.1 视频片段的严格质量门槛上。该病例凸显了全负载无短板要求下，长尾分布鲁棒性仍是智能体科研编程的攻坚难点。

## 工程边界与可复现条件
解读与复现 FrontierCS 2 榜单时，须明确三项工程与统计边界。第一是「模型 + Harness + 安全策略」强耦合边界：运行日志显示外层系统深度干预了最终结果，包括 Opus 5.5 触发拒绝后由脚手架切换至 Opus 4.8、Gemini 4 Neon 有 22 题被 Antigravity 截断（其中 20 题因 1 小时安全审查耗尽预算）并按 Pi 补测，以及 Gemini 4 Argon 在 Structured LWE 任务上因拒绝重试耗尽而中断。脱离具体 Harness 与安全策略去解读裸模型能力会产生明显偏差。

第二是统计置信区间与成本核算边界：在 90% 置信区间下，Opus 5.5（[44.4, 63.9]）、Gemini 4 Neon（[48.7, 67.5]）、Gemini 4 Carbon（[42.5, 66.0]）、GPT-6.2 Sol（[42.6, 65.6]）与 Claude Sonnet 5.5（[41.5, 67.1]）高度重叠，中段梯队 1–2 题的差距尚不具备显著统计区分度。同时，成本记录存在不齐整之处：Gemini 4 Carbon 按 Argon 费率估算，Claude Sonnet 5.5 仅基于 39 题统计，且 Argon 与 Carbon 在复审中的单次成本分别升至 \$11.82 与 \$30.37，全套 48 题评测预算差异显著。第三是数据防污染与复现门槛：基准保留逾 100 项私有集，完整 5 小时双沙盒评测依赖 Modal 级并发算力，中小团队难以全量复现。

## 交叉核查与口径边界
本工作台核查：2026-12-02 博客 20 模型快照与 12-03 官网 26 模型实时榜单存在口径更迭（GPT-6.2 Astra 与 Sol 为 12-03 新增）；Gemini 4 Neon 22 题截断按 Pi 补测、Opus 5.5 拒绝回退 Opus 4.8 与 Sonnet 5.5 仅统计 39 题成本均直接影响横向可比性，且二元通过位无法量化 QuarterPIR 27% 突破或 BBQ 电路面积透支。

本工作台推断：FrontierCS 2 确立了“全负载无退化”的科研编程硬标尺，但当前 FCI 榜单实质衡量的是模型与默认 Harness、安全审查及预算策略的联合系统效能，选型仍应结合单题成本与多目标约束综合评估。

---

## 原文摘录与一手信源存证

> TL;DR FrontierCS 2 is a benchmark of 48 open-ended R&D tasks across 13 CS domains, from ML systems and HPC to databases, cryptography and robotics. Each task is a real paper’s repository with the contribution removed. The agent gets five hours, a judge that scores every patch on development workloads, and one shot at the hidden suite. It passes only if its final patch beats the authors’ code on every metric and every held-out workload. Across 20 models, Claude Opus 5.5 leads with 28 of 48 tasks passed (58%), with Gemini 4 Carbon and Gemini 4 Argon at 26 and Claude Sonnet 5.5 at 24.
> — 原文摘录，文字段落 1；证据 `digest-material-a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860-excerpt-1@2`

一手材料：

- Delete the Paper, Beat the Authors: Introducing FrontierCS 2 · BAIR (Berkeley AI Research) · [原站](https://bair.berkeley.edu/blog/2026/12/02/fcs2/) · [主体档案：FrontierCS](../entities/companies/FrontierCS.md) / [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) · [本地原件](../../../raw/a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860)
  材料版本 `digest-material-a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860@1`；获取方式 `tg_approved_full_text`。
  > TL;DR FrontierCS 2 is a benchmark of 48 open-ended R&D tasks across 13 CS domains, from ML systems and HPC to databases, cryptography and robotics. Each task is a real paper’s repository with the contribution removed. The agent gets five hours, a judge that scores every patch on development workloads, and one shot at the hidden suite. It passes only if its final patch beats the authors’ code on every metric and every held-out workload. Across 20 models, Claude Opus 5.5 leads with 28 of 48 tasks passed (58%), with Gemini 4 Carbon and Gemini 4 Argon at 26 and Claude Sonnet 5.5 at 24. — 原文提取
- FrontierCS 2: A Benchmark for Computer Science R&D (arXiv:2610.29932) · arXiv · UC Berkeley / Princeton (Qiuyang Mang et al.) · [原站](https://arxiv.org/abs/2610.29932) · [主体档案：Qiuyang Mang](../entities/people/Qiuyang%20Mang.md) · [本地原件](../../../raw/d75f426cf22c7828c98a4322d676862da826e621204231a9690befff80209eac)
  材料版本 `digest-material-d75f426cf22c7828c98a4322d676862da826e621204231a9690befff80209eac@1`；获取方式 `http_full_text`。
  > Can LLM agents make contributions to frontier computer science R&D? We introduce FrontierCS 2, a benchmark of 48 open-ended tasks. We take a paper and the code its authors released and delete the paper's contribution. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- FrontierCS/FrontierCS-2: A Benchmark for Computer Science R&D · FrontierCS (GitHub) · [原站](https://github.com/FrontierCS/FrontierCS-2) · [主体档案：FrontierCS](../entities/companies/FrontierCS.md) · [本地原件](../../../raw/619658687d635bcde3600ab4d4d9ece7cfae82a0f1c0b0b8346f06cf958e17bd)
  材料版本 `digest-material-619658687d635bcde3600ab4d4d9ece7cfae82a0f1c0b0b8346f06cf958e17bd@1`；获取方式 `http_full_text`。
  > Your source for the latest features, improvements, and fixes across GitHub products, all in one place. — 原文提取
  > The event for developers, by developers — talks, workshops, and what’s next for GitHub. — 原文提取
- FrontierCS 2 Official Leaderboard & FCI Methodology (Updated 2026-12-03) · FrontierCS 2 Official Leaderboard · [原站](https://frontier-cs.org/) · [主体档案：FrontierCS](../entities/companies/FrontierCS.md) · [本地原件](../../../raw/225054be1c70fc6fde4ec46961c9c2dd8822a22e68f231d99476d01a37d541e6)
  材料版本 `digest-material-225054be1c70fc6fde4ec46961c9c2dd8822a22e68f231d99476d01a37d541e6@1`；获取方式 `http_full_text`。
  > FrontierCS 2 evaluates AI agents on their ability to do CS research. Each task removes the key contribution of a paper from the code released with it. — 原文提取
  > Gemini 4 Argon (Antigravity): refused requests are retried. In Structured LWE the retries ran out and the run ended, and in CREST refused context summaries were kept cut short. — 原文提取

归属与范围：一手来源为 BAIR 官方博客（2026-12-02，通讯作者 lihanc@berkeley.edu）、arXiv:2610.29932（2026-10-21，Qiuyang Mang 等 61 位作者）、官方榜单 frontier-cs.org（2026-12-03 更新至 26 模型）及开源仓库 github.com/FrontierCS/FrontierCS-2（CC-BY-4.0 / Pumpkin 沙盒）。所有定量得分、FCI 能力指数、单次运行成本与病例剖析均直取上述一手原文与榜单前端数据，已核验 OpenAI/Anthropic/Google/DeepSeek 等模型在 5 小时隔离沙盒下超越原作者代码的真实通过率（20 模型博客快照为 Claude Opus 5.5 领跑 28/48 = 58%；12-03 榜单更新后 GPT-6.2 Astra 达 32/48 = 66.7%、FCI 61.9），并显式记录 100+ 私有集未公开及部分模型 Harness 拒绝/超时回退边界。

来源缺口：

- `not_disclosed`：FrontierCS 2 官方保留的逾 100 项防污染私有任务集（private set）及各模型在隐藏评测集（held-out suite）上的完整逐题原始日志尚未公开（公开轨迹仅覆盖 48 项公开任务与 Hugging Face FrontierCS2/FrontierCS-2-runs 13 个早期正式模型条目）。 [线索](https://huggingface.co/datasets/FrontierCS2/FrontierCS-2-runs)

[返回赛道总览](../赛道总览.md#digest-a90cf97e5230c7e3) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
