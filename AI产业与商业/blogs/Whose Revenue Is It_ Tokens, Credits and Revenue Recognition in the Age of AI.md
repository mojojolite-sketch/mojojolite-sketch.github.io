---
title: "Whose Revenue Is It? Tokens, Credits and Revenue Recognition in the Age of AI"
type: blog_digest
sector: "AI产业与商业"
source: "a16z News (Ivan Makarov & David Borecky)"
published_at: "2026-12-09"
raw_sha256: "42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9"
material_version: "digest-material-42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9@1"
origin_url: "https://www.a16z.news/p/whose-revenue-is-it-tokens-credits"
trigger_source: "The a16z Show (a16z Podcast)"
trigger_url: "https://www.a16z.news/p/whose-revenue-is-it-tokens-credits"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
topic_confidence: 0.5766
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-42761d543e95d917"></a>
# Whose Revenue Is It? Tokens, Credits and Revenue Recognition in the Age of AI

2026-12-09 · a16z News (Ivan Makarov & David Borecky) · 有来源缺口

[本地原件归档](../../../raw/42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9) · 固定材料版本 `digest-material-42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9@1` · [一手原站](https://www.a16z.news/p/whose-revenue-is-it-tokens-credits)

## 观点
- 观点：a16z 投后财务团队依据 ASC 606 与 IFRS 15 指出，AI 原生公司调用外部基模并采用 Token/Credit 计费时，总额法与净额法之差可令同等现金流在年营收报表上相差 2x 至 10x，收入确认已前移为产品架构、法务条款与估值决策。
- 定义：AI 收入确认框架指基于控制权测试（Principal vs Agent）、履约承诺与未耗尽额度（breakage）规则，界定云市场分发、模型聚合器与混合计费软件的 GAAP 营收及 ARR 口径。
- 背景与归属：a16z Portfolio Finance 合伙人 Ivan Makarov 与 David Borecky 于 2026-12-09 发表在 a16z News，服务于融资、审计与 IPO 估值口径对齐，明确会计定性须由独立审计师裁决。

## 提问前提：为何收入确认从后端合规前移为估值与架构决策
- 传统 SaaS 基线失效：传统软件托管成本低、毛利率约 80% 且单一主体交付，天然适用总额法确认。AI 原生公司则需将大比例现金回流上游模型商，部分无限量套餐甚至出现负毛利。
- 融资与估值门槛的放大效应：在此成本结构下，同一批客户按总额法（Principal，主责任方）与净额法（Agent，代理人）记账，年营收报表可相差 2x、3x 乃至 10x，直接决定企业能否跨过 \$10M 与 \$100M 等关键融资门槛。

## 推导链条：从渠道定界、控制权测试到董事会四分拆汇报
1. 先界定直接客户（渠道与转售）：经 AWS/Azure Marketplace 销售时，终端买家直接签署软件方条款，云市场仅代收抽成，软件方按全额确认（本工作台核查 2026-11-10 Anthropic Form S-1/A-2 第 F-21 页印证其云市场分发按全额确认，订阅摊销 ≤12 个月、账期 <60 天）；若由转售商买断再加价，则转售商为直接客户，营收不含转售加价。
2. 再执行控制权测试（Principal vs Agent）：依据 FASB ASU 2016-08（ASC 606-10-55-36 至 55-40），自研产品内置可随时切换的底层模型时，模型仅是投入要素，按总额法确认；若做成模型菜单聚合器供客户自选底层模型，本质属于撮合赚佣金，须按净额确认。
3. 落地履约承诺与未耗尽额度（breakage）计量：确认时点须回归履约承诺，随时可用（stand-ready）通常按直线法均摊，按量产出随交付确认；在直线订阅上叠加按量 AI 功能易引发收入平滑与算力成本波动的月度毛利错配。预售 Credit 的未耗尽作废（breakage）倒逼后端工程尽早埋点，可合理预测作废率时随消耗按比例确认，否则必须等到过期或确定永不使用才可确认。
4. 强制执行董事会四分拆汇报：a16z 要求严禁将混合收入笼统打包为 ARR，须拆分为固定订阅费、已承诺保底用量消费、无保底纯按量消费与一次性费用四项；若 GAAP 判定为净额法，对外 ARR/CARR 须同步按净额列报。

## 分歧与隐含假设：商业包装、法务文本与审计实质
- 商业计费包装与会计实质的分歧：创始人常偏好自定义 Credit 以隔离上游模型降价并管理毛利，但会计只看控制权实质。若客户仍可指定底层模型且产品增值不足，仅将 Token 改名为 Credit 无法改变净额法结局。
- 业务宣称与法务文本的错位：实务中部分公司口头宣称自己是主责任方，其服务条款（ToS）却将自身写成“不对输出负责的撮合方（facilitator）”，审计师与 SEC 审查时会直接据此否决总额法。
- 隐含假设与估值保护推断：本工作台推断，在 AI 应用层估值普遍锚定 ARR 倍数的隐含假设下，提前清理 ToS 措辞、隐藏底层模型切换并建好 Credit 过期追踪，其估值保护作用远胜事后审计拉锯。

## 交叉核查与口径边界
- 本工作台核查原文（https://www.a16z.news/p/whose-revenue-is-it-tokens-credits）及 SEC EDGAR 原件，印证了 Anthropic S-1 第 F-21 页云市场全额确认与账期条款；原文未具名受访会计师事务所与脱敏样本公司明细。
- FASB 短期内无专门针对 AI 收入确认的新准则计划，所有判例仍以既有 ASU 2016-08 控制权框架为准，具体公司定性须以独立审计师书面意见为据。

---

## 原文摘录与一手信源存证

> Two companies with the same paying customers and incoming cash and similar business models can report revenue that’s different by a factor of two or three, or even ten, and both can believe they are right.
> — 原文摘录，文字段落 1；证据 `digest-material-42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9-excerpt-1@2`

> The right answer to these questions can be a difference between \$10M and \$100M of annual revenue, and that can be a difference between a company investors want to fund and one that cannot raise. ARR, the one number most venture-backed companies report and love (along with CARR), should follow the same logic. If your GAAP revenue is net, your ARR/CARR should be net too.
> — 原文摘录，文字段落 2；证据 `digest-material-42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9-excerpt-2@2`

> We now have a public example of this in Anthropic’s S-1 (page F-21, their revenue recognition policy), and it states that Anthropic records sales made through cloud marketplaces as the full price the customer pays.
> — 原文摘录，文字段落 3；证据 `digest-material-42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9-excerpt-3@2`

> For board reporting, the cleanest approach we recommend is to split the revenue into four components: (1) fixed subscription fees, (2) usage the customer committed to, (3) usage with no commitment, and (4) one-time items. And it’s best not to blend all four and call it ARR.
> — 原文摘录，文字段落 4；证据 `digest-material-42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9-excerpt-4@1`

一手材料：

- Whose Revenue Is It? Tokens, Credits and Revenue Recognition in the Age of AI · The a16z Show (a16z Podcast) · [原站](https://www.a16z.news/p/whose-revenue-is-it-tokens-credits) · [主体档案：a16z](../entities/funds/a16z.md) / [主体档案：a16z News](../entities/funds/a16z%20News.md) / [主体档案：David Borecky](../entities/people/David%20Borecky.md) · [本地原件](../../../raw/42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9)
  材料版本 `digest-material-42761d543e95d917c7339a61a42d8f4bf0dc868969f82817bfac343f461bfbb9@1`；获取方式 `tg_approved_full_text`。
  > Two companies with the same paying customers and incoming cash and similar business models can report revenue that’s different by a factor of two or three, or even ten, and both can believe they are right. — 原文提取
  > The right answer to these questions can be a difference between \$10M and \$100M of annual revenue, and that can be a difference between a company investors want to fund and one that cannot raise. ARR, the one number most venture-backed companies report and love (along with CARR), should follow the same logic. If your GAAP revenue is net, your ARR/CARR should be net too. — 原文提取
- Anthropic, PBC Form S-1/A Amendment No. 2 (File No. 333-299633, CIK 0002130357, 2026-11-10) · Anthropic, PBC · [原站](https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/faeeddd900d2ecd696b2e8ad6dc61b6452fad34f6be8f8d20060e81d318a5107)
  材料版本 `digest-material-faeeddd900d2ecd696b2e8ad6dc61b6452fad34f6be8f8d20060e81d318a5107@1`；获取方式 `search_web_verified_summary`。
  > 1. Offering Structure, Pricing & Proceeds: - Estimated IPO Price Range: \$70.00 to \$78.00 per share of Class A common stock (midpoint \$74.00/share). — 原文提取
  > 3. Governance & Multi-Class Share Structure: - Class A Common Stock: public shares (1 vote/share). — 原文提取

归属与范围：Andreessen Horowitz (a16z) 早期投后财务合伙人 Ivan Makarov 与 David Borecky 于 2026-12-09 在 a16z News 发布《Whose Revenue Is It? Tokens, Credits and Revenue Recognition in the Age of AI》，基于与多家头部会计师事务所收入专家及被投公司财务负责人的访谈，给出 AI 原生公司在 ASC 606 与 IFRS 15 框架下界定委托人/代理人（Gross vs Net）、Token 与 Credit 会计处理、确认时点与董事会分拆口径的四步框架，并引用 Anthropic S-1 第 F-21 页云市场收入确认政策作为实证锚点。

来源缺口：

- `not_disclosed`：a16z 原文未具名公开受访的多家头部会计师事务所（top accounting firms）与被投企业财务负责人名单，也未披露文中用以说明相同现金流下年营收相差 2x、3x 至 10x（\$10M vs \$100M）的脱敏公司样本、抽成比例或毛利率实证区间。 [线索](https://www.a16z.news/p/whose-revenue-is-it-tokens-credits)

[返回赛道总览](../赛道总览.md#digest-42761d543e95d917) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
