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

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：《Whose Revenue Is It? Tokens, Credits and Revenue Recognition in the Age of AI》是 Andreessen Horowitz (a16z) 投后财务团队基于美国会计准则 ASC 606（及国际准则 IFRS 15）编制的 AI 原生商业收入确认操作框架。该框架将过去在传统 SaaS 阶段被视为纯后端财务合规的问题前移为商业条款与产品计量架构决策，核心解决调用外部基座模型、采用 Token 与 Credit 计费或经由多方云市场分发的 AI 公司在「总额法（Gross / Principal）与净额法（Net / Agent）切换」及「履约确认时点」上的估值口径失真问题。
- 背景与归属：本文由 [Andreessen Horowitz (a16z)](../entities/funds/a16z.md) 早期运营团队两位 Portfolio Finance 合伙人 [Ivan Makarov](../entities/people/Ivan%20Makarov.md) 与 [David Borecky](../entities/people/David%20Borecky.md) 于 2026-12-09 联合发表于官方新闻通讯 [a16z News](../entities/funds/a16z%20News.md)（15,295 字符完整原文）。口径与利益：作者系一线风险投资机构投后财务顾问，写作目标在于帮助被投企业在融资、独立审计与 IPO 前通过可审计的合同与计量设计守住估值叙事并避免财务重述；文中明确标注内容属于行业实践整理，会计定性须由独立审计师依据 ASC 606 与 IFRS 15 准则原典裁决。
- 核心实证与边界：本文整理了多家头部会计师事务所收入专家与 a16z 被投公司财务负责人的实务共识，并给出 1 项公开招股书实证锚点与 3 组关键量化标尺：① 传统软件托管成本低、毛利率约 80% 且交易仅含单一主体，天然按总额法确认；② AI 原生公司因大比例现金回流上游模型商（部分无限量套餐呈负毛利），同一批付费客户与现金流若分别适用总额法（Principal）与净额法（Agent），年营收报表可相差 2x、3x 乃至 10x（对应 \$10M 与 \$100M 年收入的融资阈值）；③ Anthropic S-1 第 F-21 页（2026-11-10 Form S-1/A-2）明确将 AWS/Azure 等云市场分发收入按全额确认，并附带不超过 12 个月订阅摊销与少于 60 天账期披露（本工作台核查 SEC EDGAR 原件印证）。实证边界方面，原文未具名受访会计师事务所及脱敏样本公司明细，监管层短期内亦无专门新准则计划，控制权判例依托既有 FASB [ASU 2016-08（ASC 606-10-55-36 至 55-40）](https://storage.fasb.org/ASU_2016-08.pdf) 框架。

### 一、核心机制拆解：Revenue Recognition 四步判定与产品工程耦合

1. 先定「谁是你的客户」再定 Gross vs Net（渠道与转售边界）：
   - 许多创始人误以为自己面临总额或净额之争，实则混淆了合同意义上的直接客户。经由 AWS Marketplace 或 Azure Marketplace 等云市场销售时，终端买家直接签署软件方条款并按软件方定价付款，云市场仅代收账单并抽取手续费，此时软件方按全额（gross）确认收入，云市场抽成计入费用。
   - 若经由转售商（reseller）先买断产品、再自行加价并与终端用户另签协议（软件方甚至看不到终端合同），则转售商才是你的客户，软件方只能把转售商支付的金额确认为自己的收入（虽然在软件方账面仍属 gross 收入，但基数排除了转售商的加价空间）。
   - 合同判定四问：① 合同义务上究竟向谁提供服务、谁决定产品使用方式；② 谁拥有拒绝向终端用户提供服务的权利；③ 合作伙伴仅能上架列表，还是可以将产品整合进更大方案；④ 谁拥有最终定价自主权。

2. 卖「使用模型的产品」还是「转售模型」的两端光谱（Principal vs Agent 控制权测试）：
   - 依据 [FASB ASU 2016-08（ASC 606）](https://storage.fasb.org/ASU_2016-08.pdf)，核心测试标准是产品或服务到达客户前你是否拥有控制权（control），好比房产经纪人仅能将佣金计入收入，而不能把整套房子成交价计入营收。
   - 光谱两端呈鲜明分化：一端是「自研产品内置模型」，团队自主选型并在需要时可随时切换底层模型，终端客户甚至不感知模型名称，出故障时找应用方负责，此时模型只是生产投入要素（input），全额收入归应用方；另一端是「模型菜单聚合器」，客户在界面自选模型且明确知晓底层来源与故障归属，平台本质上只是撮合交易赚取佣金，应按净额确认。
   - 中间地带依赖四项权重指标联合判定：履约主责任（谁承担客服与缺陷补救）、定价权（必要参考但很少单独一锤定音）、产品整合深度（是否将模型封装进自有工作流），以及法律服务条款（Terms of Service）——部分公司口头宣称自己是服务主责任方，其 ToS 法务文本却将自己写为「不对输出承担任何责任的撮合方（facilitator）」，审计师与 SEC 审查时会直接据此推翻总额法主张。

3. Token 与 Credit 的经济与会计边界（名义标签无法绕开准则实质）：
   - Token 是模型供应商定义的底层算力消耗单位（类似电表上的千瓦时）；Credit 是应用公司自定义的计量单位（例如生成百张图片或百次 Agent 问答，类似品牌礼品卡）。
   - 商业上创始人偏好 Credit，因为能将产品定价与上游模型降价周期解耦，随时更换模型控制服务成本并管理毛利率；但在会计上，若客户仍能指定底层模型且产品层未叠加足够增值，仅把计费单位改名为 Credit 无法改变净额确认结局。
   - 未耗尽额度（breakage）处理直接倒逼产品与工程架构提前介入：预售 Credit 若可合理预测作废比例，应随其余 Credit 消耗按比例确认；若无法合理预测，则须等待 Credit 过期或确定永不被使用后方可确认，因此计量与过期逻辑必须从早期就写进后端技术栈。

4. 确认时点、ARR/CARR 一致性与董事会四分拆口径：
   - 剥离「订阅（subscription）」与「按量（usage）」表面词汇，回到履约承诺本身：若承诺「随时可用（stand-ready）」（无论客户是否实际使用），收入通常在服务期内直线法（straight line）均摊；若承诺「特定数量产出」，则随交付进度确认。传统 SaaS 公司在既有直线订阅中叠加按量计费的 AI 功能后，常导致收入与成本匹配错位——若收入按月均摊而算力成本随客户高频调用波动，账面毛利率就会出现与经营健康度无关的月度剧烈摆动。
   - 董事会汇报拆分规范：严禁把混合收入打包统称为 ARR，应当强制拆分为四类明细——（1）固定订阅费；（2）客户已承诺保底用量的消费（committed usage）；（3）无保底承诺的纯按量消费；（4）一次性费用。无论采用何种拆分，GAAP 收入若为净额，对外汇报的 ARR 与 CARR 也必须同步按净额计算。
   - 商业条款底线与阶段文档要求：切忌为做大账面营收而人为设计无商业实质的交易结构，也不要在未换回独立服务的情况下替客户代付算力账单（代付行为按折扣直接扣减收入）；总/净额口径一旦落地且合同未实质改变便极难反悔。合规文档分三阶段递进：未审计阶段留存简短书面政策即可；引入独立审计后须出具引用准则原典（ASC 606 / IFRS 15 原典，会计师事务所解读文章仅作参考）的正式会计备忘录（memo）；IPO 前则必须建立完整内控并接受 SEC 审查。

### 二、一手原件核查：Anthropic S-1/A-2 p. F-21 与跨主体对照

- ✅ 本工作台核查（Anthropic S-1 第 F-21 页原件比对）：直调 SEC EDGAR 所存 [Anthropic Form S-1/A-2（2026-11-10）](https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm) 第 F-21 页「Revenue Recognition」附注可见，Anthropic 明确以其自主模型家族 Claude 向客户交付单一履约承诺的智能服务（不支持客户本地下载或自行托管），并在经由 CSP（云服务商）云市场分发时按总额法（gross basis）确认收入。其援引的三项法定要件比 a16z 正文转述更为严密：直接与终端客户存在合同关系（direct contractual relationship）、对交付智能服务负主要责任（primarily responsible）、自主制定价格（establishes pricing），且明确说明 CSP 在智能服务移交客户前的任何时点均未获得控制权（do not obtain control）；同时，带短周期重置用量上限的订阅收入在不超过 12 个月（12 months or less）的订阅期内按期摊销，一般收款账期少于 60 天（less than 60 days）。
- ⚠️ 本工作台核查（云市场让利对费用端的镜像映射）：结合本工作台已归档的 [Anthropic Form S-1/A-3（2026-11-17）](Anthropic%2C%20PBC%20%C2%B7%20SEC%20Form%20S-1_A%20%282026-11-17%29.md)，Anthropic 将云市场全额记入营收的另一面，是 9M26 销售、营销与合作分成（partner rev-share）费用高达 \$55.29 亿（占营收 16.6%，同比暴增 17.2 倍）。这印证了总额法虽放大了收入体量，却会把云渠道分润完整显性化为营业费用。

### 三、横向对照：AI 原生商业形态的 ASC 606 收入确认光谱

| 商业形态与典型样本 | 核心交付承诺与控制权 | 收入确认口径（ASC 606） | 确认时点与财报结构特征 |
| :--- | :--- | :--- | :--- |
| 基座模型与云市场分发（[Anthropic](../entities/companies/Anthropic.md) S-1 p. F-21） | 自主模型单一服务承诺，直签条款并主导定价，CSP 未获控制权 | 总额法（Principal / Gross） | 按 Token 消耗或不超过 12 个月订阅摊销；渠道分成计入销售费用 |
| 多模型路由与 API 聚合网关（[OpenRouter](../entities/companies/OpenRouter.md)） | 接入 131 家供应商 832 个模型，用户自主选型，平台属撮合菜单 | 净额法（Agent / Net，本工作台推断） | 仅以价差或服务费计入净收入，平台 GMV 不直接等同 GAAP 营收 |
| 垂直 AI 应用与 Agent 平台（[Cognition](../../AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/entities/companies/Cognition.md) / 自有工作流产品） | 封装底层多模型（BYOK 或自带额度），对交付结果负主责并自定 Credit 价格 | 倾向总额法（须验证 ToS 与整合深度） | 固定订阅按期均摊，超额 Credit 按交付消耗确认，须隔离代付算力折扣 |
| 传统企业级 SaaS（无外部大模型投入） | 自有代码交付，托管成本极低（约 80% 毛利率） | 天然总额法（Principal / Gross） | 年度合同直线法确认，ARR 与 GAAP 营收高度一致 |

### 核心观点

- ==观点==：本工作台推断，a16z 这份指南揭示了 AI 一级市场与即将进入 IPO 队列的企业面临的一轮估值底盘重估——过去 SaaS 时代用「总额营收 × EV/ARR 倍数」的粗糙估值法在 AI 中间层会因 Principal 与 Agent 判定差异产生高达 10 倍的收入虚胖风险；真正决定一家 AI 应用公司能否按总额法确认收入并享有高质量 ARR 乘数的，是在产品架构和法律条款（ToS）双重维度上证明底层模型属于产品内部可替换的成本投入要素（input），并在合同交付与故障响应上承担主责（独立于纯模型转售通道）。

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
