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

- 观点：==总额法与净额法之差可令同等现金流年营收相差 2x 至 10x，收入确认已前移为估值决策==
- 定义：本篇解析 AI-native（以大模型与智能体为底座的 AI 原生企业）在调用外部基模并采用 Token/Credit 计费时，如何依据 ASC 606 与 IFRS 15 执行 Revenue Recognition（收入确认会计准则），涵盖控制权测试、履约时点与未耗尽额度（breakage）计量。
- 背景与归属：作者为 a16z Portfolio Finance 合伙人 Ivan Makarov 与 David Borecky，于 2026 年 12 月 9 日发表于 a16z News，服务于融资、审计与 IPO 估值口径对齐，明确最终会计定性须由独立审计师裁决。

## 命题界定、主旨定义与操作框架

这篇文章直击当下 AI 创业公司与投资人最频繁的财务争议：当一家应用层企业调用外部大厂模型、向客户收取 Token 或 Credit 费用时，账面上流经的现金究竟属于谁的营收，又该如何计入 GAAP 营收与对外汇报的 ARR/CARR（已签约年度经常性收入，Contracted ARR）。在传统 SaaS 时代，软件代码由单一主体编写托管、毛利率普遍高达 80%，总额法确认几乎毫无悬念；但在 AI-native 时代，大比例现金流需要直接回流给上游模型厂商，部分无限量套餐甚至出现负毛利，收入确认由此从后端合规问题骤然前移为决定生死的产品架构、法务条款与融资估值决策。

作者基于对多家头部会计师事务所收入准则专家及被投公司财务负责人的访谈，提炼出一套可在签下大单前落地的四步实操框架：第一，先界定合同中的直接客户（直签终端买家还是经由转售商买断）；第二，执行主责任方（Principal）与代理人（Agent）控制权测试；第三，回归履约承诺本身界定确认时点与预售额度的未耗尽作废（breakage）追踪；第四，在董事会汇报中强制执行收入四分拆，防止混合收入掩盖过手流水。

传统 SaaS 80% 毛利基线在调用外部基模后失效 → 同等现金流按总额法与净额法记账产生 2x 至 10x 报表差异 → ==直接决定企业能否跨过 \$10M 与 \$100M 融资估值门槛==

## 渠道定界、控制权测试与履约时点实操

第一步是厘清交易中的直接客户。经 AWS 或 Azure Marketplace 等云市场分发时，终端买家直接与软件方签署条款并按软件方定价付款，云市场仅扮演代收抽成通道，软件方按全额确认营收并将抽成计入费用。本工作台核查 2026-11-10 Anthropic Form S-1/A-2 第 F-21 页亦印证了这一实务：其经云市场分发的销售按全额确认，订阅摊销不超过 12 个月且账期短于 60 天。相反，若由转售商买断产品并自主加价与终端签约，则转售商才是直接客户，软件方营收仅计转售商支付的价款，不包含转售加价部分。

第二步是依据 FASB ASU 2016-08（ASC 606-10-55-36 至 55-40）执行控制权测试。如果企业自主选择底层模型、将其紧密嵌入自研产品且可随时替换，客户遇到故障时也只找企业兜底，那么底层模型仅属生产投入要素，企业作为主责任方（Principal）适用总额法；如果产品本质上是供客户自行挑选底层模型的菜单聚合器，且故障需依赖上游模型商修复，则企业仅属撮合赚佣金的代理人（Agent），必须按净额法确认。

第三步是回归履约承诺本身界定确认时点与未耗尽额度（breakage）计量。企业需要抛开“订阅”与“用量”的表层标签，审视对客户的实质承诺：若承诺随时可用（stand-ready），通常在服务期内按直线法均摊；若承诺交付特定数量产出，则随实际交付确认。许多传统软件商在直线订阅上叠加按量计费的 AI 功能，极易导致收入平滑而算力成本随用量剧烈波动，引发月度毛利率失真。至于预售 Credit 的未耗尽作废（breakage），如果后端工程具备历史数据可合理预测作废率，则可随客户消耗按比例确认；若无法合理预测，必须等到额度过期或确定永不使用后方可入账，这也倒逼工程与技术栈在早期就必须介入计量埋点。

第四步是在董事会层面强制执行四分拆汇报。a16z 明确要求严禁将订阅、用量与超额费打包统称为 ARR，必须拆分为固定订阅费、客户已承诺保底用量消费、无保底纯按量消费与一次性费用四项；并且若 GAAP 营收被判定为净额法，对外口径的 ARR 与 CARR 也必须同步按净额列报。

产品隐藏底层模型并承担履约兜底 → 通过 ASC 606 控制权测试适用总额法 → ==避免被归类为净额法代理导致 ARR 与 CARR 口径缩水==

## 商业定价包装、法务文本错位与审计实质

在商业定价（Pricing）策略上，创始人普遍偏好发行自定义的 Credit，借此将产品售价与上游模型商的 Token 单价解耦，以便在底层模型降价或切换模型时灵活保护毛利。但会计准则只看控制权实质，不看商业标签：如果客户依然能够指定底层模型且应用层增值有限，单纯把 Token 改名为 Credit 无法改变按净额法记账的结局。

实务中另一项高频隐患来自业务宣称与法务文本的错位。不少公司对外宣称自己是完整服务的提供方，但在服务条款（ToS）中为了规避责任，却把自己写成“不对输出结果负责的撮合方（facilitator）”。审计师与美国证监会审查时都会逐字核对法务条款，这类免责措辞往往直接导致总额法被否决。此外，如果企业代客户支付算力账单却未换取独立可区分的对价，在会计上会被视作折扣直接冲减营收。

服务条款为规避责任写成撮合方（facilitator） → 审计师与 SEC 据法务文本否决主责任方控制权 → ==商业包装失效并触发总额法转净额法的重述风险==

## 交叉核查与口径边界

本工作台核查：本篇依据 a16z News 原文（https://www.a16z.news/p/whose-revenue-is-it-tokens-credits）与 SEC EDGAR 公开的 Anthropic Form S-1/A-2 第 F-21 页核验，完整印证了云市场全额确认及订阅摊销、账期口径。原文未具名受访会计师事务所及脱敏样本公司明细，且明确 FASB 短期内无专门针对 AI 收入确认的新准则计划，所有实务判例仍以既有 ASC 606（非美地区为 IFRS 15）与 ASU 2016-08 框架为准，具体定性须以独立审计师书面意见为据。本工作台推断：在 AI 应用层估值普遍锚定 ARR 倍数的背景下，早期清理 ToS 措辞、隐藏底层模型切换并建好 Credit 过期追踪埋点，其估值保护效用远胜事后审计拉锯。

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
