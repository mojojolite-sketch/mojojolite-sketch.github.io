---
title: "Instinct’s Noah Shinn on releasing an app and partnering with Google"
type: blog_digest
sector: "AI产业与商业"
source: "Sources (Alex Heath)"
published_at: "2026-12-10"
raw_sha256: "d519c9eafb4079caa355921e1b6ab3cb24ca33ee3d53321de58edfe1d9992e08"
material_version: "digest-material-d519c9eafb4079caa355921e1b6ab3cb24ca33ee3d53321de58edfe1d9992e08@1"
origin_url: "https://sources.news/p/instinct-noah-shinn-mobile-app-google-rcs"
trigger_source: "Sources (Alex Heath)"
trigger_url: "https://sources.news/p/instinct-noah-shinn-mobile-app-google-rcs"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "分发渠道、平台与支付"
secondary_topics: ["模型经济学与护城河"]
topic_confidence: 0.6272
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "press"
---

<a id="digest-d519c9eafb4079ca"></a>
# Instinct’s Noah Shinn on releasing an app and partnering with Google

2026-12-10 · Sources (Alex Heath) · 有来源缺口

[本地原件归档](../../../raw/d519c9eafb4079caa355921e1b6ab3cb24ca33ee3d53321de58edfe1d9992e08) · 固定材料版本 `digest-material-d519c9eafb4079caa355921e1b6ab3cb24ca33ee3d53321de58edfe1d9992e08@1` · [一手原站](https://sources.news/p/instinct-noah-shinn-mobile-app-google-rcs)

## 深度拆解与复核

### 核心定义、背景归属与实证边界
- ==Instinct 多渠道分发与独立应用升级（核心定义）==：Instinct（运营主体为旧金山初创公司 Spear Street Technology Inc.，由前 Sierra 研究科学家 Noah Shinn 于 2025年创立）是一款运行在云端虚拟计算机与电话环境中的个人 AI 智能体，支持通过短信与语音指令跨应用自主完成订餐、差旅预订、日程协调与退订等现实操作。本次战略更新在延续仅限邀请制的基础上，首次发布面向 iOS（早期测试）与 Android 的独立移动应用，并通过与 Google 合作将产品接入 Android 默认短信应用 Google Messages（基于 RCS for Business 协议），同时原生上线 Telegram 与 Signal 通道，实现跨通讯软件的记忆、已连接账户与进行中任务连续性。
- 背景与归属：一手发布源为独立科技通讯与播客 ==Sources==（依托 Substack 基础设施运行，域名 sources.news），由曾长期任职 The Verge 与 The Information 的资深硅谷记者 ==Alex Heath== 创办并主持，于 2026年12月10日发布本场时长 1小时02分50秒的访谈节目与导读文章。==场景与利益披露==：Alex Heath 于 2026年9月起担任风险投资机构 ==Sound Ventures== 合伙人，他在本期文字导读中明确披露 Sound Ventures 是 Instinct 的投资方，并在文中附上个人专属 Instinct 邀请链接；受访方 Noah Shinn 领导的团队成立约 10个月、规模约 30人，刚于 2026年9月底以 100亿美元估值完成 10亿美元 C 轮融资，在访谈中承担向资本市场与商业伙伴论证零营销高增长、成本快速下降及无广告中立变现模型可行性的叙事角色。
- 核心实证与边界：公开披露的核心指标显示，Instinct 在保持仅限邀请制、0美元市场营销支出的前提下已触达「数百万」月活跃用户，超过 90% 注册来自单用户限量 5 至 10 个的终身邀请；用户绑定个人信用卡的平均等待时间已从数月前的约 15天缩短至约 2天；Shinn 声称单用户服务成本每 3个月下降约 10倍，预计 12至18个月后边际服务成本将趋近可忽略；在已落地的商业化测试中，旅行类消费占平台交易总额接近 50%，旅行合作抽成最高可达 30%，其余商家合作抽成在 20%至30% 之间，支付环节抽成数个百分点；新接入的 Google Messages 在美国市场日均消息量超过 10亿条。实证边界方面，本场 63分钟完整音视频及全文置于订阅登录墙后，导读基于公开导语、节目摘要、同日访谈详录与多家一线科技媒体报道交叉构建；「年化交易额逾 10亿美元」与「每季度成本降 10倍」均属创始人单方口径，公司未披露独立审计财报、精确月活数值或单任务算力账单；同时 Meta 已宣布自 2026年12月14日起禁止通用型 AI 助手使用 WhatsApp Business API，Instinct 在欧洲经济区、巴西和土耳其以外地区的 WhatsApp 服务将被切断，凸显第三方社交通道的平台合规风险。

### 一、全渠道短信占位：Google RCS 补齐 Android 版图与 WhatsApp 封杀应对
- ==原生短信入口的「每小时活跃」逻辑==：Shinn 认为多数 AI 初创公司陷入了「强迫用户下载独立 App」的路径误区。他内部重点追踪「每小时活跃用户（hourly active users）」指标——普通人每小时都会查看 Apple iMessage 或手机默认短信，嵌入原生通讯录的 AI 助手能够直接继承这一高频使用习惯与社交信任，显著提升交互频次与留存率，免去从零争夺桌面图标打开率的冷启动摩擦。
- ==与 Google 合作接入 RCS for Business==：Instinct 此前已覆盖 Apple iMessage、SMS、WhatsApp 与电子邮件。12月9日至10日宣布与 Google 达成合作，通过 RCS for Business 协议进驻 Android 默认短信应用 Google Messages（美国区率先上线，全球推广即将启动）。RCS 替代传统 SMS 后，为 Android 用户带来了高分辨率图片传输、输入状态提示（typing indicators）以及已读回执（read receipts）等对标 iMessage 的富媒体体验，使 Instinct 成为同时原生运行在 iOS 与 Android 两大移动操作系统默认短信入口的个人智能体（仅美国 Google Messages 日均消息量即超 10亿条）。
- ==Telegram、Signal 同步上线与跨端连续性==：此次同步打通 Telegram 与 Signal 原生入口，触达全球十亿级加密与即时通讯用户群体。无论用户在 iMessage、Google Messages、Telegram 还是 Signal 之间切换，Instinct 均保持同一套个人记忆、已授权账户连接与后台未完任务状态。
- ==本工作台核查（Meta WhatsApp 封锁背景）==：结合同日 Engadget 与 Alex Heath 通讯披露的时间线，Meta 定于 2026年12月14日起以「禁止通用型 AI 助手调用 WhatsApp Business API」为由封禁第三方个人助手，以护航旗下已接入 Facebook、Messenger、Instagram 和 WhatsApp 的自研智能体 Muse；仅因欧盟反垄断命令及地区监管制约，Instinct 得以在欧洲经济区、巴西与土耳其保留 WhatsApp 入口，美国等多数市场用户均受波及。Instinct 赶在 12月14日节点前集中官宣 Google RCS、Telegram、Signal 与独立应用，实质上是对冲单一超级平台断流风险的渠道重构。

| 分发通道 | 当前状态 | 核心机制与战略定位 |
| --- | --- | --- |
| Apple iMessage | 现有主力入口 | 覆盖 iOS 默认短信场景，提供最高粘性与小时级触达频率 |
| Google Messages (RCS) | 美国已上线，全球跟进 | 通过 RCS for Business 补齐 Android 默认短信入口，支持高清图与已读回执 |
| Telegram 与 Signal | 已上线原生入口 | 扩展十亿级第三方通讯网络，支持跨渠道记忆与任务无缝迁移 |
| Instinct 独立移动应用 | Android 上线，iOS 早鸟测试 | 定位重度用户补充界面，提供分频道管理与实时生成交互视图 |
| WhatsApp | 12月14日起多数地区受限 | 受 Meta 政策限制，仅在欧洲经济区、巴西及土耳其维持可用 |

### 二、独立应用实验与邀请制的高意图增长飞轮
- ==独立移动应用的补充定位==：Shinn 坚持认为随着个人助手接管操作，人类未来打开传统网站与独立 App 的时间将大幅缩减，因此将本次发布的 iOS 与 Android 独立应用定性为「真正的实验（really an experiment）」，作为短信交互的补充界面服务重度用户（power users），与默认消息入口形成分工互补。该应用主要解决单条漫长聊天线程的交互局限：其一，支持拆分多个子频道（sub-channels）并行归类复杂事务；其二，提供更清晰的实时生成界面（real-time generated interfaces），便于用户直观审阅并修改旅行规划、商品比价清单与预订表单；其三，规划可由用户自定义布局的个性化主页（home），集中呈现健身、营养、个人财务与长期目标追踪。
- ==交互频次由密转疏的演进曲线==：目前重度用户每天向 Instinct 发送数百条消息。Shinn 预计随着智能体逐步习得个人偏好并学会分辨何时需要向用户确认，用户的直接消息发送量反而会下降，产品形态将从高频指令问答转向「后台静默执行，仅在任务完成或遇到阻断节点时推送通知」。
- ==限量邀请制（Invite-only）与零广告增长==：尽管在成立 10个月内估值飙升至 100亿美元（8月完成 Benchmark 与 Index Ventures 联合领投的 2.5亿美元 B 轮，估值 25亿美元；9月28日完成 Sequoia Capital、Benchmark 与 Coatue 参投的 10亿美元 C 轮，估值 100亿美元），Instinct 仍拒绝全面开放注册，市场营销费用为 0美元。每个用户仅获配有限的终身邀请名额（早期为 5个，后调高至 10个，以覆盖家庭成员与密友）。稀缺性促使邀请人主动向被邀请者展示实用场景并提供一对一使用指导（1-on-1 onboarding），这种自带高意图背书的社交筛选带来了远超买量渠道的留存表现（据公开访谈记录，曾分享过敏感信息的用户留存率约 80%，约 40% 用户在三周内绑定个人信用卡；近期数据则显示用户从注册到绑定信用卡的平均时间已从 15天压缩至 2天）。

### 三、单位经济模型：10倍成本下降曲线与需求侧品牌竞价撮合
- ==成本侧：自研专用模型压缩思考 Token==：面对「完全免费且高频调用云端浏览器与虚拟机是否会演变为算力无底洞」的质疑，Shinn 宣称公司服务成本正以每 3个月下降约 10倍的速度压缩，预计未来 12至18个月内单用户服务成本将「几乎可忽略不计（nearly negligible）」。他称 Instinct 已成为私募市场体量最大的算力买家之一，且算力供应问题已「基本解决（largely solved）」，因为硬件单价 2倍至 3倍的波动远小于模型架构效率的提升空间：团队自研了针对 Instinct 专属云端运行环境训练的「Instinct 模型」，将单步推理所需的思考 token（thinking tokens）从通用大模型的 2,000至20,000个大幅削减至约 200个，同时将常用工具内化，使重复性任务执行成本呈数量级递减。
- ==变现侧：短期交易抽成与长期需求侧市场==：Instinct 承诺对消费者永久免费，核心商业化路径分为两层。近期直接通过商户侧交易分成与集成合作创收：公司近期已与 DoorDash（文字下单外卖与生鲜）、Fandango（电影票务）及 Zocdoc（医疗预约）等达成合作，目前旅行类消费占 Instinct 平台总交易额近 50%，旅行合作方提供的抽成高达 30%，其余商户合作抽成在 20%至30% 区间，支付环节可获取数个百分点的通道分成。中长期（规划建设周期 2至3年，预计 2029年前后成型），Shinn 设想构建「需求侧撮合市场（demand-side marketplace）」：由 Instinct 持有用户真实意图与偏好，向品牌方批量询价配送时间、价格、品质与真实口碑，择优替用户下单；品牌方支付的预算替代原有的搜索引擎、电商平台与社交媒体买量广告费，且实现「零浪费（no waste）」按真实成交匹配付费；此外，平台沉淀的「未满足需求数据」（例如 1.5万名用户搜索某种市面尚无的产品规格）还能转化为向供给侧反向输出的产品研发信号。
- ==信任护城河论==：Shinn 将「用户对齐」视作商业模式根基——当交互从「展示 10个搜索链接」变成「直接替你买单」时，任何一次受广告费驱动的劣质推荐（例如购买贵 200美元且物流更慢的商品）都会彻底摧毁用户授予自主操作权限的意愿，因此公司立下硬性红线，绝不为了短期品牌增收而牺牲推荐中立性。

### 四、安全对齐架构、巨头围剿与本工作台核查评估
- ==从关键词黑名单转向情境安全对齐==：Shinn 批评当前行业主流安全机制仍停留在粗糙的关键词分类器阶段，常因单一敏感词直接中断整个合法会话。Instinct 采用分层防护体系：底层设置模型推理决策框架，外围部署隔离外部网页恶意提示注入的「内容防火墙（content firewalls）」，并在高风险或意图偏离时触发人类确认升级。此外，产品引入类似社交智商的「睡眠—唤醒」节律，助手会先构思建议并进入休眠，待事件临近前 2分钟或 5小时后用户谈及相关话题时再唤醒核查推送，甚至在加州合法场景下亦能自主判断拒绝代购大麻，以情境推理实现细粒度决策（取代机械词表封锁）。
- ==巨头竞速与生态对抗==：个人 AI 助手赛道已进入头部平台贴身肉搏阶段，主要对手包括 Meta Muse（推出仅约一个月便紧随其后，配合约 300美元硬件配件上线约 6周在美加斩获超 1,000万用户）、OpenAI 的 ChatGPT Dots（已于 10月接入 Google Messages）、Google 测试中的 Gemini Tasks 与「个人知识智能体」搜索蓝图、xAI 的 Grok Bot 及 Anthropic 的 Claude Duet。面对巨头模仿速度远超当年 Instagram 花近三年复制 Snapchat Stories 的现实，Shinn 强调独立创业团队的优势在于无传统广告盘子或「平均屏幕时长」KPI 需要捍卫，反而敢于主动帮用户减少手机使用时间。针对部分银行、航空公司封锁智能体爬虫的行为，Shinn 认为交易型平台最终会顺应流量迁移（例如从网页 25分钟下单缩短至 10秒文本结账带来的转化率增量），而依赖注意力广告的平台阻力最大。
- ==本工作台推断（核心商业张力与验证观察点）==：
  1. 变现机制与中立性存在内生张力：尽管 Shinn 区分了「品牌出价匹配、助手择优」与传统竞价排名，但 20%至30% 的高额交易抽成与传统 OTA 及高毛利分发渠道相当。当未接入抽成协议的优质商户与高返佣合作商户同时出现在候选池中时，商业收益激励与绝对用户中立之间在实操层面仍面临严峻的利益冲突考验。
  2. 通道依赖与巨头自研排他风险：12月14日 WhatsApp 的区域性封禁已暴露出寄生他人通讯生态的脆弱性；Google Messages 的 RCS 开放通道虽解燃眉之急，但 Google 自身正测试 Gemini Tasks 并规划搜索向个人智能体转型，未来第三方智能体在 Android 默认短信内的系统级权限与流量倾斜度仍受制于平台方政策。
  3. 行业渗透率与支付风控瓶颈仍待跨越：Uber 近期财报电话会透露单季 3.2亿笔出行与外卖订单中仅约 500名客户通过 AI 智能体完成下单，而行业测试亦显示银行防欺诈系统常因无法识别智能体代付授权而拦截交易；同时「每季度成本降 10倍」的外推假设高度依赖自研小模型在长尾复杂网页任务中的成功率不失真，若开放注册导致低效交互激增，单位经济模型将迎来实质压力。
- ==本工作台补充背景（节目矩阵与核心未覆盖主体）==：本次访谈所在的 Sources 近期对话列表密集覆盖 AI 基础设施与商业转型一线领袖（包括红杉资本 Alfred Lin、Airtable 创始人、AWS CEO Matt Garman、Shopify CEO Tobi Lütke 及 Google CEO Sundar Pichai 对 Gemini 与 Waymo 的展望）。本案涉及两个关键基础平台主体：==Android== 为 Google 主导维护的开源移动操作系统，全球活跃设备规模逾 30亿至40亿台，构成此次 Instinct 通过 Google Messages RCS 触达非 iPhone 用户的底层载体；==Substack== 为成立于 2017年的独立订阅出版与播客基础设施平台，为 Alex Heath 运营 Sources 通讯与音视频分发提供会员订阅、邮件直达与托管底座。

### 核心观点
- ==观点==：Instinct 在保持「0美元买量、限量邀请制」的同时，以 Google Messages RCS、Telegram、Signal 与独立应用构建跨端分发矩阵，试图在 12月14日 WhatsApp 断流窗口前锁定双端手机默认短信入口，并以「自研小模型每季度 10倍降本 + 商户侧 20%至30% 交易抽成与撮合市场」支撑消费者端永久免费；但该 100亿美元估值叙事的长期兑现，取决于其能否在全面开放注册后维持高留存、抵御 Google 与 Meta 等底座平台的通道排他封锁，并化解高额交易抽成与「绝对中立助手」之间的结构性冲突。

---

## 原文摘录与一手信源存证

> Instinct has reached millions of users in a few months while staying invite-only. Now, the buzzy startup is releasing a mobile app for iOS and Android and announcing distribution partnerships with Google, Telegram, and Signal.
> — 原文摘录，文字段落 1；证据 `digest-material-d519c9eafb4079caa355921e1b6ab3cb24ca33ee3d53321de58edfe1d9992e08-excerpt-1@2`

一手材料：

- Instinct’s Noah Shinn on releasing an app and partnering with Google · Sources (Alex Heath) · [原站](https://sources.news/p/instinct-noah-shinn-mobile-app-google-rcs) · [主体档案：Alex Heath](../entities/people/Alex%20Heath.md) · [本地原件](../../../raw/d519c9eafb4079caa355921e1b6ab3cb24ca33ee3d53321de58edfe1d9992e08)
  材料版本 `digest-material-d519c9eafb4079caa355921e1b6ab3cb24ca33ee3d53321de58edfe1d9992e08@1`；获取方式 `tg_approved_full_text`。
  > Instinct has reached millions of users in a few months while staying invite-only. Now, the buzzy startup is releasing a mobile app for iOS and Android and announcing distribution partnerships with Google, Telegram, and Signal. — 原文提取

归属与范围：已确认 origin\_url 即为 Sources 官网一手访谈发布页（2026年12月10日刊出，含 1小时02分50秒视频播客与导读通讯）。因正文与完整音视频设有免费订阅登录墙，本工作台通过公开导语、Apple Podcasts 节目摘要、同日完整访谈要点复盘及 Bloomberg、TechCrunch、Engadget、Android Authority 同期报道完成交叉核验，并特别核实作者 Alex Heath 所在机构 Sound Ventures 为 Instinct 投资方的利益关联，以及 Meta 自 12月14日起在多数国家限制 WhatsApp 接入的渠道背景。

来源缺口：

- `unavailable`：sources.news 原文页面（https://sources.news/p/instinct-noah-shinn-mobile-app-google-rcs）将完整 1小时02分50秒播客音频与订阅通讯全文置于免费订阅登录墙之后，入库 full\_text 仅捕获付费墙前导语与近期节目列表；核心访谈内容已通过 Apple Podcasts 节目简介、BigGo Finance 同日访谈详录及 Bloomberg、TechCrunch、Engadget 同期报道补充核验。 [线索](https://sources.news/p/instinct-noah-shinn-mobile-app-google-rcs)
- `not_disclosed`：Instinct 未公开独立审计的精确月活跃用户数（仅称数百万）、公司实际净营收与毛利率、单任务云端虚拟机与推理算力美元成本明细，亦未说明「年化逾 10亿美元平台交易额」与「每 3个月服务成本降 10倍」的具体统计与核算口径。
- `not_disclosed`：Noah Shinn 提及 Instinct 的需求侧品牌竞价撮合市场尚需 2至3年建设期（约 2029年前后成熟），目前尚未披露该竞价机制在防作弊、防止高佣金权重倾斜及商户准入标准上的细则。
- `unverified_claim`：实体关系入库跳过 (Noah Shinn --founded--\> Instinct)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-d519c9eafb4079ca) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
