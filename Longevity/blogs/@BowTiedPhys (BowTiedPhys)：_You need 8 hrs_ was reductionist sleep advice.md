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
- 观点：==95,559 人客观队列证实，高 REM 与深睡占比及 6–8 小时规律睡眠关联多系统低风险，区分度优于单一“睡满 8 小时”==。
- 定义：用 SleepNet 将 7 天腕部加速度译为 6 项睡眠指标，开展 1,049 种疾病全表型组关联，属观察性队列且受运动估计精度局限。
- 背景与归属：首都医科大学与北京大学团队 2026-09-17 刊于 PLOS Medicine，公费资助，无利益冲突。

## 旧范式痛点与工程基线对照
睡眠健康评估长期受限于两类基线短板：主观问卷基线依赖回忆，与客观生理偏差大且无法拆分分期；多导睡眠监测（PSG）虽为金标准但成本高难扩至十万人群，消费级腕表则算法闭源、小样本验证且覆盖人群偏年轻。

团队基于 UK Biobank（502,129 名 40–69 岁居民中邀 236,519 人佩戴 7 天 Axivity AX3 三轴加速度计，100 Hz、±8 g、5 s 窗口；103,611 人返回，剔除质控失败 3,985 人与佩戴不全 4,067 人），纳入 95,559 人（均龄 56.2±7.8 岁、男 43.7%、白人 96.9%、在职 61.9%、大学学历 43.4%，中位随访 8.9 年至 2024-04-01）。经 OxWearables 校准后，以 1,113 晚 PSG 训练的 SleepNet 提取 6 项指标（中位数）：总时长 392.4 min、REM 81.7 min、深睡 N3 102.6 min、浅睡 N1+N2 193.3 min、WASO（入睡后清醒总时长，反映夜间碎片化）64.1 min 及不规律度 73.5 min。住院病历 10,515 个 ICD-10 编码映射过滤后留 1,049 个临床表型（含精神 MEN、内分泌代谢 END、感染 INF、泌尿生殖 GEN、皮肤 DER 及遗传 GENE 等疾病大类），剔除前 6 个月病例后，用 Cox 模型估算每增 1 IQR 的 Hazard（风险比 HR，衡暴露变化对应发病风险倍数），并校正人口学、BMI、烟酒、运动、PM2.5 与夜间噪声。

## 睡眠结构全表型组关联与占比拆分
PheWAS 在 FDR q < 0.05 下识别 370 项显著关联（分期 212、总时长 140、WASO 15、不规律度 3）；Bonferroni 阈值（α = 4.76×10^-5）下保留 156 项，补充表以 DOCX（微软 Word 补充表格文档）公开：

| 睡眠指标（每增 1 IQR） | Bonferroni 显著数 | 方向 | 代表性新发疾病 HR（95% CI） |
| --- | --- | --- | --- |
| REM 睡眠（+47.6 min） | 83 项（12 大系统） | 降低 | 帕金森综合征 0.20（0.11–0.39）、多发性硬化 0.48、痴呆 0.54、阿尔茨海默病 0.69、心衰 0.74、低血压 0.79、房颤 0.83、缺血性心脏病 0.87 |
| 深睡 N3（+47.5 min） | 7 项 | 降低 | 帕金森病 0.70（0.62–0.80）、睡眠呼吸暂停 0.78、重度抑郁 0.86、2 型糖尿病 0.89 |
| 浅睡 N1+N2（绝对） | 7 项 | 双向 | 重度抑郁 1.31（1.25–1.36）；心衰 0.86、蜂窝织炎 0.83 |
| 总时长（+83.9 min） | 50 项 | 降低 | 营养不良 0.53（0.41–0.69）、酸中毒 0.74、2 型糖尿病 0.89 |
| WASO（+43.6 min） | 6 项 | 升高 | 精神活性物质依赖 1.33（1.16–1.52）、酒精滥用 1.22、骨关节炎 1.05 |
| 不规律度（+93.0 min） | 3 项 | 升高 | 重度抑郁 1.26（1.18–1.34）、焦虑障碍 1.23、腹痛 1.13 |

- 绝对浅睡时长混杂总时长与质量恶化 → 改用各分期占总时长比例重算 → ==REM 占比护 54 项表型，浅睡占比升高转与 28 项精神及肌骨疾病风险上升挂钩==（失效边界：深睡占比护重度抑郁 HR 0.84，却与低渗血症 HR 1.17 正相关）。

## 6–8 小时非线性窗口与极端短睡负担
限制性立方样条（RCS）检出 86 个非线性表型，69 个最低点落于 6–8 h（重度抑郁 6.57 h、慢性肾病 7.10 h、细菌感染与腹痛 7.24 h、贫血与 2 型糖尿病 7.34 h、COPD 7.38 h、低血压 7.43 h、痴呆 7.53 h；12 个在 4–6 h、5 个在边界）。6–8 h 组结构最均衡：REM 占比最高（22.2%±8.1%，高于 <6 h 21.0% 与 >8 h 21.2%）、深睡稳定 27.2%、浅睡低于 >8 h（50.7% 对比 51.9%），不规律度占比（19.4% 对比 42.2%）与 WASO 占比（17.1% 对比 24.8%）远低于 <6 h 组。
- 极端短睡（<5 h）集中 37/41 项五档风险升高：以 PAR（人群归因风险百分比，衡量消除该暴露理论上可减发病比例）计，帕金森综合征 HR 5.86（PAR 29.43%）、酒精障碍 2.68（14.82%）、轮椅依赖 2.49（14.51%）、痴呆 2.57（11.62%）、帕金森病 2.37（10.27%）、心衰 1.73（7.12%）、COPD 1.50（5.12%）、2 型糖尿病 1.31（3.85%）。
- 递进与长睡信号：反复跌倒（1.83 / 1.33）与大叶性肺炎（1.50 / 1.26）在 <5 h 与 5–6 h 递进升高；8–9 h 仅重度抑郁升高（HR 1.55，PAR 2.63%；>8 h HR 1.60）；>9 h 双相 I 型障碍（HR 21.44）仅 23 例且受前驱嗜睡反向因果影响重。
- 盲目拉长卧床抬高浅睡占比 → 保持 6–8 h 规律睡眠并优化 REM 占比、压低 WASO → ==较 <5 h 极端短睡规避 37 项跨系统显著风险升高==（失效边界：观察性研究不可直接作因果外推）。

## 交叉核查与口径边界
| 核查项 | 原文口径 | 本工作台核查与边界 |
| --- | --- | --- |
| 分期算法精度 | SleepNet 从腕部运动推算分期 | 本工作台核查：三分类 F1 仅 0.49±0.10，总时长偏高 48.2 min、REM 偏低 17.1 min，仅宜作相对排序。 |
| 反向因果衰减 | 主分析剔除前 6 个月病例 | 本工作台核查：洗脱期延至 2 年后，156 项显著关联降至 95 项（60.9%）；共病校正留 131 项、睡眠障碍留 151 项、季节留 150 项。 |
| 样本与结局盲区 | UK Biobank 中老年住院 ICD-10 | 本工作台核查：白人占 96.9% 有健康志愿者偏倚；仅含住院记录漏检门诊轻症，协变量早 5.7 年采集。 |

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
