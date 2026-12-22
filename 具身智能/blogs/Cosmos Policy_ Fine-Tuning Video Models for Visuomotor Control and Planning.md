---
title: "Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning"
type: blog_digest
sector: "具身智能"
source: "NVIDIA · Stanford University (arXiv:2601.16163)"
published_at: "2026-01-22"
raw_sha256: "88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150"
material_version: "digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150@1"
origin_url: "https://arxiv.org/html/2601.16163v1"
trigger_source: "Yunhao Ge"
trigger_url: "https://arxiv.org/abs/2601.16163v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9786
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Cosmos Policy (Cosmos-Predict2-2B Latent Injection)", "entity": "NVIDIA", "mechanism": "不改动 Cosmos-Predict2-2B 扩散 Transformer 结构，通过隐空间帧注入将归一化复制后的本体状态、动作块与价值标量直接写入 VAE 占位隐帧，单阶段联合训练策略、世界模型与价值函数。", "metric_or_tradeoff": "LIBERO 均分 98.5%、RoboCasa 仅用 50 条示范/任务达 67.1%、ALOHA 真机 93.6；但 10 步推理耗 0.95 秒且规划需 8× H100 4.9 秒，权重限非商用 NSCLv1。", "source_url": "https://arxiv.org/html/2601.16163v1"}]
---

<a id="digest-88ec9eecf87c6fe3"></a>
# Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning

2026-01-22 · NVIDIA · Stanford University (arXiv:2601.16163) · 有来源缺口

[本地原件归档](../../../raw/88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150) · 固定材料版本 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150@1` · [一手原站](https://arxiv.org/html/2601.16163v1) · [触发线索（Yunhao Ge）](https://arxiv.org/abs/2601.16163v1)

## 观点
- 观点：==Cosmos Policy以零改架构隐帧注入单阶段微调视频扩散模型，LIBERO达98.5%、RoboCasa 50示范达67.1%且ALOHA均分93.6==；OOD略逊π0.5。
- 定义：Cosmos Policy是将预训练视频生成模型转化为统一策略、世界模型与价值函数的具身控制框架。
- 背景与归属：NVIDIA与Stanford团队（Moo Jin Kim、Chelsea Finn、Ming-Yu Liu等）于2026-01-22发布arXiv:2601.16163，代码开源但权重限非商用。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: We present Cosmos Policy, a state-of-the-art robot policy fine-tuned from t…](assets/auto_pdf_88ec9eec_fig1.webp)
![原论文 p.4 · Figure 2: The latent diffusion sequence of Cosmos Policy. We illustrate latent frame…](assets/auto_pdf_88ec9eec_fig2.webp)
![原论文 p.6 · Figure 3: Cosmos Policy in the ALOHA robot tasks. Cosmos Policy can successfully exec…](assets/auto_pdf_88ec9eec_fig3.webp)
![原论文 p.8 · Figure 4: Real-world ALOHA robot evaluation results. We evaluate state-of-the-art pol…](assets/auto_pdf_88ec9eec_fig4.webp)
![原论文 p.9 · Figure 5: Common failure modes of π0.5 and OpenVLA-OFT+ on two challenging ALOHA robo…](assets/auto_pdf_88ec9eec_fig5.webp)
![原论文 p.10 · Figure 7: Model-based planning results. We evaluate the base Cosmos Policy on challe…](assets/auto_pdf_88ec9eec_fig7.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
现有机器人策略面临两条割裂路径。其一是视觉-语言-动作模型（VLA，如OpenVLA、OpenVLA-OFT、UniVLA即统一视觉语言动作基线、CogVLA即认知链视觉语言动作基线与π0.5），依赖静态图文预训练与外挂动作专家，难以原生捕捉连续物理动态，在毫米级多模态抓取（如两颗糖果间择一）易出现动作均值塌缩。其二是传统Model-Based Planning（基于模型的规划，即先用世界模型推演未来状态再用价值评估选优的范式），从早期Dyna、MBPO到TD-MPC（Hansen团队提出的时序差分模型预测控制）及Dreamer系列（Hafner团队提出的潜空间世界模型家族），再到外挂独立奖励器的SAILOR，均须拆分维护策略、动力学与Value Function（价值函数，估计未来状态回报的标量打分器），导致多阶段训练与架构割裂。

- 视频策略切入点：Cosmos Policy直接基于NVIDIA开源2B视频生成底座Cosmos-Predict2-2B-Video2World（原版Cosmos-Predict2文图生视频扩散Transformer），在不改动主干结构前提下，经单阶段微调同时产出策略、世界模型与价值估计。
- 代价转换：新方案用一次单阶段全参微调替代多模块拼接与海量动作预训练（如Bjorck等人的GR00T-N1路线），但将计算代价转移至跨帧扩散推理停顿（单块10步去噪约0.95秒）与高昂微调卡时（8至64张H100跑48小时）。

## 隐空间帧注入与联合规划机制
作者提出Latent Frame Injection（隐空间帧注入）以完成Incorporating New Modalities（引入新模态，即将非图像机器人本体状态、动作块与价值标量统一塞入视频隐空间序列）。原版Wan2.1时空VAE将视频压缩为16通道隐帧（首帧不做时间压缩），文本经T5-XXL交叉注意力注入，噪声步经AdaLN注入。

- 序列排布与隐帧覆写：图像前端置1帧全零占位对齐首帧，将多视角224×224 RGB图（如ALOHA顶视与双腕视）各复制4份换取独立隐帧，再为本体状态s、动作块a、未来态s'与蒙特卡洛价值V(s')插入占位。
- 零解码动作提取：VAE编码后直接用归一化至[-1,+1]并空间平铺的张量覆写对应隐帧，构成11帧隐序列(s,a,s',V(s'))；推理时对生成隐体积副本求均值反归一化，完全绕过VAE解码器且只预测t+K步结果态。
- EDM噪声调度重塑：原版Cosmos-Predict2对数正态噪声采样ln(σ)~N(1.39,1.2²)过度偏重低噪声区，导致高噪声起始去噪误差放大；作者改为70%原分布加30% Uniform[1.0,85.0]混合训练，推理终末下界由σ_min=0.002抬至σ_min=4（σ_max=80），显著抑制低信噪比抖动。
- 50/25/25联合批训练：基础训练每批50%成功示范学策略p(a,s',V(s')|s)、25%含失败回放学世界模型p(s',V(s')|s,a)、25%学价值Function p(V(s')|s,a,s')。
- 双模型规划部署：收集648条实机回放（505条旧评测加143条夹链袋补采），按90%世界模型与价值（各45%）加10%策略微调独立规划模型；推理时原策略并行采8个候选块（10步去噪），规划模型对每候选想象3个未来态×5个价值估计（各5步），取多数派均值选优。

- 仅训纯动作策略导致视频物理先验失效 → 强制联合预测未来状态s'与价值V(s') → ==RoboCasa 50示范成功率由44.4%跃升22.7个百分点至67.1%==（失效边界：1步极速去噪虽把延迟从0.61秒压至0.16秒，但微降0.7个百分点）。
- 单靠直接策略在长程高难任务易累积误差 → 叠加热回放微调规划模型与Best-of-8树搜索 → ==两项高难ALOHA任务再涨12.5个百分点且优于无模型Q函数==（失效边界：需8张H100并行耗时4.9秒）。

## 三大基准对比与消融实证
在Comparing（横向对照）多类策略与世界模型的Evaluations（系统评测）中，Cosmos Policy在少样本与高精度操作上优势突出，但在未见物体语义泛化上呈现清晰分化：

| 评测基准与样本条件 | Cosmos Policy（本文） | 主要对比基线成绩 | 关键分化与边界 |
| --- | --- | --- | --- |
| LIBERO 4套件（6,000试验，K=16） | 均分98.5%（Object 100.0%、Long 97.6%） | CogVLA 97.4%、OpenVLA-OFT 97.1%、π0.5 96.9%、UniVLA 95.2% | 去辅助损失降1.5%，从零训练降3.9% |
| RoboCasa / Robocasa 24任务（3,600试验） | 仅50条人类示范达67.1% | FLARE 66.4%(300条)、GR00T-N1.5 64.1%(300条)、UWM 60.8%(1k条) | 剥离s'与V(s')辅助预测暴跌至44.4% |
| ALOHA双臂真机（185示范、101评估） | 全集93.6（ID 96.3 / OOD 89.3） | π0.5全集88.6（ID 87.8 / OOD 92.5）、OpenVLA-OFT+ 62.0 | 毫米级夹链袋86.0胜π0.5(56.0)，未见小碗74.0负90.0 |

- 显存与延迟细项：直接策略推理显存门槛较低（LIBERO 6.8 GB、RoboCasa 8.9 GB、ALOHA 6.0 GB，规划串行最低10.0 GB），但25 Hz真机每执行2秒动作块须停顿0.95秒等待10步去噪，尚难胜任高速接抛或双足动态运控。
- 预训练先验不可替代：在ALOHA叠衬衫任务中，跳过视频预训练从零初始化导致得分由99.5跌至80.8并出现剧烈抖动被迫中止，验证视频时空先验对平滑轨迹生成的决定作用。

## 交叉核查与口径边界
- 本工作台核查确认，一作Moo Jin Kim（前OpenVLA一作）与Chelsea Finn（π0.5作者）共同把关ALOHA 8×H100×48h公平微调预算，但OOD测试（89.3对比π0.5的92.5）暴露纯视频底座在未见物体视觉语义泛化上仍弱于VLM底座。
- 开源许可存在硬红线：NVlabs/cosmos-policy的OSS（开源软件）代码仓为Apache-2.0，但Hugging Face公开的4套模型权重全部绑定NVIDIA One-Way Noncommercial License（NSCLv1），严格禁止商业使用；本工作台推断，这也解释了NVIDIA后续GR00T 2转向Wan 2.2与端侧124 ms闭环重构。

---

## 原文摘录与一手信源存证

> Abstract:Recent video generation models demonstrate remarkable ability to capture complex physical interactions and scene evolution over time.
> — 原文摘录，文字段落 1；证据 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-88ec9eecf87c6fe35d1c951d82fda0d2c4f4dd5ad0f43a724a6fab40dc217150-excerpt-2@1`

一手材料：

- Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning (arXiv:2601.16163v1) · NVIDIA · Stanford University · [原站](https://arxiv.org/html/2601.16163v1) · [主体档案：NVlabs](../entities/labs/NVlabs.md) / [主体档案：Moo Jin Kim](../entities/people/Moo%20Jin%20Kim.md) · [本地原件](../../../raw/5cd4e6ef84f6b100c7ab0ac33be0d0fb4dedbb88abc6a125114ef15da7019752)
  材料版本 `digest-material-5cd4e6ef84f6b100c7ab0ac33be0d0fb4dedbb88abc6a125114ef15da7019752@1`；获取方式 `http_full_text`。
  > Recent video generation models demonstrate remarkable ability to capture complex physical interactions and scene evolution over time. — 原文提取
  > We present Cosmos Policy, a state-of-the-art robot policy fine-tuned from the NVIDIA Cosmos-Predict2-2B video foundation model. — 原文提取
- NVlabs/cosmos-policy Official GitHub Repository · NVlabs (NVIDIA Research) · [原站](https://raw.githubusercontent.com/NVlabs/cosmos-policy/main/README.md) · [主体档案：NVlabs](../entities/labs/NVlabs.md) · [本地原件](../../../raw/3588649aa825506930f14fbc78daf23ea579dbb87f1c822e50817251484cb99f)
  材料版本 `digest-material-3588649aa825506930f14fbc78daf23ea579dbb87f1c822e50817251484cb99f@1`；获取方式 `notebooklm_indexed_text`。
  > Training: \* Generally, it is recommended to have at least 1 node of 8 80GB GPUs. — 原文提取
  > First, set up a Docker container following the instructions in SETUP.md. — 原文提取
- nvidia/Cosmos-Policy-ALOHA-Predict2-2B Model Card · NVIDIA · [原站](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B/raw/main/README.md) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/8537c3c114ed433aa5e68e407be04c222e0d0a65d7748328a1b8acd49edf9abe)
  材料版本 `digest-material-8537c3c114ed433aa5e68e407be04c222e0d0a65d7748328a1b8acd49edf9abe@1`；获取方式 `http_full_text`。
  > Cosmos-Policy-ALOHA-Predict2-2B is a 2B-parameter bimanual robot manipulation policy model fine-tuned from the \[NVIDIA Cosmos-Predict2-2B-Video2World\](https://huggingface.co/nvidia/Cosmos-Predict2-2B-Video2World) video foundation model. — 原文提取
  > This model is for research and development only. — 原文提取

归属与范围：NVIDIA × Stanford University 于 2026-01-22 发布 Cosmos Policy（arXiv:2601.16163v1），验证了无需魔改视频扩散模型结构、仅凭隐空间帧注入（Latent Frame Injection）即可把 2B 预训练视频模型 Cosmos-Predict2-2B-Video2World 单阶段微调为兼具「动作策略 + 世界模型 + 价值函数」的统一具身策略。实证层面，在 LIBERO（6,000 次试验）达 98.5%、RoboCasa 仅用 50 条人类示范/任务达 67.1%（超越 300 条示范的 GR00T-N1.5 与 FLARE）、ALOHA 双臂真机 101 次试验全集平均 93.6 分（领先 π0.5 的 88.6 分），并在 648 条回放微调后靠 Best-of-8 模型规划再涨 12.5 分；关键局限在于全参数微调高算力门槛（LIBERO 需 64× H100 跑 48 小时）、串行 chunk 间推理停顿（单 H100 0.95 秒/规划 8× H100 4.9 秒）、ALOHA OOD 分布下略逊 π0.5（89.3 vs 92.5），以及权重受限于 NSCLv1 非商用协议。

来源缺口：

- `not_disclosed`：模型权重虽已公开于 Hugging Face，但受 NVIDIA One-Way Noncommercial License (NSCLv1) 约束严禁用于商业场景，商用需另行向 cosmos-license@nvidia.com 申请定制授权。 [线索](https://huggingface.co/nvidia/Cosmos-Policy-ALOHA-Predict2-2B)
- `pending_verification`：ALOHA 真机 101 次评估全部在静态桌面双臂 25 Hz 节拍下执行（每次动作块 2 秒对应 0.95 秒停顿推理，规划模式需 8 张 H100 并行 4.9 秒搜索），且论文中 Cosmos Policy 未跨入多指灵巧手（如 20-DoF）或高速动态接抛/移动全身控制测试；端侧 Jetson 量化延迟与真实 OOD 分布下对 π0.5 的泛化短板（89.3 vs 92.5）有待后续 2.5 代骨干与端侧版本检验。 [线索](https://arxiv.org/html/2601.16163v1)

[返回赛道总览](../赛道总览.md#digest-88ec9eecf87c6fe3) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
