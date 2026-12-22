---
title: "@JeanRemiKing (Jean-Rémi King)：We're very happy to release Universal Brain Model 🧠"
type: blog_digest
sector: "AI训练与数据"
source: "Meta FAIR"
published_at: "2026-12-09"
raw_sha256: "f6fc592e6d001d87c7b7fe4471f745ccacb21a0aceb2d081d42af5476c288928"
material_version: "digest-material-f6fc592e6d001d87c7b7fe4471f745ccacb21a0aceb2d081d42af5476c288928@1"
origin_url: "https://aidemos.atmeta.com/universal-brain/"
trigger_source: "X (@JeanRemiKing)"
trigger_url: "https://x.com/JeanRemiKing/status/2130621090518974743"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
secondary_topics: ["能力评测与基准缺口"]
topic_confidence: 0.5374
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "pretraining_arch_scaling", "pattern_id": "jepa_latent_world_model", "system": "Universal Brain Model", "entity": "Meta FAIR", "mechanism": "设备专属输入投影将EEG/MEG/iEEG/fMRI/fNIRS映射至MNI305空间对齐的共享非自回归Transformer编码器，掩蔽75%脑token并联合重建信号与多模态刺激隐空间特征", "metric_or_tradeoff": "编码器1.6M至308M呈幂律缩放无饱和；590 GPU小时(8xH100约73小时)训完113,100小时数据，混合预训练使MEG提升2.9分、iEEG提升1.4分", "source_url": "https://github.com/facebookresearch/universal-brain"}, {"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "NeuralBench v2.0", "entity": "Meta FAIR", "mechanism": "统一五类设备74项任务与132组任务-设备配对的预处理与探测/微调框架，按七大领域等权聚合，并审计医院站点与日程表等临床数据集捷径泄露", "metric_or_tradeoff": "横向对比60个模型与99个公开数据集(95/132配对未入预训练)；剔除站点捷径后fMRI临床诊断均回落至接近随机水平", "source_url": "https://aidemos.atmeta.com/universal-brain/"}]
---

<a id="digest-f6fc592e6d001d87"></a>
# @JeanRemiKing (Jean-Rémi King)：We're very happy to release Universal Brain Model 🧠

2026-12-09 · Meta FAIR · 有来源缺口

[本地原件归档](../../../raw/f6fc592e6d001d87c7b7fe4471f745ccacb21a0aceb2d081d42af5476c288928) · 固定材料版本 `digest-material-f6fc592e6d001d87c7b7fe4471f745ccacb21a0aceb2d081d42af5476c288928@1` · [一手原站](https://aidemos.atmeta.com/universal-brain/) · [触发线索（X (@JeanRemiKing)）](https://x.com/JeanRemiKing/status/2130621090518974743)

## 观点
- 观点：==Meta FAIR 联合欧洲多家神经机构发布多模态脑信号基础模型 Universal Brain Model，基于 113,100 小时==五类异构脑记录训练并在 NeuralBench 全部五类设备夺冠，但当前仅开源 1.6M–85M 小参数版本、采用非商业许可且精神与神经疾病诊断仍接近随机。
- 定义：Universal Brain Model 是非自回归 Transformer 多模态脑信号基础模型，借设备专属投影层与统一三维空间编码，将五类脑记录映射至同一表征空间。
- 背景与归属：Meta FAIR 的 Jean-Rémi King 与 Hubert Banville 等联合 ENS-PSL、CNRS、Inria 与 UCSD 发布，采用 CC BY-NC 4.0 非商业许可。

## 旧基线局限与跨模态对齐难点
- 传统脑解码模型多绑定单一设备与实验范式，跨设备迁移通常需从零重训。神经科学五类常见信号物理机制差异显著：脑电图（EEG，头皮电极测电位）、脑磁图（MEG，传感器测神经元磁场）、颅内脑电（iEEG，微创电极贴近皮层测高信噪比电位）、功能磁共振（fMRI，追踪血氧变化）与功能近红外光谱（fNIRS，借近红外光吸收率估算皮层血氧）。
- 五类记录采样率从 fMRI 的 1 Hz 跨至 iEEG 的 500 Hz，原始体量相差数十倍，且个体解剖结构各异，旧基线难以共享同一神经表征空间。

## 本代架构与规格增量
- 跨模态数据底座与空间统一：预训练整合 526 项公开研究共 113,100 小时脑记录（超 35,000 名受试者，报告统计约 38,100 人），涵盖 iEEG（61,100h / 92 TB / 500 Hz）、EEG（42,300h / 17 TB / 200 Hz）、fMRI（6,500h / 82 TB / 1 Hz / 91k fs_LR）、MEG（1,600h / 5.4 TB / 200 Hz）与 fNIRS（1,500h / 0.6 TB / 5 Hz）。模型借设备专属投影层对接不同传感器，并用标准脑图谱坐标 MNI305 与皮层表面网格 fs_LR（将不同个体三维脑区对齐到统一参考坐标系的几何映射）消除空间差异；同时借重采样缓解 40 倍模态体量差，将仅占总时长 1.4% 的 MEG 采样占比提至约 15%。
- 双目标掩蔽预训练：模型采用非自回归 Transformer（一次性并行处理整段序列并预测掩蔽片段的架构）。自监督预训练随机遮蔽 75% 脑信号 token，共享编码器仅读入 25% 可见 token 与 4 个 register token（暂存全局汇总信息的辅助占位符），再由轻量解码器同步重建掩蔽脑信号并预测 20 Hz、5,120 维外部刺激表征（由冻结的 Llama-3.2-3B 文本 3,072 维、w2v-BERT 2.0 语音 1,024 维与 DINOv2-large 视觉 1,024 维拼接）。尽管带刺激标注数据仅占 3%，加入该目标在五类设备上均提升下游表现。
- 五档规格与低算力开销：模型家族各含约 44.5M–46M 跨设备投影层，分为 xtiny（编码器 1.6M / 总 46M）、tiny（5.3M / 50M）、small（21M / 66M）、base（85M / 130M）与 large（24 层宽 1024，308M / 354M）；最大 Large 版训练仅耗约 590 GPU 小时（8 张 H100 跑约 3 天）。

## 临床与商业部署边界
- 在扩展后的 NeuralBench（五类设备共 74 项任务、132 组配对、60 个对比模型）上，模型于全部五类设备取得总分第一，配套开源 PyPI 包 `universal-brain`。
- 本工作台推断，该模型以极低算力（590 GPU 小时）验证了跨模态神经表征迁移的可行性，但医院站点捷径风险、缺乏在线流式推理（实时逐帧解码连续脑信号的能力）及 CC BY-NC 4.0 授权限制，决定了其短期价值主要集中在学术脑解码与科研工具链。

## 交叉核查与口径边界
- 本工作台核查确认，项目发布页为 https://aidemos.atmeta.com/universal-brain/；Hugging Face 当前公开的 v0.1 仅含 1.6M 至 85M 版本，且基于已获分发许可的研究子集训练，论文中夺冠的 308M Large 版尚未公布开放日期。
- 官方模型卡明确排除临床诊断与个人监测用途；情绪、人格及 ADHD、自闭症、痴呆等诊断表现接近随机，癫痫检测依赖含未来时刻的双向全窗口输入，尚未验证实时流式推理。

---

## 原文摘录与一手信源存证

> A single foundation model to scale with human brain activity: trained on \>100k hours of EEG, MEG, intracranial, fMRI & fNIRS recordings, it ranks first on every device of NeuralBench.
> — 原文摘录，文字段落 1；证据 `digest-material-f6fc592e6d001d87c7b7fe4471f745ccacb21a0aceb2d081d42af5476c288928-excerpt-1@2`

一手材料：

- facebookresearch/universal-brain: Universal Brain Model: a single foundation model for EEG, MEG, iEEG, fMRI and fNIRS · Meta FAIR (facebookresearch) · [原站](https://github.com/facebookresearch/universal-brain) · [主体档案：facebookresearch](../entities/companies/facebookresearch.md) · [本地原件](../../../raw/9fb5ed9afc8e77d346515e34aa0dcf432afe8ad9702fca1eac4c3cb73dd97153)
  材料版本 `digest-material-9fb5ed9afc8e77d346515e34aa0dcf432afe8ad9702fca1eac4c3cb73dd97153@1`；获取方式 `http_full_text`。
  > One model for every device: recordings of the human brain from EEG, MEG, iEEG, fMRI and fNIRS (pretraining hours per device) are cut into tokens that one model reads, then adapted to the 74 tasks of NeuralBench, grouped by domain. — 原文提取
  > EEG, MEG, intracranial EEG, fMRI and fNIRS, each read through its own input layer. — 原文提取
- facebook/universal-brain-base · AI at Meta (facebook) · [原站](https://huggingface.co/facebook/universal-brain-base) · [主体档案：facebook (AI at Meta)](../entities/companies/facebook%20%28AI%20at%20Meta%29.md) · [本地原件](../../../raw/97c2baf2f336080f110bd525226da12c10ec1e2d9fc0afe6a0cd020a2cd379b3)
  材料版本 `digest-material-97c2baf2f336080f110bd525226da12c10ec1e2d9fc0afe6a0cd020a2cd379b3@1`；获取方式 `http_full_text`。
  > load\_processor and load\_encoder take device="eeg", "meg", "ieeg", "fnirs" and "fmri"; load\_encoder(..., representation="registers") returns the 4 register tokens instead, and hf://facebook/universal-brain-base@\<revision\> pins a revision. — 原文提取
  > Signals must be preprocessed as in pretraining; the full settings are in config.json, under brain\_model\_config.tokenizers.\<device\>.extractor and .patchifiers. — 原文提取
- @JeanRemiKing (Jean-Rémi King)：We're very happy to release Universal Brain Model 🧠 · Jean-Rémi King (Director, Brain & AI, Meta FAIR) · [原站](https://x.com/JeanRemiKing/status/2130621090518974743) · [主体档案：Jean-Rémi King (@JeanRemiKing)](../entities/people/Jean-R%C3%A9mi%20King%20%28%40JeanRemiKing%29.md) · [本地原件](../../../raw/898b9e20b338c8611a1356cee78f32511fdbc0a9cdf126ac055670d59f7a7b6b)
  材料版本 `digest-material-898b9e20b338c8611a1356cee78f32511fdbc0a9cdf126ac055670d59f7a7b6b@1`；获取方式 `http_full_text`。
  > A single foundation model to scale with human brain activity: trained on \>100k hours of EEG, MEG, intracranial, fMRI & fNIRS recordings, it ranks first on every device of NeuralBench. — 原文提取

归属与范围：已由X首发帖（@JeanRemiKing, 2026-12-09）穿透定位并读取Meta FAIR官方交互演示与博客页（aidemos.atmeta.com/universal-brain/）、GitHub官方仓库（facebookresearch/universal-brain）及Hugging Face模型卡（facebook/universal-brain-base），并交叉核验了基于技术报告的第三方独立技术报道（THE DECODER、XenoSpectrum）。6.83 MB技术报告PDF本身因浏览器iframe限制未能直接抽取全文，相关实验消融与差异已在gaps中登记。

来源缺口：

- `not_disclosed`：在NeuralBench全五类设备取得总分第一的universal-brain-large（308M编码器参数 / 354M总参数）权重仍标记为coming soon，未公布具体发布时间表，且已发布的v0.1权重（xtiny至base）基于可分发子集训练而非完整113,100小时研究合集。 [线索](https://github.com/facebookresearch/universal-brain)
- `extraction_failed`：6.83 MB技术报告PDF（universal\_brain\_model.pdf）在GitHub页面受iframe预览机制限制未能直接抽取原始PDF全文，五设备细分基准分数表及部分消融实验数字依据Meta FAIR官方演示页、GitHub README、Hugging Face模型卡及独立技术媒体对报告的引用核验。 [线索](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf)
- `unavailable`：一手获取失败：Universal Brain Model | Meta FAIR (ValueError) [线索](https://aidemos.atmeta.com/universal-brain/)

[返回赛道总览](../赛道总览.md#digest-f6fc592e6d001d87) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
