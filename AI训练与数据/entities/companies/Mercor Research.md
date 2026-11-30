# Mercor Research

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：Mercor 研究主页
- 关联账号与官方入口：
  - Official Site（Mercor Research）：[机构／作者主页](https://www.mercor.com/research/) · 登记对象 `digest-publisher-cd4f09e023de226cec280b69` — Mercor 研究主页

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构归属：AI 专家数据与评测平台 Mercor（2023 年由 Brendan Foody、Adarsh Hiremath 与 Surya Midha 创立）旗下研究部门，官方主页见 [mercor.com/research](https://www.mercor.com/research/)。
- 核心产出：聚焦经济任务覆盖度测绘与长程智能体评测，代表作包括基于 O\*NET 923 种职业与 18,797 项任务构建的 [Benchmark Map of the US economy](https://www.mercor.com/research/labor-index/benchmark-map/)（2026-10-16 发布，揭示 90% 美国工作小时缺少基准覆盖）、APEX 体系及长程工程基准 [OWE-Bench](https://www.mercor.com/blog/introducing-owe-bench/)（2026-11-12，对应 arXiv:2611.30017v1）。
- 母体融资：母公司 Mercor 于 2026-11-10 完成 \$7.5 亿 D 轮融资，投后估值 \$200 亿（参投方含 NVIDIA、Salesforce、Benchmark 等，见 [公告](https://www.mercor.com/blog/organizing-human-intelligence-for-the-entire-economy)）；研究部门单独团队规模与预算公开资料未披露。
<!-- curated-profile:end -->

## 1. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：2026-11-12 博客原文未逐题公开全部 26 项任务的单题得分方差与 624 条失败轨迹的逐类错误统计表，且 26 项任务系从候选集中过滤高分简单题后的困难子集，绝对百分比不能直接外推为通用工业工程及格率。 [线索](https://www.mercor.com/blog/introducing-owe-bench/)（关联：[《Introducing OWE-Bench for Long-Horizon Engineering Projects》](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)）

- [《Introducing OWE-Bench for Long-Horizon Engineering Projects》](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)：Mercor 于 2026-11-12 发布面向长程真实工程与科研任务的开源基准 OpenWorldEngineer（OWE-Bench），包含软件工程（8 项）、物理工程（5 项）、机器学习（7 项）与科学计算（6 项）共 26 项连续评分任务，单任务限时 4 至 18 小时（中位 8 小时，全套单轮 257 个智能体工时）。Claude Fable 5.2 以 54.6% 均分领跑全部四大领域（单次平均 2.11 亿 tokens、\$105.08），GPT-6 Astra 为 44.2%（8,900 万 tokens、\$234.63），Claude Opus 5.5 为 41.6%（2.53 亿 tokens）。基准揭示出可见测试与隐藏真实负载之间平均 18 个百分点的部署落差（Deployment Gap），以及推理时算力与成本之间的非线性分化。
- [《Organizing human intelligence for the entire economy》](../../blogs/Organizing%20human%20intelligence%20for%20the%20entire%20economy.md)：AI 专家数据与模型评测平台 Mercor 宣布完成 7.5 亿美元 D 轮融资，投后估值达到 200 亿美元，较 2025 年 10 月 C 轮 100 亿美元估值翻倍；参投方包括 NVIDIA、Salesforce、Benchmark、General Catalyst、Felicis、Zoom 及 Apollo 关联基金。公告披露其平台已覆盖超 500 万名各领域专业专家，数万名活跃专家平均时薪超过 95 美元，旧金山、纽约与伦敦团队规模超 700 人，募资将用于扩建模型评测、后训练数据与企业 Agent 环境…

## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Introducing OWE-Bench for Long-Horizon Engineering Projects](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md)

2026-11-12 · 来源：Mercor (OpenWorldEngineer / OWE-Bench) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Introducing%20OWE-Bench%20for%20Long-Horizon%20Engineering%20Projects.md) · [微信原件](../../../../raw/f7eb76ac04a0872aedcb053f5d6920b9dddf5d77a79bfdbe50da8c4566ec8b56) · 固定版本 `digest-material-f7eb76ac04a0872aedcb053f5d6920b9dddf5d77a79bfdbe50da8c4566ec8b56@1`

> 【信源巡检核心摘要】 Mercor 发布面向长程真实工程任务的开源评测基准 OpenWorldEngineer（OWE-Bench），涵盖软件工程、物理工程、机器学习与科学计算共 26 项连续评分任务，显示 Claude Fable 5.2 以 54.6% 领跑（平均每任务尝试消耗 2.11 亿 tokens），GPT-6 Astra 为 44.2%（8900 万 tokens），体现 Mercor 将专家任务定义与连续评测环境向工程研发领域产品化的最新进展。

关联一手材料：

- Introducing OWE-Bench for Long-Horizon Engineering Projects（Mercor）· [原站](https://www.mercor.com/blog/introducing-owe-bench/) · [本地原件](../../../../raw/e9befc1fc53a7b0edbcb24ee9ca44e22af0fc3aa9565d266ec20eaf448ff0ccc) · 版本 `digest-material-e9befc1fc53a7b0edbcb24ee9ca44e22af0fc3aa9565d266ec20eaf448ff0ccc@1`
  > , a frontier coding benchmark of 26 long-horizon engineering and research tasks across software engineering, physical engineering, machine learning, and scientific computing. — 原文提取

### [Organizing human intelligence for the entire economy](../../blogs/Organizing%20human%20intelligence%20for%20the%20entire%20economy.md)

2026-11-10 · 来源：Mercor Research (Labor Benchmark) · 状态：已整理

[单篇导读（blogs/）](../../blogs/Organizing%20human%20intelligence%20for%20the%20entire%20economy.md) · [微信原件](../../../../raw/2e0f45025e2305e75d306bca54ad0da80c3cacf5c7aaa64b08f6e7ec18298904) · 固定版本 `digest-material-2e0f45025e2305e75d306bca54ad0da80c3cacf5c7aaa64b08f6e7ec18298904@1`

> 【信源巡检核心摘要】 AI 专家数据与模型评测平台 Mercor 宣布完成 7.5 亿美元 D 轮融资，投后估值达到 200 亿美元，较 2025 年 10 月 C 轮 100 亿美元估值翻倍；参投方包括 NVIDIA、Salesforce、Benchmark、General Catalyst、Felicis、Zoom 及 Apollo 关联基金。

关联一手材料：

- Organizing human intelligence for the entire economy（Mercor）· [原站](https://www.mercor.com/blog/organizing-human-intelligence-for-the-entire-economy) · [本地原件](../../../../raw/2e0f45025e2305e75d306bca54ad0da80c3cacf5c7aaa64b08f6e7ec18298904) · 版本 `digest-material-2e0f45025e2305e75d306bca54ad0da80c3cacf5c7aaa64b08f6e7ec18298904@1`
  > 【信源巡检核心摘要】 AI 专家数据与模型评测平台 Mercor 宣布完成 7.5 亿美元 D 轮融资，投后估值达到 200 亿美元，较 2025 年 10 月 C 轮 100 亿美元估值翻倍；参投方包括 NVIDIA、Salesforce、Benchmark、General Catalyst、Felicis、Zoom 及 Apollo 关联基金。 — 原文提取

### [90%的美国工作，没有任何AI基准覆盖](../../blogs/90%25%E7%9A%84%E7%BE%8E%E5%9B%BD%E5%B7%A5%E4%BD%9C%EF%BC%8C%E6%B2%A1%E6%9C%89%E4%BB%BB%E4%BD%95AI%E5%9F%BA%E5%87%86%E8%A6%86%E7%9B%96.md)

2026-10-16 · 来源：Mercor Research (Labor Benchmark) · 状态：已整理

[单篇导读（blogs/）](../../blogs/90%25%E7%9A%84%E7%BE%8E%E5%9B%BD%E5%B7%A5%E4%BD%9C%EF%BC%8C%E6%B2%A1%E6%9C%89%E4%BB%BB%E4%BD%95AI%E5%9F%BA%E5%87%86%E8%A6%86%E7%9B%96.md) · [微信原件](../../../../raw/3d2716e82bff0b87b069f92bf7e03fce5664dfde56b88043f2028b8bbed3946d) · 固定版本 `digest-material-3d2716e82bff0b87b069f92bf7e03fce5664dfde56b88043f2028b8bbed3946d@1`

> Mercor上线了一个新页面，叫「Benchmark Map of the US economy」。做法不复杂，把美国劳工部的 O\*NET 职业分类（923 种职业、18797 个任务）与 29 个精选 AI 基准做映射，看美国劳动力的每一类任务到底有没有被现有基准覆盖。结论比做法惊人得多，90% 的美国工作小时数，花在很少或完全没有基准覆盖的任务上。

> 这篇研究的价值要放在两个背景里读。第一，Mercor 自己就是 APEX评测体系的主人，一家卖数据的公司花钱测量「整个经济里 AI 基准覆盖的空白」，这本身是产品战略的一部分；第二，它与本号此前追过的 Vals Index（GDP 加权评测）、VCB 1-100（维护型编程评测）构成了同一波潮流，评测行业正在从「给模型考试」转向「给经济画像」。

关联一手材料：

- A benchmark map of the US economy | Mercor（Mercor）· [原站](https://www.mercor.com/research/labor-index/benchmark-map/) · [NotebookLM](https://notebook.google.com/notebook/d14c426f-cce0-46a7-aa8e-efbe2ba1f98f) · [Drive](https://drive.google.com/file/d/1a8tpfSIjZ0sd-AekdPWT3qL7gSBcHmpm/view?usp=drivesdk) · 版本 `digest-material-e2d9ba581d4cef5be81827b79a0f70434ea3ad1a61d606959a89ba3ae67fb0ec@6`
  > AI benchmarks have multiplied in recent years, but coverage of economically valuable work remains limited. To measure this, we compiled relevant benchmarks to measure their coverage of American jobs. — 原文提取


## 3. 关联实体网络（Verified Entity Ontology）

- → [Mercor](../companies/Mercor.md) · 任职 / 隶属 · research\_division（rule_verified/verified）
- ← [Bertie Vidgen](../people/Bertie%20Vidgen.md) · 任职 / 隶属 · Evaluation research lead（rule_verified/verified）
