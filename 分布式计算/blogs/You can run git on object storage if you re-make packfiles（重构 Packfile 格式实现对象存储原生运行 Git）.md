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

- 观点：==以.bin+.cue重构Packfile并显式记录压缩字节长度，可将对象存储Git推送提速4.0x至14.6x==；关键在单次Range GET绕开百万倍网络RTT惩罚。
- 定义：objgit是Tigris开源的对象存储Git原型，用定长二进制索引取代.idx以适配S3随机读。
- 背景与归属：Tigris工程师Xe Iaso于2026-09-15首发一手博客；Dropbox于2026-11以\$350M收购Tigris。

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

## 领域运行图景与关键约束锚点

传统Git依赖本地磁盘与mmap实现约10 ns随机寻址，但切到对象存储后单次网络RTT跳升至10 ms以上，延迟扩大1,000,000x。以Linux内核仓为例，单个标准PACKFILE（Git将大量历史对象打包压缩的二进制归档）含11,827,138个Objects（提交、树与文件等不可变数据对象），体积3.4至3.7 GiB；若按单对象10 ms逐一GetObject，完整拉取需逾1小时。

更隐蔽的协议障碍在于传统Packfiles（多个PACKFILE归档集合）的.idx索引只记录解压后原始大小，不记录包内压缩字节长度。在面向Internet（公网广域网）的对象存储上，客户端无法事先计算精确字节区间，导致HTTP Range GET（按指定偏移分段拉取对象并返回206 Partial Content的请求）无法命中单对象，被迫整包拉取。

### .bin + .cue 列式重组与并发读取

Tigris在开源项目OBJGIT（对象存储原生Git服务端实现）中抛弃.idx，借鉴CDs（只读光盘）的AUDIO（数字音频轨）与CUE（记录音轨精确起止偏移的元数据）及其SHEET（光盘分轨索引表）设计，推出列式Packfile（按定长索引组织的对象归档包）：

- 容器与压缩：每个.bin容器上限128 MiB（1,024进制兆字节），以zstd替换zlib提升吞吐，并将差分增量（delta）与基准对象分存，避免链路解包放大。
- 定长INDEX（对象偏移索引表）：.cue含16 B头（魔数OGCU、版本、记录长、记录数）与58 B定长记录（20 B哈希、类型、压缩标、8 B偏移、4 B压缩长、4 B解压长、20 B delta_base）；第N条偏移为16+N×58，单次Range GET可精准只取128 MiB包中366 B片段。
- 竞速读取（racing the beam）：服务端发出小对象Range GET的同时后台并行下载整份.bin，谁先返回即先流式回传客户端。

对象存储10 ms级RTT叠加.idx缺失压缩长度 → .cue定长58 B索引显式记录bin_length并配合竞速Range GET → ==大中型仓库S3请求量骤降95%至99.7%，推送提速4.0x至14.6x==（失效边界：单文件超128 MiB或缺少后台合并时，碎片会持续推高请求数）。

### 实测对照与生产缺口

作者于2026-09-11在Mac（16核、Wi-Fi、Go 1.26.5、Git 2.55.0）实测v1.0.2与main分支，文内FIG（基准对比图示）显示三仓结果如下：

| 仓库 | 操作 | 旧版耗时 | 新版耗时 | 提速 | S3请求数变化 | 体积变化 |
| --- | --- | --- | --- | --- | --- | --- |
| objgit | Push | 8.7 s | 2.2 s | 4.0x | 231 → 18 | 未单列 |
| Xe/x | Push | 3m29.4s | 14.3 s | 14.6x | 9,236 → 30 | 54.96 → 46.38 MiB |
| tigris-blog | Push | 2m13.4s | 26.5 s | 5.0x | 3,324 → 136 | 354.67 → 360.75 MiB |
| objgit | Clone | 11.8 s | 2.6 s | 4.5x | 323 → 17 | 未单列 |
| Xe/x | Clone | 3m23.5s | 54.4 s | 3.7x | 6,428 → 17 | 同上 |
| tigris-blog | Clone | 2m23.6s | 1m22.0s | 1.8x | 3,675 → 158 | 同上 |

投产前仍有三处明确缺口：无鉴权、权限控制、对外API（编程接口）与限流；无后台compaction合并，高频小推送会令碎片无限累积；不支持Git LFS，超128 MiB大文件直接越界。

## 交叉核查与口径边界

- 本工作台核查（主体归属）：Dropbox于2026-11-05宣布\$350M全现金收购Tigris并于11-17交割，技术并入DBX Agent Cloud；本工作台推断objgit后续维护节奏取决于并购后路线图。
- 本工作台核查（测试口径）：性能数据来自单机Wi-Fi单客户端测试，未覆盖多租户并发写与跨地域弱网；索引附带的METR/Marc标签属检索噪声，已剔除。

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
