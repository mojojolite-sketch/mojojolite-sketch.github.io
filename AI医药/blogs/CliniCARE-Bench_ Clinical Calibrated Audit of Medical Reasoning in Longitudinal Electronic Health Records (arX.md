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
- 观点：==医疗AI须转向纵向病历取证与校准拒答==；16系统均拒答不足。
- 定义：Scale AI纵向EHR基准CliniCARE-Bench。
- 背景与归属：Scale AI Labs（arXiv:2608.07796），具商用立场。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1. (A) Clinician-authored scenarios are instantiated as patient-specific MIMIC…](assets/auto_pdf_5eab0e15_fig1.webp)
![原论文 p.11 · Figure 2. From scenario specification to patient-specific adjudication. (A) The post…](assets/auto_pdf_5eab0e15_fig2.webp)
![原论文 p.13 · Figure 3. Reasoning-skill and specialty coverage across the 25 CliniCARE-Bench scena…](assets/auto_pdf_5eab0e15_fig3.webp)
<!-- primary-visual-gallery:end -->

## 靶点路径与标准疗法（SoC）基线
MedQA（医考单选）掩盖Longitudinal Electronic（纵向电子）Health Records（健康档案EHR）Medical Reasoning（医学推理）缺数风险。该750例Clinical Calibrated审计测Calibration（置信度校准）。缺数病历 → 受控审计 → ==16系统降4.8至14.8点==（全员拒答失灵）。本工作台核查漏洞成立，推断禁无人审批。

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
