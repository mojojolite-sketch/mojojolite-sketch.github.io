---
title: "肽为生物（Peptway）天使轮拆解：固载自纯化化学与环肽闭环合成边界"
type: blog_digest
sector: "AI医药"
source: "JACS & Nat. Commun. · 浙大李承喜团队论文与肽为生物披露"
published_at: "2026-11-09"
raw_sha256: "88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02"
material_version: "digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02@1"
origin_url: "https://doi.org/10.1021/jacs.5c16902"
trigger_source: "36氪Pro"
trigger_url: "https://mp.weixin.qq.com/s/CSlbMDj_z7Baj6_dp8Ugyg"
trigger_title: "融资数千万元，MIT归国科学家要让AI从「设计药」变成「造出药」"
user_comments: "我们也开一个AI医药的专题，还蛮有趣的：穿透核查这家MIT归国科学家创立的AI医药/自动化合成公司（肽为生物/李承喜）的MIT导师与实验室背景、JACS/Nat. Commun.核心论文DOI与专利、工商股权与融资真实口径、多肽序列流合成与通用小分子逆合成（ASKCOS/Chemify）的技术边界，以及晶泰科技、英硅智能、Recursion、Lila Sciences、Emerald Cloud Lab等全球同赛道竞对的商业化进展与技术瓶颈。"
status: "completed"
primary_topic: "自动化合成与湿实验闭环"
topic_confidence: 0.8794
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "journal"
---

<a id="digest-88479e97d1b29fe8"></a>
# 肽为生物（Peptway）天使轮拆解：固载自纯化化学与环肽闭环合成边界

2026-11-09 · JACS & Nat. Commun. · 浙大李承喜团队论文与肽为生物披露 · 已整理

[本地原件归档](../../../raw/88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02) · 固定材料版本 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02@1` · [一手原站](https://doi.org/10.1021/jacs.5c16902) · [触发线索（36氪Pro）](https://mp.weixin.qq.com/s/CSlbMDj_z7Baj6_dp8Ugyg)

> [!IMPORTANT]
> 用户关注点（TG）：我们也开一个AI医药的专题，还蛮有趣的：穿透核查这家MIT归国科学家创立的AI医药/自动化合成公司（肽为生物/李承喜）的MIT导师与实验室背景、JACS/Nat. Commun.核心论文DOI与专利、工商股权与融资真实口径、多肽序列流合成与通用小分子逆合成（ASKCOS/Chemify）的技术边界，以及晶泰科技、英硅智能、Recursion、Lila Sciences、Emerald Cloud Lab等全球同赛道竞对的商业化进展与技术瓶颈。

## 观点

- 观点：杭州肽为生物依托 DAN/PMDA 固载自纯化连接子、SuFEx 100 mM 高浓度环化与 CycloPepper 预测模型，将环肽合成由 4–7 天压至 20–27 分钟且粗品纯度超 95%，在窄化学域率先跑通「可合成性」闭环，但设备定价、签约客户与人体临床转化瓶颈仍待验证。
- 定义：由 MIT 归国学者李承喜创立的序列定义生物大分子（环肽、订书肽、反义寡核苷酸 PMO）自动化流合成与机器学习闭环平台，关键组件为 70 通道 CycloBot 硬件与 CycloPepper 算法引擎。
- 背景与归属：综合 JACS（2026 三篇）、Nature Communications（2026、2021）、ACS Central Science（2021）、专利 CN202410573195.2 及工商融资信息核验；公司 2024-11 成立于杭州，获道生资本种子轮及 2026-11 风物资本领投数千万元天使轮，具融资与平台商业化推广立场。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_88479e97_fig1.webp)
<!-- primary-visual-gallery:end -->

## 化学—硬件—算法协同底座与湿实验实证

1. 固载自纯化与高浓度大环化：传统液相环肽合成需 4–7 天、超 10 步操作及 <1–5 mM 极度稀释（每公斤 API 耗有毒 DMF/NMP 超 1,000 L），粗品纯度约 65%。团队在 JACS 2026 提出二氨基烟酸（DAN）连接子配 CycloBot 平台：选择性活化后触发分子内头尾环化并同步释放，未环化副产物留于树脂实现自纯化，流程缩至 2 步、20–27 分钟，分离收率最高 93%、粗品纯度 >95%（24 小时合成 20 个抗菌环肽并筛出活性较青霉素高 100 倍先导分子）。同期 SuFEx 酰氟化学将液相环化浓度提至 100 mM（浓缩 20–100 倍）；PMDA 模块化连接子实现未保护肽链赖氨酸选择性装订；结合李承喜在 MIT Pentelute 实验室验证的 90°C 快速流 PMO 工艺（18–22 聚体由 1 周缩至 3–3.5 小时），延伸出 70 通道环肽与寡核苷酸平台。
2. 湿实验数据反哺算法：CycloPepper（Nat. Commun. 2026）基于 CycloBot 统一生成的 306 个 2–14 残基环肽数据集，融合序列与物理有机描述符预测最优断键关环位点，交叉验证准确率 84%，74 个前瞻性环肽实验一致率达 86%。

## AI 合成与干湿闭环平台横向对照

| 平台 / 公司 | 技术路径与化学边界 | 2025–2026 商业与融资进展 | 核心工程与商业瓶颈 |
| :--- | :--- | :--- | :--- |
| 肽为生物（Peptway） | 环肽/订书肽/PMO；DAN/PMDA + SuFEx + CycloBot/CycloPepper | 2026-11 数千万元天使轮（风物资本领投）；推进 70 通道平台 | 未公开客户、定价与交付量；不覆盖通用小分子千余种反应 |
| 晶泰科技（2228.HK） | 量子物理 + AI + 200+ 自动化工作站 | FY25 营收 RMB 8.03 亿（+201%）首盈 1.35 亿；2026 发 25 亿可转债 | 依赖重资产 CRO 实验室交付与药企外包景气 |
| 英硅智能（3696.HK） | PandaOmics + Chemistry42 管线生成 | H1 2026 营收 \$1.063 亿（+280%）首盈 \$3,550 万 | 依赖授权里程碑；化学合成仍部分倚重外部 CRO |
| Recursion（RXRX） | 高通量表型组学 + 并购 Exscientia（\$6.88 亿） | Q3 2026 营收 \$1,860 万；现金跑道至 2028 初 | 2025-05 终止 REC-994/2282 等 II 期管线，临床转化仍难绕开 |
| Chemify / Lila / ECL | χDL 通用小分子编译 / 自主科学单元 / 云实验室 | Chemify B 轮 \$50M + 资助 £22M；Lila 累计 \$550M（估 >\$1.3B） | 通用小分子多步后处理纯化成本与通才平台单位经济待验证 |

## 交叉核查与口径边界

- 本工作台核查：肽为生物化学体系严格限定于酰胺/亚磷酰胺迭代偶联及位点特异性大环化，无法直接外推至通用小分子复杂有机合成；公司精确融资金额、投后估值、签约药企名单及 70 通道 CycloBot 单台售价均未披露。
- 本工作台推断：窄化学域软硬协同较通才型云实验室更易率先跑通 CRDMO 或设备单位经济，但合成提速仅解决「造得出」，无法替代靶点与人体临床验证。

---

## 原文摘录与一手信源存证

> 近日，杭州肽为生物科技有限公司（简称“肽为生物”）完成数千万元天使轮融资，由风物资本领投，上海天使会联合投资与添宥投资跟投。此前，肽为生物获得道生资本数百万元种子轮投资。此次融资将用于AI自驱动实验室建设、技术平台完善及团队扩充。
> — 原文摘录，文字段落 1；证据 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02-excerpt-1@1`

> 肽为生物依托浙江大学李承喜团队在多肽、环肽及核酸等领域的科研积累，以复杂生物大分子的AI智能设计与自动化合成为核心， 定位于第四代AI制药研发平台。
> — 原文摘录，文字段落 2；证据 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02-excerpt-2@1`

一手材料：

- Peptway (杭州肽为生物) & Prof. Chengxi Li Primary Verification Dossier: JACS CycloBot/DAN Linker (10.1021/jacs.5c16902), Nat. Commun. CycloPepper (10.1038/s41467-026-69441-w), SuFEx 100mM Macrocyclization & Global AI Pharma Synthesis Benchmark · Journal of the American Chemical Society / Nature Communications / 浙江大学李承喜团队与肽为生物工商专利一手核查档案 · [原站](https://doi.org/10.1021/jacs.5c16902) · [主体档案：Chemify](../entities/companies/Chemify.md) / [主体档案：Emerald Cloud Lab](../entities/companies/Emerald%20Cloud%20Lab.md) / [主体档案：Lila Sciences](../entities/companies/Lila%20Sciences.md) · [本地原件](../../../raw/189025d00869c39a404ddcabb4adeff89ff4ded466085235e77c6f31b82fa2aa)
  材料版本 `digest-material-189025d00869c39a404ddcabb4adeff89ff4ded466085235e77c6f31b82fa2aa@1`；获取方式 `notebooklm_indexed_text`。
  > ### 1.1 Industrial and Commercial Registration (工商登记核验) - \*\*Full Legal Name\*\*: 杭州肽为生物科技有限公司 (Hangzhou Peptway Biotechnology Co., Ltd. — 原文提取
  > ### 1.2 Financing History & Investors (融资口径核验) - \*\*Seed Round (2024–2025)\*\*: Multi-million RMB (数百万元人民币) invested by \*\*Daocin Capital (道生资本 / 杭州道昇投资)\*\*, founded in 2015 by Vipshop co-founder Wu Bin (吴彬). — 原文提取

归属与范围：触发线索为36氪Pro旗下「暗涌Waves」融资专访（作者：刘旌），一手核查锚定浙江大学李承喜教授主页、JACS（10.1021/jacs.5c16902、10.1021/jacs.6c12217、10.1021/jacs.6c09909）与Nature Communications（10.1038/s41467-026-69441-w、10.1038/s41467-021-24598-4）同行评审论文、中国发明专利CN202410573195.2及国家企业信用信息公示系统工商登记。

来源缺口：

- `not_disclosed`：肽为生物（Peptway）数千万元天使轮与数百万元种子轮的精确到万元融资金额、投后估值，以及已签约药企/高校客户名单与70通道CycloBot商业化单台售价尚未公开披露。

[返回赛道总览](../赛道总览.md#digest-88479e97d1b29fe8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
