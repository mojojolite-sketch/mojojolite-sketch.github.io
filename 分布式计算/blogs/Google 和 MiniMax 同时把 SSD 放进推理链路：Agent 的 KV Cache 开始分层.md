---
title: "Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层"
type: blog_digest
sector: "分布式计算"
source: "Google Gemini API / MiniMax"
published_at: "2026-12-08"
raw_sha256: "1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67"
material_version: "digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67@1"
origin_url: "https://ai.google.dev/gemini-api/docs/caching"
trigger_source: "NeuralTalk"
trigger_url: "https://mp.weixin.qq.com/s/nCwSQ2YdWurYejTGFGr0bw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.8539
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "kernel_inference_serving", "pattern_id": "inline_prefix_speculative", "system": "Gemini 4 持久化隐式上下文缓存", "entity": "Google", "mechanism": "四段式固定前缀序列化后执行最长前缀匹配，内存逐出条目转入按项目隔离的加密 SSD 持久层，保留最长 12 小时并接续后缀 prefill。", "metric_or_tradeoff": "命中部分享受 95% 折扣（按原价 5% 计费且零存储费），每轮至少重算末尾 2050 token，尽力而为保留且排除 ZDR 例外项目。", "source_url": "https://ai.google.dev/gemini-api/docs/caching"}, {"layer_id": "silicon_memory_arch", "pattern_id": "gpu_hbm_scaleup", "system": "MFlashKV 分层 KV 存储引擎", "entity": "MiniMax", "mechanism": "将完整历史 KV 卸载至 4 KiB 页对齐的共享 NVMe SSD 池，HBM 仅驻留 14.2 倍压缩后的 FP4 索引、sink/local 块与跨层 exact-LRU 热缓存池。", "metric_or_tradeoff": "介质单位成本由 HBM 约 220 美元/GB 降至 SSD 约 1.25 美元/GB；768 并发达全 HBM 吞吐 99.3%，25 ms 延迟下达 53.8K tok/s（1.39 倍）。", "source_url": "https://github.com/MiniMax-AI/MFlashKV"}, {"layer_id": "kernel_inference_serving", "pattern_id": "custom_low_precision_kernel", "system": "MFlashKV 两层前瞻索引与异步 NVMe I/O", "entity": "MiniMax", "mechanism": "在 L-2 层 MoE 前预测第 L 层 Top-128 FP8 共享 KV 块，经 Softmax Pool 压缩与 DOCA GPUNetIO 或 UDMA 异步读盘隐藏延迟。", "metric_or_tradeoff": "1152 并发吞吐 47.6K tok/s（17.1 ms 中位 TPOT），读取停顿占解码时间 0.8% 至 1.7%，但需约 420B token 恢复训练并绑定硬件白名单。", "source_url": "https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf"}]
---

<a id="digest-1cd13a9af6885f59"></a>
# Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层

2026-12-08 · Google Gemini API / MiniMax · 有来源缺口

[本地原件归档](../../../raw/1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67) · 固定材料版本 `digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67@1` · [一手原站](https://ai.google.dev/gemini-api/docs/caching) · [触发线索（NeuralTalk）](https://mp.weixin.qq.com/s/nCwSQ2YdWurYejTGFGr0bw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界
- ==长上下文推理 SSD KV 分层存储（核心定义）==：在大模型多轮 Agent 与超长上下文推理链路中，将 KV Cache 从高成本但容量受限的 HBM 与主机 DRAM 延伸至企业级 NVMe SSD，通过请求级前缀持久化（Google Gemini 4）或层间两步前瞻稀疏预取与页对齐异步 I/O（MiniMax MFlashKV）降低显存占用并维持解码吞吐。
- 背景与归属：两项一手进展均于 2026 年 12 月 7 日前后对外披露。Google Gemini API 团队工程师 Patrick Loeber 与官方 Context Caching 文档公布了 Gemini 4 系列模型的持久化隐式缓存升级；MiniMax 联合北京大学与中国科学院大学团队在 MIT 协议下开源 MiniMax-AI/MFlashKV 仓库并发布技术报告《MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving》，同步披露其面向 MiniMax M4（MiniMax-M4）的推理底座。利益披露与立场方面，Google 侧旨在优化 Gemini API 多轮 Agent 用户的缓存命中率与推理经济性；MiniMax 侧则围绕自主旗舰模型在 HBM 受限与国产算力（如华为 Ascend 950DT / 950 AIV）环境下的大规模强化学习与并发推理降本增效。
- 核心实证与边界：Google 公布自 11 月 29 日以来全球缓存未命中约减半、多数场景命中率提升 10% 以上，Gemini 4 SSD 缓存最长保留 12 小时并保持 95% 折扣（按原价 5% 计费），但采用尽力而为（best-effort）策略且排除零数据保留（ZDR）例外项目。MiniMax 在 4 节点 32 块 SSD 集群上回放 429 个 DeepSWE 会话（51,225 次请求，平均 prompt 114.4K token）显示，768 并发时达到全 HBM 方案吞吐的 99.3%（38.5K 对 38.8K token/s，读取停顿 1.7%），在 25 ms 中位 TPOT 目标下达到 53.8K token/s（全 HBM 的 1.39 倍）；实证边界在于上述数值均为 MiniMax 内部回放自测，尚无第三方独立复现，且 MFlashKV 需要模型-存储协同训练，开源仓库目前未包含索引器与 M4 模型权重。

<!-- primary-visual-gallery:begin -->
![原站图表 · MiniMax M4 benchmark overview](assets/auto_web_1cd13a9a_fig1.webp)
![原站图表 · M4 throughput on Huawei 950DT vs NVIDIA GB300](assets/auto_web_1cd13a9a_fig2.webp)
![原站图表 · Model Pricing (USD)](assets/auto_web_1cd13a9a_fig3.webp)
![原站图表 · MiniMax-M4 agentic benchmark results and decoding throughput](assets/auto_web_1cd13a9a_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、Google Gemini 4：请求级 RAM 与加密 SSD 双层隐式缓存

Google 在 Gemini 4 全系模型（含 Gemini 4 Neon、Carbon、Hydrogen 与 Argon）与 Interactions API 中仅保留隐式缓存（Implicit Caching），移除手动 `cachedContents` 生命周期管理。多轮 Agent 会话重复提交系统提示、工具定义与历史记录时，服务端对 token 化请求执行从首个 token 开始的最长前缀匹配，最低触发门槛为 4096 token。

根据 Gemini API 官方文档，Gemini 4 在原有最高 24 小时 best-effort RAM 缓存之外新增持久化层：被内存逐出的前缀会转入按项目隔离的加密 SSD，自创建起最长保留 12 小时（内存逐出不重置计时器）。SSD 缓存不额外收取存储费，命中后与 RAM 命中同样享受 95% 的输入单价折扣（即命中部分仅按普通输入单价的 5% 计费）。在隐私与数据治理上，SSD 持久层适用 Google 默认加密且不用于付费服务模型训练；即使在 Interactions API 设置 `store=False` 关闭服务端对话存储，仍可使用包含 SSD 持久层在内的隐式缓存，但已获批 ZDR 例外的项目继续限制为 RAM-only 路径。

为保证前缀复用，Gemini 4 将每个请求严格按四段顺序序列化：
- 第一段为模型配置与内置服务端工具，首项即 `thinking_level`（会话中途修改将使 100% 缓存失效），随后是 JSON 模式通用指令及 `code_execution`、`google_search`、`url_context` 等服务端工具；
- 第二段为工具与函数声明（序列化位置先于 `system_instruction`），依次为内置工具、按名称字母排序的 `tool_search` 与 `defer_loading: true` 延迟工具、非延迟自定义函数及 MCP 工具；
- 第三段为开发者静态 `system_instruction`；
- 第四段为按时间正序排列的历史对话轮次、最新用户 turn 前由服务端注入的 JSON Schema 与 grounding 上下文，以及末尾包含时间戳与请求 ID 的动态输入。

在计费与多轮重算规则上，Gemini 4 对每次请求强制以标准输入价格重算上一轮末尾至少 2050 token 的尾部窗口。当新一轮追加内容（含思考 token、工具调用与返回结果）达到或超过 2050 token 时，上一轮全部前缀均可被缓存命中；若新增不足 2050 token，缓存查找会回退并重算上一轮末 2050 token。

### 二、MiniMax MFlashKV：活跃会话层间稀疏预取与 4 KiB 异步直读

MiniMax M4 采用原生多模态 MoE 架构，总参数 2.74T、激活参数 66B，支持 1M token 上下文与 68 层 MSA2（MiniMax Sparse Attention 2）稀疏注意力。针对多轮编码 Agent 场景（DeepSWE 生产轨迹中单会话历史 KV 中位数达 5.48 GB），大量等待工具调用的暂停会话会使双节点集群（4 TB 主机 DRAM）迅速溢出。MiniMax 估算 HBM 单位容量成本约 220 美元/GB，企业级 NVMe SSD 约 1.25 美元/GB（相差 176 倍，单 GB 成本下降 99.4%）。MFlashKV 将完整历史 KV 放入共享 SSD 池，仅在 HBM 保留压缩索引、sink/local 固定块、热点 KV 池与接收缓冲区。

MFlashKV 的核心工程机制拆解为五部分：
- ==两层前瞻选择（Lookahead）==：为把 SSD 读取延迟隐藏在计算内，系统在第 L-2 层 MoE 计算前提取残差隐藏状态，经目标第 L 层的 RMSNorm（训练时对早期状态执行 stop-gradient）与索引投影，提前运行第 L 层索引器（16 个查询头、1 个共享 128 维键头），选出分数最高的 Top-k（k=128）历史块。索引扫描与第 L-2 层 MoE 重叠，KV 传输与完整第 L-1 层计算重叠，目标第 L 层直接消费就绪块，无漏块补读。
- ==Softmax Pool 与 FP4 索引压缩==：针对长历史扫描开销，每 4 个连续索引键构成一个窗口，由每层可学习探针计算 Softmax 权重聚合为 1 个池化键并量化为 FP4（每个池化键含尺度占 72 字节）。每个 16-token 块由 4096 字节（FP16）压缩至 288 字节（即 18 字节/token/层），体积缩小 14.2 倍，使完整索引得以常驻 HBM。本工作台核查论文披露细节显示，若对未适配模型直接启用两层前瞻与 4 倍 Softmax Pool，RULER-32K 多键检索准确率会由 81.8% 跌至 32.8%，MiniMax 通过约 420B token 继续训练结合窗口级 KL 蒸馏将多键检索恢复至 99.8%。
- ==4 KiB 页对齐共享 KV 布局==：主分支采用共享 KV 的 MQA 结构，128 个查询头共享每 token 1 个 256 维向量（前 64 维施加 RoPE 作 Key，后 192 维复用为 Value）。按 FP8 存储时，16 个 token 恰占 4096 字节（4 KiB），使逻辑选块、HBM 缓存槽位与 NVMe SSD 物理页实现 1:1 对齐，单次未命中对应一次精准 4 KiB 读取。
- ==跨层共享 exact-LRU HBM 池==：每颗 GPU 维护跨层、跨请求共享的 exact-LRU 池，按去重后的 Top-k 块编号分配槽位。Prefill 结束时利用末尾最多 512 token 选中的历史块预热 decode 缓存，据报告将单请求平均缓存命中率从 81.6% 提至 90.5%，解码阶段 SSD 读取量降低 25%。
- ==异步双阶段 GPU 驱动 I/O==：开源引擎通过 `mflashkv_target.ko` 内核模块接管离线 NVMe 控制器并暴露 4 KiB 块接口，消除逐次 CPU 提交与 GPU 轮询开销。在 NVIDIA CUDA SM90+ 上由 GPU warp 通过 DOCA GPUNetIO 驱动 RoCEv2 RDMA 队列；在 Ascend 950 AIV 上通过 UDMA 访问本地 CPU URMA 端点。

### 三、高并发实测表现、横向对比与工程限制

![机制横向对比：Google Gemini 4 持久化隐式缓存 vs MiniMax MFlashKV](assets/auto_1cd13a9a_matrix.svg)

在 429 个 DeepSWE 会话、51,225 次请求（10 倍复制回放，平均 prompt 114.4K token，含历史约 113.8K、新输入约 0.65K、输出约 0.77K）及 4 节点 32 块低延迟 NVMe SSD 的测试中，MFlashKV 与全 HBM、节点本地 DRAM、SGLang HiCache 及预测式预取系统 Janus 的表现如下：

| 对比维度 | Google Gemini 4 持久化隐式缓存 | MiniMax MFlashKV（配合 MSA2 / M4） |
| :--- | :--- | :--- | 
| 优化位置 | 请求入口处（跨请求/跨轮次前缀复用） | 模型层计算间（活跃会话逐层历史读取） |
| 存储层级 | RAM（最长 24h）+ 加密 SSD（最长 12h） | HBM（压缩索引与热块）+ 共享 NVMe SSD 池 |
| 核心机制 | 最长前缀匹配、4096 门槛、2050 尾部重算 | 两层前瞻、Softmax Pool FP4 索引、4 KiB 页对齐 |
| 模型改造要求 | 服务端无感，开发者仅需稳定 Prompt 顺序 | 需模型-存储 Co-Design 与约 420B token 恢复训练 |
| 实测关键指标 | 命中率提升超 10%，全球未命中减半，95% 折扣 | 768 并发达全 HBM 99.3%；25 ms 延迟下 53.8K tok/s（1.39 倍） |
| 开放与可用性 | Gemini API 商业闭源服务 | MIT 开源底层 4 KiB I/O 引擎；索引器与 M4 权重未随仓释放 |

具体并发拐点数据表明：在 768 并发会话（KV 仍可装入 HBM）时，MFlashKV 输出吞吐为 38.5K token/s（全 HBM 为 38.8K token/s，占比 99.3%），中位 TPOT 保持 14.2 ms，读取停顿仅占 decode 时间的 1.7%（Janus 为 23.4%）。当并发升至 1152 会话（KV 溢出 HBM 与主机 DRAM）时，全 HBM 因频繁驱逐重算骤降至 2.1K token/s，HiCache 为 38.6K token/s，节点本地 DRAM 为 42.9K token/s（19.5 ms TPOT），而共享池架构的 MFlashKV 达到 47.6K token/s，中位 TPOT 为 17.1 ms，读取停顿降至 0.8%。按中位 TPOT 不超过 25 ms 的服务边界比较，MFlashKV 在 1920 并发下达到 53.8K token/s，分别相当于全 HBM 与 HiCache 上限的 1.39 倍、DRAM 方案的 1.25 倍，以及 Janus 的 1.5 至 1.8 倍（中位延迟降低 48% 至 52%）。

本工作台核查开源代码与工程文档后识别出三项实操限制：第一，MFlashKV 属于模型与存储深度协同设计，无法作为免训练插件直接加速现成开源模型权重；第二，`mflashkv_target.ko` 会解绑 Linux 原生 `nvme` 驱动并直接对 namespace 1 执行裸 4 KiB 块写操作，当前源码级 PCI 厂商白名单仅涵盖 DapuStor、Samsung 与 Huawei 控制器；第三，MIT 开源仓库当前交付 CUDA SM90+ 与 Ascend 950 AIV 的块读写引擎，模型侧索引器、缓存规划器与 MiniMax-M4 模型权重仍有待后续发布。

### 核心观点
- ==观点==：长上下文 Agent 推理正推动 KV Cache 从单一显存介质向「HBM 热池 + 共享 NVMe SSD 全量历史」演化，但企业级工程落地呈现两条分化路径——以 Google Gemini 4 为代表的请求级持久化隐式缓存通过零存储费与 95% 折扣直接改善 API 跨轮经济学，而以 MiniMax MFlashKV 为代表的层内稀疏预取虽突破了 HBM 与主机 DRAM 容量墙（25 ms 延迟下吞吐达全 HBM 的 1.39 倍），其可复用性仍高度受制于模型端 Co-Design 训练投入与裸盘驱动生态。

---

## 原文摘录与一手信源存证

> 12 月 7 日，Patrick Loeber 公布了 Gemini API 的一项缓存更新：Gemini 4 的隐式缓存可以从内存延伸到加密 SSD。
> — 原文摘录，文字段落 1；证据 `digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67-excerpt-1@2`

> MiniMax-AI/MFlashKV\[4\] 于 12 月 7 日以 MIT 许可证发布，当前仓库主要提供底层 4 KiB NVMe I/O 引擎，支持 NVIDIA CUDA SM90+ 和 Ascend 950 AIV。
> — 原文摘录，文字段落 2；证据 `digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67-excerpt-2@2`

一手材料：

- MiniMax-AI/MFlashKV: Accelerator-driven 4 KiB NVMe KV Cache I/O Engine · MiniMax · [原站](https://github.com/MiniMax-AI/MFlashKV) · [主体档案：MiniMax-AI](../entities/companies/MiniMax-AI.md) · [本地原件](../../../raw/a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887)
  材料版本 `digest-material-a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887@1`；获取方式 `http_full_text`。
  > MFlashKV lets accelerator kernels read and write 4 KiB blocks on an NVMe SSD. Each IoLink owns one NVMe I/O queue pair. Applications group requests by link and enqueue two stages on a native stream. — 原文提取
  > A GPU warp drives a RoCEv2 RC queue pair through DOCA GPUNetIO. — 原文提取
- MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving · MiniMax · [原站](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) · [主体档案：MiniMax-AI](../entities/companies/MiniMax-AI.md) · [本地原件](../../../raw/023e8a974a84edf9a61f1d329aaee9f93d3d26ff7bff3c240b466fac84569266)
  材料版本 `digest-material-023e8a974a84edf9a61f1d329aaee9f93d3d26ff7bff3c240b466fac84569266@1`；获取方式 `http_full_text`。
- MiniMax M4: The Intelligence Frontier Under Compute Constraints · MiniMax · [原站](https://www.minimax.io/blog/m4) · [主体档案：MiniMax](../entities/companies/MiniMax.md) · [本地原件](../../../raw/f3a8880675db2ba5145b154033ad4b44b319573a9539ed2c5e1739aa5a388c90)
  材料版本 `digest-material-f3a8880675db2ba5145b154033ad4b44b319573a9539ed2c5e1739aa5a388c90@1`；获取方式 `http_full_text`。
  > Allow us to introduce MiniMax M4. Natively multimodal with 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window, it is the most intelligent model we have ever trained. — 原文提取
  > Scaling up model size unlocks the ability to solve more complex, frontier-level problems, yet persistent compute constraints make training ultra-large models extra difficult. — 原文提取
- MiniMax-AI/MiniMax-M4 · MiniMax · [原站](https://github.com/MiniMax-AI/MiniMax-M4) · [主体档案：MiniMax-AI](../entities/companies/MiniMax-AI.md) · [本地原件](../../../raw/dc0bba74a1f3f4a28f677a42b79ed390800b01f24d800b3b1071509aad47d60e)
  材料版本 `digest-material-dc0bba74a1f3f4a28f677a42b79ed390800b01f24d800b3b1071509aad47d60e@1`；获取方式 `http_full_text`。
  > higher throughput and lower latency than many smaller open-weight models running on GB300. — 原文提取

归属与范围：已穿透定位并核验全部上游一手材料：Google Gemini API Context Caching 官方技术文档与 Patrick Loeber 2026 年 12 月 7 日更新公告、MiniMax-AI/MFlashKV GitHub 开源仓库（MIT 协议）与 35 页技术报告（MiniMax、北京大学、中国科学院大学联合发布），以及 MiniMax M4 官方技术博客与 GitHub 仓库。本工作台核查确认 MFlashKV 当前开源范围仅限底层 4 KiB NVMe I/O 引擎，且模型侧两层前瞻与 Softmax Pool 需约 420B token 继续训练恢复。

来源缺口：

- `unavailable`：MFlashKV 官方 GitHub 仓库当前仅以 MIT 协议开源底层 4 KiB NVMe I/O 引擎（CUDA SM90+ 与 Ascend 950 AIV 初始化器及 mflashkv\_target.ko 内核模块），模型侧两层前瞻索引器、Softmax Pool 训练权重与 MiniMax-M4 完整推理栈尚未随仓公开。 [线索](https://github.com/MiniMax-AI/MFlashKV)
- `not_disclosed`：Google Gemini API 官方文档与 Patrick Loeber 公告未披露 Gemini 4 加密 SSD 持久化缓存层的单项目容量配额上限、硬件集群分布与读取延迟分位数，仅明确最长 12 小时的尽力而为（best-effort）保留策略。 [线索](https://ai.google.dev/gemini-api/docs/caching)
- `pending_verification`：MFlashKV 在 429 个 DeepSWE 会话（10 倍回放）及 768/1152/1920 并发下的吞吐与 TPOT 数据均来自 MiniMax 官方技术报告自测环境，截至 2026 年 12 月 8 日尚无第三方独立集群复现。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)
- `unavailable`：一手获取失败：Context caching - Gemini API | Google AI Studio (ValueError) [线索](https://ai.google.dev/gemini-api/docs/caching)

[返回赛道总览](../赛道总览.md#digest-1cd13a9af6885f59) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
