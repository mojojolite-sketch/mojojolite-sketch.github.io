---
title: "Bernstein：Bitcoin & post-quantum cryptography: Our thoughts..."
type: blog_digest
sector: "宏观与金融"
source: "Bernstein (Societe Generale Group) · Global Digital Assets (2026-12-03 PDF)"
published_at: "2026-12-03"
raw_sha256: "5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889"
material_version: "digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889@1"
origin_url: "https://www.bernsteinresearch.com/report/bitcoin-post-quantum-cryptography-2026-12-03"
trigger_source: "Bernstein (Societe Generale Group)"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.8577
doc_kind: "filing"
research_lens: "sector_macro"
origin_domain: "exchange"
---

<a id="digest-5192e0227917a372"></a>
# Bernstein：Bitcoin & post-quantum cryptography: Our thoughts...

2026-12-03 · Bernstein (Societe Generale Group) · Global Digital Assets (2026-12-03 PDF) · 有来源缺口

[本地原件归档](../../../raw/5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889) · 固定材料版本 `digest-material-5192e0227917a3722d68f8adb46aa11fda5b82e5307f869c57eb081d5f4f5889@1` · [一手原站](https://www.bernsteinresearch.com/report/bitcoin-post-quantum-cryptography-2026-12-03)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇解析公钥密码体制在量子计算与 AI 搜索加速下的安全迁移边界——在区块链资产体系中，工作量证明与地址指纹依赖单向哈希（SHA-256），交易签名所有权依赖椭圆曲线数字签名（ECDSA / Schnorr）；未来容错量子计算机通过 Shor 算法可逆向推导出已暴露公钥对应的私钥，迫使加密协议评估向抗量子签名标准（如哈希签名与格密码）迁移。
- 背景与归属（口径与利益相关方披露）：原始材料为 Bernstein（Societe Generale Group）Global Digital Assets 团队（Gautam Chhugani、Mahika Sapra、Sanskar Chindalia）于 2026-12-03 发布的 20 页机构研报，缘于 2026-11-30 结构化格理论量子攻击公布次日 NSA 发布的加速迁移指引及多家科技巨头联合声明。作者团队在卖方研究覆盖立场上长期看多数字资产，对核心标的 Strategy（MSTR）给出 Outperform 评级与 \$350 目标价，且公开覆盖联署该声明的 Amazon、Apple、Cloudflare、Google 与 Microsoft，存在卖方激励与持仓关联利益披露背景。
- 核心实证与边界：实证层面已观测截至 2026 年 5 月约 600 万枚 BTC（占供应量 ~30%）存在链上公钥暴露，2026 年 11 月美国现货 BTC ETF 净流出 \$6.2Bn（2026 年至 11 月 YTD 转负至 -\$6Bn），BTC 较 \$126K 峰值回撤 ~56%；推演与缺口边界为具备破译能力的大型容错量子计算机尚未建成，11 月 30 日格算法学术原文、Bernstein 前序专题以及 MSTR 2033E \$1,000K SOTP 模型内的折现率与熊市参数未公开披露，BIP-360 / SHRINCS / NAEST 软分叉协同落地尚待社区观测。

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

### 公钥密码四路线机制、量子威胁边界与定量对比（Exhibit 1–6）

公钥密码体系为每位用户分配公开可查的公钥与仅限持有人掌握的私钥；在区块链网络中，资产锁定于公钥并仅在节点逐笔验证有效数字签名后方可转移，无任何中介可逆转交易，因而私钥控制权等价于资产所有权。Exhibit 1 拆解了链上数字签名验证的四步链路：第一步 SIGN（私钥保密与待签消息组合，例如 Send 0.5 BTC to Alice）→ 第二步 SIGNATURE（生成附着于支付的签名串 3045 0221... 9f1a）→ 第三步 VERIFY（全网每个节点结合公开公钥、消息与签名执行校验）→ 第四步 RESULT（校验通过则代币移动，无效则拒收）。

所有非对称密码均建立在“正向计算极易、逆向求解在经济与算力上不可行”的单向函数之上，迄今无一在数学上被绝对证明永不可破，市场信心源于数十年未果的公开攻击尝试；而 AI 之所以改变风险曲线，在于其能以前所未有的搜索规模发掘代数捷径。报告对照了四类密码学底层路线（Exhibit 2–6）：

1. RSA（大整数分解，Exhibit 2）：公钥由两个秘密大素数相乘构成，私钥由该两素数导出。以小数字为例，正向计算 61 × 53 = 3,233 瞬间完成，逆向从 3,233 拆回 61 与 53 则须试错搜索。标准最小密钥长度 RSA-2048 包含超过 600 位十进制数字，签名体积 256 bytes，广泛应用于 Web、电子邮件与传统银行系统。AI 辅助算法迄今已攻破 896-bit（RSA-896）分解难题，使遗留 1,024-bit 密钥落入大型算力集群射程，但 RSA-2048 尚未受影响；Bitcoin 与 Ethereum 均不使用 RSA。
2. 椭圆曲线（ECDSA、Schnorr，Exhibit 3）：以秘密整数作为私钥 k（约 78 位十进制秘密跳跃步数），从曲线固定基点出发几何执行点加（R = P + Q）与镜像翻转，经重复倍加可在毫秒级算出公钥，而由终点公钥反推步数 k 属于椭圆曲线离散对数难题（ECDLP）。椭圆曲线以 256-bit 密钥即可提供等价约 3,072-bit RSA 的安全强度，Schnorr 签名仅 64 bytes，验证极快且体积紧凑，因而成为 Bitcoin 与 Ethereum 当前核心标准。迄今无公开方法在常用曲线上由 AI 或经典算力逆推私钥，主要长期威胁来自 1994 年 Peter Shor 提出的 Shor 量子算法；截至 2026 年 5 月，全网约 600 万枚 BTC（约占供应量 30%）已在链上暴露公钥。
3. 结构化格密码（Structured Lattices，Exhibit 4）：2024 年 NIST 批准的通用后量子标准（如 ML-DSA-44，签名体积 2,420 bytes）将高维空间（500 至 2,000 维）最近格点搜索作为核心难题。完全随机格会产生极其庞大的密钥，实务上必须引入数学重复结构的“结构化格”以压缩密钥并提速，但“攻击者能否利用该周期结构寻找捷径”始终是业界最大悬疑。2026 年 11 月 30 日发表的研究提出了一种针对结构化格的量子算法，在格层数较少时运行时间呈“准多项式（quasi-polynomial）”级别。Bernstein 明确指出该攻击不具实务可行性：标准方案保持环尺寸固定并通过增加层数提升安全边际，攻击算力开销随层数增加急剧膨胀，针对标准化参数所需的量子算力远超此前任何已知攻击；尽管该成果削弱了业界对结构化格的长期信心，却并未动摇向后量子标准迁移的紧迫性，推迟迁移只会延续对所需破译算力门槛低得多的 RSA 与椭圆曲线的依赖。
4. 哈希函数（SHA-256 与 SLH-DSA，Exhibit 5）：将任意输入映射为定长数字指纹，单字符改动即彻底改变输出，且已知唯一逆向路径为暴力试错。Bitcoin 将 SHA-256 用于挖矿与地址生成；1996 年 Grover 算法对哈希仅提供平方根级加速，把 SHA-256 有效安全强度从 256-bit 减半至 128-bit，仍远远超出可实现算力边界，因此挖矿与哈希地址系统不受实质威胁。若将哈希直接构建为签名（如 NIST 标准 SLH-DSA-128s，私钥为一组秘密随机数、公钥为其指纹集合，签名时按消息揭示对应随机数子集），量子与 AI 均无结构可乘，但代价是签名体积膨胀至 7,856 bytes（对比当前 Schnorr 仅 64 bytes，放大超 120 倍）。

| 数字签名方案（Exhibit 6） | 数学安全假设 | 量子算法威胁判定 | 截至 2026-12 AI / 经典与理论突破进展 | 典型签名体积 | Bitcoin / Ethereum 采用状态与去向 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| RSA（大整数分解） | 大合数分解出双素数极难 | 可被破译（1994 Shor 算法） | AI 已协助分解 RSA-896，旧 1,024-bit 密钥进入大型集群射程；RSA-2048 暂安全 | 256 bytes（RSA-2048） | 均不使用（仅用于传统 Web、邮件与银行） |
| 椭圆曲线（ECDSA / Schnorr） | 逆推曲线点倍加步数（ECDLP）极难 | 可被破译（1994 Shor 算法） | 无公开 AI 破译弱点；~6Mn BTC（~30% 供应）已暴露公钥 | 64 bytes（Schnorr） | 当前正在使用，未来必须完成抗量子替换 |
| 结构化格（Lattice） | 高维网格（500–2,000 维）寻找最近格点极难 | 尚无实务破译；11 月 30 日理论结果增加长期疑虑 | 2026-11-30 准多项式理论量子攻击（层数少时成立，标准化加层后算力要求剧增） | 2,420 bytes（ML-DSA-44） | 2024 NIST 候选标准；目前承受额外结构性不确定性 |
| 哈希签名（Hash-based） | 单向哈希指纹不可逆 | 不可被实质破译（1996 Grover 仅将 256-bit 折半至 128-bit） | 无代数结构可供 AI 或量子寻找捷径 | 7,856 bytes（SLH-DSA-128s） | 领先主路径：Bitcoin 核心提案与 Ethereum 路线图首选 |

### Bitcoin 后量子升级路径（BIP-360、SHRINCS、NAEST）、Ethereum 路线图与行业协同

结合报告原文与本工作台核查的一手协议文档（`bitcoin/bips`、Blockstream Research、Localhost Research、Ethereum Foundation），加密协议层与机构托管层正在同步推进抗量子改造：

- BIP-360（Pay-to-Merkle-Root / P2MR）：2026 年 2 月合并进入 Bitcoin BIP 仓库草案（尚非激活共识规则），Exhibit 5 路线图标示 2026 年 11 月 23 日确定 BIP-360 为首步草案，瞄准 2028 年 12 月哈希签名提案节点及 2029 年待定的网络共识期限。本工作台核查 GitHub `bitcoin/bips` 仓库（bip-0360.mediawiki v0.12.1，作者 Hunter Beast、Ethan Heilman、Isabel Foxen Duke，2024-12-18 分配编号）确认，P2MR 延续 Tapscript 与 MAST 脚本树结构，通过彻底移除 Pay-to-Taproot（P2TR）的 key path spend，使输出地址不再直接嵌入或暴露椭圆曲线公钥，从而消除“长期暴露（long exposure）”攻击面；但其并不防范交易广播进内存池期间公钥短暂现身的“短暴露（short exposure）”攻击，仍需后续引入真正的抗量子签名方案接棒。
- SHRINCS（324B 有状态紧凑路径 + ~5.7KB 无状态回退）：由 Blockstream Research 研究员 Mikhail Kudinov 与 Jonas Nick 提出（本工作台核查 IACR ePrint 2025/2203 与 Delving Bitcoin 2025-12-11 原帖及 BlockstreamResearch/shrincs-cpp），为单个 32-byte 公钥同时配置两条花费路径：主路径为基于非平衡 XMSS 的紧凑有状态签名（首次花费仅 324 bytes，契合多数地址单次花费的链上习惯），备用路径为约 5.7KB（4,396–5,777 bytes）的无状态 SPHINCS+ 变体回退路径，确保签发端丢失本地状态时资金仍可救回。SHRINCS 安全性完全收敛于 Bitcoin 既有 SHA-256 原语，但大签名压缩每区块交易吞吐并推高链上手续费，且有状态路径在用户从旧备份恢复钱包时仍存在一次性密钥重用（one-time-key reuse）资金损失隐患。
- 日常钱包功能冲突与 NAEST 提案：纯哈希签名会冲击三项日常钱包刚需——仅查看钱包（View-only wallets）、共享钱包（Shared wallets）与私有可重用地址（Private reusable addresses）。2026 年 11 月 30 日 Localhost Research 发布 NAEST（Nested FAEST）研究方案（本工作台核查 lclhost.org 原文），基于安全性仅依赖 AES 与哈希函数的 FAEST 签名（处于 11 月 30 日结构化格攻击研究波及范围之外），允许无需维护签名状态记录地重用密钥并完整保留仅查看钱包与私有可重用地址（原文实测 watch-only 变体约 7,210 bytes、隐身地址变体约 8,570 bytes），不过目前仍属早期研究，正式安全证明、性能基准与 BIP 提案均待补齐。
- 协调难点与 Ethereum 对比：核心瓶颈在于协议治理协调（属于工程与社会共识难题，无关数学本身）：Bitcoin 仅能通过获矿工、节点运营方与用户广泛支持的软分叉激活变更，历史上往往耗时数年，且升级激活后全网约 600 万枚已暴露公钥的存量币还需完成主动迁移。相比之下，Ethereum 开发者将后量子路线图完成目标定于 2029 年；本工作台核查以太坊基金会 2026 年 11 月 23 日发布的 PQAI #0 官方文章确认，EF 已将安全研究团队人数翻倍，明确规划将共识层验证者签名（以 leanXMSS 等哈希多签替代 BLS）、执行层用户账户与数据 Blobs 承诺全面迁往哈希基签名，并强化形式化验证以防 AI 发现生产软件漏洞。
- 三大机构行业协同：
  1. Coinbase：2026 年 1 月成立量子计算与区块链独立顾问委员会（涵盖 Scott Aaronson、Dan Boneh、Justin Drake 等学者），同步研发抗量子托管密钥管理系统 PQ-CoreKMS，并于 2026 年 10 月发布 Bitcoin 后量子迁移提案。
  2. Strategy（MSTR）：2026 年 2 月宣布启动 Bitcoin 安全计划，对接全球安全研究社区推动协议抗量子演进评估。
  3. Bitcoin Security Consortium：2026 年 7 月 23 日由 Anchorage Digital、ARK Invest、BlackRock、Block、Blockstream、Coinbase、Fidelity Digital Assets、Galaxy 与 Strategy 共 9 家机构正式组建，成员承诺三年合计投入 1,500 万美元（\$15Mn）定向资助开发者与密码学家，并将后量子密码研究列为第一优先事项（本工作台核查 PostQuantum 报道确认该资金不设统一资金池，由各成员独立直拨并由 Brink 执行董事 Mike Schmidt 志愿协调）。

### Bitcoin 四年周期、ETF 资金流逆转与 CY27E–2033E 路径（Exhibit 7–9）

Bernstein 认为自 2012 年延续至今的 Bitcoin 四年价格周期依然有效，每轮周期严格依次经历四阶段：（i）减半当年突破；（ii）次年市场狂热与散户投机并创历史新高（ATH）；（iii）第三年深度回调；（iv）下一次减半前第四年的底部吸筹。

- 周期刻度与回撤收窄：2024 年减半突破受益于 2024 年 1 月美国现货 Bitcoin ETF 上市，全年吸纳 \$37Bn 净流入（2025 年续增 \$21Bn）。2025 年 10 月狂热阶段推动 Bitcoin 触及 \$126K 历史峰值（Exhibit 7 历史峰值序列：2013 年 ~\$1K → 2017 年 ~\$20K → 2021 年 ~\$70K → 2025 年 ~\$125K）。2026 年进入预期中的第三年回调期，但对比前几轮周期 70%–80% 的峰值至谷底回撤，本轮迄今最大回调幅度收敛至约 56%。Bernstein 预计 2027 年将转入吸筹整固年，2028 年启动下一轮上行周期，并给出 Base case 远期价格锚点（Exhibit 7）：CY27E 年中约 \$150K → CY29E 周期峰值约 \$300K → 2033E 轨迹约 \$1,000K。
- 2026 年回调加速因子与 ETF 资金流明细（Exhibit 8 & 9）：2026 年原本常规的周期回调因 CLARITY 法案闯关受阻等监管放缓，以及近期 AI 加密突破与量子进度引发的机构避险赎回而明显加剧。2026 年 11 月美国现货 Bitcoin ETF 单月净流出 \$6.2Bn，创上市以来最差单月纪录；2026 年截至 11 月 YTD 累计转为净流出约 \$6Bn（对比 2024 年 +\$37Bn 与 2025 年 +\$21Bn），历史累计净流入总额则自 2025 年 10 月峰值 \$65Bn 回撤至 2026 年 11 月的 \$53Bn。

| 美国现货 BTC ETF 2026 年月度净流（Exhibit 8 & 9，单位：十亿美元 \$Bn） | Jan-26 | Feb-26 | Mar-26 | Apr-26 | May-26 | Jun-26 | Jul-26 | Aug-26 | Sep-26 | Oct-26 | Nov-26 | 2026 YTD (至 11 月) | 2025 全年 | 2024 全年 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 净流入 / (净流出) | (1.6) | (0.2) | +1.3 | +2.0 | (2.4) | (4.5) | +0.2 | +3.5 | +2.6 | (0.5) | (6.2) | (6.0) | +21.0 | +37.0 |

本工作台核查上述 11 个月逐月明细加总：-1.6 - 0.2 + 1.3 + 2.0 - 2.4 - 4.5 + 0.2 + 3.5 + 2.6 - 0.5 - 6.2 = -\$5.8Bn，与研报正文与图表取整口径“~\$6Bn / -\$6Bn YTD”及累计净流自 \$65Bn 降至 \$53Bn（2025 年末至 2026 年 11 月净变动的区间吻合，考虑 2025 年 11–12 月尾盘波动）数据一致。

### Strategy (MSTR) 财务预期、SOTP 估值框架与下行风险

研报在 Page 2 Ticker Table 与 Page 11 对核心覆盖标的 Strategy Inc.（MSTR）维持 Outperform（O）评级与 \$350.00 目标价（2026 年 12 月 2 日收盘价 \$83.97，币种 USD，TTM 相对标普 500 指数 SPX 7,401.26 表现落后 62.1%）：

| Strategy (MSTR) 核心财务与估值表（Bloomberg / Bernstein estimates） | 2025A | 2026E | 2027E | 口径与交易基准说明 |
| :--- | :--- | :--- | :--- | :--- |
| 报告每股收益 Reported EPS（USD） | (15.23) | 50.96 | 69.86 | 2026-12-02 收盘价 \$83.97；目标价 \$350.00（Outperform） |
| 企业价值倍数 EV/Sales（x） | 103.5x | 92.8x | 95.0x | TTM 相对基准 SPX（7,401.26）表现为 (62.1)% |

- 分部加总（SOTP）估值方法论：Bernstein 将 MSTR 拆分为两部分求和折现至 2027 年 6 月（PT \$350）：（1）传统软件业务按无增长软件给予温和的 2x EV/Sales；（2）核心 Bitcoin 持仓部分基于 2033E Bitcoin 价格（Base case 锚定 ~\$1,000K）按 70% Base：30% Bear 概率权重测算长期可持续溢价，再以权益成本（Cost of Equity）折现至 2027 年 6 月。
- 核心下行风险：在 Bitcoin 熊市阶段，若低迷币价恰逢 MSTR 可转债到期窗口，公司可能被迫以不利条款再融资或抛售底层 Bitcoin 持仓；资本市场再融资通道可能干涸；以及潜在的监管审查风险。
- 本工作台推断：按 2026 年 12 月 2 日收盘价 \$83.97 对比 \$350.00 目标价，隐含上行倍数达 4.17 倍，但该 SOTP 目标价的绝大部分估值权重落于 2033E \$1,000K 终值与 70% Base 概率假设上，而研报未在公开文本中披露权益成本折现率、30% Bear case 具体 BTC 价格、可转债到期日历与每股 BTC 净持仓变动假设，对二级市场中短期回撤中的杠杆敏感度缺乏定量压力测试边界。

### 跨赛道对比与行业位置

| 比较维度 | Bitcoin（BIP-360 + SHRINCS / NAEST） | Ethereum（PQAI #0 路线图） | 传统互联网与企业基建（NSA / NIST CNSA 2.0） |
| :--- | :--- | :--- | :--- |
| 核心底层脆弱点 | ECDSA / Schnorr（~600 万枚 / ~30% 供应量公钥长期暴露） | 共识 BLS 签名、用户 ECDSA 账户与数据 Blobs 承诺 | RSA（896-bit 已被 AI 分解）、传统 ECDH 与企业级 PKI |
| 首选抗量子路径 | 仅依赖 SHA-256 的 SHRINCS（324B 有状态 + ~5.7KB 无状态回退）或 AES+Hash 的 NAEST | 全面切换哈希基签名（如 leanXMSS 共识多签）+ 形式化验证（目标 2029 年 / 内部正提速） | NIST FIPS 203 (ML-KEM) 与 FIPS 204 (ML-DSA) 格基为主，FIPS 205 (SLH-DSA) 辅助固件签名 |
| 最大工程与治理摩擦 | 软分叉需矿工、节点与用户多年协同；签名膨胀数倍至上百倍挤压区块空间且影响仅查看/隐私可重用地址 | 需在不停机前提下同步改造共识、执行账户与 Blobs 三层，且 AI 加速发现协议代码漏洞迫使安全审计翻倍 | 硬件 Root-of-Trust 与遗留设备难远程升级，且 2026-11-30 结构化格理论突破敲响长期代数单一性警钟 |
| 机构托管适配动作 | Coinbase PQ-CoreKMS、Bitcoin Security Consortium（9 机构 3 年 \$15Mn）、Strategy 安全计划 | 客户端团队与 EF 协议安全组协同研发与 Devcon 后快速推进 | Amazon、Apple、Cloudflare、Google、Microsoft、Anthropic、OpenAI 等联合加速 TLS 1.3 与 PQC 混合部署 |

本工作台推断，Bitcoin 社区倾向绕开结构化格（ML-DSA）而直接锚定仅依赖 SHA-256 或 AES+Hash 的保守原语（SHRINCS / NAEST），虽然在密码学假设上避免了 11 月 30 日格理论突破引发的长期不确定性，却把代价转嫁至链上字节数膨胀（324B 至 8.6KB 对比 Schnorr 64B）与硬件钱包/冷备状态管理复杂度上；在 ETF 机构持仓已达 \$53Bn 的结构下，Coinbase PQ-CoreKMS 等中心化托管密钥轮换可先于链上软分叉落地，反而是约 600 万枚已露公钥的链上散户与早期沉睡 UTXO 构成协议层真正的长暴露尾端治理难题。

### 核心观点

- ==观点==：Bernstein 研报准确界定了 2026 年末加密市场量子恐慌的工程与周期边界——量子威胁短期指向的是拥有 600 万枚露钥 UTXO 的治理协调与软分叉时序（Bitcoin 四年周期与 ETF 资金流逆转更多受制于 CLARITY 监管延宕与宏观避险），但由于本报告 \$350 MSTR 目标价高度绑定未披露折现率与熊市参数的 2033E \$1,000K SOTP 模型，后续跟踪重心应锚定两项可观测里程碑：BIP-360 从草案进入激活排期及 Bitcoin Security Consortium 首个年度拨款对 SHRINCS/NAEST 基准测试与区块容量权衡的落地结果。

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
