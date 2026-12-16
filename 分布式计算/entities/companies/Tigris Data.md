# Tigris Data

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - GitHub（tigrisdata）：[账号主页](https://github.com/tigrisdata) · 登记对象 `digest-publisher-6b7f2ecab53b07eb433e4640`
  - Website（Tigris Data）：[机构／作者主页](https://www.tigrisdata.com/) · 登记对象 `digest-publisher-91f87b653ae63af53c94bd3b`

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 创立与核心团队：由前 Uber 存储基础设施核心架构师 Ovais Tariq（CEO）、Himank Chaudhary（CTO）与 Yevgeniy Firsov 等联合创立，早期获得 Andreessen Horowitz（a16z）领投，并购前累计融资约 \$25M。
- 产品架构与单位经济：定位面向 AI 工作负载的全球分布式、零出口费（Zero Egress Fee）、S3 兼容对象存储平台（标准存储定价 \$0.02/GB/月），原生支持轻量级写时复制「Bucket Forking」与小文件高并发访问，有效解决多云 GPU 跨区调取模型权重与 Agent 沙盒状态持久化的昂贵流量税问题，核心标杆客户包括 Fal（fal.ai）与 Railway。
- 并购归属：2026 年 11 月 5 日获 Dropbox（NASDAQ: DBX）宣布以约 \$350M 全现金收购（Dropbox 史上最大并购），并于 11 月 17 日正式完成交割，作为底层存储引擎全面整合进 Dropbox 推出的 DBX Agent Cloud。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [a16z](../funds/a16z.md) · 早期领投零出口费对象存储（human_certified/verified）
- → [Railway](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Railway.md) · 供应容器状态持久化底座（human_certified/verified）
- ← [Ovais Tariq (@ovaistariq)](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/people/Ovais%20Tariq%20%28%40ovaistariq%29.md) · 前 Uber 存储架构师创立（human_certified/verified）
- → [Fal (fal.ai)](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Fal%20%28fal.ai%29.md) · 供应多云 GPU 零拷贝模型权重存储（human_certified/verified）
- ← [Dropbox](../companies/Dropbox.md) · \$350M 全现金并购 (DBX Agent Cloud)（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [You can run git on object storage if you re-make packfiles（重构 Packfile 格式实现对象存储原生运行 Git）](../../blogs/You%20can%20run%20git%20on%20object%20storage%20if%20you%20re-make%20packfiles%EF%BC%88%E9%87%8D%E6%9E%84%20Packfile%20%E6%A0%BC%E5%BC%8F%E5%AE%9E%E7%8E%B0%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%E5%8E%9F%E7%94%9F%E8%BF%90%E8%A1%8C%20Git%EF%BC%89.md)

2026-09-15 · 来源：Tigris Data · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/You%20can%20run%20git%20on%20object%20storage%20if%20you%20re-make%20packfiles%EF%BC%88%E9%87%8D%E6%9E%84%20Packfile%20%E6%A0%BC%E5%BC%8F%E5%AE%9E%E7%8E%B0%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%E5%8E%9F%E7%94%9F%E8%BF%90%E8%A1%8C%20Git%EF%BC%89.md) · [微信原件](../../../../raw/b42a3cf5d78aac8ac6c3b82bf67a22bafa5b9a8e3a453f43f41ff08c778ff5b7) · 固定版本 `digest-material-b42a3cf5d78aac8ac6c3b82bf67a22bafa5b9a8e3a453f43f41ff08c778ff5b7@1`

> It sure seems that a bunch of companies are trying to ship a git product of some kind as of late.

关联一手材料：

- You can run git on object storage if you re-make packfiles（Tigris Data）· [原站](https://www.tigrisdata.com/blog/objgit-packfiles/) · [本地原件](../../../../raw/ebfb43a347bd789abb1c3fad5fac70c2f7a495f74af3a060954aaf88c9de938e) · 版本 `digest-material-ebfb43a347bd789abb1c3fad5fac70c2f7a495f74af3a060954aaf88c9de938e@1`
  > translation layer on top of object storage to make Git speak object storage. — 原文提取

### [Conflict resolution is “fun”（跨区域分布式对象存储写冲突解决机制解析）](../../blogs/Conflict%20resolution%20is%20%E2%80%9Cfun%E2%80%9D%EF%BC%88%E8%B7%A8%E5%8C%BA%E5%9F%9F%E5%88%86%E5%B8%83%E5%BC%8F%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%E5%86%99%E5%86%B2%E7%AA%81%E8%A7%A3%E5%86%B3%E6%9C%BA%E5%88%B6%E8%A7%A3%E6%9E%90%EF%BC%89.md)

2026-09-01 · 来源：Tigris Data · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Conflict%20resolution%20is%20%E2%80%9Cfun%E2%80%9D%EF%BC%88%E8%B7%A8%E5%8C%BA%E5%9F%9F%E5%88%86%E5%B8%83%E5%BC%8F%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%E5%86%99%E5%86%B2%E7%AA%81%E8%A7%A3%E5%86%B3%E6%9C%BA%E5%88%B6%E8%A7%A3%E6%9E%90%EF%BC%89.md) · [微信原件](../../../../raw/c2395dd39c89821607e489e6f903add3156536e95bc66c627b6589c9ef39c492) · 固定版本 `digest-material-c2395dd39c89821607e489e6f903add3156536e95bc66c627b6589c9ef39c492@1`

> One of the hardest problems in distributed systems is conflict resolution, or the same basic problem as merge conflicts in Git.

关联一手材料：

- Conflict resolution is “fun”（Tigris Data）· [原站](https://www.tigrisdata.com/blog/conflict-resolution-is-fun/) · [本地原件](../../../../raw/e47a5383238651742a1052254b113b2c27ca1214567e1f70ac16996882f0af04) · 版本 `digest-material-e47a5383238651742a1052254b113b2c27ca1214567e1f70ac16996882f0af04@1`
  > this lets us control the replication behaviour of buckets based on user needs. — 原文提取

### [Extending immutability: deletion without losing data（扩展不可变性：不丢失数据的软删除机制）](../../blogs/Extending%20immutability_%20deletion%20without%20losing%20data%EF%BC%88%E6%89%A9%E5%B1%95%E4%B8%8D%E5%8F%AF%E5%8F%98%E6%80%A7%EF%BC%9A%E4%B8%8D%E4%B8%A2%E5%A4%B1%E6%95%B0%E6%8D%AE%E7%9A%84%E8%BD%AF%E5%88%A0%E9%99%A4%E6%9C%BA%E5%88%B6%EF%BC%89.md)

2026-08-11 · 来源：Tigris Data · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Extending%20immutability_%20deletion%20without%20losing%20data%EF%BC%88%E6%89%A9%E5%B1%95%E4%B8%8D%E5%8F%AF%E5%8F%98%E6%80%A7%EF%BC%9A%E4%B8%8D%E4%B8%A2%E5%A4%B1%E6%95%B0%E6%8D%AE%E7%9A%84%E8%BD%AF%E5%88%A0%E9%99%A4%E6%9C%BA%E5%88%B6%EF%BC%89.md) · [微信原件](../../../../raw/5308c9bc53e7d05bfc4e80447518e7f79c89687a6110e2df82dc7498acf3aec8) · 固定版本 `digest-material-5308c9bc53e7d05bfc4e80447518e7f79c89687a6110e2df82dc7498acf3aec8@1`

> Tigris has a pretty advanced replication scheme for writes. What happens when you actually need to delete things?

关联一手材料：

- Extending immutability: deletion without losing data（Tigris Data）· [原站](https://www.tigrisdata.com/blog/soft-delete-deep-dive/) · [本地原件](../../../../raw/c2befbdfec9148b15137256604c317c8f961771573536c3f264d0553ad97405a) · 版本 `digest-material-c2befbdfec9148b15137256604c317c8f961771573536c3f264d0553ad97405a@1`
  > once was, but how do you let people undo an accidental delete? — 原文提取

### [SigV4 authentication is surprisingly complicated（SigV4 鉴权复杂度与 TAG 派生密钥代理）](../../blogs/SigV4%20authentication%20is%20surprisingly%20complicated%EF%BC%88SigV4%20%E9%89%B4%E6%9D%83%E5%A4%8D%E6%9D%82%E5%BA%A6%E4%B8%8E%20TAG%20%E6%B4%BE%E7%94%9F%E5%AF%86%E9%92%A5%E4%BB%A3%E7%90%86%EF%BC%89.md)

2026-08-06 · 来源：Tigris Data · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/SigV4%20authentication%20is%20surprisingly%20complicated%EF%BC%88SigV4%20%E9%89%B4%E6%9D%83%E5%A4%8D%E6%9D%82%E5%BA%A6%E4%B8%8E%20TAG%20%E6%B4%BE%E7%94%9F%E5%AF%86%E9%92%A5%E4%BB%A3%E7%90%86%EF%BC%89.md) · [微信原件](../../../../raw/7e4e5866d225e26437308604ed29c9831eddd13f03a8ec03d3f8154c41fe8d33) · 固定版本 `digest-material-7e4e5866d225e26437308604ed29c9831eddd13f03a8ec03d3f8154c41fe8d33@1`

> Tigris is a drop-in replacement for AWS S3 (or GCS, anything S3API compatible).

关联一手材料：

- SigV4 authentication is surprisingly complicated（Tigris Data）· [原站](https://www.tigrisdata.com/blog/sigv4/) · [本地原件](../../../../raw/b2917d234d55e1f2dc5ca339a3edc0379359ee3f4720d125290111b44b4af5e7) · 版本 `digest-material-b2917d234d55e1f2dc5ca339a3edc0379359ee3f4720d125290111b44b4af5e7@1`
  > Tigris is a drop-in replacement for AWS S3 (or GCS, anything S3API compatible). — 原文提取

### [The Most Expensive ClickHouse Query Is the Restore（最昂贵的 ClickHouse 查询是数据恢复）](../../blogs/The%20Most%20Expensive%20ClickHouse%20Query%20Is%20the%20Restore%EF%BC%88%E6%9C%80%E6%98%82%E8%B4%B5%E7%9A%84%20ClickHouse%20%E6%9F%A5%E8%AF%A2%E6%98%AF%E6%95%B0%E6%8D%AE%E6%81%A2%E5%A4%8D%EF%BC%89.md)

2026-07-16 · 来源：Tigris Data · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/The%20Most%20Expensive%20ClickHouse%20Query%20Is%20the%20Restore%EF%BC%88%E6%9C%80%E6%98%82%E8%B4%B5%E7%9A%84%20ClickHouse%20%E6%9F%A5%E8%AF%A2%E6%98%AF%E6%95%B0%E6%8D%AE%E6%81%A2%E5%A4%8D%EF%BC%89.md) · [微信原件](../../../../raw/d15152c45fa5fade8ac2ec1adeafde98600378ffc037c83a7573f3584e111e8b) · 固定版本 `digest-material-d15152c45fa5fade8ac2ec1adeafde98600378ffc037c83a7573f3584e111e8b@1`

> If you self-host ClickHouse, you probably run it on Hetzner, OVH, or your own hardware.

关联一手材料：

- The Most Expensive ClickHouse Query Is the Restore（Tigris Data）· [原站](https://www.tigrisdata.com/blog/clickhouse-zero-egress/) · [本地原件](../../../../raw/b8ad54030dd808534d483da45905a16833674dfaf76391e4625512ed607b7e8e) · 版本 `digest-material-b8ad54030dd808534d483da45905a16833674dfaf76391e4625512ed607b7e8e@1`
  > anything. A full restore of a 500 TB backup costs about \$45,000 at list price. — 原文提取

### [Presigned URLs are technically a security vuln（Tigris 对象存储：预签名 URL 的无状态时钟鉴权与能力令牌边界）](../../blogs/Presigned%20URLs%20are%20technically%20a%20security%20vuln%EF%BC%88Tigris%20%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%EF%BC%9A%E9%A2%84%E7%AD%BE%E5%90%8D%20URL%20%E7%9A%84%E6%97%A0%E7%8A%B6%E6%80%81%E6%97%B6%E9%92%9F%E9%89%B4%E6%9D%83%E4%B8%8E%E8%83%BD%E5%8A%9B%E4%BB%A4%E7%89%8C%E8%BE%B9%E7%95%8C%EF%BC%89.md)

2026-07-14 · 来源：Tigris Data Engineering Blog (Xe Iaso) · 状态：已整理

[单篇导读（blogs/）](../../blogs/Presigned%20URLs%20are%20technically%20a%20security%20vuln%EF%BC%88Tigris%20%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%EF%BC%9A%E9%A2%84%E7%AD%BE%E5%90%8D%20URL%20%E7%9A%84%E6%97%A0%E7%8A%B6%E6%80%81%E6%97%B6%E9%92%9F%E9%89%B4%E6%9D%83%E4%B8%8E%E8%83%BD%E5%8A%9B%E4%BB%A4%E7%89%8C%E8%BE%B9%E7%95%8C%EF%BC%89.md) · [微信原件](../../../../raw/5689cc683ae7e8c1402bf00e1ab9a5ca6627d252cb62f898455e87adff4dc9cd) · 固定版本 `digest-material-5689cc683ae7e8c1402bf00e1ab9a5ca6627d252cb62f898455e87adff4dc9cd@1`

> 【信源巡检核心摘要】 A presigned URL is a replay attack you did on purpose.

关联一手材料：

- Presigned URLs are technically a security vuln（Tigris Data）· [原站](https://www.tigrisdata.com/blog/presigned-urls-security-vuln/) · [本地原件](../../../../raw/6bab2bd15b8f65b6f28cf25c8e222810ec94b1daa2ad135683c6b2b0df35683f) · 版本 `digest-material-6bab2bd15b8f65b6f28cf25c8e222810ec94b1daa2ad135683c6b2b0df35683f@1`
  > A presigned URL is a replay attack you did on purpose. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：原文（2026-09-15）公布了 tigris-blog 等仓库的加速倍数（4.5x–14.6x），但未披露超大规模仓库（如完整 Linux 内核 1,182.7 万对象）在长期高频小提交场景下，缺乏后台 compaction 时的请求次数与读放大衰减曲线。 [线索](https://www.tigrisdata.com/blog/objgit-packfiles/)（关联：[《You can run git on object storage if you re-make packfiles（重构 Packfile 格式实现对象存储原生运行 Git）》](../../blogs/You%20can%20run%20git%20on%20object%20storage%20if%20you%20re-make%20packfiles%EF%BC%88%E9%87%8D%E6%9E%84%20Packfile%20%E6%A0%BC%E5%BC%8F%E5%AE%9E%E7%8E%B0%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%E5%8E%9F%E7%94%9F%E8%BF%90%E8%A1%8C%20Git%EF%BC%89.md)）
- `not_disclosed`：博文未披露生产环境中跨区域时钟偏差（clock skew）导致写覆盖的实际发生率、P99 跨区复制延迟分位数及单集群租户分片的具体上线时间表。（关联：[《Conflict resolution is “fun”（跨区域分布式对象存储写冲突解决机制解析）》](../../blogs/Conflict%20resolution%20is%20%E2%80%9Cfun%E2%80%9D%EF%BC%88%E8%B7%A8%E5%8C%BA%E5%9F%9F%E5%88%86%E5%B8%83%E5%BC%8F%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%E5%86%99%E5%86%B2%E7%AA%81%E8%A7%A3%E5%86%B3%E6%9C%BA%E5%88%B6%E8%A7%A3%E6%9E%90%EF%BC%89.md)）
- `conflict`：原入库分诊摘要将一手发布主体标注为 Dropbox 并关联 Meta、OpenAI、Mark Chen；核验一手原文（2026-08-11）确认发布方为 Tigris Data（Dropbox 于 2026-11-05 宣布并于 2026-11-17 完成收购 Tigris Data），且正文中未出现 Meta、OpenAI 或 Mark Chen。 [线索](https://www.tigrisdata.com/blog/soft-delete-deep-dive/)（关联：[《Extending immutability: deletion without losing data（扩展不可变性：不丢失数据的软删除机制）》](../../blogs/Extending%20immutability_%20deletion%20without%20losing%20data%EF%BC%88%E6%89%A9%E5%B1%95%E4%B8%8D%E5%8F%AF%E5%8F%98%E6%80%A7%EF%BC%9A%E4%B8%8D%E4%B8%A2%E5%A4%B1%E6%95%B0%E6%8D%AE%E7%9A%84%E8%BD%AF%E5%88%A0%E9%99%A4%E6%9C%BA%E5%88%B6%EF%BC%89.md)）
- `not_disclosed`：原文未披露 TAG 本地缓存命中的端到端延迟量化数据，亦未说明 UTC 跨日前派生密钥的紧急吊销机制。 [线索](https://www.tigrisdata.com/blog/sigv4/)（关联：[《SigV4 authentication is surprisingly complicated（SigV4 鉴权复杂度与 TAG 派生密钥代理）》](../../blogs/SigV4%20authentication%20is%20surprisingly%20complicated%EF%BC%88SigV4%20%E9%89%B4%E6%9D%83%E5%A4%8D%E6%9D%82%E5%BA%A6%E4%B8%8E%20TAG%20%E6%B4%BE%E7%94%9F%E5%AF%86%E9%92%A5%E4%BB%A3%E7%90%86%EF%BC%89.md)）
- `conflict`：原入库元数据标注一手发布主体为 Dropbox，且关联 Meta 与未决问题「Robotics startup Microag」；经穿透一手全文核实，真实发布方为 Tigris Data（Dropbox 于 2026-11-05 才宣布以 \$350M 收购 Tigris Data），且原文未提及 Meta 或 Microag。（关联：[《The Most Expensive ClickHouse Query Is the Restore（最昂贵的 ClickHouse 查询是数据恢复）》](../../blogs/The%20Most%20Expensive%20ClickHouse%20Query%20Is%20the%20Restore%EF%BC%88%E6%9C%80%E6%98%82%E8%B4%B5%E7%9A%84%20ClickHouse%20%E6%9F%A5%E8%AF%A2%E6%98%AF%E6%95%B0%E6%8D%AE%E6%81%A2%E5%A4%8D%EF%BC%89.md)）
- `not_disclosed`：文章给出 AWS S3 按 \$0.09/GB 计算的 50 TB（\$4,500）与 500 TB（\$45,000）出口带宽费对照，但未披露 Tigris Data 自身静态存储单价、API 请求费及大规模并发恢复时的吞吐上限。（关联：[《The Most Expensive ClickHouse Query Is the Restore（最昂贵的 ClickHouse 查询是数据恢复）》](../../blogs/The%20Most%20Expensive%20ClickHouse%20Query%20Is%20the%20Restore%EF%BC%88%E6%9C%80%E6%98%82%E8%B4%B5%E7%9A%84%20ClickHouse%20%E6%9F%A5%E8%AF%A2%E6%98%AF%E6%95%B0%E6%8D%AE%E6%81%A2%E5%A4%8D%EF%BC%89.md)）

- [《You can run git on object storage if you re-make packfiles（重构 Packfile 格式实现对象存储原生运行 Git）》](../../blogs/You%20can%20run%20git%20on%20object%20storage%20if%20you%20re-make%20packfiles%EF%BC%88%E9%87%8D%E6%9E%84%20Packfile%20%E6%A0%BC%E5%BC%8F%E5%AE%9E%E7%8E%B0%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%E5%8E%9F%E7%94%9F%E8%BF%90%E8%A1%8C%20Git%EF%BC%89.md)：已穿透核实上游一手原文（Tigris Data 官方工程博客，作者 Xe Iaso，发布于 2026-09-15，开源仓库 github.com/tigrisdata/objgit），并交叉核实后续于 2026-11-05 宣布、2026-11-17 完成的 Dropbox 以 3.5 亿美元全现金收购 Tigris Data 构建 DBX Agent Cloud 之背景。原件分诊摘要中提及的 METR 与 Marc 属入库图谱宽泛关联噪声，本文实际核心主体为 Tigris Data（现归属 Dropbox）、作者 Xe Iaso 与开源项目 objgit。
- [《Conflict resolution is “fun”（跨区域分布式对象存储写冲突解决机制解析）》](../../blogs/Conflict%20resolution%20is%20%E2%80%9Cfun%E2%80%9D%EF%BC%88%E8%B7%A8%E5%8C%BA%E5%9F%9F%E5%88%86%E5%B8%83%E5%BC%8F%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%E5%86%99%E5%86%B2%E7%AA%81%E8%A7%A3%E5%86%B3%E6%9C%BA%E5%88%B6%E8%A7%A3%E6%9E%90%EF%BC%89.md)：已核实一手工程博客原文（Tigris Data，作者 Xe Iaso，刊发于 2026-09-01，13 分钟阅读）及后续并购动态（2026-11-05 宣布、2026-11-17 完成由 Dropbox 以约 3.5 亿美元全现金收购），梳理单区域、多区域、双区域与全局桶的冲突仲裁与时钟同步边界。
- [《Extending immutability: deletion without losing data（扩展不可变性：不丢失数据的软删除机制）》](../../blogs/Extending%20immutability_%20deletion%20without%20losing%20data%EF%BC%88%E6%89%A9%E5%B1%95%E4%B8%8D%E5%8F%AF%E5%8F%98%E6%80%A7%EF%BC%9A%E4%B8%8D%E4%B8%A2%E5%A4%B1%E6%95%B0%E6%8D%AE%E7%9A%84%E8%BD%AF%E5%88%A0%E9%99%A4%E6%9C%BA%E5%88%B6%EF%BC%89.md)：已读取 tigrisdata.com 一手工程博客全文（作者 Xe Iaso，发布于 2026-08-11）。核查确认原文独立发布主体为 Tigris Data（Dropbox 于 2026 年 11 月完成对其收购），且原库分诊标签中出现的 Meta、OpenAI 与 Mark Chen 均未在正文提及。
- [《SigV4 authentication is surprisingly complicated（SigV4 鉴权复杂度与 TAG 派生密钥代理）》](../../blogs/SigV4%20authentication%20is%20surprisingly%20complicated%EF%BC%88SigV4%20%E9%89%B4%E6%9D%83%E5%A4%8D%E6%9D%82%E5%BA%A6%E4%B8%8E%20TAG%20%E6%B4%BE%E7%94%9F%E5%AF%86%E9%92%A5%E4%BB%A3%E7%90%86%EF%BC%89.md)：已读取 tigrisdata.com 一手全文，核验作者 Xe Iaso 于 2026-08-06 披露的 SigV4 规范化、5 分钟重放窗口、SigV4a 非对称扩展及 TAG 派生密钥代理机制，并核实 Dropbox 于 2026-11-17 完成对 Tigris Data 的全现金收购。
- [《The Most Expensive ClickHouse Query Is the Restore（最昂贵的 ClickHouse 查询是数据恢复）》](../../blogs/The%20Most%20Expensive%20ClickHouse%20Query%20Is%20the%20Restore%EF%BC%88%E6%9C%80%E6%98%82%E8%B4%B5%E7%9A%84%20ClickHouse%20%E6%9F%A5%E8%AF%A2%E6%98%AF%E6%95%B0%E6%8D%AE%E6%81%A2%E5%A4%8D%EF%BC%89.md)：已穿透并核实 Tigris Data 官方工程博客原文（2026-07-16，作者 David Myriel）。核查发现两项关键背景与边界：1）文章实际发布主体为对象存储公司 Tigris Data（后续于 2026-11-05 获 Dropbox 以 \$350M 现金收购并整合入 DBX Agent Cloud），原文未提及 Meta 或 Microag；2）原文明确限定该方案适用于单机冷数据分层与全量/增量备份恢复，不可替代 ClickHouse Cloud 专有的 SharedMergeTree 共享元数据多副本引擎。
- [《Presigned URLs are technically a security vuln（Tigris 对象存储：预签名 URL 的无状态时钟鉴权与能力令牌边界）》](../../blogs/Presigned%20URLs%20are%20technically%20a%20security%20vuln%EF%BC%88Tigris%20%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8%EF%BC%9A%E9%A2%84%E7%AD%BE%E5%90%8D%20URL%20%E7%9A%84%E6%97%A0%E7%8A%B6%E6%80%81%E6%97%B6%E9%92%9F%E9%89%B4%E6%9D%83%E4%B8%8E%E8%83%BD%E5%8A%9B%E4%BB%A4%E7%89%8C%E8%BE%B9%E7%95%8C%EF%BC%89.md)：已完整抓取 Tigris Data 官方工程博客原文（9,204 字符，作者 Xe Iaso，2026-07-14），按 Catalyst V3 极限压缩契约（600–1,400 字）提炼分布式 Nonce 同步开销、SigV4 参数构造与单链不可吊销边界，并锚定库内 Dropbox 并购图谱。
