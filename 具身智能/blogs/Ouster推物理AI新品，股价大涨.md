---
title: "Ouster 子公司 Stereolabs 发布 ZED Box 2 系列：Orin NX 与 AGX Thor 双线捆绑物理 AI 感知算力"
type: blog_digest
sector: "具身智能"
source: "Ouster · Stereolabs 官方新闻稿"
published_at: "2026-10-28"
raw_sha256: "15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768"
material_version: "digest-material-15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768@1"
origin_url: "https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision"
trigger_source: "激光雷达老炮儿"
trigger_url: ""
trigger_title: "Ouster推物理AI新品，股价大涨"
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
# Ouster 子公司 Stereolabs 发布 ZED Box 2 系列：Orin NX 与 AGX Thor 双线捆绑物理 AI 感知算力

2026-10-28 · Ouster · Stereolabs 官方新闻稿 · 有来源缺口

[本地原件归档](../../../raw/15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768) · 固定材料版本 `digest-material-15b4f21c3bcf6154f8876a794e76b276bb85898d6de89e25b83d15c1a773d768@1` · [一手原站](https://ouster.gcs-web.com/news-releases/news-release-details/stereolabs-launches-zed-box-2-series-physical-ai-and-vision)

## 观点

- 观点：Ouster 全资子公司 Stereolabs 发布 ZED Box 2 与 ZED Box 2 Max 加固型边缘平台，以定制 NVIDIA Jetson 载板（Orin NX / AGX Thor）、8 路 GMSL2 硬件同步与预装 ZED SDK 拉开 US\$1,799 至 US\$7,999 价格梯队，借端侧 VLA 算力入口捆绑自家相机与数字激光雷达出货。
- 定义：ZED Box 2 系列是面向 AMR、机械臂与人形机器人的嵌入式边缘 AI 主机，单机整合多目 3D 视觉、激光雷达融合与端侧模型推理。
- 背景与归属：2026-10-27 由巴黎 Stereolabs（Ouster, Nasdaq: OUST 于 2026-02-04 收购）发布，CTO Edwin Azzam 发言，整机原产地法国（COO: FRANCE）；源自 Ouster IR 与官方商城。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · 原生支持8路GMSL2摄像头，硬件同步实现全向感知](assets/auto_pdf_15b4f21c_p2.webp)
![原论文 p.3 · ZED Box 2 系列采用紧凑型创新散热黑色铝合金外壳，可在 - 20℃至 + 50℃的严苛环境中稳定](assets/auto_pdf_15b4f21c_p3.webp)
![原论文 p.4 · 修改于2026年10月28日](assets/auto_pdf_15b4f21c_p4.webp)
<!-- primary-visual-gallery:end -->

## 双线四档 SKU 算力阶梯与精度口径隔离

Stereolabs 用两代 Jetson 模组切出「常规多目感知」与「端侧 VLA 高算力」两条产品线，全系支持 NVMe SSD 扩容至 1 TB（加价 US\$580/\$600）或 2 TB（加价 US\$880/\$960），Max 系列另可选配 4x GbE PoE+（+US\$300）与 GNSS Dual RTK（+US\$500）。

| 型号与发货窗口 | 核心模组与内存 | 标称算力（不同精度口径） | 机身尺寸与散热 | 起售价（含 256 GB SSD） |
| :--- | :--- | :--- | :--- | :--- |
| ZED Box 2 8 GB（2026-10） | Jetson Orin NX（6 核 Cortex-A78AE + 1,024 核 Ampere + 1x NVDLA v2） | 117 INT8 TOPS（Super Mode） | 234.4×176.3×54.0 mm，无风扇被动散热（选配 US\$20 外置风扇） | US\$1,799 |
| ZED Box 2 16 GB（2026-10） | Jetson Orin NX（8 核 CPU + 2x NVDLA v2） | 157 INT8 TOPS（Super Mode） | 同上 | US\$2,149（+US\$350） |
| ZED Box 2 Max T4000（2026-11 月底） | Jetson AGX Thor T4000 + 64 GB 内存 | 1,200 FP4 TFLOPS | 261.5×206.5×84.8 mm（实测重量暂缺） | US\$5,999 |
| ZED Box 2 Max T5000（2026-11 月底） | Jetson AGX Thor T5000 + 128 GB 内存 | 2,070 FP4 TFLOPS | 同上 | US\$7,999 |

选型时必须注意精度口径隔离：Orin NX 标称的是 INT8 TOPS，AGX Thor 标称的是稀疏/低比特 FP4 TFLOPS，两者不可直接作同口径倍数换算；在实际部署 VLA 时，FP4 量化带来的空间坐标精度损失与满载热稳态降频才是决定有效吞吐的关键。

## 8 路 GMSL2 硬件时钟域与工业执行器 I/O 栈

相比通用工控机，ZED Box 2 系列的差异化落点在于把多传感器时间对齐与线束收敛做成载板原生能力：
- 360° 多目混搭接入：定制载板配备双 Quad Fakra-Z 连接器及 1 分 4 线缆，单机原生接入最多 8 台 GMSL2 相机（或 6 台 4K ZED X One），客户可在主作业区混搭 ZED X 双目（US\$599 起）/ ZED X Mini（US\$549 起），外围辅以单目 ZED X One S（US\$380 起），精准压低整机视觉 BOM。
- 统一硬件时钟域：专用 DB9 SYNC + IO 接口提供内部时钟发生与外部触发，将多路相机、Ouster 数字激光雷达、IMU 与 GNSS 锁在同一硬件时钟域，消除跨供应商拼装常见的时间漂移。
- 高速总线与控制接口：标准版提供双 GbE、双 CAN 与 GPIO；Max 系列升级至 1x QSFP+（T4000 为 30 GbE 即 3x 10 GbE，T5000 为 40 GbE 即 4x 10 GbE）以承接高密度激光雷达点云与 NVIDIA Holoscan 数据流，同步配备 4x CAN FD、4x PWM 执行器输出及双 SIM 卡槽（4G/5G 模组需自购安装）。
- 环境加固与软件维护：全系支持 -20°C 至 +50°C 工业温宽与瞬态脉冲、反接及 ESD 防护，预装 ZED SDK 并跨 JetPack 版本维护驱动，原生兼容 ROS 2 与 NVIDIA Isaac ROS。

## 交叉核查与口径边界

- 实测与财务信息缺口：本工作台核查确认，新闻稿与商城页均属目录推广材料，未披露端侧 VLA 实测推理帧率、FP4 量化精度损失、250W 满载热稳态降频与噪音数据，也未披露整机硬件毛利率、Q4 预售量或营收指引。
- 内部规格微小冲突：新闻稿参数表将 ZED Box 2 供电标为 10–32V，而商城页统一标为 9–36V DC；新闻稿正文泛称 QSFP 为 4 路 10 GbE，分机型表则明确 T4000 为 3x 10 GbE、T5000 为 4x 10 GbE。
- 商业定位判断：本工作台推断，算力模组与 Isaac ROS 软件栈高度绑定 NVIDIA 上游，Ouster 能否在边缘主机环节沉淀独立硬件毛利，还是主要充当自家相机与激光雷达的捆绑载具，须看 2026-11 月底 Max 机型交付后的满载散热实测与大客户订单放量。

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
