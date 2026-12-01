# Abdul Dakkak

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Abdul Dakkak）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Dakkak%2C+Abdul) · 登记对象 `digest-publisher-993ab42cf5288f57c635c98d`

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术渊源与任职：AI 基础设施与 GPU 算子内核学者，现任 Modular Inc. 首席科学家（2026 年 7 月 Modular 被高通以 \$26 亿会计对价并购后并入高通软件体系）。此前在 UIUC 随 Wen-mei Hwu 教授课题组从事高性能计算、Benanza 微基准测试、XSP 跨栈剖析及张量核加速研究。
- 代表成果：主导 Structured Mojo GPU Kernels 与开源 MAX Kernels 标准库建设，在 NVIDIA Blackwell B200 上提出 TileIO、TilePipeline 与 TileOp 抽象，通过 TMEM 双缓冲与 2xSM MMA 实现非对称 GEMM 吞吐反超 cuBLAS，并推动跨异构加速器算子移植（[Modular 博客](https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1) · [GitHub MAX 仓库](https://github.com/modular/modular) · [arXiv 作者索引](https://arxiv.org/search/?searchtype=author&query=Dakkak%2C+Abdul)）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Modular](../companies/Modular.md) · 任职 / 隶属 · Chief Scientist（rule_verified/verified）
- → UIUC · 任职 / 隶属 · Former researcher（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA](../../blogs/Matrix%20Multiplication%20on%20Blackwell%20%26%20Structured%20Mojo%20GPU%20Kernels_%20Surpassing%20cuBLAS%20via%20TMA%2C%20TMEM%20and%202xSM%20MMA.md)

2026-08-12 · 来源：Modular · 状态：已整理

[单篇导读（blogs/）](../../blogs/Matrix%20Multiplication%20on%20Blackwell%20%26%20Structured%20Mojo%20GPU%20Kernels_%20Surpassing%20cuBLAS%20via%20TMA%2C%20TMEM%20and%202xSM%20MMA.md) · [微信原件](../../../../raw/57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a) · 固定版本 `digest-material-57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a@2`

> 【信源巡检核心摘要】 Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。

关联一手材料：

- Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA（Modular）· [原站](https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1) · [本地原件](../../../../raw/57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a) · 版本 `digest-material-57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a@2`
  > 【信源巡检核心摘要】 Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。 — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- [《Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA》](../../blogs/Matrix%20Multiplication%20on%20Blackwell%20%26%20Structured%20Mojo%20GPU%20Kernels_%20Surpassing%20cuBLAS%20via%20TMA%2C%20TMEM%20and%202xSM%20MMA.md)：Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。通过 TileIO（异步 TMA 数据搬运）、TilePipeline（多级软件流水线与 Cluster Launch Control）及 TileOp（Tensor Memory TMEM 与 2xSM MMA 双流式多处理器指令），在 FP8/…
