---
title: "MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators"
type: blog_digest
sector: "具身智能"
source: "arXiv:2611.29913 · CMU (MoMa-NMP)"
published_at: "2026-11-23"
raw_sha256: "56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4"
material_version: "digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4@1"
origin_url: "https://arxiv.org/abs/2611.29913v1"
trigger_source: "Deepak Pathak"
trigger_url: "https://arxiv.org/abs/2611.29913v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.6552
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "MoMa-DemoSmith", "entity": "Carnegie Mellon University (CMU)", "mechanism": "分两阶段合成房间级轨迹：先将 cuRobo 碰撞边距放宽至 4 mm 与 6 倍底盘速度上限做 40 Hz 全局寻路，再以 Geometric Fabrics 按 60 Hz 追踪未来 5 个全身关节路点生成高间隙动作块。", "metric_or_tradeoff": "累计生成 6,658,695 条全局轨迹（465.4 条/GPU-h 生成、36k/GPU-h 标注），使 BC 成功率从 47.0% 升至 64.8%", "source_url": "https://arxiv.org/abs/2611.29913v1"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "MoMa-NMP", "entity": "Carnegie Mellon University (CMU)", "mechanism": "8.70M 参数 PointNet++（12,288 点采样至 256 token）接 10 层编码/6 层解码 Transformer，输入左右乘 SE(3) 相对末端位姿差预测 5 步 10-DoF 增量，经 BC 与 16k 并行环境 Fabrics 特权蒸馏。", "metric_or_tradeoff": "仿真 9,937 题达 87.0%（BC-only 64.8%），真机 12 Hz 重规划 80 试达 77.5%；全遮挡矮障与未见椅子仍易碰撞", "source_url": "https://arxiv.org/abs/2611.29913v1"}]
---

<a id="digest-56516ec8569ee622"></a>
# MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators

2026-11-23 · arXiv:2611.29913 · CMU (MoMa-NMP) · 有来源缺口

[本地原件归档](../../../raw/56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4) · 固定材料版本 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4@1` · [一手原站](https://arxiv.org/abs/2611.29913v1)


<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Fig. 1. MoMa-DemoSmith demonstration generation. (1) We generate diverse scenes with…](assets/auto_pdf_56516ec8_fig1.webp)
![原论文 p.4 · Fig. 2. MoMa-NMP combines point-cloud representations with the current robot state an…](assets/auto_pdf_56516ec8_fig2.webp)
![原论文 p.6 · Fig. 3. MoMa-NMP plans collision-free trajectories between compartments in large scen…](assets/auto_pdf_56516ec8_fig3.webp)
<!-- primary-visual-gallery:end -->

## 观点

- ==观点==：==在部分观测移动操作规划上，神经运动规划首次于真实未见场景大幅反超传统规划器==（真机 77.5% vs cuRobo 28.8%）。
- ==定义==：==MoMa-NMP 是 PointNet++ 与 Transformer 驱动的 12 Hz 运动规划器==，由 DemoSmith 合成 666 万条轨迹训练。
- 背景与归属：CMU Adam Kan、Deepak Pathak 2026-11-23 发布（场景与利益：学术预印本，无商业绑定）。

## 两段式数据管线：MoMa-DemoSmith 如何解决房间尺度轨迹合成难题

房间尺度的移动操作规划要求机器人同时协调 3 自由度全向底盘与 7 自由度机械臂穿越窄道、绕过立柱并进出抽屉、微波炉、橱柜或货架等受限腔室（compartments）。传统单一规划器在严格碰撞和运动学约束下难以兼顾长程绕障探索与轨迹平滑度，MoMa-DemoSmith 将数据生成拆解为「宽松全局寻路 + 局部高间隙精修」两阶段：

### 1. 程序化场景构造与端点采样
- 场景拓扑与障碍物：每个环境由 1 至 7 张桌面（单桌占地 0.8–1.0 m × 1.2–1.7 m，含货架、抽屉、微波炉、洗碗机、柜体及立方杂物）按线形（概率 0.33，1–3 桌、间距 1.3–1.6 m）、内向圆形或外向圆形（3–7 桌）排列，每张桌面以 0.33 概率邻近增设高 0.15–1.5 m、宽 0.06–0.2 m 立柱。
- 腔室起点与终点：末端执行器（EEF）起止位姿以 0.95（起点）与 0.75（终点）高概率采自内缩 8 cm 的封闭腔室内（其余取自自由空间），再用 cuRobo 40/80 种子碰撞感知逆运动学（IK，位置容差 5 cm）叠加 RMP 姿态正则化求解无碰撞目标构型，并令底盘朝向目标桌面使深度相机对准周边几何。

### 2. cuRobo 全局路径发现与 Geometric Fabrics 动作标注
- 全局后端选型（表 XIV）：在 120 个场景 3,840 题并行吞吐基准测试（12 s 超时，RTX 4090 + Threadripper 3960X）中，cuRobo（8 进程）虽单题求解率（28.4%）低于 OMPL RRTConnect（40 进程 48.9%），但有效轨迹产出吞吐达 3.056 条/s，为 RRTConnect（1.642 条/s）的 1.86 倍（AIT* 0.839、ABIT* 0.755、BIT* 0.698、Informed RRT* 0.547 条/s）。
- 宽松约束寻路与 Fabrics 60 Hz 重采样：global planning 阶段将 cuRobo 碰撞球缓冲收窄至 4 mm，并将全向底盘线速度上限放宽至真实硬件 6 倍（1.5 m/s、偏航 5 rad/s、加速度 15 m/s^2、加加速度 500 m/s^3），以 40 Hz 采样全局路点；随后在每个路点上初始化 16 自由度 Geometric Fabrics 控制器（含 3 维底盘、7 维 Franka 关节及固定姿态的 6 维相机臂），将未来 5 个全关节空间路点（不同于 M_pi_Nets 仅给末端目标的混合规划器）依次喂入 Fabrics 并以 60 Hz 推演 5 步，导出高障碍物间隙且抑制过大底盘速度的 5 步动作块。
- 生产吞吐与规模（Appendix C-E）：在 4 张 RTX A5000（8 worker）上，全局生成稳态吞吐达 465.4 条/GPU-h，单卡 Fabrics 标注吞吐约 36,000 条/GPU-h（9.28–10.28 条/s，有效目标槽位率 98.1%–98.2%），最终构建出 6,658,695 条全局轨迹语料。

## 策略架构与两阶段训练：相对 SE(3) 表征与特权在策略蒸馏

### 1. 点云编码与无世界坐标相对目标表征
- 硬件平台与观测：实验平台由改装 TidyBot++ 全向移动底盘、Franka Emika Panda 7 轴机械臂、固定构型的 LEAP Hand（不执行抓放），以及机载 RealSense 深度相机与 LiDAR 构成。仿真中通过 GPU 光栅化深度相机与角分辨率 LiDAR 渲染模拟遮挡，将感知到的场景点云与已知机器人本体采样点合并为 12,288 点（4 维 XYZ + 二进制本体标记），输入 PointNet++（256 中心、半径 0.1 m、64 邻域、局部 MLP [4, 64, 64, 64]）压缩为 256 个 128 维 token。
- 架构规模与相对变换（表 X）：策略源自 IMPACT 架构，包含 10 层 Transformer 编码器（宽度 128、8 头、FFN 2,048）与 6 层解码器（FFN 1,024），总可训练参数 8,696,082 个，预测未来 5 步 10-DoF 全身相对偏移（3 维底盘 x/y/yaw + 7 维 Franka 关节，均相对于当前查询时刻机器人底盘坐标系，不输入绝对世界位姿）。状态分支在关节角 7D 之外，同时输入当前与目标 EEF 位姿 C、G 及左右乘 SE(3) 差值 Delta_base = G C^-1 与 Delta_eef = C^-1 G（各编码为 9D 6D旋转+3D平移向量）。

### 2. 行为克隆（BC）与 16,384 并行环境特权蒸馏
- 阶段一 Behavior Cloning（表 XI）：在 6.66M 轨迹上以均方误差（MSE）与 AdamW（lr 5e-4、bfloat16 混合精度、360,301 步更新）训练基座策略，起止端最受限的各 20 个时间步采用 2 倍过采样权重。纯 BC 策略在长程受限任务上仍易因误差累积偏移进未知状态。
- 阶段二 Privileged On-Policy Refinement：在 8 张 RTX A6000（16,384 个并行 60 Hz 轻量运动学仿真环境，2,048 环境/GPU）中，冻结 BC 检查点以生成全局意图 5 步动作块，再由掌握真值环境几何的 Geometric Fabrics 作为特权教师依次纠偏这 5 步动作（目标 0.10 m 与 30° 内切换 EEF 吸引锁，发生碰撞即屏蔽该步及后续动作监督），经 10 轮教师主导、10 轮线性过渡至学生自采（共 23 轮、13,800 次更新、lr 5e-5）蒸馏至仅凭局部点云的部署学生策略。

## 仿真与真机实验对比：87.0% 仿真与 77.5% 未见实景表现

以下对比 MoMa-NMP 与各主流基准在仿真 9,937 题、M2Diffuser 基准 891 题及 10 个未见真机场景 80 次试验中的结果（成功标准除 M2Diffuser 外均为末端距目标 1 cm、15° 以内且无先导环境碰撞）：

| 评测基准与方法 | 观测与先验条件 | 总体成功率 (%) | 腔室到腔室 / 复杂场景 (%) | 环境碰撞率 / 备注 |
| :--- | :--- | :--- | :--- | :--- |
| 仿真 9,937 题：MoMa-NMP (BC only) | 局部深度+LiDAR 渲染点云 | 64.8 | 腔室 56.6 / 4桌以上 60.4 | 碰撞 34.1（1桌 73.2 -> 7桌 57.3） |
| 仿真 9,937 题：MoMa-NMP (完整两阶段) | 局部深度+LiDAR 渲染点云 | 87.0 | 腔室 84.4 / 4桌以上 85.1 | 碰撞 12.3（1桌 90.3 -> 7桌 84.2） |
| 仿真 9,937 题：Geometric Fabrics | 真值几何（反应式） | 17.2 | 腔室 10.4 / 4桌以上 10.4 | 碰撞 81.9（1桌 35.3 -> 7桌 6.6） |
| 仿真 9,937 题：cuRobo | 真值几何 + 8 预计算目标 + 3 s | 46.9 | 腔室 45.6 / 4桌以上 48.3 | 碰撞 0.0（12 s 1目标仅 36.1） |
| 仿真 9,937 题：OMPL RRTConnect | 真值几何 + 8 预计算目标 + 60 s | 85.3 | 腔室 83.9 / 4桌以上 84.8 | 碰撞 0.0（平均耗时 12.5 s/题） |
| M2Diffuser 891 题：MoMa-NMP (零样本) | 局部点云（无微调） | 76.0 | 无视碰撞达标率 87.3 | 评测容差 4 cm / 20° |
| M2Diffuser 891 题：M2Diffuser (官方) | 真值完整点云 | 23.2 | 无视碰撞达标率 27.8 | 官方已发布模型 |
| 真机 80 试（10 场景 20 任务）：MoMa-NMP | 12 Hz 在线局部观测重规划 | 77.5 (62/80) | 16/20 胜 cuRobo，17/20 胜 RRT | 18 次失败全部为碰撞（盲区与椅子） |
| 真机 80 试：cuRobo / RRTConnect | 初始单帧点云 + 60 s 离线规划 | 28.8 (23/80) / 21.3 (17/80) | 开环跟踪、无中途重规划 | 初始几何缺失遮挡背面导致撞障 |

### 关键消融实验拆解
- Fabrics 动作标注 vs 原始 cuRobo 动作（表 III）：直接模仿 cuRobo 动作使 BC 成功率由 64.8% 跌至 47.0%（碰撞率由 34.1% 升至 53.0%，尽管无视碰撞到达率为 99.7%），且作为特权教师底模时也拉低教师上限（88.0% vs 92.5%）。
- 相对 SE(3) 位姿差输入（表 IV）：剔除 Delta_base 与 Delta_eef 及其 MLP 编码器后，BC 成功率从 64.8% 暴跌至 27.5%（碰撞率升至 56.9%）。
- 数据规模缩放（表 XV）：DemoSmith 轨迹从 1.88M 增至 6.66M，BC 成功率从 48.5% 提升至 64.8%，腔室任务从 38.5% 升至 56.6%。
- 传感器真实遮挡渲染（表 VI，44 试真机消融）：用完整点云训练的模型在真机部分遮挡下仅达 54.5%（24/44），而训练期同步渲染深度+LiDAR 遮挡的策略达 79.5%（35/44）。

## 交叉核查与口径边界

- 口径差异与基线不对称（本工作台核查）：仿真主表中 RRTConnect 虽达 85.3%，但依赖于真实世界不可得的全局真值几何、8 个预设全身目标构型（表 XVII 显示仅给 EEF 目标叠加在线 IK 时 RRTConnect 12 s 成功率从 50.5% 降至 34.3%）及高达 60 s 规划预算；表 XVIII 进一步证明一旦将真值几何替换为 5 cm 体素化单帧传感器点云，cuRobo 仿真成功率从 36.2% 骤降至 6.5%，RRTConnect 从 54.1% 骤降至 8.6%（腔室任务分别仅剩 1.8% 与 2.2%）。真机测试中 RRTConnect 因单次规划常超 30 s 无法在线重规划，而迭代重规划若滤除机器人自身近邻点云反而误删邻近障碍物，实测碰撞更高。
- 基准覆盖局限（本工作台推断）：第一，9,937 题仿真主基准明确不计机器人连杆自碰撞（Appendix B），将全身运动自避碰风险留给了真实硬件测试；第二，真机 80 次试验全程锁定 LEAP Hand 姿态，尚未验证抓取物体后手持负载变化或接触式开门/拉抽屉动力学；第三，论文坦言对训练分布外家具（如椅子）及 LiDAR 与深度相机双盲区的矮小遮挡物仍频繁发生碰撞。相比 CMU 同门工作 Pixel-UMI（arXiv:2611.03647）借人类可穿戴示范与在线 DAgger 解决带夹爪接触任务，MoMa-NMP 证明纯仿真生成+反应式教师蒸馏已能解决无接触长程全身导航避障，但代码与 6.66M 数据集尚未开源，外部复现仍待开放。

---

## 原文摘录与一手信源存证

> Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces.
> — 原文摘录，文字段落 1；证据 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4-excerpt-1@2`

> We train MoMa-NMP on these demonstrations through behavior cloning (BC) followed by privileged on-policy distillation, achieving 87.0% success on our simulation benchmark and 77.5% across 80 trials in unseen real-world scenes.
> — 原文摘录，文字段落 2；证据 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4-excerpt-2@2`

一手材料：

- MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators (arXiv:2611.29913v1) · Carnegie Mellon University (CMU) · [原站](https://arxiv.org/abs/2611.29913v1) · [主体档案：Carnegie Mellon University (CMU)](../entities/labs/Carnegie%20Mellon%20University%20%28CMU%29.md) / [主体档案：Adam Kan](../entities/people/Adam%20Kan.md) / [主体档案：Deepak Pathak](../entities/people/Deepak%20Pathak.md) · [本地原件](../../../raw/28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c)
  材料版本 `digest-material-28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c@1`；获取方式 `http_pdf`。
  > Abstract— Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces. — PDF p.1
  > pipeline for room-scale mobile manipulation. DemoSmith first procedurally constructs multi-workspace environments with dense obstacles and constrained start and goal regions. — PDF p.1
- MoMa-NMP Project Page (Real-World Videos & Overview) · Adam Kan · [原站](https://adamhkan.com/moma-nmp/) · [主体档案：Adam Kan](../entities/people/Adam%20Kan.md) · [本地原件](../../../raw/58b6b11fba01a26da216b38e7fb347bcf480ca2f413a162b62548121c2ebea5e)
  材料版本 `digest-material-58b6b11fba01a26da216b38e7fb347bcf480ca2f413a162b62548121c2ebea5e@1`；获取方式 `http_full_text`。
  > Closed-loop whole-body motion planning from partial depth and LiDAR observations. — 原文提取
  > Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces. — 原文提取

归属与范围：已获取并核验 arXiv:2611.29913v1 官方 17 页完整论文 PDF（含正文、Tables I-XVIII 及 Appendix A-E）与官方项目主页 adamhkan.com/moma-nmp/。完整拆解 MoMa-DemoSmith 两阶段数据管线（cuRobo 宽松全局路径发现 + Geometric Fabrics 60 Hz 五步动作块局部避障标注，共 6,658,695 条轨迹）、MoMa-NMP 8.70M 参数 PointNet++ 与 Transformer 架构（SE(3) 左右乘相对目标表征 + BC + 16,384 并行环境特权在策略蒸馏）、9,937 题仿真评测（87.0% vs RRTConnect 85.3% / cuRobo 46.9% / M2Diffuser 23.2%）及 10 个未见真机场景 80 次试验（77.5% vs cuRobo 28.8% / RRTConnect 21.3%）；显式登记开源代码与数据集尚未公开及基准不计自碰撞等来源边界。

来源缺口：

- `unavailable`：截至 2026-11-23 论文 v1 及项目主页 adamhkan.com/moma-nmp/ 均未公布 GitHub 训练/推理代码仓及 6.66M MoMa-DemoSmith 轨迹数据集下载链接，第三方独立复现条件尚未具备。 [线索](https://adamhkan.com/moma-nmp/)
- `not_disclosed`：9,937 题仿真主基准明确不计机器人连杆自碰撞（robot link-link self-collision is not scored），且真机 80 次试验仅覆盖 LEAP Hand 固定姿态下的 10-DoF 底盘+机械臂到达任务，未包含接触式抓放与动态障碍物。 [线索](https://arxiv.org/abs/2611.29913v1)

[返回赛道总览](../赛道总览.md#digest-56516ec8569ee622) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
