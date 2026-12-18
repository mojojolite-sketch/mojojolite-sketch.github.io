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

- 观点：法律 AI 独角兽 Harvey 将设计规范封装为分层 AGENTS.md 并借 MCP 串联客户洞察、语音合成与 Figma 动效管线，验证了“人类定调 + Agent 并行量产”的营销工业化范式，但当前公开案例仍偏重工具生态展示，缺乏单位获客成本与转化 ROI 披露。
- 定义：本文复盘 Harvey 内部“Frontier Marketing Org”实践，核心围绕多工具 MCP 编排、Figma 动效编译器及 Slack 集成协作 Agent `Spectre` 展开。
- 背景与归属：源自 Harvey 官方博客《How Harvey is Building a Frontier Marketing Org》（2026-10-21），由 Shawn Farsai 与 Gabe Pereyra 撰写，涉及成员 Joey（Spectre）与 Ashleigh Whittaker（10 分钟语音克隆）。

<!-- primary-visual-gallery:begin -->
![原论文 p.6 · 谁懂啊！梦幻消除战玩了就戒不掉！](assets/auto_pdf_2d58c86b_p6.webp)
<!-- primary-visual-gallery:end -->

## 规范前置与设计管线重构

- 分层品牌约束：团队用分层 `AGENTS.md` 固化品牌视觉与文案规则（Ink/Ivory 配色与 Harvey Serif/Sans 字体体系），让 Agent 在生成前即受硬性规范约束，避免事后人工返工。
- 放弃 HTML 转向 Figma：团队曾尝试用 HTML/Pretext 生成宣传资产，但因浏览器字体上升/下降部留白（ascent/descent padding）难以精确控制，最终转向支持字高/基线裁切（cap height/baseline trim）与悬挂标点的 Figma。
- 全局资产组件化：建立 `Product Map` 与 `Motion Primitives` 两个全局 Figma 库，将产品界面节点与标准动效原语抽象为 Agent 可调用的积木块。
- 故事板即 PRD：直接在 Figma Motion 中以故事板充当产品需求文档，支持批量消化 50 条评审评论，并结合鼓点均衡（drumbeat EQ）对齐音画节奏。

## 三通道并行量产与组织嵌入

- 跨系统 MCP 编排：两周内累计消耗 15.6B tokens 串联 Figma、ElevenLabs 与 Figma Weave；通过 Enterpret MCP 自动拉取 Gong、Salesforce 与 Slack 客户原声，沉淀出覆盖 13 大类的 44 套通用工作流。
- 动效编译与质检：用 ElevenLabs MCP 生成配音后，经由一段 750 行 JavaScript 引擎编译生成 Figma 动画，并自动输出 contact sheets 供人工快速抽检。
- 三线并发总线：采用 3 个 builder 文件加 1 个 coordinator 文件的并行架构，配合带 20-flow QA Batch 的 Claude artifact 进度看板，在 69 分钟内产出 36 条定制客户视频。
- 限额应对与日常化：触及 Figma 日调用上限后，过夜 Agent 自动继续生成了 97 份脚本与配音；此外将 `Spectre` 接入 Slack，使跨部门成员可直接发指令完成常规素材修改。

## 交叉核查与口径边界

- 本工作台核查 Harvey 官方博客原文，该文系响应 Figma 生态展示语境发布，演示截图中的客户名称多为占位账户。
- 官方仅披露 14 天 15.6B tokens 总量与 69 分钟 36 条视频产出，未公开分工具 token 占比、API 美元账单、Figma 日限额具体阈值及定制视频对真实销售转化的 ROI。
- 本工作台推断：该范式对高频定制 B2B 物料具备显著提效价值，但 750 行编译脚本与分层品牌库的维护门槛决定了其更适合设计工程力量完备的团队。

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
