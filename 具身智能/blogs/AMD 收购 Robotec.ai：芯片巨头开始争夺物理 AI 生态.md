---
title: "AMD 收购 Robotec.ai：补齐数字孪生与 HIL 工具链，联手 World Labs 成型物理 AI 全栈"
type: blog_digest
sector: "具身智能"
source: "AMD"
published_at: "2026-12-08"
raw_sha256: "c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba"
material_version: "digest-material-c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba@1"
origin_url: "https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/"
trigger_source: "PhysicsAI"
trigger_url: "https://mp.weixin.qq.com/s/EuZQ8keJsBg-chNbKBSxCQ"
trigger_title: "AMD 收购 Robotec.ai：芯片巨头开始争夺物理 AI 生态"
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
# AMD 收购 Robotec.ai：补齐数字孪生与 HIL 工具链，联手 World Labs 成型物理 AI 全栈

2026-12-08 · AMD · 有来源缺口

[本地原件归档](../../../raw/c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba) · 固定材料版本 `digest-material-c3ecb094d1b2f31e9684a1608205c350d2bccf657ecbdb3990403ec8ba9fe3ba@1` · [一手原站](https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/) · [触发线索（PhysicsAI）](https://mp.weixin.qq.com/s/EuZQ8keJsBg-chNbKBSxCQ)

## 观点

- 观点：AMD 收购 Robotec.ai 将芯片竞争从峰值算力延伸至开发验证工具链卡位，连同三周前 \$82 亿收购 World Labs，首次凑齐对标 NVIDIA「Cosmos + Isaac Sim + Jetson」的物理 AI 全栈雏形，但软件管线整合与第三方端到端实测仍待公布。
- 定义：AMD 于 2026-12-07 宣布收购波兰华沙机器人仿真与数字孪生公司 Robotec.ai（约 50–60 人），将其仿真与硬件在环（HIL）验证直连 AMD 异构算力。
- 背景与归属：AMD AECG 负责人 Salil Raje 与 Robotec.ai CEO Michał Niezgoda 发布；利益披露：AMD 借仿真工具链导流 Ryzen AI Embedded、Kria AI SOM 与 Instinct GPU，交易金额未披露。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_c3ecb094_fig1.webp)
<!-- primary-visual-gallery:end -->

## 标的产品矩阵与对标 NVIDIA 全栈拼图

- Robotec.ai 资产：含全栈仿真平台 RoSi（支持 SIL/HIL，可编排 Isaac Sim/Genesis/O3DE）、仓储 2D 数字孪生 AIKROS（最高 10,000 倍实时加速，年费 15,000–35,000 EUR）、7 天生成 OpenUSD 资产的 SLINGSHOT，以及开源 RGL/RAI 与主导制定的 ROS 2 跨仿真器标准接口；已与 Analog Devices 及 AMD/Liquid AI 联合演示落地。
- 硬件前置锁定与三连并购：配合 2026-07 发布的 Ryzen AI Embedded X100（16 核 Zen 5、50 TOPS NPU、128 GB 内存，自称实时可靠性超 Jetson T5000 3.4 倍，CUDA-to-ROCm 保留 75% 代码）与 Kria AI SOM，HIL 可在流片选型前锁定异构分区；叠加 11-16 交割的 World Labs（\$82 亿全股票、1,497.83 万股，李飞飞任 EVP 兼首席科学家，补 Marble/Atlas 世界模型）及 11-17 收购 Taalas，对标 NVIDIA 全栈。

## 交叉核查与口径边界

- 本工作台核查（时间线与披露缺口）：SEC 文件确认 World Labs 9-26 签约、11-16 交割；Robotec.ai 交易对价、团队并入方式及 Marble 与 RoSi 整合时间表均未披露，X100 3.4 倍优势属厂商基准。
- 本工作台推断（中立性张力）：RoSi 原本靠兼容 Isaac Sim 等开放生态获客，并入后如何在保持中立与向 AMD 硬件倾斜间平衡决定生态转化率。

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
