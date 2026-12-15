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

- 观点：长上下文 Agent 推理正推动 KV Cache 由单一 HBM 向「HBM 热池 + 共享 NVMe SSD 全量历史」演化；Google Gemini 4 靠零存储费与 95% 折扣直接改善跨轮 API 经济性，而 MiniMax MFlashKV 虽在 25 ms 延迟下将吞吐推至全 HBM 的 1.39 倍，其复用仍高度受制于模型-存储协同训练与裸盘驱动白名单。
- 定义：将多轮 Agent 推理 KV Cache 延伸至 NVMe SSD 的两条工程路径——请求级前缀持久化（Gemini 4）与层间两步前瞻稀疏预取加 4 KiB 异步直读（MFlashKV）。
- 背景与归属：2026-12-07 前后由 Google Gemini API 团队（Patrick Loeber 及官方文档）与 MiniMax 联合北大/国科大开源仓库及报告披露；利益披露：Google 服务商业 API 留存，MiniMax 面向自主 M4 模型在 HBM 受限及国产算力下降本增效。

<!-- primary-visual-gallery:begin -->
![原站图表 · MiniMax-M4 agentic benchmark results and decoding throughput](assets/auto_web_1cd13a9a_fig1.webp)
![原论文 p.35 · MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Perfor](assets/auto_pdf_1cd13a9a_p35.webp)
<!-- primary-visual-gallery:end -->

## 双路径机制拆解

- Google Gemini 4 请求级双层隐式缓存：全系移除手动 `cachedContents`，统一走隐式最长前缀匹配（门槛 4096 token）；内存逐出前缀转入项目隔离加密 SSD 最长保留 12 小时（RAM 24 小时），零存储费且同享 95% 折扣（按 5% 计费）。
- 请求严格按「模型配置（`thinking_level` 置顶，中途改即 100% 失效）、 工具声明、`system_instruction`、历史轮次」四段序列化，每次强制以原价重算上一轮末至少 2050 token；11-29 以来全球未命中减半、多数场景命中率升 >10%，但属 best-effort 且排除 ZDR 例外项目。
- MiniMax MFlashKV 层间稀疏预取与 4 KiB 对齐：面向 MiniMax M4（2.74T 总参/66B 激活、1M 上下文、68 层 MSA2），DeepSWE 单会话历史 KV 中位 5.48 GB，NVMe SSD 单位成本（\$1.25/GB）较 HBM（\$220/GB）低 99.4%（176 倍）。
- 系统以两层前瞻（第 L-2 层预选第 L 层 Top-128 块与第 L-1 层计算重叠）、Softmax Pool + FP4 索引（体积压 14.2 倍至 288 字节常驻 HBM，经 420B token 续训与 KL 蒸馏将 RULER-32K 检索由 32.8% 恢复至 99.8%）、MQA FP8 16-token 精准 4 KiB 页对齐、跨层 exact-LRU 池（命中率 81.6% 升至 90.5%，SSD 读降 25%）及 `mflashkv_target.ko` 裸盘异步 I/O（支持 CUDA SM90+ 与 Ascend 950 AIV）隐藏读取延迟。

## 横向对比

| 维度 | Google Gemini 4 持久化隐式缓存 | MiniMax MFlashKV（配合 MSA2 / M4） |
|---|---|---|
| 优化位置与介质 | 请求入口跨轮前缀复用；RAM 24h + 加密 SSD 12h | 层间活跃会话读取；HBM 热池 + 共享 NVMe SSD 池 |
| 模型改造要求 | 服务端无感，开发者稳定 Prompt 顺序即可 | 须模型-存储 Co-Design 与约 420B token 恢复训练 |
| 实测关键指标 | 命中率 +10%+，全球未命中减半，95% 折扣 | 768 并发达全 HBM 99.3%（38.5K tok/s，14.2 ms TPOT）；1152 并发 47.6K（全 HBM 骤降至 2.1K）；25 ms 下 1920 并发达 53.8K（全 HBM/HiCache 1.39 倍、Janus 1.5–1.8 倍） |
| 开放与可用性 | 商业闭源 API | MIT 开源 4 KiB I/O 引擎；索引器与 M4 权重未释放 |

## 交叉核查与口径边界

- 本工作台核查（回放自测与插件边界）：MFlashKV 实测基于 4 节点 32 SSD 回放 429 个 DeepSWE 会话（51,225 请求，均长 114.4K），属内部自测无第三方复现；因未适配模型直开两层前瞻检索率会由 81.8% 跌至 32.8%，无法作免训练插件直接加速现成开源模型。
- 本工作台核查（裸盘白名单与开源缺口）：`mflashkv_target.ko` 会解绑原生 `nvme` 驱动直写裸盘，源码 PCI 白名单目前仅含 DapuStor、Samsung 与 Huawei 控制器，且开源仓未附索引器、缓存规划器与 M4 权重。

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
