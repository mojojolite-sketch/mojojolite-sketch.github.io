---
title: "Databento \\$100M C 轮与 \\$1.1B 估值拆解：39 人团队、100G FPGA 旁路与 DBN 零拷贝行情底座"
type: blog_digest
sector: "AI训练与数据"
source: "Databento 官方博客 (Series C)"
published_at: "2026-11-16"
raw_sha256: "f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f"
material_version: "digest-material-f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f@1"
origin_url: "https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation"
trigger_source: "QuantML"
trigger_url: "https://mp.weixin.qq.com/s/7l6t3UOE4vrOBfJpoee1Ew"
trigger_title: "OpenAI和Google都在买单：39 人撑起数据独角兽"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
topic_confidence: 0.8047
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "official_blog"
---

<a id="digest-f5b0941cb8c9dc94"></a>
# Databento \$100M C 轮与 \$1.1B 估值拆解：39 人团队、100G FPGA 旁路与 DBN 零拷贝行情底座

2026-11-16 · Databento 官方博客 (Series C) · 有来源缺口

[本地原件归档](../../../raw/f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f) · 固定材料版本 `digest-material-f5b0941cb8c9dc944cb9d4499752faac12385574d601f129abaeaec12393951f@1` · [一手原站](https://databento.com/blog/databento-raises-100m-series-c-at-a-1-1b-valuation) · [触发线索（QuantML）](https://mp.weixin.qq.com/s/7l6t3UOE4vrOBfJpoee1Ew)

## 观点

- 观点：Databento 凭 39 人团队在 4 个月内连续完成 \$97M B 轮与 \$100M C 轮（估值 \$1.1B）且维持盈利、签约前六大前沿 AI 实验室中的 5 家，本质在于把高频交易机房的 100G FPGA 旁路、C++23/Rust 隔离管线与零拷贝 DBN 格式产品化为 \$0.50/GB 起步的自助基础设施。
- 定义：面向机构交易与前沿 AI 实验室的市场数据基础设施商，通过裸金属硬件旁路与自描述二进制编码 DBN 解决微突发丢包及历史/实时格式割裂问题。
- 背景与归属：MIT 校友 Christina Qi（CEO）与 Luca Lin（CTO，前高频基金 Domeyard LP 联创）创立；2026-07-09 完成 NEA 领投 \$97M B 轮，2026-11-12 完成 Fifth Down Capital 领投、Fitch Ventures 战略参投的 \$100M C 轮；综合官方博客、DBN 文档与 GitHub 仓库核验。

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

## 100G FPGA 旁路、C++23/Rust 隔离与 DBN 零拷贝管线

采集层针对 OPRA.PILLAR（超 140 万期权合约、日均超 2000 亿条更新、96 通道开收盘微突发达 40–50 Gbps，突破常规 10 Gbps 内核栈极限），Databento 在 Equinix NY4/FR2 与 CyrusOne Aurora 裸金属部署 Napatech 100G FPGA 智能网卡（NT200A02），以硬件大缓存、DPDK 内核旁路、动态通道分片与 UTC 25 纳秒精度 PTP GPS 主时钟打标吸收突发，暂存 NVMe 后归档至超 100 PB 存储集群（接入 70+ 交易场所）。

分发层将行情解析与公网分发拆解，通过无锁共享内存队列通信：底层 feed handlers 坚持现代 C++23 重写以实现原地缓冲复用、零引用计数自引用视图与编译期模板协议去重；公网网关采用 Rust 异步调度与背压隔离防止慢客户端反压上游，CME 实测内部端到端中位延迟 6.1 微秒、架构吞吐上限 1400 万条/秒。存储层开源 Apache-2.0 规范 DBN（`databento/dbn`），以自描述头、定长小端 C 结构体（MBO/L3、MBP、Trades、OHLCV）、64 位定点价格、纳秒时间戳与 Zstandard 压缩支持零拷贝内存映射，Google Cloud VMs 单核全订单簿回放超 1910 万条/秒，并由 `dbn-cli` 按需导出 CSV/JSON/Arrow/Parquet。

| 架构层 | 关键组件与机制 | 一手实测指标与商业口径 |
| --- | --- | --- |
| 底层捕获与解析 | Napatech 100G FPGA（NT200A02）+ DPDK + C++23 | 承接 OPRA 96 通道 40–50 Gbps 突发、日均 >2000 亿条 |
| 公网分发网关 | Rust 异步网关 + 无锁共享内存队列 | 端到端中位延迟 6.1 微秒，吞吐上限 1400 万条/秒 |
| 编码与商业化 | 开源 DBN（Zstd 零拷贝）+ 自助按量计费 | 单核回放 >1910 万条/秒；>100 PB；历史 \$0.50/GB 起、牌照费零加价 |

商业杠杆上，公司熬过 2021–2023 早期负毛利后，2024-10 A 轮扩展轮（累计 \$30M）录得营收增 985%、新增 >7,000 客户；2026-07 B 轮时以 24 人提前实现月度盈利（营收同比 6.65 倍、企业留存 97%）；C 轮 39 人（工程师 <30 人、86% 科技背景）未主动募资即在 4 个月内营收再翻倍以上。

## 交叉核查与口径边界

本工作台核查确认沙盒策略限制直抓官网完整 HTML，正文锚定已核验官方公告、工程博客与 GitHub 仓库；关键缺口在于营收绝对额、毛利率、ARR 估值倍数、5 家签约前沿 AI 实验室完整名单与合同占比、及早年负毛利明细均未公开。本工作台推断，估值持续性取决于经审计 ARR 规模与 AI 实验室长期复购占比。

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
