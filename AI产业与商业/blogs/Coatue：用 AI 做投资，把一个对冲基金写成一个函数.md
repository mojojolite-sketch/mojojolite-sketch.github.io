---
title: "Coatue AI 负责人 Frank Long：百亿美元对冲基金的投研操作系统与四色执行器架构"
type: blog_digest
sector: "AI产业与商业"
source: "Coatue Management · AI Engineer NYC 2026"
published_at: "2026-11-09"
raw_sha256: "ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8"
material_version: "digest-material-ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8@1"
origin_url: "https://www.youtube.com/watch?v=AYFcmnQrZCg"
trigger_source: "大声思考ThinkingAloud"
trigger_url: "https://mp.weixin.qq.com/s/5uZ4DM0ecWxgktBMIAkO3g"
trigger_title: "Coatue：用 AI 做投资，把一个对冲基金写成一个函数"
user_comments: "coatue真是前沿啊…"
status: "processed_with_gaps"
primary_topic: "AI并购运营与企业转型"
topic_confidence: 0.8108
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
---

<a id="digest-ee6d45945db42f87"></a>
# Coatue AI 负责人 Frank Long：百亿美元对冲基金的投研操作系统与四色执行器架构

2026-11-09 · Coatue Management · AI Engineer NYC 2026 · 有来源缺口

[本地原件归档](../../../raw/ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8) · 固定材料版本 `digest-material-ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8@1` · [一手原站](https://www.youtube.com/watch?v=AYFcmnQrZCg) · [触发线索（大声思考ThinkingAloud）](https://mp.weixin.qq.com/s/5uZ4DM0ecWxgktBMIAkO3g)

> [!IMPORTANT]
> 用户关注点（TG）：coatue真是前沿啊…

## 观点
- 观点：Coatue 将千亿级对冲基金投研抽象为 `fund(c_external, c_internal) -> (selection, size, timing)` 函数，反对盲目“全链路 LLM 化”，主张用确定性代码、传统机器学习、大模型与人类四类执行器分层路由，并围绕北极星指标对生产图谱持续爬坡优化。
- 定义：Screen-to-API Parity 指将分析师屏幕可见的全部内部数据与操作以 APIs 与 API/function 形态暴露给 Agent；`c_internal` 为包含十余年历史持仓、潜在流动性、风控限额及已执行与放弃交易备忘录的专有上下文。
- 背景与归属：本文基于 Coatue Management AI 负责人兼合伙人 Frank Long（前高盛 VP、Google PM）于 2026 年 11 月 5 日在 AI Engineer NYC 2026（AIE）的 14 分钟主题演讲（含 Architecture Breakdown 与 Abstraction 拆解），结合其合著文章与公开行业实践整理，属于 AI 产业与商业视角下的买方投研工程化拆解。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_ee6d4594_fig1.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig2.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig3.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig4.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig5.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig6.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig7.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig8.webp)
<!-- primary-visual-gallery:end -->

## 投研操作系统与内部上下文
- 买方护城河：Coatue 管理规模（AUM）约 \$70B 至 \$90B 以上，外部市场信号高度同质化，真正决定超额收益的是 `c_internal`，即十年以上持仓演变、未成交观察清单、仓位约束与决策复盘记录。
- 接口对齐原则：Frank Long 提出 Screen-to-API Parity，以“若只给 25% 系统登录权限，人类分析师也无法工作”类比，强调 Agent 必须通过统一 API 读取与屏幕等价的内部研究与组合状态。
- 采集分析决策流：投研主干拆为采集（gather）、分析（analyze）与决策（decide）三段；以韩国半导体与 AI 资讯子模块为例，按 MCP/CLI 抓取、过滤韩国 NBA 等噪声、翻译提炼、对照 `c_internal` 校验、提出更新五步串联。

## 四色执行器与生产图谱爬坡
- 拒绝全链路大模型：Frank Long 与 Nick Gagnet 合著《Agents Are the New Users of CPUs》，指出确定性过滤与高频拉取交给大模型既贵又慢，应按任务边界拆给四类执行器。
- 黑绿灰红分工：黑色代表确定性代码（如 P/E 小于 15 筛选、24 小时 API 轮询）；绿色代表传统机器学习（Classical ML）模型；灰色代表分层调用的大中小 LLM 与 Agent（按 xhigh/high/med 推理档位配 Harness）；红色保留给人类，处理管理层访谈、模糊判断及组合落地。
- 超参空间优化：在真实投研有向图中，单节点常含 10 个以上超参数、每参数逾 20 种取值，组合复杂度（Complexity）极高，靠人工难以收敛，必须建立北极星指标并做持续爬坡迭代。

## 交叉核查与口径边界
- 公开演讲边界：本工作台核查确认，演讲仅披露架构原则与单个资讯子模块流程，未公开实盘 PnL、Sharpe、Applied Innovation 明细、内部 API Schema、模型配比及另类数据采购清单。
- 可迁移性提示：本工作台推断，四色执行器与接口对齐框架对中大型买方具备直接借鉴价值，但小团队缺乏十年级结构化 `c_internal` 沉淀，直接照搬难以复现同等杠杆。

---

## 原文摘录与一手信源存证

> 你可以把对冲基金看成一个函数：它接收两个参数——外部上下文和内部上下文——然后输出一个元组：selection、size、timing。买什么？买多少？什么时候？
> — 原文摘录，文字段落 1；证据 `digest-material-ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8-excerpt-1@2`

> 任何一个人能在屏幕像素上看到的东西，你公司里的 agent 都应该能通过 API 看到。我常用的类比是：想象你把史上最聪明的人、在世最伟大的投资者招进公司，但你给他的电脑只有 25% 的服务有登录权限。
> — 原文摘录，文字段落 2；证据 `digest-material-ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8-excerpt-2@2`

一手材料：

- AI Agents Will Upend Investing Even More Than Coding — Frank Long, Coatue · Coatue Management · Frank Long (AI Engineer NYC 2026) · [原站](https://www.youtube.com/watch?v=AYFcmnQrZCg) · [主体档案：Coatue Management](../entities/funds/Coatue%20Management.md) / [主体档案：AI Engineer](../entities/labs/AI%20Engineer.md) · [本地原件](../../../raw/6a8d490e9a602afac9394f8d066600a1ba25c6d355f79e20c5a0e3ed3fa23f35)
  材料版本 `digest-material-6a8d490e9a602afac9394f8d066600a1ba25c6d355f79e20c5a0e3ed3fa23f35@1`；获取方式 `web_search_verified_primary`。
  > Primary Source Verification Snapshot (#344) =========================================  1. Talk & Primary Video Metadata -------------------------------- - Title: AI Agents Will Upend Investing Even More Than Coding - Speaker: — 原文提取
  > Coatue has spent over a decade building internal data science teams, ingestion pipelines, and an organizational note-taking culture capturing rationale behind every trade made or passed over decades.  3. Engineering Architecture — 原文提取

归属与范围：已穿透至 AI Engineer NYC 2026 原演讲 https://www.youtube.com/watch?v=AYFcmnQrZCg（2026-11-05，14 分 04 秒），并核实讲者 Frank Long（Coatue Management Head of AI & Partner，2025 年加入，此前任 Goldman Sachs Global Institute VP 与 Google Product Manager）及 Philippe Laffont 创立的 Coatue 一二级科技投研平台背景；微信公众号「大声思考ThinkingAloud」全文中译稿退居 trigger\_source 触发线索，正文重排为状态压缩函数架构先行并补齐本体关系边。

来源缺口：

- `not_disclosed`：这场 14 分钟大会公开演讲未披露 Coatue 内部实盘 PnL 归因、夏普比提升、具体 API Schema、实际选用的模型与 harness 供应商配比，以及私密另类数据源清单。 [线索](https://www.youtube.com/watch?v=AYFcmnQrZCg)
- `unavailable`：经多次公开检索，LinkedIn、X 与 AI Engineer 讲者目录均未公开索引 Frank Long 个人官方社交账号 URL（仅核实其 2025 年加入 Coatue 任 Head of AI & Partner，此前任 Goldman Sachs Global Institute VP 及 Google Product Manager），故未在实体入口中凭空构造个人社交链接。 [线索](https://www.coatue.com/)

[返回赛道总览](../赛道总览.md#digest-ee6d45945db42f87) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
