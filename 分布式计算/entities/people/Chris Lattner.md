# Chris Lattner

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Chris Lattner）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Lattner%2C+Chris) · 登记对象 `digest-publisher-6f4d705fb5b2caf7d6edf705`

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与职业履历：Chris Lattner 为 AI 基础设施公司 Modular 联合创始人兼 CEO；早年先后在伊利诺伊大学发起 LLVM 编译器项目、在苹果公司创建 Clang 与 Swift 编程语言、并在 Google 主导发起 MLIR 多级中间表示编译器架构，亦曾任职于 Tesla Autopilot 与 SiFive。
- 创业定位：2022 年 1 月与 Tim Davis 在加州联合创立 Modular，研发兼顾 Python 易用性与底层硬件性能的系统级语言 Mojo 及异构推理引擎 MAX。
- 近期技术进展：2026 年带领团队开源 MAX 内核套件，并在 NVIDIA Blackwell B200 GPU 上利用 TMA、TMEM 与 2xSM MMA 指令实现超越 cuBLAS 的 Mojo 矩阵乘法内核。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Modular](../companies/Modular.md) · 创立并研发 Mojo Blackwell 超 cuBLAS 内核（human_certified/verified）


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
