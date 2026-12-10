---
title: "Ohio approves two large power plants exclusively for data centers"
type: blog_digest
sector: "分布式计算"
source: "Signal Cleveland"
published_at: "2026-11-19"
raw_sha256: "117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb"
material_version: "digest-material-117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb@1"
origin_url: "https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/"
trigger_source: "Signal Cleveland"
trigger_url: "https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "供电、燃机与并网基建"
topic_confidence: 0.961
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "Ashville Energy Center 表后离网燃气电站", "entity": "PowerConneX / EdgeConneX", "mechanism": "在 110 英亩场地部署与公共电网完全物理隔离的表后天然气发电设施，直接向同址 2 栋 EdgeConneX 数据中心供电，规避 PJM 并网拥堵。", "metric_or_tradeoff": "最高装机 800 MW，OPSB 附加 41 项条件；需履行社区财务承诺且受地方公投及 Ohio EPA 二次许可约束。", "source_url": "https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/"}, {"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "Fairfield Energy Center 表后燃气+储能微网", "entity": "Advanced Power / Vantage Data Centers", "mechanism": "在 Millersport 122 英亩场地建设与电网隔离的天然气电站并搭配大容量电池储能，专供相邻 Vantage Data Centers 4 栋建筑园区。", "metric_or_tradeoff": "1,350 MW 燃气发电配套 1,040 MW 储能，OPSB 附加 36 项条件；仍待 Ohio EPA 空气与排水许可。", "source_url": "https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/"}]
---

<a id="digest-117cc9eeb8beb1c5"></a>
# Ohio approves two large power plants exclusively for data centers

2026-11-19 · Signal Cleveland · 有来源缺口

[本地原件归档](../../../raw/117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb) · 固定材料版本 `digest-material-117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb@1` · [一手原站](https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==俄亥俄州表后数据中心专属燃气供电审批（核心定义）==：2026 年 11 月 19 日，俄亥俄州电力选址委员会（Ohio Power Siting Board，简称 OPSB）正式批复两座完全脱离公共电网、采用表后（Behind-the-Meter）离网直连架构的天然气发电项目，分别为 PowerConneX 申报的 800 MW Ashville Energy Center（案号 26-196-EL-BGN）与 Fairfield Energy Center, LLC（由 Advanced Power 开发）申报的 1,350 MW 燃气发电配套 1,040 MW 电池储能项目（案号 26-160-EL-BGN），专用于向相邻超大规模数据中心园区供电，规避 PJM 跨州电网并网排队与公共电价传导压力。
- 背景与归属：核心信息源为俄亥俄州非营利本地新闻机构 Signal Cleveland 记者 Jake Zuckerman 于 2026 年 11 月 20 日发布的报道（整合了 Millersport 听证会现场采访与选区公投记录），并经本工作台核查对齐 OPSB 于 2026 年 11 月 19 日发布的官方裁决公告及 EdgeConneX 项目公示文件。场景与利益披露方面，地方政府、经济发展机构及工会建筑工人支持项目落地以获取税收与施工就业增量，开发方 EdgeConneX（母公司 EQT Infrastructure）、PowerConneX、Advanced Power（母公司 ArcLight Capital Partners）与 Vantage Data Centers 依托州级财税豁免推动重资产扩张；周边居民反对集中于排放、噪音及社区协商透明度，且报道发布时 EdgeConneX 与 Vantage 均未回应置评。
- 核心实证与边界：OPSB 此次批准合计 2,150 MW 专属燃气装机及 1,040 MW 储能容量，分别附加 41 项（Ashville）与 36 项（Fairfield）建设和运营约束条件。实证边界在于：OPSB 法定管辖权仅覆盖发电设施选址，对相邻数据中心本体无审批权限；此外，获批 OPSB 选址证书后，两座电站仍需取得俄亥俄州环保局（Ohio EPA）针对排水、空气排放及备用柴油发电机的专项环境许可，且 Ashville 社区逾 80% 选民公投推翻村庄开发协议后的法律与建设协调摩擦尚未完全消除。

### 一、两大表后燃气供电项目拆解与审批条件

![机制横向对比：Ashville Energy Center vs Fairfield Energy Center](assets/auto_117cc9ee_matrix.svg)

俄亥俄州中部数据中心建设浪潮持续推高涵盖 13 个州的 PJM 区域电网负荷与电价预期，开发商普遍转向建设与公共电网物理隔离的「表后」专用燃气电站。本工作台核查 OPSB 官方公告与申报记录，两项于 2026 年 11 月 19 日获批项目的核心参数对比如下：

| 维度 | Ashville Energy Center | Fairfield Energy Center |
| --- | --- | --- |
| OPSB 案号 | 26-196-EL-BGN | 26-160-EL-BGN | |
| 申报/开发主体 | PowerConneX, Inc.（EdgeConneX 关联电力实体） | Fairfield Energy Center, LLC（由 Advanced Power 开发） |
| 供电目标园区 | EdgeConneX 位于 Ashville 的 2 栋数据中心建筑 | Vantage Data Centers 位于 Millersport 约 21 亿美元园区的 4 栋数据中心 |
| 厂址与占地 | 皮卡韦县 Ashville 村（SR 752 沿线），约 110 英亩 | 费尔菲尔德县 Millersport 村（SR 37 与 SR 204 交汇处），122 英亩 |
| 装机与储能规模 | 最高 800 MW 天然气发电 | 1,350 MW 天然气发电 + 1,040 MW 电池储能系统 |
| 审批约束条件 | 41 项建设运营条件（含履行对 Ashville 社区的财务承诺） | 36 项建设运营条件 |
| 预计商业投运 | 最早 2027 年第 2 季度（2026 年 Q3 启动场地准备） | 配合 Vantage 园区 2026 年起分期推进（具体机组投运节点未披露） |

### 二、商业驱动力、财税激励与未覆盖主体脉络

1. 税制与补贴杠杆：俄亥俄州全美数据中心存量与在建规模居前五之列，开发商集聚受该州优惠税法直接驱动。近期州级立法大幅削减了新建发电厂的房产税，同时州法允许对数据中心及配套专用天然气电厂的资本支出免征销售税，单项目全生命周期减免额可达数千万至数亿美元。本工作台核查俄亥俄州发展署 2025 年 10 月披露记录显示，Vantage Data Centers 在 Millersport 的 21 亿美元固定资产投资项目已获俄亥俄州税收抵免局（TCA）批准为期 10 年、比例为 50% 的数据中心税收减免，对应承诺创造 37 个全职岗位及 370 万美元年薪资。
2. 产业链主体与背景对齐：Ashville 项目申报方 ==PowerConneX== 总部位于弗吉尼亚州赫恩登，是全球超大规模及边缘数据中心运营商 ==EdgeConneX== 设立的专属表后电力开发关联企业；EdgeConneX 成立于 2009 年并在 2020 年被 ==EQT Infrastructure== 收购，截至 2026 年在俄亥俄州 New Albany 与 Ashville 同步推进多个离网燃气供电园区。Fairfield 项目开发商 ==Advanced Power== 总部位于波士顿，成立于 2000 年，专注北美与欧洲基荷电力及储能资产开发（在研及运营规模超 14 GW，2025 年 7 月被 ==ArcLight Capital Partners== 收购），曾于俄亥俄州开发 Carroll County Energy 等大型燃气机组。该电站服务对象 ==Vantage Data Centers== 总部位于丹佛，由 Silver Lake 于 2010 年创立、DigitalBridge 领投，截至 2026 年在全球 5 大洲运营及开发 40 余座超大规模园区（规划电力容量达 9 GW）。
3. 本工作台核查与入库中枢定位对齐：待入库分诊摘要中出现的「Vanta」系对「Vantage Data Centers」进行实体识别时的字符截断误匹配，原文及 OPSB 裁决均无信息安全公司 Vanta 的参与；同时，分诊关联的「Anthropic 116 亿美元算力承诺」未决问题与本文同属大规模算力电力瓶颈议题，但截至当前公开监管文件与新闻报道均未披露 Ashville 或 Millersport 两座园区的最终云厂商或模型租户名称。

### 三、社区抵制、排放约束与跨源核查纠偏

1. 基层公投反弹与制度摩擦：尽管地方政商官员与工会支持项目，但当地民意抵制强烈。在 2026 年 11 月中期选举中，俄亥俄州选票上的 18 项地方数据中心暂停令或排除性公投全部以压倒性优势通过。在 Ashville，居民发起公投以超过 80%（约 81%–82%）的赞成票废除了村议会与 EdgeConneX 签署的紧急开发协议；然而现场施工仍在继续，EdgeConneX 在监管备案文件中主张该公投对燃气电站及数据中心均未产生任何实质影响。
2. 碳排放与环保许可后续关口：《Nature Sustainability》近期研究指出，俄亥俄州数据中心每年产生约 290 万公吨二氧化碳排放，规模居全美第三。本工作台核查 Ohio EPA 公开听证记录，Fairfield Energy Center 草案空气许可中列示的潜在年温室气体排放量达 723.28 万吨、其他污染物逾 2,000 吨，因开发商拆分为约 40 台燃气轮机与柴油机组申报而触发环保组织关于是否绕开最佳可行控制技术（BAT）的争议。OPSB 批复本身无法替代 Ohio EPA 的水排放、空气质量及备用柴油机组许可。
3. 本工作台核查（跨源数据口径校验）：Signal Cleveland 报道提及 Fairfield Energy Center 占地约 120 英亩，而 OPSB 2026 年 11 月 19 日官方裁决公告精确记载为 122 英亩（早期 7 月听证会公告曾写作 100 英亩、1,300 MW 发电配 1,000 MW 储能），最终生效产能以 OPSB 正式批复的 1,350 MW 燃气发电及 1,040 MW 电池储能为准。

### 核心观点

- ==观点==：本工作台推断，俄亥俄州批复 2,150 MW 表后离网燃气项目表明，在区域输电网排队与居民电价敏感度双高约束下，超大规模数据中心开发商正将电力基础设施建设从「电网扩容等待」转向「园区自建燃气+储能微网」；但社区公投否决与州级环保/选址审批权分离所引发的政治和二次许可摩擦，正成为美国中西部算力基建交付周期的新变量。

---

## 原文摘录与一手信源存证

> Ohio approves two large power plants exclusively for data centers  一手发布主体：Signal
> — 原文摘录，文字段落 1；证据 `digest-material-117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb-excerpt-1@1`

> 2026-11-19, the Ohio Power Siting Board (OPSB) approved two behind-the-meter natural gas plants not connected to the public grid: PowerConneX (EdgeConneX affiliate) 800 MW Ashville Energy Center (Case 26-196-EL-BGN, 41
> — 原文摘录，文字段落 2；证据 `digest-material-117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb-excerpt-2@1`

> Energy Center (Case 26-196-EL-BGN, 41 conditions) and Advanced Power 1,350 M…  【分诊与中枢定位】 【分布式计算】Signal Cleveland：涉及 Vanta, Vantage Data Centers；含指标 800 MW, 350 MW, 040 MW；关联未决问题「Anthropic 11.6bn
> — 原文摘录，文字段落 3；证据 `digest-material-117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb-excerpt-3@1`

一手材料：

- Ohio approves two large power plants exclusively for data centers · Signal Cleveland · [原站](https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/) · [主体档案：Signal Cleveland](../entities/labs/Signal%20Cleveland.md) · [本地原件](../../../raw/117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb)
  材料版本 `digest-material-117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb@1`；获取方式 `tg_approved_source_update`。
  > Ohio approves two large power plants exclusively for data centers  一手发布主体：Signal — 原文提取
  > 2026-11-19, the Ohio Power Siting Board (OPSB) approved two behind-the-meter natural gas plants not connected to the public grid: PowerConneX (EdgeConneX affiliate) 800 MW Ashville Energy Center (Case 26-196-EL-BGN, 41 — 原文提取
- PowerConneX Ashville Energy Center Project Information · EdgeConneX · [原站](https://www.edgeconnex.com/ashville-oh-energy-center/) · [主体档案：EdgeConneX](../entities/companies/EdgeConneX.md) · [本地原件](../../../raw/1255e086921954505d48c258936baa77807b99a676d1281c8224928cb6ce6667)
  材料版本 `digest-material-1255e086921954505d48c258936baa77807b99a676d1281c8224928cb6ce6667@1`；获取方式 `http_full_text`。
  > We are leading the way toward sustainable growth, specializing in building bespoke, hyperscale data centers for the world. — 原文提取
  > The facility will be sited on approximately 110 acres and have a maximum total generating capacity of up to ~800 Megawatt. — 原文提取

归属与范围：已完成一手信源核查与上游监管文件穿透：核验了 Signal Cleveland 记者 Jake Zuckerman 于 2026-11-20 发布的实地采写报道，以及俄亥俄州电力选址委员会（OPSB）2026-11-19 官方授权公告（Case No. 26-196-EL-BGN 与 Case No. 26-160-EL-BGN）、EdgeConneX Ashville 项目公示、俄亥俄州发展署税收抵免公告与相关主体工商背景。同时核查确认入库分诊中匹配的 Vanta 为 Vantage Data Centers 字符截断误匹配，未纳入关系图谱。

来源缺口：

- `not_disclosed`：PowerConneX（Case No. 26-196-EL-BGN）与 Fairfield Energy Center（Case No. 26-160-EL-BGN）在 OPSB 官方公告及公开报道中均未披露 Ashville 与 Millersport 数据中心园区的最终云厂商或 AI 模型租户身份；EdgeConneX 项目页亦未列明 Ashville 电站所采用的具体燃气轮机或往复式发动机型号。 [线索](https://www.edgeconnex.com/ashville-oh-energy-center/)
- `pending_verification`：两座表后燃气电站虽已获得 OPSB 选址建设证书，但仍需完成俄亥俄州环保局（Ohio EPA）的空气质量、排水及备用柴油发电机环境许可审批；同时 Ashville 选民公投废除村级开发协议对后续地方合规及工程交付节奏的实际法律影响仍待进一步观测。 [线索](https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/)
- `unavailable`：一手获取失败：Case No. 26-196-EL-BGN: PowerConneX Ashville Energy Center Docket & OPSB Nov 19, 2026 Authorization (ValueError) [线索](https://dis.puc.state.oh.us/CaseRecord.aspx?CaseNo=26-196)
- `unverified_claim`：实体关系入库跳过 (PowerConneX --affiliated\_with--\> EdgeConneX)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-117cc9eeb8beb1c5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
