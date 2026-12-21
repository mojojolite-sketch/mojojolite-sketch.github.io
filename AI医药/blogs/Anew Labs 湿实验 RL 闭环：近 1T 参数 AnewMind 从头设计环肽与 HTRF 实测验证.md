---
title: "Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证"
type: blog_digest
sector: "AI医药"
source: "Anew Labs 官方技术博客"
published_at: "2026-12-17"
raw_sha256: "c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d"
material_version: "digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d@1"
origin_url: "https://anewbt.com/blog/anewmind-wetlab-rl"
trigger_source: "DeepTech深科技"
trigger_url: "https://mp.weixin.qq.com/s/H91i0RxqbzaKceJIhgKZ9Q"
trigger_title: "字节Anew Labs跑通湿实验LLM强化学习闭环，从头设计环肽获实测验证"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "从头蛋白与分子设计"
secondary_topics: ["自动化合成与湿实验闭环"]
topic_confidence: 0.95
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-c18b87a973e7fe28"></a>
# Anew Labs 湿实验 RL 闭环：近 1T 参数 AnewMind 从头设计环肽与 HTRF 实测验证

2026-12-17 · Anew Labs 官方技术博客 · 有来源缺口

[本地原件归档](../../../raw/c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d) · 固定材料版本 `digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d@1` · [一手原站](https://anewbt.com/blog/anewmind-wetlab-rl) · [触发线索（DeepTech深科技）](https://mp.weixin.qq.com/s/H91i0RxqbzaKceJIhgKZ9Q)

## 观点

- 观点：==Anew Labs 将 3 轮百万级展示筛选重构为 RL 环境，使近 1T 参数 AnewMind 环肽从头设计 HTRF 命中率达 13%==，逼近药化专家基于湿实验池加生信去噪的挑选水平（14%）。
- 定义：湿实验智能体强化学习（Agentic RL，大模型在隔离工具环境中多轮调用计算生物工具并依实验反馈自我迭代的范式）将高噪展示筛选转为可迁移物理化学设计能力。
- 背景与归属：字节跳动分拆 AI 制药公司 Anew Labs（2026-12-17 官方技术博客），意在展示自研 AnewMind 与 AnewDDE 平台闭环，具商业立场。

## 领域运行图景与关键约束锚点

早期环肽（Peptides，首尾成环的多肽分子，兼具近小分子跨膜性与近生物药高选择性，但单点突变即可引发构象剧变）发现长期卡在验证器断层：高精度低通量体外结合测定（HTRF，均相时间分辨荧光）单批仅能合成验证百条量级、周期长且昂贵，无法供给强化学习所需的海量交互；高通量 mRNA Display 单轮可筛约 10⁶ 条序列，却混杂大量背景假阳性与偶发扩增尖峰，直接按原始读数挑选仅得 4% 实测命中率。

高噪百万级展示筛选与昂贵低通量 HTRF 之间存在验证断层 → 追踪连续 3 轮富集速率并对无相邻轮次支撑的尖峰降权，限定 1–3 步局部突变并以相对母本净增益结算 → ==堵死死记阳性池与高分模板躺赢捷径，提炼出可跨轮外推的湿实验奖励信号==（失效边界：奖励校准仍依赖多轮筛选连续性，单轮快照筛选无法直接套用）。

系统架构上，Anew Labs 构建了面向近 1T 参数稀疏 MoE 推理模型 AnewMind（公司自研药物研发推理基座）的科研沙盒（Sandbox，云端隔离执行环境，支持代码运行与工具链编排），并接入药物发现引擎 AnewDDE（集成结构预测、亲和力打分与分子设计的智能体平台）旗下的 AnewFold（自研复合物结构预测模型）、Protenix v2（外部复合物折叠预测模型）、OpenDDE、ProteinMPNN 与 ESMFold2：

- 确定性工具缓存：网关前置共享缓存确保同输入返回严格一致结果，剥离工具层随机方差，使奖励差异纯粹归因于策略改进。
- Partial Rollout 与药化 Skill 内化：超长轨迹（数十次调用、十万级 token）连同沙盒状态原位挂起并跨迭代续跑，辅以策略版本号重要性采样校正与药化工作流蒸馏冷启动，防止过早停止或冗余漂移。

## 64 项评测、化学直觉迁移与前瞻性 HTRF 湿实验实证

在 64 道独立测试题上，AnewMind 平均奖励于第 25 步触顶 0.184（第 35 步稳于 0.170），单样本相对净增益中位数由基座的 -0.065 右移至 +0.169；推理采样扩展下，RL 模型 Best-of-1（0.152）即超基座 Best-of-4（0.129），Best-of-8 达 0.401（逾基座 0.195 两倍）。

![Anew Labs 官方图 5：64 项独立测试任务上的推理采样扩展与单样本奖励分布右移](assets/anewmind_wetlab_rl_fig5_scaling.webp)

- 位点与微环境迁移：基座将 22.3% 修改扎堆于 12 号位（P12，环肽序列第 12 位氨基酸位点）并偏好大体积芳香疏水残基（Y/F/W）；RL 后回调 P12/P5 聚集、转向 P1–P7 协同，削减 Y/F/W 并富集极性带电残基（N/R/D/Q），每题 8 次采样均产 6.92 条不同序列，用满 3 位突变均获 +0.245 净增益。

![Anew Labs 官方图 7：强化学习前后环肽位点与残基二维偏好迁移矩阵（RL − Base）](assets/anewmind_wetlab_rl_fig7_pos_res.webp)

- 35 分钟沙盒自主决策：模型在评测中自发展现三类药化闭环——用 5 次 ProteinMPNN 复测（NLL 2.23 降至 2.07）推翻组氨酸直觉改选双 N（+0.87）；遇折叠模型界面分歧时加跑 OpenDDE 对冲设计 P6/P9（+0.56）；自写脚本检出 14.84 Å 断环假象并换种子重跑 Protenix v2 找回 1.90 Å 闭合共识构象（ipTM 0.660 升至 0.961，+1.22）。

| 实验分组 | 起点与任务形态 | 样本与协议 | 实测指标 |
| --- | --- | --- | --- |
| 跨轮盲测（第 3 轮 → 终轮） | 第 3 轮序列外推终轮高活性 | 1–8 次采样（随机 0.7%） | Best-of-1 8.0% vs 4.5%；Best-of-8 32.0% vs 16.0% |
| HTRF：mRNA 原始排序 | 已筛湿实验池按富集速挑题 | 合成实测约 100 条 | 命中率 4%（受假阳性拖累） |
| HTRF：药化专家 + 生信 | 已筛湿实验池加生信去噪 | 合成实测约 100 条 | 命中率 14%（依赖现成池） |
| HTRF：AnewMind RL | 随机序列零先验从头设计 | 合成实测约 100 条 | 命中率 13%（开放空间逼近专家） |

![Anew Labs 官方图 12：前瞻性低通量 HTRF 湿实验三组命中率对比（4% vs 14% vs 13%）](assets/anewmind_wetlab_rl_fig12_htrf.webp)

## 交叉核查与口径边界

| 核查项 | 官方博客口径 | 一手比对与未披露边界（本工作台核查） |
| --- | --- | --- |
| 模型架构升级 | 称 AnewMind 为近 1T 稀疏 MoE | 本工作台核查 2026-09-25 AnewDDE 预印本（彼时为千亿全参、纳米抗体 SPR 命中率 10.7%）：总参/激活参配比、基座来源与 RL 算力均未披露。 |
| 湿实验转化门槛 | 从头设计约 100 条获 13% HTRF 命中 | 本工作台推断：未公开靶点名称、纳摩尔亲和力截断阈值（Kd/IC50）及跨膜渗透与蛋白酶解稳定性，临床前成药性尚待验证。 |

---

## 原文摘录与一手信源存证

> 在不依赖任何实验结果、直接从头设计（De Novo Design）的条件下，强化学习后的 AnewMind 候选环肽实测命中率达到 13%，高于仅按 mRNA Display 原始信号排序的基线（4%），并逼近“药化专家基于实验结果 + 生信去噪筛选”的效果（14%）。
> — 原文摘录，文字段落 1；证据 `digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d-excerpt-1@2`

> 固定 rollout 窗口会截断大量长尾轨迹，既浪费采样算力，也会造成训练长度分布偏置。为此，团队引入 Partial Rollout 机制：超窗轨迹连同会话与沙盒状态一并挂起，后续从断点原位续跑；再通过控制策略陈旧度（staleness）并配合重要性采样校正，显著提升长轨迹利用率。
> — 原文摘录，文字段落 2；证据 `digest-material-c18b87a973e7fe283c46c0eedeaa81f451278c62ab66e2391e1103afba72442d-excerpt-2@2`

一手材料：

- Training AnewMind on Real Wet-Lab Data: A Closed RL Loop for De Novo Cyclic Peptide Design · Anew Labs · [原站](https://anewbt.com/blog/anewmind-wetlab-rl) · [主体档案：Anew Labs](../entities/companies/Anew%20Labs.md) · [本地原件](../../../raw/4541ab352fc4c4b1fd6b8b0e53a7362d11d58ae9e861a39c348be0879f49eb9a)
  材料版本 `digest-material-4541ab352fc4c4b1fd6b8b0e53a7362d11d58ae9e861a39c348be0879f49eb9a@1`；获取方式 `http_full_text`。
  > Figure 1 | Wet-lab-driven reinforcement learning loop. — 原文提取
  > Large language models (LLMs) have made rapid gains in math and code for a simple reason: compilers and proof checkers return cheap, deterministic pass/fail feedback, letting RL scale through massive trial and error. — 原文提取
- AnewDDE: An Agentic Drug Discovery Engine for Biomolecular Interaction Modelling and Closed-Loop Design (bioRxiv 2026.09.20.752967) · Anew Labs Team, Kai Liu (bioRxiv) · [原站](https://www.biorxiv.org/content/10.64898/2026.09.20.752967v1) · [主体档案：Anew Labs](../entities/companies/Anew%20Labs.md) · [本地原件](../../../raw/cf7fb3db089043493fdc1ce3b4a94500ae6218628ae7a9996f61e2990b73576b)
  材料版本 `digest-material-cf7fb3db089043493fdc1ce3b4a94500ae6218628ae7a9996f61e2990b73576b@1`；获取方式 `http_full_text`。
  > Abstract Accurate modelling of biomolecular interactions is fundamental to drug discovery, yet current artificial intelligence (AI) workflows remain fragmented across structure prediction, affinity estimation, molecular design, and experimental decision-making. — 原文提取
  > Competing Interest Statement The authors have declared no competing interest. — 原文提取

归属与范围：已直接抓取并完整读取 Anew Labs 官方英文技术博客全文（15,063 字符，含 ~10^6 mRNA Display 规模与约 100 条/组前瞻性 HTRF 合成实测口径，并归档 Fig. 5 / Fig. 7 / Fig. 12 三张一手原图至本地 assets），同时交叉核验 AnewDDE bioRxiv 预印本（2026.09.20.752967）与 2026-09 分拆融资治理结构，补齐 Anew Labs 与字节跳动实体档案及分拆/算力供给关系边。

来源缺口：

- `not_disclosed`：Anew Labs 官方技术博客未披露本次环肽筛选与从头设计的具体生物靶点名称、前瞻性 HTRF 湿实验判定阳性的定量亲和力阈值（如 Kd 或 IC50 纳摩尔截断标准）、环肽细胞跨膜渗透率与代谢稳定性数据，以及近 1T 稀疏 MoE 模型 AnewMind 的激活参数量与单轮 RL 算力消耗。 [线索](https://anewbt.com/blog/anewmind-wetlab-rl)

[返回赛道总览](../赛道总览.md#digest-c18b87a973e7fe28) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
