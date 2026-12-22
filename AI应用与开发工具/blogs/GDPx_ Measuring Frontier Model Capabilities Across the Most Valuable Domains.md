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
- 观点：==GDPx v1.0 将榜首通过率拉回 12.0%，划清研发辅助与零容错自主交付边界==。
- 定义：拆解 11 域评测机制、确定性验证器与模型单位成本前沿。
- 背景与归属：SemiAnalysis（2026-11-02）发布，全量数据绑定机构订阅。

## 命题界定、主旨定义与操作框架
传统基准饱和在 80%–90%，SemiAnalysis 推出 GDPx（高经济回报长程智能体工程基准，接棒偏主观的 OpenAI GDPval），剔除低回报部门，联合 LatchBio、Datacurve 等 14 家伙伴构建 206 项高 ROI 任务。

其 Architecture 覆盖 11 域：Chip Design（芯片架构设计）、Cybersecurity（网络攻防）、Biology（生信实验）、Finance、Legal、Quant Trading（量化研发，简称 Trading（量化交易））、RSI、含 CAD/PCB 的 Hardware Design（硬件设计）、Materials Science（材料仿真）、Alignment 与 Software Engineering。评测设 Execution Limits（单任务 8 小时上限），放开原生 Harnesses（Claude Code、Antigravity、Codex），以确定性验证器与企业真值混合判分，取 3 次等权 pass@1。

## 榜单实测与低分归因

|模型|pass@1|API成本|领跑赛道|
|---|---|---|---|
|#1 Claude Opus 5.5|12.0%|\$51.41|Quant Trading、Hardware Design、Chip Design|
|#2 Gemini 4 Carbon|10.9%|\$16.29|Biology、Software Engineering（不足Opus三分之一）|
|#3 OpenAI GPT-6 Astra|9.6%|\$53.99|RSI、Materials Science|
|#4 Muse Wonder Full|9.0%|未披露|凭宽松护栏领跑Cybersecurity|
|#6 OpenAI GPT 6.1 Sol|8.4%|\$9.80|低成本前沿；GLM 5.3为2.7%|

低分源于两重瓶颈：4,000 份私募数据室等零容错任务 → Finance 与 Legal 近 0%；安全分类器误拒答 → 压低 Opus 5.5 与 GPT-6 Astra 敏感赛道分数。

按 12% 重跑 Opus 5.5 → ==有效交付成本飙至约 \$428，须靠人机协同底座（Anthropic ~900% NRR）破局==。

## 交叉核查与口径边界
- 本工作台核查：对照 Mercor APEX-Agents（480 项最高 24.0%），印证多小时自主交付卡在 10%–25%。
- 本工作台核查：206 题全量剖面锁定于付费订阅，存在强化工具链选型研报价值的激励。
- 本工作台推断：GPT-6 与 Opus 在高合规岗位近零自主率表明，短期仍以专家把关辅助为主。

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
