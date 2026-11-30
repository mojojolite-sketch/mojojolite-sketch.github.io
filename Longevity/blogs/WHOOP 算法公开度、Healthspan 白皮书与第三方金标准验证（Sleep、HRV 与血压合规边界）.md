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
---

<a id="digest-ca486191146266c0"></a>
# WHOOP 算法公开度、Healthspan 白皮书与第三方金标准验证（Sleep、HRV 与血压合规边界）

2025-09-04 · WHOOP Inc. · Sensors · Sleep Advances · Physiol Rep · JMIR · 有来源缺口

[本地原件归档](../../../raw/ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55) · 固定材料版本 `digest-material-ca486191146266c0e70fdc2f07fe66729f9de83e74167cfb17855c0221e2cd55@1` · [一手原站](https://assets.ctfassets.net/rbzqg6pelgqa/3ONehqJslbqxI7CQlwGjfT/36429d6f66940e1fd866a772ed5bfc93/WHOOP_2025_White_Paper_Healthspan__6_.pdf)

> [!IMPORTANT]
> 用户关注点（TG）：whoop有没有发paper介绍他们的算法？以及团队关于健康/免疫力的研究，找到之后收录到工作台

## 针对性追查与回应

- ==核心结论==：WHOOP 从未开源其商业核心指标（四阶段睡眠分期分类器、PPG 原始脉冲滤波、Recovery 恢复度 0–100% 权重与 Day Strain 0–21 心血管负荷公式），但在「可拆解建模方法」与「金标准临床对照」两层公开发表了大量同行评审论文与白皮书：其一，2025 年 9 月修订版 Healthspan 白皮书（与 Buck Institute 合作）完整披露了 WHOOP Age 与 Pace of Aging 的 Gompertz 全因死亡率转换公式（t = 10 * ln(HR)）及结构方程模型（SEM）去共线性修正；其二，2020 年 PLOS ONE 论文公开了基于 21 天滞后中位数基线的 COVID-19 夜间呼吸率 GBDT 五特征预警算法；其三，2020–2025 年第三方实验室（CQUniversity、University of Antwerp、Ohio State/AFRL）的多项 PSG 与 ECG 对照试验证明，WHOOP 在夜间安静状态下 RHR/HRV 具备可用趋势精度（WHOOP 3.0 夜间 HRV ICC = 0.99，WHOOP 4.0 夜间 HRV CCC = 0.94、MAPE = 8.17%），但四阶段睡眠分期精度有限（WHOOP 4.0 独立 PSG κ = 0.37，深睡被系统性高估 +31.49 min），且 2025 年 7 月 Blood Pressure Insights 因宣称「medical-grade insights」收到 FDA 警告信。
- 交叉档案：[WHOOP 健康与免疫力、呼吸率预警与衰老队列导读](WHOOP%20%E5%9B%A2%E9%98%9F%E5%81%A5%E5%BA%B7%E4%B8%8E%E5%85%8D%E7%96%AB%E5%8A%9B%E7%A0%94%E7%A9%B6%EF%BC%9A%E5%A4%9C%E9%97%B4%E5%91%BC%E5%90%B8%E7%8E%87%E6%84%9F%E6%9F%93%E9%A2%84%E8%AD%A6%EF%BC%88COVID-19%EF%BC%89%E3%80%81%E7%96%AB%E8%8B%97%E5%85%8D%E7%96%AB%E5%8F%8D%E5%BA%94%E4%B8%8E%E8%A1%B0%E8%80%81%E9%98%9F%E5%88%97.md) · [WHOOP 公司研究主稿](../whoop/research.md)

#### 1. 口径与利益披露及算法公开度分层

- 口径与利益披露（商业动机与资助归属）：WHOOP 官方研究由内部 Performance Science / Research, Algorithms & Data 团队（SVP Emily R. Capodilupo、David M. Presby、Gregory J. Grosicki、Torey Lee 等）主导或资助。早期的三篇核心验证研究（Miller et al., J Sports Sci 2020；Bellenger et al., Sensors 2021；Miller et al., Biosensors 2021 与 Sensors 2022）均由澳大利亚 Central Queensland University（CQUniversity）睡眠实验室执行，第一作者 Dean J. Miller 的研究岗位直接由 WHOOP Inc. 赞助（部分数据采集后签署资助，论文 COI 明确披露）。与之对照，2025 年发表的两项最新对照研究——比利时 University of Antwerp 团队（Schyvens et al., Sleep Advances 2025）与美国 Ohio State University / 空军研究实验室（Dial et al., Physiological Reports 2025）——均无 WHOOP 资助与利益冲突声明。
- 本工作台核查（算法开源 vs 黑盒边界）：✅ 已核查全文确认，WHOOP 在公开文献中采取「底层传感与商业评分闭源、衍生医学/长寿模型半公开」策略：
  1. 完全闭源黑盒：PPG 脉搏波抗运动伪影滤波器、四阶段睡眠（Wake/Light/SWS/REM）神经网络/机器学习分类权重、Recovery（0–100% 绿黄红恢复分）中 HRV/RHR/睡眠/呼吸率的精确加权系数、以及 Day Strain（0–21 对数心血管负荷）与 Heart Rate Reserve 换算函数，均未在任何论文中公开源码或参数表；现有论文仅用「proprietary algorithms」一笔带过。
  2. 公开统计/特征架构：2025 年 9 月修订版 Healthspan 白皮书公开了 WHOOP Age 与 Pace of Aging 的流行病学转换方程；2020 年 PLOS ONE 公开了呼吸率感染检测的 5 个特征工程定义及 GBDT 分类阈值（0.3）；2024 年 BMJ Open（NCT05809362）公开了心房颤动预警算法 WARN 的临床验证方案。

#### 2. 核心算法建模与第三方金标准（PSG / ECG）实测对照

![WHOOP 睡眠分期、心率/HRV 金标准对照及透明度边界（2020–2025）](assets/whoop_validation_benchmark.svg)

##### 2.1 睡眠分期与夜间心率/HRV：赞助实验室 vs 独立第三方落差

| 研究与年份 | 机构与资助归属 | 硬件与金标准对照 | 实测关键指标与误差 | 本工作台复核与边界标注 |
| --- | --- | --- | --- | --- |
| Miller et al., J Sports Sci 2020 (PMID 32713257) | CQUniversity（早期研究组） | WHOOP 2.0 vs PSG（12 名成人，86 晚，人工输入就寝时间） | 两阶段（睡/醒）一致率 89%、睡眠敏感度 95%、清醒特异度 51%、κ = 0.49；四阶段一致率 64%、κ = 0.47（Light 62%、SWS 68%、REM 70%）；TST 偏差 +8.2 +/- 32.9 min | ⚠️ 人工输入就寝时间高估了真实自由生活下的自动入睡判定表现。 |
| Bellenger et al., Sensors 2021 & Erratum 2022 (PMC8160717) | Univ. of South Australia + CQUniversity（WHOOP 资助 Miller 岗位） | WHOOP PPG vs ECG（15 次采样，Ln RMSSD） | HR 偏差 <= 0.39 +/- 0.38%、LoA <= 1.56%（低于 CV 10–11%）；Ln RMSSD 偏差 1.66 +/- 1.80%、LoA +/- 5.93% | ⚠️ Ln RMSSD 的 LoA（+/- 5.93%）已接近或超过自身日常 CV（3–13%）与 SWC（1.5–6.5%），单次读数需结合个人基线解释。 |
| Miller et al., Biosensors 2021 (PMC8226553) | CQUniversity（WHOOP 资助 Miller 岗位） | WHOOP 3.0（自动 vs 手动）vs Actical vs PSG（6 人，54 晚） | 自动检测两阶段一致率 86%、睡眠敏感度 90%、清醒特异度 60%、四阶段一致率 63%；自动模式低估 SWS 15.5 min | ⚠️ 样本仅 6 名健康年轻人（23.0 +/- 2.2 岁），无法覆盖中老年、失眠或心律失常患者。 |
| Miller et al., Sensors 2022 (PMC9412437) | CQUniversity（实验室受 WHOOP 经费与设备支持） | WHOOP 3.0 vs Apple Watch S6 / Garmin 245 / Polar / Oura Gen 2 / Somfit vs PSG & ECG（53 名成人，单晚） | WHOOP 3.0 两阶段 86%（κ = 0.44，清醒敏感度 56%）、四阶段 60%（κ = 0.44，Light 58%、Deep 62%、REM 66%）；夜间 HR 偏差 -0.3 +/- 1.0 bpm（ICC = 0.99）、HRV RMSSD 偏差 -4.5 +/- 3.9 ms（ICC = 0.99） | ✅ 与 Oura Gen 2（两阶段 89% κ = 0.51，四阶段 61% κ = 0.43，HRV ICC = 0.63）相比，WHOOP 3.0 在该实验室内夜间 HRV 相关性显著占优；⚠️ 但该研究在 SWS 窗口对齐方面天然契合 WHOOP 定义。 |
| Schyvens et al., Sleep Advances 2025 (PMC12038347) | University of Antwerp（无 WHOOP 资助） | WHOOP 4.0（n=40）vs Fitbit Sense / Charge 5 / Apple Watch S8 / Garmin / Withings vs PSG（总 n=62，平均 46.0 岁） | WHOOP 4.0 四阶段 κ = 0.37 +/- 0.16（低于 Apple Watch S8 的 0.53 与 Fitbit Sense 的 0.42）；睡眠敏感度 93.58%、清醒特异度 40.13%；TST 高估 +24.46 min（p = 0.010）、Deep（N3）高估 +31.49 min（PSG 60.59 vs WHOOP 92.08 min，p < 0.001）、REM +15.28 min、Light -28.54 min、Wake -24.50 min | ✅ 独立大龄样本（均龄 46 岁，BMI 28.8）首次暴露 WHOOP 4.0 显著高估深睡（约 52%）且漏检约 60% 夜间清醒时间（Wake 识别率 40.13%）。 |
| Dial et al., Physiol Rep 2025 (PMC12367097) | Ohio State Univ. & AFRL（无利益冲突） | WHOOP 4.0 vs Oura Gen 3 / Gen 4 vs Garmin Fenix 6 / Polar vs ECG（13 人，536 晚） | RHR：Oura Gen 4（CCC = 0.98, MAPE = 1.94%）与 Gen 3（CCC = 0.97, MAPE = 1.67%）优于 WHOOP 4.0（CCC = 0.91, MAPE = 3.00%）；HRV：Oura Gen 4（CCC = 0.99, MAPE = 5.96%）优于 WHOOP 4.0（CCC = 0.94, MAPE = 8.17%） | ⚠️ WHOOP 随后在 Physiol Rep 2025（Grosicki & Presby, PMC12701519）发表学术辩护，指出 Dial 2025 用整晚 ECG 均值对照 WHOOP 仅在末段慢波睡眠（SWS）采样的口径差异；❌ 本工作台推断：即便口径不同，日常用户更常遭遇佩戴松动与运动伪影，抗阻训练中 Støve 2022（PMID 36803578, n=29）已实测 WHOOP 3.0 在坐姿划船与波比跳时与 Polar H10 相关度降至 rho > 0.383。 |

##### 2.2 Healthspan 白皮书（2025-09 修订）：WHOOP Age 与 Pace of Aging 建模拆解

- 数学模型与 9 项输入：WHOOP 联合 Buck Institute for Research on Aging（CEO Eric Verdin 撰写序言）于 2025 年发布、2025-09-04 修订的白皮书（42 页，101 篇参考文献）披露，WHOOP Age 将长寿研究中的「全因死亡率风险比（Hazard Ratio, HR）」依据 Gompertz 死亡率定律（20–25 岁后死亡风险每 8–10 年翻倍，即每年上升约 10%）转化为「有效年龄差（Effective Age Delta）」：t = ln(eb) / ln(ec) = ln(HR) / 0.1 = 10 * ln(HR)。模型横跨睡眠（Sleep Consistency >= 70%、Sleep Duration 7–9 小时）、运动（每日步数年轻成人 8,000 / 60 岁以上 5,600、HR Zone 1–3 每周 70–100 分钟、Zone 4–5 每周 7–10 分钟、力量训练 >= 40 分钟/周且在 2 小时封顶）与体能（VO2 Max、夜间 RHR 男性 < 60 bpm / 女性 < 64 bpm、手工或体脂秤输入的瘦体重比例 Lean Body Mass 30 岁基准男性 >= 80% / 女性 >= 67%）共 9 项指标。WHOOP Age 使用过去 6 个月滚动窗口，Pace of Aging（-1.0x 至 3.0x）则将最近 30 天均值向未来 6 个月外推。
- 协方差去重与内部问卷验证：为避免 VO2 Max 与 RHR 等高相关指标被重复加减年龄，团队基于会员真实协方差矩阵构建结构方程模型（SEM）计算调整系数。2025 年春季在 Digital WHOOP Labs 开展的横断面问卷（Health History Questionnaire，主观健康评分共 N = 23,112）显示：自评健康为 poor（n = 120）者平均 WHOOP Age Delta 为 +5.96 岁，fair（n = 1,056）为 +3.86 岁，good（n = 6,435）为 +0.47 岁，very good（n = 11,179）为 -2.83 岁，excellent（n = 4,322）为 -5.05 岁（p < 0.0001）；慢病分层中，无慢病者（n = 18,266）均值 -2.49 岁，2 型糖尿病（n = 109）为 +3.75 岁，2 种及以上慢病（n = 322）为 +3.79 岁（p < 0.001）。
- ✅ 本工作台核查（Healthspan 模型局限）：白皮书第 37–38 页坦承三项根本约束——其一，所有 HR 源自观察性流行病学文献而非干预性因果 RCT；其二，模型未纳入营养饮食、社交连接与心理健康；其三，WHOOP Age 是风险比映射而非剩余寿命预测（引用 Pang & Hanley 2021）。此外，Pace of Aging 仅基于 30 天窗口，短期高强度训练周期、跨时区差旅或急性感染即可引起指标剧烈波动，不宜误读为细胞衰老速度在数周内发生实质逆转。

#### 3. 赛道横向对比与 FDA 监管合规边界

- 穿戴设备算法透明与监管分水岭（2025–2026）：
  1. 医疗软件（SaMD）红线：2025-07-14 FDA 向 WHOOP 发出正式警告信（MARCS-CMS 709755），指出 WHOOP 5.0 / WHOOP MG 推出的「Blood Pressure Insights（BPI）」无袖带血压估算功能因在官网使用「medical-grade health & performance insights」措辞、使用绿黄橙三色阈值并将该功能绑定在含 ECG 医疗功能的最高订阅档，构成未获 510(k) 许可的二类医疗器械（同期 Aktiia G0 K250415 与 Apple 高血压通知 K250507 均走了 FDA 510(k) 通道）。直至 2026-01-06 FDA 修订《General Wellness: Policy for Low Risk Devices》（Docket FDA-2014-N-1039），明确光学血压监测若仅展示相对个人基线的健康信息且删除「medical-grade」临床声明，可落入通用健康豁免范围（Karow, JMIR 2026, PMC12822547）。
  2. 临床心律验证路径：在房颤（AFib）监测领域，WHOOP 与 Yale School of Medicine 合作在 BMJ Open（2024, NCT05809362）发表了 WARN 算法 7 天穿戴对照 BioTel ePatch 心电贴片的前瞻性协议，走规范临床验证路线；而在 2026 年 10 月发表于 Sleep Medicine 的 World Sleep Society 消费级睡眠追踪器标准化规范（PMID 42869703）中，学术界正式确立了「允许前端算法保持商业闭源、但强制后端输出统一语义、元数据与质量置信标志」的行业妥协范式。

### 观点与可反驳条件

- ==观点==：WHOOP 的学术论文体系本质上是「商业黑盒外围的循证护城河」——它通过大量发表睡眠/心率金标准对照、新冠呼吸率预警与百万级队列文章确立科学可信度，但核心产品壁垒（PPG 滤波、四阶段睡眠权重、Recovery 与 Strain 商业公式）从未开源；实证上，WHOOP 适合追踪「个人长期夜间 RHR/HRV 基准偏移与行为规律性」，但不具备单晚精细睡眠分期（尤其深睡高估 +31.5 min、清醒漏检近六成）或无临床验证血压诊断的替代价值。
- ==推翻条件==：
  1. ① 核心算法公开与无资助复现条件：若 WHOOP 在同行评审期刊公开 Recovery（0–100%）与 Strain（0–21）的完整数学权重及四阶段睡眠分类模型参数，且在 >= 100 名跨年龄段受试者（含失眠/心血管患者）的独立无资助 PSG 对照中将 WHOOP 4.0/5.0 四阶段睡眠 Cohen's κ 提升至 >= 0.70、深睡与清醒偏差均收敛至 +/- 10 分钟以内，则本文关于「商业黑盒与单晚分期失真」的判断将被推翻。
  2. ② Healthspan 纵向硬终点验证条件：若 WHOOP 与 Buck Institute 完成不少于 5 年的前瞻性纵向队列随访，证实 WHOOP Age Delta 的个体内下降（如 -3 岁）在独立于基线年龄与慢病史后，能以与表观遗传时钟（如 GrimAge/DunedinPACE）或血浆炎症标志物（hs-CRP、IL-6）同等级的预测效力降低真实临床住院率或全因死亡率，则本文对 Healthspan「仅为流行病学风险比静态映射」的边界限定需上调为纵向生物标志物。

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
- A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and Heart Rate Variability in Healthy Adults (Sensors 2022) · Central Queensland University (MDPI Sensors) · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC9412437/) · [主体档案：Central Queensland University](../entities/labs/Central%20Queensland%20University.md) / [主体档案：MDPI](../entities/companies/MDPI.md) · [本地原件](../../../raw/44b222a143b1d1b32b86261807628c63cc7dbcc31dc83431bd21eb5314c059ca)
  材料版本 `digest-material-44b222a143b1d1b32b86261807628c63cc7dbcc31dc83431bd21eb5314c059ca@1`；获取方式 `pmc_eutils_xml`。
  > ## 1. Introduction Wearable technologies, or “wearables”, are devices that are worn on the body and provide physiological measures directly to smart devices (e.g., smartphones or tablets). — 原文提取
  > ## 2. Materials and Methods Fifty-three healthy young adults participated in the study (26 female, 27 male, mean ± SD age = 25.4 ± 5.9 years). — 原文提取
- A performance validation of six commercial wrist-worn wearable sleep-tracking devices for sleep stage scoring compared to polysomnography (Sleep Advances 2025) · University of Antwerp · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC12038347/) · [主体档案：University of Antwerp](../entities/labs/University%20of%20Antwerp.md) · [本地原件](../../../raw/0013005f823d1be0bf7d0d23b0900676149f469b55fda127df73c75ebf6cddb3)
  材料版本 `digest-material-0013005f823d1be0bf7d0d23b0900676149f469b55fda127df73c75ebf6cddb3@1`；获取方式 `pmc_eutils_xml`。
  > ## Methods All procedures contained herein were approved by the Ethics Committee of Antwerp University Hospital on April 3, 2023 (reference number 3126). Written consent was obtained from each participant prior to engagement. — 原文提取
  > ## Results With each lab visit, the research staff carefully synced and charged all the wearable devices in order to capture sleep data on the devices. — 原文提取
- Validation of nocturnal resting heart rate and heart rate variability in consumer wearables (Physiological Reports 2025) · The Ohio State University · AFRL · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/) · [主体档案：The Ohio State University](../entities/labs/The%20Ohio%20State%20University.md) · [本地原件](../../../raw/dc070a6e39722ca7afb587550557cd8b65d8869e1a98eec7dddeb63d6eb1577b)
  材料版本 `digest-material-dc070a6e39722ca7afb587550557cd8b65d8869e1a98eec7dddeb63d6eb1577b@1`；获取方式 `pmc_eutils_xml`。
  > ## INTRODUCTION Commercial wearable devices have become increasingly popular and useful for continuous monitoring of health metrics in recent years (Liguori et al., 2018; Newsome et al., 2024). — 原文提取
  > ## METHODS Participants were recruited via word of mouth among contractors and civilians at Wright‐Patterson Air Force Base (Ohio, USA), as well as university students and staff at The Ohio State University. — 原文提取
- Accurate comparison of wearables requires contextual equivalence (Physiological Reports 2025) · WHOOP Inc. · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC12701519/) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) / [主体档案：WHOOP Support](../entities/companies/WHOOP%20Support.md) / [主体档案：American Physiological Society](../entities/labs/American%20Physiological%20Society.md) · [本地原件](../../../raw/bd55ff4b23a3bbb2611bb1808882e76672e873c5803f489b5ce860a973e7b081)
  材料版本 `digest-material-bd55ff4b23a3bbb2611bb1808882e76672e873c5803f489b5ce860a973e7b081@1`；获取方式 `pmc_eutils_xml`。
  > Title: Accurate comparison of wearables requires contextual equivalence. — 原文提取
  > Affiliations: Department of Performance Science, WHOOP, Inc., Boston, Massachusetts, USA.; Department of Data Science, WHOOP, Inc., Boston, Massachusetts, USA. — 原文提取
- Wrist-Based Photoplethysmography Assessment of Heart Rate and Heart Rate Variability: Validation of WHOOP (Sensors 2021 / Correction 2022) · University of South Australia · Central Queensland University · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC8160717/) · [主体档案：Central Queensland University](../entities/labs/Central%20Queensland%20University.md) / [主体档案：MDPI](../entities/companies/MDPI.md) · [本地原件](../../../raw/5183196af5e2bc49b25e63decc412ec1e1b737b69653cae558961c5b80e66acb)
  材料版本 `digest-material-5183196af5e2bc49b25e63decc412ec1e1b737b69653cae558961c5b80e66acb@1`；获取方式 `pmc_eutils_xml`。
  > ## Abstract Heart rate (HR) and HR variability (HRV) infer readiness to perform exercise in athletic populations. Technological advancements have facilitated HR and HRV quantification via photoplethysmography (PPG). — 原文提取
  > ## 1. Introduction Resting heart rate (HR) quantification and monitoring have been common in exercise physiology research and practice for centuries \[1\]. — 原文提取
- A Validation Study of a Commercial Wearable Device to Automatically Detect and Estimate Sleep (Biosensors 2021) · Central Queensland University · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC8226553/) · [主体档案：Central Queensland University](../entities/labs/Central%20Queensland%20University.md) / [主体档案：MDPI](../entities/companies/MDPI.md) · [本地原件](../../../raw/857f502fa89a047633455e94426b1179f7bfc3c5a3a9b4daf59a7a2829b67cb1)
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
