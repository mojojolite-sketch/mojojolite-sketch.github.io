---
title: "Memor：面向空间智能的可扩展灵活记忆解码（Meta & CMU）"
type: blog_digest
sector: "AI训练与数据"
source: "Meta & CMU · arXiv:2612.38632"
published_at: "2026-12-23"
raw_sha256: "96007040d2d78248509b13fdf2dd97f7a9b3e6306de2a9d1f327dee005b1cb2b"
material_version: "digest-material-96007040d2d78248509b13fdf2dd97f7a9b3e6306de2a9d1f327dee005b1cb2b@1"
origin_url: "https://arxiv.org/abs/2612.38632v1"
trigger_source: "Deva Ramanan"
trigger_url: "https://arxiv.org/abs/2612.38632v1"
trigger_title: "Memor: Scaling Flexible Memory Decoding for Spatial Intelligence"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.8373
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
---

<a id="digest-96007040d2d78248"></a>
# Memor：面向空间智能的可扩展灵活记忆解码（Meta & CMU）

2026-12-23 · Meta & CMU · arXiv:2612.38632 · 有来源缺口

[本地原件归档](../../../raw/96007040d2d78248509b13fdf2dd97f7a9b3e6306de2a9d1f327dee005b1cb2b) · 固定材料版本 `digest-material-96007040d2d78248509b13fdf2dd97f7a9b3e6306de2a9d1f327dee005b1cb2b@1` · [一手原站](https://arxiv.org/abs/2612.38632v1)

## 观点

- 观点：==仅靠位姿与几何预训练生成的单一冻结场景记忆，即可支撑 4D 追踪、3D 语言定位、导航与新视角合成==，下游微调成本不到预训练算力的 5%。
- 定义：Memor 是 Meta 与 CMU 提出的可扩展空间智能模型，以 6B 参数骨干把多视角图像编码为统一潜空间场景记忆，并通过统一查询接口按需解码。
- 背景与归属：Nikhil Keetha、Yuchen Zhang、Johannes Schönberger、Deva Ramanan、Peter Kontschieder 等 24 位作者于 arXiv:2612.38632v1（2026-12-23）发表。

## 旧范式痛点与工程基线对照

- 旧范式瓶颈：空间智能各子任务（位姿重建、动态追踪、3D 定位、具身导航、视角渲染）长期各自建模型，缺少可跨任务复用的统一场景记忆。
- Memor 统一接口（共享编码 + 灵活查询）：Memor 的 memory transformer 堆叠帧内与跨视角全局注意力 → 支持离线双向编码（bidirectional）与在线滚动因果编码（rolling causal，仅读此前 chunk 的最终记忆）；下游任务通过 4 层交叉注意力解码器（query 可为 3D 点、相机射线、语言词元或噪声 token）读取同一冻结记忆。
- 预训练规模与算力账本：骨干从 DINOv3 初始化，在 52M 图像（2–8 视角）上测试 80M–12B 参数规模 → 6B 达成 760M 最终轨迹误差所需图像不到一半 → 最终选用 6B（因 12B 需 2.1× GPU-hours 仅降 10% 轨迹误差）；五阶段课程将上下文从 8 视角扩至 1,024 视角（100K–255K 像素），总计 3.6B 图像、2.4T tokens、54.5K GB300 GPU-hours。Stage 3 readout forcing 冻结编码/解码器，专训记忆变换器适配离线与在线（最多 32 chunks）。

## 多任务实测与 SfM 对照

- 重建基准：TDX（23 数据集、2–128 视角）上，Memor 前馈无 BA 达 ATE 0.030、AUC 79.7、射线误差 0.79°、点内点率 54.6，领先 VGGT（ATE 0.055）、Solv3R（0.062）及 GLOMAP（0.087）。长上下文基准（最高 2,048 视角）中，B1–B2 达 ATE 0.073 / AUC 72.9（加 BA 后 0.069 / 76.3）；B3（1,025–2,048 视角）达 ATE 0.111 / AUC 67.2，优于无/有 BA 的 COLMAP（0.252 / 66.5）与 Solv3R（0.192 / 55.9）。

| 下游任务（冻结 6B 骨干） | 基准口径 | Memor 实测 | 关键基线对照 |
|---|---|---|---|
| 4D 追踪 | WorldTrack（64 帧） | 离线 APD All 83.5 / Dyn. 84.3；EPE 0.164 / 0.141 | 领先 SM4RT（82.4 / 77.1；EPE 0.187 / 0.241）；在线 EPE Dyn. 0.150 |
| 3D 语言定位 | OVSS（32 帧，mIoU） | 60.1（纯图像输入）；3D 标注设定 68.4 | 领先 SAM 3.1（58.9）、OVSS（56.0）与 UniVLG（56.0） |
| 机器人导航（无 RL） | PointBench In. / TartanDrive 2.0 | PointBench 室内 77.3；TartanDrive cost/m 1.11 | 高于 ABot-N0-RL（76.9）、ViNT（62.2），低于 ABot-N1-RL（92.9） |
| 新视角合成（无输入位姿） | TDX-Static-14 / Cam Time | DreamSim 0.300（回归）；Cam Time LPIPS 0.166 | 无位姿条件下在 PSNR/LPIPS/DreamSim 领先对照基线 |

- 缩放迁移验证：在 1B 骨干从 9M 到 74M 图像的 5 个冷却检查点上，固定解码器预算的 4 类下游任务全部随预训练位姿误差下降而同步改善。

## 交叉核查与口径边界

- 本工作台核查：文中摘要提及的 "a small fraction of pretraining GPU-hours" 在第 5 节定量化为各解码器约低于 5%（双路视角合成约 5%/次）；PointBench 室外与 ScanRefer 完整双指标未在本文表格截断片段逐项抄录，需对照论文正文 Tab. 7/8 与补充材料复核。另外，Memor 预训练完全未见语言与渲染监督，其在纯语义强推理任务上的上限及是否适合作为 VLM 原生底座仍待验证。

---

## 原文摘录与一手信源存证

> Abstract:Models for spatial intelligence are largely built per task, yet they share one computation: they encode images into a latent scene memory and read it out.
> — 原文摘录，文字段落 1；证据 `digest-material-96007040d2d78248509b13fdf2dd97f7a9b3e6306de2a9d1f327dee005b1cb2b-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-96007040d2d78248509b13fdf2dd97f7a9b3e6306de2a9d1f327dee005b1cb2b-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-96007040d2d78248509b13fdf2dd97f7a9b3e6306de2a9d1f327dee005b1cb2b-excerpt-3@1`

归属与范围：已穿透读取 arXiv:2612.38632v1 完整 HTML 正文（119,269 字符），补齐架构设计、缩放实验、TDX/Long-context 及 4 类下游任务实测指标。

来源缺口：

- `not_disclosed`：论文正文的附录 A–N（分数据集明细、局限性章节与交互补充页）未在本次抓取中逐一展开；模型权重与训练配方标注为即将开源。
- `unavailable`：一手获取失败：Memor: Scaling Flexible Memory Decoding for Spatial Intelligence (ValueError) [线索](https://arxiv.org/abs/2612.38632v1)

[返回赛道总览](../赛道总览.md#digest-96007040d2d78248) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
