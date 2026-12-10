---
title: "上海交大、创智学院、穹彻智能联合发布 UniFlowWAM： 当「流」成为模态"
type: blog_digest
sector: "具身智能"
source: "SJTU MVIG · 上海创智学院 · 穹彻智能 (arXiv:2610.30991)"
published_at: "2026-11-02"
raw_sha256: "40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2"
material_version: "digest-material-40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2@1"
origin_url: "https://arxiv.org/abs/2610.30991"
trigger_source: "42号电波"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9721
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "UniFlowWAM", "entity": "Noematrix (穹彻智能) / SJTU MVIG", "mechanism": "在 LDA-1B 上新增 3D 流专家构成三专家 MM-DiT（DINOv3 视觉、MotionCrafter 4D VAE 场景流、动作），以 10 目标角色网格联合训练并在推理时用可学习占位符旁路流分支。", "metric_or_tradeoff": "推理零抽流/零深度相机延迟，ALOHA 真机四任务平均成功率 87.0%（vs π0.5 68.5%）；但流表征不含力与摩擦且初态扰动仅 66.0%。", "source_url": "https://arxiv.org/abs/2610.30991"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "UniFlowWAM 中训管线", "entity": "Noematrix (穹彻智能) / SJTU MVIG", "mechanism": "离线使用单目 3D 追踪器 Track4World 与 SAM 分割生成 3D 位移伪标签，在 48 张 NVIDIA H200 GPU（全局批大小 1,536）上对 214,443 条回合、1,200 小时跨 10 本体数据做联合中训。", "metric_or_tradeoff": "相比底座 EI-30k（3 万小时）流中训仅 1,200 小时；依赖离线伪标签存在时序跳变及掩码丢失背景上下文噪声。", "source_url": "https://arxiv.org/abs/2610.30991"}]
---

<a id="digest-40c9215721a303a7"></a>
# 上海交大、创智学院、穹彻智能联合发布 UniFlowWAM： 当「流」成为模态

2026-11-02 · SJTU MVIG · 上海创智学院 · 穹彻智能 (arXiv:2610.30991) · 有来源缺口

[本地原件归档](../../../raw/40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2) · 固定材料版本 `digest-material-40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2@1` · [一手原站](https://arxiv.org/abs/2610.30991)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==UniFlowWAM 是什么（核心定义）==：由上海交通大学 MVIG 实验室、上海创智学院与穹彻智能（Noematrix）联合提出的统一世界动作模型（Unified World-Action Model），在扩散变换器（MMDiT）中为场景级 3D 流设置独立专家分支，通过联合自注意力与十目标角色网格训练，将视觉语义（DINOv3 未来特征）与 4D 几何位移（点图与 3D 场景流）统一纳入策略学习，在推理阶段无需提取场景流即可直接输出动作块（[arXiv:2610.30991](https://arxiv.org/abs/2610.30991)）。
- 背景与归属：论文第一作者为 Jialin Tian（上海交大 MVIG、上海创智学院）与 Zhuofan Li（上海交大 MVIG、穹彻智能），共同作者包括 Xinkai Wang、Bokai Lin、Chenyi Wang、Xinyu Zhan、Cewu Lu（卢策吾）与通讯作者 Lixin Yang（杨立辛），署名机构覆盖 MVIG@SJTU、Shanghai Innovation Institute 与 Noematrix（穹彻智能），项目主页公开于 [UniFlowWAM Project Page](https://kksham111.github.io/UniFlowWAM_ProjectPage/)。
- 核心实证与边界：在仿真基准上，UniFlowWAM 将无流底座模型 LDA 在 RoboCasa-GR1 桌面 24 项任务（11 个随机种子均值）上的成功率由 52.11%（论文摘要四舍五入口径为 52.1%）提升至 56.38%（摘要口径 56.4%，最佳种子达 58.9%），在 LIBERO 上保持 98.05%（表 3 计作 98.1%，同区间主流基线在 97% 至 99%）的分布内成功率，并在 7 维扰动基准 LIBERO-Plus 上零样本达到 87.65%（表 3 计作 87.7%），其中相机视角扰动达 96.9%（最强基线 Track4Action 为 76.6%）；在 AgileX Cobot Magic（ALOHA 构型双 6-DoF PiPER 臂）四项真机双臂任务上，平均成功率达 87.0%（过程里程碑得分 92.3），高于对比基线 π0.5 的 68.5%（过程分 77.0）、DreamZero 的 30.0%（过程分 34.5）与复现 LDA 的 15.5%（过程分 17.8）。实验边界方面，3D 流中训规模约 1,200 小时，小于底座模型 LDA 的 EI-30k 预训练语料；训练伪标签依赖 Track4World 离线单目提取并辅以 SAM 前景分割，存在孤立帧间流向反转噪声；ALOHA 真机测试采用每任务独立采集 50 条演示、分任务单独后训练并在预设固定初始条件（均处于演示覆盖域内）下评测 50 次，跨任务统一权重、演示域外泛化与力控紧配合场景尚未验证。

> 口径与利益披露：本导读依据作者团队于 2026 年 10 月 22 日在 [arXiv:2610.30991](https://arxiv.org/abs/2610.30991) 公开的原始研究论文编写；论文署名含商业具身智能公司 Noematrix（穹彻智能），全文未披露外部商业赞助限制，实测对比覆盖同源底座 LDA 及外部基线 π0.5、DreamZero、OpenWAM-α 等，真机演示由作者实验室自采。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1. UniFlowWAM overview: UniFlowWAM couples visual features, scene-level 3D flo…](assets/auto_pdf_40c92157_fig1.webp)
![原论文 p.4 · Figure 2. Network architecture. Actions, scene-level 3D flow, and future visual featu…](assets/auto_pdf_40c92157_fig2.webp)
![原论文 p.9 · Figure 3. Real-world manipulation tasks. Instructions and scored milestones for four…](assets/auto_pdf_40c92157_fig3.webp)
![原论文 p.10 · Figure 4. Results of real-world manipulation on ALOHA. Solid bars give the full-task…](assets/auto_pdf_40c92157_fig4.webp)
![原论文 p.10 · Figure 5. Demonstration coverage on two real-robot tasks. Left: chili transfer, with…](assets/auto_pdf_40c92157_fig5.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

- ==三模态平等架构（Three-Expert MM-DiT）==：UniFlowWAM 以公开的 [LDA-1B](https://arxiv.org/abs/2610.30991) 视觉-动作预训练权重为底座，在 16 层 MM-DiT 中保留视觉专家与动作专家权重，新增从头训练的 3D 流专家。三种模态（动作块 a、3D 流隐变量 m、未来视觉特征 v）各自维护独立的归一化层、Q/K/V 投影、前馈网络与 AdaLN 调制参数，仅在联合自注意力（joint self-attention）中经 QK-Norm 交互；语言指令与当前观测由冻结的 Qwen3-VL-4B 编码后通过交叉注意力注入各专家。位置编码同时保留底座绝对位置嵌入与共享 (t, h, w) 三维坐标系下的 MM-RoPE（动作与状态 Token 置于网格原点 (0, 0)，流补丁化器每 2 个隐帧合并为 1 个 Token）；消融实验表明，在 LIBERO-Plus 上移除 MM-RoPE 会使各检查点下降 1.1 至 2.8 个百分点（最佳检查点降 2.5 个百分点，集中于机器人初始状态扰动），移除绝对位置嵌入则损失 1.5 至 4.4 个百分点。
- ==离线 3D 流编码与失败架构取舍==：针对时间窗 [t, t+H] 的单目 RGB 视频，先用冻结的 Track4World 估计逐像素 3D 点图 P 与帧间 3D 位移 F，再用 SAM 分割剥离背景以抑制追踪噪声，随后由冻结的 MotionCrafter 4D VAE 分别编码位置与位移序列并在通道维拼接为隐变量 m（推理时无需深度传感器或流提取器）。论文第 4.5 节记录了两项被淘汰的工程设计：
  1. 图像 VAE 编码坍缩：团队最初模仿 Im2Flow2Act 将相对首帧的 (Δx, Δy, Δz) 映射至 RGB 通道并用冻结 SDXL 图像 VAE 编码，虽能正常重建且去噪损失下降，但生成的流对所有输入几乎坍缩为数据集均值，最终改用专为几何与运动训练的 MotionCrafter 4D VAE。
  2. 渐进门控反而掉点：为保护 LDA 预训练知识，团队曾尝试对已有 Token 指向流 Token 的注意力 Logits 设置按快/慢时间表开启的逐层门控，在 RoboCasa-GR1 21 个随机种子上快门控均值较无门控低 3.3 个百分点，因此全量实验均取消门控。
- ==十目标角色网格（Role-Conditioned Grid）与零流推理==：围绕联合条件分布 p(a, m, v | ct)（上下文 ct 包含当前观测 ot、本体状态 st 与指令 ℓ），每次训练采样一个目标角色分配，将三种模态分别设为 Target（加噪并计算 Flow Matching 速度损失）、Condition（干净输入且无损失）或 Absent（可学习占位符，向注意力暴露缺省信号）。10 个目标包括 3 个单模态预测（直接策略、视觉预测、流预测）、6 个单条件跨模态预测（含逆动力学、流条件策略、前向动力学等对称组合）以及 1 个面向动作的双条件逆动力学 p(a | m, v, ct)。任务平衡采样器保证每个 Batch 覆盖全部 10 个目标；测试部署时仅启用直接策略目标 p(a | ct)，流与未来视觉槽位填入学习好的占位符，实现与无流策略同路径的低开销推理。
- ==中训语料规模与算力配置==：3D 流中训融合三套公开机器人相机录像数据集，共 214,443 条轨迹、1.33 亿帧（约 1,200 小时），覆盖 10 种机械臂本体，以 3 帧步长采样 16 步时间窗生成约 4,200 万个训练窗口，具体包括 RoboCOIN（6 种平台 47,050 条）、RoboMIND 2.0（含 Franka 与 UR 在内 3 种本体 140,231 条）及 MolmoAct2-BimanualYAM（YAM 双臂 27,162 条）。模型在 48 张 NVIDIA H200 GPU 上以全局批大小 1,536 完成中训；下游后训练阶段冻结 DINOv3，动作模型学习率为 1e-4、VLM 学习率为 1e-5（RoboCasa-GR1 训练 500k 步含 5k 预热，LIBERO 默认训练 120k 步）。
- ==仿真与真机消融证据（边缘分布收益）==：
  - RoboCasa-GR1（单 egocentric 视角、29 自由度 GR-1 灵巧手桌面任务，共 24,000 条演示 / 600 万帧 / 20 fps 下 83.6 小时）：带 3D 流中训的 UniFlowWAM（56.38% ± 1.47%）与不带中训版本（54.84% ± 1.00%）均超过官方发布 LDA（52.11% ± 2.24%）与复现 LDA（52.76% ± 1.16%）。增益集中在底座薄弱任务上——在发布版 LDA 平均成功率低于 50% 的 10 个任务上全部取得提升，平均提高 6.47 个百分点，其余 14 个任务平均提高 2.71 个百分点。
  - LIBERO 与 LIBERO-Plus（单 Franka Panda 臂，40 任务分布内及 10,030 条 7 轴扰动零样本测试）：UniFlowWAM 在光照（98.0%）、传感器噪声（98.1%）与相机视角（96.9%）扰动下居对比方法首位，但在机械臂初始状态（66.0%）与背景（87.3%）维度分别低于 π0.5（76.8%、95.5%）与 LaMP（69.6%、97.4%）。
  - ALOHA 真机任务与训练目标消融：四项任务各采集 50 条演示并按里程碑（4 至 6 步）打分，UniFlowWAM 全任务均居首位（Chili 94%、Cabbage 80% / 过程分 92.5、Pen 90%、Towel 84%）。复现版 LDA 因执行时机械臂剧烈抖动常在首个里程碑前撞飞物体，失败样本平均仅得 3/100 里程碑分（UniFlowWAM 失败样本仍保留 41/100 过程分）。在 25 次/任务的四阶目标嵌套消融（obj-1 仅策略、obj-4 四项视觉动作、obj-7 流仅作条件、obj-10 十目标完整网格）中，Chili 从 76% 升至 94%，高难度双臂协同任务 Pen 从 76% 升至 90%（其中 obj-4 为 80%，引入流后提升 10 个百分点），柔性折叠任务 Towel 从 72% 升至 84%（obj-4 为 76%，引入流后提升 8 个百分点）。失败解剖显示，Chili 任务 90° 侧放样本因训练演示集中在 0° 顺向抓取而分布稀疏，仅策略训练在此组别 5 次仅成功 1 次（20%，占其全部 6 次失败中的 4 次），完整十目标网格在同一侧放组别成功率达到 80%。

### 横向对比

| 模型 | 3D 流与世界建模机制 | RoboCasa-GR1 (SR %) | LIBERO-Plus 总分 / 相机扰动 (%) | ALOHA 真机四任务均值 (SR % / 过程分) |
| :--- | :--- | :--- | :--- | :--- |
| UniFlowWAM (本文) | MMDiT 独立 3D 流专家 + 10 目标角色网格，零流推理 | 56.38 (11 种子均值) / 58.9 (最佳种子) | 87.7 (最佳检查点 87.65) / 96.9 | 87.0 / 92.3 |
| LDA / LDA-1B | 视觉-动作 4 目标潜在动力学（无 3D 流） | 52.11 (复现 52.76) / 55.4 (1B 报告) | 69.5 / 33.1 | 15.5 / 17.8 |
| π0.5 | 视觉-语言-动作流模型（无 3D 流专家） | – | 84.7 / 72.2 | 68.5 / 77.0 |
| Track4Action | 3D 点追踪蒸馏监督，推理期不含流 | – | 82.3 / 76.6 | – |
| LaMP | 3D 场景流作为隐式运动先验条件 | – | 79.3 / 64.5 | – |
| OpenWAM-α | 模块化世界-动作预训练架构 | 60.5 | 69.2 / 33.8 | – |
| DreamZero | 视频生成驱动世界-动作基线（ALOHA 对比） | – | – | 30.0 / 34.5 |

注：表中数据均摘自 [arXiv:2610.30991](https://arxiv.org/abs/2610.30991) 表 2、表 3 及图 4；– 表示原论文该基准未报告对应数值。

### 核心观点

- ==观点==：本工作台推断，UniFlowWAM 的核心工程贡献在于验证了「将 4D 几何位移作为与视觉语义平等的内部扩散模态，可在不增加部署端传感器或推理流计算的前提下，显著压低视角漂移与演示边界样本的策略失效率」，其关键前提是使用专为 4D 几何-运动设计的隐空间（MotionCrafter 4D VAE）替代图像 VAE 以避免生成坍缩；受限于当前仅约 1,200 小时的 3D 流中训规模、Track4World 单目伪标签的时序噪声以及 ALOHA 单任务独立后训练的评测口径，该方案跨本体多任务统一权重表现与接触密集型装配泛化仍待更大规模流预训练与多任务真机评测检验。

---

## 原文摘录与一手信源存证

> 近半年来，有关 WAM 的研究越发出现一种趋势，即将物理世界的信号提取为抽象模态，成为数据并进入编码器中，用于具身模型的学习。积水成冰，随着越来越多的团队叩问什么样的编码形式最有利于模型的数据吸收效率，模态已不仅仅局限于世界知识、动作信息，或是世界与动作之间的耦合，而逐渐扩展至了时间、因果关系、未来状态等等。可以说，模态本身也在愈发抽象。
> — 原文摘录，PDF p.1；证据 `digest-material-40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2-excerpt-1@1`

> UniFlowWAM 之前，上海交通大学 MVIG 实验室、上海创智学院、穹彻智能发表于ECCV 2026 的 ChronoFlow-Policy 和 LaMP 已经将三维交互流确立为观测理解与动作预测之间的中介信号。UniFlowWAM 便是他们的最新力作。
> — 原文摘录，PDF p.2；证据 `digest-material-40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2-excerpt-2@1`

> 上海交通大学视觉与智能（MVIG）实验室联合上海创智学院、穹彻智能最新发布了UniFlowWAM。据悉，这是一种融合视觉语义与 4D 几何的统一世界 — 动作模型，能够将3D 场景流提升为与视觉、动作地位对等的第三种模态。该研究的共同第一作者为 Jialin Tian、 Zhuofan Li ，二人同为上海交通大学 MVIG 实验室成员。
> — 原文摘录，PDF p.2；证据 `digest-material-40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2-excerpt-3@1`

一手材料：

- UniFlowWAM: A Unified World-Action Model with Visual Semantics and 4D Geometry · Jialin Tian et al. / arXiv · [原站](https://arxiv.org/abs/2610.30991) · [主体档案：Noematrix (穹彻智能)](../entities/companies/Noematrix%20%28%E7%A9%B9%E5%BD%BB%E6%99%BA%E8%83%BD%29.md) / [主体档案：Jialin Tian](../entities/people/Jialin%20Tian.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1jkBs9HdS8cdEC85-XIGIvsnxjvbMty61/view?usp=drivesdk)
  材料版本 `digest-material-85f119875bdc158100156da280ff1b37209aa32c8c008fe170f2413398c0ecaf@1`；获取方式 `http_pdf`。
  > Robot demonstrations record what the robot saw and what it did. They do not specify how the 3D world changed in between. — PDF p.1
  > A robot manipulates objects by moving its own body. Its action labels only record the commands that its joints or end-effector execute. What those commands do to the scene is left unwritten. — PDF p.1

归属与范围：已复用归档的 arXiv:2610.30991v1 完整 14 页论文 PDF（47,979 字符），逐表核查三专家 MM-DiT、10 目标角色网格（含 4 项基模型任务与 6 项流任务）、约 1,200 小时 / 214,443 回合（RoboCOIN 47,050 + RoboMIND 2.0 140,231 + MolmoAct2-BimanualYAM 27,162）在 48 张 NVIDIA H200 的中训细节，以及 RoboCasa-GR1（56.38% 均值 / 58.9% 峰值 vs LDA 52.11%）、LIBERO（98.1%）、LIBERO-Plus（87.7% 均值 / 相机扰动 96.9% 但机器人初态仅 66.0%）和 AgileX Cobot Magic ALOHA 真机（87.0% 成功率 / 92.3 过程分 vs π0.5 68.5% / DreamZero 30.0% / LDA 15.5%）实测表现。

来源缺口：

- `pending_verification`：UniFlowWAM 当前 3D 流中训规模约 1,200 小时（远低于底座 LDA 的 30,000 小时 EI-30k），依赖 Track4World 离线单目伪标签（存在时序方向反转与 SAM 丢失背景噪声），且 ALOHA 真机评测采用每任务独立采集 50 条演示与固定初始条件带测试，多任务统一权重表现及力控紧配合场景尚未验证。 [线索](https://arxiv.org/abs/2610.30991)
- `unverified_claim`：实体关系入库跳过 (Jialin Tian --produces--\> UniFlowWAM)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (Noematrix --produces--\> UniFlowWAM)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-40c9215721a303a7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
