---
title: "Intersect 预订 Heron Power 1.5 GW 固态变压器拆解：Alphabet 穿透变电制造上游与 2028 年交付窗口"
type: blog_digest
sector: "分布式计算"
source: "Heron Power · Intersect Power"
published_at: "2026-11-12"
raw_sha256: "524903d36f995ee40dada201d7c70905eea69e7599fe2b04a23d8ca35c9d172c"
material_version: "digest-material-524903d36f995ee40dada201d7c70905eea69e7599fe2b04a23d8ca35c9d172c@1"
origin_url: "https://www.heronpower.com/news/intersect-reserves-1-5-gw-of-heron-link-manufacturing-capacity-for-solar"
trigger_source: "Intersect Power"
trigger_url: "https://www.heronpower.com/news/intersect-reserves-1-5-gw-of-heron-link-manufacturing-capacity-for-solar"
trigger_title: "Intersect Reserves 1.5 GW of Heron Link Manufacturing Capacity for Solar"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "供电、燃机与并网基建"
topic_confidence: 0.9081
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "power_grid_generation", "pattern_id": "nuclear_solar_storage", "system": "Heron Link 固态中压转换平台 (5 MW / 5.5 MVA)", "entity": "Heron Power Electronics", "mechanism": "采用高频碳化硅（SiC）固态开关拓扑将 700-1500 V DC 直转为 34.5 kV 中压交流，合并低压逆变与 60 Hz 油浸升压变，省去绝缘油箱并由 Heron Factory One 工厂预制交付", "metric_or_tradeoff": "DC-to-MV 转换效率 98.6%，绕开传统油浸变压器 18-36 个月交期墙；2027 年末方量产，无法解渴 2026-2027 缺电", "source_url": "https://www.heronpower.com/news/intersect-reserves-1-5-gw-of-heron-link-manufacturing-capacity-for-solar"}]
---

<a id="digest-524903d36f995ee4"></a>
# Intersect 预订 Heron Power 1.5 GW 固态变压器拆解：Alphabet 穿透变电制造上游与 2028 年交付窗口

2026-11-12 · Heron Power · Intersect Power · 有来源缺口

[本地原件归档](../../../raw/524903d36f995ee40dada201d7c70905eea69e7599fe2b04a23d8ca35c9d172c) · 固定材料版本 `digest-material-524903d36f995ee40dada201d7c70905eea69e7599fe2b04a23d8ca35c9d172c@1` · [一手原站](https://www.heronpower.com/news/intersect-reserves-1-5-gw-of-heron-link-manufacturing-capacity-for-solar)

## 观点
- 观点：==Alphabet旗下Intersect向Heron Power预订1.5 GW固态变压器产能==，以2028年交付的5 MW高频碳化硅中压平台绕开传统油浸变压器2至4年交期，但无解2026至2027年即时缺电。
- 定义：固态中压变电平台（Heron Link）依托高频碳化硅（SiC）电力电子（Power Electronics，指用功率半导体替代笨重工频铁芯完成电压变换与电能调度的技术体系），将700–1,500 V直流直接升压转为34.5 kV中压交流。
- 背景与归属：本公告由Heron Power Electronics与Intersect（原Intersect Power）于2026年11月12日联合发布；前者于2026年2月完成\$140M B轮融资，具备在首座量产工厂爬坡前锁定灯塔客户背书的强烈商业动机。

## 旧范式痛点与工程基线对照
北美大型人工智能数据中心（AIDC）与同址光伏储能园区正遭遇变电侧硬梗阻。在传统（Legacy，指沿用数十年的60 Hz工频无源铁芯铜绕组技术路线）并网架构中，光伏或储能输出的直流电必须先经低压逆变器转交流，再接入重型油浸式升压变压器升至34.5 kV中压电网。由于取向硅钢片（GOES）与熟练手工绕线产能全球紧缺，大型油浸式变压器的北美交付周期已拉长至18至36个月以上（即2至4年），叠加高昂的重型混凝土基座土建、绝缘油泄漏防火集油池以及僵化的无源调节特性，成为算力园区落地的首要时间瓶颈。

由前特斯拉动力总成与能源工程高级副总裁德鲁·巴格利诺（Drew Baglino，在特斯拉任职18年后创立Heron Power）打造的Heron Link，直接用高频SiC功率半导体将低压逆变器与中压升压变合二为一，封装为单台额定功率（Rating，指设备在连续运行下的铭牌功率与视在功率标准）5 MW（5.5 MVA）的工厂预制模块化单品。高频开关大幅缩减了磁芯体积与铜材耗量，彻底取消绝缘油箱与防爆土建，并将直流至34.5 kV中压交流转换效率推高至98.6%，同时赋予电网软件可编程的毫秒级响应能力。代价转换则落在高压半导体制造与长期可靠性上：34.5 kV中压级SiC器件的野外长周期抗浪涌与热循环表现仍需实网验证，且首座工厂要到2027年末才启动量产。

传统变电困局与Alphabet上游锁单逻辑构成两条工程与商业因果链：
- 传统60 Hz油浸式升压变受制于GOES硅钢片与手工绕线紧缺 → 北美并网交期拉长至18–36+个月 → ==Intersect经18个月联合开发后向Heron Power预订（Reserves）1.5 GW固态变电产能==
- 高频SiC将逆变与34.5 kV升压整合为5 MW单品并在加州摩根希尔（Morgan Hill）一号工厂（Heron Factory One）自动化量产 → 省去油箱土建并实现98.6%转换效率 → ==1.5 GW对应约300台机组、2028年起交付，占远期40 GW年产能的3.75%==

## 产能爬坡、资本脉络与算力巨头电力卡位对照
此次商业预订是双方长达18个月联合工程开发的落地成果，Intersect在研发早期即担任Heron Power的灯塔客户。1.5 GW（1,500 MW）预订量折合约300台5 MW Heron Link单元，全部由位于加州Morgan Hill、占地286,000平方英尺的自动化基地Heron Factory One生产。该工厂目标于2027年末启动初步量产，2028年起向Intersect的光伏与数据中心同址项目交付，远期年产能规划为40 GW（约10,000台/年）。为支撑建厂与产线落地，Heron Power已于2025年5月完成\$38M A轮融资，并于2026年2月完成由a16z American Dynamism基金与Breakthrough Energy Ventures联合领投的\$140M B轮融资。

| 工程与战略维度 | Heron Link（固态中压平台） | 传统油浸式升压方案与算力巨头卡位对照 |
| --- | --- | --- |
| 转换架构与效率 | 单台5 MW（5.5 MVA），700–1,500 V DC直转34.5 kV MV，效率98.6% | 省去60 Hz工频油变、绝缘油箱与防爆土建，支持软件定义并网响应 |
| 产能与交付窗口 | 加州Morgan Hill 286,000 sq ft工厂，2027年末量产、2028年交付（远期40 GW/年） | 无法缓解2026–2027年即时算力缺电，且34.5 kV高压SiC野外长周期可靠性待验 |
| 巨头电力锁单分化 | Alphabet \$4.75B收购Intersect后再锁1.5 GW固态变电产能 | 对比xAI现货买断燃机、Anthropic \$3.4B锁卡特彼勒槽位，Alphabet穿透至SiC电力电子制造层 |

## 交叉核查与口径边界
本工作台核查确认，Alphabet已于2025年12月22日宣布、并于2026年3月10日以\$4.75B（含现金与承债）完成对Intersect开发平台、Sheldon Kimber工程团队及多吉瓦同址清洁能源管线的收购，同时将德州与加州的存量公用事业运营资产剥离予TPG Rise Climate与Greenbelt Capital Partners等原股东。需指出的是，本次1.5 GW联合公告未披露产能预订协议的排他性条款、单瓦采购报价、预付款比例，以及是否具备无条件照付不议（Take-or-Pay）法律约束力。本工作台推断，Alphabet此举重点锁定的是2028年后自建清洁能源算力园区的变电扩产弹性与供应链自主权，后续落地成色须紧盯2027年末Heron Factory One的量产良率与并网认证进度。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Heron Power Electronics 宣布与 Alphabet 旗下清洁能源开发商 Intersect 签署 1.5 GW 产能预订协议：Intersect 作为历时 18 个月共研的首个灯塔客户，锁定加州 Morgan Hill 的 Heron Factory One 工厂自 2028 年起交付 5 MW 模块化 Heron Link 固态中压转换平台（集成逆变与升压功能，DC-to-MV 效率 98.6%），用于匹配工业及数据中心负载的光伏项目。
> — 原文摘录，文字段落 1；证据 `digest-material-524903d36f995ee40dada201d7c70905eea69e7599fe2b04a23d8ca35c9d172c-excerpt-1@1`

一手材料：

- Intersect Reserves 1.5 GW of Heron Link Manufacturing Capacity for Solar · Heron Power · Intersect Power · [原站](https://www.heronpower.com/news/intersect-reserves-1-5-gw-of-heron-link-manufacturing-capacity-for-solar) · [主体档案：Heron Power](../entities/companies/Heron%20Power.md) / [主体档案：Intersect Power](../entities/companies/Intersect%20Power.md) · [本地原件](../../../raw/e93825f96fc9d3cab0958173ae7a88630b379398e073b1bf9de2b8f32d9de10a)
  材料版本 `digest-material-e93825f96fc9d3cab0958173ae7a88630b379398e073b1bf9de2b8f32d9de10a@1`；获取方式 `web_search_verified_primary`。
  > Intersect Reserves 1.5 GW of Heron Link Manufacturing Capacity for Solar Publishers: Heron Power Electronics & Intersect (Intersect Power) Published: 2026-11-12 Primary URL: — 原文提取
  > One in Morgan Hill, California (a 286,000-square-foot automated facility targeting initial mass production in late 2027 and ramping toward 40 GW annual capacity, or ~10,000 units per year). Deliveries for Intersect projects are — 原文提取

归属与范围：Heron Power Electronics（前 Tesla 高管 Drew Baglino 创立，2025-05 融 \$38M A 轮、2026-02 融 \$140M B 轮）于 2026-11-12 宣布，Alphabet 旗下开发商 Intersect（CEO Sheldon Kimber）在历时 18 个月共研后正式预订 1.5 GW Heron Link 产能，2028 年起由加州 Morgan Hill 占地 286,000 sq ft 的 Heron Factory One（目标年产 40 GW）交付；Heron Link 为 5 MW（5.5 MVA）模块化 SiC 固态中压转换平台，以 98.6% DC-to-MV 效率直出 34.5 kV 中压交流电，旨在替代面临 18–36+ 个月交期瓶颈的传统 60 Hz 油浸式升压变压器。

来源缺口：

- `unavailable`：heronpower.com 官方新闻稿完整 HTML 原文未在沙箱中直接下载，公告引语全文及附件参数系通过 search\_web 对 heronpower.com、globenewswire.com、canarymedia.com 及 latitudemedia.com 多源检索核实。 [线索](https://www.heronpower.com/news/intersect-reserves-1-5-gw-of-heron-link-manufacturing-capacity-for-solar)
- `not_disclosed`：双方未披露 1.5 GW 产能预订协议的合同总金额、每瓦/每千瓦单价（\$/W）、预付款定金比例、光储配比明细，以及 2028 年交付期的分季度爬坡节奏与未履约赔付条款。 [线索](https://www.heronpower.com/news/intersect-reserves-1-5-gw-of-heron-link-manufacturing-capacity-for-solar)

[返回赛道总览](../赛道总览.md#digest-524903d36f995ee4) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
