---
title: "Trajectory 获 Sequoia Capital 领投、NVIDIA 与 Bessemer 参投 $4,500 万 Series A（投后估值 $3 亿）：切入领域专家反馈驱动的持续后训练闭环"
type: blog_digest
sector: "AI训练与数据"
source: "Trajectory & Sequoia Capital"
published_at: "2026-10-15"
raw_sha256: "6a4f639d9b71a513f543f1d17a2073f1754e73341b0092a252c7c3240e11554d"
material_version: "digest-material-6a4f639d9b71a513f543f1d17a2073f1754e73341b0092a252c7c3240e11554d@1"
origin_url: "https://www.sequoiacap.com/companies/trajectory/"
trigger_source: "Sequoia Capital / Trajectory"
trigger_url: "https://www.sequoiacap.com/companies/trajectory/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
topic_confidence: 0.6487
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "synthetic_expert_data", "pattern_id": "domain_expert_feedback", "system": "Continual Grading + GS1 持续后训练平台", "entity": "Trajectory", "mechanism": "通过自服务工作台将非技术领域专家在生产流中的日常修改痕迹Diff与退回批注实时转化为过程奖励与自定义价值函数，由GS1算法驱动权重持续更新", "metric_or_tradeoff": "避免RAG规则上下文线性膨胀与离线外包标注脱节，但防灾难性遗忘的梯度正则化开销及GS1单次迭代算力成本尚未公开", "source_url": "https://www.sequoiacap.com/companies/trajectory/"}]
---

<a id="digest-6a4f639d9b71a513"></a>
# Trajectory 获 Sequoia Capital 领投、NVIDIA 与 Bessemer 参投 \$4,500 万 Series A（投后估值 \$3 亿）：切入领域专家反馈驱动的持续后训练闭环

2026-10-15 · Trajectory & Sequoia Capital · 有来源缺口

[本地原件归档](../../../raw/6a4f639d9b71a513f543f1d17a2073f1754e73341b0092a252c7c3240e11554d) · 固定材料版本 `digest-material-6a4f639d9b71a513f543f1d17a2073f1754e73341b0092a252c7c3240e11554d@1` · [一手原站](https://www.sequoiacap.com/companies/trajectory/)

## 观点

- 观点：==Trajectory 获 \$4,500 万 A 轮（估值 \$3 亿），将专家反馈实时转为持续后训练信号==。
- 定义：持续后训练（Continual Post-Training，上线后依纠偏增量更新权重）驱动长程智能体进化。
- 背景与归属：Sequoia Capital 与 Trajectory 2026-10-15 官方披露，具利益相关立场。

## 命题界定、主旨定义与操作框架

前 Google DeepMind、Apple 与斯坦福团队所创 Trajectory 完成 \$4,500 万 Series A（首轮规模机构融资），Sequoia 领投，NVIDIA、风投 Bessemer Venture 与 Bain Capital 参投。

模型出厂冻结 → 实时转化专家纠偏为 RL 奖励 → ==闭合企业智能体经验断层==（失效边界：未披露防遗忘实证与营收）。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 前 Google DeepMind、Apple 与斯坦福研究人员创立的 AI 后训练初创公司 Trajectory 完成 4,500 万美元 Series A 融资，投后估值达 3 亿美元，由红杉资本（Sequoia Capital）领投，NVIDIA、Bessemer Venture Partners 与 Bain Capital Ventures 参投。
> — 原文摘录，文字段落 1；证据 `digest-material-6a4f639d9b71a513f543f1d17a2073f1754e73341b0092a252c7c3240e11554d-excerpt-1@1`

一手材料：

- Trajectory 获 Sequoia Capital 领投、NVIDIA 与 Bessemer 参投 \$4,500 万 Series A（投后估值 \$3 亿）：切入领域专家反馈驱动的持续后训练闭环 · Sequoia Capital / Trajectory · [原站](https://www.sequoiacap.com/companies/trajectory/) · [主体档案：Trajectory](../entities/companies/Trajectory.md) / [主体档案：Sequoia Capital](../entities/funds/Sequoia%20Capital.md) / [主体档案：Ronak Malde](../entities/people/Ronak%20Malde.md) · [本地原件](../../../raw/6a4f639d9b71a513f543f1d17a2073f1754e73341b0092a252c7c3240e11554d)
  材料版本 `digest-material-6a4f639d9b71a513f543f1d17a2073f1754e73341b0092a252c7c3240e11554d@1`；获取方式 `tg_approved_source_update`。
  > 【信源巡检核心摘要】 前 Google DeepMind、Apple 与斯坦福研究人员创立的 AI 后训练初创公司 Trajectory 完成 4,500 万美元 Series A 融资，投后估值达 3 亿美元，由红杉资本（Sequoia Capital）领投，NVIDIA、Bessemer Venture Partners 与 Bain Capital Ventures 参投。 — 原文提取

归属与范围：前 Google DeepMind、Apple 与斯坦福研究人员创立的 AI 后训练初创公司 Trajectory 完成 4,500 万美元 Series A 融资，投后估值达 3 亿美元，由红杉资本（Sequoia Capital）领投，NVIDIA、Bessemer Venture Partners 与 Bain Capital Ventures 参投。公司聚焦将非技术领域专家的真实工作流反馈实时转化为长程智能体持续后训练（Continual Post-Training）与强化学习奖励信号。

来源缺口：

- `not_disclosed`：Trajectory GS1 持续后训练算法在防止基础模型灾难性遗忘（Catastrophic Forgetting）时的梯度正则化开销与单次迭代算力成本尚未发布公开论文。

[返回赛道总览](../赛道总览.md#digest-6a4f639d9b71a513) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
