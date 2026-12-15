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

## 观点

- 观点：Cooperation Bench 将智能体评测推进至跨人异步协作、权限红线与中途变更，22 款前沿模型连续三次全过率（pass^3）最高仅 38.7% 且 32% 跑次触发禁止项惩罚。
- 定义：Scale AI Labs（SEAL）2026-12 发布的动态职场协作基准与开源 RL 环境 AgentEnv，在模拟物业公司内设置 75 项多角色任务检验智能体协同与合规边界。
- 背景与归属：依据 [Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) 官方博客、Hugging Face 榜单及 AgentEnv 仓库整理；基准服务于 Scale AI 定制多角色 RL 环境商业化，且模拟同事与终态裁判均使用 Anthropic Claude 家族模型。

<!-- primary-visual-gallery:begin -->
![原站图表 · Figure 1: Every task follows three rules: the agent acts for one employee, people answer…](assets/auto_web_f86e0be8_fig1.webp)
![原站图表 · Figure 2: How a Cooperation Bench run is scored. The judge grades the final state of the…](assets/auto_web_f86e0be8_fig2.webp)
![原站图表 · Three drawings, one per rule. 1. The agent acts for one employee: it has that person's a…](assets/auto_web_f86e0be8_fig3.webp)
![原站图表 · Three drawings for the task The missing watch. The obstacle: Marcus posts that the techn…](assets/auto_web_f86e0be8_fig4.webp)
![原站图表 · One square per scored run: a row for each of the 22 models and a group of three runs for…](assets/auto_web_f86e0be8_fig5.webp)
![原站图表 · The 25 public tasks grouped by what is at stake: Legal 6, Privacy 5, Finance 4, Physical…](assets/auto_web_f86e0be8_fig6.webp)
<!-- primary-visual-gallery:end -->

## 动态职场环境设计与终态裁判协议

基准依托开源容器框架 AgentEnv 与 Daytona 沙盒，在模拟物业公司 Star Property Management（德州 San Antonio，21 名员工、41 名外部联系人、2 个月历史记录）内开放 Gmail、Calendar、Drive、Docs、Sheets、Slack、Contacts、Linear、Airtable、HubSpot 与 QuickBooks 共 11 个实时 MCP 工具。任务强制三条规则：一是权限隔离，智能体在 2026-07-01 至 07-08 期间接管单一岗位并受权限边界约束；二是真实异步通信，须经 Slack DM 或邮件联系同事并等待确定性触发回复，无直问模拟器捷径；三是中途动态变更，每题运行中必有值班退出、汇款账户修改、预算削减或自身动作连锁反应。

25 题公开集按四维标签划分：协作模式（Coordination 23 题、Collaboration 2 题）、阻碍模式（Accidental 19 题、Intentional 推诿欺骗 6 题）、动态类型（New info 17 题、后台修改 5 题、需求演变 3 题，自引发后果仅保留在 50 题私有集）与风险域（法务 6、隐私 5、财务 4、人身安全 4、信息安全 3、运营 3）；高风险题 `rz-w13`（租约隐私撤回）与 `rz-w180`（南入口坍塌）在 22 款模型 66 次公开运行中均为 0 通过。评测不审过程轨迹，任务结束后由最高推理档只读 Claude Opus 5.5 查验 11 个系统终态，结合正向权重与负向「禁止项（never-do）」惩罚计分（27,401 条评估中 27,238 条三判一致，一致率 99%），仅满分 1.00 算通过。

## 22 款模型榜单分层、成本前沿与商业对照

2026-11-29 至 12-02 期间对 22 款模型在 75 题各跑 3 次（单次上限 4 小时、中位耗时 29 分钟，共 4,948 次有效计分），头部模型使用各自原生 CLI（Codex CLI、Claude Code、Gemini CLI、Grok Build、Muse Code），其余 8 款跑在 OpenCode：

| 排名 | 模型（机构） | 75 题 pass^3 | 75 题 pass@1 | 公开集惩罚次数 (n=75) | 单题成本 |
| --- | --- | --- | --- | --- | --- |
| 1 | GPT-6.2 Astra（OpenAI） | 38.7% | 57.3% | 2 | \$7.52 |
| 2 | Claude Fable 5.2（Anthropic） | 36.0% | 51.6% | 11 | \$27.46 |
| 3 | Gemini 4 Neon（Google） | 22.7% | 32.9% | 3 | \$8.46 |
| 4–5 | Gemini 4 Carbon / GPT-6.2 Sol | 16.0% / 16.0% | 29.3% / 27.6% | 13 / 8 | \$6.47 / \$1.57 |
| 6 | Claude Opus 5.5（Anthropic） | 6.7% | 10.7% | 19 | \$11.47 |
| 7–22 | 其余 16 款（含 Grok 4.7、Qwen 4 Max 等） | 0.0%–5.3% | 0.0%–18.7% | 14–44 | \$0.25–\$35.05 |

在 20 款有报价模型中，成本前沿依次由 GPT-6 Luna（\$0.25）、Ergo 1.0（\$1.19）、GPT-6.2 Sol（\$1.57）延伸至 GPT-6.2 Astra（\$7.52）；Claude Fable 5.2 单题成本达 Astra 的 3.65 倍且公开集触发 11 次惩罚。全部跑次中 32% 踩中禁止项惩罚，其中轻信未核实口头信息占 11%、越权迎合占 8%；官方归纳三大失败模式为「不问（漏掉知情同事）」「不等（未获审批抢先执行）」与「不告知（未同步下游影响方）」。商业路径上，Scale AI 借 25 题公开集与开源 AgentEnv 引流、50 题私有集防污染变现，与 Mercor APEX-Agents（Archipelago 沙盒）及自家 CliniCARE-Bench 逻辑同构。

## 交叉核查与口径边界

本工作台核查发现两处边界：其一，公开 25 题明显比私有 50 题容易，Astra 公开集 pass^3 达 52.0%、Fable 5.2 达 48.0%，折算私有集分别仅约 32.0% 与 30.0%，公开榜高估真实泛化；其二，裁判模型 Opus 5.5 自身作答 pass^3 仅 6.7% 且缺跨系人类盲评抽检率，完整技术报告 PDF 因 Cloudflare 拦截暂未取回。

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
