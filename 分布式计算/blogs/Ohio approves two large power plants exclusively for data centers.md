---
title: "俄亥俄州批复 2,150 MW 数据中心表后离网燃气电站拆解：财税杠杆、公投反弹与 EPA 二次许可卡点"
type: blog_digest
sector: "分布式计算"
source: "Signal Cleveland"
published_at: "2026-11-19"
raw_sha256: "117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb"
material_version: "digest-material-117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb@1"
origin_url: "https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/"
trigger_source: "Signal Cleveland"
trigger_url: "https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/"
trigger_title: "Ohio approves two large power plants exclusively for data centers"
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
# 俄亥俄州批复 2,150 MW 数据中心表后离网燃气电站拆解：财税杠杆、公投反弹与 EPA 二次许可卡点

2026-11-19 · Signal Cleveland · 有来源缺口

[本地原件归档](../../../raw/117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb) · 固定材料版本 `digest-material-117cc9eeb8beb1c57f9ee43ab0b15e7b194d15016cdfa3cea69258276906a7eb@1` · [一手原站](https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/)

## 观点

- 观点：俄亥俄州电力选址委员会（OPSB）2026-11-19 批复两座合计 2,150 MW 燃气装机 + 1,040 MW 储能的表后离网（Behind-the-Meter）电站，标志着超大规模数据中心正以「园区自建燃气微网」绕开 PJM 跨州并网排队；但州内 18 项地方数据中心公投全数反对通过与 Ohio EPA 空气排放争议表明，社区政治与二次环保许可正成为算力交付新瓶颈。
- 定义：OPSB 批准脱离公共电网、直连相邻数据中心园区的两座专属天然气电厂——PowerConneX 的 800 MW Ashville Energy Center（案号 26-196-EL-BGN）与 Advanced Power 的 1,350 MW 燃气配 1,040 MW 储能 Fairfield Energy Center（案号 26-160-EL-BGN）。
- 背景与归属：综合俄亥俄州非营利媒体 Signal Cleveland（2026-11-20）、OPSB 官方裁决公告（2026-11-19）、俄亥俄州发展署税收抵免披露与 Ohio EPA 听证记录交叉核查；EdgeConneX 与 Vantage 未回应置评。

## 两座表后电站参数、财税杠杆与产业链主体

| 评估维度 | Ashville Energy Center | Fairfield Energy Center |
| --- | --- | --- |
| OPSB 案号与主体 | 26-196-EL-BGN · PowerConneX（EdgeConneX 关联） | 26-160-EL-BGN · Advanced Power（ArcLight 旗下） |
| 目标数据中心园区 | EdgeConneX（EQT 旗下）Ashville 2 栋建筑 | Vantage Data Centers Millersport \$2.1B 园区 4 栋建筑 |
| 占地与装机规模 | 皮卡韦县约 110 英亩；最高 800 MW 天然气发电 | 费尔菲尔德县 122 英亩；1,350 MW 燃气 + 1,040 MW 储能 |
| 审批条件与投运 | 41 项约束（含社区财务承诺）；预计最早 2027Q2 投运 | 36 项约束；配合 2026 年起园区推进，机组投运未披露 |

州级财税激励是中西部算力集聚的直接推手：俄亥俄州削减新建电厂房产税并对数据中心及配套燃气电厂资本开支免征销售税（单项目全周期减免数千万至数亿美元）。2025-10 俄亥俄州税收抵免局（TCA）已批复 Vantage Millersport \$2.1B 园区 10 年期 50% 税收减免（对应 37 个全职岗位、\$3.7M 年薪资）。产业链归属上，EdgeConneX 2020 年由 EQT Infrastructure 收购，Advanced Power（超 14 GW 管线）2025-07 由 ArcLight 收购，Vantage（规划 9 GW）由 DigitalBridge 领投；本工作台核查并纠偏分诊记录中的「Vanta」系「Vantage Data Centers」截断误匹配，且两园区最终云或模型租户尚未披露。

## 社区公投否决与 Ohio EPA 排放卡点

- 基层公投全面反弹：2026 年 11 月中期选举中，俄亥俄州选票上全部 18 项地方数据中心暂停令或排除性公投均以压倒性优势通过；Ashville 逾 80%（约 81%–82%）选民公投废除村议会与 EdgeConneX 的开发协议，但现场施工未停，EdgeConneX 主张公投对电站与数据中心无实质效力。
- 排放与二次环保许可：《Nature Sustainability》测算俄亥俄州数据中心年排 CO2 约 290 万公吨居全美第三；Ohio EPA 听证显示 Fairfield 草案空气许可潜在年温室气体排放高达 723.28 万吨、其他污染物逾 2,000 吨，拆分为约 40 台机组引发绕开最佳可行控制技术（BAT）争议。OPSB 选址证书不涵盖数据中心本体，亦不能替代 Ohio EPA 水、气与备用柴油机组许可。

## 交叉核查与口径边界

本工作台核查对齐跨源占地与装机口径：Signal Cleveland 写作 Fairfield 约 120 英亩，早期 7 月听证写作 100 英亩与 1,300 MW/1,000 MW，最终以 OPSB 11-19 裁决 122 英亩及 1,350 MW 燃气 + 1,040 MW 储能为准；两园区最终租户及确切上网/投运排期均未披露。本工作台推断，州级选址与地方民意、EPA 许可的制度割裂正成为美国中西部算力基建交付周期的新变量。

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
- `pending_verification`：实体关系入库跳过 (PowerConneX --affiliated\_with--\> EdgeConneX)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-117cc9eeb8beb1c5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
