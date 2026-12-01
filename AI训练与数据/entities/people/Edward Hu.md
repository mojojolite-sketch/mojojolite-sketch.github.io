# Edward Hu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Edward Hu）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Hu%2C+Edward) · 登记对象 `digest-publisher-f764474980ca1155bc396432`

<!-- curated-profile:begin -->
## 背景与核心定位
- 教育与科研履历：蒙特利尔大学/Mila 计算机科学博士（师从 Yoshua Bengio，2026 年完成博士答辩）；此前在微软研究院担任研究员期间以第一作者提出参数高效微调方法 LoRA（ICLR 2022），并共同提出跨尺度超参迁移方法 μP 与 μTransfer；后在 OpenAI 担任研究科学家参与 o1 推理系统研发。
- 现任职务：2026 年 9 月起出任 AI 专家数据与评测公司 Mercor 的 AI 建模负责人（Head of AI Modeling）。
- 近期产出：共同署名 Mercor 长程真实工程评测基准 OWE-Bench（arXiv:2611.30017v1），量化前沿模型在 4–18 小时专家级任务中的部署落差。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Mercor](../companies/Mercor.md) · 任职 / 隶属 · Researcher（rule_verified/verified）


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
