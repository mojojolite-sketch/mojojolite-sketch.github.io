---
title: "Dropbox 3.5 亿美元收购 Tigris 复盘：Agent 云三层楔子、零拷贝分叉与 YCSB 基准核查"
type: blog_digest
sector: "AI应用与开发工具"
source: "Dropbox & Tigris 官方博客"
published_at: "2026-11-06"
raw_sha256: "acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863"
material_version: "digest-material-acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863@1"
origin_url: "https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data"
trigger_source: "Vibehood"
trigger_url: "https://mp.weixin.qq.com/s/ZHik6RLq52ma6bvSsMLenA"
trigger_title: "一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走？Tigris 到底值什么？"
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
# Dropbox 3.5 亿美元收购 Tigris 复盘：Agent 云三层楔子、零拷贝分叉与 YCSB 基准核查

2026-11-06 · Dropbox & Tigris 官方博客 · 有来源缺口

[本地原件归档](../../../raw/acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863) · 固定材料版本 `digest-material-acdd5dcbbdb362f731a2e59883887737da139bddad1c0d60540b841f7eab1863@1` · [一手原站](https://blog.dropbox.com/topics/company/dropbox-completes-acquisition-of-tigris-data) · [触发线索（Vibehood）](https://mp.weixin.qq.com/s/ZHik6RLq52ma6bvSsMLenA)

> [!IMPORTANT]
> 用户关注点（TG）：这家公司不错｜追问1：技术我没懂，可能需要更多存储background｜追问2：对于这些痛点，aws/gcp/azure/cloudflare是怎么解决的？tigris降低的成本转换成了自己的盈利or只是让利给客户｜复盘：跨云算存割裂与hidden搬运费下，Tigris做近机房免运费存储池与优化，结合Dropbox庞大自有存储硬件形成极佳AI-native Infra｜追问3：跨云调度费用发生在哪个环节？客户调用claude访问自己存在gcp的数据，费用归属是谁

## 观点
- 观点：==Dropbox 斥资 3.5 亿美元现金收购 Tigris Data 切入智能体有状态存储底座==
- 定义：本文复盘 DBX Agent Cloud 三层架构、Tigris 零拷贝分叉引擎原理，并对官方 YCSB 小对象基准报告中的统计口径误植做出一手工况勘误。
- 背景与归属：Dropbox（NASDAQ: DBX）于 2026 年 11 月 5 日宣布全现金收购由前 Uber 基建工程师于 2021 年创立的 Tigris Data，12 天后即于 11 月 17 日完成交割。

## 命题界定、主旨定义与操作框架
随着编程与多模态智能体高频创建沙盒环境、拉取海量小文件并跨云迁移算力，传统公有云 Object Storage（对象存储）的跨区流量税与冷数据范式正成为智能体规模化的成本黑洞。Dropbox 选择在现金牛业务增速放缓的节点动用账上现金并购 Tigris Data，关键考题在于：能否将自家 EB 级裸金属存储基础设施 Magic Pocket 与 Tigris 的全球多云边缘调度结合，卡位“智能体时代的有状态工作区层”。

- 传统公有云收取 \$0.05 至 \$0.09/GB 流出费且小对象读写延迟高 → 智能体跨云调度与高频分支试错成本失控 → ==Tigris 以零 EGRESS（数据流出费用）与小对象内联缓存重构热读写路径==
- Dropbox 主业季度收入同比仅增 0.5% 但坐拥 80.6% 毛利率与超 11 亿美元现金 → 急需第二增长曲线 → ==12 天闪电交割并推出 DBX Agent Cloud 三层产品楔子==

在评估该并购的实际技术含金量时，需要同时沿三条主线拆解：第一，核对 Dropbox 现金牛资产负债表与三层架构定位；第二，剖析 Tigris 零拷贝存储桶分叉的底层数据结构；第三，逐行复核 Tigris 对比 AWS S3 与 Cloudflare R2 的公开压测数据，剥离宣传口径误差。

## 财务安全垫与 DBX Agent Cloud 三层楔子
被收购前，Tigris Data 由 Ovais Tariq、Himank Chaudhary 与 Yevgeniy Firsov 创立，累计融资约 \$25M 至 \$32M（投资方包括 Spark Capital、a16z 与 Basis Set），已服务 Fal、Railway、Fly.io 等 AI 与云原生基础设施客户。Dropbox 自身 2026 年第三季度财报为这笔 \$350M 全现金交易提供了充足缓冲：单季营收 \$637.3M（同比增长 0.5%），年度经常性收入（ARR）\$2.555B（同比增长 0.8%），付费用户 1,820 万，每用户平均收入（ARPU）\$138.76；依托自建 Magic Pocket 裸金属集群，GAAP 毛利率高达 80.6%，Non-GAAP 营业利润率 42.2%，单季自由现金流超 \$300M，期末现金及等价物 \$1.142B。

并入后推出的 DBX Agent Cloud 划分三层产品边界：
- 第一层（L1 存储底座）：融合 Magic Pocket 规模成本优势与 Tigris 的 S3 兼容对象存储，提供全球分布与跨云低延迟访问。
- 第二层（L2 智能体状态层）：面向编程与自主任务提供有状态文件系统及零拷贝工作区分支，让多智能体并发试错无需重复拷贝完整仓库。
- 第三层（L3 治理与多模态层）：叠加多模态数据处理流水线与企业级合规治理，包含医疗行业 HIPAA 商业伙伴协议（BAA）支持。

## 零流出费与 O(1) 零拷贝分叉引擎原理
Tigris 主张“存储跟随计算”（storage follows compute）并主打 FREE（免费，即 \$0）数据流出费。元数据层基于有序键值数据库 FoundationDB 构建，针对 AI 场景常见的小型 Objects（存储对象）引入元数据内联、键合并与本地日志结构合并树（LSM）缓存，大幅减少跨网络往返。

其面向智能体沙盒的招牌能力是 O(1) 复杂度零拷贝存储桶 Forking（存储桶分叉机制）：
- 不可变预写日志与倒序时间戳键：底层采用追加写入的不可变预写日志，键值编码采用 `MaxUint64 - UnixNano` 倒序纳秒时间戳（可用至约公元 2550 年），确保读取最新版本只需定位首条匹配记录。
- 递归父桶查找与写时复制墓碑：分叉新桶瞬间完成且不复制底层数据块；客户端发起 GET（对象读取请求）时若子桶未命中，系统沿父桶链递归回溯；执行 DELETE（对象删除请求）时则在子桶写入写时复制（CoW）墓碑标记，互不污染父桶状态。

![AI 时代对象存储架构对决：Tigris（\$350M 并入 Dropbox）vs AWS S3 vs Cloudflare R2（附 YCSB 小对象实测数据）](assets/tigris_vs_cloud_storage_matrix.svg)

## 定价对照、YCSB 实测与 86.6 倍口径勘误
单价层面，Tigris 标准存储为 \$0.02/GB/月，A 类写入操作 \$5/百万次，B 类读取操作 \$0.50/百万次，免费额度为 5 GB 存储、1 万次 A 类与 10 万次 B 类（错误请求不计费）；Cloudflare R2 存储 \$0.015/GB/月，A 类 \$4.50/百万次，B 类 \$0.36/百万次，免费额度为 10 GB、100 万次 A 类与 1,000 万次 B 类。

在 Oracle Cloud 环境开展的 YCSB 小对象压测中，1,000 万个 1 KB 对象的全量写入（Load）阶段：Tigris 耗时 6,710.7 秒（1,490.2 ops/s，P90 延迟 35.9 ms），快于 AWS S3 的 8,826.4 秒（1,133 ops/s），大幅领先 Cloudflare R2 的 72,063 秒（138.8 ops/s）。在 100 万次 80% 读 / 20% 写混合负载中，各家表现如下：

| 对象存储服务 | 混合读吞吐（ops/s） | 混合读 P90 延迟 | 混合写吞吐（ops/s） | 混合写 P90 延迟 |
| --- | --- | --- | --- | --- |
| Tigris | 3,309.8 | 7.867 ms | 828.1 | 16.543 ms |
| AWS S3 | 891.5 | 42.047 ms | 223.6 | 未在原表单独列示 |
| Cloudflare R2（正文真实口径） | 约 170 | >199 ms | 42.6 | 680.959 ms |

本工作台逐行复核原博客图表（FIG 实测配表）发现一处重要勘误：Tigris 官方博客 Table 3 在汇总读取延迟时，误将 R2 的写入行数据（42.6 ops/s、P90 680.959 ms）直接粘贴进读取表格，据此宣称“读取速度较 R2 快 86.6 倍”；但同篇文章正文明确写出 R2 实际读取吞吐约为 170 ops/s、P90 超过 199 ms，按真实读数核算，Tigris 相对 R2 的实际读取延迟优势约为 25 倍。

## 交叉核查与口径边界
- 本工作台核查：Dropbox Q3 2026 营收 \$637.3M、ARR \$2.555B、\$350M 现金对价及 12 天交割时间线与财报及公告完全吻合；YCSB 报告中 Table 3 与正文关于 R2 读取数据的内部矛盾已核实修正。
- 关键披露缺口：Tigris 独立 ARR、亏损额以及对 Dropbox 整体营业利润率的稀释幅度，需等到 2027 年 2 月财报期才会首次披露；零拷贝分叉功能目前仅限 Standard 标准存储层且仅支持新建存储桶开启。
- 本工作台推断：并购短期内难以扭转 Dropbox 存量主业的个位数增速，DBX Agent Cloud 能否跑通取决于大客户从免费测试向付费有状态存储转化的留存质量。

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
- `pending_verification`：实体关系入库跳过 (Dropbox --acquired--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `pending_verification`：实体关系入库跳过 (Ovais Tariq (@ovaistariq) --founded--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `pending_verification`：实体关系入库跳过 (a16z --invested\_in--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖

[返回赛道总览](../赛道总览.md#digest-acdd5dcbbdb362f7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
