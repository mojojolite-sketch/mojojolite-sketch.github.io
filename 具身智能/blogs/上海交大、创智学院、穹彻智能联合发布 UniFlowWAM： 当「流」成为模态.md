---
title: "上海交大与穹彻智能发布 UniFlowWAM：把 3D 场景流设为独立扩散模态，零流推理下真机双臂提至 87%"
type: blog_digest
sector: "具身智能"
source: "SJTU MVIG · 上海创智学院 · 穹彻智能 (arXiv:2610.30991)"
published_at: "2026-11-02"
raw_sha256: "40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2"
material_version: "digest-material-40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2@1"
origin_url: "https://arxiv.org/abs/2610.30991"
trigger_source: "42号电波"
trigger_url: ""
trigger_title: "上海交大、创智学院、穹彻智能联合发布 UniFlowWAM： 当「流」成为模态"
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
# 上海交大与穹彻智能发布 UniFlowWAM：把 3D 场景流设为独立扩散模态，零流推理下真机双臂提至 87%

2026-11-02 · SJTU MVIG · 上海创智学院 · 穹彻智能 (arXiv:2610.30991) · 有来源缺口

[本地原件归档](../../../raw/40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2) · 固定材料版本 `digest-material-40c9215721a303a76c1e466ca6b7e6b671413260f1d89fccf180cd56e107a9a2@1` · [一手原站](https://arxiv.org/abs/2610.30991)

## 观点

- 观点：==上海交大 MVIG、上海创智学院与穹彻智能（Noematrix）推出 UniFlowWAM，在公开底座 LDA-1B 上增设独立 3D==场景流专家并以十目标角色网格训练，部署时以占位符替代流输入实现零深度相机推理，将 ALOHA 真机四任务均值拉至 87.0%（领先 π0.5 18.5 个百分点），但目前限于 1,200 小时中训与单任务 50 条演示微调。
- 定义：拆解 arXiv:2610.30991 在三专家 MMDiT、MotionCrafter 4D VAE 与零流推理上的增量架构改动及跨基准实证。
- 背景与归属：论文由 Jialin Tian、Zhuofan Li 等主笔，卢策吾与杨立辛指导，2026-10-22 发布，署名 MVIG@SJTU、SII 与穹彻智能。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1. UniFlowWAM overview: UniFlowWAM couples visual features, scene-level 3D flo…](assets/auto_pdf_40c92157_fig1.webp)
![原论文 p.4 · Figure 2. Network architecture. Actions, scene-level 3D flow, and future visual featu…](assets/auto_pdf_40c92157_fig2.webp)
![原论文 p.9 · Figure 3. Real-world manipulation tasks. Instructions and scored milestones for four…](assets/auto_pdf_40c92157_fig3.webp)
![原论文 p.10 · Figure 4. Results of real-world manipulation on ALOHA. Solid bars give the full-task…](assets/auto_pdf_40c92157_fig4.webp)
![原论文 p.10 · Figure 5. Demonstration coverage on two real-robot tasks. Left: chili transfer, with…](assets/auto_pdf_40c92157_fig5.webp)
<!-- primary-visual-gallery:end -->

## 相对底座 LDA-1B 的增量改动与被淘汰试错

UniFlowWAM 从公开预训练权重 LDA-1B 起步，在 16 层 MMDiT 中保留既有视觉与动作两条专家路径，专门从头新增一条 3D 场景流专家通路。三条模态分支各自持有独立的层归一化、线性投影与 AdaLN 调制参数，只在联合自注意力层经 QK-Norm 交换跨模态信息；自然语言指令与当前观测则由冻结的 Qwen3-VL-4B 经交叉注意力注入。位置编码方面，团队同时保留绝对位置嵌入与共享三维坐标系 MM-RoPE，消融实验显示移除任意一项都会让 LIBERO-Plus 成绩下滑 1.1 至 4.4 个百分点。

为了把单目 RGB 视频转成可供扩散学习的 3D 运动表征，训练流水线先用冻结的 Track4World 离线估算单目 3D 点图与帧间位移，再借 SAM 抠除静态背景，最后交由 MotionCrafter 4D VAE 压缩进潜空间。论文第 4.5 节坦率公开了两条走不通的工程弯路：
- 图像 VAE 编码坍缩：团队最初效仿 Im2Flow2Act 直接套用 SDXL 图像 VAE 编码流场，虽然去噪损失曲线稳步下降，生成结果却全部坍缩为数据集均值，迫使架构全面切换至 4D 时空 VAE。
- 渐进门控反拖后腿：为防止新专家干扰底座预训练权重而引入的流注意力渐进门控，反而令 RoboCasa-GR1 均值倒退 3.3 个百分点，最终全数拆除。

## 十目标角色网格与零流部署机制

在训练调度上，UniFlowWAM 把潜在视觉、3D 场景流与动作三类槽位在每次迭代中随机映射为 Target、Condition 或 Absent 三种角色，组合成 3 个单模态、6 个单条件跨模态与 1 个双条件逆动力学共 10 个训练目标。这套角色网格让模型在训练阶段充分吸收 3D 几何运动先验，到了真机推理阶段只需激活直接策略通路，并在流槽位与未来视觉槽位填入学习好的占位符，从而在零深度相机、零额外传感器延迟的条件下复现 3D 感知增益。

中训阶段共汇聚 214,443 条轨迹（1.33 亿帧、约 1,200 小时、横跨 10 种机器人本体），拆分为 RoboMIND 2.0 的 140,231 条、RoboCOIN 的 47,050 条与 MolmoAct2-BimanualYAM 的 27,162 条，切出约 4,200 万个 16 步训练窗口，在 48 张 NVIDIA H200 集群上完成中训。

## 跨基准实测对照与稀疏边界表现

| 模型 | 3D 几何机制 | RoboCasa-GR1（24 任务） | LIBERO-Plus 总分 / 相机扰动 | ALOHA 真机均值 / 过程分 |
| :--- | :--- | :--- | :--- | :--- |
| UniFlowWAM | 三专家 MMDiT + 十目标零流推理 | 56.38%（最佳种子 58.9%） | 87.65% / 96.9% | 87.0% / 92.3 |
| LDA / LDA-1B | 无 3D 流四目标潜在动力学 | 52.11% | 69.5% / 33.1% | 15.5% / 17.8 |
| π0.5 | 视觉语言动作流（无 3D 流） | — | 84.7% / 72.2% | 68.5% / 77.0 |
| Track4Action | 3D 点追踪蒸馏监督 | — | 82.3% / 76.6% | — |

- 仿真薄弱项拉升与视角抗扰：在 RoboCasa-GR1 24 项桌面任务（11 种子）中，整体较底座提升 4.27 个百分点，且原底座低于 50% 的 10 项薄弱任务平均拉升 6.47 个百分点；LIBERO 分布内保持 98.05%，在 7 维扰动基准 LIBERO-Plus 零样本拿到 87.65%，尤其相机视角扰动达 96.9%（远超 Track4Action 的 76.6% 与 LDA 的 33.1%），但在初始状态（66.0%）与背景扰动（87.3%）维度仍逊于 π0.5 与 LaMP。
- 真机四任务与 90° 边界消融：在 AgileX Cobot Magic（双 6-DoF PiPER 臂）真机上，Chili 94%、Cabbage 80%、Pen 90%、Towel 84%，均值 87.0%（过程分 92.3），显著拉开 π0.5（68.5%）、DreamZero（30.0%）与复现 LDA（15.5%）；针对 90° 侧放等稀疏边界构型，十目标网格把成功率从纯策略基线的 20% 推至 80%。

## 交叉核查与口径边界

- 训练与测试口径约束：本工作台核查确认，1,200 小时 3D 流中训体量远小于底座 EI-30k 语料，Track4World 单目伪标签亦存在帧间流向反转噪声；ALOHA 真机为每任务采集 50 条演示单独后训练并在域内固定初始态评测，尚未验证跨任务统一权重与域外泛化。
- 商业与复现提示：本工作台推断，论文含商业公司穹彻智能署名，其验证了 4D 潜空间流模态压低相机视角漂移的工程价值，但高接触力控装配与万小时级流预训练仍待后续开源复现。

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
- `pending_verification`：实体关系入库跳过 (Jialin Tian --produces--\> UniFlowWAM)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `pending_verification`：实体关系入库跳过 (Noematrix --produces--\> UniFlowWAM)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-40c9215721a303a7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
