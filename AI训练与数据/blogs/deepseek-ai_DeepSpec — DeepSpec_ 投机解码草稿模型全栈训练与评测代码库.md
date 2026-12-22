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

- 观点：==DeepSpec将投机解码全栈开源并落地DSpark，Qwen3较DFlash提长16.3%至18.4%，线上较MTP-1增吞吐51%==；默认缓存占38 TB。
- 定义：MIT开源投机解码数据再生、缓存、训练与评测库，含12个开源权重。
- 背景与归属：DeepSeek-AI于GitHub与arXiv（2607.05147）发布，建自研推理加速生态。

<!-- primary-visual-gallery:begin -->
![原论文 p.5 · Figure 1 | The DSpark architecture and decoding cycle. Given prompt tokens ABC , the…](assets/auto_pdf_da5c0cbc_fig1.webp)
![原论文 p.12 · Figure 2 | Position-wise conditional acceptance. We report the empirical conditional…](assets/auto_pdf_da5c0cbc_fig2.webp)
![原论文 p.13 · Figure 3 | Effect of drafter depth. With proposal length fixed, DSpark’s performance…](assets/auto_pdf_da5c0cbc_fig3.webp)
![原论文 p.13 · Figure 4 | Effect of proposal length and latency overhead. DSpark consistently outpe…](assets/auto_pdf_da5c0cbc_fig4.webp)
![原论文 p.15 · Figure 5 | Confidence threshold sweep. A threshold of 0 corresponds to standard fixe…](assets/auto_pdf_da5c0cbc_fig5.webp)
![原论文 p.15 · Figure 6 | The Reliability Diagram on Alpaca Dataset. While the raw confidence estim…](assets/auto_pdf_da5c0cbc_fig6.webp)
<!-- primary-visual-gallery:end -->

## 上代基线与关键增量速览

在Speculative Decoding（投机解码，轻量草稿多步预测加目标模型单次验证的推理加速技术）中，现有基线各存瓶颈：自回归Eagle3（改编自Apache-2.0 SpecForge的多步串行草稿算法）长块延迟随步数递增；纯并行DFlash（MIT开源整块并行草稿算法）缺块内依赖致后缀接受率骤降；线上基线MTP-1在高并发严SLA下验证浪费显著。

DeepSeek-AI开源DeepSpec（7.4k Stars、710 Forks，MIT协议，NOTICE即第三方许可归属声明文件注明SpecForge与DFlash溯源），统一三类Algorithms并落地Xin Cheng（程鑫，一作，联同32位作者在arXiv Artificial Intelligence提交PDF与TeX即LaTeX源码，配套Papers检索、Huggingface等Toggle即外部工具联动开关及Features）提出的DSpark（半自回归草稿配置信度前缀调度新架构）。

纯并行草稿缺块内依赖且盲目验证整块浪费算力 → 并行主干接轻量串行头（增0.2%至1.3%延迟）配顺序温度缩放前缀调度 → ==Qwen3接受长度增16.3%至18.4%，80 tok/s SLA下聚合吞吐较MTP-1增51%==（边界：开源权重仅训non-thinking模式，默认缓存38 TB）。

## 训练管线与跨模型评测

管线按序串联`open-perfectblend`数据再生（默认8 GPU、并发32、SGLang/vLLM/TGI）、隐藏状态缓存与训练，产出Checkpoints（可加载权重快照）。Hugging Face同步放出12个权重（gamma=7，覆Qwen3-4B/8B/14B与Gemma4-12B-it），离线接受长度tau如下：

| 目标模型 | 算法 | GSM8K | AIME25 | HumanEval | MT-Bench | Arena-Hard |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen3-4B | Eagle3 / DFlash | 5.14 / 5.40 | 3.92 / 4.15 | 4.16 / 4.74 | 2.39 / 3.07 | 2.55 / 2.83 |
| Qwen3-4B | DSpark | 6.11 | 4.89 | 5.38 | 3.64 | 3.29 |
| Qwen3-8B | DFlash / DSpark | 5.33 / 6.17 | 4.07 / 5.01 | 4.64 / 5.52 | 3.11 / 3.72 | 2.81 / 3.21 |
| Qwen3-14B | DFlash / DSpark | 5.41 / 6.21 | 3.98 / 4.94 | 4.59 / 5.43 | 3.10 / 3.70 | 2.72 / 3.13 |
| Gemma4-12B | Eagle3 / DSpark | 5.87 / 6.05 | 4.83 / 5.12 | 5.37 / 5.64 | 3.19 / 3.49 | 2.72 / 2.92 |

扩至gamma=15时DSpark较DFlash优势扩至数学30%、代码26%、对话22%；置信度剪枝将三类验证通过率由76.9%/67.6%/45.7%提至92.5%/92.0%/95.7%；DeepSeek-V4线上同吞吐单用户提速60%至85%。

## 交叉核查与口径边界

- 本工作台核查：开源12个权重系non-thinking模式与gamma=7训练，论文线上生产为3层MoE、128滑窗注意力与gamma=5，且Qwen3-4B缓存需38 TB磁盘。
- 本工作台推断：51%聚合吞吐增益以80 tok/s/user SLA下MTP-1为分母，高度依赖并发分布与引擎曲线。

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
