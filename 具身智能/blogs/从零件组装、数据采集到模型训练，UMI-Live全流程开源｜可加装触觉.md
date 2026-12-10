---
title: "从零件组装、数据采集到模型训练，UMI-Live全流程开源｜可加装触觉"
type: blog_digest
sector: "具身智能"
source: "UMI-Live 项目组 (AfterQuery Research / Yale / CMU / UPenn / Harvard)"
published_at: "2026-10-31"
raw_sha256: "9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f"
material_version: "digest-material-9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f@1"
origin_url: "https://arxiv.org/abs/2610.39385"
trigger_source: "SourceMind"
trigger_url: ""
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
# 从零件组装、数据采集到模型训练，UMI-Live全流程开源｜可加装触觉

2026-10-31 · UMI-Live 项目组 (AfterQuery Research / Yale / CMU / UPenn / Harvard) · 有来源缺口

[本地原件归档](../../../raw/9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f) · 固定材料版本 `digest-material-9862a1bdf3e9ca8056234dc1b871ff47b704fd3411192b93cae3c655bf5ef97f@1` · [一手原站](https://arxiv.org/abs/2610.39385)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==UMI-Live 是什么（核心定义）==：面向野外双臂操作数据采集与策略学习的全栈开源手持系统，通过在双持夹爪上集成全局快门超广角相机、RoboSense Airy 激光雷达-惯性单元（LiDAR-IMU）、Raspberry Pi 5 与可拆卸电池，配合服务端异步 SLAM 重建与 LeRobot 数据集入库流水线，解决实体机器人遥操作难以跨场景扩展、以及传统手持采集方案依赖外部动捕或缺乏自动化后处理的数据制备瓶颈。
- 背景与归属：由 Yale University（Govind Velamoor，共同一作）、Carnegie Mellon University（Adrian Lin，共同一作）、AfterQuery（Sam Jung、Spencer Mateega）、University of Pennsylvania（Brandon Y. Yang，共同指导与数据集维护者）及 Harvard University（Amish Sethi，共同指导与通讯作者）联合发布；论文（[arXiv:2610.39385](https://arxiv.org/abs/2610.39385)）于 2026 年 10 月 29 日提交并标注入选 CoRL 2026 UMI Arena Workshop，代码托管于 [AfterQuery-Research/umi-live](https://github.com/AfterQuery-Research/umi-live)，数据集托管于 [brandonyang/umi-live-dataset](https://huggingface.co/datasets/brandonyang/umi-live-dataset)，硬件与搭建指南发布于 [umi-live.github.io](https://umi-live.github.io/)。
- 核心实证与边界：双 i2RT YAM 机械臂「把 6 个橙子放入碗中」真机评测（每次成功要求将全部 6 个橙子放入碗中）显示，以 90% UMI-Live 数据混合 10% 遥操作数据全量微调 π0.5 取得 10/10 成功率，95% / 5% 混合配比取得 9/10；以 75% / 25% 混合配比对 MolmoAct2（MolmoAct2-BimanualYAM 检查点）微调 LoRA 适配器与动作专家取得 8/10 成功率（未微调原版基线为 0/10）。实验与归档边界如下：真机评测仅覆盖单一任务（放橙子）、每条件仅 10 次试验与 1 个训练随机种子；所有成功组均混合 5%–25% 目标机器人的遥操作数据，未报告 100% 纯 UMI 数据或纯遥操作数据的对照消融；单手整机含电池重 1.42 kg、单次续航 1.5 h，且首次部署前仍需一次性相机内参与夹爪行程标定；已归档的四份一手资料（arXiv 论文、项目官网及硬件指南、GitHub 主仓库、Hugging Face 数据卡）均未包含触觉传感器加装方案或视触觉策略融合消融。

> 口径与利益披露：[项目官网](https://umi-live.github.io/)明确标注本研究由 AfterQuery 赞助（Sponsored by AfterQuery），两名来自 AfterQuery 的作者参与研发且开源代码由 AfterQuery-Research 托管；[arXiv 论文](https://arxiv.org/abs/2610.39385)致谢部分另声明工作受美国国家科学基金会研究生研究奖学金（NSF GRFP Grant No. DGE-2630152）资助、未接受其他第三方资金且作者声明无利益冲突。两处资助口径存在差异，且论文尚未对轨迹重建绝对误差、服务端批处理延迟吞吐量及长时采集人机工效进行量化测试。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: UMI-Live connects in-the-wild bimanual collection and automated processing…](assets/auto_pdf_9862a1bd_fig1.webp)
![原论文 p.2 · Figure 2: Assembled UMI-Live hardware. (a) Front view showing the wrist camera and Ar…](assets/auto_pdf_9862a1bd_fig2.webp)
![原论文 p.5 · Figure 4: Redesigned gripper fingers and their installation on a YAM arm.](assets/auto_pdf_9862a1bd_fig4.webp)
![原论文 p.6 · Figure 6: Data collection and processing in UMI-Live. (a) Each gripper i ∈\{L, R\} reco…](assets/auto_pdf_9862a1bd_fig6.webp)
![原论文 p.8 · Figure 7: Handheld collection and physical robot evaluation. (a) Wrist-camera views a…](assets/auto_pdf_9862a1bd_fig7.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 硬件架构与安全规范

- 机械结构与指尖改造：基于原版 Universal Manipulation Interface（UMI）改进夹爪传动，采用轴承支撑的扳机与双扇形齿轮-齿条机构驱动直线导轨平行开合，夹爪宽度为 80 mm（通过粘接胶带降低传动背隙）；指尖由刚性 PLA+ 基底与柔性 TPU 接触层复合 3D 打印（推荐 Bambu Studio P1S/P2S 0.20 mm 标准预设），刚性基底支撑螺丝批头等小物体精准施力，TPU 表层提供接触顺应性。在人类手持示范中完成了小物体抓取插入、划火柴点亮及叠衬衫测试。
- 自包含传感与端侧算力：每套双持装置（一对硬件 BOM 成本 \$1,930，单手含电池重 1.42 kg，单次充电续航 1.5 h）集成了 RoboSense Airy LiDAR（10 Hz 点云与内置 200 Hz IMU）、全局快门广角 USB 鱼眼相机（800×600 分辨率、30 fps / 30 Hz；论文脚注为 SVPRO AR0234，[GitHub README](https://github.com/AfterQuery-Research/umi-live) 标注型号为 Arducam B0495 AR0234）与运行 Ubuntu Server 24.04 arm64 的 Raspberry Pi 5（配备 64 GB 及以上 microSD 卡）。系统不依赖顶置第三视角相机，依靠腕部超广角鱼眼捕捉全局工作区上下文。
- 供电模块与安全红线：手柄底部卡扣式可拆卸电源盒内置电池、物理开关与 DC-DC 转换器，分别向 Raspberry Pi 5 提供 5 V USB-C 供电与向 Airy 雷达提供 12 V 圆口供电。[硬件安装指南](https://umi-live.github.io/)明确警示禁止边充边用（充电前须关闭电源或拔下 5 V USB-C 与 12 V 供电插头，拔除充电器后再重新上电）。
- 视觉标识与出厂标定：动指滑块上粘贴以 100% 原比例打印并核对 50 mm 刻度线的 ArUco 标签（默认配置 `config/gripper_tags.yaml` 规定左手 Leader / umi1 使用 ID 02、03，右手 Follower / umi2 使用 ID 00、01）。部署前需运行 `./bin/calibrate-pair` 基于 ChArUco 标定板完成鱼眼相机内参标定，并执行 `calibrate_gripper_range.py` 记录闭合与全开物理端点。

#### 2. 双机协同、时间同步与异步入库状态机

- Leader/Follower 热区协同与防漏检门控：如 [GitHub 仓库文档](https://github.com/AfterQuery-Research/umi-live)所述，左手 umi1 作为 Leader（配备单键启停按钮与后置 LCD 状态屏），右手 umi2 作为 Follower。在默认 `LEADER_HOTSPOT_ENABLED=true` 模式下，Leader 通过外接 USB Wi-Fi 适配器建立私网（IP 10.42.0.1），Follower 以自带 `wlan0` 接入（IP 10.42.0.2）并通过 SSH 隧道经 Leader 上传至服务端，无需现场路由基础设施。每次按键启停录制前，双端相机须在连续 5 帧窗口内各自检测到配置的全部 ArUco 标签，任一标签缺失即拒绝录制并在 LCD 屏幕报警提示具体缺失 ID。
- 亚 5 ms 跨设备时间对齐：采集期间双 Raspberry Pi 5 之间采用 Chrony 同步时钟，各 Pi 与其直连的 Airy LiDAR 之间采用 gPTP 对时；相机曝光时间戳映射至 Pi 单调时钟后，服务端进一步对雷达内嵌时间戳与 Pi 侧包到达时间戳拟合仿射映射。入库校验阶段自动剔除同步证据缺失或跨设备时间偏移超过 5 ms 的录制片段。
- 并发异步处理管线：操作员按单键结束一段录制并立即开始下一段的同时，Ubuntu 24.04 x86_64 服务端（支持最多 5 个并发作业）按 `pair -> decode -> GLIM -> gripper -> dataset` 状态机推进：
  - 6-DOF / 6-DoF 位姿重建：解码 LiDAR 与 IMU 数据包后，对左右手分别运行 GPU/CPU 版 GLIM SLAM 重建传感器运动轨迹，并经固定传感器-TCP 偏置转换至夹爪指尖中心（TCP）的 SE(3) 位姿序列（可选 `ALIGNMENT_ENABLED=true` 将双臂轨迹配准至 umi1 度量坐标系）。
  - 爪宽解算与时间轴对齐：基于标定鱼眼模型对两枚 ArUco 标签中心做反投影并结合角距几何解算物理爪宽，缺失帧线性插值并归一化至 [0, 1]。全轨迹以 Leader 相机帧率为基准时间轴，对位置做线性插值、对旋转做四元数球面插值，Follower 视频取不晚于当前时刻的最新帧。
  - 断点续传与云端镜像：已完成阶段写入状态标记以支持中断恢复，通过流完整性与帧数校验后追加写入本地 LeRobot 数据集；若配置了 `HF_REPO_ID` 与 `HF_TOKEN`，自动将数据集与 `raw_episodes/` 原始包镜像至 Hugging Face Hub（推送失败不影响本地数据落盘，且服务端在 1 小时后自动清理冗余配对副本与解码中间包）。

#### 3. 公开数据集结构、遥操作补充与策略微调

- 39.705 小时开源数据集构成：根据 [Hugging Face 数据卡](https://huggingface.co/datasets/brandonyang/umi-live-dataset)，合并后的 LeRobot v3 数据集共包含 3,255 段双臂轨迹、4,288,182 帧双目配对样本（按 30 FPS 双手配对计算，总时长 39.705 小时，只计一次配对时间）。数据集汇总自 4 个上游源且保留原始视频字节流：
  - `brandonyang/dual-lidar-umi-relative`：183 段（168,314 帧），任务标签 `places oranges in the bowl`。
  - `brandonyang/dual-lidar-umi`：115 段（110,269 帧），任务标签 `places oranges in the bowl`（上述两套历史数据源采用各自独立的爪宽校准范围：UMI1 56–125 mm，UMI2 68–119 mm）。
  - `brandonyang/artem-pour-water`：1,444 段（1,975,465 帧），任务标签 `pour water`。
  - `brandonyang/artem-fold-towel`：1,513 段（2,034,134 帧），任务标签 `fold towel`（当前版本已用该 1,513 段源替换早期 33 段 `brandonyang/fold-towel`，并移除 9 段 `artem-fold-shirt`）。
- 状态与动作接口约定：数据集中 `observation.state` 为 14 维浮点向量（左臂 umi1 7 维接右臂 umi2 7 维：相对各自片段起始零位化坐标系的位置 m、SO(3) 旋转矢量 rad 及归一化夹爪开度）。数据卡同时说明存储字段 `action[t]` 是同帧 `observation.state[t]` 的精确拷贝（代码仓 README 另有 12 维位姿增量概念说明）；在论文附录 F 的实际策略训练加载器中，代码按未来动作视野 H=24 构造相对当前查询帧的动作块 `At ∈ R^{H×20}`，单臂每步 10 维由 3 维相对平移、6 维旋转矩阵前两行编码与 1 维绝对夹爪开度组成。
- 靶机遥操作（UMI-Teleop）与 VLA 训练/推理部署：为获取目标本体场景的补充数据，团队将手持夹爪上的 LiDAR 替换为 VIVE tracker 并搭配 Lighthouse 基站实时追踪（低延迟遥操作用于放橙子与划火柴等精细任务），经 I2RT 正运动学与固定法兰-TCP 变换（沿法兰负 z 轴偏置 220 mm）转换至与 UMI-Live 完全统一的相对观测-动作表征。橙子入碗任务训练池共含 296 段 UMI 示范（对应 HF 公开集 183+115=298 段同任务原始源）与 75 段遥操作示范。两款策略均在 Lambda Cloud 远程微调 12,000 步（全局 batch size 32，流匹配 Flow Matching 目标，仅输入双腕鱼眼图像、当前夹爪开度与文本指令，不输入绝对 TCP 位姿或关节角）：π0.5 采用 FP32 全参数微调（峰值学习率 2.5e-5）；MolmoAct2 采用 BF16 下 VLM 骨干 LoRA（rank=64, alpha=16, dropout=0.05）与全量动作专家微调（结合离散动作 token 监督）。推理时远端服务器下发动作块，本地双进程 YAM 客户端经 I2RT 逆运动学校验位姿容差、关节限位与单步位移约束后同步执行。

### 横向对比

真机评测结果汇总（双 i2RT YAM 机械臂，放 6 个橙子入碗，全放进记为成功，10 次试验 / 1 个种子）：

| 策略模型 | 训练条件 | UMI / 遥操作配比 | 更新参数范围 | 成功次数 |
| :--- | :--- | :--- | :--- | :--- |
| MolmoAct2 | 原版发布检查点 | — | 无额外微调 | 0/10 |
| π0.5 | 混合数据微调 | 95% / 5% | 全模型参数（FP32） | 9/10 |
| π0.5 | 混合数据微调 | 90% / 10% | 全模型参数（FP32） | 10/10 |
| MolmoAct2 | 混合数据微调 | 75% / 25% | VLM LoRA + 全量动作专家（BF16） | 8/10 |

论文第 2 节讨论的同类数采与 UMI 路线定位对比（依据论文原始综述口径）：

| 系统 / 数据集 | 采集载体与硬件形态 | 追踪与定位方案 | 论文指出的核心边界或与 UMI-Live 差异 |
| :--- | :--- | :--- | :--- |
| DROID / ABC-130K / BridgeData V2 / ALOHA Unleashed | 实体机器人遥操作站 | 机器人本体运动学与多视角相机 | 每新增采集点须部署或搬运实体机器人、控制及安全设施 |
| 原始 Handheld UMI | 便携式单/双手持夹爪 | 腕部视觉-惯性轨迹重建 | 复现需自行搭建并标定硬件，且需手动执行重建与数据集转换 |
| FastUMI | 便携式硬件与采集工具链 | 硬件无关追踪方案 | 论文列为面向广域部署的早期探索，未集成双臂板载 LiDAR-IMU 与自动化异步入库 |
| UMI-3D | 单臂 LiDAR 中心化手持夹爪 | LiDAR 空间感知与重建 | 论文指出其公开配置为单臂形态，UMI-Live 扩展为双臂协同架构 |
| ActiveUMI / YUBI / HiFi-UMI | 头显+背包算力 / 手指对齐装置 / 头戴双目 | VR 头显、固定/便携架台或头戴双目惯性追踪 | 依赖背包计算机、固定外部支架或头戴设备；UMI-Live 将算力、供电与传感全部集成至双持手柄 |
| RoboPocket | 手机辅助便携采集 | 手机端便携反馈与远程异步微调 | 侧重手机端即时策略反馈，UMI-Live 侧重双臂自包含采集、亚 5 ms 同步与双 YAM 实机推理部署 |

### 核心观点

- ==观点==：本工作台推断，UMI-Live 的工程贡献集中在「单套 \$1,930 可复现自包含 LiDAR-IMU 双持硬件 + 5 ms 门控并发异步入库流水线 + 统一的腕部鱼眼相对动作空间」，通过消除采集现场的机器人与外部动捕依赖，打通了从野外数采到 LeRobot 发布及双 YAM 部署的工程链条；但从实证边界看，当前所有真机高成功率（9/10 至 10/10）均建立在混合 5%–25% 靶机遥操作数据的前提下，且缺少 100% 纯 UMI 数据与纯遥操作基线的独立消融，因此 UMI-Live 现阶段可验证的角色是显著放大少量靶机遥操作数据杠杆（4x–19x）的低成本数据扩增层，其零遥操作跨本体直接迁移能力仍有待多任务、多种子评测验证。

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
