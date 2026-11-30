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
---

<a id="digest-413502782e9432d2"></a>
# 「insitro造数据工厂」全基因组筛选52人周压到4人周，试剂砍到5万美元

2026-11-26 · insitro · Deep Phenotype (Daphne Koller) & Nature Communications · 有来源缺口

[本地原件归档](../../../raw/413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b) · 固定材料版本 `digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b@1` · [一手原站](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) · [触发线索（无尽前沿 Endless Frontier）](https://mp.weixin.qq.com/s/zlO9JHCnhvtYnu9cQTBbTg)

## 深度拆解与复核

口径与利益披露：触发线索为微信公众号《无尽前沿 Endless Frontier》（2026-11-26）编译稿；上游一手母文为 insitro 创始人兼 CEO Daphne Koller 与集成技术探索总监 Max Salick 于 2026-11-05 在官方 Substack《Deep Phenotype》发表的长文 [Drug Discovery Has No Magic Wands Part 3: Getting Data to Grow in a Dish](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish)。该文属于创始人对公司「物理 AI + 自建湿实验数据工厂」技术路径的工程复盘与对外背书，发布于公司官宣临床转型（2026-09）及与 AstraZeneca 达成合作（2026-10）之后，成本压缩对比均采用 insitro 内部历史基线与当前产线对照，未经第三方独立审计。

### 一、业务切口与核心机制：POSH 产线与「测量—稳定—优化」工程栈

1. 自建湿实验的底层动因与 ALS 靶点产出
insitro 成立于 2018 年（公司名取自 in silico 与 in vitro 的结合）。Daphne Koller 判断 AI 制药卡点不在分子生成能力，而在缺少因果扰动数据——全球已获批疗法仅覆盖约 25%（四分之一）的人类疾病且多为症状缓解，公开文献偏倚阳性结果，患者活体样本也无法规模化施加基因敲除。在 ALS（肌萎缩侧索硬化）项目中，团队制备了 60 亿（six billion）个覆盖多元患者遗传背景的 iPSC 衍生运动神经元，结合高内涵成像与转录组学筛出一条新病理轴并锁定 3 个新靶点，其中包括管线 CTRO-2018 对应的靶点 ALS-1（并在此后获 BMS 进一步扩选 ALS-2 与 ALS-3）。

2. POSH（Pooled Optical Screening in Human cells）核心管线
据一手长文及同行评审论文 [Nature Communications (2025-12-16, DOI: 10.1038/s41467-025-66778-6)](https://www.nature.com/articles/s41467-025-66778-6)，POSH（Pooled Optical Screening in Human cells，人细胞池化光学筛选）将高通量基因扰动与形态学表型绑定在同一块板内：
- 池化转染：数百万个人类细胞共培养于同一实验池，转染携带 CRISPR 向导 RNA（sgRNA）与短核苷酸分子条码（相互至少相差 3 个碱基以支持单错纠错，可挽回 5% 至 35% 细胞）的构建体。池化把统计样本量 N 从传统的「孔」降维成「单细胞」，消除了分孔培养带来的细胞密度与加液时间批次混淆。
- 染色与无串扰探针：结合 Cell Painting 细胞结构荧光染色与特定蛋白/RNA 标记；针对传统线粒体染料荧光残留干扰测序的痛点，团队按线粒体核糖体结构设计了可洗脱的 MitoProbe RNA 探针。
- 原位测序与成本优势：细胞固定后直接执行约 13 轮原位测序化学，每轮以 4 种荧光色读出连续核苷酸并拍摄；单板往返显微镜十余次、跨越多天产出超 20 万张图像，再用核染色地标把表格表型与条码做微米级对齐。单细胞成像测量的成本较传统高内涵单细胞组学（如 Perturb-seq）低约 100 倍（100x）。

3. 隐性失效与统计过程控制（SPC）工程化
Koller 用名厨 Joël Robuchon 在 1996 年因依赖人工「边尝边调」难以规模复现而离开星级厨房、七年后以标准化模块化餐厅 L'Atelier 回归作比（Robuchon 1996），指出活体细胞的批次漂移远超餐饮食材，而 AI 模型没有味觉，会把未记录的温度或耗材漂移当成生物信号。产线早期暴露出三类典型硬件/供应链故障：
- 连锁机械事故：170 微米厚盖玻片板底需承受逾 100 次冷热循环与 200 次机械臂搬运；早期自动封膜机压力过大导致玻璃微裂纹，更换封膜机后边缘溢胶偶尔将板盖粘死，机械臂掀盖时将整板细胞甩飞于高精度显微镜上方。
- 静默供应链失效：更换寡核苷酸供应商后一条引物贴错标签，测序不报错却持续输出无效荧光点，排查耗时数周。
- 设备接口静默错帧：损坏的 USB 接口导致成像系统无征兆冻结、激光原地烧穿板盖；第三方相机驱动曾让连续定量相位图像静默偏移一帧。

为此团队确立了严格先后顺序——先测量、再稳定、最后才优化（未稳定前放大等于放大不可信噪声）：
- 平台剥离与全链路埋点：在液路与搬运交接点加装摄像头、时间戳日志、温控监测及低成本天平（通过反复称重捕捉泵故障、堵管、O 型圈磨损或微裂渗漏）；同时使用已知条码的参考细胞与合成带条码磁珠，将自动化平台方差从待测生物学变异中剥离出来。
- 自研软硬件协同栈：自研显微镜采集控制软件 Pyxscope 协调 20 余个器件与作动器，以约 80 MB/s 的原始吞吐量承担全司 95% 以上成像数据采集，图像在数秒内流式上云以实现空孔、失焦与过曝的在途拦截；分析侧将早期云端长耗时 notebook 沉淀为批处理平台 Pyxcell，由单视野扩展至整孔拼接，回收图像边界丢失细胞。

4. 量化复利：条码效率跃迁与筛选成本压缩
基于时间戳数据引入制造业统计过程控制（SPC）后，A549 细胞系（2023-01 至 2026-07）单板条码效率经历三阶段收敛：
- 稳定前：单板在 25% 至 50% 间剧烈震荡，均值 34%，标准差高达 11.2 个百分点。
- 自动化加固与交接验证后：均值升至 47%，标准差压至 2.5 个百分点（注：若按含前期细胞损耗的端到端严苛口径，早期均值曾低至 14%）。
- 化学与算法修复后：消除 13 轮测序单荧光通道累积伪影并切换条码扩增化学后，条码效率跨过 71%（标准差稳定在 7 个百分点）。
七年工程复利最终体现在单次全基因组筛选投入账单上：耗费人力从 52 人周压至 4 人周（降幅 92%）、耗材从 27.5 块板压至 10 块板（降幅 64%）、试剂开销从 \$200,000 砍至 \$50,000（5 万美元，降幅 75%，折合每板 \$5,000）。

5. AI 反哺数据工厂的三类工程组件
- 碱基识别（Base Calling）：用小型卷积神经网络（CNN）替代人工调参的图像处理规则（以旧规则过滤后样本作教师信号蒸馏训练），有效条码细胞比例从 66.6% 提升至 78.8%，无需随实验条件手工重调。
- 细胞分割（iALDE 主动学习）：早期通用的 Cellpose 难以处理复杂或三维细胞，切新细胞系重训需数月人工描边。主动学习框架 iALDE 让模型先预测边界并筛选最不确定的样本交由专家修正，标注耗时降超 50 倍（新细胞系分割模型开发周期从 6–12 个月压至约 1 个月，并已复用于脂肪细胞脂滴、肝组织、全身 MRI 与视网膜扫描）；据原文章节配图，三轮迭代后模型与专家一致性达 0.79，越过人类专家共识线 0.72 及通用基线 0.58。
- 质控审查（Agentic QC）：2 名工程师用 6 周将多模态视觉语言模型从原型推进到生产，自动判别 7 类成像失效（欠曝噪声、高背景、过曝、失焦、杂质碎片、细胞重叠等）并输出文字归因供科学家裁决；其与人类专家审稿一致率达 82%，质控覆盖面扩大 80 倍以上，并在上线当晚即抓出相机驱动错帧一帧的隐性缺陷。

### 二、核心数据核查、口径纠偏与工程边界

- ✅ 本工作台核查「工程效率与 POSH 指标还原度」：逐项对照 [Substack 一手原文](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) 与 [Nature Communications 论文](https://www.nature.com/articles/s41467-025-66778-6)，52 人周降至 4 人周（92%）、27.5 板降至 10 板（64%）、试剂 \$200,000 降至 \$50,000（75%）、条码效率 34%→47%→71%、CNN 碱基识别 66.6%→78.8%、Pyxscope 80 MB/s 与 95% 占比、agentic QC 一致率 82% 全部来自官方一手披露，编译稿转述准确。
- ⚠️ 本工作台核查「CTRO-1013 临床时间表口径漂移」：触发稿称「一条 2026 年才准备进首次人体试验的自有分子 CTRO-1013」，该表述滞后于最新官方日程。对照 [2026-06-08 ADA 年会官方新闻稿](https://www.insitro.com/news/insitro-presents-new-data-demonstrating-its-ai-discovered-mash-candidate-shows-anti-fibrotic-signal-beyond-liver-fat-reduction-at-the-american-diabetes-association-86th-scientific-sessions/)，insitro 当时确实预期靶向 IRS1 的肝脏靶向 siRNA 候选分子 CTRO-1013（临床前降肝脏 IRS1 85%、新生脂质合成 59%、纤维化标志物 TIMP-1 37% 与 CK-18 68%）于「2026 年内（this year）」推进首次人体试验；但到 [2026-09-08 任命前 Affinia Therapeutics CMO Hideo Makimura 公告](https://www.insitro.com/news/insitro-appoints-hideo-makimura-as-chief-medical-officer-to-lead-its-transition-to-a-clinical-stage-company/)，公司已将肝脂肪与纤维化核心管线进入临床的时间口径更新为 2027 年初（early 2027）。
- ✅ 本工作台核查「融资与药企合作财务账本」：触发稿称「与 BMS 合作触发 3,500 多万美元里程碑」，核对 [2024-12 BMS 公告](https://www.insitro.com/news/insitro-receives-25-million-in-milestone-payments-from-bristol-myers-squibb-for-the-achievement-of-discovery-milestones-and-the-selection-of-first-novel-genetic-target-for-als-2/)（ALS-1 靶点入选与发现里程碑 \$25M）及 [2026-03 BMS 扩选公告](https://www.insitro.com/news/insitro-and-bristol-myers-squibb-collaboration-expanded-with-nomination-of-new-targets/)（ALS-2/3 里程碑 \$10M），合计确为 \$35M（另有 2020 年签约首付 \$50M）。insitro 官网 2026 年新闻稿披露累计资本支持达 \$750M+ 至约 \$800M（含约 \$150M 药企合作非稀释性收入），并于 [2026-10-15 与 AstraZeneca 签约](https://www.insitro.com/news/insitro-announces-a-strategic-collaboration-with-astrazeneca-for-ai-enabled-discovery-of-novel-therapeutics-for-mash-and-cardiomyopathies/) 获 \$40M 首付及最高约 \$14.6 亿里程碑；公众号所提约 \$26 亿估值系 2021 年融资周期市场传闻口径，非 2026 年最新一级市场定价。
- ⚠️ 本工作台推断「可信测量 ≠ 临床有效，且 29% 丢弃细胞存在偏差隐患」：对照 [Nature Reviews Drug Discovery (2026-08-07, DOI: 10.1038/s41573-026-01496-2)](https://www.nature.com/articles/s41573-026-01496-2)（Andreas Bender、Jack W. Scannell、David A. Shaywitz 等）原文摘要，作者明确指出 AI 制药临床相关影响迄今仍「disappointingly limited」，症结在于代理实验数据与人类疾病之间低预测度以及评测过度锚定模型指标而非临床决策。insitro 八年投入约 \$7.5 亿–\$8 亿尚未产生 Phase 1 临床人类疗效读数，证明 POSH 先解决的是测量信噪比而非 Phase 2 靶点成药率；同时 A549 达到 71% 条码效率后仍有约 29% 细胞未读出条码，原文未披露该损耗是随机发生还是系统性剔除了特定病变或脆弱细胞态（早期端到端口径甚至仅 14%），若属后者则会向 Virtual Human 注入隐性采样偏差。

### 三、赛道横向对比：自动化湿实验的三种生态位

- insitro vs Recursion Pharmaceuticals：双方均以高内涵细胞成像加 CRISPR 基因扰动为核心数据引擎，但 [Recursion Pharmaceuticals](../entities/companies/Recursion%20Pharmaceuticals.md) 已上市并靠并购补齐化学能力，至 2026Q3 已有 REC-4881、REC-1245 处于临床一/二期，单季营收 \$1,855 万（含 Sanofi \$1,000 万里程碑）对应单季净亏损 \$1.1904 亿，须直面二级市场现金消耗审视；insitro 则通过 UK Biobank 人群遗传学 + 患者 iPSC 细胞 POSH 聚焦「因果靶点发现」，依托 AstraZeneca（\$40M 首付）、BMS 与 Eli Lilly 合作及一级储备维持未上市长周期研发，但首次人体临床兑现节点已后移至 2027 年初。
- insitro vs 云端自动化干湿平台（Emerald Cloud Lab / Lila Sciences / 肽为生物 Peptway）：[Emerald Cloud Lab](../entities/companies/Emerald%20Cloud%20Lab.md) 与 [Lila Sciences](../entities/companies/Lila%20Sciences.md) 侧重开放式远程云实验室或通用科学自主执行基建，[肽为生物](../entities/companies/%E8%82%BD%E4%B8%BA%E7%94%9F%E7%89%A9%20%28Peptway%29.md) 聚焦环肽流合成等专用化学硬件，商业上存在工具/CRO 收费属性；insitro 虽开源了部分 POSH 论文代码与模型权重，但绝不对外售卖 Pyxscope/POSH 流水线，而是把数据工厂严格锁为内部护城河，完全押注高风险高赔率的药企首付里程碑与自研新药变现。

### 观点与可反驳条件

- ==观点==：insitro 用八年约 \$7.5 亿–\$8 亿资本将 POSH 打磨为工业级高可信扰动数据产线（单次全基因组筛选降至 4 人周与 \$5 万试剂），其真实壁垒不在单点硬件或代码，而在生物、自动化、机器学习与统计四方同室协作的跨学科纠偏闭环与平台复用率；但在 2027 年 CTRO-1013 及后续管线拿到人类临床概念验证（PoC）之前，这仍是「工程测量成功学」，不能等同于新药研发临床转化率已被实质改写。
- ==推翻条件==：
① 临床转化里程碑验证（时间窗口：2027Q1–2028Q4）：CTRO-1013 按期于 2027 年初启动首次人体试验并完成健康人/患者队列给药，且在 2028 年底前披露的 Phase 1b/2a 读数中在人类患者身上复现肝脂肪显著下降及非脂肪依赖的抗纤维化生物标志物改善，同时 BMS 合作的 ALS-1/2/3 中至少 1 项推进至 IND 获批，则推翻「尚未证明临床转化」的谨慎判断；反之若 CTRO-1013 临床推进再延后至 2027 年下半年以后或早期临床活性不及临床前预期，则坐实数据工厂向临床转化的断点。
② 跨细胞系稳定性与采样无偏验证（时间窗口：未来 12–18 个月）：若 insitro 公开患者来源 iPSC 运动神经元或原代肝细胞等复杂分化体系的 POSH 条码效率分布，确认其端到端有效细胞回收率同样稳定在 50% 以上且对关键疾病表型亚群无系统性丢弃偏差，则证明其平台超越了 A549 肿瘤细胞系舒适区；若复杂细胞系效率跌破 40% 或暴露显著细胞态选择偏差，则平台外推价值受限。

---

## 原文摘录与一手信源存证

> 这是 insitro 实验室里真实发生过的事故，被 Daphne Koller 写进了 11 月 5 日的第三篇长文。八年里这家公司在湿实验室踩过的坑，她一次摊开了讲。文章标题很简单，《Getting Data to Grow in a Dish》，让数据在培养皿里长出来。
> — 原文摘录，文字段落 1；证据 `digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b-excerpt-1@1`

> 她后面给出的那张账单，比这起事故更抓人。一次全基因组筛选，从 52 个人周压到 4 个，从 27.5 块板压到 10 块，试剂从 20 万美元压到 5 万。52 个人周是什么概念，等于一个人不吃不喝干满一年。
> — 原文摘录，文字段落 2；证据 `digest-material-413502782e9432d29a02c2c4c0025fe871f5a76945932e51ab68dd22bf6f2d1b-excerpt-2@1`

一手材料：

- Drug Discovery Has No Magic Wands Part 3: Getting Data to Grow in a Dish · insitro (Deep Phenotype) · [原站](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) · [主体档案：insitro](../entities/companies/insitro.md) / [主体档案：Daphne Koller](../entities/companies/Daphne%20Koller.md) · [本地原件](../../../raw/1bdcf821cf282d0e0a2b0211112eedd1039ff1ddd7106649f9c755edd50415ef)
  材料版本 `digest-material-1bdcf821cf282d0e0a2b0211112eedd1039ff1ddd7106649f9c755edd50415ef@1`；获取方式 `http_full_text`。
  > \_Suppose you were handed the recipes of Joël Robuchon, who earned more Michelin stars than any chef in history, along with his equipment and a skilled crew. Could you serve his dishes at his standard, night after night? — 原文提取
  > \_In the first essay of this series, I explained why fulfilling AI’s promise in drug discovery requires identifying biological mechanisms with disease-transforming clinical benefit. — 原文提取
- A pooled Cell Painting CRISPR screening platform enables de novo inference of gene function by self-supervised deep learning · Nature Communications · [原站](https://www.nature.com/articles/s41467-025-66778-6) · [主体档案：insitro](../entities/companies/insitro.md) · [本地原件](../../../raw/dc0e4e4287c91b2ec2adb7b9569c84dd831e7c754ed8dbfa50f10d0e8dce87b7)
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
- Artificial intelligence in drug discovery — what it is, where we stand and the path forward · Nature Reviews Drug Discovery · [原站](https://www.nature.com/articles/s41573-026-01496-2) · [主体档案：Nature Reviews Drug Discovery](../entities/companies/Nature%20Reviews%20Drug%20Discovery.md) · [本地原件](../../../raw/75a3347da9bf307b36ab5aadeeb75b6db506052a0b60a9bfc6f7a91f5bb660ee)
  材料版本 `digest-material-75a3347da9bf307b36ab5aadeeb75b6db506052a0b60a9bfc6f7a91f5bb660ee@1`；获取方式 `http_full_text`。
  > Artificial intelligence (AI) in drug discovery has attracted increasing interest over the past decade. — 原文提取
  > : Impact of selected drug development parameters on capitalized cost per successful drug launch. — 原文提取

归属与范围：已完成上游一手信源穿透与交叉核查：定位 Daphne Koller 与 Max Salick 于 2026-11-05 发表的 Substack 一手原文《Getting Data to Grow in a Dish》，并核对 Nature Communications POSH 论文（DOI: 10.1038/s41467-025-66778-6）、insitro 官网多份新闻稿（BMS 里程碑、CTRO-1013 ADA 数据、CMO Hideo Makimura 任命及 AstraZeneca 合作）与 Nature Reviews Drug Discovery（2026-08-07）十年综述，纠偏 CTRO-1013 入临床时间口径并补齐 insitro 与 Daphne Koller 实体档案。

来源缺口：

- `not_disclosed`：A549 细胞系达 71% 条码效率后剩余约 29% 未读出条码细胞的损耗归因（随机损耗 vs 特定病理或脆弱细胞态的系统性采样偏差），以及复杂原代/iPSC 分化细胞下的最新条码效率均值与方差未在原文披露。 [线索](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish)
- `not_disclosed`：iALDE 主动学习 0.79 / 0.72 / 0.58 精度数值仅出自 Substack 静态配图标签，未公开对应细胞系测试集规模与混淆矩阵；约 \$26 亿估值系 2021 年历史融资市场报道口径，2026 年最新内部估值未披露。 [线索](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish)
- `unavailable`：Nature Reviews Drug Discovery（2026-08-07，DOI: 10.1038/s41573-026-01496-2）正文受期刊付费墙限制，本次仅抓回开放摘要与图注。 [线索](https://www.nature.com/articles/s41573-026-01496-2)

[返回赛道总览](../赛道总览.md#digest-413502782e9432d2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
