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
- 观点：DeepSeek-AI 开源 DeepSpec（MIT，约 7.4k Stars、709 Forks），将投机解码草稿模型的数据再生、隐藏态缓存、多算法训练与评测统一打包，并落地自研 DSpark。其半自回归头在仅增 0.2%–1.3% 延迟下将 Qwen3 系列平均接受长度较 DFlash 提升 16.3%–18.4%，线上 80 tok/s/user SLA 下聚合吞吐增 51%。
- 定义：面向投机解码的全栈开源框架，统一实现 Eagle3、DFlash 与 DSpark 三类草稿模型。
- 背景与归属：DeepSeek-AI GitHub 仓库及配套论文 `arXiv:2607.05147`（2026-07-06），服务自研推理加速生态。

<!-- primary-visual-gallery:begin -->
![原论文 p.5 · Figure 1 | The DSpark architecture and decoding cycle. Given prompt tokens ABC , the…](assets/auto_pdf_da5c0cbc_fig1.webp)
![原论文 p.12 · Figure 2 | Position-wise conditional acceptance. We report the empirical conditional…](assets/auto_pdf_da5c0cbc_fig2.webp)
![原论文 p.13 · Figure 3 | Effect of drafter depth. With proposal length fixed, DSpark’s performance…](assets/auto_pdf_da5c0cbc_fig3.webp)
![原论文 p.13 · Figure 4 | Effect of proposal length and latency overhead. DSpark consistently outpe…](assets/auto_pdf_da5c0cbc_fig4.webp)
![原论文 p.15 · Figure 5 | Confidence threshold sweep. A threshold of 0 corresponds to standard fixe…](assets/auto_pdf_da5c0cbc_fig5.webp)
![原论文 p.15 · Figure 6 | The Reliability Diagram on Alpaca Dataset. While the raw confidence estim…](assets/auto_pdf_da5c0cbc_fig6.webp)
<!-- primary-visual-gallery:end -->

## 训练管线、存储门槛与 DSpark 增量

- 代码溯源与管线：训练框架与 Eagle3 改编自 SpecForge（Apache-2.0），DFlash 源自 MIT 同名库，目标模型覆盖 Qwen3 与 Gemma。默认以 `mlabonne/open-perfectblend`（0.05 验证集）经 8 卡 SGLang/vLLM/TGI（并发 32、temp 0.7、top-p 0.8、top-k 20）再生回复，再按 batch 16 预计算隐藏状态缓存。
- 存储硬约束：`scripts/data/README.md` 警示默认 Qwen3-4B 配置缓存约占 38 TB 磁盘，需随规模与层数线性扩展，磁盘受限时须减少采样或 `model.target_layer_ids`。
- DSpark 两项机制：并行主干后接轻量马尔可夫/RNN 串行输出头注入局部依赖，缓解长草稿后缀衰减；置信度头用全变差距离软目标训练并做 1D 顺序温度缩放（STS），配合硬件感知前缀调度器与因果早停动态分配验证长度。

## 开源 12 权重离线接受长度对照（gamma=7）

| 目标模型 | 算法 | GSM8K | MATH500 | AIME25 | HumanEval | LiveCodeBench | MT-Bench | Arena-Hard |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen3-4B | Eagle3 | 5.14 | 4.62 | 3.92 | 4.16 | 3.77 | 2.39 | 2.55 |
| Qwen3-4B | DFlash | 5.40 | 4.85 | 4.15 | 4.74 | 4.18 | 3.07 | 2.83 |
| Qwen3-4B | DSpark | 6.11 | 5.70 | 4.89 | 5.38 | 4.86 | 3.64 | 3.29 |
| Qwen3-8B | DFlash | 5.33 | 4.91 | 4.07 | 4.64 | 4.39 | 3.11 | 2.81 |
| Qwen3-8B | DSpark | 6.17 | 5.78 | 5.01 | 5.52 | 5.17 | 3.72 | 3.21 |
| Qwen3-14B | DFlash | 5.41 | 4.84 | 3.98 | 4.59 | 4.33 | 3.10 | 2.72 |
| Qwen3-14B | DSpark | 6.21 | 5.74 | 4.94 | 5.43 | 5.02 | 3.70 | 3.13 |
| Gemma4-12B | Eagle3 | 5.87 | 5.46 | 4.83 | 5.37 | 4.16 | 3.19 | 2.72 |
| Gemma4-12B | DSpark | 6.05 | 5.78 | 5.12 | 5.64 | 4.51 | 3.49 | 2.92 |

- 长块与剪枝增益：扩至 `gamma=15` 时较 DFlash 优势扩大至数学 30%、代码 26%、对话 22%；置信度剪枝令验证通过率升至 92.5% / 92.0% / 95.7%（原 76.9% / 67.6% / 45.7%）。

## 核查边界

- 本工作台核查：开源 12 个权重均基于 non-thinking 模式且 `gamma=7`，thinking 模式或垂直域须重训；论文线上配置实际为 3 层 MoE、128 滑窗与 `gamma=5`。
- 本工作台推断：51% 聚合吞吐增益基准为 MTP-1 且绑定 80 tok/s/user SLA，不可等同离线接受长度涨幅；38 TB 缓存门槛制约中小团队复现。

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
