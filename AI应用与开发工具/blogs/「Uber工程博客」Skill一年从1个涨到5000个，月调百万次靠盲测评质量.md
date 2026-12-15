---
title: "Uber 工程博客：5,300 个 Agent Skills 与百万级月调用的跨宿主分发、盲判消融与降本治理"
type: blog_digest
sector: "AI应用与开发工具"
source: "Uber Engineering Blog"
published_at: "2026-11-30"
raw_sha256: "3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5"
material_version: "digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5@1"
origin_url: "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"
trigger_source: "无尽前沿 Endless Frontier"
trigger_url: "https://mp.weixin.qq.com/s/QEk-mVyAdUq_uYo1wLz9KA"
trigger_title: "「Uber工程博客」Skill一年从1个涨到5000个，月调百万次靠盲测评质量"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["企业交付、评测与FDE治理"]
topic_confidence: 0.5102
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "code_as_rules_lineage", "system": "Uber Skill Workshop & Git 三层市场", "entity": "Uber", "mechanism": "用单一 Git 仓库与 Domain/Core/Always-on 三层审查收拢 5300 余个技能；以 spec.md 记录意图与工具约束并随模型重编译 SKILL.md，规则沉淀进 Linter 与 OTel 12 项遥测。", "metric_or_tradeoff": "2025-10 至 2026-11 从 1 个增至 5300+ 个技能，2026-10 月调用破百万次；高阶准入降低发布速度。", "source_url": "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"}, {"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "aifx Code Mode 与三段式渐进加载", "entity": "Uber", "mechanism": "SKILL.md 按 100 token 摘要、500 行正文、按需脚本三段加载；禁用 .mcp.json 预灌工具定义，改为脚本经 aifx 网关调工具并将结果落盘文件，或由廉价 Worker 返回有界摘要。", "metric_or_tradeoff": "消除 100+ 工具 5 万至 7 万 token 预载，50 行宽表自估从 140 万降至 900 token；追踪技能成本降 46%，搜索降 32%，部署技能首周无降。", "source_url": "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"}, {"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Uber Skill 5/80/15 轨迹评测与 log-papercut 闭环", "entity": "Uber", "mechanism": "在 Minion/AES/devpods 洁净室跑 5% mock golden、80% 真实轨迹评测与 15% 作者案例，以盲判消融淘汰负收益技能，并用常驻 log-papercut 与 Fawkes 退回 PR 自动收集故障。", "metric_or_tradeoff": "70%–90% 通过率较 100% 绿灯更具信号；数仓技能盲判胜率 87%，缺席时多 13% 调用、6 倍错误、慢 31%；3 个月报数千条修数百个。", "source_url": "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"}]
---

<a id="digest-3242c33cc58f4461"></a>
# Uber 工程博客：5,300 个 Agent Skills 与百万级月调用的跨宿主分发、盲判消融与降本治理

2026-11-30 · Uber Engineering Blog · 有来源缺口

[本地原件归档](../../../raw/3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5) · 固定材料版本 `digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5@1` · [一手原站](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) · [触发线索（无尽前沿 Endless Frontier）](https://mp.weixin.qq.com/s/QEk-mVyAdUq_uYo1wLz9KA)

## 观点

- 观点：当企业内部 Agent Skills 跨过千级规模与百万级月调用，瓶颈已从编写提示词转向跨宿主分发、上下文重复计费与非确定性退化，必须按可编译、可归因、可淘汰的软件资产运营。
- 定义：Uber 工程团队围绕开放规范 `SKILL.md` 构建的全公司代理技能市场、统一 CLI（`aifx`）、规格编译器（`Skill Workshop`）与轨迹盲判消融治理体系。
- 背景与归属：Uber Engineering Blog 2026-11-23 技术长文，属内部工程平台复盘，全部量化数值来自内部遥测与自建评测，未附第三方独立审计。

<!-- primary-visual-gallery:begin -->
![原站图表 · Diagram explaining parts of a skill: always loaded, loaded when the skill runs, and load…](assets/auto_web_3242c33c_fig1.webp)
![原站图表 · Agent marketplace skills grew from 200+ in March to 5,300+ by November, showing rapid up…](assets/auto_web_3242c33c_fig2.webp)
![原站图表 · Bar chart showing steady monthly growth in recorded skill invocations from March to Octo…](assets/auto_web_3242c33c_fig3.webp)
![原站图表 · Three-tier marketplace repository structure with plugin layout and four-step pull reques…](assets/auto_web_3242c33c_fig4.webp)
![原站图表 · AIFX command-line tool manages agents, skills, tools, and telemetry with unified sign-in…](assets/auto_web_3242c33c_fig5.webp)
![原站图表 · Configuration layers merge into aifx agent run, generating configs for Claude Code, Code…](assets/auto_web_3242c33c_fig6.webp)
![原站图表 · Workflow diagram showing a skill repository feeding into CLI, sync, and catalog, powerin…](assets/auto_web_3242c33c_fig7.webp)
![原站图表 · Flowchart showing agent hook, usage event, and pipeline leading to usage dashboard, cata…](assets/auto_web_3242c33c_fig8.webp)
![原站图表 · Twelve skill measures: usage, retention, reach, co-use, cost, context, latency, errors…](assets/auto_web_3242c33c_fig9.webp)
![原站图表 · Workflow diagram for skill development: Discover, Review, Improve, and ship through the…](assets/auto_web_3242c33c_fig10.webp)
![原站图表 · Eval suite prompts: 5% golden cases, 80% real prompts, 15% author judged; tested via cle…](assets/auto_web_3242c33c_fig11.webp)
![原站图表 · Bar chart ranking skills by how much they improve answers; document download helps most…](assets/auto_web_3242c33c_fig12.webp)
![原站图表 · Comparison of installed tool server and code mode, showing token usage: 1.4M vs 900 for…](assets/auto_web_3242c33c_fig13.webp)
![原站图表 · Bug report template showing a failed search.py command with expected, actual, and sugges…](assets/auto_web_3242c33c_fig14.webp)
![原站图表 · Workflow diagram showing six steps from reporting a papercut to closing a fix, with arro…](assets/auto_web_3242c33c_fig15.webp)
<!-- primary-visual-gallery:end -->

## 三层 Git 市场、`aifx` 跨宿主分发与规格编译

2025 年 10 月至 2026 年 11 月，Uber 内部技能从 1 个增至逾 5,300 个，2026 年 10 月跨 Claude Code、OpenCode、Codex 与自研代理的月调用量突破 100 万次。为控制千级技能的上下文成本，`SKILL.md` 采用三段式按需加载：始终仅载入名称与描述（约 100 tokens），触发后读入 500 行以内正文，执行到对应步骤再读脚本与参考文档。

全公司技能收拢于单一 Git 仓库并设三层准入：Domain 层（1 次同伴批准 + CI 即可发布）、Core 层（高频通用技能，须过评测并由平台逐条审核）与 Always-on 层（约 100 个默认开启的基础技能）。统一工具 `aifx` 按公司默认、团队、仓库、工作目录、个人与本地覆盖六层合并配置（后层只增不删），写入各代理原生配置确保跨宿主一致。面对模型升级导致的提示漂移，`Skill Workshop` 将稳定的意图规格 `spec.md` 编译为面向特定模型的 `SKILL.md` 与测试集，并强制 Linter 检验命令校验与「失败现象-修法」恢复表。

## 盲判消融评测、Code Mode 降本与自报障飞轮

Uber 经 `OpenTelemetry` 上报 12 项不含正文隐私的技能指标，评测集按 5% golden cases、80% 真实 prompt 轨迹打分与 15% 作者人工判定配比，并在 Minion、AES 与 devpods 三类洁净室运行（团队认为 70%–90% 通过率比 100% 全绿更具诊断价值）。通过挂载与剥离技能的盲判消融识别净收益：以数仓查询技能为例，剥离后多发 13% 工具调用、错误激增至 6 倍、耗时增 31%，挂载后盲判胜率达 87%；对因模型变强而冗余的旧指令则通过消融果断精简或退休。

成本侧，Uber 通过会话花费快照差值归因单次技能调用成本，并用四条杠杆降本：一是采用 Code Mode 并明文禁止技能携带 `.mcp.json`（默认百余 MCP 工具预载耗 5–7 万 tokens，改用脚本网关落盘切片后，50 行宽表查询自估从 140 万降至约 900 tokens）；二是将大体积检索下沉廉价 Worker 子代理（某追踪技能降本 46%，但某部署技能首周无效，须逐项实测）；三是加载时预跑必用脚本（某搜索技能降本 32%）；四是将占头部会话三分之一花费的 PR 轮询迁入廉价后台代理。常驻技能 `log-papercut` 允许代理遇摩擦时主动提单，经分组、分诊、根因、修复、评测与批准闭环，三个月修复数百故障；维护工厂 Fawkes 被人工驳回的 PR 亦直接反哺评测负样本。

## 交叉核查与口径边界

本工作台核查显示，文中 5–7 万预载 token 与 140 万降至 900 token 均属内部估算，且降本效果不可一概外推（部署技能首周未降本）；全公司代理 Token 总账单占比与低频高危工作流的轨迹评测精度均未披露。

---

## 原文摘录与一手信源存证

> 2025 年 10 月，Uber 的内部技能市场里躺着 1 个 skill。一年之后，这个数字变成了 5000 多个，写过 skill 的有几千人，agent 在一个月里调用它们超过 100 万次。
> — 原文摘录，文字段落 1；证据 `digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5-excerpt-1@2`

> 分层随之而来。任何团队都能开一个 Domain 区域，自己指定审查人，一次同伴批准加一次 CI 检查就能发布，不必等中央小组。用得广的 skill 升到 Core，被推荐、被测试、由固定团队维护，平台团队审查每一处改动。再往上是 Always-on，约 100 个通用技能默认对所有人开启，新员工第一次打开 agent 就带着能用的工具，覆盖提 PR、代码审查、工具访问、数据分析和对话。质量标准随层级升高，发布速度随之下降。
> — 原文摘录，文字段落 2；证据 `digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5-excerpt-2@2`

一手材料：

- How Uber Evals 1 Million Agent Skill Invocations a Month · Uber · [原站](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) · [主体档案：Uber](../entities/companies/Uber.md) · [本地原件](../../../raw/8f968f423412bfbde7390905f4513e877ea25523e2178b5eb0c9fa9af768c942)
  材料版本 `digest-material-8f968f423412bfbde7390905f4513e877ea25523e2178b5eb0c9fa9af768c942@1`；获取方式 `http_full_text`。
  > The same skill runs in Claude Code™, OpenAI Codex™, OpenCode™, and SpaceXSI Cursor® on a laptop, and in all of our hosted agents. — 原文提取
  > Engineers use them for everything, like root-cause analysis and experiment readouts. Other teams use them to retrieve metrics, prepare draft documentation for review, and help account managers answer merchant support questions. — 原文提取

归属与范围：已穿透抓取 Uber Engineering Blog 一手原文《How Uber Evals 1 Million Agent Skill Invocations a Month》（2026-11-23，Andrew Mager、Jason Varbedian、Uday Kiran Medisetty 联合署名），完整提取三段式加载、Git 三层治理（Domain/Core/Always-on）、aifx 六层配置合并、OpenTelemetry 12 项指标、Skill Workshop 规格编译与 Linter、5/80/15 评测集与 Minion/AES/devpods 洁净室环境、盲判消融、Code Mode 与四条降本杠杆、log-papercut 及 Fawkes 人机闭环；同步补充 Uber、Uber Engineering、三位作者及核心系统（aifx、Skill Workshop、Minion、Fawkes）的本体关系与架构声明（stack\_claims）。文中图表内逐月分柱读数、各技能盲判胜率逐项柱值及企业级总 Token 支出占比等未在正文文本披露项已如实登记为来源缺口。

来源缺口：

- `not_disclosed`：Uber 官方博客正文未披露全公司月度 100 万次以上技能调用对应的绝对 Token 支出总额、各模型与代理宿主（Claude Code / Codex / OpenCode / 自研代理）分拆调用份额，以及罕见高风险工作流评测的量化精度指标。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)
- `unavailable`：原文 Figure 3（2026 年 3–10 月分代理月度调用堆叠柱状图）与 Figure 13（各技能盲判消融胜率排名图）的逐项精确数值嵌于静态栅格图片内，纯文本抓取仅获得图注与正文提及的 87% 数据仓库查询胜率等核心锚点，未获取其余技能逐项百分比读数。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)
- `pending_verification`：原文披露的默认 MCP 预载 50,000–70,000 tokens 及 50 行宽表查询从约 140 万降至约 900 tokens 的对比数据为 Uber 内部估算量级（原文注明 Token counts are our estimates），尚缺受控基准与外部独立复现数据。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)

[返回赛道总览](../赛道总览.md#digest-3242c33cc58f4461) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
