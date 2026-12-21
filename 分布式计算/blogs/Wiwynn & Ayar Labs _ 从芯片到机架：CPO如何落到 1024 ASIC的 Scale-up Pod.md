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

- 观点：==Wiwynn、Ayar Labs 与 GUC 将 1024-ASIC CPO 推进至实机遥测验证，较 32-ASIC 提速约 10 倍==；量产瓶颈转向盲插光纤维护与封装良率归责。
- 定义：共封装光学（CPO）在多芯片封装内合封 8 颗光引擎配 ELSFP 外置激光源，支撑跨机架 AI Scale-up 光互连。
- 背景与归属：2026-10-13 于 OCP Global Summit 发布，Wiwynn、Ayar Labs 与 GUC 三方商业生态联合披露。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Wiwynn & Ayar Labs | 从芯片到机架：CPO如何落到 1024 ASIC](assets/auto_pdf_c7c238b9_p1.webp)
![原论文 p.2 · Scale-up Pod](assets/auto_pdf_c7c238b9_p2.webp)
![原论文 p.3 · 托盘层：光学、供电、散热与控制的集成](assets/auto_pdf_c7c238b9_p3.webp)
![原论文 p.4 · 把光引擎放在高发热芯片旁边，最直接的质疑是热串扰是否会损坏光路。仿真显示热串扰对光引](assets/auto_pdf_c7c238b9_p4.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

AI Scale-up 向千卡扩张撞上两重瓶颈：电铜跨柜高频衰减且功耗失控；可插拔光模块密度见顶，阿里云、华为、纳真科技推进的 NPO（近封装光学）仍属过渡。OCP Global Summit（开放计算全球峰会，数据中心开放硬件大会）2026 上，Wiwynn、Ayar Labs 与创意电子 GUC（GLOBAL UNICHIP CORP.，CORP 指法人简称，先进 ASIC 代工，与 Wiwynn 同以 Taiwan——台湾地区——为枢纽）发布 GUC Advance Co-Packaged Optics（三方共封光学里程碑），经 Live Demonstration（实机动态演示）展示 Integrated Optical Compute System（集成光学计算系统，落地 ORV3 托盘）。

架构在多芯片封装 MCP（Multi-Chip Package，同基板集成算力芯片与光模块）内合封 8 颗 TeraPHY 光引擎 OEs（Optical Engines，负责封装内高速光电转换），由外置 ELSFP 光源 SuperNova（Ayar Labs 高功率多波长外置激光模块，隔离热源便于更换）供光：

铜互连跨柜衰减且单级千卡全互连布线爆炸 → 机架内托盘光纤先汇聚至 shuffle box 再跨柜直连，交换与计算共用 1024 双向光 I/O → ==1024-ASIC Pod 较 32-ASIC 基线实现约 10 倍集群吞吐跃升==（失效边界：限定于通信受限场景，对盲插光纤洁净度与机柜公差极敏感）。

## 四层配置参数与口径边界

| 架构层 / 验证项 | 工程配置与实测指标 | 边界与风险 |
| --- | --- | --- |
| Level 1–2 拓扑与路由 | 32×1OU 交换托盘 + 32×1OU 计算托盘 + 双侧 shuffle box 单级直连 | 复杂度隔离于柜内，但盲插维护与 L10/L11 公差压力大 |
| Level 3–4 托盘与热仿真 | 含冷板、ELSFP、12V/3.3V 配电、OCP 3.0 NIC、DC-SCM 与 2 块 CPO 板；25 °C / 5.2 W/mK TIM / 4.5 LPM 对流冷板下热串扰可忽略 | OEs 合封于 MCP 不可独立更换，跨封装良率归责复杂 |
| 实机遥测与维护 | 轮询 TX 加热器调谐、眼高/OMA/ER 与 OE/ELSFP 温度，展示可拆卸 FAU | 单托盘展台难覆盖千卡长期流道可靠性 |

高功耗 ASIC 紧邻光引擎易致热漂移 → 闭环调谐追踪 TX 加热器配对流冷板与可拆 FAU → ==实机眼高、OMA 与 ER 稳定，仿真热串扰可忽略==（边界：依赖 4.5 LPM 与 5.2 W/mK TIM）。

## 交叉核查与口径边界

| 核查项 | 发布口径 | 一手核查与边界（本工作台核查） |
| --- | --- | --- |
| 性能与热仿真 | 提速 10 倍、热串扰可忽略 | 本工作台核查：10 倍基于 32-ASIC 通信受限基线；热串扰限定于特定仿真条件。 |
| 利益与量产门槛 | 强调超大规模就绪度 | 本工作台推断：Wiwynn 等系 Ayar Labs 战略投资方；量产卡在封装良率分责与盲插运维。 |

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
