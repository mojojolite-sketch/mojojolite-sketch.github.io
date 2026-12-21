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
- 观点：Tigris Data 工程师重构 Git Packfile（objgit），把对象存储原生运行 Git 的推拉吞吐提升 4.5× 至 14.6×，验证了无本地磁盘条件下承接 AI 智能体版本化状态的工程可行性；但截至发文时仍缺鉴权、后台合并（compaction）与 Git LFS 支持，高频小提交下的长期读放大待验。
- 定义：objgit 是放弃本地文件系统适配层、采用仿 CD `.bin` 数据块加 `.cue` 二进制索引与 `zstd` 压缩的对象存储原生 Git 格式。
- 背景与归属：Tigris Data 工程师 Xe Iaso 于 2026-09-15 发布官方工程博客（发文后两个月公司被 Dropbox 全现金 \$350M 收购并入 DBX Agent Cloud）。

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

## 为什么标准 Git Packfile 在对象存储上失灵

传统 Git Packfile 围绕本地磁盘与 `mmap` 内存映射设计。两者物理延迟相差百万倍：本地文件系统读取约 10 纳秒级，对象存储单次网络往返至少 10 毫秒。同时，标准 `.idx` 索引缺乏精确的压缩与解压边界元数据，导致客户端在对象存储上做 HTTP Range 分片读取时，不得不整包拉取或反复猜测区间，产生严重读放大与带宽浪费。

## objgit 工程方案：`.bin` + `.cue` 分离架构

| 架构设计要素 | 标准 Git Packfile | objgit 对象存储原生格式 | 工程收益与量化结果 |
| --- | --- | --- | --- |
| 分块与压缩 | 单大包 + `zlib` 压缩 | 按最高 128 MiB 切分 `.bin` 块 + `zstd` 压缩 | 降低单块拉取上限与解压 CPU 开销 |
| 增量与基对象布局 | delta 与 base 混排同包 | delta 增量对象与基础对象分离存储 | 避免读增量链触发跨区反复扫描 |
| 索引元数据 | `.idx` 缺精确解压边界 | 独立二进制 `.cue` 索引记录精确字节偏移及压缩/解压大小 | 无需本地磁盘或 `git` 二进制，单次精确 HTTP Range 即可取回任意对象 |
| 端到端吞吐表现 | 本地磁盘基线逻辑 | 测试库 `tigris-blog` 从 2m13.4s 降至 26.5s（5.0×）；基准含约 1,182.7 万对象 Linux 内核单包 | 推拉操作综合提速 4.5× 至 14.6× |

## 实操边界、并购对账与噪声剔除

- 功能缺口（本工作台核查）：截至 2026-09-15，objgit 尚缺少鉴权授权机制、后台 Packfile 压缩合并（compaction）与 Git LFS 大文件支持。在多智能体高频小提交场景下，缺乏定期 compaction 会使碎片化 `.bin` 块增多并重新抬高读放大成本。
- 并购时间线对账（本工作台核查）：Dropbox 于 2026-11-05 宣布、2026-11-17 完成以 \$350M 全现金收购 Tigris Data，将其整合进面向 AI 智能体的跨云对象存储栈 DBX Agent Cloud。该博文发表于收购前两个月，定位为开源技术验证（不含商业化 SLA 承诺）。
- 标签噪声说明（本工作台推断）：入库分诊索引附带提及的 METR 与 Marc 相关未决问题与 objgit 架构及本文一手事实无直接业务因果关联，应予剔除。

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
