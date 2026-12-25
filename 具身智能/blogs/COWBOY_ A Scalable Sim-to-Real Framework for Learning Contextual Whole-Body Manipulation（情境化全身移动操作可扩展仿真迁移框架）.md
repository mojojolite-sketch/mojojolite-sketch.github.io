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

## 观点

- 观点：CMU 提出的 COWBOY（arXiv:2610.28948v1，CoRL 2026）用 GPU 并行几何织物全身控制器（0.03 ms/步）接管全局避障趋近，再拼接局部 PPO 抓取专家经 DAgger 蒸馏为单一点云策略，==实现 32 自由度移动灵巧手在 24 个未见真机场景 91% 零样本抓取，突破纯端到端 RL 在障碍场景 0% 归零瓶颈==。
- 定义：一套面向全向底盘+机械臂+灵巧手+主动视觉颈部（共 32 DoF）的情境自适应移动操作 Sim-to-Real 框架。
- 背景与归属：CMU（Jiahui Yang 等共同一作，Deepak Pathak 与 Ruslan Salakhutdinov 指导）发表于 CoRL 2026；利益披露：Pathak 兼任 Skild AI CEO。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: COWBOY enables learning whole-body manipulation in simulation across thousa…](assets/auto_pdf_fce1df3a_fig1.webp)
![原论文 p.3 · Figure 2: Left: Robot System. Our platform consists of a holonomic TidyBot++ \[23\] bas…](assets/auto_pdf_fce1df3a_fig2.webp)
![原论文 p.5 · Figure 3: For a local scene, shown as the red-shaded volume, we train a local RL poli…](assets/auto_pdf_fce1df3a_fig3.webp)
![原论文 p.6 · Figure 4: We use a point-cloud conditioned transformer for the student policy, archit…](assets/auto_pdf_fce1df3a_fig4.webp)
![原论文 p.7 · Figure 5: COWBOY achieves 91% grasp success across 24 in-the-wild scenes and 100 obje…](assets/auto_pdf_fce1df3a_fig5.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

移动操作机器人进入真实家居或仓库时，必须同时协调「底盘停哪、手臂怎么绕障、相机往哪看、多指用何种姿态抓」。两条既有路线在杂乱障碍场景中均暴露明显短板：
- 端到端全场景点云 RL：在无障碍桌面基准可达 96% 成功率，但一旦放入沙发、货架、篮筐等复杂障碍物，探索空间爆炸导致训练崩溃 → 在保留障碍仿真集上直接录得 0% 成功率。
- 分层 VLM + 传统运动规划（如 ManipGen）：由视觉语言模型指定中间目标并配 AIT* 规划器，但中间目标与下游局部操作脱节，频繁撞上机械臂运动学奇异点，且需为不同物体定制大量独立专家，仿真平均成功率仅 63.8%。

COWBOY 的工程破局在于把「全局无碰撞趋近」与「局部接触抓取」彻底解耦，并统一控制 32 DoF 全向平台（3-DoF TidyBot++ 全向底盘 + 7-DoF Franka 臂 + 16-DoF LEAP Hand 灵巧手 + 6-DoF ARX X5 主动视觉颈部搭载 RealSense D435，底盘另配 Unitree L2 3D LiDAR 输出局部点云，真机以 SAM3 提供初始目标位置）：
1. 向量化环境感知几何织物全身控制器（Environment-Aware Whole-Body Controller / Geometric Fabrics WBC，基线对照 WBC-RL）：几何织物将末端趋近、底盘吸引子、姿态正则、关节限位排斥、球体避障与主动凝视控制（Gaze Control）写成任务空间几何力与度量权重并直接映射至关节空间，避开传统 QP/MPC 逐环境慢速求解。在 Isaac Gym 并行 4,096 个环境时单步等效仅 0.03 ms，自然涌现「远距移底盘、近距伸手臂」的粗到细协同，进入局部专家有效分布的成功率达 98.4%。
2. 可复用局部 PPO 接触专家（Local RL Policies）：在目标周边数十厘米的末端局部坐标系下，仅训练 3 类通用抓取专家——顶抓（Top Down Grasp）、侧抓（Side Grasp）与受限侧抓（Constrained Side Grasp），因与全局场景无关，可直接跨数千场景复用。
3. 全场景嵌入与多教师 DAgger 蒸馏（Multi-Teacher Distillation）：将局部交互嵌入数千个程序化随机障碍场景，由 WBC 拼接局部专家充当特权教师，借 DAgger（数据集聚合模仿学习，在学生策略实际访问的状态分布上查询教师动作）蒸馏为单一点云 Transformer 学生策略；推理期彻底剥离特权状态，直接输出全部 32 DoF 指令。

## 仿真与真机零样本迁移实测对照

以物体被抬起至少 10 cm 为成功标准，COWBOY 在未见仿真与真机场景表现如下：

| 评测维度 | 测试规模与环境条件 | COWBOY 学生策略表现 | 对比基线与场景特征 |
| --- | --- | --- | --- |
| 保留仿真集 | 8,192 个未见障碍场景、150 个未见物体 | 平均成功率 87.9% | 端到端障碍点云 RL 为 0%（无障碍 96%）；ManipGen 63.8% |
| 真机零样本场景 | 24 个未见真机场景（冰箱、楼梯、椅子、沙发、货架、桌面） | 平均抓取成功率 91% | 受限货架侧抓降至 80% 出头（侧向接近易碰倒物体致不可恢复） |
| 真机物体泛化 | 100 个随机日常物体 + 20 个固定物体（训练全未见） | 覆盖刚性、不规则与可变形物 | 无需外部指定抓法：细长水瓶自动侧抓、毛绒玩具自动顶抓 |

- 情境自适应涌现：底盘遇橙色沙发或矮凳阻挡时自动绕行或提前停驻以前伸手臂补偿，伸入篮筐时主动避让篮壁，且 6-DoF 主动颈部全程锁死目标视野，免除了传统移动底座因固定视角导致的遮挡丢目标。

## 工程边界与可复现条件

- 几何驱动与功能语义缺口：本工作台核查论文局限性声明确认，COWBOY 仅凭环境几何（Environment Geometry）与物体几何（Object Geometry）上下文决定抓法，面对需要按工具用途抓握的功能性抓取（Functional Grasping，例如按刀柄拿刀或按把手端杯）时，仍缺几何之外的任务条件输入。
- 长程多步拓展未验证：受限货架侧抓已暴露「碰倒即不可恢复」短板；本工作台推断，相较 UMI/遥操每换场景重采数据的瓶颈，COWBOY 证明了纯仿真端大规模场景缩放的潜力，但从单步抓取向抽屉开关、精准放置等长程接触链拓展时，多阶段局部专家的边界切换与误差累积仍有待真机实证。
- 硬件复现与研究资助溯源：真机平台基于 TidyBot++ 全向底盘（致谢 Adam Kan 协助搭建），叠加 Unitree L2 3D LiDAR 与主动视角 RGB-D 点云，并将动作空间在 Franka、ARX 与 LEAP 硬件间做归一化映射；仿真在 Isaac Gym 中并行 4,096 环境跑出单步 0.03 ms 几何织物求解，底层同时内置球体近似避障（Collision Avoidance）与物体多样化测试集（涵盖 Apple、Ball 等常规与异形日常物）。该项目由 CMU Deepak Pathak 与 Ruslan Salakhutdinov 共同指导，获 ONR MURI（N00014-25-1-2116、N00014-22-1-2773、N00014-24-1-2748）及 AFOSR（AFOSR FA9550-23-1-0747）资助，并与 Dieter Fox、Arthur Allshire、Arth Shukla 等研究者交流打磨。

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
