---
title: "高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista"
type: blog_digest
sector: "具身智能"
source: "觅蜂科技 (Maniformer) · arXiv:2609.16684"
published_at: "2026-10-12"
raw_sha256: "9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e"
material_version: "digest-material-9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e@1"
origin_url: "https://arxiv.org/abs/2609.16684"
trigger_source: "具身纪元"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.935
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "MEgo View + MEgoVista", "entity": "Maniformer（觅蜂科技）", "mechanism": "依托标定三目 60 fps 鱼眼头戴终端 MEgo View（配 IMU）通过双立体基线锁定物理米制尺度，结合佩戴者手部消歧、TriVP 虚拟平面立体深度与 MANO 时空生理优化输出 4D 伪标签", "metric_or_tradeoff": "手指姿态 PA-MPJPE-p 达 4.29 mm、头部 ATE 0.65-2.83 mm，但未对齐绝对手腕空间误差 CT-p 仍达 14.30 mm 且仅测试室内短序列", "source_url": "https://arxiv.org/abs/2609.16684"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "MEgoVista 青瞳 26 相机动捕审计", "entity": "Maniformer（觅蜂科技）", "mechanism": "在 26 镜头 120 Hz 青瞳（Chingmu）独立光学动捕审计下按漏检误检扣分原则，对比 HaWoR、Dyn-HaMR、ORB-SLAM3 与 DROID-W 评估指态、绝对腕距与头部轨迹精度", "metric_or_tradeoff": "手部检测 F1 达 1.00 且多人同框未误认旁手，但商业动捕手部求解器在激烈抓握时自身存在漂移且未测双腕相机联合误差", "source_url": "https://arxiv.org/abs/2609.16684"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "MEgoDeploy GPU 标注管线", "entity": "Maniformer（觅蜂科技）", "mechanism": "通过 FP16 TensorRT 融合网络与 FP32 几何 C++ 鱼眼核、常驻 GPU 缓冲池及 10 槽交错多作业调度实现离线 4D 数据标注重建管线加速", "metric_or_tradeoff": "RTX 5090 上 GPU 利用率从 34.1% 升至 80.3%、端到端提速 14.05 倍至 0.79 倍实时速度，属离线标注产线而非低延迟实时流推理", "source_url": "https://arxiv.org/abs/2609.16684"}]
---

<a id="digest-9266aa5607776fc8"></a>
# 高精度还原指尖细节 觅蜂科技提出4D数据重建框架MEgoVista

2026-10-12 · 觅蜂科技 (Maniformer) · arXiv:2609.16684 · 有来源缺口

[本地原件归档](../../../raw/9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e) · 固定材料版本 `digest-material-9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e@1` · [一手原站](https://arxiv.org/abs/2609.16684)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==MEgoVista 是什么（核心定义）==：MEgoVista 是觅蜂科技（Maniformer）提出的离线多视角第一视角 4D 运动重建框架，配套自研头戴采集硬件 [MEgo View](https://www.maniformer.ai/en/mego) 与 GPU 批处理管线 MEgoDeploy，利用标定双目基线初始化物理尺度、广义相机冻结内参约束与三鱼眼虚拟平面立体深度，在无动捕房和桌面预设限制的野外作业场景中，将双臂 MANO 手部轨迹与 6-DoF 头部轨迹联合重建至同一重力对齐的米制世界坐标系，解决单目先验尺度失真、多人场景手部归属混淆与遮挡漂移问题。
- 背景与归属：由上海觅蜂科技（Shanghai Maniformer Embodied Intelligence Technology Co., Ltd.，创始人兼董事长、CEO 姚卯青，获中国电信、红杉中国、国方创投投资）团队发布于 [arXiv:2609.16684](https://arxiv.org/abs/2609.16684)（v3 标注日期 2026 年 10 月 22 日，版权归属 Maniformer，通讯作者为 Maoqing Yao，Project Leads 为 Li Liu 与 Maoqing Yao，Contributors 含 Jiangong Xiao、Zhiwen Hou 等，Academic Advisors 列为 Weihuang Chen、Hongbin Sun 与 Jinli Suo）；配套硬件 MEgo View 与 MEgo Gripper 参数发布于 [Maniformer MEgo 官方页面](https://www.maniformer.ai/en/mego)。该研究服务于公司自研数采硬件与 Data Marketplace 商业闭环的数据生产基础设施。
- 核心实证与边界：
  - 量化实测结果：在 26 相机 120 Hz Chingmu 光学动捕场（60 fps 录制、PTP 硬件时间同步、手部 15 标记点解算、头戴刚性标记簇手眼变换 X_hc 经独立棋盘格验证静态重投影均值 0.62–1.25 px、动态 0.83–2.51 px）双日数据集（Session 1 共 22 段、Session 2 共 20 段，最长片段 104.3 s）上，MEgoVista 头部稳态 ATE RMSE 分别为 2.83 mm（Session 1，全段 2.87 mm）与 0.65 mm（Session 2，全段 0.75 mm），旋转误差 0.160° 与 0.262°，拟合尺度偏差 |s - 1| 均值 0.0120 与 0.0048 且零丢帧；双手检测 Precision / Recall / F1 均为 1.00，指节形态误差 PA-MPJPE-p 降至 4.29 mm，相机系腕部绝对位置误差 CT-p 降至 14.30 mm，2D 端点投影误差 EPE-P 为 9.90 px，时序抖动 Jitter 为 1.11 mm/frame²。在 9 段总长 278.81 s 视频的 10 槽位 RTX 5090 集群评测中，MEgoDeploy 将端到端处理时间由 3094.1 s 降至 220.2 s（加速 14.05×，耗时降幅 92.9%，视频与处理耗时比由 1:11.097 优化为 1:0.790），平均 GPU 利用率由 34.1% 升至 80.3%，385 帧核心前向传递单任务耗时由 10.191 s 压缩至 2.991 s（加速 3.41×）且保持检测 F1 = 1.00。
  - 实验条件与实证边界：① 动捕精度验证仅覆盖室内 30–104.3 s 短片段，且仅评估头戴 3 颗鱼眼相机（MID / LEFT / RIGHT），尚未检验 [MEgo 官方规格页](https://www.maniformer.ai/en/mego) 所列双腕广角相机与头部 7 相机全通道联合重建误差，也未量化室外无回环长距离漂移与下游真机策略训练增益；② Chingmu 手部骨骼真值依赖厂商解算器，虽已用冻结指节低于 0.02 mm/frame（正常 0.2–1.4 mm/frame）、跳变超过 6× 基线、指尖与标记距超过 40 mm（正常 10–20 mm）三项规则剔除离散错误，慢速解算漂移仍计入算法端误差；③ 论文 3.1 与 3.3 节标注 MEgo View 集成 500 Hz IMU，而官网规格页标称为 1000 Hz 车规级 9 轴 IMU（原型与量产版本差异未作说明），且官网未披露 MEgo View / MEgo Gripper 终端售价、MEgoDeploy 单小时云端推理算力折旧成本及代码/模型开源计划。

> 口径与利益披露：本摘要全部技术细节与数据均直接采信自 [arXiv:2609.16684](https://arxiv.org/abs/2609.16684)（Maniformer 版权论文）与 [Maniformer MEgo 官方规格页](https://www.maniformer.ai/en/mego)。动捕基准采集、开源基线（ORB-SLAM3、DROID-W、MASt3R-SLAM、Dyn-HaMR、HaWoR、HaPTIC）复跑及 RTX 5090 吞吐测试均由 Maniformer 研究团队完成，暂无第三方独立复现；MEgoVista、MEgo View 与 MEgoDeploy 均为 Maniformer 商业数采与数据市场体系核心组件。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 1: The MEgoVista pipeline. A raw recording enters at the left. MEgoVista— gene…](assets/auto_pdf_9266aa56_fig1.webp)
![原论文 p.7 · Figure 2: Validation of the motion-capture-to-camera transform. Left: projected corne…](assets/auto_pdf_9266aa56_fig2.webp)
![原论文 p.9 · Figure 3: Qualitative comparison on in-the-wild recordings. Top: rapid hand motion; m…](assets/auto_pdf_9266aa56_fig3.webp)
![原论文 p.12 · Figure 4: The MEgoVista pipeline with MEgoDeploy production branch. Base MEgoVista (…](assets/auto_pdf_9266aa56_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 多视角采集硬件：MEgo View 与 MEgo Gripper 规格边界

根据 [arXiv:2609.16684](https://arxiv.org/abs/2609.16684) 第 3.1 节，MEgoVista 离线重建管线直接消费头戴装置 MEgo View 采集的 60 fps 高分辨率全局快门（Global Shutter）鱼眼视频与同步惯性数据。论文实验仅启用头戴三颗鱼眼相机（中央相机 MID 及左右标定立体对 LEFT、RIGHT）与 500 Hz IMU；而在 [Maniformer MEgo 官方页面](https://www.maniformer.ai/en/mego) 给出的完整商用规格中，MEgo View 扩展为 300°+ 全景视角、7 路 2M@60fps RGB 输出（头部 3× 鱼眼 + 1× 双目立体相机、左右手腕 2× 广角近距相机），配备 1000 Hz 车规级 9 轴 IMU、2 小时热插拔电池、Wi-Fi 6 / USB 3.0 及亚毫秒级多设备无线时间同步。官网同时列出协同两指夹爪终端 MEgo Gripper（标准版 540 g / Ultra 版 587 g，2.5 小时续航，200° 鱼眼视场角，2M@60fps，可选快换 3D 视触觉阵列，空间分辨率 1.6 mm、力分辨率 0.05 N），两者均定位为可独立或协同运行的无本体（embodiment-free）数据采集前端。

#### 2. 头部位姿追踪（Motion Tracking）：广义相机、标定尺度初始化与后置重力对齐

第一视角头部运动以旋转为主、帧间平移微弱，传统单目 SfM（如 COLMAP）无法观测物理尺度，而在线 VIO（如 ORB-SLAM3）在约 30 s 短生产片段的开头初始化阶段易引入显著暂态误差。MEgoVista 第 3.3 节通过三步几何设计固定物理基准：
- Rig-Constrained Incremental Reconstruction（刚性广义相机增量重建）：将同时间戳的三颗鱼眼图像封装为单个 Rig Frame 并建模为一个广义相机（generalised camera），共享同一 Kannala–Brandt（KB）鱼眼模型并在优化中冻结内外参。关键帧筛选采用惯性-视觉分工：陀螺仪角速度与加速度计能量负责提名候选关键帧以捕捉快速转头，随后由 Lucas–Kanade 光流跟踪上一关键帧剔除静止帧与弱跟踪帧；建图与定位分离，仅关键帧进入 COLMAP 增量建图并冻结地图，非关键帧通过纯位姿 PnP 定位。
- Calibrated-Stereo Metric Initialisation（标定双目尺度初始化）：同帧左右图像对因基线刚性固定在广义相对位姿中存在退化，且自动选帧易挑中纯旋转片段导致数个数量级的尺度偏差。系统在关键时间戳对左右视图特征匹配，基于出厂标定外参以直接线性变换（DLT）三角化并经 Levenberg–Marquardt（LM）精修，直接构建具有真实基线尺度的首个注册 Rig Frame。
- Post-Hoc Inertial Gravity Alignment（后置惯性重力对齐）：为防止 IMU 积分漂移反过来破坏视觉捆绑调整（BA）的几何精度，500 Hz 惯性流不参与联合优化，而是在视觉重建完成后读取，按 | ||a|| - g | 权重衰减剧烈加减速时段并经 RTS 平滑滤波，输出单一全局旋转矩阵将轨迹对齐至初始时刻的重力垂直坐标系。

在 Chingmu 动捕基准上（手眼对齐且尺度固定为 1，不同于 evo 默认相似变换），ORB-SLAM3（经离线全序列 BA 与逐帧重注册精修）去除前 5 s 暂态后 Session 1 ATE RMSE 下降 1.15 mm（由 3.27 mm 降至 2.12 mm），而 MEgoVista 全段 2.87 mm 与稳态 2.83 mm 仅相差 0.04 mm，证明无惯性初始化的离线双目冷启动消除了短片段开头的暂态漂移；Session 2 中 MEgoVista 全段（0.75 mm）与稳态（0.65 mm）均优于精修版 ORB-SLAM3（1.00 mm / 0.92 mm）。同组约 40 s 片段的端到端运行耗时对比中，MEgoVista 单片段平均需 206.0 s，分别比 DROID-W（627.5 s）与 MASt3R-SLAM（715.4 s）快约 3.0× 与 3.5×，且后者在 Session 1 分别出现 4/22 片段严重尺度崩溃（SE(3) ATE 均值 395 mm）与 1/22 片段丢帧、全余集尺度低估至 0.23–0.66×（ATE 121.59 mm）的失效现象。

#### 3. 双手 4D 重建（HANDSTAGE）：佩戴者归属判别、三鱼眼虚拟平面深度与全序列 MANO 优化

针对现有方案（WiLoR、HaMeR、HaWoR、Dyn-HaMR、HaPTIC）依赖单目学习深度（UniDepthV2 / UniK3D）导致尺度仅作为先验而非物理测量、以及无法区分佩戴者与旁观者手部的缺陷，MEgoVista 第 3.2 节构建三阶段流水线：
- Ego-Aware Hand Detection 与初始化：端到端检测器在定位同时联合预测左右手属性（handedness）与归属（ownership），在美甲交互等多人双手近距离交叠场景中过滤旁观者手部（Dyn-HaMR 因将旁观者误检为佩戴者导致 Precision 降至 0.73、HaPTIC 直接失效），随后用轻量级跟踪器稳定跨帧 ID，并由类 WiLoR / HaMeR 回归器产生每帧相机系 MANO 姿态与形状初值。
- Tri-Fisheye Virtual-Plane（TriVP）米制深度估计：针对头戴大视角鱼眼外围极线矫正严重畸变的痛点，系统以中央 MID 相机分别与 LEFT、RIGHT 组成两组宽基线立体对，构造以基线方向为 e1 轴、双光轴角平分线为 e3 轴的公共旋转虚拟矫正平面（吸收三轴安装偏差并最大化公共视场），输入至支持无畸变极线域泛化的 FoundationStereo 生成稠密深度图与匹配概率体置信度；两路深度在 MID 公共视场内按置信度仲裁融合，再经 KB 鱼眼模型反投影至 MID 原始像素网格，提供物理米制腕部深度锚点。
- Full-Sequence Hand Motion Optimization（全序列双手联合优化）：先依据检测置信度、深度有效性与离散度、关节张开度、骨长比一致性及左右手一致性过滤噪声帧，再在世界系下联合求解双臂完整 MANO 轨迹。目标函数包含三类项：① 观测约束，包括按手部包围盒面积归一化的 2D 关键点重投影残差 Lreproj（防止远景手部权重被近景压制）、TriVP 腕部深度约束 Lsdepth 及姿态初值锚定 Lpose；② 3D 时序连续性，包括根轨迹二阶平滑 Lsmooth、抑制单次剧烈运动离群的 Huber 根速度/角速度项 Lwrootvel 与 Lwrootang、以及抑制单帧抖动的指节速度项 Lfingervel；③ 生物力学可行域，采用可微 C¹ relu² 软势垒近似 MS-MANO 与 BioPR 的肌腱关节硬约束，包含关节活动范围 Lrom、输出空间弯曲限位 Lbend 与生理角速度上限 Lomega。

在评估覆盖率敏感协议下，MEgoVista 将指节形态误差 PA-MPJPE-p 压低至 4.29 mm（较最强基线 HaWoR 的 16.30 mm 降幅约 73.7%，论文摘要约称 70%；相较 Dyn-HaMR 的 49.18 mm 降低一个数量级），相机系腕部绝对位置误差 CT-p 降至 14.30 mm（较 HaWoR 的 46.70 mm 降低 69%，Dyn-HaMR 为 184.38 mm），2D 端点投影误差 EPE-P 由 83.10 px 降至 9.90 px（缩小 8.4×），时序抖动 Jitter 降至 1.11 mm/frame²（仅为 Dyn-HaMR 3.50 的 1/3.2、HaWoR 16.71 的 1/15）。

#### 4. 工业级吞吐栈：MEgoDeploy 四柱工程加速

为弥合实验室 PyTorch 原型与万级片段预训练伪标签生产的吞吐差距，论文第 5 节引入 MEgoDeploy，在不改动数学目标函数与重建精度的前提下实施四项优化：
- 分层核函数加速：将手部检测、FoundationStereo 与 MANO 回归网络编译为 FP16 TensorRT 引擎并做算子融合（385 帧核心前向耗时从 10.191 s 降至 7.203 s），而几何求解器、尺度约束与解剖正则保留 FP32 精度；鱼眼矫正、多视角重投影与 MANO 正则进一步重写为 C++ 热路径核函数并与 CPU I/O 重叠，将单任务核心耗时压至 2.991 s（提速 3.41×）。
- GPU 内存与数据链路优化：预分配持久化的鱼眼矫正图与中间张量显存池，同台 MEgo View 设备的内参、外参与矫正矩阵单次上传复用，仅回传紧凑的 MANO 参数、6-DoF 头部轨迹与逐帧质量指标。
- 交错式多任务集群调度：TensorRT 引擎作为常驻模型池驻留显存，消除重复反序列化与 CUDA 上下文重建；当单个片段阻塞于 CPU 解码或 I/O 时，调度器立即派发就绪任务填补 GPU 空闲周期，将平均 GPU 利用率由 34.1% 拉升至 80.3%。
- 速度-精度闭环回归：每次变更均通过 NVML 剖析时延与显存占用，并在保留动捕集上自动审计头部位姿 ATE RMSE、PA-MPJPE-p、|s - 1|、检测 F1 与 Jitter，出现质量退化即拦截合并。

在 9 段总计 278.81 s 视频、使用 tmpfs 输出的 10 槽位 RTX 5090 集群评测中，MEgoDeploy 端到端总耗时从串行基线（CPU VIO + 原版 handpose）的 3094.1 s 降至 220.2 s（提速 14.05×，耗时减少 92.9%），实现低于视频本身时长的准实时批处理吞吐（1:0.790 vs 1:11.097）。论文第 5.7 节同时指出其工程权衡：该加速比高度依赖高并发作业队列饱和，轻负载下利用率会回落；定制 TensorRT 与 C++ 算子增加了架构迭代的回归测试成本；且管线仍为离线批处理，不面向实时流式推理。

### 横向对比

#### 1. 头部 6-DoF 轨迹精度对比（Chingmu 26 相机 120 Hz 动捕基准，尺度固定为 1 手眼对齐）

| 测试批次与方法 | 有效片段 n | 窗口 | ATE RMSE (mm) | 旋转误差 (deg) | RPE@1s (mm / deg) | 拟合尺度 | 备注与失效模式 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Session 1 · ORB-SLAM3 (离线精修) | 22 | full / steady | 3.27 / 2.12 | 0.184 / 0.154 | 3.77/0.219 · 2.64/0.188 | 0.9923 / 0.9945 | steady 剔除前 5 s 惯性初始化暂态（降 1.15 mm） |
| Session 1 · DROID-W | 18 (剔除 4/22) | full | 26.18 | — | — | 0.8608 | 4/22 片段严重尺度失真（0.80–2.68×，SE(3) ATE 395 mm）；40 s 均值耗时 627.5 s |
| Session 1 · MASt3R-SLAM | 21 (剔除 1/22) | full | 121.59 | — | — | 0.5268 | 1/22 丢帧，其余 21 段全数尺度低估（0.23–0.66×）；40 s 均值耗时 715.4 s |
| Session 1 · MEgoVista (离线) | 22 | full / steady | 2.87 / 2.83 | 0.158 / 0.160 | 3.66/0.194 · 3.67/0.196 | 1.0118 / 1.0117 | 无丢帧，40 s 均值耗时 206.0 s（提速 3.0× / 3.5×） |
| Session 2 · ORB-SLAM3 (离线精修) | 20 | full / steady | 1.00 / 0.92 | 0.260 / 0.263 | 1.34/0.308 · 1.29/0.317 | 1.0008 / 1.0026 | — |
| Session 2 · MEgoVista (离线) | 20 | full / steady | 0.75 / 0.65 | 0.258 / 0.262 | 1.06/0.307 · 1.04/0.316 | 0.9951 / 0.9969 | 稳态误差低于 ORB-SLAM3 |

#### 2. 第一视角双手 4D 重建对比（同段 Chingmu 动捕数据集重跑评测）

| 方法 | 检测 Precision ↑ | 检测 Recall ↑ | 检测 F1 ↑ | PA-MPJPE-p (mm) ↓ | CT-p (mm) ↓ | EPE-P (px) ↓ | Jitter (mm/frame²) ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Dyn-HaMR | 0.73 | 1.00 | 0.84 | 49.18 | 184.38 | 96.42 | 3.50 |
| HaWoR | 0.96 | 0.99 | 0.98 | 16.30 | 46.70 | 83.10 | 16.71 |
| HaPTIC | — | — | — | — | — | — | — |
| MEgoVista (Ours) | 1.00 | 1.00 | 1.00 | 4.29 | 14.30 | 9.90 | 1.11 |

注：HaPTIC 在论文多人采集场景中未能生成有效输出；对比现有数据集路线，ARCTIC 与 Assembly101 受限于固定动捕棚体积，EgoDex（使用 Apple Vision Pro 采集 820 小时双手操作）受限于预设桌面且未对照独立外部动捕验证，Ego4D 缺乏米制 3D 手部标注，MEgoVista 填补了非受控野外场景下带独立动捕审计的米制 4D 标注路径。

### 核心观点

- ==观点==：本工作台推断，MEgoVista 与 MEgoDeploy 的核心工程价值体现在以标定双目基线锁死物理米制尺度、以广义相机冻结内参抑制旋转主导场景漂移，并以 26 相机动捕参考真值审计与 TensorRT 交错调度将离线科研管线推进至准实时批处理吞吐（0.79 倍视频时长）；但在腕部双广角联合精度、室外长程无回环漂移、端到端云端推理算力折旧成本及下游机器人策略迁移收益尚未公开实测前（当前动捕基准仅覆盖室内 30–104.3 s 头戴三鱼眼片段），该采集体系作为具身基础模型规模化预训练主数据源的真实单位经济性与泛化边际仍有待进一步验证。

---

## 原文摘录与一手信源存证

> 第一视角（Ego）视频让数据采集从专业场地走进真实生活和工作，成为具身智能预训练的重要数据来源。但拍下操作，并不意味着就能获得具身模型预训练所需的4D数据，系统还需要准确辨认佩戴者的双手、还原手指的弯曲姿态，并测量手在空间中的移动距离。
> — 原文摘录，PDF p.1；证据 `digest-material-9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e-excerpt-1@1`

> ”，用以将Ego视频更精准地转化为4D数据。论文实验结果显示，MEgoVista在Ego视频上具备较高的重建精度，可将无需预先布置场景的第一视角录制数据，有效转化为具有真实尺度的双手动作和头部运动轨迹。
> — 原文摘录，PDF p.1；证据 `digest-material-9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e-excerpt-2@1`

> 通过独立动捕系统测评和真实场景对比，研究团队检验了MEgoVista的重建精度与跟踪表现。结果显示，经位置、朝向和尺度对齐后，MEgoVista的手指姿态误差为4.29毫米，低于HaWoR的16.30毫米和Dyn-HaMR的49.18毫米；动作抖动指标为1.11毫米／帧²，也低于两种对比方法。在制作奶茶、美甲和给宠物洗澡三个真实场景的画面对比中，MEgoVista整体跟踪更稳定，在美甲场景中也是三者中唯一正确区分佩戴者与顾客双手的系统。
> — 原文摘录，PDF p.1；证据 `digest-material-9266aa5607776fc89cfb230a55e2e5d790efda66396e5f8dae704056fa35702e-excerpt-3@1`

一手材料：

- \[2609.16684\] MEgoVista: Multi-view Ego-aware Motion Estimation for Metric 4D Hands and Head in the Wild · MEgoVista authors · [原站](https://arxiv.org/abs/2609.16684) · [主体档案：Jiangong Xiao](../entities/people/Jiangong%20Xiao.md) / [主体档案：Maniformer (觅蜂科技)](../entities/companies/Maniformer%20%28%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%29.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1fIYN8LpxR94H60t9Xtb0kcngcbS2z1mr/view?usp=drivesdk)
  材料版本 `digest-material-41d9198cfd5853a326d21dc71c7dc29adafc5117a8135e33899f13c1dd98c9dc@3`；获取方式 `http_pdf`。
  > Learning manipulation from human video requires high-fidelity hand-motion re- construction in metric units. — PDF p.1
  > Egocentric video has become a central data source for embodied AI. — PDF p.1
- MEgo Series | Maniformer (MEgo Gripper & MEgo View Core Parameters) · Maniformer (觅蜂科技) · [原站](https://www.maniformer.ai/en/mego) · [主体档案：Maniformer (觅蜂科技)](../entities/companies/Maniformer%20%28%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%29.md) · [本地原件](../../../raw/aa0c51fd5412303c80491c29d413d3647ca5280d612eff388a803a7d8e5109a2)
  材料版本 `digest-material-aa0c51fd5412303c80491c29d413d3647ca5280d612eff388a803a7d8e5109a2@1`；获取方式 `http_full_text`。
  > The MEgo Gripper is a high-precision data acquisition gripper specially designed for robotic arm end-effectors. — 原文提取
  > The MEgo View is the industry's first dual-perspective high-fidelity data acquisition device. — 原文提取

归属与范围：完成一手信源核验与补充：复用 arXiv:2609.16684v3 (2026-10-22) 完整论文并抓取 Maniformer 官网 MEgo 系列硬件规格页(https://www.maniformer.ai/en/mego)文本快照；核实 26 台青瞳 Chingmu 动捕下的 PA-MPJPE-p (4.29 mm)、未对齐腕部距离误差 CT-p (14.30 mm)、头部轨迹 ATE RMSE (0.65–2.83 mm) 及 MEgoDeploy 14.05x 加速指标；揭示论文 500 Hz IMU 与官网 1000 Hz IMU 标注差异及非对齐 CT-p 物理误差，保留学术合作单位官网交叉核验缺口。

来源缺口：

- `pending_verification`：arXiv:2609.16684v3 全文版权归属 Maniformer 且仅测试头戴 3 颗鱼眼相机在室内 Chingmu 动捕房 30–104 秒片段中的精度，未披露官网 MEgo View 配套双腕广角相机的联合重建误差、室外无回环长距离漂移以及 MEgoDeploy 开源或对外 API 定价计划；另中文报道所称联合西北工业大学与西安交通大学，arXiv PDF 正文中未明文标注两校单位全称（仅列学术顾问 Weihuang Chen、Hongbin Sun、Jinli Suo）。
- `not_disclosed`：论文 3.1 节与 3.3 节标明 MEgo View 集成 500 Hz IMU，而 Maniformer 官网产品规格页标称为 1000 Hz 车规级 9 轴 IMU，且官网未披露 MEgo View / MEgo Gripper 的终端硬件售价及 MEgoDeploy 单小时云端推理电费/折旧成本。
- `unverified_claim`：实体关系入库跳过 (Maniformer (觅蜂科技) --produces--\> MEgoVista)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (Maniformer (觅蜂科技) --produces--\> MEgo View)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (Maniformer (觅蜂科技) --produces--\> MEgoDeploy)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-9266aa5607776fc8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
