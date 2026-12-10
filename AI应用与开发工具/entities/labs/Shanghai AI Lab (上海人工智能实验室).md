# Shanghai AI Lab (上海人工智能实验室)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：机构主页
- 关联账号与官方入口：
  - Official Website（Shanghai AI Lab (上海人工智能实验室)）：[机构／作者主页](https://www.shlab.org.cn/) · 登记对象 `digest-publisher-304ced2da7806082d1b060ff` — 机构主页

## 1. 关联实体网络（Verified Entity Ontology）

- ← Weinan Zhang · 任职 / 隶属（rule_verified/verified）
- ← Haoxiang Ma · 任职 / 隶属（rule_verified/verified）
- ← [Shuyue Hu (胡舒悦)](../people/Shuyue%20Hu%20%28%E8%83%A1%E8%88%92%E6%82%A6%29.md) · 任职 / 隶属（rule_verified/verified）
- ← [Haoyang Yan (闫浩扬)](../people/Haoyang%20Yan%20%28%E9%97%AB%E6%B5%A9%E6%89%AC%29.md) · 任职 / 隶属（rule_verified/verified）
- ← [Tsinghua University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Tsinghua%20University.md) · 合作 / 联合研发 [2025-09-11..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [上海AI Lab提出Harness-of-Harness：5天无人干预，AI从零做出FPS游戏](../../blogs/%E4%B8%8A%E6%B5%B7AI%20Lab%E6%8F%90%E5%87%BAHarness-of-Harness%EF%BC%9A5%E5%A4%A9%E6%97%A0%E4%BA%BA%E5%B9%B2%E9%A2%84%EF%BC%8CAI%E4%BB%8E%E9%9B%B6%E5%81%9A%E5%87%BAFPS%E6%B8%B8%E6%88%8F.md)

2026-10-12 · 来源：Shanghai Artificial Intelligence Laboratory (arXiv) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%B8%8A%E6%B5%B7AI%20Lab%E6%8F%90%E5%87%BAHarness-of-Harness%EF%BC%9A5%E5%A4%A9%E6%97%A0%E4%BA%BA%E5%B9%B2%E9%A2%84%EF%BC%8CAI%E4%BB%8E%E9%9B%B6%E5%81%9A%E5%87%BAFPS%E6%B8%B8%E6%88%8F.md) · [微信原件](../../../../raw/4b5ed331910953c87142a936ddf6ce2e1b9a54579812c92bc2268546262153ed) · 固定版本 `digest-material-4b5ed331910953c87142a936ddf6ce2e1b9a54579812c92bc2268546262153ed@1`

> Harness-of-Harness（HoH）是上海人工智能实验室提出的一种自主软件开发框架：不更改 harness 底座，而是把整个开发过程组织成反复执行的「规划-编码-测试」循环。

> 权限切分严格：只有 Developer 具有项目写权限，Planner 与 QA Tester 全程只读；QA Tester 的评估对象是一份冻结的只读快照，从机制上排除了边测试边修改的可能。

关联一手材料：

- Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement（Shanghai Artificial Intelligence Laboratory (arXiv)）· [原站](https://arxiv.org/abs/2609.01481) · [本地原件](../../../../raw/ee34a4344e04101f08118c6ea09bac9f1adfa15ceb6edca327bff98ad1a04f4f) · 版本 `digest-material-ee34a4344e04101f08118c6ea09bac9f1adfa15ceb6edca327bff98ad1a04f4f@1`
  > Abstract:This paper studies autonomous software development, in which LLM-based coding agents transform high-level requirements into complete, functional, and usable software systems without human intervention. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文与开源仓库未披露多日案例 Fusepoint（70 轮、Godot 4.7、Codex CLI + GPT-5.6-Sol high）的累计 Token 消耗总量、美元 API 成本及人工恢复网络/额度中断的具体次数。（关联：[《上海AI Lab提出Harness-of-Harness：5天无人干预，AI从零做出FPS游戏》](../../blogs/%E4%B8%8A%E6%B5%B7AI%20Lab%E6%8F%90%E5%87%BAHarness-of-Harness%EF%BC%9A5%E5%A4%A9%E6%97%A0%E4%BA%BA%E5%B9%B2%E9%A2%84%EF%BC%8CAI%E4%BB%8E%E9%9B%B6%E5%81%9A%E5%87%BAFPS%E6%B8%B8%E6%88%8F.md)）
- `not_applicable`：HoH 采用的文件系统渐进披露（Progressive Disclosure）索引机制未在消融实验中与独立记忆模块做定量对照，其相较常规外部记忆的净增益尚无直接拆解数据；且实验与实战均假设产品需求文档（PRD）全程静态不变。（关联：[《上海AI Lab提出Harness-of-Harness：5天无人干预，AI从零做出FPS游戏》](../../blogs/%E4%B8%8A%E6%B5%B7AI%20Lab%E6%8F%90%E5%87%BAHarness-of-Harness%EF%BC%9A5%E5%A4%A9%E6%97%A0%E4%BA%BA%E5%B9%B2%E9%A2%84%EF%BC%8CAI%E4%BB%8E%E9%9B%B6%E5%81%9A%E5%87%BAFPS%E6%B8%B8%E6%88%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Haoyang Yan (闫浩扬) --controls\_account--\> Flesymeb (GitHub))：谓词 'controls\_account' 不允许 to 实体类型 'organization'（仅允许 \['account'\]）（关联：[《上海AI Lab提出Harness-of-Harness：5天无人干预，AI从零做出FPS游戏》](../../blogs/%E4%B8%8A%E6%B5%B7AI%20Lab%E6%8F%90%E5%87%BAHarness-of-Harness%EF%BC%9A5%E5%A4%A9%E6%97%A0%E4%BA%BA%E5%B9%B2%E9%A2%84%EF%BC%8CAI%E4%BB%8E%E9%9B%B6%E5%81%9A%E5%87%BAFPS%E6%B8%B8%E6%88%8F.md)）

- [《上海AI Lab提出Harness-of-Harness：5天无人干预，AI从零做出FPS游戏》](../../blogs/%E4%B8%8A%E6%B5%B7AI%20Lab%E6%8F%90%E5%87%BAHarness-of-Harness%EF%BC%9A5%E5%A4%A9%E6%97%A0%E4%BA%BA%E5%B9%B2%E9%A2%84%EF%BC%8CAI%E4%BB%8E%E9%9B%B6%E5%81%9A%E5%87%BAFPS%E6%B8%B8%E6%88%8F.md)：已穿透定位一手学术论文 arXiv:2609.01481（2026-09-01 提交）、GitHub 官方仓库 Flesymeb/HarnessOfHarness（含 HoH-lite 与游戏轨迹记录）及项目主页 flesymeb.github.io/HarnessOfHarness。已完成三基准主表、FrontierSWE 10 轮曲线、预算对照与消融实验核查，复算 Table 1 与 Figure 5 间 Dominance 对比池口径差异，并给出明确工程裁决与可检验推翻条件。
