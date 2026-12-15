---
title: "You can run git on object storage if you re-make packfiles（重构 Packfile 格式实现对象存储原生运行 Git）"
type: blog_digest
sector: "分布式计算"
source: "Tigris Data"
published_at: "2026-09-15"
raw_sha256: "b42a3cf5d78aac8ac6c3b82bf67a22bafa5b9a8e3a453f43f41ff08c778ff5b7"
material_version: "digest-material-b42a3cf5d78aac8ac6c3b82bf67a22bafa5b9a8e3a453f43f41ff08c778ff5b7@1"
origin_url: "https://www.tigrisdata.com/blog/objgit-packfiles/"
trigger_source: "Dropbox"
trigger_url: "https://www.tigrisdata.com/blog/objgit-packfiles/"
trigger_title: "You can run git on object storage if you re-make packfiles"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.9639
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "capex_orbital_frontier", "pattern_id": "neocloud_rpo_take_or_pay", "system": "objgit Seek-Native Packfile Storage", "entity": "Tigris Data", "mechanism": "用分离的二进制 .cue 索引与上限 128MiB 的 zstd 压缩 .bin 数据块替代传统 mmap Packfile，将 delta 与基础对象解耦以支持精确 HTTP Range 字节读取。", "metric_or_tradeoff": "对象存储 Git 推拉速度较文件系统适配层提升 4.5x 至 14.6x；发布时暂未支持鉴权、后台 compaction 与 Git LFS。", "source_url": "https://www.tigrisdata.com/blog/objgit-packfiles/"}]
---

<a id="digest-b42a3cf5d78aac8a"></a>
# You can run git on object storage if you re-make packfiles（重构 Packfile 格式实现对象存储原生运行 Git）

2026-09-15 · Tigris Data · 有来源缺口

[本地原件归档](../../../raw/b42a3cf5d78aac8ac6c3b82bf67a22bafa5b9a8e3a453f43f41ff08c778ff5b7) · 固定材料版本 `digest-material-b42a3cf5d78aac8ac6c3b82bf67a22bafa5b9a8e3a453f43f41ff08c778ff5b7@1` · [一手原站](https://www.tigrisdata.com/blog/objgit-packfiles/)

## 观点
- 观点：Tigris Data重构Packfile将对象存储Git吞吐提升4.5至14.6倍，为AI智能体无磁盘状态底座提供关键工程验证。
- 定义：Tigris Data工程师Xe Iaso于2026-09-15发布objgit自定义分片Packfile格式，以分离索引与zstd压缩消除对象存储随机读放大。
- 背景与归属：发布方Tigris Data（2026年11月并入Dropbox）；场景与利益：官方工程博客兼开源组件推广。

<!-- primary-visual-gallery:begin -->
![原站图表 · FIG 01 A sea of objects, and a few names into it](assets/auto_web_b42a3cf5_fig1.webp)
![原站图表 · FIG 02 Eleven million objects, one packfile, one index](assets/auto_web_b42a3cf5_fig2.webp)
![原站图表 · FIG 03 One ranged GET, 366 bytes out of the middle of 128 MiB](assets/auto_web_b42a3cf5_fig3.webp)
![原站图表 · FIG 04 A CD cue sheet and an objgit cue sheet solve the same problem](assets/auto_web_b42a3cf5_fig4.webp)
![原站图表 · FIG 05 objects.cue on the wire: one header, then fixed-width records](assets/auto_web_b42a3cf5_fig5.webp)
![原站图表 · FIG 06 Racing the beam: four ranged GETs while the container is 2 MiB in](assets/auto_web_b42a3cf5_fig6.webp)
![原站图表 · FIG 07 S3 requests to push, before and after the format change (log scale)](assets/auto_web_b42a3cf5_fig7.webp)
![原站图表 · FIG 08 Wall time to push, log scale, speedup on the right](assets/auto_web_b42a3cf5_fig8.webp)
![原站图表 · FIG 09 S3 requests to clone, before and after the format change (log scale)](assets/auto_web_b42a3cf5_fig9.webp)
![原站图表 · FIG 10 Wall time to clone, log scale, speedup on the right](assets/auto_web_b42a3cf5_fig10.webp)
<!-- primary-visual-gallery:end -->

## 工程机制与量化对比
标准 Git Packfile 针对本地磁盘与 mmap 内存映射设计（本地文件系统读取约 10 纳秒级，对象存储单次网络往返至少 10 毫秒，延迟相差百万倍），且标准 .idx 索引缺少精确的压缩与解压边界元数据，在对象存储上执行 HTTP Range 读取易引发整包重复下载与读放大。本工作台核查：objgit 采用仿 CD 光盘 .bin 与 .cue 分离架构，将对象按最高 128MiB 切分为独立数据块并改用 zstd 压缩（替代传统 zlib），同时把 delta 增量对象与基础对象分离存储，在独立的二进制 .cue 索引中记录精确字节偏移与压缩/解压后大小，使客户端无需本地磁盘或 git 二进制即可通过单次精确 Range 请求拉取任意对象。

| 实体 | 事件与工程机制 | 量化口径 | 边界与核查备注 |
| --- | --- | --- | --- |
| Tigris Data / objgit | 弃用文件系统适配层，推出 .bin 数据块加 .cue 二进制索引的新型 Packfile 格式与 zstd 压缩 | 推拉操作提速 4.5x 至 14.6x；单 .bin 块上限 128MiB；测试库 tigris-blog 从 2m13.4s 降至 26.5s（5.0x）；对比基线含约 1,182.7 万对象的 Linux 内核单包 | 截至 2026-09-15 发文时，objgit 尚缺少鉴权授权、后台 Packfile 压缩合并（compaction）与 Git LFS 大文件支持，高频小提交下的长期读放大仍待验证 |
| Dropbox / Tigris Data | 本工作台核查：Dropbox 于 2026-11-05 宣布、2026-11-17 完成对 Tigris Data 收购，整合为 DBX Agent Cloud 底座 | 收购对价 \$350M 全现金（约 3.5 亿美元），纳入 Dropbox 面向 AI 智能体的跨云对象存储与状态持久化栈 | 原文发表于收购前两个月（2026-09-15），彼时 Tigris 仍为独立运营公司，博文聚焦开源技术验证而非商业化 SLA 承诺 |
| 入库关联标签（METR / Marc） | 入库分诊索引附带提及 METR 与 Marc 相关未决问题 | 0 项直接业务关联 | 本工作台推断：上述标签属图谱宽泛检索噪声，与 objgit 架构及本文一手事实无直接因果联系 |

---

## 原文摘录与一手信源存证

> It sure seems that a bunch of companies are trying to ship a git product of some kind as of late.
> — 原文摘录，文字段落 1；证据 `digest-material-b42a3cf5d78aac8ac6c3b82bf67a22bafa5b9a8e3a453f43f41ff08c778ff5b7-excerpt-1@2`

一手材料：

- You can run git on object storage if you re-make packfiles · Tigris Data · [原站](https://www.tigrisdata.com/blog/objgit-packfiles/) · [主体档案：Dropbox](../entities/companies/Dropbox.md) / [主体档案：Tigris Data](../entities/companies/Tigris%20Data.md) · [本地原件](../../../raw/ebfb43a347bd789abb1c3fad5fac70c2f7a495f74af3a060954aaf88c9de938e)
  材料版本 `digest-material-ebfb43a347bd789abb1c3fad5fac70c2f7a495f74af3a060954aaf88c9de938e@1`；获取方式 `http_full_text`。
  > translation layer on top of object storage to make Git speak object storage. — 原文提取
  > than you can make your k8s cluster shake sticks at. — 原文提取

归属与范围：已穿透核实上游一手原文（Tigris Data 官方工程博客，作者 Xe Iaso，发布于 2026-09-15，开源仓库 github.com/tigrisdata/objgit），并交叉核实后续于 2026-11-05 宣布、2026-11-17 完成的 Dropbox 以 3.5 亿美元全现金收购 Tigris Data 构建 DBX Agent Cloud 之背景。原件分诊摘要中提及的 METR 与 Marc 属入库图谱宽泛关联噪声，本文实际核心主体为 Tigris Data（现归属 Dropbox）、作者 Xe Iaso 与开源项目 objgit。

来源缺口：

- `not_disclosed`：原文（2026-09-15）公布了 tigris-blog 等仓库的加速倍数（4.5x–14.6x），但未披露超大规模仓库（如完整 Linux 内核 1,182.7 万对象）在长期高频小提交场景下，缺乏后台 compaction 时的请求次数与读放大衰减曲线。 [线索](https://www.tigrisdata.com/blog/objgit-packfiles/)

[返回赛道总览](../赛道总览.md#digest-b42a3cf5d78aac8a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
