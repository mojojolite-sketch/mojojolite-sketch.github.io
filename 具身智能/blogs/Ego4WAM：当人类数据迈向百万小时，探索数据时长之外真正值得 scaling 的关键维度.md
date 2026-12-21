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

## 观点
- 观点：复旦大学与地平线机器人联合发布的 Ego4WAM 证明，在极少真机数据下投入第一视角人类数据可显著拉升闭环泛化，但真机示范无法归零、盲目扩充长尾任务多样性还会诱发负迁移；最优配方是先用无动作纯视频奠定前向物理动态，再用高频任务密度与 Joint Shared-Attention 提取动作收益。
- 定义：基于 OpenWAM（Wan-DiT 潜空间流匹配双分支骨干）的第一视角人类数据缩放评测框架与统一世界动作模型（WAM）。
- 背景与归属：论文 `arXiv:2609.40341`（2026-09-30），一作孙志浩、通讯吴祖煊（复旦大学），联合 Horizon Robotics、HUST 与 ZJUT，权重与 RoboDojo 数据包已在 Hugging Face 开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1: Overview of the egocentric data pyramid.](assets/auto_pdf_2168953c_fig1.webp)
![原论文 p.4 · Figure 2: Illustration of the world-action model framework and unified human-robot ac…](assets/auto_pdf_2168953c_fig2.webp)
![原论文 p.6 · Figure 3: Real-robot evaluation on Place into the Basket with human data under OOD se…](assets/auto_pdf_2168953c_fig3.webp)
![原论文 p.6 · Figure 4: Real-robot evaluation on Fold Cloth with human data under different robot-d…](assets/auto_pdf_2168953c_fig4.webp)
![原论文 p.7 · Figure 5: RoboDojo evaluation under data-duration and task-diversity scaling. We visu…](assets/auto_pdf_2168953c_fig5.webp)
![原论文 p.9 · Figure 6: Real-robot evaluation across diverse manipulation tasks.](assets/auto_pdf_2168953c_fig6.webp)
<!-- primary-visual-gallery:end -->

## 三层数据金字塔与 Joint Shared-Attention

| 金字塔层级 | 规模与数据类型 | 在训练管线中的作用 |
| --- | --- | --- |
| Tier 1 | 约 4 h 与机器人工作空间/视角对齐的任务演示 | 提供最贴近部署本体的直接动作与视角锚点 |
| Tier 2 | 约 12,000 h 覆盖 6,000 类任务、配对 3D 手部轨迹 | 供给跨任务操作先验，但稀疏长尾会稀释收益 |
| Tier 3 | 120,000 h 数据池（消融采样 15,000 h）：含 Ego4D、EPIC-KITCHENS、Ego-Exo4D、HoloAssist 等无动作纯视频 | 不再丢弃无 3D 手部标注语料，先确立前向物理动态 |

OpenWAM 双分支中，Video Branch 预测未来视觉潜隐表征，Action Branch 经跨本体掩码接口输出动作块。Base Shared-Attention 仅将未来视觉当作训练期辅助正则；Joint Shared-Attention（Ego4WAM-Joint）令动作 token 同时关注当前观测与预测的未来视觉表征，从而显式求解逆动力学。

## 闭环真机压缩与正交缩放实证

- 零 OOD 真机跃升：双臂 Piper 平台 Place into the Basket 任务中，补充零条 OOD 真机数据的对齐人类演示把 Object-OOD / Scene-OOD 成功率从 10% / 0% 推至 60%（6.0×）/ 20%。
- 15 倍真机数据压缩：Fold Cloth 柔性折衣任务把真机示范从 300 条压至 20 条时，单靠对齐演示会崩塌；叠加 12,000 h 多任务中训后可将 ID / Object-OOD / Scene-OOD 恢复至 80% / 80% / 60%，并在叠毛巾、拧瓶盖、叠碗盘与微波炉加热等共 6 项真机任务验证优势。
- 时长密度胜过长尾多样性：在 RoboDojo 正交消融中，将 4,000 h 集中投入前 500 类高频任务（Axis A），Generalization 由 5.0% 升至 7.8%（+56%）、Long-Horizon 由 12.0% 升至 16.2% 且 Precision 单调改善；而按约 2 h/task 分散扩至 6,000 类共 12,000 h（Axis B），Generalization 仅 7.0% 且 Precision 下滑，证实稀疏噪声长尾诱发负迁移。
- 无动作纯视频杠杆：固定约 100 h 真机后训练预算，纯真机基线在 RoboDojo 成功率仅 3.15%（Avg Score 6.39）；12,000 h 有动作中训达 6.42%（10.28）；15,000 h 零动作纯视频预训练达 9.45%（14.13）；叠加 Joint Shared-Attention 后跃至 14.35%（Score 20.29；Generalization 12.17%、Precision 22.25%、Long-Horizon 29.75%）。

## 交叉核查与口径边界

- 对标定位：核查 `arXiv:2609.40341` 与 Hugging Face 仓库，相比 EgoScale（20,854 h）与 Dyna-2（100 万小时）偏重总时长与开环误差，Ego4WAM 给出了闭环真机与正交消融实证。
- 适用边界：实验仅限于平行夹爪双臂 Piper 桌面场景与单一 Wan-DiT 骨干，纯视频消融采样上限为 15,000 h，未覆盖高自由度灵巧手、触觉力控或仿真合成数据的替代效应。
- 本工作台推断：具身数据采购应从单纯堆叠总小时与长尾类目，转向「纯视频预训练底座 + 高频任务密度 + 少量真机校准」的非对称配比。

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
