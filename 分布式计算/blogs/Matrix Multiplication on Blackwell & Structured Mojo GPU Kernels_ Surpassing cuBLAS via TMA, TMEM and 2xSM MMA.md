---
title: "Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA"
type: blog_digest
sector: "分布式计算"
source: "Modular"
published_at: "2026-08-12"
raw_sha256: "57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a"
material_version: "digest-material-57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a@2"
origin_url: "https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1"
trigger_source: "Modular"
trigger_url: "https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1"
user_comments: ""
status: "processed"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.993
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "kernel_inference_serving", "pattern_id": "custom_low_precision_kernel", "system": "Structured Mojo Kernels (TileIO / TilePipeline / TileOp)", "entity": "Modular", "mechanism": "基于 Blackwell TMEM 256 KB 专用张量内存双缓冲、2xSM tcgen05.mma 协同、TMA Multicast 广播、Warp 特化流水线与硬件 CLC 动态工作窃取实现 BF16/FP8 GEMM", "metric_or_tradeoff": "非对称矩阵形状最高达 cuBLAS 108% 吞吐（>1.8 PFLOPS），操作数 B 带宽降 50%；规则大方阵收敛至 99%-103%", "source_url": "https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1"}]
---

<a id="digest-57ac0242d83bff68"></a>
# Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA

2026-08-12 · Modular · 已整理

[本地原件归档](../../../raw/57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a) · 固定材料版本 `digest-material-57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a@2` · [一手原站](https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1)

## 观点
- 观点：Modular 在 Blackwell B200（`sm_100`）上的实践表明，当微架构进入「异步 TMA + 专用张量内存 TMEM + 双 SM 协同 tcgen05 + 硬件 CLC」状态机时代，传统 CUDA 模板编程已逼近维护极限。Mojo 借 TileIO / TilePipeline / TileOp 将同步契约提升为编译期结构，在不依赖闭源库下追平并在非对称形状反超 cuBLAS（108%）。
- 定义：Modular 开源于 `github.com/modular/modular` 的 Blackwell 矩阵乘法（GEMM）系列，通过 Structured Mojo Kernels 直接调用 PTX 硬件特性。
- 背景与归属：Modular 官方博客（Chris Lattner 与 Tim Davis 团队）；具推广 Mojo/MAX 替代 cuBLAS 的商业诉求，须按矩阵形状区分超车比例。

## 从 48% 到 108% cuBLAS 的六阶跃迁

![Blackwell B200 Structured Mojo Kernels (TileIO / TilePipeline / TileOp) 与 TMEM + 2xSM MMA 吞吐对比](assets/blackwell_mojo_gemm_architecture.svg)

相对 Hopper `sm_90`（`wgmma` 累加占通用寄存器 RMEM），Blackwell 新增每 SM 256 KB 专用张量内存 TMEM（128 行 × 512 列 × 32-bit）、单线程发射 `tcgen05` 与双 SM 协同 2xSM MMA：

1. Kernel 1（~48% cuBLAS）：打通 TMEM 分配与单线程 `tcgen05.mma` + `tcgen05.ld`，访存计算串行。
2. Kernel 2（~68%）：引入 TMA 异步搬运与 128B Swizzle 无冲突共享内存（SMEM 228 KB）。
3. Kernel 3（~82%）：Warp 特化拆分 Producer / MMA（单 Lane）/ Epilogue，配合 `mbarrier` 多级流水线。
4. Kernel 4（~96%）：绑定 2-CTA Cluster 启用 2xSM MMA 与 TMA Multicast（右矩阵 B 广播至两 SM）。
5. Kernel 5（~102%）：TMEM 512 列拆为双 256 列 Ping-Pong 缓冲，掩盖尾声写出延迟。
6. Kernel 6（108%，突破 1.8 PFLOPS）：启用硬件 Cluster Launch Control（CLC）动态窃取 Tile，消除尾波空转（Wave Quantization）。

- 带宽与容量复核（本工作台测算）：2xSM 协同计算 256×256 块时，A 加载 256k、B 经多播仅读一次 256k，合计 512k（对比两 SM 独立 768k，冗余带宽严格降 33.3%，B 流量降 50%）；FP32 累加占两 SM 各 128 KB，恰好留出另一半做双缓冲。
- 108% 区间边界（本工作台核查）：规则大方阵（如 8192）上 cuBLAS 已逼近 TDP（1000–1200W），差距收敛至 99%–103%；108% 领先主要来自 LLM 推理非对称形状或难以整除 148 SM / 74 Cluster 的分块。

## 算子开发栈四路横比

| 评估维度 | CUDA C++ (CUTLASS 3.x) | OpenAI Triton | NVIDIA cuBLAS | Structured Mojo Kernels |
| --- | --- | --- | --- | --- |
| TMEM 与 2xSM 控制 | 需手写复杂模板与 PTX | 编译器黑盒受限 | 内部闭源 | 原生 TileIO / TilePipeline / TileOp |
| Epilogue 融合 | 高但编译慢 | 高但极限受限 | 有限预设 | 高且编译快 |
| B200 吞吐（相对 cuBLAS） | 98%–102% | 80%–92% | 100%（~1.67 PFLOPS） | 100%–108%（>1.8 PFLOPS） |
| 代码维护量 | ~2,500+ 行模板 | ~200 行 Python | 闭源 | ~800 行开源 Mojo |

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。
> — 原文摘录，文字段落 1；证据 `digest-material-57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a-excerpt-1@1`

一手材料：

- Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA · Modular · [原站](https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1) · [主体档案：Modular](../entities/companies/Modular.md) / [主体档案：Abdul Dakkak](../entities/people/Abdul%20Dakkak.md) / [主体档案：Chris Lattner](../entities/people/Chris%20Lattner.md) · [本地原件](../../../raw/57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a)
  材料版本 `digest-material-57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a@2`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。 — 原文提取

归属与范围：Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。通过 TileIO（异步 TMA 数据搬运）、TilePipeline（多级软件流水线与 Cluster Launch Control）及 TileOp（Tensor Memory TMEM 与 2xSM MMA 双流式多处理器指令），在 FP8/…

[返回赛道总览](../赛道总览.md#digest-57ac0242d83bff68) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
