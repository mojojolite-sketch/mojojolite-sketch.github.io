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
- 观点：==Cadence ESUN Controller IP已达Available商用==。
- 定义：Scale-Up Ethernet（纵向以太网）ESUN-ready（OCP超节点）Controller IP（控制器），含FEC（纠错）。
- 背景与归属：Cadence Design Systems博客（2026-07-30）。

## 命题界定、主旨定义与操作框架
Ecosystem Ramps（生态提速）为动词。4字节ESUN头替代传统IP头→降开销并支持100G–1.6T与2–32条VC。本工作台核查：未披露纳秒时延、门数或客户。本工作台推断：Cadence并行推进UALink与ESUN以覆盖双路线。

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
