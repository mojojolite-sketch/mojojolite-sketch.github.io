---
title: "Building Robinhood, Surviving GameStop & A $500 Million Phone Call | Vlad Tenev"
type: blog_digest
sector: "宏观与金融"
source: "David Senra (Founders Podcast) · Robinhood SEC 10-K/10-Q/424B4 · SEC & HCFS 调查报告"
published_at: "2026-11-11"
raw_sha256: "81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb"
material_version: "digest-material-81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb@1"
origin_url: "https://www.davidsenra.com/episode/vlad-tenev"
trigger_source: "Founders Podcast"
trigger_url: "https://www.davidsenra.com/episode/vlad-tenev"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.8222
---

<a id="digest-81a7a2f812fc62e0"></a>
# Building Robinhood, Surviving GameStop & A \$500 Million Phone Call | Vlad Tenev

2026-11-11 · David Senra (Founders Podcast) · Robinhood SEC 10-K/10-Q/424B4 · SEC & HCFS 调查报告 · 有来源缺口

[本地原件归档](../../../raw/81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb) · 固定材料版本 `digest-material-81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb@1` · [一手原站](https://www.davidsenra.com/episode/vlad-tenev)

## 深度拆解与复核

- 口径与利益：本集为 [David Senra](https://www.davidsenra.com/) 于 2026-11-10 在同名深度访谈节目（Founders Podcast 姊妹频道）发布的专访（[davidsenra.com 单集页与 7.48 万字语音识别逐字稿](https://www.davidsenra.com/episode/vlad-tenev)），赞助方为 Ramp（Router，宣称降低 92% 模型推理成本）、AppLovin、WorkOS（提供企业级单点登录与 SCIM 等基础设施，客户含 Anthropic、OpenAI 与 Cursor）及 Deel（服务 Uber、DoorDash、Shopify 与 ElevenLabs 等超 4 万家企业）。受访者 Vlad Tenev（Vladimir Tenev）现任 Robinhood 董事长兼 CEO，自述聚焦 2021 年 GameStop 危机自救与个人创业动机叙事，天然淡化自身事前风控与清算模型缺陷及监管罚单背景，阅读时须结合 SEC 文件与国会调查交叉核验。

### 一、业务切口与核心机制：两次流动性死线、算法交易前传与「50 年遗产测试」

1. 恶性通胀记忆、门钥匙童年与数学梯队转向：Vlad Tenev 于 1987 年生于保加利亚（Bulgaria），1992 年 5 岁随父母移民美国（先赴 Delaware，后因父亲在 University of Maryland 攻读 Economics 研究生移居马里兰；母方家庭曾经历 1960 年代集体化没收祖宅建起 Soviet-era 公寓，父方先祖曾赴首都争讼百英亩土地未果，父母二人后分别在 Georgetown 获 MBA 并任职 World Bank 达 25 年）。童年最深印记是 1991 年保加利亚 170% 通胀及 1997 年恶性通胀摧毁祖父母养老储蓄、衣柜堆满作为保值手段的铜质炊具（copper cookware）以及一年一度的 Cuban 香蕉；2001 年 9 月 11 日祖父母首次赴美途中航班改道 Germany 的 Frankfurt 机场地下室滞留两周。抵美经过 JFK Airport 穿越 Manhattan 时摩天大楼的竞争氛围如科幻场景，父母坦诚 Visa 身份脆弱与无力支付大学学费，作为独立门钥匙儿童（latchkey kid）与唯一子女（only child），Vlad 5–6 岁在实验室玩电脑、7 岁家中购入电脑后借 Yahoo Finance 建立模拟组合；12 岁跳级参加 CTY 项目，凭 1,370 分 SAT 成绩兑现父亲承诺的等额本金买入 3Com（后分拆出 PalmPilot 制造商 Palm）与早期 NVIDIA（25 美元卖出）。从 Stanford 数学系毕业后入读 UCLA Math 师从 Terence Tao 攻读 PhD（自述处于人类数学学习深度金字塔前 0.001%），但在 Lehman Brothers 倒闭引发全球金融危机（GFC）之际，看到无数高强度苦读的移民同侪争夺萎缩的博士后岗位，且顶尖数学论文（如 Gauss、Riemann 之后的当代 Terence Tao 论文）全球仅约 20 人能读懂，年薪仅 \$18,000 美元又充斥 TA 与院系行政事务。经系副主任 Dima Shlyakhtenko 批准一年休学（leave of absence）留出退路后，Vlad 与 Stanford 数学系同窗 Baiju Bhatt 及 Andrew Yarmola 先在旧金山 South Mission 租房试水，再将服务器装入 1998 款 Infiniti Q45 横穿美国（LA 至 New York City），在 Brooklyn 的 Bushwick 廉租公寓（浴室设在厨房内）白手创业。
2. 从 Celeris / Chronos 低延迟软件到 Robinhood 的「50 年遗产测试」：Baiju Bhatt 此前在 Marin County 一家自营量化公司（proprietary trading firm）担任首位 quant，拆解其核心策略（利用 Toronto 与 New York 高速专线做跨市两地套利 interlisted arb 如 Intel，以及收盘前 5 分钟流动性不平衡的 market-on-close 交易）时发现，指令需经 Windows 机器与 Java 跳转 30 台主机才能送达交易所。三人试图用 Linux 与 C 语言将 30 毫秒延迟压至单机 10 毫秒，第一年自营无果后转型向对冲基金出售低延迟软件（Chronos Research），半年实现盈利并做到约 \$2M 年营收、具备迈向 \$10M 乃至 \$100M 的清晰路径。创业第一阶段让 Vlad 体会到「保有数学纯粹思考、剥离官僚繁文缛节（the best parts of math without the bullshit）」的着迷；但进入第二阶段时，两人参照类似 Steve Jobs 劝说 John Sculley 离开 Pepsi 或 Michael Bloomberg（1980 年离开 Salomon Brothers 获 \$15M 遣散费后选择创立商业终端而非只做投资人，详见 Matthew Winkler 合著自传《Bloomberg by Bloomberg》）的「50 年遗产测试（legacy test）」，反问继续帮已然富有的对冲基金提升交易速度是否值得耗费 30–40 年，对比 Goldman Sachs、JP Morgan 或 McKinsey 等传统稳健路线，最终于 2013 年创立 Robinhood，把数学发现般的原创快感嫁接到服务数亿普通人的大众金融基础设施上。
3. 2020 年 3 月全天宕机与预先放进抽屉的「危机条款清单」：2020 年初 Robinhood 搬入 Menlo Park 原 Sunset Magazine 总部大楼，3 月首个周末举办的黑客松冷清收场后，紧接着在 2020-03-02 周一市场剧烈反弹当天发生全天交易宕机（outage）。一周后新冠疫情（COVID）封锁开启，Airbnb、DoorDash 等同辈（peer group）科技独角兽纷纷收缩裁员，但 Robinhood 交易量却较前月暴涨 3 倍，公司首次直面受监管经纪商随交易量非线性放大的清算与净资本（capital requirements）压力。Vlad 主动致电 Ribbit Capital 创始人 Micky Malka（早期在 Palo Alto 与 Social Capital 合署办公，曾以阶段太早、不符合基金定位拒绝 Robinhood \$10M 估值上限的种子轮，随后与 Index Ventures 共同领投 A 轮并任董事会观察员）。两人未雨绸缪：在尚未发生挤兑时便针对「单日交易量再翻 10 倍导致急需数亿美元清算资金」的尾部情景，先行磋商好一份可随时签字并当日电汇到账的备用条款清单（term sheet）锁进抽屉；随后 Robinhood 顺利从 Sequoia 与 D1 融资，这份备用条款暂未启用，却成为十个月后生死关头的制度预案。
4. 2021 年 1 月 GameStop 挤兑、\$500M 第一通电话与「越成功越缺血」悖论：2021 年 1 月受年末年初换年开户效应、财政刺激支票（stimulus checks）、线下文娱停摆与零利率环境叠加，Meme 股与加密行情同步引爆，同时 Crypto 业务自 2018 年 1 月漫长加密寒冬起近乎零收入后开始放量。2021 年 1 月 28 日清晨太平洋时间 5 点，Vlad 因疫情居家焦虑刻意把手机留在楼下卧室充电，妻子接听公司来电将他叫醒；COO Gretchen Howard 通报因凌晨自动文件传回的清算所保证金要求从最初约 \$3B 剧烈跳动至 \$1.8B 乃至一度出现 \$7B 文件，公司被迫在清晨将 GME（GameStop）设为只平仓（Position Closing Only, PCO），瞬间引发用户怒潮与疑似 Kim Kardashian 级的电话消息轰炸，以及市场关于「对冲基金施压断网」的质疑。在全员远程 Zoom 分兵三路（客服安抚、工程保系统不宕机、紧急筹资）之际，面对证券借贷银行（securities lending counterparties）若同步抽贷即可触发类似 FTX 或 Silicon Valley Bank（SVB）式连锁挤兑的生存危机（Vlad 将此追溯至 2008 年 Dodd-Frank 法案重塑的资本约束，历史参照类似 Jay Gould、Cornelius Vanderbilt 与 Daniel Drew 时代的空头挤压博弈），Vlad 第一通电话打给 Micky Malka，对方当场口头拍板「\$250M–\$500M 我来兜底」，随后 Micky 在夏威夷高尔夫球场联系时任 SVB CEO 动用授信额度，并迅速激活 2020 年 3 月抽屉里的备用条款结构。第一张大支票的落定彻底扭转了随后每一通投资人与银行风控路演电话的博弈态势（验证「时间杀死一切交易 time kills all deals」），最终以 App Store 总榜第一（超越 Instagram 与 TikTok）的增长基本面吸引了约 \$10B 认购需求并反改权证条款完成自救。IPO 后常规 VC 观察员与董事多会退出，唯有 Micky Malka 在上市六个月后受 Vlad 邀请重新加入上市公司董事会，成为唯一「晋升」至公开发行董事会的核心 VC 投资人。

### 二、核心数据核查、口径纠偏与合规/监管边界

- 本工作台核查：对照 [SEC 2021 市场结构工作人员报告](https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf)、[美国众议院金融服务委员会《Game Stopped》调查报告](https://democrats-financialservices.house.gov/uploadedfiles/6.22_hfsc_gs.report_hmsmeetbp.irm.nlrf.pdf)（2022-06-24）以及 Robinhood 多期 SEC 法定申报文件完成 5 项定量复核：

  1. 2021 年 1 月 28 日 NSCC 清算保证金追缴明细与口径 ✅ 核查（还原清算所精确账目）：美国众议院金融服务委员会调查报告第 51–63 页及 SEC 报告第 3.5–3.6 节证实，2021-01-28 美东时间 5:11 a.m.（太平洋时间 2:11 a.m.），NSCC 向 Robinhood Securities 发出当日总计约 \$3.7B 的抵押金追缴通知——核心由约 \$1.3B VaR 波动率保证金（其中 AMC 约 \$850M、GME 约 \$250M）与 Robinhood 内部模型未预设的 \$2.2B 超额资本溢价（Excess Capital Premium, ECP）构成；扣除前一日已在 NSCC 存管的约 \$696M（约 \$700M），实际净缺口确为约 \$3.0B，违约死线为 10:00 a.m. EST。在 Robinhood 实施 PCO 限制并与 DTCC/NSCC 高管多轮磋商后，NSCC 于 9:11 a.m. EST（开盘前 19 分钟）行使裁量权对全部 6 家触发 ECP 的会员免除当日附加费（降至 \$0），总保证金要求下调至约 \$1.4B，实际净补缴缺口收敛至约 \$734M（Robinhood 于 10:00 a.m. 前电汇到账）。同时需要纠正播客主页文字简介「从不足 \$100M 跳至 \$3B」的跨口径误植：\$92M 实为 2021-01-25 OCC 期权清算所要求，而非 NSCC 前一日存管余额（NSCC 前一日已在账 \$696M）。

  2. \$3.4B 紧急融资与 Ribbit Capital「5 亿美元电话」核验 ✅ 核查（精准印证并补充最终交割总额）：据 [Robinhood 2021-07-30 Form 424B4 招股书](https://www.sec.gov/Archives/edgar/data/1783879/000162828021015076/robinhood424.htm) 与 [2021 年 Form 10-K](https://www.sec.gov/Archives/edgar/data/1783879/000178387922000044/hood-20211231.htm)，Robinhood 于 2021-01-29 先获 \$1.0B、2021-02-01 对外披露累计 \$3.4B，最终于 2021-02-12 签署交割两期年息 6% 实物付息（PIK）可转债：Tranche I 本金 \$2,532.0M（附带认购额 15%、最高 \$379.8M 的 10 年期权证，IPO 后对应 14.3M 股）+ Tranche II 本金 \$1,020.0M，合计 \$3,552.0M（\$3.55B）。关联方交易明细确证 Ribbit Capital 关联主体（Bullfrog Capital, L.P. 与 RH-N Bullfrog Opportunity I, LLC）认购 Tranche I 可转债 \$501.6M（另有 NEA \$75.0M、Index Ventures \$50.0M），100% 印证 Vlad 所称「30–45 分钟内承诺逾 5 亿美元」；该批可转债于 2021 年 8 月按 \$38.00 IPO 发行价的 70% 即 \$26.60/股自动转为 137.3M 股 A 类普通股，并在 2021 年带来 \$2,045.7M 非现金公允价值重估亏损。

  3. 2019–2021 年总营收与 Crypto 爆发时间轴偏差 ❌ 核查（口述记忆存在显著时间提前与科目混淆）：播客中 Vlad 回忆 2019 年营收约 \$200M、随后增至近 \$1B、2021 年达 \$1.8B（英文逐字稿还将 2021 年误识别为「January 2028」），并称 Crypto 收入「2020 Q3 翻 10 倍至数千万美元、2020 Q4 达数亿美元、2021 Q2 约 \$500M–\$600M」。经对照 [2021 年 Form 10-K](https://www.sec.gov/Archives/edgar/data/1783879/000178387922000044/hood-20211231.htm) 与 [2021 Q2 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1783879/000178387921000029/hood-20210630.htm)：公司整体净营收确为 2019 年 \$277.5M → 2020 年 \$958.8M → 2021 年 \$1,815.1M（与口述吻合）；但 Crypto 交易收入在 2020 全年仅 \$26.71M（2020 H1 为 \$9.56M、2020 H2 合计仅 \$17.15M，远未达到「数亿美元」），真正的季度 10 倍级跃升发生在 2021 Q1（\$87.59M）与 2021 Q2（\$233.10M），2021 全年 Crypto 交易收入为 \$419.38M。Vlad 记忆中的「2021 Q2 \$500M–\$600M」实为 2021 Q2 全公司总净营收（\$565.33M），其记忆将 Crypto 曲线整体前移了两个季度并把总营收混同为单一加密口径。

  4. 监管罚单代价与 2025–2026 Q3 基本面进化 ✅ 核查：对应播客提及的 2020-03-02 宕机与零售期权扩张，[2021 年 Form 10-K](https://www.sec.gov/Archives/edgar/data/1783879/000178387922000044/hood-20211231.htm) 记载 Robinhood 于 2020 年 12 月向 SEC 支付 \$65M 民事罚款（PFOF 披露问题），并于 2021 年 6 月因系统宕机、期权及保证金沟通向 FINRA 支付 \$70M 罚款与赔偿；据 [2026 DEF 14A](https://www.sec.gov/Archives/edgar/data/1783879/000178387926000053/hood-20260422.htm)，Micky Malka（法定名 Meyer Malka）于 2022 年正式出任上市公司独立董事并任安全、风险与监管委员会主席（Baiju Bhatt 则于 2024 年 3 月卸任首席创意官并创立 Aetherflux，Vlad 亦联合创立 AI 公司 Harmonic）。最新 [2025 年 Form 10-K](https://www.sec.gov/Archives/edgar/data/1783879/000178387926000023/hood-20251231.htm) 与 [2026 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1783879/000178387926000167/hood-20260930.htm) 显示，公司已完成资产负债表与收入结构重塑：FY2023 净亏损 \$541M（营收 \$1,865M）→ FY2024 净利润 \$1,411M（营收 \$2,951M）→ FY2025 净利润 \$1,883M（营收 \$4,473M，年末 RHS 监管超额净资本高达 \$3,159M、远超 2021 年水平，并持续执行 \$1.5B 股票回购）；2026 年前三季度（9M 2026）净营收 \$3,799M（同比 +19.1%）、净利润 \$1,395M，截至 2026-09-30 注资客户达 28.7M、平台总资产（Total Platform Assets）达 \$395.9B（股票 \$277.5B、RIA 资产 \$51.1B、现金 \$49.1B、加密 \$37.9B，扣除应收融资融券 \$22.1B）、Gold 订阅用户达 5.18M（9M 2026 订阅收入 \$166M）。此外继 2025-02-26 收购 RIA 托管平台 TradePMR（\$175M 现金 + 约 \$100M 限制股）与 2025-06-02 收购加密交易所 Bitstamp（\$224M 现金）后，事件合约（Event Contracts / 预测市场，配合收购持牌交易所 Rothera E&C 即原 LedgerX）在 9M 2026 贡献 \$433M 交易收入（2025 年同期仅 \$40M），单季（2026 Q3 \$173M）已反超 Crypto（\$120M）；但 2026 Q3 做市商与交易所合计仍占总净营收 47%（仅 Citadel Securities 单家即占 16%）。

  5. 1991 与 1997 年保加利亚通胀口述比对 ⚠️ 核查（口述整数偏高）：Vlad 记忆 1991 年保加利亚通胀 170%、1997 年达 1,700%，而 IMF 与世界银行历史数据记载 1997 年保加利亚全年 CPI 涨幅约 1,058%–1,082%（同年 2 月单月通胀超 240%，7 月引入货币局制度后迅速回落），其童年记忆中的绝对数值偏高约六成，但恶性通胀导致本币崩溃与储蓄归零的机制事实成立。

### 三、赛道横向对比与实体映射

- 跨主体联系：本集直接串联工作台 [Founders Podcast 档案](../entities/labs/Founders%20Podcast.md)（主理人 [David Senra](../../AI产业与商业/entities/people/David%20Senra.md)），并与工作台近期拆解的 Michael Rubin（Fanatics 创始人）在 2009 年金融危机中的杠杆绝境形成极强对称样本：2009 年银行在数小时内把 Rubin 持有的 GSI Commerce 股票质押率从 40% 砍至 15%，令其可用额度缩水 92%、距强平仅剩数小时；2021 年 NSCC 在凌晨 5:11 突然叠加 \$2.2B 超额资本溢价，使 Robinhood 面临 10:00 前筹措 \$3.0B 的生死线。在业务演进与交易对手维度，Robinhood 通过 TradePMR、Bitstamp 与 Rothera E&C（预测市场）从单一散户零佣金券商向多元零售财富与衍生品交易平台扩张，和 [Saxo Bank](../entities/companies/Saxo%20Bank.md)、[Hyperliquid](../entities/companies/Hyperliquid.md) 及 [Intercontinental Exchange (ICE)](../entities/companies/Intercontinental%20Exchange%20%28ICE%29.md) 共同构成交易基础设施与衍生品结构演化的核心对照组。
- 本工作台推断：==零佣金零售券商表面是消费级 App Store 增长故事，底层实质是监管净资本厚度与极端波动率下的流动性折算问题；Robinhood 在 2021 年得以存续，依赖的是危机前 10 个月与 Ribbit Capital 提前锁入抽屉的应急条款以及 Micky Malka 的信用背书，而其 2024–2026 年的盈利跃迁（\$395.9B 托管资产与 5.18M Gold 会员），本质是用 2021 年后的高额资本缓冲（RHS \$3.16B 超额净资本）去承接做市商回扣、融资融券利差与事件合约的新一轮流动性红利。==

### 观点与可反驳条件

- ==观点==：Robinhood 从 2021 年 1 月几乎因 \$3.0B NSCC 保证金追缴而触发系统性挤兑的单一通道，转型为 2026 年前三季度盈利 \$1.395B、托管资产 \$395.9B 的高利润平台，决定其抗风险上限的不是用户增速本身，而是事后建立的 \$3.16B 超额监管净资本、事前危机契约惯例以及 Gold 订阅和利息收入对交易波动的缓冲；但其预测市场高速膨胀（9M 2026 收入 \$433M）与做市商高度集中（占 2026 Q3 净营收 47%）仍使其对监管转向与市场退潮高度敏感。
- ==推翻条件==：
  1. 截至 2027-12-31，若 CFTC 或州级博彩监管机构限制体育/事件合约交易，同时降息周期与风险资产回撤导致平台总资产（Total Platform Assets）较 2026-09-30 基准 \$395.9B 下降超 25% 且净利息与事件合约收入同比合计下滑超 30%，则「多资产订阅与利差结构已足以熨平零售交易周期波动」的判断将被证伪。
  2. 若 SEC 对付款流（PFOF）或期权做市回扣施加实质性限制，或以 Citadel Securities（2026 Q3 占总净营收 16%）为首的做市商合作方显著下调返佣比例，导致 Robinhood 交易收入毛利率压缩 200bp 以上且未能由 Rothera E&C 自主撮合收入补足，则其零佣金商业模式的单位盈利稳健性假设将被直接推翻。

---

## 原文摘录与一手信源存证

> Vlad Tenev is the co-founder and CEO of Robinhood. He was born in Bulgaria in 1987 and moved to the US at age five, a few years before hyperinflation wiped out his grandparents' savings.
> — 原文摘录，文字段落 1；证据 `digest-material-81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb-excerpt-1@2`

> It was like, well, first they asked for 3 billion, then it was 1.8. We didn't have that much money. Maybe it was a little bit more than that, but definitely not 3 billion. 1.8 would have been tough.
> — 原文摘录，文字段落 2；证据 `digest-material-81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb-excerpt-2@2`

> March of 2020, we work out this deal, and we feel really good, and then we ended up raising capital from Sequoia and then D1, so we never really had to take that term sheet off the shelf because we felt really good, and things had kind of stabilized and went to a more normal period of growth.
> — 原文摘录，文字段落 3；证据 `digest-material-81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb-excerpt-3@2`

一手材料：

- Building Robinhood, Surviving GameStop & A \$500 Million Phone Call | Vlad Tenev · Founders Podcast · [原站](https://www.davidsenra.com/episode/vlad-tenev) · [主体档案：Founders Podcast](../entities/labs/Founders%20Podcast.md) / [主体档案：David Senra](../entities/people/David%20Senra.md) · [本地原件](../../../raw/81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb)
  材料版本 `digest-material-81a7a2f812fc62e02788dbcfc97d1cbd033867b4500207de3f59324cc0d1f5eb@1`；获取方式 `tg_approved_full_text`。
  > Vlad Tenev is the co-founder and CEO of Robinhood. He was born in Bulgaria in 1987 and moved to the US at age five, a few years before hyperinflation wiped out his grandparents' savings. — 原文提取
  > It was like, well, first they asked for 3 billion, then it was 1.8. We didn't have that much money. Maybe it was a little bit more than that, but definitely not 3 billion. 1.8 would have been tough. — 原文提取
- Robinhood Markets, Inc. Form 10-Q (Q3 2026, Period Ended 2026-09-30) · Robinhood Markets, Inc. · [原站](https://www.sec.gov/Archives/edgar/data/1783879/000178387926000167/hood-20260930.htm) · [主体档案：Robinhood Markets, Inc.](../entities/companies/Robinhood%20Markets%2C%20Inc..md) · [本地原件](../../../raw/0e616033026b82204faa4faaba4d90b5e58d196f1cc9bab0ac9903363574d79b)
  材料版本 `digest-material-0e616033026b82204faa4faaba4d90b5e58d196f1cc9bab0ac9903363574d79b@1`；获取方式 `http_full_text`。
  > SOURCE: https://www.sec.gov/Archives/edgar/data/1783879/000178387926000167/hood-20260930.htm === HEADER === TED STATES   SECURITIES AND EXCHANGE COMMISSION   Washington, D.C. — 原文提取
  > === KEY PERFORMANCE METRICS === ca (CDNA) and also a separate trader-focused App under the brand OG.com. — 原文提取
- Robinhood Markets, Inc. Form 10-K (FY2025, Ended 2025-12-31) · Robinhood Markets, Inc. · [原站](https://www.sec.gov/Archives/edgar/data/1783879/000178387926000023/hood-20251231.htm) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/aad2650a0bf3e32c4d2b08050d41685548a7a6a4ac296ac719eb70285378e79b)
  材料版本 `digest-material-aad2650a0bf3e32c4d2b08050d41685548a7a6a4ac296ac719eb70285378e79b@1`；获取方式 `http_full_text`。
  > SOURCE: https://www.sec.gov/Archives/edgar/data/1783879/000178387926000023/hood-20251231.htm === HEADER === TED STATES   SECURITIES AND EXCHANGE COMMISSION   Washington, D.C. — 原文提取
  > === RESULTS OF OPERATIONS === se terminations, and settlements and penalties. — 原文提取
- Robinhood Markets, Inc. Form 10-K (FY2021, Ended 2021-12-31) · Robinhood Markets, Inc. · [原站](https://www.sec.gov/Archives/edgar/data/1783879/000178387922000044/hood-20211231.htm) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/2d827ec3b59c6790e0c1fb67fe8aa1b98fba692d82a2461b878b74429c18e2a8)
  材料版本 `digest-material-2d827ec3b59c6790e0c1fb67fe8aa1b98fba692d82a2461b878b74429c18e2a8@1`；获取方式 `http_full_text`。
  > SOURCE: https://www.sec.gov/Archives/edgar/data/1783879/000178387922000044/hood-20211231.htm === HEADER === TED STATES   SECURITIES AND EXCHANGE COMMISSION   Washington, D.C. — 原文提取
  > === REGULATORY SETTLEMENTS === injunctions, fines, penalties, and monetary settlements. — 原文提取
- Robinhood Markets, Inc. Form 10-Q (Q2 2021, Ended 2021-06-30) · Robinhood Markets, Inc. · [原站](https://www.sec.gov/Archives/edgar/data/1783879/000178387921000029/hood-20210630.htm) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/3c21f3b8f10303a82919bf692ef9501ef569782db74a7c4f33ff7581105c26ac)
  材料版本 `digest-material-3c21f3b8f10303a82919bf692ef9501ef569782db74a7c4f33ff7581105c26ac@1`；获取方式 `http_full_text`。
  > SOURCE: https://www.sec.gov/Archives/edgar/data/1783879/000178387921000029/hood-20210630.htm === HEADER === TED STATES   SECURITIES AND EXCHANGE COMMISSION   Washington, D.C. — 原文提取
- Robinhood Markets, Inc. IPO Prospectus Form 424B4 (2021-07-30) · Robinhood Markets, Inc. · [原站](https://www.sec.gov/Archives/edgar/data/1783879/000162828021015076/robinhood424.htm) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/a1f6061e5bcda73c7b5ee611752cc35b51d4be0607d3b6f145cdd09e9ab7cb3b)
  材料版本 `digest-material-a1f6061e5bcda73c7b5ee611752cc35b51d4be0607d3b6f145cdd09e9ab7cb3b@1`；获取方式 `http_full_text`。
  > SOURCE: https://www.sec.gov/Archives/edgar/data/1783879/000162828021015076/robinhood424.htm === QUARTERLY RESULTS ===  consolidated financial statements and related notes included elsewhere in this prospectus. — 原文提取
  > === RIBBIT CONVERTIBLE NOTES ===  \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_   (1) Consists of DST Global VII, L.P. (2) Consists of Bullfrog Capital, L.P. — 原文提取
- Robinhood Markets, Inc. 2026 Proxy Statement Form DEF 14A (2026-04-22) · Robinhood Markets, Inc. · [原站](https://www.sec.gov/Archives/edgar/data/1783879/000178387926000053/hood-20260422.htm) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d39bb00aad742e9526471a9fdf82a7bcf7851ac5a93f3eb0ca424b5d1269a7b4)
  材料版本 `digest-material-d39bb00aad742e9526471a9fdf82a7bcf7851ac5a93f3eb0ca424b5d1269a7b4@1`；获取方式 `http_full_text`。
  > SOURCE: https://www.sec.gov/Archives/edgar/data/1783879/000178387926000053/hood-20260422.htm === VLAD TENEV === g technological opportunities and risks, including AI   QUALIFICATIONS AND ADDITIONAL EXPERIENCES   Mr. — 原文提取
  > === BAIJU BHATT === nd internal operations and oversee cybersecurity risk   QUALIFICATIONS AND ADDITIONAL EXPERIENCES   Mr. Bhatt co-founded Robinhood with Mr. Tenev in 2013 with a mission to democratize finance for all. — 原文提取
- SEC Staff Report on Equity and Options Market Structure Conditions in Early 2021 · U.S. Securities and Exchange Commission (SEC) · [原站](https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/cf6e8d49a14d9919081df6d57eb96f6bb0699effe03275900e6d7fbe189923d2)
  材料版本 `digest-material-cf6e8d49a14d9919081df6d57eb96f6bb0699effe03275900e6d7fbe189923d2@1`；获取方式 `http_full_text`。
  > DISCLAIMER: This is a report of the Staff of the U.S. Securities and Exchange Commission. — 原文提取
  > 3.5 Clearing Agency Margin and Capital Issues Clearing agencies (i.e., NSCC and, to a lesser extent, OCC) played important roles during the January 2021 GME market events. — 原文提取
- Game Stopped: How the Meme Stock Market Event Exposed Troubling Business Practices, Inadequate Risk Management, and the Need for Regulatory and Legislative Reform · U.S. House Committee on Financial Services · [原站](https://democrats-financialservices.house.gov/uploadedfiles/6.22_hfsc_gs.report_hmsmeetbp.irm.nlrf.pdf) · [主体档案：U.S. House Committee on Financial Services](../entities/labs/U.S.%20House%20Committee%20on%20Financial%20Services.md) · [本地原件](../../../raw/79ab1ed8efa649e0a82cecfdb1f6bd240c7e43d2ccaff11dbf2753a8cf8397da)
  材料版本 `digest-material-79ab1ed8efa649e0a82cecfdb1f6bd240c7e43d2ccaff11dbf2753a8cf8397da@1`；获取方式 `http_full_text`。
  > SOURCE: https://democrats-financialservices.house.gov/uploadedfiles/6.22\_hfsc\_gs.report\_hmsmeetbp.irm.nlrf.pdf Table of Contents I. — 原文提取
  > EXECUTIVE SUMMARY ................................................................................................... 3 1. — 原文提取

归属与范围：已基于 74,822 字符完整访谈逐字稿，交叉核验 Robinhood SEC Form 10-K（FY2021、FY2025）、Form 10-Q（2021Q2、2026Q3）、Form 424B4 招股书、2026 DEF 14A、SEC 2021 年 10 月《早期市场结构工作人员报告》及美国众议院金融服务委员会 2022 年 6 月《Game Stopped》调查报告；完整印证 NSCC 2021-01-28 清算追缴（\$3.7B 总要求 / \$696M 已存管 → \$3.0B 净缺口 → 免除 \$2.2B ECP 后降至 \$1.4B / \$734M）与 Ribbit Capital \$501.6M 领投 \$3.55B 可转债细节，并纠正访谈对 2020 Q3–2021 Q2 加密收入时间轴及 2021 Q2 单季口径的口述记忆偏差。

来源缺口：

- `not_disclosed`：Robinhood 在 2021 年 Form 424B4 与 Form 10-K 中未单独披露 2020 Q3 与 2020 Q4 单季加密资产（Cryptocurrencies）精确收入拆分（仅可由全年 \$26.71M 减 H1 \$9.56M 推算 H2 合计 \$17.15M），亦未逐笔披露 2021-01-28 盘中证券借贷合作银行（securities lending counterparties）临时授信沟通的具体银行名单与额度调整明细 [线索](https://www.sec.gov/Archives/edgar/data/1783879/000178387922000044/hood-20211231.htm)
- `not_disclosed`：Vlad Tenev 未在访谈及公开披露中说明 2020 年 3 月与 Ribbit Capital 提前拟定的「抽屉备用条款清单（shelf term sheet）」的具体估值上限与折价条款，亦未披露 2011–2012 年 Chronos Research 关停前向各对冲基金客户收费的明细合同与利润率 [线索](https://www.davidsenra.com/episode/vlad-tenev)
- `unavailable`：DTCC CEO Michael Bodson 2021-02-18 公开信原链（dtcc.com）及 Vlad Tenev 2021-02-18 书面证词原链（financialservices.house.gov）均返回 HTTP 404，相关 5:11 a.m. 与 9:11 a.m. 清算时间线与 \$3.7B/\$1.4B/\$734M 数字已通过美国众议院金融服务委员会 2022 年 6 月《Game Stopped》正式调查报告与 SEC 2021 年 10 月工作人员报告交叉核验 [线索](https://democrats-financialservices.house.gov/uploadedfiles/6.22_hfsc_gs.report_hmsmeetbp.irm.nlrf.pdf)

[返回赛道总览](../赛道总览.md#digest-81a7a2f812fc62e0) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
