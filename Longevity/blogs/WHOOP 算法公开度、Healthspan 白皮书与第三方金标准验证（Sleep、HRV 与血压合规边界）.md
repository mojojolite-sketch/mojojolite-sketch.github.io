---
title: "WHOOP 算法公开度、Healthspan 白皮书与第三方金标准验证（Sleep、HRV 与血压合规边界）"
type: blog_digest
sector: "Longevity"
source: "WHOOP Inc. · Sensors · Sleep Advances · Physiol Rep · JMIR"
published_at: "2025-09-04"
raw_sha256: "ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55"
material_version: "digest-material-ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55@1"
origin_url: "https://assets.ctfassets.net/rbzqg6pelgqa/3ONehqJslbqxI7CQlwGjfT/36429d6f66940e1fd866a772ed5bfc93/WHOOP_2025_White_Paper_Healthspan__6_.pdf"
trigger_source: "WHOOP Inc. · Sensors · Sleep Advances · Physiol Rep · JMIR"
trigger_url: "https://assets.ctfassets.net/rbzqg6pelgqa/3ONehqJslbqxI7CQlwGjfT/36429d6f66940e1fd866a772ed5bfc93/WHOOP_2025_White_Paper_Healthspan__6_.pdf"
user_comments: "whoop有没有发paper介绍他们的算法？以及团队关于健康/免疫力的研究，找到之后收录到工作台"
status: "processed_with_gaps"
primary_topic: "睡眠节律与衰老干预"
topic_confidence: 0.9212
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-ca486191146266c0"></a>
# WHOOP 算法公开度、Healthspan 白皮书与第三方金标准验证（Sleep、HRV 与血压合规边界）

2025-09-04 · WHOOP Inc. · Sensors · Sleep Advances · Physiol Rep · JMIR · 有来源缺口

[本地原件归档](../../../raw/ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55) · 固定材料版本 `digest-material-ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55@1` · [一手原站](https://assets.ctfassets.net/rbzqg6pelgqa/3ONehqJslbqxI7CQlwGjfT/36429d6f66940e1fd866a772ed5bfc93/WHOOP_2025_White_Paper_Healthspan__6_.pdf)

> [!IMPORTANT]
> 用户关注点（TG）：whoop有没有发paper介绍他们的算法？以及团队关于健康/免疫力的研究，找到之后收录到工作台

## 观点
- 观点：==WHOOP以商业黑盒叠加外围循证论文建立壁垒：夜间RHR/HRV趋势可用，但独立PSG显示WHOOP 4.0深睡高估+31.49分钟且清醒漏检近六成==。
- 定义：本文系统核查WHOOP算法公开分层、WHOOP Healthspan（健康寿命模型）数学架构、第三方PSG/ECG金标准误差与FDA监管边界。
- 背景与归属：综合WHOOP官方科研团队、CQUniversity赞助研究及安特卫普大学、俄亥俄州立大学/AFRL两项无资助独立研究与FDA公告。

## 旧范式痛点与工程基线对照
消费级可穿戴设备在长寿与健康（Health / HEALTH）追踪中长期面临“营销宣称高于临床精度”的工程瓶颈。腕部光电体积描记（PPG）极易受佩戴松动与运动伪影干扰，且主流厂商普遍将底层信号处理与商业打分封装为不透明黑盒。对照同期基线，早期腕带仅能输出基础步数与静态Heart Rate（心率，单位bpm），缺乏对Physiological（生理）恢复与长期Longevity（长寿）风险的统一度量；而竞品中，Oura Gen 3/4在指环端夜间静息心率与HRV一致性上已逼近心电金标准，Apple Watch S8与Fitbit Sense在多导睡眠（PSG）四阶段分期一致性上也分别达到κ=0.53与0.42。

- WHOOP的切入点与公开分层：WHOOP采取“底层传感与商业评分完全闭源、衍生医学与长寿模型半公开”的策略。其PPG抗运动伪影滤波、四阶段睡眠（Wake/Light/SWS/REM）神经网络权重、Recovery（0–100%恢复分）加权系数及Day Strain（0–21心血管负荷与心率储备换算函数）从未公开源码或参数表，论文中仅以proprietary algorithms一笔带过。
- 半公开建模层：在衍生应用层，WHOOP借同行评审Studies（临床与流行病学研究）及白皮书公开了统计框架——含2020年PLOS ONE 21天滞后基线COVID-19呼吸率GBDT五特征预警（阈值0.3）、2024年BMJ Open（NCT05809362）耶鲁房颤WARN方案，及2025年9月Buck Institute联合Healthspan（HEALTHSPAN）白皮书。
- 透明度代价转换：用户虽能验证高层流行病学方程，却无法审计底层PPG与睡眠分期误差向衰老评分的级联传导。

## 第三方金标准（PSG / ECG）实测对照与赞助落差
![WHOOP 睡眠分期、心率/HRV 金标准对照及透明度边界（2020–2025）](assets/whoop_validation_benchmark.svg)

梳理2020至2025年六项金标准对照实验可见，赞助实验室与无利益冲突独立实验室的结论存在显著分化：

| 研究与年份 | 机构与资助归属 | 硬件与金标准对照 | 实测关键Metrics（量化指标）与Values（实测值） | 复核与口径边界 |
| --- | --- | --- | --- | --- |
| Miller et al., J Sports Sci 2020 (PMID 32713257) | CQUniversity（早期合作组） | WHOOP 2.0 vs PSG（12人，86晚，手工录入就寝） | 两阶段一致率89%（κ=0.49，睡敏95%/醒特51%）；四阶段64%（κ=0.47，Light 62%/SWS 68%/REM 70%）；TST偏差+8.2±32.9 min | 手工录入就寝时间高估了自由生活自动入睡判定 |
| Bellenger et al., Sensors 2021 (PMC8160717) | 南澳大学+CQUniversity（WHOOP资助） | WHOOP PPG vs ECG（15次采样，Ln RMSSD） | HR偏差<=0.39±0.38%、LoA<=1.56%；Ln RMSSD偏差1.66±1.80%、LoA±5.93% | Ln RMSSD的LoA接近自身日常CV（3–13%）与SWC（1.5–6.5%） |
| Miller et al., Biosensors 2021 (PMC8226553) | CQUniversity（WHOOP资助） | WHOOP 3.0（自动 vs 手动）vs PSG（6人，54晚） | 自动两阶段86%（睡敏90%/醒特60%）、四阶段63%；自动模式低估SWS 15.5 min | 样本仅6名健康青年（23.0±2.2岁），缺中老年与失眠患者 |
| Miller et al., Sensors 2022 (PMC9412437) | CQUniversity（受WHOOP资助） | WHOOP 3.0 vs Apple S6/Oura Gen 2等 vs PSG/ECG（53人） | 两阶段86%（κ=0.44，醒敏56%）、四阶段60%（κ=0.44）；夜间HR偏差-0.3±1.0 bpm（ICC=0.99）、HRV偏差-4.5±3.9 ms（ICC=0.99） | 夜间HRV相关性优于Oura Gen 2（ICC=0.63），但SWS采样窗契合WHOOP口径 |
| Schyvens et al., Sleep Advances 2025 (PMC12038347) | 安特卫普大学（无WHOOP资助） | WHOOP 4.0（n=40）vs Apple S8/Fitbit等 vs PSG（总n=62，均龄46岁） | 四阶段κ=0.37±0.16（低于Apple S8 0.53、Fitbit 0.42）；睡敏93.58%、醒特40.13%；TST +24.46 min、N3深睡+31.49 min（92.08 vs 60.59）、REM +15.28、Light -28.54、Wake -24.50 | 独立大龄样本（BMI 28.8）暴露深睡高估约52%且漏检约60%夜间清醒 |
| Dial et al., Physiol Rep 2025 (PMC12367097) | 俄亥俄州立大学&AFRL（无资助） | WHOOP 4.0 vs Oura Gen 3/4/Garmin vs ECG（13人，536晚） | RHR：Oura Gen 4（CCC=0.98, MAPE 1.94%）优于WHOOP 4.0（CCC=0.91, MAPE 3.00%）；HRV：Oura Gen 4（CCC=0.99, MAPE 5.96%）优于WHOOP 4.0（CCC=0.94, MAPE 8.17%） | WHOOP辩称自身仅采末段慢波睡眠（PMC12701519），但自由生活仍受佩戴与伪影制约 |

- 腕部PPG抗运动伪影局限加单晚分期分类器闭源 → 在无资助大龄队列与动态训练场景下误差放大 → ==WHOOP 4.0独立PSG四阶段κ仅0.37、深睡高估+31.49分钟，抗阻相关度跌至0.383==（失效边界：夜间安静状态下个人长期RHR/HRV基准偏移仍具较高趋势参考性）。

## Healthspan 白皮书与 WHOOP Age 数学架构
2025年9月4日修订版Healthspan白皮书（与Buck Institute合作，CEO Eric Verdin作序，42页、101篇文献）首次完整披露了WHOOP Age（生物学等效年龄评估指标）与Pace of Aging（衰老速率指标，范围-1.0x至3.0x）的推导机制。

- Gompertz死亡率映射方程：基于Gompertz定律（20–25岁后人类全因死亡率MORTALITY / Mortality每8–10年翻倍，即每年上升约10%），模型将流行病学文献中的全因死亡RISK（相对风险比，Hazard Ratio即HR）直接换算为有效AGE（年龄差，Effective Age Delta）：t = ln(HR) / 0.1 = 10 × ln(HR)。
- 睡眠与运动Behavior（行为）输入：覆盖睡眠（规律度>=70%、时长7–9小时）与Exercise（运动，含年轻成人日步数8,000或60岁以上5,600、HR Zone 1–3每周70–100分钟、Zone 4–5每周7–10分钟、力量训练>=40分钟/周且2小时封顶，能耗常以代谢当量MET即静息耗氧倍数映射）。
- 体能Function（生理功能）输入：纳入VO2 MAX（最大摄氧量）、夜间静息心率RATE（男性<60 bpm/女性<64 bpm）以及手工或体脂秤录入的瘦体重比例（30岁基准男性>=80%/女性>=67%）。
- 窗口设计与SEM去共线性：WHOOP Age采用过去6个月滚动窗口，Pace of Aging则把最近30天均值向未来6个月外推；为防止VO2 Max与RHR等高相关变量重复加减年龄，团队基于会员真实协方差矩阵构建结构方程模型（SEM）进行权重修正。
- 自评健康分层（Digital WHOOP Labs，N=23,112）：自评poor（n=120）均值WHOOP Age Delta为+5.96岁，fair（n=1,056）+3.86岁，good（n=6,435）+0.47岁，very good（n=11,179）-2.83岁，excellent（n=4,322）-5.05岁（p<0.0001）。
- 慢病分层对照：无慢病者（n=18,266）均值-2.49岁，2型糖尿病（n=109）+3.75岁，2种及以上慢病（n=322）+3.79岁（p<0.001）。

- 观察性流行病学HR静态换算叠加30天短窗外推 → 短期高强度训练、差旅或感染即触发指标剧烈波动 → ==WHOOP Age仅反映行为与体能对死亡风险的统计映射，不可等同于剩余寿命预测或细胞衰老逆转==（失效边界：白皮书第37–38页明确未纳入饮食营养、社交连接与心理健康）。

## FDA 监管红线与行业合规演进
2025至2026年，无袖带血压与消费级睡眠追踪器成为医疗软件（SaMD）监管分水岭，对WHOOP商业化产生直接Impact（合规与产品冲击）：

- 2025-07-14 FDA警告信（MARCS-CMS 709755）：针对WHOOP 5.0 / MG推出的Blood Pressure Insights（BPI）无袖带血压估算，FDA认定官网“medical-grade”表述、三色阈值及绑定ECG高阶订阅档构成未获510(k)许可的二类医疗器械（同期Aktiia G0 K250415与Apple K250507均走510(k)）。
- 2026-01-06通用健康豁免修订：FDA更新《General Wellness: Policy for Low Risk Devices》（Docket FDA-2014-N-1039），明确光学血压监测若仅展示相对个人基线的健康趋势并删除“medical-grade”临床宣称，可落入低风险豁免范围（Karow, JMIR 2026, PMC12822547）。
- 睡眠追踪器行业妥协范式：2026年10月《Sleep Medicine》发布的World Sleep Society标准化规范（PMID 42869703）正式确立“允许前端算法维持商业闭源，但强制后端输出统一语义、元数据与质量置信标志”的行业共识。

## 交叉核查与口径边界
- 本工作台核查确认，早期CQUniversity三篇高分验证论文的一作Dean J. Miller岗位由WHOOP资助（论文COI明确披露），而2025年两项无资助独立研究（安特卫普大学、俄亥俄州立/AFRL）均录得更低的四阶段睡眠κ值与更高的HRV误差；抗阻训练动态场景下Støve 2022（n=29）亦证实划船与波比跳时心率相关度显著下滑。
- 本工作台推断，WHOOP的真实价值落在“个人长期夜间RHR/HRV基线偏移与行为规律性监控”，若将其单晚深睡分钟数、30天Pace of Aging波动或未经510(k)认证的光学血压读数视作临床诊断依据，均构成明显的越界误用。

---

## 原文摘录与一手信源存证

> The WHOOP Healthspan feature provides real-time insights into long-term health risks through WHOOP Age and Pace of Aging, based on all-cause mortality hazard ratios and the Gompertz Law of Mortality
> — 原文摘录，文字段落 1；证据 `digest-material-ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55-excerpt-1@2`

> Independent validation vs PSG showed WHOOP 4.0 4-stage kappa=0.37 +/- 0.16, sleep sensitivity 93.58%, wake specificity 40.13%, TST bias +24.46 min (p=0.010), deep sleep bias +31.49 min
> — 原文摘录，文字段落 2；证据 `digest-material-ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55-excerpt-2@2`

> Raw PPG filtering, 4-stage sleep scoring, Recovery (0-100%), and Day Strain (0-21) formulas remain proprietary closed-source algorithms.
> — 原文摘录，文字段落 3；证据 `digest-material-ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55-excerpt-3@1`

一手材料：

- The WHOOP Healthspan Feature: Advancing Personalized Longevity Insights with Wearable Data (Revised Sept 4, 2025) · WHOOP Inc. · Buck Institute for Research on Aging · [原站](https://assets.ctfassets.net/rbzqg6pelgqa/3ONehqJslbqxI7CQlwGjfT/36429d6f66940e1fd866a772ed5bfc93/WHOOP_2025_White_Paper_Healthspan__6_.pdf) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：Buck Institute for Research on Aging](../entities/labs/Buck%20Institute%20for%20Research%20on%20Aging.md) · [本地原件](../../../raw/e0adb43fd304d2e4206eea14278c9728fa1cf8e334fdb79b8a228176e66042cd)
  材料版本 `digest-material-e0adb43fd304d2e4206eea14278c9728fa1cf8e334fdb79b8a228176e66042cd@1`；获取方式 `official_pdf_archive`。
  > We wish to acknowledge our colleagues at WHOOP for their feedback and support throughout the development process. — PDF p.3
  > This white paper was made possible through the collaboration and support of the Buck Institute for Research on Aging. — PDF p.3
- A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and Heart Rate Variability in Healthy Adults (Sensors 2022) · Central Queensland University (MDPI Sensors) · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC9412437/) · [主体档案：MDPI](../entities/companies/MDPI.md) / [主体档案：Central Queensland University](../entities/labs/Central%20Queensland%20University.md) · [本地原件](../../../raw/44b222a143b1d1b32b86261807628c63cc7dbcc31dc83431bd21eb5314c059ca)
  材料版本 `digest-material-44b222a143b1d1b32b86261807628c63cc7dbcc31dc83431bd21eb5314c059ca@1`；获取方式 `pmc_eutils_xml`。
  > ## 1. Introduction Wearable technologies, or “wearables”, are devices that are worn on the body and provide physiological measures directly to smart devices (e.g., smartphones or tablets). — 原文提取
  > ## 2. Materials and Methods Fifty-three healthy young adults participated in the study (26 female, 27 male, mean ± SD age = 25.4 ± 5.9 years). — 原文提取
- A performance validation of six commercial wrist-worn wearable sleep-tracking devices for sleep stage scoring compared to polysomnography (Sleep Advances 2025) · University of Antwerp · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC12038347/) · [主体档案：University of Antwerp](../entities/labs/University%20of%20Antwerp.md) · [本地原件](../../../raw/0013005f823d1be0bf7d0d23b0900676149f469b55fda127df73c75ebf6cddb3)
  材料版本 `digest-material-0013005f823d1be0bf7d0d23b0900676149f469b55fda127df73c75ebf6cddb3@1`；获取方式 `pmc_eutils_xml`。
  > ## Methods All procedures contained herein were approved by the Ethics Committee of Antwerp University Hospital on April 3, 2023 (reference number 3126). Written consent was obtained from each participant prior to engagement. — 原文提取
  > ## Results With each lab visit, the research staff carefully synced and charged all the wearable devices in order to capture sleep data on the devices. — 原文提取
- Validation of nocturnal resting heart rate and heart rate variability in consumer wearables (Physiological Reports 2025) · The Ohio State University · AFRL · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/) · [主体档案：The Ohio State University](../entities/labs/The%20Ohio%20State%20University.md) · [本地原件](../../../raw/dc070a6e39722ca7afb587550557cd8b65d8869e1a98eec7dddeb63d6eb1577b)
  材料版本 `digest-material-dc070a6e39722ca7afb587550557cd8b65d8869e1a98eec7dddeb63d6eb1577b@1`；获取方式 `pmc_eutils_xml`。
  > ## INTRODUCTION Commercial wearable devices have become increasingly popular and useful for continuous monitoring of health metrics in recent years (Liguori et al., 2018; Newsome et al., 2024). — 原文提取
  > ## METHODS Participants were recruited via word of mouth among contractors and civilians at Wright‐Patterson Air Force Base (Ohio, USA), as well as university students and staff at The Ohio State University. — 原文提取
- Accurate comparison of wearables requires contextual equivalence (Physiological Reports 2025) · WHOOP Inc. · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC12701519/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：American Physiological Society](../entities/labs/American%20Physiological%20Society.md) · [本地原件](../../../raw/bd55ff4b23a3bbb2611bb1808882e76672e873c5803f489b5ce860a973e7b081)
  材料版本 `digest-material-bd55ff4b23a3bbb2611bb1808882e76672e873c5803f489b5ce860a973e7b081@1`；获取方式 `pmc_eutils_xml`。
  > Title: Accurate comparison of wearables requires contextual equivalence. — 原文提取
  > Affiliations: Department of Performance Science, WHOOP, Inc., Boston, Massachusetts, USA.; Department of Data Science, WHOOP, Inc., Boston, Massachusetts, USA. — 原文提取
- Wrist-Based Photoplethysmography Assessment of Heart Rate and Heart Rate Variability: Validation of WHOOP (Sensors 2021 / Correction 2022) · University of South Australia · Central Queensland University · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC8160717/) · [主体档案：MDPI](../entities/companies/MDPI.md) / [主体档案：Central Queensland University](../entities/labs/Central%20Queensland%20University.md) · [本地原件](../../../raw/5183196af5e2bc49b25e63decc412ec1e1b737b69653cae558961c5b80e66acb)
  材料版本 `digest-material-5183196af5e2bc49b25e63decc412ec1e1b737b69653cae558961c5b80e66acb@1`；获取方式 `pmc_eutils_xml`。
  > ## Abstract Heart rate (HR) and HR variability (HRV) infer readiness to perform exercise in athletic populations. Technological advancements have facilitated HR and HRV quantification via photoplethysmography (PPG). — 原文提取
  > ## 1. Introduction Resting heart rate (HR) quantification and monitoring have been common in exercise physiology research and practice for centuries \[1\]. — 原文提取
- A Validation Study of a Commercial Wearable Device to Automatically Detect and Estimate Sleep (Biosensors 2021) · Central Queensland University · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC8226553/) · [主体档案：MDPI](../entities/companies/MDPI.md) / [主体档案：Central Queensland University](../entities/labs/Central%20Queensland%20University.md) · [本地原件](../../../raw/857f502fa89a047633455e94426b1179f7bfc3c5a3a9b4daf59a7a2829b67cb1)
  材料版本 `digest-material-857f502fa89a047633455e94426b1179f7bfc3c5a3a9b4daf59a7a2829b67cb1@1`；获取方式 `pmc_eutils_xml`。
  > ## 1. Introduction Polysomnography (PSG) is the gold standard method of objectively assessing sleep \[1\]. However, PSG is expensive, time consuming and impractical in some field settings \[2\]. — 原文提取
  > ## 2. Methods Six healthy, young adults (male: n = 3; female: n = 3; age: 23.0 ± 2.2 yr; height: 170.5 ± 7.2 cm; weight: 65.8 ± 3.6 kg) participated in this study. — 原文提取
- Observational study protocol for an arrhythmia notification feature (BMJ Open 2024) · Yale School of Medicine · WHOOP Inc. · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC11149124/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：Yale School of Medicine](../entities/labs/Yale%20School%20of%20Medicine.md) · [本地原件](../../../raw/2f19f4c8c74e3e7d2fb9e47f78fc61b53166259efb7b4a46ad498cfc08638ed7)
  材料版本 `digest-material-2f19f4c8c74e3e7d2fb9e47f78fc61b53166259efb7b4a46ad498cfc08638ed7@1`；获取方式 `pmc_eutils_xml`。
  > ## Abstract Screening for atrial fibrillation (AF) in the general population may help identify individuals at risk, enabling further assessment of risk factors and institution of appropriate treatment. — 原文提取
  > ## Methods and analysis Participants in this prospective, open-label, remotely recruiting, pragmatic study will be enrolled from among patients attending Yale associated healthcare sites. — 原文提取
- WHOOP, There It Is: Lessons From WHOOP's FDA Warning Letter (JMIR 2026) · JMIR Publications · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC12822547/) · [主体档案：JMIR Publications](../entities/companies/JMIR%20Publications.md) · [本地原件](../../../raw/fc3ba46b9851a0ef25df821da7d86e9262d8c1e43f1d521e93818c4065c1442d)
  材料版本 `digest-material-fc3ba46b9851a0ef25df821da7d86e9262d8c1e43f1d521e93818c4065c1442d@1`；获取方式 `pmc_html_extract`。
  > WHOOP, There It Is: Lessons From WHOOP’s FDA Warning Letter - PMC Skip to main content An official website of the United States government Here's how you know Here's how you know Official websites use .gov A .gov website belongs to an official government organization in the United States. — 原文提取
- A validation study of the WHOOP strap against polysomnography to assess sleep (J Sports Sci 2020) · Central Queensland University · [原站](https://pubmed.ncbi.nlm.nih.gov/32713257/) · [主体档案：Central Queensland University](../entities/labs/Central%20Queensland%20University.md) · [本地原件](../../../raw/d17bcef238583e17487062bdb750ea1ce1d2b803d9b1cb977b667196e7b272a8)
  材料版本 `digest-material-d17bcef238583e17487062bdb750ea1ce1d2b803d9b1cb977b667196e7b272a8@1`；获取方式 `pubmed_eutils_xml`。
  > Title: A validation study of the WHOOP strap against polysomnography to assess sleep. — 原文提取
  > The aim of the study was to compare the WHOOP strap - a wearable device that estimates sleep based on measures of movement and heart rate derived from actigraphy and photoplethysmography, respectively. — 原文提取

归属与范围：已系统检索并核验 WHOOP Healthspan 42 页官方白皮书（2025-09-04 修订版）、CQUniversity 赞助验证系列（2020–2022）、独立第三方 PSG/ECG 验证（Schyvens 2025, Dial 2025）、WHOOP 回应（Grosicki 2025）、WARN 房颤协议（BMJ Open 2024）及 FDA 警告信复盘（JMIR 2026）。明确区分开源公式与闭源商业黑盒边界。

来源缺口：

- `not_disclosed`：WHOOP 未在任何同行评审论文或白皮书中公开 PPG 脉搏波抗运动伪影滤波器系数、四阶段睡眠神经网络分类权重、Recovery (0-100%) 加权公式及 Day Strain (0-21) 心血管负荷换算公式。 [线索](https://assets.ctfassets.net/rbzqg6pelgqa/3ONehqJslbqxI7CQlwGjfT/36429d6f66940e1fd866a772ed5bfc93/WHOOP_2025_White_Paper_Healthspan__6_.pdf)
- `unavailable`：Miller et al. (J Sports Sci 2020, PMID 32713257) 与 Støve et al. (J Sports Sci 2022, PMID 36803578) 期刊全文受 Taylor & Francis 付费墙限制，当前以 PubMed 官方摘要与统计点估计为准。 [线索](https://pubmed.ncbi.nlm.nih.gov/32713257/)

[返回赛道总览](../赛道总览.md#digest-ca486191146266c0) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
