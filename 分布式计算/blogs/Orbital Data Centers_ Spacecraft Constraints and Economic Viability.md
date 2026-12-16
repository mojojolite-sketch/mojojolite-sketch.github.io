---
title: "Turyshev 轨道数据中心约束拆解（arXiv:2604.27197）：34–59 kg/kW 质量红线与 \\$250–\\$1,000/kg 成本墙"
type: blog_digest
sector: "分布式计算"
source: "arXiv:2604.27197 · Orbital Data Centers"
published_at: "2026-11-15"
raw_sha256: "228bad06d810e25c1caa1f42cf051d6d59b94de2ab41d469b22b9612bba262ff"
material_version: "digest-material-228bad06d810e25c1caa1f42cf051d6d59b94de2ab41d469b22b9612bba262ff@1"
origin_url: "https://arxiv.org/abs/2604.27197"
trigger_source: "arxiv.org"
trigger_url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFED_jVeCjce1UHVN65zV96NUgf2nDLcRjS6EcSNi7JueU_VyRZrJnoP3ypM6s4CDjFuaxH7coaRVxJGdZCv-YkNSrZbWwjUIrn8K3IU0-D6THVshsI-g=="
trigger_title: "Orbital Data Centers: Spacecraft Constraints and Economic Viability"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "轨道算力与商业航天"
topic_confidence: 0.9881
doc_kind: "paper"
research_lens: "company_deal"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "capex_orbital_frontier", "pattern_id": "orbital_space_compute", "system": "JPL 闭合约束 1 MW 轨道数据中心基准架构", "entity": "NASA Jet Propulsion Laboratory", "mechanism": "综合光伏发电、地影期储能电池、300 K 辐射排热、空地带宽与寿命折旧的闭合质量模型；1 MW IT 功耗需 5640 平米光伏与 2500 平米辐射板。", "metric_or_tradeoff": "整星比质量 34-59 kg/kW；按 40 kg/kW 锚定地面 1-4 万美元/kW，发射加建造预算上限仅 250-1000 美元/kg，较 Falcon 9 低 3.4-13.5 倍", "source_url": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFED_jVeCjce1UHVN65zV96NUgf2nDLcRjS6EcSNi7JueU_VyRZrJnoP3ypM6s4CDjFuaxH7coaRVxJGdZCv-YkNSrZbWwjUIrn8K3IU0-D6THVshsI-g=="}]
---

<a id="digest-228bad06d810e25c"></a>
# Turyshev 轨道数据中心约束拆解（arXiv:2604.27197）：34–59 kg/kW 质量红线与 \$250–\$1,000/kg 成本墙

2026-11-15 · arXiv:2604.27197 · Orbital Data Centers · 有来源缺口

[本地原件归档](../../../raw/228bad06d810e25c1caa1f42cf051d6d59b94de2ab41d469b22b9612bba262ff) · 固定材料版本 `digest-material-228bad06d810e25c1caa1f42cf051d6d59b94de2ab41d469b22b9612bba262ff@1` · [一手原站](https://arxiv.org/abs/2604.27197) · [触发线索（arxiv.org）](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFED_jVeCjce1UHVN65zV96NUgf2nDLcRjS6EcSNi7JueU_VyRZrJnoP3ypM6s4CDjFuaxH7coaRVxJGdZCv-YkNSrZbWwjUIrn8K3IU0-D6THVshsI-g==)

## 观点

- 观点：NASA JPL 学者 Slava G. Turyshev 的闭合模型显示，在 34–59 kg/kW 整星质量下，轨道数据中心「发射 + 制造」总包上限仅 \$250–\$1,000/kg，仍低于 Falcon 9 专享单价 3.4–13.5 倍，近期仅适合太空原生预处理。
- 定义：将光伏发电、地影储能、辐射排热、持续空地带宽上限、有效利用率与有限寿命替换惩罚同时纳入分母的轨道算力闭合可行性框架。
- 背景与归属：Slava G. Turyshev（NASA Jet Propulsion Laboratory / Caltech）2026-04-29 提交的预印本 arXiv:2604.27197；代表传统宇航全闭环保守核算立场，与商业航天路演口径形成对照。

<!-- primary-visual-gallery:begin -->
![原论文 p.5 · FIG. 1. Reference distributed ODC architecture used throughout the paper. Compute nod…](assets/auto_pdf_228bad06_fig1.webp)
![原论文 p.8 · FIG. 2. Schematic overview of the competitiveness model. Delivered IT power sets tota…](assets/auto_pdf_228bad06_fig2.webp)
![原论文 p.9 · FIG. 3. First-order technology levers in the subsystem floor. The photovoltaic term d…](assets/auto_pdf_228bad06_fig3.webp)
![原论文 p.15 · FIG. 4. Constellation granularity trade for fixed total cluster power. Reducing node…](assets/auto_pdf_228bad06_fig4.webp)
<!-- primary-visual-gallery:end -->

## 1 MW 锚点质量账本、等效电价与三派分叉

以 1 MW 算力载荷为基准，期初光伏阵面积需 5,640 m²、热辐射器面积需 2,500 m²（对应约 300 K 低温辐射面，净排热通量约 400 W/m²）；仅光伏、地影电池与散热器三项核心子系统合计已达 29.4 kg/kW，计入平台结构、姿控与配电后整星比质量升至 34–59 kg/kW（比功率仅 16.9–29.4 kW/吨，基准取 40 kg/kW）。锚定地面数据中心基础设施 CapEx \$10,000–\$40,000/kW，40 kg/kW 倒推出发射加制造总预算上限 \$250–\$1,000/kg，按论文引用口径倒推 Falcon 9 基准约 \$3,375–\$3,400/kg，相差 3.4–13.5 倍。

本工作台进一步折算等效电价（LCOE）：即便轨道建造成本奇迹般压平至地面 \$10,000–\$40,000/kW，受限于太空抗辐照与热循环下的 5 年寿命（43,800 小时）与 85% 利用率（37,230 kWh/kW），仅 CapEx 摊销折合等效电价就达 \$0.27–\$1.07/kWh，仍是地面长期购电协议（\$0.03–\$0.08/kWh）的 3.4–35 倍，与 AWS CEO Matt Garman 将太空节点定位为连接层而非机房替代品的判断一致。

| 轨道算力核算流派 | 整星比质量 / 散热面积 | 减重核心假设 | 现实商业闭环约束 |
| --- | --- | --- | --- |
| Turyshev JPL 保守派（arXiv:2604.27197） | 34–59 kg/kW（基准 40） / 2,500 m²/MW | 300 K 常规散热 + 全地影电池 + 宇航冗余 | 发射+制造须 <=\$250–\$1,000/kg；仅太空原生边缘可闭合 |
| SpaceX StarMind 高温刀锋派 | 目标 10–13.3 kg/kW / 914 m²/MW | 335–353 K 双面氨相变（1,094 W/m²）+ 晨昏 SSO | 逼近 HBM4 散热/漏电墙，且依赖星舰低价与高频补换 |
| Gaalema ISCR 低温共面派（arXiv:2604.07760） | ~9.4 kg/kW（>100 kW/吨） / 2,750 m²/MW | 40°C 均温板承力去桁架 + 定制芯片 | 44,000 m² 柔性展开刚度与低热流余量待验 |

参数口径补充：Turyshev（JPL / California Institute of Technology）在 Orbital Data Centers 的 Economic Viability 闭合建模中，显式联立了光伏阵面积 A_PV、散热器面积 A_rad、寿命初期功率 BOL 与近地热耦合（Earth-coupled）辐射约束（Constraints）。

## 交叉核查与口径边界

本工作台核查确认论文质量换算、Falcon 9 单价倒推及 300 K 黑体排热通量（400 W/m²）全部量纲自洽；边界在于 Turyshev 34–59 kg/kW 锚定传统宇航冗余，商业去重甲化与晨昏 SSO 减电池可将干重下修 3.6–6.3 倍。本工作台推断，即便按激进 10–13.3 kg/kW 测算，只要星舰边际发射价未破 \$100–\$300/kg 且空地带宽与 5 年换代未解，通用地面计算依然难以闭合。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 2026年4/5月arXiv论文（Slava G. Turyshev，JPL/Caltech）。推导MW级轨道数据中心闭合质量预算与航天器约束：高日照轨道1 MW IT功耗基线需光伏面积5,640 m^2与散热辐射面积2,500 m^2，电源+储能+散热系统质量约29.4 kg/kW，计入平台结构后总部署质量达34–59 kg/kW。
> — 原文摘录，文字段落 1；证据 `digest-material-228bad06d810e25c1caa1f42cf051d6d59b94de2ab41d469b22b9612bba262ff-excerpt-1@1`

一手材料：

- Orbital Data Centers: Spacecraft Constraints and Economic Viability (arXiv:2604.27197) · arXiv (Slava G. Turyshev / JPL, Caltech) · [原站](https://arxiv.org/abs/2604.27197) · [主体档案：Slava G. Turyshev](../entities/people/Slava%20G.%20Turyshev.md) · [本地原件](../../../raw/291f3cacd08f894ad3f492db60ab67a4f6d41775b2daa4fc53be9842e199ff55)
  材料版本 `digest-material-291f3cacd08f894ad3f492db60ab67a4f6d41775b2daa4fc53be9842e199ff55@1`；获取方式 `search_web_verified_summary`。
  > Title: Orbital Data Centers: Spacecraft Constraints and Economic Viability Identifier: arXiv:2604.27197 \[physics.gen-ph\] URL: https://arxiv.org/abs/2604.27197 Submitted / Announced: 2026-04-29 (manuscript dated 2026-05-01) Author: Slava G. — 原文提取
  > Abstract & Verified Technical Specifications (arXiv:2604.27197): Orbital data centers are being evaluated as solar-powered compute constellations and relay-integrated processing platforms. — 原文提取

归属与范围：已穿透 vertexaisearch 重定向至真实一手论文 arXiv:2604.27197（Slava G. Turyshev，JPL/Caltech，2026-04-29 公开/手稿日期 2026-05-01）；系统拆解 1 MW 高日照节点闭合质量预算（光伏 5,640 m² + 辐射板 2,500 m²，核心子系统 29.4 kg/kW，整星 34–59 kg/kW）、40 kg/kW 基准下对标地面 \$10k–\$40k/kW 推导出的 \$250–\$1,000/kg 发射+建造成本红线（较 Falcon 9 基准低 3.4–13.5 倍），以及与 SpaceX 刀锋派、ISCR 低温派的边界对比。

来源缺口：

- `unavailable`：受本地运行环境对 arxiv.org 的 HTTP 403 访问策略限制，arXiv:2604.27197 完整 PDF 全文尚未在本地沙箱归档；当前拆解严格基于经 search\_web 交叉核验的 arXiv 官方摘要与作者元数据，未核对正文中对通信带宽上限 Γ\_max、辐射板精确发射率与星舰远期发射假设的逐式参数表。 [线索](https://arxiv.org/abs/2604.27197)
- `not_disclosed`：已核验摘要给出了 10–40 k\$/kW 地面基准与 \$250–\$1,000/kg 发射+制造总成本上限，但未在摘要层直接展开通信下行费率、在轨备件更换频次（replacement cadence）的单独美元拆账及不同轨道倾角日蚀电池循环折旧曲线。 [线索](https://arxiv.org/abs/2604.27197)

[返回赛道总览](../赛道总览.md#digest-228bad06d810e25c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
