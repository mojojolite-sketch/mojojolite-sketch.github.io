---
title: "Accelerometer-derived real-world sleep stages and risk of incident diseases: A UK Biobank cohort study and phenome-wide association analysis（基于 UK Biobank 加速度计睡眠分期与新发疾病风险的全表型组关联研究）"
type: blog_digest
sector: "Longevity"
source: "PLOS Medicine"
published_at: "2026-09-17"
raw_sha256: "0bb3ff52c49f5e41a45bc7ad61c76993e3f891713e4398d87dff491ce834944e"
material_version: "digest-material-0bb3ff52c49f5e41a45bc7ad61c76993e3f891713e4398d87dff491ce834944e@1"
origin_url: "https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005213"
trigger_source: "X (@BowTiedPhys)"
trigger_url: "https://x.com/BowTiedPhys/status/2124176007879942358"
trigger_title: "@BowTiedPhys (BowTiedPhys)：\"You need 8 hrs\" was reductionist sleep advice"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "睡眠节律与衰老干预"
topic_confidence: 0.9719
doc_kind: "paper"
research_lens: "framework_bio"
origin_domain: "other"
---

<a id="digest-0bb3ff52c49f5e41"></a>
# Accelerometer-derived real-world sleep stages and risk of incident diseases: A UK Biobank cohort study and phenome-wide association analysis（基于 UK Biobank 加速度计睡眠分期与新发疾病风险的全表型组关联研究）

2026-09-17 · PLOS Medicine · 有来源缺口

[本地原件归档](../../../raw/0bb3ff52c49f5e41a45bc7ad61c76993e3f891713e4398d87dff491ce834944e) · 固定材料版本 `digest-material-0bb3ff52c49f5e41a45bc7ad61c76993e3f891713e4398d87dff491ce834944e@1` · [一手原站](https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005213) · [触发线索（X (@BowTiedPhys)）](https://x.com/BowTiedPhys/status/2124176007879942358)

## 观点
- 观点：UK Biobank 95,559 人客观加速度计数据显示，睡眠结构（高 REM 与高深睡占比）及 6–8 小时规律睡眠对多系统疾病风险的区分度高于单纯「睡满 8 小时」口号。但 SleepNet 三分类 F1 仅 0.49 且 2 年洗脱后显著关联回落至 60.9%，宜作相对排序参考。
- 定义：利用深度学习模型 SleepNet 把 7 天手腕三轴加速度数据转化为 6 项睡眠指标，开展 1,049 种新发住院疾病的全表型组关联分析（PheWAS）。
- 背景与归属：首都医科大学与北京大学团队发表于 *PLOS Medicine*（公费资助，无利益冲突），回应社媒对固定 8 小时睡眠建议的讨论。

## 队列设计与 SleepNet 指标提取

UK Biobank 2013–2015 年收集优势手腕 7 天 Axivity AX3 数据（100 Hz，±8 g，5 s 窗口）；剔除质控失败与佩戴不足后纳入 95,559 人（均龄 56.2 岁，男性 43.7%，白人 96.9%，中位随访 8.9 年至 2024-04-01）。SleepNet（基于 1,113 晚 PSG 训练）提取中位总时长 392.4 min、REM 81.7 min、深睡 N3 102.6 min、浅睡 N1+N2 193.3 min、WASO 64.1 min、不规律度 73.5 min。结局将 10,515 个 ICD-10 映射至 1,049 个 PheCODE 表型，主分析剔除前 6 个月新发病例并校正人口学、生活方式、PM2.5 与夜间噪声。

## 睡眠结构 PheWAS 与 6–8 小时非线性窗口

FDR 校正下检出 370 项显著关联；严格 Bonferroni 校正（α = 4.76×10^-5）保留 156 项，其中 REM 贡献 83 项保护性关联：

| 睡眠指标（每 +1 IQR） | Bonferroni 显著数 | 风险方向 | 代表性新发疾病 HR（95% CI） |
| --- | --- | --- | --- |
| REM 睡眠（+47.6 min） | 83 项 | 降低 | 帕金森综合征 0.20、多发性硬化 0.48、痴呆 0.54、阿尔茨海默 0.69、心衰 0.74、房颤 0.83 |
| 深睡 N3（+47.5 min） | 7 项 | 降低 | 帕金森病 0.70、睡眠呼吸暂停 0.78、重度抑郁 0.86、2 型糖尿病 0.89 |
| 浅睡 N1+N2（绝对时长） | 7 项 | 双向 | 重度抑郁 1.31；心衰 0.86、蜂窝织炎 0.83 |
| 总睡眠时长（+83.9 min） | 50 项 | 降低 | 营养不良 0.53、酸中毒 0.74、2 型糖尿病 0.89 |
| WASO（+43.6 min） | 6 项 | 升高 | 精神活性物质依赖 1.33、酒精滥用 1.22、骨关节炎 1.05 |
| 不规律度（+93.0 min） | 3 项 | 升高 | 重度抑郁 1.26、焦虑障碍 1.23、腹痛 1.13 |

成分占比分析剥离总时长混杂后，REM 占比仍关联 54 项风险下降，浅睡占比升高关联 28 项风险上升，澄清了绝对浅睡与浅睡占比结论矛盾的根源。限制性立方样条（RCS）检验发现 86 个非线性表型，其中 69 个最低风险点落在 6–8 小时（如重度抑郁 6.57 h、慢性肾病 7.10 h、2 型糖尿病 7.34 h、COPD 7.38 h、痴呆 7.53 h）。五档对比中，Bonferroni 检出的 41 项风险升高有 37 项集中在 <5 h 极端短睡组（帕金森综合征 HR 5.86、痴呆 2.57、心衰 1.73）；>9 h 组检出双相 I 型障碍 HR 21.44（仅 23 例），受前驱期嗜睡与反向因果干扰显著。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 本工作台核查与边界 |
| --- | --- | --- |
| 8 小时建议 | 社媒质疑固定睡满 8 小时 | 69 个非线性表型最低点集中于 6.57–7.53 h，印证一刀切 8 小时偏粗放 |
| 分期精度 | SleepNet 从腕动推算 REM/NREM | 三分类 F1 仅 0.49（SD 0.10），总时长偏高 48.2 min、REM 偏低 17.1 min，仅宜作相对排序 |
| 反向因果 | 主分析洗脱 6 个月 | 延至 2 年洗脱后，156 项显著关联降至 95 项（60.9%），提示前驱病程干扰 |
| 样本外推 | UK Biobank 住院 ICD-10 | 白人占 96.9% 且有健康志愿者偏倚；漏检门诊轻症，协变量早 5.7 年采集 |

---

## 原文摘录与一手信源存证

一手材料：

- Accelerometer-derived real-world sleep stages and risk of incident diseases: A UK Biobank cohort study and phenome-wide association analysis (PLOS Medicine 2026) · PLOS Medicine · [原站](https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005213) · [主体档案：Capital Medical University](../entities/labs/Capital%20Medical%20University.md) / [主体档案：Peking University](../entities/labs/Peking%20University.md) / [主体档案：PLOS Medicine](../entities/labs/PLOS%20Medicine.md) · [本地原件](../../../raw/78f93d9a43536f3cc1a212d24407bd5314a517ecb55cbc67371b3c1948fd0646)
  材料版本 `digest-material-78f93d9a43536f3cc1a212d24407bd5314a517ecb55cbc67371b3c1948fd0646@1`；获取方式 `pmc_efetch_full_text`。
  > ## 1. Introduction Sleep is a fundamental human behavior that plays a critical role in overall health and wellbeing. — 原文提取
  > ## 2. Methods This study used data from the UK Biobank, a large, prospective population-based cohort study. — 原文提取

归属与范围：已核实上游同行评议全文（PLOS Medicine 2026-09-17 刊发，DOI: 10.1371/journal.pmed.1005213，PMID: 42752434，PMCID: PMC13585268），确认共同第一作者 Jingsong Luo、Ruiyi Liu 及通讯作者 Wangnan Cao、Shengzhi Sun、Rui Chen 的北京大学与首都医科大学单位归属、国家自然科学基金资助与无利益冲突声明，并结合社媒账号 BowTiedPhys 提出的 8 小时睡眠简化论争议完成定量交叉核查。

来源缺口：

- `unavailable`：论文补充材料 S3–S13 原始表格文件（DOCX/XLSX，含全部 1,049 个表型的具体风险最低点与全量敏感性分析数值）未随正文文本一同展开，文内仅依据正文与 Table 1–3 披露数据。 [线索](https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005213)
- `unverified_claim`：实体关系入库跳过 (Jingsong Luo --uses\_artifact--\> UK Biobank)：谓词 'uses\_artifact' 不允许 to 实体类型 'organization'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-0bb3ff52c49f5e41) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
