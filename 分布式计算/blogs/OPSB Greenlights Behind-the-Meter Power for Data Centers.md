---
title: "OPSB Greenlights Behind-the-Meter Power for Data Centers"
type: blog_digest
sector: "分布式计算"
source: "US Data Center Projects"
published_at: "2026-11-20"
raw_sha256: "aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b"
material_version: "digest-material-aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b@1"
origin_url: "https://usdatacenterprojects.com/ohio/opsb-greenlights-2150-mw-behind-the-meter-gas-generation-for-ohio-data-centers"
trigger_source: "US Data Center Projects"
trigger_url: "https://usdatacenterprojects.com/ohio/opsb-greenlights-2150-mw-behind-the-meter-gas-generation-for-ohio-data-centers"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "供电、燃机与并网基建"
topic_confidence: 0.8998
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "Ashville Energy Center 表后离网燃气电站", "entity": "PowerConneX", "mechanism": "在 110 英亩场地部署与公共电网完全物理隔离的天然气发电设施，紧邻并直接向同址 EdgeConneX 数据中心供电，规避区域电网并网队列。", "metric_or_tradeoff": "核准装机 800 MW，OPSB 附加 41 项约束并强制履行社区财务承诺，仍待 Ohio EPA 环评与地方摩擦消化", "source_url": "https://usdatacenterprojects.com/ohio/opsb-greenlights-2150-mw-behind-the-meter-gas-generation-for-ohio-data-centers"}, {"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "Fairfield Energy Center 离网燃气加储能微网", "entity": "Advanced Power", "mechanism": "在 Millersport 122 英亩场地建设与公共电网物理隔离的天然气发电设施并配建百兆瓦级电池储能系统，直接供给相邻 Vantage 数据中心园区。", "metric_or_tradeoff": "1,350 MW 燃气发电配套 1,040 MW BESS，OPSB 附加 36 项约束，仍待 Ohio EPA 空气与排水许可", "source_url": "https://usdatacenterprojects.com/ohio/opsb-greenlights-2150-mw-behind-the-meter-gas-generation-for-ohio-data-centers"}]
---

<a id="digest-aea592919b3fa1eb"></a>
# OPSB Greenlights Behind-the-Meter Power for Data Centers

2026-11-20 · US Data Center Projects · 有来源缺口

[本地原件归档](../../../raw/aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b) · 固定材料版本 `digest-material-aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b@1` · [一手原站](https://usdatacenterprojects.com/ohio/opsb-greenlights-2150-mw-behind-the-meter-gas-generation-for-ohio-data-centers)

## 观点

- 观点：==俄亥俄州电力选址委员会（OPSB）同日核准两项合计 2,150 MW 表后离网燃气发电及 1,040 MW 电池储能，表明北美中西部算力==供电瓶颈正转向「州选址审批 + 地方环评与社区公投」双重博弈；但 OPSB 批文与数据中心本体及 Ohio EPA 许可相互割裂，不等于即期通电产能。
- 定义：与公共输配电网完全物理隔离、毗邻超大规模数据中心园区建设的专用天然气发电与百兆瓦级 BESS 微网，用以绕开 PJM 并网排队。
- 背景与归属：源自 US Data Center Projects（Ashish Joshi，2026-11-20）现场报道与 EdgeConneX（EQT Infrastructure 控股）2026-05-12 Ashville 申报页；开发商侧重强调学区税收贡献。

## 两座 2,150 MW 离网燃气电站架构与约束对照

2026-11-19，OPSB 核准两座完全不接入公共电网的专用数据中心电厂，并通过修改和解协议（stipulation）将噪音、环境、土堤（berms）、退界（setback）、建筑遮蔽与社区财务承诺写入强制条件：

| 对比维度 | Ashville Energy Center（皮卡韦县） | Fairfield Energy Center（费尔菲尔德县） |
| --- | --- | --- |
| 申报与开发主体 | PowerConneX, Inc.（EdgeConneX 全资电力平台 / EQT Infrastructure） | Fairfield Energy Center, LLC（Advanced Power / ArcLight 开发） |
| 厂址与占地 | Pickaway County Ashville 村（SR 752 / SR 23），110 英亩 | Fairfield County Walnut Township Millersport 村（SR 37 / SR 204），122 英亩 |
| 核准电源配置 | 800 MW 离网天然气发电（未披露大规模储能） | 1,350 MW 离网天然气发电 + 1,040 MW 电池储能（BESS） |
| 下游供电与 OPSB 约束 | 直供相邻 EdgeConneX 园区；41 项建设运营条件（含 Ashville 社区财务承诺） | 直供相邻 Vantage Data Centers 园区；36 项约束条件 |
| 后续环保与公投关口 | 仍待 Ohio EPA 许可与地方公投摩擦消化 | 仍待 Ohio EPA 空气与排水许可（723.28 万吨潜排争议） |

其中 Millersport 方案以 1,350 MW 燃气发电叠加 1,040 MW BESS，兼顾基荷输出与 AI 训练/推理负载突变所需的毫秒级调频与备用支撑；两项项目均绕开 PJM 区域电网扩容排队与公共电价传导，使超大规模开发商得以自行掌控电源进度。

## 交叉核查与口径边界

本工作台核查确认 OPSB 仅对发电设施具法定审批权，对相邻数据中心建筑本体无管辖权；报道与开发商公示页均未披露燃机/内燃机型号、热耗率（heat rate）、燃料与购电合同、Fairfield 投运节点及最终云/AI 租户，且 OPSB 案卷中 41 项与 36 项约束条件全文 PDF 未能自动提取。本工作台推断，燃气加百兆瓦级 BESS 正成中西部离网标配，但实际交付仍受 Ohio EPA 环评、地方社区阻力与燃机交付周期制约。

---

## 原文摘录与一手信源存证

> Behind-the-meter power for data centers advanced in Ohio on Nov. 19, 2026, when the Ohio Power Siting Board (OPSB) approved a pair of natural gas-fired electric generation facilities in Fairfield and Pickaway counties.
> — 原文摘录，文字段落 1；证据 `digest-material-aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b-excerpt-1@2`

> Neither plant will be connected to the electric power grid. Each will instead operate adjacent to, and supply power directly to, a neighboring data center.
> — 原文摘录，文字段落 2；证据 `digest-material-aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b-excerpt-2@2`

> PowerConneX, Inc. received approval to construct and operate the 800 MW Ashville Energy Center on 110 acres in the Village of Ashville, Pickaway County.
> — 原文摘录，文字段落 3；证据 `digest-material-aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b-excerpt-3@2`

> Fairfield Energy Center, LLC received approval to construct and operate a 1,350 MW generation facility along with a 1,040 MW battery energy storage facility.
> — 原文摘录，文字段落 4；证据 `digest-material-aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b-excerpt-4@1`

一手材料：

- OPSB Greenlights Behind-the-Meter Power for Data Centers · US Data Center Projects · [原站](https://usdatacenterprojects.com/ohio/opsb-greenlights-2150-mw-behind-the-meter-gas-generation-for-ohio-data-centers) · [主体档案：US Data Center Projects](../entities/companies/US%20Data%20Center%20Projects.md) · [本地原件](../../../raw/aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b)
  材料版本 `digest-material-aea592919b3fa1ebf832b34aa1316861cf1f1efa841d2dfe3b4dcd194391b79b@1`；获取方式 `tg_approved_full_text`。
  > Behind-the-meter power for data centers advanced in Ohio on Nov. 19, 2026, when the Ohio Power Siting Board (OPSB) approved a pair of natural gas-fired electric generation facilities in Fairfield and Pickaway counties. — 原文提取
  > Neither plant will be connected to the electric power grid. Each will instead operate adjacent to, and supply power directly to, a neighboring data center. — 原文提取
- PowerConneX Ashville Energy Center Project Information · EdgeConneX · [原站](https://www.edgeconnex.com/ashville-oh-energy-center/) · [主体档案：EdgeConneX](../entities/companies/EdgeConneX.md) · [本地原件](../../../raw/1255e086921954505d48c258936baa77807b99a676d1281c8224928cb6ce6667)
  材料版本 `digest-material-1255e086921954505d48c258936baa77807b99a676d1281c8224928cb6ce6667@1`；获取方式 `http_full_text`。
  > We are leading the way toward sustainable growth, specializing in building bespoke, hyperscale data centers for the world. — 原文提取
  > The facility will be sited on approximately 110 acres and have a maximum total generating capacity of up to ~800 Megawatt. — 原文提取

归属与范围：已基于 US Data Center Projects 原站全文与 EdgeConneX Ashville OH Energy Center 官方项目公示文件完成结构化拆解，对齐库内 OPSB 同日裁决案卷锚点，补齐 PowerConneX 与 Advanced Power 主体档案及表后微网 stack\_claims；OPSB 原始案卷系统 PDF 直链与租户/机型参数保留缺口登记。

来源缺口：

- `not_disclosed`：US Data Center Projects 与 EdgeConneX 官方项目页均未披露 Ashville 与 Millersport 两座数据中心园区的最终云厂商或 AI 模型租户身份，亦未披露所采用的燃气轮机或往复式内燃机型号、热耗率、工程资本开支及 Fairfield 项目的具体商业投运节点。 [线索](https://usdatacenterprojects.com/ohio/opsb-greenlights-2150-mw-behind-the-meter-gas-generation-for-ohio-data-centers)
- `pending_verification`：两座表后燃气电站虽已获 OPSB 选址建设批准，但仍需完成俄亥俄州环保局（Ohio EPA）空气排放、排水与备用柴油发电机环境许可审批；同时 Ashville 社区选民公投否决村级开发协议后的法律与交付影响尚待后续跟踪。 [线索](https://www.edgeconnex.com/ashville-oh-energy-center/)
- `unavailable`：OPSB 2026-11-19 官方新闻详情页与 DIS 案卷系统（Case No. 26-0196-EL-BGN / 26-0160-EL-BGN）41 项与 36 项约束条款完整 PDF 未能通过脚本直接拉取全文。 [线索](https://opsb.ohio.gov/about-us/news/opsb-approves-two-behind-the-meter-generation-facilities-nov-19-2026)

[返回赛道总览](../赛道总览.md#digest-aea592919b3fa1eb) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
