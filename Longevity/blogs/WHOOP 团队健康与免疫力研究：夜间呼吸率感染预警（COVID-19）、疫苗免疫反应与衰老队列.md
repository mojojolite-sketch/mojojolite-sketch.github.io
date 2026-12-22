---
title: "WHOOP 团队健康与免疫力研究：夜间呼吸率感染预警（COVID-19）、疫苗免疫反应与衰老队列"
type: blog_digest
sector: "Longevity"
source: "PLOS ONE · J Appl Physiol · Sports Health · JMIR"
published_at: "2020-12-10"
raw_sha256: "98cbbdcfe73feddf0875d65b95e8795699a819b6bf405e5feb425100eb2e31f1"
material_version: "digest-material-98cbbdcfe73feddf0875d65b95e8795699a819b6bf405e5feb425100eb2e31f1@1"
origin_url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7728254/"
trigger_source: "PLOS ONE · J Appl Physiol · Sports Health · JMIR"
trigger_url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7728254/"
user_comments: "whoop有没有发paper介绍他们的算法？以及团队关于健康/免疫力的研究，找到之后收录到工作台"
status: "processed_with_gaps"
primary_topic: "炎症机制与免疫稳态"
topic_confidence: 0.74
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "journal"
---

<a id="digest-98cbbdcfe73feddf"></a>
# WHOOP 团队健康与免疫力研究：夜间呼吸率感染预警（COVID-19）、疫苗免疫反应与衰老队列

2020-12-10 · PLOS ONE · J Appl Physiol · Sports Health · JMIR · 有来源缺口

[本地原件归档](../../../raw/98cbbdcfe73feddf0875d65b95e8795699a819b6bf405e5feb425100eb2e31f1) · 固定材料版本 `digest-material-98cbbdcfe73feddf0875d65b95e8795699a819b6bf405e5feb425100eb2e31f1@1` · [一手原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC7728254/)

> [!IMPORTANT]
> 用户关注点（TG）：whoop有没有发paper介绍他们的算法？以及团队关于健康/免疫力的研究，找到之后收录到工作台

## 观点
- 观点：==WHOOP证实夜间呼吸率个体内变异仅3.28%，症状前2天可识别20%、第3天识别80%新冠阳性，但阴性有症状者亦触发34.2%误报==；属广谱生理应激雷达，缺乏病原特异性与血检对照。
- 定义：WHOOP研究部门与合作高校基于腕戴光电容积脉搏波（PPG）构建的急性感染预警、疫苗免疫应激与慢性代谢自主神经监测队列体系。
- 背景与归属：WHOOP Inc.数据与表现科学部联合CQU等发表于PLOS ONE、J Appl Physiol、JMIR等；Rentería 2024由FSU独立完成。

## 旧范式痛点与工程基线对照
急性下呼吸道感染（如SARS-CoV-2引发的COVID-19，亦作Covid-19/COVID）的传染高峰出现在症状显现前0–2天，但传统公共Health（健康）与运动队监测手段存在三重物理与统计学盲区：

- 体温筛查基线失灵：复工与校园广泛采用的每日体温检测仅能拦截已发热个体，对2–14天无热潜伏期及亚临床感染者完全漏网。
- 静态临床呼吸率阈值迟钝：临床指南以超过20次/分钟（rpm）定义呼吸急促，但该群体阈值忽视个体静息差异——基础呼吸率偏低者在肺泡换气效率受损初期即使相对自身Baseline（个人稳态生理基线，指非感染期连续测得的个体常态参考值）剧烈抬升，仍远未触及20 rpm警戒线。
- 高噪声自主神经指标误判：虽然HRV（心率变异性，rMSSD）与RHR（Resting Heart Rate，夜间静息心率，于末段慢波睡眠最后5分钟采样）常用于追踪恢复，但两者易受饮酒、训练负荷与情绪干扰，日常波动极大。
- 新方案切入点与代价转换：WHOOP团队经PubMed（亦作Pubmed）文献Search（检索，确认此前尚无健康成人夜间呼吸率纵向个体内变异研究）后，切入夜间Respiratory（呼吸系统/呼吸率，取主睡眠期中位数rpm）这一极低日常噪声通道，结合滞后个人基线与梯度提升树捕捉亚临床Change（生理偏离变化）；代价是主动压低分类阈值以换取低漏报，必然承受更高的非特异性假阳性警报。

![WHOOP 团队健康与免疫/感染预警实证：呼吸率变异性、新冠预测与疫苗免疫反应](assets/whoop_immune_respiratory_timeline.svg)

## 夜间呼吸率高信噪比机制与感染预警实证
Miller、Capodilupo等（PLOS ONE 2020，PMC7728254，联合澳大利亚Central Queensland University）与独立高校团队（Sports Health 2024）从物理信噪比与真人群验证两层拆解了夜间呼吸率探针：

- 三十晚大样本噪声底标定：团队随机抽取2019年11月无疫情期25,000名健康会员（75万晚）测算30天个体内变异系数（CV），发现夜间呼吸率（均值15.53±1.42 rpm）个体内标准差仅0.51±0.20 rpm、CV仅3.28%，远低于RHR（55.89±7.37 bpm，SD 4.83 bpm，CV 8.60%）与HRV（65.22±30.86 ms，SD 17.74 ms，CV 27.20%）。
- 滞后基准与GBDT特征构造：为防潜伏期抬升污染个人基线，模型取目标日前第-21至-7天滞后14天窗口中位数x_tilde与标准差σ构造5项时序特征（μ2/x_tilde、(μ2-x_tilde)/σ、RR0-μ3、6日斜率m6、μ2-μ6），训练梯度提升树（训练集通过加[0,1)均匀噪声将146感染日扩增至292日），并将判定概率阈值由0.50主动下调至0.30。
- 有症状检测者双向验证（N=271，男190/女81，年龄37.3±9.5岁）：在连续6天全勤的阳性验证集1（n=10）中，模型症状前2天识别20%、第3天累计识别80%阳性病例（逐日灵敏度36.5%、特异度95.3%、PPV 73.8%、NPV 80.6%）；但在有类似症状却核酸阴性的验证集2（n=79）中，仍有34.2%个体至少触发一次阳性警报（逐日灵敏度17.1%、特异度95.0%）。
- NCAA女运动员独立队列（Sports Health 2024，PMC10333556）：由Florida（佛罗里达州立大学Florida State University）独立完成，WHOOP仅捐赠腕带未署名；追踪113名一级联赛女性Athletes（运动员），最终14名PCR阳性且具12.7±2.8天基线的Female女运动员纳入分析（年龄20.0±1.3岁、BMI 23.7±3.3 kg/m²）。
- 运动员信号时序提前验证：该队列夜间呼吸率在阳性前第3天即升高0.7 SD（P=0.02）、前2天升1.1 SD（P<0.01），早于前1天才显著偏离的RHR（+1.00 SD，P<0.01）与HRV（-0.7 SD，P<0.05）；阳性当日呼吸率飙升3.2 SD（WHOOP官方预警线为较基线升幅>=17%）。

- 夜间自主呼吸节律日常变异仅3.28%远低于HRV的27.20% → 以滞后14天个人中位数为基准叠加0.30敏感阈值GBDT → ==症状前2天识别20%、第3天累计识别80%新冠阳性，女运动员队列提前3天检出显著抬升==（失效边界：阴性有症状者仍有34.2%触发警报，且PLOS ONE 2020未纳入无症状感染者，无法替代病原学核酸诊断）。

## 疫苗免疫应激与全周期慢性队列矩阵
除急性感染外，WHOOP团队依托Cardiovascular（心血管）与睡眠连续追踪能力，将可穿戴Physiological（生理学）信号延伸至疫苗免疫激活、心理压力、孕期早产、减重代谢与雇主医疗理赔六条纵向队列（PMC收录多篇刊载于J Appl Physiol等期刊）：

| 研究与期刊（PMC/PMID） | 样本规模与设计 | 量化实证发现 | 局限与口径核查 |
| --- | --- | --- | --- |
| Presby & Capodilupo, J Appl Physiol 2022 (PMC8816631) | N=69,619名新冠疫苗接种者（AZ/J&J/Moderna/Pfizer），对照前1周同星期几 | 第1晚浅睡占比（Percent）全样本升+8.5±0.6%，4晚内回基线；Moderna第2针最强（RHR+15.1%、HRV-15.1%、RR+5.7%）；Pfizer第2针RHR+7.2%、HRV-4.2%；自报无症状者RHR仍升β=+0.8（p<0.001）；按Gender（性别）与年龄分层，女性与年轻组偏移更强 | 客观捕获主观无感的亚临床免疫激活；缺IgG抗体滴度与IL-6/CRP血检，无法推导保护效力 |
| Presby et al., PLOS ONE 2023 (PMC10237460) | 23,665次跑步与8,928次高压力工作事件（静止态心率昼夜节律校正） | 中高强度跑步后静止心率抬升持续180–210分钟、HRV压低持续>=300分钟；高压力工作结束后90–300分钟HRV仍显著低于基线（p<0.05） | 证实认知压力与体能负荷同样诱发数小时副交感抑制余波，支撑全天候连续监测价值 |
| Jasinski et al., PLOS ONE 2024 (PMC10829979) | N=241例单胎妊娠女性（足月对照早产病例对照，混合效应样条） | 孕期夜间母体HRV前约33周持续下行后于分娩前现拐点回升；以距分娩周数建模远优于孕周（早产组对数似然比859.4） | 回顾性病例对照且已申专利US 18/453,572，待前瞻性产科队列检验假阳性焦虑成本 |
| Presby et al., JMIR 2025 (PMC12310073) | N=181,574名用户、13个月、307,860份量表（PHQ-2/GAD-2/PSS）、794万穿戴日 | 围绕Mental Health（心理健康，涵盖抑郁、焦虑与感知压力三维指标），组间低RHR/高HRV/长且规律睡眠者评分更优；个体内睡眠异常拉长反伴随抑郁评分上升；高主观压力先于RHR/RR升高 | 标准化效应量极小（组间PSS-RHR 0.09，组内PHQ-2活动量-0.04），个体临床诊断区分度弱 |
| Cohen et al., Front Digit Health 2026 (PMC13793530) | N=31,126名BMI>=25减重目标成人（12周追踪，1:1倾向匹配3,912对、N=7,824） | Weight（体重）降幅>=5%组（均减7.5%对比0.9%）第12周HRV+2.78 ms、RHR-1.75 bpm（第4周即分化）；运动Strain为最强预测因子（OR=1.22/单位），AI Coach互动独立正相关 | 体重含自填或蓝牙秤同步，且男性占79%、均值37.4±10.4岁，外推中老年与女性受限 |
| Grosicki et al., JMIR Form Res 2026 (PMC13717263) & AJP Heart 2026 (PMID 41309064) | 雇主理赔可行性研究N=80；夜间HRV-CV队列>21,000人（约200万晚） | 睡眠与运动达标最低四分位组年均医疗理赔支出高约12倍；7天HRV变异系数（HRV-CV）至少需5晚采样（ICC>=0.80），对饮酒、缺觉与高BMI灵敏度高于HRV均值 | 雇主理赔队列仅N=80属极早期横断面关联，远未构成精算因果证据 |

- 疫苗免疫应激与心理/减重干预激活自主神经重塑 → 连续监测夜间RHR、HRV均值及7天HRV-CV → ==Moderna第2针RHR升15.1%且无症状者仍升心率，减重7.5%组RHR降1.75 bpm==（失效边界：心理健康大样本效应量仅0.04–0.09，且全部队列缺少同步静脉血炎性因子验证）。

## 站内免疫第一性原理的机理对接
结合站内既往梳理的睡眠免疫流行病学证据（Cohen et al. Sleep 2015，PMID 26118561证实客观睡眠不足5小时/晚显著拉高普通感冒易感性），WHOOP系列论文在工程代理层补齐了连续可观测环节：

- 急性与慢性双通道分工：夜间呼吸率（CV 3.28%）充当急性下呼吸道炎症或疫苗免疫激活的高信噪比触发器；而7天夜间HRV-CV（需>=5晚）与RHR则刻画睡眠规律性、饮酒、心理压力及减重对自主神经稳态的慢性累积磨损。
- 运动强度与心理健康非线性边界：JMIR 2025指出，中低强度日常活动持续关联更佳心理评分，而极高心率区间（Zone 5）仅在个体内抑郁维度呈正相关，过度高强度训练缺乏恢复反增过训与情绪风险；此外，个体内睡眠时长异常增加反与抑郁评分升高并行，印证炎症期嗜睡症状与慢性缺觉致郁的双向分化。

## 交叉核查与口径边界
- 本工作台核查确认，WHOOP会员队列存在显著人口学选择偏倚：PLOS ONE 2020新冠队列男性占70.1%（190/271），Front Digit Health 2026减重队列男性占79%，且订阅人群社会经济地位偏高，向女性及高龄慢性病群体外推受限。
- 数据来源与分母边界：新冠检测结果、症状起始日、疫苗品牌与部分体重数据均系App内用户自报，未经医院电子病历（EHR）核验；PLOS ONE 2020连续6天全勤阳性验证子集仅n=10，雇主医疗理赔研究仅N=80。
- 本工作台推断，WHOOP研究链已构筑消费级穿戴领域最扎实的自主神经实证库，但在打通夜间穿戴指标与血浆hs-CRP、IL-6、中和抗体或免疫衰老细胞标志物的纵向血液对照前，其临床定位应严格限定为“早期风险提示与行为反馈工具”。

---

## 原文摘录与一手信源存证

> nocturnal respiratory rate (RR) showed low intraindividual variability (mean 15.53 +/- 1.42 rpm, SD 0.51 +/- 0.20 rpm, CV 3.28%), compared with RHR (CV 8.60%, 55.89 +/- 7.37 bpm) and HRV (CV 27.20%, 65.22 +/- 30.86 ms).
> — 原文摘录，文字段落 1；证据 `digest-material-98cbbdcfe73feddf0875d65b95e8795699a819b6bf405e5feb425100eb2e31f1-excerpt-1@2`

> In validation dataset 1 (full 6-day window n=10), the model identified 20% of COVID-19 positive cases 2 days prior to symptom onset and 80% by symptom day 3
> — 原文摘录，文字段落 2；证据 `digest-material-98cbbdcfe73feddf0875d65b95e8795699a819b6bf405e5feb425100eb2e31f1-excerpt-2@2`

> Asymptomatic self-reporters still showed significant RHR elevation (beta = +0.8 +/- 0.3, p\<0.001) and light sleep elevation (beta = +1.1 +/- 0.7, p=0.001).
> — 原文摘录，文字段落 3；证据 `digest-material-98cbbdcfe73feddf0875d65b95e8795699a819b6bf405e5feb425100eb2e31f1-excerpt-3@2`

一手材料：

- Analyzing changes in respiratory rate to predict the risk of COVID-19 infection (PLOS ONE 2020) · WHOOP Inc. · Central Queensland University · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC7728254/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：Central Queensland University](../entities/labs/Central%20Queensland%20University.md) · [本地原件](../../../raw/ba718a07145c5fc8b892ae8a5e687724fb84540437c0a0838903b86e62c629ab)
  材料版本 `digest-material-ba718a07145c5fc8b892ae8a5e687724fb84540437c0a0838903b86e62c629ab@1`；获取方式 `pmc_eutils_xml`。
  > ## Introduction The novel coronavirus disease (COVID-19) is caused by the severe acute respiratory syndrome coronavirus 2 (SARS-CoV-2) virus \[1\] and predominantly presents as a lower respiratory tract infection. — 原文提取
  > ## Data analysis Respiratory rate was evaluated as a potentially sensitive indicator of infection due to anecdotal observations of low internight variation in WHOOP data. — 原文提取
- Biometrics from a wearable device reveal temporary effects of COVID-19 vaccines on cardiovascular, respiratory, and sleep physiology (J Appl Physiol 2022) · WHOOP Inc. · American Physiological Society · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC8816631/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：American Physiological Society](../entities/labs/American%20Physiological%20Society.md) · [本地原件](../../../raw/a441fd4cbce9de61d5830356966d4ee9ab2411f0e62c0c7a741bdbb155a51058)
  材料版本 `digest-material-a441fd4cbce9de61d5830356966d4ee9ab2411f0e62c0c7a741bdbb155a51058@1`；获取方式 `pmc_html_extract`。
  > Biometrics from a wearable device reveal temporary effects of COVID-19 vaccines on cardiovascular, respiratory, and sleep physiology - PMC Skip to main content An official website of the United States government Here's how you — 原文提取
  > 3,835 13,404 7.46% 15.69% 11.56% 13.50% 13.89% 13.59% 14.16% 13.22% 40–54 421 35 328 1,480 1,469 2,403 2,347 8,483 12.18% 10.77% 7.16% 8.39% 8.65% 8.18% 8.67% 8.47% 55 and older 63 N/A 65 326 402 462 492 1810 1.82% 1.42% 1.85% — 原文提取
- Early Detection of COVID-19 in Female Athletes Using Wearable Technology (Sports Health 2024) · Florida State University · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC10333556/) · [主体档案：Florida State University](../entities/labs/Florida%20State%20University.md) · [本地原件](../../../raw/36a571ce4b6ec4ec6f8e3c919afe02abd60e1a9aedb2407ddeda17680209cae3)
  材料版本 `digest-material-36a571ce4b6ec4ec6f8e3c919afe02abd60e1a9aedb2407ddeda17680209cae3@1`；获取方式 `pmc_html_extract`。
  > Early Detection of COVID-19 in Female Athletes Using Wearable Technology - PMC Skip to main content An official website of the United States government Here's how you know Here's how you know Official websites use .gov A .gov website belongs to an official government organization in the United States. — 原文提取
- Wearable derived cardiovascular responses to stressors in free-living conditions (PLOS ONE 2023) · WHOOP Inc. · PLOS ONE · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC10237460/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：PLOS ONE](../entities/labs/PLOS%20ONE.md) · [本地原件](../../../raw/a6ee8ff5debe0152baa6cf4b0ad883175a01f55c235b4a1f4d4f69ffd1b76ece)
  材料版本 `digest-material-a6ee8ff5debe0152baa6cf4b0ad883175a01f55c235b4a1f4d4f69ffd1b76ece@1`；获取方式 `pmc_eutils_xml`。
  > ## Introduction Stress has been implicated as a contributing factor to numerous diseases, including cardiovascular disease, depression, and certain types of cancers \[1, 2\]. — 原文提取
  > ## Methods Since data were not identifiable and were stored on a secure server, this study was deemed exempt from Institutional Review Board (IRB) oversight by Advarra’s IRB (Columbia, MD). — 原文提取
- Wearable-derived maternal heart rate variability as a novel digital biomarker of preterm birth (PLOS ONE 2024) · WHOOP Inc. · West Virginia University · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC10829979/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：PLOS ONE](../entities/labs/PLOS%20ONE.md) · [本地原件](../../../raw/0d2049423b493724704874f38999fdfdff96a2aa4181dad4a522f14c3a8d4246)
  材料版本 `digest-material-0d2049423b493724704874f38999fdfdff96a2aa4181dad4a522f14c3a8d4246@1`；获取方式 `pmc_eutils_xml`。
  > ## Abstract Despite considerable health consequences from preterm births, their incidence remains unchanged over recent decades, due partially to limited screening methods and limited use of extant methods. — 原文提取
  > ## Introduction The United States’ singleton preterm birth rate is 8.42%, with complications related to preterm delivery resulting in increased morbidity and mortality along with an economic burden of \$25.2 billion annually \[1, 2\]. — 原文提取
- Inter- and Intrapersonal Associations Between Physiology and Mental Health: A Longitudinal Study Using Wearables and Mental Health Surveys (JMIR 2025) · WHOOP Inc. · University of Lausanne · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC12310073/) · [主体档案：JMIR Publications](../entities/companies/JMIR%20Publications.md) / [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) · [本地原件](../../../raw/267a80759a1bc396e3bb0cf4ccfd41728d5d6c89d7af01fe0532063fc579f859)
  材料版本 `digest-material-267a80759a1bc396e3bb0cf4ccfd41728d5d6c89d7af01fe0532063fc579f859@1`；获取方式 `pmc_eutils_xml`。
  > ## Abstract More than 1 in 8 people potentially live with a mental health disorder, yet fewer than half receive treatment. — 原文提取
  > ## Introduction In 2019, the World Health Organization estimated that 1 in 8 people were living with a mental health disorder \[1\], with the prevalence of anxiety and depression—the most common mental health disorders—estimated to have increased by 26% and 28%, respectively, during the COVID-19 pandemic \[2\]. — 原文提取
- Cardiac autonomic and behavioral signatures of clinically meaningful weight loss: a 12-week wearable study of 31,126 adults (Front Digit Health 2026) · WHOOP Inc. · Frontiers · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC13793530/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：Frontiers](../entities/labs/Frontiers.md) · [本地原件](../../../raw/000ee2afc907ba1c786f12d34bb63f2a895433c61646d21c10c6102d15f2fd76)
  材料版本 `digest-material-000ee2afc907ba1c786f12d34bb63f2a895433c61646d21c10c6102d15f2fd76@1`；获取方式 `pmc_eutils_xml`。
  > ## Abstract Achieving ≥5% body weight loss is clinically meaningful for reducing cardiometabolic risk, yet most evidence on the physiological and behavioral correlates of early weight loss comes from small, supervised interventions. — 原文提取
  > ## Introduction Overweight and obesity affect \>2.5 billion adults globally and over 70% of U.S. adults (1, 2), and are leading modifiable risk factors for cardiovascular disease (3). — 原文提取
- Linking Attainment of Wearable-Derived Sleep and Physical Activity Recommendations with Cardiometabolic Biomarkers and Employer Health Care Claims (JMIR Form Res 2026) · WHOOP Inc. · JMIR Publications · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC13717263/) · [主体档案：JMIR Publications](../entities/companies/JMIR%20Publications.md) / [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) · [本地原件](../../../raw/3266ce3a4b96461ee8bb3f1f5dec162cb451c661525080b1d9889e5cc56dbb5a)
  材料版本 `digest-material-3266ce3a4b96461ee8bb3f1f5dec162cb451c661525080b1d9889e5cc56dbb5a@1`；获取方式 `pmc_eutils_xml`。
  > ## Abstract Among 80 wearable members stratified into quartiles of attainment of combined physical-activity and sleep recommendations, higher attainment showed age-adjusted associations with lower resting heart rate and BMI and higher heart rate variability. — 原文提取
  > ## Introduction Physical inactivity and poor sleep are associated with adverse health outcomes and higher health care costs \[1,2\]. Wearables are increasingly used to promote healthy behaviors \[3,4\]. — 原文提取
- Heart rate variability coefficient of variation during sleep as a digital biomarker that reflects behavior and varies by age and sex (AJP Heart Circ Physiol 2026) · WHOOP Inc. · American Physiological Society · [原站](https://pubmed.ncbi.nlm.nih.gov/41309064/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：American Physiological Society](../entities/labs/American%20Physiological%20Society.md) · [本地原件](../../../raw/f7c9f900c50faeceb87f6241625b70459dd64893236268f0d9d9cec8971bb110)
  材料版本 `digest-material-f7c9f900c50faeceb87f6241625b70459dd64893236268f0d9d9cec8971bb110@1`；获取方式 `pubmed_eutils_xml`。
  > Title: Heart rate variability coefficient of variation during sleep as a digital biomarker that reflects behavior and varies by age and sex. — 原文提取
  > The heart rate variability coefficient of variation (HRV-CV) is an index of day-to-day cardiac autonomic fluctuation that may serve as a scalable digital biomarker for behavioral monitoring and health risk stratification. — 原文提取

归属与范围：已提取并核验 WHOOP 团队 COVID-19 呼吸率预测（PLOS ONE 2020）、新冠疫苗免疫生理反应（J Appl Physiol 2022, N=69,619）、NCAA 女运动员早期检测（Sports Health 2024）、自由生活压力响应（PLOS ONE 2023）、母体早产 HRV（PLOS ONE 2024）、18.1 万人心理健康队列（JMIR 2025）、3.1 万人减重（Front Digit Health 2026）与雇主理赔/HRV-CV 研究全文或官方摘要。

来源缺口：

- `not_disclosed`：WHOOP 免疫与健康队列普遍缺乏同步血液炎性因子（hs-CRP、IL-6、SAA1）或中和抗体滴度测定，自主神经与呼吸率偏移尚属外部生理代理信号，未直连细胞免疫通路。 [线索](https://pmc.ncbi.nlm.nih.gov/articles/PMC8816631/)
- `unavailable`：Grosicki et al. (AJP Heart Circ Physiol 2026, PMID 41309064) 期刊全文受 APS 付费墙限制，当前以 PubMed 摘要及 21,000+ 人次统计指标为准。 [线索](https://pubmed.ncbi.nlm.nih.gov/41309064/)

[返回赛道总览](../赛道总览.md#digest-98cbbdcfe73feddf) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
