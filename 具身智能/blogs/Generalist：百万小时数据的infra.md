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

- 观点：Generalist AI 凭注塑单自由度无源 UMI 夹爪消除人机末端重定向误差，并以 SD 卡物理邮寄、Airflow 4 与 AV1 十倍零落盘流式管道支撑近百万小时预训练，==将复杂任务微调数据从 1,000 小时压至 1 小时以内，但跨代成功率跃升尚缺统一公开基准核验==。
- 定义：支撑 GEN-0 至 GEN-1.5 通用操控基座模型的端到端具身数据采集、PB 级跨洋流式存储与按需 GPU 微调基础设施栈。
- 背景与归属：Generalist AI 工程师 Kathleen Brandes（前 Tesla Bot / Boston Dynamics）于 2026-10-01 Modal Runtime 2026 峰会发表；Modal 为其按需 GPU 供应方，具明显生态协同立场。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_9c16ea28_fig1.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig2.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig3.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig4.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig5.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

具身基础模型要跨过百万小时物理交互门槛，三条既有数据路线各自撞上不同的结构性死墙：
- 物理仿真：高摩擦接触与柔性体形变存在顽固 Sim-to-Real 鸿沟，仿真高分难以直接搬上真实产线。
- 1:1 真机遥操作：高度绑定昂贵机器人本体与实验室场地，操作员配比与场景多样性无法线性扩张。
- 头戴单目人类视频：人手 27 自由度与机械夹爪存在形态失配，事后动作重定向（retargeting）累积误差大。

Generalist AI 奉行「Simplicity Scales（极简才可扩展）」原则，在硬件与软件五层全链路做减法：硬件端放弃重型有源外骨骼与昂贵激光雷达，改为套在拇指和食指上的注塑成型单自由度无源 UMI（Universal Manipulator Interface）手持夹爪搭配商用高分相机，使全球采数员与目标机器人共享完全一致的物理末端，直接提取 6-DoF 末端位姿与夹爪开合轨迹，至 2026 年 10 月语料从 GEN-0 时的 270,000+ 小时（周增 >10,000 小时）扩至逼近 1,000,000 小时。

## 五层 PB 级数据管道与三代千倍缩减相变

面对百万小时级全球分布式采数，团队把瓶颈拆成五个硬工程节点逐一击穿：
1. 物理物流替代家用宽带：单段高清录制约 20 GB，全球采数员家用 Wi-Fi 易丢包断流 → 改用 SD 卡集中物理邮寄至分拣中心，插上单台挂载 300+ 读卡器的定制 Linux 网关 Mega Uploader 并发入云（同期衍生出整墙电池充电架与全球箱运运维）。
2. 调度控制面重构：10,000 级并发任务压垮开源 Apache Airflow 调度器 → 自研内部引擎 Airflow 4 承接数万级多视角时间同步与 6-DoF 轨迹抽取作业。
3. 10 倍无损级视频压缩与零落盘直读：原始 100 PB 视频经 AV1 编码并重构 GOP 随机帧布局压缩至约 10 PB → 自研流式 DataLoader 按时间戳字节偏移直接把帧流灌入 GPU 显存，省去本地磁盘反复解压落盘 I/O。
4. 跨洋专线绕开云商出网税：CTO Andrew J. Barry（纠正中文转译笔误 Andy Berry）亲手拉通美国俄亥俄存储池至澳大利亚悉尼训练集群的 AWS Direct Connect 专线，削平跨区公网流量账单。
5. 弹性微调卸载至 Modal：当预训练把单任务微调需求压到 1 小时以内，瓶颈从数月采数转为每周数百次突发微调实验 → 借助 Modal On-Demand GPUs 与 Volumes 跑通「当日采数—微调—真机部署」闭环。

| 代际与时间 | 预训练规模与架构里程碑 | 下游微调数据需求 | 公开披露能力表现 |
| --- | --- | --- | --- |
| GEN-0（2025-11） | 10B+ Harmonic Reasoning；270,000+ h；验证 7B 参数相变门槛（低于 7B 僵化） | 约 1,000 小时 | 约 80% 成功率 |
| GEN-1（2026-04） | 扩展全球多环境 UMI 与多本体联合预训练 | 约 100 小时（降 10x） | 最高 99% 成功率、3 倍执行速、自主纠错 |
| GEN-1.5（2026-08/10） | 8 个月近 1,000,000 h 物理交互预训练 + Modal 按需算力 | 复杂 <=1 h（1–10 步梯度）；简单 3–12 s 视频（0 步梯度） | 解锁 In-Context 物理学习，支持当日部署 |

## 工程边界与可复现条件

- 评测基准与开源缺口：本工作台核查确认，Generalist 尚未公布 GEN-0/1/1.5 跨代对比的统一任务清单、评测次数与失败分布，无法排除任务分母漂移；Airflow 4 控制面、Mega Uploader 网关设计及 AV1 按帧随机索引实现均闭源。
- 商业立场与硬件边界：本次演讲系 Modal Runtime 2026 生态合作站台，含明显基础设施路演属性；本工作台推断，该体系的高吞吐红利高度绑定「单自由度无源平行夹爪」假设，一旦切入多指灵巧手与高维接触力控，采数成本、流式压缩比与重定向误差假设均须推倒重算。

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
