---
title: "不做药的腾讯做出了比司美格鲁肽更强的多肽，为什么值得每一个AIDD从业者反思？"
type: blog_digest
sector: "AI医药"
source: "Nature · Tencent AI for Life Sciences Lab (ORIDTP)"
published_at: "2026-11-30"
raw_sha256: "9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672"
material_version: "digest-material-9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672@1"
origin_url: "https://doi.org/10.1038/s41586-026-11338-1"
trigger_source: "AIDeepDive"
trigger_url: "https://mp.weixin.qq.com/s/44gyhIcArViULkv_t50cQg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "从头蛋白与分子设计"
topic_confidence: 0.9653
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "journal"
---

<a id="digest-9f3e67736fada06a"></a>
# 不做药的腾讯做出了比司美格鲁肽更强的多肽，为什么值得每一个AIDD从业者反思？

2026-11-30 · Nature · Tencent AI for Life Sciences Lab (ORIDTP) · 有来源缺口

[本地原件归档](../../../raw/9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672) · 固定材料版本 `digest-material-9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672@1` · [一手原站](https://doi.org/10.1038/s41586-026-11338-1) · [触发线索（AIDeepDive）](https://mp.weixin.qq.com/s/44gyhIcArViULkv_t50cQg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==ORIDTP（双靶点多肽从头设计平台）是什么（核心定义）==：由腾讯 AI for Life Sciences Lab 联合高校及医院合作团队开发的双靶点治疗性多肽从头设计（De Novo）AI 平台（DOI: `10.1038/s41586-026-11338-1`），将单靶点扩散生成知识迁移（`PepDif`）、AlphaZero 式双靶点自博弈强化学习优化（`PepDRL` + 蒙特卡洛树搜索 `MCTS`）与结合亲和力图神经网络打分（`PepDAF`）耦合进少样本湿实验主动学习闭环，解决双靶点多肽研发中两靶点亲和力此消彼长、成药筛选命中率偏低及公开三维复合物数据稀缺的工程难题。
- 背景与归属：核心一手成果于 2026 年 11 月 25 日在线发表于 Nature（论文题目：De novo design of high-potency dual-target therapeutic peptides with ORIDTP，PMID: 43086428），由腾讯 AI for Life Sciences Lab（深圳）作为第一完成单位主导，共同第一作者包括 Tianxu Lv（腾讯）、Bing He（腾讯，联系邮箱 hebinghb@gmail.com）与 Lei Guan（深圳理工大学），资深作者为 Jianhua Yao（腾讯），合作机构涵盖成都中医药大学药学院、深圳理工大学药学院、湘雅医院及广州医科大学等；配套代码以 MIT 协议开源于 GitHub 仓库 `TencentAI4S/ori`（`projects/oridtp` 目录），预训练模型权重与受体预处理数据归档于 Zenodo（`10.5281/zenodo.15597537`）。腾讯定位为互联网与计算科研主体，目前未披露自建商业化药厂或独立推进临床管线的规划，工作聚焦算法平台验证与早期临床前先导分子发现。
- 核心实证与边界：
  - 一手已核实量化实证（PubMed PMID 43086428 与 `TencentAI4S/ori` 代码仓）：在代谢疾病靶点 GLP-1R 与 GCGR（胰高血糖素受体）上，ORIDTP 经多轮主动学习筛选出 6 条在两个受体上生物活性（Bioactivity）均超越对应天然最强配体的双激动剂；先导分子 `GA-Dual.R5.S3` 在饮食诱导肥胖（DIO）小鼠模型中实现显著减重与血糖改善，并在 2 型糖尿病 `db/db` 小鼠中展现明确抗糖尿病效果，且未在啮齿类行为学测试中诱发恶心或厌恶反应。在跨适应症肿瘤免疫零样本（Zero-shot）迁移测试中，针对结构与信号通路截然不同的免疫检查点 PD-1 与 CTLA-4，单轮设计的 15 条候选肽中有 8 条同时阻断双靶点相互作用（单轮命中率 53%），其中 3 条在人源化免疫检查点敲入荷瘤小鼠中产生体内抗肿瘤药效，先导分子 `IC-Dual.P3` 相对对照组使肿瘤体积缩小 94.2%。代码仓标明推理与微调流程支持单机环境（10 核 CPU、40GB 内存、NVIDIA Tesla P40/V100/A100 GPU）。
  - 待原文复核与临床前外推边界：Nature 正文付费墙内的方法学与补充材料细节（如公开披露口径提及的 `GA-Dual.R5.S3` 1.5 nmol/kg 剂量对比司美格鲁肽及玛仕度肽 15 nmol/kg 的十分之一即 10% 剂量头对头设置、无骨骼肌流失指标、12 层 BERT-base 级 128 维 `PepDif`、8 张 NVIDIA V100 32G GPU 全量训推、4–5 小时生成 5,000 条序列与 2–3 小时理化评估、1,532 对 PDBbind 原始训练数据、17,268 对起步经 Swiss-Prot 与 UniRef30 自蒸馏扩增至 48.3 万对、TPBinder 1:5 负样本集及排除 NEP-24.11 酶切位点等参数）因 Nature 原文受订阅墙限制尚未拉取完整 PDF 逐字校对；同时，与经过脂肪酸酰化长效修饰的司美格鲁肽不同，`GA-Dual.R5.S3` 尚未完成长效化学修饰，人体半衰期预计显著较短，上述小鼠 DIO、`db/db` 及人源化荷瘤数据严格限定为临床前动物概念验证，GLP 毒理、人体 PK/PD 曲线及 IND 申报时间表均未公开。

> 口径与利益披露：本导读以 PubMed 摘要与作者元数据（PMID 43086428）、Crossref DOI 记录（`10.1038/s41586-026-11338-1`）及腾讯开源仓库 `TencentAI4S/ori/projects/oridtp` 为直接一手核验锚点；Nature 付费墙正文内的部分实验剂量、样本量与算力配置参数标注为待完整原文复核；腾讯 AI for Life Sciences Lab 作为研究发布方具有展示其平台有效性的立场倾向。

<!-- primary-visual-gallery:begin -->
![原站图表 · image](assets/auto_web_9f3e6773_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 解耦三模块架构：`PepDif` + `PepDRL` + `PepDAF`

- ==序列生成克制化（PepDif 条件潜在扩散模型）==：针对冷冻电镜等高分辨蛋白—多肽三维复合物数据稀缺的约束，ORIDTP 在生成端舍弃复杂全原子 3D 结构扩散路线，采用类似 BERT-base 的 12 层 Transformer（嵌入维度 128）构建潜在扩散模型 `PepDif`，生成 1D 多肽序列并兼容靶点 1D 序列与 3D 坐标条件输入。仓库代码提供通用模型（Generic）与 GLP-1R/GCGR 增强模型两种预设入口；据公开披露的方法参数（待 Nature 正文核验），团队由 17,268 对干净蛋白—多肽数据起步，借助自蒸馏（Self-distillation）从 Swiss-Prot 与 UniRef30 数据库扩增出 48.3 万对训练数据以突破数据瓶颈。
- ==双靶点自博弈强化学习（PepDRL + MCTS）==：单靶点亲和力优化常以牺牲第二靶点活性为代价。受 AlphaZero 启发，`PepDRL` 将单靶点多肽序列改造建模为蒙特卡洛树搜索（MCTS）驱动的序列突变博弈，结合单靶点知识迁移在两个受体的结合亲和力之间搜索帕累托均衡点。
- ==柔性口袋打分器与可成药性硬约束（PepDAF 与 TPBinder）==：AlphaFold 对天然具有构象柔性的短肽建模偏差较大，ORIDTP 改用几何图神经网络 `PepDAF`（仓库 `PepDAF/receptor_data` 依赖受体坐标 `coordinates.json`、界面残基 `rec_interface.json` 与 ESM-2 / ESM-Pep 表征），并与结合预测器 `TPBinder`（按 1:5 比例构造不结合负样本集）协同排序。同时，筛选管线直接嵌入领域经验（Domain Knowledge），剔除含已知 NEP-24.11 酶切位点的易降解序列以提升代谢稳定性。

#### 2. 少样本主动学习与“低算力 + 湿实验闭环”的工程壁垒

- ==聚焦头部 Top 15 的主动学习策略==：单次多肽体外至小鼠体内药效与行为学验证成本常达千万元至上亿元人民币。ORIDTP 放弃对生成库（5,000 条候选肽）追求 80% 全量排序准确率，转而执行少样本主动学习：每轮仅挑选 `PepDAF` 评分居前的 Top 15 候选分子送入细胞生物活性（Bioactivity）检测，再将真实细胞活性数据回传更新模型权重；经过 5 轮迭代，最终锁定 6 条双靶点活性均超越天然最强配体的双激动剂（PubMed 摘要已核实）。
- ==8 张 V100 与 Scaling Law 阶段判断==：全套模型仅使用 8 张 NVIDIA V100（32G）完成训推，核心亲和力预测模型 `PepDAF` 基于 PDBbind 仅 1,532 对高质量蛋白—多肽数据训练；针对给定靶点生成 5,000 条候选肽耗时 4 到 5 小时，聚类初筛 500 条并执行 `PepDRL` 强化学习优化约 1 天，理化性质评估耗时 2 到 3 小时（对应代码仓库 `oridtp/README.md` 标明单机 10 核 CPU、40GB RAM 及单张 Tesla P40/V100/A100 即可运行演示）。
- ==算法拉平后的产业分水岭==：随着通用代码大模型普及与开源 Benchmark 刷分门槛降低，仅在公开集复现接近 David Baker 等顶尖实验室的干实验打分指标已难形成护城河（单看单个模型算法创新在满分 10 分中约占 6 分，其余壁垒集中在多模块工程耦合与干湿交互 Know-how）。由于生物医药公开有效数据总量远低于互联网文本，Scaling Law 在当前阶段仍远未达到临界点，一线有效路径仍是轻量专家小模型（未采用千亿参数大模型路线）；未来高价值增量资产集中于实验过程数据（蛋白表达量、合成难易度）与高信息密度的“不结合”负样本库。结合一线研发实践评估（以 0% 为无用、100% 为万能），当下 AI 对生命科学研发的真实赋能度为 30% 至 40%（约 35%），且按分子模态分化：抗体依托疫情期海量数据与溶液体外快检而推进最快；多肽受限于公开数据稀缺且必须进入细胞层面验证 Bioactivity，门槛显著高于抗体；小分子则进入早期热潮后的临床兑现期。

### 二、交叉核查与披露边界

- ✅ ==论文主体、双适应症疗效与代码权重开源已获一手核实==：经 PubMed（PMID 43086428）与 Crossref（DOI `10.1038/s41586-026-11338-1`）交叉核查，确认论文于 2026 年 11 月 25 日刊发于 Nature，验证 6 条 GLP-1R/GCGR 双激动剂超越最强天然配体、`GA-Dual.R5.S3` 在 DIO 与 `db/db` 小鼠减重降糖且无恶心厌恶反应、PD-1/CTLA-4 零样本 15 条中 8 条双阻断（53%）及 `IC-Dual.P3` 抑瘤率 94.2% 等核心结论；GitHub 仓库 `TencentAI4S/ori/tree/master/projects/oridtp` 与 Zenodo 记录 `10.5281/zenodo.15597537` 均可直接访问，确认 `PepDif`/`PepDRL`/`PepDAF` 三模块及 `ESM-2`/`ESM-Pep` 权重开放。
- ⚠️ ==Nature 正文方法细节受订阅墙阻断，长效修饰与临床转化仍待跨越==：Nature 网页正文及补充材料需机构订阅权限，部分方法参数（如 1.5 nmol/kg 与 15 nmol/kg 10% 剂量对照、无骨骼肌流失、8×V100 训推耗时、PDBbind 1,532 对、48.3 万自蒸馏样本及 TPBinder 1:5 负样本）仍需取得完整正文 PDF 逐项校对；此外 `GA-Dual.R5.S3` 缺少脂肪酸酰化长效修饰，体内半衰期约束决定其小鼠药效尚处于早期临床前阶段，后续仍须通过化学修饰、大动物 PK/PD 毒理与人体临床试验验证。

### 横向对比

| 机构 / 平台 | 技术路线与核心数据底座 | 代表验证与量化结果 | 核心工程边界与商业化卡点 |
| :--- | :--- | :--- | :--- |
| 腾讯 AI for Life Sciences Lab (`ORIDTP`) | 1D 序列潜在扩散 (`PepDif`) + AlphaZero 式双靶点 RL (`PepDRL`) + 图网络打分 (`PepDAF`) + 少样本主动学习（Top 15 湿实验回传） | Nature (2026-11-25)：6 条 GLP-1R/GCGR 肽超天然配体，`GA-Dual.R5.S3` 在 DIO/`db/db` 小鼠有效且无恶心；PD-1/CTLA-4 零样本 8/15 (53%) 命中，`IC-Dual.P3` 抑瘤 94.2% | 未做长效脂肪酸酰化修饰，人体半衰期预计偏短；腾讯定位科研机构，尚无自主临床开发与商业管线授权披露 |
| UW IPD / David Baker (`RFD4-Proteina` / `RFdiffusion2`) | 单一隐空间协同生成序列、全原子 3D 结构与配体，结合测试时隐空间推理算力扩展 | `RFD4-Proteina` 零样本催化/结合成功率提升 5x–10x；前药 `Prokine` 小鼠抑瘤至 0–30 mm³ 且保体重；Lenacapavir 酶零样本 4/67 活性 | 多数前药与读码器处于 bioRxiv 预印本及临床前验证；走向体内免疫原性、半衰期与 CMC 放大仍待临床检验 |
| 杭州肽为生物 (`Peptway` · `CycloBot`/`CycloPepper`) | 聚焦环肽/订书肽/PMO 合成闭环：DAN/PMDA 固载连接子 + SuFEx 100 mM 浓缩 + 70 通道流合成 + 306 条标准化数据集训练的 `CycloPepper` | 环肽自动化合成缩至 20–27 分钟（收率最高 93%、粗纯 >95%）；`CycloPepper` 前瞻性预测一致率 86%；2026-11 完成数千万元天使轮 | 解决“造得出”的合成瓶颈，仍受制于靶点生物学成药性；70 通道商业设备定价、量产交付及客户名单尚未公开 |
| 晶泰科技 (`XtalPi`, 2228.HK) / 英硅智能 (`Insilico`, 3696.HK) | 晶泰：量子物理 + AI + 200+ 台自动化工作站 R&DaaS；英硅：`PandaOmics` + `Chemistry42` 自研与对外授权管线 | 晶泰 FY2025 营收 RMB 802.6M 首次全年盈利 RMB 134.6M；英硅 H1 2026 营收 \$106.3M 首次半年度盈利 \$35.5M | 重资产 CRO 交付依赖外包景气度（晶泰），或高度绑定管线 BD 首付款与临床推进节奏（英硅） |

### 核心观点

- ==观点==：本工作台推断，ORIDTP 用 8 张 NVIDIA V100（32G）与 1,532 对 PDBbind 核心亲和力数据跑出 GLP-1R/GCGR 与 PD-1/CTLA-4 双适应症临床前先导分子，直接证明在当前生物医药 Scaling Law 尚未跨越临界点（AI 真实研发赋能处于 30%–40% 区间）的阶段，多肽赛道的胜负手是“轻量专家小模型（12 层 BERT-base 级 `PepDif` + `PepDRL` + `PepDAF`）+ 领域成药硬约束（规避 NEP-24.11 酶切位点、TPBinder 1:5 负样本）+ Top 15 少样本湿实验主动学习闭环”；随着开源代码（`TencentAI4S/ori`）与干实验 Benchmark 分数加速商品化，AIDD 平台真正的估值护城河已全面转向能持续沉淀表达量、合成难易度与负样本的专有湿实验闭环数据库，以及将非长效动物先导肽推进至化学修饰、PK/PD 与人体 II/III 期临床验证的转化能力。

---

## 原文摘录与一手信源存证

> 2026年11月25日，腾讯 AI for Life Sciences Lab 联合深圳理工大学、成都中医药大学、湘雅医院、广州医科大学等机构，在 Nature 上发表了一篇关于双靶点多肽从头设计平台 ORIDTP 的研究论文。
> — 原文摘录，文字段落 1；证据 `digest-material-9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672-excerpt-1@1`

> 一家并不打算自己做药厂的互联网公司，用 AI 从头设计出了一条针对 GLP-1R/GCGR 双靶点的候选多肽（GA-Dual.R5.S3）。
> — 原文摘录，文字段落 2；证据 `digest-material-9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672-excerpt-2@1`

一手材料：

- De novo design of high-potency dual-target therapeutic peptides with ORIDTP (Nature, 2026-11-25) · Nature · Tencent AI for Life Sciences Lab · [原站](https://doi.org/10.1038/s41586-026-11338-1) · [主体档案：腾讯](../entities/companies/%E8%85%BE%E8%AE%AF.md) / [主体档案：Tencent AI for Life Sciences Lab](../entities/labs/Tencent%20AI%20for%20Life%20Sciences%20Lab.md) · [本地原件](../../../raw/26f33bd0a3e0473597db2eeb6f131b5bc80ec32390c740c7c5f89f84ffe314de)
  材料版本 `digest-material-26f33bd0a3e0473597db2eeb6f131b5bc80ec32390c740c7c5f89f84ffe314de@3`；获取方式 `http_full_text`。
  > Peptides capable of modulating two therapeutic targets offer opportunities for treating complex diseases1,2. — 原文提取
  > : ORIDTP is an AI platform for the design of high-potency dual-target peptides. — 原文提取
- PubMed Record PMID 43086428: De novo design of high-potency dual-target therapeutic peptides with ORIDTP · PubMed / NLM (Tencent AI for Life Sciences Lab) · [原站](https://pubmed.ncbi.nlm.nih.gov/43086428/) · [主体档案：Tencent AI for Life Sciences Lab](../entities/labs/Tencent%20AI%20for%20Life%20Sciences%20Lab.md) · [本地原件](../../../raw/980b5d7a7ca307004373499815a10bab8e238cf8ae2006935d41e3edfa5b26c2)
  材料版本 `digest-material-980b5d7a7ca307004373499815a10bab8e238cf8ae2006935d41e3edfa5b26c2@1`；获取方式 `http_full_text`。
  > \<?xml version="1.0" ?\> \<!DOCTYPE PubmedArticleSet PUBLIC "-//NLM//DTD PubMedArticle, 1st January 2025//EN" "https://dtd.nlm.nih.gov/ncbi/pubmed/out/pubmed\_250101.dtd"\> \<PubmedArticleSet\> \<PubmedArticle\>\<MedlineCitation — 原文提取
  > PubStatus="entrez"\>\<Year\>2026\</Year\>\<Month\>11\</Month\>\<Day\>25\</Day\>\<Hour\>23\</Hour\>\<Minute\>25\</Minute\>\</PubMedPubDate\>\</History\>\<PublicationStatus\>aheadofprint\</PublicationStatus\>\<ArticleIdList\>\<ArticleId — 原文提取
- TencentAI4S/ori · projects/oridtp (ORIDTP Official Code & Zenodo Model Weights 10.5281/zenodo.15597537) · Tencent AI for Life Sciences Lab (GitHub) · [原站](https://github.com/TencentAI4S/ori/tree/master/projects/oridtp) · [主体档案：Tencent AI for Life Sciences Lab](../entities/labs/Tencent%20AI%20for%20Life%20Sciences%20Lab.md) · [本地原件](../../../raw/0d8c9ce8fd0a67dd020d951bb1b3a37012e5812ba75fb0e60105d65aa7fb4c32)
  材料版本 `digest-material-0d8c9ce8fd0a67dd020d951bb1b3a37012e5812ba75fb0e60105d65aa7fb4c32@3`；获取方式 `http_full_text`。
  > ORIDTP is a toolkit for de novo dual-target peptide generation, mutation optimization, and protein-peptide affinity prediction. This project includes multiple modules for different tasks. — 原文提取
  > After setting up the environment and downloading the necessary files, you can run the automation script to start an example task easily. — 原文提取

归属与范围：已通过 Crossref DOI (10.1038/s41586-026-11338-1)、PubMed (PMID 43086428) 及 GitHub 开源仓库 (TencentAI4S/ori/projects/oridtp) 与 Zenodo (10.5281/zenodo.15597537) 核实论文题目、刊发日期 (2026-11-25)、主要作者与机构、双靶点临床前药效及代码架构；Nature 付费墙正文细节及未公开临床规划已分别登记 unavailable 与 not\_disclosed 缺口；二手微信公众号退居 trigger\_source。

来源缺口：

- `unavailable`：Nature 论文正文全文及 Supplementary Methods（https://www.nature.com/articles/s41586-026-11338-1）位于机构订阅付费墙后，尚未直接拉取完整 PDF 核对动物实验样本量 n、统计显著性 p 值、1.5 nmol/kg 与 15 nmol/kg 对照曲线、8×V100 算力耗时、1,532 对 PDBbind 与 48.3 万自蒸馏细节。
- `not_disclosed`：GA-Dual.R5.S3 与 IC-Dual.P3 的长效化学修饰方案（如脂肪酸酰化）、大动物（食蟹猴）与人体 PK/PD 预测数据、GLP 毒理、IND 申报时间表及腾讯 AI for Life Sciences Lab 对外管线授权/商业化条款均未公开披露。

[返回赛道总览](../赛道总览.md#digest-9f3e67736fada06a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
