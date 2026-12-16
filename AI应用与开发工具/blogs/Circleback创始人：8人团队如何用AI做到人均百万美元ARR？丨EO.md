---
title: "Circleback 拆解：8 人团队用 Swift 原生采集引擎与跨模态 MCP 重构 AI 会议记忆"
type: blog_digest
sector: "AI应用与开发工具"
source: "EO (@eoglobal) · Circleback 官方文档 & YC W24"
published_at: "2026-11-28"
raw_sha256: "0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99"
material_version: "digest-material-0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99@1"
origin_url: "https://www.youtube.com/watch?v=W0hCs45h6QY"
trigger_source: "晚点再听LaterCast"
trigger_url: "https://mp.weixin.qq.com/s/QiXeVPsWMDrZ8p3KixI44w"
trigger_title: "Circleback创始人：8人团队如何用AI做到人均百万美元ARR？丨EO"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "创始人与产品增长"
topic_confidence: 0.903
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "youtube"
stack_claims: [{"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "Circleback AI Coding Agent 协作开发流", "entity": "Circleback", "mechanism": "工程师不再逐行手写代码，而是向下属小型 Coding Agent 团队下达含完整边界与验收标准的任务，要求持续执行直至自验证通过后提交 PR；代码由 AI 维护与初步审查，人类工程师聚焦系统架构、性能与可维护性掌舵", "metric_or_tradeoff": "团队自述约 99% 代码非手写，仅 8 人支撑超 11,000 名付费客户与人均超 100 万美元 ARR；但人工复核耗时与 Agent 生成代码的线上回滚率未披露", "source_url": "https://www.youtube.com/watch?v=W0hCs45h6QY"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Circleback 纪要溯源与 AI 代码审查闭环", "entity": "Circleback", "mechanism": "工程侧在 Coding Agent 交付 PR 前强制执行验证并叠加 AI 审查；产品侧将纪要、行动项与 Ask Circleback 问答全部锚定至逐字稿时间戳与发言人标签，支持点击回放及 CLI/MCP 时间戳读回核验", "metric_or_tradeoff": "降低人工交付与信任核验摩擦，但桌面/移动端无日历受邀人录屏时仍可能退回 Participant N 标签，需用户核对发言人归属", "source_url": "https://circleback.ai/blog/how-circleback-writes-meeting-notes"}]
---

<a id="digest-0bdbf4eb581d02d1"></a>
# Circleback 拆解：8 人团队用 Swift 原生采集引擎与跨模态 MCP 重构 AI 会议记忆

2026-11-28 · EO (@eoglobal) · Circleback 官方文档 & YC W24 · 有来源缺口

[本地原件归档](../../../raw/0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99) · 固定材料版本 `digest-material-0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99@1` · [一手原站](https://www.youtube.com/watch?v=W0hCs45h6QY) · [触发线索（晚点再听LaterCast）](https://mp.weixin.qq.com/s/QiXeVPsWMDrZ8p3KixI44w)

## 观点

- 观点：Circleback 借自研 Swift 原生音视频采集引擎剥离 Electron 稳定性债务，并以免费开放的跨会议/日历/邮件 MCP 连接器撬动开发者扩散，但屏幕多模态受 8 分钟与 512 MiB 硬顶约束，人均百万美元 ARR 仍缺审计实证。
- 定义：总部位于旧金山的 YC W24 团队（Team Size: 8）推出的 AI-powered 会议纪要与组织对话记忆平台，打通免 Bot 桌面录制、多模态屏幕解析、工作流自动化与远程 MCP 服务。
- 背景与归属：联合创始人 Ali Haghani（前 Stripe/Twitter）与 Kevin Jacyna（前 Tableau）2023 年启动，2024-11 完成 \$2.5M 种子轮（YC、Rebel Fund、Pioneer Fund 等）；综合官方博客、定价页与 YC 档案整理。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 创始人手绘传播路径：纪要先在一家公司内部被分享，再通过跨公司会议带到下一家公司。](assets/auto_web_0bdbf4eb_fig1.webp)
<!-- primary-visual-gallery:end -->

## Swift 原生采集引擎重构与容错机制

早期桌面端将实时音视频录制置于 Electron 渲染进程，长期受制于 V8 垃圾回收（GC）停顿、内存抖动与 React 界面渲染耦合，长会议频繁出现丢帧与音画脱节。工程师 Arthur Guiot（2026-04）披露团队耗时 2 个月完成原生底座重写，将采集、混音、编码与持久化统一切入共享 Swift 运行时，界面层仅保留轻量展示：

- 双平台采集管线：macOS 直接调用硬件加速 `ScreenCaptureKit` 接收 3 路原始样本缓冲区并由自研混音器组装；Windows 经 `OBSKit` 驱动 `libobs` 单图完成采集编码复用，画面抓取优先 `Windows Graphics Capture (WGC)`，超时回退 `BitBlt` 并动态检测全黑帧切换路径。
- 响应式桥接 `Atomic`：自研 Combine-to-Jotai 桥接宏（`@NodeExport`/`#AtomicExport`）在构建期自动将 Swift `@Published` 属性映射为 React `Jotai` atom，消除三端胶水代码；Windows 端借 `OpenCombine` 复用同一桥接协议。
- 多时钟对齐与采样率纠偏：macOS 三套硬件时钟映射至全局帧索引锁步消费，任一音源停滞 500 ms 自动降级单源；虚拟声卡虚报 48 kHz 实为 44.1 kHz 导致 30 分钟音画漂移时，连续 3 个缓冲区偏离即切换口径并加 crossfade 消爆音。
- 分段持久化与断点续传：双端改用自包含 `fragmented MP4` 同步落盘与流式上传，即使进程意外崩溃也至多丢失 1 秒音频，弱网或断网期间自动写入本地缓存并在恢复后无缝续传。

## 纪要溯源、屏幕多模态硬边界与跨模态 MCP

Circleback 对接 Zoom、Google Meet、Microsoft Teams、BlueJeans 及线下移动录制场景，支持超 100 种语言自动识别与转写，输出按主题分组的会议摘要、绑定责任人的 action items、带说话人标签的逐字稿以及跨会议检索问答 `Ask Circleback`，支持点击任意字词即时回跳原始录音、`Share moment` 生成精确时间戳片段分享以及会前私有笔记沉淀。

说话人归因与屏幕解析存在清晰工程边界：Meeting Bot 直接继承视频会议平台参会者实名，免 Bot 桌面端与移动端则依赖声纹（voice signatures）自动匹配日历受邀人（无匹配时退化为 `Participant 1`）；屏幕解析能够提取视频流中的幻灯片、代码与仪表盘内容，但仅限开启视频存储、单文件不超 512 MiB 且会议开始 8 分钟后自动停止，`Ask Circleback` 与 MCP 仅能间接读取已生成纪要文本而无法直读原始视频帧。

2026-03 上线的远程 MCP 服务器（OAuth 自动续期并继承组织权限）在单一连接器内同时打通会议逐字稿、日历日程与关联邮件线程，已入驻 Claude、ChatGPT、Cursor、Claude Code、Raycast（`@circleback`）与 Codex，且 Free 档即向个人与开发者开放 API、MCP 与 CLI（含 `cb transcripts read`）。规则引擎 Workflows 另支持按会议标签与自定义提示词自动写入 Notion、Slack、Linear、HubSpot、Salesforce 与 Attio，将非结构化对话直接转为 CRM 与项目管理系统字段；企业版同步提供 SAML/OIDC 单点登录、SCIM 自动置备、自定义数据留存策略与 HIPAA/BAA 医疗合规签署，支撑从个人开发者向千人组织自下而上渗透。

| 方案档位 | 公开定价（/用户/月） | 录制与存储权益 | 组织扩散与合规特性 |
| --- | --- | --- | --- |
| Free | \$0 | 无限会议、30 天历史、有限自动化、2 团队 | 开放 API/MCP/CLI 与邮件起草 |
| Pro | \$15（50 人年付 \$9,000） | 无限历史、1 年存储、全量集成、5 团队 | Custom AI insights、定制纪要官 |
| Business | \$25（50 人年付 \$15,000） | 2 年存储、无限团队、Usage 仪表盘 | 无限免费查看者、可强制策略 |
| Enterprise | \$35（50 人年付 \$21,000） | 无限存储、阶梯折扣、自助试用 | SAML/OIDC、SCIM、HIPAA/BAA |

## 交叉核查与口径边界

本工作台核查确认 8 人团队、\$2.5M 种子轮、Swift 引擎参数与四档定价均有一手原文互证；边界在于 EO YouTube 访谈原片受风控未抓得逐字稿，外界流传的 11,000+ 付费客户、350 家 YC 公司、人均超 \$1M ARR（总 ARR >\$8M）及 99% 代码非手写均无第三方审计或代码仓统计复核，免费转付费转化率、NDR 与推理毛利率未公开。

---

## 原文摘录与一手信源存证

> 公司服务超过 11000 名付费客户和 350 家 YC 公司，每位员工对应的 ARR 超过 100 万美元。ARR 指年度经常性收入，这个人均指标并不是员工工资，也不是人均利润。
> — 原文摘录，文字段落 1；证据 `digest-material-0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99-excerpt-1@2`

> 一个人用 Circleback 开会，把纪要分享给同事。同事看到内容好，开始自己使用，公司里便从一名用户变成几名。之后，其中一位用户与外部公司开会，再把纪要分享给对方，产品就有机会跨出原来的公司。
> — 原文摘录，文字段落 2；证据 `digest-material-0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99-excerpt-2@2`

一手材料：

- Circleback raises \$2.5M in seed funding · Circleback · [原站](https://circleback.ai/blog/seed-funding) · [主体档案：Circleback](../entities/companies/Circleback.md) · [本地原件](../../../raw/f3d1e4f5aeca75e34019bc5caa97184de7beade8e61a1f6a844a7ba43c91359e)
  材料版本 `digest-material-f3d1e4f5aeca75e34019bc5caa97184de7beade8e61a1f6a844a7ba43c91359e@1`；获取方式 `http_full_text`。
  > Circleback raises \$2.5M in seed funding Desktop Mobile Pricing Log in Sign up Blog Company Circleback raises \$2.5M in seed funding Ali Haghani November 26, 2024 We’re excited to announce that we’ve raised \$2.5M in seed funding — 原文提取
  > our team fell in love with this software immediately. We use it to transcribe all of our calls/meetings and it does an amazing job of keeping easily searchable notes. It even summarizes action items for each participant. We love — 原文提取
- How we rebuilt our Electron recording engine in Swift · Circleback · [原站](https://circleback.ai/blog/how-we-rebuilt-our-electron-recording-engine-in-swift) · [主体档案：Circleback](../entities/companies/Circleback.md) · [本地原件](../../../raw/64cbc041be956ae676c987950e04aa1fdfec966ffad6aa3c4a41ec2e8745b130)
  材料版本 `digest-material-64cbc041be956ae676c987950e04aa1fdfec966ffad6aa3c4a41ec2e8745b130@1`；获取方式 `http_full_text`。
  > How we rebuilt our Electron recording engine in Swift - Circleback Desktop Mobile Pricing Log in Sign up Blog Engineering How we rebuilt our Electron recording engine in Swift Arthur Guiot April 16, 2026 Our desktop app captures meetings without a bot and streams them to the cloud. — 原文提取
- How to Connect Circleback to Claude, ChatGPT, and Cursor with MCP · Circleback · [原站](https://circleback.ai/blog/how-to-connect-circleback-mcp) · [主体档案：Circleback](../entities/companies/Circleback.md) · [本地原件](../../../raw/ae73debb9935ebc2ef549c293bbf3eea9d3ebba1c98e2d9dabd3c92225f2caea)
  材料版本 `digest-material-ae73debb9935ebc2ef549c293bbf3eea9d3ebba1c98e2d9dabd3c92225f2caea@1`；获取方式 `http_full_text`。
  > How to Connect Circleback to Claude, ChatGPT, and Cursor with MCP Desktop Mobile Pricing Log in Sign up Blog Productivity How to Connect Circleback to Claude, ChatGPT, and Cursor with MCP March 11, 2026 Circleback&#x27;s MCP — 原文提取
  > AI assistant about meeting context while coding — useful when you need to reference what was discussed in a product meeting or pull up technical decisions from past conversations. Claude Code For developers using Claude Code in — 原文提取
- How Circleback Writes Meeting Notes and How to Check Them · Circleback · [原站](https://circleback.ai/blog/how-circleback-writes-meeting-notes) · [主体档案：Circleback](../entities/companies/Circleback.md) · [本地原件](../../../raw/0d799ef2aa9869086b1de01b8ed73670ebfd08ff9dc5c9ce6bba4b80b6dc8d20)
  材料版本 `digest-material-0d799ef2aa9869086b1de01b8ed73670ebfd08ff9dc5c9ce6bba4b80b6dc8d20@1`；获取方式 `http_full_text`。
  > How Circleback Writes Meeting Notes and How to Check Them Desktop Mobile Pricing Log in Sign up Blog Meetings How Circleback Writes Meeting Notes and How to Check Them October 20, 2026 A feature list says little about the notes you read after every meeting. — 原文提取
- Pricing - Circleback · Circleback · [原站](https://circleback.ai/pricing) · [主体档案：Circleback](../entities/companies/Circleback.md) · [本地原件](../../../raw/152ddbf314a7bca70b4870a0cb3e9640b6368af19b1cdd48f0203038d2fe51b1)
  材料版本 `digest-material-152ddbf314a7bca70b4870a0cb3e9640b6368af19b1cdd48f0203038d2fe51b1@1`；获取方式 `http_full_text`。
  > Pricing - Circleback Desktop Mobile Pricing Log in Sign up Pricing Monthly Yearly MOST POPULAR Free \$0 \$0 /user/month Get started AI meeting notes and action items Ask Circleback View and draft emails Online and in-person — 原文提取
  > Discounts apply automatically as you add users, at the same rates for every team. No sales call required. Start free trial Contact sales Everything in Business, and: Single sign-on (SAML or OIDC) and SCIM provisioning Invoice/PO — 原文提取
- Circleback: AI-powered meeting notes and automations | Y Combinator · Y Combinator · [原站](https://www.ycombinator.com/companies/circleback) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/215254b335e68799d0bbf4a92b24a4cb4fb3d0de49b43321ed76c8f4d5607885)
  材料版本 `digest-material-215254b335e68799d0bbf4a92b24a4cb4fb3d0de49b43321ed76c8f4d5607885@1`；获取方式 `http_full_text`。
  > Circleback: AI-powered meeting notes and automations | Y Combinator Open menu About What Happens at YC? — 原文提取

归属与范围：已穿透核查 Circleback 官方工程博客（Swift 重构 Electron 录音引擎）、种子轮融资公告（2024-11-26）、MCP 服务器官方指南、会议纪要生成与溯源规范、官网定价页、安全合规页及 Y Combinator W24 官方档案；触发稿来自微信公众号 Capihom（晚点再听LaterCast）。EO 原片 W0hCs45h6QY 字幕因 YouTube 反爬校验在本地环境受阻，已通过 oEmbed 核验标题与频道身份并显式登记 unavailable 缺口；未审计 ARR 与客户留存指标标为 pending\_verification / not\_disclosed。

来源缺口：

- `unavailable`：EO 原片 YouTube 字幕逐字稿（https://www.youtube.com/watch?v=W0hCs45h6QY）因 YouTube 反爬风控阻断（yt-dlp 与 youtube-transcript-api 均返回 RequestBlocked），已通过 YouTube oEmbed 核验标题《A Small Team is Winning with AI. Here's How They're Making It | Circleback》与频道 EO (@eoglobal)，访谈口述细节依赖 Capihom 编译全文并已交叉核对 Circleback 官方博客。 [线索](https://www.youtube.com/watch?v=W0hCs45h6QY)
- `pending_verification`：11,000+ 名付费客户、350 家 YC 公司、8 人团队人均超 100 万美元 ARR 及「99% 代码非手写」为创始人与团队在 EO 纪录片中的单方口述，未经第三方审计财报或仓库代码提交统计复核；其中总 ARR 超 800 万美元属按人均指标与团队人数推算结果。 [线索](https://www.youtube.com/watch?v=W0hCs45h6QY)
- `not_disclosed`：Circleback 未公开披露免费转付费转化率、Pro/Business/Enterprise 席位分布、净美元留存率（NDR）、语音转录与大模型推理毛利率，以及 AI 代码审查后的线上回滚率。 [线索](https://circleback.ai/pricing)

[返回赛道总览](../赛道总览.md#digest-0bdbf4eb581d02d1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
