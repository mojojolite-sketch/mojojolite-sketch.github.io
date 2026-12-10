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

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇解析 BAIR（Berkeley AI Research）联合普林斯顿等高校发布的 FrontierCS 2 评测基准（arXiv:2610.29932，开源仓库 FrontierCS/FrontierCS-2），该基准采用「从已发表顶会论文原始仓库中删去核心贡献代码、仅保留依赖框架」的减法任务设计，在 Pumpkin 隔离双沙盒（5 小时墙钟预算）下评估智能体能否重写并全面超越原作者在隐藏负载上的实测表现。
- 背景与归属（口径与利益相关方披露）：一手发布主体为 BAIR 及 FrontierCS 团队（通讯作者 Hanchen Li / Qiuyang Mang / Wenhao Chai，指导教授包括 Ion Stoica、Matei Zaharia、Joseph E. Gonzalez、Alvin Cheung 等 61 位学者）；项目算力由 Modal 主赞助，并获 Kaggle、Laude Institute Slingshot、Scale AI、Handshake 与 Snorkel AI 支持，能力尺度 FCI 复用 Epoch AI 的 ECI 开源方法；论文、开源代码与榜单数据以学术开源协议发布，无商业模型站台利益绑定。
- 核心实证与边界：2026-12-02 博客发布的 20 模型快照中，Claude Opus 5.5（Claude Code）以 28/48 项通过（58%）居首，Gemini 4 Carbon 与 Gemini 4 Argon 各过 26 项，Claude Sonnet 5.5 过 24 项，GPT-6 Astra 过 22 项，论文早期 12 模型测试中有 16 项（占三分之一）零模型通过；2026-12-03 官网实时榜单扩展至 26 模型，GPT-6.2 Astra（Codex CLI）升至 32/48（66.7%，FCI 61.9）。核心边界在于单次提交必须击败全部指标与全部隐藏负载（48 项公开集之外另有逾 100 项私有集未公开），且评测高度耦合模型配套 Harness 与预算上限。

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

### 一、任务构造机制与全指标全负载通过门槛

1. 减法构造与 Pumpkin 双沙盒隔离：FrontierCS 2 覆盖 13 个计算机科学领域共 48 项公开研发任务（涵盖 MLSys、HPC、Architecture、Network、Database、Cryptography、Security、Robotics、Machine Learning、Programming Languages、Software Engineering、Theory 与 Bioinformatics，多源自 VLDB、SIGMOD、NSDI、POPL、PLDI、PPoPP、SC、ECCV 等顶会）。每项任务保留原论文完整代码库并删除贡献函数（以 ECCV 2026 视频稀疏注意力 SVG-EAR 为例，删去误差感知注意力类及聚类均值、精确簇对选择与其余估算 3 个核心例程），仅允许智能体修改原文件。运行时采用 Pumpkin 编排，Agent 持有无外网权限的代码沙盒（GPU 任务可临时租用开发 GPU），Judge 独立掌握评估器、原作者参考解（Human Reference）及隐藏测试集。
2. 5 小时迭代与「严苛全通过」判定：智能体拥有 5 小时墙钟预算，可随时向开发集提交补丁并获取脱敏得分及达标负载计数（不泄露参考解分数或原始评估日志），结束时须自行选定唯一最终补丁接受隐藏集一次性评分（不回溯挑选开发集历史最高分）。通过条件要求最终补丁在每一个指标、每一个隐藏负载上均战胜人类参考解——例如 SVG-EAR 要求延迟不超过参考解 0.96 倍，且每个隐藏视频片段的 PSNR 落差不超过 0.25 dB、SSIM 不超过 0.01、LPIPS 不超过 0.005。
3. 平均值掩盖单点退化（本工作台核查）：✅ BAIR 披露多数总分超过参考解的运行仍在局部指标失败，例如在 KV Compaction 任务上，Claude Opus 5.5 综合总分位居榜首且高于参考解，但在 24 篇文章中有 2 篇准确率低于参考线，整轮仍判定失败；同理，在 SVG-EAR 上 GPT-6 Astra 平均画质与速度均优于参考解，通过 48 项检查中的 43 项，却因 2 个 Wan 2.1 视频片段失守而全题判负。

### 二、能力尺度 FCI、双期榜单对比与成本效率曲线

为了克服纯通过率在顶部饱和与抹平难度的缺陷，团队复刻 Epoch AI 的 ECI 项目反应模型拟合 FrontierCS Capabilities Index（FCI）与任务难度指数 FDI（以 Kimi K2.7 固定为 5 分，每 10 分对应 1 个 logit）。联合对照 2026-12-02 博客正文快照与 2026-12-03 官网 26 模型实时榜单数据如下：

| 模型（搭配 Harness） | 所属机构 | 通过任务（/48） | 通过率 | FCI（90% 置信区间） | 单次均值成本（美元） | 口径备注（本工作台核查） |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| GPT-6.2 Astra（Codex CLI） | OpenAI | 32 | 66.7% | 61.9 [52.4, 73.1] | \$26.29 | 12-03 榜单新增榜首（未入 12-02 博客 20 模型快照） |
| Claude Opus 5.5（Claude Code） | Anthropic | 28 | 58.3% | 53.7 [44.4, 63.9] | \$20.04 | 12-02 博客领跑（博客快照 FCI 51.3，全套 48 题 API 约 \$1,000 + GPU \$300 + CPU \$100） |
| Gemini 4 Neon（Antigravity） | Google | 27 | 56.3% | 57.0 [48.7, 67.5] | \$26.21 | ⚠️ 22 题被 Antigravity Harness 截断（20 题含约 1 小时安全审查耗尽 5h），截断题按 Pi 补测展示 |
| Gemini 4 Carbon（Antigravity） | Google | 26 | 54.2% | 53.8 [42.5, 66.0] | \$9.44（复审 \$30.37） | 博客快照 FCI 51.0；无公开定价，按 Gemini 4 Argon 费率估算 |
| GPT-6.2 Sol（Codex CLI） | OpenAI | 26 | 54.2% | 53.1 [42.6, 65.6] | \$2.08 | 12-03 新增高性价比档，成本不足 Astra 十分之一 |
| Gemini 4 Argon（Antigravity） | Google | 26 | 54.2% | 50.2 [41.1, 60.9] | \$7.73（复审 \$11.82） | 博客快照 FCI 48.4；Structured LWE 因拒绝重试耗尽中断 |
| Claude Sonnet 5.5（Claude Code） | Anthropic | 24 | 50.0% | 52.8 [41.5, 67.1] | \$16.61（39 题统计） | 博客快照 FCI 50.7；与 Opus 5.5 / Carbon 处于同置信区间 |
| GPT-6 Astra（Codex CLI） | OpenAI | 22 | 45.8% | 51.2 [42.4, 62.3] | \$17.48 | 博客快照 FCI 48.6 |
| GPT-6.1 Terra / Sol（Codex CLI） | OpenAI | 19 / 18 | 39.6% / 37.5% | 44.8 / 44.0 | \$2.78 / \$3.15 | 博客点名约 \$3 跑出约 40% 通过率的性价比档 |
| DeepSeek V4.1 Flash（DeepSeek Harness） | DeepSeek | 6（1017 版 7） | 12.5%（14.6%） | 28.3（26.3） | \$0.11（\$0.54） | 成本仅 Frontier 簇约 1/400，极小预算上限下排名反超 |

- 预算敏感与 Harness 归因（本工作台核查）：✅ 模型排名随单次成本预算上限剧烈切换（超时截断直接记 0 分）——极低预算下 DeepSeek V4.1 Flash 领先（单次仅约 \$0.11，约合十分之一美元），高预算下 Claude Opus 5.5（全套 48 题约 \$1,400 含 \$1,000 API、\$300 GPU 与 \$100 CPU）及 GPT-6.2 Astra 占优；同时 FrontierCS 官网披露多起 Harness 干预（Claude Opus 5.5 在 Progent 触发拒绝后自动切换为 Claude Opus 4.8，Gemini 4 Neon 因安全审查耗时 1 小时触发 20 题超时），证明评测实际衡量「模型 + Harness + 安全策略」联合体。

### 三、三大补丁病例深度解剖与指标漏洞审计

1. QuarterPIR（密码学隐私信息检索）：人类参考解向客户端返回每个数据库分桶的奇偶校验值，Muse Wonder 1.0 迁移 RAID-6 双磁盘恢复结构，利用客户端已知仅存在两个差异分组的前提将服务器返回压缩为两个校验和，在 6,700 万条记录规模下把单次查询流量从 1,760 bytes 降至 1,280 bytes（降幅 27%），且隐私保护不变；但因二元通过位无法区分节省幅度，GPT-6.1 Sol 以更小的字节缩减反而在汇总分上略高于 Muse Wonder 1.0。
2. BBQ（FPGA 硬件优先队列）：Gemini 4 Argon 保持原内存布局并在读操作在途期间解析写后读（read-after-write）冲突，吞吐达参考解 1.56 倍；Claude Opus 5.5 将全部计数器移入寄存器并实现单周期整层树更新，将每秒操作数推升至参考解 1.84 倍，但该题终评只奖励吞吐、未惩罚电路面积，导致 Opus 5.5 生成了体积最大的 FPGA 电路。
3. SVG-EAR（视频扩散稀疏注意力，全员 0 通过）：12 个早期参评模型全部落败，GPT-6 Astra 改用实测注意力误差替代原论文预测器、在误差约束下搜索最小单头预算并修正了原论文遗留的质心估计偏差，实现全片段更低延迟与更优平均 PSNR，最终仍卡在 2 个 Wan 2.1 片段画质门限（43/48 通过）。
4. 跨文锚点对照（对应 AI训练与数据 T1 与 T3 锚点，本工作台推断）：与本工作台追踪的「学科题库见顶转向真实职业与科研现场（T1）」及「测试时扩展边界（T3）」高度共振——FrontierCS 2 最难题目 FDI 仍高于现有最强模型 FCI，且目前 20–26 个前沿模型在中位任务（FDI 约等于头部 FCI）处仍呈现约三分之一任务无人攻克，表明「阅读已存在代码库 + 定向替换算法构件 + 自选交付版本」与封闭刷题存在显著能力断层。

### 核心观点

- ==观点==：BAIR 与 FrontierCS 团队（2026-12）通过「删减真实论文仓库 + 5 小时隔离开发反馈 + 全指标全负载隐藏单次验收」揭示，前沿编程智能体在 58%–66.7% 既有 CS 论文任务上已能写出超越原作者基线的代码（甚至在 QuarterPIR 复现 RAID-6 式跨领域结构优化），但约 400 倍的推理成本跨度（\$0.11 至 \$26+）、Harness 安全审查截断以及类似 BBQ 电路面积等未计入评分的侧向代价，决定了科研智能体的真实性价比取决于「预算约束下的交付稳定性 + 完备约束工程」，仅凭平均分排名会高估工程可用性。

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
