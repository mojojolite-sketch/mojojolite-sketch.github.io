# Microsoft

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：• Microsoft Research 研究团队发布 LLM-as-Jev（arXiv:2610.02076v3）。
- 关联账号与官方入口：
  - 机构官网（Microsoft）：[机构／作者主页](https://www.microsoft.com/en-us/research/) · 登记对象 `digest-publisher-058ff9d6c86939fdad25992b` — • Microsoft Research 研究团队发布 LLM-as-Jev（arXiv:2610.02076v3）。

<!-- curated-profile:begin -->
- 基本信息：总部位于美国雷德蒙德的全球企业级软件、云基础设施与生产力平台巨头（NASDAQ: MSFT），涵盖 Microsoft 365、Azure、Active Directory/Entra ID 及面向生态渠道的 Partner Center。
- 商业与生态演进：微软通过云解决方案提供商（CSP）网络向全球企业分发 Microsoft 365 与 Copilot 订阅；2026 年 11 月微软更新 Partner Center 政策，计划于 2027 年 1 月至 3 月对经由 CSP 新购的 Microsoft 365 Copilot Business 默认启用用量计费（UBB），涵盖 Copilot Cowork、Work IQ API 等按用量计费服务，重塑上游账单与下游经销商对账工序。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Anthropic](../companies/Anthropic.md) · 投资 / 领投 · \$1B Class N private placement（rule_verified/verified）
- → [Anthropic](../companies/Anthropic.md) · 供应 / 服务 · 至少 449 亿美元 Azure 算力（rule_verified/verified）
- ← [Mustafa Suleyman](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Mustafa%20Suleyman.md) · 任职 / 隶属 · CEO, Microsoft AI（rule_verified/verified）
- ← [Cerebras Systems Inc.](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Cerebras%20Systems%20Inc..md) · 合作 / 联合研发 · Microsoft Marketplace & Oct 2026 hyperscaler cloud inference deal (earnings call)（rule_verified/verified）
- → [Anthropic](../companies/Anthropic.md) · 投资 / 领投 · \$1.0B（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Computer Science \> Computation and Language](../../blogs/Computer%20Science%20_%20Computation%20and%20Language.md)

发布日期未知 · 来源：arXiv:2610.02076 (Microsoft · Yinheng Li & Justin Wagle) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Computer%20Science%20_%20Computation%20and%20Language.md) · [微信原件](../../../../raw/61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa) · 固定版本 `digest-material-61252402565f67ca996d69dde8bafc35c481bce12bc254b82600c230353887aa@1`

> Abstract:Jev-style decision models have gained surging traction by making decision-making dramatically faster and more efficient, returning categorical probability distributions over predefined options without generating free-form text.

> scite Smart Citations (What are Smart Citations?)

关联一手材料：

- LLM-as-Jev: LLMs Are Already Jev-Style Decision Models—When and How to Fine-Tune Them (arXiv:2610.02076v3)（Microsoft (Yinheng Li & Justin Wagle)）· [原站](https://arxiv.org/abs/2610.02076) · [本地原件](../../../../raw/3f8669a43e52113762ed76f8d02c196aa757aa96a8bd803733485bb9f7f441dc) · 版本 `digest-material-3f8669a43e52113762ed76f8d02c196aa757aa96a8bd803733485bb9f7f441dc@1`
  > ## H1: LLM-as-Jev: LLMs Are Already Jev-Style Decision Models—When and How to Fine-Tune Them Abstract Jev-style decision models have gained surging traction by making decision-making dramatically faster and more efficient, returning categorical probability distributions over predefined options without generating free-form text. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：论文 4B 实验均基于单随机种子（seed 20260922）与未优化 FP32 推理实现（RTX A5500/6000 Ada），且 §4.3 训练数据配比迭代曾参考 JevBench 公开集误差分析，跨种子方差与高并发生产吞吐延迟尚待独立复现。 [线索](https://arxiv.org/abs/2610.02076)（关联：[《Computer Science \> Computation and Language》](../../blogs/Computer%20Science%20_%20Computation%20and%20Language.md)）

- [《Computer Science \> Computation and Language》](../../blogs/Computer%20Science%20_%20Computation%20and%20Language.md)：基于 arXiv:2610.02076v3 HTML 全文（2026-10-13，124,770 字符）完成一级核查与入库，补充 Microsoft 作者归属、Tree-Factorized Listwise 损失与 KL 锚点细节、Intent/Short-Context 陷阱、Thinking Jev 预算缩放曲线及每 FLOP 市场定价对照，并与库内 TypeSafe AI 档案完成交叉核验。
