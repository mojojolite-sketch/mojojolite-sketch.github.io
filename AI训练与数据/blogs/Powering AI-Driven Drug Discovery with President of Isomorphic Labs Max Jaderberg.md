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

- 观点：==Isomorphic Labs 以自产数据与统一引擎 IsoDDE 破局动物毒理低预测率，拒绝出售 API，全部押注自建管线与大药企联研==。
- 定义：面向小分子与生物大分子的统一计算药物设计引擎，覆盖结构、亲和力与毒理预测，尚缺人体临床验证。
- 背景与归属：No Priors 2026-11-12 访谈总裁 Max Jaderberg，叠加 2026 年 2 月 IsoDDE 技术报告核验。

## 命题界定、主旨定义与操作框架

2026 年 11 月 12 日，No Priors 播客专访 Alphabet 分拆的 AI 制药公司 Isomorphic Labs（官方标识常写作 ISOMORPHIC LABS，简称 LABS）总裁 Max Jaderberg（原 DeepMind 开放式学习团队负责人，2022 年出任首席 AI 官，2026 年 1 月升任总裁）。访谈聚焦制药业长期停滞的真问题：尽管科研文献与研发投入呈指数增长，传统新药发现（Drug Discovery）仍耗时约 15 年、单款获批疗法耗资约 \$1.5B，年度新药获批数数十年来基本持平。

Jaderberg 将症结归因于临床前经验试错与低保真动物模型——大鼠等动物实验对人体临床毒性与脱靶效应的预测准确率仅约 30%。为此，公司提出一套涵盖模型架构、数据工程、组织配置与商业变现的四层框架：

- 统一药物设计引擎：在 DeepMind 结构预测模型 AlphaFold（2024 年发布的 AlphaFold 3 已拓展至蛋白-配体互作）基础之上，构建跨疾病与跨模态的统一计算系统 Isomorphic Labs Drug Design Engine（简称 Design Engine 或 IsoDDE）。
- 主动自产数据飞轮：摆脱公开库与药企历史库的被动采集偏差，主动生成高覆盖度实验数据以驱动泛化与缩放律。
- 无教条跨学科组织：60%–80% 的机器学习研究员与工程师入职前无高中或基础大学课程之外的生物或化学背景，与湿实验团队混编。
- 拒绝 API 化变现：把模型严格留在内部，靠自建管线与药企里程碑联盟捕获完整新药经济价值。

## 从 AlphaFold 3 到 IsoDDE 预测引擎实证

Jaderberg 认为彻底攻克疾病需要组装半打以上 AlphaFold 量级的技术突破。IsoDDE 的主要目标是在计算端（in silico）输出实验级精度的分子预测结果（Predictions），覆盖蛋白与小分子/大分子互作、小分子与靶点结合亲和力预测（Binding Affinity Prediction）、药代动力学（ADMET）及早期毒理，并逐步结合合成人体组织与自动化湿实验降低对动物实验的依赖。

- 动物毒理模型人体预测率仅约 30% 且公开库存在分布偏差 → 以自产高覆盖度数据训练统一引擎 IsoDDE 并推进跨靶点泛化 → ==IsoDDE 在 Runs N' Poses 最难分布外区间准确率超 AlphaFold 3 逾 2 倍==（失效边界：当前优势集中于计算层基准，尚未经人体临床终点验证）。
- 多模态基准实证（2026-02 技术报告）：低相似度区间预测 NKG2D（8EA6）隐蔽口袋；新型抗体界面（DockQ >0.8，n=334）超 AlphaFold 3 2.3 倍、超 Boltz-2 19.8 倍；亲和力在 FEP+ 4/OpenFE/CASP16 超越 FEP+；盲口袋识别较 P2Rank 提 1.4 倍。

## 商业模式与资本联盟版图

区别于对外开放 API、按 Token 计费或提供 SaaS 订阅的大模型实验室，Isomorphic Labs 明确不对外出售引擎接口，将商业化完全锚定于下游药物权益：

- 内部管线与药企联盟：自建管线聚焦肿瘤、免疫与炎症三大方向；对外与 Eli Lilly（2024-01，\$45M 预付款及多靶点里程碑）、Novartis（2024-01，\$37.5M 初始预付款及数十亿美元里程碑，2025-02 增扩最多 3 个项目）及 Johnson & Johnson（2026-01 公布，覆盖小分子、抗体、多肽与分子胶）达成联合开发。
- 巨额资本储备：2021 年自 Alphabet 分拆后，2025 年 3 月完成 Thrive Capital 领投、GV 与 Alphabet 参投的 \$600M 首轮外部融资；本工作台核查显示，公司于 2026 年 5 月完成 \$2.1B B 轮，并于本次访谈后第五天（2026-11-17）完成 Greenoaks 与 Sequoia Capital 领投的 \$5B C 轮，累计披露外部融资达 \$7.7B。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| 外部融资总额 | 仅提 2025-03 首轮 \$600M | 本工作台核查：2026-05 B 轮 \$2.1B、11-17 C 轮 \$5B，累计 \$7.7B（估值未披露） |
| 药企合作版图 | 仅列 Eli Lilly 与 Novartis 初始协议 | 本工作台核查：Novartis 2025-02 增签 3 项，2026-01 新增 Johnson & Johnson 合作 |
| 临床转化进度 | 强调模拟替代动物实验推进管线 | 本工作台核查：截至 2026-11 尚无候选药进入人体临床，靶点与临床前原始数据未公开 |
| 基准外推边界 | 强调跨靶点泛化与数据缩放律 | 本工作台推断：Runs N' Poses 与 DockQ 属计算指标，人体临床低毒理率仍待验证 |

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
