---
title: "SemiAnalysis GDPx v1.0 基准拆解：206 项 8 小时原生底座评测将榜首拉回 12%，揭示高合规白领替代边界"
type: blog_digest
sector: "AI应用与开发工具"
source: "SemiAnalysis (GDPx v1.0)"
published_at: "2026-11-02"
raw_sha256: "0c8fea001bbce89e1e9f4b52e53b827ff235b1392ed468ba3777b16590e1338d"
material_version: "digest-material-0c8fea001bbce89e1e9f4b52e53b827ff235b1392ed468ba3777b16590e1338d@1"
origin_url: "https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities"
trigger_source: "SemiAnalysis"
trigger_url: "https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities"
trigger_title: "GDPx: Measuring Frontier Model Capabilities Across the Most Valuable Domains"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.6238
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "press"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "cost_weighted_gym_verifier", "system": "GDPx", "entity": "SemiAnalysis", "mechanism": "采用原生执行底座（Claude Code/Antigravity/Codex）运行最长8小时任务，以确定性程序验证器、企业真值与量表混合判分", "metric_or_tradeoff": "榜首Claude Opus 5.5 pass@1仅12.0%（51.41美元/次），Gemini 4 Carbon 10.9%（16.29美元）", "source_url": "https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities"}]
---

<a id="digest-0c8fea001bbce89e"></a>
# SemiAnalysis GDPx v1.0 基准拆解：206 项 8 小时原生底座评测将榜首拉回 12%，揭示高合规白领替代边界

2026-11-02 · SemiAnalysis (GDPx v1.0) · 有来源缺口

[本地原件归档](../../../raw/0c8fea001bbce89e1e9f4b52e53b827ff235b1392ed468ba3777b16590e1338d) · 固定材料版本 `digest-material-0c8fea001bbce89e1e9f4b52e53b827ff235b1392ed468ba3777b16590e1338d@1` · [一手原站](https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities)

## 观点

- 观点：SemiAnalysis 发布 GDPx v1.0 基准，以 11 个高价值领域 206 项长达 8 小时的原生执行底座（Native Harness）任务将榜首前沿模型一次通过率拉回 12.0%，揭示研发辅助已跨过可用拐点而零容错金融与法律自主交付仍近归零。
- 定义：本篇拆解 GDPx 的评测机制、确定性验证器设计、模型成本帕累托前沿，并与 Mercor APEX-Agents 及 Anthropic 企业留存数据做跨库交叉印证。
- 背景与归属：原稿由 SemiAnalysis（Max Kan、Andrew Megalaa、Dylan Patel）于 2026 年 11 月 2 日发布，公开门户托管于 gdpx.semianalysis.com，经本工作台交叉核查。

## 评测架构与原生执行底座榜单实测

- 11 大高价值域与混合判分：相比覆盖全行业且依赖主观评审的 OpenAI GDPval，GDPx 剔除低回报部门。
- 11 大高价值域补充：聚焦 Chip Design、Cybersecurity、Biology（合作方 LatchBio）、Finance、Legal、Quantitative Trading、RSI、Hardware Design（CAD/CAM/PCB）、Materials Science、Alignment 与 Software Engineering（合作方 Datacurve 等 14 家机构）。
- 11 大高价值域补充：采用确定性程序验证器、企业真值与结构化量表混合判分，每题 3 次独立尝试取等权 pass@1。
- 原生底座放开与成本分化：允许 Anthropic 用 Claude Code、Google 用 Antigravity、OpenAI 用 Codex 参评（其余用 OpenCode）。
- 原生底座放开与成延伸：榜首 Claude Opus 5.5 达 12.0%（单任务 \$51.41、约 54.8 万输出 token，领跑量化交易与芯片硬件），Gemini 4 Carbon 以 10.9% 紧随（仅 \$16.29、约 59.4 万 token。
- 原生底座放开与成补充：领跑生物与软件工程），GPT-6 Astra 达 9.6%（\$53.99，领跑 RSI 与材料），Muse Wonder Full 凭宽松安全护栏达 9.0% 领跑网安，GPT 6.1 Sol 以 \$9.80（8.4%）占据低成本前沿。
- 12% 低分归因与经济账：本工作台核查确认，低分源于长程零容错门槛（如 4,000 份文件数据室审阅致 Finance 与 Legal 初期近 0%）及安全分类器误拒答（Safety Classifier Sandbagging）；按 12% 通过率粗暴重跑 Opus 5.5，有效交付成本达约 \$428/任务，唯有引入人机协同 Harness（对应 Anthropic ~900% NRR）与沙盒验证器方能跑通商业回报。

## 交叉核查与口径边界

- 跨库互证与商业利益：本工作台核查对比 Mercor APEX-Agents（480 项跨软件仿真任务最高 Pass@1 为 24.0%），两者共同确认多小时跨应用任务独立交付率卡在 10%–25% 区间；同时 SemiAnalysis 将 206 题全量剖面锁定于付费机构订阅，存在强化重算力与工具链选型研报价值的商业激励。

![SemiAnalysis GDPx v1.0（11 域 206 项 8 小时原生 Harness 任务）：前沿模型 pass@1 通过率与单任务推理成本对比](assets/gdpx_v1_models_cost_pareto.svg)

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 SemiAnalysis发布真实经济价值域Agent能力基准测试GDPx（榜单托管于gdpx.semianalysis.com），横跨11个高价值行业域、共设206项复杂Agent任务，测评显示目前表现最强的前沿模型综合得分仍仅为12%，以量化工程数据揭示当前自主Agent在真实经济工作流中的能力上限与落地缺口。
> — 原文摘录，文字段落 1；证据 `digest-material-0c8fea001bbce89e1e9f4b52e53b827ff235b1392ed468ba3777b16590e1338d-excerpt-1@1`

一手材料：

- GDPx: Measuring Frontier Model Capabilities Across the Most Valuable Domains · SemiAnalysis · [原站](https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities) · [主体档案：SemiAnalysis](../entities/companies/SemiAnalysis.md) · [本地原件](../../../raw/cf2ebce2aae31e2b3982190cd0db9d0a50e6e69d0557d92faf3a43ef666813cc)
  材料版本 `digest-material-cf2ebce2aae31e2b3982190cd0db9d0a50e6e69d0557d92faf3a43ef666813cc@1`；获取方式 `web_search_verified_primary`。
  > 3. Native Harnesses, Execution Limits & Grading Methodology - Execution limits: Tasks allow long-horizon agent execution up to 8 hours per task. — 原文提取

归属与范围：SemiAnalysis 于 2026-11-02 发布 GDPx（v1.0，作者 Max Kan、Andrew Megalaa、Dylan Patel），在 11 个高 ROI 行业域与 14 家数据/RL 伙伴共建的 206 项最长 8 小时复杂 Agent 任务中采用原生 harness（Claude Code、Antigravity、Codex、OpenCode）及 pass@1（3 次均值）评测，榜首 Claude Opus 5.5 综合得分仅 12.0%（\$51.41/任务，548,000 输出 token），Gemini 4 Carbon 10.9%（\$16.29/任务），GPT-6 Astra 9.6%（\$53.99/任务），揭示自主 Agent 在金融/法律近 0% 通过率与安全分类器误拒（sandbagging）下的工程天花板；本轮已按机制先行规范重构并补足 SemiAnalysis / OpenAI GDPval 行内链接与实体关系边。

来源缺口：

- `unavailable`：Substack 原文付费墙后段落及 gdpx.semianalysis.com 付费机构版全量 206 项任务明细、全部 14 家数据/RL 合作伙伴完整名单尚未在沙箱内直接抓回全文（当前仅检索到 LatchBio、Datacurve、Arithmetic 等部分伙伴及公开榜单主表）。 [线索](https://gdpx.semianalysis.com/)
- `not_disclosed`：公开摘要未披露 11 个行业域中各模型的逐域精确得分矩阵、人类专家基准工时与时薪对照表完整原表，以及 Meta Muse Wonder Full、GLM 5.3、DeepSeek 与 Luna 的单任务美元成本细目。 [线索](https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities)

[返回赛道总览](../赛道总览.md#digest-0c8fea001bbce89e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
