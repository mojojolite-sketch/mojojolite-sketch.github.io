---
title: "Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账"
type: blog_digest
sector: "分布式计算"
source: "Bernstein (Societe Generale Group) · China Semiconductors (2026-12-03 PDF)"
published_at: "2026-12-03"
raw_sha256: "b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca"
material_version: "digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca@1"
origin_url: "https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03"
trigger_source: "Bernstein (Societe Generale Group)"
trigger_url: ""
trigger_title: "Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9577
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "kernel_inference_serving", "pattern_id": "custom_low_precision_kernel", "system": "DeepInfer + TileLang (Ascend 950DT 协同算子栈)", "entity": "DeepSeek / Huawei", "mechanism": "基于 TileLang DSL 与融合算子（Fused Attention、Mega Gate、Mega-MHC、Native DeepSelect）及 UDMA 专家调度，绕开 CUDA 直接对齐 Ascend 950DT 硬件微架构与 P/D 配比。", "metric_or_tradeoff": "单卡 FP8 峰值仅为 GB200 的 20%（1 vs 5 PFLOPS），软硬协同后线上单卡营收追至 37%（118 vs 318 元/卡/时），算效提升 1.85 倍。", "source_url": "https://github.com/deepseek-ai/DeepInfer/blob/main/README.md"}, {"layer_id": "kernel_inference_serving", "pattern_id": "disaggregated_prefill_decode", "system": "DeepSeek-V4.1-Flash E/P/D 分离与 3FS 长效缓存", "entity": "DeepSeek", "mechanism": "将视觉编码、Prefill 与 Decode 拆分为独立实例池（Decode 用 EP64-128 Wide-EP），配合 10+2 纠删码 3FS 存储维持 72 小时以上 KV Cache 保留及 SWA 有界重放。", "metric_or_tradeoff": "98.44K 平均输入下前缀缓存命中率达 97.20%，Ascend 950DT P50/P90 TTFT 277ms/459ms、Decode 137.9 tps（GB200 为 205ms/380ms、238.9 tps）。", "source_url": "https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md"}, {"layer_id": "silicon_memory_arch", "pattern_id": "gpu_hbm_scaleup", "system": "Ascend 950DT-PC16 UBL128 vs GB200 NVL72 机柜经济性", "entity": "Huawei / NVIDIA", "mechanism": "7nm 级 Ascend 950DT 借 UBL128 超节点机柜及软硬协同弥补单芯算力差距；在中国区 HBM 5 倍溢价与 GB200 机柜 3 倍溢价（约 1200 万美元）下形成本土推理回报倒挂。", "metric_or_tradeoff": "60% 利用率下华为推理毛利率 79%、ROI 105%、11.4 月回本，对比 GB200 72%、66%、18.1 月；无溢价时双方 ROI 收敛至 1.0 倍。", "source_url": "https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03"}, {"layer_id": "interconnect_networking", "pattern_id": "cpo_optical_switch", "system": "Huawei UB-Mesh / UnifiedBus 2.0 全光互联 SuperPoD", "entity": "Huawei", "mechanism": "通过 UnifiedBus 2.0 协议与跨机柜全光互联（2+2 光路保护与闪切自愈），将 8,192 颗 Ascend 950DT 逻辑池化为单一超节点（Atlas 950 SuperPoD）用于大模型训练。", "metric_or_tradeoff": "160 机柜提供 16 PB/s 互联带宽与 8 EFLOPS FP8 算力，华为与 Bernstein 口径称其达 VR300 NVL72/NVL144 的 6.7–6.8 倍（待 1H27 实测核验）。", "source_url": "https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech"}]
---

<a id="digest-b0fc4e47377b53da"></a>
# Bernstein 中国算力快评：DeepSeek 协同昇腾 950DT 与非 CUDA 经济账

2026-12-03 · Bernstein (Societe Generale Group) · China Semiconductors (2026-12-03 PDF) · 有来源缺口

[本地原件归档](../../../raw/b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca) · 固定材料版本 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca@1` · [一手原站](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)

## 观点
- 观点：Bernstein 借 DeepSeek-V4.1-Flash 2 小时实测判定中国推理侧 CUDA 护城河瓦解：昇腾 950DT 单卡产值达 GB200 的 37%（1.85 倍于 20% FP8 算力），叠加国内 3x 整机溢价使华为 ROI 达 105% 反超 66%，但无溢价下持平且 5x HBM 使国内硬件成本高美国 2.5 倍。
- 定义：解析非 CUDA 算力栈在长上下文高缓存 MoE 推理的软硬协同、单位经济账、溢价敏感性与 UB-Mesh 训练前景。
- 背景与归属：Bernstein（Qingyuan Lin 等）2026-12-03 发布；交叉核验 DeepInfer、TileLang、华为与 NVIDIA 官方规格。

<!-- primary-visual-gallery:begin -->
![Exhibit 1 · 华为 Ascend 950DT-PC16 UBL128 与 NVIDIA GB200 NVL72 推理 ROI 及 GW 级 CapEx 对照](assets/bernstein_ds_hw_exhibit01_roi.webp)
![Exhibit 2 · 中国区 HBM3E 与 GB200 机柜溢价双重约束下 HW vs. NVDA 推理 ROI 敏感性矩阵](assets/bernstein_ds_hw_exhibit02_sensitivity.webp)
![Exhibit 3 · DeepSeek-V4.1-Flash 线上实测全量吞吐与收入拆解（Bernstein 口径）](assets/bernstein_ds_hw_exhibit03_serving_metrics.webp)
![Exhibit 4 · DeepSeek-V4.1-Flash 2026-12-01 16:00–18:00 实际线上运行原始数据（DeepSeek 官方口径）](assets/bernstein_ds_hw_exhibit04_deepseek_live.webp)
![Page 6 Table · Bernstein 中国半导体 8 家（10 行 A/H 股）Outperform 目标价与 2025A–2027E EPS/PE 总览](assets/bernstein_ds_hw_table_china_semis.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

在跨厂商 AI 算力迁移的旧范式中，国产芯片长期依赖 CUDA 兼容转译，将围绕 NVIDIA 闭源算子库（如 cuBLAS）编写的代码映射到异构硬件。这一路径存在三重瓶颈：其一，转译层带来调度与内存拷贝损耗，难以突破纸面算力天花板。华为昇腾 Ascend 950DT 的 FP8（8 位浮点，大模型推理常用的低精度格式）理论算力仅为 NVIDIA GB200 NVL72 单卡的 20%，常规兼容移植很难越过这一比例。

其二，旧部署基线常将视觉编码、预填充（Prefill，一次性读取并计算完整输入提示词的阶段）与解码（Decode，逐个生成输出 token 的阶段）混跑在同一高规格节点。Prefill 偏重计算，Decode 偏重显存带宽，混跑导致昂贵算力在轻量环节空转并互相抢占带宽。

其三，传统分布式并行习惯采用 TP（Tensor Parallelism，张量并行，将单层权重切分到多卡同步计算）或 CP（Context Parallelism，上下文并行，将长序列切分到多卡协同）。但在超长上下文与 MoE（Mixture of Experts，混合专家模型，每次推理仅激活部分子网络以降低计算量）场景下，TP 通信开销极高；CP 虽能改善 DP（数据并行）均衡，却会恶化 EP（Expert Parallelism，专家并行，将不同专家分散到多卡）均衡并抬升通信与 CPU 开销。DeepInfer 文档实测显示，开启 CP 会令端到端变慢至多 5%。对照库内 SemiAnalysis（RASA Act 封堵 1.5 GW 远程算力）、Modular Mojo 绕过 cuBLAS 与广发存储预测，高层 DSL（面向特定计算领域的编程语言）正中美双线瓦解闭源算子锁定。

## 1.85 倍软硬协同机制与 2 小时生产实测

DeepSeek 放弃 CUDA 移植，通过全栈软件重写、E/P/D 异构分离与长效缓存集群，将 Ascend 950DT 单卡产值从 20% 纸面算力拉升至 37%，实现 1.85 倍提效。

软件栈层面，DeepSeek 以基于 TVM 的 TileLang 统一抽象，协同 FlashMLA、DeepGEMM、DeepEP、TileKernels 与 DeepSelect 同时调度 NVIDIA SM100 与 Ascend 950DT，并为 950DT 专项新增融合注意力、Mega Gate、Mega-MHC、UDMA EPLB（专家负载均衡）重排与大页内存。前端同步开源 deepseek-recipe，按特殊 token 切分实现并行编解码，既防特殊 token 注入，又压低长输入分词延迟。

架构层面，DeepInfer 围绕通用硬件执行 E/P/D（Encoder/Prefill/Decode）异构分离：
- Vision Encoder：计算较轻，单卡即可承载且可用便宜卡。
- Prefill：部署在普通 8 卡机，按 HBM（高带宽显存）下限采用 EP2–8/DP2–8；只要显存装得下且满足 SLA 便弃用 TP 与 CP，且 V4.1 即使缓存全失，首字延迟（TTFT，从发出请求到见首个输出字的时间）仍可接受。
- Decode：部署在 64–128 卡超节点，启用 Wide-EP 64–128/DP 64–128（宽专家并行，借数十至上百卡聚合带宽消除访存瓶颈）。最小部署单元 1P+1D，常规 P:D GPU 配比约 1:1。
- 缓存与投机解码：结合 DSpark 投机解码，并由 100 PiB 3FS 集群托管长效 KV Cache（键值缓存，保存历史注意力中间结果避免重算），保留时间（TTL）超 72 小时，日服务 155T tokens。

硬件与训练端，昇腾 950DT（达芬奇 v3）配 144 GB HiZQ 2.0（4.0 TB/s）与 2.0 TB/s UB Link，专攻 Decode 与训练；950PR 配 HiBL 1.0 攻 Prefill。训练端华为用 UnifiedBus 2.0（UB-Mesh）互联 8,192 颗 950DT 为 Atlas 950 SuperPoD（160 机柜、8 EFLOPS FP8、1,152 TB 统一内存、16 PB/s 带宽），追赶量产的 NVIDIA Vera Rubin NVL72（20.7 TB HBM4、260 TB/s NVLink 6），Bernstein 判断中美代际差由 5 年缩至约 2 年。

线上 2 小时生产实测（2026-12-01 16:00–18:00，闲时定价 0.02/1.00/4.00 RMB/M token，平均输入 98.44K、缓存命中 97.20%、KV TTL >72h、P:D 1.24:1 vs 1:1）显示：950DT Prefill 吞吐 929.60 ktps（GB200 的 33%），Decode 7.41 ktps（42%），TTFT P50 277.0 ms（vs 205.0 ms），单请求 137.9 tps（vs 238.9 tps）；但综合单卡营收达 ¥117.94/h（\$17.60/h）对比 GB200 ¥318.10/h（\$47.48/h），单卡比 37%、单柜（128 卡 vs 72 卡）比 66%（\$2,253 vs \$3,418/h）。

## 单位经济账、溢价敏感性与标的映射

按 60% 常态利用率基准折算，单机柜与 GW 级经济账对照如下：

| 指标科目（60% 常态利用率基准） | Huawei Ascend 950DT UBL128 | Nvidia GB200 NVL72（中国 3x 溢价） | HW vs NV |
| --- | --- | --- | --- |
| 渠道溢价假设 | HBM 5x（\$69/GB vs 全球 \$14/GB） | 整机柜 3x（~\$11.72M–\$12M vs \$3.91M） | — |
| 机柜级常态营收 / 成本 / 毛利 | \$1,352 / \$287 / \$1,065 /h | \$2,051 / \$569 / \$1,482 /h | 66% / 50% / 72% |
| 推理毛利率 / ROI / 回本周期 | 79% / 105% / 11.4 个月 | 72% / 66% / 18.1 个月 | 109% / 158% / 63% |
| 每 GW CapEx / 芯片数 / 每十亿算力 | \$29.66B / 426.67k / 14,875 PFLOPS | \$115.54B / 425.75k / 18,424 PFLOPS | 26% / 100% / 81% |

每 GW 集群双方芯片数均约 42.6 万颗，但受中国区 GB200 3 倍溢价影响，华为 CapEx 仅为 GB200 的 26%，推动推理毛利率（79% vs 72%）与 ROI（105% vs 66%）反超，回本 11.4 个月快于 18.1 个月。Bernstein 7×5 溢价矩阵给出三项结论：中国基准（5x HBM vs 3x GB200）华为 ROI 达 1.6x；无摩擦情景（1x vs 1x）精确收敛至 1.0x；中国 5x HBM 对比美国 1x GB200 则跌至 0.4x（中国底层推理硬件成本仍高美国 2.5 倍）。

标的映射方面，Bernstein 对覆盖的 7 家国产半导体标的均予 Outperform 评级（存在明确利好立场）：寒武纪（目标价 ¥1,340）、华虹 H/A（HK\$220 / ¥370）、澜起 H/A（HK\$520 / ¥400）、中芯 H/A（HK\$100 / ¥200）、中微（¥660）、拓荆（¥1,200）、北方华创（¥1,380）。

## 工程边界与可复现条件

将上述实测外推至全行业部署，需直面四项硬约束：
- Engram 词表卸载限制：DeepInfer 中 Engram 采用独立词表分片并行组（ENP，Prefill 为 ENP8，Decode 等于 DP/EP）。GPU 可将词表存于主机内存，经网卡单边 RDMA（远程直接内存访问，无需 CPU 介入跨节点高速读数）后台读入显存；但 NPU 暂不支持 CPU 卸载，全部 Engram 须常驻 NPU HBM，导致离线 Prefill 需 8 颗 NPU，对比 SM100 仅需 4 颗 GPU。
- 高缓存工况依赖：实测基于 98.44K 长输入、97.20% 缓存命中与 >72h TTL；在低复用或短输入业务中，950DT Prefill（33%）与 TTFT（277.0 ms）短板将更显著。
- 基建耦合与开源缺口：KV Cache 管理与负载均衡模块与 DeepSeek 内部 3FS 基建强耦合，尚未完全开源，外部团队难以零成本复现。
- 训练实效待验：8,192 卡 UB-Mesh（Atlas 950 SuperPoD）的大规模预训练稳定性与通信效率尚未经公开大模型实战验证。

## 交叉核查与口径边界
- 本工作台核查：核对 DeepInfer 开源 Q&A 与 Bernstein 正文，确认 NPU 暂不支持 Engram 词表 CPU RDMA 卸载，离线 Prefill 需 8 NPU 对比 SM100 4 GPU；5x HBM 与 3x GB200 溢价源自未公开渠道调研，8,192 卡 UB-Mesh 训练实效待 1H27 DeepSeek 新模型兑现，且 Bernstein 对 7 家标的均予 Outperform 评级，观点偏多。
- 本工作台推断：国产算力在推理侧借 DSL 协同与区域溢价跑通 ROI 反超，但缩窄与美国 2.5 倍底层硬件成本差的关键仍是国产 HBM 良率与产能爬坡。

---

## 原文摘录与一手信源存证

> DeepSeek's announcement on optimized inferencing performance on Huawei chip in Dec 1, 2026 is another milestone showing that the CUDA moat for inference no longer exist in China. This represents an important transition: China is no longer simply "porting" models from CUDA onto domestic chips, but building an increasingly independent and more optimized stack around local chip topology, networking, etc. Positive for the Huawei AI supply chain, and also on overall China semis.
> — 原文摘录，文字段落 1；证据 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca-excerpt-1@3`

> Hardware-software co-optimization boosted the compute efficiency by 1.85x. For inferencing, raw FLOPS increasingly understate real-world performance. Ascend 950DT only have 1 PFLOPS FP8 per chip vs 5 PFLOPS for GB200, only a 20% ratio. But after the optimization, DeepSeek (DS) reported RMB118/card/hour of inference revenue on Huawei (HW) 950DT versus RMB318 for GB200, or a 37% ratio. This indicates that DS + HW collaboration delivers an impressive 1.85x performance improvement.
> — 原文摘录，文字段落 2；证据 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca-excerpt-2@3`

> Training is CUDA's last moat in China, but even that is fading. DS's reported adoption of HW's chip for training suggests that the collaboration goes beyond inferencing. This is based on a unique networking architecture called UB-Mesh that can connect 8,192 950DT into a SuperPoD that is 6.8x more powerful than VR300 NVL72 (we wrote about this about a year ago).
> — 原文摘录，文字段落 3；证据 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca-excerpt-3@3`

一手材料：

- China AI: DeepSeek + Huawei - Is there any CUDA moat left? · Bernstein (Societe Generale Group) · [原站](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03) · [主体档案：Bernstein](../entities/labs/Bernstein.md) · [本地原件](../../../raw/b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca)
  材料版本 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca@2`；获取方式 `telegram_pdf_transcript`。
  > DeepSeek's announcement on optimized inferencing performance on Huawei chip in Dec 1, 2026 is another milestone showing that the CUDA moat for inference no longer exist in China. This represents an important transition: China is no longer simply "porting" models from CUDA onto domestic chips, but building an increasingly independent and more optimized stack around local chip topology, networking, etc. Positive for the Huawei AI supply chain, and also on overall China semis. — 原文提取
  > Hardware-software co-optimization boosted the compute efficiency by 1.85x. For inferencing, raw FLOPS increasingly understate real-world performance. Ascend 950DT only have 1 PFLOPS FP8 per chip vs 5 PFLOPS for GB200, only a 20% ratio. But after the optimization, DeepSeek (DS) reported RMB118/card/hour of inference revenue on Huawei (HW) 950DT versus RMB318 for GB200, or a 37% ratio. This indicates that DS + HW collaboration delivers an impressive 1.85x performance improvement. — 原文提取
- DeepInfer: High-performance, large-scale inference framework for DeepSeek models · DeepSeek（深度求索） · [原站](https://github.com/deepseek-ai/DeepInfer/blob/main/README.md) · [主体档案：DeepSeek（深度求索）](../entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · [本地原件](../../../raw/d3ea92cc74d878924d86cd4959bedab3777108763ad6acbb5c7f747df199e1db)
  材料版本 `digest-material-d3ea92cc74d878924d86cd4959bedab3777108763ad6acbb5c7f747df199e1db@1`；获取方式 `http_full_text`。
  > FilesExpand file tree  main  /  README.md  Copy path  Blame  More file actions  Blame  More file actions  Latest commit  History  History  History  118 lines (82 loc) · 5.89 KB  main  /  README.md  Copy path  Top  File metadata — 原文提取
  > CPU batch scheduling with device execution. Enabled by default.  Batch-invariant inference:  keep model results identical across different batch compositions. Enable with  DEEPINFER\_BATCH\_INVARIANT=1  .  Deterministic — 原文提取
- DeepSeek V4.1 Flash Inference Deployment Q&A · DeepSeek（深度求索） · [原站](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md) · [主体档案：DeepSeek（深度求索）](../entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · [本地原件](../../../raw/eb2e030bc6995ef66bcce9597aa2475d465bb77485cc05b38eeeae2bcceba4bd)
  材料版本 `digest-material-eb2e030bc6995ef66bcce9597aa2475d465bb77485cc05b38eeeae2bcceba4bd@1`；获取方式 `http_full_text`。
  > A model defines the boundary of what is possible; serving those capabilities to a massive user base at a reasonable cost is the core problem an inference framework has to solve. — 原文提取
  > Under large-scale AI demand, inference frameworks have evolved from single-machine serving programs into complex systems coordinated across clusters. — 原文提取
- TileLang: Domain-specific language designed for high-performance GPU/NPU kernels · TileLang · [原站](https://github.com/tile-ai/tilelang) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/61fda26b6fc2ea9d26d42ac2e133b950ddea6612d6165988d7a148994a0e4941)
  材料版本 `digest-material-61fda26b6fc2ea9d26d42ac2e133b950ddea6612d6165988d7a148994a0e4941@1`；获取方式 `http_full_text`。
  > Tile Language (tile-lang) is a concise domain-specific language designed to streamline the development of high-performance GPU/CPU/NPU kernels (e.g., GEMM, Dequant GEMM, FlashAttention, LinearAttention). — 原文提取
  > TileLang now officially supports Huawei Ascend 950 NPUs with native code generation, automatic scheduling and synchronization, SIMD/SIMT vector programming, etc. Explore the Ascend examples for GEMM, FlashAttention, and more. — 原文提取
- Atlas 950 SuperPoD Product Specifications (Ascend 950DT / UB Link) · Huawei · [原站](https://www.hiascend.com/en-sg/hardware/cluster) · [主体档案：Huawei](../entities/companies/Huawei.md) · [本地原件](../../../raw/023fd2c798549871b4c9cab4adff3e6e05b0215f4a7a3c48a04e6c94759983b0)
  材料版本 `digest-material-023fd2c798549871b4c9cab4adff3e6e05b0215f4a7a3c48a04e6c94759983b0@1`；获取方式 `http_full_text`。
  > \*Theoretical computing power may have a \<1% error in actual testing. — 原文提取
  > \*The specific configuration is subject to the actual configuration. — 原文提取
- Groundbreaking SuperPoD Interconnect: Leading a New Paradigm for AI Infrastructure (Huawei Connect 2025 Keynote) · Huawei · [原站](https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech) · [主体档案：Huawei](../entities/companies/Huawei.md) · [本地原件](../../../raw/baad12e1b81020bc6d1fcdceac21c1ad22809e20430d89976e985a6970c505a0)
  材料版本 `digest-material-baad12e1b81020bc6d1fcdceac21c1ad22809e20430d89976e985a6970c505a0@1`；获取方式 `http_full_text`。
  > \[Shanghai, China, September 18, 2025\] Ladies and gentlemen, good morning. Welcome to Huawei Connect 2025. It's great to see you here in Shanghai. — 原文提取
  > The past year has been a memorable year for all of us who work on AI or take a special interest in it. The impressive debut of DeepSeek-R1 back in January gave all Chinese people a taste for AI during the Spring Festival. — 原文提取
- NVIDIA GB200 NVL72 Official Architecture & Specifications · NVIDIA · [原站](https://www.nvidia.com/en-sg/data-center/gb200-nvl72/) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/1e467cc93802791062e4b08dc16c1f5ca47d2a2ef22aef3ce9eae923c102aa7d)
  材料版本 `digest-material-1e467cc93802791062e4b08dc16c1f5ca47d2a2ef22aef3ce9eae923c102aa7d@1`；获取方式 `http_full_text`。
  > The NVIDIA GB200 NVL72 connects 36 Grace CPUs and 72 Blackwell GPUs in a rack-scale, liquid-cooled design. — 原文提取
  > The GB200 Grace Blackwell Superchip is a key component of the NVIDIA GB200 NVL72, connecting two high-performance NVIDIA Blackwell Tensor Core GPUs and an NVIDIA Grace™ CPU using the NVLink-C2C interconnect to the two Blackwell GPUs. — 原文提取
- NVIDIA Vera Rubin NVL72 Rack-Scale Agentic AI Supercomputer · NVIDIA · [原站](https://www.nvidia.com/en-sg/data-center/vera-rubin-nvl72/) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/88f0739f8368a943151135f8cc0375506b34bcdc6221e71b78d3a03a8fa2e84b)
  材料版本 `digest-material-88f0739f8368a943151135f8cc0375506b34bcdc6221e71b78d3a03a8fa2e84b@1`；获取方式 `http_full_text`。
  > Building the next frontier of agentic AI—now in full production. — 原文提取
  > NVIDIA Vera Rubin NVL72 unifies leading-edge technologies from NVIDIA—72 Rubin GPUs, 36 Vera CPUs, NVIDIA ConnectX™-9 SuperNICs, and BlueField™-4 DPUs. — 原文提取

归属与范围：已完成 Bernstein 2026-12-03 研报全文 6 页完整转录核验（保留 Exhibit 1–4 全部指标与 Page 6 中国半导体 8 家/10 行标的估值表），并穿透抓取 DeepSeek DeepInfer 官方开源仓库（README 与部署 Q&A 文档）、TileLang 官方仓库、华为 Connect 2025 徐直军演讲与 Atlas 950 SuperPoD 官方规格页、以及 NVIDIA GB200 NVL72 / Vera Rubin NVL72 官方产品页进行交叉核验；针对未公开的 5x HBM / 3x GB200 渠道底稿、付费估值模型与待兑现的 1H27 8,192 卡训练里程碑显式登记缺口，并锚定 12 个核心实体及工程 stack\_claims。

来源缺口：

- `not_disclosed`：Bernstein 未公开渠道调研底稿：中国区 HBM3E 采购 5 倍溢价（69 美元/GB vs 全球合约价 14 美元/GB）与中国区 NVIDIA GB200 NVL72 机柜 3 倍溢价（约 1,172 万–1,200 万美元/机柜 vs 无溢价 391 万美元/机柜）的具体报价样本、分销加价结构与采样时间区间未在研报内披露。 [线索](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)
- `unavailable`：Bernstein 付费模型与估值底表：Exhibit 1 中每 GW 资本开支（华为 296.6 亿美元 vs NVIDIA 1,155.4 亿美元）与单卡小时总成本（2.24 vs 7.90 美元/时）的折旧年限及机房电力拆解底表、Exhibit 2 敏感性矩阵底层模型及 Page 6 7 家中国半导体公司完整盈利预测模型仅限机构付费订阅客户获取。 [线索](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)
- `pending_verification`：DeepSeek 1H27 训练端实测兑现：DeepSeek 采用华为 8,192 颗 Ascend 950DT 组成 UB-Mesh SuperPoD 开展大模型训练（研报称较 VR300 NVL72 强 6.8 倍，华为官方口径为较 NVL144 强 6.7 倍）尚未公布独立训练吞吐与收敛报告，待 2027 年上半年 DeepSeek 下一代模型发布核验。 [线索](https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech)
- `unavailable`：DeepSeek 2026-12-01 知乎技术长文原帖受知乎反爬（HTTP 403）阻断未能直接抓取，但核心推理系统架构、3FS 缓存与线上营收数据已通过同源官方仓库 deepseek-ai/DeepInfer README 及部署 Q&A 文档完整核验。 [线索](https://zhuanlan.zhihu.com/p/2095560295930508953)

[返回赛道总览](../赛道总览.md#digest-b0fc4e47377b53da) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
