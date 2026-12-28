---
title: "Heraeus Covantics ECOC 2026：下一代 AI 数据中心光纤路线图（MCF、HCF 与高 NA 多模）"
type: blog_digest
sector: "分布式计算"
source: "ECOC 2026 Market Focus · Heraeus Covantics"
published_at: "2026-09-28"
raw_sha256: "aae930dfb320b17f7451ef907f42af25f9186c58db9242b169585c18c2928127"
material_version: "digest-material-aae930dfb320b17f7451ef907f42af25f9186c58db9242b169585c18c2928127@1"
origin_url: "https://www.ecocexhibition.com/wp-content/uploads/Mon-1500-Jan-Vydra-202609-ECOC-Presentation.pdf"
trigger_source: "光芯纪"
trigger_url: "https://mp.weixin.qq.com/s/mF23OagHCvyaoC4Wp3aZzQ"
trigger_title: "Heraeus（贺利氏）：下一代AI数据中心中的光纤技术"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9685
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-aae930dfb320b17f"></a>
# Heraeus Covantics ECOC 2026：下一代 AI 数据中心光纤路线图（MCF、HCF 与高 NA 多模）

2026-09-28 · ECOC 2026 Market Focus · Heraeus Covantics · 有来源缺口

[本地原件归档](../../../raw/aae930dfb320b17f7451ef907f42af25f9186c58db9242b169585c18c2928127) · 固定材料版本 `digest-material-aae930dfb320b17f7451ef907f42af25f9186c58db9242b169585c18c2928127@1` · [一手原站](https://www.ecocexhibition.com/wp-content/uploads/Mon-1500-Jan-Vydra-202609-ECOC-Presentation.pdf) · [触发线索（光芯纪）](https://mp.weixin.qq.com/s/mF23OagHCvyaoC4Wp3aZzQ)

## 观点
- 观点：AI 算力集群将光互连推至机架与芯片边缘，==单一标准光纤无法兼顾密度、衰减与时延三项物理约束==，2028 年后多芯（MCF）、空芯（HCF）与高 NA 多模光纤将按距离层级并存。
- 定义：Heraeus Covantics（贺利氏）于 ECOC 2026 披露覆盖 0.1 米至 1,000 公里以上的 AI 数据中心光纤路线图，重点以材料与预制棒工艺匹配 CPO、Scale-up 与 Scale-across。
- 背景与归属：Jan Vydra（Heraeus Covantics 光纤业务执行副总裁）于 ECOC 2026 Market Focus 演讲，属上游高纯石英与特种光纤供应商视角，立场偏重自有预制棒与拉丝工艺路线。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_aae930df_fig1.webp)
![触发稿配图](assets/auto_web_aae930df_fig2.webp)
![触发稿配图](assets/auto_web_aae930df_fig3.webp)
![触发稿配图](assets/auto_web_aae930df_fig4.webp)
![触发稿配图](assets/auto_web_aae930df_fig5.webp)
![触发稿配图](assets/auto_web_aae930df_fig6.webp)
![触发稿配图](assets/auto_web_aae930df_fig7.webp)
![触发稿配图](assets/auto_web_aae930df_fig8.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架
CRU（2026 年 8 月）预测 2024—2028 年北美数据中心光缆光纤需求年复合增长约 55%，2031 年数据中心将占北美光纤总需求约 41%。集群规模扩大、带宽逼近芯片与新型网络拓扑共同拉动需求；2028 年后增速分歧主要取决于 Scale-up 光互连渗透节奏。
- 距离分化决定介质分工：0.1—0.5 米（GPU 至内存）与 1—3 米（机架内）追逐通道密度与耦合效率；10—30 米（机架间）与 2 公里内（机房内）平衡布线密度与容量；2—20 公里（园区）与 20—1,000 公里以上（DC-to-DC / Scale-across）以衰减与传播时延为首要约束。
- CPO 两条并行路线：Fast & Narrow（高速少通道）依赖高带宽单通道光源，Slow & Wide（低速多通道，以 Micro LED 阵列为代表）以并行通道换聚合带宽。

## 下一代特种光纤与制造壁垒
| 光纤类型 | 目标跨距 | 解决约束 | Heraeus 工艺与参数 |
| --- | --- | --- | --- |
| 高密度多模 / 多模多芯光纤 | 0.5—30 m | Wide & Slow 并行路由与光源耦合 | 掺氟包层预制棒、高纯纤芯，数值孔径 NA 最高 0.28 |
| 多芯光纤（MCF，基于 SDM） | 2 m—1,000 km | 有限管道与光缆截面积扩容减重 | 高精度钻孔、专有 MCF 预制棒与拉丝 |
| 空芯光纤（HCF） | 2—1,000 km | Scale-across 低时延、低色散与低衰减 | 高精度石英套管、基管、毛细管与 HCF 拉丝 |

- 工程协同边界：高密度多模 MCF 需与光源阵列间距、发散角及接收角协同设计；MCF 实际部署仍须解决纤芯串扰、旋转对准、连接器互配与扇入扇出。
- 商业化两项前提：解决方案成熟度（快速定制并转入规模量产）与市场成熟度（产业链测试与互操作标准）。报告点名微软（Microsoft）正通过外部制造生态推进 HCF 量产落地。
- 现阶段限制：标准 A2 单模与渐变折射率多模光纤仍主导存量机房，报告中特种光纤性能参数未附具体分贝或成本对比，仍需结合系统级条件实测验证。

---

## 原文摘录与一手信源存证

> 随着AI算力集群规模持续扩大，光互连正从传统的数据中心网络向机架内部、计算节点乃至芯片间互连延伸。互连距离、带宽密度、传输时延及功耗需求的差异，使光纤技术呈现多元化发展趋势。在ECOC 2026大会上，Heraeus（贺利氏）分享了题为《Next Generation Fiber Technologies for AI DC》的报告，从AI基础设施投资、光纤需求变化、下一代光纤技术及材料制造工艺等方面，系统分析了AI数据中心光互连的发展方向。
> — 原文摘录，文字段落 1；证据 `digest-material-aae930dfb320b17f7451ef907f42af25f9186c58db9242b169585c18c2928127-excerpt-1@1`

> 根据报告引用的CRU于2026年8月发布的市场预测，2024—2028年北美数据中心光缆中的光纤需求年复合增长率约为55%，预计到2031年，数据中心将占北美光纤总需求的41%左右。
> — 原文摘录，文字段落 2；证据 `digest-material-aae930dfb320b17f7451ef907f42af25f9186c58db9242b169585c18c2928127-excerpt-2@1`

一手材料：

- Next Generation Fiber Technologies for AI DC (ECOC 2026 Market Focus Presentation) · Heraeus Covantics (ECOC 2026) · [原站](https://www.ecocexhibition.com/wp-content/uploads/Mon-1500-Jan-Vydra-202609-ECOC-Presentation.pdf) · [主体档案：Heraeus Covantics](../entities/companies/Heraeus%20Covantics.md) · [本地原件](../../../raw/740e922e161e7282b9701ee39f66a2e00423de1720ef710add7fa9bced45f986)
  材料版本 `digest-material-740e922e161e7282b9701ee39f66a2e00423de1720ef710add7fa9bced45f986@1`；获取方式 `http_pdf_text`。
  > Customer needs must translate quickly into validated solutions that scale into production. — 原文提取
  > Partners enable testing and deployment. Common standards ensure interoperability over time. — 原文提取
- Heraeus Covantics collaborates with Microsoft to scale breakthrough hollow-core fiber technology for the AI era · Heraeus Covantics · [原站](https://www.heraeus-covantics.com/company/insights/details/heraeus-covantics-collaborates-with-microsoft-to-scale-breakthrough-hollow-core-fiber-technology-for-the-ai-era) · [主体档案：Heraeus Covantics](../entities/companies/Heraeus%20Covantics.md) · [本地原件](../../../raw/eba45784f7884cac5bbf1e594d0ba4f1b3176d148316748ae84d4866512b6451)
  材料版本 `digest-material-eba45784f7884cac5bbf1e594d0ba4f1b3176d148316748ae84d4866512b6451@1`；获取方式 `http_full_text`。
  > The rapid rise of AI-driven applications and cloud computing is creating unprecedented demand for faster, more reliable, and higher-capacity networks. — 原文提取
  > To meet the global scale needed, Microsoft Azure has collaborated with Heraeus Covantics, combining Microsoft’s vision for next-generation digital infrastructure with HCT’s leadership in materials science and industrial-scale manufacturing. — 原文提取

归属与范围：已穿透并提取 ECOC 2026 官网原版 PDF 全文（6,618 字符），同时交叉核验 Heraeus Covantics 官网与微软合作扩产 HCF 新闻稿。

来源缺口：

- `not_disclosed`：ECOC 2026 演讲 PDF 未披露多模 MCF、空芯光纤 HCF 的具体量产衰减值（dB/km）、串扰指标或相对标准单模光纤的单位成本倍差。

[返回赛道总览](../赛道总览.md#digest-aae930dfb320b17f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
