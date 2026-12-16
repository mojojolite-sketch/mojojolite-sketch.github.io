---
title: "VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning"
type: blog_digest
sector: "具身智能"
source: "arXiv:2603.14523 · VLA-Thinker (UCF / NVIDIA Research)"
published_at: "2026-03-15"
raw_sha256: "9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f"
material_version: "digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f@1"
origin_url: "https://arxiv.org/abs/2603.14523v1"
trigger_source: "Yunhao Ge"
trigger_url: "https://arxiv.org/abs/2603.14523v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9609
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "VLA-Thinker (OpenVLA-OFT + ZOOM-IN CoT)", "entity": "University of Central Florida / NVIDIA Research", "mechanism": "在 OpenVLA-OFT（LLaMA2-7B + 并行连续/块解码）上引入动态 ZOOM-IN 工具调用，使文本推理与局部视觉重采样在单次轨迹内交错执行，并按夹爪开合切分关键帧。", "metric_or_tradeoff": "LIBERO 四套件均分 97.5%（Long 96.9%、Spatial 98.7%），但单视角推理耗时较 OpenVLA-OFT 增加 19%，且尚未做真机验证。", "source_url": "https://arxiv.org/html/2603.14523v1"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Qwen3-VL-30B-A3B CoT Synthesis + GRPO", "entity": "University of Central Florida", "mechanism": "先用 Qwen3-VL-30B-A3B-Instruct 对夹爪转换关键帧合成 48.9 万条视觉 CoT 数据做 SFT 冷启动，再以稀疏成功率奖励与格式正则驱动 GRPO 在线对齐完整推理—动作轨迹。", "metric_or_tradeoff": "SFT 冷启动将均分从 91.0% 提至 95.0%，GRPO 再提至 97.5% 并压缩冗余工具长度；跳过 SFT 直接 GRPO 会跌至 88.2%。", "source_url": "https://arxiv.org/html/2603.14523v1"}]
---

<a id="digest-9e4ce44575e91491"></a>
# VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning

2026-03-15 · arXiv:2603.14523 · VLA-Thinker (UCF / NVIDIA Research) · 有来源缺口

[本地原件归档](../../../raw/9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f) · 固定材料版本 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f@1` · [一手原站](https://arxiv.org/abs/2603.14523v1)

## 观点
- 观点：VLA-Thinker 在单视角 OpenVLA-OFT 上引入显式 ZOOM-IN 视觉工具调用与两阶段 SFT 加 GRPO 轨迹强化学习，将 LIBERO 平均成功率推升至 97.5% 并刷新 RoboTwin 2.0 表现，但全部结果局限于仿真环境，且单步推理延迟增加 19%、GitHub 仓库目前返回 404。
- 定义：VLA-Thinker（arXiv:2603.14523v1，2026-03-15）是将以图思考（Thinking-with-Image）范式引入视觉语言动作模型的框架，允许模型在推理链中自主触发局部放大裁剪后再输出连续动作。
- 背景与归属：作者来自中佛罗里达大学（Chaoyang Wang、Yuzhang Shang 等）、维尔茨堡大学（Sicheng Gao）、南加州大学（Bingxin Xu）及 NVIDIA Research（Yunhao Ge）；出处见 arXiv（https://arxiv.org/abs/2603.14523v1）与 Hugging Face。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1. Comparison between text-based CoT Reasoning (left) and Thinking-with-Image…](assets/auto_pdf_9e4ce445_fig1.webp)
![原论文 p.4 · Figure 2. The upper panel illustrates the main process of our proposed Thinking-with…](assets/auto_pdf_9e4ce445_fig2.webp)
![原论文 p.8 · Figure 3. RL Training curves. (a) Task success reward steadily increases during GRPO…](assets/auto_pdf_9e4ce445_fig3.webp)
<!-- primary-visual-gallery:end -->

## 单视角设定与两阶段训练流水线
- 模型底座采用基于 LLaMA2-7B 的 OpenVLA-OFT，全部实验严格限定单视角 RGB 输入，不接入腕部相机，其中 LIBERO 评测进一步移除本体感觉状态，专门考验模型主动聚焦细粒度视觉区域的能力。
- 推理格式使用显式思考与工具标签（<think> 与 <tool>）交替输出，在关键操作节点调用 ZOOM-IN 裁切目标区域以替代物理腕部镜头，全流程在 8 张英伟达 H100 GPU 上训练约 3 天完成。
- 阶段一冷启动采用 Qwen3-VL-30B-A3B-Instruct 在夹爪状态变化关键帧上合成视觉思维链，覆盖 273,465 个 LIBERO 关键帧与 215,784 个 RoboTwin 2.0 关键帧，以 64 批大小、1e-5 学习率完成 10 万步有监督微调。
- 阶段二接入无价值网络的 GRPO 轨迹强化学习，结合稀疏任务结果奖励与格式奖励，在 128 小批量、2e-6 学习率、0.2/0.28 裁剪区间及 KL 惩罚约束下优化策略，使成功奖励由约 0.82 升至约 0.96，同时削减冗余放大调用。

## 仿真基准成绩与消融剖析
- LIBERO 四大子集（每任务 50 次试验，表 2）平均成功率达 97.5%，其中 Spatial 98.7%（较基线升 7.1 个百分点）、Object 99.0%（升 3.7）、Goal 95.2%（升 4.6）、Long 96.9%（升 10.4），整体领先单视角 OpenVLA-OFT 基线（91.0%）6.5 个百分点。
- 横向口径对照显示，斯坦福原版接入腕部相机的多视角 OpenVLA-OFT 在 LIBERO 上可达 97.1%，说明软件侧 ZOOM-IN 基本追平了物理腕部相机收益，但在 Goal 子集上（95.2%）仍略低于 π0（95.8%）与 UniVLA（95.6%）。
- RoboTwin 2.0 双臂基准（12 项任务各 100 次试验，表 3）中，短、中、长程成功率分别为 62.3%、70.7% 与 64.6%，全面超越 DeepThinkVLA（55.0%、65.3%、57.8%）与 π0（45.5%、58.8%、43.3%），仅递麦克风任务以 89.9% 落后于 π0 的 96.0%。
- LIBERO 消融实验（表 4）揭示两阶段缺一不可：原始基线 91.0%，仅做 SFT 冷启动升至 95.0%，跳过 SFT 直接跑 GRPO 反跌至 88.2%（探索崩溃），两阶段联合方达 97.5%。
- 本工作台推断，用显式局部裁剪替代硬件腕部镜头在仿真中性价比极高，但真实场景下的手眼遮挡、运动模糊与 19% 额外控制步长延迟，仍是迈向真机部署的主要瓶颈。
- 视觉思维链与强化学习细节（Thinking-with-Image Reasoning）：该框架将多模态大模型（VLM）的 Chain-of-Thought（CoT）推理引入 Vision-Language-Action Models（VLAs）。
- 在 SFT 冷启动阶段以 AdamW 优化器拟合关键帧视觉 CoT，随后在 RL 阶段使用 Group Relative Policy Optimization（GRPO-based）优化工具调用策略，避免单纯 SFT-only 导致的过度裁剪或盲目探索。
- 基准细分与同类基线定位：在 LIBERO-Spatial、LIBERO-Object、LIBERO-Goal 与 LIBERO-Long 四大子集上，VLA-Thinker 兼顾了长程规划（Long Horizon Tasks）与精细抓取，在 RoboTwin2 双臂基准中亦同步对比了 CoT-VLA、RDT、SimpleVLA-RL 等近期视觉动作基线，验证了单视角主动放大的泛化收益。

## 交叉核查与口径边界
- 本工作台核查确认，论文全部评测均在 LIBERO 与 RoboTwin 2.0 仿真器内完成，缺乏任何真实机械臂或 Sim-to-Real 验证，且当前工具集仅含单一 ZOOM-IN 算子。
- H100 上开启工具调用会带来 19% 单步延迟开销；开源代码仓库 CYWang735/VLAThinker 实测返回 HTTP 404，目前仅 Hugging Face 公开了模型权重与数据集。

---

## 原文摘录与一手信源存证

> Abstract:Vision-Language-Action (VLA) models have shown promising capabilities for embodied intelligence, but most existing approaches rely on text-based chain-of-thought reasoning where visual inputs are treated as static context.
> — 原文摘录，文字段落 1；证据 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f-excerpt-3@1`

一手材料：

- VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning (Full Paper HTML) · University of Central Florida · NVIDIA Research · [原站](https://arxiv.org/html/2603.14523v1) · [主体档案：VLA-Thinker](../entities/companies/VLA-Thinker.md) / [主体档案：Bingxin Xu](../entities/people/Bingxin%20Xu.md) / [主体档案：Chaoyang Wang](../entities/people/Chaoyang%20Wang.md) · [本地原件](../../../raw/ca1987081b4419b047533a5c5b3ff333baa08d191928627e729b5859b02178d9)
  材料版本 `digest-material-ca1987081b4419b047533a5c5b3ff333baa08d191928627e729b5859b02178d9@1`；获取方式 `http_full_text`。
  > Enabling Vision–Language–Action (VLA) models to “think before acting” via Chain-of-Thought (CoT) reasoning has emerged as a promising direction for improving data efficiency and decision robustness in embodied intelligence. — 原文提取
  > To address these challenges, we propose VLA-Thinker, a thinking-with-image reasoning framework for embodied intelligence that aims to break away from text-based chain-of-thought reasoning by treating visual perception as an explicit component of the reasoning process. — 原文提取

归属与范围：已穿透 arXiv:2603.14523v1 全文、项目主页与 HuggingFace 模型/数据集仓库：VLA-Thinker 基于 OpenVLA-OFT (LLaMA2-7B) 构建动态 ZOOM-IN 交错视觉推理，经 Qwen3-VL-30B-A3B-Instruct 合成 48.9 万条关键帧 CoT 冷启动与 GRPO 在线 RL（8x H100），在 LIBERO 达 97.5%（Long 96.9%）、RoboTwin 2.0 达 62.3%/70.7%/64.6%；核查发现项目主页 GitHub 链接当前 404 且无真机测试。

来源缺口：

- `unavailable`：论文项目主页链接的 GitHub 代码仓库（https://github.com/CYWang735/VLAThinker）截至 2026-12-03 返回 HTTP 404 Not Found，训练与评测代码尚未公开可拉取；HuggingFace 已可访问 VLA-Thinker-SFT / VLA-Thinker-7B 模型与 CoT 数据集。 [线索](https://github.com/CYWang735/VLAThinker)
- `not_disclosed`：论文未披露真实物理机械臂实测数据（仅覆盖 LIBERO 与 RoboTwin 2.0 仿真基准），且未给出配备腕部双视角的完整 OpenVLA-OFT 在相同 SFT+GRPO 管线下的对照消融。 [线索](https://arxiv.org/html/2603.14523v1)

[返回赛道总览](../赛道总览.md#digest-9e4ce44575e91491) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
