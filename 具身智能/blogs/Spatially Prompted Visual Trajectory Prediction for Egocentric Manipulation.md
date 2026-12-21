---
title: "Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation"
type: blog_digest
sector: "具身智能"
source: "MSU · NVIDIA Research (WACV 2027 / arXiv:2605.20085)"
published_at: "2026-05-19"
raw_sha256: "d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777"
material_version: "digest-material-d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777@1"
origin_url: "https://arxiv.org/pdf/2605.20085"
trigger_source: "Yunhao Ge"
trigger_url: "https://arxiv.org/abs/2605.20085v2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8252
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "EgoSPT Modified UMI Rig", "entity": "Michigan State University", "mechanism": "使用 GoPro 170 度鱼眼相机（1920x1080 @ 30fps，下采样至 10fps）与 iPhone 视觉惯性 SLAM 恢复 6-DoF 末端轨迹，结合夹爪 ArUco 标签标定宽度，并由 9 名采集员在首帧标注双边界框", "metric_or_tradeoff": "共 2,841 条约 5 秒示范、112,856 个滑窗样本（102,832 训练 / 10,024 验证）；iPhone VIO 提升了轨迹恢复稳定性，但品类限定为 5 把叉子 x 9 个桌面容器", "source_url": "https://arxiv.org/pdf/2605.20085"}, {"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "SPOT (Flow-Matching Spatial Prompt Policy)", "entity": "Michigan State University", "mechanism": "冻结 DINOv2 ViT-B/14 同时编码首帧视觉提示图与当前帧，坐标提示经傅里叶编码与 4 层 12 头交叉注意力产生 5 个固定任务 token（无显式目标追踪器），拼接 K=4 历史动作后由 6 层流匹配解码器 10 步欧拉积分生成 H=16 步 10D 相对轨迹块", "metric_or_tradeoff": "相比扩散策略头 FDE 降 49.7%、Pos. L2 降 42.8%，冻结 DINOv2 较微调 FDE 降 33.1%；但自回归预测历史回放（Pred/Pred）下累计终点 FDE 仍达 22.59 cm、S@2 仅 3.80%", "source_url": "https://jackyfl.github.io/SP-VTP-project-page/"}]
---

<a id="digest-d609a2dfbe32e77d"></a>
# Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation

2026-05-19 · MSU · NVIDIA Research (WACV 2027 / arXiv:2605.20085) · 有来源缺口

[本地原件归档](../../../raw/d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777) · 固定材料版本 `digest-material-d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777@1` · [一手原站](https://arxiv.org/pdf/2605.20085) · [触发线索（Yunhao Ge）](https://arxiv.org/abs/2605.20085v2)

## 观点

- 观点：==以视觉空间提示替代纯语言指令，可将第一视角操作轨迹终点误差压缩 37.2% 并显著压制多物体歧义==；MSU 与 NVIDIA Research 提出的 SPOT 框架在 10,024 个验证窗口上将 10 cm 成功率提升 13.95 个百分点，但 2 cm 精细成功率仅 3.80% 且闭环误差累积仍制约直接真机部署。
- 定义：SP-VTP（空间提示视觉轨迹预测）以首帧目标与落点二维框为条件，用流匹配模型预测第一视角三维末端轨迹。
- 背景与归属：密歇根州立大学（Yifan Li 等）与 NVIDIA Research（Yunhao Ge）发表于 arXiv:2605.20085v2 并获 WACV 2027 录用，代码与 EgoSPT 数据集以 MIT 协议开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Motivation for SP-VTP. Language instructions can be ambiguous when multiple…](assets/auto_pdf_d609a2df_fig1.webp)
![原论文 p.3 · Figure 2. Illustration of the EgoSPT dataset. We use a modified UMI device equipped w…](assets/auto_pdf_d609a2df_fig2.webp)
![原论文 p.5 · Figure 3. Overview of the proposed SPOT framework. Given a first-frame task specifica…](assets/auto_pdf_d609a2df_fig3.webp)
![原论文 p.8 · Figure 7. Full trajectory visualization. We show stitched predic- tions over full epi…](assets/auto_pdf_d609a2df_fig7.webp)
![原论文 p.8 · Figure 8. First chunk visualization. We show the first-frame prompt, current observat…](assets/auto_pdf_d609a2df_fig8.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

第一视角灵巧操作长期受制于指令歧义与硬件绑定两类瓶颈。视觉轨迹预测（VTP，Visual Trajectory Prediction，即直接从视觉观测预测末端执行器未来三维运动路径而不依赖特定机械臂关节角）能够绕开具身形态差异并复用人类示教视频，但在多物体桌面场景下，纯语言指令无法精确区分外观相近的同名物体或指定具体落点坐标。现有主流基线存在两项结构性短板：其一，视觉-语言-动作模型（VLA，如 SmolVLA、OpenVLA-OFT、GR00T N1.6、π0.5*）仅接收类别级文本指令，面对多把叉子或多个容器时极易漂移至错误实例；其二，传统基于扩散模型（Diffusion）的轨迹生成器多依赖数十步迭代采样，且在长视野多步滚动中缺乏显式空间锚点，难以兼顾推理延迟与终态收敛精度。

针对上述缺口，论文提出空间提示视觉轨迹预测（SP-VTP）任务范式与对应的 SPOT（Spatially Prompted Observation-to-Trajectory，空间提示观测到轨迹）模型。任务将一次抓取放置拆解为两类显式空间角色：被操作对象（OBJ）与目标放置位置（TAR，Target，即放置落点区域），其中操作前阶段称为预抓取阶段（Pre-，即 Pre-grasp，机械爪接近并闭合前的一段轨迹），后续对应放置阶段（Placement，即携带物体移向目标容器并释放的过程）。用户或上游检测器只需在首帧提供边界框（BBOX/BBox，Bounding Box，二维矩形框坐标）或参考视觉块，即可把「拿哪一个」与「放到哪里」的定位歧义从策略网络中剥离。论文同时引入任务级终点命中指标（GET，Goal-Execution Target 对应的空间落点对齐评测口径）与自建第一视角数据集 EgoSPT（Egocentric Spatially Prompted Trajectory），形成完整基准。

语言歧义叠加多实例干扰 → 以首帧 OBJ/TAR 空间边界框与视觉裁剪替代类别文本 → ==单窗 FDE 由 17.75 cm 降至 11.14 cm（-37.2%），S@10 升 13.95 pp==（失效边界：S@2 仅 3.80%，高精密插拔与动态遮挡尚未解决）。

## EgoSPT 采集管线与 SPOT 空间条件流匹配架构

数据端，EgoSPT 采用低成本便携式改装 UMI（Universal Manipulation Interface）手持夹爪采集，脱离昂贵遥操作机械臂：

- 硬件传感管线：9 名采集者使用改装手持夹爪，集成 170 度超广角 GoPro（1920×1080、30 fps 按步长 3 下采样至 10 fps）、iPhone VIO SLAM（6-DoF 位姿）与 ArUco 标记（夹爪宽度均值 30.3 mm），图像统一缩至 224×224。
- 任务与样本规模：覆盖 5 种餐叉与 9 类容器（3 杯、3 碗、3 盘），共录 2,841 条回合（均值约 5 秒、59.7 步，相对平移 21.59 cm，最终位移 35.29 cm），切为 112,856 个窗口（训练 2,584 回合 / 102,832 窗；验证 257 回合 / 10,024 窗）。
- 三级场景梯度：横跨结构化桌面（Scene 1，931 回合 / 4,333 验证窗）、杂乱桌面（Scene 2，919 回合 / 3,079 验证窗）与 22 个随机子场景（Scene 3，991 回合 / 2,612 验证窗），采用场景-任务混合切分。

架构端，SPOT 将空间条件编码与流匹配轨迹生成解耦为三大模块：

- 任务编码器（Task Encoder）：以冻结 DINOv2 ViT-B/14（D=768）提取首帧特征，融合 BBox 渲染掩码、傅里叶位置编码与 OBJ/TAR 角色嵌入（框提示 M=4、点提示 M=2），经 4 层 12 头 Transformer 解码器压缩为 `Z_task ∈ R^{5×768}`。
- 观测编码器（Observation Encoder）：共享冻结 DINOv2 提取当前帧 257 个视觉令牌，并以 `Linear(10, D)-GELU-Linear(D, D)` 编码最近 K=4 步历史动作，拼接形成 266 个条件令牌以注入短时运动惯性。
- 流匹配动作头（Flow Matching Head）：采用 6 层 12 头 Transformer，训练期按 Beta(1.5, 1.0) 采样时间步回归速度场，推理期仅需 10 步前向欧拉积分即可输出未来 H=16 步的 10 维轨迹块 `[Δp, rot6d, g]`。

冻结 DINOv2 视觉表征配合 K=4 历史动作与 10 步流匹配 → 在不微调视觉骨干的前提下兼顾定位与平滑 → ==较扩散基线 FDE 降 49.7%、L2 降 42.8%，冻结骨干较微调再降 33.1%==（失效边界：历史窗扩至 K=8 会因过拟合惯性而退化）。

## 离线基准、闭环滚出与干预消融实证

在 3 个随机种子（42、0、1）与 10,024 个验证窗口上，SPOT 与无提示基线及四套开源 VLA 的对比结果如下：

| 模型 / 条件配置 | FDE (cm) | 位置 L2 (cm) | 旋转测地误差 | 夹爪 L1 (mm) | S@10 (%) | S@2 (%) |
| --- | --- | --- | --- | --- | --- | --- |
| SPOT (BBox + Visual) | 11.14±0.29 | 6.90 | 9.86° | 12.76 | 53.14±0.41 | 3.80 |
| SPOT (Visual-only) | — | — | — | — | 52.93±3.17 | — |
| SPOT (BBox-only) | — | — | — | — | 49.02±0.36 | — |
| SPOT (No Prompt) | 17.75±0.39 | 9.39 | — | — | 39.19 | 4.31 |
| OpenVLA-OFT (类别文本) | — | — | 8.86° | 8.00 | 41.43 | — |
| SmolVLA (类别文本) | — | — | — | — | 37.21 | — |
| GR00T N1.6 (类别文本) | — | — | — | — | 32.42 | — |
| π0.5* (类别文本) | — | — | — | — | 20.67 | — |

实证结果揭示了五条关键工程规律：

- 杂乱场景增益放大：在 22 个随机子场景构成的 Scene 3 中，SPOT（BBox+Visual）相对无提示基线的 S@10 优势拉大至 +18.63 个百分点（43.13% 对比 24.50%）；纯视觉提示虽均值接近（52.93%），但方差达 ±3.17%，叠加 BBox 后降至 ±0.41%。
- 细粒度姿态与夹爪短板：OpenVLA-OFT 在空间命中率（41.43%）落后近 12 个百分点，但在旋转测地误差（8.86° 对比 9.86°）与夹爪 L1（8.00 对比 12.76 mm）上反超，同时 SPOT 的 S@2（3.80%）低于无提示基线（4.31%）。
- 因果角色干预（Table 12）：打乱 OBJ 框使 FDE 恶化 +20.74%（11.47 至 13.84 cm），打乱 TAR 框恶化 +61.04%（18.47 cm），角色互换恶化 +92.60%（22.08 cm）；缺失 OBJ 恶化 +15.49%，缺失 TAR 恶化 +59.25%，证实落点提示权重远高于抓取物。
- 噪声鲁棒性与骨干对比（Tables 13–15）：框尺度 0.8×–1.2× 仅波动 -1.10% 至 +1.39%，中心抖动 2%–20% 使 FDE 增 2.03%–52.80%；DINOv2-Base 位置最优（11.47 cm），SigLIP 旋转/夹爪略优（9.58°/9.21 mm），SAM 落后（17.59 cm）。
- 自回归闭环滚出衰减（Tables 6–7）：257 回合（986 查询、13,906 路点）Pred/Pred 滚出中，SPOT 将终态 FDE 由 41.30 压至 22.59±0.78 cm（-45.3%）、ADE 降 27.6%，但 Chunk-FDE@16 由 11.60 漂移至 16.79 cm，终态 S@10 仅 16.86%、Combined@10 仅 5.45%（GT/GT 为 4.55 cm）。

单窗开环预测切入多步自回归闭环滚出 → 预测误差沿历史动作窗口逐块放大 → ==回合终态 FDE 扩至 22.59 cm、Combined@10 降至 5.45%==（失效边界：长时域任务仍需底层闭环控制或高频重规划兜底）。

## 交叉核查与口径边界

| 核查项 | 原文或常见误读 | 一手实证与边界（本工作台核查） |
| --- | --- | --- |
| 机构归属 | 易与红杉投资的 Trajectory 混淆 | 本工作台核查署名：作者为 MSU 与 NVIDIA Research（Yunhao Ge 现为 Dream Labs CTO），与 Trajectory 无关。 |
| 泛化切分 | 易将 Scene 3 误读为零样本新场景 | 本工作台核查：EgoSPT 采用场景-任务混合切分，三类场景均同时出现在训练与验证集。 |
| VLA 对比公平性 | 开源 VLA S@10 明显落后 | 本工作台推断：外部基线仅收类别文本而无 BBox 提示，差距反映模态红利。 |
| 真机闭环验证 | 单窗 S@10 达 53.14% | 本工作台核查：全量评测为离线轨迹与自回归回放，未提供真机物理抓取实测。 |

---

## 原文摘录与一手信源存证

> Language instructions offer a flexible way to specify task semantics but can become ambiguous in cluttered scenes containing multiple visually similar objects and candidate targets. We study Spatially Prompted Visual Trajectory Prediction (SP-VTP), an open-loop setting in which points or bounding boxes in the first egocentric frame specify an object--target pair and condition the prediction of future 3D end-effector (EE) trajectory chunks.
> — 原文摘录，文字段落 1；证据 `digest-material-d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777-excerpt-1@2`

一手材料：

- Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation · Yunhao Ge · [原站](https://arxiv.org/abs/2605.20085v2) · [主体档案：Xiaobo Tan](../entities/people/Xiaobo%20Tan.md) / [主体档案：Xinyu Zhou](../entities/people/Xinyu%20Zhou.md) / [主体档案：Yifan Li](../entities/people/Yifan%20Li.md) · [本地原件](../../../raw/d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777)
  材料版本 `digest-material-d609a2dfbe32e77d583a8ad8c932d0da9a2f03c955c8bc3b571875c9bb5d5777@1`；获取方式 `tg_approved_full_text`。
  > Language instructions offer a flexible way to specify task semantics but can become ambiguous in cluttered scenes containing multiple visually similar objects and candidate targets. We study Spatially Prompted Visual Trajectory Prediction (SP-VTP), an open-loop setting in which points or bounding boxes in the first egocentric frame specify an object--target pair and condition the prediction of future 3D end-effector (EE) trajectory chunks. — 原文提取
- Spatially Prompted Visual Trajectory Prediction for Egocentric Manipulation (arXiv PDF Full Text) · Michigan State University · NVIDIA Research · [原站](https://arxiv.org/pdf/2605.20085) · [主体档案：Yifan Li](../entities/people/Yifan%20Li.md) · [本地原件](../../../raw/23140b11bf532bc695811aefdbee7625b9a4465e9718175991c2ae834ff88c25)
  材料版本 `digest-material-23140b11bf532bc695811aefdbee7625b9a4465e9718175991c2ae834ff88c25@1`；获取方式 `http_pdf`。
  > Figure 1. Motivation for SP-VTP. Language instructions can be ambiguous when multiple visually similar objects and candidate targets appear in a cluttered scene. — PDF p.1
  > Language instructions offer a flexible way to specify task semantics but can become ambiguous in cluttered scenes containing multiple visually similar objects and candidate targets. — PDF p.1
- SP-VTP WACV 2027 Updated Paper PDF (with Autoregressive Rollout) · Michigan State University · NVIDIA Research · [原站](https://jackyfl.github.io/SP-VTP-project-page/static/spvtp-paper.pdf) · [主体档案：Yifan Li](../entities/people/Yifan%20Li.md) · [本地原件](../../../raw/e00dc1e0d53d157eb0053f9f06fba7fb5bc62ef2f7d83570e6670d630140df8a)
  材料版本 `digest-material-e00dc1e0d53d157eb0053f9f06fba7fb5bc62ef2f7d83570e6670d630140df8a@1`；获取方式 `http_pdf`。
  > Figure 1. Motivation for SP-VTP. Language instructions can be ambiguous when multiple visually similar objects and candidate targets appear in a cluttered scene. — PDF p.1
  > for action. We view spatial prompts as a complementary instance-grounding interface for language. — PDF p.1
- JackYFL/SP-VTP Official Code Repository · Michigan State University · NVIDIA Research · [原站](https://github.com/JackYFL/SP-VTP) · [主体档案：Yifan Li](../entities/people/Yifan%20Li.md) · [本地原件](../../../raw/93f02108ff90ff39ad567a1d0a4dd6980e77a3401edf4a7dbdabb14f8f56d03e)
  材料版本 `digest-material-93f02108ff90ff39ad567a1d0a4dd6980e77a3401edf4a7dbdabb14f8f56d03e@1`；获取方式 `http_full_text`。
  > \> \*\*TL;DR\*\* — A spatial prompt on the first frame specifies \*\*which object to pick\*\* and \*\*where to place it\*\*. — 原文提取
  > | Component | What it provides | | :--- | :--- | | \*\*SP-VTP\*\* | Visual trajectory prediction conditioned on first-frame object–target points or boxes. — 原文提取

归属与范围：已穿透抓取 arXiv:2605.20085v2 全文 PDF（3,472 行）、WACV 2027 项目主页及 2026-11-04 更新版论文 PDF（含连续预测反馈 rollout 实验）与 GitHub 仓 JackYFL/SP-VTP；同时纠正此前自动摘要将标题词 Trajectory 误匹配至创业公司 Trajectory & Sequoia Capital 的主体归属错误。

来源缺口：

- `not_disclosed`：论文与 WACV 2027 项目主页的全部实验均为录制视频回放上的离线轨迹误差指标（Pos. L2 / FDE / S@X / Combined@X），未报告真实机械臂闭环抓取放置成功率，也未验证叉子以外物品品类及跨未见场景的迁移效果。 [线索](https://jackyfl.github.io/SP-VTP-project-page/)

[返回赛道总览](../赛道总览.md#digest-d609a2dfbe32e77d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
