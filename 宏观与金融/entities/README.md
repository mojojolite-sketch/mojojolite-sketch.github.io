# 宏观与金融 · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/%E5%AE%8F%E8%A7%82%E4%B8%8E%E9%87%91%E8%9E%8D/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 21 | 11 | 15 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 52 | 57 | 34 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 10 | 19 | 10 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 22 | 33 | 20 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| @dhaber (X) | [X](https://x.com/dhaber) | [查看档案](companies/%40dhaber%20%28X%29.md) |
| @MarcLipschultz (X) | [X](https://x.com/MarcLipschultz) | [查看档案](companies/%40MarcLipschultz%20%28X%29.md) |
| Bell Rock Capital Management | [Official Register](https://register.fca.org.uk/s/firm?id=001b000000NMkTPAA1) | [查看档案](companies/Bell%20Rock%20Capital%20Management.md) |
| Bernstein | [website](https://www.bernsteinresearch.com/) | [查看档案](labs/Bernstein.md) |
| BIP-360 Working Group | [website](https://bip360.org/) | [查看档案](labs/BIP-360%20Working%20Group.md) |
| Bitcoin | [github](https://github.com/bitcoin) | [查看档案](labs/Bitcoin.md) |
| Blockstream | [github](https://github.com/BlockstreamResearch) | [查看档案](companies/Blockstream.md) |
| BNB Chain | [Official Website](https://www.bnbchain.org/) | [查看档案](labs/BNB%20Chain.md) |
| CBRE Japan | [Official Site](https://www.cbre.co.jp/) | [查看档案](companies/CBRE%20Japan.md) |
| Ethereum Foundation | [website](https://blog.ethereum.org/) | [查看档案](labs/Ethereum%20Foundation.md) |
| Fanatics | [Official Site](https://www.fanatics.com/) | [查看档案](companies/Fanatics.md) |
| G-Research | [Official Site](https://www.gresearch.com/) | [查看档案](companies/G-Research.md) |
| HSBC | [Official Site](https://www.hsbc.com/) | [查看档案](companies/HSBC.md) |
| iConnections | [website](https://www.iconnections.io/) | [查看档案](companies/iConnections.md) |
| iConnections | [youtube](https://www.youtube.com/@iconnections) | [查看档案](companies/iConnections.md) |
| Internal Revenue Service (IRS) | [web](https://www.irs.gov/) | [查看档案](companies/Internal%20Revenue%20Service%20%28IRS%29.md) |
| Localhost Research | [website](https://lclhost.org/) | [查看档案](labs/Localhost%20Research.md) |
| Morningstar | [web](https://www.morningstar.com/) | [查看档案](companies/Morningstar.md) |
| Nuvve Holding Corp. | [Official IR](https://investors.nuvve.com/) | [查看档案](companies/Nuvve%20Holding%20Corp..md) |
| Office of the Comptroller of the Currency (OCC) | [Official Website](https://www.occ.gov/) | [查看档案](labs/Office%20of%20the%20Comptroller%20of%20the%20Currency%20%28OCC%29.md) |
| PostQuantum | [website](https://postquantum.com/) | [查看档案](labs/PostQuantum.md) |
| PVA TePla AG | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=AG%2C+PVA) | [查看档案](people/PVA%20TePla%20AG.md) |
| Robinhood Markets, Inc. | [Official Site](https://investors.robinhood.com/) | [查看档案](companies/Robinhood%20Markets%2C%20Inc..md) |
| Saxo Bank | [website](https://www.home.saxo/) | [查看档案](companies/Saxo%20Bank.md) |
| Sources Podcast | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Podcast%2C+Sources) | [查看档案](people/Sources%20Podcast.md) |
| The Convexity Maven | [Web](https://www.convexitymaven.com/) | [查看档案](companies/The%20Convexity%20Maven.md) |
| The Diary Of A CEO | [Apple Podcasts](https://podcasts.apple.com/au/podcast/the-diary-of-a-ceo-with-steven-bartlett/id1291423644) | [查看档案](companies/The%20Diary%20Of%20A%20CEO.md) |
| Tier One Alpha | [Web](https://www.tier1alpha.com/) | [查看档案](companies/Tier%20One%20Alpha.md) |
| Tokyo Shoko Research | [Official Site](https://www.tsr-net.co.jp/) | [查看档案](companies/Tokyo%20Shoko%20Research.md) |
| U.S. House Committee on Financial Services | [Official Site](https://financialservices.house.gov/) | [查看档案](labs/U.S.%20House%20Committee%20on%20Financial%20Services.md) |
| Vulcan Materials Company | [Official Website / Investor Relations](https://www.vulcanmaterials.com/) | [查看档案](companies/Vulcan%20Materials%20Company.md) |
| 全国保証株式会社 | [Company Official Site](https://www.zenkoku.co.jp/) | [查看档案](companies/%E5%85%A8%E5%9B%BD%E4%BF%9D%E8%A8%BC%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE.md) |
| 宏观边际 MacroMargin | [website](https://ocmacro.com/) | [查看档案](companies/%E5%AE%8F%E8%A7%82%E8%BE%B9%E9%99%85%20MacroMargin.md) |
| 株式会社高知銀行 (8416.T) | [Company IR Website](https://www.kochi-bank.co.jp/) | [查看档案](companies/%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%E9%AB%98%E7%9F%A5%E9%8A%80%E8%A1%8C%20%288416.T%29.md) |
| 近畿産業信用組合 | [Official Website](https://www.kinsan.co.jp/) | [查看档案](companies/%E8%BF%91%E7%95%BF%E7%94%A3%E6%A5%AD%E4%BF%A1%E7%94%A8%E7%B5%84%E5%90%88.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @eriktorenberg (X) | [X](https://x.com/eriktorenberg) | [How Blue Owl Went From Lending Money to Build…](https://www.youtube.com/watch?v=TBuAG_EuwH4) | 1 | 1 | 0 | — | [查看档案](people/%40eriktorenberg%20%28X%29.md) |
| Aaron S. Ahola | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Aaron%20S.%20Ahola.md) |
| Alex Heath | [podcast](https://sources.news/) | [Kalshi investor responds to sports betting cr…](https://www.youtube.com/shorts/v990kdjcW3M) | 1 | 1 | 0 | — | [查看档案](people/Alex%20Heath.md) |
| Baiju Bhatt | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Baiju%20Bhatt.md) |
| Brad Gerstner | [x](https://x.com/altcap) | [Brad Gerstner: Why Anthropic's IPO Is 10x Ove…](https://bidclub.ai/e/brad-gerstner-why-anthropic-s-ipo-is-10x-oversub) | 1 | 1 | 3 | Brad Gerstner (@altcap) | [查看档案](people/Brad%20Gerstner.md) |
| contrarianunicus | [Substack](https://contrarianunicus.substack.com/) | [How Redemptions Hollow Out a Private Credit F…](https://www.youtube.com/watch?v=_ixhgW6rHiA) | 1 | 1 | 0 | The Unicus Investor Substack，专注法务会计与私人信贷贷款簿拆解 | [查看档案](people/contrarianunicus.md) |
| David Senra | [web\_search\_only](https://www.davidsenra.com/)、[YouTube](https://www.youtube.com/@davidsenra)、[X](https://x.com/davidsenra) | [What It Means to Be a “Real” Entrepreneur \| M…](https://www.davidsenra.com/episode/michael-rubin) +2 | 3 | 3 | 5 | 发布 Why Great Founders Obsess Over Every Dollar 短视频的账号入口 主持人兼作者 | [查看档案](people/David%20Senra.md) |
| Gautam Chhugani | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/Gautam%20Chhugani.md) |
| Hendrik Bessembinder | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Hendrik%20Bessembinder.md) |
| Howard Marks | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Howard%20Marks.md) |
| Jacob Hirshman | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Jacob%20Hirshman.md) |
| Leopold Aschenbrenner | — | 待补 | 1 | 0 | 7 | — | [查看档案](people/Leopold%20Aschenbrenner.md) |
| Michael Saylor | [X](https://x.com/saylor) | [Michael Saylor (@saylor) X Post on Bitcoin Qu…](https://x.com/saylor/status/2128846447642812588) +1 | 1 | 2 | 2 | — | [查看档案](people/Michael%20Saylor.md) |
| Micky Malka | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Micky%20Malka.md) |
| Noah (@antibearthesis) | [x](https://x.com/antibearthesis) | [How to master the game of money](https://x.com/antibearthesis/status/2130369758831034744) | 1 | 1 | 2 | 个人股票研究与投资作者 Noah (@antibearthesis) | [查看档案](people/Noah%20%28%40antibearthesis%29.md) |
| Palmer Luckey | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Palmer%20Luckey.md) |
| PVA TePla AG | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=AG%2C+PVA) | [PVA TePla AG: PVA TePla expects EBITDA for 20…](https://www.eqs-news.com/news/ad-hoc/pva-tepla-ag-pva-tepla-expects-ebitda-for-2026-to-fall-short-of-guidance-order-intake-significantly-above-market-expectations/22552629-f50b-4ede-97ca-6ed64941819c_en) | 1 | 1 | 0 | — | [查看档案](people/PVA%20TePla%20AG.md) |
| Sandeep S. Aujla | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Sandeep%20S.%20Aujla.md) |
| Sources Podcast | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Podcast%2C+Sources) | [Kalshi investor responds to sports betting cr…](https://www.youtube.com/shorts/v990kdjcW3M) | 1 | 1 | 0 | — | [查看档案](people/Sources%20Podcast.md) |
| Stanley Druckenmiller | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Stanley%20Druckenmiller.md) |
| Vlad Tenev | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Vlad%20Tenev.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @dhaber (X) | [X](https://x.com/dhaber) | [How Blue Owl Went From Lending Money to Build…](https://www.youtube.com/watch?v=TBuAG_EuwH4) | 1 | 1 | 0 | — | [查看档案](companies/%40dhaber%20%28X%29.md) |
| @MarcLipschultz (X) | [X](https://x.com/MarcLipschultz) | [How Blue Owl Went From Lending Money to Build…](https://www.youtube.com/watch?v=TBuAG_EuwH4) | 1 | 1 | 0 | — | [查看档案](companies/%40MarcLipschultz%20%28X%29.md) |
| Acquiom Agency Services LLC | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Acquiom%20Agency%20Services%20LLC.md) |
| Akamai | [Official Website](https://www.akamai.com/) | [Akamai Form 8-K Exhibit 99.1 Press Release (C…](https://www.sec.gov/Archives/edgar/data/1086222/000119312526458699/d58145dex991.htm) +2 | 1 | 3 | 2 | — | [查看档案](companies/Akamai.md) |
| Amazon Press Center | [web](https://press.aboutamazon.com/) | [Amazon.com, Inc. Form 8-K Exhibit 99.2: Prici…](https://www.sec.gov/Archives/edgar/data/1018724/000110465926134848/tm2631152d1_ex99-2.htm) | 1 | 1 | 2 | — | [查看档案](companies/Amazon%20Press%20Center.md) |
| Amazon.com, Inc. | [website](https://ir.aboutamazon.com/) | [Amazon.com, Inc. Form 8-K: Completion of \$13.…](https://www.sec.gov/Archives/edgar/data/1018724/000110465926134848/tm2631152d1_8k.htm) +1 | 1 | 2 | 2 | Amazon.com, Inc. 官方定价公告 | [查看档案](companies/Amazon.com%2C%20Inc..md) |
| Anthropic | [网站](https://www.anthropic.com/) | [Anthropic, PBC · SEC Form S-1/A Amendment No.…](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074338/anthropicpbc-sx1ax3.htm) +1 | 3 | 2 | 9 | 与库内既有 Anthropic 主体一致 | [查看档案](companies/Anthropic.md) |
| Ares Capital Corporation | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Ares%20Capital%20Corporation.md) |
| AV Securities, Inc. | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/AV%20Securities%2C%20Inc..md) |
| Bell Rock Capital Management | [Official Register](https://register.fca.org.uk/s/firm?id=001b000000NMkTPAA1) | [Who really controls the Williams F1 team? A b…](https://www.theguardian.com/sport/2026/may/28/who-really-owns-the-williams-f1-team-legal-battle-special-report) +1 | 1 | 2 | 2 | — | [查看档案](companies/Bell%20Rock%20Capital%20Management.md) |
| Bending Spoons | [web](https://investors.bendingspoons.com/) | [Bending Spoons S.p.A. Form 6-K (Private Place…](https://www.sec.gov/Archives/edgar/data/2004711/000200471126000030/bsp-20261207x6k.htm) | 1 | 1 | 2 | — | [查看档案](companies/Bending%20Spoons.md) |
| Blockstream | [github](https://github.com/BlockstreamResearch) | [Hash-based Signature Schemes for Bitcoin (SHR…](https://eprint.iacr.org/2025/2203) | 1 | 1 | 4 | SHRINCS 论文与 shrincs-cpp 实现所属机构 | [查看档案](companies/Blockstream.md) |
| BofA Securities | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/BofA%20Securities.md) |
| Caterpillar | [website](https://www.caterpillar.com/) | [Caterpillar Financial Services Corporation Fo…](https://www.sec.gov/Archives/edgar/data/764764/000110465926126947/tm2629723d1_8k.htm) +2 | 2 | 3 | 3 | — | [查看档案](companies/Caterpillar.md) |
| Caterpillar Financial Services Corporation | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Caterpillar%20Financial%20Services%20Corporation.md) |
| CBRE Japan | [Official Site](https://www.cbre.co.jp/) | [ジャパンリテールマーケットビュー 2026年第3四半期](https://www.cbre.co.jp/insights/figures/%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3%E3%83%AA%E3%83%86%E3%83%BC%E3%83%AB%E3%83%9E%E3%83%BC%E3%82%B1%E3%83%83%E3%83%88%E3%83%93%E3%83%A5%E3%83%BC-2026%E5%B9%B4%E7%AC%AC3%E5%9B%9B%E5%8D%8A%E6%9C%9F) | 1 | 1 | 0 | — | [查看档案](companies/CBRE%20Japan.md) |
| Citadel Securities | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Citadel%20Securities.md) |
| Coinbase | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Coinbase.md) |
| Computershare Trust Company, National Association | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Computershare%20Trust%20Company%2C%20National%20Association.md) |
| CyrusOne | [Official Site](https://www.cyrusone.com/) | [\$500M Data Center Debt Auction Fizzles, Leavi…](https://www.bisnow.com/news/national/data-center/-500m-data-center-debt-auction-fizzles-leaving-dutch-bank-to-shop-for-buyers) | 1 | 1 | 2 | CyrusOne | [查看档案](companies/CyrusOne.md) |
| Erebor | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Erebor.md) |
| Fanatics | [Official Site](https://www.fanatics.com/) | [What It Means to Be a “Real” Entrepreneur \| M…](https://www.davidsenra.com/episode/michael-rubin) | 1 | 1 | 1 | Fanatics Commerce、Collectibles 与 Betting 主入口 | [查看档案](companies/Fanatics.md) |
| Founders Podcast | [Official Site](https://www.founderspodcast.com/) | [What It Means to Be a “Real” Entrepreneur \| M…](https://www.davidsenra.com/episode/michael-rubin) +2 | 3 | 3 | 5 | David Senra 主持的传记阅读播客 | [查看档案](companies/Founders%20Podcast.md) |
| FTC Solar, Inc. | [Official Website](https://www.ftcsolar.com/) | [FTC Solar, Inc. Exhibit 10.1: Fourth Amendmen…](https://www.sec.gov/Archives/edgar/data/1828161/000119312526494555/ftci-ex10_1.htm) +3 | 1 | 4 | 1 | 上市公司官网 | [查看档案](companies/FTC%20Solar%2C%20Inc..md) |
| G-Research | [Official Site](https://www.gresearch.com/) | [Who really controls the Williams F1 team? A b…](https://www.theguardian.com/sport/2026/may/28/who-really-owns-the-williams-f1-team-legal-battle-special-report) +1 | 1 | 2 | 2 | — | [查看档案](companies/G-Research.md) |
| GameStop | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/GameStop.md) |
| HSBC | [Official Site](https://www.hsbc.com/) | [\$500M Data Center Debt Auction Fizzles, Leavi…](https://www.bisnow.com/news/national/data-center/-500m-data-center-debt-auction-fizzles-leaving-dutch-bank-to-shop-for-buyers) | 1 | 1 | 2 | HSBC Holdings plc | [查看档案](companies/HSBC.md) |
| Hyperliquid | [Official Site](https://hyperliquid.xyz/) | [Stanley Druckenmiller (@standuquesne) & ICE S…](https://hyperliquid.xyz/) | 1 | 1 | 2 | Hyperliquid Layer-1 protocol official site | [查看档案](companies/Hyperliquid.md) |
| iConnections | [website](https://www.iconnections.io/)、[youtube](https://www.youtube.com/@iconnections) | [Stan Druckenmiller: Why He's "Not Playing" Ri…](https://www.youtube.com/watch?v=6r3D-CMJkuI) +1 | 2 | 2 | 6 | LP-GP 资本对接平台与 TomorrowX Summit 主办方 TomorrowX Summit 官方频道 | [查看档案](companies/iConnections.md) |
| Intercontinental Exchange (ICE) | [Official Site](https://www.ice.com/) | [Stanley Druckenmiller (@standuquesne) & ICE S…](https://hyperliquid.xyz/) | 1 | 1 | 2 | Intercontinental Exchange official site | [查看档案](companies/Intercontinental%20Exchange%20%28ICE%29.md) |
| Internal Revenue Service (IRS) | [web](https://www.irs.gov/) | [IRS Topic No. 505: Interest Expense](https://www.irs.gov/taxtopics/tc505) +1 | 1 | 2 | 2 | IRS 官方税收与退休账户规则入口 | [查看档案](companies/Internal%20Revenue%20Service%20%28IRS%29.md) |
| Morningstar | [web](https://www.morningstar.com/) | [After nearly going bust in the summer, this A…](https://www.morningstar.com/news/marketwatch/2026113018/after-nearly-going-bust-in-the-summer-this-ai-hedge-fund-is-backing-anthropic-and-betting-on-these-stocks-for-a-2027-boom) | 2 | 1 | 9 | — | [查看档案](companies/Morningstar.md) |
| Nuvve Holding Corp. | [Official IR](https://investors.nuvve.com/) | [Nuvve Holding Corp. Form 8-K Exhibit 10.1: Pu…](https://www.sec.gov/Archives/edgar/data/1836875/000183687526000100/exhibit101-purchaseandsale.htm) +1 | 1 | 2 | 1 | SEC EDGAR 为采集渠道，不登记为公司实体 | [查看档案](companies/Nuvve%20Holding%20Corp..md) |
| Personalis | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Personalis.md) |
| Robinhood Markets, Inc. | [Official Site](https://investors.robinhood.com/) | [Robinhood Markets, Inc. Form 10-Q (Q3 2026, P…](https://www.sec.gov/Archives/edgar/data/1783879/000178387926000167/hood-20260930.htm) +5 | 1 | 6 | 3 | Robinhood 官方 IR 入口 | [查看档案](companies/Robinhood%20Markets%2C%20Inc..md) |
| Saxo Bank | [website](https://www.home.saxo/) | [Capitulation touched, not confirmed - Options…](https://www.home.saxo/en-sg/content/articles/options/capitulation-touched-not-confirmed---options-brief---23-november-2026-23112026) | 1 | 1 | 3 | 盛宝银行（Saxo Bank）官方网站 | [查看档案](companies/Saxo%20Bank.md) |
| Solaris Energy Infrastructure | [Official Website](https://www.solaris-energy.com/) | [Solaris Energy Infrastructure, Inc. Form 10-Q…](https://www.sec.gov/Archives/edgar/data/1697500/000162828026071604/sei-20260930.htm) | 1 | 1 | 1 | — | [查看档案](companies/Solaris%20Energy%20Infrastructure.md) |
| Strategy | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Strategy.md) |
| Tempus AI | [website](https://investors.tempus.com/) | [Tempus AI, Inc. Form 8-K: Entry into Senior S…](https://www.sec.gov/Archives/edgar/data/1717115/000119312526478564/d51820d8k.htm) | 1 | 1 | 1 | SEC EDGAR 为法定披露管道不生成主体，归属 Tempus AI | [查看档案](companies/Tempus%20AI.md) |
| The Convexity Maven | [Web](https://www.convexitymaven.com/) | [Stocks Won’t Fall Until Unemployment Hits 5% …](https://www.youtube.com/watch?v=yYDYEuHj1FI) | 1 | 1 | 0 | 发布年度 Stocking Stuffers 与利率/波动率评论 | [查看档案](companies/The%20Convexity%20Maven.md) |
| The Diary Of A CEO | [Apple Podcasts](https://podcasts.apple.com/au/podcast/the-diary-of-a-ceo-with-steven-bartlett/id1291423644) | [Financial Crash Expert: Biggest Money Mistake…](https://podcasts.apple.com/au/podcast/financial-crash-expert-biggest-money-mistake-youll/id1291423644?i=1000803534789) | 1 | 1 | 1 | 官方音频播客主页 | [查看档案](companies/The%20Diary%20Of%20A%20CEO.md) |
| Tier One Alpha | [Web](https://www.tier1alpha.com/) | [Stocks Won’t Fall Until Unemployment Hits 5% …](https://www.youtube.com/watch?v=yYDYEuHj1FI) | 1 | 1 | 0 | Mike Green 所在机构，筹备被动资金流主题 ETF | [查看档案](companies/Tier%20One%20Alpha.md) |
| Tokyo Shoko Research | [Official Site](https://www.tsr-net.co.jp/) | [年度上半期の「人手不足」倒産 過去最多の240件 深刻な“賃上げ疲れ”、『賃上げ倒産』が1…](https://www.tsr-net.co.jp/data/detail/1203295_1527.html) | 1 | 1 | 2 | 日本主要企业信用调查与倒产统计一手机构（TSR） | [查看档案](companies/Tokyo%20Shoko%20Research.md) |
| Trade\[XYZ\] | [Official Site](https://trade.xyz/) | [Stanley Druckenmiller (@standuquesne) & ICE S…](https://hyperliquid.xyz/) | 1 | 1 | 2 | Trade\[XYZ\] perpetuals platform | [查看档案](companies/Trade%5BXYZ%5D.md) |
| Vulcan Materials Company | [Official Website / Investor Relations](https://www.vulcanmaterials.com/) | [Vulcan Materials Company FY2025 Form 10-K (Pe…](https://www.sec.gov/Archives/edgar/data/1396009/000162828026009546/vmc-20251231.htm) +1 | 1 | 2 | 2 | 美国最大建筑骨料生产商 (NYSE: VMC) | [查看档案](companies/Vulcan%20Materials%20Company.md) |
| Xometry | [Official Website](https://www.xometry.com/)、[Investor Relations](https://investors.xometry.com/) | [Xometry, Inc. Form 10-Q for Q3 2026 (Period E…](https://www.sec.gov/Archives/edgar/data/1657573/000119312526445554/xmtr-20260930.htm) +1 | 2 | 2 | 4 | 发行人官方公告与 SEC 备案入口 | [查看档案](companies/Xometry.md) |
| Yahoo | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Yahoo.md) |
| 全国保証株式会社 | [Company Official Site](https://www.zenkoku.co.jp/) | [全国保証株式会社 2027年3月期 第2四半期（中間期）決算短信〔日本基準〕（連結）](https://www.zenkoku.co.jp/ir/library/tanshin.html) +1 | 1 | 2 | 2 | 日本独立系住房贷款信用担保龙头，截至 2026-09 担保债务余额约 21.5 万亿–21.6 万亿日元 | [查看档案](companies/%E5%85%A8%E5%9B%BD%E4%BF%9D%E8%A8%BC%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE.md) |
| 宏观边际 MacroMargin | [website](https://ocmacro.com/) | [美联储鹰鸽指数公开 JSON 数据接口 (macromargin.fed-hawk-dov…](https://ocmacro.com/data/fed-hawk-dove.json) +2 | 1 | 3 | 3 | 与 JSON 接口同步更新的公开表格导出源 | [查看档案](companies/%E5%AE%8F%E8%A7%82%E8%BE%B9%E9%99%85%20MacroMargin.md) |
| 株式会社高知銀行 (8416.T) | [Company IR Website](https://www.kochi-bank.co.jp/) | [高知銀行 2027年3月期 第2四半期（中間期）決算短信〔日本基準〕（連結）及決算概要（I…](https://www.kochi-bank.co.jp/ir/kessan.html) | 1 | 1 | 2 | 日本高知县地方银行（第二地方银行协会成员），证券代码 8416。 | [查看档案](companies/%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%E9%AB%98%E7%9F%A5%E9%8A%80%E8%A1%8C%20%288416.T%29.md) |
| 美联储公开市场委员会 (FOMC) | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/%E7%BE%8E%E8%81%94%E5%82%A8%E5%85%AC%E5%BC%80%E5%B8%82%E5%9C%BA%E5%A7%94%E5%91%98%E4%BC%9A%20%28FOMC%29.md) |
| 近畿産業信用組合 | [Official Website](https://www.kinsan.co.jp/) | [近畿産業信用組合 2026年9月期（令和8年度中間期）仮決算速報・《きんさん新聞》第418…](https://www.kinsan.co.jp/) +1 | 2 | 2 | 4 | 官网主入口 | [查看档案](companies/%E8%BF%91%E7%95%BF%E7%94%A3%E6%A5%AD%E4%BF%A1%E7%94%A8%E7%B5%84%E5%90%88.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z | [Podcast](https://feeds.simplecast.com/JGE3yC0V) | [How Blue Owl Went From Lending Money to Build…](https://www.youtube.com/watch?v=TBuAG_EuwH4) | 1 | 1 | 0 | — | [查看档案](funds/a16z.md) |
| Altimeter Capital | [website](https://www.altimeter.com/) | [Brad Gerstner: Why Anthropic's IPO Is 10x Ove…](https://bidclub.ai/e/brad-gerstner-why-anthropic-s-ipo-is-10x-oversub) | 1 | 1 | 3 | Altimeter Capital 官方网站 | [查看档案](funds/Altimeter%20Capital.md) |
| Berkshire Hathaway | [web](https://www.berkshirehathaway.com/) | [Berkshire Hathaway 2025 Annual Shareholder Le…](https://www.berkshirehathaway.com/letters/2025ltr.pdf) +4 | 1 | 5 | 2 | Berkshire Hathaway Inc. 官方网站 | [查看档案](funds/Berkshire%20Hathaway.md) |
| Blue Owl Capital | [Official Site](https://www.blueowl.com/) | [\$500M Data Center Debt Auction Fizzles, Leavi…](https://www.bisnow.com/news/national/data-center/-500m-data-center-debt-auction-fizzles-leaving-dutch-bank-to-shop-for-buyers) | 1 | 1 | 2 | Blue Owl Capital (NYSE: OWL) | [查看档案](funds/Blue%20Owl%20Capital.md) |
| Dorilton Capital | [Official Site](https://www.doriltoncapital.com/) | [Who really controls the Williams F1 team? A b…](https://www.theguardian.com/sport/2026/may/28/who-really-owns-the-williams-f1-team-legal-battle-special-report) | 1 | 1 | 2 | — | [查看档案](funds/Dorilton%20Capital.md) |
| Duquesne Family Office | [X](https://x.com/standuquesne) | [Duquesne Family Office LLC — SEC Form 13F-HR …](https://www.sec.gov/edgar/browse/?CIK=0001536411) +5 | 5 | 6 | 11 | 与 SEC CIK 0001536411 申报主体关联 | [查看档案](funds/Duquesne%20Family%20Office.md) |
| ING Groep N.V. | [Official Site](https://www.ing.com/) | [\$500M Data Center Debt Auction Fizzles, Leavi…](https://www.bisnow.com/news/national/data-center/-500m-data-center-debt-auction-fizzles-leaving-dutch-bank-to-shop-for-buyers) | 1 | 1 | 2 | ING Groep N.V. (NYSE: ING) | [查看档案](funds/ING%20Groep%20N.V..md) |
| J.P. Morgan Asset Management | [web](https://am.jpmorgan.com/) | [Guide to Retirement (U.S.)](https://am.jpmorgan.com/content/dam/jpm-am-aem/global/en/insights/retirement-insights/guide-to-retirement-us.pdf) | 1 | 1 | 2 | J.P. Morgan 资产管理官网 | [查看档案](funds/J.P.%20Morgan%20Asset%20Management.md) |
| Oaktree Capital | [web](https://www.oaktreecapital.com/) | [Risk Revisited](https://www.oaktreecapital.com/docs/default-source/memos/2014-09-03-risk-revisited.pdf) +1 | 1 | 2 | 2 | Oaktree Capital Management 官网 | [查看档案](funds/Oaktree%20Capital.md) |
| Situational Awareness LP | [web](https://situational-awareness.ai/) | [Situational Awareness LP · Letter 5 (Q3 2026,…](https://situational-awareness.ai/) | 1 | 1 | 7 | — | [查看档案](funds/Situational%20Awareness%20LP.md) |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Bernstein | [website](https://www.bernsteinresearch.com/) | [Bitcoin & post-quantum cryptography: Our thou…](https://www.bernsteinresearch.com/report/bitcoin-post-quantum-cryptography-2026-12-03) | 1 | 1 | 4 | Global Digital Assets 研报发布机构主体 | [查看档案](labs/Bernstein.md) |
| BIP-360 Working Group | [website](https://bip360.org/) | [BIP-360 (Pay-to-Merkle-Root) Official Project…](https://bip360.org/) | 1 | 1 | 4 | Hunter Beast 等作者维护的 P2MR 专项文档站 | [查看档案](labs/BIP-360%20Working%20Group.md) |
| Bisnow | [Official Site](https://www.bisnow.com/) | [\$500M Data Center Debt Auction Fizzles, Leavi…](https://www.bisnow.com/news/national/data-center/-500m-data-center-debt-auction-fizzles-leaving-dutch-bank-to-shop-for-buyers) +2 | 1 | 3 | 2 | Bisnow National Data Center Capital Markets | [查看档案](labs/Bisnow.md) |
| Bitcoin | [github](https://github.com/bitcoin) | [BIP-360: Pay-to-Merkle-Root (P2MR) Specificat…](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) | 1 | 1 | 4 | BIP-360 规范托管官方组织账号 | [查看档案](labs/Bitcoin.md) |
| BNB Chain | [Official Website](https://www.bnbchain.org/) | [BNB Chain's Next Steps in Post-Quantum Securi…](https://www.bnbchain.org/en/blog/bnb-chains-next-steps-in-post-quantum-security) | 1 | 1 | 2 | — | [查看档案](labs/BNB%20Chain.md) |
| Colossus (Invest Like the Best) | [Podcast Site](https://colossus.com/) | [Business Breakdowns Episode 151: Vulcan Mater…](https://colossus.com/episode/mcmahon-vulcan-materials-rock-on/) | 1 | 1 | 2 | Colossus 音频研究矩阵 | [查看档案](labs/Colossus%20%28Invest%20Like%20the%20Best%29.md) |
| Ethereum Foundation | [website](https://blog.ethereum.org/) | [PQAI #0: Preparing Ethereum for a post-quantu…](https://blog.ethereum.org/2026/11/23/pqai-0) | 1 | 1 | 4 | PQAI #0 路线文章官方发布站点 | [查看档案](labs/Ethereum%20Foundation.md) |
| Financial Times | [Official Site](https://www.ft.com/) | [The Reclusive Quant Billionaire Coming into t…](https://www.ft.com/content/bc6bba42-0b33-4825-a2c5-cff9b8f5c591) | 1 | 1 | 2 | — | [查看档案](labs/Financial%20Times.md) |
| Founders Podcast | [YouTube](https://www.youtube.com/@FoundersPodcast) | [What It Means to Be a “Real” Entrepreneur \| M…](https://www.davidsenra.com/episode/michael-rubin) | 1 | 1 | 1 | 同源播客主品牌账号 | [查看档案](labs/Founders%20Podcast.md) |
| Localhost Research | [website](https://lclhost.org/) | [NAEST: Nested FAEST for Post-Quantum Bitcoin …](https://lclhost.org/blog/naest/) | 1 | 1 | 4 | NAEST 提案发布机构 | [查看档案](labs/Localhost%20Research.md) |
| MarketWatch | [web](https://www.marketwatch.com/) | [After nearly going bust in the summer, this A…](https://www.morningstar.com/news/marketwatch/2026113018/after-nearly-going-bust-in-the-summer-this-ai-hedge-fund-is-backing-anthropic-and-betting-on-these-stocks-for-a-2027-boom) | 1 | 1 | 7 | — | [查看档案](labs/MarketWatch.md) |
| NIST | [website](https://www.nist.gov/) | [NIST Releases First 3 Finalized Post-Quantum …](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) | 1 | 1 | 4 | — | [查看档案](labs/NIST.md) |
| Office of the Comptroller of the Currency (OCC) | [Official Website](https://www.occ.gov/) | [OCC Conditional Approval #1348: Erebor Bank, …](https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2025/ca1348.pdf) | 1 | 1 | 1 | 签发 Conditional Approval #1348 的监管机构 | [查看档案](labs/Office%20of%20the%20Comptroller%20of%20the%20Currency%20%28OCC%29.md) |
| PostQuantum | [website](https://postquantum.com/) | [Bitcoin Security Consortium Launches \$15 Mill…](https://postquantum.com/security-pqc/bitcoin-security-consortium-quantum/) | 1 | 1 | 4 | 佐证 Bitcoin Security Consortium 九机构名单与治理运作方式 | [查看档案](labs/PostQuantum.md) |
| The Diary Of A CEO | [YouTube](https://www.youtube.com/@TheDiaryOfACEO) | [Financial Crash Expert: Biggest Money Mistake…](https://www.youtube.com/watch?v=GegpGb8a6Pw) +1 | 1 | 2 | 1 | The Diary Of A CEO 官方 YouTube 频道 | [查看档案](labs/The%20Diary%20Of%20A%20CEO.md) |
| The Guardian | [Official Site](https://www.theguardian.com/) | [Who really controls the Williams F1 team? A b…](https://www.theguardian.com/sport/2026/may/28/who-really-owns-the-williams-f1-team-legal-battle-special-report) | 1 | 1 | 2 | 2003-01-03 首发《The Luck Factor》出版日专访 | [查看档案](labs/The%20Guardian.md) |
| The Monetary Matters Network | [YouTube](https://www.youtube.com/@MonetaryMatters) | [Stocks Won’t Fall Until Unemployment Hits 5% …](https://www.youtube.com/watch?v=yYDYEuHj1FI) +1 | 2 | 2 | 0 | Monetary Matters 栏目所属 YouTube 频道 | [查看档案](labs/The%20Monetary%20Matters%20Network.md) |
| U.S. House Committee on Financial Services | [Official Site](https://financialservices.house.gov/) | [Game Stopped: How the Meme Stock Market Event…](https://democrats-financialservices.house.gov/uploadedfiles/6.22_hfsc_gs.report_hmsmeetbp.irm.nlrf.pdf) | 1 | 1 | 3 | 美国众议院金融服务委员会官网 | [查看档案](labs/U.S.%20House%20Committee%20on%20Financial%20Services.md) |
| 公益社団法人 中部圏不動産流通機構（中部レインズ） | [Official Site](https://www.chubu-reins.or.jp/) | [中部圏市場動向－＜静岡県＞（統計資料 2026年12月14日更新）](https://www.chubu-reins.or.jp/pref_report?key=shizuoka) | 1 | 1 | 0 | — | [查看档案](labs/%E5%85%AC%E7%9B%8A%E7%A4%BE%E5%9B%A3%E6%B3%95%E4%BA%BA%20%E4%B8%AD%E9%83%A8%E5%9C%8F%E4%B8%8D%E5%8B%95%E7%94%A3%E6%B5%81%E9%80%9A%E6%A9%9F%E6%A7%8B%EF%BC%88%E4%B8%AD%E9%83%A8%E3%83%AC%E3%82%A4%E3%83%B3%E3%82%BA%EF%BC%89.md) |
| 出入国在留管理庁 (Immigration Services Agency of Japan) | [Official Site](https://www.moj.go.jp/) | [永住許可に関するガイドライン（令和８年１０月１日改定）｜出入国在留管理庁](https://www.moj.go.jp/isa/applications/guide/nyukokukanri07_00037.html) | 1 | 1 | 0 | — | [查看档案](labs/%E5%87%BA%E5%85%A5%E5%9B%BD%E5%9C%A8%E7%95%99%E7%AE%A1%E7%90%86%E5%BA%81%20%28Immigration%20Services%20Agency%20of%20Japan%29.md) |
| 厚生労働省 (MHLW) | [Official Site](https://www.mhlw.go.jp/) | [全ての都道府県で地域別最低賃金の改定額が答申されました（令和8年度地域別最低賃金）](https://www.mhlw.go.jp/stf/newpage_75950.html) | 1 | 1 | 2 | 日本厚生劳动省官方发布主站 | [查看档案](labs/%E5%8E%9A%E7%94%9F%E5%8A%B4%E5%83%8D%E7%9C%81%20%28MHLW%29.md) |
| 日本銀行 (Bank of Japan) | [official\_website](https://www.boj.or.jp/) | [Financial System Report (October 2026) — Offi…](https://www.boj.or.jp/en/research/brp/fsr/fsr261023.htm) +7 | 5 | 8 | 4 | — | [查看档案](labs/%E6%97%A5%E6%9C%AC%E9%8A%80%E8%A1%8C%20%28Bank%20of%20Japan%29.md) |


待补账号入口：NBER (National Bureau of Economic Research)、SEC EDGAR (Duquesne Family Office LLC)、Xometry, Inc.。

arXiv作者索引仅用于按署名检索论文，不能证明同名作者的账号身份。
