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
- 观点：Dropbox 以 \$350M 全现金收购多云对象存储新锐 Tigris Data，借其“存储随计算迁移”零出站费架构与 O(1) 零拷贝分叉能力，切入 DBX Agent Cloud 三层楔子；实测显示 Tigris 小对象读写显著快于 AWS S3 与 Cloudflare R2，但官方 YCSB 宣传页因误贴 R2 写入行将读性能优势从约 25 倍夸大至 86.6 倍。
- 定义：零拷贝桶分叉（Zero-Copy Bucket Forking）指基于不可变 WAL 与倒序 64 位纳秒时间戳，不复制底层块即可瞬间派生独立对象存储分支。
- 背景与归属：综合 2026-11 交割的 Dropbox（DBX）收购 Tigris 交易文件、Q3 财报、架构文档及 YCSB 基准复核。


## 交易账本与 DBX Agent Cloud 三层战略

![AI 时代对象存储架构对决：Tigris（\$350M 并入 Dropbox）vs AWS S3 vs Cloudflare R2（附 YCSB 小对象实测数据）](assets/tigris_vs_cloud_storage_matrix.svg)
- 交易与团队背景：Tigris 创立于 2021 年，由前 Uber 基础设施工程师 Ovais Tariq、Himank Chaudhary 与 Yevgeniy Firsov 联合创办，此前累计融资 \$25M–\$32M（Spark、a16z、Basis Set 参投），本次以 \$350M 全现金并入 Dropbox，交割历时仅 12 天。
- 种子客户基础：并购前 Tigris 已在 AI 推理与云原生开发者圈层站稳脚跟，典型客户包括多模态推理平台 Fal、云应用平台 Railway 与边缘算力平台 Fly.io，验证了跨区低延迟对象存储的真实刚需。
- 母公司现金牛底座：Dropbox 2026 Q3 营收 \$637.3M（同比增 0.5%）、ARR \$2.555B（增 0.8%）、付费用户 1,820 万、ARPU \$138.76，GAAP 毛利率高达 80.6%、Non-GAAP 营业利润率 42.2%、单季自由现金流超 \$300M、在手现金 \$1.142B，主业增速见顶倒逼其向 AI 基础设施转型。
- 三层架构楔子：Dropbox 规划以 L1 层的 Magic Pocket EB 级自建裸金属底座承接 S3 兼容对象存储，以 L2 层提供有状态 Agent 文件系统与工作区分支，再向 L3 层延伸至多模态处理与企业级治理（含 HIPAA BAA 合规）。

## 零出站费引擎与 O(1) 分叉机制
- 存储随计算迁移：Tigris 主打 \$0 出口流量费（传统公有云普遍收 \$0.05–\$0.09/GB），自动将热数据缓存至离 GPU 或计算节点最近的区域，避免多云训练与推理时的跨区流量罚金。
- 元数据与小对象优化：底层采用 FoundationDB 有序键值存储管理全局元数据，对 AI 工作流中海量小文件实施内联存储（inlining）、键合并（key coalescing）及本地 LSM 磁盘缓存，规避传统对象存储的小文件写放大与高尾延迟。
- 倒序时间戳分叉：借助不可变 WAL 与 `MaxUint64 - UnixNano` 倒序纳秒键（有效跨度至约 2550 年），Tigris 实现 O(1) 常数时间快照与桶分支派生，读取时沿父链递归回溯，删除则以写时复制（CoW）墓碑标记实现分支隔离。
- Agent 沙盒价值：当数百个编程或检索 Agent 并发探索不同代码与数据版本时，零拷贝分叉省去了全量克隆的存储成本与等待时间，使对象存储从冷归档升级为可分支的工作记忆层。

## 定价对决与 YCSB 基准纠偏
- 资费结构对比：Tigris 存储 \$0.02/GB/月、A 类写操作 \$5/百万次、B 类读操作 \$0.50/百万次，免费额度 5 GB/1 万次 A/10 万次 B（报错请求不计费）；Cloudflare R2 存储 \$0.015/GB/月、A 类 \$4.50/百万次、B 类 \$0.36/百万次，免费额度 10 GB/100 万次 A/1,000 万次 B（按向上取整计费）。
- 千万级小对象加载实测：在 Oracle Cloud 运行 1,000 万条 1 KB 对象 Load 负载，Tigris 耗时 6,710.7 秒（1,490.2 ops/s，P90 延迟 35.9 ms），快于 AWS S3 的 8,826.4 秒（1,133 ops/s），更大幅甩开 R2 的 72,063 秒（138.8 ops/s）。
- 混合读写实测对比：在 100 万次 80% 读 / 20% 写混合负载中，Tigris 读达 3,309.8 ops/s（P90 7.867 ms）、写达 828.1 ops/s（P90 16.543 ms）；同期 S3 读 891.5 ops/s（P90 42.047 ms）、写 223.6 ops/s，R2 写仅 42.6 ops/s（P90 680.959 ms）。
- 86.6 倍横幅纠偏：本工作台核查发现，Tigris 官方博客 Table 3 误将 R2 写入行（42.6 ops/s、P90 680.959 ms）复制进读取表，据此打出“比 R2 快 86.6 倍”的标题；但同文正文明确写明 R2 实际读吞吐约 170 ops/s、P90 超 199 ms，真实读延迟优势约为 25 倍。

- 协同兑现路径：Dropbox 依托自建 Magic Pocket 裸金属对象存储体系具备显著的单位存储成本优势，叠加 Tigris 面向多云与 AI 推理开发者的低延迟全局路由及零出站费接口，有望在多 Agent 沙盒状态管理层切出差异化入口，但其商业兑现仍取决于大客户 L3 迁移速度。

## 交叉核查与口径边界
- 财务与功能盲区：本工作台核查确认，Tigris 独立 ARR 及并表对 Dropbox 80.6% 毛利率的稀释幅度要待 2027 年 2 月财报方会披露；另 Bucket Forking 目前仅支持 Standard 存储层且仅限新建桶开启。
- 竞争演化判断：本工作台推断，Magic Pocket 的低成本裸金属与 Tigris 开发者生态具备真实协同，但能否在 AI Agent 状态层挡住 AWS S3 与 R2 降价跟进仍需观察企业级 L3 转化。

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
