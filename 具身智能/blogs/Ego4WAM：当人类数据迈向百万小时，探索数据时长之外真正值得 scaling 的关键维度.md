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

- 观点：==第一人称人类数据扩展须以任务样本密度优先，搭配纯视频预训练与联合注意力可将世界动作模型成功率拉升 4.5 倍==；固定百小时真机微调下，均值成功率由 3.15% 升至 14.35%。
- 定义：复旦与地平线提出三层第一人称数据金字塔与联合注意力架构，破解百万小时人类数据标注分配难题。
- 背景与归属：复旦 V&L 实验室与地平线等团队 2026-09-30 发布的 arXiv:2609.40341 一手开源论文。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1: Overview of the egocentric data pyramid.](assets/auto_pdf_2168953c_fig1.webp)
![原论文 p.4 · Figure 2: Illustration of the world-action model framework and unified human-robot ac…](assets/auto_pdf_2168953c_fig2.webp)
![原论文 p.6 · Figure 3: Real-robot evaluation on Place into the Basket with human data under OOD se…](assets/auto_pdf_2168953c_fig3.webp)
![原论文 p.6 · Figure 4: Real-robot evaluation on Fold Cloth with human data under different robot-d…](assets/auto_pdf_2168953c_fig4.webp)
![原论文 p.7 · Figure 5: RoboDojo evaluation under data-duration and task-diversity scaling. We visu…](assets/auto_pdf_2168953c_fig5.webp)
![原论文 p.9 · Figure 6: Real-robot evaluation across diverse manipulation tasks.](assets/auto_pdf_2168953c_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

具身智能希望借海量第一人称人类视频突破真机遥操瓶颈，但盲目叠加时长常致收益停滞甚至掉点，现有管线暴露两类盲区：

- 纯真机基线泛化坍塌：RoboDojo 基准固定约 100 小时真机后训练，纯机器人基线均值成功率仅 3.15%（综合分 6.39）；真实双臂 Piper 叠衣演示压缩 15 倍（300 条缩至 20 条）后，单靠对齐演示直接崩溃。
- 粗放扩任务引发负迁移：沿单任务样本密度扩展（固定 500 高频任务，1,000 至 4,000 小时），泛化由 5.0% 升至 7.8%（+56%），长程由 12.0% 升至 16.2%，精度单调上升；反之将任务扩至 6,000（每项约 2 小时、共 12,000 小时），泛化停在 7.0% 且精度反降。

单任务覆盖不足时强行扩充长尾任务种类 → 动作表征被稀释并触发跨任务负迁移 → ==500 高频任务 4,000 小时预算反超 6,000 任务 12,000 小时的泛化表现==（失效边界：仅在 500–6,000 任务桌面仿真划分验证，未测十万小时级分布）。

## 三层数据金字塔与联合注意力机制

Ego4WAM 基于潜在流匹配架构 OpenWAM（Wan-DiT 底座），将第一人称数据拆为成本递减的三层：第一层约 4 小时机器人对齐数据；第二层约 12,000 小时、6,000 任务的 Video-Action（指含第一人称画面与手部三维轨迹标注的配对数据）；第三层 120,000 小时池（本次抽样 15,000 小时，含 Ego4D、EPIC-KITCHENS、Ego-Exo4D 与 HoloAssist），属零动作标注的 Video-only（指仅含视觉画面的纯视频语料，亦称 VIDEO-ONLY，即零动作纯视觉预训练范式）。

训练分三段推进：先以 15,000 小时纯视频执行 Video Pre-train（指利用无动作视频学习物理交互动力学的视频预训练），再以 12,000 小时配对数据做 Mid-Train（指桥接人类手部动作先验的中期训练，简写 Mid-train，即视频动作对齐中期训练），最后真机微调；架构改用联合 Shared-Attention（指视频与动作令牌在同一注意力层双向交互的共享注意力，表内记作 SHARED-ATTENTION，即联合共享注意力模块）。

- 仿真消融递进（固定约 100 小时真机后训练）：纯机器人 3.15%（6.39 分）< 仅 Mid-train 12,000 小时 6.42%（10.28 分）< 仅纯视频预训练 15,000 小时 9.45%（14.13 分）< 两者叠加 10.78%（15.04 分）< 共享注意力 14.35%（20.29 分；泛化 12.17%、精度 22.25%、长程 29.75%）。
- 真实双臂 Piper 验证：零真机分布外放篮子任务中，Object-OOD（指训练未见新物体形态或材质的物体分布外泛化）由 10% 升至 60%（6.0×），Scene-OOD（指背景、布局或光照切换的场景分布外泛化）由 0% 升至 20%；叠衣缩至 20 条真机演示后，加 12,000 小时中期训练将分布内、物体与场景分布外拉回 80%、80% 与 60%，但真机演示不可为零。

零动作纯视频建构物理世界模型，再由共享注意力双向打通视觉与动作 → 降低对昂贵标注与遥操的依赖 → ==固定百小时真机微调下，均值成功率较纯机器人基线提升 4.56 倍（3.15% 至 14.35%）==（失效边界：真机数据不可清零，零真机直接迁移尚未成立）。

## 证据交叉核对与失效边界

- 硬件与底座局限：真机仅测平行夹爪双臂 Piper 桌面操作，且局限于单一 Wan-DiT 架构，未检验灵巧手、触觉反馈或跨模型家族一致性。
- 抽样与替代盲区：120,000 小时视频池仅抽样 15,000 小时，百万小时拐点待实测；作者已在 Hugging Face 开源权重与 RoboDojo 数据包，尚未量化仿真合成能否替代第二层手部标注。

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
