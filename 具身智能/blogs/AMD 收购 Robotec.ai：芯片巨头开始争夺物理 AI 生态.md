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
- 观点：==AMD 收购 Robotec.ai 补齐物理仿真层，直指英伟达全栈==；与 World Labs 及硬件端形成闭环。
- 定义：本文复盘 AMD 收购波兰机器人仿真与 Digital Twin（数字孪生，物理系统的实时虚拟映射）厂商 Robotec（Robotec.ai）的业务拼图与竞争口径。
- 背景与归属：据 AMD 2026 年 12 月 7 日官方公告与公开产品资料整理；交易对价未披露。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_c3ecb094_fig1.webp)
<!-- primary-visual-gallery:end -->

## 触发起因与主体业务锚定
2026 年 12 月 7 日，AMD 宣布收购总部位于波兰华沙的机器人仿真企业 Robotec.ai（约 50 至 60 名员工，联合创始人兼 CEO 为 Michał Niezgoda）。AMD 自适应与嵌入式计算事业部高级副总裁 Salil Raje 指出，仿真工具让客户在锁定设计前即可评估算力切分与硬件取舍。

此前 AMD 已于 2026 年 11 月 16 日完成以 82 亿美元全股票（1497.83 万股，9 月 26 日签约）收购李飞飞创立的 World Labs（主打 Marble 与 Atlas 世界模型，李飞飞出任执行副总裁兼首席科学家），并于 11 月 17 日完成收购 Taalas。硬件侧则以 2026 年 7 月发布的 Ryzen AI Embedded X100（16 核 Zen 5、50 TOPS NPU、128 GB 内存）与 Kria AI SOM 为底座，对标英伟达 Cosmos、Isaac Sim 与 Jetson 体系。

收购 World Labs 补齐生成式世界模型 → 并购 Robotec.ai 补齐工程级物理仿真 → 联动 Ryzen AI 与 Kria 硬件切入物理 AI 堆栈。

## 产品矩阵与客户验证拆解
Robotec.ai 的产品线覆盖物理仿真、物流推演、场景重建与具身智能体四层：
- RoSi（全物理仿真平台，用于物理 AI 的闭环测试）：支持软件在环（SiL）与 Hardware-in-the-Loop（硬件在环，把真实控制器接入虚拟环境跑闭环验证），可集成 Isaac Sim、Genesis 与 O3DE（Open 3D Engine，开源三维引擎）并做多传感器仿真。
- AIKROS 与 SLINGSHOT：AIKROS 面向仓储物流提供二维流程数字孪生，最高 10000 倍实时加速，可跑 10000 组假设推演，年费 1.5 万至 3.5 万欧元；SLINGSHOT 支持 7 天内将激光雷达、照片与视频转为 OpenUSD 三维动态数字孪生。
- 开源生态与 RAI（机器人智能体框架，将大视觉语言模型接入 ROS 2 与 MoveIt 执行任务）：配合开源 RGL 雷达库，已落地多项企业案例。

| 合作方 | 落地场景与技术栈 | 公开验证口径 |
| --- | --- | --- |
| AWS | O3DE 结合 ROS 2 的云原生机器人仿真 | 官方联合案例 |
| AMD 与 Liquid AI | 基于 Ryzen AI 与 RAI 的仓储移动操作臂硬件在环验证 | 边缘侧 VLM 实测 |
| AMD Kria KR260 | RoSi 驱动的嵌入式硬件在环开发套件 | 既有硬件合作 |
| Tier IV 与 Boliden | Autoware/AWSIM 自动驾驶与矿山数字孪生；Kiteshield 井下 UWB 混合现实安全 | 行业客户部署 |

从商业化链路看，SLINGSHOT 压缩建模周期 → RoSi 承担传感器与硬件在环验证 → 降低机器人客户从仿真迁移至真机的试错成本。

## 交叉核查与口径边界
- 交易与整合未披露项：本工作台核查发现，公告未披露收购金额、交易结构、交割时间表，以及 World Labs 的 Marble 世界模型与 RoSi 的产品整合路线图。
- 性能与中立性边界：Ryzen AI Embedded X100 较 Jetson T5000 提升 3.4 倍实时可靠度、CUDA 转 ROCm 保留 75% 代码均属厂商自测口径，缺乏第三方复现；本工作台推断，RoSi 此前保持跨引擎中立，并入 AMD 后其与 Isaac Sim 生态的兼容性及独立客户留存仍待观察。
- 抓取文本口径说明：原始网页抓取了 AMD 媒体库页眉条款，含 AMD Mark（AMD 商标标识）、Confidential Information（保密信息）、Licensed Images（授权素材图）及 Licensee（被授权方）等法务声明词，属门户固定版权页眉，不构成收购协议正文条款。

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
