---
title: "COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation（情境化全身移动操作可扩展仿真迁移框架）"
type: blog_digest
sector: "具身智能"
source: "Carnegie Mellon University (arXiv)"
published_at: "2026-10-20"
raw_sha256: "fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e"
material_version: "digest-material-fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e@1"
origin_url: "https://arxiv.org/abs/2610.28948v1"
trigger_source: "Deepak Pathak"
trigger_url: "https://arxiv.org/abs/2610.28948v1"
trigger_title: "COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
secondary_topics: ["仿真与评测基准"]
topic_confidence: 0.6484
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "COWBOY", "entity": "Carnegie Mellon University", "mechanism": "组合向量化几何织物 WBC 与局部 PPO 灵巧抓取专家为特权教师，经 DAgger 蒸馏为单一点云 Transformer 策略，协同控制 32 自由度移动操作平台实现零样本真机迁移。", "metric_or_tradeoff": "24 个未见真机场景平均抓取成功率 91%，8192 个保留仿真环境 87.9%，显著高于 ManipGen 63.8% 与有障碍端到端 RL 0%。", "source_url": "https://arxiv.org/abs/2610.28948v1"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "COWBOY Vectorized Fabrics WBC + Local PPO", "entity": "Carnegie Mellon University", "mechanism": "在 Isaac Gym 单卡并行 4096 环境执行几何织物 WBC 无碰撞趋近，将末端坐标系下训练的 3 类局部 PPO 抓取专家嵌入数千随机完整场景复用。", "metric_or_tradeoff": "单步等效推理耗时 0.03 ms，WBC 进入局部专家分布率 98.4%；受限货架侧抓场景因易碰倒物体成功率降至 80% 出头。", "source_url": "https://arxiv.org/abs/2610.28948v1"}]
---

<a id="digest-fce1df3acecb0472"></a>
# COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation（情境化全身移动操作可扩展仿真迁移框架）

2026-10-20 · Carnegie Mellon University (arXiv) · 有来源缺口

[本地原件归档](../../../raw/fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e) · 固定材料版本 `digest-material-fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e@1` · [一手原站](https://arxiv.org/abs/2610.28948v1)


<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: COWBOY enables learning whole-body manipulation in simulation across thousa…](assets/auto_pdf_fce1df3a_fig1.webp)
![原论文 p.3 · Figure 2: Left: Robot System. Our platform consists of a holonomic TidyBot++ \[23\] bas…](assets/auto_pdf_fce1df3a_fig2.webp)
![原论文 p.5 · Figure 3: For a local scene, shown as the red-shaded volume, we train a local RL poli…](assets/auto_pdf_fce1df3a_fig3.webp)
![原论文 p.6 · Figure 4: We use a point-cloud conditioned transformer for the student policy, archit…](assets/auto_pdf_fce1df3a_fig4.webp)
![原论文 p.7 · Figure 5: COWBOY achieves 91% grasp success across 24 in-the-wild scenes and 100 obje…](assets/auto_pdf_fce1df3a_fig5.webp)
<!-- primary-visual-gallery:end -->

## 观点
- 观点：COWBOY 通过解耦全局避障趋近与局部接触操作并蒸馏至单一点云策略，实现 32 自由度移动灵巧手在 24 个未见真机场景 91% 零样本抓取。
- 定义：CMU 提出的 Sim-to-Real Framework，将几何织物 WBC 与局部 PPO 专家组合后经 DAgger 蒸馏为统一策略。
- 背景与归属：CMU（Pathak 与 Salakhutdinov 指导，CoRL 2026）发布，利益披露为 Pathak 任 Skild AI CEO。

## 32 自由度全向移动灵巧操作平台与感知配置
论文全题为 COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation，由 Jiahui Yang、Jason Jingzhou Liu、Ray Muxin Liu（共同第一作者）与 Andrew E. Wang、Kenneth Shaw、Deepak Pathak、Ruslan Salakhutdinov 合作完成。系统旨在解决移动操作机器人在非结构化环境中的情境自适应难题，同步协调底盘站位、机械臂轨迹、多指抓取方式与主动相机视角。

真机与仿真平台共包含 32 个自由度（DoF），全部由单一策略端到端协同控制：
- 移动底盘：全向移动底盘 TidyBot++，3 DoF。
- 机械臂：Franka 机械臂，7 DoF。
- 灵巧手：多指灵巧手 LEAP Hand，16 DoF。
- 主动视觉颈部：ARX X5 机械臂搭载 RealSense D435 RGB-D 相机，6 DoF。
- 场景感知与目标定位：底盘加装 Unitree L2 3D LiDAR，与主动视角 RGB-D 相机共同输出转换至机器人底盘坐标系下的局部点云，并结合 Franka、ARX 与 LEAP 归一化关节本体感知作为策略输入；真机实验中由 SAM3 提供目标物体的初始位置估计。

## 三阶段可扩展架构：向量化 WBC、局部 RL 与多教师蒸馏
直接在复杂障碍物环境中训练端到端强化学习难以兼顾避障与灵巧接触，COWBOY 将 Learning Contextual Whole-Body Manipulation 拆解为三个可复用阶段：

### 1. 向量化环境感知全身控制器（Geometric Fabrics WBC）
研究团队采用几何织物（Geometric Fabrics）构建全 GPU 并行全身控制器，将末端趋近、底盘趋近、姿态正则、关节限位排斥、球体近似避障与主动凝视控制定义为任务空间几何力与度量权重并映射至关节空间。在 Isaac Gym 中并行运行 4,096 个仿真环境时，单步等效耗时低至 0.03 ms，避开了传统 QP 或 MPC 在线逐环境求解的计算瓶颈。底盘吸引子（Base Attractor）与末端吸引子（End-Effector Attractor）自然形成远距移底盘、近距伸臂的粗到细协同，使 WBC 进入局部专家有效分布的成功率达到 98.4%。

### 2. 接触密集型局部 RL 专家
在 WBC 负责无碰撞趋近目标附近后，团队在目标周边数十厘米的局部边界框与末端坐标系下，采用 PPO 训练 3 类局部抓取专家：顶抓（Top Down Grasp）、侧抓（Side Grasp）与受限侧抓（Constrained Side Grasp）。由于状态与动作定义在末端局部坐标系，单个局部专家可直接跨场景复用。

### 3. 全场景嵌入与多教师 DAgger 蒸馏
团队将局部场景嵌入数千个程序化随机生成的完整障碍物场景中，由 WBC 与局部 RL 专家拼接为特权教师策略，再通过 DAgger 蒸馏为单一基于点云的 Transformer 学生策略。推理阶段完全去除仿真特权状态，直接输出全部 32 DoF 控制指令。

## 仿真与真机零样本迁移实证
论文在保留测试仿真集与真实非结构化环境中验证了策略的泛化能力与基线差距（物体被抬起至少 10 cm 判定抓取成功）：

| 评测维度 | 测试规模与条件 | COWBOY 表现 | 对比基线与关键边界 |
| --- | --- | --- | --- |
| 保留仿真环境 | 8,192 个未见仿真场景、150 个未见仿真物体 | 学生策略平均成功率 87.9% | 点云端到端 RL 在有障碍场景为 0%（无障碍基准达 96%）；ManipGen 平均 63.8% |
| 真机零样本场景 | 24 个未见真机场景（含冰箱、楼梯、椅子、沙发、货架、桌面） | 平均抓取成功率 91% | 需侧抓的受限货架场景成功率降至 80% 出头，主因侧向接近易碰倒物体进入不可恢复状态 |
| 真机物体泛化 | 100 个随机日常物体与 20 个固定物体（均未在仿真训练出现） | 覆盖刚性、不规则与可变形物体 | 无需外部指定抓取类型，同场景下对细长水瓶自动侧抓、对毛绒玩具自动顶抓 |

在避障协同上，策略在底盘受橙色沙发或灰色矮凳阻挡时自动绕行或提前停驻并以前伸机械臂补偿，在伸入篮筐时主动避开篮壁，且全程通过 6 DoF 主动颈部保持目标在视野内。对比依赖 VLM 指定中间规划目标并配合 AIT* 运动规划的 ManipGen，COWBOY 消除了中间目标与下游操作脱节导致的机械臂奇异点问题，同时避免为单一物体训练数千独立专家的成本。

## 局限边界与技术路线对照
论文在局限性部分明确指出，当前策略仅依据场景与物体几何上下文推断抓取方式，面对需要配合下游功能用途（Functional Grasping）的物体时，仍需引入超越几何之外的任务条件控制。

本工作台推断：相较于依赖手持夹爪数采（如 UMI 路线）或真机遥操作模仿学习每换新场景需重新采集轨迹的扩展瓶颈，COWBOY 展示了一条通过 GPU 并行几何织物控制器叠加局部 RL 复用、在纯仿真端实现大规模场景缩放的工程路径。后续值得持续追踪的观察点在于，该范式从单步抓取向长程放置、抽屉开关等复杂接触任务扩展时，局部专家边界条件切换与多阶段误差累积的可控性。

---

## 原文摘录与一手信源存证

> Mobile manipulators must adapt not only to objects, but also to the spatial context in which they appear: where to position the base, how to manipulate, and where to look while navigating surrounding scene geometry.
> — 原文摘录，文字段落 1；证据 `digest-material-fce1df3acecb047297c38a0051d272871d6bd930f176a7da6ffd220d6365ed5e-excerpt-1@2`

一手材料：

- COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation · Carnegie Mellon University (Jiahui Yang, Jason Jingzhou Liu, Ray Muxin Liu, Deepak Pathak, Ruslan Salakhutdinov et al.) · [原站](https://arxiv.org/abs/2610.28948v1) · [主体档案：CMU Pathak Research Group](../entities/labs/CMU%20Pathak%20Research%20Group.md) / [主体档案：Andrew E. Wang](../entities/people/Andrew%20E.%20Wang.md) / [主体档案：Deepak Pathak (arXiv)](../entities/people/Deepak%20Pathak%20%28arXiv%29.md) · [本地原件](../../../raw/8b20b3556502a4243ae421ad3eb6045f7bf4d832fe4f40e96998d56fa2ab10f2)
  材料版本 `digest-material-8b20b3556502a4243ae421ad3eb6045f7bf4d832fe4f40e96998d56fa2ab10f2@1`；获取方式 `http_full_text`。
  > Abstract:Mobile manipulators must adapt not only to objects, but also to the spatial context in which they appear: where to position the base, how to manipulate, and where to look while navigating surrounding scene geometry. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- COWBOY: A Scalable Sim-to-Real Framework for Learning Contextual Whole-Body Manipulation (Project Page) · Carnegie Mellon University · [原站](https://cowboy-manip.com/) · [主体档案：COWBOY](../entities/labs/COWBOY.md) · [本地原件](../../../raw/1cded9da6f9ae3c551ef53841100c5f04c3a73efba9fbce26a7786b389d510c0)
  材料版本 `digest-material-1cded9da6f9ae3c551ef53841100c5f04c3a73efba9fbce26a7786b389d510c0@1`；获取方式 `http_full_text`。
  > Mobile manipulators must adapt not only to objects, but also to the spatial context in which they appear: where to position the base, how to manipulate, and where to look while navigating surrounding scene geometry. — 原文提取
  > Rather than learning scene adaptation directly with RL in simulation, a vectorized environment-aware whole-body controller (WBC) handles reaching in thousands of scenes by coordinating base-arm motion, collision avoidance, and active vision. — 原文提取

归属与范围：已直接核验 arXiv 2610.28948v1 HTML 正文与官方项目主页 cowboy-manip.com，确认论文由卡内基梅隆大学 Jiahui Yang、Jason Jingzhou Liu、Ray Muxin Liu（共同一作）及 Deepak Pathak、Ruslan Salakhutdinov（共同指导）完成并被 CoRL 2026 录用，提取了 32 自由度硬件配置、三阶段蒸馏机制及仿真与真机实验数据。

来源缺口：

- `not_disclosed`：arXiv v1 正文与官方项目主页尚未提供开源代码仓库与模型权重下载链接。 [线索](https://cowboy-manip.com/)
- `not_disclosed`：多教师 DAgger 蒸馏阶段的总 GPU 训练时长与算力成本未在已检索正文片段中披露。 [线索](https://arxiv.org/html/2610.28948v1)

[返回赛道总览](../赛道总览.md#digest-fce1df3acecb0472) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
