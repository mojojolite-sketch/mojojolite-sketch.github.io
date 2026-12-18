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

- 观点：Cadence 专家文章揭示，物理 AI 的真实瓶颈在机器内部实时网、端云筛选更新网与 AI 工厂训练网的协同互连——==孤立堆叠算力无法跨过亚毫秒确定性控制、TB 级边缘筛选与千卡无损同步三道门槛==。
- 定义：贯通传感器、机载计算、伺服执行器与云端训练集群的全生命周期数据移动与半导体互连 IP 架构。
- 背景与归属：Ray Davtyan 于 2026-10-22 刊发于 Semi IP Hub 与 Cadence 博客；利益披露：作者代表 Cadence Design Systems，文末直接推介自家连接与 3nm 小芯片 IP 组合。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · 数据移动赋能物理AI](assets/auto_pdf_a7a69652_p1.webp)
![原论文 p.6 · 阅读原文](assets/auto_pdf_a7a69652_p6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

当前物理 AI 讨论高度聚焦模型参数量与单卡 TOPS 算力，却普遍忽略了「数据如何在规定毫秒内无损穿过传感器、内存、芯片与执行器」。与纯云端大模型不同，自动驾驶、无人机与人形机器人必须在完全断网的本地完成感知—推理—执行闭环，同时依赖云端 AI 工厂完成仿真、重训与安全下发。若由不同团队分别拼凑各段接口供应商，验证口径、驱动模型与功能安全认证会在交界处集中爆发集成风险。

拆解全栈互连需先统一四类底层协议与安全口径：
- 机器内确定性总线（TSN / EtherCAT / CAN）：时间敏感网络（TSN）以太网通过全局时钟同步与预留时隙锁死最坏情况延迟；工业机器人常用的 EtherCAT 与车载 CAN 用于亚毫秒级同步 30–40 个伺服轴。
- 片上与芯片间高速互连（MIPI CSI-2 / SerDes / LPDDR / UCIe / PCIe / CXL）：MIPI CSI-2 与车规 SerDes 负责把摄像头/雷达/LiDAR 原始流拉入计算模块，UCIe（通用小芯片互连）与 PCIe/CXL 负责多裸片（chiplet）与内存池间低延迟共享。
- 线速功能安全认证（ISO 26262 ASIL / IEC 61508 SIL）：机器内部链路本身就是控制系统组件，禁止软件层重传，仅允许物理链路纳秒级硬件重试，并须以线速满足汽车 ASIL 或工业 SIL 安全等级。
- 云端无损扩展协议（UALink / Ultra Ethernet / ESUN）：针对千卡级 VLA 与世界模型训练的集合通信，UALink 面向机柜内纵向扩展（scale-up），超以太网（Ultra Ethernet）面向跨机柜横向扩展（scale-out），ESUN 则试图以以太网承载纵向扩展，依托链路级重试与信用流控消除队头阻塞。

## 三张网络物理约束与 Cadence IP 映射

| 网络层级 | 关键传输路径与物理约束 | 合规/协议标准与 Cadence IP 切入点 |
| --- | --- | --- |
| 网络一：机器内部实时网 | 传感器 → 计算/内存 → 30–40 轴伺服执行器；硬约束为最坏情况延迟、硬件级可靠交付与线速安全 | MIPI CSI-2、SerDes、LPDDR、UCIe、PCIe/CXL、TSN/EtherCAT/CAN；对应 Cadence 传感器/内存/控制器与 PHY IP、验证 IP 及 3nm 小芯片平台 |
| 网络二：端云筛选更新网 | 脱离实时控制环，仅回传高价值边缘案例并反向安全下发模型固件；受限于蜂窝带宽与机载功耗热预算 | 场站 Wi-Fi/USB4 批量卸载；签名校验、灰度推送与异常回滚须对齐车辆 UN R156 与 ISO 24089 流程 |
| 网络三：AI 工厂训练网 | 支撑端到端 VLA 与视频世界基础模型的千卡同步；瓶颈在重传、拥塞与包头开销吞噬有效带宽 | 1.6T 以太网、SerDes、3nm UALink 200G IP 与带信用流控的 ESUN 控制器 IP |

- 端云回传的分级筛查逻辑：单辆自动驾驶汽车原始流可达每小时 4–5 TB，千台车队日产出远超实时无线回传与人工标注上限 → 机载推理算力须在有限功耗内同步充当过滤器，仅筛选低置信度、人机接管分歧、安全触发与影子模式偏差样本留待场站卸载。
- 跨供应商拼接的隐性摩擦：当传感器接口、PCIe 控制器与以太网 MAC 分属三家 IP 厂商，各自对「硅验证（silicon-proven）」与安全机制的定义不一 → 在车规/机器人量产流片前极易引发跨边界验证返工，这也是 Cadence 主打端到端打包 IP 的商业叙事支点。

## 工程边界与可复现条件

- 商业推介立场与披露缺口：本工作台核查确认，全文由 Cadence 视角撰写，落脚点直指其 3nm UALink 200G、1.6T 以太网及物理 AI 小芯片 IP 组合；作者内部职衔与 Cadence 物理 AI IP 分部实际收入均未披露。
- 车规与机器人量级校验：文中以自动驾驶 4–5 TB/h 原始流说明端云压力，但当前具身机器人现场多相机数采吞吐通常在十余 GB/h 量级（约 16 GB/h），两类终端在端侧存储与卸载带宽需求上相差两个数量级；且云端纵向扩展赛道仍直面 NVIDIA NVLink 私有生态的强绑定竞争。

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
