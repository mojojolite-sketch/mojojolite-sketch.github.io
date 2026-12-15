---
title: "腾讯 ORIDTP 登 Nature：轻量扩散、双靶点自博弈 RL 与少样本湿实验闭环的多肽从头设计"
type: blog_digest
sector: "AI医药"
source: "Nature · Tencent AI for Life Sciences Lab (ORIDTP)"
published_at: "2026-11-30"
raw_sha256: "9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672"
material_version: "digest-material-9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672@1"
origin_url: "https://doi.org/10.1038/s41586-026-11338-1"
trigger_source: "AIDeepDive"
trigger_url: "https://mp.weixin.qq.com/s/44gyhIcArViULkv_t50cQg"
trigger_title: "不做药的腾讯做出了比司美格鲁肽更强的多肽，为什么值得每一个AIDD从业者反思？"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "从头蛋白与分子设计"
topic_confidence: 0.9653
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "journal"
---

<a id="digest-9f3e67736fada06a"></a>
# 腾讯 ORIDTP 登 Nature：轻量扩散、双靶点自博弈 RL 与少样本湿实验闭环的多肽从头设计

2026-11-30 · Nature · Tencent AI for Life Sciences Lab (ORIDTP) · 有来源缺口

[本地原件归档](../../../raw/9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672) · 固定材料版本 `digest-material-9f3e67736fada06abc548fa0091ebaa1c2551442d1288e80e1510a906f237672@1` · [一手原站](https://doi.org/10.1038/s41586-026-11338-1) · [触发线索（AIDeepDive）](https://mp.weixin.qq.com/s/44gyhIcArViULkv_t50cQg)

## 观点

- 观点：腾讯 ORIDTP 仅用 8 张 V100 与 1,532 对亲和力数据跑出代谢与肿瘤免疫双靶点临床前先导肽，证明当前 AIDD 阶段轻量专家模型、领域硬约束与少样本湿实验闭环胜过盲目堆叠大参数。
- 定义：ORIDTP（Nature 2026-11-25，DOI: 10.1038/s41586-026-11338-1，PMID: 43086428）是由腾讯 AI for Life Sciences Lab 联合高校医院发布的双靶点治疗性多肽从头设计平台，已以 MIT 协议开源。
- 背景与归属：腾讯作为计算科研主体主导平台验证（共同第一作者 Tianxu Lv、Bing He、Lei Guan，资深作者 Jianhua Yao，合作方涵盖成都中医药大学、深圳理工大学、湘雅医院与广州医科大学），未披露自建药厂计划；关键结论经 PubMed 与开源仓库核验。

<!-- primary-visual-gallery:begin -->
![原站图表 · image](assets/auto_web_9f3e6773_fig1.webp)
<!-- primary-visual-gallery:end -->

## 三模块解耦架构与少样本湿实验闭环

双靶点多肽研发长期受困于两靶点亲和力此消彼长、公开三维复合物数据稀缺及单轮湿实验成本高昂（常达千万元至上亿元）。论文（De novo design of high-potency dual-target therapeutic peptides with ORIDTP）避开全原子 3D 扩散重算力路线，解耦为三个轻量模块并嵌入主动学习闭环：

- `PepDif` 条件潜在扩散：采用 12 层 BERT-base 级（128 维）Transformer 生成 1D 多肽序列，兼容靶点 1D 序列与 3D 坐标条件，仓库提供通用与 GLP-1R/GCGR 增强入口；从 17,268 对干净数据起步，经 Swiss-Prot 与 UniRef30 自蒸馏扩增至 48.3 万对（待正文复核）。
- `PepDRL` 双靶点自博弈 RL：借鉴 AlphaZero，将单靶点多肽序列改造建模为 MCTS 驱动的突变博弈，在两个受体结合亲和力间搜索帕累托均衡。
- `PepDAF` 柔性打分与成药约束：针对 AlphaFold 对短肽构象柔性建模偏差，改用几何图网络（基于 PDBbind 1,532 对数据训练，读取受体 `coordinates.json`、`rec_interface.json` 与 ESM-2/ESM-Pep 表征）与 `TPBinder`（1:5 负样本集）协同排序，并直接剔除含 NEP-24.11 酶切位点的易降解序列。

工程闭环上，ORIDTP 不追求 5,000 条生成库的全量 80% 排序精度，而是每轮仅将 `PepDAF` 排名前 15 的候选肽送入细胞生物活性（Bioactivity）实测并回传更新权重。全套流程在 8 张 V100（32G）即可运行（生成 5,000 条约 4–5 小时、聚类初筛 500 条并 RL 优化约 1 天、理化评估 2–3 小时），GitHub 仓库 `TencentAI4S/ori`（`projects/oridtp`）与 Zenodo（`10.5281/zenodo.15597537`）标明单机 10 核 CPU、40GB 内存配单张 P40/V100/A100 即可运行演示。随着开源 Benchmark 刷分门槛降低，单看模型算法创新在满分 10 分中约占 6 分；一线评估 AI 对生命科学真实赋能约 30%–40% 且按分子模态分化：抗体依托疫情数据与溶液快检推进最快，多肽受制于细胞活性验证门槛显著更高，小分子则进入临床兑现期；表达量、合成难易度与「不结合」负样本构成的湿实验闭环正取代纯模型创新成为壁垒。

## 双适应症临床前实测与 AIDD 路线对照

经 PubMed 摘要一手核实的双适应症结果如下：在代谢靶点 GLP-1R/GCGR 上，经 5 轮主动学习筛出 6 条双受体生物活性均超越天然最强配体的双激动剂；先导分子 `GA-Dual.R5.S3` 在饮食诱导肥胖（DIO）小鼠实现显著减重降糖，在 2 型糖尿病 `db/db` 小鼠展露明确抗糖尿病疗效，且啮齿类行为学测试未诱发恶心或厌恶反应。在跨适应症肿瘤免疫零样本迁移中，针对 PD-1/CTLA-4 单轮设计 15 条候选肽即有 8 条实现双靶点阻断（命中率 53%），3 条在人源化荷瘤小鼠起效，先导分子 `IC-Dual.P3` 使肿瘤体积较对照缩小 94.2%。

| 机构/平台 | 技术路线与底座 | 代表验证与量化结果 | 转化卡点与边界 |
| --- | --- | --- | --- |
| 腾讯 `ORIDTP` | 1D 扩散 + 双靶点 RL + 图网络 + Top 15 主动学习 | 6 条 GLP-1R/GCGR 超天然配体；PD-1/CTLA-4 零样本 8/15 命中、抑瘤 94.2% | 缺长效脂肪酸酰化修饰，半衰期预计偏短；无临床管线披露 |
| UW IPD（`RFD4-Proteina`） | 单一隐空间协同生成序列、全原子结构与配体 | 零样本成功率提 5×–10×；`Prokine` 抑瘤至 0–30 mm³；Lenacapavir 酶 4/67 活性 | 多数处预印本与临床前，免疫原性与 CMC 放大待验 |
| 肽为生物（`Peptway`） | DAN/PMDA + SuFEx 70 通道流合成（`CycloBot`/`CycloPepper`） | 环肽合成缩至 20–27 分钟（收率至 93%、粗纯 >95%），2026-11 获数千万元天使轮 | 解决合成瓶颈，仍受制于靶点成药性与设备商业化 |
| 晶泰 / 英硅智能 | 200+ 台工作站 R&DaaS / `PandaOmics` + `Chemistry42` 管线 | 晶泰（2228.HK）FY25 营收 RMB 802.6M 盈利 134.6M；英硅（3696.HK）H1 26 营收 \$106.3M 盈利 \$35.5M | 分别依赖 CRO 景气度或管线 BD 与临床兑现节奏 |

## 交叉核查与口径边界

本工作台核查确认 PubMed 摘要、DOI 及 GitHub/Zenodo 开源权重完全可访问；边界在于 Nature 付费墙正文未拉取完整 PDF，10% 剂量头对头对比司美格鲁肽、无骨骼肌流失、8×V100 耗时及自蒸馏样本数等细节待原文复核。同时 `GA-Dual.R5.S3` 未做长效修饰，当前仅属啮齿类临床前概念验证，GLP 毒理、人体 PK/PD 与 IND 计划均未公开。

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
