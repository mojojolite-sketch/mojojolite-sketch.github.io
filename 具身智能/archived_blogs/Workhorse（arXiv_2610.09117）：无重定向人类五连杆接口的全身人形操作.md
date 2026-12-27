---
title: "Workhorse（arXiv:2610.09117）：无重定向人类五连杆接口的全身人形操作"
type: blog_digest
sector: "具身智能"
source: "arXiv:2610.09117 (UC Berkeley Hybrid Robotics)"
published_at: "2026-12-25"
raw_sha256: "30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5"
material_version: "digest-material-30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5@1"
origin_url: "https://arxiv.org/abs/2610.09117"
trigger_source: "Qiayuan Liao"
trigger_url: "https://arxiv.org/abs/2610.09117"
trigger_title: "2610.09117"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8178
doc_kind: "paper"
research_lens: "tech_arch"
---

<a id="digest-30bdf858be18acff"></a>
# Workhorse（arXiv:2610.09117）：无重定向人类五连杆接口的全身人形操作

2026-12-25 · arXiv:2610.09117 (UC Berkeley Hybrid Robotics) · 有来源缺口

[本地原件归档](../../../raw/30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5) · 固定材料版本 `digest-material-30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5@1` · [一手原站](https://arxiv.org/abs/2610.09117)

## 观点

- 观点：Workhorse 把人类示范压缩为躯干、双腕、双脚五连杆位姿，免去重定向与关节角映射，==重建房间仿真搬箱成功率达 77%==（40 N·s 推力下 64%）。
- 定义：一套基于无机器人人类示范与自我中心 RGB 图像的全身人形移动操作（Robust Whole-Body Humanoid Loco-Manipulation）解耦学习框架。
- 背景与归属：UC Berkeley（Songbo Hu、Qiayuan Liao、Pieter Abbeel、Koushil Sreenath 等）于 2026-10-08 更新 v2；获 Komatsu、Apple 支持与 Lambda 算力赞助。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1. Workhorse learns whole-body loco-manipulation from human data and controls a…](assets/auto_pdf_30bdf858_fig1.webp)
![原论文 p.2 · Fig. 2. Overview of Workhorse. The five links are the torso, the two wrists, and the…](assets/auto_pdf_30bdf858_fig2.webp)
![原论文 p.3 · Fig. 3. Data collection. (a) The rig: one chest camera with a wearable tracker on its…](assets/auto_pdf_30bdf858_fig3.webp)
![原论文 p.4 · Fig. 4. One interface, two embodiments. For illustration, we pose each robot by inver…](assets/auto_pdf_30bdf858_fig4.webp)
![原论文 p.4 · Fig. 5. Image editing and augmentation for the planner. (a) Person- to-robot edit. (b…](assets/auto_pdf_30bdf858_fig5.webp)
![原论文 p.5 · Fig. 6. Augmentation of each policy’s input, drawn for one pose coordinate over time.…](assets/auto_pdf_30bdf858_fig6.webp)
![原论文 p.6 · Fig. 7. Timestamps at deployment. Both histories end at t0, the capture time of the n…](assets/auto_pdf_30bdf858_fig7.webp)
![原论文 p.7 · Fig. 8. Recovery from perturbations during box transport on the real G1, in one conti…](assets/auto_pdf_30bdf858_fig8.webp)
![原论文 p.7 · Fig. 9. Evaluation in the reconstructed room, a simulated copy of the demonstration r…](assets/auto_pdf_30bdf858_fig9.webp)
<!-- primary-visual-gallery:end -->

## 问题定义、系统机制与实测结果

- 解耦架构约束：直接从 egocentric RGB 与本体感受规划接触密集动作难度大 → 拆为视觉规划器（预测五连杆位姿目标）与强化学习全身追踪器（独立在同批人类位姿上训练，免重定向）→ ==双向注入对方部署期误差做数据增强==，抑制长程误差累积。
- 数据采集与同步：5 个 HTC Vive 追踪器（胸前相机架、双腕、双鞋）配合 4 个 Lighthouse 基站（60 Hz、5 m×5 m 场地），胸口 DJI Osmo Action 4 录 30 fps 近鱼眼视频（机器人端复用同款相机）；开头拍手 3 次对齐时钟，残差 5.5 ms，追踪器重采样至 50 Hz。
- 示范规模：单一示范者在单房间录制，搬箱 2.2 h、行李箱任务 1.2 h、接抛箱 13 min。
- 真机展示（Unitree G1）：完成双手与踢腿搬箱、空中接住抛来的箱子、推倒并踩上行李箱取高架物，搬箱中演示被推或拿走箱子后的恢复（未报真机成功率）。
- 跨本体仿真（Unitree H2）：零新采集数据，基于同一批示范重训双策略 → ==全尺寸 Unitree H2 无推力搬箱成功率 83%==（高于 Unitree G1 的 77%，两者差值小于统计区间）。

## 消融对比与局限边界

![Workhorse（arXiv:2610.09117）：无重定…：无推力成功率对比](assets/auto_30bdf858_bar.svg)

| 配置（100 仿真回合） | 无推力成功率 | 无推力摔倒 | 40 N·s 推力成功率 | 40 N·s 推力摔倒 |
| --- | --- | --- | --- | --- |
| Ours（完整系统） | 77% | 1% | 64% | 15% |
| Joint command 基线 | 54% | 1% | 42% | 4% |
| w/o command augmentation | 76% | 4% | 52% | 23% |
| w/o planner augmentation | 20% | 79% | 0% | 95% |
| Link-local action frame | 5% | 77% | 4% | 91% |
| w/o projected gravity | 1% | 97% | 1% | 99% |

- 关键消融结论：去掉 planner augmentation 或投影重力后机器人多数回合摔倒；command augmentation 主要在受外力推击时拉高成功率（64% vs 52%）。
- 局限边界：每任务独立训练规划器与追踪器；依赖 Lighthouse 基站，局限于单示范者、单房间采集；五连杆接口不含手指或可动头部/颈部；成功率均出自重建房间仿真，H2 真机尚未部署。

---

## 原文摘录与一手信源存证

> Abstract:Humanoid robots still struggle to plan contact-rich whole-body manipulation from egocentric RGB and proprioception. Workhorse learns such manipulation from robot-free human demonstrations.
> — 原文摘录，文字段落 1；证据 `digest-material-30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5-excerpt-3@1`

一手材料：

- 2610.09117 · Qiayuan Liao · [原站](https://arxiv.org/abs/2610.09117) · [主体档案：UC Berkeley Hybrid Robotics](../entities/labs/UC%20Berkeley%20Hybrid%20Robotics.md) / [主体档案：Qiayuan Liao](../entities/people/Qiayuan%20Liao.md) · [本地原件](../../../raw/30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5)
  材料版本 `digest-material-30bdf858be18acff841b3ffc633b53078219cc6a8fa1649d6c8535b6fd7aecd5@1`；获取方式 `tg_approved_full_text`。
  > Abstract:Humanoid robots still struggle to plan contact-rich whole-body manipulation from egocentric RGB and proprioception. Workhorse learns such manipulation from robot-free human demonstrations. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已穿透抓取 arXiv:2610.09117v2 HTML 全文（45,341 字符），提取采集装置、五连杆接口、Table II 消融数据、跨本体仿真结果与局限性。

来源缺口：

- `not_disclosed`：真机成功率统计与 Unitree H2 真机部署：论文说明真机实验仅展示能力，成功率全部来自重建房间仿真（100 episodes）；Unitree H2 迁移结果目前也仅在仿真完成。

[返回赛道总览](../赛道总览.md#digest-30bdf858be18acff) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
