# MetaCircle AI

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：官方代码托管组织入口
- 关联账号与官方入口：
  - GitHub（MetaCircle AI）：[账号主页](https://github.com/MetaCircleAI) · 登记对象 `digest-publisher-316fa1a0bcf9e69bf12ae17d` — 官方代码托管组织入口

<!-- curated-profile:begin -->
MetaCircle AI（中文名：元环智能）是一家聚焦神经网络计算结构自动化发现（以任务驱动的元模型生成新计算图）的 AI 研究机构与团队。2026 年 11 月，核心研究者 Bangzhe Huang（复旦大学物理系）与 Ziming Liu（清华大学人工智能学院）发布基准研究，在不改变训练数据、目标函数与放大参数规模的前提下，分别对控制（SuperMimic）、视频物理表征（V-JEPA）与生成（DIAMOND）三类世界模型实施架构重构并开源 SuperMimic Speedrun 代码仓库。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Ziming Liu](../people/Ziming%20Liu.md) · 任职 / 隶属 [2026-11-30..至今]（rule_verified/verified）
- ← [Bangzhe Huang](../people/Bangzhe%20Huang.md) · 任职 / 隶属 [2026-11-30..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [MetaCircle AI 世界模型架构重构：元模型搜索分流计算图在 SuperMimic、V-JEPA 与 DIAMOND 上的实测](../../blogs/%E5%BD%93%E6%95%B0%E6%8D%AE%E4%B8%8D%E5%86%8D%E6%98%AF%E5%94%AF%E4%B8%80%E7%AD%94%E6%A1%88%EF%BC%9AAI%20%E5%A6%82%E4%BD%95%E5%BC%80%E5%A7%8B%E6%8E%A2%E7%B4%A2%E8%87%AA%E5%B7%B1%E7%9A%84%E8%AE%A1%E7%AE%97%E6%9E%B6%E6%9E%84%EF%BC%9F.md)

2026-11-30 · 来源：MetaCircle AI (元环智能) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%BD%93%E6%95%B0%E6%8D%AE%E4%B8%8D%E5%86%8D%E6%98%AF%E5%94%AF%E4%B8%80%E7%AD%94%E6%A1%88%EF%BC%9AAI%20%E5%A6%82%E4%BD%95%E5%BC%80%E5%A7%8B%E6%8E%A2%E7%B4%A2%E8%87%AA%E5%B7%B1%E7%9A%84%E8%AE%A1%E7%AE%97%E6%9E%B6%E6%9E%84%EF%BC%9F.md) · [微信原件](../../../../raw/da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0) · 固定版本 `digest-material-da057e9902c2928edc57fc8524ab7eaf470631ca6e16643d355acf8c81d018b0@1`

> 过去十几年，人工智能的发展，很大程度上建立在数据、算力和模型规模的持续增长之上。从 CNN 到 Transformer，从大规模预训练到 Scaling Law，模型能力不断突破，人类也逐渐建立起一套成熟的神经网络设计范式。

> 但当 AI 开始进入更加复杂的任务，一个问题正在变得值得重新审视：在不断扩大模型规模之外，模型本身的计算结构，是否还有尚未被充分探索的空间？

关联一手材料：

- How Much Better Can World Models Get by Changing Only the Architecture?（MetaCircle AI）· [原站](https://metacircleai.github.io/better-world-models/) · [本地原件](../../../../raw/9a1eca5cf6b9f362e76f2ffd72a09b1e5ee2f17738397d8255ad361dda9e852a) · 版本 `digest-material-9a1eca5cf6b9f362e76f2ffd72a09b1e5ee2f17738397d8255ad361dda9e852a@1`
  > How Much Better Can World Models Get by Changing Only the Architecture? — 原文提取
- MetaCircleAI/supermimic-speedrun: How fast can one H100 train a humanoid to track 129,487 human motions?（MetaCircle AI）· [原站](https://github.com/MetaCircleAI/supermimic-speedrun) · [本地原件](../../../../raw/453ddc0a6c3f9d7850fdf0618927f153ec22cde36758d45cd2cb0d9d5cc9cc87) · 版本 `digest-material-453ddc0a6c3f9d7850fdf0618927f153ec22cde36758d45cd2cb0d9d5cc9cc87@1`
  > How fast can one H100 train a humanoid to track 129,487 human motions? — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：生成三组新网络结构的元模型（meta-model）本身架构、搜索空间定义、试错轮次与探索阶段 GPU 算力成本尚未开源或公开论文细节，GitHub 仓库仅覆盖 SuperMimic Speedrun 策略训练与评测。 [线索](https://metacircleai.github.io/better-world-models/)（关联：[《MetaCircle AI 世界模型架构重构：元模型搜索分流计算图在 SuperMimic、V-JEPA 与 DIAMOND 上的实测》](../../blogs/%E5%BD%93%E6%95%B0%E6%8D%AE%E4%B8%8D%E5%86%8D%E6%98%AF%E5%94%AF%E4%B8%80%E7%AD%94%E6%A1%88%EF%BC%9AAI%20%E5%A6%82%E4%BD%95%E5%BC%80%E5%A7%8B%E6%8E%A2%E7%B4%A2%E8%87%AA%E5%B7%B1%E7%9A%84%E8%AE%A1%E7%AE%97%E6%9E%B6%E6%9E%84%EF%BC%9F.md)）
- `unavailable`：公众号文末所附链接 https://metacircleai.github.io/just-change-the-architecture/ 返回 HTTP 404，已穿透至实际生效的一手英文研究博客 https://metacircleai.github.io/better-world-models/。 [线索](https://metacircleai.github.io/just-change-the-architecture/)（关联：[《MetaCircle AI 世界模型架构重构：元模型搜索分流计算图在 SuperMimic、V-JEPA 与 DIAMOND 上的实测》](../../blogs/%E5%BD%93%E6%95%B0%E6%8D%AE%E4%B8%8D%E5%86%8D%E6%98%AF%E5%94%AF%E4%B8%80%E7%AD%94%E6%A1%88%EF%BC%9AAI%20%E5%A6%82%E4%BD%95%E5%BC%80%E5%A7%8B%E6%8E%A2%E7%B4%A2%E8%87%AA%E5%B7%B1%E7%9A%84%E8%AE%A1%E7%AE%97%E6%9E%B6%E6%9E%84%EF%BC%9F.md)）

- [《MetaCircle AI 世界模型架构重构：元模型搜索分流计算图在 SuperMimic、V-JEPA 与 DIAMOND 上的实测》](../../blogs/%E5%BD%93%E6%95%B0%E6%8D%AE%E4%B8%8D%E5%86%8D%E6%98%AF%E5%94%AF%E4%B8%80%E7%AD%94%E6%A1%88%EF%BC%9AAI%20%E5%A6%82%E4%BD%95%E5%BC%80%E5%A7%8B%E6%8E%A2%E7%B4%A2%E8%87%AA%E5%B7%B1%E7%9A%84%E8%AE%A1%E7%AE%97%E6%9E%B6%E6%9E%84%EF%BC%9F.md)：已沿公众号 candidate\_links 穿透至 MetaCircle AI 官方英文研究博客（Bangzhe Huang, Ziming Liu, 2026-11）及 GitHub 开源仓库 supermimic-speedrun；原附带链接 just-change-the-architecture 返回 404 已记录为 unavailable 缺口，元模型生成器实现与探索算力开销记录为 not\_disclosed。
