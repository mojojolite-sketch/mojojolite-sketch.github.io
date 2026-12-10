---
title: "DeepSeek的低价底气：超11万TB缓存池曝光！"
type: blog_digest
sector: "分布式计算"
source: "DeepSeek-AI"
published_at: "2026-12-07"
raw_sha256: "5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09"
material_version: "digest-material-5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09@1"
origin_url: "https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md"
trigger_source: "智猩猩AI"
trigger_url: "https://mp.weixin.qq.com/s/wzVUUF6XSo-aIN25jLL84g"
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
# DeepSeek的低价底气：超11万TB缓存池曝光！

2026-12-07 · DeepSeek-AI · 有来源缺口

[本地原件归档](../../../raw/5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09) · 固定材料版本 `digest-material-5b03568238b4e74e9f4e345d2b8050a19fbb313a4fba0542fc6c910080c50b09@1` · [一手原站](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md) · [触发线索（智猩猩AI）](https://mp.weixin.qq.com/s/wzVUUF6XSo-aIN25jLL84g)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==DeepSeek V4.1 Flash 推理系统与 3FS KV 缓存架构（核心定义）==：DeepSeek 面向大规模云端服务的生产级分布式推理栈，以 ==DeepInfer== 引擎与 ==100 PiB 级 3FS 分布式 SSD 缓存池== 为底座，采用视觉编码（VE）/预填充（Prefill）/解码（Decode）三阶段分离部署与前缀哈希链式匹配，将长上下文与多轮 Agent 历史计算结果持久化复用，从而把高命中场景下的输入推理成本与首字时延压缩至纯计算路径的极低分位。
- 背景与归属：本文核心技术依据源自 DeepSeek-AI 在 GitHub 官方仓库维护的《DeepSeek V4.1 Flash Inference Deployment Q&A》、DeepInfer 开源文档及 DeepSeek API 官方定价与上下文缓存指南。==场景与利益披露==：DeepSeek 于 2026 年 10 月 20 日以 Apache 2.0 协议开源离线推理框架 DeepInfer，并以 MIT 协议开源协议转换组件 deepseek-recipe，但明确将与内部基础设施深度耦合的 kvcache-store 缓存管理、E/P/D 跨节点调度及副本负载均衡模块保留闭源。该披露组合既服务于开源生态对 DeepSeek V4.1 Flash 的兼容部署，也用于向产业界与 API 客户证明其双硬件平台（NVIDIA SM100 与华为昇腾 950DT）的集群产出与极低缓存命中定价的可持续性。
- 核心实证与边界：官方披露单一推理集群日吞吐达 ==155 万亿 Token==，专用 3FS 缓存池规模约 ==100 PiB==（每在线 GPU 对应约 ==14.4 TB== 逻辑缓存容量）；推荐单台缓存服务器配备 ==20 块 30.73 TB SSD==（单机容量超 ==600 TB==），提供至少 ==40 GB/s== 读取吞吐与 ==5 GB/s== 写入吞吐。在 DeepSeek API 谷时段定价下，DeepSeek V4.1 Flash 缓存命中输入单价为 ==0.003 美元/百万 Token==，未命中为 ==0.15 美元/百万 Token==（相差 ==50 倍==），谷时单加速卡每小时收入为 ==17.6 美元==（Ascend 950DT-PC16 UBL128）与 ==47.5 美元==（NVIDIA SM100）。实证边界在于：开源版 DeepInfer 仅提供离线批量推理，最小高效部署单元需 ==64 卡 Prefill + 64 卡 Decode（共 128 卡）==，开源 FlashMLA 解码核因缺少一项手写 SASS 优化较内部版慢 5%–10%（端到端差距不超过 5%），且 50 倍价差仅针对从第 0 个 Token 起完全前缀匹配的输入部分，不包含输出 Token 计费。

<!-- primary-visual-gallery:begin -->
![原站图表 · DeepSeek V4.1 Flash inference system architecture](assets/auto_web_5b035682_fig1.webp)
![原站图表 · EP8 vs. EP64 decode throughput](assets/auto_web_5b035682_fig2.webp)
![原站图表 · Prefill: non-cached input throughput vs. latency](assets/auto_web_5b035682_fig3.webp)
![原站图表 · Decode: output throughput vs. per-user speed](assets/auto_web_5b035682_fig4.webp)
![原站图表 · Prefill: non-cached input throughput vs. latency](assets/auto_web_5b035682_fig5.webp)
![原站图表 · Decode: output throughput vs. per-user speed](assets/auto_web_5b035682_fig6.webp)
<!-- primary-visual-gallery:end -->

### 一、百 PiB 级 3FS 缓存池与存储服务器硬件拓扑

DeepSeek V4.1 Flash 推理系统立项时确立了三项底层目标：兼容多厂商加速器、围绕常规 8 卡（Prefill）与 64–128 卡超节点（Decode）组织算力、以及实现超过 72 小时的 KV 缓存长周期留存。为避免将昂贵的主机 DRAM 或计算节点本地盘绑定为缓存层，DeepSeek 将持久化块状 KV 缓存（主 KV 与索引器 K）统一存放在独立的 ==3FS 分布式文件系统== 集群中，其核心工程设计如下：

- 单机配置与集群容量：官方建议每台 KV 缓存存储服务器配置 ==20 块 30.73 TB SSD==，单机原始容量超过 ==600 TB==（20 × 30.73 TB = 614.6 TB），单机需持续提供不低于 ==40 GB/s== 的读吞吐与 ==5 GB/s== 的写吞吐，并按至少留存 24 小时数据配置容量。全集群提供约 ==100 PiB== 的 SSD 缓存容量。本工作台核查：按存储行业十进制换算，100 PiB 约合 11.26 万 TB（即超 11 万 TB，相当于 11 万余块 1 TB 固态硬盘）；在生产集群中，每张在线 GPU 对应的逻辑缓存空间约为 ==14.4 TB==，实际所需的物理盘阵容量高于该逻辑值。
- 存算分离与容灾解耦：独立 3FS 集群使任意 Prefill 计算节点均可命中任意历史前缀，彻底消除了「前缀亲和路由」与「负载均衡路由」之间的冲突，同时允许计算集群与存储集群独立弹性扩缩。官方特别披露，==计算节点的故障率比存储节点高出一个数量级以上==，存算物理分离保证单台算力机宕机不会导致已计算的 KV 缓存丢失。
- 纠删码与并发读容错：3FS 采用 ==10+2 纠删码（Erasure Coding）== 策略，任意编码组可容忍同时丢失 2 个存储节点。读取请求会并发向组内 ==11 个存储节点== 发出读取指令，只要先期返回任意 ==10 个节点响应== 即可完成解码并返回，从而屏蔽长尾磁盘或网络抖动。
- 过期淘汰与长尾留存（TTL）：kvcache-store 侧不维护过期状态，空间回收完全由部署在每个存储节点上的 ==GC Worker== 按水位线执行 LRU 淘汰。官方设置 ==Agent 流量 TTL 为 3 天（72 小时）==、==聊天机器人流量 TTL 为 7 天==；其中 Agent 的 72 小时窗口专门用于跨越周末假期，使工作日恢复的任务仍可复用缓存；而聊天场景存在更重的长尾高频命中特征，若将聊天 TTL 缩减至约 3 天，会导致整体 KV 缓存命中率下降 ==0.5%–1%==。
- 异步预取与 GDR 零开销换入：命中判定由接入层 Entrypoint 对本地 kvcache-store（CHECK 角色）基于元数据做哈希链前缀匹配完成（必须在路由前算出命中长度，无法隐藏）。一旦确定命中，独立异步进程即开始将 KV 缓存从 3FS 拉取至主机共享内存，随后由引擎线程通过 ==GDR（GPUDirect RDMA）== 从共享内存直接换入 GPU HBM，并与前向计算逐层重叠。官方指出，CUDA Copy Engine 在细粒度 KV 块拷贝上性能较差，改用 RDMA 网卡经 GDR 路径可在不消耗流处理器（SM）的前提下打满 PCIe 带宽。此外，Decode 阶段生成的 KV 缓存采用写回（write-back）策略异步落盘，写失败不阻塞引擎，而在读取时执行严格校验以确保计算正确性。
- 拒绝 CXL L2 内存池的工程权衡：针对是否引入基于 CXL 的集中式内存二级缓存，DeepSeek 评估认为，由于 V4.1 Flash 的 KV 缓存已高度压缩且磁盘读取与队列排队/计算完全重叠，CXL 内存难以明显压低首字时延（TTFT），而 SSD 单位容量成本远低于 DRAM，因此当前未采用 CXL 方案。

### 二、分层 KV 缓存、模型压缩与 SWA 有界重放

百 PiB 级缓存池之所以能承载如此高的逻辑并发，前提在于 ==DeepSeek-V4.1-Flash== 在模型架构与精度格式层面大幅压缩了单 Token 显存与存储占用：

- 因果编码器-解码器（CED）与存储压缩率：DeepSeek-V4.1-Flash 为 ==552B 总参数量 MoE 模型==，采用非对称的因果编码器-解码器（CED）架构，输入阶段仅激活 ==8B 参数==，输出阶段激活 ==16B 参数==，支持 ==1M 上下文长度== 与最高 ==384K 输出==，并原生集成视觉理解。相较前代模型，V4.1-Flash 的 KV 缓存仅需 ==1/4 的 HBM 显存== 与 ==1/8 的 SSD 存储空间==。
- 三级存储介质与量化格式：系统将 KV 数据明确划分为三类存储层：在途块状 KV 与状态缓存驻留于推理卡 ==HBM==（主 KV 采用 per-16 ==e4m3 FP4==，索引器 KV 与 MoE 路由专家权重采用 per-32 ue8m0 ==MXFP4==）；分页块状 KV 缓存驻留于 ==3FS SSD 集群==；而滑动窗口注意力（==SWA==）状态缓存则以固定槽位（StateBlock）形式留存在生成机器的 ==本地主机内存== 中，不写入 3FS，跨机命中时通过 Entrypoint 内存目录定位并经 ==400G VLAN== 跨机拉取。每条序列在本地存储的 SWA 数据量仅为 20 层 × 134 Token × 528 B（==MXFP8== 格式）= ==1,415,040 字节==，且仅在 128 Token 整数倍边界触发落盘拷贝。
- SWA 有界重放（Bounded Replay）：当分页块状 KV 命中但本地 SWA 状态缺失时，系统无需重算整段前缀或重跑全部 2,560 Token 窗口，而是对命中前缀的末尾 ==128 个 Token== 进行局部截断重放即可重建近似 SWA 状态，使重算代价变为与上下文长度和层数无关的常数。在编码器与解码器双侧应用该机制后，解码器侧的预填充计算量几乎减半。

| 缓存类型 | 驻留介质 | 数据格式与粒度 | 跨节点/跨机获取方式 | 生命周期与核心作用 |
| :--- | :--- | :--- | :--- | :--- |
| 在途块状 KV 与状态缓存 | 推理 GPU HBM | 主 KV e4m3 FP4 / 索引器 MXFP4 | P 至 D 传输通道直接发送 | 单次请求执行周期内驻留，支撑实时注意力计算 |
| SWA 状态 KV 缓存 | 源机器本地主机内存 | 20 层 × 134 Token × 528 B (MXFP8) | Entrypoint 目录寻址 + 400G VLAN 拉回 | 仅存 128-token 整数倍边界，缺失时触发 128-token 有界重放 |
| 分页块状 KV 缓存 | 独立 3FS SSD 集群 | 10+2 纠删码 / 128-token 块 | 异步进程预取 + GDR RDMA 换入 HBM | Agent 保留 3 天、对话保留 7 天，消除跨轮次重复 Prefill |

### 三、API 缓存计费机制、峰谷定价与工作负载经济学

DeepSeek API 默认向全部用户开启硬盘上下文缓存（Context Caching on Disk），无需更改调用代码，并在返回体 `usage` 字段中分别披露 `prompt_cache_hit_tokens`（命中缓存的输入 Token 数）与 `prompt_cache_miss_tokens`（未命中缓存的输入 Token 数）。缓存持久化会在请求边界（用户输入末尾与模型输出末尾）、多请求公共前缀检测以及长输入/长输出的固定 Token 间隔三类节点自动切片生成独立缓存单元。

| 计费项（每百万 Token） | 峰时段（Peak，工作日 UTC 01:00–04:00 及 06:00–10:00） | 谷时段（Off-Peak，其余时段及中国法定节假日全天） | 谷/峰比例及缓存折扣 |
| :--- | :--- | :--- | :--- |
| 输入 Token（缓存命中） | 0.006 美元 | 0.003 美元 | 谷价为峰价 50%；较未命中低 50 倍 |
| 输入 Token（缓存未命中） | 0.30 美元 | 0.15 美元 | 谷价为峰价 50% |
| 输出 Token | 1.20 美元 | 0.60 美元 | 谷价为峰价 50% |

以当前 DeepSeek V4.1 Flash 谷时段单价计算，缓存命中输入（0.003 美元/百万 Token）仅为未命中输入（0.15 美元/百万 Token）的 1/50，单价相差 ==50 倍==。若单次请求输入 ==100 万 Token==：完全未命中时输入费用为 ==0.15 美元==；若其中 90 万 Token 命中缓存、10 万 Token 未命中（90% 命中率），输入费用降为 0.9 × 0.003 + 0.1 × 0.15 = ==0.0177 美元==，两者相差约 ==8.5 倍==（精确值 8.47 倍）。

- 本工作台核查：8.5 倍账单压缩仅反映输入侧成本，未计入 0.60 美元/百万 Token（谷时）或 1.20 美元/百万 Token（峰时）的输出 Token 费用，亦未计入并发与时段差异。对于高频往返的代码修改与工具调用 Agent，只要会话保持「只追加（append-only）」结构且系统提示词、工具定义与历史代码库保持从第 0 个 Token 起的严格前缀一致，缓存命中率可稳定维持在极高水平（官方披露生产集群输入缓存平均命中率达 96%）；反之，一旦早期上下文发生删改或随机时间戳注入，破坏点之后的全部前缀均会退化为缓存未命中。
- 本工作台推断：结合官方最新披露的谷时单卡小时收入口径（昇腾 950DT-PC16 UBL128 为 17.6 美元/卡·小时，NVIDIA SM100 为 47.5 美元/卡·小时）与单集群 155 万亿 Token/日吞吐测算，单集群每卡平均每百万 Token 综合产出极高，但高缓存命中率与低单位显存占用意味着单卡真实计算负荷远低于原始输入 Token 量，从而在极低单价下仍能实现显著的硬件毛利覆盖，但对多卡并行与存储集群的基础设施固定资产折旧高度敏感。

### 四、DeepInfer 开源边界、E/P/D 分离与双硬件平台演进

根据 DeepInfer 官方仓库（2026 年 11 月 28 日最新性能优化更新）与部署问答，生产系统与开源代码的功能边界如下：

- 硬件平台与算子栈：DeepInfer 原生支持 ==NVIDIA SM100 GPU==（CUDA >= 13.2）与 ==华为昇腾 Ascend 950 / 950DT NPU==（CANN 9.3，aarch64 主机）。11 月底的更新针对昇腾 950DT 新增融合注意力、Mega Gate、Mega-MHC、FP8 einsum 输出、原生 DeepSelect、批次不变推理与确定性采样，并利用 UDMA 优化 EPLB 专家重排及大页内存优化 KV 分配；SM100 侧则在设备图中捕获采样与验证并融合锁页主机 I/O。
- 并行策略与最小高效集群：系统采用视觉编码（单卡低成本 GPU）、Prefill（==EP2–8 / DP2–8==，不启用 TP 与 CP）与 Decode（==Wide-EP：EP64–128 / DP64–128==）分离部署，其中 P 与 D 的实际算力卡配比约为 1:1。官方明确指出，尽管技术上可用 1P + 1D 拉起服务，但由于解码针对 EP64 及以上优化，==最小高效部署单元为 64 卡 Prefill + 64 卡 Decode（共 128 卡）==。若将 P 与 D 跨相邻数据中心分离部署，需按每 8 张 GPU 预留约 ==400 Gbps== 互联带宽。
- 负载均衡与投机解码：Prefill 引擎根据剩余时间预算与二次代价模型 `cost(q, c)` 主动拉取任务，分为 `<16K`、`16–64K`、`64–256K` 与 `≥256K` 四档上下文分桶动态调度，实测吞吐可达完美均衡离线基准的约 80%。Decode 侧全局均衡并发请求数与总 KV 长度，并在长尾缩容时提供 1 分钟宽限期将未完成请求连同 KV 缓存整包迁移。EPLB 冗余专家机制在 Prefill（4 冗余专家/卡，100 步统计/1,000 步重排）与 Decode（1 冗余专家/卡，1,000 步统计/10,000 步重排）下分别将慢卡/均值不平衡度 `moe_lb` 控制在 1.074（EP4DP4）/ 1.045（EP2DP2）与 1.090。同时，==DSpark== 动态长度投机解码利用置信度头预测每步 5 个草稿 Token 的接受率，在 60 并发/卡的生产工况下将每步平均验证长度从 5.00 压降至 3.58（约 30% 降幅），带来 +5.4% 的净吞吐提升（96 并发下达 +11.0%）。
- 开源未覆盖边界：当前 GitHub 开源仓库仅包含离线批量推理引擎与算子库，未包含线上所需的 3FS 持久化 kvcache-store 客户端、E/P/D 跨节点路由与数据并行副本负载均衡器，以及与硬件基础设施耦合的故障剔除重构（EP Failover）调度平台。

### 核心观点

- ==观点==：本工作台基于 DeepSeek 一手部署文档与 API 定价测算认为，DeepSeek V4.1 Flash 缓存命中输入低至 0.003 美元/百万 Token（较未命中低 50 倍）源自「模型侧 CED 非对称激活 + 1/8 SSD 压缩」与「系统侧 100 PiB 独立 3FS 存储池 + 10+2 纠删码 + GDR 异步预取 + SWA 有界重放」协同耦合的结果；该架构把长上下文与多轮 Agent 的重复算力消耗有效置换为廉价大容量 SSD 存储与 72 小时至 7 天的跨周期复用，使推理壁垒从单一模型权重与单卡算子进一步外溢至超大规模存算分离集群的工程调度与单位经济性控制。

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
