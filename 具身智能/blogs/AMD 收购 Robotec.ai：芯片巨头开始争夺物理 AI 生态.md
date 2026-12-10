---
title: "AMD 收购 Robotec.ai：芯片巨头开始争夺物理 AI 生态"
type: blog_digest
sector: "具身智能"
source: "AMD"
published_at: "2026-12-08"
raw_sha256: "c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba"
material_version: "digest-material-c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba@1"
origin_url: "https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/"
trigger_source: "PhysicsAI"
trigger_url: "https://mp.weixin.qq.com/s/EuZQ8keJsBg-chNbKBSxCQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
secondary_topics: ["工业落地与商业模式"]
topic_confidence: 0.5727
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "RoSi 物理仿真与硬件在环验证平台", "entity": "Robotec.ai", "mechanism": "基于开源核心引擎串联 O3DE、Gazebo、Genesis 与 Isaac Sim，实现部件级、整机级与车队级闭环回归测试，并支持真实控制器硬件在环（HIL）与软件在环（SIL）验证。", "metric_or_tradeoff": "支持传感器噪声与异常工况注入，但与 World Labs 生成式 3D 模型整合路线尚未公布。", "source_url": "https://www.robotec.ai/"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "SLINGSHOT 与 Robotec GPU Lidar (RGL)", "entity": "Robotec.ai", "mechanism": "将现场 LiDAR 扫描、视频、CAD 与传感器日志自动重建为 OpenUSD SimReady 3D 数字孪生，并利用 GPU 光线追踪传感器库生成带标注合成点云与感知训练数据。", "metric_or_tradeoff": "SLINGSHOT 将现场数字孪生交付周期压缩至 7 天，精度依赖现场原始扫描与传感日志质量。", "source_url": "https://www.robotec.ai/"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Kria AI 平台与 Ryzen AI Embedded X100", "entity": "AMD", "mechanism": "单平台集成最多 16 核 Zen 5 CPU、RDNA 3.5 iGPU、XDNA 2 NPU 与 Spartan UltraScale+ FPGA 基板，将实时电机控制与多模态推理分流至近端及异构单元。", "metric_or_tradeoff": "官方宣称对比 Jetson T5000 实时可靠性提升 3.4 倍且并发代理多 2.3 倍，尚缺独立第三方实测。", "source_url": "https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/"}]
---

<a id="digest-c3ecb094d1b2f31e"></a>
# AMD 收购 Robotec.ai：芯片巨头开始争夺物理 AI 生态

2026-12-08 · AMD · 有来源缺口

[本地原件归档](../../../raw/c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba) · 固定材料版本 `digest-material-c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba@1` · [一手原站](https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/) · [触发线索（PhysicsAI）](https://mp.weixin.qq.com/s/EuZQ8keJsBg-chNbKBSxCQ)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==AMD 收购 Robotec.ai（核心定义）==：2026 年 12 月 7 日，AMD 宣布收购总部位于波兰华沙的机器人仿真与数字孪生软件公司 Robotec.ai，旨在将数字孪生、物理高精度仿真及硬件在环（HIL）验证工具链直接耦合至 AMD 的 CPU、GPU、NPU 与 FPGA 异构算力组合，使机器人与自动驾驶开发团队在硬件定型前即可完成算力分区与功耗/时延权衡评估。
- 背景与归属：核心发布方为半导体厂商 AMD（自适应与嵌入式计算事业部 AECG 高级副总裁兼总经理 Salil Raje 主导业务阐述）及被收购方 Robotec.ai（联合创始人兼 CEO Michał Niezgoda）。场景与利益披露：本次收购是 AMD 推进 Physical AI 商业生态的关键落子，核心利益在于通过免费或低门槛的开源/商用仿真工具链锁定下游机器人开发流程，进而拉动 Ryzen AI Embedded、Kria AI SOM 与 Instinct GPU 出货；需注意相关软件生态兼容性与硬件性能对比高度依赖厂商自述与官方基准，独立第三方端到端实测尚未充分公开。
- 核心实证与边界：1）已披露工程实证包括 Robotec.ai 的三大商业平台（RoSi、AIKROS 最高 10,000 倍实时仿真加速与 15,000–35,000 EUR/年订阅定价、SLINGSHOT 7 天现场数字孪生交付），以及双方自 2025 年 10 月起的联合落地（AMD Kria SOM 数字孪生、AMD Silo AI 基于 Instinct/ROCm 的场景重建、联合 Liquid AI 在 Ryzen AI 迷你主机上运行仓储视觉语言模型移动操作臂演示）；2）三周前（2026 年 11 月 16 日）AMD 刚完成对李飞飞联合创立的 World Labs 的收购（全股票交易，估值约 82 亿美元）；3）实证边界在于 Robotec.ai 交易金额、团队并入形式以及其仿真平台与 World Labs 世界模型（Marble/Atlas）的整合时间表均未披露。

<!-- primary-visual-gallery:begin -->
![原站图表 · AIKROS interface](assets/auto_web_c3ecb094_fig1.webp)
![原站图表 · RoSi interface](assets/auto_web_c3ecb094_fig2.webp)
![原站图表 · Simulation interface showing an autonomous vehicle navigating a city street with real-ti…](assets/auto_web_c3ecb094_fig3.webp)
![原站图表 · Autonomous forklift navigating a warehouse aisle with real-time object detection and dep…](assets/auto_web_c3ecb094_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、标的技术底座：Robotec.ai 的三层仿真矩阵与开源标准卡位

Robotec.ai 成立于 2019 年，总部位于波兰华沙，员工规模约 50 至 60 人，核心客户覆盖仓储物流、矿业、农业、半导体制造（如 Analog Devices 产线数字孪生）及自动驾驶等领域。在技术定位上，Robotec.ai 将自身软件拆分为三款商业化核心产品及若干开源底层组件：

| 产品/组件 | 核心定位 | 关键技术机制与量化参数 | 商业模式/开放属性 |
| :--- | :--- | :--- | :--- |
| RoSi | 物理 AI 全栈物理仿真平台 | 覆盖部件级（RGB/RGBD/LiDAR 噪声与遮挡）、整机级（ROS 2/VLA/RL 闭环）与车队级验证；支持 SIL 与 HIL；可编排 Isaac Sim、Genesis 与 O3DE | 开源核心（Open-core）+ 企业按需定制报价 |
| AIKROS | 仓储物流 2D 运营数字孪生 | 导入 2D 平面图与路径，内置自然语言 AI Scenario Agent；最高 10,000 倍实时加速，单轮自动跑通 10,000+ 车队与布局组合 | Base 版 15,000 EUR（17,000 USD）/年（2 站点、5 席位）；Pro 版 35,000 EUR（40,000 USD）/年（5 站点、10 席位） |
| SLINGSHOT | 自动化数字孪生生成器 | 接收现场 LiDAR 扫描、视频、CAD 与机器人传感器日志，生成带物理材质的 OpenUSD SimReady 资产 | 承诺 7 天从数据交付到可用数字孪生上线 |
| RGL / RAI / ROS 2 接口 | 开源传感器与智能体工具链 | Robotec GPU Lidar（RGL）提供 GPU 光追点云仿真；RAI 为基于 ROS 2 的多模态智能体框架；牵头制定跨仿真器 ROS 2 标准接口 | 开源社区资产，已落地 Gazebo Jetty、Isaac Sim 5.0 与 O3DE 2505 |

==本工作台核查认为==，Robotec.ai 在工程上最稀缺的资产是「开源中立标准制定权」与「硬件在环（HIL）验证能力」：公司曾联合 NVIDIA、Intrinsic、Gazebo 及 Open 3D Engine（O3DE）社区主导建立 ROS 2 仿真标准接口，降低开发者在不同物理引擎间迁移测试管线的成本。这意味着 AMD 买下的是一套既能对接外部引擎、又能连接真实板卡的中间层枢纽（区别于单一封闭渲染器）。

### 二、算力重构逻辑：从「单颗芯片比拼」转向「异构分区前置验证」

物理 AI（Physical AI）系统不同于纯云端文本推理，单一通用处理器无法兼顾全部实时性与能效约束：机器人同时需要摄像头与 LiDAR 传感输入、确定性低延迟电机控制，以及高吞吐的多模态感知与规划。

- ==异构算力分区痛点==：AMD 自适应与嵌入式计算事业部负责人 Salil Raje 在公告中指出，部分处理必须在靠近传感器或电机的边缘节点完成，而跨模块决策需要汇集多路输入，任务在系统各单元间的切分方式直接决定机器人响应速度与功耗上限。
- ==仿真前置锁定硬件选型==：AMD 于 2026 年 7 月在 Advancing AI 大会推出 Ryzen AI Embedded X100 系列（最多 16 核 Zen 5 CPU、最高 40 CU RDNA 3.5 iGPU、约 50 TOPS XDNA 2 NPU、最高 128 GB 统一内存，TDP 45–120 W）及集成 Spartan UltraScale+ FPGA 基板的 Kria AI Robotics Developer Platform（原定 2026 年第四季度全面量产）。引入 Robotec.ai 的 HIL 测试后，客户可在开模与流片选型前，直接将真实控制代码与虚拟传感器流挂载至不同 AMD 芯片组合中对比延迟与负载，缩短从原型验证到硬件锁定的周期。

### 三、物理 AI 并购拼图：World Labs + Robotec.ai 与 NVIDIA 正面竞合

将时间轴拉长至 2026 年下半年，AMD 在三个月内完成了从云端模型、推理芯片到边缘仿真的连续并购：9 月 26 日签署协议并以全股票方式收购李飞飞联合创立的空间智能公司 World Labs（11 月 16 日正式交割，SEC 文件披露交易总对价约 82 亿美元、发行约 1,497.83 万股 AMD 普通股，李飞飞出任 AMD 执行副总裁兼首席科学家直接向苏姿丰汇报），11 月 17 日完成推理芯片公司 Taalas 收购，12 月 7 日再度拿下 Robotec.ai。

| 物理 AI 技术栈层级 | NVIDIA 现有闭环生态 | AMD 并购后的最新拼图 | 双方差异与潜在摩擦 |
| :--- | :--- | :--- | :--- |
| 3D 世界生成与空间基础模型 | Cosmos 世界模型（用于生成与增强训练数据） | World Labs（Marble 3D 世界生成模型与 Atlas 全能世界模型） | 2026 年早些时候 World Labs 曾使用 NVIDIA Isaac Sim 验证其生成模型；Marble 与 RoSi 尚未公布整合计划 |
| 物理仿真、合成数据与策略训练 | Omniverse / Isaac Sim 5.0 与 Isaac Lab 2.2 | Robotec.ai（RoSi、SLINGSHOT、AIKROS、RGL）+ OpenUSD / O3DE | AMD 主打开放跨引擎兼容，但 RoSi 本身仍需兼容 Isaac Sim 等第三方工具链 |
| 端侧机器人计算与实时控制 | Jetson Orin / Thor + CUDA / TensorRT / JetPack | Ryzen AI Embedded X100 + Kria AI SOM（CPU+GPU+NPU+FPGA）+ ROCm | AMD 宣称 X100 对比 Jetson T5000 实时可靠性提升 3.4 倍（厂商基准），同时提供平均保留 75% 代码的 CUDA-to-ROCm 迁移工具 |

### 四、本工作台核查：关键时间线与商业化落地待验证项

- ==World Labs 交易节点精确校准==（本工作台核查）：依据 AMD 向美国 SEC 提交的 Form 8-K/8-K-A 及 S-3ASR 文件，World Labs 并购协议签署于 2026 年 9 月 26 日、对外官宣于 9 月 28 日、正式完成交割于 11 月 16 日（距 12 月 7 日官宣收购 Robotec.ai 恰好三周）。
- ==「开放中立」与「硬件导流」的张力==（本工作台推断）：Robotec.ai 商业模式原本高度依赖跨平台兼容性（例如 RoSi 官网明确支持 NVIDIA Isaac Sim 后端，且 AIKROS 为标准 SaaS 订阅产品）。并入 AMD 自适应与嵌入式计算事业部后，AMD 虽重申坚持开放机器人与仿真生态，但如何在「保持多芯片/多仿真器兼容以留住开发者」与「将 HIL 基准优化和合成数据流水线优先倾斜至 Ryzen AI Embedded / Instinct」之间取得平衡，将决定此次收购的实际生态转化率。

### 核心观点

- ==观点==：（本工作台推断）芯片厂商在物理 AI 时代的竞争重心正从单纯的峰值算力延伸至「开发与验证工具链卡位」；AMD 通过 World Labs（82 亿美元补齐 3D 空间世界模型）与 Robotec.ai（补齐物理高精度数字孪生与 HIL 软硬件协同测试），首次在架构拼图上凑齐了对标 NVIDIA「Cosmos + Isaac Sim + Jetson」的全栈雏形，但两者在软件管线层面的实质打通方案与第三方端到端实测数据目前尚未公布。

---

## 原文摘录与一手信源存证

> 就在上个月，AMD刚完成了对李飞飞联合创立的空间智能公司 World Labs 的收购，交易估值约82亿美元。收购完成后，李飞飞加入 AMD，出任执行副总裁兼首席科学家，直接向苏姿丰汇报。
> — 原文摘录，文字段落 1；证据 `digest-material-c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba-excerpt-1@2`

> AMD 原本已经拥有 CPU、GPU、FPGA 和嵌入式计算产品。Robotec.ai 的加入，则进一步补充了机器人仿真、数字孪生和软硬件验证能力。
> — 原文摘录，文字段落 2；证据 `digest-material-c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba-excerpt-2@2`

一手材料：

- AMD Acquires Robotec.ai to Advance Physical AI and Robotics Simulation · AMD · [原站](https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/) · [主体档案：AMD](../entities/companies/AMD.md) / [主体档案：AMD Newsroom](../entities/companies/AMD%20Newsroom.md) · [本地原件](../../../raw/8d5a240c9f4276a7812eaf3c17068ff4d48269da37b75189126723bd49d9de73)
  材料版本 `digest-material-8d5a240c9f4276a7812eaf3c17068ff4d48269da37b75189126723bd49d9de73@1`；获取方式 `http_full_text`。
  > Please read through and acknowledge the Terms & Conditions before downloading. — 原文提取
  > Cookies to enable the user to bypass this screen when downloading AMD brand assets in the future. — 原文提取
- Robotec.ai — AI-powered Simulation and Digital Twin technologies (RoSi, AIKROS, SLINGSHOT) · Robotec.ai · [原站](https://www.robotec.ai/) · [主体档案：Robotec.ai](../entities/companies/Robotec.ai.md) · [本地原件](../../../raw/7dfd2b28abfee18960728c3ffb8acf280b5b698a13fe1245467852d72fa7b5af)
  材料版本 `digest-material-7dfd2b28abfee18960728c3ffb8acf280b5b698a13fe1245467852d72fa7b5af@1`；获取方式 `http_full_text`。
  > Robotec.ai is a deep-tech company, building high-fidelity digital twins, physical-based simulation, and synthetic data that power autonomous systems and Physical AI to validate and deploy at scale. — 原文提取
  > What is the ROI? Where is the bottleneck? Which strategy wins? What is the throughput? — 原文提取

归属与范围：已穿透核查 AMD Newsroom 官方收购公告（2026-12-07）、Robotec.ai 官网产品与定价文档（RoSi、AIKROS、SLINGSHOT）、AMD IR 及 SEC Form 8-K/A 与 S-3ASR 关于 World Labs 收购交割的披露（2026-11-16）、AMD Advancing AI 2026 发布的 Ryzen AI Embedded X100 与 Kria AI 平台资料，以及 The Robot Report 行业报道。交易金额与部分集成路线尚未公开，已写入 gaps。

来源缺口：

- `not_disclosed`：AMD 收购 Robotec.ai 的交易对价、支付方式（现金或股权）、交易条款及团队并入自适应与嵌入式计算事业部（AECG）后的具体组织架构均未披露。
- `not_disclosed`：AMD 尚未公布 Robotec.ai 仿真软件（RoSi、AIKROS、SLINGSHOT）与 World Labs 世界模型（Marble、Atlas）的技术整合路线图，也未明确 RoSi 是否将打包进 AMD Robotics Software Suite。
- `pending_verification`：AMD 于 2026 年 7 月披露的 Ryzen AI Embedded X100 对比 NVIDIA Jetson T5000 实时可靠性提升 3.4 倍及并发代理数提升 2.3 倍的数据属于厂商自测基准，缺乏独立第三方端到端物理机器人评测验证。

[返回赛道总览](../赛道总览.md#digest-c3ecb094d1b2f31e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
