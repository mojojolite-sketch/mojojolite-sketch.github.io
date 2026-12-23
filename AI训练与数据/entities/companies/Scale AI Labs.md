# Scale AI Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - Official Site（Scale AI Labs）：[机构／作者主页](https://labs.scale.com/) · 登记对象 `digest-publisher-11ab626d68d50461e40c8045`
  - github（Scale AI Labs）：[账号主页](https://github.com/scaleapi) · 登记对象 `digest-publisher-56928904d8bd5b7425e416bf`
  - huggingface（ScaleAI (Hugging Face)）：[账号主页](https://huggingface.co/ScaleAI) · 登记对象 `digest-publisher-ab5ec3c3c0cebbf67d459ce1`

<!-- curated-profile:begin -->
## 0. 核心研究定位与基准实证画像（Curated Dossier）

- 机构概况与利益激励结构：Scale AI Labs（SEAL，Safety, Evaluations, and Alignment Lab）隶属于全球头部 AI 训练数据与人类专家强化学习（RLHF）服务商 Scale AI。其核心学术—商业闭环在于联合顶尖高校与专科专家构建高难度受控智能体评测基准，量化通用前沿模型在垂直高风险行业的失效模式，同时为其商业化专科专家过程监督数据（Clinician-in-the-loop Rubric Data）建立行业质量标准。
- 医疗纵向 EHR 代表作 CliniCARE-Bench（arXiv:2608.07796，2026-08）核心实证：
  - 联合团队与真实病历底座：联合斯坦福大学医学院、埃默里大学、范德堡大学医学中心与加州大学圣克鲁兹分校，基于真实重症与住院去标识化数据库 MIMIC-IV (v3.1) 构建 750 例患者纵向电子病历案例（覆盖 14 个美国医学专业委员会 ABMS 专科、25 类临床审核场景与 10 项核心推理能力）。
  - 受控工具沙箱与四元校准拒答机制：智能体必须在凭证隔离的受控工具服务器中主动检索多表纵向病历，并在 Yes / No / Indeterminate: Lack of Data（缺数待定）/ Indeterminate: Medically Ambiguous（医学模糊待定） 四元空间中作答。
  - 16 个智能体评测核心发现：四分类原始准确率仅 65.3%–76.1%（远低于静态 MedQA / USMLE 的 >90%）；按病例级加权过程量表扣除违规捷径后，无缺陷准确率（Defect-Free Accuracy）进一步暴跌 4.8–14.8 个百分点（最高约 ~20% 表面正确裁决系因错误理由蒙对）；且全部 16 个受测系统均存在系统性拒答不足（Under-Abstention），揭示了当前结果导向 RL 推理模型在证据残缺临床病历中强行臆断的系统安全隐患。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Elorian](../companies/Elorian.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
- → [UC Santa Cruz](../labs/UC%20Santa%20Cruz.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
- ← [Jade Choghari](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jade%20Choghari.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- → [Universal Robots](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Universal%20Robots.md) · 联合发布 UR AI Trainer（依托 100,000+ 存量协作臂主从遥操数采） [2026-03-16..至今]（decision1_verified/verified）
- ← Sahil Bhaiwala · 任职 / 隶属（曾任） [已离任/曾任]（rule_verified/verified）
- ← Razvan-Gabriel Dumitru · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Chaithanya Bandi · 任职 / 隶属（rule_verified/verified）
- → Vanderbilt University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- ← [Xingang Guo](../people/Xingang%20Guo.md) · 任职 / 隶属 · Researcher (SEAL Lab)（rule_verified/verified）
- ← Edgar Arakelyan · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Isaac Ng · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [Elorian](../companies/Elorian.md) · 合作 / 联合研发 · Humanity's Sixth Sense (HSS)（rule_verified/verified）
- → Emory University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Stanford University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Stanford%20University.md) · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Daytona](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Daytona.md) · 合作 / 联合研发 · sandbox\_compute\_infrastructure [2026-12-01..至今]（rule_verified/verified）
- → Center for AI Safety (CAIS) · 合作 / 联合研发 · benchmark [2025-01-24..至今]（human_certified/verified）
- ← Yunzhong He · 任职 / 隶属 · Research [2026-10-14..至今]（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### Evaluation and Alignment Dec 22, 2026 Introducing Agentic Co: Evaluating AI Agents for Real-World Enterprise Deployment The majority of today’s enterprise bench

2026-12-23 · 来源：Scale AI Labs · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://labs.scale.com/blog/agentic-co) · [本地原件](../../../../raw/89803b8cb981ddc404ca984fdc004ba537e5569dacd80373195b3fcf21e16ae6) · 固定版本 `digest-material-89803b8cb981ddc404ca984fdc004ba537e5569dacd80373195b3fcf21e16ae6@1`

> Evaluation and Alignment Dec 22, 2026 Introducing Agentic Co: Evaluating AI Agents for Real-World Enterprise Deployment The majority of today’s enterprise bench 一手发布主体：Scale AI

> of today’s enterprise bench 一手发布主体：Scale AI Labs 原始链接：https://labs.scale.com/blog/agentic-co 发布日期：2026-12-23 归属赛道：AI训练与数据 【信源巡检核心摘要】 站点增量发现链接（来源入口：https://labs.scale.com/） 【分诊与中枢定位】 【AI训练与数据】一手信源：涉及 Scale AI Labs, Scale

关联一手材料：

- Evaluation and Alignment Dec 22, 2026 Introducing Agentic Co: Evaluating AI Agents for Real-World Enterprise Deployment The majority of today’s enterprise bench（Scale AI Labs）· [原站](https://labs.scale.com/blog/agentic-co) · [本地原件](../../../../raw/89803b8cb981ddc404ca984fdc004ba537e5569dacd80373195b3fcf21e16ae6) · 版本 `digest-material-89803b8cb981ddc404ca984fdc004ba537e5569dacd80373195b3fcf21e16ae6@1`
  > Evaluation and Alignment Dec 22, 2026 Introducing Agentic Co: Evaluating AI Agents for Real-World Enterprise Deployment The majority of today’s enterprise bench 一手发布主体：Scale AI — 原文提取

### [Scale Labs 发布 Agentic Co. 真实企业基准：顶尖模型全通率仅 23.6%，八成失败源于过时证据](../../blogs/Scale%20Labs%20%E5%8F%91%E5%B8%83%20Agentic%20Co.%20%E7%9C%9F%E5%AE%9E%E4%BC%81%E4%B8%9A%E5%9F%BA%E5%87%86%EF%BC%9A%E9%A1%B6%E5%B0%96%E6%A8%A1%E5%9E%8B%E5%85%A8%E9%80%9A%E7%8E%87%E4%BB%85%2023.6%25%EF%BC%8C%E5%85%AB%E6%88%90%E5%A4%B1%E8%B4%A5%E6%BA%90%E4%BA%8E%E8%BF%87%E6%97%B6%E8%AF%81%E6%8D%AE.md)

2026-12-22 · 来源：Scale AI Labs · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Scale%20Labs%20%E5%8F%91%E5%B8%83%20Agentic%20Co.%20%E7%9C%9F%E5%AE%9E%E4%BC%81%E4%B8%9A%E5%9F%BA%E5%87%86%EF%BC%9A%E9%A1%B6%E5%B0%96%E6%A8%A1%E5%9E%8B%E5%85%A8%E9%80%9A%E7%8E%87%E4%BB%85%2023.6%25%EF%BC%8C%E5%85%AB%E6%88%90%E5%A4%B1%E8%B4%A5%E6%BA%90%E4%BA%8E%E8%BF%87%E6%97%B6%E8%AF%81%E6%8D%AE.md) · [微信原件](../../../../raw/d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e) · 固定版本 `digest-material-d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e@1`

> Many of today’s agent benchmarks evaluate performance in carefully constructed environments with well-defined tasks and relatively clean data.

> To understand how well agents can perform real enterprise work, we need evaluations that capture how organizations actually operate, how information evolves over time, and how agents respond when records are incomplete, outdated, or contradictory.

关联一手材料：

- Introducing Agentic Co: Evaluating AI Agents for Real-World Enterprise Deployment（Scale AI Labs）· [原站](https://labs.scale.com/blog/agentic-co) · [本地原件](../../../../raw/d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e) · 版本 `digest-material-d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e@2`
  > Many of today’s agent benchmarks evaluate performance in carefully constructed environments with well-defined tasks and relatively clean data. — 原文提取

### scaleapi/nemotron-post-training-deep-research — Evaluation code for Nemotron-3.5-Lightning-30B-A3B-DeepResearch (paper Table 2)

2026-12-16 · 来源：Scale AI Labs · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://github.com/scaleapi/nemotron-post-training-deep-research) · [本地原件](../../../../raw/75b0aade2aa880e178bfa38106c5f2f06b0f2870bae8869e525de2048709048e) · 固定版本 `digest-material-75b0aade2aa880e178bfa38106c5f2f06b0f2870bae8869e525de2048709048e@1`

> scaleapi/nemotron-post-training-deep-research — Evaluation code for Nemotron-3.5-Lightning-30B-A3B-DeepResearch (paper Table 2) 一手发布主体：Scale AI

> AI Labs 原始链接：https://github.com/scaleapi/nemotron-post-training-deep-research 发布日期：2026-12-16 归属赛道：AI训练与数据 【信源巡检核心摘要】 GitHub 仓库更新：Evaluation code for Nemotron-3.5-Lightning-30B-A3B-DeepResearch (paper Table 2) (Stars: 0,

关联一手材料：

- scaleapi/nemotron-post-training-deep-research — Evaluation code for Nemotron-3.5-Lightning-30B-A3B-DeepResearch (paper Table 2)（Scale AI Labs）· [原站](https://github.com/scaleapi/nemotron-post-training-deep-research) · [本地原件](../../../../raw/75b0aade2aa880e178bfa38106c5f2f06b0f2870bae8869e525de2048709048e) · 版本 `digest-material-75b0aade2aa880e178bfa38106c5f2f06b0f2870bae8869e525de2048709048e@1`
  > scaleapi/nemotron-post-training-deep-research — Evaluation code for Nemotron-3.5-Lightning-30B-A3B-DeepResearch (paper Table 2) 一手发布主体：Scale AI — 原文提取

### [Introducing Cooperation Bench: Measuring How Well AI Agents Work with People](../../blogs/Introducing%20Cooperation%20Bench_%20Measuring%20How%20Well%20AI%20Agents%20Work%20with%20People.md)

2026-12-01 · 来源：Scale AI Labs · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Introducing%20Cooperation%20Bench_%20Measuring%20How%20Well%20AI%20Agents%20Work%20with%20People.md) · [微信原件](../../../../raw/f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d) · 固定版本 `digest-material-f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d@1`

> of tasks (pass^3). Claude Fable 5.2 does so on 36%, and every other model on 23% or less.

> ). There are private tasks to prevent training contamination and evaluate frontier models on unseen multi-party workflows.

关联一手材料：

- Introducing Cooperation Bench: Measuring How Well AI Agents Work with People（Scale AI Labs）· [原站](https://labs.scale.com/blog/cooperation-bench) · [本地原件](../../../../raw/f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d) · 版本 `digest-material-f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d@1`
  > of tasks (pass^3). Claude Fable 5.2 does so on 36%, and every other model on 23% or less. — 原文提取
- ScaleAI/cooperation-bench Dataset Card, 22-Model Leaderboard & 25 Public Tasks（Scale AI Labs）· [原站](https://huggingface.co/datasets/ScaleAI/cooperation-bench) · [本地原件](../../../../raw/8c16de0ffe1694115a2a0ad2b9604aab52624cd41f1c5feaf89236f8a025f1a1) · 版本 `digest-material-8c16de0ffe1694115a2a0ad2b9604aab52624cd41f1c5feaf89236f8a025f1a1@1`
  > \<img class="dark:hidden" src="assets/card/title.png" width="424" alt="Cooperation Bench. How well do your agents work with people?"\>\<img class="hidden dark:block" src="assets/card/title-dark.png" width="424" alt="Cooperation Bench. — 原文提取
- scaleapi/agentenv-framework: Open-Source Agentic RL & Evaluation Environment SDK（Scale AI Labs）· [原站](https://github.com/scaleapi/agentenv-framework) · [本地原件](../../../../raw/c243ed7c62361308fd910558ef4087916ab0ade43152dca38000f17af293976a) · 版本 `digest-material-c243ed7c62361308fd910558ef4087916ab0ade43152dca38000f17af293976a@1`
  > AgentEnv Framework is a Python SDK and CLI for building, deploying and running agentic environments and the tasks that grade agents inside them. — 原文提取

### [Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md)

2026-10-14 · 来源：Scale AI SEAL × Elorian × UCSC (Guo et al.) · arXiv:2610.08966 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md) · [微信原件](../../../../raw/570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9) · 固定版本 `digest-material-570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9@1`

> 【信源巡检核心摘要】 Scale AI Labs 联合 Elorian 与 UC Santa Cruz 发布直觉视觉与时空推理基准 Humanity's Sixth Sense (HSS, https://arxiv.org/abs/2610.08966 ，开源评测集托管于 https://huggingface.co/ScaleAI )。

关联一手材料：

- Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)（Scale AI SEAL × Elorian × UC Santa Cruz）· [原站](https://arxiv.org/abs/2610.08966) · [本地原件](../../../../raw/570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9) · 版本 `digest-material-570606646688fb30e274946f14a66defe942430b647f37b8190e77ce69bf21f9@1`
  > 【信源巡检核心摘要】 Scale AI Labs 联合 Elorian 与 UC Santa Cruz 发布直觉视觉与时空推理基准 Humanity's Sixth Sense (HSS, https://arxiv.org/abs/2610.08966 ，开源评测集托管于 https://huggingface.co/ScaleAI )。 — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：官方博客未公开全部 14 个参评模型的完整榜单明细，也未给出按 10 个 MCP 应用拆分的单应用失败率分布（关联：[《Scale Labs 发布 Agentic Co. 真实企业基准：顶尖模型全通率仅 23.6%，八成失败源于过时证据》](../../blogs/Scale%20Labs%20%E5%8F%91%E5%B8%83%20Agentic%20Co.%20%E7%9C%9F%E5%AE%9E%E4%BC%81%E4%B8%9A%E5%9F%BA%E5%87%86%EF%BC%9A%E9%A1%B6%E5%B0%96%E6%A8%A1%E5%9E%8B%E5%85%A8%E9%80%9A%E7%8E%87%E4%BB%85%2023.6%25%EF%BC%8C%E5%85%AB%E6%88%90%E5%A4%B1%E8%B4%A5%E6%BA%90%E4%BA%8E%E8%BF%87%E6%97%B6%E8%AF%81%E6%8D%AE.md)）
- `unavailable`：Scale Labs 技术报告页面 (labs.scale.com/papers/cooperation-bench) 启用 Cloudflare 防护返回 403/5xx，未能抓取完整 PDF；核心方法、22 款模型 75 题榜单与 25 题公开数据已通过官方博客全文及 Hugging Face ScaleAI/cooperation-bench 数据集文档与排行榜 JSON 核验。 [线索](https://labs.scale.com/papers/cooperation-bench)（关联：[《Introducing Cooperation Bench: Measuring How Well AI Agents Work with People》](../../blogs/Introducing%20Cooperation%20Bench_%20Measuring%20How%20Well%20AI%20Agents%20Work%20with%20People.md)）
- `not_disclosed`：75 项任务中的 50 项私有留存测试集（private held-out set）题目文本、评分细则与轨迹不对外公开，外部仅能复现 25 项公开任务（占 25/75）与 1,650 条公开轨迹。 [线索](https://huggingface.co/datasets/ScaleAI/cooperation-bench)（关联：[《Introducing Cooperation Bench: Measuring How Well AI Agents Work with People》](../../blogs/Introducing%20Cooperation%20Bench_%20Measuring%20How%20Well%20AI%20Agents%20Work%20with%20People.md)）
- `not_disclosed`：ScaleAI/HSS 已将全部 522 道公开题目与 723 条原子评分细则全量开源于 Hugging Face，论文未披露单独隔离的私有留存测试集（private held-out split），无法直接观测各厂商后续合成数据微调是否存在题型过拟合。 [线索](https://huggingface.co/datasets/ScaleAI/HSS)（关联：[《Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)》](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md)）
- `not_disclosed`：Table 1 中各闭源商业 API 在 234 段长尾视频（中位 76 秒、最长 28 分钟）上实际生效的内部帧采样数与视觉 Token 压缩率未逐模型完全对齐披露，部分模型视频分大幅低于图像分混杂了 API 帧窗口配额限制。 [线索](https://arxiv.org/abs/2610.08966)（关联：[《Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)》](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md)）

- 《Evaluation and Alignment Dec 22, 2026 Introducing Agentic Co: Evaluating AI Agents for Real-World Enterprise Deployment The majority of today’s enterprise bench》：站点增量发现链接（来源入口：https://labs.scale.com/）
- 《scaleapi/nemotron-post-training-deep-research — Evaluation code for Nemotron-3.5-Lightning-30B-A3B-DeepResearch (paper Table 2)》：GitHub 仓库更新：Evaluation code for Nemotron-3.5-Lightning-30B-A3B-DeepResearch (paper Table 2) (Stars: 0, Language: Python)
- [《Introducing Cooperation Bench: Measuring How Well AI Agents Work with People》](../../blogs/Introducing%20Cooperation%20Bench_%20Measuring%20How%20Well%20AI%20Agents%20Work%20with%20People.md)：Scale AI Labs 发布 Cooperation Bench（75 项动态职场任务：25 项开源 + 50 项私有留存），基于开源 AgentEnv 框架与 Daytona 沙盒构建含 21 名员工、41 名外部联系人与 11 个实时企业工具（Gmail/Google Calendar/Google Drive/Docs/Sheets/Slack/Contacts/Linear/Airtable/HubSpot/QuickBooks）的模拟物业公司 Star Property Management。22 款模型全集 75 题评测（每题 3 次共 4,948 次有效计分）显示：GPT-6.2 Astra（Codex max）pass^3 38.7%（pass@1 57.3%，单题成本 \$7.52）、Claude Fable 5.2（Claude Code max）36.0%（pass@1 51.6%，单题成本 \$27.46），其余 20 款模型 pass^3 均 \<=22.7%（Gemini 4 Neon 22.7%、Claude Opus 5.5 6.7%）；32% 跑次触发负分禁止项，暴露出多方冲突下“不问、不等、不告知”与越权迎合的系统短板。
- [《Humanity's Sixth Sense (HSS): Benchmarking Intuitive Visual and Temporal Scene Reasoning in Multimodal Models (arXiv:2610.08966)》](../../blogs/Humanity%27s%20Sixth%20Sense%20%28HSS%29_%20Benchmarking%20Intuitive%20Visual%20and%20Temporal%20Scene%20Reasoning%20in%20Multimodal%20Models%20.md)：核心结论：Scale AI（SEAL 实验室）联合原生视觉推理实验室 Elorian 与 UC Santa Cruz 发布 Humanity's Sixth Sense (HSS, arXiv:2610.08966)，从 3,466 道原始命题中以 15.1% 录取率严筛出 522 道开放式任务（288 图 + 234 段共 17.6 小时无声视频）及 723 条原子评分细则；实测 25 款前沿多模态模型中位数仅 30.9%、榜首 GPT-6-astra 单通仅 53.6%（远低于人类 93.1%），8,573 次失败中 94% 源于感知与潜空间推断失明而非逻辑不足，证明纯文本 CoT 扩展无法代偿底层视觉世界表征缺失。
