---
title: "CliniCARE-Bench: Clinical Calibrated Audit of Medical Reasoning in Longitudinal Electronic Health Records (arXiv:2608.07796)"
type: blog_digest
sector: "AI医药"
source: "Scale AI Labs · arXiv:2608.07796"
published_at: "2026-08-15"
raw_sha256: "5eab0e1578b9b065576c1b3224c0a65fa7851c91c816911f3f2a01a2e2739b73"
material_version: "digest-material-5eab0e1578b9b065576c1b3224c0a65fa7851c91c816911f3f2a01a2e2739b73@1"
origin_url: "https://arxiv.org/abs/2608.07796"
trigger_source: "Scale AI Labs"
trigger_url: "https://arxiv.org/abs/2608.07796"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "临床EHR与医疗数据AI"
topic_confidence: 0.9891
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
---

<a id="digest-5eab0e1578b9b065"></a>
# CliniCARE-Bench: Clinical Calibrated Audit of Medical Reasoning in Longitudinal Electronic Health Records (arXiv:2608.07796)

2026-08-15 · Scale AI Labs · arXiv:2608.07796 · 有来源缺口

[本地原件归档](../../../raw/5eab0e1578b9b065576c1b3224c0a65fa7851c91c816911f3f2a01a2e2739b73) · 固定材料版本 `digest-material-5eab0e1578b9b065576c1b3224c0a65fa7851c91c816911f3f2a01a2e2739b73@1` · [一手原站](https://arxiv.org/abs/2608.07796)

## 观点
- 观点：医疗 AI 分水岭正从医学知识问答转向脏乱纵向电子病历上的受控取证与校准拒答。CliniCARE-Bench 实证表明，单纯扩大参数量难以消除 4.8–14.8 个百分点的推理捷径与全员拒答失灵，真正可落地的产品需绑定结构化原始数值勾选与缺数转交人工机制。
- 定义：Scale AI Labs 联合多所高校发布的纵向 EHR 临床推理审计基准（arXiv:2608.07796），基于 MIMIC-IV v3.1 涵盖 14 专科、25 场景、750 例患者。
- 背景与归属：Scale AI、Stanford、Emory、Vanderbilt 与 UC Santa Cruz（2026-08）；Scale AI 主营专家在环评测底座，阅读时须剥离商业站台动机。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1. (A) Clinician-authored scenarios are instantiated as patient-specific MIMIC…](assets/auto_pdf_5eab0e15_fig1.webp)
![原论文 p.11 · Figure 2. From scenario specification to patient-specific adjudication. (A) The post…](assets/auto_pdf_5eab0e15_fig2.webp)
![原论文 p.13 · Figure 3. Reasoning-skill and specialty coverage across the 25 CliniCARE-Bench scena…](assets/auto_pdf_5eab0e15_fig3.webp)
<!-- primary-visual-gallery:end -->

## 静态医考 vs 纵向 EHR 审计断层

- 静态题库失真（本工作台核查）：MedQA/USMLE 预设 200 字干净摘要、保证信息完备且简化为四选一；真实医院 Longitudinal Electronic Health Records (EHR) 分散于数百张化验/医嘱表与自由文本，充斥旧史复制、外院缺失与矛盾会诊，安全能力重在证据不足时校准拒答（Calibrated Abstention）。
- 受控沙盒与四元裁决空间：受测智能体经凭证隔离、可确定性回放的工具服务器检索结构化表、搜索自由文本、调用医学计算器并查固定临床政策语料。裁决限定为 Yes、No、Indeterminate: Lack of Data（缺外院检查/时间窗）及 Indeterminate: Medically Ambiguous（信息完备但处指南交界带）。

## 16 个前沿及开源智能体实测对照

| 审计维度（N=750 MIMIC-IV 纵向病历） | 16 智能体实测 | 静态医考对比 | 本工作台复核结论 |
| --- | --- | --- | --- |
| 四分类原始裁决准确率 | 65.3%–76.1% | 普遍 >90% | 切换至多表纵向检索即骤降 15–25 pct |
| 无缺陷准确率（Defect-Free） | 较原始跌 4.8–14.8 pct | 不测过程合规 | 高达 ~20% 表面正确系推理捷径蒙对（如仅看 ICD 漏查化验） |
| 双类待定校准拒答 | 全员系统性拒答不足 | 无拒答选项 | 缺数/模糊样本仍强行输出 Yes/No，构成合规雷区 |

- 归因与边界（本工作台推断）：现有 RLVR 推理模型沿用「答对奖励、弃权零分」激励，迁移至临床会借统计共现脑补未查证指标（如见抗生素即推定确诊）。未经显式拒答惩罚训练（Abstention-aware RL）的通用模型，不宜用于无人复核的临床审批、商保理赔拒付（Prior Authorization）或试验入排筛选。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Scale AI Labs 发布面向纵向电子健康档案（EHR）的临床医学推理校准审计基准 CliniCARE-Bench（https://arxiv.org/abs/2608.07796 ）。不同于传统多选题医学测试（如 MedQA），该基准利用真实世界纵向多模态病历结构评测大模型在鉴别诊断、检验开具与风险分层中的置信度校准（Calibration）与证据归因严谨度，量化模型在证据不完备临床场景下的过度自信幻觉率。
> — 原文摘录，文字段落 1；证据 `digest-material-5eab0e1578b9b065576c1b3224c0a65fa7851c91c816911f3f2a01a2e2739b73-excerpt-1@1`

一手材料：

- CliniCARE-Bench: Clinical Calibrated Audit of Medical Reasoning in Longitudinal Electronic Health Records (arXiv:2608.07796) · Scale AI Labs · [原站](https://arxiv.org/abs/2608.07796) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/5eab0e1578b9b065576c1b3224c0a65fa7851c91c816911f3f2a01a2e2739b73)
  材料版本 `digest-material-5eab0e1578b9b065576c1b3224c0a65fa7851c91c816911f3f2a01a2e2739b73@1`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 Scale AI Labs 发布面向纵向电子健康档案（EHR）的临床医学推理校准审计基准 CliniCARE-Bench（https://arxiv.org/abs/2608.07796 ）。不同于传统多选题医学测试（如 MedQA），该基准利用真实世界纵向多模态病历结构评测大模型在鉴别诊断、检验开具与风险分层中的置信度校准（Calibration）与证据归因严谨度，量化模型在证据不完备临床场景下的过度自信幻觉率。 — 原文提取

归属与范围：一手核查锚定 arXiv:2608.07796《CliniCARE-Bench: Clinical Calibrated Audit of Medical Reasoning in EHR》（Scale AI Labs × Stanford × Emory × Vanderbilt × UCSC，2026-08），拆解受控工具环境、四元拒答机制及 16 个智能体无缺陷准确率坍塌实证，并标注 Scale AI 医疗标注商业激励。

来源缺口：

- `not_disclosed`：CliniCARE-Bench 底层病历全部源自单中心重症与住院数据库 MIMIC-IV (v3.1)，尚未覆盖多中心社区门诊慢性病随访及多模态医学影像原片（DICOM）联合推理场景。

[返回赛道总览](../赛道总览.md#digest-5eab0e1578b9b065) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
