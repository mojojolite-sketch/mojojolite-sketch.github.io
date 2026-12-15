# DC-Bench Project

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - GitHub Pages（DC-Bench Project）：[机构／作者主页](https://dc-bench-memory.github.io/) · 登记对象 `digest-publisher-a00662edbf0febac77269048`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [DC-Bench: Does Agent Memory Keep What Decisions Depend On?（DC-Bench：智能体记忆是否保留了决策依赖的关键信息？）](../../blogs/DC-Bench_%20Does%20Agent%20Memory%20Keep%20What%20Decisions%20Depend%20On_.md)

2026-12-01 · 来源：arXiv · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/DC-Bench_%20Does%20Agent%20Memory%20Keep%20What%20Decisions%20Depend%20On_.md) · [微信原件](../../../../raw/629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978) · 固定版本 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978@1`

> We introduce the Decision-Critical Memory Benchmark (DC-Bench), containing 800 trajectory pairs across eight domains spanning web, desktop, mobile, and tool use. Each pair differs locally in earlier information but shares the same task and current observation, while requiring different next actions.

> We evaluate 12 existing methods covering rule-based history retention, in-context memory, and external memory. Their best paired accuracies are 57.5% at L1 and 27.9% at L2.

关联一手材料：

- DC-Bench: Does Agent Memory Keep What Decisions Depend On?（Roei Herzig）· [原站](https://arxiv.org/abs/2612.01503v1) · [本地原件](../../../../raw/629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978) · 版本 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978@1`
  > We introduce the Decision-Critical Memory Benchmark (DC-Bench), containing 800 trajectory pairs across eight domains spanning web, desktop, mobile, and tool use. Each pair differs locally in earlier information but shares the same task and current observation, while requiring different next actions. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文中 L1 固定读取器采用 Qwen3.5-9B，而记忆写入与 L2 策略执行采用 Qwen3.8-27B，两者模型架构与提示词不同，因此在 L1 正确但 L2 错误的样本（DC-Ledger 为 59.4%，Full History 为 52.8%）中，无法严格剥离「读取器与策略模型能力差异」与「同一模型忽略自身可读记忆」的精确因果比例。（关联：[《DC-Bench: Does Agent Memory Keep What Decisions Depend On?（DC-Bench：智能体记忆是否保留了决策依赖的关键信息？）》](../../blogs/DC-Bench_%20Does%20Agent%20Memory%20Keep%20What%20Decisions%20Depend%20On_.md)）
- `unavailable`：arXiv 原文 PDF 附录中 8 个子域在全部 12 种基线方法上的完整细分对比表及超参数敏感性全表受网页直接解析限制未能逐页调取，本文核心定量表格与消融数据均通过 alphaXiv 解析及公开全文研读交叉印证；此外 subject\_coverage 自动识别出的 NeXT 实为对原文 next 词汇的误匹配，与本文研究主体无关。（关联：[《DC-Bench: Does Agent Memory Keep What Decisions Depend On?（DC-Bench：智能体记忆是否保留了决策依赖的关键信息？）》](../../blogs/DC-Bench_%20Does%20Agent%20Memory%20Keep%20What%20Decisions%20Depend%20On_.md)）

- [《DC-Bench: Does Agent Memory Keep What Decisions Depend On?（DC-Bench：智能体记忆是否保留了决策依赖的关键信息？）》](../../blogs/DC-Bench_%20Does%20Agent%20Memory%20Keep%20What%20Decisions%20Depend%20On_.md)：已通过 arXiv 原文摘要页（2612.01503v1）、alphaXiv 论文结构化解析、项目主页（dc-bench-memory.github.io）及 Hugging Face 公开数据集（dc-bench-memory/dc-bench）交叉核验。作者团队来自 Cal Poly San Luis Obispo（Leon Oks）、UC Berkeley / BAIR（Kelvin Li、Dhruv Pendharkar、Trevor Darrell、Roei Herzig）、Johannes Kepler University Linz（Wei Lin）及 Xero（Leonid Karlinsky）。此外，待核查主体清单中的 NeXT 为上游实体抽取对原文 next 词汇的误匹配，与本论文研究主体无关，已补充核心作者 Kelvin Li 与 Leonid Karlinsky 的人物档案及关联关系，并补全 arXiv 发布页的版本格式与 arXivLabs 工具索引元数据。
