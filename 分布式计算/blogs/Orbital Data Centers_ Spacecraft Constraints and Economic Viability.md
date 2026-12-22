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

- 观点：==NASA JPL 学者 Slava G. Turyshev 闭合模型显示，34–59 kg/kW 整星质量下，轨道数据中心（Orbita==l Data Centers）「发射 + 制造」上限仅 \$250–\$1,000/kg，低于 Falcon 9 专享单价 3.4–13.5 倍，近期仅适合太空原生预处理。
- 定义：将光伏、地影储能、辐射排热、空地带宽、利用率与 5 年替换惩罚纳入分母的轨道算力经济可行性（Economic Viability）与约束（Constraints）闭合框架（arXiv:2604.27197）。
- 背景与归属：Slava G. Turyshev（JPL/Caltech，California Institute of Technology）2026-04-29 预印本，代表传统宇航保守核算立场。

<!-- primary-visual-gallery:begin -->
![原论文 p.5 · FIG. 1. Reference distributed ODC architecture used throughout the paper. Compute nod…](assets/auto_pdf_228bad06_fig1.webp)
![原论文 p.8 · FIG. 2. Schematic overview of the competitiveness model. Delivered IT power sets tota…](assets/auto_pdf_228bad06_fig2.webp)
![原论文 p.9 · FIG. 3. First-order technology levers in the subsystem floor. The photovoltaic term d…](assets/auto_pdf_228bad06_fig3.webp)
![原论文 p.15 · FIG. 4. Constellation granularity trade for fixed total cluster power. Reducing node…](assets/auto_pdf_228bad06_fig4.webp)
<!-- primary-visual-gallery:end -->

## 1 MW 质量账本、等效电价与三派分叉

以 1 MW 算力载荷锚定，期初光伏阵（A_PV）需 5,640 m²、热辐射器（A_rad）需 2,500 m²（~300 K 辐射面，净排热 ~400 W/m²）；光伏、地影电池与散热器三项即占 29.4 kg/kW，计入结构与姿控后整星比质量达 34–59 kg/kW（比功率 16.9–29.4 kW/吨，基准 40 kg/kW）。锚定地面数据中心 CapEx \$10,000–\$40,000/kW，倒推发射加制造上限 \$250–\$1,000/kg，对比 Falcon 9 基准 ~\$3,375–\$3,400/kg 差 3.4–13.5 倍。

折算 LCOE：按 5 年寿命（43,800 h）与 85% 利用率（37,230 kWh/kW）摊销，仅 CapEx 等效电价即达 \$0.27–\$1.07/kWh，为地面购电协议（\$0.03–\$0.08/kWh）的 3.4–35 倍，印证 Matt Garman 太空连接层定位。

| 流派 | 比质量 / 散热面积 | 核心假设与商业约束 |
| --- | --- | --- |
| Turyshev JPL（2604.27197） | 34–59 kg/kW / 2,500 m²/MW | 300 K 散热+全地影电池+宇航冗余；仅太空原生边缘可闭合 |
| SpaceX StarMind 高温派 | 10–13.3 kg/kW / 914 m²/MW | 335–353 K 双面氨相变（1,094 W/m²）+晨昏 SSO；逼近 HBM4 热墙 |
| Gaalema ISCR（2604.07760） | ~9.4 kg/kW（>100 kW/吨）/ 2,750 m²/MW | 40°C 均温板承力去桁架+定制芯片；44,000 m² 刚度与排热待验 |

## 交叉核查与口径边界

本工作台核查确认质量换算、Falcon 9 倒推及 300 K 排热与 BOL/Earth-coupled 约束量纲自洽；边界在于 34–59 kg/kW 锚定传统宇航冗余，商业减重与晨昏 SSO 可降干重 3.6–6.3 倍。本工作台推断，在星舰边际价未破 \$100–\$300/kg 且空地带宽与 5 年换代未解前，通用轨道算力难以闭合。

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
