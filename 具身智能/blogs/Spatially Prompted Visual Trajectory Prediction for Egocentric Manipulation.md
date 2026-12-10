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

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇解析空间提示视觉轨迹预测框架 SP-VTP、伴生第一视角数据集 EgoSPT 及策略基线 SPOT。针对杂乱桌面存在多件相似物体导致语言指令歧义的痛点，SP-VTP 改为在首帧给出物体与目标的 2D 点或边界框静态提示，令模型在不依赖显式目标追踪器下，结合当前帧与 K=4 步历史由流匹配头预测未来 H=16 步 10D 相对 3D 末端执行器轨迹块。
- 背景与归属（口径与利益相关方披露）：一手主源为密歇根州立大学（MSU）团队（Yifan Li、Xinyu Zhou 共同一作，Xiaobo Tan、Yu Kong）与 NVIDIA Research 研究员 Yunhao Ge 合作的论文（arXiv:2605.20085v2，已被 WACV 2027 接收，2026-11-04 项目页更新自回归反馈实验，MIT 开源仓 JackYFL/SP-VTP）。Yunhao Ge 现已离职联创 Dream Labs 任 CTO，本研究属其在 NVIDIA Research 期间的纯学术合作成果（与创业公司 Trajectory 无关）。
- 核心实证与边界：在 3 种子与 10,024 验证窗口上，SPOT（BBox+Visual）相对无提示基线将固定 16 步 FDE 从 17.75±0.39 cm 降至 11.14±0.29 cm、Pos. L2 从 9.39 降至 6.90 cm、S@10 从 39.19% 升至 53.14%（+13.95 pp），但 S@2 仅 3.80% 对比 4.31% 几乎未变；数据集仅覆盖单类动作与物品（5 把叉子配 9 容器、2,841 条轨迹），全部评测为录制视频离线误差，不含真机闭环成功率或跨场景泛化验证。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Motivation for SP-VTP. Language instructions can be ambiguous when multiple…](assets/auto_pdf_d609a2df_fig1.webp)
![原论文 p.3 · Figure 2. Illustration of the EgoSPT dataset. We use a modified UMI device equipped w…](assets/auto_pdf_d609a2df_fig2.webp)
![原论文 p.5 · Figure 3. Overview of the proposed SPOT framework. Given a first-frame task specifica…](assets/auto_pdf_d609a2df_fig3.webp)
![原论文 p.8 · Figure 7. Full trajectory visualization. We show stitched predic- tions over full epi…](assets/auto_pdf_d609a2df_fig7.webp)
![原论文 p.8 · Figure 8. First chunk visualization. We show the first-frame prompt, current observat…](assets/auto_pdf_d609a2df_fig8.webp)
<!-- primary-visual-gallery:end -->

### 主体归属纠偏（本工作台核查）

- 此前自动摘要因论文标题含 Trajectory 一词，将归属误标为创业公司 Trajectory & Sequoia Capital。经逐一核对 arXiv:2605.20085v2 PDF 原文、WACV 2027 项目主页与 GitHub 仓库元数据，论文作者单位仅为 Michigan State University 与 NVIDIA Research，与初创公司 Trajectory 无隶属、资助或合作关系，本工作台已将全部主体关系与归属更正为 MSU × NVIDIA Research（Yunhao Ge 历史任职时期合作成果）。

### 数据集设计、SPOT 架构与实验拆解

1. EgoSPT 采集管线与划分约束
   - 硬件与标定：9 名受训采集员使用改装 UMI（Universal Manipulation Interface）手持装置，集成 GoPro 170 度鱼眼相机（1920x1080 @ 30fps，步长 stride 3 降至 10fps）与 iPhone 视觉惯性 SLAM（同步恢复 6-DoF 末端位姿），并由夹爪上的 ArUco 标签标定开合宽度（平均夹爪宽度 30.3 mm）。
   - 规模与划分：全库 2,841 条约 5 秒轨迹（5 把外观相似叉子 x 9 个容器：3 杯、3 碗、3 盘），缩放至 224x224 分辨率后形成 112,856 个滑窗样本（训练集 2,584 条 / 102,832 样本；验证集 257 条 / 10,024 样本；平均长度 59.7 步，平均相对平移 21.59 cm，平均最终位移 35.29 cm）。3 个场景（Scene 1 结构化 931 条 / 4,333 验证窗、Scene 2 杂乱 919 条 / 3,079 验证窗、Scene 3 22 个随机杂乱低密度子场景 991 条 / 2,612 验证窗）均按「场景-任务组」切分并同时存在于训练与验证集中。

2. SPOT 三模块架构（Task Encoder + Observation Encoder + Flow Matching）
   - 空间提示双编码：Task Encoder 将物体与目标框直接绘制在首帧 I0 上，同时对归一化坐标作傅里叶位置编码与角色嵌入（框提示贡献 M=4 token，点提示 M=2），经冻结的 DINOv2 ViT-B/14（D=768）提特征后由 4 层 12 头 Transformer 解码器做交叉注意力融合，拼接摘要 token 得到固定任务表征 Z_task ∈ R^{5×768}。
   - 轨迹预测头：Observation Encoder 复用同一冻结 DINOv2 提取当前帧 257 个 token，并与轻量 MLP 映射的 K=4 步历史动作（含相对平移、6D 旋转与夹爪宽度）拼接为 266 个条件 token；6 层 12 头流匹配解码器（Flow Matching）经 10 步前向欧拉积分生成 H=16 步 10D 相对末端轨迹块。

3. 核心消融、外部 VLA 参考与自回归漂移边界
   - 提示形态与外部 VLA 参考：在 Table 2 中，单用坐标 BBox Prompt 的 S@10 为 49.02±0.36%，单用渲染 Visual Prompt 为 52.93±3.17%，两者结合的 BBox+Visual 将跨种子标准差从 3.17% 压低至 0.41% 并达最高 S@10（53.14%）。对比外部 VLA（SmolVLA 37.21%、OpenVLA-OFT 41.43%、GR00T N1.6 32.42%、π0.5* 20.67%），SPOT 在杂乱最严重的 Scene 3 上将相对 OpenVLA-OFT 的 S@10 优势从 Scene 1 的 4.99 pp（58.54% vs 53.55%）扩大到 18.63 pp（43.13% vs 24.50%）；不过 OpenVLA-OFT 在 Rot. geo.（8.86° vs 9.86°）与 Grip. L1（8.00 mm vs 12.76 mm）仍优于 SPOT，且前 3 个 VLA 基线输入的是无实例 ID 的类别语言（如 pick fork and place to plate），该对比仅作信息形式参考。
   - 阶段解耦与干预因果（Tables 3–5, 12）：推理期打乱物体框使 FDE 升 20.74%（11.47→13.84 cm），打乱目标框升 61.04%（18.47 cm），角色互换暴涨 92.60%（22.08 cm），而平均旋转误差变化不超过 1.28°、夹爪终点二值准确率（30 mm 阈值 G-end）仅差 1.70%。五阶段分解显示：物体提示主控 Approach 至 Grasp/Occlusion 阶段（打乱目标几乎不影响前期），目标提示主控 Transport（FDE 降 21.4%）与 Placement（FDE 降 49.5%），甚至 Target Only 在放置阶段表现优于全提示。
   - 关键工程消融与自回归累积误差：Flow Matching 相比 Diffusion 将 FDE 降低 49.7%、Pos. L2 降低 42.8%；历史窗口 K=4 较 K=0 降低 FDE 7.3% 与 Grip. L1 26.7%（K=8 反退化）；冻结 DINOv2 较端到端微调降低 FDE 33.1%、Pos. L2 21.7% 与 Grip. L1 17.3%；在编码器横向对比（Table 14）中，DINOv2 平移最优（11.47 cm），SigLIP 旋转与夹爪最优（9.58° / 9.21 mm）。在 WACV 2027 新版补充的自回归预测反馈评测（Pred/Pred，录制图像回放无物理交互）中，SPOT 将整段轨迹终点 Episode-end FDE 较 No Prompt 降低 45.3%（22.59±0.78 cm vs 41.30±0.39 cm）、ADE 降低 27.6%，但 End S@10 仅 16.86±1.37%、End Combined@10 仅 5.45±2.02%（相比位姿锚点取真值的 Pred/GT 仅 6.53 cm），暴露出开环相对位姿累积漂移尚未收敛。

### 横向对比

- 对比视觉思维链与世界动作模型路线（VLA-Thinker / GR00T 2 / DreamZero）：NVIDIA GEAR Lab 的 GR00T 2 与 Dream Labs 的 Dream-1 将大规模人类视频预训练与世界模型用于跨构型泛化，VLA-Thinker（arXiv:2603.14523）通过 ZOOM-IN 视觉思维链在仿真中做局部聚焦；SP-VTP 的切入点更克制且工程直白——不改写通用语义骨干，而是用「首帧 2D 空间点/框」剥离同类物体指代歧义，并与 GR00T N1.6、π0.5、SmolVLA、OpenVLA-OFT 在同套 EgoSPT 适配器下定量对账。
- 本工作台推断，首帧静态提示的致命边界在于长程遮挡与连续控制精度分裂：一方面 DINOv2 偏平移（11.47 cm）而 SigLIP 偏姿态夹爪（9.58° / 9.21 mm），暗示单一预训练视觉表征难以兼顾粗路径定位与接触精控；另一方面离线 S@2 仅 3.80% 与 Pred/Pred 22.59 cm 终点漂移表明，SP-VTP 更适合作为高层目标路由与条件接口，真机落地仍须叠加高频闭环重规划及视触力反馈。

### 核心观点

- ==观点==：本工作台核查认为，SP-VTP 的核心价值在于用可控消融证明了「首帧 2D 空间提示」能以低成本消除杂乱场景下的多实例指代歧义并形成阶段分工（物体框定抓取、目标框定放置），但其仅 3.80% 的 S@2 精度与自回归回放 22.59 cm 的累积终点误差划清了边界——静态首帧提示解决的是「去哪里」的粗粒度路由，不能替代高频闭环视觉伺服与真机接触反馈（判断归属：本工作台基于 arXiv:2605.20085v2 与 WACV 2027 一手论文）。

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
