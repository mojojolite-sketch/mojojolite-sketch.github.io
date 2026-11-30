# WHOOP · 算法透明度、金标准验证与健康/免疫研究档案

[返回 Longevity 赛道总览](../赛道总览.md) · [主体档案：WHOOP Inc.](../entities/companies/WHOOP%20Inc..md) · [单篇导读索引](../blogs/README.md)

## 1. 公司与研究主体定位

WHOOP Inc.（Boston, MA）定位为无屏幕全天候生理监测与订阅制健康管理平台，核心研究部门包括 Department of Research, Algorithms, and Data Science（SVP Emily R. Capodilupo）及 Department of Performance Science and Health Outcomes（Gregory J. Grosicki、Kristen E. Holmes 等）。本档案依据工作区 `/w` 公司研究循环建立，汇总一手白皮书、同行评审期刊全文与官方摘要，回答两大核心问题：

1. WHOOP 是否公开发表介绍其算法的论文？商业黑盒与公开模型的精确边界在哪里？
2. WHOOP 团队在「健康、免疫力与疾病预警」方向产出了哪些同行评审研究，真实实证强度与局限性是什么？

核心导读入口：
- [算法篇：WHOOP 算法公开度、Healthspan 白皮书与第三方金标准验证（Sleep、HRV 与血压合规边界）](../blogs/WHOOP%20%E7%AE%97%E6%B3%95%E5%85%AC%E5%BC%80%E5%BA%A6%E3%80%81Healthspan%20%E7%99%BD%E7%9A%AE%E4%B9%A6%E4%B8%8E%E7%AC%AC%E4%B8%89%E6%96%B9%E9%87%91%E6%A0%87%E5%87%86%E9%AA%8C%E8%AF%81%EF%BC%88Sleep%E3%80%81HRV%20%E4%B8%8E%E8%A1%80%E5%8E%8B%E5%90%88%E8%A7%84%E8%BE%B9%E7%95%8C%EF%BC%89.md)
- [健康与免疫篇：WHOOP 团队健康与免疫力研究：夜间呼吸率感染预警（COVID-19）、疫苗免疫反应与衰老队列](../blogs/WHOOP%20%E5%9B%A2%E9%98%9F%E5%81%A5%E5%BA%B7%E4%B8%8E%E5%85%8D%E7%96%AB%E5%8A%9B%E7%A0%94%E7%A9%B6%EF%BC%9A%E5%A4%9C%E9%97%B4%E5%91%BC%E5%90%B8%E7%8E%87%E6%84%9F%E6%9F%93%E9%A2%84%E8%AD%A6%EF%BC%88COVID-19%EF%BC%89%E3%80%81%E7%96%AB%E8%8B%97%E5%85%8D%E7%96%AB%E5%8F%8D%E5%BA%94%E4%B8%8E%E8%A1%B0%E8%80%81%E9%98%9F%E5%88%97.md)

![WHOOP 算法透明度与健康免疫研究本体逻辑图](ontology.svg)

## 2. 算法公开度分层：闭源商业黑盒 vs 公开数学模型

WHOOP 采取「核心产品评分闭源、衍生医学与衰老模型半公开」的策略：

| 算法层级 | 公开状态 | 已披露技术细节与一手出处 | 核查结论与工程边界 |
| --- | --- | --- | --- |
| PPG 抗运动伪影滤波与特征提取 | 闭源黑盒 | 仅在 Bellenger et al., Sensors 2021 (PMC8160717) 作为黑盒输出对照 ECG 与 Kubios 滤波 | 夜间安静状态下 WHOOP 3.0 HR 偏差 -0.3 +/- 1.0 bpm (ICC=0.99)、HRV RMSSD 偏差 -4.5 +/- 3.9 ms (ICC=0.99)；但抗阻训练等动态运动中相关度急剧衰减（Støve 2022 坐姿划船/波比跳 rho > 0.383） |
| 睡眠自动检测与四阶段睡眠分期 | 闭源黑盒 | 未公开分类器权重；经 Miller 2020/2021/2022（CQUniversity 赞助实验室）与 Schyvens 2025（University of Antwerp 独立实验室，PMC12038347）PSG 对照 | 独立高校 PSG 对照暴露 WHOOP 4.0 四阶段 κ = 0.37 +/- 0.16（低于 Apple Watch S8 0.53 与 Fitbit Sense 0.42），清醒特异度仅 40.13%，深睡被高估 +31.49 min (p < 0.001) |
| Recovery (0–100%) 与 Day Strain (0–21) | 闭源黑盒 | 仅定性说明 Recovery 综合 HRV/RHR/睡眠/呼吸率、Strain 基于心率储备对数累计 | 未有任何同行评审论文公布其权重系数或转换方程，无法独立复现 |
| COVID-19 夜间呼吸率预警算法 | 方法公开 | Miller, Capodilupo et al., PLOS ONE 2020 (PMC7728254) | 公开 21 天滞后中位数基线（-21 至 -7 天）构造的 5 个时序特征、GBDT 分类器及 0.30 阈值；但仅捕获一般下呼吸道/急性应激，COVID 阴性症状组误报率达 34.2% |
| Healthspan (WHOOP Age / Pace of Aging) | 框架公式公开 | 2025-09-04 修订版 42 页白皮书（与 Buck Institute 合作） | 公开 Gompertz 全因死亡率换算方程 t = 10 * ln(HR)、9 项指标阈值及 SEM 去共线方法；依赖观察性 HR 且尚未完成长期硬终点纵向验证 |
| 心律失常 WARN 与无袖带血压 BPI | 临床/监管受限 | WARN 方案发于 BMJ Open 2024 (NCT05809362, Yale 合作)；BPI 因「medical-grade」宣传于 2025-07-14 收 FDA 警告信 (MARCS-CMS 709755)，2026-01-06 FDA 修订通用健康豁免指南 (JMIR 2026, PMC12822547) | 明确划分「通用健康信息披露」与「需 510(k) 许可的医疗诊断」红线 |

## 3. 健康与免疫力研究证据链汇总

1. 急性感染与呼吸系统预警：
   - 25,000 名健康会员 750,000 晚基线证明夜间呼吸率（15.53 +/- 1.42 rpm）个体内 CV 仅 3.28%，显著低于 RHR（8.60%）与 HRV（27.20%）（PLOS ONE 2020, PMC7728254）。
   - 271 名有症状测试者中，症状前 2 天识别 20%、第 3 天识别 80%（6 天全勤验证子集 n = 10），但同期 COVID 阴性有症状子集（n = 79）触发率达 34.2%。
   - Florida State Univ. 独立队列（Rentería et al., Sports Health 2024, PMC10333556, n = 14 NCAA 女运动员）复现了呼吸率提前 3 天升高（p = 0.02）、RHR/HRV 提前 1 天偏移的先后顺序。
2. 疫苗免疫激活生理代价：
   - Presby & Capodilupo（J Appl Physiol 2022, PMC8816631, N = 69,619）量化了 4 款新冠疫苗后第 1 晚自主神经偏移（Moderna 第 2 针 RHR +15.1%、HRV -15.1%、RR +5.7%），且自报无症状者仍出现显著 RHR 升高（β = +0.8, p < 0.001），说明可穿戴指标可捕获亚临床免疫激活。
3. 慢性压力、代谢减重与医疗理赔关联：
   - 自由生活压力（PLOS ONE 2023, PMC10237460）：高压力工作结束后 90–300 分钟 HRV 仍被压低。
   - 心理健康大样本（JMIR 2025, PMC12310073, N = 181,574）：交叉滞后显示高压力先于 RHR/RR 升高及 HRV 下降。
   - 减重与代谢改善（Front Digit Health 2026, PMC13793530, N = 31,126）：减重 >= 5% 者第 12 周 HRV +2.78 ms、RHR -1.75 bpm。
   - 夜间 HRV-CV 与雇主医疗理赔（AJP Heart 2026 PMID 41309064；JMIR Form Res 2026 PMC13717263, N = 80）：7 天 HRV-CV 至少需 5 晚测量（ICC >= 0.80）；低睡眠/低运动达标四分位组医疗理赔支出高约 12 倍。

## 4. 关键研究缺口与待核查问题

1. 核心闭源黑盒：Recovery 与 Day Strain 权重未在同行评审文献公开。
2. 血液免疫/炎症直连缺口：WHOOP 全部队列均缺少同期血液 hs-CRP、IL-6、SAA1 或抗体滴度检测，自主神经偏移仍属于间接生理代理。
3. 纵向衰老终点缺口：Healthspan 白皮书仅完成了 N = 23,112 横断面问卷相关性检验，尚缺多年纵向住院率与全因死亡率前瞻验证。
4. 独立第三方代际对照差异：WHOOP 5.0 / MG 的独立同行评审 PSG 与 ECG 对照研究尚未出现在 PubMed（截至本档案入库检索日）。
