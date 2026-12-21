---
title: "Vesta: A Generalist Embodied Reasoning Model"
type: blog_digest
sector: "具身智能"
source: "arXiv:2606.20905 · Vesta"
published_at: "2026-06-18"
raw_sha256: "bb7038e00733b981038ae50c95334e20ee92f6d4db235c85baa4c84aae9b45cc"
material_version: "digest-material-bb7038e00733b981038ae50c95334e20ee92f6d4db235c85baa4c84aae9b45cc@1"
origin_url: "https://arxiv.org/abs/2606.20905v1"
trigger_source: "一手信源"
trigger_url: "https://arxiv.org/abs/2606.20905v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9733
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Vesta (8B) + GR00T-N1.6 分层规划执行栈", "entity": "NVIDIA GEAR Lab", "mechanism": "以Qwen3-VL-8B作统一8B推理规划器输出四段CoT子任务与记忆缓存(首帧+采样关键帧)，替代多专精模型拼装，驱动底层GR00T-N1.6执行器完成长程操作", "metric_or_tradeoff": "I2RT双臂真机相对纯执行器提升+38.3%、相对Qwen3-VL提升+25%；大量失败源于底层GR00T-N1.6动作质量与指令遵循误差", "source_url": "https://arxiv.org/abs/2606.20905v1"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Vesta 128x H100 全混合 SFT 与 Memory Harness", "entity": "NVIDIA", "mechanism": "128张H100做1 epoch空间强偏置混合SFT(Spatial 27.1%/Nav 21.8%/Grounding 20.8%等)，推理期仅写入文本子任务日志并保留首帧+指数采样K帧防爆显存", "metric_or_tradeoff": "规避长视频上下文显存爆炸，但固定关键帧采样无法应付跨多轮次终身记忆遗忘/重构", "source_url": "https://arxiv.org/abs/2606.20905v1"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Vesta 多模态具身认知与 I2RT 真机记忆评测", "entity": "NVIDIA", "mechanism": "在10项具身认知、5项空间定位、160段零样本长程规划、Habitat R2R-CE连续导航及I2RT双臂YAM真机3项记忆任务上联合评测", "metric_or_tradeoff": "离线规划tIoU 75.4远超RoboBrain-2.5(38.5)，R2R-CE SR 55.5(通用基线SR=0)；真机未测双足与灵巧手", "source_url": "https://arxiv.org/abs/2606.20905v1"}]
---

<a id="digest-bb7038e00733b981"></a>
# Vesta: A Generalist Embodied Reasoning Model

2026-06-18 · arXiv:2606.20905 · Vesta · 有来源缺口

[本地原件归档](../../../raw/bb7038e00733b981038ae50c95334e20ee92f6d4db235c85baa4c84aae9b45cc) · 固定材料版本 `digest-material-bb7038e00733b981038ae50c95334e20ee92f6d4db235c85baa4c84aae9b45cc@1` · [一手原站](https://arxiv.org/abs/2606.20905v1)

## 观点
- 观点：Vesta 证明以单一 8B 通用推理 VLM（`Qwen3-VL-8B`）叠加空间强偏置混合 SFT 与外挂历史帧记忆，即可在认知、定位与连续导航上取代多专精模型拼装并避免灾难性遗忘。下一道长程闭环卡点不在 8B 大脑规划，而在底层 `GR00T-N1.6` 执行器精度与终身记忆重构。
- 定义：NVIDIA GEAR 团队联合高校打造的通用具身推理规划基础模型（Embodied Reasoning Model，2026-06）。
- 背景与归属：预印本 `arXiv:2606.20905v1`（NVIDIA、UIUC、UCSD、香港理工、JHU 等）；底层真机搭配自家 `GR00T-N1.6`，与 GR00T 2 同系协同。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Vesta unifies localization, navigation, embodied reasoning, and action plan…](assets/auto_pdf_bb7038e0_fig1.webp)
![原论文 p.2 · Figure 2: Vesta is a generalist embodied model, supporting multimodal inputs and hier…](assets/auto_pdf_bb7038e0_fig2.webp)
![原论文 p.3 · Figure 3: Demonstration of the action planning task. The model is tasked to plan the…](assets/auto_pdf_bb7038e0_fig3.webp)
![原论文 p.4 · Figure 4: SFT data mixture. Our SFT mix spans six categories.](assets/auto_pdf_bb7038e0_fig4.webp)
![原论文 p.7 · Figure 5: Demonstration of navigation evaluation. Model outputs turns, forward- to-lo…](assets/auto_pdf_bb7038e0_fig5.webp)
![原论文 p.8 · Figure 6: Real robot tasks. We evaluate Vesta as a planner model on real bimanual rob…](assets/auto_pdf_bb7038e0_fig6.webp)
![原论文 p.8 · Figure 7: Real robot evaluation. Across tasks, Vesta significantly beats actor-only a…](assets/auto_pdf_bb7038e0_fig7.webp)
<!-- primary-visual-gallery:end -->

## 六元 SFT 配方与极简记忆框架

基于 `Qwen3-VL-8B` 在 128 张 H100 上完成 1 epoch 混合 SFT（`lr=1e-5`、`batch_size=256`、`weight_decay=0.01`）：
- 数据配比（>69% 倾斜物理空间）：Spatial Intelligence 27.1%、Navigation 21.8%、Grounding 20.8%、General VLM 16.2%（防过拟合）、Embodied Reasoning 9.8%、Real Robots 4.3%。
- Memory Harness：每步输出四段思维链（Observation / Progress / Reasoning / Action），但仅将历史子任务文本 `a_t` 写入缓存，并保留首帧 `o_1` 加均匀/近因采样最多 `K` 张关键帧，缓解长视频显存膨胀。

## 基准与真机实验对照

| 评估维度 | 代表测试集 | Vesta (8B) | 最强 8B 通用基线 | 专精基线与失效特征 |
| --- | --- | --- | --- | --- |
| 具身认知（10 项） | Open-X VQA / EgoTaskQA 等 | 68.7 | RynnBrain 64.8 / RoboBrain-2.5 56.6 | InternVLA-N1 域外遗忘退化 |
| 空间定位（5 项） | CrossPoint / EmbSpatial 等 | 69.9 | RoboBrain-2.5 69.4 / Qwen3-VL 57.3 | PointBench 略低于 69.1（63.2） |
| 零样本长程规划（tIoU） | 160 段（100 AgiBot+60 人手） | 75.4 | RoboBrain-2.5 38.5 / Qwen3-VL 33.6 | 其余 8B 长时域进度跟踪坍塌 |
| 连续导航（VLN-CE） | R2R-CE val_unseen（1,839 幕） | SR 55.5 / SPL 50.8 / OS 61.4 | RynnBrain/Qwen3-VL 均 SR 0.0 | InternVLA-N1 SR 55.4 / SPL 52.1 |
| 真机记忆任务（60 幕） | I2RT 双臂 YAM + GR00T-N1.6 | +38.3% vs Actor；+25% vs Qwen3-VL | 缺跨步防重与计数状态记忆 | 失败转嫁至执行器动作误差 |

## 核查边界

- 本工作台核查口径：摘要称超基线「>20% / >10%」在图 1 实际对应百分点数（>20 分 / >10 分），存在相对比例与百分点混用；部分未开源脚本竞品系作者复测口径（marked †）。
- 本工作台推断：真机验证仅覆盖桌面平行夹爪（3 项记忆任务 × 20 幕），尚未触及双足移动、灵巧手或力触觉；Appendix E 明言动作原语细分后固定频控假定将失效，固定采样亦难支撑跨周期终身记忆。

---

## 原文摘录与一手信源存证

> Robots operating in open-world environments must seamlessly integrate localization, spatial reasoning, navigation, and long-horizon planning. While specialist models excel at individual tasks, deploying a multi-model stack is computationally expensive
> — 原文摘录，文字段落 1；证据 `digest-material-bb7038e00733b981038ae50c95334e20ee92f6d4db235c85baa4c84aae9b45cc-excerpt-1@2`

一手材料：

- Vesta: A Generalist Embodied Reasoning Model · arXiv:2606.20905 · Vesta · [原站](https://arxiv.org/abs/2606.20905v1) · [主体档案：An-Chieh Cheng](../entities/people/An-Chieh%20Cheng.md) / [主体档案：Jing Wang](../entities/people/Jing%20Wang.md) / [主体档案：Johan Bjorck](../entities/people/Johan%20Bjorck.md) · [本地原件](../../../raw/bb7038e00733b981038ae50c95334e20ee92f6d4db235c85baa4c84aae9b45cc)
  材料版本 `digest-material-bb7038e00733b981038ae50c95334e20ee92f6d4db235c85baa4c84aae9b45cc@1`；获取方式 `tg_approved_source_update`。
  > Robots operating in open-world environments must seamlessly integrate localization, spatial reasoning, navigation, and long-horizon planning. While specialist models excel at individual tasks, deploying a multi-model stack is computationally expensive — 原文提取

归属与范围：NVIDIA 联合 UIUC、UCSD、香港理工、JHU（Yu-Cheng Chou）、密歇根、NTU、图宾根发布 Vesta（arXiv:2606.20905v1，共同指导为 Yuke Zhu、Jim Fan、Jan Kautz，核心包含 Zhiding Yu）。基于 Qwen3-VL-8B 在 128 张 H100 上以 Spatial 27.1% / Navigation 21.8% / Grounding 20.8% / General VLM 16.2% / Embodied Reasoning 9.8% / Real Robots 4.3% 混合 SFT（1 epoch，batch 256，lr 1e-5），辅以保留首帧+采样历史帧的记忆框架与四阶段 CoT（仅子任务写入记忆）。基准实测全面领跑 8B 基线：具身认知 68.7（vs RynnBrain 64.8）、空间定位 69.9（vs RoboBrain-2.5 69.4）、离线动作规划 75.4（vs RoboBrain-2.5 38.5）、NavSuite R2R-CE 导航 SR 55.5 / SPL 50.8 追平导航专精 InternVLA-N1-8B（其余通用模型 SR=0）；I2RT 双臂 YAM + GR00T-N1.6 真机 3 项记忆密集任务平均成功率相对纯动作模型提升 +38.3%（\>4 sigma），相对 Qwen3-VL-8B 规划器提升 +25%。

来源缺口：

- `not_disclosed`：arXiv:2606.20905v1 论文公布了 SFT 六类数据配比与 128 张 H100 超参，但未披露 SFT 总样本规模绝对值、权重/数据开源发布时间表，以及 I2RT YAM 真机端记忆推理循环的端到端延迟（ms）。 [线索](https://arxiv.org/abs/2606.20905v1)

[返回赛道总览](../赛道总览.md#digest-bb7038e00733b981) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
