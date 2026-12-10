---
title: "OpenAI和Google都在买单：39 人撑起数据独角兽"
type: blog_digest
sector: "AI训练与数据"
source: "Databento 官方博客 (Series C)"
published_at: "2026-11-16"
raw_sha256: "f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f"
material_version: "digest-material-f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f@1"
origin_url: "https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation"
trigger_source: "QuantML"
trigger_url: "https://mp.weixin.qq.com/s/7l6t3UOE4vrOBfJpoee1Ew"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
topic_confidence: 0.8047
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "official_blog"
---

<a id="digest-f5b0941cb8c9dc94"></a>
# OpenAI和Google都在买单：39 人撑起数据独角兽

2026-11-16 · Databento 官方博客 (Series C) · 有来源缺口

[本地原件归档](../../../raw/f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f) · 固定材料版本 `digest-material-f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f@1` · [一手原站](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation) · [触发线索（QuantML）](https://mp.weixin.qq.com/s/7l6t3UOE4vrOBfJpoee1Ew)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Databento 是什么（核心定义）==：Databento 是一家面向机构交易与前沿 AI 实验室的市场数据基础设施公司，通过在 Equinix NY4/FR2 与 CyrusOne Aurora 托管机房部署 Napatech 100G FPGA 智能网卡、现代 C++23 行情解析器、Rust 异步分发网关及自描述零拷贝二进制格式 DBN（Databento Binary Encoding），解决传统 10 Gbps 内核网络栈无法无丢包承接微突发行情以及历史与实时数据格式割裂的工程缺口（[Series C 公告](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)、[OPRA 工程博客](https://databento.com/blog/beyond-40-gbps-processing-opra-in-real-time)）。
- 背景与归属：Databento 由 MIT 校友 Christina Qi（联合创始人兼 CEO）与 Luca Lin（CTO）创立，二人此前曾于 2013 年在 MIT 联合创办高频对冲基金 Domeyard LP（日均交易量峰值约 \$7B，2020 年回撤后关闭）；公司于 2026 年 7 月 9 日完成由 New Enterprise Associates（NEA）领投的 \$97M B 轮融资（获超 \$300M 超额认购），2026 年 11 月 12 日完成由 Fifth Down Capital（创始人兼 CEO 为 Andrew Spellman）领投、Fitch Ventures 作为新战略方参投的 \$100M C 轮融资，投后估值 \$1.1B，现有参投方包括 NEA、DRW Venture Capital、Redpoint Ventures、Tribe Capital、Hedosophia、Trousdale Ventures、Cross Creek、Operator Collective、Alumni Ventures Group（AVG）与 TGVP（B 轮另有 Blindspot Ventures 与 Motley Fool Ventures 参投）（[Series B 公告](https://databento.com/blog/databento-raises-97-million-series-b)、[Series C 公告](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)）。
- 核心实证与边界：C 轮披露团队规模为 39 人（不足 40 人，工程师少于 30 人，86% 具备科学与技术背景，46% 具备机构买方经验，60% 为女性及少数族裔），已签约前六大前沿 AI 实验室中的 5 家以及量化交易机构、券商与资管机构，在未主动募资的情况下于 B 轮后 4 个月内实现营收翻倍以上增长且维持盈利（[Series C 公告](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)）；B 轮时以 24 人提前实现月度盈利、营收同比增长 6.65 倍、创立以来企业客户留存率 97%，2024 年 10 月 \$10M A 轮扩展轮（A 轮累计 \$30M）披露营收增长 985% 并新增超 7,000 家客户（[Series B 公告](https://databento.com/blog/databento-raises-97-million-series-b)）。现网已接入 70+ 交易场所、可用存储容量超 100 PB，内部端到端中位延迟 6.1 微秒、架构吞吐上限 1400 万条/秒，Google Cloud VMs 单核全订单簿回放超 1910 万条/秒（[C++23 vs Rust 博客](https://databento.com/blog/why-we-didnt-rewrite-our-feed-handler-in-rust)、[DBN 技术文档](https://databento.com/docs/standards-and-conventions/databento-binary-encoding)）。信息边界方面，沙盒出口策略限制直接拉取 databento.com 完整页面 HTML（HTTP 403 policy），本文仅基于已核验官方公告、工程博客、技术文档快照及 GitHub 公开仓库；官方未披露营收绝对额、毛利率、EBITDA 利润率、\$1.1B 估值对应 ARR 倍数、各客户群体营收占比明细，亦未公开全部 5 家签约前沿 AI 实验室名单及具体合同金额，早年 2021-2023 年负毛利率细节与 A 轮签字后违约投资方名称同样未公开（[Series C 公告](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)、[Series B 公告](https://databento.com/blog/databento-raises-97-million-series-b)）。
> 口径与利益披露：核心商业、融资与工程性能数据均来源于 Databento 官方融资公告（Series B/C）、官方工程博客、技术文档及开源仓库（[GitHub databento/dbn](https://github.com/databento/dbn)），带有公司官方发布口径属性；其中 1910 万条/秒单核回放速度注明为 Google Cloud VMs 上的用户实测基准，历史数据 \$0.50/GB 起步价及交易所牌照费零加价透传为公司公开商业口径，未经第三方审计复核。

<!-- primary-visual-gallery:begin -->
![原站图表 · The situation 3585f30b55 png](assets/auto_web_f5b0941c_fig1.webp)
![原站图表 · The problem opra is big 2 031a8f1e38 png](assets/auto_web_f5b0941c_fig11.webp)
![原站图表 · Slide 12 b83ecef41b jpg](assets/auto_web_f5b0941c_fig2.webp)
![原站图表 · And it s getting bigger bd6d3c708d png](assets/auto_web_f5b0941c_fig12.webp)
![原站图表 · Slide 13 5aa16365b5 jpg](assets/auto_web_f5b0941c_fig3.webp)
![原站图表 · Channel sharding pre and post rebalancing 1bd138f3d0 png](assets/auto_web_f5b0941c_fig13.webp)
![原站图表 · Slide 14 749fbabfb7 jpg](assets/auto_web_f5b0941c_fig4.webp)
![原站图表 · Impact of out-of-band computation.](assets/auto_web_f5b0941c_fig14.webp)
![原站图表 · Slide 16 18899dfbf5 jpg](assets/auto_web_f5b0941c_fig5.webp)
![原站图表 · Slide 17 0800b3aa45 jpg](assets/auto_web_f5b0941c_fig6.webp)
![原站图表 · Slide 18 9abc8545b5 jpg](assets/auto_web_f5b0941c_fig7.webp)
![原站图表 · Slide 20 05ac024aef jpg](assets/auto_web_f5b0941c_fig8.webp)
![原站图表 · Slide 21 e20c9bfa45 jpg](assets/auto_web_f5b0941c_fig9.webp)
![原站图表 · Slide 22 96c2a3f552 jpg](assets/auto_web_f5b0941c_fig10.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

- ==采集层微突发吸收：OPRA.PILLAR 96 通道与 100G FPGA 硬件旁路==：美国股票期权报价机构 OPRA.PILLAR 覆盖超 140 万个活跃合约，日均产生超 2000 亿条区域报价与 NBBO 更新；当 UDP 组播通道从 48 条扩展至 96 条后，开盘与收盘微突发带宽突破 40 Gbps 至 50 Gbps，超出标准 10 Gbps 链路与常规内核协议栈的处理极限。Databento 在 Equinix NY4/FR2 与 CyrusOne Aurora 机房的裸金属主机上部署 Napatech 100G FPGA 智能网卡（如 NT200A02），利用大容量硬件缓冲区、DPDK 内核旁路、动态通道分片及精度在 UTC 25 纳秒以内的 PTP GPS 主时钟完成接收打标，突发数据暂存 NVMe 后压缩为 PCAP 与 DBN 归档至超 100 PB 存储集群（[OPRA 工程博客](https://databento.com/blog/beyond-40-gbps-processing-opra-in-real-time)、[Series C 公告](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)）。
- ==混合语言隔离架构：现代 C++23 解析器与 Rust 异步分发网关==：为防止慢速公网客户端反向阻塞上游行情捕获，Databento 将底层行情解析（feed handlers）与公网客户端分发网关（public network gateways）拆分为两层，并在裸金属主机上通过无锁共享内存队列通信。底层解析器坚持使用现代 C++23 重写（未改用 Rust），以实现紧凑处理循环之外的原地内存缓冲复用、零引用计数开销的自引用子组件视图，以及借助编译期模板去重适配演进中的交易所协议版本；公网分发网关则采用 Rust 异步调度与背压隔离，CME 及实时网关实测内部端到端中位延迟为 6.1 微秒，架构吞吐上限达 1400 万条/秒（[C++23 vs Rust 博客](https://databento.com/blog/why-we-didnt-rewrite-our-feed-handler-in-rust)）。
- ==统一标准化编码：DBN 二进制规范与零拷贝回放==：Databento Binary Encoding（DBN）是覆盖实时流、历史流、批量扁平文件及所有官方客户端内存表示的默认编码与存储格式，已在 Apache-2.0 协议下开源（[GitHub databento/dbn](https://github.com/databento/dbn)），提供 Rust crate（dbn）、命令行转码工具（dbn-cli）及 Python 绑定包（databento-dbn / databento_dbn）。DBN 内置自描述元数据头与小端序定长 C-compatible 结构体（涵盖 MBO/L3、MBP、Trades、OHLCV），采用 64 位定点整数价格、纳秒级时间戳与 Zstandard 压缩，支持从磁盘或网络缓冲区直接零拷贝指针映射至内存，并可通过 dbn-cli 导出为 CSV、JSON、Apache Arrow 与 Parquet；Google Cloud VMs 用户实测单核全订单簿回放速率超过 1910 万条/秒（[DBN 技术文档](https://databento.com/docs/standards-and-conventions/databento-binary-encoding)、[GitHub databento/dbn](https://github.com/databento/dbn)）。
- ==自助式商业化与人均杠杆演进==：Databento 对历史数据采用按用量计费（\$0.50/GB 起），并对交易所牌照费实行零加价透传；公司在经历 2021-2023 年早期负毛利率及 A 轮签字投资方撤资导致的过桥融资压力后，依靠高自动化物理管线在 2024 年 10 月 A 轮扩展轮实现 985% 营收增速与超 7,000 名新增客户，并在 2026 年 7 月至 11 月间凭借 24 人至 39 人的精简团队完成 \$97M B 轮与 \$100M C 轮融资，客户群从量化交易拓展至前六大前沿 AI 实验室中的 5 家，CEO Christina Qi 将这一少于 40 人跨越 \$1.1B 估值的结构归因于传统重物理基建行情行业中罕见的工程自动化效率（[Series B 公告](https://databento.com/blog/databento-raises-97-million-series-b)、[Series C 公告](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)）。

### 横向对比

![机制横向对比：底层捕获与行情解析 vs 公网客户端分发网关 vs 存储编码与分析导出](assets/auto_f5b0941c_matrix.svg)

| 架构与格式维度 | 代表组件 | 核心机制与工程取舍 | 实测指标与边界 | 依据来源 |
| :--- | :--- | :--- | :--- | :--- |
| 底层捕获与行情解析 | Napatech 100G FPGA（NT200A02）+ DPDK + C++23 Feed Handler | 硬件大缓存与内核旁路吸收微突发，C++23 实现循环外缓冲复用、零引用计数视图与模板协议去重 | 承接 OPRA 96 通道 40 Gbps 至 50 Gbps 突发与日均超 2000 亿更新；对比 10 Gbps 与常规内核栈减少丢包 | [OPRA 工程博客](https://databento.com/blog/beyond-40-gbps-processing-opra-in-real-time)、[C++23 vs Rust 博客](https://databento.com/blog/why-we-didnt-rewrite-our-feed-handler-in-rust) |
| 公网客户端分发网关 | Rust 异步网关 + 无锁共享内存队列 | 异步调度与背压隔离保护上游捕获链路，避免慢速客户端拖垮实时接收 | 内部端到端中位延迟 6.1 微秒，架构吞吐上限 1400 万条/秒 | [C++23 vs Rust 博客](https://databento.com/blog/why-we-didnt-rewrite-our-feed-handler-in-rust) |
| 存储编码与分析导出 | DBN（默认格式） vs CSV/JSON/Apache Arrow/Parquet | DBN 以自描述头、定长 C-compatible 结构体、64 位定点价格及 Zstandard 压缩支持零拷贝；通用格式由 dbn-cli 按需转码 | Google Cloud VMs 单核全订单簿回放超 1910 万条/秒；底层归档超 100 PB | [DBN 技术文档](https://databento.com/docs/standards-and-conventions/databento-binary-encoding)、[GitHub databento/dbn](https://github.com/databento/dbn) |

### 核心观点

- ==观点==：本工作台推断，Databento 以 39 人团队跨越 \$1.1B 估值并覆盖前六大前沿 AI 实验室中的 5 家，核心支撑在于将高频交易机房里的 100G FPGA 旁路、C++23 与 Rust 隔离管线及零拷贝 DBN 格式封装为按 \$0.50/GB 起步的自助基础设施，把原本分散在买方机构内部的百人级行情基建重资产转化为跨量化交易与 AI 训练数据管线复用的公共底座；但评估其后续估值持续性仍需补齐 ARR 绝对规模、毛利率曲线及 AI 实验室复购占比的经审计披露。

---

## 原文摘录与一手信源存证

> 全球前六大前沿 AI 实验室里，有五家是它的签约客户。如果不是上周突然宣布拿下 1 亿美元 C 轮融资、把估值推上 11 亿美元，很多人甚至没听过这家叫 Databento 的小团队。
> — 原文摘录，文字段落 1；证据 `digest-material-f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f-excerpt-1@2`

> Databento 将交易所牌照费以零加价方式直接转由下游客户承担，自身只收取纯粹的数据处理与传输服务费，避开了垫资与坏账风险。
> — 原文摘录，文字段落 2；证据 `digest-material-f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f-excerpt-2@2`

一手材料：

- Databento raises \$100M Series C at a \$1.1B valuation · Databento 官方博客 (Series C) · [原站](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation) · [主体档案：Databento](../entities/companies/Databento.md) / [主体档案：Fifth Down Capital](../entities/funds/Fifth%20Down%20Capital.md) / [主体档案：Christina Qi](../entities/people/Christina%20Qi.md) · [本地原件](../../../raw/9e79ddc37f5777c043e6f559d6e686522a305aefc7a4e405798f9443af5735a3)
  材料版本 `digest-material-9e79ddc37f5777c043e6f559d6e686522a305aefc7a4e405798f9443af5735a3@1`；获取方式 `web_search_verified_primary`。
  > - Databento announced a \$100 million Series C financing round on November 12, 2026, reaching unicorn status at a \$1.1 billion post-money valuation. — 原文提取
  > - Lead Investor: Fifth Down Capital (early pre-revenue investor; Andrew Spellman, founder and CEO of Fifth Down Capital). — 原文提取
- GitHub - databento/dbn: Databento Binary Encoding (DBN) · Databento (GitHub) · [原站](https://github.com/databento/dbn) · [主体档案：Databento](../entities/companies/Databento.md) · [本地原件](../../../raw/d2b6398b5d217aeef0fa66fb26bab521181ce1cfd328a9d49cef2c885975ac8b)
  材料版本 `digest-material-d2b6398b5d217aeef0fa66fb26bab521181ce1cfd328a9d49cef2c885975ac8b@1`；获取方式 `http_full_text_snapshot`。
  > coding (DBN) is an extremely fast message encoding and storage format for normalized market data. — 原文提取
  > The DBN specification includes a simple, self-describing metadata header and a fixed set of struct definitions, which enforce a standardized way to normalize market data. — 原文提取
- Databento raises \$97M Series B · Databento 官方博客 (Series B) · [原站](https://databento.com/blog/databento-raises-97-million-series-b) · [主体档案：Databento](../entities/companies/Databento.md) · [本地原件](../../../raw/4d81af1d7182fc3190fecf88563fd8ebcf80eb188397e51d76cfa0d82952ea7c)
  材料版本 `digest-material-4d81af1d7182fc3190fecf88563fd8ebcf80eb188397e51d76cfa0d82952ea7c@1`；获取方式 `web_search_verified_primary`。
  > - Databento closed a \$97 million Series B round on July 9, 2026, led by New Enterprise Associates (NEA), with over \$300 million in oversubscribed demand. — 原文提取
  > - Participating investors included DRW Venture Capital, Redpoint Ventures, Tribe Capital, Alumni Ventures, Blindspot Ventures, Cross Creek, Fifth Down Capital, Motley Fool Ventures, Operator Collective, TGVP, and Trousdale Ventures. — 原文提取
- Why we didn't rewrite our feed handler in Rust · Databento 工程博客 (C++23 vs Rust) · [原站](https://databento.com/blog/why-we-didnt-rewrite-our-feed-handler-in-rust) · [主体档案：Databento](../entities/companies/Databento.md) · [本地原件](../../../raw/aa4df9111f53c292cdb880b15d2dc1b7619fc6690b8d37365d669da86b58363f)
  材料版本 `digest-material-aa4df9111f53c292cdb880b15d2dc1b7619fc6690b8d37365d669da86b58363f@1`；获取方式 `web_search_verified_primary`。
  > - Databento maintains a hybrid architecture separating its low-level feed handlers from its client-facing network distribution gateways. — 原文提取
  > - Core feed handlers were rewritten in modern C++23 rather than Rust to allow in-place memory buffer reuse outside tight processing loops, self-referential subcomponent views without reference-counting overhead, and compile-time template deduplication across evolving exchange protocol versions. — 原文提取
- Beyond 40 Gbps: Processing OPRA in real-time · Databento 工程博客 (OPRA) · [原站](https://databento.com/blog/beyond-40-gbps-processing-opra-in-real-time) · [主体档案：Databento](../entities/companies/Databento.md) · [本地原件](../../../raw/762238dd5546ea9a1ff71886efd6ded383829e8dcbf5b41c08fceb5ea1933689)
  材料版本 `digest-material-762238dd5546ea9a1ff71886efd6ded383829e8dcbf5b41c08fceb5ea1933689@1`；获取方式 `web_search_verified_primary`。
  > - Options Price Reporting Authority (OPRA.PILLAR) consolidates US equity options across \>1.4 million active contracts and generates over 200 billion regional quotes and NBBO updates per day. — 原文提取
  > - OPRA expanded from 48 to 96 UDP multicast lines/channels; microburst bandwidth spikes past 40-50 Gbps during market open and close, exceeding standard 10 Gbps or naive kernel network stacks. — 原文提取
- Databento Binary Encoding (DBN) Specification · Databento 官方技术文档 · [原站](https://databento.com/docs/standards-and-conventions/databento-binary-encoding) · [主体档案：Databento](../entities/companies/Databento.md) · [本地原件](../../../raw/fadf7f43f60c038a0841f7bc391635fad48e899e5e5fbe93c2b6142825074743)
  材料版本 `digest-material-fadf7f43f60c038a0841f7bc391635fad48e899e5e5fbe93c2b6142825074743@1`；获取方式 `web_search_verified_primary`。
  > - DBN is Databento's normalized binary encoding and storage format across live streaming, historical streaming, and batch flat files. — 原文提取
  > - Features a self-describing metadata header, fixed-size little-endian C-compatible struct layouts (MBO/L3, MBP, Trades, OHLCV), 64-bit fixed-point integer prices, and nanosecond-resolution timestamps. — 原文提取

归属与范围：已通过 search\_web 穿透核验 Databento 官方 Series C 公告（2026-11-12）、Series B 公告（2026-07-09）、C++23/Rust 与 OPRA 工程博客、DBN 技术文档及直采 HTTP 200 的 GitHub 官方仓库 databento/dbn，将 QuantML 二手编译微信文降格为 trigger\_source，并显式标出跨期口径混用与未披露财务缺口。

来源缺口：

- `unavailable`：沙盒出口策略限制直接拉取 databento.com 全页 HTML（HTTP 403 policy），已通过 search\_web 核验官方 Series C/B 公告、C++23/Rust 与 OPRA 工程博客及 DBN 文档摘要快照；完整页面逐字原稿待出沙盒补抓 [线索](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)
- `not_disclosed`：Databento 未对外披露具体年度/季度营收绝对额、毛利率、EBITDA 利润率、\$1.1B 估值对应 ARR 倍数，以及“大型金融机构与 AI 实验室占 90% 营收”的经审计财务明细 [线索](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)
- `not_disclosed`：官方公告仅说明签约前六大前沿 AI 实验室中的 5 家，未完整披露全部 5 家实验室名单及 Snowflake/Google 具体合同金额；早期 A 轮签字后违约投资方名称与 CTO Luca Lin 独立公开社交主页亦未核实到官方索引 [线索](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation)

[返回赛道总览](../赛道总览.md#digest-f5b0941cb8c9dc94) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
