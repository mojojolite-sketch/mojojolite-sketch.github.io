# insitro

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：insitro 科学博客与管理层长文主阵地 公司官方新闻发布主体 收录公司同行评审论文清单
- 关联账号与官方入口：
  - Official Website（insitro）：[机构／作者主页](https://www.insitro.com/) · 登记对象 `digest-publisher-0a39279c1f1feeb10d5ef5aa` — 公司官方新闻发布主体
  - Official Website（insitro）：[机构／作者主页](https://www.insitro.com/publications-press/) · 登记对象 `digest-publisher-150f1913f9661d413ab54195` — 收录公司同行评审论文清单
  - Substack（insitro）：[账号主页](https://deepphenotype.substack.com/) · 登记对象 `digest-publisher-68291716f196413caa547f29` — insitro 科学博客与管理层长文主阵地

<!-- curated-profile:begin -->
insitro 是一家位于美国南旧金山的 AI 驱动新药研发公司，由 Daphne Koller 于 2018 年创立，名称源自 in silico（计算模拟）与 in vitro（体外湿实验）的融合。公司核心策略是以高通量自动化湿实验自建因果人类生物学扰动数据集，核心技术栈包括结合人类遗传学与细胞实验的 Virtual Human 平台、2026 年 1 月并购 CombinAbleAI 后整合的多模态药物设计引擎 TherML，以及工业级细胞池化光学筛选产线 POSH（配合自研 Pyxscope 显微镜流式采集软件、Pyxcell 批处理分析平台、iALDE 主动学习分割框架与多模态 agentic QC 质控）。截至 2026 年 10 月，公司累计获得 \$7.5 亿–\$8 亿美元资本支持（含约 \$1.5 亿美元药企合作非稀释性收入及 a16z、ARCH、BlackRock、CPP Investments、Foresite、GV、T. Rowe Price、Temasek 等机构投资），与 Bristol Myers Squibb（ALS-1/2/3 神经退行靶点，累计获 \$50M 首付与 \$35M 里程碑）、Eli Lilly（代谢疾病及小分子体内 PK 预测模型入驻 Lilly TuneLab）、Gilead 及 AstraZeneca（2026-10 达成 \$40M 首付、最高约 \$14.6 亿里程碑的 MASH 与心肌病合作）建立研发联盟。管线共有 9 个项目，领先自研候选药物为靶向 IRS1 的肝脏靶向 siRNA 分子 CTRO-1013（MASH/MASLD）与 ALS 寡核苷酸项目 CTRO-2018；2026 年 9 月任命 Hideo Makimura 为首席医学官，推进肝病管线于 2027 年初进入首次人体临床试验。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [insitro CellPaint-POSH 数据工厂复盘：统计过程控制、Pyxscope 视觉栈与 2026 药企合作实证](../../blogs/%E3%80%8Cinsitro%E9%80%A0%E6%95%B0%E6%8D%AE%E5%B7%A5%E5%8E%82%E3%80%8D%E5%85%A8%E5%9F%BA%E5%9B%A0%E7%BB%84%E7%AD%9B%E9%80%8952%E4%BA%BA%E5%91%A8%E5%8E%8B%E5%88%B04%E4%BA%BA%E5%91%A8%EF%BC%8C%E8%AF%95%E5%89%82%E7%A0%8D%E5%88%B05%E4%B8%87%E7%BE%8E%E5%85%83.md)

2026-11-26 · 来源：insitro · Deep Phenotype (Daphne Koller) & Nature Communications · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E3%80%8Cinsitro%E9%80%A0%E6%95%B0%E6%8D%AE%E5%B7%A5%E5%8E%82%E3%80%8D%E5%85%A8%E5%9F%BA%E5%9B%A0%E7%BB%84%E7%AD%9B%E9%80%8952%E4%BA%BA%E5%91%A8%E5%8E%8B%E5%88%B04%E4%BA%BA%E5%91%A8%EF%BC%8C%E8%AF%95%E5%89%82%E7%A0%8D%E5%88%B05%E4%B8%87%E7%BE%8E%E5%85%83.md) · [微信原件](../../../../raw/413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b) · 固定版本 `digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b@1`

> 这是 insitro 实验室里真实发生过的事故，被 Daphne Koller 写进了 11 月 5 日的第三篇长文。八年里这家公司在湿实验室踩过的坑，她一次摊开了讲。文章标题很简单，《Getting Data to Grow in a Dish》，让数据在培养皿里长出来。

> 她后面给出的那张账单，比这起事故更抓人。一次全基因组筛选，从 52 个人周压到 4 个，从 27.5 块板压到 10 块，试剂从 20 万美元压到 5 万。52 个人周是什么概念，等于一个人不吃不喝干满一年。

关联一手材料：

- Drug Discovery Has No Magic Wands Part 3: Getting Data to Grow in a Dish（insitro (Deep Phenotype)）· [原站](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) · [本地原件](../../../../raw/1bdcf821cf282d0e0a2b0211112eedd1039ff1ddd7106649f9c755edd50415ef) · 版本 `digest-material-1bdcf821cf282d0e0a2b0211112eedd1039ff1ddd7106649f9c755edd50415ef@1`
  > \_Suppose you were handed the recipes of Joël Robuchon, who earned more Michelin stars than any chef in history, along with his equipment and a skilled crew. Could you serve his dishes at his standard, night after night? — 原文提取
- A pooled Cell Painting CRISPR screening platform enables de novo inference of gene function by self-supervised deep learning（Nature Communications）· [原站](https://www.nature.com/articles/s41467-025-66778-6) · [本地原件](../../../../raw/dc0e4e4287c91b2ec2adb7b9569c84dd831e7c754ed8dbfa50f10d0e8dce87b7) · 版本 `digest-material-dc0e4e4287c91b2ec2adb7b9569c84dd831e7c754ed8dbfa50f10d0e8dce87b7@1`
  > Pooled CRISPR screening enables large-scale interrogation of gene functions but typically measures simple phenotypes such as fitness. — 原文提取
- insitro Appoints Hideo Makimura as Chief Medical Officer to Lead Its Transition to a Clinical-Stage Company（insitro）· [原站](https://www.insitro.com/news/insitro-appoints-hideo-makimura-as-chief-medical-officer-to-lead-its-transition-to-a-clinical-stage-company/) · [本地原件](../../../../raw/be87c553670e398f4cb0d37874f01c4c26fa8ec7122f6dfc7c8c8ad8b886d588) · 版本 `digest-material-be87c553670e398f4cb0d37874f01c4c26fa8ec7122f6dfc7c8c8ad8b886d588@2`
  > insitro, the AI therapeutics company built on causal biology, today announced the appointment of Hideo Makimura as Chief Medical Officer, effective Sept. 14. — 原文提取
- insitro Presents New Data Demonstrating Its AI-Discovered MASH Candidate Shows Anti-Fibrotic Signal Beyond Liver-Fat Reduction at the ADA 86th Scientific Sessions（insitro）· [原站](https://www.insitro.com/news/insitro-presents-new-data-demonstrating-its-ai-discovered-mash-candidate-shows-anti-fibrotic-signal-beyond-liver-fat-reduction-at-the-american-diabetes-association-86th-scientific-sessions/) · [本地原件](../../../../raw/f8170396bb945529a26c5589c7fa4f16b5f3f177dbf31d6b320d4636fa23a4f2) · 版本 `digest-material-f8170396bb945529a26c5589c7fa4f16b5f3f177dbf31d6b320d4636fa23a4f2@2`
  > NEW ORLEANS – June 8, 2026 – insitro, the physical AI company unlocking causal human biology, today presented new preclinical data from its metabolic dysfunction-associated steatohepatitis (MASH) therapeutic development program during a podium presentation at the American Diabetes Association (ADA) 86th Scientific Sessions. — 原文提取
- insitro and Bristol Myers Squibb Collaboration Expanded with Nomination of New Targets（insitro）· [原站](https://www.insitro.com/news/insitro-and-bristol-myers-squibb-collaboration-expanded-with-nomination-of-new-targets/) · [本地原件](../../../../raw/5960aced2129cd31bbc98adf0e35b1f58cc4476c0867408579fdda0638e38cfa) · 版本 `digest-material-5960aced2129cd31bbc98adf0e35b1f58cc4476c0867408579fdda0638e38cfa@2`
  > – insitro, the AI therapeutics company built on causal biology, today announced the expansion of its strategic collaboration with Bristol Myers Squibb (NYSE: BMY) to advance a broadened portfolio of therapeutic programs for amyotrophic lateral sclerosis (ALS). — 原文提取
- insitro Announces a Strategic Collaboration with AstraZeneca for AI-enabled Discovery of Novel Therapeutics for MASH and Cardiomyopathies（insitro）· [原站](https://www.insitro.com/news/insitro-announces-a-strategic-collaboration-with-astrazeneca-for-ai-enabled-discovery-of-novel-therapeutics-for-mash-and-cardiomyopathies/) · [本地原件](../../../../raw/8a6705b1f34cb558d1c2d999de4d5fc611f3cf04bc7949457fdf0177794445eb) · 版本 `digest-material-8a6705b1f34cb558d1c2d999de4d5fc611f3cf04bc7949457fdf0177794445eb@2`
  > platform to identify causal disease biology in both indications and advance AstraZeneca-nominated targets from discovery through to development candidate. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：A549 细胞系达 71% 条码效率后剩余约 29% 未读出条码细胞的损耗归因（随机损耗 vs 特定病理或脆弱细胞态的系统性采样偏差），以及复杂原代/iPSC 分化细胞下的最新条码效率均值与方差未在原文披露。 [线索](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish)（关联：[《insitro CellPaint-POSH 数据工厂复盘：统计过程控制、Pyxscope 视觉栈与 2026 药企合作实证》](../../blogs/%E3%80%8Cinsitro%E9%80%A0%E6%95%B0%E6%8D%AE%E5%B7%A5%E5%8E%82%E3%80%8D%E5%85%A8%E5%9F%BA%E5%9B%A0%E7%BB%84%E7%AD%9B%E9%80%8952%E4%BA%BA%E5%91%A8%E5%8E%8B%E5%88%B04%E4%BA%BA%E5%91%A8%EF%BC%8C%E8%AF%95%E5%89%82%E7%A0%8D%E5%88%B05%E4%B8%87%E7%BE%8E%E5%85%83.md)）
- `not_disclosed`：iALDE 主动学习 0.79 / 0.72 / 0.58 精度数值仅出自 Substack 静态配图标签，未公开对应细胞系测试集规模与混淆矩阵；约 \$26 亿估值系 2021 年历史融资市场报道口径，2026 年最新内部估值未披露。 [线索](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish)（关联：[《insitro CellPaint-POSH 数据工厂复盘：统计过程控制、Pyxscope 视觉栈与 2026 药企合作实证》](../../blogs/%E3%80%8Cinsitro%E9%80%A0%E6%95%B0%E6%8D%AE%E5%B7%A5%E5%8E%82%E3%80%8D%E5%85%A8%E5%9F%BA%E5%9B%A0%E7%BB%84%E7%AD%9B%E9%80%8952%E4%BA%BA%E5%91%A8%E5%8E%8B%E5%88%B04%E4%BA%BA%E5%91%A8%EF%BC%8C%E8%AF%95%E5%89%82%E7%A0%8D%E5%88%B05%E4%B8%87%E7%BE%8E%E5%85%83.md)）
- `unavailable`：Nature Reviews Drug Discovery（2026-08-07，DOI: 10.1038/s41573-026-01496-2）正文受期刊付费墙限制，本次仅抓回开放摘要与图注。 [线索](https://www.nature.com/articles/s41573-026-01496-2)（关联：[《insitro CellPaint-POSH 数据工厂复盘：统计过程控制、Pyxscope 视觉栈与 2026 药企合作实证》](../../blogs/%E3%80%8Cinsitro%E9%80%A0%E6%95%B0%E6%8D%AE%E5%B7%A5%E5%8E%82%E3%80%8D%E5%85%A8%E5%9F%BA%E5%9B%A0%E7%BB%84%E7%AD%9B%E9%80%8952%E4%BA%BA%E5%91%A8%E5%8E%8B%E5%88%B04%E4%BA%BA%E5%91%A8%EF%BC%8C%E8%AF%95%E5%89%82%E7%A0%8D%E5%88%B05%E4%B8%87%E7%BE%8E%E5%85%83.md)）

- [《insitro CellPaint-POSH 数据工厂复盘：统计过程控制、Pyxscope 视觉栈与 2026 药企合作实证》](../../blogs/%E3%80%8Cinsitro%E9%80%A0%E6%95%B0%E6%8D%AE%E5%B7%A5%E5%8E%82%E3%80%8D%E5%85%A8%E5%9F%BA%E5%9B%A0%E7%BB%84%E7%AD%9B%E9%80%8952%E4%BA%BA%E5%91%A8%E5%8E%8B%E5%88%B04%E4%BA%BA%E5%91%A8%EF%BC%8C%E8%AF%95%E5%89%82%E7%A0%8D%E5%88%B05%E4%B8%87%E7%BE%8E%E5%85%83.md)：已完成上游一手信源穿透与交叉核查：定位 Daphne Koller 与 Max Salick 于 2026-11-05 发表的 Substack 一手原文《Getting Data to Grow in a Dish》，并核对 Nature Communications POSH 论文（DOI: 10.1038/s41467-025-66778-6）、insitro 官网多份新闻稿（BMS 里程碑、CTRO-1013 ADA 数据、CMO Hideo Makimura 任命及 AstraZeneca 合作）与 Nature Reviews Drug Discovery（2026-08-07）十年综述，纠偏 CTRO-1013 入临床时间口径并补齐 insitro 与 Daphne Koller 实体档案。
