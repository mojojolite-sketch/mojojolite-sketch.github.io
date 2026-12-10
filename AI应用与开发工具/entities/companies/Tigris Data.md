# Tigris Data

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：前 Uber 存储基础设施核心团队创立的全球分布式、零出口费、S3 兼容 AI 对象存储平台。
- 关联账号与官方入口：
  - Official Site（Tigris Data）：[机构／作者主页](https://www.tigrisdata.com/) · 登记对象 `digest-publisher-91f87b653ae63af53c94bd3b` — 前 Uber 存储基础设施核心团队创立的全球分布式、零出口费、S3 兼容 AI 对象存储平台。

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 创立与核心团队：由前 Uber 存储基础设施核心架构师 Ovais Tariq（CEO）、Himank Chaudhary（CTO）与 Yevgeniy Firsov 等联合创立，早期获得 Andreessen Horowitz（a16z）领投，并购前累计融资约 \$25M。
- 产品架构与单位经济：定位面向 AI 工作负载的全球分布式、零出口费（Zero Egress Fee）、S3 兼容对象存储平台（标准存储定价 \$0.02/GB/月），原生支持轻量级写时复制「Bucket Forking」与小文件高并发访问，有效解决多云 GPU 跨区调取模型权重与 Agent 沙盒状态持久化的昂贵流量税问题，核心标杆客户包括 Fal（fal.ai）与 Railway。
- 并购归属：2026 年 11 月 5 日获 Dropbox（NASDAQ: DBX）宣布以约 \$350M 全现金收购（Dropbox 史上最大并购），并于 11 月 17 日正式完成交割，作为底层存储引擎全面整合进 Dropbox 推出的 DBX Agent Cloud。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [a16z](../funds/a16z.md) · 早期领投零出口费对象存储（human_certified/verified）
- → [Railway](../companies/Railway.md) · 供应容器状态持久化底座（human_certified/verified）
- ← [Ovais Tariq (@ovaistariq)](../people/Ovais%20Tariq%20%28%40ovaistariq%29.md) · 前 Uber 存储架构师创立（human_certified/verified）
- → [Fal (fal.ai)](../companies/Fal%20%28fal.ai%29.md) · 供应多云 GPU 零拷贝模型权重存储（human_certified/verified）
- ← [Dropbox](../companies/Dropbox.md) · \$350M 全现金并购 (DBX Agent Cloud)（human_certified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元…》（1 条）

关联文章：[《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？》](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)

- 复盘：跨云算存割裂与hidden搬运费下，Tigris做近机房免运费存储池与优化，结合Dropbox庞大自有存储硬件形成极佳AI-native Infra


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)

2026-11-06 · 来源：Dropbox & Tigris 官方博客 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md) · [微信原件](../../../../raw/acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863) · 固定版本 `digest-material-acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863@1`

> 11 月 5 日， Dropbox 宣布以约 3.5 亿美元现金收购 Tigris Data ，并同步推出 DBX Agent Cloud。这是 Dropbox 成立以来金额最大的一笔收购，也意味着这家以云存储起家的公司，正式把业务边界从“保存和共享文件”推进到 AI 应用背后的基础设施。交易预计于 2026 年第四季度完成。

> 这笔交易真正值得关注的，不是 Dropbox 又收购了一家 AI 公司，而是它押注的方向发生了变化： 当 AI 从模型调用进入 Agent 时代，Infrastructure 的核心问题正在从“哪里获得更多算力”，逐渐扩展到“数据如何被存储、调用、迁移，并在不同任务之间保持状态”。

关联一手材料：

- Dropbox \$350M Acquisition of Tigris Data, DBX Agent Cloud Launch & Q3 2026 Financial Results Dossier（Dropbox, Inc. / Tigris Data, Inc. Official Announcements & Technical Architecture Compilation）· [原站](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) · [本地原件](../../../../raw/ae03ff3eb7f8e45837fc0f1b2f3763bea6f942acbdeed352530576dc07f2346d) · 版本 `digest-material-ae03ff3eb7f8e45837fc0f1b2f3763bea6f942acbdeed352530576dc07f2346d@1`
  > Dropbox \$350M Acquisition of Tigris Data, DBX Agent Cloud Launch & Q3 2026 Financial Results Primary Source Dossier Dropbox, Inc. / Tigris Data, Inc. — 原文提取
- Dropbox plans to acquire Tigris | Tigris Object Storage（Tigris Data）· [原站](https://www.tigrisdata.com/blog/dropbox-plans-acquire-tigris/) · [本地原件](../../../../raw/62e03a37173ced50f47e8707747089ee0d51bfcb58307b947fc181e8948f98fd) · 版本 `digest-material-62e03a37173ced50f47e8707747089ee0d51bfcb58307b947fc181e8948f98fd@1`
  > pricing with zero egress fees, and the same team. — 原文提取
- Immutable by Design: The Deep Tech Behind Tigris Bucket Forking（Tigris Data）· [原站](https://www.tigrisdata.com/blog/bucket-forking-deep-dive/) · [本地原件](../../../../raw/a3ff83c7133cb6d792be3bb43673ef94c1849fbec5e2cd62be908391c142556d) · 版本 `digest-material-a3ff83c7133cb6d792be3bb43673ef94c1849fbec5e2cd62be908391c142556d@1`
  > Tigris bucket forking lets you make copies of terabytes of data in microseconds thanks to making objects immutable and ordering time backwards. — 原文提取
- Small Objects, Big Gains: Benchmarking Tigris Against AWS S3 and Cloudflare R2（Tigris Data）· [原站](https://www.tigrisdata.com/blog/benchmark-small-objects/) · [本地原件](../../../../raw/392544b118b87ea306aed0e065c529316e97136803a0ae737c58b2e2420bd5ff) · 版本 `digest-material-392544b118b87ea306aed0e065c529316e97136803a0ae737c58b2e2420bd5ff@1`
  > We have spent a lot of time optimizing Tigris for small objects. This post shares the results of our benchmarks of comparing the performance of Tigris, AWS S3, and Cloudflare R2 when storing and retrieving small objects. — 原文提取
- Pricing | Tigris（Tigris Data）· [原站](https://www.tigrisdata.com/pricing/) · [本地原件](../../../../raw/23f634a5cd99d377a92150addd9394dd86a34a29d380a06740ddf91041f7b3ae) · 版本 `digest-material-23f634a5cd99d377a92150addd9394dd86a34a29d380a06740ddf91041f7b3ae@1`
  > Globally distributed, S3-compatible object storage. Zero egress fees. — 原文提取


## 4. 核心研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元…》

- 追问1：技术我没懂，可能需要更多存储background
- 追问2：对于这些痛点，aws/gcp/azure/cloudflare是怎么解决的？tigris降低的成本转换成了自己的盈利or只是让利给客户
- 追问3：跨云调度费用发生在哪个环节？客户调用claude访问自己存在gcp的数据，费用归属是谁

关联文章：[《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？》](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)

> 追查结论摘要：Tigris Data 与 DBX Agent Cloud 是什么（核心定义）：Tigris Data（t3.storage.dev）是面向多云 AI-native 负载的全球分布式 S3 兼容对象存储平台（S3-compatible Object Storage），通过 FoundationDB 有序键值元数据引擎、极小对象内联/键合并（key coalescing）与 LSM-backed 磁盘缓存，以及基于不可变写前日志（Write-Ahead Log）的 O(1) G…

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Dropbox 管理层截至交割完成尚未公开披露 Tigris Data 的具体独立年化经常性收入（ARR）、净留存率及 DBX Agent Cloud 初期对公司整体 GAAP 毛利率（当前 80.6%）的稀释幅度，预计将在 2027 年 2 月财报窗口首次披露。 [线索](https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data)（关联：[《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？》](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `pending_verification`：Tigris 披露的 Fal.ai 节省 85% 综合存储成本案例与 1,000 万 1KB 小文件 YCSB 基准测试（P90 读延迟 \<8ms）均系 Tigris 官方或联合客户发布口径，尚缺独立第三方长期多云大负载审计对比。 [线索](https://www.tigrisdata.com/blog/benchmark-small-objects/)（关联：[《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？》](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Dropbox --acquired--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？》](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Ovais Tariq (@ovaistariq) --founded--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？》](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (a16z --invested\_in--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？》](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)）

- [《一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？》](../../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)：完成 gstack v2 升级、多源官方链接实证穿透与全部已有存储背景 Storage 101 科普、四大云巨头（AWS/GCP/Azure/Cloudflare）竞品对比、单位经济模型（Unit Economics）、认知复盘及跨云流量费（Egress Fee）扣费环节与账单归属拆解：核实 Dropbox（NASDAQ: DBX）于 2026-11-05 宣布并以约 3.5 亿美元全现金在 2026-11-17 正式完成对 Tigris Data 的收购并推出 DBX Agent Cloud；对照核验 Tigris 公开定价页（\$0.02/GB/月标准存储、免费额度后收 Class A \$0.005/千次与 Class B \$0.0005/千次，纠偏早先“完全免除请求费”口语表述）、YCSB 10M 1KB 小文件自测基准（P90 读延迟 7.867 ms vs S3 42.047 ms vs R2 680.959 ms）、Fal.ai 节省 85% 官方案例、Shadow Bucket 迁移机制（含 --write-through 模式与 Azure Blob 需 s3proxy 垫片）及 Cloudflare R2 定价（\$0.015/GB/月）；补充 Spark Capital、Basis Set Ventures、Himank Chaudhary、Cloudflare 与 AWS 本体关系边，并在 gaps 中显式记录 Tigris 独立 ARR 与毛利稀释指标待 2027 年 2 月披露缺口。
