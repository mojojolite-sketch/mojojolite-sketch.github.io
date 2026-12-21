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
- 观点：AI 训练与数据赛道的价值重心正在从「出售离线静态专家工时」转向「嵌入企业生产流的自服务奖励建模与持续后训练工具链」。Trajectory 获 Sequoia Capital 领投、投后估值 \$3 亿的 A 轮融资，印证了头部资本对这一高毛利软件基础设施层的重注。
- 定义：Trajectory 主攻持续后训练（Continual Post-Training），通过 Continual Grading 与 GS1 算法让领域专家直接把日常纠偏转化为价值函数与模型权重更新。
- 背景与归属：基于 Sequoia Capital 与 Trajectory 官方融资披露；累计融资 \$6,000 万，其中 A 轮 \$4,500 万，NVIDIA、Bessemer Venture Partners 与 Bain Capital Ventures 参投。

## 经验断层：为什么离线专家标注在垂直场景失灵

Trajectory 由前 Google DeepMind、Apple 与斯坦福校友 Ronak Malde（CEO）、Michael Elabd 与 Arjun Karanam 创立，直击企业大模型落地的「经验断层（Experience Gap）」。无论闭源或开源基座模型，一旦预训练出厂，权重即处于静态冻结状态，无法从生产环境的业务错误与人工修改中持续积累经验。

传统数据供应商（如 Scale AI、Handshake、Mercor 早期模式）主要依赖外部兼职专家在脱敏沙箱中离线编写 Prompt-Response。但在真实投行建模、临床诊断与复杂法务审阅场景中，真正高价值的私有知识沉淀在企业每日发生的「专家修改痕迹（Diff）与退回批注」里。静态模型上线后重复犯下同类口径错误，单靠把规则堆入 Prompt 或向量库既推高推理成本，也会在长程任务中稀释注意力。

## Continual Grading 与 GS1：技术路径与三条范式对照

- Continual Grading（持续评分）：面向医生、律师与金融分析师等非算法背景专家提供自服务工作台，把日常业务流中的正负向纠偏动作实时沉淀为高密度过程奖励信号，省去内部 ML 团队手写 Reward 代码的门槛。
- GS1 持续后训练算法：用于承接小批量高频行业反馈并驱动万亿参数模型持续更新。本工作台推断，高频局部纠偏极易诱发灾难性遗忘与奖励黑客问题，GS1 在工程上大概率需要配合参数高效微调路由（如 LoRA/DoRA）与 KL 散度强正则约束，才能保住基座通用推理能力。

| 比较维度 | 传统离线 RLHF 与专家外包 | 上下文记忆堆叠（RAG / Prompt） | Trajectory 持续后训练平台 |
| --- | --- | --- | --- |
| 知识沉淀载体 | 离线静态微调包（按季度交付） | System Prompt 与向量检索库 | 模型权重与自定义价值函数持续内生更新 |
| 领域专家参与方式 | 脱离真实业务的外部兼职打标 | 手动维护繁琐规则库 | 业务流原位纠偏直接转化为后训练梯度信号 |
| 长程推理边际开销 | 固定，但面对新边界频繁出错 | 随规则增多 Token 消耗线性膨胀 | 零额外推理上下文开销，错题修正后持续生效 |
| 代表厂商与资本动态 | Scale AI / Surge / Mercor | Mem0 / Letta | Trajectory（Sequoia 领投，NVIDIA/Bessemer/Bain 参投，估值 \$3 亿） |

## 口径边界与利益披露

- 商业立场提示：原始材料源自领投方 Sequoia Capital 与被投公司 Trajectory 官方披露，双方均有充分激励将持续后训练塑造成替代传统外包标注与 RAG 的下一代基础设施范式。
- 待核查缺口：公开披露尚未给出 GS1 算法防灾难性遗忘的定量基准、客户生产环境留存率及多租户私有权重更新的算力成本结构，后续需结合真实企业 POC 与第三方评测持续跟踪。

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
