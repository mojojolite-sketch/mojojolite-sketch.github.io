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
- 观点：==VLA-Thinker将隐式视觉放大工具嵌入推理链，单视角LIBERO达97.5%且RoboTwin 2.0领先DeepThinkVLA约6.8个百分点==。
- 定义：VLA-Thinker（视觉-语言-动作思考者）是把主动局部裁剪与强化学习结合的具身控制框架。
- 背景与归属：UCF（Chaoyang Wang、Wenrui Bao、Yuzhang Shang等）、维尔茨堡大学、USC与NVIDIA Research于2026-03-15在arXiv:2603.14523v1发布。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1. Comparison between text-based CoT Reasoning (left) and Thinking-with-Image…](assets/auto_pdf_9e4ce445_fig1.webp)
![原论文 p.4 · Figure 2. The upper panel illustrates the main process of our proposed Thinking-with…](assets/auto_pdf_9e4ce445_fig2.webp)
![原论文 p.8 · Figure 3. RL Training curves. (a) Task success reward steadily increases during GRPO…](assets/auto_pdf_9e4ce445_fig3.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
现有Vision-Language-Action Models（视觉-语言-动作模型，简称VLA）多依赖固定分辨率第三视角图像直接映射Action（动作），在细小物体抓取或长程Horizon Tasks（长视野多步任务）中易丢失局部几何细节。过往方案通常加装物理腕部相机（如Stanford多视角OpenVLA-OFT）或做纯文本推理（如CoT-VLA，即早期链式思考VLA基线），前者抬高硬件与标定成本，后者难以修正视觉遮挡误判。

- 单视角基线对照：在单视角RGB无腕部相机设定下，OpenVLA于LIBERO平均Success Rate（成功率）为76.5%，CoT-VLA为81.1%，单视角OpenVLA-OFT为91.0%（且LIBERO设定下移除了本体感知输入）。
- 问题Formulation（数学与任务形式化定义）：研究团队将单视角控制重构为可调用视觉工具的决策序列，在单张全局RGB图上由模型自主输出裁剪坐标，以软件主动凝视替代物理腕部摄像头。

## Thinking-with-Image 机制与双阶段训练
VLA-Thinker基于LLaMA2-7B主干的OpenVLA-OFT（并行解码与动作分块）构建，引入Thinking-with-Image Reasoning（以图促思推理，即在思维链中交替生成文字分析与图像局部操作），使Chain-of-Thought（思维链，简称CoT）扩展至视觉感知闭环。当模型判断需要看清目标或夹爪状态时，在`<think>`段内触发`<tool>`指令执行ZOOM-IN（局部放大裁剪，把关键像素区回填至视觉编码器），再输出动作块。

- 缺乏腕部相机的单视角细节盲区 → 经SFT Cold-Start格式对齐与GRPO奖励压缩冗余调用 → ==LIBERO四套件Average成功率由91.0%跃升至97.5%（+6.5个百分点）==（失效边界：单步推理延迟在H100上增加约19%）。
- 阶段一SFT Cold-Start（监督微调冷启动，先用教师数据教会模型合法工具语法与推理模板）：采用Qwen3-VL-30B-A3B-Instruct在夹爪状态切换关键帧合成CoT Reasoning（思维链推理）数据，覆盖LIBERO计273,465关键帧与RoboTwin2（即RoboTwin 2.0双臂基准）计215,784关键帧。
- 微调配置与算力：冷启动阶段使用混合注意力掩码做Fine-Tuning（微调，100k步，batch size 64，学习率1e-5，AdamW优化器），全流程在8张NVIDIA H100上耗时约3天完成。
- 阶段二GRPO（组相对策略优化）强化学习：基于稀疏结果奖励与格式奖励优化策略（batch size 128，学习率2e-6，裁剪系数0.2/0.28，含KL惩罚），训练期奖励由0.82升至0.96，并显著削减无效ZOOM-IN调用。

### 基准成绩与消融验证
- LIBERO四套件（每任务50次评测）：Spatial（空间子集）98.7%（+7.1）、Object 99.0%（+3.7）、Goal 95.2%（+4.6）、Long 96.9%（+10.4），均值97.5%超过多视角腕部相机版OpenVLA-OFT（97.1%）；仅Goal子集略低于π0（95.8%）与UniVLA（95.6%）。
- 训练阶段消融：基座91.0% → 仅SFT 95.0% → 仅GRPO跌至88.2%（格式塌缩） → 完整SFT+GRPO达97.5%，证明冷启动是强化学习稳定收敛的前提条件。
- RoboTwin 2.0（12项双臂任务×100次）：短/中/长及超长程分别为62.3%/70.7%/64.6%，高于DeepThinkVLA（多步思考视觉语言动作基线，55.0%/65.3%/57.8%）、π0（45.5%/58.8%/43.3%）、OpenVLA-OFT（21.3%/47.1%/46.5%）与RDT（24.5%/47.8%/27.8%）；仅递麦克风（89.9%）落后π0（96.0%）。

## 交叉核查与口径边界
- 本工作台核查确认，全篇实验均在LIBERO与RoboTwin 2.0仿真器完成，缺乏真机部署与Sim-to-Real迁移数据；当前工具箱仅含单一ZOOM-IN裁剪算子，尚未覆盖三维距离估计或视角旋转。
- 本工作台核查同时发现，论文标注的GitHub仓库CYWang735/VLAThinker返回HTTP 404，目前仅Hugging Face公开权重与数据集；本工作台推断，+19%推理延迟在高频真机闭环中需通过异步动作分块对冲。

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
