# Bertie Vidgen

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Bertie Vidgen）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Vidgen%2C+Bertie) · 登记对象 `digest-publisher-585d192b75f0ee95ccf4b7f2`

<!-- curated-profile:begin -->
## 背景与核心定位
- 任职与履历：Bertie Vidgen，AI 安全与模型评测研究员，现任职于 AI 专家数据与评测机构 Mercor（Mercor Research）；此前长期在牛津大学（Oxford Internet Institute）及艾伦图灵研究所（The Alan Turing Institute）从事访问与博士后研究，并参与 TrustLLM 等大模型可信安全项目。
- 研究聚焦：主攻多智能体基准评测、长程真实任务验证与模型对齐安全。
- 代表成果：在 Mercor 主导或共同署名发布企业多应用模拟环境基准 APEX-Agents（arXiv:2601.14242）、消费级网页检索基准 ACE（arXiv:2512.04921）及 4–18 小时专家级长程工程基准 OWE-Bench（arXiv:2611.30017）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Mercor](../companies/Mercor.md) · 任职 / 隶属 · Researcher / APEX-Agents First Author（rule_verified/verified）
- → [Mercor Research](../companies/Mercor%20Research.md) · 任职 / 隶属 · Evaluation research lead（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [OWE-Bench: A long-horizon benchmark for measuring real-world engineering](../../blogs/OWE-Bench_%20A%20long-horizon%20benchmark%20for%20measuring%20real-world%20engineering.md)

2026-11-23 · 来源：Mercor (OWE-Bench · arXiv:2611.30017v1) · 状态：已整理

[单篇导读（blogs/）](../../blogs/OWE-Bench_%20A%20long-horizon%20benchmark%20for%20measuring%20real-world%20engineering.md) · [微信原件](../../../../raw/ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7) · 固定版本 `digest-material-ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7@1`

> We present OWE-Bench (OpenWorldEngineer-Bench), a benchmark of 26 long-horizon engineering tasks written by domain experts in software engineering, physical engineering, machine learning, and scientific computing.

关联一手材料：

- OWE-Bench: A long-horizon benchmark for measuring real-world engineering（Bertie Vidgen）· [原站](https://arxiv.org/abs/2611.30017v1) · [本地原件](../../../../raw/ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7) · 版本 `digest-material-ce3af62c625f8a7d8303a80332b982f9fb344fc4f54c54d672d050af77f065c7@1`
  > We present OWE-Bench (OpenWorldEngineer-Bench), a benchmark of 26 long-horizon engineering tasks written by domain experts in software engineering, physical engineering, machine learning, and scientific computing. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- [《OWE-Bench: A long-horizon benchmark for measuring real-world engineering》](../../blogs/OWE-Bench_%20A%20long-horizon%20benchmark%20for%20measuring%20real-world%20engineering.md)：Mercor（Jacob Cole、Martin Dimakis、Victor Barres、Bertie Vidgen、Edward Hu、Jason Wei）发布 OpenWorldEngineer-Bench（OWE-Bench），包含 4 大工程领域 26 项 4–18 小时专家级长程任务（Modal + Harbor 沙盒，7 项配 H100/B300 GPU），覆盖 14 个前沿模型共 2,912 次独立试验。Claude Fable 5.2 以 54.6% 均分领先（GPT-6 Astra 44.2%、Claude Opus 5.5 41.6%、GPT-6.1 Sol 41.2%），揭示 17.6–18 分隐藏测试「部署落差」、21 分自估高估、截止时间配速效应及单次长跑完胜拆半并行试错。
