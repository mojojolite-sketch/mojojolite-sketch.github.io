# Blockstream

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：SHRINCS 论文与 shrincs-cpp 实现所属机构
- 关联账号与官方入口：
  - github（Blockstream）：[账号主页](https://github.com/BlockstreamResearch) · 登记对象 `digest-publisher-a32d2c60f70529aa04bcaf94` — SHRINCS 论文与 shrincs-cpp 实现所属机构

<!-- curated-profile:begin -->
Blockstream 是专注于 Bitcoin 协议基础设施、侧链技术与密码学研发的核心技术公司，由 Blockstream Research 团队（研究员 Mikhail Kudinov 与 Jonas Nick）于 2025 年底推出面向 Bitcoin 的抗量子哈希签名方案 SHRINCS（IACR ePrint 2025/2203，提供 324B 有状态紧凑路径与约 5.7KB 无状态回退路径，安全性仅依赖 SHA-256）。2026 年 7 月 23 日 Blockstream 作为九家创始成员之一加入 Bitcoin Security Consortium，共同承诺三年 \$15Mn 资助 Bitcoin 长期抗量子安全研发。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← Mikhail Kudinov · 任职 / 隶属 · Cryptographer, Blockstream Research（rule_verified/verified）
- ← Jonas Nick · 任职 / 隶属 · Researcher, Blockstream Research（rule_verified/verified）
- → [Coinbase](../companies/Coinbase.md) · 合作 / 联合研发 · Bitcoin Security Consortium (\$15M 3-year pledge) [2026-07-23..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Bernstein：Bitcoin & post-quantum cryptography: Our thoughts...](../../blogs/Bernstein%EF%BC%9ABitcoin%20%26%20post-quantum%20cryptography_%20Our%20thoughts....md)

2026-12-03 · 来源：Bernstein (Societe Generale Group) · Global Digital Assets (2026-12-03 PDF) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Bernstein%EF%BC%9ABitcoin%20%26%20post-quantum%20cryptography_%20Our%20thoughts....md) · [微信原件](../../../../raw/5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889) · 固定版本 `digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889@1`

> Over the last 24 hours, the National Security Agency issued a guidance for organizations to accelerate the transition to post-quantum cryptography standards set by NIST. This was supported in a joint statement by Amazon, Apple, Cloudflare, Google, Microsoft (all are covered by Bernstein) and the leading AI labs. The NSA guidance followed an announcement that a future quantum computer could break structured lattice based encryption which would undermine several math-based encryption schemes such as elliptic curve and RSA. We lay out the basics of current cryptographic standards and our view on Bitcoin's transition to post-quantum cryptography. TLDR: Bitcoin's elliptic curve signature scheme could be broken by a future quantum computer which does not exist today. However, Bitcoin governance has to narrow down towards a post-quantum path soon - doing nothing is not a choice anymore.

> The 30 November research concerns structured lattices, not factoring or elliptic curves, so it does not directly affect Bitcoin. Coins whose public keys are already visible on the blockchain are the most exposed: ~6 million BTC, ~30% of supply, as of May 2026.

关联一手材料：

- Hash-based Signature Schemes for Bitcoin (SHRINCS, IACR ePrint 2025/2203)（Blockstream Research (Mikhail Kudinov & Jonas Nick)）· [原站](https://eprint.iacr.org/2025/2203) · [本地原件](../../../../raw/038e0fb82b8a9acb31020b6599392f91f97852877baed2baed8d82c0d011e4b0) · 版本 `digest-material-038e0fb82b8a9acb31020b6599392f91f97852877baed2baed8d82c0d011e4b0@1`
  > Hash-based signature schemes offer a promising post-quantum alternative for Bitcoin, as their security relies solely on hash function assumptions similar to those already underpinning Bitcoin's design. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：NSA 2026-12 加速迁移指南原文链接及 Coinbase 官方博客（Quantum Advisory Board / PQ-CoreKMS / 2026-10 提案）在当前抓取环境中返回 HTTP 403 Forbidden（WAF 拦截），其中 NSA 核心立场已通过 Anthropic 官网 2026-12-02 联合声明间接核验，Coinbase 进展以 Bernstein 研报与公开摘要为准。（关联：[《Bernstein：Bitcoin & post-quantum cryptography: Our thoughts...》](../../blogs/Bernstein%EF%BC%9ABitcoin%20%26%20post-quantum%20cryptography_%20Our%20thoughts....md)）
- `unavailable`：2026-11-30 发表的「结构化格密码准多项式时间量子攻击」原始学术论文作者、准确论文标题与参数推导全文未能通过公开检索独立获取，目前仅保留 Bernstein 研报转述的复杂度边界与标准层数防护结论。（关联：[《Bernstein：Bitcoin & post-quantum cryptography: Our thoughts...》](../../blogs/Bernstein%EF%BC%9ABitcoin%20%26%20post-quantum%20cryptography_%20Our%20thoughts....md)）
- `not_disclosed`：Bernstein 前序专题报告《Bitcoin: Quantum is manageable upgrade cycle not an existential risk》、Exhibit 7-9 背后 Bloomberg 原始逐日 ETF 资金流明细，以及 Strategy (MSTR) 2033E SOTP 模型中的权益成本（Cost of Equity）折现率、30% Bear case 具体 BTC 价格与软件分部收入拆分均属机构内部付费模型资产，未在公开文档披露。（关联：[《Bernstein：Bitcoin & post-quantum cryptography: Our thoughts...》](../../blogs/Bernstein%EF%BC%9ABitcoin%20%26%20post-quantum%20cryptography_%20Our%20thoughts....md)）
- `unavailable`：Strategy (MSTR) 于 2026-02 宣布的 Bitcoin Security Programme 原始新闻稿全文未在公开网页直接拉取，其 2026-07 参与 Bitcoin Security Consortium 及高管公开量子回应已通过 PostQuantum 公开资料交叉印证。（关联：[《Bernstein：Bitcoin & post-quantum cryptography: Our thoughts...》](../../blogs/Bernstein%EF%BC%9ABitcoin%20%26%20post-quantum%20cryptography_%20Our%20thoughts....md)）

- [《Bernstein：Bitcoin & post-quantum cryptography: Our thoughts...》](../../blogs/Bernstein%EF%BC%9ABitcoin%20%26%20post-quantum%20cryptography_%20Our%20thoughts....md)：已完整归档 Bernstein (Societe Generale Group) 2026-12-03 机构研报全文快照（msg\_785\_transcript.txt），并同步穿透抓取 BIP-360 GitHub/官网、NIST FIPS 203/204/205 官方公告、Anthropic 联合签署的 NSA/NIST PQC 迁移声明、Blockstream SHRINCS (ePrint 2025/2203 & Delving Bitcoin)、Localhost Research NAEST、Ethereum Foundation PQAI #0 与 Bitcoin Security Consortium 公开一手文献；NSA 原站与 Coinbase 博客在当前网络受 403 WAF 拦截，Bernstein 前序 quantum primer 及 MSTR 2033E SOTP 内部模型参数未公开，均已如实登记 gaps。
