---
title: "Generalist AI 百万小时具身数据基建：UMI 同构硬件、流式存储与 GEN-1.5 相变"
type: blog_digest
sector: "具身智能"
source: "Modal Runtime 2026 · Generalist AI"
published_at: "2026-11-09"
raw_sha256: "9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808"
material_version: "digest-material-9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808@1"
origin_url: "https://generalistai.com/blog/gen-1.5"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/03BiDglxEH7b20-kC9N3tQ"
trigger_title: "Generalist：百万小时数据的infra"
user_comments: "找一下原播客"
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.9431
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Generalist Passive Injection-Molded UMI", "entity": "Generalist AI", "mechanism": "采用端侧极简(Edge-Zero)路线：注塑单自由度无源手持UMI夹爪搭配市售高分相机与20GB/条SD卡，砍掉LiDAR与边缘算力盒，仅在中心机房离线解算6-DoF位姿。", "metric_or_tradeoff": "已全球规模化采集逼近100万小时(100 PB原片)；但单自由度刚性纯视觉夹爪缺失多指协同与六维力/触觉反馈，难以攻克盲插装配。", "source_url": "https://mp.weixin.qq.com/s/03BiDglxEH7b20-kC9N3tQ"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Generalist 100 PB Data & Network Stack", "entity": "Generalist AI", "mechanism": "SD卡物理快递+300槽位Mega Uploader入湖，魔改Airflow 4突破万级并发锁死做亚帧同步与位姿解算；100 PB经AV1+GOP对齐10:1压至10 PB，DataLoader字节偏移直读内存并拉通俄亥俄至悉尼Direct Connect专线，微调接入Modal按需GPU。", "metric_or_tradeoff": "规避弱网Wi-Fi损坏及跨洲公网Egress税(10 PB单轮约50万-90万美元)，实现零本地落盘且避免单视频过采样。", "source_url": "https://mp.weixin.qq.com/s/03BiDglxEH7b20-kC9N3tQ"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "GEN-0 / GEN-1 / GEN-1.5", "entity": "Generalist AI", "mechanism": "在百万小时级UMI轨迹序列上持续预训练8个月，从GEN-0微调演化到GEN-1学会动作恢复，再到GEN-1.5解锁3-12秒视频/指令One-Shot上下文学习与小时级快速微调。", "metric_or_tradeoff": "微调需求从GEN-0约1000h(80%)降至GEN-1 100h(99%)及GEN-1.5约1h/One-Shot；但三代测试任务难度口径未对齐存在分母漂移风险。", "source_url": "https://mp.weixin.qq.com/s/03BiDglxEH7b20-kC9N3tQ"}]
---

<a id="digest-9c16ea2806ee64ff"></a>
# Generalist AI 百万小时具身数据基建：UMI 同构硬件、流式存储与 GEN-1.5 相变

2026-11-09 · Modal Runtime 2026 · Generalist AI · 有来源缺口

[本地原件归档](../../../raw/9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808) · 固定材料版本 `digest-material-9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808@1` · [一手原站](https://generalistai.com/blog/gen-1.5) · [触发线索（human five）](https://mp.weixin.qq.com/s/03BiDglxEH7b20-kC9N3tQ)

> [!IMPORTANT]
> 用户关注点（TG）：找一下原播客

## 观点

- 观点：Generalist AI 借注塑单自由度无源 UMI 夹爪消除人机末端重定向误差，并以 SD 卡物理邮寄、300 槽网关、Airflow 4 与 AV1 十倍零落盘流式管道支撑近百万小时预训练，将下游微调数据需求由 1,000 小时压至 1 小时以内，但跨代成功率跃升尚缺统一公开基准核验。
- 定义：面向通用物理操控基座模型（GEN-0 至 GEN-1.5）的端到端具身数据采集、跨洋流式训练与按需微调基础设施栈。
- 背景与归属：主讲人 Kathleen Brandes（Generalist AI MTS，前 Tesla Bot 与 Boston Dynamics 工程师）于 2026-10-01 Modal Runtime 2026 峰会演讲，结合联创 Pete Florence、Andrew Barry 博客及播客交叉核验；Modal 为其按需 GPU 供应方，演讲具生态协同与路演叙事立场。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_9c16ea28_fig1.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig2.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig3.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig4.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig5.webp)
<!-- primary-visual-gallery:end -->

## UMI 物理同构与 PB 级数据流式管道

1. 破解采集三难困境：仿真受限于柔性体与高摩擦 Sim-to-Real 鸿沟，遥操作受制于 1:1 人机配比与实验室场景单一，普通头戴单目视频存在 27-DoF 人手与机械夹爪的形态失配。Generalist 采用套在拇指食指上的注塑成型单自由度无源 UMI 夹爪配高分相机，使采数员与目标机器人共享同一物理末端，直接提取 6-DoF 位姿与夹爪开合轨迹，至 2026 年 10 月语料逼近 1,000,000 小时。
2. 物流入云、Airflow 4 与零落盘跨洋传输：单条高清录制约 20 GB，团队弃用易丢包的家用 Wi-Fi，改为 SD 卡物理邮寄至集中中心，由单台挂载 300+ 读卡器的 Linux 网关 Mega Uploader 并发入云。面对 10,000 并发任务触发开源 Apache Airflow 控制面瓶颈，团队重构内部调度引擎 Airflow 4 处理数万级多视角时间同步与 6-DoF 提取作业。原始 100 PB 视频经 AV1 编码与随机帧布局优化压缩 10 倍至约 10 PB，再由自研流式 DataLoader 按时间戳字节偏移零落盘直读 GPU 显存；CTO Andrew Barry 更亲手架设美国俄亥俄存储池直连澳大利亚悉尼训练集群的 Direct Connect 专线以绕开高昂公网出网费。

## GEN-0 至 GEN-1.5 缩放相变与按需微调

| 代际与时间 | 预训练规模与架构节点 | 下游微调数据需求 | 实测能力与迭代闭环 |
| :--- | :--- | :--- | :--- |
| GEN-0（2025-11） | 10B+ Harmonic Reasoning；270,000+ h；验证 7B 参数相变门槛（低于 7B 僵化） | 约 1,000 小时 | 约 80% 成功率 |
| GEN-1（2026-04） | 扩展多环境 UMI 与多本体机器人联合预训练 | 约 100 小时（降 10x） | 最高 99% 成功率、3 倍速、错误恢复 |
| GEN-1.5（2026-08/10） | 8 个月近 1,000,000 h 物理交互预训练 + Modal 按需 GPU | 复杂 <=1 h（1–10 步梯度）；简单 3–12 s 视频 0 步梯度 | 解锁 In-Context 物理学习，跑通当日采数微调部署 |

## 交叉核查与口径边界

- 本工作台核查：Generalist 尚未公布 GEN-0/1/1.5 跨代横向评测的统一任务清单、成功判定标准及失败分布，无法排除评测分母漂移；Airflow 4 控制面、Mega Uploader 硬件图纸及 AV1 按帧 GOP 索引实现均未开源。
- 本工作台推断：其护城河高度依赖无源单自由度同构夹爪与重工程数据管道，一旦向多指灵巧手与触觉力控延伸，低成本采集与流式压缩假设将面临重构。

---

## 原文摘录与一手信源存证

> Kathleen Brandes 是 Generalist AI 的 Member of Technical Staff，毕业于 MIT，曾在 Boston Dynamics、Optimus Ride 和 Tesla 从事机器人软件、运动规划与机器学习相关工作。在 Tesla 期间，她参与开发 Tesla Bot 的端到端机器人操作策略，以及 Autopilot 自动变道算法。
> — 原文摘录，文字段落 1；证据 `digest-material-9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808-excerpt-1@1`

> 我是 Generalist AI 的技术团队成员。Generalist AI 正在构建机器人基础模型，我们希望打造最具灵巧操作能力的机器人基础模型，使其能够覆盖从家庭到工业领域的真实世界应用。
> — 原文摘录，文字段落 2；证据 `digest-material-9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808-excerpt-2@1`

一手材料：

- The High-Stakes Infrastructure Problems That Are Defining Robotics (Kathleen Brandes @ Modal Runtime 2026) & Generalist AI GEN-0 / GEN-1 / GEN-1.5 Technical Dossier · Modal Runtime 2026 · Generalist AI / Generalist AI Official Blog & Automated Podcast · [原站](https://generalistai.com/blog/gen-1.5) · [主体档案：Generalist AI](../entities/companies/Generalist%20AI.md) / [主体档案：Kathleen Brandes](../entities/companies/Kathleen%20Brandes.md) / [主体档案：Modal](../entities/companies/Modal.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/drive/folders/1ZIgKmZ2N95-AOAlhhzs2GDQ2iZw3yT4S)
  材料版本 `digest-material-c5fce1d7c6bde31797fd9db3551c48213aababeb429efaac6f01a26de587d6f7@1`；获取方式 `primary_source_dossier_compilation`。
  > The WeChat article is a full Chinese translation of the technical conference talk given by Kathleen Brandes (Member of Technical Staff, Generalist AI) at Modal Runtime 2026 (San Francisco, October 1, 2026): "The High-Stakes Infrastructure Problems That Are Defining Robotics". — 原文提取
  > Deployed globally across diverse homes, warehouses, lighting conditions, and operators, Generalist AI has scaled its UMI corpus from 270,000+ hours (at GEN-0 launch in Nov 2025) to approaching 1,000,000 hours (~100 PB raw video, compressed 10:1 via AV1 to ~10 PB) by October 2026. — 原文提取

归属与范围：已定位微信文章《Generalist：百万小时数据的infra》的直接上游一手原片（Modal Runtime 2026 峰会演讲：Kathleen Brandes《The High-Stakes Infrastructure Problems That Are Defining Robotics》，2026-10-01）及三位联创（Pete Florence、Andrew J. Barry、Andy Zeng）配套的 4 期一手音频/视频播客与 GEN-0/1/1.5 官方技术博客；逐层保留五层数据基础设施工程细节并嵌入物理/系统量纲复核与可反驳条件。

来源缺口：

- `not_disclosed`：Generalist AI 未公开 GEN-0（1,000h 微调，80%）、GEN-1（100h，99%）与 GEN-1.5（\<1h / 3–12s One-Shot）三代模型对比所使用的具体评测任务清单、成功判定标准及失败模式分布，尚无法排除跨代评测任务难度变化导致的分母漂移。
- `not_disclosed`：内部扩展版 Airflow 4 的控制面改造细节、Mega Uploader 的 PCIe/USB 拓扑图纸及 AV1 按帧字节偏移 DataLoader 的 GOP 索引实现均未开源或发表技术白皮书。

[返回赛道总览](../赛道总览.md#digest-9c16ea2806ee64ff) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
