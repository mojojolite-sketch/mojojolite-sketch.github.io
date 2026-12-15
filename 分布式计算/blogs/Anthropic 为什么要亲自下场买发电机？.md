---
title: "Anthropic 为什么要亲自下场买发电机？"
type: blog_digest
sector: "分布式计算"
source: "Anthropic S-1/A · FT & Caterpillar 披露"
published_at: "2026-11-10"
raw_sha256: "4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6"
material_version: "digest-material-4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6@1"
origin_url: "https://www.sec.gov/"
trigger_source: "加村Energy这些事"
trigger_url: "https://mp.weixin.qq.com/s/5N7-UMT5veqHkJ57OQdZcg"
user_comments: "SpaceX 旗下的 xAI 今年早些时候花 20 亿美元买了移动式燃气轮机，在斗山的H级燃机没有一个商运业绩的情况下，就下了12台380MW燃机订单，在十月更加给FTAI下了1GW的订单；Alphabet 在2025 年底收购了能源开发商 Intersect；Anthropic这次没有买整家公司，也没有只买设备，而是直接承接了一批早已排好产的订单。三种方式，同一个逻辑：把电掌握在自己手里。 -- 这些新闻我都没了解过，去补充细节+梳理一下其他店里相关收购/大额订单"
status: "processed_with_gaps"
primary_topic: "供电、燃机与并网基建"
topic_confidence: 0.8034
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "sec"
stack_claims: [{"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "AI 巨头表后自备燃机与排产槽位锁电架构", "entity": "xAI / Anthropic / Alphabet", "mechanism": "绕开欧美重型燃机 2029-2030 年排产与电网排队，采取移动燃机车队并购（APR/Solaris）、退役航发 CFM56 改制 Mod-1 航改燃机（FTAI）、首台套重型燃机（斗山 380MW）及接盘卡特彼勒槽位四类表后自发电路径。", "metric_or_tradeoff": "Anthropic 以 34 亿美元锁 1.7 GW（2000 美元/kW 含 EPC，较现货省 20%-33% 并提前 2-3 年通电），但面临无证移动热源环评败诉与天然气支线管道路权卡点。", "source_url": "https://mp.weixin.qq.com/s/5N7-UMT5veqHkJ57OQdZcg"}, {"layer_id": "capex_orbital_frontier", "pattern_id": "neocloud_rpo_take_or_pay", "system": "Anthropic 8954 亿美元四级算力承诺与电源保底结构", "entity": "Anthropic", "mechanism": "在三大云厂（2762 亿美元以上）与 Fluidstack/SpaceXAI（2457 亿美元）算力承诺之外，以占总承诺 0.38% 的 34 亿美元直购发电设备槽位与 47 亿美元开发商设备担保锁定表外交付前提。", "metric_or_tradeoff": "8954 亿美元总承诺中有 2138 亿美元（23.9%）附带融资、并网或竣工终止权，中小开发商融资断链直接威胁算力兑现。", "source_url": "https://mp.weixin.qq.com/s/5N7-UMT5veqHkJ57OQdZcg"}]
---

<a id="digest-4fdab661dd1758f4"></a>
# Anthropic 为什么要亲自下场买发电机？

2026-11-10 · Anthropic S-1/A · FT & Caterpillar 披露 · 有来源缺口

[本地原件归档](../../../raw/4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6) · 固定材料版本 `digest-material-4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6@1` · [一手原站](https://www.sec.gov/) · [触发线索（加村Energy这些事）](https://mp.weixin.qq.com/s/5N7-UMT5veqHkJ57OQdZcg)

> [!IMPORTANT]
> 用户关注点（TG）：SpaceX 旗下的 xAI 今年早些时候花 20 亿美元买了移动式燃气轮机，在斗山的H级燃机没有一个商运业绩的情况下，就下了12台380MW燃机订单，在十月更加给FTAI下了1GW的订单；Alphabet 在2025 年底收购了能源开发商 Intersect；Anthropic这次没有买整家公司，也没有只买设备，而是直接承接了一批早已排好产的订单。三种方式，同一个逻辑：把电掌握在自己手里。 -- 这些新闻我都没了解过，去补充细节+梳理一下其他店里相关收购/大额订单

## 针对性追查与回应

### 定义、背景归属与实证边界

- ==Anthropic 1.7 GW 燃机排产槽位承接与 AI 算力自建电力架构（核心定义）==：Anthropic 通过直接受让开发商 OnePWR Solutions 在卡特彼勒（Caterpillar）预锁定的 1.7 GW 重型燃气发电设备排产槽位与 EPC 安装权，在不并购开发商实体的前提下绕过 2029–2030 年的设备交付排队与中间商融资瓶颈，与 xAI 分级采购移动/H 级/航改燃机、Alphabet 整平台收购 Intersect Power 共同构成 AI 算力跨越电网并网阻塞的三类表后供电（BTM）资本化路径。
- 背景与归属：核心一手信源包括 Anthropic, PBC（拟纳斯达克代码 ANT）于 2026-11-02 向美国 SEC 提交的 Form S-1/A 招股说明书（数据截至 2026-09-30）、英国《金融时报》（FT，2026-11-08）关于 34 亿美元交易的披露、Caterpillar Inc.（NYSE: CAT）/ OnePWR Solutions / Vero3 联合新闻稿（2026-03）、SpaceX Form S-1 招股书及 Q3 2026 Form 10-Q、美国联邦贸易委员会（FTC）2026-05 并购早结通知与 Solaris Energy Infrastructure（NYSE: SEI）披露、韩国斗山能源（Doosan Enerbility）2025-10 至 2026-10 官方公告、FTAI Aviation Ltd.（NASDAQ: FTAI）2026-07-22 供货公告与 Q3 2026 财报，以及 Alphabet Inc.（NASDAQ: GOOGL）与 Intersect Power 并购公告（Cleary Gottlieb 任法律顾问）。以上文件分别服务于 IPO 发行、上市公司披露及商业化背书，各披露方均具备凸显产能锁定与订单规模的商业动机。
- 实证与边界：量化层面，Anthropic 斥资 \$3.4B（\$2,000/kW）承接 1.7 GW 卡特彼勒机组，规模约等于 Caterpillar 2026 年 Q3 Power Generation 分部营收的 99%，但仅占 Anthropic 总承诺 \$895.4B 的 0.38%、未来 12 个月现金义务 \$69.8B 的 4.87% 与流动资金池 \$146.6B 的 2.32%；xAI/SpaceX 同步落地 \$2.8B 直接燃机承诺、逾 \$1.008B 收购 New APR Energy LLC（>1.0–1.1 GW）、12 台 380 MW 斗山 DGT6-300H S2（4.56 GW 单循环 / >6.8 GW 联合循环）与 1 GW FTAI Mod-1（约 40 台 × 25 MW）；Alphabet 则以 \$4.75B 现金加承债收购 Intersect Power。实证边界方面：（1）Anthropic 1.7 GW 订单中往复式内燃机（Cat G3520 / CG260）与工业燃气轮机（Solar Turbines Titan 130 / 250 / 350）的精确台数配比、最终州/郡选址及天然气支线供气协议尚未公开；（2）FTAI Aviation 合资公司 J&F Power Systems 的 \$1.465B 主供货协议及超 100 台订单在官方公告中隐去客户实名，xAI 1 GW 份额的批次交付排期与单台租买价格未在 SEC 10-Q 中单列；（3）380 MW 斗山 DGT6-300H S2 在 xAI 下单时尚无商运小时数，且 Oracle Project Jupiter 已出现 17 英里天然气管道审批延期至 2027-02 并引发不可抗力与银行贷款 BWIC 折价抛售。

> 口径与利益披露：本梳理严格基于 SEC 法定申报文件（Anthropic Form S-1/A、SpaceX Form S-1/10-Q）、FTC 审查通知、FT 商业披露及 Caterpillar、Doosan Enerbility、FTAI Aviation、Alphabet 官方公告；招股书及供应商新闻稿对在手订单与产能爬坡通常采取乐观口径，部分设备明细、交易对手实名及管道许可进度因商业保密未予披露。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_4fdab661_fig1.webp)
![触发稿配图](assets/auto_web_4fdab661_fig2.webp)
![触发稿配图](assets/auto_web_4fdab661_fig3.webp)
![触发稿配图](assets/auto_web_4fdab661_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

#### 1. Anthropic \$3.4B 槽位承接结构与 Form S-1/A 四层算力承诺

- 交易机制（单买排产槽位、零实体并购）：2026 年 9 月下旬签署（[FT 2026-11-08 披露](https://www.sec.gov/)），Anthropic, PBC 以 \$3.4B 绑定协议受让总部位于德州 San Antonio 的微电网及主电源开发商 OnePWR Solutions 原定采购的 1.7 GW Caterpillar Inc. 重型天然气发电设备订单及 EPC 安装工程权，折合单位 CapEx 约 \$2,000/kW。该批设备涵盖大缸径往复式燃气内燃机（Cat G3520 / CG260 系列）及圣地亚哥子公司 Solar Turbines 工业燃气轮机（Solar Titan 130 / 250 / 350）。OnePWR 早于 2024 年即向 Caterpillar 下单锁定 2026–2027 年交付槽位，规避了后续欧美燃机 2029–2030 年的排产拥堵；其联合创始人兼首席商务官 Antti Ekqvist 曾任 Caterpillar 全球海工经理及油气/电力业务开发主管，并主导设计了 Caterpillar 内部跨国大机组融资与槽位预留项目 Asset Financial Solutions (AFS)。2026 年 3 月，Caterpillar、OnePWR Solutions 与碳管理开发商 Vero3 曾联合发布 500 MW 初始站点合作，计划集成燃气主电源、前端工程设计（FEED）碳捕集、电池储能（BESS）与地质 CO2 封存。至 2026 年 Q3，因非投资级开发商项目融资收紧，OnePWR 无力承担数十亿美元尾款节点付款，原计划作为购电方（PPA）的 Anthropic 直接接手设备订单与 EPC 权，但未收购 OnePWR 公司实体，亦无 OnePWR 员工转入 Anthropic。
- Form S-1/A 财务底盘与 \$895.4B 承诺金字塔（[SEC 2026-11-02 申报](https://www.sec.gov/)）：截至 2026-09-30 的 9M 2026，Anthropic 营收达 \$33.2B（Q3 2026 单季 \$16.96B，依赖 >11,900 家年消费超 \$100,000 的企业客户），GAAP 净亏损 \$104.0B，总流动性 \$146.6B（含现金、现金等价物、有价证券及未提取信贷额度）。公司累计采购义务与租赁承诺达 \$895.4B，其中 \$69.8B 需在 2026-10 至 2027-09 的 12 个月内支付，另有 \$213.8B（23.9%）附带可执行的终止权或先决条件（取决于开发商能否完成项目融资、机房竣工及并网审批）：
  1. Tier 1 超大规模云厂最低承购（Take-or-Pay ≥ \$276.2B）：Google Cloud 至少 \$121.3B、Amazon Web Services (AWS) 至少 \$110.0B、Microsoft Azure 至少 \$44.9B。
  2. Tier 2 第三方 GPU 云与 SpaceXAI 租约：2026 年 5–10 月与 SpaceXAI（原 xAI，2026 年 6 月并入 SpaceX）签订最高 \$120.5B NVIDIA GPU 算力租约（全额交付后约 \$3.1B/月），另有 Nscale 与 Lambda 合同。
  3. Tier 3 Anthropic Direct（第三方机壳自租芯片）：与 Fluidstack 等开发商合作建设数据中心机壳并置入 Anthropic 自租芯片，包含 2026 年 5 年期约 \$125.2B 设备租赁安排，以及上限 \$4.7B 的开发商长交期电气/电力设备担保与成本补偿协议。
  4. Tier 4 直接上游电力设备槽位承接：\$3.4B / 1.7 GW 仅占 \$895.4B 总承诺的 0.38%（约 0.4%）、\$69.8B 一年现金义务的 4.87%（约 5%）与 \$146.6B 流动性池的 2.32%（约 2.3%）。
- 2026 年 11 月初资本市场压力背景：2026-11-03 美国中期选举后，11-05 Nasdaq Composite 下跌 5.5%、Nasdaq-100 下跌 6.4%（蒸发约 \$2.5 trillion 市值）、PHLX 半导体指数（SOX）大跌 12%。大型云厂（Amazon、Alphabet、Microsoft）仅跌 2% 至 4%，而高杠杆中间层 Neocloud 与机房开发商重挫：CoreWeave 跌 10%、Nebius 跌 15%，Applied Digital、Cipher Digital、IREN 跌幅均超 14%；UBS 测算约 30% 的 2028 年预期美国数据中心产能面临延期或暂停，Blackstone 警示部分数据中心债券档位可能被评为非投资级（垃圾级）。

#### 2. xAI / SpaceX（SpaceXAI）三级燃气轮机与航改机扩张

- 第一级：\$2.0B 移动燃机采购 + 逾 \$1.0B 收购 APR Energy + Solaris (SEI) 舰队：SpaceX Form S-1 披露 \$2.8B 直接燃机采购承诺，服务于孟菲斯 Boxtown 的 Colossus 1 与密西西比 Southaven 的 Colossus 2 集群，其中包含 2026 年 4 月下旬约 \$2.0B 移动式燃气轮机协议及 2026 年 3 月 \$805M–\$925M 固定燃机订单。在合作运营端，Solaris Oilfield Infrastructure 于 2024 年 9 月以 \$200M（\$60M 现金 + \$140M 股票）收购 Mobile Energy Rentals LLC (MER) 并更名为 Solaris Energy Infrastructure（NYSE: SEI），通过与 xAI 设立合资公司 Stateline Power, LLC 部署数十台 Solar Taurus 60 / SMT60（5.7 MW）、Solar Titan 130 / SMT130（16.5 MW）及 Solar Titan 250 / Titan 350（23–38 MW）车载燃机，支撑 SEI 签约舰队向 2029 年 3.2–3.5 GW 扩张。2026 年 5 月 FTC HSR 早结通知进一步确认，Elon Musk / SpaceXAI 收购位于佛州 Jacksonville 的 New APR Energy LLC（少数股东出售 5% 股权作价约 \$50.4M，对应隐含企业价值逾 \$1.008B），直接囊括逾 1.0–1.1 GW、以 30 余台 GE Vernova TM2500（LM2500+G4 航改机，单台约 30–35 MW）为核心的全球移动发电舰队。
- 第二级：斗山能源 12 台（12-Unit）× 380 MW DGT6-300H S2 重型 H 级燃机（4.56 GW）：韩国 Doosan Enerbility Co., Ltd. 分三批获得 xAI / SpaceXAI 订单——2025-10 首批 2 台、2025-12 追加 3 台含发电机（2025 年累计 5 台 / 1.90 GW，排期 2026–2028 年交付）、2026-03 单笔超级大单 7 台配发电机（2029 年 5 月起按每月 1 台燃机配发电机节奏顺次交付），合计 12 台 × 380 MW = 4,560 MW（4.56 GW）单循环出力（按 2 拖 1 联合循环配置可超 6.8 GW，每套超 1,140 MW）。2026-10-06 斗山在昌原（Changwon）总部举行首台发运仪式。xAI 承担首台套（FOAK）风险的核心动因在于 GE Vernova 7HA.03、Siemens Energy SGT6-9000HL 与 Mitsubishi Power M501JAC 北美槽位已排至 2029–2030 年，而斗山作为全球第 5 家掌握高温合金热端铸造与重型锻造的整机厂可在 2026–2028 年交付首批 5 台。
- 第三级：FTAI Aviation / J&F Power Systems 1 GW CFM56 航改燃机订单：FTAI Aviation Ltd.（NASDAQ: FTAI）依托全球最大的独立 CFM International CFM56 航空发动机池（持有逾 400 台套并在 Montreal、Miami、Rome 运营 MRO 工厂），于 2025 年 12 月末创立 FTAI Power，将退役 Boeing 737 / Airbus A320 喷气发动机（A320 Jet Engines）的 CFM56-5B / CFM56-7B 高压核心机拆除前端风扇、加装工业动力涡轮并耦合 60Hz 发电机，改造为 Mod-1 型 25 MW 航改燃气轮机发电机组（Aeroderivative Gas Turbine Generator）。FTAI 与杰瑞股份（Jereh Group，002353.SZ，具备北美 Siemens SGT-A35/RB211 与 Baker Hughes LM2500 成撬经验）组建合资公司 J&F Power Systems LLC，于 2026-07-22 签署 5 年主供货协议（MSA）及 \$1.465B 初始采购订单（约 60–75 台 / 1.5–1.8 GW，交付至 2027-11）。2026 年 10 月 Q3 财报显示，Mod-1 已完成 25.0 MW 峰值 / 23.1 MW 连续基荷多燃料测试，累计锁单超 100 台（>2.5 GW，2027–2028 年交付，月产能爬坡至 10–15 台），其中 xAI 的 1 GW 份额（约 40 台 Mod-1，隐含设备价值约 \$800M–\$975M）为其核心超大规模客户部署。

#### 3. Alphabet \$4.75B 整平台收购 Intersect Power（2025-12 至 2026-03）

- 两阶段架构：2024 年 12 月 Google、Intersect Power 与 TPG Rise Climate 启动“Power-First”共址园区分阶段合作（先建多吉瓦清洁发电与储能园区，再将 Google 数据中心园区共址接入同一高压并网点），由 Google 与 TPG 领投超 \$800M 少数股权，瞄准 2030 年前开发 \$20B 能源基建。2025-12-22 Alphabet Inc. 宣布以 \$4.75B 现金加承接项目债务整体收购（Acquisition）Intersect Power，并于 2026-03-10 正式交割（Cleary Gottlieb 任法律顾问）。
- 资产边界：Alphabet 完整吸收由创始人兼 CEO Sheldon Kimber 领衔的开发与并网工程团队及在建/待建多吉瓦共址能源与数据中心管线（核心资产为德州 ERCOT West 的 Haskell County 多吉瓦共址园区）；德州与加州部分已投运光伏/储能及独立开发资产被剥离为独立 yieldco，继续由 TPG Rise Climate、Climate Adaptive Infrastructure 与 Greenbelt Capital Partners 持有。

#### 4. 北美云厂与 AI 实验室电力并购及长单全览（2024–2026）

- Amazon / AWS：2024 年 3 月以 \$650M 收购 Talen Energy 旗下紧邻宾州 2.5 GW Susquehanna 核电站的 Cumulus Data Center Campus（规划最高 960 MW 表后核电直供，但 2024 年 11 月 FERC 因电网成本转嫁争议否决其 ISA 负荷从 300 MW 扩至 480 MW）；2024 年 10 月向 X-energy 战略投资逾 \$500M 并建立 5 GW SMR 合作（含华盛顿州 Energy Northwest 300 MW Cascade 项目及维吉尼亚 Dominion Energy 合作）。
- Microsoft：2024 年 9 月与 Constellation Energy 签署 20 年期（20-Year）\$1.6B PPA 重启三里岛 1 号机组（Crane Clean Energy Center），锁定 835 MW 专用核电基荷（目标 2028 年重启）；2024 年 5 月与 Brookfield Asset Management 达成 10.5 GW 全球可再生能源框架（2026–2030 年交付，对应 CapEx 逾 \$10B）；2025 年 1 月联合 Chevron、Engine No. 1 与 GE Vernova 推出 4 GW Power Foundries，基于 7 台 GE Vernova 7HA 燃机于 2027 年起向西德州 Permian 与美国东南部提供 BTM 供电。
- Alphabet 其他电源补充：2026 年末从 Crusoe 接手怀俄明州 \$17B 混合园区前期开发（集成电网供电、天然气发电与 Bloom Energy 燃料电池）；另签有 Kairos Power 500 MW 熔盐 SMR 主购电协议（首堆 2030 年投运、2035 年满额 500 MW）及内华达 Fervo Energy 115 MW 增强地热项目。
- Meta：2024–2026 年通过 Entergy Louisiana 监管备案建设逾 2.2 GW 专用 CCGT 联合循环燃气电厂，配套路易斯安那州 Richland Parish 逾 \$10B AI 园区；2024 年 12 月发布 1 GW 至 4 GW 核电 RFP（瞄准 2030 年代），并于 2024 年 8 月与 Sage Geosystems 签署 150 MW 地压地热 PPA。
- OpenAI / SoftBank / Oracle（Stargate 生态）：SB Energy（SoftBank）俄亥俄 PORTS-Pike 10 GW 园区由 OpenAI 承租 8 GW-IT（20 年期，获 NVIDIA \$150M 投资与 4.25 GW-IT 信用兜底），配套 9.2 GW 规划天然气燃机及 AEP \$4.2B–\$5.1B 的 765-kV 输电升级（2026-11-06 Elon Musk 指控软银存在燃机订单违约）。Oracle 与 Bloom Energy（NYSE: BE）签署最高 2.8 GW SOFC 固体氧化物燃料电池框架，其中新墨西哥州 Project Jupiter（Blue Owl / STACK Infrastructure 与 BorderPlex Digital 开发）规划部署最高 2.45 GW（1.2 GW 固约），但因 Energy Transfer 17 英里 Green Chile 天然气管道审批延至 2027 年 2 月，触发 Oracle 2026 年 9 月不可抗力通知及 ING 于 2026-11-19 挂牌 \$500M BWIC 贷款折价抛售。
- Crusoe & Neoclouds：2026 年 4 月 Crusoe 向 ProEnergy 订购 650 MW（13 台 × 50 MW PE6000 航改燃机，由 GE CF6-80C2 宽体客机核心机翻新），计划 2027 年交付德州 Abilene 的 Lancium / Stargate 园区；INNIO N.V.（Nasdaq: INIO，旗下 Jenbacher / Waukesha）积累 \$8.0B 在手订单，含联合 Aggreko 交付至 2031 年的单客户 1.72 GW 往复式燃气内燃机订单。

### 二、事实纠偏与跨文冲突

- FTAI Aviation 订单金额与客户范围错配（对照工作台本体边）：工作台本体边记录 FTAI Aviation Ltd. 向 xAI 供应 1 GW CFM56 航改燃机的金额为 \$1.46B。经一手公告核验，\$1.465B（2026-07-22）系 FTAI 与杰瑞股份合资公司 J&F Power Systems 签署的 5 年 MSA 首批 60–75 台（约 1.5–1.8 GW）打包采购订单，而 FTAI Q3 2026 财报显示的超 100 台（>2.5 GW）总在手订单在官方文本中均以“头部国际云服务商/超大规模算力方”匿名披露，其中归属于 xAI 的 1 GW（约 40 台 Mod-1）对应隐含设备价值约 \$800M–\$975M，且具体分批交付排期与单台租买细则未在 SEC 10-Q 单列。
- 斗山能源“零商运业绩”的型号边界区分：斗山初代自研 H 级燃机为 270 MW 级 DGT6-300H S1（单循环效率 >40%、联合循环 >60%），已于 2023 年 7 月在韩国西部发电（KOWEPO）金浦热电厂（Gimpo CHP）投入商运并在 2025 年初累计运行逾 15,000 小时；但 xAI 采购的 380 MW DGT6-300H S2 属于大幅放大的 H+ 级改型（单循环效率 >43%、联合循环 >63%、燃烧初温约 1,600°C、全新压气机与透平叶片气动设计），在 2025-10 至 2026-03 下单时，尽管韩国本土电厂（KOMIPO Boryeong New CCGT、KOSPO Andong Unit 2、Bundang、KOWEPO Yeosu）已订购该机型待 2026–2029 年投运，全球范围内 DGT6-300H S2 的实际商运小时数仍为 0。
- Anthropic Form S-1/A 表观亏损与承诺分母边界：9M 2026 GAAP 净亏损 \$104.0B 中约 \$94.3B（90.7%）源自可转债与优先股负债的公允价值重估非现金项，不可直接等同于经营现金消耗；\$895.4B 总承诺中有 \$213.8B（23.9%）附带可执行终止权或先决条件，而 \$3.4B 槽位承接仅占流动性池 \$146.6B 的 2.32%。
- SpaceX 合并 xAI 时间口径差异：工作台本体边将 SpaceX 合并吸收 xAI 标注为 2026-02 至今，而本组一手招股书文本记载合并完成节点为 2026 年 6 月（随后 SpaceXAI 于 5 月至 10 月与 Anthropic 签署最高 \$120.5B GPU 算力租约）。

### 横向对比

| 买方主体 | 核心路径与标的 | 装机规模与金额 | 核心交付窗口与部署模式 | 关键约束与工程/金融风险 |
| :--- | :--- | :--- | :--- | :--- |
| Anthropic | 受让 OnePWR 预留的 Caterpillar 燃机槽位与 EPC 权 | 1.7 GW / \$3.4B（\$2,000/kW） | 2026-09 承接既定槽位，表后主电源（未并购开发商实体） | 往复机/燃机精确配比、选址州郡及天然气支线协议未披露 |
| xAI / SpaceX | 分级自采：Solaris 移动舰队 + 收购 APR Energy + 斗山 S2 + FTAI Mod-1 | 约 1.1 GW APR（>\$1.0B）+ 4.56 GW 斗山（\$805M–\$925M+）+ 1 GW FTAI（约 \$800M–\$975M） | 移动燃机数周投运；斗山首批 2026–2028 年交付，7 台自 2029-05 月产；FTAI 2027–2028 年 | 380 MW DGT6-300H S2 下单时 0 商运小时数（FOAK 转子与高温验证风险） |
| Alphabet / Google | 整平台并购 Intersect Power + 怀俄明混合园区 + SMR/地热 PPA | \$4.75B 现金加承债收购（Intersect）+ \$17B 怀俄明园区 + 500 MW Kairos SMR | 2026-03-10 交割，德州 Haskell County 共址园区；SMR 2030–2035 年 | 重资本自持开发团队与并网排队周期管理，剥离成熟资产至 yieldco |
| Microsoft | 核电重启（TMI-1）+ Brookfield 绿电 + Chevron/GE 7HA 联合体 | 835 MW 核电（\$1.6B PPA）+ 10.5 GW 绿电 + 4 GW Power Foundries | 7 台 GE 7HA 2027 年交付；TMI-1 目标 2028 年重启 | 核电机组重启审批及 2026–2030 年跨区输配电协调 |
| Amazon / AWS | 收购 Talen Cumulus 园区 + X-energy SMR 投资合作 | 最高 960 MW BTM 核电（\$650M）+ 5 GW SMR 框架（\$500M+） | 既有机组 co-located 接入，SMR 面向 2030 年代 | FERC 于 2024-11 否决 300 MW 扩至 480 MW ISA，表后核电电网成本分摊受阻 |
| Meta | Entergy Louisiana 专用 CCGT + 核电 RFP + 地热 PPA | >2.2 GW 专用 CCGT + 1–4 GW 核电 RFP + 150 MW 地热 | 配合路易斯安那 Richland Parish >\$10B 园区分期投运 | 受监管公用事业电厂批复节奏与大型火电环评约束 |
| OpenAI / Oracle / SoftBank | SB Energy 俄亥俄 10 GW 园区 + Oracle × Bloom Energy SOFC | 8 GW-IT 租约配 9.2 GW 规划燃机；Project Jupiter 2.45 GW（1.2 GW 固约）SOFC | 2027–2030 年分阶段并网/离网交付 | Green Chile 17 英里供气管道延至 2027-02 触发不可抗力与 \$500M BWIC 折价抛售 |
| Crusoe | 采购 ProEnergy 航空发动机翻新燃机（PE6000） | 650 MW（13 台 × 50 MW GE CF6-80C2 核心） | 2027 年交付德州 Abilene Lancium / Stargate 园区 | Neocloud 高杠杆资产负债表对信贷利差收缩敏感 |

### 观点

- ==观点==：本工作台推断，AI 实验室直接向下游设备商锁定乃至抢购上游燃气机组排产槽位，本质上是利用自身强流动性资产负债表替代高杠杆开发商承担尾款信用风险，从而把 2029–2030 年的外部供应链排期重新拉回 2026–2028 年交付窗口。当 \$213.8B 的第三方机房承诺因开发商融资受阻而带有高度不确定性、且高杠杆 Neocloud 在 2026 年 11 月市场冲击中融资成本骤升时，Anthropic 以流动性池的 2.32%（\$3.4B）买断 1.7 GW 卡特彼勒既定槽位、xAI 容忍 380 MW 斗山 S2 零商运小时数并采用航空发动机改燃机、Alphabet 全资收编 Intersect Power 并网团队，分别对应“槽位信用替代”“容忍 FOAK 换交付时间”与“重资产团队内化”三种分工选择，但三条路径的最终瓶颈已从设备制造转向天然气支线管道审批（如 Project Jupiter 案例）与跨区电网成本分摊监管（如 AWS Talen 案）。

---

## 原文摘录与一手信源存证

> 虽然A家不做人，把Tony老师的号都封了，但是不妨碍Tony老师继续拿A家的新闻来水文章，混个脸熟，大家走过路过别错过，一键三连点起来，最好能够多投币打赏，多多益善。好，废话少说，且听正传。
> — 原文摘录，文字段落 1；证据 `digest-material-4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6-excerpt-1@1`

> 一句话结论： 在 IPO 前夕、 AI 板块因中期选举急跌的时刻， Anthropic 没有缩手，反而第一次绕过所有中间商，直接承接了卡特彼勒的发电设备订单。原因只有一个 —— 在今天的美国，钱、芯片、算力合同都能买到， 唯独能按时送到的电买不到 。
> — 原文摘录，文字段落 2；证据 `digest-material-4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6-excerpt-2@1`

一手材料：

- Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Slot Takeover & Form S-1/A Disclosures, xAI Three-Tier Gas Turbine Blitz (Doosan 12×380MW + FTAI 1GW + APR Energy) & Alphabet \$4.75B Intersect Power Buyout Dossier · Anthropic S-1/A · FT & Caterpillar 披露 / Doosan Enerbility / FTAI Aviation / Alphabet · [原站](https://www.sec.gov/) · [主体档案：Anthropic](../entities/companies/Anthropic.md) / [主体档案：Caterpillar](../entities/companies/Caterpillar.md) / [主体档案：Doosan Enerbility](../entities/companies/Doosan%20Enerbility.md) · [本地原件](../../../raw/bb0c3b133b4503b907e10eaff39b7d2a87ec26721a84f19ac96a05b54cf2e37e)
  材料版本 `digest-material-bb0c3b133b4503b907e10eaff39b7d2a87ec26721a84f19ac96a05b54cf2e37e@1`；获取方式 `web_search_grounded_dossier`。
  > Compiled: 2026-11-10 Target Article ID: 4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6 Title: 《Anthropic 为什么要亲自下场买发电机？》 Primary Sources Verified: 1. Anthropic, PBC Form S-1 & Amendment No. — 原文提取
  > ### 1.2 Anthropic, PBC Form S-1/A Financial & Compute Commitment Breakdown (Filed November 2, 2026) - \*\*9M 2026 Operating Results (Nine Months Ended September 30, 2026)\*\*:   - \*\*9M 2026 Revenue\*\*: \*\*\$33.2 billion\*\* (with Q3 2026 revenue reaching \*\*\$16.96 billion\*\*, supported by \>11,900 enterprise customers spending \>\$100,000 annually). — 原文提取

归属与范围：完成《Anthropic 为什么要亲自下场买发电机？》的一手溯源（/r）与北美 AI 算力巨头电力收购及大额燃机/电源订单全景梳理（/w）：（1）核实 Anthropic 2026-11-02 Form S-1/A 财务与 8,954 亿美元算力承诺结构，以及 2026 年 9 月下旬以 34 亿美元（\$2,000/kW）承接德州 OnePWR Solutions 两年前锁定的 1.7 GW 卡特彼勒排产槽位与安装工程；（2）完整还原 xAI 三笔燃机动作（SpaceX S-1 披露的 20 亿美元移动燃机直采 + FTC 披露的超 10 亿美元收购 APR Energy 1.1GW TM2500 车队 + Solaris 合资；韩国斗山 2+3+7=12 台 380MW DGT6-300H S2 重型燃机共 4.56 GW 订单并严格区分 270MW S1 金浦 1.5 万小时业绩与 380MW S2 零商运业绩；FTAI Power 联合杰瑞将波音/空客退役 CFM56 航空发动机改制为 25MW Mod-1 航改燃机并获 1GW 大单）；（3）还原 Alphabet 47.5 亿美元现金+承债收购 Intersect Power（2025.12 签约、2026.03 交割）的资产剥离结构，并构建北美九大算力方电力并购与设备订单对比矩阵。

来源缺口：

- `not_disclosed`：Anthropic 以 34 亿美元从 OnePWR Solutions 承接的 1.7 GW 卡特彼勒（Caterpillar）发电设备订单中，具体燃气往复式内燃机（Cat G3520/CG260）与工业燃气轮机（Solar Turbines Titan 130/250/350）的精确台数配比、最终落地的州/郡选址坐标以及配套天然气支线管道供气协议尚未在 Form S-1/A 或 FT 报道中公开披露。
- `not_disclosed`：FTAI Aviation 旗下合资公司 J&F Power Systems 签署的 14.65 亿美元 Mod-1（25MW CFM56 航改燃机）主供货协议及超 100 台在手订单中，官方公告以“头部国际云服务商/超大规模算力方”隐去客户实名；xAI 1GW（约 40 台）份额的具体批次交付排期与单台全包租赁/买断价格细则未在 SEC 10-Q 中单列披露。

[返回赛道总览](../赛道总览.md#digest-4fdab661dd1758f4) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
