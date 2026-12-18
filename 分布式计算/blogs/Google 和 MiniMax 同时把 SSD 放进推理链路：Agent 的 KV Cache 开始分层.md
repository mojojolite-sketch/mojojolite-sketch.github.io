---
title: "Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证"
type: blog_digest
sector: "分布式计算"
source: "Google Gemini API / MiniMax"
published_at: "2026-12-08"
raw_sha256: "1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67"
material_version: "digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67@1"
origin_url: "https://ai.google.dev/gemini-api/docs/caching"
trigger_source: "NeuralTalk"
trigger_url: "https://mp.weixin.qq.com/s/nCwSQ2YdWurYejTGFGr0bw"
trigger_title: "Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层"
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
# Google Gemini 4 持久化隐式缓存与 MiniMax MFlashKV：长上下文 Agent 的 SSD KV 分层实证

2026-12-08 · Google Gemini API / MiniMax · 有来源缺口

[本地原件归档](../../../raw/1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67) · 固定材料版本 `digest-material-1cd13a9af6885f59d67d2ef2398ad77c71bca19276742cfdd93c2e83f0851f67@1` · [一手原站](https://ai.google.dev/gemini-api/docs/caching) · [触发线索（NeuralTalk）](https://mp.weixin.qq.com/s/nCwSQ2YdWurYejTGFGr0bw)

## 观点

- 观点：长上下文 Agent 多轮推理正把 KV Cache 从纯 GPU 显存推向「HBM 热池 + 共享 NVMe SSD」分层架构；==Gemini 4 靠免费 SSD 持久化降跨轮账单，MFlashKV 借软硬协同将吞吐推至全 HBM 1.39 倍==，但后者依赖 420B token 续训与裸盘白名单，无法免训练外挂至现成开源模型。
- 定义：KV Cache 分层指把推理缓存的历史上下文状态按热度拆放到 GPU 显存（HBM）、主机内存（DRAM）与固态硬盘（NVMe SSD），覆盖请求级前缀持久化与层间稀疏预取两条路径。
- 背景与归属：2026-12-07 前后由 Google Gemini API 团队（Patrick Loeber 及文档）与 MiniMax 联合北大、国科大开源仓库及报告披露；前者服务商业 API 留存，后者面向自研 M4 降本。

<!-- primary-visual-gallery:begin -->
![原站图表 · MiniMax-M4 agentic benchmark results and decoding throughput](assets/auto_web_1cd13a9a_fig1.webp)
![原论文 p.35 · MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Perfor](assets/auto_pdf_1cd13a9a_p35.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

- 物理瓶颈出在哪里（为什么多轮 Agent 会撑爆显存）：Transformer 推理分为两步——先对输入全文做一次预填充（Prefill），为每个 token 计算并缓存一组 Key/Value 向量（即 KV Cache，供后续生成每字时回头查上下文用），再进入逐字解码（Decode）。单轮问答结束后 KV 即可释放，但多轮编码或工具调用 Agent 会不断拼接工具返回与思考过程，会话暂停等待外部工具期间也必须保留完整 KV。按 MiniMax 在 DeepSWE 真实编码轨迹中的实测，单个会话历史 KV 中位数高达 5.48 GB；按利特尔法则（排队论基本定理：队列平均占用等于请求到达率乘以平均驻留时长），双节点同时托管 1,700–4,000 个活跃/挂起会话需 9.4–21.9 TB 空间，达 4 TB 主机 DRAM 的 2.4–5.5 倍，远超 GPU 显存。
- 三条主流工程基线怎么处理及各自短板：全 HBM 基线最快但成本约 \$220/GB，1152 并发显存耗尽后吞吐骤降至 2.1K tok/s；DRAM 卸载基线（如 SGLang HiCache/HiSparse，约 \$10–\$34/GB）面对 10–20 TB 历史池仍撞容量墙；黑盒 SSD 基线（如 Janus，约 \$1.25/GB、较 HBM 低 99.4%）无法读懂层间状态提前精准预取，跨节点读盘延迟仍拖慢生成。
- 新方案切在哪个环节与代价转换：Google Gemini 4 切在「请求入口处」，把原来只存在服务器 RAM 里、容易因容量紧张被挤掉的跨轮对话前缀，追加落盘到项目隔离的加密 SSD，用极低的尾部重算成本换取跨轮命中率跃升；MiniMax MFlashKV 切在「模型层与层计算之间」，用模型架构改造与 420B token 续训的前期投入，换取推理时提前两层精准预取 SSD 块，让 PB 级廉价闪存跑出接近纯 HBM 的输出速度。

## 双路径机制拆解

- Google Gemini 4 请求级双层隐式缓存：Gemini 4 取消了需要开发者手动创建和维护的显式缓存接口（`cachedContents`），统一改为服务端自动执行的「最长前缀匹配」（只要本次请求开头与历史请求连续一致，就跳过这段前缀的 Prefill 重复计算，最低触发门槛 4096 token）。当历史前缀因内存压力被挤出 RAM（RAM 最长 best-effort 保留 24 小时）时，系统将其转入项目隔离的加密 SSD 最长续存 12 小时（自最初创建起计时，不因迁出重置），SSD 层不另收存储费，命中后与 RAM 一样享受 95% 输入折扣（按原价 5% 计费）。
- Gemini 4 的序列约束与实测收益：请求严格按「模型配置（`thinking_level` 置顶，中途改即 100% 失效）→ 工具声明 ，再到 `system_instruction` → 历史轮次」四段拼接，动态时间戳须置尾，且每轮强制原价重算上轮末至少 2050 token。Patrick Loeber 公布 11-29 以来全球未命中减半、多数场景命中率升 >10%，但属 best-effort，获批零数据保留（ZDR，承诺不落盘留存数据）的项目仍仅走纯 RAM。
- MiniMax M4 协同背景与分层布局：MFlashKV 诞生于 MiniMax 面向算力受限环境打造的原生多模态开源权重旗舰模型 MiniMax M4（总参 2.74T、单次激活 66B、1M 上下文、68 层 MSA2 稀疏注意力架构——稀疏注意力指每步只挑最相关的少数历史块参与计算，跳过其余无关历史）。为了在有限 HBM 下支撑 M4 百万上下文高并发推理，MFlashKV 将完整历史 KV 存入本地或分离式共享 NVMe SSD 池，HBM 只保留压缩全局索引、固定常驻的开头与局部块（sink/local blocks）、热 KV 与读取缓冲区。
- 两层前瞻与时间窗隐藏（怎样把读盘延迟藏进算力里）：为藏住读盘延迟，MFlashKV 在第 L-2 层 MoE 计算前即取出残差，经第 L 层归一化校准后提前选出第 L 层所需的 Top-128 历史块：索引扫描藏进第 L-2 层 MoE，SSD 搬运藏进第 L-1 层计算；只要「规划 + 读盘」耗时不超过这两段计算时间窗，目标层开算时数据已就绪且零补读。
- 压缩索引、4 KiB 页对齐与共享热池：百万上下文下为防索引扫描变瓶颈，系统用 Softmax Pool + FP4（每 4 个原始键加权池化并量化至 4 比特）将 16-token 块索引由 4096 字节压低 14.2 倍至 288 字节常驻 HBM，并经 420B token 续训与 KL 蒸馏（用主分支分布校准提前索引分支）将 RULER-32K 检索准确率由 32.8% 恢复至 99.8%。存储端借 MQA + FP8 让单块刚好对齐 NVMe 最小 4 KiB 读写页（防跨页浪费带宽）；调度端加设跨层 exact-LRU 共享热池（按最近最少使用精确淘汰的多请求、多层共用 HBM 缓存池，并用 Prefill 尾部选择预热），将 HBM 命中率由 81.6% 提至 90.5%、SSD 读降 25%。
- 开源 IoLink 4 KiB 裸盘异步 I/O 引擎：底层开源引擎以 `IoLink` 为核心通道——每条 `IoLink` 独占一对 NVMe I/O 提交/完成队列，应用按链路分组并在原生流上分两阶段入队（`submit` 发出首批读请求、`finish` 回收整批结果）。Linux 内核模块 `mflashkv_target.ko` 接管控制器并导出队列、数据槽位与门铃寄存器，使 GPU 线程束（CUDA SM90+ 经 RoCEv2/DOCA GPUNetIO）或华为 Ascend 950 AIV（经专用 UDMA/URMA 队列）直接驱动裸盘 4 KiB 异步读写，传输全程两端零逐次 CPU 介入。

## 横向对比

| 维度 | Google Gemini 4 持久化隐式缓存 | MiniMax MFlashKV（配合 MSA2 / M4） |
| --- | --- | --- |
| 切入环节与存储介质 | 请求入口跨轮前缀复用；RAM 24h + 加密 SSD 12h | 层间活跃会话读取；HBM 热池 + 共享 NVMe SSD 池 |
| 对模型与训练的改造要求 | 服务端无感，开发者稳定 Prompt 四段顺序即可 | 须模型-存储联合设计及约 420B token 恢复续训 |
| 实测关键性能指标 | 命中率 +10%+，全球未命中减半，输入享 95% 折扣 | 768 并发达全 HBM 99.3%（38.5K tok/s，TPOT 每字延迟 14.2 ms）；1152 并发达 47.6K（全 HBM 骤降至 2.1K）；25 ms 中位 TPOT 下 1920 并发达 53.8K（全 HBM 与 HiCache 的 1.39 倍、Janus 的 1.5–1.8 倍且 TPOT 降 48%–52%） |
| 开放程度与商业可用性 | 商业闭源 API，免运维、零存储费 | MIT 协议开源底层 IoLink 4 KiB I/O 引擎；索引器、缓存规划器与 M4 权重尚未释放 |

## 交叉核查与口径边界

- 本工作台核查（自测环境与插件复用边界）：MFlashKV 上述吞吐与 TPOT 数据均来自 MiniMax 内部 4 节点 32 块 SSD 回放 429 个 DeepSWE 会话（共 51,225 次请求、平均长度 114.4K token）的自测环境，截至 2026-12 尚无独立第三方复现；更重要的是，若在未经续训适配的现成模型上直接开启两层前瞻，检索准确率会从 81.8% 骤降至 32.8%，证明==MFlashKV 属于重度绑定模型训练的架构级方案，无法作为免训练插件直接加速通用开源大模型==。
- 本工作台核查（裸盘白名单与开源缺口）：开源仓库中的 `mflashkv_target.ko` 会解绑 Linux 原生 `nvme` 驱动以直写裸盘，其源码 PCI 设备白名单目前仅包含 DapuStor、Samsung 与 Huawei 三类主控，且公开代码只含底层 IoLink 4 KiB I/O 引擎，未附稀疏索引器、缓存规划器与 M4 模型权重；Google 侧官方文档亦未披露 Gemini 4 加密 SSD 缓存的单项目容量上限与读取延迟分位数。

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
- MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving · MiniMax / 北京大学 / 中国科学院大学 · [原站](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) · [主体档案：MiniMax-AI](../entities/companies/MiniMax-AI.md) / [主体档案：Peking University](../entities/labs/Peking%20University.md) / [主体档案：University of Chinese Academy of Sciences](../entities/labs/University%20of%20Chinese%20Academy%20of%20Sciences.md) · [本地原件](../../../raw/294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359)
  材料版本 `digest-material-294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359@1`；获取方式 `http_pdf`。
  > Sparse attention makes long-context LLM inference tractable, yet multi-turn agent workflows still accumulate massive KV histories across tool calls and reasoning turns. — PDF p.1
  > We present MFlashKV, a model–storage co-design for serving sparse attention from an HBM–SSD hierarchy, saving the cost of additional host DRAM. Its key insight is to make KV selection timing a model design choice. — PDF p.1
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
