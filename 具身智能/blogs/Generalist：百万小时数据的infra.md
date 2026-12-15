---
title: "Generalist：百万小时数据的infra"
type: blog_digest
sector: "具身智能"
source: "Modal Runtime 2026 · Generalist AI"
published_at: "2026-11-09"
raw_sha256: "9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808"
material_version: "digest-material-9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808@1"
origin_url: "https://generalistai.com/blog/gen-1.5"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/03BiDglxEH7b20-kC9N3tQ"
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
# Generalist：百万小时数据的infra

2026-11-09 · Modal Runtime 2026 · Generalist AI · 有来源缺口

[本地原件归档](../../../raw/9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808) · 固定材料版本 `digest-material-9c16ea2806ee64ff015b203930a7380a9ff5c1b0d3c5aed283aba0cfd43b3808@1` · [一手原站](https://generalistai.com/blog/gen-1.5) · [触发线索（human five）](https://mp.weixin.qq.com/s/03BiDglxEH7b20-kC9N3tQ)

> [!IMPORTANT]
> 用户关注点（TG）：找一下原播客

## 针对性追查与回应

### 定义、背景归属与实证边界

- ==Generalist AI 百万小时数据基建与 GEN-0 / GEN-1 / GEN-1.5 架构是什么（核心定义）==：这是一套面向物理操控基座模型的端到端具身数据与训练基础设施栈，通过通用操控接口 UMI（Universal Manipulator Interface）注塑成型单自由度无源手持夹爪统一人类采数员与目标机器人的末端执行器物理形态，配合 SD 卡物理物流与 300 槽位高密入云网关（Mega Uploader）、自研高并发调度引擎 Airflow 4、AV1 十倍存储压缩、免落盘按帧字节偏移流式 DataLoader 及俄亥俄至悉尼跨洋 Direct Connect 专线，支撑 8 个月近 1,000,000 小时真实操控数据的连续预训练，从而将下游任务微调数据需求从 GEN-0 的约 1,000 小时压缩至 GEN-1.5 的 1 小时以内（简单任务支持 3–12 秒演示视频零梯度更新 In-Context 推理）。

- 背景与归属：主讲人 Kathleen Brandes 系 Generalist AI 技术团队成员（Member of Technical Staff，MIT B.S.，曾任 Boston Dynamics 与 Optimus Ride 机器人软件与运动规划工程师、Tesla Autopilot Automatic Lane Change 与 Tesla Bot End-to-End Manipulation Engineer、Adagy Robotics 联合创始人，Forbes 30 Under 30 Manufacturing & Industry 2025）。核心材料为 Brandes 于 2026 年 10 月 1 日在旧金山 Modal Runtime 2026 峰会发表的官方技术演讲《[The High-Stakes Infrastructure Problems That Are Defining Robotics](https://www.youtube.com/results?search_query=%22The+High-Stakes+Infrastructure+Problems+That+Are+Defining+Robotics%22+Kathleen+Brandes)》（发布于 [Modal Labs 官方 YouTube 频道](https://www.youtube.com/@ModalLabs) 与 [Modal Runtime 会议主页](https://modal.com/runtime)），并由联合创始人兼 CTO Andrew J. (Andy) Barry（MIT CSAIL 博士，师承 Russ Tedrake，前 Boston Dynamics Senior Roboticist，主导 Spot 机械臂核心研发，个人主页 [abarry.org](https://abarry.org/)）与联合创始人兼 CEO Pete Florence（前 Google DeepMind Senior Staff Research Scientist，Implicit Behavioral Cloning、RT-2 与 PaLM-E 主导作者）及联合创始人 Andy Zeng 等人的官方技术博客（[GEN-0](https://generalistai.com/blog/nov-04-2025-GEN-0)、[GEN-1](https://generalistai.com/blog/gen-1)、[GEN-1.5](https://generalistai.com/blog/gen-1.5) 等）与伴随播客专访构成完整一手档案；按工作区实体关系，Modal 亦为 Generalist AI 的算力基础设施供应方（提供 Serverless 按需 GPU 支撑其微调流水线）。

- 实证与边界：一手演讲与技术博客披露的量化结果为，语料规模由 2025 年 11 月的 270,000+ 小时（周增 >10,000 小时）扩展至 2026 年 10 月逼近 1,000,000 小时；单条高清视频文件约 20 GB，原始多视角视频语料约 100 PB，经 AV1 编码与随机帧访问布局优化压缩 10 倍至约 10 PB；Apache Airflow 在约 10,000 并发任务触发控制面瓶颈后由内部 Airflow 4 接管；模型层面，基于 Harmonic Reasoning 架构在约 7B 参数处跨越性能相变阈值（低于 7B 发生 ossification 僵化），特定任务微调数据需求从 GEN-0（约 1,000 小时、约 80% 成功率）降至 GEN-1（约 100 小时、高达 99% 成功率、3 倍执行速度与错误恢复能力），再降至 GEN-1.5（复杂任务约 1 小时或 1–10 步梯度更新，简单任务支持 3–12 秒演示视频 0 梯度步 In-Context Physical Learning）。实证边界方面，Generalist AI 尚未公开 GEN-0、GEN-1 与 GEN-1.5 三代模型横向对比的具体评测任务清单、成功判定标准及失败模式分布，尚无法排除跨代评测任务难度变化带来的分母漂移；同时，内部 Airflow 4 控制面改造细节、Mega Uploader 的 PCIe/USB 硬件拓扑图纸及 AV1 按帧字节偏移 DataLoader 的 GOP 索引实现均未开源或发表白皮书。

> 口径与利益披露：核心演讲发生于算力供应商 Modal Labs 主办的商业技术峰会（Runtime 2026），演讲者 Kathleen Brandes 属 Generalist AI 在职工程师，内容天然突出自研数据飞轮扩展效率与 Modal On-Demand GPUs / Volumes 在当日微调闭环中的协同表现；伴随播客专访亦为创始团队公开路演与融资传播语境（如涉及 \$400M 融资讨论），工程瓶颈描述具备一线实操参考价值，但跨代成功率跃升指标需待独立标准化基准复核。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_9c16ea28_fig1.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig2.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig3.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig4.webp)
![触发稿配图](assets/auto_web_9c16ea28_fig5.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

#### 1. 一手演讲定位与伴随原声播客清单

针对用户关注的原声播客溯源，Kathleen Brandes 在 Modal Runtime 2026 的发言属于现场技术峰会视频演讲（[Modal @ModalLabs 官方频道](https://www.youtube.com/@ModalLabs)），完整展示端侧硬件、SD 卡上云与模型缩放曲线；同时，Generalist AI 两位核心联合创始人围绕同一套百万小时数据飞轮与 GEN-0 / GEN-1 / GEN-1.5 技术栈发表了四场一手英文播客专访与六篇官方技术博客：

- 联合创始人兼 CTO Andrew J. (Andy) Barry 播客专访：[Automated Podcast（Brian Heater 主持，Association for Advancing Automation / A3 主办）](https://www.automate.org/podcasts/automated-podcast-episode-andrew-barry)（主页 [automated.fm](https://automated.fm)，单集主题包括 Andrew Barry on Why Dexterity Is the Next Breakthrough in Physical AI 与 Generalist's \$400M Bet on Robots That Can Actually Touch the World，聚焦 UMI 硬件、Dexterity 与 \$400M 融资）。
- 联合创始人兼 CEO Pete Florence 播客专访：[The Generalist Podcast — Pete Florence: When Robots Improvise](https://www.listennotes.com/podcasts/the-generalist/pete-florence-when-robots-6zPZLYxUkhN/)（聚焦 Intelligent Improvisation 与 Physical Foundation Models）、[American Optimist Ep.161（Joe Lonsdale 主持）](https://podcasts.apple.com/us/podcast/american-optimist/id1527373809)、[TBPN（Technology Brothers Podcast Network）S1 E554](https://podcasts.apple.com/us/podcast/tbpn/id1772360235)（同步发布于 [YouTube @TBPNLive](https://www.youtube.com/@TBPNLive)，聚焦 One-Shot Physical Learning）。
- 官方架构文档序列（Architectural Documentation）：[GEN-0（2025-11-04）](https://generalistai.com/blog/nov-04-2025-GEN-0)、[GEN-1（2026-04-02）](https://generalistai.com/blog/gen-1)、[Going Beyond World Models & VLAs（2026-04-07）](https://generalistai.com/blog/going-beyond-world-models-and-vlas)、[Accelerating the Next Phase of Physical AI（2026-06-04）](https://generalistai.com/blog/accelerating-the-next-phase-of-physical-ai)、[Towards Machines with a Thousand Hands（2026-07，Cross-Embodiment Dexterity）](https://generalistai.com/blog/towards-machines-with-a-thousand-hands) 与 [GEN-1.5（2026-08）](https://generalistai.com/blog/gen-1.5)。

#### 2. UMI 手持夹爪与采集三难困境破解

Brandes 在演讲中将传统具身数据范式拆解为三类受限路径：仿真（Simulation）易随算力扩展，但在柔性体与高摩擦接触建模上存在严重 Sim-to-Real 迁移鸿沟；遥操作（Teleoperation）动作可直接映射目标本体，但受制于 1:1 人机硬件配比、机械故障停机及实验室环境单一，无法经济扩展；人类第一视角视频（Ego Data，如头戴相机或 Meta Glasses）易在全球日常场景放量，但单目 3D 手部姿态估计噪声大、绝对工作空间缺少标定，且 27-DoF 人手与机器人夹爪存在根本运动学与形态学失配。

为同时获取 Ego Data 的场景广度与 Teleop 的零迁移误差，Generalist AI 沿「Simplicity Scales（极简才可扩展）」原则工程化了 UMI（Universal Manipulator Interface）：

- 末端物理同构：放弃沉重昂贵的主动外骨骼或激光雷达套件，自研套在采数员拇指与食指上的注塑成型单自由度无源手持夹爪，配市售高分辨率相机；人类采数员与目标机器人共享完全相同的物理末端执行器，彻底消除形态重定向误差。
- 统一动作空间映射：借助刚性安装相机与夹爪几何标记追踪，直接提取精确的 6-DoF 末端位姿与夹爪开合轨迹，模型直接在统一空间内预测动作序列，支持跨夹爪构型迁移及穿扎带（zip-ties）、柔性包装、多步错误恢复等高精度接触任务。
- 全球运维实况：至 2026 年 10 月语料规模已逼近 1,000,000 小时，全球分布式采数使团队直面海量相机电池充电墙管理与跨国箱式物流调度。

#### 3. 物理邮寄上云、Mini / 300-Slot Mega Uploader 与 Airflow 4

- Sneakernet 物理物流替代家用 Wi-Fi：单段高清多视角录制文件约 20 GB，跨境住宅或现场 Wi-Fi 上传频繁丢包中断并导致视频损坏；团队改用可插拔 SD 卡本地录制，物理邮寄回配备企业级光纤上行链路的集中入库中心。
- 300-Slot Mega Uploader 网关：为消除人工读卡瓶颈，团队自研现场枢纽设备 Mini Uploader 与机架式 Mega Uploader；单台 Mega Uploader 在一台 Linux 主机上同时挂载 300+ 个 SD 卡读卡器，将 Linux 内核 USB 与块设备子系统推至极限，并发将数百张 20 GB SD 卡数据直传云端对象存储。
- 离线时空对齐与 Airflow 4 控制面重构：原始 UMI 视频必须经离线流水线完成多相机亚帧级时间同步、多视角视频配对以及 6-DoF 3D 位姿与夹爪宽度提取，才具备训练价值。2025 年当 300+ 槽位 Mega Uploader 触发海啸级并发任务脉冲时，开源 Apache Airflow 在约 10,000 并发任务处触及控制面瓶颈（Concurrent Task Wall / Apache Airflow Bottleneck）；Generalist AI 在向 Reddit 基础设施工程师咨询 DAG 分片后确认自身并发计算足迹已超过 Reddit 部署规模，遂重构调度器与控制面形成内部高并发分支 Airflow 4，支撑数万级并发视频处理与位姿提取作业稳定运行。

#### 4. 100 PB 压缩、零落盘流式采样与俄亥俄—悉尼专线

- AV1 Codec 十倍压缩与存储布局优化（100 PB -> 10 PB）：近百万小时高清多视角视频产生约 100 PB 原始数据，远超任何训练集群本地 NVMe 暂存盘容量。Generalist AI 采用 AV1 视频编解码器（AV1 Codec）并定制面向随机帧访问的关键帧与分块存储布局（Compression），将活跃训练语料压缩 10 倍至约 10 PB。
- 按帧字节偏移流式 DataLoader：即使 10 PB 也无法写入本地盘，且训练期拉取完整 20 GB 视频文件会耗尽带宽并诱发单条轨迹过采样。团队自研流式 DataLoader，在网络侧直接按模型上下文窗口所需时间戳（如 t=0s、t=2s、t=4s 等）精确索引帧字节偏移区间，直读入主机 RAM 与 GPU 显存，全程零整文件下载、零本地磁盘落盘，确保百万小时语料库的全局批次多样性。
- 跨洋算力拓扑（Compute Topology）与 Direct Connect Link 专线：Generalist AI 的主力预训练集群位于澳大利亚悉尼（Sydney, Australia），而核心数据入库与对象存储池部署于美国俄亥俄州（Ohio, USA，us-east-2），微调环境则依托 Modal Volumes。经公网从俄亥俄向悉尼流式拉取 PB 级训练帧面临高昂 NAT Gateway 云出网费与跨洋高延迟；CTO Andrew J. (Andy) Barry 长期驻场数据中心，亲手部署并调优连接俄亥俄存储池与悉尼训练集群的专用 Direct Connect Link 私有光纤链路（Direct Connect Engineering），打通跨洲际高吞吐数据管道。

#### 5. 8-Month 预训练相变与 GEN-0 -> GEN-1 -> GEN-1.5 演进

在连续 8 个月（8-Month Pretraining Scaling Curve）、覆盖近 1,000,000 小时 UMI 与多本体机器人共训数据（《Towards Machines with a Thousand Hands》）的缩放曲线上，Brandes 以 Pose Trajectory Prediction Accuracy 对比 Total Pretraining Data Seen，展示了显著的位姿预测跃迁与 1,000 倍下游微调数据需求（Data Requirement）压缩：

- GEN-0（2025 年 11 月 Baseline）：10B+ 参数规模，采用支持同步思考与连续时间 Action 流式输出的 Harmonic Reasoning 架构，基于 270,000+ 小时真实操控数据预训练；团队发现约 7B 参数是关键相变阈值，低于 7B 的模型随数据放大出现 ossification（僵化）平台期。在下游特定任务上，GEN-0 仍需约 1,000 小时任务微调数据方能达到约 80% 成功率。
- GEN-1（2026 年 4 月里程碑）：扩展更广的 UMI 任务与环境多样性并引入多本体物理机器人联合训练（Pretraining Advances），习得通用空间先验与自主错误恢复能力（intelligent improvisation）。下游任务微调数据需求下降 10 倍至约 100 小时，可靠性提升至最高 99% 成功率且执行速度达到 3 倍。
- GEN-1.5（2026 年 8–10 月 Breakthrough）：在 8 个月近百万小时物理交互预训练支撑下解锁 In-Context Physical Learning——在较简单任务上，仅需输入一段 3–12 秒演示视频作为上下文提示（类似向 ChatGPT 提供文本示例），无需任何权重更新（0 步梯度）即可直接输出精确机械臂动作轨迹；面对复杂工业或灵巧任务（Complex Tasks），微调数据需求再度压缩 100 倍（较 GEN-0 累计压缩 1,000 倍）至约 1 小时或数分钟数据配合 1–10 步梯度更新，工程师可在一次会议演讲时长内完成 1 小时 UMI 采数并在当日部署真机策略。
- Modal 按需微调闭环：当任务适配周期从数月采数降至 1 小时以内后，工程瓶颈转向每周运行数百次实验室与客户任务的并发快速微调。Generalist AI 将突发微调作业与数据集暂存卸载至 Modal On-Demand GPUs 与 Modal Volumes，突破固定预训练集群容量上限，跑通「当日采数 -> 当日微调 -> 当日真机部署」高速迭代循环。

### 横向对比

| 维度 / 代际 | 物理机制与核心前提 | 规模化吞吐与核心瓶颈 | 下游任务微调与实测表现 |
| --- | --- | --- | --- |
| 传统 Simulation | 物理引擎合成训练轨迹 | 算力易扩，但柔性体与高摩擦接触存在严重 Sim-to-Real 鸿沟 | 真实复杂接触任务迁移受限 |
| 传统 Teleoperation | 目标机器人本体遥操作录制 | 1:1 人机配比与设备故障停机，场景局限于实验室 | 动作零失配，但规模扩展极昂贵 |
| 传统 Ego Data（如 Meta Glasses） | 人类日常第一视角头戴视频 | 场景极易全球放量，但单目 3D 手姿噪点高、27-DoF 人手与夹爪失配 | 难以直接输出精准机器人动作轨迹 |
| Generalist UMI 方案 | 注塑成型单自由度手持夹爪（与机器人末端同构） | 2026 年 10 月逼近 1,000,000 小时；依托 SD 卡邮寄、Mega Uploader、Airflow 4 与 AV1 10x 压缩（100 PB -> 10 PB） | 直接提取 6-DoF 位姿并映射至统一动作空间 |
| GEN-0（2025-11） | 10B+ 参数 Harmonic Reasoning，270,000+ 小时预训练，跨越 7B 相变 | 依赖早期 UMI 数据基线，低于 7B 出现 ossification 僵化 | 约 1,000 小时微调 -> 约 80% 成功率 |
| GEN-1（2026-04） | 扩展多环境 UMI 与多本体机器人联合预训练 | 支撑更大规模跨本体与空间先验收敛 | 约 100 小时微调 -> 高达 99% 成功率、3 倍速度、自主恢复 |
| GEN-1.5（2026-08/10） | 8 个月近 1,000,000 小时物理交互预训练 + Modal On-Demand GPUs | 日均百级并发微调与跨洋专线流式按帧加载 | 复杂任务 <=1 小时（1–10 步梯度）；简单任务 3–12 秒视频 0 梯度步 In-Context 推理 |

### 观点

- ==观点==：本工作台推断，Generalist AI 在百万小时级物理数据规模下展现的核心护城河在于「硬件同构（UMI 消除重定向误差）+ 极端成本压降的物流/流式存储/调度全栈基建（将 100 PB 视频压缩并零落盘直喂跨洋集群）」，这使其率先验证了具身基座模型在 7B 参数之上跨越预训练数据规模拐点后向样本内学习（In-Context）收敛的工程可行性；但从 80% 到 99% 乃至单样本的跨代跃升目前仍依赖公司自述与演示，后续需重点跟踪其是否公布跨代统一评测基准、复杂接触任务的工业长程稳定性（MTBF）以及 10 PB 级 AV1 语料持续清洗与去重对边际收益的实际贡献。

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
