---
title: "Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg（对话 Isomorphic Labs 总裁 Max Jaderberg：AI 药物设计引擎与数据战略）"
type: blog_digest
sector: "AI训练与数据"
source: "No Priors"
published_at: "2026-11-12"
raw_sha256: "9016417cdc8ce77d2d9de3e953079508e154e823cfb1295721cba4715a6dbe81"
material_version: "digest-material-9016417cdc8ce77d2d9de3e953079508e154e823cfb1295721cba4715a6dbe81@1"
origin_url: "https://www.youtube.com/watch?v=IiKf3BgBezE"
trigger_source: "No Priors"
trigger_url: "https://www.youtube.com/watch?v=IiKf3BgBezE"
trigger_title: "Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["自进化、对齐与研判", "架构、表征与缩放定律"]
topic_confidence: 0.3135
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "synthetic_expert_data", "pattern_id": "compute_bounded_synthetic", "system": "IsoDDE", "entity": "Isomorphic Labs", "mechanism": "针对公开与药企历史库存在采集偏差的痛点，自主生成高覆盖度实验与计算训练数据，驱动跨靶点与跨疾病泛化。", "metric_or_tradeoff": "观测到显著数据缩放律，Runs N' Poses 最难分布外结构预测准确率较 AlphaFold 3 提升超 2 倍；代价为高资本投入。", "source_url": "https://www.youtube.com/watch?v=IiKf3BgBezE"}, {"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "IsoDDE", "entity": "Isomorphic Labs", "mechanism": "将结构预测、结合亲和力、ADMET 药代动力学与早期毒理整合进统一 in silico 模拟引擎，配合自动化湿实验与合成人体组织替代经验试错。", "metric_or_tradeoff": "新型抗体抗原高精度界面预测较 AF3 提升 2.3 倍，盲口袋识别较 P2Rank 提升 1.4 倍；尚缺人体临床终点验证。", "source_url": "https://www.isomorphiclabs.com/articles/the-isomorphic-labs-drug-design-engine-unlocks-a-new-frontier"}]
---

<a id="digest-9016417cdc8ce77d"></a>
# Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg（对话 Isomorphic Labs 总裁 Max Jaderberg：AI 药物设计引擎与数据战略）

2026-11-12 · No Priors · 有来源缺口

[本地原件归档](../../../raw/9016417cdc8ce77d2d9de3e953079508e154e823cfb1295721cba4715a6dbe81) · 固定材料版本 `digest-material-9016417cdc8ce77d2d9de3e953079508e154e823cfb1295721cba4715a6dbe81@1` · [一手原站](https://www.youtube.com/watch?v=IiKf3BgBezE)

## 观点

- 观点：Isomorphic Labs 将新药研发的瓶颈归因于经验试错与低保真动物毒理模型，以自产数据与统一引擎 IsoDDE 推进跨靶点泛化，商业上拒绝出售 API 或模型 Token，全部下注自建管线与大药企联合开发。
- 定义：IsoDDE 是面向小分子与生物大分子的统一 in silico 药物设计引擎，覆盖结构、亲和力与毒理预测，目前仍缺人体临床终点验证。
- 背景与归属：No Priors 访谈 Isomorphic Labs 总裁 Max Jaderberg；利益披露为受访方正推进管线与融资，立场偏乐观。

## 研发停滞与临床前毒理瓶颈

- 传统新药研发周期约 15 年、单款获批疗法成本约 15 亿美元（\$1.5B）；尽管科研文献与研发预算呈指数级增长，年度新药获批数量数十年来基本持平。
- 后期临床毒性与临床前可预测性不足是主要失败原因：大鼠等传统动物模型对人体临床毒性与脱靶效应的预测准确率仅约 30%，迫使制药业长期受困于低速的湿实验经验试错。
- Max Jaderberg 将长期目标定为达到实验级精度（experimental accuracy），通过高精度 in silico 模拟模型结合合成人体组织与自动化湿实验，逐步减少对动物实验的依赖。

## 从 AlphaFold 3 到 IsoDDE 引擎与自产数据飞轮

- 延续 DeepMind 在 AlphaFold 3 上验证的跨生物空间泛化路线，Isomorphic Labs 构建了跨疾病领域、跨靶点类别与跨分子模态的统一自研引擎 IsoDDE；Jaderberg 认为攻克疾病需要组装半打以上 AlphaFold 量级的突破。
- 除静态蛋白折叠外，IsoDDE 面向蛋白与小分子及生物大分子相互作用、结合亲和力、药代动力学（ADMET）与早期临床毒理联合预测，以支持复杂通路上的多靶点优化与多药联合方案。
- 在数据战略上，Jaderberg 指出公开库与药企历史库多为被动采集的副产品，存在显著分布偏差；Isomorphic Labs 选择自主生成高覆盖度数据以驱动泛化，并报告在内部观测到明确的数据缩放律。
- 本工作台核查：据 Isomorphic Labs 2026 年 2 月发布的 IsoDDE 技术报告，该引擎在 Runs N' Poses 基准最难分布外区间（0–20 相似度）的结构预测准确率较 AlphaFold 3 提升超 2 倍（成功预测 NKG2D 二聚体界面 8EA6 隐蔽口袋），在新型抗体抗原高精度界面（DockQ 大于 0.8）较 AlphaFold 3 提升 2.3 倍、较 Boltz-2 提升 19.8 倍，结合亲和力预测超越物理方法 FEP+，盲口袋识别较 P2Rank 提升 1.4 倍。

## 跨学科组织结构与无生物背景工程文化

- Jaderberg 透露，Isomorphic Labs 招募的机器学习研究员与工程师中，60%–80% 在入职前并无高中或基础大学课程之外的生物或化学专业背景。
- 管理层将这种局外人工程视角视为打破传统制药教条的资产，通过让 ML 工程师与内部湿实验生物化学家及大药企合作团队紧密协同，将生物问题转化为可迭代的机器学习建模与数据工程问题。
- 领导层履历方面，Max Jaderberg 曾联合创立计算机视觉公司 Vision Factory（2014 年被 Google DeepMind 收购），在 DeepMind 领导 Open-Ended Learning 团队参与 Capture the Flag 与 AlphaStar，2022 年出任 Isomorphic Labs 首席 AI 官并于 2026 年 1 月升任总裁（President）。

## 拒绝 API 化与管线自建、药企联盟商业模式

- 区别于对外开放 API、按 Token 计费或提供 SaaS 订阅的前沿大模型实验室，Isomorphic Labs 将 IsoDDE 严格留在内部，明确不出售外部 API 或模型 Token，以完整捕获下游新药商业价值。
- 内部自建管线初期聚焦肿瘤、免疫与炎症三大方向，同时与大型制药企业开展多靶点联合开发：
  - Eli Lilly（2024 年 1 月公布）：\$45M 预付款及多靶点小分子里程碑分成。
  - Novartis（2024 年 1 月公布）：\$37.5M 初始预付款及数十亿美元级里程碑结构，并于 2025 年 2 月按相同条款扩展最多 3 个新增研究项目（本工作台核查）。
  - Johnson & Johnson（2026 年 1 月公布，本工作台核查）：覆盖小分子、抗体、多肽、分子胶及大分子生物药设计的广谱合作。
- 资本层面，公司 2021 年自 Alphabet 分拆，2025 年 3 月完成由 Thrive Capital 领投、GV 与 Alphabet 参投的 \$600M 首轮外部融资；本工作台核查显示，公司随后于 2026 年 5 月完成 \$2.1B B 轮，并于本次访谈后第五天（2026 年 11 月 17 日）完成由 Greenoaks 与 Sequoia Capital 联合领投的 \$5B C 轮，累计披露外部融资达 \$7.7B。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| 外部融资规模 | 仅列 2025 年 3 月 \$600M 首轮外部融资 | 本工作台核查：2026 年 5 月 B 轮 \$2.1B、11 月 C 轮 \$5B，累计 \$7.7B（估值未披露）。 |
| 药企联盟版图 | 仅列 Eli Lilly（\$45M）与 Novartis（\$37.5M） | 本工作台核查：Novartis 2025 年 2 月增签 3 项，2026 年 1 月新增 Johnson & Johnson 合作。 |
| 临床转化进度 | 强调以模拟替代动物实验并推进肿瘤与免疫管线 | 本工作台核查：截至 2026 年 11 月尚无候选药进入人体临床，靶点与临床前原始数据未公开。 |
| 基准外推边界 | 强调 IsoDDE 跨靶点泛化与自产数据缩放律 | 本工作台推断：Runs N' Poses 与 DockQ 优势属计算层指标，人体临床低毒理率仍待验证。 |

---

## 原文摘录与一手信源存证

> Isomorphic Labs总裁Max Jaderberg在Sarah Guo与Elad Gil主持的《No Priors》访谈中指出，传统新药研发周期约15年、成本约15亿美元且受困于后期临床毒性失败，而Isomorphic旨在用高精度in-silico预测模型替代经验试错。
> — 原文摘录，文字段落 1；证据 `digest-material-9016417cdc8ce77d2d9de3e953079508e154e823cfb1295721cba4715a6dbe81-excerpt-1@2`

> 他透露公司60%–80%的ML研究员并无生物或化学专业背景，以跨疾病泛化（聚焦肿瘤、免疫与炎症）的工程视角推进AlphaFold体系演化；商业上明确不对外出售API或模型Token，坚持保留设计引擎自建管线并与大型药企联合开发。
> — 原文摘录，文字段落 2；证据 `digest-material-9016417cdc8ce77d2d9de3e953079508e154e823cfb1295721cba4715a6dbe81-excerpt-2@1`

一手材料：

- Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg · No Priors · [原站](https://www.youtube.com/watch?v=IiKf3BgBezE) · [主体档案：Isomorphic Labs](../entities/companies/Isomorphic%20Labs.md) / [主体档案：Conviction](../entities/funds/Conviction.md) / [主体档案：No Priors](../entities/labs/No%20Priors.md) · [本地原件](../../../raw/ca2290a859173a56e88f62258a2f7bc6bb0788c64e9770da83fc42339d5601b8)
  材料版本 `digest-material-ca2290a859173a56e88f62258a2f7bc6bb0788c64e9770da83fc42339d5601b8@1`；获取方式 `web_search_verified_primary`。
  > Primary Source Verification Snapshot (d0058) Title: Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg Source / Show: No Priors Podcast (hosted by Sarah Guo and Elad Gil) Guest: Max Jaderberg, — 原文提取
  > biopharma from empirical trial-and-error toward precision in silico molecule engineering, eventually pairing predictive AI models with synthetic human tissues and automated wet labs to phase down animal testing.  2. AlphaFold 3 — 原文提取
- The Isomorphic Labs Drug Design Engine unlocks a new frontier beyond AlphaFold · Isomorphic Labs · [原站](https://www.isomorphiclabs.com/articles/the-isomorphic-labs-drug-design-engine-unlocks-a-new-frontier) · [主体档案：Isomorphic Labs](../entities/companies/Isomorphic%20Labs.md) · [本地原件](../../../raw/736f40b10c10e07137a03f816fa49737dde6b85f9563822cf52a0c1f426f45f0)
  材料版本 `digest-material-736f40b10c10e07137a03f816fa49737dde6b85f9563822cf52a0c1f426f45f0@1`；获取方式 `http_full_text`。
  > Today, we are excited to share an update on our progress towards a new frontier of drug design. — 原文提取
  > IsoDDE offers a scalable foundation for AI drug design, providing the predictive fidelity required to navigate novel biological systems with unprecedented accuracy. — 原文提取

归属与范围：已核实 No Priors 第 159 期视频及播客发布信息（2026-11-12，39 分钟），并交叉检索 Isomorphic Labs 2026 年 2 月 IsoDDE 技术报告、官网团队档案、Conviction 主页及 2026 年 5 月与 11 月两轮最新融资与药企合作披露。

来源缺口：

- `not_disclosed`：IsoDDE 完整模型架构、内部自产湿实验数据集规模以及临床毒理预测模块的端到端人体临床验证准确率未公开披露。 [线索](https://www.isomorphiclabs.com/articles/the-isomorphic-labs-drug-design-engine-unlocks-a-new-frontier)
- `not_disclosed`：Isomorphic Labs 肿瘤、免疫与炎症内部管线的具体靶点、分子模态、临床前原始数据及首款候选药物进入人体临床试验的时间表尚未公开。 [线索](https://www.isomorphiclabs.com/)
- `not_disclosed`：2026 年 11 月 50 亿美元 C 轮融资估值及 Eli Lilly、Novartis、Johnson & Johnson 合作项目的分阶段里程碑触发细则未完整公开。
- `unverified_claim`：实体关系入库跳过 (Max Jaderberg --affiliated\_with--\> Isomorphic Labs)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `unverified_claim`：实体关系入库跳过 (Sarah Guo --controls\_account--\> No Priors)：谓词 'controls\_account' 不允许 to 实体类型 'organization'（仅允许 \['account'\]）

[返回赛道总览](../赛道总览.md#digest-9016417cdc8ce77d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
