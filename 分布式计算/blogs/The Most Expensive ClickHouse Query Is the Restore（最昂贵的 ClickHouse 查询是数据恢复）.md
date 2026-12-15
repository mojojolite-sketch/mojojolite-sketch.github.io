---
title: "The Most Expensive ClickHouse Query Is the Restore（最昂贵的 ClickHouse 查询是数据恢复）"
type: blog_digest
sector: "分布式计算"
source: "Tigris Data"
published_at: "2026-07-16"
raw_sha256: "d15152c45fa5fade8ac2ec1adeafde98600378ffc037c83a7573f3584e111e8b"
material_version: "digest-material-d15152c45fa5fade8ac2ec1adeafde98600378ffc037c83a7573f3584e111e8b@1"
origin_url: "https://www.tigrisdata.com/blog/clickhouse-zero-egress/"
trigger_source: "Dropbox"
trigger_url: "https://www.tigrisdata.com/blog/clickhouse-zero-egress/"
trigger_title: "The Most Expensive ClickHouse Query Is the Restore"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.8546
doc_kind: "news"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-d15152c45fa5fade"></a>
# The Most Expensive ClickHouse Query Is the Restore（最昂贵的 ClickHouse 查询是数据恢复）

2026-07-16 · Tigris Data · 有来源缺口

[本地原件归档](../../../raw/d15152c45fa5fade8ac2ec1adeafde98600378ffc037c83a7573f3584e111e8b) · 固定材料版本 `digest-material-d15152c45fa5fade8ac2ec1adeafde98600378ffc037c83a7573f3584e111e8b@1` · [一手原站](https://www.tigrisdata.com/blog/clickhouse-zero-egress/)

## 观点
- 观点：零出口流量费对象存储消除自托管分析库灾备恢复的隐性账单，使冷数据回溯与定期演练从成本禁区变为零边际开销常态。
- 定义：Tigris Data 提出将 ClickHouse 备份与 30 天以上 TTL 冷分区切向 S3 兼容零出口费端点，按 AWS S3 出口价 \$0.09/GB 测算，50 TB 事故扫描与 500 TB 全量恢复分别免除约 \$4,500 与 \$45,000 带宽费。
- 背景与归属：Tigris Data 官方工程博客（作者 David Myriel）；利益披露：发布方为商业对象存储厂商，借 ClickHouse 痛点推广自家 S3 兼容服务。

## 架构替换与经济性边界

| 实体 | 事件/机制 | 量化口径 | 边界 |
|---|---|---|---|
| Tigris Data | 提供 S3 兼容对象存储端点（t3.storage.dev），免除数据读取出口费（zero egress） | 接入仅需替换 BACKUP TO S3 或 tiered storage_policy 的终端 URL 与密钥 | 利益披露方自身产品方案；2026-11-05 获 Dropbox 以 \$350M 现金收购并纳入 DBX Agent Cloud |
| AWS S3 | 传统自托管 ClickHouse 异地备份与冷分区默认存储目标，跨云读取按出口流量计费 | 出口单价 \$0.09/GB；扫描 50 TB 费约 \$4,500，恢复 500 TB 费约 \$45,000 | 仅在自托管环境（如 Hetzner、OVH 或自建机房）跨云回读时触发高额出口账单 |
| ClickHouse（自托管开源版） | 通过 BACKUP TABLE TO S3 与 TTL 30 天冷热分层将近线数据留存本地 NVMe、冷分区沉降对象存储 | 30 天热窗口留存本地盘，超期自动迁移至冷卷并配合本地缓存盘吸收重复读 | 仅适用于单机冷层与备份恢复；严禁让多副本通过普通对象存储共享磁盘 |
| ClickHouse Cloud | 构建共享元数据表引擎 SharedMergeTree 以支持多副本共享对象存储 | 云端托管专属引擎，未下放至自托管开源版 | 本工作台核查：原入库标签关联的 Meta 与 Microag 在一手全文中均未出现，属上游标签噪声 |

本工作台推断：冷数据读取边际成本归零后，自托管集群（Hetzner、OVH 等裸金属方案）在审计回溯与月度灾备演练上的总拥有成本（TCO）进一步下探，削弱了云厂商借高额出口费锁定存量数据的商业壁垒。

---

## 原文摘录与一手信源存证

> If you self-host ClickHouse, you probably run it on Hetzner, OVH, or your own hardware.
> — 原文摘录，文字段落 1；证据 `digest-material-d15152c45fa5fade8ac2ec1adeafde98600378ffc037c83a7573f3584e111e8b-excerpt-1@2`

一手材料：

- The Most Expensive ClickHouse Query Is the Restore · Tigris Data · [原站](https://www.tigrisdata.com/blog/clickhouse-zero-egress/) · [主体档案：Dropbox](../entities/companies/Dropbox.md) / [主体档案：Tigris Data](../entities/companies/Tigris%20Data.md) · [本地原件](../../../raw/b8ad54030dd808534d483da45905a16833674dfaf76391e4625512ed607b7e8e)
  材料版本 `digest-material-b8ad54030dd808534d483da45905a16833674dfaf76391e4625512ed607b7e8e@1`；获取方式 `http_full_text`。
  > anything. A full restore of a 500 TB backup costs about \$45,000 at list price. — 原文提取
  > your backups and cold tier, and don't ask replicas to share a disk. — 原文提取

归属与范围：已穿透并核实 Tigris Data 官方工程博客原文（2026-07-16，作者 David Myriel）。核查发现两项关键背景与边界：1）文章实际发布主体为对象存储公司 Tigris Data（后续于 2026-11-05 获 Dropbox 以 \$350M 现金收购并整合入 DBX Agent Cloud），原文未提及 Meta 或 Microag；2）原文明确限定该方案适用于单机冷数据分层与全量/增量备份恢复，不可替代 ClickHouse Cloud 专有的 SharedMergeTree 共享元数据多副本引擎。

来源缺口：

- `conflict`：原入库元数据标注一手发布主体为 Dropbox，且关联 Meta 与未决问题「Robotics startup Microag」；经穿透一手全文核实，真实发布方为 Tigris Data（Dropbox 于 2026-11-05 才宣布以 \$350M 收购 Tigris Data），且原文未提及 Meta 或 Microag。
- `not_disclosed`：文章给出 AWS S3 按 \$0.09/GB 计算的 50 TB（\$4,500）与 500 TB（\$45,000）出口带宽费对照，但未披露 Tigris Data 自身静态存储单价、API 请求费及大规模并发恢复时的吞吐上限。

[返回赛道总览](../赛道总览.md#digest-d15152c45fa5fade) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
