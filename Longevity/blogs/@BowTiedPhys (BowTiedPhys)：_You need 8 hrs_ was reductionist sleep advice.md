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

- 观点：客观加速度计队列数据表明，睡眠结构（高 REM 与高深睡占比）及 6–8 小时规律睡眠与多系统低疾病风险的关联，比单一「睡满 8 小时」口号更具临床区分度。
- 定义：研究用深度学习模型 SleepNet 将 95,559 名中老年人 7 天手腕加速度数据译为 6 项睡眠指标，开展 1,049 种新发住院疾病的全表型组关联分析。
- 背景与归属：首都医科大学与北京大学团队刊于 PLOS Medicine；利益披露：公费科研资助，作者无利益冲突。

## 队列设计与 SleepNet 客观分期口径

针对社媒账号 BowTiedPhys 引发讨论的「需要睡满 8 小时属于简化论睡眠建议」观点，首都医科大学与北京大学公共卫生学院联合团队在 UK Biobank 前瞻性队列中提供了大样本客观量化证据。UK Biobank 于 2006–2010 年招募 502,129 名 40–69 岁居民，并在 2013–2015 年邀请 236,519 人在优势手腕连续佩戴 7 天三轴加速度计 Axivity AX3（采样率 100 Hz，动态范围 ±8 g，汇总为 5 s 窗口）。在 103,611 名返回可用数据的受试者中，剔除质控未通过的 3,985 人及未佩戴超 3 天或 24 小时周期覆盖不全的 4,067 人，最终纳入 95,559 人。

- 队列基线特征：平均年龄 56.2 岁（SD 7.8 岁），男性占 43.7%，白人占 96.9%，在职占 61.9%，大学及以上学历占 43.4%；自佩戴日起中位随访 8.9 年至 2024-04-01。
- 睡眠分期算法与基线分布：数据经牛津大学 OxWearables 开源流程校准后，由自监督深度学习模型 SleepNet（基于 1,113 晚实验室多导睡眠监测 PSG 同步数据训练，并在 Raine、Newcastle、Leicester、Pennsylvania 队列验证）提取 6 项指标。队列每日中位总睡眠时长为 392.4 min（IQR 347.9–431.8 min），REM 睡眠 81.7 min（IQR 59.1–106.6 min），深睡（N3）102.6 min（IQR 80.1–127.6 min），浅睡（N1+N2）193.3 min（IQR 163.1–226.9 min），入睡后觉醒时间（WASO）64.1 min（IQR 45.4–89.0 min），睡眠不规律度（日间时长 SD）73.5 min（IQR 46.2–139.2 min）。
- 结局映射与混杂控制：住院电子病历的 10,515 个 ICD-10 编码经 PheCODE Map X 映射至 2,050 个临床表型，剔除非特异性编码及新发事件少于 20 例的表型后保留 1,049 个表型；主分析剔除佩戴后前 6 个月内新发病例，Cox 比例风险模型校正了年龄、性别、Townsend 剥夺指数（TDI）、种族、学历、就业、BMI、城乡、吸烟、饮酒、体力活动（MET-minutes）、屏幕与手机使用时长、居住地 PM2.5 与夜间噪声（23:00–07:00 LAeq）。

## 睡眠结构与全表型组疾病风险图谱

全表型组关联分析（PheWAS）在 FDR 校正（q < 0.05）下识别出 370 项显著关联（睡眠分期 212 项、总时长 140 项、WASO 15 项、不规律度 3 项）；在更严格的 Bonferroni 校正（α = 0.05 / 1,049 = 4.76 × 10^-5）下，保留 156 项显著关联，其中 REM 睡眠单独贡献 83 项保护性关联，横跨 12 大疾病系统。

| 睡眠指标（每增加 1 个 IQR） | Bonferroni 显著表型数 | 风险方向 | 代表性新发疾病 HR（95% CI） |
| --- | --- | --- | --- |
| REM 睡眠（+47.6 min） | 83 项 | 风险降低 | 帕金森综合征 0.20（0.11–0.39）、多发性硬化 0.48（0.36–0.64）、痴呆 0.54（0.47–0.62）、阿尔茨海默病 0.69（0.57–0.81）、心衰 0.74（0.68–0.80）、低血压 0.79（0.74–0.85）、房颤 0.83（0.79–0.86）、缺血性心脏病 0.87（0.83–0.92） |
| 深睡 N3（+47.5 min） | 7 项 | 风险降低 | 帕金森病 0.70（0.62–0.80）、睡眠呼吸暂停 0.78（0.71–0.86）、重度抑郁障碍 0.86（0.82–0.91）、2 型糖尿病 0.89（0.85–0.93） |
| 浅睡 N1+N2（绝对时长） | 7 项 | 双向分化 | 重度抑郁障碍 1.31（1.25–1.36）；心衰 0.86（0.81–0.92）、蜂窝织炎 0.83（0.78–0.89） |
| 总睡眠时长（+83.9 min） | 50 项 | 风险降低 | 蛋白质-热量营养不良 0.53（0.41–0.69）、酸中毒 0.74（0.66–0.82）、2 型糖尿病 0.89（0.86–0.93） |
| 入睡后觉醒 WASO（+43.6 min） | 6 项 | 风险升高 | 精神活性物质依赖 1.33（1.16–1.52）、酒精滥用 1.22（1.13–1.32）、骨关节炎 1.05（1.03–1.08） |
| 睡眠不规律度（+93.0 min） | 3 项 | 风险升高 | 重度抑郁障碍 1.26（1.18–1.34）、焦虑障碍 1.23（1.16–1.31）、腹痛 1.13（1.07–1.19） |

为剥离总睡眠时长混杂，研究采用成分占比分析（各分期占总时长比例）。经 Bonferroni 校正后，REM 占比升高仍与 54 项疾病风险降低显著相关，而浅睡占比升高与 28 项表型（偏重精神与肌肉骨骼系统）风险上升相关；深睡占比升高与重度抑郁风险下降（HR 0.84，0.80–0.88）相关，同时与低渗血症风险上升（HR 1.17，1.09–1.26）相关。这一占比拆分澄清了既往浅睡研究结论矛盾的根源：随总时长拉长而伴随增加的浅睡反映充足总睡眠，单纯浅睡占比偏高则代表睡眠质量恶化。

## 6–8 小时非线性低风险窗口与极端短睡脆弱性

对全部 1,049 个表型执行限制性立方样条（RCS）非线性检验后，86 个表型呈现显著非线性关联（P for nonlinear < 0.05），其中 69 个表型的最低风险点落在 6–8 小时窗口内，略短于传统主观问卷推荐的 7–9 小时。典型最低风险时长包括：重度抑郁障碍 6.57 h、慢性肾病 7.10 h、细菌感染 7.24 h、腹痛 7.24 h、贫血 7.34 h、2 型糖尿病 7.34 h、慢性阻塞性肺疾病（COPD）7.38 h、低血压 7.43 h、痴呆 7.53 h；另有 12 个表型最低点在 4–6 h，5 个接近上边界。

按 <6 h、6–8 h（参照组）、>8 h 三组比较睡眠结构占比（Table 2），6–8 h 组展现出最均衡的睡眠架构：REM 占比最高（22.2% ± 8.1%，高于 <6 h 组的 21.0% 与 >8 h 组的 21.2%），深睡占比稳定在 27.2%，浅睡占比低于 >8 h 组（50.7% 对比 51.9%），睡眠不规律度占比（19.4% 对比 42.2%）与 WASO 占比（17.1% 对比 24.8%）大幅低于 <6 h 组。

进一步划分为五档（<5 h、5–6 h、6–8 h、8–9 h、≥9 h）后，相较 6–8 h 参照组，Bonferroni 校正共检出 41 项风险升高，其中 37 项集中在 <5 h 极端短睡组：

- 极端短睡（<5 h）高归因负担：帕金森综合征（HR 5.86，95% CI 2.57–13.37，人群归因风险 PAR 29.43%）、酒精使用障碍（HR 2.68，PAR 14.82%）、轮椅依赖（HR 2.49，PAR 14.51%）、痴呆（HR 2.57，PAR 11.62%）、帕金森病（HR 2.37，PAR 10.27%）、心衰（HR 1.73，PAR 7.12%）、COPD（HR 1.50，PAR 5.12%）、2 型糖尿病（HR 1.31，PAR 3.85%）。
- 短睡递进风险：反复跌倒（<5 h 组 HR 1.83、5–6 h 组 HR 1.33）与大叶性肺炎（<5 h 组 HR 1.50、5–6 h 组 HR 1.26）在 <5 h 与 5–6 h 两组均显著升高；三分类中 <6 h 组共 24 项 Bonferroni 显著（含心衰 HR 1.30、COPD HR 1.24、2 型糖尿病 HR 1.18）。
- 长睡区间的特定信号：8–9 h 组仅重度抑郁障碍显著升高（HR 1.55，95% CI 1.34–1.78，PAR 2.63%；>8 h 三分类 HR 1.60）；>9 h 组虽检出双相 I 型障碍（HR 21.44，95% CI 5.03–91.45），但该分层仅 23 例事件、置信区间极宽，且抑郁与双相障碍前驱期常伴嗜睡，反向因果影响显著。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| 8 小时睡眠建议 | BowTiedPhys 质疑「需睡满 8 小时」 | 本工作台核查：69 个非线性表型最低点集中于 6.57–7.53 h，客观验证固定 8 小时标准偏粗放。 |
| 分期算法精度 | SleepNet 从手腕运动推算 REM/NREM | 本工作台核查：三分类 F1 仅 0.49（SD 0.10），总时长偏高 48.2 min、REM 偏低 17.1 min，仅宜作相对排序。 |
| 反向因果衰减 | 主分析剔除佩戴后 6 个月内病例 | 本工作台核查：洗脱期延至 2 年后，156 项显著关联降至 95 项（约 60.9%），前驱期病程干扰显著。 |
| 样本与结局盲区 | UK Biobank 中老年住院 ICD-10 | 本工作台核查：白人占 96.9% 且有健康志愿者偏倚；仅含住院记录漏检门诊轻症，协变量早 5.7 年采集。 |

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
