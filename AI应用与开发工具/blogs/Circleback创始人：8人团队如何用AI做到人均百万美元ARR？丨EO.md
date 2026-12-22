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
- 观点：==Circleback以自研Swift原生引擎剥离Electron债务，凭免费跨会议/日历/邮件MCP撬动扩散==；屏幕解析受8分钟与512 MiB硬顶约束，人均百万ARR缺审计实证。
- 定义：YC W24 8 人团队打造的 AI 会议纪要平台，整合免 Bot 录制、屏幕解析与远程 MCP。
- 背景与归属：Ali Haghani 等 2023 年启动，获 \$250 万种子轮；综合官方博客、定价页与 YC 档案。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 创始人手绘传播路径：纪要先在一家公司内部被分享，再通过跨公司会议带到下一家公司。](assets/auto_web_0bdbf4eb_fig1.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

AI 会议纪要工具长期深陷两类工程与产品痛点：一是桌面免 Bot 录制运行在 Electron 渲染进程时频繁丢帧与音画脱节，二是会议纪要沦为静态孤岛文档、无法在编码与邮件场景中被实时调用。总部位于旧金山、团队仅 8 人的 YC W24 初创公司 Circleback（由前 Stripe 工程师 Ali Haghani——曾主导 Stripe 客服接入大模型年省超 \$200 万运营成本——与前 Tableau 资深工程师 Kevin Jacyna 于 2023 年 1 月启动、同年 7 月全职投入，2024 年 11 月获 YC、Rebel Fund、Pioneer Fund 等 \$250 万种子轮）给出了极具工程洁癖的解法。

其主旨定义是将会议对话视为团队最新鲜的实时数据库，围绕“精准采集、可溯源纪要、自动化路由与跨模态 MCP 召回”四环构建工作流：在产品结构上拆分出 Meetings（会议记录与视频转写主模块）、Action Items（跨所有会议聚合且绑定责任人的全局待办事项页签）以及 Workflows 自动化规则引擎；在增长与获客上，官网页脚专门铺设了面向外部导流的 Affiliates Resources Comparisons Alternatives（推广联盟、帮助资源、竞品对比与替代方案专区）以及降低迁移摩擦的 Switch（从竞品一键切换导入入口），在 YC 招聘档案中则直接挂出 Apply Now（工程师与设计岗位直投申请入口，旧金山全职年薪 \$14.5 万至 \$28 万、暑期实习月薪 \$7,000 至 \$10,000）。

## Swift 原生采集引擎重构与容错机制

早期桌面端将实时音视频录制塞入 Electron 渲染进程 → 长期受制于 V8 垃圾回收（GC）停顿、内存抖动与 React 渲染耦合，成为客服工单最高频故障源 → 工程师 Arthur Guiot（2026-04）披露团队耗时 2 个月完成原生底座重写，将采集、混音、编码与持久化统一切入共享 Swift 运行时，==彻底终结长会议丢帧与音画漂移顽疾==（失效边界：Windows 端依赖内部混音器，牺牲了部分底层时钟纠偏细粒度以换取架构简洁）。

具体工程架构包含四项硬核设计：

- 双平台原生采集管线：macOS 直接调用硬件加速 ScreenCaptureKit 接收 3 路原始样本缓冲区并由自研混音器组装；Windows 通过 Swift 封装层 OBSKit 驱动 libobs 单图完成采集、混音与编码复用，画面优先调用 Windows Graphics Capture（WGC），超时自动回退 BitBlt 并动态检测全黑帧实现录中切换。
- 响应式零胶水桥接 Atomic：自研 Combine-to-Jotai 编译期宏（`@NodeExport` 与 `#AtomicExport`）自动将 Swift `@Published` 属性映射为 React `Jotai` atom，消除了 Swift、C++ 与 TypeScript 三端手写绑定易失步的隐患；Windows 端借助 OpenCombine 复用同一桥接协议。
- 多时钟锁步与虚假采样率纠偏：macOS 将三套独立硬件时钟映射至全局帧索引锁步消费，任一音源停滞 500 ms 自动降级为单源模式；针对虚拟声卡虚报 48 kHz、实发 44.1 kHz 导致 30 分钟音画可听漂移的隐蔽故障，系统在连续 3 个缓冲区检测到节拍偏离后即自动重释采样率，并叠加交叉淡化（crossfade）消除爆音。
- 分段持久化与断点续传：普通 MP4 仅在文件末尾写入元数据，崩溃即全毁；双端全面改用自包含 fragmented MP4 同步落盘并流式上传，即使第 30 分钟进程崩溃也至多丢失最后 1 秒音频，弱网断网自动写入本地缓存并在联网后无缝续传。

## 纪要溯源、屏幕多模态边界与跨模态 MCP

Circleback 兼容 Zoom、Google Meet、Microsoft Teams、BlueJeans 及移动端/Apple Watch 线下录制，支持超 100 种语言自动识别与跨语言纪要输出，支持点击逐字稿任意字词秒级回跳原始录音、`Share moment` 分享带精确时间戳的片段，以及会前写入不对外公开的私有笔记来引导 AI 提炼重点。

在说话人归因与屏幕视觉理解上，官方坦承了清晰边界：Meeting Bot 录制自带视频平台参会者实名，而免 Bot 桌面与移动端依靠声纹（voice signatures）自动匹配日历受邀人，若无日程受邀人则会退化为 `Participant 1`；屏幕解析虽可读取共享幻灯片、代码与仪表盘数据，但前提是开启视频存储，且单文件超 512 MiB 自动跳过、会议开始 8 分钟后自动停止，同时 `Ask Circleback` 与 MCP 只能间接检索已生成的纪要与洞察文本，无法直接读取原始视频帧。

2026 年 3 月上线的远程 MCP 服务器（地址 `https://circleback.ai/api/mcp`）是其最具穿透力的扩散杠杆：用户在 Claude、ChatGPT、Cursor、Claude Code、Raycast（输入 `@circleback`）或 Codex 中只需完成一次 OAuth Authenticate（个人账户身份授权认证，支持令牌自动续期且严格继承工作区权限），即可在同一连接器内同时穿透会议逐字稿、日历日程与关联邮件线程——这是当前同类会议工具中唯一将邮件上下文纳入 MCP 的实现。配合 Workflows 规则引擎，系统可自动将客户需求写入 Linear 或将通话字段同步至 Notion、Slack、HubSpot、Salesforce 与 Attio。

| 方案档位 | 公开月价（/人） | 录制、历史与自动化权益 | 组织扩散与合规特性 |
| --- | --- | --- | --- |
| Free | \$0 | Unlimited（无限次）会议、30 天历史、Automatic（自动）标签共享、Limited（有限）自动化、2 团队 | 免费开放 API、MCP 与 CLI（`cb transcripts read`）及邮件起草 |
| Pro | \$15（50 人年付 \$9,000） | Unlimited 会议历史、1 年录制存储、全量集成、5 团队 | Custom AI insights、定制化纪要参会者 |
| Business | \$25（50 人年付 \$15,000） | 2 年存储、Unlimited 团队与免费查看者、Usage 仪表盘 | 管理员角色、自定义数据留存与强制策略 |
| Enterprise | \$35（50 人年付 \$21,000） | Unlimited 存储、透明 Volume（按席位自动生效阶梯）折扣、免销售电话自助试用 | SAML/OIDC 单点登录、SCIM 置备、HIPAA/BAA；另设 30% 非营利与 50% 学生折扣 |

## 交叉核查与口径边界

本工作台核查确认：8 人团队规模、\$250 万种子轮融资、Swift 原生引擎技术参数、屏幕解析 8 分钟/512 MiB 限制与四档公开定价均有一手官方博客、定价页及 YC 档案互证。边界在于外部 EO YouTube 创始人访谈原片受风控未能抓取逐字稿，外界流传的 11,000+ 付费客户、350 家 YC 企业客户、人均超 \$100 万 ARR（总 ARR 逾 \$800 万）及 99% 代码非手写等数据均缺乏第三方审计或代码仓统计复核，且免费转付费转化率、净留存率（NDR）与推理毛利率均未公开。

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
