# Sequoia Capital

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
Sequoia Capital（红杉资本）是总部位于美国的风险投资机构，长期投资基础软件、人工智能模型与开发者基础设施领域。在本工作台现有本体记录中，Sequoia Capital 为 SpaceX 与 xAI 的重要股东，同时也在 2026-10-09 参与了 TypeSafe AI 估值 75 亿美元、总额 8.7 亿美元的 A 轮融资（由 Andreessen Horowitz 领投），并持续围绕 Agent Harness 与 AI 原生公司组织一线创始人技术对谈。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → xAI · 投资 / 领投 · Major shareholder（rule_verified/verified）
- ← [Alfred Lin](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/people/Alfred%20Lin.md) · 任职 / 隶属 · Managing Partner & Co-Steward（decision1_verified/verified）
- → Evernote · 投资 / 领投 · \$50M Series D Lead（曾任） [已离任/曾任]（rule_verified/verified）
- ← Sonya Huang · 任职 / 隶属 · Partner（decision1_verified/verified）
- → [Factory](../companies/Factory.md) · 投资 / 领投 [2023-11-02..至今]（rule_verified/verified）
- → [SpaceX](../companies/SpaceX.md) · Shaun Maguire 领投多轮融资（human_certified/verified）
- ← [Shaun Maguire](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/people/Shaun%20Maguire.md) · 任职 / 隶属 · Partner [2019-01-01..至今]（rule_verified/verified）
- → [Trajectory](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Trajectory.md) · 投资 / 领投 · lead · Series A [2026-10-15..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Jev Explained: How TypeSafe's System One Model Fits into Your Agents（Jev 解析：TypeSafe 的 System One 模型如何嵌入智能体架构）](../../blogs/Jev%20Explained_%20How%20TypeSafe%27s%20System%20One%20Model%20Fits%20into%20Your%20Agents%20-%20YouTube.md)

发布日期未知 · 来源：LangChain × TypeSafe AI · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Jev%20Explained_%20How%20TypeSafe%27s%20System%20One%20Model%20Fits%20into%20Your%20Agents%20-%20YouTube.md) · [微信原件](../../../../raw/fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a) · 固定版本 `digest-material-fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a@1`

> Sign in to confirm that you're not a bot Sydney Runkle, product manager for open source at LangChain, talks with Sasha Sheng, co-founder of TypeSafe AI, whose team builds the training data behind Jev.


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：YouTube 视频完整字幕逐字稿与精确发布日期因平台触发反机器人验证（Sign in to confirm you're not a bot）无法自动抓回；访谈技术机制与定量主张已用视频 14 个章节索引及 TypeSafe AI、LangChain 同期官方一手博文交叉补齐，部分口述工程细节（如 Self-consistency 与未来路线图口述片段）仍待人工复听补录。 [线索](https://www.youtube.com/watch?v=0vz5slHWAp8)（关联：[《Jev Explained: How TypeSafe's System One Model Fits into Your Agents（Jev 解析：TypeSafe 的 System One 模型如何嵌入智能体架构）》](../../blogs/Jev%20Explained_%20How%20TypeSafe%27s%20System%20One%20Model%20Fits%20into%20Your%20Agents%20-%20YouTube.md)）
- `not_disclosed`：TypeSafe AI 未公开 Jev 模型参数量、并行采样器硬件架构与 RLCD 具体奖励函数，且官方博客声明目前无法证明 42 美元/十亿 输入 token 定价是否包含前期补贴。 [线索](https://typesafe.ai/blog/introducing-system-one-models-and-jev)（关联：[《Jev Explained: How TypeSafe's System One Model Fits into Your Agents（Jev 解析：TypeSafe 的 System One 模型如何嵌入智能体架构）》](../../blogs/Jev%20Explained_%20How%20TypeSafe%27s%20System%20One%20Model%20Fits%20into%20Your%20Agents%20-%20YouTube.md)）
- `pending_verification`：LangChain 发布的 Jev-as-a-judge 独立对比实验仅基于单个 Deep Agents 天气查询代理的 5 个回放样例（每样 100 次），且未固定对照模型（GPT-5.6 Luna/Terra、Claude Sonnet 4.6）的 temperature 与 seed 参数，跨行业复杂多跳长轨迹上的外部泛化能力仍待独立复现。 [线索](https://www.langchain.com/blog/jev-agent-evals-langsmith)（关联：[《Jev Explained: How TypeSafe's System One Model Fits into Your Agents（Jev 解析：TypeSafe 的 System One 模型如何嵌入智能体架构）》](../../blogs/Jev%20Explained_%20How%20TypeSafe%27s%20System%20One%20Model%20Fits%20into%20Your%20Agents%20-%20YouTube.md)）

- [《Jev Explained: How TypeSafe's System One Model Fits into Your Agents（Jev 解析：TypeSafe 的 System One 模型如何嵌入智能体架构）》](../../blogs/Jev%20Explained_%20How%20TypeSafe%27s%20System%20One%20Model%20Fits%20into%20Your%20Agents%20-%20YouTube.md)：已注册 YouTube 原访谈页面元数据与 14 个章节索引，并穿透抓取 TypeSafe AI 与 LangChain 官方技术博客、产品文档、融资公告及生产案例共 8 份一手快照完成核验。因 YouTube 视频完整字幕逐字稿触发反机器人登录验证（Sign in to confirm you're not a bot），未执行绕过，已显式记入 unavailable 缺口。
