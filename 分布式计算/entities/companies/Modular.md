# Modular

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：MAX 推理平台与 Mojo 系统编程语言官方发布主体 MAX 与 Mojo 开源代码与内核仓库入口
- 关联账号与官方入口：
  - github（modular (GitHub)）：[账号主页](https://github.com/modular) · 登记对象 `digest-publisher-12e68b9578e34a1501aed958` — MAX 与 Mojo 开源代码与内核仓库入口
  - official（Modular）：[机构／作者主页](https://www.modular.com/) · 登记对象 `digest-publisher-3ebb2f29af869bcb006daec0` — MAX 推理平台与 Mojo 系统编程语言官方发布主体

<!-- curated-profile:begin -->
## 背景与核心定位
- 基本信息：Modular Inc. 由 LLVM/Swift/MLIR 创始人 Chris Lattner 与前 Google TensorFlow/XLA/MLIR 产品负责人 Tim Davis 于 2022 年联合创立，总部位于美国加州帕洛阿尔托/洛斯阿托斯。
- 核心技术栈：开发面向异构计算的系统级编程语言 Mojo 及跨硬件推理引擎与编译器 MAX；其开源 MAX Kernels 在 NVIDIA Blackwell B200 上借助 TMEM 与 2xSM MMA 取得超越 cuBLAS 的实测吞吐。
- 并购整合：2026 年 7 月 29 日被高通（Qualcomm）完成收购（头条全股票对价约 \$39 亿，高通披露会计入账价 \$26 亿），Chris Lattner 出任高通高级 AI 软件与平台 EVP，支撑 AI250 近存推理芯片编译器栈。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Abdul Dakkak](../people/Abdul%20Dakkak.md) · 任职 / 隶属 · Chief Scientist（rule_verified/verified）
- ← [Chris Lattner](../people/Chris%20Lattner.md) · 创立并研发 Mojo Blackwell 超 cuBLAS 内核（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [高通 Dragonfly 与近存计算 HBC 核查：AI250 18 倍带宽口径与沙特 200 MW 落地边界](../../blogs/%E9%AB%98%E9%80%9A%E4%BA%89%E5%A4%BA%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%E6%8E%A8%E7%90%86%E8%AE%A2%E5%8D%95%EF%BC%8C%E8%BF%91%E5%AD%98%E8%AE%A1%E7%AE%97%E8%83%BD%E5%B8%AE%E5%AE%A2%E6%88%B7%E7%9C%81%E9%92%B1%E5%90%97%EF%BC%9F.md)

2026-11-08 · 来源：Qualcomm HBC 实硅公告 · FY26 10-K · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E9%AB%98%E9%80%9A%E4%BA%89%E5%A4%BA%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%E6%8E%A8%E7%90%86%E8%AE%A2%E5%8D%95%EF%BC%8C%E8%BF%91%E5%AD%98%E8%AE%A1%E7%AE%97%E8%83%BD%E5%B8%AE%E5%AE%A2%E6%88%B7%E7%9C%81%E9%92%B1%E5%90%97%EF%BC%9F.md) · [微信原件](../../../../raw/d773cd9467fb30671fcb6c5b71a5e1dc855aa919936c64582d2aab4c5b6e0eff) · 固定版本 `digest-material-d773cd9467fb30671fcb6c5b71a5e1dc855aa919936c64582d2aab4c5b6e0eff@1`

> 高通的AI200和AI250推理机柜都装56张加速卡，都配43 TB内存，整柜热设计功率也同为140 kW。差别最大的一栏是有效内存带宽。按高通公布的设计值，从AI200换到AI250，机柜内各卡合计的有效带宽约为上一代的18倍。同样多的卡和内存，为什么能多出这么多带宽？又有多少能变成客户愿意付钱的推理服务？

> 2026年11月2日，Jeff Burt在《The Next Platform》报道了高通首代高带宽计算（High Bandwidth Compute，HBC）硅片的进展。高通的做法是把一部分计算移到内存堆栈下方，让数据尽量在存放的地方算完，再把结果送回主芯片。公司已在实验室跑通这条路径，计划采用HBC的Dragonfly AI250预计于2027年上半年送样。

关联一手材料：

- Qualcomm HBC Demonstrates AI Inference Leadership with Validated Silicon (with Dragonfly AI200/AI250/AI300/C1000 Roadmap, July 2026 Architecture Whitepapers, Modular \$2.6B 10-K & The Next Platform Coverage)（Qualcomm Technologies, Inc. (Gerardo Giaretta, VP & GM of Data Center CPU and AI) & The Next Platform (Jeff Burt)）· [原站](https://www.qualcomm.com/news/onq/2026/11/qualcomm-hbc-demonstrates-ai-inference-leadership-with-validated-silicon) · [本地原件](../../../../raw/68760047e0807c877caff4c7dae9121890328082b24d1111cdd3a19ee61fc3c8) · 版本 `digest-material-68760047e0807c877caff4c7dae9121890328082b24d1111cdd3a19ee61fc3c8@1`
  > 2. Silicon Lineage: In-House vs. Acquired IP vs. — 原文提取

### [Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA](../../blogs/Matrix%20Multiplication%20on%20Blackwell%20%26%20Structured%20Mojo%20GPU%20Kernels_%20Surpassing%20cuBLAS%20via%20TMA%2C%20TMEM%20and%202xSM%20MMA.md)

2026-08-12 · 来源：Modular · 状态：已整理

[单篇导读（blogs/）](../../blogs/Matrix%20Multiplication%20on%20Blackwell%20%26%20Structured%20Mojo%20GPU%20Kernels_%20Surpassing%20cuBLAS%20via%20TMA%2C%20TMEM%20and%202xSM%20MMA.md) · [微信原件](../../../../raw/57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a) · 固定版本 `digest-material-57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a@2`

> 【信源巡检核心摘要】 Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。

关联一手材料：

- Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA（Modular）· [原站](https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1) · [本地原件](../../../../raw/57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a) · 版本 `digest-material-57ac0242d83bff68ca3735fae715f2b8c645bab64204ce32a7c52fb20d2a5b0a@2`
  > 【信源巡检核心摘要】 Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。 — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《高通 Dragonfly 与近存计算 HBC 核查：AI250 18 倍带宽…》

- 高通的芯片是自研的？有没有cross-verfification佐证HBC的18倍带宽，下游客户有谁？沙特的数据中心租给哪家模型厂？

关联文章：[《高通 Dragonfly 与近存计算 HBC 核查：AI250 18 倍带宽口径与沙特 200 MW 落地边界》](../../blogs/%E9%AB%98%E9%80%9A%E4%BA%89%E5%A4%BA%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%E6%8E%A8%E7%90%86%E8%AE%A2%E5%8D%95%EF%BC%8C%E8%BF%91%E5%AD%98%E8%AE%A1%E7%AE%97%E8%83%BD%E5%B8%AE%E5%AE%A2%E6%88%B7%E7%9C%81%E9%92%B1%E5%90%97%EF%BC%9F.md)

> 追查结论摘要：观点：高通依托台积电 3 nm 晶圆键合（W2W）将堆叠 LPDDR5X 直接贴装于计算基片推出近存计算 HBC，宣称 AI250 较 AI200 实现 18 倍有效带宽与超 HBM4 五倍每瓦带宽，但当前仅基于 2 层样片 ATE 机台外推 4 层建模，量产良率与端到端每百万 token 墙端成本仍待 2027H1 送样检验。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：高通标称的 AI250 单卡 133 TB/s（相对 AI200 的 18 倍）有效内存带宽与相对 HBM4 超过 5 倍的每瓦有效带宽，目前仅基于圣迭戈实验室自动测试设备（ATE）上 2 层堆叠 DRAM 验证样片在随机权重下的回路测试及面向 4 层堆叠目标工况的折算，尚无任何搭载完整 4 层 HBC 堆栈的 AI250 加速卡在真实生产大模型（如 Llama 3.1 70B/405B）及 MLPerf Inference 时延约束下的端到端吞吐、墙端实测功耗、晶圆间键合（W2W）量产良率与 Modular 编译器算子驻留率数据（AI250 预计 2027 年上半年才开始送样）。（关联：[《高通 Dragonfly 与近存计算 HBC 核查：AI250 18 倍带宽口径与沙特 200 MW 落地边界》](../../blogs/%E9%AB%98%E9%80%9A%E4%BA%89%E5%A4%BA%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%E6%8E%A8%E7%90%86%E8%AE%A2%E5%8D%95%EF%BC%8C%E8%BF%91%E5%AD%98%E8%AE%A1%E7%AE%97%E8%83%BD%E5%B8%AE%E5%AE%A2%E6%88%B7%E7%9C%81%E9%92%B1%E5%90%97%EF%BC%9F.md)）
- `not_disclosed`：高通重申的 2027 财年 50 亿美元数据中心业务营收目标为涵盖服务器 CPU（Dragonfly C1000 / Meta 合作）、超大规模云厂商定制加速器/高速互连（AWS 等）及推理加速卡的部门合表口径，未单独披露 AI200 / AI250 的在手具备法律约束力的订单金额；同时沙特 HUMAIN 宣布的 200 MW 部署目标未拆分 AI200 与 AI250 的各自容量占比、单柜采购价格及具体交付验收时间表。（关联：[《高通 Dragonfly 与近存计算 HBC 核查：AI250 18 倍带宽口径与沙特 200 MW 落地边界》](../../blogs/%E9%AB%98%E9%80%9A%E4%BA%89%E5%A4%BA%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%E6%8E%A8%E7%90%86%E8%AE%A2%E5%8D%95%EF%BC%8C%E8%BF%91%E5%AD%98%E8%AE%A1%E7%AE%97%E8%83%BD%E5%B8%AE%E5%AE%A2%E6%88%B7%E7%9C%81%E9%92%B1%E5%90%97%EF%BC%9F.md)）

- [《高通 Dragonfly 与近存计算 HBC 核查：AI250 18 倍带宽口径与沙特 200 MW 落地边界》](../../blogs/%E9%AB%98%E9%80%9A%E4%BA%89%E5%A4%BA%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%E6%8E%A8%E7%90%86%E8%AE%A2%E5%8D%95%EF%BC%8C%E8%BF%91%E5%AD%98%E8%AE%A1%E7%AE%97%E8%83%BD%E5%B8%AE%E5%AE%A2%E6%88%B7%E7%9C%81%E9%92%B1%E5%90%97%EF%BC%9F.md)：完成久谦中台《高通争夺数据中心推理订单，近存计算能帮客户省钱吗？》一手信源追溯与用户四大追问深度核查：（1）穿透高通数据中心芯片五层技术血统：Hexagon NPU 张量核与 HBC 近存架构为高通圣迭戈内部自研（顶部堆叠 LPDDR5X 晶圆由三星与 SK 海力士联合开发供应，3nm 逻辑底座与晶圆级键合由台积电代工），而 Oryon 服务器 CPU（C1000）、高速 SerDes/UCIe 互连、跨硬件 AI 编译器分别源自收购 Nuvia（2021.03，\$1.4B）、Alphawave Semi（2025.12.18，\$2.4B EV）与 Modular Inc.（2026.07.28，FY26 10-K 会计购买价 \$2.6B / 头条估值 \$3.9B）；（2）交叉核验 HBC 的“18 倍带宽”：查明目前无任何独立第三方实测佐证，且 2026 年 11 月 2 日高通实验室在 ATE 上验证的仅是 2 层 DRAM 堆叠样片（商业版 AI250 需 4 层），18 倍系基于随机权重测试向 4 层目标工况折算的“堆栈内有效带宽（133 TB/s vs AI200 7.39 TB/s）”，并结合高通 7 月 30 日白皮书指出其在小 Batch 固定权重 FFN 上不如纯片上 SRAM、跨卡仅靠 PCIe 6.0 + RoCE 的物理边界；（3）核清高通下游客户结构：AI200/AI250 具名客户为沙特 HUMAIN（200 MW），而支撑 FY2027 \$5B 营收目标的主力还包括 Meta（2026.06 签署 C1000 服务器 CPU 多代际协议）与 AWS（定制加速器/互连及 DL2q）；（4）全景起底沙特 HUMAIN（PIF 51% + 沙特阿美 49%）数据中心下游租户版图：xAI（注资 \$3B 绑定 500 MW 沙特集群跑 Grok）、Luma AI（领投 \$900M C 轮绑定 2 GW Project Halo 集群）、OpenAI（经达曼 Groq 集群零日托管 gpt-oss-120B/20B）、Meta Llama / Mistral / DeepSeek / Qwen（利用 \$0.02–\$0.03/kWh 电价打造全球 Token 出口工厂）、AWS（50 MW AI Zone）及 SDAIA（ALLaM）与沙特阿美内生负载。
- [《Matrix Multiplication on Blackwell & Structured Mojo GPU Kernels: Surpassing cuBLAS via TMA, TMEM and 2xSM MMA》](../../blogs/Matrix%20Multiplication%20on%20Blackwell%20%26%20Structured%20Mojo%20GPU%20Kernels_%20Surpassing%20cuBLAS%20via%20TMA%2C%20TMEM%20and%202xSM%20MMA.md)：Modular 官方工程博客深度拆解基于 Mojo 语言在 NVIDIA Blackwell B200 GPU 上编写超越 cuBLAS 的矩阵乘法内核与结构化算子框架，并开源 MAX 内核基准套件 https://github.com/modular/modular 。通过 TileIO（异步 TMA 数据搬运）、TilePipeline（多级软件流水线与 Cluster Launch Control）及 TileOp（Tensor Memory TMEM 与 2xSM MMA 双流式多处理器指令），在 FP8/…
