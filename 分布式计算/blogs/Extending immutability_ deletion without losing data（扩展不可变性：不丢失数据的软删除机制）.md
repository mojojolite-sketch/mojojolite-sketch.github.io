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
- 观点：==对象存储Tigris软删防复活（7-90天）==，防Agent误删。
- 定义：Tigris软删指迁元数据至独立keyspace作GC根，写须新于删。
- 背景与归属：Tigris Data（2026-08-11）自述，无三方实测。

<!-- primary-visual-gallery:begin -->
![原站图表 · FIG 01 DeleteObject writes a delete marker](assets/auto_web_5308c9bc_fig1.webp)
![原站图表 · FIG 02 fork at any version timestamp to see the bucket's past](assets/auto_web_5308c9bc_fig2.webp)
![原站图表 · FIG 03 delete moves the metadata record to the soft-delete keyspace](assets/auto_web_5308c9bc_fig3.webp)
![原站图表 · FIG 04 two regions write to one key at the same time](assets/auto_web_5308c9bc_fig4.webp)
![原站图表 · FIG 05 replication records are timestamped in Unix nanoseconds](assets/auto_web_5308c9bc_fig5.webp)
![原站图表 · FIG 06 the tombstone is what a stale write must beat](assets/auto_web_5308c9bc_fig6.webp)
<!-- primary-visual-gallery:end -->

## 机制与结果
| 实体 | 事件/机制 | 量化口径 | 边界 |
|---|---|---|---|
| Tigris | 软删移元数据至独立keyspace→保GC根→==支持桶级恢复== | 默认7天，上限90天 | 基于FoundationDB；2026-11并入Dropbox（本工作台核查） |
| Tigris | 跨区纳秒时间戳→写须严新于删除（t_w>t_d）→==防乱序复活== | Unix纳秒，同戳判败 | 不替代备份；原文未涉Meta/OpenAI/Mark Chen（本工作台核查） |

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
