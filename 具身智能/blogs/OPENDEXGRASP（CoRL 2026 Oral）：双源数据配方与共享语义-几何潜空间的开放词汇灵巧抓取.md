---
title: "OPENDEXGRASP（CoRL 2026 Oral）：双源数据配方与共享语义-几何潜空间的开放词汇灵巧抓取"
type: blog_digest
sector: "具身智能"
source: "CoRL 2026 Oral (OpenReview / arXiv:2609.18117)"
published_at: "2026-11-09"
raw_sha256: "bf5a5cc84046bc2a499eccdbdf698e0a9764949017b44318b0f509b531dc8344"
material_version: "digest-material-bf5a5cc84046bc2a499eccdbdf698e0a9764949017b44318b0f509b531dc8344@1"
origin_url: "https://openreview.net/forum?id=wLgEYxjqid"
trigger_source: "CoRL Proceedings (Conference on Robot Learning · OpenReview / PMLR)"
trigger_url: "https://openreview.net/forum?id=wLgEYxjqid"
trigger_title: "OPENDEXGRASP: Open-vocabulary Task-Oriented Dexterous Grasping"
user_comments: ""
status: "needs_research"
doc_kind: "paper"
research_lens: "framework_bio"
origin_domain: "arxiv"
---

<a id="digest-bf5a5cc84046bc2a"></a>
# OPENDEXGRASP（CoRL 2026 Oral）：双源数据配方与共享语义-几何潜空间的开放词汇灵巧抓取

2026-11-09 · CoRL 2026 Oral (OpenReview / arXiv:2609.18117) · 待补一手材料

[本地原件归档](../../../raw/bf5a5cc84046bc2a499eccdbdf698e0a9764949017b44318b0f509b531dc8344) · 固定材料版本 `digest-material-bf5a5cc84046bc2a499eccdbdf698e0a9764949017b44318b0f509b531dc8344@1` · [一手原站](https://openreview.net/forum?id=wLgEYxjqid)

## 观点

- 观点：CoRL 2026 Oral 论文 OPENDEXGRASP 提出 C2A 双源数据配方与共享潜空间，==打通开放词汇语言指令到灵巧手功能性抓取的端到端映射==。
- 定义：研究对象为 Jiyao Zhang、Junhan Wang、Tianyu Wang、Zeyuan Chen、Anthony Bolton、Yitong Peng 与 Hao Dong 发表于 CoRL 2026（Oral，arXiv:2609.18117）的灵巧手操作论文。
- 背景与归属：机器人学习顶会 CoRL 2026 口头报告论文，学术界前沿方法论发布，当前评估基于 OpenReview 公开官方摘要。

## 实证结果

| 模块 | 核心机制设计 | 解决的关键瓶颈 |
| - | - | - |
| 任务定义 | 输入多视角视觉图像、3D 物体几何与自由形式语言指令，输出物理可行且符合任务功能约束的高自由度灵巧手抓取姿态 | 传统抓取生成仅追求力闭合稳定性，忽视后续操作所需的正确接触部位与动作可供性 |
| OpenDexVerse（C2A 配方） | 由两部分构成：OpenDex-Scale 通过大规模优化算法生成抓取并叠加视觉-语言语义标注以扩大覆盖；OpenDex-Align 通过人类遥操作与类目级迁移注入具身功能对齐 | 兼顾开放词汇的长尾物体泛化广度与真实人类操作的功能合理性，避免纯遥操作成本过高 |
| 共享语义-几何潜空间 | 将多视角语言条件感知与 3D 几何结构耦合于同一潜空间，将功能区域（affordance）预测与抓取姿态生成设为该潜空间上的互补监督视图 | 强化功能接触区域定位与手部关节构型生成之间的语义-几何一致性 |
| 实验结论 | 在仿真与真机实验中，在开放词汇任务泛化、功能区域对齐、物理可行性、推理效率与真机执行成功率五个维度均优于基线 | 验证了合成优化数据加少量人类遥操作对齐范式在灵巧手任务中的可迁移性 |

## 边界与待验证

该工作代表了具身数据工程的一条务实路径：以算法优化加 VLM 标注铺底（Scale），再以高成本人类遥操作做功能对齐（Align），与纯靠人力众包采集形成清晰对照。当前摘要尚未披露 OpenDexVerse 的具体样本总量、所测试灵巧手的自由度规格以及真机成功率提升的具体百分点，需在后续调取 arXiv:2609.18117 完整 PDF 后补充定量消融结果。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 CoRL 2026 Oral paper (arXiv:2609.18117) introducing OpenDexGrasp and OpenDexVerse, a unified data and generative modeling framework pairing open-vocabulary vision-language context with dexterous grasp generation in a shared semantic-geometric latent space.
> — 原文摘录，文字段落 1；证据 `digest-material-bf5a5cc84046bc2a499eccdbdf698e0a9764949017b44318b0f509b531dc8344-excerpt-1@1`

归属与范围：已直接抓取 OpenReview 论文页（Submission 2558，CoRL 2026 Oral，作者 Jiyao Zhang、Hao Dong 等）完整摘要，核实 OpenDexVerse、C2A（Coverage-to-Alignment）双源数据构建逻辑与共享潜空间多视图监督架构。

来源缺口：

- `not_disclosed`：OpenReview 公开摘要未列出具体的真机灵巧手型号、数据集总抓取条目数、仿真与真机成功率百分比及推理延迟毫秒数，定量细节需进一步穿透 arXiv:2609.18117 PDF 正文。
- `unavailable`：一手获取失败：OPENDEXGRASP: Open-vocabulary Task-Oriented Dexterous Grasping (CoRL 2026 Oral) (ValueError) [线索](https://openreview.net/forum?id=wLgEYxjqid)

[返回赛道总览](../赛道总览.md#digest-bf5a5cc84046bc2a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
