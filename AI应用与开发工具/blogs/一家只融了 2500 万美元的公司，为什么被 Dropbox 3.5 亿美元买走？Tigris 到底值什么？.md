---
title: "一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？"
type: blog_digest
sector: "AI应用与开发工具"
source: "Dropbox & Tigris 官方博客"
published_at: "2026-11-06"
raw_sha256: "acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863"
material_version: "digest-material-acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863@1"
origin_url: "https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data"
trigger_source: "Vibehood"
trigger_url: "https://mp.weixin.qq.com/s/ZHik6RLq52ma6bvSsMLenA"
user_comments: "这家公司不错｜追问1：技术我没懂，可能需要更多存储background｜追问2：对于这些痛点，aws/gcp/azure/cloudflare是怎么解决的？tigris降低的成本转换成了自己的盈利or只是让利给客户｜复盘：跨云算存割裂与hidden搬运费下，Tigris做近机房免运费存储池与优化，结合Dropbox庞大自有存储硬件形成极佳AI-native Infra｜追问3：跨云调度费用发生在哪个环节？客户调用claude访问自己存在gcp的数据，费用归属是谁"
status: "processed_with_gaps"
primary_topic: "沙盒、推理与状态基建"
topic_confidence: 0.9504
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "x"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "cow_storage_fork", "system": "Tigris Data", "entity": "Tigris Data", "mechanism": "基于 FoundationDB 元数据与零出口费全球对象存储实现 O(1) 零拷贝 Bucket Forking 支撑 Agent 状态分叉", "metric_or_tradeoff": "Dropbox 以 3.5 亿美元全资收购用于 DBX Agent Cloud", "source_url": "https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data"}]
---

<a id="digest-acdd5dcbbdb362f7"></a>
# 一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？

2026-11-06 · Dropbox & Tigris 官方博客 · 有来源缺口

[本地原件归档](../../../raw/acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863) · 固定材料版本 `digest-material-acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863@1` · [一手原站](https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data) · [触发线索（Vibehood）](https://mp.weixin.qq.com/s/ZHik6RLq52ma6bvSsMLenA)

> [!IMPORTANT]
> 用户关注点（TG）：这家公司不错｜追问1：技术我没懂，可能需要更多存储background｜追问2：对于这些痛点，aws/gcp/azure/cloudflare是怎么解决的？tigris降低的成本转换成了自己的盈利or只是让利给客户｜复盘：跨云算存割裂与hidden搬运费下，Tigris做近机房免运费存储池与优化，结合Dropbox庞大自有存储硬件形成极佳AI-native Infra｜追问3：跨云调度费用发生在哪个环节？客户调用claude访问自己存在gcp的数据，费用归属是谁

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==Tigris Data 与 DBX Agent Cloud 是什么（核心定义）==：Tigris Data（t3.storage.dev）是面向多云 AI-native 负载的全球分布式 S3 兼容对象存储平台（S3-compatible Object Storage），通过 FoundationDB 有序键值元数据引擎、极小对象内联/键合并（key coalescing）与 LSM-backed 磁盘缓存，以及基于不可变写前日志（Write-Ahead Log）的 O(1) Git-like 零拷贝桶级分叉（Zero-Copy Bucket Forking），在消除跨云出口流量费（Zero Egress Fees）的同时解决高频小文件读写与多 Agent 隔离回滚缺口；Dropbox（NASDAQ: DBX）在 2026 年 11 月以约 \$350M 全现金收购 Tigris Data 后，将其作为底层存储底座并入面向自主代理与多模态应用的 DBX Agent Cloud 三层平台。
- 背景与归属：Tigris Data（Tigris Data, LLC / Inc.）创立于 2021 年，三位联合创始人 Ovais Tariq（Co-Founder & CEO）、Himank Chaudhary（Co-Founder & CTO）与 Yevgeniy Firsov（Co-Founder & Chief Architect）均曾担任 Uber 全球存储与数据库平台工程负责人；早期获 Andreessen Horowitz（a16z）与 Basis Set Ventures 种子轮投资，2025-10 完成 Spark Capital 领投（a16z、Basis Set Ventures 跟投）的 \$25M Series A，累计披露融资约 \$25M–\$32M。2026-11-05 Dropbox 与 Tigris 宣布达成约 \$350M 全现金收购协议（Dropbox 联席 CEO Ashraf Alkarmi 联合发表声明，交易作价约为 Series A 融资金额的 14 倍，创 Dropbox 历史最大收购），并于 2026-11-17 正式完成交割。本文实证均取自 Dropbox 与 Tigris 官方并购公告、Dropbox 2026Q3 财报披露、Tigris 工程团队（Himank Chaudhary、Xe Iaso、Katie Schilling）Bucket Forking 深潜文、Ovais Tariq 发布的 YCSB 基准报告，以及 Tigris 与 Cloudflare R2 官方公开定价页。
- 核心实证与边界：在 Oracle Cloud（us-sanjose-1，VM.Standard.A1.Flex 实例，32 vCPU、32 GiB 内存、32 Gbps 网络）1,000 万个 1 KB 小对象加载与 100 万次 80% 读/20% 写混合负载 YCSB 基准测试中，Tigris（全局 `auto` 模式对齐 `sjc` 区域）加载耗时 6,710.7 秒（1,490.2 ops/sec，P50 16.799 ms，P90 35.871 ms），混合读 P50 5.399 ms、P90 7.867 ms（3,309.8 ops/sec），写 P50 12.855 ms、P90 16.543 ms（828.1 ops/sec）；桶快照与分叉维持 99.999999999% 持久性与 99.99% 可用性 SLA。披露与架构边界如下：（1）Dropbox 截至交割尚未公布 Tigris 独立 ARR（Annual Recurring Revenue）、净留存率及 DBX Agent Cloud 对公司当前 80.6% GAAP 毛利率的初期稀释幅度（管理层称将于 2027 年 2 月财报窗口首次披露）；（2）YCSB 1,000 万小文件实测与 Fal（fal.ai）降本案例均为 Tigris 官方自测或联合发布口径，缺少独立第三方长期多云审计；（3）Bucket Forking 当前要求新建启用快照的桶并迁移存量数据（不支持对既有桶直接开启），仅限 Standard 存储层，暂不支持存储分层生命周期转换或对象 TTL 自动删除，且 64 位无符号纳秒时间戳编码可用上限约为 2550 年。

> 口径与利益披露：并购战略叙事、YCSB 基准脚本（`ycsb-benchmarks`）与架构深潜主要由收购方 Dropbox 与被收购方 Tigris Data 官方发布，天然倾向突出多云零出口费与小文件读延迟优势；对比方 AWS S3 与 Cloudflare R2 并未参与同场独立调优复测。

### 一、核心机制与关键数据

#### 1. 并购财务底座与 DBX Agent Cloud 三层商业化楔子
根据 [Dropbox 收购 Tigris 暨 2026Q3 财报汇编](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/)、[Dropbox 交割完成公告](https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data) 与 [Tigris 并购声明](https://www.tigrisdata.com/blog/dropbox-plans-acquire-tigris/)，Dropbox 2026Q3（截至 2026-09-30）核心业务呈现高现金流、低增速特征：单季营收 \$637.3M（同比 +0.5%），Total ARR \$2.555B（同比 +0.8%），付费用户 1,820 万，ARPU \$138.76；依托近二十年自建的 Exabyte-scale 裸金属存储系统 Magic Pocket，Dropbox 实现 80.6% GAAP 毛利率与 42.2% Non-GAAP 营业利润率，单季经营现金流 \$259.2M、自由现金流超 \$300M，期末现金及短期投资达 \$1.142B。

在这一财务约束下，Dropbox 确立三支柱战略：重振核心 FSS（File Sync & Share）增长、将 AI 工作区能力嵌入既有团队协作流（已覆盖 US、UK 与 Australia 符合条件的 Standard 和 Advanced 计划中超 70,000 个团队），以及通过 DBX Agent Cloud 向外部 AI 开发者开放底层基础设施。Dropbox CFO 与管理层在 Q3 财报会上明确指出，独立 S3 对象存储的毛利率低于纯办公 SaaS，因此商业路线分三层递进（Three-Layer Monetization Wedge）：
- Layer 1（Standalone S3-Compatible Object Storage）：以 Tigris 结合 Magic Pocket Exabyte 级硬件底座作为开发者获客入口（entry point），承接训练数据、模型权重、向量嵌入与多模态对象。
- Layer 2（Stateful Agent File System & Workspace Branching）：在对象存储之上延伸文件系统接口与零拷贝工作区分支，支撑多代理跨会话记忆、版本历史与沙盒隔离执行。
- Layer 3（Multimodal Content Processing & Enterprise Governance）：对 PDF、文档、图片、音频与视频执行自动解析、分块、索引与转录，将其转化为 AI-ready 结构化输入，并实施细粒度 ACL 权限治理与合规控制（Tigris 已提供 HIPAA BAA 合规及 OIDC 身份集成，且为 AAIF 2026 年 Silver 成员）。

交割前，Tigris 已积累数千家付费开发者组织，核心生态客户包括生成式媒体推理云 Fal（fal.ai）、应用部署平台 Railway 以及 Fly.io（在 `fly storage` 中直接集成启动公测），其工程博客亦覆盖 ClickHouse 存储 FoundationDB 剖析历史与 AutoMQ 基于 Tigris 扩展 Kafka 等数据基建场景。

#### 2. 存储背景、跨云算存割裂与「Storage Follows Compute」跨云计费边界
针对用户对存储背景及跨云调用扣费环节的追问，传统公有云对象存储（AWS S3、GCP Cloud Storage、Azure Blob）的设计假设是「计算与存储同区域静态绑定」：
- 区域锁定与高昂出口税：数据一旦写入单一云区域，当稀缺 GPU 算力需要在多云或新区域弹性调度时，传统云平台会对跨区域复制或跨云读取按字节收取 Data Transfer（Egress）出口带宽费（约 \$0.05–\$0.09/GB），且低频或归档层级还额外叠加 Data Retrieval 数据检索费。
- 缺少整桶级原子回滚原语：AWS S3 虽提供单对象粒度的 Versioning（`GetBucketVersioning`），但恢复整个数据集到某一历史时间点需逐对象检索并清理标记；一旦误操作删除带版本对象，数据可能永久丢失。

Tigris 采用「Compute moves, storage stays constant（算力流动、存储恒定）」与「Storage Follows Compute」机制：对外暴露单一全局 S3-compatible API 端点，底层智能放置引擎自动将活跃数据集缓存并复制到距离当前 GPU 计算节点最近的边缘或区域节点（例如测试中的全局 `auto` 模式自动调度至 `sjc` 服务）；同时无论区域内读取、跨区域调度还是公网出站，Egress 费用均为 \$0（官方定价页表述为在同一训练集上从一百台 GPU 读取一百次，出口账单仍为零）。

对于「客户调用 Claude 等外部模型服务访问其存放在 GCP 的数据时，跨云调度费用发生在哪个环节、归属谁」这一问题，结合主文档关于云厂商 Egress 与 Data Retrieval 的计费机制，本工作台推断：跨云数据搬运费用发生在 GCP 存储桶响应外部 `GET` 读取请求、将对象字节传出 GCP 所在区域网络或公网的出口环节；该笔 Data Transfer（Egress）费用及对应 API 请求费、低频检索费均计入 GCP 存储桶持有者（即客户自身的 GCP 账单），模型服务商仅按输入输出 Token 计费。若原始数据集托管在零出口费的 Tigris（或随外部算力自动近机房缓存的存储池），跨云读取动作在存储侧不产生按 GB 计费的出口流量支出。

#### 3. FoundationDB 小文件引擎与 O(1) 零拷贝 Bucket Forking
面对 AI 负载中海量小文件（多模态碎片、分词分片、高频 Agent 状态检查点）以及多 Agent 并发试错的工程挑战，Tigris 在 [Bucket Forking 深度架构解析](https://www.tigrisdata.com/blog/bucket-forking-deep-dive/) 与 [YCSB 基准报告](https://www.tigrisdata.com/blog/benchmark-small-objects/) 中披露了三项核心底层机制：
- 小对象内联、键合并与 LSM 缓存：传统对象存储在面对百万级 1 KB 小文件时受制于 `LIST`/`GET` 元数据检索瓶颈。Tigris 依托强一致分布式有序键值引擎 FoundationDB，将极小对象直接内联（inlining）写入元数据记录中，并对相邻键执行键合并（key coalescing）以压缩索引体积，同时叠加基于磁盘的 LSM-backed 缓存承载热点读请求。
- 不可变 WAL 与倒排 64 位时间戳编码：借鉴 ZFS 快照与 Git 不可变提交树思路，Tigris 将开启快照功能的桶中每个对象改造为仅追加写前日志（Write-Ahead Log）。FoundationDB 键空间采用 `bucket-name/object-name/version-id-timestamp` 格式，其 Go 语言编码函数 `EncodeVersion(tm time.Time)` 通过 `math.MaxUint64 - uint64(tm.UTC().UnixNano())` 生成 64 位整数，并以 `binary.BigEndian.PutUint64` 转为 8 字节（16 位十六进制 Hex Time，如 `2026-11-23T18:49:09.501Z` 编码为 `e7153edede7b26bf`，随时间增长而十六进制数值递减，JavaScript 毫秒时间戳则乘以 1,000,000 近似换算）。由于时间越新、键值越小，FoundationDB 按字典序天然将最新版本置顶，网关查询 `bucket-name/object-name` 后的首个键即可实现无锁最新读取，而创建全桶快照本质仅是保存一个 64 位整数（不占用额外功能费）。
- 递归父桶查找与 Copy-on-Write 删除保护：调用 `createBucket` 并传入 `sourceBucketName` 与 `sourceBucketSnapshot` 即可在微秒至毫秒级派生 TB 级分叉桶。子桶写入仅落在自身独立时间线；读取时若子桶未命中，系统沿父桶快照版本递归回溯查找，直至命中对象或删除墓碑（tombstone）。当下游 AI Agent 在分叉桶中执行 `remove` 误删全部数据时，仅在子桶写入墓碑，父桶与历史快照保持冻结不可变，实现生产数据零污染的并行评测与回滚。

#### 4. YCSB 小对象实测数据与跨云定价/盈利模型对照
为量化小对象读写性能，Tigris 在 [YCSB 基准文章](https://www.tigrisdata.com/blog/benchmark-small-objects/) 中基于开源仓库 `tigrisdata-community/ycsb-benchmarks`（`results/10m-1kb/workloads3`），在中立云 Oracle Cloud（`us-sanjose-1` 西海岸区域）对 Tigris（`auto` 对齐 `sjc`）、AWS S3（`us-west-1` 北加州）与 Cloudflare R2（`WNAM` 北美西部）各写入 1,000 万个 1 KB 对象并运行 100 万次 80% 读 / 20% 写混合负载：
- 全量加载 1,000 万个 1 KB 对象：Tigris 耗时 6,710.7 秒（1,490.2 ops/sec，P50 16.799 ms，P90 35.871 ms，低于 36 ms），较 AWS S3（8,826.4 秒，1,133 ops/sec，P50 25.743 ms，P90 37.791 ms，低于 38 ms，总耗时为 Tigris 1.32 倍）快约 31%；Cloudflare R2 耗时达 72,063 秒（138.8 ops/sec，P50 197.119 ms，P90 340.223 ms，PUT P90 超过 300 ms，总耗时为 Tigris 10.74 倍）。
- 100 万次混合负载（80% Read / 20% Write）：Tigris 读吞吐 3,309.8 ops/sec（耗时 241.7 秒，P50 5.399 ms，P90 7.867 ms，保持在 10 ms 及 8 ms 以内），更新写吞吐 828.1 ops/sec（耗时 241.6 秒，P50 12.855 ms，P90 16.543 ms，低于 20 ms 及 17 ms）；AWS S3 读吞吐 891.5 ops/sec（耗时 896.8 秒，P50 22.415 ms，P90 42.047 ms 为 Tigris 5.34 倍），更新吞吐 223.6 ops/sec（耗时 896.8 秒，P50 26.975 ms，P90 41.215 ms）；Cloudflare R2 更新吞吐 42.6 ops/sec（耗时 4,705.3 秒，P50 605.695 ms，P90 680.959 ms）。

针对用户追问「AWS/GCP/Azure/Cloudflare 如何解决痛点，以及 Tigris 降本究竟转换成自身盈利还是让利给客户」，对照 [Tigris 官方定价](https://www.tigrisdata.com/pricing/) 与 [Cloudflare R2 官方定价](https://developers.cloudflare.com/r2/pricing/) 可见清晰分工：
- Cloudflare R2 的破局与代价：R2 同样取消公网 Egress 费用（包括 Workers API、S3 API 与 `r2.dev` 域名出站，但接入其他 Cloudflare 计费服务需另行付费），支持 `SSE-C` 客户自定义加密与 `Wrangler` 命令行管理，并通过 Super Slurper（单次复制 <100 MiB 为 1 次 Class A）与 Sippy（按需回源迁移 <200 MiB 为 1 次 Class A）降低迁出 AWS/GCP 的阻力，同时推出 Basin Catalog 支撑分析型表格式；R2 标准存储仅 \$0.015/GB/月，Class A（含 `UploadPart`、`UploadPartCopy`、`PutBucketEncryption`、`LifecycleStorageTierTransition` 等）\$4.50/百万次，Class B（含 `GetBucketEncryption`、`GetBucketCors`、`UsageSummary` 等）\$0.36/百万次，`DeleteObject`、`DeleteBucket` 与 `AbortMultipartUpload` 免费，每月免费额度高达 10 GB-month、100 万次 Class A 与 1,000 万次 Class B（前 10 万个桶免费，超出后每桶每月 \$0.10）。但在 Cloudflare Billing Policy 计费细节上，R2 采用账单单位向上取整（如 1.1 GB-month 按 2 GB-month 计费，100 万零 1 次请求按 200 万次计费），仅对 401 未认证、`SignatureDoesNotMatch`/`ExpiredRequest`/`RequestTimeTooSkewed` 及 `AccessDenied` 等鉴权失败免计费，而通过鉴权的 `If-None-Match`（412 `PreconditionFailed`）与 `Content-MD5` 不匹配（400 `BadDigest`）仍计入 Class A 收费；同时 Infrequent Access 层（\$0.01/GB/月、Class A \$9.00/百万、Class B \$0.90/百万、检索 \$0.01/GB）受 30 天最低保留期约束，官方示例显示 1,000 个 1 GB 对象存储 5 天后删除仍须按 1,000 GB-month 计费（实际仅 167 GB-month，账单 \$29.90），而 10 万个 100 KB 文件每日读取 1,000 万次的资产托管场景（存储扣除 10 GB 免费额度后为 0 GB-month），月账单中 Class B 请求费占 \$104.40。
- Tigris 的定价机制与毛利结构：Tigris 采用 Global、Single-region、Multi-region 与 Dual-region 同价策略（USA 与 EUR 多区域价格一致），按二进制 GB（1 GB = 2 的 30 次方字节）每日峰值月均计费（如 6 月前 12 天存 10 GB、后 18 天存 20 GB 折算为 16 GB/月）。其 Standard 层为 \$0.02/GB/月、Infrequent Access 为 \$0.01/GB/月（检索 \$0.01/GB，最低保留 30 天）、Archive 为 \$0.004/GB/月（最低保留 90 天，恢复至 Standard 期间免检索费但按 Standard 计费）、Archive Instant Retrieval 为 \$0.004/GB/月（检索 \$0.03/GB，最低保留 90 天）；Class A 操作（含 `CreateBucket`、`CreateMultipartUpload`、`CompleteMultipartUpload`、`CopyObject`、`ListObjects`、`ListObjectsV2`、`ListMultipartUploads`、`ListBuckets`、`ListParts`、`PutBucketCors`、`PutBucketLifecycleConfiguration`、`PutObjectTagging`、`PutObjectAcl`、`PutObjectRetention`、`PutObjectLegalHold`、`PutObjectLockConfiguration`、`PutBucketAcl`、`PutBucketPolicy`、`PutBucketTagging`、`PutBucketAccelerateConfiguration`、`PutBucketOwnershipControls`、`PutObject`）为 \$0.005/千次（\$5.00/百万次），Class B 操作（含 `GetObject`、`GetObjectAcl`、`GetObjectTagging`、`HeadObject`、`HeadBucket`、`GetBucketLocation`、`GetBucketVersioning`、`GetBucketLifecycleConfiguration`、`GetBucketAcl`、`GetBucketCors`、`GetBucketPolicy`、`GetBucketPolicyStatus`、`GetBucketRequestPayment`、`GetBucketTagging`、`GetBucketOwnershipControls`、`GetBucketAccelerateConfiguration`）为 \$0.0005/千次（\$0.50/百万次），`DELETE` 与 `CANCEL` 操作免费，Object Notifications 按 \$0.01/千事件计费；每月免费额度为 5 GB 标准存储、10,000 次 Class A（`PUT`/`COPY`/`POST`/`LIST`）与 100,000 次 Class B（`GET`/`SELECT` 等）；Bucket Forking、生命周期规则与软删除不单收功能费（仅按对应层级存量数据计费），且对 301 Moved Permanently、307 Temporary Redirect、304 Not Modified、400 Bad Request、403 Forbidden、405 Method Not Allowed、409 Conflict、411 Length Required、412 Precondition Failed、416 Requested Range Not Satisfiable、500 Internal Server Error、501 Not Implemented 等错误响应免计费。
- 本工作台推断：Tigris 对客户让利集中于抹平跨云 \$0.05–\$0.09/GB 的 Egress 带宽税以及免除 Bucket Forking 等高级功能费，但自身标准存储（\$0.02 vs R2 \$0.015/GB/月）与请求单价（Class A \$5.00 vs R2 \$4.50/百万次、Class B \$0.50 vs R2 \$0.36/百万次）仍保留溢价空间；其利润来源依赖小对象内联/LSM 缓存降低 IOPS 硬件损耗、并入 Dropbox Magic Pocket 裸金属机群获得硬件折旧优势，以及通过 DBX Agent Cloud 上层高毛利文件系统与多模态内容处理完成二次变现。

### 二、事实纠偏与跨文冲突

1. YCSB 基准测试 Table 3 与正文存在内部统计串表矛盾：在 Tigris 官方发布的 [Small Objects, Big Gains 基准报告](https://www.tigrisdata.com/blog/benchmark-small-objects/) 中，运行阶段总工作量为 100 万次操作（80% 读 = 800,000 次读，20% 写 = 200,000 次写）。Cloudflare R2 总运行耗时为 4,705.3 秒，按操作占比折算，其理论读吞吐为 800,000 / 4,705.3 = 170.0 ops/sec、写吞吐为 200,000 / 4,705.3 = 42.5 ops/sec；该文正文部分也明确写出 R2 读吞吐约为 170 ops/s（对应 Tigris 3,309.8 ops/sec 的约 1/20，与耗时比 19.47x 吻合）且读 P90 延迟大于 199 ms。然而同一页面下方的 Table 3（Read metrics）却将 R2 读延迟与吞吐填为 P50 605.695 ms、P90 680.959 ms、42.6 ops/sec（0.01 x Tigris），与 Table 4（Update metrics）中的 R2 写侧行数据逐字完全一致，属于排版复制错行；且该文顶部摘要横幅所宣称的「86.6x faster than R2 for small object reads」直接取自复制错行的写端 P90（680.959 ms / 7.867 ms = 86.56 倍）。按正文「> 199 ms」读 P90 口径复核，Tigris 对 R2 的小对象读 P90 优势应为超过 25 倍（低于 86.6 倍的标题口径）。
2. 并购进度时点更新：2026-11-05 首发文档及汇编尚标注该交易预计于 2026Q4 完成交割；依据 2026-11-17 Dropbox 与 Tigris 官方博客更新，该 \$350M 全现金收购已完成交割，Tigris 团队已正式并入 DBX Agent Cloud。

### 横向对比

| 维度 | Tigris Data（并入 DBX Agent Cloud） | Cloudflare R2 | AWS S3 / GCP / Azure Blob |
| :--- | :--- | :--- | :--- |
| 数据放置与多云调度 | 全局 `auto` 调度，Storage Follows Compute 自动近算力缓存复制，多区域同价 | 全局分布式对象存储，支持 Super Slurper / Sippy 渐进迁移，配合 Workers API / Cache API 就近服务 | 单区域（Single-region）或有限双/多区域绑定，跨区跨云依赖显式复制配置 |
| 出口带宽费（Egress） | \$0（区域内、跨区、跨云与公网均免费） | \$0（S3 API、`r2.dev` 与 Workers 出站免费） | 约 \$0.05–\$0.09/GB（按区域与公网出站逐 GB 计费） |
| 标准存储与请求定价 | \$0.02/GB/月；Class A \$0.005/千次、Class B \$0.0005/千次；免费额度 5 GB / 10k A / 100k B | \$0.015/GB/月；Class A \$4.50/百万、Class B \$0.36/百万；免费额度 10 GB / 1M A / 10M B（按整单位向上取整） | 区域定价叠加出站传输费、跨区复制费与分层检索费 |
| 1KB 小对象 YCSB 读/写 P90 | 读 P90 7.867 ms（3,309.8 ops/sec）；写 P90 16.543 ms（828.1 ops/sec） | 读 P90 正文 >199 ms（约 170 ops/sec）；写 P90 680.959 ms（42.6 ops/sec） | AWS S3 读 P90 42.047 ms（891.5 ops/sec）；写 P90 41.215 ms（223.6 ops/sec） |
| 快照与分支隔离原语 | 原生 O(1) 零拷贝 Bucket Forking（FoundationDB 倒排时间戳 WAL + 递归父桶查找），不另收功能费 | 无原生零拷贝整桶分叉原语（偏重分析目录 Basin Catalog） | 仅支持单对象粒度版本控制，整桶回滚需逐对象处理 |

### 核心观点

- ==观点==：本工作台推断，Dropbox 以 \$350M 全现金收购累计融资仅 \$25M–\$32M 的 Tigris Data，核心商业算账在于以自身低增速高现金流（单季自由现金流超 \$300M）与 Exabyte 级 Magic Pocket 裸金属基础设施成本优势，换取 AI 原生开发者的多云数据入口与状态隔离原语；纯对象存储在算力和大模型时代已趋近于低毛利获客楔子，Tigris 真正难以被传统公有云快速复制的护城河在于「Storage Follows Compute 零出口费分发 + FoundationDB 倒排时间戳 WAL 实现的 O(1) 零拷贝 Bucket Forking」，只有当 DBX Agent Cloud 成功将这批客户向上转化至有状态 Agent 文件系统与多模态内容权限治理时，这笔并购才能避免拉低 Dropbox 80.6% 的整体毛利基线并打开第二增长曲线。

![AI 时代对象存储架构对决：Tigris（\$350M 并入 Dropbox）vs AWS S3 vs Cloudflare R2（附 YCSB 小对象实测数据）](assets/tigris_vs_cloud_storage_matrix.svg)

---

## 原文摘录与一手信源存证

> 11 月 5 日， Dropbox 宣布以约 3.5 亿美元现金收购 Tigris Data ，并同步推出 DBX Agent Cloud。这是 Dropbox 成立以来金额最大的一笔收购，也意味着这家以云存储起家的公司，正式把业务边界从“保存和共享文件”推进到 AI 应用背后的基础设施。交易预计于 2026 年第四季度完成。
> — 原文摘录，文字段落 1；证据 `digest-material-acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863-excerpt-1@1`

> 这笔交易真正值得关注的，不是 Dropbox 又收购了一家 AI 公司，而是它押注的方向发生了变化： 当 AI 从模型调用进入 Agent 时代，Infrastructure 的核心问题正在从“哪里获得更多算力”，逐渐扩展到“数据如何被存储、调用、迁移，并在不同任务之间保持状态”。
> — 原文摘录，文字段落 2；证据 `digest-material-acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863-excerpt-2@1`

一手材料：

- Dropbox \$350M Acquisition of Tigris Data, DBX Agent Cloud Launch & Q3 2026 Financial Results Dossier · Dropbox, Inc. / Tigris Data, Inc. Official Announcements & Technical Architecture Compilation · [原站](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) · [主体档案：Dropbox](../entities/companies/Dropbox.md) / [主体档案：Fal (fal.ai)](../entities/companies/Fal%20%28fal.ai%29.md) / [主体档案：Railway](../entities/companies/Railway.md) · [本地原件](../../../raw/ae03ff3eb7f8e45837fc0f1b2f3763bea6f942acbdeed352530576dc07f2346d)
  材料版本 `digest-material-ae03ff3eb7f8e45837fc0f1b2f3763bea6f942acbdeed352530576dc07f2346d@1`；获取方式 `primary_source_dossier_compilation`。
  > Dropbox \$350M Acquisition of Tigris Data, DBX Agent Cloud Launch & Q3 2026 Financial Results Primary Source Dossier Dropbox, Inc. / Tigris Data, Inc. — 原文提取
  > 1. Transaction Terms & Strategic Positioning: On November 5, 2026, Dropbox, Inc. — 原文提取
- Dropbox completes acquisition of Tigris Data | Dropbox Blog · Dropbox · [原站](https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data) · [主体档案：Dropbox](../entities/companies/Dropbox.md) · [本地原件](../../../raw/d80a1774945bd6a2b3701440714fba2a0340c1386cc4604041e6050371bf1bf6)
  材料版本 `digest-material-d80a1774945bd6a2b3701440714fba2a0340c1386cc4604041e6050371bf1bf6@1`；获取方式 `http_full_text`。
  > Today, Dropbox completed its acquisition of Tigris Data , a globally distributed, S3-compatible object storage platform purpose-built for AI. — 原文提取
  > Together, we aim to help companies support growing AI workloads while retaining flexibility in where they build and run applications. — 原文提取
- Dropbox plans to acquire Tigris | Tigris Object Storage · Tigris Data · [原站](https://www.tigrisdata.com/blog/dropbox-plans-acquire-tigris/) · [主体档案：Tigris Data](../entities/companies/Tigris%20Data.md) · [本地原件](../../../raw/62e03a37173ced50f47e8707747089ee0d51bfcb58307b947fc181e8948f98fd)
  材料版本 `digest-material-62e03a37173ced50f47e8707747089ee0d51bfcb58307b947fc181e8948f98fd@1`；获取方式 `http_full_text`。
  > pricing with zero egress fees, and the same team. — 原文提取
  > Today, we’re excited to share that Dropbox plans to acquire Tigris. — 原文提取
- Immutable by Design: The Deep Tech Behind Tigris Bucket Forking · Tigris Data · [原站](https://www.tigrisdata.com/blog/bucket-forking-deep-dive/) · [主体档案：Tigris Data](../entities/companies/Tigris%20Data.md) · [本地原件](../../../raw/a3ff83c7133cb6d792be3bb43673ef94c1849fbec5e2cd62be908391c142556d)
  材料版本 `digest-material-a3ff83c7133cb6d792be3bb43673ef94c1849fbec5e2cd62be908391c142556d@1`；获取方式 `http_full_text`。
  > Tigris bucket forking lets you make copies of terabytes of data in microseconds thanks to making objects immutable and ordering time backwards. — 原文提取
  > you can get back to where the counter was at that point in time. — 原文提取
- Small Objects, Big Gains: Benchmarking Tigris Against AWS S3 and Cloudflare R2 · Tigris Data · [原站](https://www.tigrisdata.com/blog/benchmark-small-objects/) · [主体档案：Tigris Data](../entities/companies/Tigris%20Data.md) · [本地原件](../../../raw/392544b118b87ea306aed0e065c529316e97136803a0ae737c58b2e2420bd5ff)
  材料版本 `digest-material-392544b118b87ea306aed0e065c529316e97136803a0ae737c58b2e2420bd5ff@1`；获取方式 `http_full_text`。
  > We have spent a lot of time optimizing Tigris for small objects. This post shares the results of our benchmarks of comparing the performance of Tigris, AWS S3, and Cloudflare R2 when storing and retrieving small objects. — 原文提取
  > storage overhead, and (iii) caching hot items in an on-disk, LSM-backed cache. — 原文提取
- Pricing | Tigris · Tigris Data · [原站](https://www.tigrisdata.com/pricing/) · [主体档案：Tigris Data](../entities/companies/Tigris%20Data.md) · [本地原件](../../../raw/23f634a5cd99d377a92150addd9394dd86a34a29d380a06740ddf91041f7b3ae)
  材料版本 `digest-material-23f634a5cd99d377a92150addd9394dd86a34a29d380a06740ddf91041f7b3ae@1`；获取方式 `http_full_text`。
  > Globally distributed, S3-compatible object storage. Zero egress fees. — 原文提取
  > Are you an agent? We made a pricing page designed for you. — 原文提取
- Pricing · Cloudflare R2 docs · Cloudflare · [原站](https://developers.cloudflare.com/r2/pricing/) · [主体档案：Cloudflare](../entities/companies/Cloudflare.md) · [本地原件](../../../raw/f6e3d68e62fe6d734e529269404d2e3afa0a4575afac4716c2381d60ee212fac)
  材料版本 `digest-material-f6e3d68e62fe6d734e529269404d2e3afa0a4575afac4716c2381d60ee212fac@1`；获取方式 `http_full_text`。
  > Use this file to discover all available pages before exploring further. — 原文提取
  > Class A operations which are more expensive and tend to mutate state. — 原文提取

归属与范围：完成 gstack v2 升级、多源官方链接实证穿透与全部已有存储背景 Storage 101 科普、四大云巨头（AWS/GCP/Azure/Cloudflare）竞品对比、单位经济模型（Unit Economics）、认知复盘及跨云流量费（Egress Fee）扣费环节与账单归属拆解：核实 Dropbox（NASDAQ: DBX）于 2026-11-05 宣布并以约 3.5 亿美元全现金在 2026-11-17 正式完成对 Tigris Data 的收购并推出 DBX Agent Cloud；对照核验 Tigris 公开定价页（\$0.02/GB/月标准存储、免费额度后收 Class A \$0.005/千次与 Class B \$0.0005/千次，纠偏早先“完全免除请求费”口语表述）、YCSB 10M 1KB 小文件自测基准（P90 读延迟 7.867 ms vs S3 42.047 ms vs R2 680.959 ms）、Fal.ai 节省 85% 官方案例、Shadow Bucket 迁移机制（含 --write-through 模式与 Azure Blob 需 s3proxy 垫片）及 Cloudflare R2 定价（\$0.015/GB/月）；补充 Spark Capital、Basis Set Ventures、Himank Chaudhary、Cloudflare 与 AWS 本体关系边，并在 gaps 中显式记录 Tigris 独立 ARR 与毛利稀释指标待 2027 年 2 月披露缺口。

来源缺口：

- `not_disclosed`：Dropbox 管理层截至交割完成尚未公开披露 Tigris Data 的具体独立年化经常性收入（ARR）、净留存率及 DBX Agent Cloud 初期对公司整体 GAAP 毛利率（当前 80.6%）的稀释幅度，预计将在 2027 年 2 月财报窗口首次披露。 [线索](https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data)
- `pending_verification`：Tigris 披露的 Fal.ai 节省 85% 综合存储成本案例与 1,000 万 1KB 小文件 YCSB 基准测试（P90 读延迟 \<8ms）均系 Tigris 官方或联合客户发布口径，尚缺独立第三方长期多云大负载审计对比。 [线索](https://www.tigrisdata.com/blog/benchmark-small-objects/)
- `unverified_claim`：实体关系入库跳过 (Dropbox --acquired--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `unverified_claim`：实体关系入库跳过 (Ovais Tariq (@ovaistariq) --founded--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `unverified_claim`：实体关系入库跳过 (a16z --invested\_in--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖

[返回赛道总览](../赛道总览.md#digest-acdd5dcbbdb362f7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
