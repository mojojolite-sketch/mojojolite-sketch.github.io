---
title: "Instinct 创始人 Noah Shinn 访谈：对话式个人助理与异步批处理成本路径"
type: blog_digest
sector: "AI产业与商业"
source: "David Senra · Noah Shinn (Instinct) 访谈 & Instinct / Noah Shinn 官网"
published_at: "2026-12-04"
raw_sha256: "17c2e1158792667a8fb66dbabdc44d3f17956d50c75e7749369fe9cf482d854f"
material_version: "digest-material-17c2e1158792667a8fb66dbabdc44d3f17956d50c75e7749369fe9cf482d854f@1"
origin_url: "https://www.davidsenra.com/episode/noah-shinn"
trigger_source: "前排InFront"
trigger_url: "https://mp.weixin.qq.com/s/S-UJiGCxwQlRlVXXv5iz6Q"
trigger_title: "深度｜Instinct 创始人 Noah：Token 消耗已降到十分之一，再过 12-18 个月，个人 Agent 的算力成本可以忽略"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "podcast"
---

<a id="digest-17c2e1158792667a"></a>
# Instinct 创始人 Noah Shinn 访谈：对话式个人助理与异步批处理成本路径

2026-12-04 · David Senra · Noah Shinn (Instinct) 访谈 & Instinct / Noah Shinn 官网 · 有来源缺口

[本地原件归档](../../../raw/17c2e1158792667a8fb66dbabdc44d3f17956d50c75e7749369fe9cf482d854f) · 固定材料版本 `digest-material-17c2e1158792667a8fb66dbabdc44d3f17956d50c75e7749369fe9cf482d854f@1` · [一手原站](https://www.davidsenra.com/episode/noah-shinn) · [触发线索（前排InFront）](https://mp.weixin.qq.com/s/S-UJiGCxwQlRlVXXv5iz6Q)

## 观点
- 观点：==Noah Shinn 把个人 Agent 胜负锚定在“无新 App 可理解交互”“10 枚限邀裂变”与“异步批处理降本”==，但 \$10B 估值兑现受制于佣金冲突与电商登录墙。
- 定义：拆解 Instinct 嵌入原生消息软件的联系人形态、信任飞轮与每季 10 倍降本路径。
- 背景与归属：David Senra（2026-12-02 专访逐字稿）与 Instinct 官方服务条款；含赞助与刚完成 \$1B C 轮立场。

## 命题界定、主旨定义与操作框架
前 Sierra 首批研究员、Reflexion 与 τ-bench 合著者（并合著评测模型代码编辑能力的论文《Can It Edit? Evaluating the Ability of Large Language Models...》，关注模型指令遵循的 Ability 即能力边界）Noah Shinn，于 2025 年底在旧金山创立个人助理产品 Instinct（运营主体为 Spear Street Technology, Inc.，注册办公位于 2261 Market Street, STE 27466，其中 STE 指美式地址中的套间编号）。在 2026 年 12 月 2 日 David Senra 专访中，他直指 2023 年以来消费 AI 的真痛点：模型早已能解数学难题，却让普通 USER（终端用户）在面对 30 个 Gmail/日历连接器时完全无法预测后台到底会发生什么。

因此，Instinct 把“可理解性（understandability）”与“产品手感（feel）”置于模型能力上限之上，试图把早期 Google 搜索给用户带来的“信息安全感”迁移到“行动执行端”。围绕这一命题，团队落下了四套标志性产品与增长机制：
- 屏幕阅读粒度的“文字形状”工程：利用人眼在手机气泡中优先扫描左侧与句首的规律，将每次回复前倾排布为 3 条可速扫要点，坚决不写论文式长文；遇单号、链接或邮箱则自动拆成独立消息方便长按复制；若要调取两年前旧邮件，后台先加星标或回复空白信将其顶置收件箱首位，再发短信告知用户。
- 放弃超级 App 的可信联系人形态：用户疲于学习新 AI 软件，Instinct 干脆封装成一个带独立手机号、WhatsApp 与邮箱的联系人，用户像发短信给真人助理一样发指令。随着体验零摩擦，用户主动交出邮件、日历、银行流水、信用卡、护照与可信旅客号等约 30 类连接，换来“直接发登机牌并预约早 7 点接送车”的端到端交付，滚起“交付价值 → 授权更多数据 → 预判后续 5 至 10 个待办”的信任飞轮。
- 终身 10 枚限邀裂变与熟人陪跑：早期每人仅给 5 枚邀请码，刚好被直系家庭占满，导致用户“捂盘”不发；扩至 10 枚后，超 90% 新用户经亲友邀请入网，零营销费用下在澳大利亚、法国、沙特、巴西及美国教师与东北部护士圈层跑出局部日翻倍增长。稀缺邀请换来 2 至 3 天耐心试用窗口（买量用户往往 2 分钟即流失），卡壳时新用户直接问发码亲友，零客服成本完成贴身教学。
- 明确的用户行动边界：在官方服务条款中，所有经由 Instinct 触发的代预订、改签或 AI 语音代拨商户电话均被界定为正式的 Actions（用户指令触发的代理执行动作；单数称 Action），由用户本人对指令后果负责，且印度增补条款明确在第三方下单前须经用户二次确认商品、卖家与总价。

用户厌倦学习新 App 与黑盒连接器 → 封装进原生短信并做文字形状与 10 枚限邀陪跑 → ==超 90% 新用户来自熟人邀请，局部社区跑出日翻倍自然增长==（失效边界：缺乏 Apple iMessage 底层权限，长期仍受宿主生态接口制约）。

## 异步批处理降本、融资窗口与商业模式
针对 Elon Musk 因烧钱给 Grok Bot 限流引发的质疑，Shinn 坦言后台主动运行、虚拟机（VM）与浏览器操作确实消耗海量 token，但披露 Instinct 服务成本每 3 个月降至 1/10，且输出质量、日活与绑卡下单等信任指标均未回撤。

后台主动代理允许分钟级完成 → 放弃低延迟优先改用极限批处理（extreme batching）拉满 GPU 吞吐 → ==公司判断 12 至 18 个月后个人助理算力成本将趋于可忽略==（失效边界：高基数向低基数切换的早期红利不可无限线性外推）。

在 Shinn 看来，决定生死的正是算力成本归零前“曲线下的积分面积”：等两年后成本归零再入场已错失心智窗口。为此 Instinct 借高强度融资抢占先手——2026 年 8 月 14 人团队完成 \$250M B 轮（估值 \$2.5B），9 月 28 日再完成 \$1B C 轮（估值 \$10B，由 Sequoia、Benchmark、Coatue 领投），并类比 Spotify 凭 700 万付费用户逆袭 Apple Music 的历史，拒绝多家科技巨头收购邀约，以保留无广告历史包袱的纯洁激励。

变现路径上，团队明确拆成两段：短期依靠约 50% 旅行 GMV 佣金（2026 年 9 月披露年化交易规模约 \$1B）及新推预存余额产品承接资金流；长期坚决拒绝竞价广告（一次偏心推荐就会彻底摧毁代理信任），效仿 Nick Sleep 的“共享规模经济”，让商户围绕次日达或 15% 专属折扣反向竞价服务用户。

## 赛道横向对比
| 维度 | Instinct（Noah Shinn） | Meta Muse | OpenAI Dots | xAI Grok Bot |
| --- | --- | --- | --- | --- |
| 交互与冷启动 | 无新 App，嵌 iMessage/WhatsApp；10 枚限邀（超 90% 熟人） | 独立 App，依托 Meta 社交分发 | 嵌于 ChatGPT 主应用 | 嵌于 X/Grok，高频已限流 |
| 外部检索与交易实测 | 调 Exa；75.3% 指品牌官网；Amazon 结账受阻 | 自研搜索；先扫 Commerce Manager 50 目录 + Walmart A2A | 自研搜索；ChatGPT Wallet 与商户 feed | 调 Exa；17.5% 指 Amazon 且进购物车 100% |
| 商业模型 | 50% 旅行佣金 + 余额沉淀；远期去广告反向竞价 | 目录生态 + Stripe Link/Shop Pay 清算 | 订阅 + Wallet 令牌与商业协议 | 订阅 + 生态协同（受算力限流） |

## 交叉核查与口径边界
- 电商拦截与佣金张力：本工作台核查对照 a16z 11307 次实测数据，Instinct 在 Amazon 结账受阻且遇强制登录 100% 停摆；YipitData 显示 55% 消费回流聚合商，且在 50% 旅行高佣金下能否维持 100% 零偏见仍待检验。
- 降本外推边界：本工作台推断，每季降 10 倍若线性外推 6 季对应百万倍降幅，实为前沿大模型切向批处理与小模型路由的早期红利；全篇未披露单用户月成本、毛利率与留存曲线，VM、反爬代理与 Exa 仍有刚性底线。
- 法律条款免责边界：本工作台核查其 2026-11-17 服务条款，用户须勾选同意（AGREE）受加州法管辖，所有与对手方（PARTY）争议强制走个体仲裁（ARBITRATION，下称 Arbitration）并附带集体诉讼豁免（CLASS ACTION WAIVER，下称 ACTION），仅留注册后 30 天书面退出期；批量 25 件以上争议按 JAMS 规则分批审理。

---

## 原文摘录与一手信源存证

> 我们很早、很早就把一件事放在第一位：这个产品好不好理解。也就是说，一个普通用户刚进来，能在多大程度上预料到它在背后做什么？
> — 原文摘录，文字段落 1；证据 `digest-material-17c2e1158792667a8fb66dbabdc44d3f17956d50c75e7749369fe9cf482d854f-excerpt-1@2`

> 具体到 Instinct，每个用户有十个邀请名额，一辈子就这十个，可以给别人。Instinct 上超过 90% 的用户都是经别人邀请进来的，经亲近的朋友、家人。
> — 原文摘录，文字段落 2；证据 `digest-material-17c2e1158792667a8fb66dbabdc44d3f17956d50c75e7749369fe9cf482d854f-excerpt-2@2`

一手材料：

- The \$10B AI Assistant Challenging Meta, OpenAI, and xAI | Noah Shinn, Instinct · David Senra (Founders Podcast) · [原站](https://www.davidsenra.com/episode/noah-shinn) · [主体档案：David Senra](../entities/people/David%20Senra.md) / [主体档案：Noah Shinn](../entities/people/Noah%20Shinn.md) · [本地原件](../../../raw/0628e6a6a20ea964434c29ea43266074e955976723f4bc8860cd5ed7eb79e7f2)
  材料版本 `digest-material-0628e6a6a20ea964434c29ea43266074e955976723f4bc8860cd5ed7eb79e7f2@1`；获取方式 `http_full_text`。
  > Noah Shinn is the founder and CEO of Instinct. Instinct is a personal assistant that you reach by iMessage, WhatsApp and email, so there's no app to download. He started building it about a year ago, after working at Sierra. — 原文提取
  > This transcript was generated using speech recognition software and may contain errors. Please review the episode audio before quoting from this transcript. — 原文提取
- Instinct — Personal Assistant (Spear Street Technology, Inc.) · Instinct · [原站](https://instinct.com/) · [主体档案：Instinct](../entities/companies/Instinct.md) · [本地原件](../../../raw/94ba1c7e3eb5e7d535365832bbf43a15526bbf78f8f4b796cef43b6ea9eb625d)
  材料版本 `digest-material-94ba1c7e3eb5e7d535365832bbf43a15526bbf78f8f4b796cef43b6ea9eb625d@1`；获取方式 `http_full_text`。
  > Instinct is a personal assistant that understands what you're working on and what's important to you. — 原文提取
  > The interface is simple: there are no new interfaces. You can text or call it. It can use a phone and computer in the same way that you do. — 原文提取
- Instinct Terms of Service (Spear Street Technology, Inc.) · Instinct · [原站](https://instinct.com/terms) · [主体档案：Instinct](../entities/companies/Instinct.md) · [本地原件](../../../raw/b428452cfb7619cd7504693a2bf4058d9e6fbfeb316f4377227cad28baefed96)
  材料版本 `digest-material-b428452cfb7619cd7504693a2bf4058d9e6fbfeb316f4377227cad28baefed96@1`；获取方式 `http_full_text`。
  > These Terms govern your access to and use of Instinct. PLEASE READ THESE TERMS CAREFULLY, AS THEY INCLUDE IMPORTANT INFORMATION ABOUT YOUR LEGAL RIGHTS. BY ACCESSING AND/OR USING INSTINCT, YOU ARE AGREEING TO THESE TERMS. — 原文提取
  > For purposes of these Terms, "you" and "your" mean you as the user of Instinct. — 原文提取
- Noah Shinn — Personal Website & Research Bio · Noah Shinn · [原站](https://noahshinn.com/) · [主体档案：Noah Shinn](../entities/people/Noah%20Shinn.md) · [本地原件](../../../raw/cec7babe7b50f4d081b731450feb53e1c5b14905b7d622f6e85dbf8cb6a22d0d)
  材料版本 `digest-material-cec7babe7b50f4d081b731450feb53e1c5b14905b7d622f6e85dbf8cb6a22d0d@1`；获取方式 `http_full_text`。
  > Before that, I worked on type prediction and code generation in the Programming Language Group at Northeastern University, and excited-state molecular dynamics in the Computational Photochemistry Group. — 原文提取
  > I was also a member of the avionics team in the NU Aerospace group. — 原文提取

归属与范围：已直接穿透并归档四项一手材料：David Senra 2026-12-02 对谈 Noah Shinn 官方单集页及 7.79 万字符完整英文逐字稿（davidsenra.com/episode/noah-shinn，含 YouTube 视频版 nhFOmdl9X60）、Instinct 官方网站与服务条款（instinct.com/terms 确认特拉华州法律实体 Spear Street Technology, Inc.）及创始人个人科研履历主页（noahshinn.com，含 Sierra 早期经历与 τ-bench / Reflexion 论文）。未披露的单位 token 账本、成本绝对基线、真实营收与现金消耗已显式登记为 not\_disclosed / unverified\_claim / unavailable 缺口。

来源缺口：

- `not_disclosed`：Instinct 未披露单用户 token 消耗、服务成本每 3 个月降为十分之一的绝对成本基线（美元/用户/月）、GPU 与 MicroVM/浏览器基础设施开销，以及当前实际净收入与现金消耗速率（访谈仅提及其他渠道曾披露的约 10 亿美元交易额及旅行占比 50%）。
- `not_disclosed`：Noah Shinn 自述服务成本每 3 个月降为十分之一且 12–18 个月后算力成本可忽略，缺少第三方财务审计账本或批处理吞吐优化的消融基准数据支撑。
- `unavailable`：Patrick O'Shaughnessy《Invest Like the Best》Ep. 493（Building Instinct: The Personal Agent，2026-09）完整逐字稿未在本次抓回，其中约 10% 日环比用户增长与 10 亿美元交易额仅据 Apple Podcasts 页面及 David Senra 访谈互引转述确认。 [线索](https://podcasts.apple.com/us/podcast/building-instinct-the-personal-agent/id1154105909?i=1000729000000)

[返回赛道总览](../赛道总览.md#digest-17c2e1158792667a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
