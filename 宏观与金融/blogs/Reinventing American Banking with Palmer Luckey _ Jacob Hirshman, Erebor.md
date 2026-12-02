---
title: "Reinventing American Banking with Palmer Luckey | Jacob Hirshman, Erebor"
type: blog_digest
sector: "宏观与金融"
source: "Founders Podcast · David Senra"
published_at: "2026-11-25"
raw_sha256: "a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950"
material_version: "digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950@1"
origin_url: "https://www.davidsenra.com/episode/jacob-hirshman"
trigger_source: "Founders Podcast"
trigger_url: "https://www.davidsenra.com/episode/jacob-hirshman"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI资本开支与信用定价"
topic_confidence: 0.9139
---

<a id="digest-a34091cccd6b4b98"></a>
# Reinventing American Banking with Palmer Luckey | Jacob Hirshman, Erebor

2026-11-25 · Founders Podcast · David Senra · 有来源缺口

[本地原件归档](../../../raw/a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950) · 固定材料版本 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950@1` · [一手原站](https://www.davidsenra.com/episode/jacob-hirshman)

## 深度拆解与复核

- 口径与利益：本卡片的一手材料是 David Senra 的 Founders Podcast 2026-11-25 期节目页完整逐字稿（https://www.davidsenra.com/episode/jacob-hirshman ，约 8.25 万字符，节目页另提供 Download PDF 版本，正文含章节时间轴、赞助口播与语音识别噪声）。嘉宾 Jacob Hirshman 是 Erebor 联合创始人、监管律师出身，其激励是向 LP、监管者与潜在客户论证「新银行牌照窗口」正当且值得加注，因此通篇是回忆与观点而非审计数据；该期由 Ramp（口播另推其 Router 产品）、Deel、AppLovin、WorkOS 赞助，WorkOS 段把 Anthropic、OpenAI、Cursor、Shopify、ElevenLabs、Uber、DoorDash 列为其用户并强调 SSO 与 SCIM，Ramp 段称某客户把模型成本降低 92%——这些都属于赞助方主张，工作台在实证层已剔除。Erebor 的存款余额、贷款组合、不良率与净息差均未披露，属未取回项。

### 一、业务切口与核心机制

- ==核心定义==：Erebor 是一家 2025 年 5 月成立、2025 年 6 月递交牌照申请、2026 年 2 月开业的美国国民银行（national bank），不做通用零售，而是「科技业的农民银行」：用自建的 bank core 与自研承销软件，把 US-regulated 存款放给美国境内资本密集的制造业、国防工业基础与 AI 数据中心供应链企业，对外提供 API-first 体验与 APIs，配套自建 UI 与人工客户服务，以 50% 存贷比上限换取储户对资金安全的信任。

- 背景与归属：节目由 David Senra 主理，他把 Erebor 框进「创始人主导 vs 经理人主导」的叙事；联席创始人是 Palmer Luckey（一批国防工业制造公司的源头人物，Senra 习惯把他叫 Lucky，说他像一本会走路的军火目录）与 Jacob Hirshman，后者整个职业生涯在金融服务监管。Hirshman 明说自己是 Jew，America 是历史上对 Jewish 群体最好的社会，这是他要求公司必须 mission-driven 的个人动因；妻子 Laura 也在场补了一句，他从法学院起就是 nakedly ambitious。早期资金来自 Joe Lonsdale 与 Human Capital、Kay Haun 与 Haun Ventures，Lonsdale 进董事会；共同创始人还有 Owen Rapoport、Aaron Pells、Trevor Kapausa。团队是刻意的杠铃结构：一位有数十年经验的 bank president 压阵，40% 员工是前创始人；Palmer 的口头禅 Always think bigger 决定了他们要直接做全国性银行，而不是先做一家小机构。嘉宾与节目对「牌照放行」有共同偏好，这是解读全部政策叙述时必须扣掉的立场折扣。

- 核心实证与边界：可核的时间与量纲锚点集中在几处。存贷比政策上限 50%，美国银行业平均为 70%，且当前实际放贷明显低于上限；员工中 40% 是前创始人；美国银行数量由金融危机前 8000 多家降至约 4800 家，嘉宾把原因归为 consolidation 与倒闭两条；五角大楼（Pentagon）在 Biden 任内设立的 Office of Strategic Capital 拥有约 2050 亿美元 credit subsidy authority；数据中心机电供应链约 40% 在海外，变压器交期 128 周，Fluidstack 这类 AI 基建客户就卡在这条链上；J.P. Morgan 自 2018 年净新增约 1000 家网点，占美国银行体系资产 10% 以上。行业模板来自更古老的银行形态：Iowa 种玉米的农户需要懂设备的贷款人，Erebor 把这套 Industry-specific 逻辑搬到 AI 与国防。边界同样清楚：没有客户数、存款余额、贷款组合、CET1、NIM 与不良率，「美国史上增长最快的银行」是节目定性而不是可核事实。

### 二、核心数据核查、口径纠偏与工程边界

- ✅ 50% 对 70%：嘉宾自述与自家政策口径一致，方向可核；但「平均银行 70%」是行业均值，Erebor 现值未披露，本工作台只能确认这是一条约束承诺，不能当成已经实现的资产负债表结果。

- ⚠️ 2050 亿美元：原文口语称 credit book，准确口径是 credit subsidy authority（信用补贴授权），它通过杠杆放大实际放贷，不能直接读成 2050 亿美元贷款余额；把补贴授权当资产规模会把分母放大数倍，这是二手转述最容易搞错的量纲，也是核查本节最该先拆的一层。

- ✅ 128 周变压器交期：与 AI 数据中心电气设备的现实交付周期同向。按 128 周倒推约 2.5 年，意味着 2026 年下的设备订单要到 2028 年之后才形成产能，这一时间错配本身就是 AI CapEx 信用风险的来源。

- ⚠️ 8000 家降至 4800 家：美国商业银行数量长期下降属实，但原文自己承认主因是 consolidation 与倒闭两条，把全部归因于牌照难度是选择性叙事；本工作台核查认为，真正决定新银行生存的是资产端久期与存款集中度，而非审批速度。

- ✅ 2%–6% 与 3%–7% 的利差等价：算术成立。资金成本每降 100 bips（即 1%），就能在同等利润下把报价压低 1 个百分点；但成本下降能否传导给客户取决于竞争，属机制推断而非已实现数据。

- ⚠️ 全球美元存款：本质是跨境代理行加监管许可的批发负债。客户所在国出现资本管制、制裁，或本币（local currency）按季度贬值 25% 至 30% 时，存款黏性会被瞬间检验；嘉宾只描述这门生意「复杂」，未给规模与国别敞口，这部分只能标为未披露。

- ❌ 逐字稿存在识别噪声：Erebor 在文中至少两处被转写为 Airboard 与 Airware，工作台按上下文还原；引用原句时必须回到音频，不能把转写文本里的公司名直接当事实。

- 关系定价这一段值得单独核。共同朋友 Justin Mares（Kettle & Fire 创始人）牵出的 Sam Zell 故事是：明知对方报价 7.25%，仍主动付 7.75%，把多付的 50 bips 当成买下未来数十年融资优先权的期权；Jay Pritzker 与 David Geffen 的同类轶事（一堆变量里只抓最关键那一个）被嘉宾用来论证「trust 与关系是银行的产品」，Senra 要去见 Ovitz 时临时借走嘉宾西装外套也是同一条关系线。Buffett 数厕纸的段子被用来说明对细节的偏执，Charlie Munger 那句「信任是世界上最强大的经济力量之一」被直接引用；它只能解释客户为什么留下，解释不了违约时的回收率，工作台据此把它归为定性论据而非风控证据。

### 三、赛道横向对比

监管侧的时间窗是这轮叙事的底座。OCC（Office of the Comptroller of the Currency）在 2025 至 2026 年快速放行新牌照，同一批 de novo 银行里，NewBank 条件获批需约 5.6 亿美元资本，Mercury 与 Revolut 也拿到条件批准，说明 Erebor 的先发优势是时间，而不是独占牌照。Erebor 的监管半径收缩到美国境内，用自建系统换审批与承销速度；作为对照，Apollo 与 Athene 的合并逻辑被嘉宾用来类比「有自己的负债端就不必反复向 LPs 募资」。与 SVB（Silicon Valley Bank）、First Republic Bank 的教训相比，50% 存贷比降低了流动性错配，但 SVB 崩盘时共同圈子的 Andrew 有巨额存款、客户又集中在科技与国防两族，存款端的同向挤兑风险并没有因为存贷比而消失。Revolut 的 Nick 在另一期节目里给过同一判断：不拿牌照、不持资产负债表，公司规模会被压住。

原文反复用 Chase Manhattan Bank 与 John D. Rockefeller、Carnegie、Vanderbilt 和 Industrial Revolution 时代的 Morganization 做类比，讲清了关系银行的价值，却回避了一个事实：1907 年那种由单一机构承担系统性流动性的角色，今天已由 Federal Reserve 与存款保险接管，Morgan 式的私人救助在制度上不再被允许。Pierpont（J.P. Morgan）与 Theodore Roosevelt 的对手戏写在 Susan Berfield 的 The Hour of Fate 里；Morgans 银行在两次 World War 之间几乎扮演影子国务院，World War II 之后美国工业与金融的规模才真正全球化，这套历史被嘉宾压缩成一个词：关系。

名字与叙事本身也是产品。Palmer 最初想叫 The Real Bank，最终选了 Tolkien 的 Lonely Mountain：Erebor 是 Smaug 盘踞、矮人夺回后靠金矿与战略商品繁荣的山；备选 Feanor 出自 Silmarillion，是打造 Silmarils 的精灵工匠，住在 Undying Lands，隐喻创造者的牺牲，The Lord of the Rings 的意象因此被完整搬进一家银行的品牌。Gringotts 与 Harry Potter 的玩笑（Joe Lonsdale 提议把总部做成山体金库）背后是同一判断：在 FaceTime 级别的身份伪造时代，物理空间与面对面关系反而升值，这解释了 Jamie Dimon 逆势铺 1000 家网点、把 JPMorgan 做成占全美银行资产 10% 以上的巨头的赌注。

全球美元分发是增长的第二引擎，也是风险最集中的一段。嘉宾在 2026 年 1 月委内瑞拉政治变化后，2 月从 DC 的会议临时改飞，去与一群 CEOs 开会：4 点在 Dulles 被包机公司拦下，转飞 Bogotá，再经 Cúcuta 陆路进 Venezuela，原文细节包括 FARC 与 ELN 出没的边境、Narcos 式的观感、只会 Spanish 不会 English 的司机、plainclothes 持枪盘问，以及他对 Hugo Chavez 之前 Caracas 富裕程度的记忆——Venezuela 曾是人均 GDP 全球前五的国家，如今 Venezuelans 的储蓄在本币里按季缩水。South American 老银行家看厂问答也被搬来解释「四 C 之外还要看人」。这门生意的制度基础是 United States 之外的美元需求——美国人（Americans）习以为常的存款账户，对高通胀经济体是稀缺品：New York 与 London 的代理行网络、Europe 的 fintech 伙伴、Latin 语境里 de novo 就是「新」的意思。但哥伦比亚一侧的许可、Venezuelan 与 Colombians 两侧的牌照安排、AML 责任如何在 Erebor 与本地合作方之间切分，原文都没有给出制度细节。

同样的技术叙事还出现在两处旁证里：Palmer 会用 Stinger 导弹挂车这种冷知识证明某公司其实做过国防业务；Senra 与他在 Hawaii 的航班上连问八小时也问不完，被概括为 Elon 式「直奔问题现场」的创始人气质，Palmer 也在 TPPN 上讲过这家银行的起点。Recruiting 上，嘉宾引用 Jimmy Soni 写的 The Founders 里 Max Levchin（PayPal 系）那句「你最好的员工，这份工作会是他的最后一份工作」，解释为何专招前创始人。客户侧则举 Alex Taubman 的 Long Lake：用技术栈买下并放大现金流业务，需要的正是「不稀释股权」的收购与设备贷款，这类需求在传统大行那里被当作 niche，而嘉宾坚持称之为 America 的主体产业。节目把过去 15 年做 B2B SaaS 的人视作下一批买工厂的人，这句判断与 AI 数据中心、国防制造的真实资本开支方向一致，但它仍然是叙事，不是已发生的行业结构。

### 观点与可反驳条件

- ==观点==：Erebor 的护城河来自把「懂设备」写进自建承销系统、再用全球美元存款压低负债成本，更快的开户流程只算表层；若 2027 年它仍守住 50% 存贷比、且资金成本低于美国同业，牌照窗口红利才会沉淀为真正的银行 franchise，否则它只是又一个赶上审批周期的幸运儿。

- ==推翻条件==：
  ① 2027 年内披露的实际存贷比升破 60%，或存款成本高于同期美国同业均值，说明规模压力已经压过保守承诺。
  ② 全球美元存款来源国出现资本管制或制裁，导致单季存款流出超过 10%，或 Office of Strategic Capital 类补贴贷款出现首笔实质违约，说明信用尾部与合规风险已经兑现。

---

## 原文摘录与一手信源存证

> Jacob Hirshman is the co-founder of Erebor, a national bank he started with Palmer Luckey in May 2025.
> — 原文摘录，文字段落 1；证据 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950-excerpt-1@1`

> This transcript was generated using speech recognition software and may contain errors. Please review the episode audio before quoting from this transcript.
> — 原文摘录，文字段落 2；证据 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950-excerpt-2@1`

> \[David Senra\] Erebor is the fastest-growing bank in American history. How did this happen?
> — 原文摘录，文字段落 3；证据 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950-excerpt-3@1`

一手材料：

- Reinventing American Banking with Palmer Luckey | Jacob Hirshman, Erebor · Founders Podcast · [原站](https://www.davidsenra.com/episode/jacob-hirshman) · [主体档案：Founders Podcast](../entities/labs/Founders%20Podcast.md) / [主体档案：David Senra](../entities/people/David%20Senra.md) · [本地原件](../../../raw/a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950)
  材料版本 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950@1`；获取方式 `tg_approved_full_text`。
  > Jacob Hirshman is the co-founder of Erebor, a national bank he started with Palmer Luckey in May 2025. — 原文提取
  > This transcript was generated using speech recognition software and may contain errors. Please review the episode audio before quoting from this transcript. — 原文提取

归属与范围：Founders Podcast 对 Erebor 联创 Jacob Hirshman 的完整访谈逐字稿：Erebor 于 2025 年 5 月与 Palmer Luckey 创办、2026 年 2 月开业，以 50% 存贷比（行业均值 70%）与自建核心系统服务 AI 基建和国防制造客户。文中含 OSC 2050 亿美元信用补贴授权、40% 员工为前创始人、变压器 128 周交期等口径，但没有存款、贷款、不良与净息差数据。

来源缺口：

- `not_disclosed`：Erebor 未披露存款余额、贷款组合、不良率、CET1 与净息差，无法验证存贷比现值与「美国史上增长最快的银行」定性 [线索](https://www.davidsenra.com/episode/jacob-hirshman)
- `extraction_failed`：语音识别逐字稿把 Erebor 转写为 Airboard 与 Airware，引用原句须以音频为准 [线索](https://www.davidsenra.com/episode/jacob-hirshman)

[返回赛道总览](../赛道总览.md#digest-a34091cccd6b4b98) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
