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

## 深度拆解与复核

### 核心定义、背景归属与实证边界
- ==Universal Brain Model（核心定义）==：由Meta FAIR（Fundamental AI Research）Brain & AI团队联合多家欧洲神经科学机构发布的多模态神经信号基础模型，通过设备专属输入投影层与统一的三维空间位置编码（MNI305/fs_LR），将EEG、MEG、颅内脑电（iEEG）、fMRI与fNIRS五类异构脑活动记录映射到同一非自回归Transformer编码器中，以75%随机掩蔽重建及外部刺激特征预测进行联合自监督预训练，用于下游脑解码、神经科学表征分析与临床回顾性研究。
- 背景与归属：核心发布方为Meta FAIR（AI at Meta）Brain & AI团队，由团队负责人Jean-Rémi King（@JeanRemiKing，CNRS及巴黎高等师范学院ENS-PSL研究员派驻Meta）与一作Hubert Banville、Stéphane d'Ascoli等人牵头，合作方包括阿道夫·德·罗斯柴尔德医院基金会、ENS-PSL、CNRS、Inria、巴黎西岱大学、巴黎萨克雷大学、蒙彼利埃大学、Donders研究所、UC San Diego、Yneuro与Emotiv。场景与利益披露：Meta FAIR承担模型算力投入与开源基础设施建设（PyPI包universal-brain、NeuralBench基准），并主导NeuralBench评测框架的扩展设计；权重采用CC BY-NC 4.0非商业许可协议，明确把商业BCI与临床医疗产品的商业化部署挡在免费授权之外，商业应用需另行取得Meta授权。
- 核心实证与边界：模型在526项公开研究的113,100小时（约13年时长，覆盖超35,000名受试者，技术报告统计约38,100人）脑记录上预训练，在扩展后的NeuralBench（五类设备共74项任务、132组任务-设备配对、60个对比模型）上于全部五类设备取得总分第一。主要边界包括三点：第一，当前Hugging Face公开下载的v0.1版本仅覆盖1.6M至85M编码器参数（xtiny至base），且训练于已获分发许可的预训练研究子集，论文中在NeuralBench夺冠的308M参数Large版本尚未公布开放日期；第二，在情绪、人格特质与精神/神经疾病诊断（ADHD、自闭症、痴呆）等任务上表现接近随机，临床数据集常混杂医院站点与采集时间表捷径；第三，官方模型卡明确将其排除出临床诊断、个体监测与任何针对个人的决策用途，且癫痫检测等任务依赖包含未来时刻的双向全窗口输入，尚未验证实时在线流式推理能力。

### 数据底座与五类设备物理异构性
长期以来神经科学按采集硬件割裂为独立孤岛，电生理信号具有毫秒级时间分辨率但空间覆盖有限，血流动力学信号具有深部空间分辨率但响应延迟达数秒。Universal Brain Model整合了来自526项公开研究的113,100小时多模态记录，并通过重采样权重缓解各模态数据量相差近40倍的失衡（例如仅占总时长1.4%的MEG在训练采样批中占约15%）：

| 设备类型 | 物理测量机制 | 预训练时长与受试者规模 | 预处理与切分规格 | 空间坐标与通道元数据 |
| --- | --- | --- | --- | --- |
| EEG（头皮脑电） | 头皮电位变化 | 42,300小时 / 22k人 / 17 TB | 200 Hz，0.1–75 Hz带通，50/60 Hz陷波，单通道稳健缩放截断±20，8 s窗口（0.5 s/token） | MNI305三维坐标（米） |
| MEG（脑磁图） | 神经活动微弱磁场 | 1,600小时 / 1.9k人 / 5.4 TB | 200 Hz，滤波与缩放同EEG，8 s窗口（0.5 s/token） | 8维向量：MNI305位置(3)+方向(3)+磁力计/梯度计独热(2) |
| iEEG（颅内脑电，含sEEG/ECoG/DBS） | 颅内电极直接电位 | 61,100小时 / 4.1k人 / 92 TB | 500 Hz，0.1–200 Hz带通，50/60 Hz陷波，缩放同EEG，8 s窗口（0.5 s/token） | 头部坐标系三维坐标（米×4.348），可选脑区与电极类型 |
| fMRI（功能磁共振） | 血氧水平依赖信号 | 6,500小时 / 7.7k人 / 82 TB | 1 Hz，去趋势并按grayordinate做z-score，刺激窗后5 s起的16 s窗口（2 s/token） | 标准顺序91k fs_LR CIFTI grayordinates，按Glasser脑区或皮层下结构切分 |
| fNIRS（近红外光谱） | 近红外光学血红蛋白浓度 | 1,500小时 / 2.4k人 / 0.6 TB | 5 Hz，0.01–0.5 Hz带通，HbO与HbR连续通道，稳健缩放±5，16 s窗口（2 s/token） | 源-探针中点MNI305坐标，剔除间距小于15 mm配对 |

### 统一架构、掩蔽预训练与缩放定律
- 双阶段自监督目标：预训练采用掩蔽自编码器范式，随机遮蔽75%的脑信号token，由共享Transformer编码器读取剩余25%可见token及4个register token，再经轻量级解码器（下游微调时丢弃）同步重建被遮蔽脑信号并预测受试者接收的外部刺激表征。刺激特征以20 Hz提取为5,120维联合向量，由三个冻结前沿模型构成：Llama-3.2-3B提取文本特征（3,072维）、w2v-BERT 2.0提取语音与声音特征（1,024维）、DINOv2-large提取图像与视频特征（1,024维）。尽管带刺激标注的记录仅占预训练总时长的3%，加入刺激预测目标在全部五类设备上均提升了下游表现。
- 模型家族与算力效率：团队构建了5个参数档位，编码器宽度与深度呈阶梯扩展，同时每款模型包含约44.5M至46M参数的跨设备输入投影层：xtiny（6层/宽128，编码器1.6M/总46M）、tiny（12层/宽192，5.3M/50M）、small（12层/宽384，21M/66M）、base（12层/宽768，85M/130M）以及large（24层/宽1024，308M/354M）。技术报告测算最大规模的Large版本仅消耗约590 GPU小时（相当于8张H100运行约73小时 / 约3天），远低于大语言模型预训练成本，验证了学术界与中型实验室复现的可行性。
- 跨模态正向迁移与缩放定律：在1.6M至308M参数区间内，五类设备的预训练验证损失随参数量与算力增加呈现连续幂律下降且尚未出现饱和拐点。在Base模型上保持90,000次参数更新的受控对比显示，五设备联合预训练相较单设备预训练在NeuralBench全量微调总分上为MEG带来+2.9分（24项任务中18项提升）、为iEEG带来+1.4分（27项任务中19项提升），且两者的95%置信区间均未跨零；EEG提升+0.5分、fNIRS提升+0.7分、fMRI微降-0.3分。[本工作台推断：MEG传感器与EEG在物理上共享皮层锥体细胞电生理起源，4.23万小时高规模EEG语料为仅1,600小时的MEG提供了跨仪器结构先验，不过报告也提示联合训练与单设备实验的总批内样本量存在差异，严格因果拆分仍需进一步消融]。

### NeuralBench评测结果与代表性应用
Meta FAIR将2026年5月发布的EEG基准NeuralBench扩展至五类设备（NeuralBench v2.0），涵盖7个领域、74项任务、99个公开数据集及132组任务-设备配对（其中95组完全独立于预训练语料，37组来自预训练数据集但严格隔离验证/测试集）。在每类设备内部以简单基线为0分、完美预测为100分并按7大领域等权平均以消除任务数量偏差后，Universal Brain Model Large与60个基线模型（40个基础模型与20个任务专用架构）同台对比，在五类设备上全部位列总分第一，在35个「设备×领域」子榜单中拿下24项第一，并在73%的任务-设备配对中进入前三。
- 脑机接口打字解码（Brain2Qwerty）：在23名受试者使用MEG输入1,009句西班牙语测试集上，经同一语言模型纠偏后，Universal Brain Model的受试者中位字符准确率达到71%，超越专用前代模型Brain2Qwerty v1的63%。
- 睡眠分期与癫痫监测：在HMC睡眠分期数据集的31个未见受试者整夜EEG测试中，冻结编码器配合线性读出的平衡准确率达79%（传统频带功率探针为69%）。在TUSZ临床头皮EEG癫痫发作检测任务中（以每小时1次误报设定阈值，覆盖34名含发作记录的测试患者），微调后的患者平均发作检出率为75%，高于2025年赛事冠军专用模型SeizureTransformer的60%。
- 神经科学表征降噪：在12项经典认知神经科学任务中的10项上，经Universal Brain Model编码后的单次试次信号比原始脑电/脑磁记录显著更容易区分刺激类别，可用于无须多轮试次平均的空间（传感器/脑区相关性）与时间动态定位。

### 独立核查与数据边界校准
[本工作台核查] 结合GitHub代码库、Hugging Face模型卡与技术报告细节，以下三项工程与披露差异需在研判中显式校准：
- 已发布权重（v0.1）与论文SOTA模型口径差异：当前Hugging Face仅公开xtiny至base（最大85M编码器参数）四款权重，且官方说明该v0.1权重是在可合法分发的预训练子集上重新训练得到的；论文NeuralBench榜首成绩由未发布的308M Large模型在完整113,100小时语料上跑出，开发者直接拉取当前base权重复现时应预留性能折损预期。
- 官网演示（82%）与论文全测试集（75%）口径差异：Meta FAIR演示页突出展示了在9名预训练未见TUSZ患者上82%的癫痫检出率，而技术报告全测试集（34名患者）主对比结果为75%对SeizureTransformer的60%，且9人子集上82%对46%的差异未达到统计显著性，同时该模型读取窗口内后续信号，属于非因果离线回顾分析。
- 医学诊断与隐私法律门槛：模型在视觉、运动等4个基础认知领域共86组配对中取得52项第一，但在临床与个体特质28组配对中仅获6项第一；研究团队主动揭示以往fMRI精神疾病基准存在医院站点与时间表泄露，消除捷径后所有模型均退化至接近随机。此外，代码虽采用MIT协议，模型权重却绑定CC BY-NC 4.0并推迟完整版Large发布，部分原因涉及公开临床数据的隐私与合规审查。

### 核心观点
- ==观点==：Meta FAIR通过Universal Brain Model证明了神经科学基础模型能够打破设备物理模态壁垒，以单编码器实现1.6M至308M参数的跨设备幂律缩放及低算力训练（约590 GPU小时），为跨EEG/MEG/iEEG迁移提供了可复用的通用表征底座（据Meta FAIR技术报告及GitHub文档）；但在商业与临床维度，非商业许可（CC BY-NC 4.0）、Large权重待发以及去捷径后临床诊断能力接近随机的实证边界，表明该范式目前主要确立了科研与被动解码的尺度基线，距离真实临床诊断与实时商业BCI产品仍有实质工程与合规鸿沟。

---

## 原文摘录与一手信源存证

> A single foundation model to scale with human brain activity: trained on \>100k hours of EEG, MEG, intracranial, fMRI & fNIRS recordings, it ranks first on every device of NeuralBench.
> — 原文摘录，文字段落 1；证据 `digest-material-f6fc592e6d001d87c7b7fe4471f745ccacb21a0aceb2d081d42af5476c288928-excerpt-1@2`

一手材料：

- facebookresearch/universal-brain: Universal Brain Model: a single foundation model for EEG, MEG, iEEG, fMRI and fNIRS · Meta FAIR (facebookresearch) · [原站](https://github.com/facebookresearch/universal-brain) · [主体档案：facebookresearch](../entities/labs/facebookresearch.md) · [本地原件](../../../raw/9fb5ed9afc8e77d346515e34aa0dcf432afe8ad9702fca1eac4c3cb73dd97153)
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
