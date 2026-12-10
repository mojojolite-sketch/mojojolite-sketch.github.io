---
title: "Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?"
type: blog_digest
sector: "分布式计算"
source: "Bernstein (Societe Generale Group) · China Semiconductors (2026-12-03 PDF)"
published_at: "2026-12-03"
raw_sha256: "b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca"
material_version: "digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca@1"
origin_url: "https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03"
trigger_source: "Bernstein (Societe Generale Group)"
trigger_url: ""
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
# Bernstein：China AI: DeepSeek + Huawei - Is there any CUDA moat left?

2026-12-03 · Bernstein (Societe Generale Group) · China Semiconductors (2026-12-03 PDF) · 有来源缺口

[本地原件归档](../../../raw/b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca) · 固定材料版本 `digest-material-b0fc4e47377b53dad9f3e3220e3e035a21e5deb8e838c71bcd0ade7c0a3b97ca@1` · [一手原站](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇为 Bernstein 于 2026-12-03 发布的中国半导体行业快评，评估 DeepSeek 在华为昇腾 Ascend 950DT-PC16 UBL128 上的推理优化突破与非 CUDA 算力栈的经济性。报告指出，中国 AI 基建正由早期将 CUDA 模型简单移植至国产芯片，转向围绕本土芯片拓扑、P/D 配比与网络互联的深度软硬协同：DeepSeek 以 DeepInfer 框架、TileLang 编译环境及算子/调度重写配合华为硬件微架构调整，将单卡实际推理产出追至 GB200 的 37%（118 vs 318 元/卡/时），较 20% 纸面 FP8 算力比实现 1.85 倍协同提效；训练端华为依托 8,192 卡 UB-Mesh SuperPoD 推进替代，整体中美代际差由 5 年收窄至约 2 年。
- 背景与归属（口径与利益披露）：一手原文由 Bernstein (Societe Generale Group) China Semiconductors 团队（Qingyuan Lin, Ph.D.、Kai Zhang、Francis Ma）撰写（完成于 2026-12-02 17:12 UTC，首次发布 22:00 UTC）。作为卖方研究机构，Bernstein 对覆盖的寒武纪、华虹半导体、澜起科技、中芯国际、中微公司、拓荆科技与北方华创 7 家中国半导体公司全线给予 Outperform 评级，观点明确利好华为 AI 供应链与国产半导体板块。本工作台同步穿透 DeepSeek DeepInfer、TileLang、华为 Connect 2025 演讲与 Atlas 950 规格页、NVIDIA GB200/Vera Rubin 官方页完成一手交叉核验。
- 核心实证与边界：DeepSeek-V4.1-Flash 线上实测数据采集自北京时间 2026-12-01 16:00–18:00 两小时窗口，采用闲时 API 定价（缓存命中输入 0.02 RMB/百万 token、未命中输入 1.00 RMB/百万 token、输出 4.00 RMB/百万 token，汇率按 6.7 CNY/USD 折算），平均输入长度 98.44K tokens、前缀缓存命中率 97.20%、KV Cache 保留期 >72 小时、P:D 加速卡配比 1.24:1（对比 GB200 的 1:1）、Prefill 利用率 80% 与 Decode 利用率 100%。经济性测算中的中国区 HBM3E 5 倍溢价（\$69/GB vs 全球合约价 \$14/GB）与中国区 GB200 NVL72 3 倍机柜溢价（约 \$11.72M–\$12M/机柜 vs 无溢价 \$3.91M/机柜）源自 Bernstein 未公开渠道调研，系统常态利用率统一假定为 60%，且 8,192 卡 UB-Mesh 训练实效尚待 1H27 DeepSeek 新模型发布兑现。

<!-- primary-visual-gallery:begin -->
![Exhibit 1 · 华为 Ascend 950DT-PC16 UBL128 与 NVIDIA GB200 NVL72 推理 ROI 及 GW 级 CapEx 对照](assets/bernstein_ds_hw_exhibit01_roi.webp)
![Exhibit 2 · 中国区 HBM3E 与 GB200 机柜溢价双重约束下 HW vs. NVDA 推理 ROI 敏感性矩阵](assets/bernstein_ds_hw_exhibit02_sensitivity.webp)
![Exhibit 3 · DeepSeek-V4.1-Flash 线上实测全量吞吐与收入拆解（Bernstein 口径）](assets/bernstein_ds_hw_exhibit03_serving_metrics.webp)
![Exhibit 4 · DeepSeek-V4.1-Flash 2026-12-01 16:00–18:00 实际线上运行原始数据（DeepSeek 官方口径）](assets/bernstein_ds_hw_exhibit04_deepseek_live.webp)
![Page 6 Table · Bernstein 中国半导体 8 家（10 行 A/H 股）Outperform 目标价与 2025A–2027E EPS/PE 总览](assets/bernstein_ds_hw_table_china_semis.webp)
<!-- primary-visual-gallery:end -->

---

### 一、软硬协同 1.85 倍算效跃迁：DeepInfer、TileLang 与 Ascend 950DT 架构拆解

1. 推理算效从 20% 到 37%（1.85 倍软硬协同倍数）：单颗华为 Ascend 950DT 的 FP8 峰值算力为 1 PFLOPS，而 NVIDIA GB200 单 GPU FP8 峰值算力为 5 PFLOPS，硬件纸面算力比值仅为 20%。但在软硬协同优化后，DeepSeek 披露 DeepSeek-V4.1-Flash 在 Ascend 950DT-PC16 UBL128 上的单卡小时推理收入达 RMB 117.94/h（Exhibit 4 简记 ¥117.9/h、\$17.60/h），对比 GB200 NVL72 的 RMB 318.10/h（¥318.1/h、\$47.48/h），收入比值提升至 37%（37% / 20% = 1.85 倍）。这说明在长上下文、高缓存命中的 MoE 推理负载下，原始峰值 FLOPS 正在低估非 CUDA 平台的实际产出。
2. 软件栈全栈重建（脱离 CUDA 移植范式）：本工作台核查 DeepSeek 官方开源仓库 DeepInfer 与 TileLang，确认此次性能突破依赖底层软件栈围绕华为芯片拓扑的系统性重写：
   - 编程环境与算子层：引入基于 TVM 的 Python 风格 DSL 编译器 TileLang（原生集成在 `deepinfer/model_executor/layers/tilelang_ops`），配合 FlashMLA、DeepGEMM、DeepEP、TileKernels 与 DeepSelect 构成可跨 NVIDIA SM100 与华为 Ascend 950DT 统一调度的底层算子库。2026-11-28 DeepInfer 更新日志显示，团队专门为 Ascend 950DT 新增了融合注意力（fused attention）、Mega Gate、Mega-MHC、FP8 einsum 输出、原生 DeepSelect、批次不变推理（batch-invariant inference）与确定性采样，并利用 UDMA 优化 EPLB 专家重排及大页内存（hugepages）优化 KV Cache 分配。
   - 调度、投机解码与存算分离：线上服务采用 Vision Encoder / Prefill / Decode（E/P/D）异构分离架构（Decode 侧采用 EP64–128 Wide-EP，Prefill 侧采用 EP2–8），结合 DSpark 变长草稿验证、SWA 有界重放（YOCO 截断保留 140 tokens）与零开销异步 CPU 调度（`schedule(N+1)` 与 `forward(N+1)` 重叠）；块级 KV Cache 统一托管于 10+2 纠删码的 3FS 分布式存储集群（约 100 PiB SSD，Agent 流量 TTL 72 小时、Chatbot 流量 TTL 7 天，单集群日服务规模达 155T tokens）。
3. 硬件协同定制与训练端 UB-Mesh 超节点：在软件适配的同时，华为同步面向 DeepSeek 负载调整芯片微架构中的 P/D 配比、Vector/Tensor Core 算力配比与机内互联拓扑；官方规格显示单颗 Ascend 950DT 基于达芬奇 v3（Da Vinci v3）架构专为 Decode 与训练优化，搭载 144 GB HiZQ 2.0 高带宽内存（峰值带宽 4.0 TB/s）与 2.0 TB/s UB Link 互联带宽（与偏向 Prefill 的低成本 HiBL 1.0 方案 Ascend 950PR 形成分工）。训练端上，Bernstein 指出 CUDA 在中国最后的护城河在于超大规模训练，而华为依托其长期积累的 5G 与网络通信底座开发出 UB-Mesh（UnifiedBus 2.0）架构，可将 8,192 颗 Ascend 950DT 互联为单一逻辑 SuperPoD，算力号称达 NVIDIA VR300 NVL72 的 6.8 倍。
   - 本工作台核查（华为官方发布会口径与 NVIDIA 代际规格对齐）：华为轮值董事长徐直军于 2025-09-18 Huawei Connect 2025 主题演讲披露，基于 UnifiedBus 2.0 全光互联的 Atlas 950 SuperPoD 满配 8,192 颗 Ascend 950DT（160 个机柜：128 个计算柜 + 32 个通信柜，占地 1,000 m²），提供 8 EFLOPS FP8 / 16 EFLOPS FP4 算力、1,152 TB 统一内存与 16 PB/s（后文对比项记 16.3 PB/s）互联带宽；当时华为官方对标口径为「超越 NVIDIA 计划 2H26 推出的 NVL144 系统（72 颗双芯 Rubin GPU），算力达其 6.7 倍、内存容量 15 倍、互联带宽 62 倍」。当前 NVIDIA 官方 Vera Rubin NVL72（72 颗 Rubin GPU + 36 颗 Vera CPU，NVLink 6 提供 260 TB/s 机柜带宽，20.7 TB HBM4）已步入全面量产，标称较 GB200 NVL72 实现 1/10 单百万 token 推理成本与 1/4 GPU 数量训练。尽管制程上华为仍受限于 7nm 级工艺（对比 GB200 4nm 级），且 Vera Rubin 继续抬高行业天花板，但 Bernstein 认为中美算力差距已从过去估算的 5 年缩短至约 2 年，1H27 DeepSeek 下一代模型若证实可在国产集群完成前沿规模训练，CUDA 在中国的剩余壁垒将实质瓦解。
   - 本工作台推断（NPU 部署边界约束）：DeepSeek [DeepInfer 部署 Q&A](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md) 明确提示，当前 NPU 平台尚未支持 Engram 词表分片的 CPU 内存卸载（GPU 侧可通过单边 RDMA 从主机内存后台拉取），因此 NPU 上全部 Engram 数据仍需常驻芯片 HBM 内；这解释了为何 950DT 须配备 144 GB HiZQ 2.0 大容量显存，以及离线基准测试中 Ascend 950 Prefill 需采用 8 张 NPU（对比 SM100 仅需 4 张 GPU）。

---

### 二、Exhibit 1 单位经济账与 GW 级资本开支全景对比

在 Bernstein 渠道调研所获中国本土硬件溢价口径下（华为承受 5 倍 HBM3E 溢价，NVIDIA GB200 NVL72 承受 3 倍中国区整机溢价至约 \$12M/机柜），即使在 60% 常态利用率下，华为 Ascend 950DT-PC16 UBL128 机柜的推理毛利率与投资回报率（ROI）均反超 GB200 NVL72。Exhibit 1 全量对比数据如下：

| 指标维度与具体科目 | 单位 | Huawei Ascend 950DT-PC16 UBL128 | Nvidia Blackwell GB200 NVL72 | HW vs. NV 比值 |
| :--- | :--- | :--- | :--- | :--- |
| 核心假设：NVDA 中国区机柜采购溢价 | 倍 (times) | N/A | 3x | - |
| 核心假设：中国区 HBM 采购溢价 | 倍 (times) | 5x | N/A | - |
| 核心假设：系统常态利用率 | % | 60% | 60% | - |
| 满载吞吐：单卡总收入 (xPU) | USD/h | \$17.60 | \$47.48 | 37% |
| 满载吞吐：单机柜总收入 (Rack) | USD/h | \$2,253 | \$3,418 | 66% |
| 常态利用率（单卡级）：总收入 | USD/h | \$10.56 | \$28.49 | 37% |
| 常态利用率（单卡级）：总成本 | USD/h | \$2.24 | \$7.90 | 28% |
| 常态利用率（单卡级）：毛利润 | USD/h | \$8.32 | \$20.58 | 40% |
| 常态利用率（机柜级）：总收入 | USD/h | \$1,352 | \$2,051 | 66% |
| 常态利用率（机柜级）：总成本 | USD/h | \$287 | \$569 | 50% |
| 常态利用率（机柜级）：毛利润 | USD/h | \$1,065 | \$1,482 | 72% |
| 盈利能力：推理毛利率 (Gross margin) | % | 79% | 72% | 109% |
| 盈利能力：ROI（年毛利润 / CapEx） | % | 105% | 66% | 158% |
| 盈利能力：投资回本周期 (Payback) | 月 (month) | 11.4 | 18.1 | 63% |
| GW 级指标：每 GW 总资本开支 | bn USD | \$29.66 | \$115.54 | 26% |
| GW 级指标：每 GW AI 芯片数量 | k units | 426.67 | 425.75 | 100% |
| GW 级指标：每 GW HBM 总容量 | mn GB | 61.44 | 81.74 | 75% |
| GW 级指标：每 GW 加速卡硬件成本 | bn USD | \$12.46 | \$17.33 | 72% |
| GW 级指标：每 GW FP8 总算力 | PFLOPS | 441,173 | 2,128,750 | 21% |
| GW 级指标：每十亿美元 CapEx 算力 | PFLOPS | 14,875 | 18,424 | 81% |

- 本工作台核查（Exhibit 1 表内钩稽关系）：第一，机柜密度上，UBL128 单柜满载营收 \$2,253/h 除以单卡 \$17.60/h 精确对应 128 张 Ascend 950DT（NVL72 为 72 张 Blackwell GPU），因此单卡收入比为 37%（\$17.60/\$47.48），而单机柜收入比放大至 66%（\$2,253/\$3,418）。第二，显存与算力钩稽上，每 GW 426.67k 颗 950DT 乘以 144 GB HBM 精确等于 61.44 mn GB；425.75k 颗 GB200 乘以 192 GB HBM 精确等于 81.74 mn GB；950DT 单 GW FP8 算力 441,173 PFLOPS 除以 426.67k 颗对应 1.034 PFLOPS/卡（与达芬奇 v3 官方公开 1,034 TFLOPS 一致）。第三，GW 级 CapEx 结构差异显著：由于 GB200 NVL72 在中国承担 3x 整机柜溢价（\$11.72M–\$12M/机柜），按每 GW 约 5,913 个 NVL72 机柜计，整机采购叠加配套设施拉高每 GW 总 CapEx 至 \$115.54B（华为方案仅 \$29.66B，占 26%），导致华为每十亿美元 CapEx 换得的 FP8 算力达 14,875 PFLOPS，已达到高溢价 GB200 方案（18,424 PFLOPS）的 81%，而投资回本周期则显著缩短至 11.4 个月（对比 GB200 的 18.1 个月）。

---

### 三、Exhibit 2 硬件溢价敏感性矩阵：本土替代优势与中美算力成本差

Bernstein 在 Exhibit 2 中构建了「中国区 HBM 采购价格（\$14/GB 至 \$97/GB，对应 1x–7x 溢价）× 中国区 NVIDIA GB200 NVL72 单机柜采购成本（\$3.91M 至 \$19.54M，对应 1x–5x 溢价）」的 7×5 ROI 比值敏感性矩阵（HW ROI / NVDA ROI）：

| 中国 HBM 单价 (USD/GB) 与溢价 | \$3.91M (1x) | \$7.82M (2x) | \$11.72M (3x) | \$15.63M (4x) | \$19.54M (5x) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| \$14 (1x) | 1.0 | 2.3 | 3.9 | 6.0 | 8.8 |
| \$28 (2x) | 0.8 | 1.7 | 2.9 | 4.5 | 6.5 |
| \$41 (3x) | 0.6 | 1.4 | 2.3 | 3.5 | 5.2 |
| \$55 (4x) | 0.5 | 1.1 | 1.9 | 2.9 | 4.2 |
| \$69 (5x) | 0.4 | 0.9 | 1.6 | 2.4 | 3.5 |
| \$83 (6x) | 0.4 | 0.8 | 1.3 | 2.0 | 3.0 |
| \$97 (7x) | 0.3 | 0.7 | 1.2 | 1.8 | 2.6 |

由敏感性矩阵可剥离出三层关键商业定价含义：

1. 基准情景（5x HBM = \$69/GB，3x GB200 = \$11.72M/rack）：华为 vs NVIDIA 的 ROI 比值高达 1.6 倍（105% / 66%）。尽管中国本土 AI 栈承受高昂的 HBM 采购溢价，但 GB200 NVL72 在中国叠加供应链与出口管制壁垒后的整机溢价更为剧烈，完全抵消了其单卡性能优势，使本土算力成为国内云厂与模型实验室回报率更高的选择。
2. 无摩擦情景（1x HBM = \$14/GB，1x GB200 = \$3.91M/rack）：若双方均消除监管与供应链溢价并按全球正常市价采购，ROI 比值精确收敛至 1.0 倍，说明华为芯片本身的系统设计经济性已追平同代 4nm 工艺的 Blackwell。
3. 中美真实推理成本剪刀差（中国 5x HBM vs 美国 1x GB200）：将中国受限环境下的华为机柜（\$69/GB HBM）对比美国本土无溢价部署的 GB200 NVL72（\$3.91M/rack），ROI 比值跌至 0.4 倍——意味着在相同 token 定价下，中国 AI 推理的底层硬件成本短期内仍比美国高出 2.5 倍（1 / 0.4 = 2.5x）。

---

### 四、Exhibit 3 & 4 生产级实测拆解：DeepSeek-V4.1-Flash 线上 2 小时全量指标

Exhibit 3 与 Exhibit 4 完整记录了 DeepSeek-V4.1-Flash 于北京时间 2026/12/01 16:00–18:00 生产流量窗口下，华为 Ascend 950DT-PC16 UBL128 与 NVIDIA Blackwell GB200 NVL72（原文图 4 中文标为「某竞品」）的同口径对比实测：

| 实测指标（DeepSeek-V4.1-Flash 线上窗口） | 单位 | Huawei Ascend 950DT-PC16 UBL128 | Nvidia Blackwell GB200 NVL72 | HW vs. NV 比值 |
| :--- | :--- | :--- | :--- | :--- |
| Prefill 单卡最大吞吐（不含缓存命中） | ktps | 26.03 | 77.74 | 33% |
| Prefill 单卡最大吞吐（含缓存命中） | ktps | 929.60 | 2,776.00 | 33% |
| Decode 单卡解码吞吐 | ktps | 7.41 (7.409K) | 17.84 | 42% |
| 缓存命中输入营收 | RMB/s | 0.018 | 0.054 | 33% |
| 缓存未命中输入营收 | RMB/s | 0.026 | 0.078 | 33% |
| Prefill 总营收 | RMB/s | 0.035 | 0.105 | 33% |
| Output 输出营收 | RMB/s | 0.030 | 0.071 | 42% |
| 单卡总营收（人民币口径，图 4 记 ¥117.9 / ¥318.1） | RMB/h | 117.94 | 318.10 | 37% |
| 单卡总营收（美元口径，图 4 记 \$17.6 / \$47.5） | USD/h | \$17.60 | \$47.48 | 37% |
| 单机柜总营收 | USD/h | \$2,253 | \$3,418 | 66% |
| Prefill 首字延迟 TTFT P50（中位数） | ms | 277.0 | 205.0 | 135% |
| Prefill 首字延迟 TTFT P90 | ms | 459.0 | 380.0 | 121% |
| 平均输入长度（Prompt length） | tokens | 98.44K (98.4k) | 98.44K (98.4k) | 100% |
| Decode 单请求输出速度 | tps | 137.9 | 238.9 | 58% |
| KV Cache 非活跃保留时长（TTL） | hours | >72 | >72 | 100% |

核心测量边界与假设口径：平均输入前缀缓存命中率 97.20%，平均输入长度 98.44k tokens；闲时 API 定价为缓存命中输入 0.02 RMB/mn token、缓存未命中输入 1.00 RMB/mn token、输出 4.00 RMB/mn token，汇率 6.7 CNY/USD；P:D 加速卡配比分别为 1.24:1（华为）与 1:1（NVIDIA）；Prefill 集群利用率 80%，Decode 集群利用率 100%。

- 本工作台核查（Exhibit 3 分项与长上下文缓存杠杆）：尽管 950DT 的单卡 Prefill 吞吐仅为 GB200 的 33%（含缓存命中 929.60 ktps vs 2,776.00 ktps）、TTFT P50 延迟略高 35%（277.0 ms vs 205.0 ms）、单请求生成速度为 58%（137.9 tps vs 238.9 tps），但凭借 97.20% 超高前缀缓存命中率将 Prefill 算力压力卸载至 >72 小时的 3FS SSD 存储层，并让偏重内存带宽的 Decode 阶段（144 GB HBM、4.0 TB/s）发挥出相对 GB200 42% 的吞吐能力（7.41 ktps vs 17.84 ktps），叠加 P:D = 1.24:1 配比调节，最终将综合单卡小时产值拉升至 GB200 的 37%。

---

### 五、Page 6 投资映射：中国半导体 8 家（10 行 A/H 股）Outperform 估值表

基于「推理端 CUDA 护城河失效 + 国产软硬协同栈独立成型 + 训练端向 UB-Mesh 推进」的产业判断，Bernstein 对旗下覆盖的 7 家主体（含 A/H 两地上市共 10 个证券代码）全线维持 Outperform（O）评级。截至 2026-12-02 收盘价（基准指数 ASIAX 1,747.67）全部核心估值指标如下：

| 证券代码 | 公司名称 | 评级 | 交易币种 | 2026-12-02 收盘价 | 目标价 | TTM 相对表现 | EPS 币种 | 2025A / 2026E / 2027E EPS | 2025A / 2026E / 2027E P/E |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 688256.CH | Cambricon (寒武纪) | O | CNY | 1,090.00 | 1,340.00 | 12.7% | CNY | 3.28 / 7.50 / 14.52 | 332.8 / 145.4 / 75.1 |
| 1347.HK | Hua Hong-H (华虹半导体 H) | O | HKD | 78.90 | 220.00 | (1.2)% | USD | 0.03 / 0.14 / 0.20 | N/M / 489.1 / 327.4 |
| 688347.CH | Hua Hong-A (华虹公司 A) | O | CNY | 219.26 | 370.00 | 97.0% | USD | 0.03 / 0.14 / 0.20 | N/M / N/M / N/M |
| 6809.HK | Montage (澜起科技 H) | O | HKD | 176.60 | 520.00 | NA | CNY | 1.96 / 3.55 / 5.72 | 76.6 / 42.3 / 26.3 |
| 688008.CH | Montage (澜起科技 A) | O | CNY | 155.16 | 400.00 | 21.8% | CNY | 1.96 / 3.55 / 5.72 | 79.2 / 43.8 / 27.1 |
| 981.HK | SMIC-H (中芯国际 H) | O | HKD | 54.10 | 100.00 | (30.7)% | USD | 0.09 / 0.16 / 0.22 | 79.3 / 43.3 / 32.0 |
| 688981.CH | SMIC-A (中芯国际 A) | O | CNY | 132.09 | 200.00 | 7.4% | USD | 0.09 / 0.16 / 0.22 | 227.7 / 124.3 / 91.9 |
| 688012.CH | AMEC (中微公司) | O | CNY | 279.88 | 660.00 | 50.6% | CNY | 2.28 / 5.24 / 7.00 | 122.7 / 53.4 / 40.0 |
| 688072.CH | Piotech (拓荆科技) | O | CNY | 592.97 | 1,200.00 | 93.5% | CNY | 3.32 / 10.96 / 16.39 | 178.6 / 54.1 / 36.2 |
| 002371.CH | NAURA (北方华创) | O | CNY | 566.40 | 1,380.00 | 21.2% | CNY | 5.66 / 8.97 / 20.07 | 100.0 / 63.2 / 28.2 |

注：华虹（1347.HK / 688347.CH）与中芯国际（981.HK / 688981.CH）盈利预测采用美元口径，其余标的采用人民币口径；报告正文明确列举「Cambricon, Hua Hong, Montage, SMIC, AMEC, Piotech, and NAURA」共 7 家主体，加上 A/H 双地挂牌合计 10 行标的，H 股折价相对 A 股仍呈显著分化（例如 SMIC-H 2027E P/E 32.0x vs SMIC-A 91.9x）。

---

### 六、跨库关联与横向对比：CUDA 护城河松动、Blackwell 算子栈与存储通缩剪刀差

- 对照 [SemiAnalysis × 伯恩斯坦深度对话](SemiAnalysis%20%C3%97%20%E4%BC%AF%E6%81%A9%E6%96%AF%E5%9D%A6%E6%B7%B1%E5%BA%A6%E5%AF%B9%E8%AF%9D%EF%BC%9AAI%E6%9C%80%E7%BC%BA%E7%9A%84%E5%8F%AF%E8%83%BD%E4%B8%8D%E6%98%AF%E7%94%B5%E5%8A%9B%EF%BC%8C%E5%BD%93%E4%B8%8B%E8%AF%A5%E5%A6%82%E4%BD%95%E5%AE%A1%E8%A7%86%E8%8B%B1%E4%BC%9F%E8%BE%BE%EF%BC%9F.md)：Stacy Rasgon（同为 Bernstein 分析师）与 Dylan Patel 在宏观层面指出存储涨价与封装材料瓶颈，并强调 NVIDIA 能否维持高毛利取决于每一代产品能否创造超过溢价的计算价值；本篇中国区实测给出了反面案例——当 GB200 因管制与渠道壁垒承受 3x 溢价（\$12M/机柜）时，即便国产 7nm 芯片原始 FP8 算力仅有 20%，全栈软硬协同仍能将推理回本周期压低至 11.4 个月并逼出高达 105% 的年化 ROI。
- 对照 [Revising Down Accelerator Demand and Shipment Outlook; Nvidia Bears the Brunt](Revising%20Down%20Accelerator%20Demand%20and%20Shipment%20Outlook%3B%20Nvidia%20Bears%20the%20Brunt%20%28SemiAnalysis%20Accelerator%20Model%20.md)：SemiAnalysis 在全球加速卡模型中测算 NVIDIA 远期算力营收大幅下修，并披露 RASA Act 正在封堵此前累计超 1.5 GW 受限卡对中国的远程访问通道；本篇与中国区 3x GB200 溢价形成同一因果链条的上下游互证——外部获取通道收紧越剧烈，DeepSeek 等头部模型实验室向华为昇腾原生全栈协同迁移的速度与投入深度越高。
- 对照 [Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels](Matrix%20Multiplication%20on%20Blackwell%20%26%20Structured%20Mojo%20GPU%20Kernels_%20Surpassing%20cuBLAS%20via%20TMA%2C%20TMEM%20and%202xSM%20MMA.md)：在北美，Modular 以 Mojo 语言（TileIO / TilePipeline / TileOp）绕过闭源 cuBLAS 直接调度 Blackwell TMEM 与 2xSM MMA 硬件原语，在非对称推理矩阵上取得 cuBLAS 108% 的吞吐；在中国，DeepSeek 则以 TileLang + DeepInfer 绕过 CUDA 面向 Ascend 950DT 重写全栈算子与调度引擎。中美两条算子路线共同表明，随着大模型体系转向异构 E/P/D 与低精度 FP8/FP4，高层领域专用编译器（DSL）正在拆解传统闭源库与单边软件生态的锁定壁垒。
- 对照 [DRAM Prices To Fall By As Much As 50% In 2028](DRAM%20Prices%20To%20Fall%20By%20As%20Much%20As%2050%25%20In%202028%2C%20Analyst%20Predicts%20%28Jeff%20Pu%20_%20GF%20Securities%29.md)：广发证券（Jeff Pu）与 TrendForce 记录了中国云厂因 GPU 受限率先削减 2027 年 eSSD 与非 LTA 服务器 DRAM 订单，并预测全球 HBM 均价在 2027 年基准 \$29.6/GB 至 2028 年 \$23.7/GB 间维持 73% 毛利率；而本篇 Exhibit 1–2 暴露出中国本土算力卡承受高达 5 倍的 HBM 采购溢价（\$69/GB vs 全球 \$14/GB），这正是中国推理硬件成本仍比美国本土高出 2.5 倍（Exhibit 2 0.4x 格子）的直接物理症结。

---

### 核心观点
- ==观点==：Bernstein（Qingyuan Lin 团队）以 DeepSeek-V4.1-Flash 线上 2 小时生产指标实证，中国 AI 推理侧的 CUDA 护城河已经结束——当 DeepInfer + TileLang 与 Ascend 950DT 完成算子、P/D 配比及 3FS 长效缓存的深度软硬协同后，实际单卡营收追至 GB200 的 37%（1.85 倍协同提效），叠加中国区 GB200 3 倍整机溢价使华为 UBL128 推理 ROI 达到 105%（回本 11.4 个月）反超 GB200 的 66%（18.1 个月）；但 Exhibit 2 同时揭示无溢价下双方 ROI 仅 1.0 倍，且国内 5 倍 HBM 溢价导致中国推理硬件成本比美国本土高出 2.5 倍（0.4x 格），后续需紧盯 1H27 DeepSeek 新模型能否在 8,192 卡 UB-Mesh Atlas 950 SuperPoD 上跑通前沿训练以及国产 HBM 产能爬坡对 5 倍溢价的消化斜率。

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
