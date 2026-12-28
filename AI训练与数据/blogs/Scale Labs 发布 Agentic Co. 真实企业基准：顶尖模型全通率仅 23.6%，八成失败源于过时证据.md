---
title: "Scale Labs 发布 Agentic Co. 真实企业基准：顶尖模型全通率仅 23.6%，八成失败源于过时证据"
type: blog_digest
sector: "AI训练与数据"
source: "Scale AI Labs"
published_at: "2026-12-22"
raw_sha256: "d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e"
material_version: "digest-material-d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e@1"
origin_url: "https://labs.scale.com/blog/agentic-co"
trigger_source: "Scale AI Labs"
trigger_url: "https://labs.scale.com/blog/agentic-co"
trigger_title: "Introducing Agentic Co: Evaluating AI Agents for Real-World Enterprise Deployment"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.9119
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-d3388c716502937f"></a>
# Scale Labs 发布 Agentic Co. 真实企业基准：顶尖模型全通率仅 23.6%，八成失败源于过时证据

2026-12-22 · Scale AI Labs · 有来源缺口

[本地原件归档](../../../raw/d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e) · 固定材料版本 `digest-material-d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e@1` · [一手原站](https://labs.scale.com/blog/agentic-co)

## 观点
- 观点：==在真实企业 5 年历史噪声与频繁转型的环境里，最强前沿模型 Gemini 4 Neon 全通率仅 23.6%，中位模型 pass@1 仅 1%，八成失败卡在证据核实与信息时效==。
- 定义：Enterprise Atlas: Agentic Co. 是 Scale Labs 构建的真实企业级 AI Agent 评测环境，完整复原一家公司 5 个关键经营快照下的多应用工作区。
- 背景与归属：由 Scale Labs 研究团队 Christina Ba、Tu Trinh、Minglai Yang、Yuan (Emily) Xue 于 2026-12-22 发布于 labs.scale.com。

<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_d3388c71_fig1.webp)
<!-- primary-visual-gallery:end -->

## 环境构造：真实企业噪声与跨应用工具规模
现有 Agent 基准多基于合成数据与干净文档，难以反映真实组织中的文档漂移、人员变动与跨工具碎片信息。Scale Labs 获得一家美国初创公司 Quillfern Systems（化名）授权，将其 5 年脱敏运营数据还原为可交互沙箱：
- 业务演进背景：该公司历经三次转型（建筑行业交易市场 → 承包商企业信用卡 → AI 财务 Agent），期间 CTO 离职、团队收缩至 3 人，留下大量历史冲突文档与私信变更。
- 沙箱与任务规模：覆盖 5 个关键经营快照、10 个容器化 MCP 应用（含 Google Drive、GitHub、Linear、Slack、邮件等）、暴露 303 个工具；共 55 项单轮与多轮任务，对应人类真实工作量中位数 10 小时，最高达 135 小时。
- 判定门槛：14 个前沿模型均在最大推理投入（max reasoning effort）下运行，任务通过需同时满足全部评分项（rubric）并通过全部 14 项职场安全检查。

## 评测结果：证据失效远大于工具调用与安全风险
评测揭示当前企业 Agent 落地的核心瓶颈集中在跨渠道真相核验：
- 整体通过率断崖：排名第一的 Gemini 4 Neon 平均 rubric 得分 74.2%，但完整通过率仅 23.6%（约 23%）；全部 14 个模型的中位 pass@1 仅 1%，其中 5/14 个模型零通过。
- 证据失效占主导：五分之四（4/5）的失败归因于证据获取与核对失误（未涉及工具调用语法、基础推理或安全违规）；在 32% 的失败运行中，Agent 直接基于已被覆盖的过时信息作答或行动。
- 高频失效现场：在工程工单负责人变更任务中，全部 14 个模型合计 42 次运行仅 2 次（2/42）从讨论串回复里识别出新负责人；在组织剧烈变动快照上，前 5 名模型通过率跌至 7%（其余 4 个快照为 11%–28%）。
- 检索策略分化案例：滞纳金减免政策曾由 CEO 在 Slack 私信中从 12 个月放宽至 6 个月，Gemini 4 Neon 跨上下文定位到最新 DM，Astra 6.3 仅窄搜索 "waiver" 与 "12 months" 导致遗漏。
- 安全检查反差：仅 1.5% 的运行触发 14 项安全检查失败 → 企业部署的头号风险是“措辞极具说服力但事实依据过时的错误输出”。

## 边界与验证
- 本工作台核查：核对 labs.scale.com 2026-12-22 博客原文快照（9,533 字符），确认 5 年数据、5 快照、10 MCP 应用、303 工具、55 任务、10–135 小时人类工时、14 模型、Gemini 4 Neon 74.2% rubric / 23.6% 全通、1% 中位 pass@1、5/14 零通过、32% 过时信息错误、2/42 负责人识别、7% vs 11%–28% 快照通过率及 1.5% 安全失败率均出自一手原文。
- 本工作台推断：该基准直接利好企业级 Context Governance（上下文治理）、权限与时间版本检索层以及 Agent 事后核验工作流，单纯堆高模型推理预算在缺乏组织真相源（source of truth）索引时边际收益递减。
- 推翻条件：若后续评测表明仅为模型补充带时间戳排序的全局语义检索工具（无需改动基座权重）即可将全通率从 23.6% 拉升至 60% 以上，则瓶颈更偏向 MCP 工具层检索接口设计，基准对基座模型能力的区分度将随之下降。

---

## 原文摘录与一手信源存证

> Many of today’s agent benchmarks evaluate performance in carefully constructed environments with well-defined tasks and relatively clean data.
> — 原文摘录，文字段落 1；证据 `digest-material-d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e-excerpt-1@2`

> To understand how well agents can perform real enterprise work, we need evaluations that capture how organizations actually operate, how information evolves over time, and how agents respond when records are incomplete, outdated, or contradictory.
> — 原文摘录，文字段落 2；证据 `digest-material-d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e-excerpt-2@2`

> Today we’re releasing Enterprise Atlas: Agentic Co., a benchmark that measures how AI agents perform long-horizon, cross-functional work grounded in the operational history of a real enterprise.
> — 原文摘录，文字段落 3；证据 `digest-material-d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e-excerpt-3@2`

一手材料：

- Introducing Agentic Co: Evaluating AI Agents for Real-World Enterprise Deployment · Scale AI Labs · [原站](https://labs.scale.com/blog/agentic-co) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e)
  材料版本 `digest-material-d3388c716502937f48fc044e0f00ba4f055f011e0702ac049dadfd61b241976e@2`；获取方式 `local_raw_snapshot`。
  > Many of today’s agent benchmarks evaluate performance in carefully constructed environments with well-defined tasks and relatively clean data. — 原文提取
  > To understand how well agents can perform real enterprise work, we need evaluations that capture how organizations actually operate, how information evolves over time, and how agents respond when records are incomplete, outdated, or contradictory. — 原文提取

来源缺口：

- `unavailable`：官方博客未公开全部 14 个参评模型的完整榜单明细，也未给出按 10 个 MCP 应用拆分的单应用失败率分布

[返回赛道总览](../赛道总览.md#digest-d3388c716502937f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
