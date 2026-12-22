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
- 观点：==B200 GPU上Mojo达cuBLAS 108%==。
- 定义：Modular MAX的TileIO内核。
- 背景与归属：Modular博客。

## 旧范式痛点与工程基线对照
NVIDIA用Memory TMEM（张量内存）、TMA（异步搬运）、MMA（矩阵乘Multiplication）与Launch Control（调度）；MAX以Mojo GPU Kernels（算子）封TileIO（分块）。
![Blackwell B200 Structured Mojo Kernels (TileIO / TilePipeline / TileOp) 与 TMEM + 2xSM MMA 吞吐对比](assets/blackwell_mojo_gemm_architecture.svg)
异步难控 → 双缓冲 → ==108% cuBLAS==。本工作台核查省33.3%，推断靠调度。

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
