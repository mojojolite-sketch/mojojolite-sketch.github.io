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
- 观点：==insitro 花八年死磕湿实验室批间稳态，把全基因组筛选压至 4 人周与 \$50,000 试剂，条码效率突破 71%==，源头在于 AI 制药卡在因果扰动数据供给。
- 定义：insitro（in silico + in vitro）是以 CellPaint-POSH 单池光学混合 CRISPR 筛选为底座的干湿闭环表型工厂，支撑 `Virtual Human™` 与 `TherML™`。
- 背景与归属：综合创始人 Daphne Koller 与 Max Salick 的 Deep Phenotype 长文（2026-11-05）、Nature Communications（2025-12-16）、2026 公告及 NRDD 摘要；累计融资 \$750M+–\$800M、合作收入 \$140M–\$150M。

<!-- primary-visual-gallery:begin -->
![原站图表 · Fig. 1: Overview and development of POSH platform.](assets/auto_web_41350278_fig1.webp)
![原站图表 · Fig. 2: Computational pipeline and QC of POSH platform.](assets/auto_web_41350278_fig2.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
2018 年 insitro 刚搭自建湿实验室时，业内主流共识仍把 AI 制药当纯比特问题。Daphne Koller 在系列复盘与 2026-11 长文《Getting Data to Grow in a Dish》开篇直接拆解了两条主流基线的工程短板：
- 基线短板一（纯比特分子生成与虚拟细胞拟合）：互联网已备好海量文本、图像与代码语料，大模型只需清洗数据即可训练；但全球获批疗法仅覆盖不到四分之一人类疾病，行业真正瓶颈集中在锁定具临床获益的因果疾病机制。生物学无法从第一性原理推演，公开数据库里也买不到达到 AI 训练所需保真度与规模的主动基因扰动语料（敲除或调控某个基因后细胞的真实表型反应），单靠分子生成工具难以绕开靶点验证。
- 基线短板二（传统单孔阵列筛选与 Perturb-seq）：传统单孔阵列筛选以单孔为统计单位，孔间细胞密度、试剂暴露与时间差极易引入混杂批次效应，全基因组筛选耗时高达 52 人周（相当于一名科学家全年无休工时）、27.5 块板、\$200,000 试剂；而基于测序的 Perturb-seq 在全基因组尺度下单细胞读出成本过于昂贵。
- 活细胞物理瓶颈：活细胞没有标准化工业零件可言。Koller 以三星米其林主厨 Joël Robuchon 因食材季节波动、烤炉温漂放弃传统后厨、转而设计开放模块化 L’Atelier 为类比——法棍只用面粉、水、盐、酵母都难以在不同厨房稳定复现，人类神经元等活细胞在培养皿中的成熟节奏与批间漂移无法单靠烧钱或堆算力加速。一个机械臂将整板数百万个细胞（整整一周湿实验心血）直接甩飞在比保时捷还贵的显微镜旁，正是这八年工业化试错的缩影。

正因为公共文献只写得出理想配方、写不出活细胞批间稳态控制，insitro 才把 `in silico` 与 `in vitro` 合并写进公司名字：先用工业级工程纪律解决实验可重复性，再将 CellPaint-POSH（结合单池光学混合筛选 POSH 与 Cell Painting 的平台，其中 Cell Painting 指用多通道荧光染料标记细胞核、细胞膜及细胞器以读取单细胞形态表型的技术）与制造业统计过程控制（SPC）合流，让 AI 模型吃进低噪的真因果信号。

- 单孔阵列筛选（52 人周、27.5 块板、\$200,000）批间混杂且 Perturb-seq 测序高昂 → 单细胞光学读出（低约 100×）叠加 SPC 控噪 → ==全基因组筛选压降至 4 人周、10 块板、\$50,000 试剂，条码效率突破 71%==

## OPS 光学混合筛选原理与三阶段表型验证
为替代高成本、低通量的传统单孔阵列筛选与 Perturb-seq，insitro 采用 CellPaint-POSH（Optical Pooled Screening + Cell Painting），将单细胞本身变成独立实验单元，单细胞光学读出成本较测序低约 100×。湿实验管线把过滤后的 Brunello/TKOv3 sgRNA 克隆入 CROPseq-like 质粒，以 MOI 0.1–0.3、>=300× 覆盖度转导 `A549-Cas9`；细胞固定后完成原位逆转录、滚环扩增（RCA）与 Cell Painting 多通道染色，再在 Nikon Ti2 Eclipse 60× 水镜下经历约 13 轮 4 色边合成边测序（SBS），单板在流控与显微工位间往返超 12 次、产出逾 200,000 张图像。

在 Nature Communications 论文（2025-12-16，vol. 17, article 77）中，团队验证了假设无关的反向遗传筛选在无先验生物标志物下的机制重建能力：
- 明确形态基因集：在已知引发典型亚细胞改变的靶基因上核验原位条码解码与表型信噪比。
- MoA 作用机制文库：跨多类已知机制化合物库对比手工特征与自监督神经网络，证实高维嵌入在通路聚类上的显著增益。
- 成药基因组文库（druggable genome library）：扩展至全成药基因组尺度，在无预设假设下重建跨基因功能网络。

## SPC 稳态控噪与四维硬件/化学工程权衡
针对 170 微米光学盖玻片在超 100 次升降温与 200 步机械臂抓取中频繁出现的爆板、溢胶与静默丢帧，团队把制造业统计过程控制（SPC）引入湿实验——部署过程监控相机与电子秤核验移液体积，并以参考细胞系和合成条码微珠将生物波动从仪器/试剂误差中解耦。SPC 上线使 `A549-Cas9` 条码效率均值由 34%（SD 11.2pp）升至 47%（SD 2.5pp），叠加消除单通道伪影与化学放大后突破 71%：

- 空间配准（计算代硬件）：以每轮 Hoechst 核染色为基准点，软件将 100 微米机械臂重复精度对齐至微米级。
- 焦平面锁定（硬件兜底）：水镜景深极浅，每孔配备 5 套自动对焦与红外传感器防止不可逆高频信息丢失。
- `MitoProbe` 化学探针（消串扰）：依据 PDB `3J9M` 合成 Cy5 标记 RNA-FISH 探针替代 MitoTracker，消除活细胞应激并释放第 6 荧光通道给抗 pS6（mTOR 读出）。
- 编码容错：sgRNA 条码强制最小 Hamming 距离 3，在三轮独立筛选中挽回 5.9%–34.8% 有效细胞。

## Pyxscope 视觉栈、CP-DINO 表征与 2026 药企合作对照
软件与算法层，自研 `Pyxscope` 以 ~80 MB/s 实时流式上传 >95% 采集影像并当场拦截失焦空帧；3 层 FCN 将条码回收率从 66.6% 推至 78.8%；基于 150 万单细胞图块自监督训练的 `CP-DINO 1640`（采用 DINO 自监督视觉变换器蒸馏架构、结合 ViT-small 与 10 细胞 MIL 的表型表征模型）在 124 基因测试集实现 StringDB AU-ROC（受试者工作特征曲线下面积，衡量模型区分正负样本的综合判别力）0.83，零样本迁移外部 PERISCOPE 检出 2,812 个显著扰动（CellProfiler 的 2.5×）；主动学习分割 `iALDE` 将标注工时压降 >50×、研发周期从 6–12 个月缩至约 1 个月；Agentic QC 覆盖度升至 >80×、专家一致率 82%。

- 海量显微影像易受失焦空帧与手工标注拖累 → Pyxscope 实时质检叠加 3 层 FCN 与 `CP-DINO 1640` → ==条码回收率由 66.6% 升至 78.8%，零样本检出 2,812 个显著扰动（2.5×）==

| 时间节点 | 合作方 / 里程碑 | 关键条款与验证信号 | 对创始人八年湿实验路径的意义 |
| --- | --- | --- | --- |
| 2024–2026 | Bristol Myers Squibb | 延长 ALS（肌萎缩侧索硬化症）神经退行发现合作并推进首个 ALS 靶点 | 验证体外表型机制发现向神经管线推进 |
| 2026 上半年 | Eli Lilly / Sanofi 等 | 达成代谢、MASLD/MASH 多靶点协议并触发动物药效里程碑 | 说明药企愿为高质量因果扰动数据付费 |
| 2026-09 | CMO 任命 | 任命前强生高管 Hideo Makimura 为 CMO | 补足临床团队，准备 2027 年初首个肝病入人体 |
| 2026-10 | AstraZeneca | MASH 与心肌病全球独家协议：\$40M 首付 + 最高约 \$1.46B 里程碑 | 证实表型工厂的 BD 变现能力与现金流安全垫 |

## 交叉核查与口径边界
本工作台核查确认四项硬边界：第一，>71% 条码效率与 4 人周/\$50,000 基准均测自永生化单层 `A549-Cas9`，仍有约 29% 细胞未读出，迁移至 3D 肝细胞与长轴突神经元时的信号衰减与分割难题尚未完全攻克；第二，`iALDE` 未公开独立基准明细；第三，insitro 自研管线仍处临床前阶段，尚无人体临床药效读出；第四，NRDD（2026-08）综述受限于付费墙仅阅摘要，提示 AI 制药人体临床转化仍普遍待验。本工作台推断，Koller 用八年先把体外因果数据成本压到工业可用区间已完成前半程验证，但 2027 年初肝病管线进入人体试验才是对 `Virtual Human™` 的真正终审。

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
