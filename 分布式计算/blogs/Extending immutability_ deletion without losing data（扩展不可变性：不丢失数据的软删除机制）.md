---
title: "Extending immutability: deletion without losing data（扩展不可变性：不丢失数据的软删除机制）"
type: blog_digest
sector: "分布式计算"
source: "Tigris Data"
published_at: "2026-08-11"
raw_sha256: "5308c9bc53e7d05bfc4e80447518e7f79c89687a6110e2df82dc7498acf3aec8"
material_version: "digest-material-5308c9bc53e7d05bfc4e80447518e7f79c89687a6110e2df82dc7498acf3aec8@1"
origin_url: "https://www.tigrisdata.com/blog/soft-delete-deep-dive/"
trigger_source: "Dropbox"
trigger_url: "https://www.tigrisdata.com/blog/soft-delete-deep-dive/"
trigger_title: "Extending immutability: deletion without losing data"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.9696
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-5308c9bc53e7d05b"></a>
# Extending immutability: deletion without losing data（扩展不可变性：不丢失数据的软删除机制）

2026-08-11 · Tigris Data · 有来源缺口

[本地原件归档](../../../raw/5308c9bc53e7d05bfc4e80447518e7f79c89687a6110e2df82dc7498acf3aec8) · 固定材料版本 `digest-material-5308c9bc53e7d05bfc4e80447518e7f79c89687a6110e2df82dc7498acf3aec8@1` · [一手原站](https://www.tigrisdata.com/blog/soft-delete-deep-dive/)

## 观点
- 观点：==全局多活对象存储 Tigris 通过将删除对象的元数据迁入独立 keyspace 作为垃圾回收（GC）根、并辅以跨区纳秒时间戳排序，在保==留 S3 语义的前提下实现了对象与整桶级 7–90 天可撤销软删除；这一设计直击勒索软件加密清除与 AI Agent 误删生产数据两大高频事故。
- 定义：软删除（Soft Delete）指执行 DELETE 时保留底层对象字节，并将元数据移入隐藏回收区待留存期满后再安全擦除。
- 背景与归属：Tigris Data 官方工程博客（2026-08-11，后于 2026-11 并入 Dropbox），属产品架构自述，未附第三方压测报告。

<!-- primary-visual-gallery:begin -->
![原站图表 · FIG 01 DeleteObject writes a delete marker](assets/auto_web_5308c9bc_fig1.webp)
![原站图表 · FIG 02 fork at any version timestamp to see the bucket's past](assets/auto_web_5308c9bc_fig2.webp)
![原站图表 · FIG 03 delete moves the metadata record to the soft-delete keyspace](assets/auto_web_5308c9bc_fig3.webp)
![原站图表 · FIG 04 two regions write to one key at the same time](assets/auto_web_5308c9bc_fig4.webp)
![原站图表 · FIG 05 replication records are timestamped in Unix nanoseconds](assets/auto_web_5308c9bc_fig5.webp)
![原站图表 · FIG 06 the tombstone is what a stale write must beat](assets/auto_web_5308c9bc_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与分布式软删除机制
- 为何桌面回收站在多活对象存储中失效：Windows/macOS 回收站本质是单机单写场景下的元数据移动，无需搬运磁盘数据块；但 Tigris 底层是跨地域多活（geo-replicated active-active）数据库，任意区域可并发读写同一对象。若直接挪走元数据而不留痕迹，当区域 A 写入与区域 B 删除在复制途中并发交错时，极易引发对象「幽灵复活」或命名冲突。
- 独立 keyspace 迁移与 GC 根机制：Tigris 在 `DeleteObject` 时跳过简单删除标记，直接把对象元数据副本连同删除时间戳迁入独立软删除命名空间（同一键多次删除会生成多条带独立时间戳的记录），同时留存墓碑（tombstone）标定删除位点。由于软删除区元数据仍被视为垃圾回收根（GC root，即阻止底层存储块被回收的活跃引用），普通 `ListObjectsV2` 不会展示它们，但底层字节在留存期内（默认 7 天、最长 90 天）完好无损；执行 `RestoreObject` 只需把元数据移回原位即可瞬间复原。
- 跨区并发冲突裁决：面对跨地域（如芝加哥 ORD 与阿什本 IAD）并发写入与删除的乱序复制，系统依赖全局单调纳秒级 Unix 时间戳判定因果——只有严格新于删除时间戳的写入（`t_w > t_d`）才能覆盖生效，过期或同戳写操作直接判败，杜绝旧副本跨区同步导致已删对象复活。

## 高层 API 抽象与典型生产场景
- 对象与整桶级操作接口：开发者可通过 `RetentionDays` 配置留存天数（0 表示默认 7 天），调用 `ListSoftDeletedObjects` 检索回收区版本，通过 `PermanentlyDeleteObject` 提前彻底清除指定版本；对开启软删除的桶调用 `ForceDeleteBucket` 后，仍可通过 `ListSoftDeletedBuckets` 与 `RestoreBucket` 一键复原整桶。
- 两类防线与能力选型：其一应对勒索软件（攻击者拖库后删源勒索时，运维可直接忽略勒索并一键恢复）；其二兜底 AI Agent 误操作（Agent 执行过宽 `--recursive` 清理生产数据时快速回滚）。若业务侧重事前环境隔离（区别于事后恢复），应选用 Tigris 的桶分叉（Bucket Forking）——但桶分叉须建桶前开启，软删除则可随时在控制台对存量桶启用。

## 工程边界与交叉核查
- 不可逆操作红线：官方明确警告，若对未开启软删除的桶调用 `ForceDeleteBucket`，数据将永久销毁且官方支持无法挽回；此外，软删除留存期满后后台会自动安全擦除，因此不能替代跨账号独立冷备份。
- 本工作台核查：原稿为架构原理解析，未披露启用软删除后的元数据存储开销、跨区复制延迟分布与极端时钟偏移容错测试数据；旧入库分诊标签关联的 Meta/OpenAI 实体与本文无实质内容交集。

---

## 原文摘录与一手信源存证

> Tigris has a pretty advanced replication scheme for writes. What happens when you actually need to delete things?
> — 原文摘录，文字段落 1；证据 `digest-material-5308c9bc53e7d05bfc4e80447518e7f79c89687a6110e2df82dc7498acf3aec8-excerpt-1@2`

一手材料：

- Extending immutability: deletion without losing data · Tigris Data · [原站](https://www.tigrisdata.com/blog/soft-delete-deep-dive/) · [主体档案：Dropbox](../entities/companies/Dropbox.md) / [主体档案：Tigris Data](../entities/companies/Tigris%20Data.md) · [本地原件](../../../raw/c2befbdfec9148b15137256604c317c8f961771573536c3f264d0553ad97405a)
  材料版本 `digest-material-c2befbdfec9148b15137256604c317c8f961771573536c3f264d0553ad97405a@1`；获取方式 `http_full_text`。
  > once was, but how do you let people undo an accidental delete? — 原文提取
  > and what this gives you in terms of using object storage today. — 原文提取

归属与范围：已读取 tigrisdata.com 一手工程博客全文（作者 Xe Iaso，发布于 2026-08-11）。核查确认原文独立发布主体为 Tigris Data（Dropbox 于 2026 年 11 月完成对其收购），且原库分诊标签中出现的 Meta、OpenAI 与 Mark Chen 均未在正文提及。

来源缺口：

- `conflict`：原入库分诊摘要将一手发布主体标注为 Dropbox 并关联 Meta、OpenAI、Mark Chen；核验一手原文（2026-08-11）确认发布方为 Tigris Data（Dropbox 于 2026-11-05 宣布并于 2026-11-17 完成收购 Tigris Data），且正文中未出现 Meta、OpenAI 或 Mark Chen。 [线索](https://www.tigrisdata.com/blog/soft-delete-deep-dive/)

[返回赛道总览](../赛道总览.md#digest-5308c9bc53e7d05b) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
