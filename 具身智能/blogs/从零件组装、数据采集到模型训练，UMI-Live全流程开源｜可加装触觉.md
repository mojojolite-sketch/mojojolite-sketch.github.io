---
title: "UMI-Live：1,930 美元开源双手便携采集系统与异步处理流水线实测"
type: blog_digest
sector: "具身智能"
source: "UMI-Live 项目组 (AfterQuery Research / Yale / CMU / UPenn / Harvard)"
published_at: "2026-10-31"
raw_sha256: "9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f"
material_version: "digest-material-9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f@1"
origin_url: "https://arxiv.org/abs/2610.39385"
trigger_source: "SourceMind"
trigger_url: ""
trigger_title: "从零件组装、数据采集到模型训练，UMI-Live全流程开源｜可加装触觉"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.8992
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "UMI-Live", "entity": "AfterQuery-Research", "mechanism": "端侧搭载SVPRO全局快门相机、RoboSense Airy激光雷达、200 Hz IMU与树莓派5跑GLIM激光惯性SLAM，无需外置基站，双手ArUco防呆校验5 ms内同步采集。", "metric_or_tradeoff": "单只1.42 kg、续航1.5小时、一对BOM约1,930美元；真机混训5%-25% UMI-Teleop，缺乏纯UMI对照消融。", "source_url": "https://arxiv.org/abs/2610.39385"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "UMI-Live VLA微调管线", "entity": "AfterQuery-Research", "mechanism": "基于UMI-Live与UMI-Teleop混训数据全参微调pi0.5（12,000 updates）与LoRA微调MolmoAct2，仅输入双腕相机影像与指令，屏蔽当前位姿以防过拟合并预测未来24步位姿。", "metric_or_tradeoff": "6颗橙子入碗单任务10次试验中，pi0.5达10/10（90%/10%混训），MolmoAct2达8/10（75%/25%混训）。", "source_url": "https://arxiv.org/abs/2610.39385"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "UMI-Live异步入库管线", "entity": "AfterQuery-Research", "mechanism": "采传分离架构，采集端MicroSD缓存后通过SSH隧道由后台服务器并发执行5路SLAM、ArUco宽度解码与LeRobot v3格式打包推流。", "metric_or_tradeoff": "共收录3,255段、39.705小时（66.5 GB）数据，但90.8%集中于叠毛巾与倒水且action[t]与state[t]同帧拷贝。", "source_url": "https://arxiv.org/abs/2610.39385"}]
---

<a id="digest-9862a1bdf3e9ca80"></a>
# UMI-Live：1,930 美元开源双手便携采集系统与异步处理流水线实测

2026-10-31 · UMI-Live 项目组 (AfterQuery Research / Yale / CMU / UPenn / Harvard) · 有来源缺口

[本地原件归档](../../../raw/9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f) · 固定材料版本 `digest-material-9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f@1` · [一手原站](https://arxiv.org/abs/2610.39385)

## 观点

- 观点：UMI-Live 证明通过 \$1,930/对 的开源消费级硬件与异步五阶段服务端流水线，可在无真机占用前提下高效产出双手具身数据，并在掺入少量真机遥操作混训时显著拉升策略成功率。
- 定义：UMI-Live（arXiv:2610.39385，2026-10-29，CoRL 2026 UMI Arena Workshop）是 Yale、CMU、AfterQuery、UPenn 与 Harvard 联合开源的双手视觉—激光雷达采集套件与 39.705 小时基准数据集。
- 背景与归属：作者为 Govind Velamoor、Adrian Lin、Sam Jung、Spencer Mateega、Brandon Y. Yang 与 Amish Sethi，代码与数据集均已开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: UMI-Live connects in-the-wild bimanual collection and automated processing…](assets/auto_pdf_9862a1bd_fig1.webp)
![原论文 p.2 · Figure 2: Assembled UMI-Live hardware. (a) Front view showing the wrist camera and Ar…](assets/auto_pdf_9862a1bd_fig2.webp)
![原论文 p.5 · Figure 4: Redesigned gripper fingers and their installation on a YAM arm.](assets/auto_pdf_9862a1bd_fig4.webp)
![原论文 p.6 · Figure 6: Data collection and processing in UMI-Live. (a) Each gripper i ∈\{L, R\} reco…](assets/auto_pdf_9862a1bd_fig6.webp)
![原论文 p.8 · Figure 7: Handheld collection and physical robot evaluation. (a) Wrist-camera views a…](assets/auto_pdf_9862a1bd_fig7.webp)
<!-- primary-visual-gallery:end -->

## 硬件架构与双手同步工程

- 成本与人机工学：整套双手系统 BOM 仅 \$1,930/对，单手持握含电池重 1.42 kg，单次续航约 1.5 小时，夹爪行程 80 mm，采用 PLA+ 主体结构件搭配 TPU 柔性指尖以兼顾轻量化与抓取贴合度。
- 传感与算力配置：单手集成 RoboSense Airy 激光雷达（10 Hz 点云与 200 Hz IMU）、全局快门鱼眼相机（800×600@30fps，支持 SVPRO 或 Arducam B0495 AR0234）及 Raspberry Pi 5（Ubuntu 24.04 arm64）。
- 供电与标定约束：系统分路提供 5V USB-C 给树莓派与 12V 给 LiDAR，目前不支持边充边用；夹爪指尖贴附 ArUco IDs 00–03 视觉标记用于精准追踪开合宽度。
- 主从网络与微秒级同步：左手设为 Leader（umi1，热点 IP 10.42.0.1），右手设为 Follower（umi2，10.42.0.2），通过 Chrony 与 gPTP 协议将双手跨设备时钟同步误差压至 5 ms 以内。

## 异步五阶段流水线与数据集规模

- 服务端解耦架构：为避免树莓派端算力瓶颈阻塞现场录制，UMI-Live 将后处理拆分为异步五阶段服务端作业流：pair（配对）、decode（解码）、GLIM（激光惯性里程计位姿估计）、gripper（夹爪宽度解析）与 dataset（打包输出）。
- 格式兼容与镜像：流水线原生输出 LeRobot v3 格式，并自动镜像同步至 Hugging Face 仓库，降低下游 VLA 与模仿学习团队的格式转换成本。
- 开源数据体量：公开数据集总计 39.705 小时、3,255 条轨迹（episodes）、4,288,182 帧双目配对图像，覆盖三大任务：装橙子（oranges，183 + 115 条）、倒水（pour water，1,444 条）与叠毛巾（fold towel，1,513 条）。
- 便携采集优势：相比依赖固定双臂遥操作工位的采集方式，UMI-Live 可由采集员携带进入家庭、厨房或商超等自然场景，以更低边际成本扩充环境背景与物体姿态多样性。

## 真机混合训练评测与边界表现

- 评测平台与任务设定：团队在双臂 i2RT YAM 机器人平台上评测“将 6 个橙子放入碗中（6 oranges in bowl）”长程双手操作任务，重点验证 UMI-Live 数据与少量真机遥操作数据混合微调的效果。
- π0.5 策略表现：在 90% UMI-Live 数据搭配 10% 真机遥操作数据的配比下，π0.5 取得 10/10 满分成功率；将真机遥操作占比进一步压低至 95/5 配比时，仍保持 9/10 的高通过率。
- MolmoAct2 LoRA 对比：在 75/25 混合配比下，MolmoAct2 经 LoRA 微调后成功率从基座模型（base）的 0/10 跃升至 8/10，证明开源便携数据能有效激活跨本体视觉语言动作模型的双手协同能力。
- 硬件扩展现状：针对社区高度关注的力触觉信息，本工作台核查归档文档确认，当前 UMI-Live 开源方案并不包含触觉传感器（tactile sensor）扩展模块，仍属纯视觉加激光惯性里程计路线。

## 开源生态复用价值与工程落地启示

- 硬件 BOM 透明与可复现性：项目在 GitHub 完整公开 3D 打印结构件（PLA+ 与 TPU）、树莓派 5 镜像配置、ArUco 标定脚本与 Chrony/gPTP 同步参数，使高校实验室与中小团队能以不到两千美元复刻双手高精度采集能力。
- 异步解耦降低现场折损：把耗时的 GLIM 激光惯性解算与 LeRobot v3 打包剥离至服务端异步执行，显著降低了现场采集员的操作门槛与设备宕机率，为具身数据走向“分布式外采 + 中心化清洗”提供了轻量级参考范式。
- 跨本体微调边界：在双臂 i2RT YAM 实测中，仅掺入 5%–10% 真机遥操作数据即能激活 π0.5 与 MolmoAct2 的双手协同，说明便携第一视角数据在当前阶段更适合作为大规模预训练与混训底座，暂不能完全替代真机微调。

- 社区复现门槛：整套方案以消费级部件替代昂贵动捕设备，为学术界与初创团队低成本扩充双手操作语料提供了标准化基线。

- 开源仓库与机构归属补充：核心作者横跨 Yale、CMU、AfterQuery、UPenn 与 Harvard；工程代码托管于 GitHub AfterQuery-Research/umi-live，39.705 小时基准数据集托管于 Hugging Face brandonyang/umi-live-dataset，便于社区复现与二次扩展。

## 交叉核查与口径边界

- 评测样本与消融缺口：本工作台核查发现，论文真机评测仅覆盖单一装橙子任务，每组仅跑 10 次试验且为单随机种子（1 seed），同时缺少 100% 纯 UMI 数据（0% 真机遥操作）的零样本迁移消融实验。
- 资助口径差异：项目官网页面标注由 AfterQuery 赞助（Sponsored by AfterQuery），而论文正文致谢仅列出 NSF GRFP DGE-2630152 资助，商业关联与学术资助披露存在口径不一致。
- 本工作台推断：UMI-Live 在低成本双手同步硬件与 LeRobot v3 自动化流水线上具备极高工程复用价值，但其跨任务泛化上限与无遥操作纯迁移能力仍需多任务、多种子复现验证。

---

## 原文摘录与一手信源存证

> Amish Sethi 介绍了一套开源的双手示范采集系统 UMI-Live ：操作者手持两只夹爪，按下按钮即可同步录制动作；后台则在采集继续进行时，把已完成的示范转成可用于训练机器人的数据集。
> — 原文摘录，PDF p.1；证据 `digest-material-9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f-excerpt-1@1`

> 为什么重要： 录下人的操作，只是机器人数据采集的第一步。视频还要与夹爪的位置、朝向和开合状态同步，才能成为训练素材。UMI-Live 把设备追踪、数据处理和格式转换接成一条流程，试图减少从“示范一次”到“拿去训练”之间的准备工作。
> — 原文摘录，PDF p.1；证据 `digest-material-9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f-excerpt-2@1`

> 怎么做到的： 每只夹爪自带相机、激光雷达、计算单元和电池，无需外部追踪基站或场景标定。录制结束后，后台自动重建轨迹、校验数据，并整理为 LeRobot 格式上传至Hugging Face。一对设备成本约为 1,930 美元，单只重 1.42 千克，续航约 1.5 小时。
> — 原文摘录，PDF p.1；证据 `digest-material-9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f-excerpt-3@1`

一手材料：

- UMI-Live for In-The-Wild Bimanual Robotics Data Collection · UMI-Live论文作者 · [原站](https://arxiv.org/abs/2610.39385) · [主体档案：Govind Velamoor](../entities/people/Govind%20Velamoor.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1do8-4l3IFjwwoZ44XcMWvEhxsrnkDrAW/view?usp=drivesdk)
  材料版本 `digest-material-bc7c54e9b67ab2bdf1e01c36e5f4aa2c7323260c0e8a2c7ca44f17fffcc55ed4@1`；获取方式 `http_pdf`。
  > Abstract: Universal Manipulation Interface (UMI) devices allow human experts to demonstrate tasks for robot learning without teleoperating physical robots. — PDF p.1
  > Figure 1: UMI-Live connects in-the-wild bimanual collection and automated processing to LeRobot datasets, policy training, and physical evaluation on dual i2RT YAM arms. — PDF p.1
- UMI-Live for In-The-Wild Bimanual Robotics Data Collection (Project & Hardware Guide) · UMI-Live Project Team · [原站](https://umi-live.github.io/) · [主体档案：UMI-Live Project](../entities/companies/UMI-Live%20Project.md) · [本地原件](../../../raw/c6ba504258f2268094c0911094466ded099eb494fd5f201e3aec1d7a472fe8e0)
  材料版本 `digest-material-c6ba504258f2268094c0911094466ded099eb494fd5f201e3aec1d7a472fe8e0@1`；获取方式 `http_full_text`。
  > --- PROJECT PAGE --- UMI-Live for In-The-Wild Bimanual Robotics Data Collection UMI-Live for In-The-Wild Bimanual Robotics Data Collection CoRL 2026 UMI Arena Workshop. — 原文提取
  > --- HARDWARE GUIDE (https://umi-live.github.io/hardware.html) --- UMI-Live Hardware Skip to content UMI-Live ← Back to project UMI-Live Hardware Hardware reproduction guide, including part sourcing, printing, and assembly. — 原文提取
- GitHub - AfterQuery-Research/umi-live · AfterQuery-Research · [原站](https://github.com/AfterQuery-Research/umi-live) · [主体档案：AfterQuery-Research](../entities/companies/AfterQuery-Research.md) · [本地原件](../../../raw/203f0d27ff95eea2bf7e45a8e88e45465a795567d2908d7c662c066d422a940d)
  材料版本 `digest-material-203f0d27ff95eea2bf7e45a8e88e45465a795567d2908d7c662c066d422a940d@1`；获取方式 `http_full_text`。
  > The leader refuses to record unless the follower acknowledges the take. Both clients spool to their microSD cards and upload through SSH tunnels. — 原文提取
  > The machine running these commands can reach the server and both clients over SSH. — 原文提取
- brandonyang/umi-live-dataset · Datasets at Hugging Face · Brandon Y. Yang / UMI-Live Team · [原站](https://huggingface.co/datasets/brandonyang/umi-live-dataset) · [主体档案：Brandon Y. Yang (brandonyang)](../entities/people/Brandon%20Y.%20Yang%20%28brandonyang%29.md) · [本地原件](../../../raw/3a24fb16ca6e6d0109c85f30ad4328fbee324e9a9b76101b8fcb6738e5c9b6d3)
  材料版本 `digest-material-3a24fb16ca6e6d0109c85f30ad4328fbee324e9a9b76101b8fcb6738e5c9b6d3@1`；获取方式 `http_full_text`。
  > . Paired time is counted once, not once per wrist camera. All episodes from the four pinned sources are retained without filtering or deduplication. Original datasets are unchanged. — 原文提取
  > Each arm's initial position and rotation vector are exactly zero. Position is in meters; orientation is an SO(3) rotation vector in radians. — 原文提取

归属与范围：已完整核对arXiv:2610.39385v1正文并新抓保存项目官网+硬件组装指南(umi-live.github.io)、GitHub主仓库README(AfterQuery-Research/umi-live)与Hugging Face正式数据卡(brandonyang/umi-live-dataset)全文快照。揭示出HF合并版3,255段数据构成偏斜（折毛巾+倒水占90.8%，橙子仅298段）、action\[t\]==observation.state\[t\]接口惯例，以及微信新增第10节FlexiTac V2触觉加装目前尚未进入v1论文与GitHub主干代码的关键偏差。

来源缺口：

- `not_disclosed`：微信摘要第10节补充提到的FlexiTac V2压阻触觉阵列加装方案未包含在arXiv:2610.39385 v1正式论文与AfterQuery-Research/umi-live主仓库README中，尚无视觉-触觉策略融合消融或公开代码规范。
- `pending_verification`：arXiv原文第6节局限部分明示：真机VLA评测仅覆盖单一任务(把6个橙子放入碗中)、每条件仅10次试验且仅用1个随机种子；所有成功组均混合5%-25%的UMI-Teleop遥操作示范，完全缺乏纯UMI(100%/0%)与纯遥操作对照消融。

[返回赛道总览](../赛道总览.md#digest-9862a1bdf3e9ca80) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
