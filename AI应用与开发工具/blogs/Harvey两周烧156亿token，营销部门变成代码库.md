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

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Harvey Frontier Marketing Org 是什么（核心定义）==：Harvey 市场与开发工具团队构建的代理驱动（agent-powered）创意生产体系，通过 MCP（Model Context Protocol）将前沿模型接入 Figma、Figma Motion、Figma Weave、ElevenLabs 与内部代理平台 Spectre，并把品牌规范拆解为类似 AGENTS.md 的层级式组件真源库，将单条人工提示词调优转为可并发执行的发布片与客户定制演示视频管线。
- 背景与归属：一手信息源自 [Harvey 官方技术博客](https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org)（2026 年 10 月 21 日发布），署名为 Harvey 市场负责人 Shawn Farsai 与 Gabe Pereyra；开发工具团队成员 Joey 参与搭建 Spectre 创意代理集成，系统内使用的标准配音音色克隆自团队成员 Ashleigh Whittaker 的公开影像素材。
- 核心实证与边界：实测吞吐方面，Shawn Farsai 在此前 14 天内跨 Figma、ElevenLabs 与 Figma Weave 累计消耗 15.6B tokens；三通道并行总线单批任务在 69 分钟内产出 36 条账户定制演示视频，触发 Figma 每日调用上限后由夜间代理继续生成后续 97 条视频的脚本与配音。实证边界方面，官方未披露三款工具各自独立的 token 占比、Figma 日调用配额阈值及对应美元 API 账单成本；同时也未公布账户定制视频的销售打开率、PoC 转化增量、客户反馈归因，以及 Spectre 在跨部门场景下的总调用规模与人工审批通过率（文中图表的账户名称与联系人均为虚构占位）。

> 口径与利益披露：本文全部事实源自 Harvey 官方发布的技术博客，作者在文首声明该文系回应 Figma 关于「Harvey 基于其 MCP server 正在构建什么」的提问；系统栈涉及 Harvey 自研平台与外部商业产品（Figma、Figma Weave、ElevenLabs、Claude、Enterpret MCP），不含独立第三方审计或商业转化归因报告。

### 一、核心机制与关键数据

1. 像维护代码库一样构建层级式品牌与产品真源

团队以工程仓库的方式组织 Figma 资产（见 [Harvey 官方博客原文](https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org)）：
- 渐进式披露规范（Agentic Brand Guidelines）：品牌顶层规则承担类似 AGENTS.md 的角色，每个项目目录单独维护仅包含增量上下文与变更日志的局部 AGENTS.md，代理按「品牌总则 → 项目约束 → 当前任务」逐级加载信息。颜色原语以 Ink 与 Ivory 为主色调、辅色仅用于强调、数据色仅限图表且禁止渐变；Harvey Serif 与 Harvey Sans 的全部字阶均固化为 Figma 文本样式。
- 放弃 HTML 画布转向 Figma 的排版物理原因：团队曾基于 Pretext 在 HTML 中自建布局引擎，但浏览器会依据字体的 ascent（上行部）与 descent（下行部）为行盒增加内边距，导致标题的大写字高（cap height）无法精确贴合设计网格线。Figma 支持将文本边界精确修剪至 cap height 与 baseline（基线），原生处理悬挂标点（hangs punctuation），并将模块化（modular）、基线（baseline）、复合（compound）及层级（hierarchical）网格直接作为布局约束供代理调用，解决 Markdown 文档在长篇 PDF 指南和图表结构上难以准确描述空间关系的短板。
- Product Map 与 Motion Primitives 双库解耦：针对部分界面属 vibe coded 产物且原稿分散的问题，代理遍历全应用并点击所有交互按钮，在 Figma 组织库中重建全套关键页面作为单一真源（Product Map），按 Home、Agents、Drafting 与 Review Tables 等功能区归类；Motion Primitives 则将标题卡、字幕条（lower thirds）、文字动效及文档红线（redlines）抵达等产品微交互封装为全局动画组件库，单点修正即可同步到所有引用成片。

2. 从发布片分镜到夜间批量账户定制视频流水线

- 分镜驱动（Storyboard as PRD）：在制作 Harvey Artifacts 发布片时，团队先在 Figma Motion 中确定分镜脚本作为生产前置规格（相当于软件开发中的 PRD），代理在画布上逐帧设置镜头推进、UI 状态与文本时间线并直接导出剪辑；评审阶段支持画布内一次堆积 50 条评论，由代理批量重做并询问哪些修改意见应固化为规则。音乐节拍对齐时，代理根据标记的鼓点重定时长，并在结尾感染力不足时完成音轨剪辑、均衡器（EQ）调整与音效叠加，给出 4 至 5 套结尾方案。
- 跨数据源脚本生成与语音克隆：初期手动提示词调优每条定制演示需耗费 15 至 20 分钟往返修改，团队随后抽象出覆盖 13 个业务分类（含 Contract Work、Litigation、Memory、Word 与 Outlook 等）的 44 套公司无关演示流程菜单。执行账户定制时，代理通过 Enterpret 的 MCP 汇总 Gong 通话记录、Salesforce 输赢单报告与 Slack 讨论生成定制脚本，并调用 ElevenLabs MCP 使用由 10 分钟素材训练的 Ashleigh Whittaker 音色克隆生成旁白（ElevenLabs 语音库同时收录了多位团队成员的访谈克隆音色）。
- 750 行 JavaScript 渲染引擎与并发总线调度：一套约 750 行 JavaScript 引擎将脚本节拍列表编译为 Figma 动画（自动处理镜头、转场、字幕、光标点击节奏与片尾卡），并生成缩略图联系表（contact sheets）自动拦截被裁切的文字、过小字号与游离指针。为绕开单一共享 Figma 文件仅允许单个代理写入导致的排队延迟（单次调用曾被拖慢至 2 分钟并触发超时），团队设计了三通道并行总线（3 个独立通道文件各自绑定 1 个 builder 代理，外加 1 个负责导出、混音与交付的 coordinator 代理），配合作为统一状态板的 Claude artifact 追踪表（内设覆盖 20 条法律工程常见流量的 QA Batch 抽检页签），实现 69 分钟内交付 36 条定制视频，并在触及 Figma 日配额上限后继续于夜间完成另外 97 条视频的脚本与配音。

3. 多模态生成管线与 Slack 多人实时协作

- Figma Weave 图像与视频工作流：Weave 作为 Figma 内置的图像与视频模型链式画布，通过同一套 Figma MCP 向代理开放；画面需要摄影照片、纹理或特定镜头时，代理依据 Agentic Brand Guidelines 中的美术指导选取已保存的 Weave 工作流生成素材并直接置入画布。
- 基于 Spectre 的 Slack 协同创作：Spectre 原为 Harvey 内部供工程师运行编程代理、供销售团队运行数据代理的平台。Shawn Farsai 与 Joey 将其指向品牌代码库与 Figma 文件后，Spectre 接入 Slack 频道充当创意代理——产品、法务、销售与市场成员直接在日常工作的 Slack 线程中发出调整指令，Spectre 在 Figma 中落盘修改并回复产出链接、改动明细以及需要人工确认的决策项。

### 横向对比

![机制横向对比：早期手工提示词 / HTML+Markdown 路线 vs Harvey Figma-MCP 代理化生产体系](assets/auto_2d58c86b_matrix.svg)

| 对比维度 | 早期手工提示词 / HTML+Markdown 路线 | Harvey Figma-MCP 代理化生产体系 |
| --- | --- | --- |
| 品牌与结构约束 | Markdown 仅能表达色彩/字阶 tokens；HTML+Pretext 受行盒上下边距影响难以对齐基线网格 | 层级 AGENTS.md + Figma 组件与示例库，支持文本裁切至 cap height 与 baseline 并原生套用复合网格 |
| 产品界面与动效复用 | 页面分散于多份设计稿或 vibe coded 代码，各条影片重复重制相似动画 | Product Map 与 Motion Primitives 作为组织级库发布，单组件修改全局同步生效 |
| 视频生产并发能力 | 单条往返调整耗时 15–20 分钟；多代理挤占单文件导致排队 2 分钟超时 | 44 套标准化流程 + 750 行 JS 引擎 + 三通道并行总线，实现 69 分钟产出 36 条成片（日限后夜间续跑 97 条脚本配音） |
| 跨职能协同入口 | 设计师在单一文件内手动串联评审与修改 | 业务、法务与销售在 Slack 线程通过 Spectre 派发变更，代理直接改图并回传待审清单 |

### 核心观点

- ==观点==：本工作台推断，Harvey 案例展示了垂直 AI 应用公司将软件工程治理原语（层级 AGENTS.md、单一真源组件库、并行总线与自动化 contact sheets 门禁）迁移至市场创意管线的可行路径；该架构的复用前提在于先用 Figma 等具备严格网格与组件约束的中间载体补齐结构化状态校验，再通过 MCP 接入 CRM 与通话数据，而 15.6B tokens 消耗对应的单位成片边际成本及实际销售转化回报仍属未披露的关键待证项。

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
