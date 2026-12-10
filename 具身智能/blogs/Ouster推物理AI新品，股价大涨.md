---
title: "Ouster推物理AI新品，股价大涨"
type: blog_digest
sector: "具身智能"
source: "Ouster · Stereolabs 官方新闻稿"
published_at: "2026-10-28"
raw_sha256: "15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768"
material_version: "digest-material-15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768@1"
origin_url: "https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision"
trigger_source: "激光雷达老炮儿"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "本体、灵巧手与触觉硬件"
topic_confidence: 0.6183
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "ZED Box 2 & ZED Box 2 Max", "entity": "Stereolabs (Ouster)", "mechanism": "通过双四联 Fakra-Z 支持 8 路 GMSL2 相机与 DB9 SYNC+IO 硬件帧同步，分别搭载 Jetson Orin NX 与 AGX Thor 实现端侧多摄感知与本地 VLA 推理。", "metric_or_tradeoff": "标准款 1799-2149 美元(80W 被动散热)；Max 款 5999-7999 美元(250W 主动风冷，FP4 算力易高估 BF16 VLA 加速比)", "source_url": "https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "ZED Box 2 Physical AI Data Collection Kit", "entity": "Ouster / Stereolabs", "mechanism": "将 GMSL2 多摄、Ouster 数字激光雷达与 GNSS/IMU 在硬件触发层锁定统一时钟轴，以开箱即用同步套件服务人形遥操与多传感器物理 AI 数采。", "metric_or_tradeoff": "解决五家供应商集成调试痛点，但万台级量产本体厂仍倾向自研精简域控节省外盒溢价", "source_url": "https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision"}]
---

<a id="digest-15b4f21c3bcf6154"></a>
# Ouster推物理AI新品，股价大涨

2026-10-28 · Ouster · Stereolabs 官方新闻稿 · 有来源缺口

[本地原件归档](../../../raw/15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768) · 固定材料版本 `digest-material-15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768@1` · [一手原站](https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==ZED Box 2 系列是什么（核心定义）==：由 [Ouster, Inc.](https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision) 旗下全资子公司 [Stereolabs](https://www.stereolabs.com/store/products/zed-box-2) 推出的工业级嵌入式边缘 AI 计算平台（含 ZED Box 2 与 ZED Box 2 Max 两个子系列），通过定制 NVIDIA Jetson 载板（Orin NX / AGX Thor）、双 Quad Fakra-Z 八路 GMSL2 相机接口、硬件级 SYNC + IO 帧同步总线及预装 ZED SDK，将多目 3D 视觉采集、激光雷达融合与端侧模型推理整合为单机系统，用于消除 AMR、机械臂与人形机器人集成多供应商传感器和算力板卡时的时间失步与驱动碎片化缺口。
- 背景与归属：产品于 2026 年 10 月 27 日由法国巴黎 Stereolabs（Ouster, Inc., Nasdaq: OUST 全资子公司；工作台本体记录显示 Ouster 于 2026-02-04 以约 3,500 万美元现金加 180 万股完成对 Stereolabs SAS 的收购）发布，联合创始人兼 CTO Edwin Azzam 署名发言；定价与工程规格以 Stereolabs 官方商城产品页为准，底层计算模块（Jetson Orin NX / Jetson AGX Thor）由 NVIDIA 供应，整机原产地标注为法国（COO: FRANCE，HS 编码 8471.50.01）。
- 核心实证与边界：硬件与商业规格显示，ZED Box 2（Orin NX 8 GB / 16 GB，117 / 157 TOPS）起售价 US\$1,799（选配 16 GB 模组加价 US\$350 即 US\$2,149）并于 2026 年 10 月起发货，ZED Box 2 Max（AGX Thor T4000 64 GB / T5000 128 GB，1,200 / 2,070 FP4 TFLOPS）起售价分别为 US\$5,999 与 US\$7,999 并于 2026 年 11 月底起发货，全系支持 -20°C 至 +50°C 工业温宽与最多 8 路 GMSL2 同步输入。实证边界方面：① 一手新闻稿与商城页面属于产品发布与目录定价材料，未给出端侧运行 VLA 模型的实测帧率（Hz）、FP4 量化精度损失评估或高负载（如 250W 级满载）热稳态降频与噪音实测报告，且官方商城对比表在当前归档快照中截断于载板规格处，Max T4000 / T5000 整机实测重量尚未公开；② 公告未披露采购 NVIDIA Jetson 模块后的单机硬件毛利率、2026Q4 首批预售出货量及任何股价波动或营收指引；③ 一手文本内部存在局部规格口径差异（新闻稿参数表将 ZED Box 2 电源输入标为 10-32V 而商城页面统一标为 9-36 V DC，新闻稿正文泛称 QSFP 提供 4 路 10 GbE 而分机型规格表与商城页面明确 T4000 为 3x 10 GbE / 30 GbE、T5000 为 4x 10 GbE / 40 GbE）。

> 口径与利益披露：本导读依据 Ouster 投资者关系网站发布的商业新闻稿（受 1995 年《私人证券诉讼改革法案》、1933 年《证券法》第 27A 条及 1934 年《证券交易法》第 21E 条安全港条款约束，并援引截至 2025 年 12 月 31 日的 Form 10-K 年报与 Form 10-Q 季报风险提示）及 Stereolabs 官方商城实时页面，存在厂商产品推广、硬件套件捆绑（ZED 相机、Ouster 数字激光雷达与 Jetson 载板）及前瞻性陈述的商业激励偏差。

### 一、核心机制与关键数据

#### 1. 算力平台与存储分层：Orin NX 与 AGX Thor 双线覆盖

据 [Ouster 官方新闻稿](https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision) 与 [ZED Box 2 产品页](https://www.stereolabs.com/store/products/zed-box-2)、[ZED Box 2 Max - T4000 页面](https://www.stereolabs.com/store/products/zed-box-2-max-t4000) 及 [ZED Box 2 Max - T5000 页面](https://www.stereolabs.com/store/products/zed-box-2-max-t5000)，全系分为面向常规感知的被动散热款 ZED Box 2 与面向端侧 VLA（Vision-Language-Action）和生成式 AI 的 ZED Box 2 Max：

- ZED Box 2 8GB（SKU `ZBX-810110` / `ZBX-810120` / `ZBX-810130`）：搭载 NVIDIA Jetson Orin NX 8 GB（Super Mode 支持），标称 AI 算力 117 TOPS，配备 6 核 Arm Cortex-A78AE v8.2 64 位 CPU（2 GHz，2x Clusters：4x 256 KB L2 + 2 MB L3 + 4 MB LLC）、1,024 核 NVIDIA Ampere GPU（32 个 Tensor Cores，商城对比表显示 ZED Box 2 运行在 1173 MHz，前代对比栏为 918 MHz）、1x NVDLA v2 深度学习加速器（1230 MHz，对比栏为 614 MHz）及 8 GB 128-bit LPDDR5 内存（带宽 102.4 GB/s）。基础版（256 GB NVMe SSD）定价 US\$1,799。
- ZED Box 2 16GB（SKU `ZBX-820110` / `ZBX-820120` / `ZBX-820130`）：搭载 NVIDIA Jetson Orin NX 16 GB（Super Mode 支持），标称 AI 算力 157 TOPS（选配加价 US\$350，基础版合 US\$2,149），升级为 8 核 Arm Cortex-A78AE v8.2 64 位 CPU（2 GHz，2x Clusters：4x 256 KB L2 + 2 MB L3 + 4 MB LLC）、1,024 核 NVIDIA Ampere GPU（32 Tensor Cores @ 1173 MHz）、2x NVDLA v2（1230 MHz）及 16 GB 128-bit LPDDR5（102.4 GB/s）。
- ZED Box 2 Max T4000（SKU `ZBX-710110` 至 `ZBX-711131`）：搭载 NVIDIA Jetson AGX Thor T4000 模组与 64 GB 内存，标称 1,200 FP4 TFLOPS，基础版（256 GB SSD、无 PoE+、无 GNSS）定价 US\$5,999。
- ZED Box 2 Max T5000（SKU `ZBX-720110` 至 `ZBX-721131`）：搭载 NVIDIA Jetson AGX Thor T5000 模组与 128 GB 内存，标称 2,070 FP4 TFLOPS，基础版定价 US\$7,999。
- 存储与选配阶梯：全系标配 256 GB NVMe SSD，支持扩展至 1 TB（ZED Box 2 加价 US\$580，Max 系列加价 US\$600）或 2 TB（ZED Box 2 加价 US\$880，Max 系列加价 US\$960）；Max 系列额外提供 4x GbE PoE+（4x 25 W，加价 US\$300）与 GNSS Dual RTK（加价 US\$500，配 2 根 Multiband L1/L2/L5 GNSS 天线）。注意 Orin NX 标称的 117 / 157 TOPS 对应 INT8 算力口径，与 Thor 系列的 1,200 / 2,070 FP4 TFLOPS 精度不同，两者不可直接作同口径倍数换算。

#### 2. 8 路 GMSL2 硬件级时间同步与多传感器总线

针对移动机器人与具身采集在多视角场景下的遮挡与时钟漂移问题，ZED Box 2 系列在定制低轮廓载板（Custom Low-Profile Optimized NVIDIA Jetson Carrier Board）上集成以下物理接口机制：

- 8 路 GMSL2 相机接入：通过双 Quad Fakra-Z 连接器与随机附带的 2 根 1 分 4 GMSL2 Fakra M-F 线缆，原生接入最多 8 台 GMSL2 相机（或最多 6 台 ZED X One 4K 相机）。用户可混搭 ZED X Stereo Camera（US\$599 起）、ZED X Mini Stereo Camera（US\$549 起）与单目 ZED X One S（US\$380 起），在关键作业区配置双目深度而在辅助视角配置单目相机以实现 360° 无盲区感知。
- SYNC + IO 硬件帧同步：通过专用 DB9 SYNC + IO 接口提供硬件级时间对齐，支持内部同步信号发生与多设备间外部触发（external trigger），使相机图像、数字激光雷达点云、IMU 与 GNSS 处于同一硬件时钟域。
- 面向激光雷达与执行器的 I/O 扩展：ZED Box 2 提供 2x GbE Ethernet、2x USB 3.1 Type-A、2x HDMI、2x CAN（DB9）、1x 可配置数字 GPIO、1x USB Type-A 转 Micro-USB Type-B 1.2m 调试线与 2 根 2.4/5 GHz Wi-Fi 天线；ZED Box 2 Max 扩展至 1x QSFP+ 端口（T4000 为 30 GbE 即 3x 10 GbE，T5000 为 40 GbE 即 4x 10 GbE）用于激光雷达与 NVIDIA Holoscan 高带宽接入，并配备 4x CAN FD 总线、4x PWM 输出（直接驱动执行器）、4x USB 3.2 Type-A、1x USB 3.2 Type-C、2x HDMI、1x I2C、1x UART、2x 3.5 mm 音频输入/输出接口以及 2 个用于 4G/5G 模组的 SIM 卡槽（4G/5G 模组、SMA 接口与天线需自行开盖选配安装）。

#### 3. 工业加固散热、供电与统一软件栈

- 结构与热设计：ZED Box 2 机身尺寸 234.4 × 176.3 × 54.0 mm（9.23 × 6.94 × 2.13 in，宣传口径称 55 mm 高度），采用带集成散热片的全黑铝制外壳与无风扇被动散热设计（减少运动部件故障点，另提供 US\$20 选配外置风扇套件）；ZED Box 2 Max 尺寸为 261.5 × 206.5 × 84.8 mm（10.30 × 8.11 × 3.31 in）。全系支持 -20°C 至 +50°C 工作环境及瞬态脉冲、反接与 ESD 静电防护（Max 电源输入为 9-36V DC，ZED Box 2 新闻稿表列 10-32V 而商城页列 9-36 V DC）。
- 软硬件协同交付：全系预装 ZED SDK（支持神经网络深度估计、空间建图、追踪与目标检测）并跨受支持 JetPack 版本维持驱动维护，原生兼容 ROS 2 与 NVIDIA Isaac ROS；官网同时提供 `.STL` 与 `.STEP` 格式 CAD 模型、Datasheet、Drivers 与分场景整套视觉套件（AMR 与机器人工作单元、越野及重型工业机械、具身基础模型多传感器数据采集、人形机器人头部与躯干 360° 遥操作感知）。

### 横向对比

| 型号 | 核心计算模组 | 标称 AI 算力 | 内存与架构亮点 | 基础存储与选配价差 | 高速网络与关键 I/O | 机身尺寸 | 基础定价与发货 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ZED Box 2 8GB | Jetson Orin NX 8 GB (Super Mode) | 117 TOPS (INT8) | 8 GB LPDDR5 (102.4 GB/s)；6 核 Cortex-A78AE + 1,024 核 Ampere GPU + 1x NVDLA v2 | 256 GB NVMe SSD；1 TB (+US\$580) / 2 TB (+US\$880) | 8x GMSL2、2x GbE、2x CAN、2x USB 3.1、SYNC+IO、GPIO | 234.4 × 176.3 × 54.0 mm | US\$1,799 起（2026-10 起发货，1 周内发出） |
| ZED Box 2 16GB | Jetson Orin NX 16 GB (Super Mode) | 157 TOPS (INT8) | 16 GB LPDDR5 (102.4 GB/s)；8 核 Cortex-A78AE + 1,024 核 Ampere GPU + 2x NVDLA v2 | 256 GB NVMe SSD；1 TB (+US\$580) / 2 TB (+US\$880) | 同 8GB 版；支持 8 路立体/单目相机混搭与数字激光雷达 | 234.4 × 176.3 × 54.0 mm | US\$2,149 起（基础款 +US\$350，2026-10 起发货） |
| ZED Box 2 Max T4000 | Jetson AGX Thor T4000 | 1,200 FP4 TFLOPS | 64 GB 内存；面向端侧 VLA 模型与生成式 AI 推理 | 256 GB SSD；1 TB (+US\$600) / 2 TB (+US\$960)；PoE+ (+US\$300)；GNSS RTK (+US\$500) | 8x GMSL2、1x QSFP+ 30 GbE (3x 10 GbE)、2x GbE、4x CAN FD、4x PWM、USB-C | 261.5 × 206.5 × 84.8 mm | US\$5,999 起（2026-11 月底起发货） |
| ZED Box 2 Max T5000 | Jetson AGX Thor T5000 | 2,070 FP4 TFLOPS | 128 GB 内存；全系最高端侧大模型与多传感器融合规格 | 256 GB SSD；1 TB (+US\$600) / 2 TB (+US\$960)；PoE+ (+US\$300)；GNSS RTK (+US\$500) | 8x GMSL2、1x QSFP+ 40 GbE (4x 10 GbE)、2x GbE、4x CAN FD、4x PWM、USB-C | 261.5 × 206.5 × 84.8 mm | US\$7,999 起（2026-11 月底起发货） |

### 核心观点

- ==观点==：本工作台推断，Ouster 在收购 Stereolabs 后推出 ZED Box 2 系列的商业逻辑，是把原本分散在相机厂、激光雷达厂与第三方 Jetson 载板商之间的接入与同步成本收编进自有硬件体系，利用 Thor T4000 / T5000 端侧 VLA 算力阶梯把单台硬件入口价格从 US\$1,799–US\$2,149 拉升至 US\$5,999–US\$7,999，并藉 8 路 GMSL2 与 QSFP+ 40 GbE 同步总线捆绑自家 ZED X 相机及 Ouster 数字激光雷达出货；但由于核心计算模组、JetPack 驱动框架与 Isaac ROS 软件栈均高度依赖 NVIDIA 上游供应与生态演进，Ouster 能否借此沉淀可观的独立计算硬件毛利，还是主要扮演多传感器出货的配套载具，仍取决于 2026 年 11 月底 Max 机型交付后的真实起量规模、高功耗满载下的热稳态实测表现及客户对高单价集成方案的付费接受度。

---

## 原文摘录与一手信源存证

> Stereolabs 正式推出新一代工业级边缘 AI 计算产品 ——ZED Box 2 系列。该系列瞄准自主移动机器人（AMR ）、工业机器视觉与空间 AI 的规模化落地需求，主打高算力、多摄同步与工业级可靠性，为生产场景下的物理 AI 应用提供一体化的感知与端侧计算底座。消息公布后，Ouster股价随即大涨10%。
> — 原文摘录，PDF p.1；证据 `digest-material-15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768-excerpt-1@1`

> 本次发布的 ZED Box 2系列共分为标准款与 Max 款两条产品线，分别对应不同量级的物理 AI工作负载。
> — 原文摘录，PDF p.1；证据 `digest-material-15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768-excerpt-2@1`

> 其中标准款 ZED Box 2 搭载 NVIDIA Jetson Orin NX 芯片，最高提供 157 TOPS AI 算力，配备16GB 内存，采用 55 毫米高度的无风扇紧凑型外壳，可直接内嵌于 AMR 或工业工作站中，稳定运行神经深度估计、目标追踪、多摄像头融合等常规感知算法。
> — 原文摘录，PDF p.1；证据 `digest-material-15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768-excerpt-3@1`

一手材料：

- Stereolabs Launches ZED Box 2 Series for Physical AI and Vision in Production Robots | Tue, 10/27/2026 - 07:00 · Ouster / Stereolabs · [原站](https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision) · [主体档案：Ouster IR](../entities/companies/Ouster%20IR.md) / [主体档案：Stereolabs](../entities/companies/Stereolabs.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1XalFyNuXucYMcpVAcx9WEWycOQ8c9X7S/view?usp=drivesdk)
  材料版本 `digest-material-67f7db6bfbe9c8fbcad00699310b69ab94167539b579e2bc7e4232c51adb46b3@4`；获取方式 `notebooklm_indexed_text`。
  > The high-performance edge AI series brings up to 2070 TFLOPS of compute, innovative cooling, and native support for up to 8 synchronized GMSL2 cameras for 360° multi-view perception. — 原文提取
  > company and leader in 3D AI vision, today introduced the ZED Box 2 Series, a new generation of industrial edge AI computers engineered for autonomous mobile robots (AMRs), robot vision, and spatial AI systems requiring high-throughput multi-camera perception and edge processing. — 原文提取
- Stereolabs Store: ZED Box 2 / Max T4000 / Max T5000 Official Pricing & Hardware Specs · Stereolabs · [原站](https://www.stereolabs.com/store/products/zed-box-2) · [主体档案：Stereolabs](../entities/companies/Stereolabs.md) · [本地原件](../../../raw/6e798a891e9019d0286d9616e8d2e6db24744358138d2ca815d5639ef67f1e5f)
  材料版本 `digest-material-6e798a891e9019d0286d9616e8d2e6db24744358138d2ca815d5639ef67f1e5f@1`；获取方式 `http_full_text`。
  > === https://www.stereolabs.com/store/products/zed-box-2 === ZED Box 2 | Embedded PC | Stereolabs Skip to content Meet the New ZED Box 2 Series – Physical AI Power for Robotics. — 原文提取
  > === https://www.stereolabs.com/store/products/zed-box-2-max-t4000 === ZED Box 2 Max | Embedded PC for Physical AI | Stereolabs Skip to content Meet the New ZED Box 2 Series – Physical AI Power for Robotics. — 原文提取

归属与范围：已核对 Ouster / Stereolabs 于 2026-10-27 07:00 通过 Business Wire 发布的 15,926 字符英文官方新闻稿，并新抓回 Stereolabs 官方商城 ZED Box 2 / Max T4000 / Max T5000 实时规格与美元标价快照（\$1,799 / \$2,149 / \$5,999 / \$7,999，补充触发稿遗漏的 80W vs 250W 功耗与主动散热边界）；独立交叉核实 Ouster (Nasdaq: OUST，同步纠偏前序档案局部 NYSE 误标) 2026-02-04 收购 Stereolabs 对价（约 \$35M 现金 + 180 万股）、2026-10-27 股价收涨 +10.37%（\$32.79）及 2026-11-03 发布的 Q3 2026 业绩（营收 \$59.33M、+50% YoY、47% Non-GAAP 毛利率、\>27,000 台套出货），并揭示 157 TOPS（INT8）与 2,070 FP4 TFLOPS 跨精度算力口径差异；ZED Box 2 系列单线毛利率与首批客户批量订单量保留未披露缺口。

来源缺口：

- `not_disclosed`：Ouster 与 Stereolabs 均未披露 ZED Box 2 系列在 Jetson 模块采购后的单台硬件毛利率、2026Q4 首批预售出货量，以及 Max T4000/T5000 机型的整机实测重量（官方商城仍标注 Coming soon）。 [线索](https://www.stereolabs.com/store/products/zed-box-2)
- `not_disclosed`：官方新闻稿未给出 ZED Box 2 Max 在 1,200/2,070 FP4 TFLOPS 标称算力下运行具身 VLA 模型的真实端侧帧率（Hz）、FP4 量化精度损失评估及 250W 满载热稳态噪音与降频阈值实测报告。 [线索](https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision)

[返回赛道总览](../赛道总览.md#digest-15b4f21c3bcf6154) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
