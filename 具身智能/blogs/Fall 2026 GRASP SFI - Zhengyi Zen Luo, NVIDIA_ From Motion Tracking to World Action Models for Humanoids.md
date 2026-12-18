---
title: "Fall 2026 GRASP SFI - Zhengyi Zen Luo, NVIDIA: From Motion Tracking to World Action Models for Humanoids"
type: blog_digest
sector: "具身智能"
source: "UPenn GRASP Lab · NVIDIA GEAR Lab · 罗正宜"
published_at: "2026-11-18"
raw_sha256: "49ce94c3013d2b2caf88754c516ea9b27e4385563f67a162687a9bba165d0573"
material_version: "digest-material-49ce94c3013d2b2caf88754c516ea9b27e4385563f67a162687a9bba165d0573@1"
origin_url: "https://www.grasp.upenn.edu/events/fall-2026-grasp-sfi-zhengyi-zen-luo/"
trigger_source: "罗正宜"
trigger_url: "https://www.youtube.com/watch?v=LAG26MUdH3w"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9792
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "SONIC + CHIP", "entity": "NVIDIA GEAR Lab", "mechanism": "SONIC 缩放 42M 参数与 700h 动捕建立全身运控底座，CHIP 通过事后扰动赋予末端可调刚度与顺应性", "metric_or_tradeoff": "1.2M 到 42M 参数、100M+ 帧、21k GPU 小时；当前版本缺少三维地形点云输入", "source_url": "https://arxiv.org/abs/2511.07820"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "GRAIL + CHORD", "entity": "NVIDIA GEAR Lab", "mechanism": "GRAIL 利用已知 3D 资产与视频世界模型合成 4D 人机交互轨迹；CHORD 以接触力矩空间指导双手灵巧 RL", "metric_or_tradeoff": "GRAIL 20,000+ 序列支撑 Unitree G1 84% 拾取/90% 爬梯；CHORD 1,831 任务 82.12%", "source_url": "https://arxiv.org/abs/2606.05160"}]
---

<a id="digest-49ce94c3013d2b2c"></a>
# Fall 2026 GRASP SFI - Zhengyi Zen Luo, NVIDIA: From Motion Tracking to World Action Models for Humanoids

2026-11-18 · UPenn GRASP Lab · NVIDIA GEAR Lab · 罗正宜 · 有来源缺口

[本地原件归档](../../../raw/49ce94c3013d2b2caf88754c516ea9b27e4385563f67a162687a9bba165d0573) · 固定材料版本 `digest-material-49ce94c3013d2b2caf88754c516ea9b27e4385563f67a162687a9bba165d0573@1` · [一手原站](https://www.grasp.upenn.edu/events/fall-2026-grasp-sfi-zhengyi-zen-luo/) · [触发线索（罗正宜）](https://www.youtube.com/watch?v=LAG26MUdH3w)

## 观点

- 观点：人形机器人通用控制正演进为「大规模全身动作追踪底座（SONIC）× 世界动作模型（WAM）× 接触/物理生成（CHIP/CHORD/GRAIL）」的清晰分层栈；动作追踪底座将海量人类运动先验固化为可复用执行层，而商业化瓶颈已转向带地形感知的力顺应控制与机载低延迟 WAM 推理。
- 定义：NVIDIA GEAR Lab 团队提出的以大规模动捕追踪为预训练底座、上接 WAM/VR 遥操决策并叠加力控与世界模型合成数据的全身运控体系。
- 背景与归属：演讲人罗正宜（Zhengyi "Zen" Luo，NVIDIA GEAR Lab Tech Lead，UPenn B.S. / CMU Ph.D.）2026-11-18 UPenn GRASP SFI 报告；YouTube 视频受拦截，结论锚定讲座页与 6 篇一手论文。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: SONIC enables diverse humanoid tasks through a universal control policy tha…](assets/auto_pdf_49ce94c3_fig1.webp)
![原论文 p.4 · Figure 2: Scaling and benchmarking of SONIC for universal motion tracking. (A to C) E…](assets/auto_pdf_49ce94c3_fig2.webp)
![原论文 p.8 · Figure 4: Multi-modal, real-time control with SONIC. A single universal control polic…](assets/auto_pdf_49ce94c3_fig4.webp)
![原论文 p.10 · Figure 5: VLA-driven loco-manipulation tasks. Each row shows a temporally ordered se…](assets/auto_pdf_49ce94c3_fig5.webp)
![原论文 p.14 · Figure 6: SONIC enables universal humanoid motion tracking through a universal contr…](assets/auto_pdf_49ce94c3_fig6.webp)
<!-- primary-visual-gallery:end -->

## 三层工程阶梯：从仿真永续追踪到世界模型合成与力控

在 2026-11-18 UPenn GRASP SFI 研讨会（Levine 307, Philadelphia）中，罗正宜（合作作者涵盖 Ye Yuan、Linxi "Jim" Fan、Yuke Zhu、Tairan He、Sirui Chen、Tianyi Xie、Xinghao Zhu、Danfei Xu 等）系统梳理了人形机器人全身运控（Humanoid Whole-Body Control）如何类比语言模型预训练：先以海量人类动捕数据习得无需任务奖励工程的通用运动先验，再作为底层执行电机（Motor System）与数据采集桥向上承接 VR 遥操作与世界动作模型（WAMs）的高层感知决策。结合讲座官方摘要与 6 篇一手论文，其技术演化呈现清晰的五代工程阶梯：

| 阶段与代表系统 | 一手论文与时间 | 核心机制与物理/模型突破 | 核验量纲与实证边界 |
| --- | --- | --- | --- |
| 1. 仿真永续控制 PHC | arXiv:2305.06456（ICCV 2023） | Perpetual Humanoid Control 用渐进乘法控制策略（PMCP）动态分配容量，学习万级动作片段且无需外部稳定力即可跌倒恢复 | 解决大规模动捕模仿的灾难性遗忘；仅限物理仿真数字人（Simulated Avatars），未跨真实硬件动力学鸿沟 |
| 2. 多模式统一蒸馏 HOVER | arXiv:2410.21229（2024-10） | Humanoid Versatile Controller 以全身运动学模仿为统一抽象，将根速度导航、桌面操作与全身移动操作蒸馏至单一策略 | 消除不同指令空间切换的重训成本；早期策略容量受限，仍依赖窄域指令模态组合 |
| 3. 大规模运控底座 SONIC | arXiv:2511.07820（2025-11 / Science Robotics 2026） | 沿三轴规模化：参数 1.2M→42M、数据 700 小时（100M+ 帧）、算力 21k GPU 小时；以统一 token 空间连接实时规划器、VR 遥操作与 VLA | 证实动作追踪随算力与数据稳步缩放；训练代码与 700h 全量动捕未全开源，且缺少三维地形感知输入 |
| 4. 力控与灵巧交互 CHIP / CHORD | CHIP arXiv:2512.14689（2025-12）；CHORD arXiv:2607.00033（2026-06） | CHIP 借 Hindsight Perturbation 实现可调末端刚度与顺应性，免额外奖励调参；CHORD 以物体中心 Contact Wrench Guidance 指导 RL | CHIP 解锁擦拭、推车、搬箱、开门与多机协同；CHORD 在 4,739 双手任务基准中 1,831 项达 82.12%、全身泛化 90.77% 并实现开/闭环真机迁移；缺多任务长时硬件故障率审计 |
| 5. 世界模型合成数据 GRAIL | arXiv:2606.05160（2026-06） | 设定已知物体几何、相机参数、度量尺度与环境深度，以视频世界模型合成 HOI 视频并逆向重建 4D 轨迹，训练物体/场景感知追踪器 | 产出 20,000+ 条 HOI 序列，零真机采集在 Unitree G1 实现第一视角 84% 物体拾取与 90% 爬楼梯真机成功率；依赖特权已知 3D 资产，开放非结构化家庭泛化待验 |

## 大脑—小脑分层架构桥接与工程代价对照

将 SONIC 拆解为「VR 遥操作采集桥 + 全身动力学执行电机」后，上层 WAM（如 NVIDIA GEAR Lab 的 GR00T 2 系列）得以专注于从原始传感器预测环境演化与目标意图，再由 SONIC、CHIP（自适应力顺应）与 GRAIL（物体/地形感知追踪）在底层承接动力学稳定与接触力控。这一分层范式与以 Figure Helix 或纯端到端 VLA 为代表的一体化高频方案形成鲜明对照：

1. 一体化端到端方案让单一模型直接输出低层关节指令，在感知与控制无缝耦合上具理论简洁性，但其数据效率高度受限于昂贵的真机遥操作吞吐，难以直接消化海量互联网人类视频与动捕先验。
2. 分层底座路线先以 700 小时人类动捕建立任务解耦的运动学与动力学基座，再借虚拟世界模型（GRAIL）和接触力矩引导（CHORD/CHIP）补齐场景交互，大幅压低真机遥操门槛；然而其核心工程代价转移至层间接口契约设计——包括高层视野与底层本体状态的对齐、末端力顺应参数传递、高层动作块频率与底层高频伺服的耦合，以及机载边缘芯片同时运行重型 WAM 预测与全身控制器的实时算力预算分配。

在 NVIDIA 生态视角下，这套从 PHC/HOVER 到 SONIC/CHIP/CHORD/GRAIL 的五代演进也清晰锚定了硬件与仿真工具链的协同闭环：通过 Isaac 仿真与视频世界模型批量合成带物理接触监督的 4D 轨迹，将昂贵的真机试错压缩至仿真与策略蒸馏阶段，使单一通用全身追踪器能够跨任务复用。但从产业落地标准看，要从受控实验室展示跨入真实家庭与工业非结构化现场，仍须正面解决两项未解难题：其一，为 SONIC 类全身追踪底座补齐实时三维地形感知与外力扰动自适应，消除平坦地面先验带来的跌倒与绊脚风险；其二，在不牺牲闭环控制稳定性的前提下，将上层 WAM 推理压缩至机载端侧芯片可承载的毫秒级延迟窗口。

从研发范式与产业落地双重视角拆解，这套分层栈还暴露了三个值得持续跟踪的工程检验点：
- 动作原语迁移效率：SONIC 在 700 小时人类动捕上验证了规模化收益，但跨不同自由度与躯干质量分布的异构人形本体（如从 Unitree G1 迁移至更高负载的工业双足平台）时，仍需评估重定向误差与底层关节力矩饱和边界。
- 合成视频与真实物理接触的闭环保真度：GRAIL 依靠已知物体几何与相机内参将视频世界模型输出逆向重建为 4D 轨迹，在刚体抓取与规则楼梯上取得 84%–90% 的零真机采集迁移率，但面对柔性织物、透明器皿或易碎件时，纯视觉逆向重建难以提供足够精度的接触力监督，必须与 CHIP/CHORD 的接触力矩引导或实体触觉传感器耦合。
- 上下层频率解耦与安全兜底：高层 WAM 推理耗时远高于底层 50–500 Hz 全身平衡控制环，若高层规划在动态人机共处环境中出现短时延迟抖动或预测漂移，底层 SONIC/CHIP 策略必须具备局部碰撞阻抗退让与跌倒保护能力，才能满足工厂与家庭场景的连续无故障运行要求。

## 交叉核查与口径边界

本工作台核查确认 YouTube 原视频（`LAG26MUdH3w`）触发反机器人验证拦截，现场关于机载 WAM 硬件配置、推理频率（Hz）与问答细节未能获取逐字稿，全部指标严格限定于 UPenn GRASP SFI 官方页面与 6 篇一手论文公开文本，且 GRAIL、CHIP、CHORD 指标多源自团队自有硬件测试并代表 NVIDIA 生态立场，缺少独立第三方统一复现。本工作台推断，分层运控已确立清晰技术分工，但地形感知补盲与机载低延迟 WAM 推理仍是量产前核心卡点。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 NVIDIA GEAR Lab 高级研究科学家罗正宜（Zhengyi Luo）2026年11月18日在宾夕法尼亚大学 GRASP Lab SFI Seminar 的受邀报告录像（其个人主页同步更新了该报告与 X 帖子链接），系统梳理人形机器人研究从全身动作追踪（SONIC）向世界动作模型与全身移动操作（GRAIL、CHIP、CHORD）的演进。
> — 原文摘录，文字段落 1；证据 `digest-material-49ce94c3013d2b2caf88754c516ea9b27e4385563f67a162687a9bba165d0573-excerpt-1@1`

一手材料：

- Fall 2026 GRASP SFI: Zhengyi (Zen) Luo, NVIDIA, “From Motion Tracking to World Action Models for Humanoids” · GRASP Lab, University of Pennsylvania · [原站](https://www.grasp.upenn.edu/events/fall-2026-grasp-sfi-zhengyi-zen-luo/) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) / [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：UPenn GRASP Lab](../entities/labs/UPenn%20GRASP%20Lab.md) · [本地原件](../../../raw/8440823841db017a6b11474c97b1673910d06447cdd285cc1b81ecc63fe137d3)
  材料版本 `digest-material-8440823841db017a6b11474c97b1673910d06447cdd285cc1b81ecc63fe137d3@1`；获取方式 `http_full_text`。
  > Language models became general by learning one simple task at enormous scale: predicting the next word. What is the equivalent for humanoid control? In this talk, I will argue that it is motion tracking. — 原文提取
  > Zhengyi “Zen” Luo is a Research Scientist and Tech Lead at NVIDIA’s GEAR Lab, where he works on humanoid whole-body control and loco-manipulation. — 原文提取
- Fall 2026 GRASP SFI - Zhengyi Zen Luo, NVIDIA: From Motion Tracking to World Action Models for Humanoids · GRASP Lab, University of Pennsylvania · [原站](https://www.youtube.com/watch?v=LAG26MUdH3w) · [主体档案：UPenn GRASP Lab](../entities/labs/UPenn%20GRASP%20Lab.md) · [本地原件](../../../raw/3a3543b699a88991c7715c4c501cf16ae315b3e8800ec06d0407354bd2a0fff6)
  材料版本 `digest-material-3a3543b699a88991c7715c4c501cf16ae315b3e8800ec06d0407354bd2a0fff6@1`；获取方式 `youtube_metadata`。
  > “From Motion Tracking to World Action Models for Humanoids” https://www.grasp.upenn.edu/events/fa... — 原文提取
  > ABSTRACT Language models became general by learning one simple task at enormous scale: predicting the next word. What is the equivalent for humanoid control? In this talk, I will argue that it is motion tracking. — 原文提取
- Zhengyi Luo (罗正宜) — Personal Academic Homepage & 2025–2026 Publications · 罗正宜 (Zhengyi Luo) · NVIDIA GEAR · [原站](https://www.zhengyiluo.com/) · [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：罗正宜](../entities/people/%E7%BD%97%E6%AD%A3%E5%AE%9C.md) · [本地原件](../../../raw/7036a2b380a7e2882ee3943af41e2fcdcba2658795b702294783444ceb9a62d0)
  材料版本 `digest-material-7036a2b380a7e2882ee3943af41e2fcdcba2658795b702294783444ceb9a62d0@1`；获取方式 `search_web_verified_summary`。
  > Author: Zhengyi ("Zen") Luo — Senior Research Scientist at NVIDIA GEAR Lab (joined May 2025); Ph.D. from Carnegie Mellon University (CMU) Robotics Institute (advised by Prof. Kris Kitani); B.S. — 原文提取
  > 2. VIRAL (CVPR 2026; arXiv:2511.15200): "Visual Sim-to-Real at Scale for Humanoid Loco-Manipulation" — Isaac Lab whole-body visual loco-manipulation policies (RGB + proprioception) with zero-shot transfer to physical Unitree G1. — 原文提取
- SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control · Zhengyi Luo et al. / Science Robotics · [原站](https://arxiv.org/abs/2511.07820) · [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：罗正宜](../entities/people/%E7%BD%97%E6%AD%A3%E5%AE%9C.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1lh1mp-C2npU2dCE7foHM62SXcgfw0R-T/view?usp=drivesdk)
  材料版本 `digest-material-6580f9223b504c6420eb409bca849bdd968cec17af5c2e7e3c395bb9e1df4267@1`；获取方式 `http_pdf`。
  > Despite the rise of billion-parameter foundation models trained across thousands of graphical processing units (GPUs), similar scaling gains have not been shown for humanoid control. — PDF p.1
  > Over the past decade, artificial intelligence has scaled rapidly: the generative pretrained transformer (GPT) \[1\] family of models is trained on 25,000+ graphical processing units (GPUs) with trillions of tokens; video and image-generation models \[2–6\] leverage thousands of GPUs processing billions of images. — PDF p.1
- GRAIL: Generating Humanoid Loco-Manipulation from World Models · NVIDIA Research · [原站](https://arxiv.org/abs/2606.05160) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/0a45d8948fc8b3cbad04ca48354050ebbb5b725dd6f6144e620e5d9ae3d4c88f)
  材料版本 `digest-material-0a45d8948fc8b3cbad04ca48354050ebbb5b725dd6f6144e620e5d9ae3d4c88f@1`；获取方式 `notebooklm_indexed_text`。
  > Scaling humanoid loco-manipulation requires robot-compatible demonstrations across diverse objects, whole-body motions, and scene geometries, but teleoperation and motion capture are difficult to scale because each collection depends on physical setups, instrumented actors, and robot operation. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- CHIP: Adaptive Compliance for Humanoid Control through Hindsight Perturbation · NVIDIA Research · Stanford · [原站](https://arxiv.org/abs/2512.14689) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/a743a248c4661931b068f7a69e974dbde51ef8e9ec8f4fe9d230124eadfdd986)
  材料版本 `digest-material-a743a248c4661931b068f7a69e974dbde51ef8e9ec8f4fe9d230124eadfdd986@1`；获取方式 `notebooklm_indexed_text`。
  > Recent progress in humanoid robots has unlocked agile locomotion skills, including backflipping, running, and crawling. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- CHORD: Learning Dexterous Manipulation Using Contact Wrench Guidance From Human Demonstration · NVIDIA Research · [原站](https://arxiv.org/abs/2607.00033) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/4f10ebb3e2eb324c2310c8fd038f0e6ae52b9ccdbfca0eeeab50a55edd23c36f)
  材料版本 `digest-material-4f10ebb3e2eb324c2310c8fd038f0e6ae52b9ccdbfca0eeeab50a55edd23c36f@1`；获取方式 `notebooklm_indexed_text`。
  > Dexterous robot manipulation can benefit from the abundance of human demonstrations, but transferring such demonstrations to robot policies remains challenging. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- HOVER: Versatile Neural Whole-Body Controller for Humanoid Robots · NVIDIA Research · CMU · UCSD · [原站](https://arxiv.org/abs/2410.21229) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/6ddf5bc914abd38979a219e6038077000568cb6a376b75fca8756c409723d8ec)
  材料版本 `digest-material-6ddf5bc914abd38979a219e6038077000568cb6a376b75fca8756c409723d8ec@1`；获取方式 `notebooklm_indexed_text`。
  > Humanoid whole-body control requires adapting to diverse tasks such as navigation, loco-manipulation, and tabletop manipulation, each demanding a different mode of control. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Perpetual Humanoid Control for Real-time Simulated Avatars (PHC) · Carnegie Mellon University (CMU) · [原站](https://arxiv.org/abs/2305.06456) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/190ecd291b91a3f1424e02ccfd70862413cdd87b3f849b8e0521eee341952a01)
  材料版本 `digest-material-190ecd291b91a3f1424e02ccfd70862413cdd87b3f849b8e0521eee341952a01@1`；获取方式 `notebooklm_indexed_text`。
  > We present a physics-based humanoid controller that achieves high-fidelity motion imitation and fault-tolerant behavior in the presence of noisy input (e.g. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已穿透宾夕法尼亚大学 GRASP SFI 官方讲座页（grasp.upenn.edu）、罗正宜个人主页（zhengyiluo.com）及 PHC、HOVER、SONIC、CHIP、GRAIL、CHORD 六篇一手论文摘要；YouTube 原视频（LAG26MUdH3w）因反机器人拦截无法获取原声字幕，已如实保留 unavailable 缺口。

来源缺口：

- `unavailable`：YouTube 视频（https://www.youtube.com/watch?v=LAG26MUdH3w）触发反机器人验证拦截（Sign in to confirm you're not a bot），未能获取讲座原声字幕与现场 QA 文本；当前依据 UPenn GRASP SFI 官方讲座页、罗正宜个人主页及 PHC/HOVER/SONIC/CHIP/GRAIL/CHORD 论文摘要完成拆解。 [线索](https://www.youtube.com/watch?v=LAG26MUdH3w)
- `pending_verification`：GRAIL（84% pick-up、90% 爬梯）、CHORD（1,831 任务 82.12%、90.77% 全身泛化）与 CHIP 指标均取自论文摘要与作者团队自测环境，完整 PDF 消融表与独立第三方真机复现仍待核验。 [线索](https://arxiv.org/abs/2606.05160)

[返回赛道总览](../赛道总览.md#digest-49ce94c3013d2b2c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
