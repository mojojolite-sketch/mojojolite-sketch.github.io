---
title: "Data Movement Enabling Physical AI（数据移动赋能物理 AI）"
type: blog_digest
sector: "具身智能"
source: "Cadence Design Systems (Ray Davtyan) · Semi IP Hub"
published_at: "2026-10-28"
raw_sha256: "a7a696529d4ac8807ab806a81c72adf7d6d82be02af7dce97171507461de7170"
material_version: "digest-material-a7a696529d4ac8807ab806a81c72adf7d6d82be02af7dce97171507461de7170@1"
origin_url: "https://semiiphub.com/pulse/expert-perspectives/data-movement-enabling-physical-ai"
trigger_source: "AISilicon"
trigger_url: ""
trigger_title: "数据移动赋能物理AI"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.4626
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "物理 AI 三层数据移动互连架构", "entity": "Cadence Design Systems", "mechanism": "机内经 MIPI CSI-2、UCIe、PCIe/CXL 与 TSN/EtherCAT 实现亚毫秒伺服同步；机云端侧筛选后走 Wi-Fi/USB4 批传与签名 OTA；集群走 UALink 200G 与 Ultra Ethernet。", "metric_or_tradeoff": "智驾原始流达 4-5 TB/小时（对比具身双目 AV1 约 16 GB/小时），车规 ASIL IP 溢价高且受 NVLink 生态割裂制约", "source_url": "https://semiiphub.com/pulse/expert-perspectives/data-movement-enabling-physical-ai"}]
---

<a id="digest-a7a696529d4ac880"></a>
# Data Movement Enabling Physical AI（数据移动赋能物理 AI）

2026-10-28 · Cadence Design Systems (Ray Davtyan) · Semi IP Hub · 有来源缺口

[本地原件归档](../../../raw/a7a696529d4ac8807ab806a81c72adf7d6d82be02af7dce97171507461de7170) · 固定材料版本 `digest-material-a7a696529d4ac8807ab806a81c72adf7d6d82be02af7dce97171507461de7170@1` · [一手原站](https://semiiphub.com/pulse/expert-perspectives/data-movement-enabling-physical-ai)

## 观点

- 观点：物理 AI 的落地受制于机器内部、端云往返与数据中心内部三张网络的协同连接，单一算力堆叠无法跨过实时控制与闭环迭代门槛。
- 定义：贯通传感器、机载计算、执行器与 AI 工厂的全链路互连架构，分别承担硬实时控制、增量数据回传安全更新与大规模模型训练。
- 背景与归属：Ray Davtyan 刊于 Semi IP Hub 专家专栏；利益披露：作者关联 Cadence Design Systems，文末推介其连接与小芯片 IP 组合。

## 网络一：机器内部确定性控制与功能安全

- 全链路逐跳截止时间：从摄像头、雷达与激光雷达经 MIPI CSI-2、车规 SerDes 或区域控制器聚合的车载以太网进入计算模块，再经片上互连、LPDDR、小芯片 UCIe 互连以及 PCI Express（PCIe）、Compute Express Link（CXL）连通存储与加速器，最后通过车载时间敏感网络（TSN）以太网、机器人 EtherCAT 或控制器局域网（CAN）下发指令（人形平台借此以亚毫秒级精度同步 30 至 40 个伺服轴）。
- 三项控制铁律：机器内部接口属于控制系统组件，遵循最坏情况延迟（TSN 对齐统一时钟并为控制流量预留时隙）、硬件级可靠交付（仅允许链路内部纳秒级重试，禁止软件层重传）以及线速安全认证（满足车辆 ISO 26262 的 ASIL 等级或工业机器人 IEC 61508 的 SIL 等级）。

## 网络二：端云之间的数据筛选与安全固件更新

- 海量数据本地留存：单辆已部署自动驾驶汽车每天产生数 TB 传感器数据（部分运营商披露原始数据达每小时 4–5 TB），千台级车队日产出远超实时蜂窝回传与人工标注上限，原始数据须留存本地，仅压缩批处理样本在场站或充电站经 Wi-Fi 或 USB4 有线端口卸载。
- 边缘计算分级筛选：推理算力需同时承担低置信度、人机接管分歧、安全触发及影子模式偏差样本的筛查，在功耗、热设计与体积约束内决定上传内容。
- 反向模型更新合规：重新训练的模型经无线方式下发后直接改变物理行为，必须校验权威签名、传输完整性与硬件版本匹配，并支持灰度分阶段推送与异常回滚；车辆领域已受联合国第 156 号法规及 ISO 24089 工程流程约束，机器人车队面临同等运行风险。

## 网络三：AI 工厂内部同步与无损扩展

- 基础模型训练负载：物理 AI 正从单任务网络转向端到端视觉-语言-动作模型及生成物理合理解的视频世界基础模型，数千颗加速器通过 Pod 内纵向扩展与跨 Pod 横向扩展交换参数、激活值与梯度。
- 大规模互连诉求：训练集群需兼顾集合通信同步、削减重传与头部开销以提升有效带宽利用率，并依托纵向扩展的 UALink、横向扩展的超以太网（Ultra Ethernet）及纵向扩展以太网（ESUN）实现无队头阻塞的大规模无损传输。

## 全栈互连集成风险与 Cadence IP 布局

| 网络层级 | 关键接口与协议标准 | Cadence 对应连接与小芯片 IP 方案 |
| --- | --- | --- |
| 机器内部实时网 | MIPI CSI-2、LPDDR、PCIe/CXL、TSN 车载以太网、USB、UCIe | 传感器/内存/控制器及 PHY IP、验证 IP、物理 AI 小芯片平台（3nm 级多芯片生态） |
| AI 工厂训练网 | 1.6T 以太网、SerDes、ESUN、UALink 200G | 1.6T 高速以太网控制器 IP、链路级重试与信用流控 ESUN 控制器 IP、3nm UALink 200G IP |

- 跨团队集成摩擦与核查边界：多供应商拼接传感器接口、PCIe 控制器与以太网 MAC 易引发驱动模型、安全支持与验证口径不一致；本工作台核查：文中对 30–40 轴伺服同步及每小时 4–5 TB 原始数据量的引用用于说明系统边界，全篇架构建议以适配 Cadence 自家端到端半导体 IP 与小芯片生态选型为商业落脚点。

---

## 原文摘录与一手信源存证

> 大多数关于物理AI的讨论都集中在使机器人、车辆、无人机及其他自主机器能够在物理世界中感知、推理和行动的模型与计算上。这两者都很重要，但这些机器不仅仅是其内部的模型和计算。每台机器都依赖一个由传感器、计算和执行器组成的链条，这些部件通过一系列链路连接。数据必须按时且无错误地在该链条中传输，机器才能正确行动。
> — 原文摘录，PDF p.1；证据 `digest-material-a7a696529d4ac8807ab806a81c72adf7d6d82be02af7dce97171507461de7170-excerpt-1@1`

> 物理AI 必须在本地运行，无需依赖与数据中心的连接。但AI工厂对于仿真、训练、测试和重新训练仍然至关重要，之后更新的模型才会被部署回机器。
> — 原文摘录，PDF p.1；证据 `digest-material-a7a696529d4ac8807ab806a81c72adf7d6d82be02af7dce97171507461de7170-excerpt-2@1`

> 本文探讨了这一生命周期中涉及的三个网络。每个网络都有其自身的挑战，且只有其中一个在数据中心内部运行。
> — 原文摘录，PDF p.1；证据 `digest-material-a7a696529d4ac8807ab806a81c72adf7d6d82be02af7dce97171507461de7170-excerpt-3@1`

一手材料：

- Data Movement Enabling Physical AI · Ray Davtyan · [原站](https://semiiphub.com/pulse/expert-perspectives/data-movement-enabling-physical-ai) · [主体档案：Cadence Design Systems](../entities/companies/Cadence%20Design%20Systems.md) / [主体档案：Semi IP Hub](../entities/companies/Semi%20IP%20Hub.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1reyoGymxGADbAqGj4tntAvcTywWWhjgN/view?usp=drivesdk)
  材料版本 `digest-material-8388fc924ee0716b39c2baecc2712610635a0db22a7c2883ac4d85c5c768f4cd@5`；获取方式 `notebooklm_indexed_text`。
  > Most discussions around physical AI center on the models and compute that enable robots, vehicles, drones, and other autonomous machines to see, reason, and act in the physical world. — 原文提取
  > Physical AI must operate locally without depending on a connection to the data center. — 原文提取

归属与范围：已穿透核查 AISilicon（2026-10-28）全译文的真正上游源头：Ray Davtyan 于 2026-10-22 在 Cadence 官方 SoC & IP 博客（cadence.com，原始站点返回 403）与半导体 IP 门户 Semi IP Hub（semiiphub.com，完整保留 22,596 字符全文）同步发表的第一方专家文章，补齐原为空白的 Cadence Design Systems 与 Semi IP Hub 主体入口建档；逐项核对 MIPI CSI-2、SerDes、LPDDR、UCIe、PCIe/CXL、TSN/EtherCAT/CAN、ISO 26262 ASIL / IEC 61508 SIL、UN R156 / ISO 24089 及 UALink 200G (3nm) / Ultra Ethernet / ESUN 1.6T 互连架构，并对比机器人现场数据吞吐（约 16 GB/h）与自动驾驶 4–5 TB/h 原始流及控制回路 NVLink 生态竞争摩擦；Ray Davtyan 确切内部职衔及 Cadence 物理 AI IP 分部收入保留未披露缺口。

来源缺口：

- `unavailable`：Cadence 官网同源主站链接（cadence.com/en\_US/home/blogs/soc-ip/data-movement-enabling-physical-ai.html）与文末引用的两本白皮书（Designing Physical AI Systems Under Real-World Constraints、Building AI Factories With IP Solutions）对非交互式抓取返回 403 拦截，已通过 Semi IP Hub（semiiphub.com）留存同日 22,596 字符完全一致正文并通过检索核验。 [线索](https://www.cadence.com/en_US/home/blogs/soc-ip/data-movement-enabling-physical-ai.html)
- `not_disclosed`：本文未公开 Ray Davtyan 在 Cadence Design Systems 的具体行政职衔、Cadence 3nm UALink 200G 与 ESUN IP 的流片量产客户名单及授权收入占比，亦未给出机内片间延迟纳秒级实测基准表。 [线索](https://semiiphub.com/pulse/expert-perspectives/data-movement-enabling-physical-ai)

[返回赛道总览](../赛道总览.md#digest-a7a696529d4ac880) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
