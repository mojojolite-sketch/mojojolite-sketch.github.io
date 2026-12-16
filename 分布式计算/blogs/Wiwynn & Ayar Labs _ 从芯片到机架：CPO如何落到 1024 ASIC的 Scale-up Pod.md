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

- 观点：单级1024 ASIC CPO Scale-up Pod较32 ASIC配置提升约10倍性能，落地难点集中在机架布线与热管理。
- 定义：Co-Packaged Optics（CPO）将8个光引擎合封入多芯片封装，配合ELSFP外置激光器支撑跨机架光互连。
- 背景与归属：OCP Global Summit 2026技术发布；利益披露：Wiwynn、Ayar Labs与GUC联合展示生态方案。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Wiwynn & Ayar Labs | 从芯片到机架：CPO如何落到 1024 ASIC](assets/auto_pdf_c7c238b9_p1.webp)
![原论文 p.2 · Scale-up Pod](assets/auto_pdf_c7c238b9_p2.webp)
![原论文 p.3 · 托盘层：光学、供电、散热与控制的集成](assets/auto_pdf_c7c238b9_p3.webp)
![原论文 p.4 · 把光引擎放在高发热芯片旁边，最直接的质疑是热串扰是否会损坏光路。仿真显示热串扰对光引](assets/auto_pdf_c7c238b9_p4.webp)
<!-- primary-visual-gallery:end -->

## 四层系统架构：从集群拓扑到多芯片封装

在OCP Global Summit 2026上，Wiwynn（Kinny Chen）与Ayar Labs（Vishal Chandrasekar）发表Open Rack-Scale Optical Infrastructure for AI Scale-Up with Co-Packaged Optics方案，并与GUC共同完成实时遥测演示。架构按四个物理层级拆解1024 ASIC Scale-up Pod的工程落地：

### Level 1：集群拓扑与光口收敛

- 核心指标围绕每集群每秒token输出（tokens/sec/cluster），1024 ASIC的Scale-up Pod相比最小评估配置（32 ASIC）可带来约10倍系统性能提升。
- 拓扑采用单级Scale-up结构（ASIC-交换机-ASIC）。关键工程约束在于：Scale-up交换机必须在与计算节点完全一致的光I/O规格内提供1024个双向信号，使计算侧与交换侧共用同一光I/O标准，避免接口规格分裂。

### Level 2：机架与光纤路由拓扑

- 交换侧机架配置32个1OU Scale-up交换机托盘及1个shuffle box；计算侧机架同样配置32个1OU计算托盘及对应shuffle box。
- 全互连路由通过机架内收敛：各托盘内ASIC与交换机的光纤先汇聚至本机架shuffle box，再通过双方shuffle box输出端实现跨机架直连，将全互连复杂度隔离在机架内部。

### Level 3：托盘级机电热与光路集成

- 单托盘集成部件涵盖冷板与内部歧管、ELSFP外置激光器板、12V转3.3V配电板、OCP 3.0 NIC SFF网卡、CPU板、DC-SCM中介层与DC-SCM安全控制模块、2块CPO ASIC板，以及机箱内光纤线缆与导向部件。

### Level 4：多芯片封装与热串扰边界

- 在加速器多芯片封装内部集成8个光引擎，用于承接跨机架高基数、低时延与低能耗Scale-up通信；同时带来近芯片散热及模块不可独立更换的可维修性负担。
- 针对高功耗ASIC邻近光引擎的发热质疑，团队在环境温度25 °C、界面导热材料5.2 W/mK、流量4.5 LPM与对流式（impingement）冷板条件下完成热仿真，结论显示热串扰对光引擎工作的影响可忽略。

## 同业技术路线与产业分工对照

同期OCP平台呈现多条光互连路径分化：Ayar Labs与Wiwynn、GUC主推CPO与ELSFP分离式外置光源路线（配合Lumentum外置激光器及Genuine Optics全栈互连进展），而阿里云、华为与纳真科技等方案亦在推进NPO（Near-Packaged Optics）作为可插拔光模块向全共封演进的过渡方案。

## 交叉核查与口径边界

本工作台核查指出，10倍系统性能增益基于32 ASIC基线的通信受限场景评估得出，而热串扰可忽略属于特定冷板流量（4.5 LPM）与TIM（5.2 W/mK）下的仿真结论。本工作台推断，Wiwynn与Ayar Labs将该方案工程化至量产的关键障碍，已从光学链路稳定性转向shuffle box盲插光纤可维护性、跨封装良率责任划分及L10托盘在标准机柜公差内的长期流道可靠性。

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
