---
title: "Harvey两周烧156亿token，营销部门变成代码库"
type: blog_digest
sector: "AI应用与开发工具"
source: "Harvey 官方工程博客 (Shawn Farsai / Gabe Pereyra)"
published_at: "2026-10-23"
raw_sha256: "2d58c86bebb4f3c44a99e7695d299c97c06994b66e68fadc99c338ef8344ff89"
material_version: "digest-material-2d58c86bebb4f3c44a99e7695d299c97c06994b66e68fadc99c338ef8344ff89@1"
origin_url: "https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org"
trigger_source: "无尽前沿 Endless Frontier"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
secondary_topics: ["AI编程与多Agent协作"]
topic_confidence: 0.426
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "code_as_rules_lineage", "system": "Harvey", "entity": "Harvey", "mechanism": "把评审批注与创意规范沉淀为可版本化规则代码库，以 3 车道并行 MCP 管线自动执行交付", "metric_or_tradeoff": "两周消耗 156 亿 token 规模化产出，美元账单未披露", "source_url": "https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org"}]
---

<a id="digest-2d58c86bebb4f3c4"></a>
# Harvey两周烧156亿token，营销部门变成代码库

2026-10-23 · Harvey 官方工程博客 (Shawn Farsai / Gabe Pereyra) · 有来源缺口

[本地原件归档](../../../raw/2d58c86bebb4f3c44a99e7695d299c97c06994b66e68fadc99c338ef8344ff89) · 固定材料版本 `digest-material-2d58c86bebb4f3c44a99e7695d299c97c06994b66e68fadc99c338ef8344ff89@1` · [一手原站](https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org)

## 观点

- 观点：==Harvey 将品牌规范固化为分层 `AGENTS.md` 并借 MCP 串联动效管线，69 分钟量产 36 条定制视频==，但案例偏重 Figma 生态展示，缺乏分工具账单与真实获客转化 ROI。
- 定义：复盘 Harvey 内部「Frontier Marketing Org」工程实践，围绕分层品牌约束、MCP 编排、JS 动效编译器与 Slack 代理 `Spectre`（Harvey 内部协作代理平台）。
- 背景与归属：核自 Harvey 官方博客（2026-10-21），Shawn Farsai 与 Gabe Pereyra 署名，涉及 Joey 与配音叙述者 Ashleigh Whittaker。

## 旧范式痛点与工程基线对照

多数 B2B 营销团队引入 AI 生成定制素材后，往往陷入「生成快、返工慢」的僵局，传统基线存在两条突出的工程短板：

1. 纯文本规范与 HTML 排版精度失控：仅靠纯 Markdown 文档描述品牌风格（Brand Guidelines）只能覆盖色值与字号，难以约束复杂网格与元素间视觉关系；Harvey 先试水 HTML/Pretext 自动生成宣传资产，但浏览器行盒对字体上升/下降部留白（ascent/descent padding）难以像素级控制，标题字高无法精确贴合网格线。
2. 人工往返拉扯与单文件并发超时：单靠提示词制作定制视频需 15–20 分钟反复修改才能可用，且单个 Figma 文件同一时间只允许一个代理写入，多代理排队很快触发 2 分钟接口超时，无法支撑面向数百家目标客户（Every Account）的规模化交付。

针对这两处瓶颈，Harvey 团队改道支持字高/基线裁切（cap height/baseline trim）与悬挂标点的 Figma 作为渲染载体，并建立三层前置规范与并行总线；其代价转换在于团队需投入 750 行自研 JavaScript 动效编译引擎与持续维护的 Figma 全局组件库，把后期返工成本前置到设计工程建设：

1. 分层 `AGENTS.md` 硬约束：构建面向代理的品牌视觉规范库（Agentic Brand Guidelines），将 Ink/Ivory 配色方案与 Harvey Serif/Sans 字体体系写入顶层与项目级分层规则，Agent 在动笔与出图前即受规范锁死，将合规校验左移。
2. 全局组件库抽象：在 Figma 中沉淀 `Product Map`（由代理抓取产品全部界面重建的全局组件库）与 `Motion Primitives`（标准动效原语库，Primitives 指可复用基础动画部件），把品牌资产转化为 Agent 可直接拼装的确定性积木。
3. 故事板即 PRD：为 Harvey Artifacts（产品功能，文中亦指代 Claude 交互追踪看板）制作发布影片时，直接在 Figma Motion 中以故事板充当需求文档，支持一次性批量消化 50 条评审意见，并用鼓点均衡（drumbeat EQ）对齐音频与画面节奏。

- 纯 Markdown 失真与 HTML 排版留白误差 → 改道 Figma 载体并固化 Agentic Brand Guidelines 与全局组件库 → ==规范左移且单次故事板可批量消化 50 条评审意见==。

## MCP 编排、动效编译与三通道并发量产

在两周（14 天）集中运转中，团队累计消耗 15.6B tokens 打通客户洞察、配音、编译与质检闭环（修正此前外部报道将 `Enterpret` 误拼为 `Enterprit` 的拼写错误）：

| 流水线环节 | 工具栈与实现机制 | 实测吞吐与工程产出 |
| --- | --- | --- |
| 客户原声采集 | Enterpret MCP 自动聚合 Gong、Salesforce 与 Slack 客户反馈 | 沉淀覆盖 13 大类的 44 套通用营销工作流 |
| 语音与动效编译 | ElevenLabs MCP 生成克隆配音（Ashleigh Whittaker 10 分钟采声）+ 750 行 JS 引擎编译 Figma 动画 | 自动输出 contact sheets 供设计团队批量快速抽检 |
| 三通道并发总线 | 3 个 builder 文件 + 1 个 coordinator 文件并行架构，配 20-flow QA Batch 的 Claude artifact 看板 | 69 分钟内产出 36 条账户定制客户视频 |
| 限额兜底与日常协作 | 触发 Figma 日调用上限后由过夜 Agent 续跑；Slack 嵌入协作代理 `Spectre` | 过夜产出 97 份脚本与配音；跨部门成员可在 Slack 直接下发常规素材修改指令 |

- 单文件排队 2 分钟超时与 API 日限额瓶颈 → 拆分为 3 builder + 1 coordinator 并行总线并配过夜续跑 → ==69 分钟量产 36 条定制视频，过夜续产 97 份脚本配音==。

## 交叉核查与口径边界

本工作台核查确认，官方博客发于 Figma 生态合作展示语境，演示截图多为占位客户名；全文仅报 14 天 15.6B tokens 总消耗、36 条定制视频与 97 份过夜产出，未披露分工具 token 拆分、API 美元账单、Figma 日限额具体阈值及定制视频对成单的真实转化 ROI。本工作台推断，该工作流高度依赖 750 行自研动效编译脚本与持续维护的 Figma 品牌组件库，在设计工程能力完备的高客单价 B2B 团队提效明显，中小团队直接照搬易陷入脚本与规则维护反噬。

---

## 原文摘录与一手信源存证

> 10 月 21 日，Figma 问 Harvey一个问题，你们在 MCP server 上到底造了什么。Harvey 的联合创始人 Gabe Pereyra 与市场负责人 Shawn Farsai 一起写了篇长文回答，题目叫《Harvey如何建造一个前沿营销组织》。
> — 原文摘录，PDF p.1；证据 `digest-material-2d58c86bebb4f3c44a99e7695d299c97c06994b66e68fadc99c338ef8344ff89-excerpt-1@1`

> 这篇文章值得读，因为它是一份罕见的、写清了工程细节的「AI 重构部门」实录。里面有发布会 demo 不会讲的东西，踩过的坑、绕过的路、最后跑通的系统。
> — 原文摘录，PDF p.1；证据 `digest-material-2d58c86bebb4f3c44a99e7695d299c97c06994b66e68fadc99c338ef8344ff89-excerpt-2@1`

> 他们的做法从一次纯 agent 的创作开始，做了一支 Harvey Artifacts 的发布片，全程在 Figma里完成。agent 把每一个镜头建为一个 Figma Motion 帧，在时间线上给每个机位运动、UI状态、每一行字打上关键帧，最后直接从文件导出成片。
> — 原文摘录，PDF p.1；证据 `digest-material-2d58c86bebb4f3c44a99e7695d299c97c06994b66e68fadc99c338ef8344ff89-excerpt-3@1`

一手材料：

- How Harvey is Building a Frontier Marketing Org · Harvey · [原站](https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org) · [主体档案：Harvey](../entities/companies/Harvey.md) · [NotebookLM](https://notebook.google.com/notebook/d14c426f-cce0-46a7-aa8e-efbe2ba1f98f) · [Drive](https://drive.google.com/file/d/1HjATr6-l8RGC7RmNmehJ1HAn_H_bucvG/view?usp=drivesdk)
  材料版本 `digest-material-0d5f8fac4fb540d1e22d129c5a66f8715ee3240586c0a63c23007f1625533fd1@6`；获取方式 `http_full_text`。
  > Harvey’s marketing team built an agent-powered creative system combining brand guidelines, reusable Figma libraries, and parallel workflows to turn ambitious ideas into repeatable work at scale. — 原文提取
  > Recently, Figma asked us what Harvey was building with its MCP server. This is the long answer. — 原文提取

归属与范围：已穿透至 Harvey 2026-10-21 官方工程博客原文《How Harvey is Building a Frontier Marketing Org》（市场负责人 Shawn Farsai 与联合创始人 Gabe Pereyra 署名），微信公众号「无尽前沿 Endless Frontier」退居触发线索（trigger\_source）。核查纠偏触发稿三处细节：(1) 客户反馈聚合 MCP 原文为 Enterpret 而非触发稿所误拼的 Enterprit；(2) 原文未披露 15.6B tokens 的分工具消耗拆分、API 美元账单及账户定制视频的成单转化率；(3) 结合库内 Harvey.md、GC AI.md 与 GC AI 官方对比页对照两家法律 AI 企业的容错边界与扩展逻辑。

来源缺口：

- `not_disclosed`：Harvey 官方博客披露 Shawn Farsai 过去 14 天跨 Figma、ElevenLabs 与 Figma Weave 消耗 15.6B tokens，但未披露各工具独立 token 占比、Figma 调用配额上限及对应的美元 API 账单成本。 [线索](https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org)
- `not_disclosed`：Harvey 未公开数百条账户定制视频的销售打开率、PoC 转化增量及客户反馈归因数据，亦未披露内部协作代理平台 Spectre 在跨部门场景的调用规模与人工审批通过率。 [线索](https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org)

[返回赛道总览](../赛道总览.md#digest-2d58c86bebb4f3c4) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
