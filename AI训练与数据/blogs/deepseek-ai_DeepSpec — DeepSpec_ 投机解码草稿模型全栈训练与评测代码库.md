---
title: "deepseek-ai/DeepSpec — DeepSpec: 投机解码草稿模型全栈训练与评测代码库"
type: blog_digest
sector: "AI训练与数据"
source: "DeepSeek（深度求索）"
published_at: "2026-07-09"
raw_sha256: "da5c0cbc53e8fd1da48a6801004c0f36fda995ebffb717c6e88c1689c58695a3"
material_version: "digest-material-da5c0cbc53e8fd1da48a6801004c0f36fda995ebffb717c6e88c1689c58695a3@1"
origin_url: "https://github.com/deepseek-ai/DeepSpec"
trigger_source: "DeepSeek（深度求索）"
trigger_url: "https://github.com/deepseek-ai/DeepSpec"
trigger_title: "deepseek-ai/DeepSpec — DeepSpec: a full-stack codebase for training and evaluating speculative decoding algorithms"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.8331
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "pretraining_arch_scaling", "pattern_id": "autoregressive_moe_scaling", "system": "DSpark", "entity": "DeepSeek（深度求索）", "mechanism": "并行主干叠加轻量串行输出头的半自回归草稿生成，配合顺序温度缩放校准的置信度头与因果早停硬件感知前缀调度器动态裁剪验证长度。", "metric_or_tradeoff": "串行头额外延迟 0.2%-1.3%，Qwen3 宏平均接受长度较 DFlash 增 16.3%-18.4%，80 tok/s/user SLA 下吞吐较 MTP-1 增 51%。", "source_url": "https://arxiv.org/abs/2607.05147"}, {"layer_id": "synthetic_expert_data", "pattern_id": "compute_bounded_synthetic", "system": "DeepSpec Data Pipeline", "entity": "DeepSeek（深度求索）", "mechanism": "基于 open-perfectblend 提示集调用 SGLang/vLLM 再生目标模型回复，并离线预计算每 token 隐藏状态目标缓存供多算法草稿训练复用。", "metric_or_tradeoff": "消除训练期重复前向推理开销，但默认 Qwen3-4B 全量目标缓存约占用 38 TB 磁盘，需在采样层数与存储成本间权衡。", "source_url": "https://github.com/deepseek-ai/DeepSpec"}]
---

<a id="digest-da5c0cbc53e8fd1d"></a>
# deepseek-ai/DeepSpec — DeepSpec: 投机解码草稿模型全栈训练与评测代码库

2026-07-09 · DeepSeek（深度求索） · 有来源缺口

[本地原件归档](../../../raw/da5c0cbc53e8fd1da48a6801004c0f36fda995ebffb717c6e88c1689c58695a3) · 固定材料版本 `digest-material-da5c0cbc53e8fd1da48a6801004c0f36fda995ebffb717c6e88c1689c58695a3@1` · [一手原站](https://github.com/deepseek-ai/DeepSpec)

## 观点

- 观点：DeepSeek-AI 开源 DeepSpec，将投机解码草稿模型的数据再生、隐藏状态缓存、多算法训练与评测封装为统一全栈框架，同步落地自研 DSpark 算法。
- 定义：DeepSpec 是面向投机解码的 MIT 开源训练评测代码库，通过半自回归草稿架构与置信度前缀调度缓解并行草稿后缀衰减并提升线上吞吐。
- 背景与归属：DeepSeek-AI 团队于 GitHub 与 arXiv 同步发布；利益披露为其自研推理加速方案的开源生态建设。

<!-- primary-visual-gallery:begin -->
![原论文 p.5 · Figure 1 | The DSpark architecture and decoding cycle. Given prompt tokens ABC , the…](assets/auto_pdf_da5c0cbc_fig1.webp)
![原论文 p.12 · Figure 2 | Position-wise conditional acceptance. We report the empirical conditional…](assets/auto_pdf_da5c0cbc_fig2.webp)
![原论文 p.13 · Figure 3 | Effect of drafter depth. With proposal length fixed, DSpark’s performance…](assets/auto_pdf_da5c0cbc_fig3.webp)
![原论文 p.13 · Figure 4 | Effect of proposal length and latency overhead. DSpark consistently outpe…](assets/auto_pdf_da5c0cbc_fig4.webp)
![原论文 p.15 · Figure 5 | Confidence threshold sweep. A threshold of 0 corresponds to standard fixe…](assets/auto_pdf_da5c0cbc_fig5.webp)
![原论文 p.15 · Figure 6 | The Reliability Diagram on Alpaca Dataset. While the raw confidence estim…](assets/auto_pdf_da5c0cbc_fig6.webp)
<!-- primary-visual-gallery:end -->

## 全栈训练管线与存储开销

DeepSpec（GitHub 已获约 7.4k Stars、709 Forks，采用 MIT 协议）按顺序串联数据制备、草稿训练与离线评测三个阶段，支持团队针对自定义提示分布与目标模型端到端复现投机解码训练。

- 开源依赖与代码溯源：整体训练框架与 Eagle3 建模、损失、优化器及评测模块改编自 SpecForge（Apache-2.0 协议），DFlash 架构与训练配方源自 DFlash（MIT 协议），目标模型默认适配 Qwen3 与 Gemma 家族。
- 数据再生与缓存制备：默认脚本以 mlabonne/open-perfectblend 为提示源（按 0.05 比例切分验证集），通过 SGLang、vLLM 或 TGI 等 OpenAI 兼容推理引擎（默认 8 张 GPU、端口 30000 至 30007、并发数 32、temperature 0.7、top-p 0.8、top-k 20）再生目标模型回复，再以 local-batch-size 16 预计算每 token 目标隐藏状态缓存供训练循环直接读取。
- 磁盘容量约束：scripts/data/README.md 明确给出存储警示，默认 Qwen/Qwen3-4B 配置生成的目标缓存约占用 38 TB 磁盘空间，并随数据集规模、序列长度与目标隐藏层维度线性增长，磁盘受限时需缩减训练集或减少 model.target_layer_ids 捕获层数。

## 算法谱系与 DSpark 机制

仓库统一实现了 Eagle3、DFlash 与自研 DSpark 三类草稿模型，覆盖自回归、纯并行与半自回归三条技术路线。配套论文 arXiv:2607.05147（Xin Cheng、Xingkai Yu、Chenze Shao 等，2026-07-06）详细阐述了 DSpark 针对长草稿块后缀衰减与线上固定验证预算浪费的两项设计。

- 半自回归草稿生成：保留高算力并行主干以维持草稿延迟近乎独立于块长度 gamma，随后接入轻量级串行输出头（马尔可夫头或 RNN 头）注入块内 token 局部转移依赖，在全轮次延迟开销仅增加 0.2% 至 1.3% 的前提下显著缓解纯并行草稿的后段准确率衰减。
- 置信度头与顺序温度缩放（STS）：置信度头以草稿与目标分布的全变差距离软目标进行端到端训练，并利用验证集从左至右逐位执行 1D 网格搜索校准条件概率，连乘得到各位置前缀存活概率。
- 硬件感知前缀调度器：结合引擎实时吞吐曲线按请求动态分配验证长度，并通过贪心早停机制保证截断决策严格满足因果性（仅依赖已处理前缀），从而在无损恢复目标分布的前提下，将算力集中于高预期收益的 token。

## 开源权重矩阵与评测实证

DeepSeek-AI 在 Hugging Face 同步发布了 12 个草稿模型权重（Eagle3 标记为 ttt7，DFlash 与 DSpark 标记为 block7，均对应块大小 gamma = 7），覆盖 Qwen/Qwen3-4B、Qwen/Qwen3-8B、Qwen/Qwen3-14B 与 google/gemma-4-12B-it 四个目标模型，并在数学（GSM8K、MATH500、AIME25）、代码（MBPP、HumanEval、LiveCodeBench）与对话（MT-Bench、Alpaca、Arena-Hard-v2）共 9 项离线基准上评估平均接受长度 tau。

| 目标模型 | 算法 | GSM8K | MATH500 | AIME25 | HumanEval | LiveCodeBench | MT-Bench | Arena-Hard |
|---|---|---|---|---|---|---|---|---|
| Qwen3-4B | Eagle3 | 5.14 | 4.62 | 3.92 | 4.16 | 3.77 | 2.39 | 2.55 |
| Qwen3-4B | DFlash | 5.40 | 4.85 | 4.15 | 4.74 | 4.18 | 3.07 | 2.83 |
| Qwen3-4B | DSpark | 6.11 | 5.70 | 4.89 | 5.38 | 4.86 | 3.64 | 3.29 |
| Qwen3-8B | DFlash | 5.33 | 4.91 | 4.07 | 4.64 | 4.39 | 3.11 | 2.81 |
| Qwen3-8B | DSpark | 6.17 | 5.78 | 5.01 | 5.52 | 5.17 | 3.72 | 3.21 |
| Qwen3-14B | DFlash | 5.41 | 4.84 | 3.98 | 4.59 | 4.33 | 3.10 | 2.72 |
| Qwen3-14B | DSpark | 6.21 | 5.74 | 4.94 | 5.43 | 5.02 | 3.70 | 3.13 |
| Gemma4-12B | Eagle3 | 5.87 | 5.46 | 4.83 | 5.37 | 4.16 | 3.19 | 2.72 |
| Gemma4-12B | DSpark | 6.05 | 5.78 | 5.12 | 5.64 | 4.51 | 3.49 | 2.92 |

- 跨尺度与长块增益：在 Qwen3-4B、Qwen3-8B 与 Qwen3-14B 上，DSpark 宏平均接受长度较 DFlash 分别提升 16.3%、18.4% 与 18.3%；当草稿块长度扩展至 gamma = 15 时，相对 DFlash 的接受长度优势进一步扩大至数学 30%、代码 26% 与对话 22%。
- 置信度剪枝与线上吞吐：引入置信度阈值剪枝低概率后缀后，验证通过率在数学、代码、对话场景分别由 76.9%、67.6%、45.7% 提升至 92.5%、92.0%、95.7%；在论文第五节线上生产流量评测中，中等交互约束（80 tok/s/user SLA）下 DSpark 聚合吞吐较生产基线 MTP-1 提升 51%。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 训练模式范围 | 开源 12 个权重对应论文 Table 1 | 本工作台核查：权重均在 non-thinking 模式训练，thinking 模式或垂直领域需重新微调 |
| 开源与线上配置 | 开源权重块大小统一为 gamma = 7 | 本工作台核查：论文线上生产配置为 3 层 MoE、128 滑窗注意力与 gamma = 5 |
| 吞吐增益基线 | 80 tok/s/user SLA 下聚合吞吐增 51% | 本工作台推断：增益基准为 MTP-1 且依赖特定 SLA，区别于离线接受长度指标 |
| 存储复现门槛 | Qwen3-4B 默认缓存约占 38 TB | 本工作台核查：大规模隐藏状态缓存对磁盘与 I/O 要求极高，受限时需缩减采样层数 |

---

## 原文摘录与一手信源存证

> GitHub 仓库更新：DeepSpec: a full-stack codebase for training and evaluating speculative decoding algorithms (Stars: 7363, Language: Python)
> — 原文摘录，文字段落 1；证据 `digest-material-da5c0cbc53e8fd1da48a6801004c0f36fda995ebffb717c6e88c1689c58695a3-excerpt-1@2`

一手材料：

- deepseek-ai/DeepSpec — DeepSpec: a full-stack codebase for training and evaluating speculative decoding algorithms · DeepSeek-AI · [原站](https://github.com/deepseek-ai/DeepSpec) · [主体档案：deepseek-ai](../entities/companies/deepseek-ai.md) / [主体档案：DeepSeek（深度求索）](../entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · [本地原件](../../../raw/8e6734e0b40f5ac43f7525251fc44189e96948d210266033c9a719c4540a16bb)
  材料版本 `digest-material-8e6734e0b40f5ac43f7525251fc44189e96948d210266033c9a719c4540a16bb@1`；获取方式 `http_full_text`。
  > DeepSpec is a full-stack codebase for training and evaluating draft models for speculative decoding. It contains data preparation utilities, draft model implementations, training code, and evaluation scripts. — 原文提取
  > Data preparation additionally requires an inference engine to serve the target model when regenerating answers; see scripts/data/README.md for details. — 原文提取
- DSpark: Confidence-Scheduled Speculative Decoding with Semi-Autoregressive Generation · DeepSeek-AI (Xin Cheng, Xingkai Yu, Chenze Shao et al.) · [原站](https://arxiv.org/abs/2607.05147) · [主体档案：DeepSeek（深度求索）](../entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · [本地原件](../../../raw/15c956af4d4b68e34b11541351d652b2fbe1222bf6b03682fb0c248ef9cf23f1)
  材料版本 `digest-material-15c956af4d4b68e34b11541351d652b2fbe1222bf6b03682fb0c248ef9cf23f1@1`；获取方式 `http_full_text`。
  > Abstract:Speculative decoding accelerates Large Language Model (LLM) inference by decoupling draft generation from target verification. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已直接核验 GitHub 仓库 deepseek-ai/DeepSpec 的 README.md、scripts/data/README.md、Hugging Face 开源的 12 个草稿模型权重，以及仓库引用的配套一手论文 arXiv:2607.05147（DSpark，2026-07-06 提交），完成算法机制、存储开销与评测数据口径核对。

来源缺口：

- `not_disclosed`：DeepSpec 仓库公开了 non-thinking 模式下的 Qwen3 与 Gemma4 草稿模型训练配置及权重，未完整开源论文第五节线上生产环境使用的 3 层 MoE 架构 DSpark 推理引擎内部实现与私有生产流量分布细节。 [线索](https://github.com/deepseek-ai/DeepSpec)

[返回赛道总览](../赛道总览.md#digest-da5c0cbc53e8fd1d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
