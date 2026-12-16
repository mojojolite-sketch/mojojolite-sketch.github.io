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
- 观点：人形机器人通用控制正在从单一运动模仿走向「大规模全身追踪底座（SONIC）× 世界动作模型（WAM）× 接触/物理生成（CHIP/CHORD/GRAIL）」的明确分层栈；动作追踪底座负责把人类运动先验与动力学稳定性固化为可复用执行层，而商业化瓶颈已转移至带地形感知的力顺应控制与机载低延迟 WAM 推理。
- 定义：研究对象为《Fall 2026 GRASP SFI - Zhengyi Zen Luo, NVIDIA: From Motion Tracking to World Action Models for Humanoids》所涉核心产品、交易或技术方案，正文拆解其结构路径与关键指标。
- 背景与归属：演讲人罗正宜（Zhengyi "Zen" Luo）系 [NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) Research Scientist 兼 Tech Lead（2025-05 加入），持有 University of Pennsylvania（宾夕法尼亚大学）Computer Science 学士（B.S.。
- 续前：曾师从 Kostas Daniilidis）与 Carnegie Mellon University（CMU）Robotics 硕士及博士学位（M.S. / Ph.D.，导师 Prof. Kris Kitani）。
- 续前：本场报告系 2026-11-18 受邀在母校 [UPenn GRASP Lab](../entities/labs/UPenn%20GRASP%20Lab.md) Fall 2026 GRASP SFI 研讨会（Levine 307，3330 Walnut St, Philadelphia, PA 现场与线上混合）所作主旨演讲。
- 续前：学术分享的同时亦代表 NVIDIA 具身基础模型生态立场（推广 SONIC、GR00T/WAM 与 NVIDIA 仿真/合成数据技术栈），相关自测指标需结合独立基准边界审慎采信。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: SONIC enables diverse humanoid tasks through a universal control policy tha…](assets/auto_pdf_49ce94c3_fig1.webp)
![原论文 p.4 · Figure 2: Scaling and benchmarking of SONIC for universal motion tracking. (A to C) E…](assets/auto_pdf_49ce94c3_fig2.webp)
![原论文 p.8 · Figure 4: Multi-modal, real-time control with SONIC. A single universal control polic…](assets/auto_pdf_49ce94c3_fig4.webp)
![原论文 p.10 · Figure 5: VLA-driven loco-manipulation tasks. Each row shows a temporally ordered se…](assets/auto_pdf_49ce94c3_fig5.webp)
![原论文 p.14 · Figure 6: SONIC enables universal humanoid motion tracking through a universal contr…](assets/auto_pdf_49ce94c3_fig6.webp)
<!-- primary-visual-gallery:end -->

### 定义、背景归属与实证边界

- 演讲定义（From Motion Tracking to World Action Models for Humanoids）：将大规模人体动作追踪（Motion Tracking，以 SONIC 为代表）确立为人型机器人全身运控（Humanoid Whole-Body Control）的可缩放预训练底座——类比语言模型通过规模化下一词预测获得通用表征。
- 续前：全身动作追踪先以海量人类动捕数据习得无需任务奖励工程的物理运动先验，再向上承接 VR 遥操作数据采集与世界动作模型（World Action Models, WAMs）的决策输出，把感知预测转化为真机实时全身执行。
- Empirical 关键结果与实证边界：基于 [UPenn GRASP SFI 官方讲座页](https://www.grasp.upenn.edu/events/fall-2026-grasp-sfi-zhengyi-zen-luo/) 与罗正宜个人主页串联的 PHC、HOVER、SONIC、CHIP、GRAIL、CHORD 一手论文摘要。
- 续前：该技术路线已在多套实体指标上形成验证：SONIC 将动作追踪网络从 1.2M 扩展至 42M 参数、在 700 小时动捕数据（100M+ 帧）与 21k GPU 小时下建立通用运动先验并支撑 VLA 自主全身移动操作；GRAIL 生成超 20,000 条虚拟人类-物体交互（HOI）序列并在 Unitree G1 上实现 84% 物体拾取与 90% 爬楼梯真机成功率；
- 续前：CHORD 在 4,739 个双手灵巧任务基准的 1,831 项评测中取得 82.12% 平均成功率与 90.77% 全身操作泛化成功率。实证边界在于：YouTube 原视频（LAG26MUdH3w）触发反机器人验证拦截，讲座现场口述细节与未公开发表的端侧 WAM 机载实测数据尚无法从视频逐字稿核验；同时 GRAIL、CHIP、CHORD 的部分指标取自摘要与团队自有硬件测试，仍缺独立第三方实验室统一复现对照。

### 二、关键数据核查、工程边界与系列工作拆解

结合 [UPenn GRASP SFI 讲座页](https://www.grasp.upenn.edu/events/fall-2026-grasp-sfi-zhengyi-zen-luo/)、[罗正宜个人主页](https://www.zhengyiluo.com/) 及系列论文一手摘要（合作作者群包括 Ye Yuan、Linxi "Jim" Fan、Yuke Zhu、Tairan He、Sirui Chen、Tianyi Xie、Xinghao Zhu、Danfei Xu 等），罗正宜团队的技术演化呈现清晰的三层工程阶梯：

| 阶段与代表系统 | 一手论文与时间 | 核心机制与物理/模型突破 | 核验量纲与实证边界（✅/⚠️/❌） |
| :--- | :--- | :--- | :--- |
| 1. 仿真永续控制 PHC | [arXiv:2305.06456](https://arxiv.org/abs/2305.06456)（2023-05，ICCV 2023） | Perpetual Humanoid Control 采用渐进乘法控制策略（PMCP）动态分配网络容量，学习万级动作片段且无需外部稳定力即可从跌倒态自然恢复 | ✅ 解决大规模动捕模仿的灾难性遗忘；⚠️ 仅针对物理仿真数字人（Simulated Avatars），未直接跨越真实硬件动力学鸿沟 |
| 2. 多模式统一蒸馏 HOVER | [arXiv:2410.21229](https://arxiv.org/abs/2410.21229)（2024-10） | Humanoid Versatile Controller 以全身运动学模仿作为统一抽象，将根速度导航、桌面操作与全身移动操作多模式策略蒸馏至单一策略 | ✅ 消除不同控制指令空间切换时的策略重训成本；⚠️ 早期策略容量受限，仍依赖窄域指令模态组合 |
| 3. 大规模运控底座 SONIC | [arXiv:2511.07820](https://arxiv.org/abs/2511.07820)（2025-11 / Science Robotics 2026） | 沿三轴规模化：参数 1.2M → 42M、数据 700 小时（100M+ 帧）、算力 21k GPU 小时；提供统一 token 空间连接实时运动规划器、VR 遥操作与 VLA | ✅ 证明动作追踪存在随算力与数据多样性稳步提升的缩放曲线；⚠️ 训练代码与全量 700h 动捕资产未全量开源（库内既有罗正宜档案及 SONIC 访谈导读亦确认其缺少三维地形感知输入，本工作台核查） |
| 4. 力控与灵巧交互 CHIP / CHORD | [CHIP arXiv:2512.14689](https://arxiv.org/abs/2512.14689)（2025-12）；[CHORD arXiv:2607.00033](https://arxiv.org/abs/2607.00033)（2026-06） | CHIP（Adaptive Compliance Humanoid Control through Hindsight Perturbation）实现可调末端刚度与顺应性，免数据增强与额外奖励调参；CHORD 以物体中心的 Contact Wrench Guidance 度量人机动作相似性指导 RL | ✅ CHIP 解锁擦拭、推车、搬箱、开门及多机协同等力交互任务；CHORD 在 4,739 项双手任务基准中 1,831 项达 82.12%，全身泛化 90.77% 并实现开/闭环真机迁移；⚠️ 尚未核验其多任务长时连续运行的硬件故障率 |
| 5. 世界模型合成数据 GRAIL | [arXiv:2606.05160](https://arxiv.org/abs/2606.05160)（2026-06） | GRAIL（Generating Humanoid Loco-Manipulation from World Models）先设定已知物体几何、相机参数、度量尺度、环境深度与机器人比例虚拟角色，再用视频世界模型合成 HOI 视频并逆向重建 4D 轨迹，训练物体感知与场景感知追踪器 | ✅ 产出 20,000+ 条序列，零真机采集训练出仅靠第一视角视觉的 Unitree G1 策略，真机拾取 84%、爬楼梯 90%；⚠️ 依赖特权已知 3D 资产与仿真器先验，开放非结构化真实家庭场景泛化能力尚待验证 |

- ⚠️ 视频逐字稿缺口标注（本工作台核查）：YouTube 原始链接 LAG26MUdH3w 在采集时遭遇平台反机器人验证拦截（Sign in to confirm you're not a bot），因此讲座中关于「如何在真实人形机器人机载算力上运行 WAMs」的现场硬件配置、推理频率（Hz）与现场问答未能获取逐字稿；上表结论严格限定于 UPenn GRASP SFI 官方摘要与 6 篇一手论文公开文本，不作口述内容外推。
- ✅ 关键工程桥接逻辑（本工作台推断）：将 SONIC 拆解为「数据采集桥（VR 遥操作）+ 下肢/全身执行电机（Motor System）」后，上层 WAM（如 NVIDIA GEAR Lab 的 GR00T 2 系列）得以专注于从原始传感器预测环境演化与目标意图，再由 SONIC、CHIP（力顺应）与 GRAIL（地形/物体感知追踪）在底层承接动力学稳定与接触力控，构成清晰的分层具身技术栈。

### 三、赛道横向对比与工程定位

在人形机器人「大脑-小脑」分层路线中，以 Figure Helix 或纯端到端 VLA 为代表的一体化高频方案倾向于让单一模型直接吐出低层关节指令，数据效率受限于真机遥操吞吐；而罗正宜与 NVIDIA GEAR Lab 主导的「大规模动作追踪底座（SONIC）+ WAM/VLA 高层决策 + 世界模型/力矩引导合成（GRAIL/CHORD）」分层范式，先通过 700 小时人类动捕建立与具体任务解耦的运动学与动力学基座，再用虚拟世界模型（GRAIL）和物理接触引导（CHORD/CHIP）补齐真机场景交互。该路线的工程优势在于复用人类海量动捕与视频先验、降低真机采集门槛；其主要代价在于层间接口契约设计（例如感知视野、末端力顺应参数与高层动作块频率的耦合）以及机载边缘端同时运行 WAM 预测与全身控制器的算力预算分配。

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
