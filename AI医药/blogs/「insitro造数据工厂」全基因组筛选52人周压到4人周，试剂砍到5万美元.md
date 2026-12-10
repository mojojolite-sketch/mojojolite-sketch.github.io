---
title: "「insitro造数据工厂」全基因组筛选52人周压到4人周，试剂砍到5万美元"
type: blog_digest
sector: "AI医药"
source: "insitro · Deep Phenotype (Daphne Koller) & Nature Communications"
published_at: "2026-11-26"
raw_sha256: "413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b"
material_version: "digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b@1"
origin_url: "https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish"
trigger_source: "无尽前沿 Endless Frontier"
trigger_url: "https://mp.weixin.qq.com/s/zlO9JHCnhvtYnu9cQTBbTg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "自动化合成与湿实验闭环"
topic_confidence: 0.9062
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "journal"
---

<a id="digest-413502782e9432d2"></a>
# 「insitro造数据工厂」全基因组筛选52人周压到4人周，试剂砍到5万美元

2026-11-26 · insitro · Deep Phenotype (Daphne Koller) & Nature Communications · 有来源缺口

[本地原件归档](../../../raw/413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b) · 固定材料版本 `digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b@1` · [一手原站](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) · [触发线索（无尽前沿 Endless Frontier）](https://mp.weixin.qq.com/s/zlO9JHCnhvtYnu9cQTBbTg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==insitro POSH 细胞数据工厂是什么（核心定义）==：AI 制药公司 insitro 自 2018 年搭建的高通量湿实验与自监督视觉数据工厂，基于 Pooled Optical Screening in Human cells（[CellPaint-POSH](https://www.nature.com/articles/s41467-025-66778-6)）将单池混合 CRISPR 基因敲除、原位测序（ISS/SBS）与显微镜高内涵表型绑定，为 `Virtual Human™` 与 `TherML™` 提供因果扰动训练语料。
- 背景与归属：主源为 insitro 创始人 Daphne Koller 与 Max Salick 在官方专栏 [Deep Phenotype](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) 发布的工程复盘（2026-11-05），辅以团队发表于 [Nature Communications](https://www.nature.com/articles/s41467-025-66778-6)（2025-12-16）的方法学论文、四份 2026 年官方公告及 [Nature Reviews Drug Discovery](https://www.nature.com/articles/s41573-026-01496-2)（2026-08-07）外照摘要；口径与利益披露——insitro 累计融资 \$750M+ 至 ~\$800M、合作收入约 \$140M–\$150M，专栏与新闻稿均服务于研发进展披露与 BD 叙事，NRDD 作者亦披露多起药企顾问/持股关联。
- 核心实证与边界：可验证产线基准全部测自永生化 `A549-Cas9` 单层细胞——条码效率均值由 34% 经 SPC 稳态提至 47% 再突破 71%，全基因组筛选降至 4 FTE-weeks / 10 块板 / \$50,000（原 52 人周 / \$200,000），`CP-DINO 1640` 在 124 基因验证达 StringDB AU-ROC 0.83。实证边界在于：（1）仍有约 29% A549 细胞未读出，神经长轴突与 3D 肝细胞多层生长尚未解决；（2）iALDE 分割精度缺少测试集规模；（3）临床管线尚未入人体，且 NRDD 全文受订阅付费墙限制仅获摘要与图注（认为 AI 制药临床验证仍有限）。

<!-- primary-visual-gallery:begin -->
![原站图表 · Fig. 1: Overview and development of POSH platform.](assets/auto_web_41350278_fig1.webp)
![原站图表 · Fig. 2: Computational pipeline and QC of POSH platform.](assets/auto_web_41350278_fig2.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 建库架构、POSH 光学混合筛选流与分子实验栈
- 因果生物数据缺口：生物学缺少可由第一性原理生成的训练语料，insitro 自 2018 年起构建干湿一体平台，用 POSH 替代高成本单孔阵列筛选（Arrayed）与高通量转录组 Perturb-seq / FACS-based CRISPR（或 MAUDE 类分选）。在混合池中，单细胞（cell）取代培养孔（well）成为独立样本单元（N），单细胞光学成像采集成本较其他高内涵单细胞测序低约 100 倍。
- 分子文库与细胞构建（Cell-Paint POSH）：先从 Brunello 与 Toronto KnockOut v3.0 库抽取 sgRNA（约 20 bp），过滤 Levenshtein 距离 <3、最大子串匹配 >15 及含 BsmBI / Esp3I 酶切位点的序列，经 Twist Bioscience 合成并在体外及细胞内验证；通过 NEB Golden Gate Assembly（FastDigest Esp3I / BsmBI-v2）克隆入含嘌呤霉素抗性、TagBFP 与锁式探针位点的定制 CROPseq-like（CROP-seq）质粒骨架，经 SPRIbeads 纯化与 Bio-Rad GenePulser Xcell 电转（10 µF、600 Ohms、1800 Volts），并以 Qubit 荧光计（Fluorometer）与 Nanodrop 定量及 NucleoBond Xtra EF 抽提。随后在 HEK293T 中配合 Lipofectamine（L-3000 / P3000）、OptiMEM 与 DMEM/FBS 包装慢病毒，转导经 Horizon Discovery CAG-Blast-Cas9 慢病毒稳转的 A549-Cas9 细胞系（TrypLE 消化、DMSO 冻存，MOI 控制在 0.1–0.3，细胞覆盖度 >=300x，1640-Gene 筛选在 Day 1/4/7/10 以 1000x 覆盖度留样，NucleoSpin Blood 提取 gDNA 经 Illumina MiSeq PE50 V2 测序与 BCL-to-fastq 管线验证 CRISPR KO 适应度与 DepMap-determined 必需基因消耗）。
- 固定染色与原位测序（ISS / SBS）：第 10 天用 PBS 配制 4% PFA 固定后，先执行 RevertAid 逆转录（RT）、缺口填充、连接与滚环扩增（RCA），再进行 Cell Painting 染色，避免先行染色降解 RNA。随后在 Nikon Ti2 Eclipse（60x 水镜）上完成约 13 轮 4 色荧光 SBS 测序，单板往返显微镜超 12 次、历时数天、产出逾 200,000 张图像。

#### 2. 物理故障治理、标准化锚点与统计过程控制（SPC）
- 跨学科团队以厨师 Joël Robuchon 将米其林（Michelin）后厨改造为标准化 L’Atelier 开放厨房作类比，应对活体细胞（如神经元需数周成熟）与物理设备的耦合风险：
  - 机械与热应力事故：底面为 170 微米盖玻片的玻璃底板需承受超 100 次升降温循环与 200 步机械臂抓放。初期封膜机压裂玻璃，更换方案后边缘溢胶把板盖粘在板上，导致机械臂揭盖时将承载一周工作量与数百万细胞的板甩过台面，险些砸中造价高于保时捷（Porsche）的显微镜；非工作时间断网、电压波动及凌晨 1 点系统自动更新则通过本地缓存、异常恢复机制与 UPS 解决。
  - 静默失效（silent failures）捕获：针对引物错标数周无信号、故障 USB 端口致采图冻结并激光烧穿板盖、第三方相机驱动静默错位 1 帧等问题，全工作站部署摄像头、时间戳日志、温控记录及低成本电子秤，实时监控泵、管路、O 形圈（O-rings）与板裂漏液造成的毫升级体积漂移。
  - 平台与活体解耦：设计带标准条码的参考细胞（reference cells）及无活细胞干扰的合成条码微珠（barcoded beads），配合文库合成后/转染后/筛选中 NGS 质控（检测引导 RNA 过度扩增 jackpotting），在引入统计过程控制（SPC）控制图后使 A549 条码效率标准差从 11.2 骤降至 2.5 个百分点，随后定位并消除跨 13 轮测序的单通道荧光伪影并导入信号放大化学，最终使全基因组筛选降至 4 FTE-weeks、10 块板、\$50,000 试剂。

#### 3. Pyxscope / Pyxcell 软件栈与四维工程权衡
- Pyxscope 与 Pyxcell：单台成像系统需协同超 20 个执行器并以约 80 MB/s 速率生成原始数据。自研 Pyxscope 承担超 95% 的影像采集，24 小时运转并在数秒内流式上传云端，在运行中拦截空孔、失焦或曝光异常；Pyxcell 将早期笔记本脚本重构为批处理云平台（Python 栈，早期结合 NVIDIA-V100 GPUs / Tesla K80 GPUs 进行 Deep Learning 训练），实现整孔图像拼接（stitched wells）以回收视野边界细胞，并隔离图像缺陷与软件崩溃。
- 四维分工决策：
  - 空间配准（计算替代亚微米硬件）：机械臂回放精度约 100 微米，每轮成像保留 Hoechst 核染色作空间锚点，通过软件将跨多日采集的细胞表型与条码精准对齐至微米级。
  - 焦平面保持（硬件兜底）：失焦丢失的高频细节无法靠计算复原，每孔组合 5 套自动对焦程序并用红外传感器与软件稳定等待锁定焦面。
  - 结构化学探针 [MitoProbe](https://www.nature.com/articles/s41467-025-66778-6)（化学消除串扰）：传统 MitoTracker 染料会引发活细胞应激且荧光残留干扰后续 4 色 SBS 碱基识别。团队基于 Protein Data Bank（PDB）人源线粒体核糖体结构 `3J9M`，利用 VMD（Visual Molecular Dynamics）与 MDTraj 计算 12S 与 16S rRNA 的溶剂可及表面积（SASA）、GC 含量与序列间距，合成 20 bp 与 23 bp 的 5' 端 Cy5 标记 RNA-FISH-probe（即 MitoProbe），在固定细胞中与抗 Human Tomm20（TOMM20）抗体及 Alexa Fluor 二抗共染高度一致，且在 ISS 加热洗脱阶段洗净无残留；全程使用 Ribolock（RNase-free PBS / Triton-X / BSA 缓冲液）防止 RNA 降解。最终 5 染色面板（Hoechst、ConA、WGA、Phalloidin、MitoProbe）为通路验证留出第 6 荧光通道（如 DyLight 755 标记的抗 pS6 抗体，构成 CP-pS6-DINO 联合分析）。
  - 编码容错（实验设计）：sgRNA 条码对间强制保持最小 Hamming 距离为 3，允许单碱基错读纠错，在 124 基因 POC、300-MOA 与 1640-Gene 三组筛选中分别额外挽回 5.9%、5.3% 与 34.8% 的细胞。

#### 4. AI 算法栈与生物网络重发现实证
- FCN 碱基识别：用带 BatchNorm 与 ReLU 的 3 层全卷积网络替代传统手工高斯/Laplacian-of-Gaussian/WhiteTopHat 斑点检测（BlobDetector），在不需人工调参的情况下将有效条码细胞回收率从 66.6% 升至 78.8%，结合信号总量比（STR）质控指标，精确度与回收率高于 Starfish 与 BarDensr（POSH-based 与 NGS 适应度一致性验证无明显扩增偏差）。
- 自监督表征（DINO-ViT）与网络重建：针对荧光显微图像去除尺度缩放增强、引入随机旋转与散焦/遮挡裁剪增强，在约 150 万张单细胞图块上训练 ViT-small 架构的 CP-DINO 300（MOA-300）与 CP-DINO 1640（1640-Gene Druggable Genome Library），经 PCA-whitening 与 Robust Center-Scale Normalization，并结合 10 细胞袋装多示例学习（MIL）对抗单细胞编辑不完全噪声。在 StringDB 与 CORUM 蛋白复合物基准及 Elastic Net Logistic Regression / UMAP（Uniform Manifold Approximation）与 Leiden 社区聚类中，CP-DINO 1640 全面超越手工特征 CellStats（CellProfiler 衍生特征）、ImageNet-DINO（ImageNet-trained DINO ViT）以及对比框架 SimCLR / CLIP 的设计基线：在 124 基因 POC 中 StringDB AU-ROC 达 0.83，零样本迁移至外部 PERISCOPE 基因组数据时检出 2,812 个显著扰动（5% FDR，CellProfiler 的 2.5 倍）；此外无需先验生物标志物即可重现 MTOR 通路（RHEB、RPTOR、PIK3R4、DDIT4、AKT）、TGFb（TGFBR）、EGF、PRC2（EED）、EP300/CREBBP、NCSTN/PSENEN、Golgi-ER（COPA/SNAP）及脂肪酸合成（FASN、ACACA、ACLY）等功能簇，并发现孤立基因 TUT1 与细胞周期调控因子 PLK4 的表型邻近关联，随后通过正交阵列实验证实 AURKAIP1 与 HSD17B10 敲除使 pS6 Z-scores 降至 -2.37 与 -2.39（阴性对照 CYP11B1 为 -0.34）。
- 主动学习分割（iALDE）与多模态质控（Agentic QC）：针对 Cellpose（DiceLoss 分割）在复杂/3D 细胞形态泛化差及人工标注耗时数月的瓶颈，iALDE 仅将低置信边缘交由专家修正并循环训练，标注工时降超 50 倍，新细胞系分割模型开发由 6–12 个月缩至约 1 个月，且方法已复用至脂肪液滴、肝组织、全身 MRI 与视网膜扫描。Agentic QC 由 2 名工程师约 6 周上线，针对欠曝噪声、高背景、过曝、失焦、杂质、重叠细胞等 7 类缺陷提供可解释判断，与专家一致性达 82%，巡检覆盖提升超 80 倍，并在定量相位成像采集当晚即抓出相机驱动 1 帧偏移 bug，人类科学家则保留「仪器故障 vs 真实新奇表型」的最终判断权。

#### 5. 2026 年管线转化与药企合作验证节点
- ALS 神经退行管线：基于来自多样化 ALS 患者遗传背景的 60 亿个 iPSC 运动神经元多模态数据，发现 3 个调控 TDP-43 错位与隐蔽外显子病理（覆盖约 97% ALS 患者）的新靶点。2026-03-23 公告确认 Bristol Myers Squibb（BMS）继 2024-12 提名 ALS-1（\$25M 里程碑）后扩选 ALS-2 与 ALS-3，再付 \$10M 里程碑（累计 \$35M）；insitro 同步推进自研寡核苷酸项目 CTRO-2018 及 BMS 小分子项目。
- 代谢与心血管管线：从包含 UK Biobank 影像的 480 个肝脂肪遗传信号中锁定 IRS1，研发肝脏靶向 siRNA 候选物 CTRO-1013。2026-06-08 ADA 年会数据显示：DIO 小鼠单剂 1 个月后肝 IRS1 表达降 85%、新生脂肪生成降 59%、肝甘油三酯降 45% 且改善 NAS 评分；纤维化 MASH 小鼠给药 16 周（1 mg/kg Q4W）后 TIMP-1 降 37%、CK-18 降 68%；食蟹猴连续 90 天以上稳定抑靶且不干扰血糖稳态。2026-09-08 任命 Hideo Makimura（前 Affinia CMO、前强生早期转化医学全球副总裁）为 CMO；2026-10-15 与 AstraZeneca 达成 MASH 与心肌病全球独家研发合作，获 \$40M 首付款与最高约 \$1.46B 潜在里程碑及分级版税，后续临床开发与商业化由 AstraZeneca 负责。

> 文献与公告索引：[Nature Communications 论文](https://www.nature.com/articles/s41467-025-66778-6)（Sivanandan、Leitmann、Lubeck、Muneeb Sultan、Stanitsas、Ranu、Ewer、Cesarek、Ruggiu、Feldman、Kaykas、Sharon、Salick、Chu 等，代码公开于 `Zenodo` 与 `cp-posh`）；2026 官方公告（[BMS](https://www.insitro.com/news/insitro-and-bristol-myers-squibb-collaboration-expanded-with-nomination-of-new-targets/)、[ADA CTRO-1013](https://www.insitro.com/news/insitro-presents-new-data-demonstrating-its-ai-discovered-mash-candidate-shows-anti-fibrotic-signal-beyond-liver-fat-reduction-at-the-american-diabetes-association-86th-scientific-sessions/)、[CMO 任命](https://www.insitro.com/news/insitro-appoints-hideo-makimura-as-chief-medical-officer-to-lead-its-transition-to-a-clinical-stage-company/)、[AstraZeneca](https://www.insitro.com/news/insitro-announces-a-strategic-collaboration-with-astrazeneca-for-ai-enabled-discovery-of-novel-therapeutics-for-mash-and-cardiomyopathies/)）；NRDD 作者含 Andreas Bender、Jack W. Scannell、David A. Shaywitz 等（2026-08-07）。

### 横向对比

| 评估维度 | 稳态前手工/半自动 POSH | SPC 稳态与硬件加固阶段 | 二代理化 + AI 全栈（当前平台） | 对比基线与适用边界 |
| :--- | :--- | :--- | :--- | :--- |
| 条码读出与碱基识别（A549） | 均值 34%（约 25%–50%，SD 11.2 pp） | 均值 47%（SD 2.5 pp，消除 <45% 底池） | 均值 >71%（SD 7 pp）；3 层 FCN 回收率 66.6% → 78.8% | 优于 BlobDetector / Starfish / BarDensr，但限于 A549 |
| 全基因组筛选周期与耗材 | 52 FTE-weeks / 27.5 块板 / \$200,000 | 参考细胞与微珠剥离平台噪声 | 4 FTE-weeks / 10 块板 / \$50,000（试剂降 75%） | Deep Phenotype 图注，仍受细胞培养成熟物理周期制约 |
| 成像采集、分割与质控覆盖 | 商业软件 + Cellpose（6–12 个月标注） | Pyxscope 流式采图（>95% 影像）；Pyxcell 整孔拼接 | iALDE 标注降 >50 倍（约 1 个月）；Agentic QC 覆盖 >80 倍（82% 一致） | iALDE 精度数字缺测试集明细；复杂神经元/3D 肝细胞分割仍难 |
| 表型表征与迁移能力 | CellStats 手工特征 | ImageNet-DINO 迁移特征 | CP-DINO 1640 + 10 细胞 MIL；PERISCOPE 检出 2,812 扰动（2.5× CellProfiler） | Nat. Commun. 2025，A549 训练集迁移至外部体外培养细胞库 |

### 核心观点

- ==观点==：本工作台推断，insitro 这篇平台复盘的核心工程启示在于把「活细胞变异与光机化学耦合」下的统计过程控制（SPC）与软件流控做成了可复利的基础设施，这构成了单纯购买高通量仪器或套用公开视觉模型难以短时间追平的经验壁垒；然而在投资与科学评估中，必须将「A549 细胞系上的体外数据产能」与「复杂疾病人体临床兑现」严格拆开——当前 71%–78.8% 的条码回收率与 4 人周/\$50,000 的全基因组成本基准均来自永生化 A549 细胞，向 3D 肝细胞和长轴突神经元迁移时的转录本信号衰减、实例分割瓶颈以及约 29% 未读出细胞的潜在偏差仍有待披露，在 AI 制药全行业临床验证仍然单薄的背景下，2026-09 新任 CMO 到位后核心肝病管线于 2027 年初启动的首次人体试验及 AstraZeneca / BMS 合作推进节奏，才是验证 Virtual Human™ 飞轮能否真正提高临床成药率的关键检验点。

---

## 原文摘录与一手信源存证

> 这是 insitro 实验室里真实发生过的事故，被 Daphne Koller 写进了 11 月 5 日的第三篇长文。八年里这家公司在湿实验室踩过的坑，她一次摊开了讲。文章标题很简单，《Getting Data to Grow in a Dish》，让数据在培养皿里长出来。
> — 原文摘录，文字段落 1；证据 `digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b-excerpt-1@1`

> 她后面给出的那张账单，比这起事故更抓人。一次全基因组筛选，从 52 个人周压到 4 个，从 27.5 块板压到 10 块，试剂从 20 万美元压到 5 万。52 个人周是什么概念，等于一个人不吃不喝干满一年。
> — 原文摘录，文字段落 2；证据 `digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b-excerpt-2@1`

一手材料：

- Drug Discovery Has No Magic Wands Part 3: Getting Data to Grow in a Dish · insitro (Deep Phenotype) · [原站](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) · [主体档案：insitro](../entities/companies/insitro.md) / [主体档案：Daphne Koller](../entities/people/Daphne%20Koller.md) · [本地原件](../../../raw/1bdcf821cf282d0e0a2b0211112eedd1039ff1ddd7106649f9c755edd50415ef)
  材料版本 `digest-material-1bdcf821cf282d0e0a2b0211112eedd1039ff1ddd7106649f9c755edd50415ef@1`；获取方式 `http_full_text`。
  > \_Suppose you were handed the recipes of Joël Robuchon, who earned more Michelin stars than any chef in history, along with his equipment and a skilled crew. Could you serve his dishes at his standard, night after night? — 原文提取
  > \_In the first essay of this series, I explained why fulfilling AI’s promise in drug discovery requires identifying biological mechanisms with disease-transforming clinical benefit. — 原文提取
- A pooled Cell Painting CRISPR screening platform enables de novo inference of gene function by self-supervised deep learning · Nature Communications · [原站](https://www.nature.com/articles/s41467-025-66778-6) · [主体档案：insitro](../entities/companies/insitro.md) / [主体档案：International Journal of Obesity](../entities/companies/International%20Journal%20of%20Obesity.md) · [本地原件](../../../raw/dc0e4e4287c91b2ec2adb7b9569c84dd831e7c754ed8dbfa50f10d0e8dce87b7)
  材料版本 `digest-material-dc0e4e4287c91b2ec2adb7b9569c84dd831e7c754ed8dbfa50f10d0e8dce87b7@1`；获取方式 `http_full_text`。
  > Pooled CRISPR screening enables large-scale interrogation of gene functions but typically measures simple phenotypes such as fitness. — 原文提取
  > Discover the latest articles and news in related subjects. — 原文提取
- insitro Appoints Hideo Makimura as Chief Medical Officer to Lead Its Transition to a Clinical-Stage Company · insitro · [原站](https://www.insitro.com/news/insitro-appoints-hideo-makimura-as-chief-medical-officer-to-lead-its-transition-to-a-clinical-stage-company/) · [主体档案：insitro](../entities/companies/insitro.md) · [本地原件](../../../raw/be87c553670e398f4cb0d37874f01c4c26fa8ec7122f6dfc7c8c8ad8b886d588)
  材料版本 `digest-material-be87c553670e398f4cb0d37874f01c4c26fa8ec7122f6dfc7c8c8ad8b886d588@2`；获取方式 `http_full_text`。
  > insitro, the AI therapeutics company built on causal biology, today announced the appointment of Hideo Makimura as Chief Medical Officer, effective Sept. 14. — 原文提取
  > Makimura joins as insitro transitions its initial therapeutic candidates toward inaugural clinical trials. — 原文提取
- insitro Presents New Data Demonstrating Its AI-Discovered MASH Candidate Shows Anti-Fibrotic Signal Beyond Liver-Fat Reduction at the ADA 86th Scientific Sessions · insitro · [原站](https://www.insitro.com/news/insitro-presents-new-data-demonstrating-its-ai-discovered-mash-candidate-shows-anti-fibrotic-signal-beyond-liver-fat-reduction-at-the-american-diabetes-association-86th-scientific-sessions/) · [主体档案：insitro](../entities/companies/insitro.md) · [本地原件](../../../raw/f8170396bb945529a26c5589c7fa4f16b5f3f177dbf31d6b320d4636fa23a4f2)
  材料版本 `digest-material-f8170396bb945529a26c5589c7fa4f16b5f3f177dbf31d6b320d4636fa23a4f2@2`；获取方式 `http_full_text`。
  > NEW ORLEANS – June 8, 2026 – insitro, the physical AI company unlocking causal human biology, today presented new preclinical data from its metabolic dysfunction-associated steatohepatitis (MASH) therapeutic development program during a podium presentation at the American Diabetes Association (ADA) 86th Scientific Sessions. — 原文提取
  > The presentation, “Hepatic IRS1 as a Therapeutic Target in MASLD: AI/ML Driven Genetic Discovery and In Vivo Therapeutic Validation,” was delivered by Santhosh Satapati, Ph.D., Senior Director of Metabolic Diseases at insitro. — 原文提取
- insitro and Bristol Myers Squibb Collaboration Expanded with Nomination of New Targets · insitro · [原站](https://www.insitro.com/news/insitro-and-bristol-myers-squibb-collaboration-expanded-with-nomination-of-new-targets/) · [主体档案：insitro](../entities/companies/insitro.md) · [本地原件](../../../raw/5960aced2129cd31bbc98adf0e35b1f58cc4476c0867408579fdda0638e38cfa)
  材料版本 `digest-material-5960aced2129cd31bbc98adf0e35b1f58cc4476c0867408579fdda0638e38cfa@2`；获取方式 `http_full_text`。
  > – insitro, the AI therapeutics company built on causal biology, today announced the expansion of its strategic collaboration with Bristol Myers Squibb (NYSE: BMY) to advance a broadened portfolio of therapeutic programs for amyotrophic lateral sclerosis (ALS). — 原文提取
  > BMS has nominated two additional targets, ALS-2 and ALS-3, which were identified through insitro’s Virtual Human™ platform. These join the initial target, ALS-1, nominated by Bristol Myers Squibb in December 2024. — 原文提取
- insitro Announces a Strategic Collaboration with AstraZeneca for AI-enabled Discovery of Novel Therapeutics for MASH and Cardiomyopathies · insitro · [原站](https://www.insitro.com/news/insitro-announces-a-strategic-collaboration-with-astrazeneca-for-ai-enabled-discovery-of-novel-therapeutics-for-mash-and-cardiomyopathies/) · [主体档案：insitro](../entities/companies/insitro.md) · [本地原件](../../../raw/8a6705b1f34cb558d1c2d999de4d5fc611f3cf04bc7949457fdf0177794445eb)
  材料版本 `digest-material-8a6705b1f34cb558d1c2d999de4d5fc611f3cf04bc7949457fdf0177794445eb@2`；获取方式 `http_full_text`。
  > platform to identify causal disease biology in both indications and advance AstraZeneca-nominated targets from discovery through to development candidate. — 原文提取
  > “MASH and cardiomyopathies are prevalent, underdiagnosed diseases where high-content data holds immense potential for uncovering disease drivers. — 原文提取
- Artificial intelligence in drug discovery — what it is, where we stand and the path forward · Nature Reviews Drug Discovery · [原站](https://www.nature.com/articles/s41573-026-01496-2) · [主体档案：International Journal of Obesity](../entities/companies/International%20Journal%20of%20Obesity.md) / [主体档案：Nature Reviews Drug Discovery](../entities/companies/Nature%20Reviews%20Drug%20Discovery.md) · [本地原件](../../../raw/75a3347da9bf307b36ab5aadeeb75b6db506052a0b60a9bfc6f7a91f5bb660ee)
  材料版本 `digest-material-75a3347da9bf307b36ab5aadeeb75b6db506052a0b60a9bfc6f7a91f5bb660ee@1`；获取方式 `http_full_text`。
  > Artificial intelligence (AI) in drug discovery has attracted increasing interest over the past decade. — 原文提取
  > : Impact of selected drug development parameters on capitalized cost per successful drug launch. — 原文提取

归属与范围：已完成上游一手信源穿透与交叉核查：定位 Daphne Koller 与 Max Salick 于 2026-11-05 发表的 Substack 一手原文《Getting Data to Grow in a Dish》，并核对 Nature Communications POSH 论文（DOI: 10.1038/s41467-025-66778-6）、insitro 官网多份新闻稿（BMS 里程碑、CTRO-1013 ADA 数据、CMO Hideo Makimura 任命及 AstraZeneca 合作）与 Nature Reviews Drug Discovery（2026-08-07）十年综述，纠偏 CTRO-1013 入临床时间口径并补齐 insitro 与 Daphne Koller 实体档案。

来源缺口：

- `not_disclosed`：A549 细胞系达 71% 条码效率后剩余约 29% 未读出条码细胞的损耗归因（随机损耗 vs 特定病理或脆弱细胞态的系统性采样偏差），以及复杂原代/iPSC 分化细胞下的最新条码效率均值与方差未在原文披露。 [线索](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish)
- `not_disclosed`：iALDE 主动学习 0.79 / 0.72 / 0.58 精度数值仅出自 Substack 静态配图标签，未公开对应细胞系测试集规模与混淆矩阵；约 \$26 亿估值系 2021 年历史融资市场报道口径，2026 年最新内部估值未披露。 [线索](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish)
- `unavailable`：Nature Reviews Drug Discovery（2026-08-07，DOI: 10.1038/s41573-026-01496-2）正文受期刊付费墙限制，本次仅抓回开放摘要与图注。 [线索](https://www.nature.com/articles/s41573-026-01496-2)

[返回赛道总览](../赛道总览.md#digest-413502782e9432d2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
