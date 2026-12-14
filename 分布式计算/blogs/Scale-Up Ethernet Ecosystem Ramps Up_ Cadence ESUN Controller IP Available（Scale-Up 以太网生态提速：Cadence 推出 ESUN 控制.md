---
title: "Scale-Up Ethernet Ecosystem Ramps Up: Cadence ESUN Controller IP Available（Scale-Up 以太网生态提速：Cadence 推出 ESUN 控制器 IP）"
type: blog_digest
sector: "分布式计算"
source: "Cadence Design Systems"
published_at: "2026-07-30"
raw_sha256: "bca14b4e47fa2faf8ae7623f03f71c95b70e2a5ded4c1b1733a72e51df66d5ad"
material_version: "digest-material-bca14b4e47fa2faf8ae7623f03f71c95b70e2a5ded4c1b1733a72e51df66d5ad@1"
origin_url: "https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available"
trigger_source: "Cadence Design Systems"
trigger_url: "https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available"
trigger_title: "Scale-Up Ethernet Ecosystem Ramps Up: Cadence ESUN Controller IP Available"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.989
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "interconnect_networking", "pattern_id": "high_radix_ethernet_ib", "system": "Cadence ESUN Controller IP", "entity": "Cadence Design Systems", "mechanism": "在 100G 至 1.6T 多速率以太网 MAC 上集成 4-byte ESUN/UFH 报头、纳秒级本地 LLR、2 至 32 虚拟通道 CBFC 与 RS(272, 257+1) 低延迟 FEC（支持软件可选交织），适配 224G SerDes。", "metric_or_tradeoff": "报头开销由 28 至 48 bytes 降至 4 bytes，单端口支持 1x1.6T/2x800G/4x400G/4x200G；但尚未公开端到端纳秒延迟实测与硅片面积数据。", "source_url": "https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available"}]
---

<a id="digest-bca14b4e47fa2faf"></a>
# Scale-Up Ethernet Ecosystem Ramps Up: Cadence ESUN Controller IP Available（Scale-Up 以太网生态提速：Cadence 推出 ESUN 控制器 IP）

2026-07-30 · Cadence Design Systems · 有来源缺口

[本地原件归档](../../../raw/bca14b4e47fa2faf8ae7623f03f71c95b70e2a5ded4c1b1733a72e51df66d5ad) · 固定材料版本 `digest-material-bca14b4e47fa2faf8ae7623f03f71c95b70e2a5ded4c1b1733a72e51df66d5ad@1` · [一手原站](https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available)

## 观点
- 观点：Cadence 推出 ESUN-ready 控制器 IP，标志开放以太网正式向 AI 机柜内 Scale-Up 互连渗透，但其商业落地仍待实测延迟与流片客户验证。
- 定义：该 IP 面向 OCP 主导的 Scale-Up Ethernet 协议，集成低延迟 FEC、LLR 与 CBFC，目前缺失片间纳秒级实测基准与量产客户披露。
- 背景与归属：Cadence 官方 IP 博客发布，属硅 IP 供应商产品宣发（利益披露：推广自研接口 IP）。

## ESUN 协议层的三项低延迟改造
下一代 AI 工厂对 XPU 之间的 Scale-Up 互连提出可预测延迟、高有效带宽与无损传输要求。ESUN（Ethernet for Scale-up Networking）由 OCP（Open Compute Project）开放工作组主导，与 Ultra Ethernet Consortium（UEC）思路相通，在以太网基础上引入三项面向 AI 通信的改造：
- 链路级重传（LLR，Link-Level Retry）：在纳秒级完成本地链路差错恢复，避免上升为端到端重传。
- 基于信用的流控（CBFC，Credit-Based Flow Control）：在虚拟通道级别管理流量，在维持无损传输的同时消除队头阻塞（Head-of-Line Blocking）。
- 报头精简优化：标准以太网每个数据包携带 28 至 48 bytes 的 IP 相关报头开销，ESUN 将其替换为紧凑的 4-byte ESUN 报头，同时保留流量优先级、拥塞信号与负载均衡能力。对于以小包、高频、延迟敏感传输为主的 XPU 集合通信，该改动可直接提升有效带宽利用率并收敛尾延迟。

## Cadence ESUN Controller IP 规格与物理层适配
Cadence 基于其既有高速以太网控制器 IP 产品线，推出面向下一代 AI Scale-Up 网络的 ESUN-ready Controller IP，将 ESUN 链路层、多速率 MAC 与 RS-FEC 集成于低面积架构中：

| 模块 | 关键规格参数 | 工程作用 |
|---|---|---|
| 速率与物理层 | 100G 至 1.6T 灵活多速率架构，对接 224G SerDes | 覆盖从单通道到高密度 XPU 端口配置 |
| 1.6T 多速率 MAC | 至多 4 条独立 400G 通道，支持 1x1.6T、2x800G、4x400G、4x200G 模式，基础配置外可额外扩展至多 4 条 200G 通道 | 适配不同芯片封装与端口拆分形态 |
| ESUN 链路层 | 每端口 PFC、可配置重放缓冲区的 LLR、支持 2 至 32 个虚拟通道（VC）的 CBFC、支持紧凑 ESUN 与 UFH 报头成帧 | 实现无损以太网与细粒度虚拟通道调度 |
| 集成 RS-FEC | 内置低延迟 FEC，包含 RS(272, 257+1) 与软件可选交织（Software Selectable Interleaving） | 针对最低延迟与最小硅片面积进行平衡 |

## 生态位与多标准并行的工程含义
本工作台核查：OCP 于 2025 年 10 月成立 ESUN 工作组，参与方涵盖 AMD、Arista、ARM、Broadcom、Cisco、HPE Networking、Marvell、Meta、Microsoft、Nvidia 与 OpenAI，重点协调 L2/L3 以太网成帧、交换流水线与多厂商互操作，并与 OCP SUE-T（传输层）及 UEC 形成衔接。

本工作台推断：Cadence 此前已推出 3nm UALink 200G IP，此次补齐 ESUN Controller IP 后，在开放 Scale-Up 领域形成 UALink 与 ESUN 并行供货格局。对于芯片设计团队而言，ESUN 允许在机柜内复用以 224G SerDes 为基础的以太网物理层与交换机供应链；但在缺乏公开片间纳秒级实测延迟与面积开销数据的前提下，ESUN 相对原生内存语义协议（UALink / NVLink）的真实端到端延迟差距仍需等待量产硅片验证。

## 交叉核查与口径边界
| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 延迟与面积基准 | 称支持纳秒级 LLR 恢复与最小硅片面积 | 本工作台核查：博文未给片间端到端纳秒延迟实测值与等效门数/面积数据 |
| 客户与商业化 | 文末引导联系销售评估 ESUN Controller IP | 本工作台核查：未披露流片客户名单、量产节点及 IP 授权收入占比 |
| 实体归属纠偏 | 标题含 Ecosystem Ramps Up | 本工作台核查：系统初筛匹配的 Ramp 为动词误识别，与金融科技公司 Ramp 无关 |
| 多标准路线并存 | 强调 ESUN 面向 AI 工厂 Scale-Up 互连 | 本工作台核查：Cadence 同期亦提供 3nm UALink 200G IP，并行覆盖两类开放 Scale-Up 协议 |

---

## 原文摘录与一手信源存证

> Cadence 官方 IP 博客介绍 ESUN-ready 控制器 IP，内置低延迟 FEC（如 RS(272, 257+1)）与软件可选交织以实现低延迟与无损以太网能力；博文中未披露具体量产流片客户名单、授权收入占比或片间纳秒级实测基准数据。
> — 原文摘录，文字段落 1；证据 `digest-material-bca14b4e47fa2faf8ae7623f03f71c95b70e2a5ded4c1b1733a72e51df66d5ad-excerpt-1@2`

一手材料：

- Scale-Up Ethernet Ecosystem Ramps Up: Cadence ESUN Controller IP Available · Cadence Design Systems · [原站](https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available) · [主体档案：Cadence Design Systems](../entities/companies/Cadence%20Design%20Systems.md) / [主体档案：Cadence SoC and IP Blogs](../entities/companies/Cadence%20SoC%20and%20IP%20Blogs.md) · [本地原件](../../../raw/bca14b4e47fa2faf8ae7623f03f71c95b70e2a5ded4c1b1733a72e51df66d5ad)
  材料版本 `digest-material-bca14b4e47fa2faf8ae7623f03f71c95b70e2a5ded4c1b1733a72e51df66d5ad@1`；获取方式 `tg_approved_source_update`。
  > Cadence 官方 IP 博客介绍 ESUN-ready 控制器 IP，内置低延迟 FEC（如 RS(272, 257+1)）与软件可选交织以实现低延迟与无损以太网能力；博文中未披露具体量产流片客户名单、授权收入占比或片间纳秒级实测基准数据。 — 原文提取

归属与范围：已通过网页检索核实 Cadence Community 官方 SoC and IP 博客一手原文（2026-07-30），提取 ESUN 协议改造要点与 Cadence ESUN Controller IP 完整规格（100G–1.6T、224G SerDes、LLR、CBFC 2–32 VC、4-byte 报头、RS(272, 257+1)）。同时完成实体纠偏：系统初筛匹配的未覆盖主体 Ramp 源自英文标题动词短语 Ramps Up，与金融科技公司 Ramp 无关，故 entity\_profiles 留空。博文未披露量产流片客户、授权收入占比及片间纳秒级实测延迟数据，已计入 gaps。

来源缺口：

- `not_disclosed`：原文未披露 Cadence ESUN Controller IP 的具体量产流片客户名单、合作工艺节点或设计导入（Design Win）数量。 [线索](https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available)
- `not_disclosed`：原文未披露片间端到端纳秒级实测延迟基准、吞吐效率对比数据以及控制器的具体硅片面积或等效门数。 [线索](https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available)
- `not_disclosed`：原文未披露该控制器 IP 的授权定价模式或对 Cadence IP 业务收入的贡献占比。 [线索](https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available)

[返回赛道总览](../赛道总览.md#digest-bca14b4e47fa2faf) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
