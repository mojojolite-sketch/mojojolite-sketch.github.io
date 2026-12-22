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
- 观点：==零出口费对象存储消除ClickHouse备份演练账单顾虑==。
- 定义：自建ClickHouse（列式分析数据库）将冷分层与备份迁往零出口费S3的方案。
- 背景与归属：Tigris Data工程博客（2026年11月被Dropbox以\$350M收购）。

## 触发起因与主体业务锚定
- 成本痛点：不少团队在Hetzner（德国裸金属托管商）或OVH（欧洲裸金属服务商）自建ClickHouse，却将备份与超30天TTL冷分区存入AWS S3。AWS收取\$0.09/GB出口费→故障扫描50 TB需约\$4,500，整库恢复500 TB备份约\$45,000，导致团队跳过演练直到宕机。
- 平替路径：Tigris提供S3兼容端点（`t3.storage.dev`，前5 GB免费、零出口费），通过BACKUP（内置对象存储备份命令）直写快照，并在建表时配置TTL时间戳加INTERVAL（时间间隔子句）30 DAY TO VOLUME（逻辑存储卷）'cold'及SETTINGS（表级参数块）storage_policy = 'tiered'，免改查询即可把冷读与灾备出口费归零。

## 技术边界与架构取舍
- 热层驻留本地：高频热数据应留在本地NVMe固态盘保持微秒级延迟，对象存储仅承担冷分层与备份。
- 避开开源零拷贝复制：开源S3零拷贝复制依赖Keeper（元数据协调服务）维护引用计数，合并与变更期间易发竞态→导致数据块误删或残留孤儿文件，自22.8版本已默认禁用。ClickHouse Cloud为此重写了SharedMergeTree（云端共享表引擎），自建用户宜坚持标准副本加分层备份。

## 交叉核查与口径边界
- 本工作台核查：原文由商业厂商Tigris撰写，具获客立场，未提供与R2或B2的同口径实测；上游卡片的Meta与Microag标签原文未出现。
- 本工作台推断：对高频回扫冷分区或定期百TB演练的团队，零出口费收益高于存储单价差，切换前需压测跨机房首字节延迟。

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
