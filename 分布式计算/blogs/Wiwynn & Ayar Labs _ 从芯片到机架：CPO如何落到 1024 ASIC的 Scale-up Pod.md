---
title: "Open Rack-Scale Optical Infrastructure for AI Scale-Up with Co-Packaged Optics（Wiwynn × Ayar Labs 1024-ASIC CPO 机架架构）"
type: blog_digest
sector: "分布式计算"
source: "Wiwynn / Ayar Labs (OCP Global Summit 2026)"
published_at: "2026-10-13"
raw_sha256: "c7c238b9948643d2780fbe54aeb566d13d84ba2b0e9f0386866455dc7efb0327"
material_version: "digest-material-c7c238b9948643d2780fbe54aeb566d13d84ba2b0e9f0386866455dc7efb0327@1"
origin_url: "https://www.wiwynn.com/news/wiwynn-ayar-labs-and-guc-advance-co-packaged-optics-with-live-demonstration-of-integrated-optical-compute-system-at-ocp-global-summit-2026"
trigger_source: "光芯纪"
trigger_url: ""
trigger_title: "Wiwynn & Ayar Labs | 从芯片到机架：CPO如何落到 1024 ASIC的 Scale-up Pod"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9749
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "interconnect_networking", "pattern_id": "cpo_optical_switch", "system": "1024 ASIC 单级 Scale-up CPO 光互连 Pod", "entity": "纬颖科技", "mechanism": "采用ASIC-交换机-ASIC单级Scale-up拓扑，计算侧与交换侧共用同一套CPO光I/O规格并提供1024个双向信号，结合机架内shuffle box标准化布线。", "metric_or_tradeoff": "1024 ASIC Scale-up Pod相比32 ASIC配置可实现约10倍系统性能提升(tokens/sec/cluster，待独立复核)。", "source_url": "https://www.wiwynn.com/news/wiwynn-ayar-labs-and-guc-advance-co-packaged-optics-with-live-demonstration-of-integrated-optical-compute-system-at-ocp-global-summit-2026"}, {"layer_id": "thermal_cooling_facility", "pattern_id": "direct_to_chip_liquid", "system": "CPO 光引擎托盘级对流式液冷集成", "entity": "Ayar Labs", "mechanism": "在芯片级集成CPO光引擎的同时配套托盘液冷冷板，通过流体散热压低计算芯片对近邻光引擎的热串扰。", "metric_or_tradeoff": "厂商仿真显示25度环境与4.5 LPM流量下冷板可使光引擎热串扰达到可忽略水平(待独立工程复核)。", "source_url": "https://www.wiwynn.com/news/wiwynn-ayar-labs-and-guc-advance-co-packaged-optics-with-live-demonstration-of-integrated-optical-compute-system-at-ocp-global-summit-2026"}]
---

<a id="digest-c7c238b9948643d2"></a>
# Open Rack-Scale Optical Infrastructure for AI Scale-Up with Co-Packaged Optics（Wiwynn × Ayar Labs 1024-ASIC CPO 机架架构）

2026-10-13 · Wiwynn / Ayar Labs (OCP Global Summit 2026) · 有来源缺口

[本地原件归档](../../../raw/c7c238b9948643d2780fbe54aeb566d13d84ba2b0e9f0386866455dc7efb0327) · 固定材料版本 `digest-material-c7c238b9948643d2780fbe54aeb566d13d84ba2b0e9f0386866455dc7efb0327@1` · [一手原站](https://www.wiwynn.com/news/wiwynn-ayar-labs-and-guc-advance-co-packaged-optics-with-live-demonstration-of-integrated-optical-compute-system-at-ocp-global-summit-2026)

## 观点
- 观点：Wiwynn × Ayar Labs × GUC 联合展示的单级 1024-ASIC CPO Scale-up Pod 较 32-ASIC 基线可提升约 10 倍系统性能，但量产落地难点已从光学链路稳定转向 shuffle box 盲插布线可维护性、热管理公差与跨封装良率责任划分。
- 定义：共封装光学（CPO）在加速器多芯片封装内直接集成 8 颗光引擎，配合 ELSFP 分离式外置激光器支撑跨机架高基数光互连。
- 背景与归属：OCP Global Summit 2026 发布方案，Wiwynn（Kinny Chen）、Ayar Labs（Vishal Chandrasekar）与 GUC 联合展示，具明确生态商业推广立场。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Wiwynn & Ayar Labs | 从芯片到机架：CPO如何落到 1024 ASIC](assets/auto_pdf_c7c238b9_p1.webp)
![原论文 p.2 · Scale-up Pod](assets/auto_pdf_c7c238b9_p2.webp)
![原论文 p.3 · 托盘层：光学、供电、散热与控制的集成](assets/auto_pdf_c7c238b9_p3.webp)
![原论文 p.4 · 把光引擎放在高发热芯片旁边，最直接的质疑是热串扰是否会损坏光路。仿真显示热串扰对光引](assets/auto_pdf_c7c238b9_p4.webp)
<!-- primary-visual-gallery:end -->

## 四层物理架构拆解：从集群拓扑到多芯片封装

| 物理层级 | 关键配置与拓扑设计 | 工程约束与设计取舍 |
| --- | --- | --- |
| Level 1：集群拓扑 | 单级 Scale-up 结构（ASIC-交换机-ASIC），规模达 1024 ASIC Pod | 交换机与计算节点共用同一光 I/O 标准，提供 1024 个双向信号，避免接口分裂；较 32 ASIC 基线提升约 10 倍 tokens/sec/cluster |
| Level 2：机架与光纤路由 | 交换侧与计算侧各配 32 个 1OU 托盘及 1 个 shuffle box | 全互连光纤先汇聚本机架 shuffle box，再跨机架直连，将布线复杂度隔离在机架内部 |
| Level 3：托盘机电热集成 | 集成冷板与内部歧管、ELSFP 激光器板、12V 转 3.3V 配电板、OCP 3.0 NIC SFF、CPU 板、DC-SCM 中介层及安全模块、2 块 CPO ASIC 板及光纤导向件 | 高密度机电热与光路共居 1OU 空间，装配公差与盲插可靠性要求极高 |
| Level 4：多芯片封装 | 加速器封装内集成 8 个光引擎 | 实现低时延低能耗跨机架通信，代价是模块不可独立更换、维修粒度上升至整包 |

## 热串扰仿真条件与同业路线对照

- 封装热串扰边界：面对高功耗 ASIC 紧邻光引擎的散热质疑，团队在环境温度 25 °C、界面导热材料（TIM）5.2 W/mK、冷却液流量 4.5 LPM 及对流式（impingement）冷板条件下完成热仿真，报告显示热串扰对光引擎工作的影响可忽略。
- 同业光互连路线分化：同期 OCP 平台上，Ayar Labs、Wiwynn 与 GUC 主推 CPO 加 ELSFP 外置光源路径（协同 Lumentum 激光器及 Genuine Optics 方案），而阿里云、华为与纳真科技等亦在推进 NPO（Near-Packaged Optics），作为传统可插拔光模块迈向全共封之前的过渡选项。

## 交叉核查与口径边界

- 性能口径说明：10 倍系统性能增益基于 32 ASIC 基线的通信受限场景评估得出，不代表所有计算受限负载均可线性外推。
- 仿真前提约束：热串扰可忽略属于特定冷板流量（4.5 LPM）与高导热 TIM（5.2 W/mK）下的仿真结果，尚未公开长期热循环老化与量产公差实测数据。
- 本工作台推断：决定该方案量产节奏的关键已转向 shuffle box 盲插光纤可维护性、跨封装良率责任界面以及 L10 托盘长期流道可靠性。

---

## 原文摘录与一手信源存证

> 光电共封装（CPO）过去几年已经从实验室逐步走进算力集群应用，但真正把它装进机架、跑起训练集群的工程验证仍是少数。
> — 原文摘录，PDF p.1；证据 `digest-material-c7c238b9948643d2780fbe54aeb566d13d84ba2b0e9f0386866455dc7efb0327-excerpt-1@1`

> 更大的模型需要更大的 Scale-up 域才能维持效率，例如 1024 ASIC 的 Scale-up Pod 相比所评估的最小配置 （32 ASIC），可实现约 10 倍的系统性能提升。对算力集群真正有意义的指标是每集群每秒 token 数（tokens/sec/cluster），Scale-up 域的大小直接决定这个数值。
> — 原文摘录，PDF p.1；证据 `digest-material-c7c238b9948643d2780fbe54aeb566d13d84ba2b0e9f0386866455dc7efb0327-excerpt-2@1`

> Level 1 要解决的问题是，随着AI集群规模扩大，需要把芯片层面超高密度的 CPO 光口连接，通过合理的工程设计，转化为物理层面上可管理、标准化的机柜间布线系统。拓扑选择是单级 Scale-up，即 ASIC-交换机-ASIC。随之而来的关键约束是：Scale-up 交换机必须在与计算节点相同的光 I/O 规格内提供 1024 个双向信号。让计算侧与交换侧共用同一套光 I/O 规格，避免规格分裂带来的互连复杂度。
> — 原文摘录，PDF p.2；证据 `digest-material-c7c238b9948643d2780fbe54aeb566d13d84ba2b0e9f0386866455dc7efb0327-excerpt-3@1`

一手材料：

- Wiwynn, Ayar Labs, and GUC Advance Co-Packaged Optics with Live Demonstration of Integrated Optical Compute System at OCP Global Summit 2026 · 纬颖科技 (Wiwynn) · [原站](https://www.wiwynn.com/news/wiwynn-ayar-labs-and-guc-advance-co-packaged-optics-with-live-demonstration-of-integrated-optical-compute-system-at-ocp-global-summit-2026) · [主体档案：Ayar Labs](../entities/companies/Ayar%20Labs.md) / [主体档案：纬颖科技](../entities/companies/%E7%BA%AC%E9%A2%96%E7%A7%91%E6%8A%80.md) · [NotebookLM](https://notebook.google.com/notebook/dcc9527e-5187-42d3-b3cf-5574086349ce) · [Drive](https://drive.google.com/file/d/1x89PMxij0lztLWL-oXuPlSWlemIFLC0j/view?usp=drivesdk)
  材料版本 `digest-material-d1ae5546d114a001d27928d26ee247a35eef1dd931faff2aadaf800b34aefe02@1`；获取方式 `http_html`。
  > San Jose, CA — October 13, 2026— Wiwynn, an innovative cloud IT infrastructure provider for data centers, Ayar Labs, the leader in co-packaged optics (CPO) solutions for AI scale-up, and Global Unichip Corp. — 原文提取
  > This demonstration marks a significant step forward from the companies' previous rack-level architecture collaboration, advancing to platform integration and functional validation. — 原文提取

归属与范围：完成来源分诊并归档Wiwynn官方发布的OCP 2026 CPO计算系统实物展示与实时遥测联合新闻通稿；核对单级Scale-up拓扑、机架内shuffle box布线与托盘液冷集成；现场完整演讲幻灯片与仿真散热指标保留缺口。

来源缺口：

- `unavailable`：Kinny Chen与Vishal Chandrasekar在OCP Global Summit 2026短距离光互连研讨会现场完整演讲幻灯片（slides）未公开发布下载全文，保留技术幻灯片原件缺口。
- `pending_verification`：仿真显示的25°C环境、4.5 LPM流量下对流式冷板可忽略光引擎热串扰结论，以及1024 ASIC相比32 ASIC实现10倍系统性能提升，保留为研制单位披露指标，尚未独立工程复核。

[返回赛道总览](../赛道总览.md#digest-c7c238b9948643d2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
