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
- 观点：SP-VTP（SPOT BBox+Visual）用可控消融证明「首帧 2D 空间提示」能低成本消除杂乱桌面的同类物体指代歧义，将 16 步 FDE 由 17.75 cm 压至 11.14 cm、S@10 由 39.19% 提至 53.14%（+13.95 pp）；但 S@2 仅 3.80%、自回归回放终点误差 22.59 cm 且全为单类离线评测，静态提示只能承担粗粒度路由。
- 定义：在首帧标注物体与目标 2D 点/框，免追踪器预测未来 H=16 步 10D 相对 3D 末端轨迹块（`arXiv:2605.20085v2`，WACV 2027 接收）。
- 背景与归属：MSU（Yifan Li、Xinyu Zhou 等）与 NVIDIA Research 时期 Yunhao Ge 合作（开源仓 `JackYFL/SP-VTP`），获 NEI/NSF 无关资助；本工作台已纠偏此前误标创业公司 Trajectory 的归属错误。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Motivation for SP-VTP. Language instructions can be ambiguous when multiple…](assets/auto_pdf_d609a2df_fig1.webp)
![原论文 p.3 · Figure 2. Illustration of the EgoSPT dataset. We use a modified UMI device equipped w…](assets/auto_pdf_d609a2df_fig2.webp)
![原论文 p.5 · Figure 3. Overview of the proposed SPOT framework. Given a first-frame task specifica…](assets/auto_pdf_d609a2df_fig3.webp)
![原论文 p.8 · Figure 7. Full trajectory visualization. We show stitched predic- tions over full epi…](assets/auto_pdf_d609a2df_fig7.webp)
![原论文 p.8 · Figure 8. First chunk visualization. We show the first-frame prompt, current observat…](assets/auto_pdf_d609a2df_fig8.webp)
<!-- primary-visual-gallery:end -->

## EgoSPT 数据集与 SPOT 架构

- 采集与切分：9 名采集员用改装 UMI（GoPro 170° 10fps + iPhone VIO SLAM + ArUco 夹爪均值 30.3 mm）采集 2,841 条约 5 秒轨迹（5 把叉子 × 9 容器），生成 112,856 滑窗（训练 2,584 条 / 102,832 窗；验证 257 条 / 10,024 窗；3 场景同时出现于训验集）。
- 双编码与流匹配：Task Encoder 将渲染提示帧与坐标傅里叶编码送冻结 DINOv2 ViT-B/14 及 4 层解码器得 `Z_task ∈ R^{5×768}`；Observation Encoder 取当前帧 257 token 加 K=4 历史动作，由 6 层流匹配头经 10 步欧拉积分输出 H=16 步轨迹。

## 消融实证与边界核查

| 对比维度 | 关键指标 | 本工作台核查结论 |
| --- | --- | --- |
| 提示形态 (3 种子) | BBox 49.02% / Visual 52.93% / BBox+Visual 53.14% | 组合提示把跨种子 std 从 3.17% 压至 0.41% |
| 外部 VLA 参考 | Scene 3 相对 OpenVLA-OFT +18.63 pp（43.13% vs 24.50%） | 但 VLA 仅收无实例 ID 语言，Rot/Grip 仍优于 SPOT |
| 阶段干预因果 | 打乱物体框 FDE +20.74%；目标框 +61.04%；互换 +92.60% | 物体框控抓取，目标框控放置（Placement 降 49.5%） |
| 关键工程消融 | FM vs Diffusion FDE -49.7%；K=4 vs K=0 -7.3%；冻结 DINOv2 -33.1% | DINOv2 偏平移（11.47 cm），SigLIP 偏姿态夹爪（9.58°/9.21 mm） |
| 自回归回放 (Pred/Pred) | 终点 FDE 22.59 cm（No Prompt 41.30 cm）；End S@10 16.86% | 对比真值锚点 Pred/GT 6.53 cm，暴露开环累积漂移 |

- 本工作台推断：单一视觉表征难兼顾粗定位与接触精控，真机落地须在 SPOT 目标路由之上叠加高频闭环视觉伺服与视触力反馈。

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
