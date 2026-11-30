# Mercor

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：Mercor 官方 Hugging Face 开源基准与数据集组织入口。
- 关联账号与官方入口：
  - Hugging Face（Mercor）：[账号主页](https://huggingface.co/mercor) · 登记对象 `digest-publisher-88370e0b565528fc2aea0dc6` — Mercor 官方 Hugging Face 开源基准与数据集组织入口。

## 1. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Mercor 在 2026 年 11 月 \$7.5 亿 Series D（\$200 亿估值）融资公告中未披露经审计 GAAP 净收入（扣除日均 ~\$500 万人类专家分账后的平台净留存率）及 2026 年 7 月收购 Deeptune 的具体交易对价。 [线索](https://www.mercor.com/research/)（关联：[《Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)》](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md)）
- `not_disclosed`：ACE-v1-heldout（400 题）与 APEX-Agents 闭源留存测试集的具体题目原文及完整评分 Rubric 因防数据污染未公开，外部仅能复验 ACE-v1-dev（80 题）与 mercor/apex-agents 开源子集。 [线索](https://huggingface.co/datasets/mercor/apex-agents)（关联：[《Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)》](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md)）
- `unverified_claim`：实体关系入库跳过 (Mercor --acquired--\> Deeptune)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)》](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md)）
- `unverified_claim`：实体关系入库跳过 (Mercor --acquired--\> Sepal AI)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)》](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md)）
- `unverified_claim`：实体关系入库跳过 (Brendan Foody --invested\_in--\> Daytona)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)》](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md)）
- `unverified_claim`：实体关系入库跳过 (Mercor --invested\_in--\> Daytona)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)》](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md)）

- [《Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)》](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md)：已抓取并归档 arXiv:2601.14242（APEX-Agents）完整论文文本与元数据快照（替代原 tg\_approved\_source\_update 摘要占坑），结合 arXiv:2512.04921（ACE）一手定量基准、Mercor \$750M Series D（\$20B 估值）与并购 Deeptune / Sepal AI / 参投 Daytona 脉络完成机制优先重构（清除 LaTeX 符号并补充论文 256 位专家、Table 4 Token/步数及 Table 5 异常删档等精细遥测，同时强化 Plato、OWE-Bench 及 Mercor 团队本体关系边）。

## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md)

2026-10-20 · 来源：Mercor Research · arXiv:2601.14242 & 2512.04921 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Mercor%20APEX-Agents%20%26%20AI%20Consumer%20Index%20%28ACE%29_%20Enterprise%20Multi-App%20Simulated%20Worlds%20vs%20Consumer%20Web-Grounding%20.md) · [微信原件](../../../../raw/0db679609c98e9b4fd15d137f9c00e899847eaa8434973de9a187d86ef38cbae) · 固定版本 `digest-material-0db679609c98e9b4fd15d137f9c00e899847eaa8434973de9a187d86ef38cbae@1`

> 【信源巡检核心摘要】 Mercor 研究团队开源长程专业服务评测套件 APEX-Agents（https://arxiv.org/abs/2601.14242 ，数据集 https://huggingface.co/datasets/mercor/apex-agents ）及消费级真实任务基准 The AI Consumer Index (ACE, https://arxiv.org/abs/2512.04921 ，数据集 https://huggingface.co/datasets/mercor/ACE )。

关联一手材料：

- APEX-Agents: AI Productivity Index for Agents (arXiv:2601.14242)（Mercor Research）· [原站](https://arxiv.org/abs/2601.14242) · [本地原件](../../../../raw/4136f03609d0873fbcfb6f07c4dd462498581f8ff699bce5debbe6fbf49e6220) · 版本 `digest-material-4136f03609d0873fbcfb6f07c4dd462498581f8ff699bce5debbe6fbf49e6220@1`
  > APEX–Agents Report GitHub Issue × Title: Content selection saved. Describe the issue below: Description: Submit without GitHub Submit in GitHub arXiv is now an independent nonprofit! — 原文提取
- The AI Consumer Index (ACE, arXiv:2512.04921) & APEX-Agents / Archipelago (arXiv:2601.14242) Quantitative Benchmark & Mercor \$20B Series D Dossier（Mercor Research）· [原站](https://arxiv.org/abs/2512.04921) · [本地原件](../../../../raw/6671d5eecf84806bee276cbd83422cbbddfe6eae31f83f3c0400c0d541253907) · 版本 `digest-material-6671d5eecf84806bee276cbd83422cbbddfe6eae31f83f3c0400c0d541253907@1`
  > ## 3. Mercor Corporate & M&A Context (2025–2026) - Founders: Brendan Foody (CEO), Adarsh Hiremath (CTO), Surya Midha (COO), founded April 2023. — 原文提取


## 3. 关联实体网络（Verified Entity Ontology）

- → Deeptune · 并购 / 接盘 [2026-07-01..至今]（human_certified/verified）
- → Sepal AI · 并购 / 接盘 [2026-02-01..至今]（human_certified/verified）
- → [Plato](../companies/Plato.md) · 竞争 / 对标 [2026-01-20..至今]（human_certified/verified）
- ← Victor Barres · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [Mercor Research](../companies/Mercor%20Research.md) · 任职 / 隶属 · research\_division（rule_verified/verified）
- → [OpenAI](../companies/OpenAI.md) · 供应 / 服务 · 专家后训练数据与 RL 环境（rule_verified/verified）
- ← Jason Wei · 任职 / 隶属 · Chief Scientist（rule_verified/verified）
- ← Jacob Cole · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← General Catalyst · 投资 / 领投 · Series D [2026-11-10..至今]（rule_verified/verified）
- ← Osvald Nitski · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [Brendan Foody](../people/Brendan%20Foody.md) · 创立 · Co-founder & CEO [2023-04-01..至今]（rule_verified/verified）
- ← Felicis · 投资 / 领投 · Series D [2026-11-10..至今]（rule_verified/verified）
- ← Benchmark · 投资 / 领投 · Series D [2026-11-10..至今]（rule_verified/verified）
- ← Edward Hu · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Surya Midha · 创立 · Co-founder & COO [2023-04-01..至今]（rule_verified/verified）
- → [Daytona](../companies/Daytona.md) · 收购 RL 沙盒 Deeptune 并参投 Daytona \$60M B 轮（human_certified/verified）
- ← [Bertie Vidgen](../people/Bertie%20Vidgen.md) · 任职 / 隶属 · Researcher / APEX-Agents First Author（rule_verified/verified）
- ← [NVIDIA](../companies/NVIDIA.md) · 投资 / 领投 · Series D [2026-11-10..至今]（rule_verified/verified）
- ← Adarsh Hiremath · 创立 · Co-founder & CTO [2023-04-01..至今]（rule_verified/verified）
- ← Mercor Intelligence · 任职 / 隶属 · engineering\_and\_benchmark\_division（rule_verified/verified）
- ← Martin Dimakis · 任职 / 隶属 · Researcher（rule_verified/verified）
