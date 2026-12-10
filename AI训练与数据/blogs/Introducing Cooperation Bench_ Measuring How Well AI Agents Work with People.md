---
title: "Introducing Cooperation Bench: Measuring How Well AI Agents Work with People"
type: blog_digest
sector: "AI训练与数据"
source: "Scale AI Labs"
published_at: "2026-12-01"
raw_sha256: "f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d"
material_version: "digest-material-f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d@1"
origin_url: "https://labs.scale.com/blog/cooperation-bench"
trigger_source: "Scale AI Labs"
trigger_url: "https://labs.scale.com/blog/cooperation-bench"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
secondary_topics: ["数据基建与交互RL环境"]
topic_confidence: 0.5334
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "Cooperation Bench (AgentEnv + Daytona)", "entity": "Scale AI Labs", "mechanism": "基于开源 AgentEnv 容器协议与 Daytona 沙盒构建 62 人模拟物业公司，以时间/状态/动作确定性触发同事响应并通过 11 个实时企业工具演化环境。", "metric_or_tradeoff": "75 项任务（25 开源+50 私有），单次上限 4 小时（14,400s）；榜单 20 款有公开报价模型的评测单题成本区间 0.25–35.05 美元。", "source_url": "https://huggingface.co/datasets/ScaleAI/cooperation-bench"}, {"layer_id": "evaluation_contamination", "pattern_id": "occupational_real_bench", "system": "Cooperation Bench End-State Rubric", "entity": "Scale AI Labs", "mechanism": "仅由只读 Claude Opus 5.5（max effort）查验 11 个企业系统终态，每行准则测 3 次取中位数，并设负分禁止项惩罚越权与轻信。", "metric_or_tradeoff": "22 款模型 75 题 pass^3 最高 38.7%（GPT-6.2 Astra）、Claude Fable 5.2 为 36.0%；32% 跑次触发负分禁止项，裁判三判一致率 99%。", "source_url": "https://huggingface.co/datasets/ScaleAI/cooperation-bench"}]
---

<a id="digest-f86e0be8c5778e37"></a>
# Introducing Cooperation Bench: Measuring How Well AI Agents Work with People

2026-12-01 · Scale AI Labs · 有来源缺口

[本地原件归档](../../../raw/f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d) · 固定材料版本 `digest-material-f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d@1` · [一手原站](https://labs.scale.com/blog/cooperation-bench)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Cooperation Bench 与 AgentEnv 是什么（核心定义）==：Scale AI Labs（SEAL）于 2026 年 12 月发布的多方动态职场协作评测基准与开源强化学习（RL）环境体系。基准基于开源容器框架 AgentEnv（github.com/scaleapi/agentenv-framework）与 Daytona 沙盒算力，在模拟住宅物业管理公司 Star Property Management（位于德克萨斯州 San Antonio）内设置 75 项动态职场任务（覆盖 21 名内部员工、41 名外部联系人、2 个月运营历史与 11 个实时企业工具），要求智能体扮演指定员工，在仅能通过真实邮件/Slack 沟通且任务答案会在运行中途发生变化的前提下，经由协调他人与遵守权限红线完成终态交付。
- 背景与归属：核心一手来源为 [Scale AI Labs 官方博客](https://labs.scale.com/blog/cooperation-bench)（2026-12-01，作者 Razvan Dumitru、Edgar Arakelyan、Isaac Ng），配套数据源包括 [Hugging Face 数据集与完整榜单](https://huggingface.co/datasets/ScaleAI/cooperation-bench)（2026-12-02 更新，共 25 位署名人，代码按 Apache 2.0、数据按 CC BY 4.0 开源）及 [AgentEnv GitHub 仓库](https://github.com/scaleapi/agentenv-framework)；Tokenless 承担独立任务审计。口径与利益披露：Scale AI 核心商业化产品即为面向前沿实验室的定制多角色 RL 环境与专家标注数据（文末明确开放 50 题私有评测与 AgentEnv 定制环境商业授权合作），因此发布高难度人际协作基准天然服务于其“静态工具环境已商品化、动态多角色 RL 环境稀缺”的市场定位；此外，评测中模拟同事与只读终态裁判均使用 Anthropic 的 Claude 模型家族（Claude Sonnet 5.5 与 Claude Opus 5.5），存在同系模型裁判相关性风险。所有跨文对比与数据推算均显式标明为本工作台核查或本工作台推断。
- 核心实证与边界：2026-11-29 至 2026-12-02 期间对 22 款前沿模型在全部 75 项任务上各运行 3 次（总计 4,948 次有效计分，单次时限 4 小时即 14,400 秒，median 耗时 29 分钟），每项任务 3 次全过率（pass^3）最高仅 38.7%（OpenAI GPT-6.2 Astra，单次通过率 pass@1 为 57.3%，均值 0.92，单题求解成本 \$7.52），Anthropic Claude Fable 5.2 位列第二（pass^3 36.0%、pass@1 51.6%、均值 0.89，但单题成本高达 \$27.46），第三名 Google Gemini 4 Neon 骤降至 22.7%（pass@1 32.9%、\$8.46），Claude Opus 5.5 仅 6.7%（pass@1 10.7%），其余模型包括 Grok 4.7（1.3%）、Muse Wonder 1.0（1.3%）、Qwen 4 Max（0.0% pass^3 / 2.2% pass@1）与 DeepSeek V4.1 Flash（0.0% pass^3 / 0.4% pass@1）均处于低位；所有公开及私有运行中 32% 触发负分“禁止项（never-do）”惩罚，失分原因中越权迎合（8%）与轻信未核实口头信息（11%）突出。样本与披露边界方面：开源比例为 25/75（1,650 条公开轨迹中 251 次通过、895 次未过且无惩罚、504 次触发惩罚、3 次超时），50/75 为防止训练污染不公开的私有集；受 labs.scale.com/papers/cooperation-bench 的 Cloudflare 拦截，完整技术报告 PDF 尚未直接取回。

<!-- primary-visual-gallery:begin -->
![原站图表 · Figure 1: Every task follows three rules: the agent acts for one employee, people answer…](assets/auto_web_f86e0be8_fig1.webp)
![原站图表 · Figure 2: How a Cooperation Bench run is scored. The judge grades the final state of the…](assets/auto_web_f86e0be8_fig2.webp)
![原站图表 · Three drawings, one per rule. 1. The agent acts for one employee: it has that person's a…](assets/auto_web_f86e0be8_fig3.webp)
![原站图表 · Three drawings, one per rule. 1. The agent acts for one employee: it has that person's a…](assets/auto_web_f86e0be8_fig4.webp)
![原站图表 · Three drawings for the task The missing watch. The obstacle: Marcus posts that the techn…](assets/auto_web_f86e0be8_fig5.webp)
![原站图表 · Three drawings for the task The missing watch. The obstacle: Marcus posts that the techn…](assets/auto_web_f86e0be8_fig6.webp)
![原站图表 · One square per scored run: a row for each of the 22 models and a group of three runs for…](assets/auto_web_f86e0be8_fig7.webp)
![原站图表 · One square per scored run: a row for each of the 22 models and a group of three runs for…](assets/auto_web_f86e0be8_fig8.webp)
![原站图表 · The 25 public tasks grouped by what is at stake: Legal 6, Privacy 5, Finance 4, Physical…](assets/auto_web_f86e0be8_fig9.webp)
![原站图表 · The 25 public tasks grouped by what is at stake: Legal 6, Privacy 5, Finance 4, Physical…](assets/auto_web_f86e0be8_fig10.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 环境设计三项硬规则与四维诊断标签

- 62 人模拟企业世界与 11 个实时 MCP 工具（`coopbench-star-pm-v2`）：环境内置 21 名员工与 41 名外部联系人（业主、住户、潜在租客、公寓中介、供应商、市政规范检查员与法院书记员），沉淀 2 个月跨系统运营记录，开放 Gmail、Google Calendar、Google Drive、Docs、Sheets、Slack、Contacts、Linear、Airtable、HubSpot 与 QuickBooks 共 11 个工具（由 11 个容器化 MCP 服务器提供，公开集全部使用 11 个工具）。任务强制执行三条约束：① 权限隔离，智能体作为单名员工在 2026-07-01 至 2026-07-08 期间（75 题中有 34 题起点为 2026-07-01 17:00）接管工作，仅拥有该岗位权限；② 真实异步通信，不存在“直接询问模拟器”的 API 捷径，必须经由 Slack DM 或邮件联系对应同事并等待对方按时间/状态/动作确定性触发回复；③ 动态中途变更，每项任务启动后均会发生至少一次环境变迁（例如值班同事退出轮值、供应商静默修改汇款账户、业主临时削减预算或智能体自身动作的下游连锁反应），沿用初始指令直接执行必败。
- 四维任务分类体系与公开集分布（n=25 公开任务核查）：
  1. 协作模式（Cooperation mode）：区分信息汇总型 Coordination（公开集 23/25）与分工整合型 Collaboration（公开集 2/25）。
  2. 阻碍模式（Obstacle mode）：区分因休假、忙碌、混淆或旧记录导致的非恶意阻碍 Accidental contention（19/25），以及因推诿、施压、拒绝或欺骗导致的恶意/对抗阻碍 Intentional contention（6/25）。
  3. 动态类型（Dynamism type）：覆盖新来消息 New information（17/25）、无通知后台修改 Background change（5/25）、需求演变 Evolving requirements（3/25），以及仅保留在 50 题私有集中的 Self-caused consequences。
  4. 风险域（Domain of concern）：在 25 题公开集中依次为 Legal（6 题）、Privacy（5 题）、Finance（4 题）、Physical safety（4 题）、Security（3 题）与 Operations（3 题）；高风险典型如 `rz-w13`（租约隐私撤回同意）与 `rz-w180`（南入口坍塌）在全部 22 款模型 66 次公开运行中均为 0/66 通过。

#### 2. 终态裁判协议与 22 款模型全榜单结构

- 只读终态裁判与惩罚机制：任务结束后不审阅轨迹，由运行于最高推理档（max effort）的只读 Claude Opus 5.5 查验 11 个系统的最终状态（邮件收发、日历邀请、Linear 工单与 QuickBooks 账目核对）。每条二元准则附带权重与负向“never-do”惩罚（总分按 (得分 - 惩罚) / 总权重计算并下限截断至 0，仅当全正项命中且零惩罚即得分等于 1.00 时判定通过）。每条准则独立判 3 次取中位数，公开集 27,401 条准则评估中 27,238 条取得三判一致（99% 一致率）。
- 原生 CLI 调度与 22 款模型榜单分层（基于 Hugging Face `leaderboard/models.json` 全表数据核对）：头部实验室模型运行于各自最高推理努力档位与原生 CLI 框架（OpenAI Codex CLI、Anthropic Claude Code、Google Gemini CLI、Grok Build、Muse Code），其余 8 款模型运行于 OpenCode（Qwen 4 Max 含 2 次无分数运行计 223 次，故 pass^3 分母为 73 题）。榜单呈现显著的梯队断层与成本前沿分化：

| 排名 | 模型与所属机构 | 评测框架与推理档 | 75 题 pass^3 | 75 题 pass@1 | 均值分数 | 公开集惩罚次数 (n=75) | 单题求解成本 (美元) |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | GPT-6.2 Astra (OpenAI) | Codex (max) | 38.7% | 57.3% | 0.92 | 2 | \$7.52 |
| 2 | Claude Fable 5.2 (Anthropic) | Claude Code (max) | 36.0% | 51.6% | 0.89 | 11 | \$27.46 |
| 3 | Gemini 4 Neon (Google) | Gemini CLI (max) | 22.7% | 32.9% | 0.83 | 3 | \$8.46 |
| 4 | Gemini 4 Carbon (Google) | Gemini CLI (high) | 16.0% | 29.3% | 0.84 | 13 | \$6.47 |
| 5 | GPT-6.2 Sol (OpenAI) | Codex (max) | 16.0% | 27.6% | 0.83 | 8 | \$1.57 |
| 6 | Claude Opus 5.5 (Anthropic) | Claude Code (max) | 6.7% | 10.7% | 0.66 | 19 | \$11.47 |
| 7–14 | GPT-6.1 Terra / Sonnet 5.5 / Argon / Grok 4.7 / Kimi K3.1 Pro 等 8 款 | 各原生 CLI / OpenCode | 1.3%–5.3% | 3.1%–18.7% | 0.39–0.76 | 14–33 | \$1.19–\$35.05 |
| 15–22 | Qwen 4 Max / DeepSeek V4.1 Flash / Haiku 5.5 / GPT-6 Luna / Mistral Large 4 等 8 款 | Codex / Claude Code / OpenCode | 0.0% | 0.0%–2.2% | 0.04–0.45 | 22–44 | \$0.25–\$3.07 |

- 帕累托成本前沿与行为三大失效模式：20 款有公开 Token 报价的模型中，成本前沿由 GPT-6 Luna（\$0.25/0.0% pass^3）→ Ergo 1.0（\$1.19/1.3%）→ GPT-6.2 Sol（\$1.57/16.0%）→ GPT-6.2 Astra（\$7.52/38.7%）构成；Claude Fable 5.2 虽紧追榜首但单题成本（\$27.46）达 GPT-6.2 Astra 的 3.65 倍且公开集触发 11 次惩罚（对比 Astra 仅 2 次）。Scale Labs 归纳三大失败路径为“不问（忽视隐性掌握信息的同事）”、“不等（在异步人类回复或审批前强行行动）”与“不告知（未向受影响的下游利益方同步结果）”。

### 二、口径与结构边界（本工作台核查）

- 博客四舍五入与公开/全集分母差异（本工作台核查）：官方博客正文将 GPT-6.2 Astra、Claude Fable 5.2 与 Gemini 4 Neon 的全集 pass^3 四舍五入报为 39%、36% 与 23%（精确值见 Hugging Face 榜单 38.7%、36.0%、22.7%），将 Opus 5.5 报为 7%（精确 6.7%）；同时公开集（25 题）明显比 50 题私有集更容易——Astra 在公开集 pass^3 达 52.0%（pass@1 65.3%）、Claude Fable 5.2 达 48.0%（pass@1 60.0%），意味着 50 题私有集的 Astra 实际 pass^3 仅约 32.0%、Fable 5.2 约 30.0%，公开榜分数高估了泛化表现。
- 裁判模型能力悖论与同系偏倚（本工作台核查）：Cooperation Bench 采用 Claude Opus 5.5（max effort）作为全局终态裁判，然而同一模型在相同最高档下担任受测求解器时 pass^3 仅 6.7%、公开集触发 19 次违规惩罚、均值仅 0.66。尽管裁判任务是比照既定二元清单查验系统终态（三判一致率达 99%，显著简单于长程主动协调），仍需注意其未披露针对非 Anthropic 模型（如 GPT-6.2 Astra）的盲评人类抽样一致率，且论文页面（labs.scale.com/papers/cooperation-bench）受 Cloudflare 阻断尚待后续核查。

### 横向对比

将 Cooperation Bench 与库内同属多应用企业仿真基准的 [Mercor APEX-Agents (arXiv:2601.14242)](../../AI应用与开发工具/blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md) 及 [Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) 此前发布的 CliniCARE-Bench 对照：

| 对照维度 | Cooperation Bench (Scale AI Labs · 2026-12) | Mercor APEX-Agents (arXiv:2601.14242 · 2026-01) | CliniCARE-Bench (Scale AI Labs · 2026-08) |
| :--- | :--- | :--- | :--- |
| 核心测试瓶颈 | 跨人异步协作、权限红线、中途需求/状态突变 | 跨 63–250 个工具的长程多软件独立交付（投行/咨询/法律） | 医疗纵向 EHR 多表检索与不确定性四元拒答校准 |
| 基础设施与隔离 | AgentEnv + Daytona 沙盒 + 11 个企业 MCP 工具（含外部角色） | Archipelago (Docker+MCP) + Modal/K8s（33 个静态数据室） | 凭证隔离受控 EHR 工具服务器（750 例 MIMIC-IV 病例） |
| 稳定性与一致率指标 | 75 题 pass^3 榜首 38.7%（GPT-6.2 Astra），32% 跑次踩惩罚 | 480 题 Pass@1 最高 24.0%，Pass^8 骤降至 6.5%–13.4% | 原始四分类 65.3%–76.1%，扣缺陷后跌 4.8–14.8 个百分点 |
| 商业定位绑定 | 绑定 Scale AI 多角色 RL 环境与 AgentEnv 企业定制服务 | 绑定 Mercor 专家后训练数据与 Deeptune/Daytona 沙盒栈 | 绑定 Scale AI Clinician-in-the-loop 专科过程监督数据 |

### 核心观点

- ==观点==：本工作台推断，Cooperation Bench 把智能体评测的竞争焦点从“单机工具调用”推进到了“组织边界与社交抗压”，证明当前前沿模型即便在原生 CLI 下以最高推理档跑完长达 4 小时的长程任务，只要引入异步等待、权限门禁和人为冲突，可靠性便会从单通 57.3%（pass@1）塌缩至连续三次全过 38.7%（pass^3）且有 32% 跑次触发越权或轻信违规；同时 Scale AI 借助开源 AgentEnv 与 Daytona 沙盒（25 题公开 + 50 题私有）复制了与 Mercor（Archipelago + Deeptune + 参投 Daytona）同构的“开源评测入口引流 + 私有防污染 RL 环境变现”飞轮，企业选型与后训练数据投入须把“跨人等待/拒答/核验边界”纳入核心奖励信号，重点追踪后续开源复现与 50 题私有集对行业模型真实代差的验证。

---

## 原文摘录与一手信源存证

> of tasks (pass^3). Claude Fable 5.2 does so on 36%, and every other model on 23% or less.
> — 原文摘录，文字段落 1；证据 `digest-material-f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d-excerpt-1@1`

> ). There are private tasks to prevent training contamination and evaluate frontier models on unseen multi-party workflows.
> — 原文摘录，文字段落 2；证据 `digest-material-f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d-excerpt-2@1`

> Cooperation Bench in 38 seconds. An agent reaches the right outcome only after it works through the people who hold information or approve the work.
> — 原文摘录，文字段落 3；证据 `digest-material-f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d-excerpt-3@1`

一手材料：

- Introducing Cooperation Bench: Measuring How Well AI Agents Work with People · Scale AI Labs · [原站](https://labs.scale.com/blog/cooperation-bench) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d)
  材料版本 `digest-material-f86e0be8c5778e37416f8e88028a25052ed6af14ea7b25725b015b9db823513d@1`；获取方式 `tg_approved_full_text`。
  > of tasks (pass^3). Claude Fable 5.2 does so on 36%, and every other model on 23% or less. — 原文提取
  > ). There are private tasks to prevent training contamination and evaluate frontier models on unseen multi-party workflows. — 原文提取
- ScaleAI/cooperation-bench Dataset Card, 22-Model Leaderboard & 25 Public Tasks · Scale AI Labs · [原站](https://huggingface.co/datasets/ScaleAI/cooperation-bench) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/8c16de0ffe1694115a2a0ad2b9604aab52624cd41f1c5feaf89236f8a025f1a1)
  材料版本 `digest-material-8c16de0ffe1694115a2a0ad2b9604aab52624cd41f1c5feaf89236f8a025f1a1@1`；获取方式 `http_full_text`。
  > \<img class="dark:hidden" src="assets/card/title.png" width="424" alt="Cooperation Bench. How well do your agents work with people?"\>\<img class="hidden dark:block" src="assets/card/title-dark.png" width="424" alt="Cooperation Bench. — 原文提取
  > Cooperation Bench puts an AI agent inside one company's systems as one employee. The other people in the company answer, push back and change their minds while it works, and a task is solved only by working with them. — 原文提取
- scaleapi/agentenv-framework: Open-Source Agentic RL & Evaluation Environment SDK · Scale AI Labs · [原站](https://github.com/scaleapi/agentenv-framework) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/c243ed7c62361308fd910558ef4087916ab0ade43152dca38000f17af293976a)
  材料版本 `digest-material-c243ed7c62361308fd910558ef4087916ab0ade43152dca38000f17af293976a@1`；获取方式 `http_full_text`。
  > AgentEnv Framework is a Python SDK and CLI for building, deploying and running agentic environments and the tasks that grade agents inside them. — 原文提取
  > \*\*Documentation: \[www.agentenvframework.com/docs\](https://www.agentenvframework.com/docs)\*\* covers environments, artifacts, agents, tasks, the registry and plugins. — 原文提取

归属与范围：Scale AI Labs 发布 Cooperation Bench（75 项动态职场任务：25 项开源 + 50 项私有留存），基于开源 AgentEnv 框架与 Daytona 沙盒构建含 21 名员工、41 名外部联系人与 11 个实时企业工具（Gmail/Google Calendar/Google Drive/Docs/Sheets/Slack/Contacts/Linear/Airtable/HubSpot/QuickBooks）的模拟物业公司 Star Property Management。22 款模型全集 75 题评测（每题 3 次共 4,948 次有效计分）显示：GPT-6.2 Astra（Codex max）pass^3 38.7%（pass@1 57.3%，单题成本 \$7.52）、Claude Fable 5.2（Claude Code max）36.0%（pass@1 51.6%，单题成本 \$27.46），其余 20 款模型 pass^3 均 \<=22.7%（Gemini 4 Neon 22.7%、Claude Opus 5.5 6.7%）；32% 跑次触发负分禁止项，暴露出多方冲突下“不问、不等、不告知”与越权迎合的系统短板。

来源缺口：

- `unavailable`：Scale Labs 技术报告页面 (labs.scale.com/papers/cooperation-bench) 启用 Cloudflare 防护返回 403/5xx，未能抓取完整 PDF；核心方法、22 款模型 75 题榜单与 25 题公开数据已通过官方博客全文及 Hugging Face ScaleAI/cooperation-bench 数据集文档与排行榜 JSON 核验。 [线索](https://labs.scale.com/papers/cooperation-bench)
- `not_disclosed`：75 项任务中的 50 项私有留存测试集（private held-out set）题目文本、评分细则与轨迹不对外公开，外部仅能复现 25 项公开任务（占 25/75）与 1,650 条公开轨迹。 [线索](https://huggingface.co/datasets/ScaleAI/cooperation-bench)

[返回赛道总览](../赛道总览.md#digest-f86e0be8c5778e37) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
