---
title: "DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解"
type: blog_digest
sector: "分布式计算"
source: "DeepSeek-AI"
published_at: "2026-12-07"
raw_sha256: "5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09"
material_version: "digest-material-5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09@1"
origin_url: "https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md"
trigger_source: "智猩猩AI"
trigger_url: "https://mp.weixin.qq.com/s/wzVUUF6XSo-aIN25jLL84g"
trigger_title: "DeepSeek的低价底气：超11万TB缓存池曝光！"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9671
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "kernel_inference_serving", "pattern_id": "disaggregated_prefill_decode", "system": "DeepInfer + 3FS KV Cache Cluster", "entity": "DeepSeek（深度求索）", "mechanism": "E/P/D 分离推理配合独立 3FS 存储集群（约 100 PiB SSD、10+2 纠删码），经 GDR RDMA 异步预取重叠计算；SWA 状态留存本机内存并以 128-token 有界重放重建。", "metric_or_tradeoff": "单集群日吞吐 155 万亿 Token，每 GPU 逻辑缓存 14.4 TB；Agent 72 小时/对话 7 天保留；谷时卡时收入 17.6 美元（950DT）与 47.5 美元（SM100）。", "source_url": "https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md"}, {"layer_id": "kernel_inference_serving", "pattern_id": "custom_low_precision_kernel", "system": "DeepInfer (FlashMLA / DeepGEMM / DSpark)", "entity": "DeepSeek（深度求索）", "mechanism": "Decode 启用 Wide-EP（EP64-128）与 EPLB 冗余专家热迁移，结合 FP4/MXFP8 量化（主 KV e4m3、SWA 528B/token）及 DSpark 动态长度投机解码。", "metric_or_tradeoff": "最小高效单元 64P+64D（128 卡）；DSpark 减少约 30% 验证量、60 并发增效 5.4%；开源版 FlashMLA 端到端性能差距不超过 5%。", "source_url": "https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md"}]
---

<a id="digest-5b03568238b4e74e"></a>
# DeepSeek V4.1 Flash 推理架构与百 PiB 级 3FS 缓存池工程拆解

2026-12-07 · DeepSeek-AI · 有来源缺口

[本地原件归档](../../../raw/5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09) · 固定材料版本 `digest-material-5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09@1` · [一手原站](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md) · [触发线索（智猩猩AI）](https://mp.weixin.qq.com/s/wzVUUF6XSo-aIN25jLL84g)

## 观点
- 观点：==DeepSeek V4.1 Flash 缓存命中输入低至 \$0.003/百万 Token（较未命中低 50 倍），源于 CED 非对称==激活与 1/8 SSD 压缩，叠加 100 PiB 独立 3FS 缓存池、10+2 纠删码与 GDR 预取耦合；推理壁垒已外溢至存算分离调度。
- 定义：系统以 DeepInfer 与 100 PiB 级 3FS SSD 缓存池为底座，按 VE、Prefill 与 Decode 三阶段分离部署，经前缀哈希链复用上下文。
- 背景与归属：据 DeepSeek-AI 部署 Q&A、DeepInfer 文档与定价指南；2026-10-20 开源 DeepInfer（Apache 2.0）与 deepseek-recipe（MIT），闭源保留 kvcache-store 与线上调度。

<!-- primary-visual-gallery:begin -->
![原站图表 · DeepSeek V4.1 Flash inference system architecture](assets/auto_web_5b035682_fig1.webp)
![原站图表 · EP8 vs. EP64 decode throughput](assets/auto_web_5b035682_fig2.webp)
![原站图表 · Prefill: non-cached input throughput vs. latency](assets/auto_web_5b035682_fig3.webp)
![原站图表 · Decode: output throughput vs. per-user speed](assets/auto_web_5b035682_fig4.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

长上下文与多轮 Agent 推理中，传统缓存架构面临三类难以兼顾的工程瓶颈：

- 算存耦合与亲和路由冲突：当 KV 缓存（键值缓存，保存前文注意力结果以避免重复计算）寄存在计算节点本地时，负载均衡器被迫把相同前缀绑定到固定机器，热点与单机宕机均会导致负载倾斜与缓存失效。官方披露计算节点故障率较存储节点高一个数量级以上，物理分离可消除单机宕机丢 KV 的风险。
- CXL 集中式内存池成本失衡：依托 CXL（高速内存互联总线）建集中式 L2 DRAM 内存池在百 PiB 级容量下成本高企；在 KV 深度压缩且读盘与计算重叠的前提下，SSD 集群单位容量成本远低于 DRAM。
- 滑动窗口重算开销：在滑动窗口注意力（SWA，只关注最近固定窗口词元的注意力机制）模型里，若分页缓存命中但本地窗口状态缺失，传统做法需重跑 2,560 Token 窗口。

DeepSeek 据此搭建了单集群日吞吐 155 万亿 Token 的存算分离基线，专用 3FS（分布式闪存文件系统）缓存池约 100 PiB（十进制折合 11.26 万 TB），每在线 GPU 对应约 14.4 TB 逻辑缓存空间（物理盘阵需求更高）。单台缓存服务器推荐配 20 块 30.73 TB SSD（单机 614.6 TB），持续提供 ≥40 GB/s 读吞吐与 ≥5 GB/s 写吞吐，容量至少留存 24 小时数据。

## 模型压缩、分层缓存与 3FS 存算分离机制

DeepSeek-V4.1-Flash 为 552B 总参数混合专家（MoE，每次仅唤醒部分子网络）模型，采用因果编码器-解码器（CED，将输入理解与输出生成拆分为不同通路的非对称架构），输入激活 8B、输出激活 16B，支持 1M 上下文与最高 384K 输出，单 Token 仅需前代 1/4 HBM（高带宽显存）与 1/8 SSD 空间。

| 缓存类型 | 驻留介质 | 数据格式与粒度 | 跨机获取方式 | 生命周期与作用 |
| :--- | :--- | :--- | :--- | :--- |
| 在途块状 KV | 推理 GPU HBM | 主 KV e4m3 FP4 / 索引器 MXFP4 | P 至 D 通道直传 | 单次请求期驻留，支撑实时注意力 |
| SWA 状态缓存 | 源机本地主机内存 | 20 层×134 Token×528 B（MXFP8，1,415,040 B） | Entrypoint 寻址 + 400G VLAN | 仅存 128-token 整数倍边界 |
| 分页块状 KV | 独立 3FS SSD 集群 | 10+2 纠删码 / 128-token 块 | 异步预取 + GDR 换入 HBM | Agent 3 天 / 对话 7 天，消除重复 Prefill |

- 纠删码与并发读：3FS 用 10+2 纠删码（10 份数据块加 2 份校验块，可容忍同时丢失 2 节点）；读请求并发发往 11 节点，先返任意 10 个即可解码，屏蔽长尾磁盘与网络抖动。
- 分层 TTL 与 GDR 换入：GC Worker 按水位线执行 LRU 淘汰，Agent 流量 TTL 为 3 天（72 小时，覆盖周末），聊天流量为 7 天（缩至 3 天整体命中率降 0.5%–1%）。Entrypoint 对本地 kvcache-store 做哈希链匹配后，异步拉至共享内存，再经 GPUDirect RDMA（GDR，网卡绕过 CPU 直写显存）换入 HBM 与前向计算逐层重叠，避开 CUDA Copy Engine 细粒度瓶颈。
- SWA 有界重放（Bounded Replay）：分页 KV 命中而本地 SWA 缺失时，仅对末尾 128 个 Token 局部重放即可重建近似状态，免去重跑 2,560 Token 窗口，使解码器侧预填充计算量几乎减半。

## API 峰谷定价与双硬件调度实绩

DeepSeek API 默认开启硬盘上下文缓存，在请求边界、公共前缀与固定间隔自动切片。谷时段覆盖非峰时段及中国法定节假日全天，价格为峰时段（工作日 UTC 01:00–04:00 及 06:00–10:00）的 50%。

| 计费项（每百万 Token） | 峰时段 | 谷时段 | 价差说明 |
| :--- | :--- | :--- | :--- |
| 输入（缓存命中） | \$0.006 | \$0.003 | 较未命中低 50 倍 |
| 输入（缓存未命中） | \$0.30 | \$0.15 | 谷价为峰价 50% |
| 输出 Token | \$1.20 | \$0.60 | 谷价为峰价 50% |

单次输入 100 万 Token 在谷时段全未命中需 \$0.15，90% 命中降至 \$0.0177（压降约 8.5 倍）。生产集群输入缓存平均命中率达 96%，谷时单卡小时收入在 Ascend 950DT-PC16 UBL128 为 \$17.6、NVIDIA SM100 为 \$47.5。

## 工程边界与可复现条件

- 硬件栈与最小规模门槛：DeepInfer 兼容 NVIDIA SM100（CUDA ≥13.2）与华为昇腾 950/950DT（CANN 9.3）；Prefill 用 EP2–8/DP2–8，Decode 用 Wide-EP（EP64–128），最小高效单元为 64P+64D（128 卡），跨数据中心 P/D 需每 8 卡 400 Gbps 带宽。
- 生产调度与投机解码：Prefill 按四档上下文分桶拉取，达离线基准 80%；EPLB 将慢卡不平衡度 moe_lb 控在 1.045–1.090；DSpark 动态投机解码（小模型草拟多步词元再由大模型并行验证）在 60 并发下将验证长度从 5.00 压至 3.58，净吞吐 +5.4%（96 并发 +11.0%）。

## 交叉核查与口径边界

- 本工作台核查：8.5 倍账单压缩仅计输入侧，不含 \$0.60/\$1.20 百万 Token 输出计费；50 倍价差要求从第 0 个 Token 起严格前缀只追加，任何早期删改或随机时间戳均会导致后续全量未命中。
- 本工作台推断：开源 DeepInfer 仅含离线批量推理，缺少线上 3FS kvcache-store 客户端、E/P/D 路由与 EP Failover，且开源 FlashMLA 解码核因缺少一项手写 SASS 优化慢 5%–10%（端到端 ≤5%），外部复现仍受制于集群规模与存储折旧。

---

## 原文摘录与一手信源存证

> 官方披露的原始数字是约100 PiB。光按容量算，就相当于11万多块1TB固态硬盘，专门用来保存KV缓存。
> — 原文摘录，文字段落 1；证据 `digest-material-5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09-excerpt-1@2`

> 官方建议，每台KV缓存存储服务器配备20块30.73TB的SSD，单机容量超过600TB；读取吞吐至少40GB/s，写入吞吐至少5GB/s。
> — 原文摘录，文字段落 2；证据 `digest-material-5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09-excerpt-2@2`

一手材料：

- DeepSeek V4.1 Flash Inference Deployment Q&A · DeepSeek（深度求索） · [原站](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md) · [主体档案：DeepSeek（深度求索）](../entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · [本地原件](../../../raw/eb2e030bc6995ef66bcce9597aa2475d465bb77485cc05b38eeeae2bcceba4bd)
  材料版本 `digest-material-eb2e030bc6995ef66bcce9597aa2475d465bb77485cc05b38eeeae2bcceba4bd@1`；获取方式 `http_full_text`。
  > A model defines the boundary of what is possible; serving those capabilities to a massive user base at a reasonable cost is the core problem an inference framework has to solve. — 原文提取
  > Under large-scale AI demand, inference frameworks have evolved from single-machine serving programs into complex systems coordinated across clusters. — 原文提取
- deepseek-ai/DeepInfer: High-performance, large-scale inference framework for DeepSeek models · DeepSeek-AI · [原站](https://github.com/deepseek-ai/DeepInfer) · [主体档案：DeepSeek（深度求索）](../entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · [本地原件](../../../raw/e390e72e828058f46b9e63a221421199f0e0827dc7decca0d0f7bfc3710305f1)
  材料版本 `digest-material-e390e72e828058f46b9e63a221421199f0e0827dc7decca0d0f7bfc3710305f1@1`；获取方式 `http_full_text`。
  > DeepInfer is the high-performance inference framework that powers DeepSeek's large-scale production services. This open-source release provides offline inference with the core features needed for serving at scale. — 原文提取
  > for the default V4.1 settings; the retained suffix must cover the SWA window plus the maximum backtracking length. — 原文提取
- Models & Pricing | DeepSeek API Docs · DeepSeek · [原站](https://api-docs.deepseek.com/quick_start/pricing) · [主体档案：DeepSeek API Docs](../entities/companies/DeepSeek%20API%20Docs.md) · [本地原件](../../../raw/bc783b8ec3131e1b180ef3f86d066769e412bc1489f35f2a1f686c1bddc2b96c)
  材料版本 `digest-material-bc783b8ec3131e1b180ef3f86d066769e412bc1489f35f2a1f686c1bddc2b96c@1`；获取方式 `http_full_text`。
  > Model prices are listed per 1M tokens. A token, the smallest unit of text that the model recognizes, can be a word, a number, or even a punctuation mark. — 原文提取
  > (2) Off-peak rates are half of the peak rates. Peak hours are 01:00 - 04:00 and 06:00 - 10:00 UTC, Monday through Friday, excluding Chinese public holidays. — 原文提取
- Context Caching | DeepSeek API Docs · DeepSeek · [原站](https://api-docs.deepseek.com/guides/kv_cache) · [主体档案：DeepSeek API Docs](../entities/companies/DeepSeek%20API%20Docs.md) · [本地原件](../../../raw/e79cf4e5488f230880b21ef1fdfb1fb8c79ab810a54535974d4b83440ffe44a9)
  材料版本 `digest-material-e79cf4e5488f230880b21ef1fdfb1fb8c79ab810a54535974d4b83440ffe44a9@1`；获取方式 `http_full_text`。
  > The DeepSeek API Context Caching on Disk Technology is enabled by default for all users, allowing them to benefit without needing to modify their code. — 原文提取
  > Each user request will trigger the construction of a hard disk cache. If subsequent requests have overlapping prefixes with previous requests, the overlapping part will only be fetched from the cache, which counts as a "cache hit." — 原文提取

归属与范围：已穿透定位并读取上游一手信源：GitHub 官方仓库 deepseek-ai/DeepInfer 中的《DeepSeek V4.1 Flash Inference Deployment Q&A》全文（含 2026 年 11 月末昇腾 950DT 与 SM100 指标更新）、DeepInfer README，以及 DeepSeek 官方 API 文档中的 Models & Pricing 与 Context Caching 规范。经核查，外部报道中的 11 万 TB 对应官方披露的约 100 PiB（按十进制 TB 折算约 11.26 万 TB）3FS SSD 缓存池，50 倍缓存命中价差与 8.5 倍示例账单降幅均可在官方公开定价与部署问答中复核，同时已识别闭源组件与未披露物理冗余成本边界。

来源缺口：

- `not_disclosed`：DeepInfer 开源仓库明确未包含生产级 3FS kvcache-store 管理系统、VE/P/D 跨节点分离调度器及副本负载均衡器源码，官方说明该部分与内部基础设施深度耦合，外部开发者无法仅凭开源仓库直接复现完整线上服务。 [线索](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md)
- `not_disclosed`：官方未披露 100 PiB 3FS 缓存池对应的确切在线 GPU 总卡数、存储集群硬件采购 CapEx 与折旧摊销占比，亦未公开多硬件集群之间（SM100 与昇腾 950DT）各自的日均 Token 流量分布。 [线索](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md)

[返回赛道总览](../赛道总览.md#digest-5b03568238b4e74e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
