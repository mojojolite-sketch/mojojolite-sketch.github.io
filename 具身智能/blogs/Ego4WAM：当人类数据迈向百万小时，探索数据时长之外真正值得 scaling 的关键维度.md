---
title: "Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值得 scaling 的关键维度"
type: blog_digest
sector: "具身智能"
source: "arXiv:2609.40341 · Ego4WAM"
published_at: "2026-10-09"
raw_sha256: "2168953cce4e8d605612b5cc8690420eea1875f01d677093d1a4d5bcd691f9a5"
material_version: "digest-material-2168953cce4e8d605612b5cc8690420eea1875f01d677093d1a4d5bcd691f9a5@1"
origin_url: "https://arxiv.org/abs/2609.40341"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/eNOqlBlHjyM5t-nvvauBNA"
user_comments: "Ego4WAM 正是沿着这两个问题展开：一方面，将 Egocentric Data 拆解为 Human-Robot Alignment、Data Duration、Task Diversity、以及 Action Supervision 等不同维度；Ego4WAM 通过大规模系统性的实验总结出三个主要结论：任务对齐的人类演示能够改善域外泛化并减少机器人数据需求；数据时长和任务多样性对机器人操作性能有着不同影响；没有动作标签的视频数据也能提供有效的动态先验。Data Duration 与 Task Diversity 是两条不同的 scaling 轴，收益取决于目标能力与任务分布，盲目扩大长尾覆盖甚至可能损害精细操控表现。 -- 是不是意味着在minimal的真机数据下，砸海量人咧数据，甚至砸海量人类仿真数据，泛化能力依旧可以有足够的提高"
status: "processed"
primary_topic: "模型与策略架构"
secondary_topics: ["数据采集与数据基建"]
topic_confidence: 0.596
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Ego4WAM-Joint", "entity": "Fudan Vision and Learning Lab & Horizon Robotics", "mechanism": "基于OpenWAM与Wan-DiT潜空间流匹配的双分支WAM架构，采用Joint Shared-Attention让动作头直接读取视频分支预测的未来视觉潜表征。", "metric_or_tradeoff": "100h真机数据下RoboDojo总分20.29、成功率14.35%，较Robot-Only基线3.15%提升4.55倍；但测试时预测未来视频带来百毫秒级延迟。", "source_url": "https://mp.weixin.qq.com/s/eNOqlBlHjyM5t-nvvauBNA"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Ego4WAM Egocentric Data Pyramid", "entity": "Fudan Vision and Learning Lab & Horizon Robotics", "mechanism": "构建12万h无动作纯视频预训练+1.2万h多任务3D手部动作中训+4h同视角同桌面机器人对齐人类演示的三层金字塔，替代大规模真机遥操。", "metric_or_tradeoff": "叠衣真机需求从300条压至20条并恢复80% ID/OOD成功率；但6000类长尾稀疏数据(12Kh, 7.0%)泛化反低于4Kh高频500类(7.8%)且损害精细度。", "source_url": "https://mp.weixin.qq.com/s/eNOqlBlHjyM5t-nvvauBNA"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Ego4WAM Piper & RoboDojo Eval", "entity": "Fudan Vision and Learning Lab & Horizon Robotics", "mechanism": "在RoboDojo长时序/泛化/精细操作仿真基准及双臂Piper真机6项刚柔性任务上，正交解耦Data Duration与Task Diversity对闭环成功率的影响。", "metric_or_tradeoff": "Tier-1人机对齐演示将零真机Object-OOD抓取从10%拉升至60%；但纯视觉视频缺乏6轴力矩，RoboDojo精细操作绝对成功率仍受限于22.25%。", "source_url": "https://mp.weixin.qq.com/s/eNOqlBlHjyM5t-nvvauBNA"}]
---

<a id="digest-2168953cce4e8d60"></a>
# Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值得 scaling 的关键维度

2026-10-09 · arXiv:2609.40341 · Ego4WAM · 已整理

[本地原件归档](../../../raw/2168953cce4e8d605612b5cc8690420eea1875f01d677093d1a4d5bcd691f9a5) · 固定材料版本 `digest-material-2168953cce4e8d605612b5cc8690420eea1875f01d677093d1a4d5bcd691f9a5@1` · [一手原站](https://arxiv.org/abs/2609.40341) · [触发线索（human five）](https://mp.weixin.qq.com/s/eNOqlBlHjyM5t-nvvauBNA)

> [!IMPORTANT]
> 用户关注点（TG）：Ego4WAM 正是沿着这两个问题展开：一方面，将 Egocentric Data 拆解为 Human-Robot Alignment、Data Duration、Task Diversity、以及 Action Supervision 等不同维度；Ego4WAM 通过大规模系统性的实验总结出三个主要结论：任务对齐的人类演示能够改善域外泛化并减少机器人数据需求；数据时长和任务多样性对机器人操作性能有着不同影响；没有动作标签的视频数据也能提供有效的动态先验。Data Duration 与 Task Diversity 是两条不同的 scaling 轴，收益取决于目标能力与任务分布，盲目扩大长尾覆盖甚至可能损害精细操控表现。 -- 是不是意味着在minimal的真机数据下，砸海量人咧数据，甚至砸海量人类仿真数据，泛化能力依旧可以有足够的提高

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==Ego4WAM 是什么（核心定义）==：由复旦大学视觉与学习实验室（Fudan V&L Lab）联合地平线机器人实验室（Horizon Robotics）等机构提出的第一视角人类数据缩放规律评测框架与统一世界动作模型（World-Action Model, WAM），基于 [OpenWAM](https://arxiv.org/abs/2609.40341)（Wan-DiT 潜空间流匹配双分支骨干）构建三层 Egocentric Data Pyramid 与 Joint Shared-Attention 跨分支架构，针对现有研究（如 EgoScale、Dyna-2）将人类数据缩放简化为单一总时长标量且依赖开环手部轨迹 MSE 评测的局限，系统解耦 Human-Robot Alignment、Data Duration、Task Diversity 与 Action Supervision 四个维度在闭环机器人操作中的实际收益。
- 背景与归属：核心作者为一作 Zhihao Sun（孙志浩，复旦大学视觉与学习实验室博士生）与通讯/指导作者 Zuxuan Wu（吴祖煊），合作方包括 Horizon Robotics（Liu Liu、Xinjiang Wang、Xiaosong Jia、Zhizhong Su 等）、华中科技大学（HUST）及浙江工业大学（ZJUT），于 2026 年 9 月 30 日发表于 [arXiv:2609.40341](https://arxiv.org/abs/2609.40341)（[arXiv PDF](https://arxiv.org/pdf/2609.40341)），并同步公开 [项目主页](https://sunzhihao18.github.io/Ego4WAM/) 与 [Hugging Face 模型权重及 RoboDojo 数据包](https://huggingface.co/HorizonRobotics/Ego4WAM)。
- 核心实证与边界：在双臂 Piper 机器人 6 项真机闭环任务与 RoboDojo 仿真基准上测得关键结果——在 Place into the Basket 任务中，仅用 ID 真机训练时 Object-OOD / Scene-OOD 成功率为 10% / 0%，补充零条 OOD 真机数据的任务对齐人类演示后分别跃升至 60%（6.0x）与 20%；在 Fold Cloth 任务中，真机演示由 300 条压缩 15 倍至 20 条时，叠加 12,000h 多任务 Video-Action 中训与对齐人类演示可将 ID / Object-OOD / Scene-OOD 成功率恢复至 80% / 80% / 60%（缺少中训则崩塌，且真机演示无法降至零）；在 RoboDojo 固定 100h（0.1K 小时）真机后训练预算下，15,000h 无动作纯视频预训练将平均成功率从 3.15%（平均得分 6.39）提升至 9.45%（14.13），启用 Joint Shared-Attention 后总平均成功率达 14.35%（平均得分 20.29）。实验边界在于：真机验证仅覆盖配备平行夹爪的双臂 Piper 桌面场景，纯视频消融从 120,000h 数据池采样 15,000h 并固定单一 Wan-DiT 骨干，尚未涵盖灵巧手高自由度控制（Dexterous Manipulation）、触觉力控反馈或人类仿真合成数据对真机泛化的替代效应。

> 口径与利益披露：本文全部事实、架构细节与定量指标均来自学术论文与开源仓库一手归档（[arXiv:2609.40341](https://arxiv.org/abs/2609.40341) 及 [HorizonRobotics/Ego4WAM](https://huggingface.co/HorizonRobotics/Ego4WAM)）；Horizon Robotics 参与主导 OpenWAM 与 Ego4WAM 生态建设及模型/基准包开源，所有评测结果均在作者选定的 RoboDojo 基准与双臂 Piper 真机设定下测得。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1: Overview of the egocentric data pyramid.](assets/auto_pdf_2168953c_fig1.webp)
![原论文 p.4 · Figure 2: Illustration of the world-action model framework and unified human-robot ac…](assets/auto_pdf_2168953c_fig2.webp)
![原论文 p.6 · Figure 3: Real-robot evaluation on Place into the Basket with human data under OOD se…](assets/auto_pdf_2168953c_fig3.webp)
![原论文 p.6 · Figure 4: Real-robot evaluation on Fold Cloth with human data under different robot-d…](assets/auto_pdf_2168953c_fig4.webp)
![原论文 p.7 · Figure 5: RoboDojo evaluation under data-duration and task-diversity scaling. We visu…](assets/auto_pdf_2168953c_fig5.webp)
![原论文 p.9 · Figure 6: Real-robot evaluation across diverse manipulation tasks.](assets/auto_pdf_2168953c_fig6.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 三层第一视角数据金字塔（Egocentric Data Pyramid）与 WAM 架构

论文未将缺少精确 3D 手部姿态标注的视频直接丢弃，而是按监督信号可靠性将人类第一视角数据划分为三层金字塔结构，并运行于统一的 [OpenWAM](https://arxiv.org/abs/2609.40341)（Wan-DiT 因果视频潜空间流匹配骨干）之上：

- Tier 1（Apex）— Robot-Aligned Video-Action Data（约 4 小时 / ~4h 自采）：由人类演示者在与目标机器人部署环境直接对齐的工作空间、相机视角、物体集合与任务语义下采集，覆盖未见物体（Object-OOD）与未见场景（Scene-OOD）配置。
- Tier 2（Middle）— Multi-Task Video-Action Data（约 12,000 小时）：大规模第一视角操作视频，配对经校验的 3D 手部/手腕动作轨迹与语言标注，覆盖多达 6,000 类操作任务，用于建立跨任务的感官运动先验（sensorimotor priors）。
- Tier 3（Base）— Multi-Task Video-Only Data（约 120,000 小时数据池；受控消融采样 15,000h）：由 12,000h 含有效动作标注视频的纯视觉流与约 3,000h 无动作标注原始视频（来自 Ego4D、EPIC-KITCHENS、Ego-Exo4D、HoloAssist 等）组成；虽无精确 3D 手部轨迹与物理尺度标定，但保留了视觉状态转移、物体可供性（affordances）、形变动态与人手交互后的环境因果变化。
- 双分支与两种共享注意力配方（Attention Recipes）：Video Branch（World Model）以当前视觉潜隐表征与语言指令为条件预测未来视觉潜隐表征（可单独在 Tier 3 纯视频上预训练）；Action Branch（Policy Head）通过 OpenWAM 基于掩码的统一跨本体动作接口，结合语言指令与本体感觉状态预测连续动作块。两种耦合机制对比如下：
  1. Base Shared-Attention：未来动作 token 仅关注当前视觉观测，未来视觉预测在训练期仅作为辅助表征正则项。
  2. Joint Shared-Attention（Ego4WAM-Joint）：未来动作 token 同时关注当前视觉上下文与 Video Branch 预测的未来视觉表征（未来视觉 token 不反向依赖动作 token），使动作策略显式建立在想象的未来视觉状态之上以求解逆动力学。

#### 2. 人机对齐（Human-Robot Alignment）与极少真机数据压缩（双臂 Piper 平台）

在配备平行夹爪的双臂 Piper 机器人上，论文按 In-Distribution（ID，真机训练集已见物体与桌面）、Object-OOD（未见目标物体）与 Scene-OOD（未见背景与工作台布局）三类条件开展闭环评测：

- 零 OOD 真机数据的域外泛化（Place into the Basket 刚体抓放任务）：仅在 ID 条件采集真机遥操作数据，并分别在 Object-OOD 与 Scene-OOD 条件补充 Tier 1 任务对齐人类演示（0 条 OOD 真机轨迹）。纯真机基线（Robot-Only Baseline）的 ID / Object-OOD / Scene-OOD 成功率为 60% / 10% / 0%；加入 Object-OOD 对齐人类演示后，Object-OOD 成功率从 10% 跃升至 60%（6.0x 提升，零 OOD 真机数据即追平 ID 水平）；加入 Scene-OOD 对齐人类演示后，Scene-OOD 成功率从 0% 升至 20%（归一化任务进度得分同步大幅提高）。
- 15 倍真机演示压缩实验（Fold Cloth 柔性织物折叠任务）：
  - 100 条纯真机演示（相对 300 条全量基线削减）：ID 成功率降至 40%。
  - 100 条真机演示 + 固定任务对齐人类演示（无多任务中训）：ID 成功率升至 80%（+40 个百分点），Object-OOD 达 60%，Scene-OOD 达 80%。
  - 20 条真机演示 + 固定任务对齐人类演示（相对 300 条压缩 15 倍，无中训）：闭环性能崩塌，对齐人类演示单独存在时无法弥补真机本体感觉与动作接地（grounding）降至 20 条的缺口。
  - 20 条真机演示 + 固定任务对齐人类演示 + 12,000h 多任务 Video-Action 中训：ID 成功率恢复至 80%，Object-OOD 恢复至 80%，Scene-OOD 恢复至 60%。这表明三类数据分别承担通用感官运动先验（12,000h 中训）、目标 OOD 分布注入（对齐人类演示）与本体逆动力学校准（20 条真机），真机数据不可减为零。
- 6 项真机闭环任务覆盖：除 Place into the Basket 与 Fold Cloth 外，Ego4WAM 在 Fold Towel（多步柔性毛巾折叠）、Tighten a Bottle Cap（双臂精密协同与旋转拧紧）、Stack Plates and Bowls（多刚体空间叠放）与 Heat Food with a Microwave（长程铰接体操作：开门、放入餐盒、关门与按键控制）共 6 项真机任务上验证了闭环性能优势。

#### 3. 时长密度（Data Duration Scaling）与任务多样性（Task Diversity Scaling）正交消融（RoboDojo Figure 5）

为检验“500 类任务上的 4,000 小时”与“2,000 类任务上的 4,000 小时”是否等效，论文在 [RoboDojo](https://huggingface.co/HorizonRobotics/Ego4WAM) 基准上解耦了两条独立缩放轴：

- Axis A（Data Duration Scaling，高频任务密度放大）：固定前 500 类高频操作任务，总时长从 1,000h 增至 2,000h 再至 4,000h。RoboDojo Generalization 成功率从 5.0% 升至 7.8%（+56% 相对提升），Long-Horizon 成功率从 12.0% 升至 16.2%（+35% 相对提升），Precision 随单任务演示覆盖密度提升而单调改善。
- Axis B（Task Diversity Scaling，长尾任务扩展）：维持单任务平均时长约 2h/task 不变，将任务类别由 500 类扩至 1,000、2,000、6,000 类（对应总时长从 1,000h 扩至 2,000h、4,000h、12,000h）。Generalization 成功率仅从 5.0% 升至 7.0%（12,000h 覆盖 6,000 类任务的 7.0%，仍低于 4,000h 集中覆盖 500 类任务的 7.8%），Long-Horizon 升至 16.2%，而 Precision 随稀疏、噪声较高的长尾任务引入而出现下降。
- 等量时长预算对比（2,000h 与 4,000h）：在相同总小时预算下，将时长集中投入前 500 类高频任务在汇总指标与高精度任务上持续优于分散到 1,000 或 2,000 类任务；单任务迁移归因证实，采样不足且含噪声的长尾人类任务会对精细操作造成显著负迁移（negative transfer）。

#### 4. 无动作纯视频预训练与联合共享注意力消融（RoboDojo Table 1 & Table 2）

在相同约 100h（0.1K 小时）多任务真机后训练预算下，Table 1 量化了各训练阶段与注意力配方对闭环性能的贡献：

- 无动作纯视频预训练的独立杠杆：仅做真机后训练基线（无人类数据）在 RoboDojo 的 Average Progress Score（Avg Score）为 6.39、Average Success Rate（Avg Success Rate）为 3.15%；仅做 12,000h Video-Action 中训为 10.28 / 6.42%；而仅做 15,000h 无动作纯视频预训练（零人类动作标签）即达 14.13 / 9.45%（成功率提升至无人类基线的 3 倍，且高于 12,000h 有动作标注中训的 6.42%）。
- 多阶段课程的非完全可加性：在 15,000h 纯视频预训练基础上叠加 12,000h Video-Action 中训（Base Shared-Attention）达到 15.04 / 10.78%，说明学习前向视觉世界动态与学习人类手部动作轨迹之间存在显著信息重叠，且先以纯视频建立前向视觉动态是更优的训练课程顺序。
- Joint Shared-Attention 跃升与分项表现（Table 2）：启用 Joint Shared-Attention 后，Ego4WAM Full（100h 真机 + 15,000h 第一视角人类数据）在 RoboDojo 的总 Avg Score 跃升至 20.29，总 Avg Success Rate 达 14.35%（包含 Memory 与 Open 类别共同求均）。其中三个核心分项为 Generalization（Score 17.19 / SR 12.17%）、Precision（Score 31.16 / SR 22.25%）与 Long-Horizon（Score 44.16 / SR 29.75%），并在精细控制与长程任务上超越多款使用数千小时真机遥操作数据训练的通用 VLA/WAM 基线。

### 横向对比

![Ego4WAM：当人类数据迈向百万小时，探索数据时长之外真正值…：RoboDojo Avg Success Rate对比](assets/auto_2168953c_bar.svg)

| 训练管线配置（固定 ~100h 真机后训练） | 纯视频预训练（15,000h 无动作） | 视频—动作中训（12,000h） | Shared-Attention 形式 | RoboDojo Avg Score | RoboDojo Avg Success Rate |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 1. Robot Post-Train Only（无人类数据） | 无 | 无 | Base | 6.39 | 3.15% |
| 2. Mid-Train Only（跳过纯视频预训练） | 无 | 有（12,000h） | Base | 10.28 | 6.42% |
| 3. Video-Only Pre-Train Only（零人类动作标签） | 有（15,000h） | 无 | Base | 14.13 | 9.45% |
| 4. Video Pre-Train + Video-Action Mid-Train | 有（15,000h） | 有（12,000h） | Base | 15.04 | 10.78% |
| 5. Video Pre-Train + Joint Shared-Attention（Ego4WAM Full） | 有（15,000h） | — / Joint | Joint（读取预测未来视觉） | 20.29 | 14.35% |

- 相对论文引用的同期缩放工作谱系：EgoScale（arXiv:2602.16710，NVIDIA GEAR / Danfei Xu 团队，20,854h 第一视角视频预训练）与 Dyna-2（Dyna Robotics，1-Million-Hour World-Action Model 缩放律报告）主要沿单一时长标量与开环预测误差构建缩放律；Ego4WAM 则与 Fast-WAM（arXiv:2603.16666）、RoboDojo（arXiv:2607.04434）、EgoVerse（RSS 2026）及 EgoWAM（arXiv:2607.08436）共同指向闭环真机评测与非对称数据分层设计。

### 核心观点

- ==观点==：本工作台推断，在极少真机数据（如 20 条目标任务示范）下投入大规模第一视角人类数据确实能显著拉升域内与域外泛化，但原文实证给出了三条硬边界：第一，极少真机演示必须同时配合大规模多任务 Video-Action 中训与任务对齐人类演示才成立（20 条真机缺少中训即崩塌），且真机演示无法归零，因为动作分支仍依赖少量真实本体感觉与逆动力学校准；第二，盲目堆砌长尾任务多样性会引发精细操作负迁移（12,000h 覆盖 6,000 类任务的泛化率 7.0% 反而不如 4,000h 集中 500 类任务的 7.8%），工程上更有效率的配置是以 Tier 3 无动作纯视频预训练确立前向物理动态，再用高频核心任务密度与 Joint Shared-Attention 提取动作收益；第三，Ego4WAM 全部训练信号均来自真实第一视角人类视频与真机遥操作，并未检验人类仿真合成数据对真机 OOD 泛化的等效性，跨向仿真人类数据仍需独立实证。

---

## 原文摘录与一手信源存证

> 论文题目： Ego4WAM: What Matters When Scaling Egocentric Human Data for Robot Learning?
> — 原文摘录，文字段落 1；证据 `digest-material-2168953cce4e8d605612b5cc8690420eea1875f01d677093d1a4d5bcd691f9a5-excerpt-1@1`

> 近年来，利用大规模 Egocentric Human Data 提升机器人基础模型的能力，正逐渐成为具身智能领域的重要研究趋势。 人类每天都在不同的环境中与丰富的物体交互，执行不同的任务，而第一视角操作视频天然记录着手部动作、物体交互和场景变化。从 EgoScale 到 Dyna-2，研究者持续扩大第一视角人类操作数据的规模，希望通过海量人类经验突破真实机器人数据采集效率有限的瓶颈。
> — 原文摘录，文字段落 2；证据 `digest-material-2168953cce4e8d605612b5cc8690420eea1875f01d677093d1a4d5bcd691f9a5-excerpt-2@1`

一手材料：

- Ego4WAM: What Matters When Scaling Egocentric Human Data for Robot Learning? (arXiv:2609.40341 & Project Dossier) · Fudan University (Vision and Learning Lab) & Horizon Robotics / arXiv:2609.40341 · [原站](https://arxiv.org/abs/2609.40341) · [主体档案：Horizon Robotics](../entities/companies/Horizon%20Robotics.md) / [主体档案：Fudan Vision and Learning Lab](../entities/labs/Fudan%20Vision%20and%20Learning%20Lab.md) / [主体档案：Zhihao Sun](../entities/people/Zhihao%20Sun.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/drive/folders/1ZIgKmZ2N95-AOAlhhzs2GDQ2iZw3yT4S)
  材料版本 `digest-material-6d6f90771c734ecd77a621d3449f54f43ec8a75eda40c50bee3f0b58aae20dba@1`；获取方式 `primary_source_dossier_compilation`。
  > PRIMARY SOURCE ARCHIVAL DOSSIER Paper Title: Ego4WAM: What Matters When Scaling Egocentric Human Data for Robot Learning? — 原文提取
  > In reality, egocentric human data is highly heterogeneous across human-robot alignment, behavioral density, task diversity, and supervision fidelity. — 原文提取

归属与范围：已穿透微信二手编译稿（human five），完整核查并归档复旦大学（吴祖煊、孙志浩）与地平线（苏志忠、王新疆、刘流等）发表的一手论文《Ego4WAM: What Matters When Scaling Egocentric Human Data for Robot Learning?》（arXiv:2609.40341）、项目主页（https://sunzhihao18.github.io/Ego4WAM/）与 HuggingFace 模型库（HorizonRobotics/Ego4WAM），提取完整实验表（Table 1、Table 2、Figure 5 及 Piper 双臂真机 6 项任务数据），并结合本工作台具身智能与 AI 训练数据证据链深度回应用户关于「Minimal 真机数据下砸海量人类数据与海量人类仿真数据的泛化边界」追问。

[返回赛道总览](../赛道总览.md#digest-2168953cce4e8d60) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
