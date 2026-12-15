# Thinking Machines Lab

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
Thinking Machines Lab 是开源多模态语言模型研发机构，发布了高吞吐轻量级多模态模型 Inkling 2 Mini（激活参数量仅 3.4B，托管于 Hugging Face `thinkingmachines/Inkling-2-Mini`）。在 CMU 与 Lambda 的视觉生成测试时缩放实证（arXiv:2612.11710）中，Inkling 2 Mini 在单张 RTX A6000（64 并发搜索）上同时充当原子检查单生成器、分步视觉规划器、环内验证器与编辑批评器，驱动 8 步 Qwen-Image-2.1-Turbo 在 GenEval2 与 T2I-CoReBench 上以单题 \$0.039 至 \$0.049 成本追平或反超闭源旗舰图像生成模型。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [John Schulman](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/John%20Schulman.md) · 任职 / 隶属 · Chief Scientist（decision1_verified/verified）
- ← [John Schulman](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/John%20Schulman.md) · 创立 · Co-founder（rule_verified/verified）
- → [Cognition](../../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Cognition.md) · 供应 / 服务（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies（视觉生成测试时计算缩放：深度、广度与混合策略）](../../blogs/How%20Should%20We%20Scale%20Visual%20Generation%20at%20Test%20Time_%20Depth%2C%20Breadth%2C%20and%20Hybrid%20Strategies%EF%BC%88%E8%A7%86%E8%A7%89%E7%94%9F%E6%88%90%E6%B5%8B%E8%AF%95%E6%97%B6%E8%AE%A1%E7%AE%97%E7%BC%A9%E6%94%BE%EF%BC%9A%E6%B7%B1%E5%BA%A6%E3%80%81%E5%B9%BF%E5%BA%A6%E4%B8%8E%E6%B7%B7%E5%90%88.md)

2026-12-07 · 来源：arXiv:2612.11710 · Carnegie Mellon University & Lambda (Pathak et al.) · 状态：已整理

[单篇导读（blogs/）](../../blogs/How%20Should%20We%20Scale%20Visual%20Generation%20at%20Test%20Time_%20Depth%2C%20Breadth%2C%20and%20Hybrid%20Strategies%EF%BC%88%E8%A7%86%E8%A7%89%E7%94%9F%E6%88%90%E6%B5%8B%E8%AF%95%E6%97%B6%E8%AE%A1%E7%AE%97%E7%BC%A9%E6%94%BE%EF%BC%9A%E6%B7%B1%E5%BA%A6%E3%80%81%E5%B9%BF%E5%BA%A6%E4%B8%8E%E6%B7%B7%E5%90%88.md) · [微信原件](../../../../raw/57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794) · 固定版本 `digest-material-57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794@1`

> 【信源巡检核心摘要】 Test-time scaling is increasingly used to improve visual generation, yet it remains unclear how best to select and combine scaling strategies given their tradeoffs in accuracy, latency, throughput, compute cost, and visual quality.


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- [《How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies（视觉生成测试时计算缩放：深度、广度与混合策略）》](../../blogs/How%20Should%20We%20Scale%20Visual%20Generation%20at%20Test%20Time_%20Depth%2C%20Breadth%2C%20and%20Hybrid%20Strategies%EF%BC%88%E8%A7%86%E8%A7%89%E7%94%9F%E6%88%90%E6%B5%8B%E8%AF%95%E6%97%B6%E8%AE%A1%E7%AE%97%E7%BC%A9%E6%94%BE%EF%BC%9A%E6%B7%B1%E5%BA%A6%E3%80%81%E5%B9%BF%E5%BA%A6%E4%B8%8E%E6%B7%B7%E5%90%88.md)：已通过 arXiv HTML 原文（https://arxiv.org/html/2612.11710v1，共 94,604 字符含正文第 1–5 节、表 1–16 与附录 A–R）完整穿透取证，核实全部 FLOPs、错误动力学、71 人盲测一致率及 RTX A6000 单题成本核算。
