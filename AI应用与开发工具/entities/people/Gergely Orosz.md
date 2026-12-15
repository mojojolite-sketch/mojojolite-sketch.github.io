# Gergely Orosz

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：The Pragmatic Engineer 创始人兼播客主持人
- 关联账号与官方入口：
  - YouTube（Gergely Orosz）：[账号主页](https://www.youtube.com/@pragmaticengineer) · 登记对象 `digest-publisher-c334b959489c7e11e329fa53` — The Pragmatic Engineer 创始人兼播客主持人

<!-- curated-profile:begin -->
- 身份与履历：软件工程技术通讯与播客 The Pragmatic Engineer 创始人、作者及主持人；此前曾在 Uber、Skype 等公司担任工程经理与资深工程师，长期追踪大型科技公司与前沿 AI 实验室的研发组织、工程基建与人才体系演进。
- 内容与方法论特征：依托行业一线工程师与技术负责人访谈网络，持续围绕 AI 代码工厂、代码审查失效、推理工程经济学与面试体系转型输出实证案例（如 Anthropic、OpenAI Codex、Ramp 与 Stripe 工程文化系列深度报道）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [The Pragmatic Engineer](../companies/The%20Pragmatic%20Engineer.md) · 创立 · Founder, Writer & Podcast Host（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Anthropic 平台工程实战：Messages API 迁 Rust、Managed Agents 重构与 AI 原生研发组织（The Pragmatic Engineer 访谈）](../../blogs/%E5%92%8C%20Anthropic%20%E7%9A%84%E5%B9%B3%E5%8F%B0%E5%B7%A5%E7%A8%8B%E8%B4%9F%E8%B4%A3%E4%BA%BA%E6%8E%A2%E8%AE%A8%EF%BC%8C2026%20%E5%B9%B4%E6%98%AF%E5%A6%82%E4%BD%95%E5%BC%80%E5%8F%91%E8%BD%AF%E4%BB%B6%E7%9A%84%EF%BC%9F%E4%B8%A8The%20Pragmatic%20Engineer.md)

2026-12-03 · 来源：The Pragmatic Engineer · Anthropic · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%92%8C%20Anthropic%20%E7%9A%84%E5%B9%B3%E5%8F%B0%E5%B7%A5%E7%A8%8B%E8%B4%9F%E8%B4%A3%E4%BA%BA%E6%8E%A2%E8%AE%A8%EF%BC%8C2026%20%E5%B9%B4%E6%98%AF%E5%A6%82%E4%BD%95%E5%BC%80%E5%8F%91%E8%BD%AF%E4%BB%B6%E7%9A%84%EF%BC%9F%E4%B8%A8The%20Pragmatic%20Engineer.md) · [微信原件](../../../../raw/ec57e74b4c59a687b91670909f077cec5461746b07e97b9cc849c9d6125319b3) · 固定版本 `digest-material-ec57e74b4c59a687b91670909f077cec5461746b07e97b9cc849c9d6125319b3@1`

> 把每个 Claude token 都会经过的核心 API 从 Python 迁到 Rust，Anthropic 花了约五至六个月。团队的 Rust 经验并不多，大量实现交给 Claude，但工程师仍要回答：怎样验证新系统，怎样在迁移时继续发布功能，出了故障又由谁负责？

> 这期访谈中，平台工程负责人 Katelyn Lesse 与主持人 Gergely Orosz，从 API 重写、云端 Agent 谈到审查、招聘和职业发展。她此前在 Betterment 和 Stripe 带过工程团队，亲历了同类项目在 AI 出现前后的不同取舍。

关联一手材料：

- How Anthropic builds software in 2026 with Katelyn Lesse（The Pragmatic Engineer）· [原站](https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in) · [本地原件](../../../../raw/82445e5d51826c6f60e9e6101f23d7cbd6eae386be2d029a663f87e4aa01bf48) · 版本 `digest-material-82445e5d51826c6f60e9e6101f23d7cbd6eae386be2d029a663f87e4aa01bf48@1`
  > Katelyn Lesse explains how Anthropic rewrote Claude’s API in Rust and how AI agents are changing engineering at the company. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Anthropic 未在播客与工程博客中披露 Messages API 与 Managed Agents 迁移前后的绝对 CPU 核数、机群规模与单请求美元算力成本，仅公开归一化相对降幅（单请求 CPU 降约 70%、Claude Code 中位 TTFT 降约 20%、Managed Agents 平均 CPU 降至原方案约三分之一及 p50/p95 TTFT 降 60%/\>90%）。（关联：[《Anthropic 平台工程实战：Messages API 迁 Rust、Managed Agents 重构与 AI 原生研发组织（The Pragmatic Engineer 访谈）》](../../blogs/%E5%92%8C%20Anthropic%20%E7%9A%84%E5%B9%B3%E5%8F%B0%E5%B7%A5%E7%A8%8B%E8%B4%9F%E8%B4%A3%E4%BA%BA%E6%8E%A2%E8%AE%A8%EF%BC%8C2026%20%E5%B9%B4%E6%98%AF%E5%A6%82%E4%BD%95%E5%BC%80%E5%8F%91%E8%BD%AF%E4%BB%B6%E7%9A%84%EF%BC%9F%E4%B8%A8The%20Pragmatic%20Engineer.md)）
- `not_disclosed`：Anthropic 未披露 Claude PR 风险分类器自动合并放行占比、误放行回滚率以及实验性 Agent 协作面试的候选人通过率与评分信度分布。（关联：[《Anthropic 平台工程实战：Messages API 迁 Rust、Managed Agents 重构与 AI 原生研发组织（The Pragmatic Engineer 访谈）》](../../blogs/%E5%92%8C%20Anthropic%20%E7%9A%84%E5%B9%B3%E5%8F%B0%E5%B7%A5%E7%A8%8B%E8%B4%9F%E8%B4%A3%E4%BA%BA%E6%8E%A2%E8%AE%A8%EF%BC%8C2026%20%E5%B9%B4%E6%98%AF%E5%A6%82%E4%BD%95%E5%BC%80%E5%8F%91%E8%BD%AF%E4%BB%B6%E7%9A%84%EF%BC%9F%E4%B8%A8The%20Pragmatic%20Engineer.md)）
- `unavailable`：节目笔记 References 列表中『Thariq’s post on how engineers and non-engineers feel about their skills』条目原文未附带超链接，无法定位对应原帖 URL。 [线索](https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in)（关联：[《Anthropic 平台工程实战：Messages API 迁 Rust、Managed Agents 重构与 AI 原生研发组织（The Pragmatic Engineer 访谈）》](../../blogs/%E5%92%8C%20Anthropic%20%E7%9A%84%E5%B9%B3%E5%8F%B0%E5%B7%A5%E7%A8%8B%E8%B4%9F%E8%B4%A3%E4%BA%BA%E6%8E%A2%E8%AE%A8%EF%BC%8C2026%20%E5%B9%B4%E6%98%AF%E5%A6%82%E4%BD%95%E5%BC%80%E5%8F%91%E8%BD%AF%E4%BB%B6%E7%9A%84%EF%BC%9F%E4%B8%A8The%20Pragmatic%20Engineer.md)）

- [《Anthropic 平台工程实战：Messages API 迁 Rust、Managed Agents 重构与 AI 原生研发组织（The Pragmatic Engineer 访谈）》](../../blogs/%E5%92%8C%20Anthropic%20%E7%9A%84%E5%B9%B3%E5%8F%B0%E5%B7%A5%E7%A8%8B%E8%B4%9F%E8%B4%A3%E4%BA%BA%E6%8E%A2%E8%AE%A8%EF%BC%8C2026%20%E5%B9%B4%E6%98%AF%E5%A6%82%E4%BD%95%E5%BC%80%E5%8F%91%E8%BD%AF%E4%BB%B6%E7%9A%84%EF%BC%9F%E4%B8%A8The%20Pragmatic%20Engineer.md)：基于 The Pragmatic Engineer 官方播客与通讯原站（2026-11-25，Gergely Orosz 专访 Anthropic Claude Platform 工程负责人 Katelyn Lesse，取回 Substack 官方 109 分钟完整英文逐字稿 2,114 段与节目笔记），并交叉检索核对 Anthropic 工程博客《Migrating our Messages API to Rust》（2026-11-25）、《Scaling Managed Agents with stable interfaces》（2026-04-08）、《Redesigning source control at Anthropic》（2026-10-13）及 Katelyn Lesse 个人技术博客（2026-09/10）一手原文。
