---
title: "insitro CellPaint-POSH 数据工厂复盘：统计过程控制、Pyxscope 视觉栈与 2026 药企合作实证"
type: blog_digest
sector: "AI医药"
source: "insitro · Deep Phenotype (Daphne Koller) & Nature Communications"
published_at: "2026-11-26"
raw_sha256: "413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b"
material_version: "digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b@1"
origin_url: "https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish"
trigger_source: "无尽前沿 Endless Frontier"
trigger_url: "https://mp.weixin.qq.com/s/zlO9JHCnhvtYnu9cQTBbTg"
trigger_title: "「insitro造数据工厂」全基因组筛选52人周压到4人周，试剂砍到5万美元"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "自动化合成与湿实验闭环"
topic_confidence: 0.9062
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "journal"
---

<a id="digest-413502782e9432d2"></a>
# insitro CellPaint-POSH 数据工厂复盘：统计过程控制、Pyxscope 视觉栈与 2026 药企合作实证

2026-11-26 · insitro · Deep Phenotype (Daphne Koller) & Nature Communications · 有来源缺口

[本地原件归档](../../../raw/413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b) · 固定材料版本 `digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b@1` · [一手原站](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) · [触发线索（无尽前沿 Endless Frontier）](https://mp.weixin.qq.com/s/zlO9JHCnhvtYnu9cQTBbTg)

## 观点

- 观点：insitro 将活细胞变异与光机化学耦合纳入统计过程控制（SPC）与自研软件流控，把 A549 全基因组筛选从 52 人周/\$200,000 压至 4 人周/\$50,000 且条码效率破 71%，但体外产能须与人体临床成药率严格拆开，2027 年初首个肝病管线入人体才是真正试金石。
- 定义：AI 制药公司 insitro 基于单池光学混合 CRISPR 筛选（CellPaint-POSH）搭建的干湿一体高通量表型数据工厂，为 `Virtual Human™` 与 `TherML™` 供应因果扰动训练语料。
- 背景与归属：综合创始人 Daphne Koller 与 Max Salick 2026-11-05 工程复盘（Deep Phenotype）、Nature Communications 论文（2025-12-16）、四份 2026 公告及 NRDD（2026-08）摘要整理；insitro 累计融资 \$750M+–\$800M、合作收入 \$140M–\$150M，专栏与新闻稿具 BD 叙事属性。

<!-- primary-visual-gallery:begin -->
![原站图表 · Fig. 1: Overview and development of POSH platform.](assets/auto_web_41350278_fig1.webp)
![原站图表 · Fig. 2: Computational pipeline and QC of POSH platform.](assets/auto_web_41350278_fig2.webp)
<!-- primary-visual-gallery:end -->

## POSH 光学混合筛选、SPC 控噪与四维工程权衡

生物学缺乏可从第一性原理生成的因果语料，insitro 用 CellPaint-POSH 替代高成本单孔阵列筛选与 Perturb-seq，让单细胞取代培养孔成为独立样本单元（单细胞光学成本较测序低约 100×）。建库将过滤后的 Brunello/TKOv3 sgRNA 克隆入 CROPseq-like 质粒转导 `A549-Cas9`（MOI 0.1–0.3，覆盖度 >=300×），固定后先做逆转录与滚环扩增再执行 Cell Painting 染色，最后于 Nikon Ti2 Eclipse 60× 水镜完成约 13 轮 4 色 SBS 测序（单板往返超 12 次、产逾 200,000 张图）。

面对 170 微米盖玻片承受超 100 次升降温与 200 步机械臂抓放引发的爆板、溢胶甩板及相机静默丢帧，团队部署全程摄像头、电子秤体积监控、参考细胞与合成条码微珠解耦活体噪声，引入 SPC 后将 A549 条码效率均值由 34%（SD 11.2pp）提至 47%（SD 2.5pp），消除单通道荧光伪影并升级化学放大后突破 71%，全基因组筛选降至 4 FTE-weeks、10 块板、\$50,000 试剂（降 75%）。四维工程权衡定型如下：

- 空间配准（计算代硬件）：以每轮 Hoechst 核染色为锚点，用软件把 100 微米机械臂精度配准至微米级。
- 焦平面保持（硬件兜底）：每孔组合 5 套自动对焦加红外传感器，避免失焦丢失不可逆高频细节。
- 化学探针 `MitoProbe`（消串扰）：基于 PDB `3J9M` 合成 20/23 bp Cy5 标记 RNA-FISH 探针替代 MitoTracker，消除活细胞应激与 SBS 荧光残留，腾出第 6 荧光通道给抗 pS6 抗体。
- 编码容错：sgRNA 条码强制最小 Hamming 距离为 3，允许单碱基纠错，在三组筛选中分别挽回 5.9%、5.3% 与 34.8% 细胞。

## Pyxscope/CP-DINO 算法栈与 2026 药企管线节点

自研 Pyxscope 承担 >95% 影像采集（约 80 MB/s 实时流式上云拦截空孔失焦），Pyxcell 完成整孔拼接。算法侧：3 层 FCN 替代传统斑点检测，条码回收率从 66.6% 升至 78.8%；在 150 万单细胞图块上自监督训练的 `CP-DINO 1640`（ViT-small + 10 细胞 MIL）在 124 基因验证达 StringDB AU-ROC 0.83，零样本迁移至外部 PERISCOPE 检出 2,812 个显著扰动（CellProfiler 的 2.5×），并重现 MTOR、PRC2、脂肪酸合成等通路；主动学习分割 `iALDE` 将标注工时压降 >50×（开发周期 6–12 个月缩至约 1 个月）；Agentic QC 覆盖提升 >80×、与专家一致率 82%。

| 演进阶段 | A549 条码效率与回收 | 全基因组周期与试剂 | 分割与质控能力 |
| --- | --- | --- | --- |
| 稳态前手工/半自动 | 34%（SD 11.2pp） | 52 人周 / 27.5 板 / \$200,000 | Cellpose（6–12 个月标注） |
| SPC 稳态与流控加固 | 47%（SD 2.5pp） | 参考细胞/微珠剥离噪声 | Pyxscope >95% 采图 + Pyxcell 拼接 |
| 二代化学 + AI 全栈 | >71%；FCN 回收 78.8% | 4 人周 / 10 板 / \$50,000 | iALDE 降 >50×；Agentic QC 覆盖 >80× |

商业转化与管线推进在 2026 年密集落地：2026-03 BMS 基于 60 亿 iPSC 神经元 TDP-43 靶点扩选 ALS-2/3，累计支付 \$35M 里程碑；2026-06 ADA 年会公布肝脏靶向 siRNA `CTRO-1013`（瞄准 IRS1）在 DIO 小鼠降肝甘油三酯 45%、MASH 小鼠降 TIMP-1 37% 与 CK-18 68%；2026-09 任命前强生心血管与代谢高管 Hideo Makimura 为 CMO，筹备 2027 年初首个肝病候选药物人体临床试验；2026-10 与 AstraZeneca 签 MASH 与心肌病全球独家合作（\$40M 首付 + 最高约 \$1.46B 里程碑）。

## 交叉核查与口径边界

本工作台核查提示四项硬边界：其一，全部条码效率与 4 人周/\$50,000 基准均测自永生化单层 `A549-Cas9`，仍有约 29% 细胞未读出，向 3D 肝细胞与长轴突神经元迁移的信号衰减与分割难题尚未攻克；其二，`iALDE` 分割精度缺测试集规模明细；其三，insitro 自研管线尚未进入人体临床；其四，NRDD 综述正文受付费墙限制仅获摘要，其核心判断指出 AI 制药临床验证仍有限。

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
