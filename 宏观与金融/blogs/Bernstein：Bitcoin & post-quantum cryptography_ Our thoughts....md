---
title: "Bernstein 后量子密码与比特币专题：密码路线对比、协议升级与周期估值"
type: blog_digest
sector: "宏观与金融"
source: "Bernstein (Societe Generale Group) · Global Digital Assets (2026-12-03 PDF)"
published_at: "2026-12-03"
raw_sha256: "5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889"
material_version: "digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889@1"
origin_url: "https://www.bernsteinresearch.com/report/bitcoin-post-quantum-cryptography-2026-12-03"
trigger_source: "Bernstein (Societe Generale Group)"
trigger_url: ""
trigger_title: "Bernstein：Bitcoin & post-quantum cryptography: Our thoughts..."
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.8577
doc_kind: "filing"
research_lens: "sector_macro"
origin_domain: "exchange"
---

<a id="digest-5192e0227917a372"></a>
# Bernstein 后量子密码与比特币专题：密码路线对比、协议升级与周期估值

2026-12-03 · Bernstein (Societe Generale Group) · Global Digital Assets (2026-12-03 PDF) · 有来源缺口

[本地原件归档](../../../raw/5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889) · 固定材料版本 `digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889@1` · [一手原站](https://www.bernsteinresearch.com/report/bitcoin-post-quantum-cryptography-2026-12-03)

## 观点
- 观点：==Bernstein 研报界定 2026 年末加密量子恐慌的工程边界：11 月 30 日结构化格理论突破未构成对 RSA 或椭圆曲线的即时==破译，比特币短期承压主因在于四年周期回调、CLARITY 法案延宕与 11 月 \$6.2Bn ETF 创纪录净流出，中长期难点在约 600 万枚露钥存量币的治理升级。
- 定义：区块链挖矿与地址指纹依赖 SHA-256 哈希，所有权依赖椭圆曲线签名（ECDSA / Schnorr）；容错量子机借 Shor 算法威胁已暴露公钥，倒逼协议向抗量子签名迁移。
- 背景与归属：Bernstein Global Digital Assets 团队 2026-12-03 发布 20 页研报；团队长期看多数字资产并予 Strategy（MSTR）Outperform 与 \$350 目标价，同时覆盖多家联署科技巨头。

<!-- primary-visual-gallery:begin -->
![Exhibit 1 · 数字签名验证四步骤与四类主流密码学路线概览](assets/bernstein_btc_pqc_exhibit01_signatures.webp)
![Exhibit 2 · RSA 质因数分解机制与 1,024-bit / 2,048-bit 安全边界](assets/bernstein_btc_pqc_exhibit02_rsa.webp)
![Exhibit 3 · 椭圆曲线“跳跃”规则与约 600 万枚 BTC 公钥暴露敞口](assets/bernstein_btc_pqc_exhibit03_ecc.webp)
![Exhibit 4 · 格密码高维网格难题与 11 月 30 日结构化格攻击理论边界](assets/bernstein_btc_pqc_exhibit04_lattices.webp)
![Exhibit 5 · 哈希签名原像指纹、BIP-360 与 2026–2029 路线图及签名尺寸代价](assets/bernstein_btc_pqc_exhibit05_hash_sig.webp)
![Exhibit 6 · 四类数字签名（RSA / ECC / Lattice / Hash）量子与 AI 抗性横向对比](assets/bernstein_btc_pqc_exhibit06_comparison.webp)
![Exhibit 7 · Bitcoin 四年减半价格周期（CY27E ~\$150K → CY29E ~\$300K → 2033E ~\$1,000K）](assets/bernstein_btc_pqc_exhibit07_4yr_cycle.webp)
![Exhibit 8 · 美国现货 Bitcoin ETF 月度净资金流（2026 年 11 月 -\$6.2Bn 创单月最大净流出）](assets/bernstein_btc_pqc_exhibit08_etf_monthly.webp)
![Exhibit 9 · 美国现货 Bitcoin ETF 累计净资金流（由 \$65Bn 峰值回落至 \$53Bn）](assets/bernstein_btc_pqc_exhibit09_etf_cum.webp)
<!-- primary-visual-gallery:end -->

## 业务锚点与催化事件
2026 年 11 月末至 12 月初，三起催化叠加引发加密市场量子恐慌：2026-11-30 结构化格攻击论文发布、NSA 释放加速迁移指引，以及 Amazon、Apple、Cloudflare、Google 与 Microsoft 等科技巨头发布联合声明。Bernstein（Societe Generale Group）Global Digital Assets 团队（Gautam Chhugani、Mahika Sapra、Sanskar Chindalia）于 2026-12-03 发布 20 页研报，先从四类公钥密码路线校准真实工程边界：
- RSA（大整数分解）：传统 Web 与银行使用的 RSA-2048 签名 256 bytes。AI 已协助攻破 896-bit（RSA-896），使遗留 1,024-bit 进入大型集群射程，RSA-2048 暂安全；Bitcoin 与 Ethereum 均不使用 RSA。
- 椭圆曲线（ECDSA / Schnorr）：依赖离散对数难题（ECDLP），256-bit 密钥等价 3,072-bit RSA，Schnorr 签名仅 64 bytes。无公开 AI 破译弱点，长期受 1994 年 Shor 算法威胁；截至 2026-05，全网约 600 万枚 BTC（约 30% 供应）已暴露公钥。
- 结构化格（Structured Lattices）：2024 NIST 标准（如 ML-DSA-44，2,420 bytes）利用周期结构压缩密钥；11-30 论文在少层数下给出准多项式理论量子攻击，但标准方案增加层数后算力需求急增，暂不具实务可行性。
- 哈希函数（SHA-256 / SLH-DSA）：1996 年 Grover 算法仅将 SHA-256 安全强度自 256-bit 折半至 128-bit，挖矿与哈希地址不受实质威胁；纯哈希签名（SLH-DSA-128s）无代数结构弱点，但签名膨胀至 7,856 bytes（超 Schnorr 120 倍）。

## 交易与治理机制拆解
确认短期无即时破译后，比特币中长期核心摩擦在于约 600 万枚已暴露公钥存量币的软分叉治理协调，目前形成三条并行路径：

1. BIP-360（P2MR）地址层先行降险。2026-02 合并入 BIP 仓库草案（bip-0360 v0.12.1），通过移除 Taproot（P2TR）key path spend、保留 Tapscript 与 MAST，消除地址长期公钥暴露，但不防内存池短暂暴露；路线瞄准 2028-12 哈希签名提案与 2029 共识节点。
2. SHRINCS 与 NAEST 压缩哈希签名体积。Blockstream Research（Mikhail Kudinov、Jonas Nick）提出的 SHRINCS 结合 324B 有状态非平衡 XMSS 主路径与约 5.7KB 无状态 SPHINCS+ 回退，完全依赖 SHA-256，但存在旧备份密钥重用风险；Localhost Research 于 2026-11-30 发布的 NAEST 基于 AES+Hash（FAEST），保留仅查看钱包与私有可重用地址（7.2–8.6 KB），仍处早期研究。
3. 机构与资金协同提速。Coinbase 于 2026-01 设量子顾问委并研发 PQ-CoreKMS；Strategy 于 2026-02 启动安全计划；2026-07-23，Anchorage、ARK、BlackRock、Block、Blockstream、Coinbase、Fidelity、Galaxy 与 Strategy 9 家机构组建 Bitcoin Security Consortium，承诺三年直拨 \$15Mn 资助抗量子研发。

## 财务与格局影响评估
市场层面，2026 年回调主因在于四年周期、CLARITY 法案延宕与资金逆转。现货 BTC ETF 2024 年净流入 \$37Bn、2025 年续增 \$21Bn，推动币价 2025-10 见顶 \$126K；2026 年回调约 56%（低于往轮 70%–80%），11 月单月 ETF 创纪录净流出 \$6.2Bn，2026 YTD 转负至 -\$6Bn（累计净流入自 \$65Bn 降至 \$53Bn）。Bernstein 仍维持 CY27E 年中约 \$150K、CY29E 峰值约 \$300K 与 2033E 轨迹约 \$1,000K 预测。

标的估值上，Strategy（MSTR）2026-12-02 收盘 \$83.97（TTM 跑输 SPX 7,401.26 达 62.1%），Bernstein 予 Outperform 与 \$350 目标价：软件业务按 2x EV/Sales，持仓按 2033E \$1,000K 与 70% Base / 30% Bear 折现至 2027-06；Reported EPS 2025A 为 -\$15.23、2026E 为 \$50.96、2027E 为 \$69.86，核心风险在于熊市遭遇可转债到期被迫抛币或再融资枯竭。

| 比较维度 | Bitcoin（BIP-360 + SHRINCS / NAEST） | Ethereum（PQAI #0） | 传统互联网（NSA / NIST CNSA 2.0） |
| --- | --- | --- | --- |
| 核心脆弱点 | ECDSA / Schnorr（~600 万枚露钥） | 共识 BLS、执行层 ECDSA、Blobs | RSA-896 已破、传统 ECDH 与 PKI |
| 首选路径 | 仅靠 SHA-256 的 SHRINCS 或 AES+Hash 的 NAEST | 全面切换 leanXMSS 等哈希多签 + 形式化验证（目标 2029） | FIPS 203 (ML-KEM) / 204 (ML-DSA) 格基为主 |
| 核心摩擦 | 软分叉需多年社会共识且大签名挤压区块空间 | 不停机同步改三层且需防 AI 挖出代码漏洞 | 硬件 Root-of-Trust 难远程升级 |

## 交叉核查与口径边界
- 本工作台核查：研报 2026 年 1–11 月 ETF 月度净流明细加总为 -\$5.8Bn，与正文 -\$6Bn YTD 取整口径一致；但 11-30 格攻击原文及 MSTR SOTP 模型内的权益成本折现率、30% Bear 币价与可转债到期表均未披露。
- 本工作台推断：MSTR \$350 目标价（较 \$83.97 隐含 4.17x 上行）高度锚定远期终值，缺乏中短期杠杆压力测试边界；后续应紧盯 BIP-360 激活排期与 Consortium 首批拨款落地。

---

## 原文摘录与一手信源存证

> Over the last 24 hours, the National Security Agency issued a guidance for organizations to accelerate the transition to post-quantum cryptography standards set by NIST. This was supported in a joint statement by Amazon, Apple, Cloudflare, Google, Microsoft (all are covered by Bernstein) and the leading AI labs. The NSA guidance followed an announcement that a future quantum computer could break structured lattice based encryption which would undermine several math-based encryption schemes such as elliptic curve and RSA. We lay out the basics of current cryptographic standards and our view on Bitcoin's transition to post-quantum cryptography. TLDR: Bitcoin's elliptic curve signature scheme could be broken by a future quantum computer which does not exist today. However, Bitcoin governance has to narrow down towards a post-quantum path soon - doing nothing is not a choice anymore.
> — 原文摘录，文字段落 1；证据 `digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889-excerpt-1@3`

> The 30 November research concerns structured lattices, not factoring or elliptic curves, so it does not directly affect Bitcoin. Coins whose public keys are already visible on the blockchain are the most exposed: ~6 million BTC, ~30% of supply, as of May 2026.
> — 原文摘录，文字段落 2；证据 `digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889-excerpt-2@3`

> November 2026 (with net outflows of \$6.2Bn) was the worst month in the history of US spot Bitcoin ETFs. The ETFs recorded net outflows of ~\$6Bn in 2026 YTD (through November 2026), after net inflows in both 2024 and 2025.
> — 原文摘录，文字段落 3；证据 `digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889-excerpt-3@3`

> Valuation Methodology: Sum-of-the-parts combining Enterprise Value of software business (modest 2x EV/sales multiple to ex-growth software) and Bitcoin holdings (long-term sustainable premium based on discounted value of 2033E price using 70%:30% base:bear probability assumptions, discounted at cost of equity for June 2027E price target \$350).
> — 原文摘录，文字段落 4；证据 `digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889-excerpt-4@1`

一手材料：

- Bitcoin & post-quantum cryptography: Our thoughts... (Bernstein Global Digital Assets, 2026-12-03) · Bernstein (Societe Generale Group) · [原站](https://www.bernsteinresearch.com/report/bitcoin-post-quantum-cryptography-2026-12-03) · [主体档案：Bernstein](../entities/labs/Bernstein.md) · [本地原件](../../../raw/5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889)
  材料版本 `digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889@2`；获取方式 `telegram_pdf_transcript`。
  > Over the last 24 hours, the National Security Agency issued a guidance for organizations to accelerate the transition to post-quantum cryptography standards set by NIST. This was supported in a joint statement by Amazon, Apple, Cloudflare, Google, Microsoft (all are covered by Bernstein) and the leading AI labs. The NSA guidance followed an announcement that a future quantum computer could break structured lattice based encryption which would undermine several math-based encryption schemes such as elliptic curve and RSA. We lay out the basics of current cryptographic standards and our view on Bitcoin's transition to post-quantum cryptography. TLDR: Bitcoin's elliptic curve signature scheme could be broken by a future quantum computer which does not exist today. However, Bitcoin governance has to narrow down towards a post-quantum path soon - doing nothing is not a choice anymore. — 原文提取
  > The 30 November research concerns structured lattices, not factoring or elliptic curves, so it does not directly affect Bitcoin. Coins whose public keys are already visible on the blockchain are the most exposed: ~6 million BTC, ~30% of supply, as of May 2026. — 原文提取
- BIP-360: Pay-to-Merkle-Root (P2MR) Specification (bitcoin/bips) · Bitcoin Core / BIPs Repository · [原站](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) · [主体档案：Bitcoin](../entities/labs/Bitcoin.md) · [本地原件](../../../raw/109df5096d34c5822b03fa70d005649ef20edff987a961e408741b100db168a2)
  材料版本 `digest-material-109df5096d34c5822b03fa70d005649ef20edff987a961e408741b100db168a2@1`；获取方式 `http_full_text`。
  > This document proposes a new output type: Pay-to-Merkle-Root (P2MR), via a soft fork. P2MR outputs operate with nearly the same functionality as P2TR (Pay-to-Taproot) outputs, but with the key path spend removed. — 原文提取
  > resistant to future cryptanalytic approaches that may compromise the elliptic curve cryptography (ECC) used by Bitcoin. — 原文提取
- BIP-360 (Pay-to-Merkle-Root) Official Project Documentation · BIP-360 Working Group · [原站](https://bip360.org/) · [主体档案：BIP-360 Working Group](../entities/labs/BIP-360%20Working%20Group.md) · [本地原件](../../../raw/81aa30f5f4429429c8abb007497213e78e5a56d9ecea2cd956c7dd1c50f92d70)
  材料版本 `digest-material-81aa30f5f4429429c8abb007497213e78e5a56d9ecea2cd956c7dd1c50f92d70@1`；获取方式 `http_full_text`。
  > BIP 360 proposes a new output type for Bitcoin: Pay-to-Merkle-Root (P2MR). P2MR outputs operate with nearly the same functionality as P2TR (Pay-to-Taproot) outputs, but with the quantum-vulnerable keypath spend removed. — 原文提取
  > This proposal has been put forth by co-authors Hunter Beast, Ethan Heilman, and Isabel Foxen Duke to address Bitcoin's most pressing quantum vulnerability: quantum-vulnerable addresses. — 原文提取
- NIST Releases First 3 Finalized Post-Quantum Encryption Standards (FIPS 203, 204, 205) · National Institute of Standards and Technology (NIST) · [原站](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) · [主体档案：NIST](../entities/labs/NIST.md) · [本地原件](../../../raw/af8f4f89346df91b89dce8efd16ae68cc1e368346b27a1bd81b67260630ef38a)
  材料版本 `digest-material-af8f4f89346df91b89dce8efd16ae68cc1e368346b27a1bd81b67260630ef38a@1`；获取方式 `http_full_text`。
  > A .gov website belongs to an official government organization in the United States. — 原文提取
  > ) or https:// means you’ve safely connected to the .gov website. Share sensitive information only on official, secure websites. — 原文提取
- Joint statement on transition to post-quantum cryptography (Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, Oracle) · Anthropic (Joint Industry Statement) · [原站](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/24a12a7f20117bfe2c2bc6f204ceec06f7bb536ba307701277f456c4940cdb7f)
  材料版本 `digest-material-24a12a7f20117bfe2c2bc6f204ceec06f7bb536ba307701277f456c4940cdb7f@1`；获取方式 `http_full_text`。
  > We strongly support the guidance issued by the U.S. — 原文提取
- Hash-based Signature Schemes for Bitcoin (SHRINCS, IACR ePrint 2025/2203) · Blockstream Research (Mikhail Kudinov & Jonas Nick) · [原站](https://eprint.iacr.org/2025/2203) · [主体档案：Blockstream](../entities/companies/Blockstream.md) · [本地原件](../../../raw/038e0fb82b8a9acb31020b6599392f91f97852877baed2baed8d82c0d011e4b0)
  材料版本 `digest-material-038e0fb82b8a9acb31020b6599392f91f97852877baed2baed8d82c0d011e4b0@1`；获取方式 `http_full_text`。
  > Hash-based signature schemes offer a promising post-quantum alternative for Bitcoin, as their security relies solely on hash function assumptions similar to those already underpinning Bitcoin's design. — 原文提取
- SHRINCS: 324-byte stateful post-quantum signatures with static backups · Delving Bitcoin / Blockstream Research · [原站](https://delvingbitcoin.org/t/shrincs-324-byte-stateful-post-quantum-signatures-with-static-backups/2158) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d081e484e940f23d311d981aabe487db7bf7f4df2f15e3843adec8e11473f1f0)
  材料版本 `digest-material-d081e484e940f23d311d981aabe487db7bf7f4df2f15e3843adec8e11473f1f0@1`；获取方式 `http_full_text`。
  > Abstract: Stateful hash-based signature schemes can be very efficient when the number of signatures generated by a public key is small. — 原文提取
  > SHRINCS is briefly covered deep in the appendix of our report “Hash-based Signatures for Bitcoin” (Hash-based Signature Schemes for Bitcoin) by Mikhail Kudinov and myself. This post gives a fuller explanation and invites feedback. — 原文提取
- NAEST: Nested FAEST for Post-Quantum Bitcoin Watch-Only Wallets and Stealth Addresses · Localhost Research · [原站](https://lclhost.org/blog/naest/) · [主体档案：Localhost Research](../entities/labs/Localhost%20Research.md) · [本地原件](../../../raw/6b65f3ed8dae792050707c1687bb0ae1c628f641f334956da3696e4f83b9209a)
  材料版本 `digest-material-6b65f3ed8dae792050707c1687bb0ae1c628f641f334956da3696e4f83b9209a@1`；获取方式 `http_full_text`。
  > At Localhost, we’ve been digging into Bitcoin’s post-quantum problem. — 原文提取
  > Conservatism alone, however, does not tell the whole story. Choosing a post-quantum signature scheme means balancing security assumptions and resource consumption with the ways we want to use Bitcoin. — 原文提取
- PQAI #0: Preparing Ethereum for a post-quantum, post-AI world · Ethereum Foundation · [原站](https://blog.ethereum.org/2026/11/23/pqai-0) · [主体档案：Ethereum Foundation](../entities/labs/Ethereum%20Foundation.md) · [本地原件](../../../raw/1972ca0087e40adb8a9e47943b71b7d67727b19e88670f632356c7981e77016b)
  材料版本 `digest-material-1972ca0087e40adb8a9e47943b71b7d67727b19e88670f632356c7981e77016b@1`；获取方式 `http_full_text`。
  > Coming away from Devcon in Mumbai, one thing was clear across client teams, researchers, and the wider Ethereum community: people are ready to take on Ethereum's next major transition. — 原文提取
  > The EF has been planning mitigations to the threat posed by quantum computers to Ethereum's cryptography for several years, but recently AI emerged as a more urgent risk. — 原文提取
- Bitcoin Security Consortium Launches \$15 Million Three-Year Funding Initiative (July 23, 2026) · PostQuantum · [原站](https://postquantum.com/security-pqc/bitcoin-security-consortium-quantum/) · [主体档案：PostQuantum](../entities/labs/PostQuantum.md) · [本地原件](../../../raw/c065824d5194270fce9bcfbfcad3f518d4469f35f1deae8e8787d87b36f585d2)
  材料版本 `digest-material-c065824d5194270fce9bcfbfcad3f518d4469f35f1deae8e8787d87b36f585d2@1`；获取方式 `http_full_text`。
  > July 23, 2026 — Nine institutions announced the Bitcoin Security Consortium: Anchorage Digital, ARK Invest, BlackRock, Block, Blockstream, Coinbase, Fidelity Digital Assets, Galaxy, and Strategy. — 原文提取
  > Bottom line: Bitcoin’s largest institutional holders and custodians have formally started paying for the quantum problem, and the week’s pledges, at most 20 million USD, are a small line item next to the value of the coins whose public keys already sit exposed on-chain. — 原文提取

归属与范围：已完整归档 Bernstein (Societe Generale Group) 2026-12-03 机构研报全文快照（msg\_785\_transcript.txt），并同步穿透抓取 BIP-360 GitHub/官网、NIST FIPS 203/204/205 官方公告、Anthropic 联合签署的 NSA/NIST PQC 迁移声明、Blockstream SHRINCS (ePrint 2025/2203 & Delving Bitcoin)、Localhost Research NAEST、Ethereum Foundation PQAI #0 与 Bitcoin Security Consortium 公开一手文献；NSA 原站与 Coinbase 博客在当前网络受 403 WAF 拦截，Bernstein 前序 quantum primer 及 MSTR 2033E SOTP 内部模型参数未公开，均已如实登记 gaps。

来源缺口：

- `unavailable`：NSA 2026-12 加速迁移指南原文链接及 Coinbase 官方博客（Quantum Advisory Board / PQ-CoreKMS / 2026-10 提案）在当前抓取环境中返回 HTTP 403 Forbidden（WAF 拦截），其中 NSA 核心立场已通过 Anthropic 官网 2026-12-02 联合声明间接核验，Coinbase 进展以 Bernstein 研报与公开摘要为准。
- `unavailable`：2026-11-30 发表的「结构化格密码准多项式时间量子攻击」原始学术论文作者、准确论文标题与参数推导全文未能通过公开检索独立获取，目前仅保留 Bernstein 研报转述的复杂度边界与标准层数防护结论。
- `not_disclosed`：Bernstein 前序专题报告《Bitcoin: Quantum is manageable upgrade cycle not an existential risk》、Exhibit 7-9 背后 Bloomberg 原始逐日 ETF 资金流明细，以及 Strategy (MSTR) 2033E SOTP 模型中的权益成本（Cost of Equity）折现率、30% Bear case 具体 BTC 价格与软件分部收入拆分均属机构内部付费模型资产，未在公开文档披露。
- `unavailable`：Strategy (MSTR) 于 2026-02 宣布的 Bitcoin Security Programme 原始新闻稿全文未在公开网页直接拉取，其 2026-07 参与 Bitcoin Security Consortium 及高管公开量子回应已通过 PostQuantum 公开资料交叉印证。

[返回赛道总览](../赛道总览.md#digest-5192e0227917a372) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
