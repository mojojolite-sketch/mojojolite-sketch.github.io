---
title: "Circleback创始人：8人团队如何用AI做到人均百万美元ARR？丨EO"
type: blog_digest
sector: "AI应用与开发工具"
source: "EO (@eoglobal) · Circleback 官方文档 & YC W24"
published_at: "2026-11-28"
raw_sha256: "0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99"
material_version: "digest-material-0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99@1"
origin_url: "https://www.youtube.com/watch?v=W0hCs45h6QY"
trigger_source: "晚点再听LaterCast"
trigger_url: "https://mp.weixin.qq.com/s/QiXeVPsWMDrZ8p3KixI44w"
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
# Circleback创始人：8人团队如何用AI做到人均百万美元ARR？丨EO

2026-11-28 · EO (@eoglobal) · Circleback 官方文档 & YC W24 · 有来源缺口

[本地原件归档](../../../raw/0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99) · 固定材料版本 `digest-material-0bdbf4eb581d02d13f2f24675774be00fcf0ac709ea4c78a9ce374ba153f3f99@1` · [一手原站](https://www.youtube.com/watch?v=W0hCs45h6QY) · [触发线索（晚点再听LaterCast）](https://mp.weixin.qq.com/s/QiXeVPsWMDrZ8p3KixI44w)

### 定义、背景归属与实证边界

- ==Circleback 是什么（定义）==：面向团队协作的 AI-powered 会议纪要与组织对话记忆平台（AI-powered meeting notes and automations），在工程上以跨平台 Swift 原生音视频采集引擎（macOS ScreenCaptureKit 与 Windows OBSKit/libobs）实现免 Bot 会议录制，再经分段 MP4 流式持久化、多模态屏幕读取与覆盖会议/日历/邮件的远程 MCP 服务（Circleback CLI 与 API 并行），将分散对话转化为可溯源纪要、自动派发行动项及外部 AI 助手可调用的实时上下文。
- 背景与归属：产品于 2023 年 1 月由两位软件工程师在职启动、同年 7 月全职投入，总部位于旧金山（San Francisco），入选 Y Combinator Winter 2024（W24）批次（Primary Partner 为 Gustaf Alströmer），[YC 官方档案](https://www.ycombinator.com/companies/circleback)显示其 `Founded: 2023`、`Batch: Winter 2024`、`Location: San Francisco`、`Team Size: 8`（招聘页同步挂出 Senior Software Engineer、Software Engineer、Founding Marketer、Design Engineer 与 Software Engineering Intern 岗位，全职年薪区间 \$140K-\$280K）。联合创始人兼 CEO Ali Haghani 曾任 Stripe 软件工程师（主导将 LLMs 首次集成至客服支持体验，年降运营成本超 \$2M）及 Twitter 广告与实验系统工程师；联合创始人兼 CPO Kevin Jacyna 曾任 Tableau 高级软件工程师（负责预测分析与桌面/Web 兼容性，早年曾在加拿大 Canada 打 Junior A 冰球）。2024 年 11 月 26 日公司宣布完成 [\$2.5M 种子轮融资](https://circleback.ai/blog/seed-funding)，投资方包括 Y Combinator、Rebel Fund、Pioneer Fund、Transpose Platform 及天使投资人 Kulveer Taggar、Oliver Jung、JJ Fliegelman、Rich Aberman、Jason Freedman 等（YC 新闻栏同时收录 2024 年 3 月 Computer Science at UBC 报道投资 \$500K、2024 年 6 月 TIME 评选及 2024 年 11 月 TechCrunch 报道）。
- 实证与边界：已归档一手资料核验了 2024 年 11 月的数千名早期客户基础（公开背书用户包括 Machine Learning Engineer 顾问 Hamel Husain、Pensford/LoanBoss 创始人 JP Conklin、Mise Studio 联合创始人 Aly Lopez、Coinshift CEO Tarun Gupta、Nora CEO Behrouz Hariri 及 Variance CEO Karine Mellata）与 \$2.5M 种子轮融资、2026 年 3 月上线的跨会议/日历/邮件 MCP 连接器（Free 档即开放）、2026 年 4 月耗时 2 个月完成的 Electron 至 Swift 原生录音引擎重构（含 500 ms 时钟停滞降级与分段 MP4 崩溃至多丢 1 秒的容错设计），以及 2026 年 10 月披露的多模态屏幕解析硬边界（仅限视频录制、单文件超 512 MiB 跳过、8 分钟后停止分析）。主要缺失与未核验边界在于：EO 频道（EO (@eoglobal)）YouTube 访谈原片《A Small Team is Winning with AI. Here's How They're Making It | Circleback》（[视频链接](https://www.youtube.com/watch?v=W0hCs45h6QY)）因平台反爬风控阻断未能抓取完整逐字稿，外部归因的 11,000+ 付费客户、350 家 YC 公司、8 人团队人均超 \$1M ARR（推算总 ARR 超 \$8M）及 99% 代码非手写等口述指标尚无第三方审计财报或代码仓提交统计复核；同时，[官方定价页](https://circleback.ai/pricing)及文档未披露免费转付费转化率、Pro/Business/Enterprise 席位分布、净美元留存率（NDR）、ASR 与大模型推理毛利率及线上代码回滚率。

> 口径与利益披露：本导读主线严格基于 Circleback 官方博客、工程技术文档、公开定价页及 Y Combinator 官方档案。上述一手信源均出自公司自身或投资方披露通道，带有商业推广与产品招募属性；涉及团队人数（8 人）、种子轮金额（\$2.5M）与工程架构参数均有一手原文互证，未归档视频中的经营与代码占比数字在未获审计依据前仅作待核验口径处理。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 创始人手绘传播路径：纪要先在一家公司内部被分享，再通过跨公司会议带到下一家公司。](assets/auto_web_0bdbf4eb_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

1. 桌面端免 Bot 录音引擎重构与跨端状态桥接
Circleback 早期桌面端（Desktop）与移动端（Mobile）共同支撑线上（Online）及线下会议采集，早期桌面端将实时音视频录制逻辑置于 Electron 渲染进程中，长期受制于浏览器运行时的垃圾回收（GC）停顿、进程节流及与 React 渲染周期耦合引发的故障。工程团队 Arthur Guiot 在 2026 年 4 月发布的[工程博客](https://circleback.ai/blog/how-we-rebuilt-our-electron-recording-engine-in-swift)中披露，其用 2 个月完成原生层重写，将采集核心迁移至共享 Swift 运行时：
- 双平台采集管线分工：macOS 端直接调用硬件加速的 `ScreenCaptureKit` 与原生内容选择器，分别接收 3 个独立源的原始样本缓冲区（raw sample buffers）并由自研混音器组装文件；Windows 端通过 Swift 封装库 `OBSKit` 驱动 `libobs`，在单一媒体图内完成采集、混音、编码与复用（muxing），并由文件监控器实时读取增量字节流式上传。Windows 画面抓取优先使用 `Windows Graphics Capture (WGC)`，超时未交付帧时自动降级为 `BitBlt`，同时实时检测全黑帧（常见于模拟窗口或游戏）并在录制中途切换采集路径。
- 跨语言响应式桥接 `Atomic`：为消除 Swift、C++ 绑定与 TypeScript 封装三端同步维护成本，团队自研内部工具 `Atomic`（Combine-to-Jotai bridge）。以官方示例 `AudioPlayer` 类为例，通过 `@NodeExport` 与 `#AtomicExport` 宏在构建期自动生成绑定，将 Swift 侧的 `@Published` 属性直接映射为 React 中的 `Jotai` atom（如 `Int` 映射为 `number`、`String?` 映射为 `string | null`），Swift 状态变更直接向 Node 事件循环调度回调；Windows 端依托 `OpenCombine` 复用同一套桥接代码。
- 多硬件时钟同步与虚报采样率纠偏：macOS 端 3 个独立采集源对应 3 套硬件时钟，音频缓冲区经时间戳对齐后映射至全局帧索引，混音器以锁步模式同步消费双队列。若任一音源停滞（如麦克风静音或虚拟声卡冻结），混音器在 500 ms 后触发单源降级模式直至恢复。针对部分虚拟声卡声称 48 kHz 却以 44.1 kHz 实际输出导致 30 分钟会议产生明显音画漂移的问题，引擎按实际缓冲到达节奏实施置信度校验，连续 3 个缓冲区一致偏离时即切换采样率解释口径并叠加交叉淡变（crossfade）消除爆音。
- 崩溃防丢失持久化：放弃元数据置于文件尾部的传统 MP4，双端统一采用 `fragmented MP4`（分段 MP4），每个分片独立自包含，即便在第 30 分钟发生进程崩溃也至多丢失最后 1 秒音频；分片同时写入本地磁盘与云端会话，断网时本地缓存并在联网后自动续传。

2. 纪要生成、多模态屏幕解析与可核查溯源链路
在 2026 年 10 月披露的[纪要生成与核查规范](https://circleback.ai/blog/how-circleback-writes-meeting-notes)中，Circleback 对接 Zoom、Google Meet、Microsoft Teams、BlueJeans 及线下场景，集成 Google Calendar 与 Microsoft Calendar，将输出划分为按主题分组的 AI-written 摘要、归属具体责任人的行动项（action items）、带说话人标签的逐字稿（Speaker-labeled transcripts）及跨会议（Cross-meeting）问答 `Ask Circleback`，支持自动识别口语语种并切换输出语言（[YC 档案](https://www.ycombinator.com/companies/circleback)标注支持超 100 种语言）：
- 说话人归因边界：Meeting Bot 模式可直接继承会议平台的参会者实名；桌面端（Desktop）与移动端（Mobile）无 Bot 录制则依赖声纹（voice signatures）与日历受邀人名单匹配。当无日历受邀人可供比对时，说话人会退化为 `"Participant 1"` 等通用标签，官方明确提示转发此类归因或行动项前需人工校验姓名。
- 屏幕共享多模态读取与硬限制：当 Meeting Bot 或桌面端保存了视频流时，系统会解析屏幕上的幻灯片、仪表盘与文档，将未在口头念出的指标或截止日期写入纪要与洞察。该能力受四项硬性约束限制：仅适用于开启视频存储的录制（纯音频或关闭存储不触发）、单份录制文件体积超过 512 MiB 跳过、无有效屏幕内容跳过，以及屏幕解析在会议开始 8 分钟后自动停止；`Ask Circleback` 与 Circleback MCP 仅通过生成的纪要与洞察间接获取屏幕信息，无法直读原始视频帧或屏幕文本。
- 会前私有笔记与秒级溯源：参会者可在会前从日历事件注入议程、决策目标或背景作为私有笔记（共享会议时保持私密），用以引导模型提炼重点。每条纪要均可点击逐字稿任意词汇将录音播放器精确定位至对应发音时刻，并支持通过 `Share moment` 生成带时间戳的片段链接；外部工具也可通过 Circleback CLI 命令 `cb transcripts read` 或 MCP 接口获取带时间戳的原始逐字稿，且 `Ask Circleback` 的跨会议与邮件问答均附带原文引用。

3. 远程 MCP 上下文层、工作流自动化与定价体系
- 跨模态 MCP 组织记忆连接器：2026 年 3 月推出的[远程 MCP 服务器](https://circleback.ai/blog/how-to-connect-circleback-mcp)（端点 `https://circleback.ai/api/mcp`）采用 OAuth 自动续期认证并严格继承用户现有权限。与其他会议工具仅暴露通话记录的做法不同，Circleback MCP 在单一连接器中同时打通会议纪要/逐字稿、日历（Calendar）日程以及关联的电子邮件线程（email threads）与跨渠道联系人往来历史。官方已接入 Claude 官方连接器目录（需 Anthropic 旗下 Claude Pro、Max、Team 或 Enterprise 订阅）、OpenAI 的 ChatGPT、IDE 端 Cursor、终端工具 Claude Code、Raycast（`@circleback`）与 Codex（IDE Extension 及 CLI），且在 Circleback 自家 Free 免费方案中即开放 API、MCP 与 CLI 权限；Anthropic 与 OpenAI 均声明连接器查询数据仅用于当次响应，不用于模型训练。
- 规则驱动自动化（Automations）与商业定价分层：除了 MCP 的按需问答层，产品内置 Workflows 引擎按会议标签（例如 `Weekly Planning`）或参会人自动提取洞察并写入 Notion、Slack、Linear 或 CRM 系统（HubSpot、Salesforce、Attio）及自定义 Webhook。[官方定价页](https://circleback.ai/pricing)及公开法务条款（DPA、BAA）显示四档方案均包含无限（Unlimited）会议与一键随时取消，非营利组织与学生分别享 30% 与 50% 折扣：
  - Free（\$0/user/month）：含 AI 纪要、Ask Circleback、查看与起草邮件、30 天历史、有限（Limited）自动化、2 个团队及 API/MCP/CLI 访问。
  - Pro（\$15/user/month）：含无限会议历史、1 年录制存储、全量集成自动化、Custom AI insights、Personalized notetaker participant 与 5 个团队。
  - Business（\$25/user/month）：含管理员与成员角色、无限免费查看者、Default 与可强制策略、2 年存储、Usage 仪表盘与无限团队。
  - Enterprise（\$35/user/month，按量自动阶梯折扣且无需销售介入试用）：含 SAML/OIDC、SCIM、Invoice/PO 结算、无限录制存储、Priority 支持、HIPAA 合规与 Enterprise-Managed Authorization。
  按年付费口径下，50 人团队的 Pro、Business 与 Enterprise 年费分别为 \$9,000、\$15,000 与 \$21,000（仅需参会录制者付费，纯查看者免费）。

### 横向对比

| 采集路径 / 平台 | 核心技术实现 | 说话人实名机制 | 屏幕内容解析能力 | 典型适用场景 |
| --- | --- | --- | --- | --- |
| Meeting Bot 参会 | 云端虚拟参会者入房音视频采集（Zoom / Google Meet / Microsoft Teams / BlueJeans） | 直接读取会议平台参会者实名 | 支持视频录制解析（受 512 MiB 与 8 分钟截断限制） | 常规远程视频会议且允许 Bot 进房 |
| macOS 桌面端（免 Bot） | Swift + ScreenCaptureKit + 锁步混音器 + fragmented MP4 | 声纹匹配日历受邀人（无匹配时退化为 Participant N） | 支持视频录制解析（受 512 MiB 与 8 分钟截断限制） | 需避免 Bot 出现、注重本地硬件加速采集与防漂移 |
| Windows 桌面端（免 Bot） | Swift + OBSKit(libobs) + WGC/BitBlt 回退 + fragmented MP4 | 声纹匹配日历受邀人（无匹配时退化为 Participant N） | 支持视频录制解析（受 512 MiB 与 8 分钟截断限制） | 复杂桌面窗口/模拟器采集与动态黑帧回退 |
| 移动端 / Apple Watch | 原生 Mobile 与手表端音频录制 | 声纹匹配日历受邀人（无匹配时退化为 Participant N） | 无（纯音频录制无屏幕上下文） | 线下当面沟通与临时语音记录 |

### 观点

- ==观点==：本工作台推断，Circleback 在拥挤的 AI 会议记录赛道中建立起清晰的产品工程辨识度：其一，通过自研 Swift 原生采集引擎（`ScreenCaptureKit`/`OBSKit` + `Atomic` 宏桥接 + `fragmented MP4`）彻底剥离 Electron 渲染进程的稳定性债务，使免 Bot 录制具备低丢包与抗时钟漂移能力；其二，将 MCP 上下文边界从单点会议扩展至日历与邮件线程，并在 Free 档开放 API/MCP/CLI 借力 Cursor、Claude Code 等开发者生态扩散，再以 Business/Enterprise 的“无限免费查看者”降低全组织扩散门槛。不过，其屏幕多模态解析仍受 512 MiB 与 8 分钟截断的成本/算力约束，且当前外界关注的“8 人团队人均超 \$1M ARR 与 99% 代码非手写”等经营及研发效率指标均缺乏可独立验证的一手财务与代码仓数据，商业化留存与大模型推理单位经济尚待进一步披露。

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
