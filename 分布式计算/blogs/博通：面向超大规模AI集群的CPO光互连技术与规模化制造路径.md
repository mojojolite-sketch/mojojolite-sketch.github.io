---
title: "博通：面向超大规模AI集群的CPO光互连技术与规模化制造路径"
type: blog_digest
sector: "分布式计算"
source: "ECOC 2026 Market Focus · Broadcom"
published_at: "2026-10-02"
raw_sha256: "5ab801e1894a82728944aef8a6289f3564bcb10c3c24eaaa5bc88e2e1d939be5"
material_version: "digest-material-5ab801e1894a82728944aef8a6289f3564bcb10c3c24eaaa5bc88e2e1d939be5@1"
origin_url: "https://www.ecocexhibition.com/wp-content/uploads/ECOC26-Market-Focus-R.Pancholy.pdf"
trigger_source: "光芯纪"
trigger_url: "https://mp.weixin.qq.com/s/FFOqhvGwDZdu96huXR87-A"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9763
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-5ab801e1894a8272"></a>
# 博通：面向超大规模AI集群的CPO光互连技术与规模化制造路径

2026-10-02 · ECOC 2026 Market Focus · Broadcom · 有来源缺口

[本地原件归档](../../../raw/5ab801e1894a82728944aef8a6289f3564bcb10c3c24eaaa5bc88e2e1d939be5) · 固定材料版本 `digest-material-5ab801e1894a82728944aef8a6289f3564bcb10c3c24eaaa5bc88e2e1d939be5@1` · [一手原站](https://www.ecocexhibition.com/wp-content/uploads/ECOC26-Market-Focus-R.Pancholy.pdf) · [触发线索（光芯纪）](https://mp.weixin.qq.com/s/FFOqhvGwDZdu96huXR87-A)

## 观点
- 观点：超大规模 AI 集群光互连走向双轨分工，==Scale-out 由 CPO 接管以换取 10 倍可靠性与 70% 降耗==，Scale-up 由宽并行 D2D 的 OCI-MSA 打破铜互连距离上限。
- 定义：Broadcom 于 ECOC 2026 披露四代 CPO 路线图、TH6-Davisson（102.4 Tbps）指标、三大规模化制造瓶颈及 OCI-MSA 架构。
- 背景与归属：Rajiv Pancholy（Broadcom 光学系统事业部总监），ECOC 2026 演讲，立场属交换芯片与硅光原厂。

<!-- primary-visual-gallery:begin -->
![原论文 p.11 · Broadcom Proprietary and Confidential. Copyright © 2026 Broadcom. All Ri](assets/auto_pdf_5ab801e1_p11.webp)
![原论文 p.12 · Broadcom Proprietary and Confidential. Copyright © 2026 Broadcom. All Ri](assets/auto_pdf_5ab801e1_p12.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
- 场景分化：Scale-up 面向机架内加速器高速互连，约束为极高 I/O 密度下的低时延与低功耗；Scale-out 通过 Leaf-Spine 实现跨机架互连，随交换芯片端口数（Radix）提升更关注成本、功耗与传输距离。
- 全栈布局：Broadcom 覆盖 XPU、Switch、DSP 与 Optics；光源按距离分为 VCSEL（多模短距）、EML（单模长距）与 CWL（连续波激光器，供硅光与 CPO 使用）。

| 架构 | 物理位置与电接口 | 主要收益与约束 |
| --- | --- | --- |
| 可插拔光模块（DSP/LRO/LPO） | 设备前面板，经 SerDes 与长 PCB 走线 | 部署灵活、易维护，电互连插损与功耗受限 |
| 近封装/板载光学（NPO/OBO） | 移至主板内部，缩短部分电互连 | 改善前面板密度与散热，保留封装与 PCB 损耗 |
| 光电共封装（CPO） | 与交换 ASIC 同基板，封装内短距 SerDes | ==相对可插拔提升 10 倍可靠性==，瞄准 AI Scale-out |
| 光学计算互连（OCI） | 计算芯片与光引擎采用宽并行 D2D | 降低超高速串行 SerDes 依赖，目标可靠性追平铜互连 |

| CPO 代际 | 平台 / 年份 | 交换容量 | 单通道速率 |
| --- | --- | --- | --- |
| 第一代 Humboldt | Tomahawk 4 / 2022 | 25.6 Tbps | 100 Gbps |
| 第二代 Bailly | Tomahawk 5 / 2024 | 51.2 Tbps | 100 Gbps |
| 第三代 Davisson | Tomahawk 6 / 2026 | 102.4 Tbps | 200 Gbps |
| 第四代 CPO | 开发中 / 2028 | 未披露 | 未披露 |

## 规模化制造瓶颈与 OCI-MSA 技术路线
- 实测与 MTBF 收益：Tomahawk 6 Davisson 累计超 100 万设备小时无链路抖动（Link Flap） → 实现 ==70% 光互连功耗降低与 10 倍可靠性提升==。分布式训练中单条光链路抖动会导致任务暂停并回退至上一个 Checkpoint（检查点） → 提高光链路 MTBF 后 Broadcom 报告 ==90% 训练效率改善==（边界：未披露基线集群规模与故障率参数）。
- 高密度先进封装：第三代 Davisson 展示 COUPE 工艺实现 EIC（电子集成芯片）与 PIC（光子集成芯片）互连，需在 400G 直接驱动演进中控制寄生电容、电感与信号完整性。
- 高密度光纤与自动化：单封装接入超 1,000 根光纤，采用可拆卸光纤连接器（Detachable fiber connector）解耦光纤装配与高温回流焊；配合自动上下料点胶机与后端支撑框贴装产线，与系统伙伴协同保障良率。
- OCI-MSA 跨机架标准：2026 年 3 月由 Broadcom、AMD、Meta、Microsoft、OpenAI 与 NVIDIA 联合成立，推动 Scale-up 从单机架延伸至多机架乃至多排机架。
- 调制路径选择：200G 单通道电/光均可采用 PAM4 线性传输；400G 电接口面临 PAM4/PAM6/PAM8 分化而光接口维持 PAM4，800G 线性直驱难以维持 → OCI 转向 ==宽并行 D2D + NRZ + WDM + 单纤双向 Bi-Di（4 波长发、4 波长收）==，规划 Gen1 200G、Gen2 400G、Gen3 800G 三代演进。

---

## 原文摘录与一手信源存证

> 随着AI算力集群向百万卡规模及超大规模超节点演进，传统可插拔光模块在功耗、带宽密度及系统可靠性方面面临越来越大的挑战。光电共封装（CPO）正逐步进入规模化制造阶段，而面向计算芯片的光学计算互连（OCI）也开始成为下一代Scale-up网络的重要技术方向。
> — 原文摘录，文字段落 1；证据 `digest-material-5ab801e1894a82728944aef8a6289f3564bcb10c3c24eaaa5bc88e2e1d939be5-excerpt-1@1`

> Scale-up主要面向计算加速器之间的高速互连，当前以机架内部连接为主，其核心挑战是在极高I/O密度下实现低通信时延及低功耗。
> — 原文摘录，文字段落 2；证据 `digest-material-5ab801e1894a82728944aef8a6289f3564bcb10c3c24eaaa5bc88e2e1d939be5-excerpt-2@1`

一手材料：

- Scaling Optical Interconnects for AI: Manufacturing Pathways to Massive CPO-Enabled Clusters (ECOC 2026 Special Symposium / Market Focus) · Broadcom (ECOC 2026) · [原站](https://www.ecocexhibition.com/wp-content/uploads/ECOC26-Market-Focus-R.Pancholy.pdf) · [主体档案：Broadcom](../entities/companies/Broadcom.md) / [主体档案：ECOC Exhibition](../entities/companies/ECOC%20Exhibition.md) · [本地原件](../../../raw/a543a3b46f5719a665818e4b2fadb336158cad2cc547e7742645e207cd135cbe)
  材料版本 `digest-material-a543a3b46f5719a665818e4b2fadb336158cad2cc547e7742645e207cd135cbe@1`；获取方式 `notebooklm_indexed_text`。
  > 1 Broadcom Proprietary and Confidential. Copyright © 2026 Broadcom. All Rights Reserved. The term “Broadcom” refers to Broadcom Inc. and/or its subsidiaries. Broadcom Proprietary and Confidential. — PDF p.1
  > 2 Broadcom Proprietary and Confidential. Copyright © 2026 Broadcom. All Rights Reserved. The term “Broadcom” refers to Broadcom Inc. and/or its subsidiaries. — PDF p.2

归属与范围：已穿透并下载归档 ECOC Exhibition 官网公开的 Broadcom 原版 14 页演讲 PDF（ECOC26-Market-Focus-R.Pancholy.pdf），并逐页核验第 5、6、9、11、12 页图示数据与 OCI-MSA 六家创始成员徽标。

来源缺口：

- `not_disclosed`：ECOC 2026 演讲 PDF 未披露第四代 CPO（2028 年）的具体交换容量、单通道速率与封装规格，也未公开 TH6-Davisson 的单端口绝对功耗（W）、90% 训练效率改善的基线集群规模假设及系统级 BOM 成本对比。

[返回赛道总览](../赛道总览.md#digest-5ab801e1894a8272) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
