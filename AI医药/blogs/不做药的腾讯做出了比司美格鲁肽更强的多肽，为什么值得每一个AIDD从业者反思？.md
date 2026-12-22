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
- 观点：==腾讯 ORIDTP 仅用 8 张 V100 与 1,532 对亲和力数据跑出代谢与肿瘤免疫双靶点临床前先导肽==，说明轻量专家模型、领域硬约束与少样本湿实验闭环效率高于盲目堆大参数。
- 定义：ORIDTP（Nature 2026-11-25，DOI: 10.1038/s41586-026-11338-1，PMID: 43086428）是腾讯 AI for Life Sciences Lab 联合多所高校与医院发布的双靶点治疗性多肽从头设计平台，代码以 MIT 协议开源。
- 背景与归属：腾讯作为计算科研主体主导平台验证，共同第一作者为 Tianxu Lv、Bing He、Lei Guan，资深作者为 Jianhua Yao，合作方涵盖成都中医药大学、深圳理工大学、湘雅医院与广州医科大学，未披露自建药厂计划。

<!-- primary-visual-gallery:begin -->
![原站图表 · image](assets/auto_web_9f3e6773_fig1.webp)
<!-- primary-visual-gallery:end -->

## 靶点路径与标准疗法（SoC）基线
双靶点多肽（可同时结合并调节两个疾病相关蛋白受体的短链氨基酸分子）面向两条高价值临床路径：其一为代谢与肥胖轴的 GLP-1R（胰高血糖素样肽-1 受体）与 GCGR（胰高血糖素受体），现行标准疗法（SoC）以司美格鲁肽等肠促胰素激动剂为主，常面临胃肠道恶心厌恶副作用与双靶点活性失衡难题；其二为肿瘤免疫轴的 PD-1（程序性死亡受体-1）与 CTLA-4（细胞毒性 T 淋巴细胞相关抗原-4）双免疫检查点，现行临床高度依赖大分子抗体联合给药，短肽双阻断设计长期受制于结合口袋几何电荷冲突与体内快速酶解。

传统双靶点多肽研发同时卡在三重工程瓶颈：药理权衡冲突（针对单受体优化亲和力常削弱另一受体活性）、数据与算力剪刀差（公开高质量三维蛋白-多肽复合物结构稀缺，全原子 3D 扩散耗算力巨大）以及湿实验高成本（单轮候选肽合成、纯化与细胞活性验证开销常达千万元至上亿元，容错极窄）。从 AIDD（AI 辅助药物发现）行业基线看，纯模型算法创新在满分 10 分的产业评估中约占 6 分，一线评估 AI 对生命科学的真实赋能幅度约 30%–40%，且模态间明显分化：抗体依托海量数据与溶液级快检推进最快，小分子已步入临床兑现验证期，多肽受制于细胞生物活性门槛更高，纯靠模型离线排序难以跨越成药鸿沟。表达量、合成难易度以及「不结合」负样本构成的湿实验闭环，正在取代单一模型参数规模成为真正的竞争壁垒。论文《De novo design of high-potency dual-target therapeutic peptides with ORIDTP》的 Fig. 1 呈现了这一破局思路：绕开重算力全原子路线，把单靶点知识迁移、双靶点强化学习与少样本湿实验反馈编织为轻量闭环。

## 三模块架构与数据底座
ORIDTP 将多肽从头设计解耦为三个分工明确的轻量模块，并建立在多源公开蛋白-多肽数据库与蛋白语言模型迁移底座之上。

`PepDif` 条件潜在扩散模块（基于 12 层 BERT-base 级、128 维 Transformer 的 1D 多肽序列生成模型）：同时兼容靶点 1D 序列与 3D 坐标条件输入，开源仓库提供通用版本与 GLP-1R/GCGR 增强入口。其原始蛋白-多肽复合物数据汇集自 Propedia、PepPro、PeptiDB、PixelDB、PPDBench 与 PepBDB 六大数据库，从 17,268 对干净样本起步，再借助 Swiss-Prot 与 UniRef30 进行自蒸馏扩增至 48.3 万对（自蒸馏具体规模待正文复核）。

`PepDRL` 双靶点自博弈强化学习模块：借鉴 AlphaZero 思路，将单靶点多肽序列改造建模为 MCTS（蒙特卡洛树搜索，通过反复模拟试错评估最优路径的决策算法）驱动的氨基酸突变博弈，在两个目标受体的结合亲和力之间持续搜索帕累托均衡（在不削弱任一目标的前提下无法再单方面提升另一目标的折中最优状态）。

`PepDAF` 柔性打分与成药硬约束模块：针对 AlphaFold 对短肽高度柔性构象建模存在系统偏差的问题，改用几何图网络进行亲和力评估，底层仅基于 PDBbind 的 1,532 对结合亲和力数据训练，推理时读取受体 `coordinates.json`、`rec_interface.json` 结构特征以及蛋白语言模型 `ESM-2` 向 `ESM-Pep` 迁移后的序列微调表征（迁移数据源自 PeptideAtlas、DBAASP、APD 与 SATPDB）。打分阶段同时引入 `TPBinder`（采用 1:5 正负样本比例构建）协同排序，并在过滤层直接剔除含 NEP-24.11（中性内肽酶，人体内常负责快速切碎循环多肽的蛋白酶）酶切位点的易降解序列。

在工程迭代策略上，ORIDTP 放弃对 5,000 条生成库追求全量 80% 排序精度的离线执念，转而采用主动学习（模型每轮只挑选最有把握的少量候选送去实验，再拿实测结果反哺下一轮训练）策略：每轮仅抽取 `PepDAF` 排名前 15 的候选肽送入细胞生物活性（Bioactivity）湿实验测试，将真实活性数据回传更新模型权重，从而以极小实验通量撬动快速收敛。

- 双受体口袋冲突与单轮湿实验千万元级成本约束 → 1D 轻量扩散 `PepDif` + 双靶点 MCTS 自博弈 `PepDRL` + 每轮 Top 15 主动学习闭环 → ==GLP-1R/GCGR 经 5 轮筛出 6 条超天然最强配体的双激动剂==

## 双适应症实测与 AIDD 横向对比
经 PubMed 摘要与论文 Fig. 2 至 Fig. 5 结构核实的双适应症临床前表现覆盖了代谢与肿瘤免疫两条完全不同的疾病轴。在代谢靶点 GLP-1R/GCGR 上，平台历经 5 轮主动学习即筛出 6 条双受体细胞生物活性均超越天然最强配体的双激动剂；Fig. 2 显示先导分子 `GA-Dual.R5.S3`（ORIDTP 产出的代谢双靶点先导激动肽，属 `GA-Dual` 系列）在饮食诱导肥胖（DIO）小鼠中实现显著减重与血糖改善；Fig. 3 进一步在 2 型糖尿病 `db/db` 小鼠中证实其明确抗糖尿病疗效，且啮齿类行为学测试未诱发恶心或厌恶反应。在跨适应症肿瘤免疫零样本迁移（不针对新靶点重新做多轮训练，直接跨领域生成有效分子）任务中，针对 PD-1/CTLA-4 双免疫检查点，单轮仅设计 15 条候选肽便有 8 条实现双靶点阻断（命中率 53%，对应 Fig. 4 的阻断与 T 细胞响应验证），其中 3 条在人源化免疫检查点敲入荷瘤小鼠体内起效（Fig. 5），先导分子 `IC-Dual.P3` 使肿瘤体积较对照组缩小 94.2%。

- 跨适应症迁移至结构与机制迥异的 PD-1/CTLA-4 双检查点 → 零样本单轮仅设计 15 条候选肽并经体外阻断与敲入鼠验证 → ==8/15 命中双阻断（53%），先导肽 `IC-Dual.P3` 抑瘤率达 94.2%==

| 机构/平台 | 技术路线与底座 | 代表验证与量化结果 | 转化卡点与边界 |
| --- | --- | --- | --- |
| 腾讯 `ORIDTP` | 1D 扩散 + 双靶点 RL + 图网络 + Top 15 主动学习 | 6 条 GLP-1R/GCGR 超天然配体；PD-1/CTLA-4 零样本 8/15 命中、抑瘤 94.2% | 缺长效脂肪酸酰化修饰，半衰期预计偏短；无临床管线披露 |
| UW IPD（`RFD4-Proteina`） | 单一隐空间协同生成序列、全原子结构与配体 | 零样本成功率提 5×–10×；`Prokine` 抑瘤至 0–30 mm³；Lenacapavir 酶 4/67 活性 | 多数处预印本与临床前，免疫原性与 CMC 放大待验 |
| 肽为生物（`Peptway`） | DAN/PMDA + SuFEx 70 通道流合成（`CycloBot`/`CycloPepper`） | 环肽合成缩至 20–27 分钟（收率至 93%、粗纯 >95%），2026-11 获数千万元天使轮 | 解决合成瓶颈，仍受制于靶点成药性与设备商业化 |
| 晶泰 / 英硅智能 | 200+ 台工作站 R&DaaS / `PandaOmics` + `Chemistry42` 管线 | 晶泰（2228.HK）FY25 营收 RMB 802.6M 盈利 134.6M；英硅（3696.HK）H1 26 营收 \$106.3M 盈利 \$35.5M | 分别依赖 CRO 景气度或管线 BD 与临床兑现节奏 |

## 转化边界与可复现条件
ORIDTP 的另一大特征是极低的算力复现门槛。全套生成与优化流程在 8 张 V100（32G）即可跑通，其中生成 5,000 条序列约需 4–5 小时，聚类初筛 500 条并完成 RL 优化约需 1 天，理化与成药性评估耗时 2–3 小时。根据 GitHub 仓库 `TencentAI4S/ori`（`projects/oridtp` 路径）与公开科研数据托管平台 Zenodo（`10.5281/zenodo.15597537`）的说明，外部团队使用单机 10 核 CPU、40GB 内存配单张 P40、V100 或 A100 即可运行官方演示流程，处理后数据集与预训练模型权重均已随仓释放。

然而从算法验证迈向真实新药立项，仍需跨越明确的工程边界。以 `GA-Dual.R5.S3` 为例，当前分子结构尚未引入长效脂肪酸酰化修饰（在多肽链上嫁接脂肪酸侧链以延缓体内清除、拉长给药间隔的常见成药工艺），天然短肽在体内的循环半衰期通常偏短；同时临床前小鼠模型与人体代谢及免疫微环境存在显著种属差异，后续的 GLP 毒理（药物非临床研究质量管理规范下的安全性评价）、人体 PK/PD（药代动力学与药效学）以及 IND（临床试验申请）均尚未披露推进时间表。

## 交叉核查与口径边界
本工作台核查确认：PubMed 摘要（PMID: 43086428）、Nature DOI（10.1038/s41586-026-11338-1）、GitHub 代码仓库 `TencentAI4S/ori`（`projects/oridtp`）与 Zenodo 权重包（`10.5281/zenodo.15597537`）均真实可访问，摘要与 Fig. 1–5 题注及六大数据源口径一致；受限于 Nature 付费墙，正文完整 PDF 未全量拉取，关于 10% 剂量头对头对比司美格鲁肽、无骨骼肌流失、8×V100 分步耗时与自蒸馏 48.3 万对样本数等细节仍待原文全文复核。本工作台推断：`GA-Dual.R5.S3` 与 `IC-Dual.P3` 目前处于啮齿类临床前概念验证阶段，由于腾讯定位偏重开源算法平台且未披露自建药厂或 IND 管线，其短期商业转化更可能通过与外部药企合作授权实现，独立推进临床的概率偏低。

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
