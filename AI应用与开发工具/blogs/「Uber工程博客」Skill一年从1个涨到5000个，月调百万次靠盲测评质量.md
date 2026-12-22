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

- 观点：==企业 Agent Skills 破千级规模与百万级月调用后，瓶颈已转向跨宿主分发、上下文计费与非确定性退化==，须按可编译、可归因、可淘汰的软件资产运营。
- 定义：Uber 工程团队围绕开放规范 `SKILL.md` 构建的全公司代理技能市场、统一 CLI（`aifx`，由 Uber 跨宿主代理平台团队 AIFX 维护）、规格编译器（`Skill Workshop`，将意图规格编译为技能正文与评测集的运营平台）与轨迹盲判消融治理体系。
- 背景与归属：依据 Uber Engineering Blog 2026-11-23 技术长文整理，属内部工程平台复盘，文中量化指标均来自 Uber 内部遥测与自建评测，未附第三方独立审计。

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

## 旧范式痛点与工程基线对照

在代理技能规模尚处数十个的早期阶段，工程团队通常依靠零散的提示词模板、仓库内静态说明文件以及预加载全部 MCP 工具定义来驱动编码代理。随着企业内部技能数量迈入千级、月度调用突破百万次，这套作坊式基线迅速暴露出四类结构性失灵。

第一是上下文膨胀与隐性计费：若默认向会话预载百余个 MCP 工具定义，单次启动即消耗 5–7 万 tokens，在高频并发场景下造成持续的上下文重复计费。第二是多宿主配置碎片化：工程师同时使用 Claude Code、OpenCode、Codex 与自研代理，各宿主配置文件互不兼容，同一套团队规范难以同步生效。第三是模型升级引发的提示漂移：底层基础模型迭代后，原有硬编码提示词极易出现行为退化，甚至因模型能力增强而演变为冗余噪声。第四是收益黑盒化：缺少对照评测与单次成本归因时，团队无法判断某个技能究竟带来净提效还是徒增错误与 Token 账单。Uber 的平台重构正是针对这四类工程痛点建立系统化治理基线。

## 三层 Git 市场、跨宿主分发与规格编译

2025 年 10 月至 2026 年 11 月，Uber 内部技能总量从 1 个攀升至逾 5,300 个，2026 年 10 月跨 Claude Code、OpenCode、Codex 与自研代理的月调用量突破 100 万次。为压低千级技能库的上下文开销，`SKILL.md` 强制采用三段式按需加载架构：会话初始化仅载入名称与简短描述（约 100 tokens），命中触发后再读入 500 行以内的正文规范，执行到特定环节才按需读取脚本与参考文档。

分发治理上，全公司技能收拢至单一 Git 仓库并划分三层准入阶梯：Domain 层允许业务团队在 1 次同伴批准加 CI 校验后快速发布；Core 层收纳高频通用技能，须通过评测基准并由平台团队逐条审核；Always-on 层则精选约 100 个默认开启的基础技能。为打通异构代理客户端，统一命令行工具 `aifx` 按照公司默认、团队、仓库、工作目录、个人与本地覆盖六层规则合并配置（后层仅增量追加、不删减上层强制项），再写入各代理原生配置目录，保障跨宿主行为一致。

面向底层模型迭代带来的提示漂移，Uber 推出 `Skill Workshop` 将稳定的意图规格文件 `spec.md` 编译为适配特定模型的 `SKILL.md` 及配套测试集，同时通过 Linter 强制检查命令合法性以及「失败现象-修法」恢复表，把技能维护纳入标准软件编译与质检流水线。

## 盲判消融评测、Code Mode 降本与自报障飞轮

可观测与质量评估侧，Uber 经 `OpenTelemetry` 采集 12 项剥离正文隐私的技能遥测指标。评测集按照 5% golden cases、80% 真实 prompt 轨迹打分与 15% 作者人工判定的比例构建，并在 Minion、AES 与 devpods 三类洁净室环境中运行；工程团队指出，70%–90% 的通过率区间比 100% 全绿更能暴露真实边界并具备诊断价值。平台通过挂载与剥离技能的盲判消融实验核算净收益：以数仓查询技能为例，剥离后工具调用增加 13%、错误激增至 6 倍、执行耗时增加 31%，挂载状态下盲判胜率达 87%；对于因模型能力跃升而失去增益的旧技能，团队则依据消融结果果断精简或淘汰。

成本治理侧，Uber 借助会话花费快照差值归因单次技能调用成本，并落地四条降本杠杆：一是全面转向 Code Mode 并明文禁止技能携带 `.mcp.json`，改用脚本网关将查询结果落盘切片（50 行宽表查询自估从 140 万降至约 900 tokens）；二是将大体积检索下沉至廉价 Worker 子代理（某追踪技能降本 46%，但某部署技能首周无效，印证须逐项实测）；三是在技能加载阶段预跑必用脚本（某搜索技能降本 32%）；四是将占据头部会话三分之一花费的 PR 轮询任务迁移至廉价后台代理。运维闭环上，常驻技能 `log-papercut` 支持代理在遭遇流程摩擦时主动提单，经分组、分诊、根因定位、修复、评测与批准闭环，三个月内修复数百项故障；代码维护工厂 Fawkes 被人工驳回的 PR 亦直接回流为评测负样本。

关键工程治理因果转化如下：

- 预载百余个 MCP 工具定义启动即耗 5–7 万 tokens → 禁用 `.mcp.json` 并转向 Code Mode 脚本网关、Worker 子代理与预跑脚本 → ==宽表查询自估降至约 900 tokens，追踪与搜索技能降本 46% 与 32%==。
- 千级技能收益黑盒且底层模型升级诱发提示漂移 → 构建 5%/80%/15% 评测集并在洁净室执行挂载与剥离盲判消融 → ==数仓查询技能剥离后错误激增至 6 倍，挂载盲判胜率达 87%==。

## 工程边界与可复现条件

Uber 方案的关键思想（单一 Git 仓库分级准入、`SKILL.md` 三段式渐进加载、禁用技能内嵌 `.mcp.json` 与盲判消融评测）具备较强的方法论迁移价值，但整套基础设施紧密耦合 Uber 内部生态：包括统一分发工具 `aifx`、洁净室运行环境 Minion/AES/devpods 以及维护工厂 Fawkes，均未对外开源。中小团队若要复刻该体系，可先采用轻量 Git 规范、脚手架脚本替代重型 MCP 预载与小规模真实轨迹消融，逐步演进至规格编译与自动化自报障闭环。

## 交叉核查与口径边界

本工作台核查显示，文中提及的 5–7 万预载 token 消耗及宽表查询从 140 万降至 900 tokens 均属 Uber 内部估算值，且降本手段的效果存在显著场景分化（如某部署技能引入 Worker 子代理首周并未实现降本），不宜直接外推至所有任务类型；此外，全文未披露全公司代理 Token 总账单的绝对规模与占比，亦未交代低频高危生产工作流在轨迹评测中的召回精度。本工作台推断，在缺乏跨组织成本对照与高危操作误判率数据的前提下，该案例对千人以上研发平台的架构设计参考价值高于具体降本百分比本身。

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
