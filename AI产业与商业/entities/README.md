# AI产业与商业 · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 67 | 53 | 49 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 88 | 127 | 103 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 8 | 22 | 17 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 35 | 42 | 32 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| @arampell (X) | [X](https://x.com/arampell) | [查看档案](companies/%40arampell%20%28X%29.md) |
| a16z (@a16z) | [Simplecast](https://a16z.simplecast.com/) | [查看档案](companies/a16z%20%28%40a16z%29.md) |
| a16z (@a16z) | [X](https://x.com/a16z) | [查看档案](companies/a16z%20%28%40a16z%29.md) |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [查看档案](labs/a16z%20YouTube.md) |
| Airship AI | [Official Site](https://airship.ai/) | [查看档案](companies/Airship%20AI.md) |
| Airship AI | [Official IR](https://ir.airship.ai/) | [查看档案](companies/Airship%20AI.md) |
| Alex Heath | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Heath%2C+Alex) | [查看档案](people/Alex%20Heath.md) |
| Alphabet | [official\_site](https://abc.xyz/) | [查看档案](companies/Alphabet.md) |
| Anthropic | [github](https://github.com/anthropics) | [查看档案](companies/Anthropic.md) |
| Anthropic | [X](https://x.com/AnthropicAI) | [查看档案](companies/Anthropic.md) |
| AppXite | [Official Site](https://www.appxite.com/) | [查看档案](companies/AppXite.md) |
| Aries Global | [Official Site](https://www.aries.global/) | [查看档案](companies/Aries%20Global.md) |
| Atea | [Official Site](https://www.atea.com/) | [查看档案](companies/Atea.md) |
| Audrow Nash Podcast | [web](https://audrownashpodcast.com/) | [查看档案](companies/Audrow%20Nash%20Podcast.md) |
| BESIII Collaboration | [arXiv](https://arxiv.org/search/hep-ex?searchtype=author&query=BESIII+Collaboration) | [查看档案](people/BESIII%20Collaboration.md) |
| Bessemer Venture Partners | [VC Official Site](https://www.bvp.com/) | [查看档案](companies/Bessemer%20Venture%20Partners.md) |
| Bureau of Industry and Security | [美国政府官网](https://www.bis.gov/) | [查看档案](companies/Bureau%20of%20Industry%20and%20Security.md) |
| CISA | [website](https://www.cisa.gov/) | [查看档案](labs/CISA.md) |
| Cong-Feng Qiao | [arXiv](https://arxiv.org/search/?searchtype=author&query=Qiao%2C+Cong-Feng) | [查看档案](people/Cong-Feng%20Qiao.md) |
| Einsia AI | [官网](https://einsia.ai/) | [查看档案](companies/Einsia%20AI.md) |
| Founders Podcast | [rss](https://feeds.megaphone.fm/DSLLC6297708582) | [查看档案](companies/Founders%20Podcast.md) |
| Founders Podcast | [Spotify](https://open.spotify.com/show/7txiovdzPARhjm18NwMUYj) | [查看档案](companies/Founders%20Podcast.md) |
| Founders Podcast | [Apple Podcasts](https://podcasts.apple.com/us/podcast/founders/id1141877104) | [查看档案](companies/Founders%20Podcast.md) |
| Founders Podcast YouTube | [YouTube](https://www.youtube.com/@founderspodcast1) | [查看档案](companies/Founders%20Podcast%20YouTube.md) |
| FourWeekMBA | [website](https://fourweekmba.com/) | [查看档案](companies/FourWeekMBA.md) |
| GF Securities Co., Ltd. | [web](https://www.gf.com.cn/) | [查看档案](companies/GF%20Securities%20Co.%2C%20Ltd..md) |
| Google | [Official Site](https://blog.google/) | [查看档案](companies/Google.md) |
| Instinct | [Official Website](https://instinct.com/) | [查看档案](companies/Instinct.md) |
| Internet History Podcast (Brian McCullough) | [web](https://www.internethistorypodcast.com/) | [查看档案](companies/Internet%20History%20Podcast%20%28Brian%20McCullough%29.md) |
| Invest Like The Best | [YouTube](https://www.youtube.com/@ILTB_Podcast) | [查看档案](companies/Invest%20Like%20The%20Best.md) |
| IS Decisions | [Official Site](https://www.isdecisions.com/) | [查看档案](companies/IS%20Decisions.md) |
| Kenon Holdings | [Official Website](https://www.kenon-holdings.com/) | [查看档案](companies/Kenon%20Holdings.md) |
| KULR Technology Group | [Official Website](https://kulr.ai/) | [查看档案](companies/KULR%20Technology%20Group.md) |
| MarketBeat / TradingView | [Official Site](https://www.tradingview.com/) | [查看档案](companies/MarketBeat%20_%20TradingView.md) |
| Microsoft | [Official Docs](https://learn.microsoft.com/) | [查看档案](companies/Microsoft.md) |
| mp.weixin.qq.com | [wechat](https://mp.weixin.qq.com/) | [查看档案](companies/mp.weixin.qq.com.md) |
| Nature | [Academic Journal](https://www.nature.com/) | [查看档案](companies/Nature.md) |
| Noah Shinn | [GitHub](https://github.com/noahshinn) | [查看档案](people/Noah%20Shinn.md) |
| Noah Shinn | [Official Website](https://noahshinn.com/) | [查看档案](people/Noah%20Shinn.md) |
| Noah Shinn | [X](https://x.com/noahrshinn) | [查看档案](people/Noah%20Shinn.md) |
| Nothing | [Official Site](https://nothing.tech/) | [查看档案](companies/Nothing.md) |
| Olivia Moore | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Moore%2C+Olivia) | [查看档案](people/Olivia%20Moore.md) |
| OpenRouter | [website](https://openrouter.ai/) | [查看档案](companies/OpenRouter.md) |
| Palo Alto Networks | [Investor Relations](https://investors.paloaltonetworks.com/) | [查看档案](companies/Palo%20Alto%20Networks.md) |
| Palo Alto Networks | [Official Site](https://www.paloaltonetworks.com/) | [查看档案](companies/Palo%20Alto%20Networks.md) |
| Pangram Labs | [Official Website](https://www.pangram.com/) | [查看档案](companies/Pangram%20Labs.md) |
| Robinhood | [website](https://robinhood.com/) | [查看档案](companies/Robinhood.md) |
| Sabrina Halper | [website](https://www.sabrinahalper.com/) | [查看档案](people/Sabrina%20Halper.md) |
| Sabrina Halper | [youtube](https://www.youtube.com/@SabrinaHalper) | [查看档案](people/Sabrina%20Halper.md) |
| Sacra | [Web](https://sacra.com/) | [查看档案](companies/Sacra.md) |
| Sam Altman | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Altman%2C+Sam) | [查看档案](people/Sam%20Altman.md) |
| Shopify | [Official Website](https://www.shopify.com/) | [查看档案](companies/Shopify.md) |
| Sources Podcast | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Podcast%2C+Sources) | [查看档案](people/Sources%20Podcast.md) |
| Stripe | [Official Website](https://stripe.com/) | [查看档案](companies/Stripe.md) |
| The Midas Project | [Official Website](https://www.themidasproject.com/) | [查看档案](labs/The%20Midas%20Project.md) |
| The MisAnthropic Statement | [website](https://misanthropicstatement.com/) | [查看档案](labs/The%20MisAnthropic%20Statement.md) |
| Will DePue | [website](https://willdepue.net/) | [查看档案](people/Will%20DePue.md) |
| Will DePue | [x](https://x.com/willdepue) | [查看档案](people/Will%20DePue.md) |
| Work 365 | [Official Site](https://www.work365apps.com/) | [查看档案](companies/Work%20365.md) |
| Xometry | [website](https://www.globenewswire.com/news-release/2026/11/03/3190820/0/en/Xometry-Reports-Record-Third-Quarter-2026-Results.html) | [查看档案](companies/Xometry.md) |
| XVC 官方网站 | [website](https://www.xvc.com/) | [查看档案](companies/XVC%20%E5%AE%98%E6%96%B9%E7%BD%91%E7%AB%99.md) |
| XVC 知乎专栏 | [zhihu](https://zhuanlan.zhihu.com/xvcfund) | [查看档案](companies/XVC%20%E7%9F%A5%E4%B9%8E%E4%B8%93%E6%A0%8F.md) |
| 具身阿尔法 | [wechat](https://mp.weixin.qq.com/) | [查看档案](companies/%E5%85%B7%E8%BA%AB%E9%98%BF%E5%B0%94%E6%B3%95.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @brianmcc (X) | [X](https://x.com/brianmcc) | [Replay: How the Internet Happened \| Chris Dix…](https://a16z.simplecast.com/episodes/replay-how-the-internet-happened-chris-dixon-brian-mccullough-2018-k0AHBjvt) | 1 | 1 | 1 | Brian McCullough（《How the Internet Happened》作者） | [查看档案](people/%40brianmcc%20%28X%29.md) |
| @cdixon (X) | [X](https://x.com/cdixon) | [Replay: How the Internet Happened \| Chris Dix…](https://a16z.simplecast.com/episodes/replay-how-the-internet-happened-chris-dixon-brian-mccullough-2018-k0AHBjvt) +1 | 1 | 2 | 1 | Chris Dixon（a16z General Partner / Managing Partner） | [查看档案](people/%40cdixon%20%28X%29.md) |
| @eriktorenberg (X) | [X](https://x.com/eriktorenberg) | [REPLAY: The Story of Apple Pay \| Jennifer Bai…](https://a16z.simplecast.com/episodes/replay-the-story-of-apple-pay-jennifer-bailey-2024-0WemB8oE) +2 | 3 | 3 | 3 | — | [查看档案](people/%40eriktorenberg%20%28X%29.md) |
| @harrystebbings (X) | [X](https://x.com/harrystebbings) | [Best Founder, Best Investor, Biggest Comeback…](https://www.youtube.com/watch?v=utTTa5vPlrw) | 1 | 1 | 3 | — | [查看档案](people/%40harrystebbings%20%28X%29.md) |
| @JackFarley96 (X) | [X](https://x.com/JackFarley96) | [7 Trades for 2027 Beyond the AI Boom \| Léo-Pi…](https://www.youtube.com/watch?v=IiUeL7bry88) | 1 | 1 | 2 | — | [查看档案](people/%40JackFarley96%20%28X%29.md) |
| @LeoPTrudel (X) | [X](https://x.com/LeoPTrudel) | [7 Trades for 2027 Beyond the AI Boom \| Léo-Pi…](https://www.youtube.com/watch?v=IiUeL7bry88) | 1 | 1 | 2 | — | [查看档案](people/%40LeoPTrudel%20%28X%29.md) |
| @rodriscoll (X) | [X](https://x.com/rodriscoll) | [Best Founder, Best Investor, Biggest Comeback…](https://www.youtube.com/watch?v=utTTa5vPlrw) | 1 | 1 | 3 | — | [查看档案](people/%40rodriscoll%20%28X%29.md) |
| Alex Heath | [podcast](https://sources.news/)、[youtube](https://www.youtube.com/@sourcespod)、[X](https://x.com/alexeheath)、[arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Heath%2C+Alex)、[youtube](https://www.youtube.com/@alexeheath) | [Tobi Lütke on the AI agent revolution and fut…](https://sources.news/p/tobi-lutke-shopify-ai-agents) +16 | 13 | 17 | 23 | 发布完整访谈视频与短视频切片 Silicon Valley 科技记者与 Sources 创始人 | [查看档案](people/Alex%20Heath.md) |
| Alexandr Wang | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Alexandr%20Wang.md) |
| Alfred Lin | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Alfred%20Lin.md) |
| Andrew Chen (@andrewchen) | [X](https://x.com/andrewchen) | [Replay: From Swipe to Scale: How Tinder Becam…](https://a16z.simplecast.com/episodes/replay-from-swipe-to-scale-how-tinder-became-1-2024-6396tu7J) +1 | 1 | 2 | 1 | Andrew Chen 官方 X 账号 | [查看档案](people/Andrew%20Chen%20%28%40andrewchen%29.md) |
| Aravind Srinivas | [X](https://x.com/AravSrinivas) | [Perplexity Secures \$35 Billion Valuation as I…](https://www.pymnts.com/news/artificial-intelligence/2026/perplexity-secures-35-billion-dollar-valuation-pivots-enterprise-work-agents/) | 1 | 1 | 6 | 2026-12-14 披露估值、ARR 结构与 Nvidia 合作一手帖文。 | [查看档案](people/Aravind%20Srinivas.md) |
| Audrow Nash | [x](https://x.com/audrow) | [Two Million Hours of Human Data for Robots: M…](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap) | 1 | 1 | 5 | Audrow Nash 官方 X 账号。 | [查看档案](people/Audrow%20Nash.md) |
| BESIII Collaboration | [arXiv](https://arxiv.org/search/hep-ex?searchtype=author&query=BESIII+Collaboration) | [Lightest 0⁻⁺ Glueball as Dominant Constituent…](https://arxiv.org/abs/2607.20366) +1 | 1 | 2 | 1 | Phys. Rev. Lett. 132, 181901 同源预印本归档 | [查看档案](people/BESIII%20Collaboration.md) |
| Bill Ackman | [X](https://x.com/BillAckman) | [Elon Musk, Bill Ackman back NVIDIA chief Huan…](https://www.socialnews.xyz/2026/11/08/elon-musk-bill-ackman-back-nvidia-chief-huang-amid-controversy/) | 1 | 1 | 3 | Pershing Square Capital Management 创始人兼 CEO，2026-11-08 在 X 发文声援 Jensen… | [查看档案](people/Bill%20Ackman.md) |
| Bill Gates | — | 待补 | 1 | 0 | 0 | — | [查看档案](people/Bill%20Gates.md) |
| Brian McCullough | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Brian%20McCullough.md) |
| Carl Icahn | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Carl%20Icahn.md) |
| Carl Pei | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Carl%20Pei.md) |
| Chris Dixon | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Chris%20Dixon.md) |
| Cong-Feng Qiao | [arXiv](https://arxiv.org/search/?searchtype=author&query=Qiao%2C+Cong-Feng) | [Decipher the nature of glueball candidate X(2…](https://arxiv.org/abs/2609.05908) | 1 | 1 | 1 | arXiv:2609.05908 理论研究团队 | [查看档案](people/Cong-Feng%20Qiao.md) |
| Cristiano Amon | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Cristiano%20Amon.md) |
| Dario Amodei | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Dario%20Amodei.md) |
| Dave G Investing | [YouTube](https://www.youtube.com/@daveginvesting) | [Stoke and Relativity Are Closing In on First …](https://www.youtube.com/watch?v=fgIkyUejeCQ) | 1 | 1 | 1 | 商业航天与科技股跟踪频道 | [查看档案](people/Dave%20G%20Investing.md) |
| David Borecky | [website](https://a16z.com/author/david-borecky/) | [Whose Revenue Is It? Tokens, Credits and Reve…](https://www.a16z.news/p/whose-revenue-is-it-tokens-credits) | 1 | 1 | 1 | Partner, Portfolio Finance at a16z | [查看档案](people/David%20Borecky.md) |
| David Senra | [web\_search\_only](https://www.davidsenra.com/)、[YouTube](https://www.youtube.com/@davidsenra)、[YouTube](https://www.youtube.com/@DavidSenra)、[X](https://x.com/davidsenra)、[rss](https://feeds.megaphone.fm/david-senra)、[apple\_podcasts](https://podcasts.apple.com/us/podcast/david-senra/id1836497887)、[spotify](https://open.spotify.com/show/7jVjHrQJCbgruHkhrFi94A) | [David Senra — Official Podcast Hub & Founders…](https://www.davidsenra.com/) +5 | 6 | 6 | 12 | 发布 Why Great Founders Obsess Over Every Dollar 短视频的账号入口 David Senra 官方… | [查看档案](people/David%20Senra.md) |
| David Senra Newsletter | [Substack](https://davidsenra.substack.com/) | [Founders Podcast Official Hub & Episode Catal…](https://www.founderspodcast.com/) | 1 | 1 | 2 | davidsenra.substack.com | [查看档案](people/David%20Senra%20Newsletter.md) |
| Egon Durban | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Egon%20Durban.md) |
| Import AI (Jack Clark) | [website](https://jack-clark.net/) | [Import AI 482: Huawei kernel benchmarks; airb…](https://jack-clark.net/2026/11/23/import-ai-482-huawei-kernel-benchmarks-airborne-drone-detection-and-a-national-labs-ai-science-benchmark/) | 1 | 1 | 0 | Anthropic 联合创始人兼 Head of Public Benefit Jack Clark 的周报官方主站 | [查看档案](people/Import%20AI%20%28Jack%20Clark%29.md) |
| Ivan Makarov | [website](https://a16z.com/author/ivan-makarov/) | [Whose Revenue Is It? Tokens, Credits and Reve…](https://www.a16z.news/p/whose-revenue-is-it-tokens-credits) | 1 | 1 | 1 | Partner, Portfolio Finance at a16z | [查看档案](people/Ivan%20Makarov.md) |
| Jason Lemkin | [X](https://x.com/jasonlk) | [Best Founder, Best Investor, Biggest Comeback…](https://www.youtube.com/watch?v=utTTa5vPlrw) | 1 | 1 | 3 | — | [查看档案](people/Jason%20Lemkin.md) |
| Jeff Pu | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Jeff%20Pu.md) |
| Jensen Huang | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Jensen%20Huang.md) |
| Joe Roberts | [作者独立网站](https://josephjcroberts.com/) | [The Commanding Heights](https://commanding-heights.com/) | 1 | 1 | 2 | • 美国特殊情境投资者，长文合著者。 • 文章提出AI时代Commanding Heights框架。 • 聚焦稀缺节点如何捕获智能扩散收益。 | [查看档案](people/Joe%20Roberts.md) |
| Joel on Software | [个人专栏站](https://www.joelonsoftware.com/) | [Strategy Letter V](https://www.joelonsoftware.com/2002/06/12/strategy-letter-v/) | 1 | 1 | 0 | 软件商业与产品战略评论站，刊载 Strategy Letter 系列。 | [查看档案](people/Joel%20on%20Software.md) |
| Joel Spolsky | [作者主页](https://www.joelonsoftware.com/about-me/) | [Strategy Letter V](https://www.joelonsoftware.com/2002/06/12/strategy-letter-v/) | 1 | 1 | 0 | Joel on Software 作者，前微软 Excel 团队成员。 | [查看档案](people/Joel%20Spolsky.md) |
| John Carmack | [X](https://x.com/ID_AA_Carmack) | [John Carmack (@ID\_AA\_Carmack) post on motivat…](https://twitter.com/ID_AA_Carmack/status/2130364067005251907) | 1 | 1 | 2 | Keen Technologies 创始人，前 Oculus VR CTO、Meta Consulting CTO 及 id Softwar… | [查看档案](people/John%20Carmack.md) |
| Mark Scott | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Scott%2C+Mark) | [Airship AI Announces \$29.0M of Firm Fixed Pri…](https://ir.airship.ai/news-events/press-releases/detail/52/airship-ai-reports-third-quarter-2026-financial-results) | 1 | 1 | 2 | — | [查看档案](people/Mark%20Scott.md) |
| Mark Zuckerberg | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Mark%20Zuckerberg.md) |
| Max Tegmark | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Max%20Tegmark.md) |
| Michael Mitterlehner | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Michael%20Mitterlehner.md) |
| Moses Sternstein | [Substack](https://substack.com/@therealrandomwalk) | [Charts of the Week: There is No Gen Z](https://www.a16z.news/p/charts-of-the-week-there-is-no-gen) | 1 | 1 | 2 | — | [查看档案](people/Moses%20Sternstein.md) |
| MrBeast | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/MrBeast.md) |
| Mustafa Suleyman | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Mustafa%20Suleyman.md) |
| Nikesh Arora | [x](https://x.com/nikesharora) | [How to Win Deals & Grow a \$250B Business \| Ni…](https://www.davidsenra.com/episode/nikesh-arora) | 1 | 1 | 3 | Palo Alto Networks 董事长兼 CEO 本人公开言论入口 | [查看档案](people/Nikesh%20Arora.md) |
| Noah Shinn | [X](https://x.com/noahrshinn)、[Official Website](https://noahshinn.com/)、[GitHub](https://github.com/noahshinn) | [The \$10B AI Assistant Challenging Meta, OpenA…](https://www.davidsenra.com/episode/noah-shinn) +1 | 1 | 2 | 3 | 单集页嘉宾关注入口 含教育、Sierra 履历与发表论文列表 Reflexion 等项目仓库 | [查看档案](people/Noah%20Shinn.md) |
| Olivia Moore | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Moore%2C+Olivia) | [How to Win Bots and Influence Purchases](https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents) | 2 | 1 | 10 | — | [查看档案](people/Olivia%20Moore.md) |
| Patrick O'Shaughnessy | — | 待补 | 1 | 0 | 0 | — | [查看档案](people/Patrick%20O%27Shaughnessy.md) |
| Sabrina Halper | [website](https://www.sabrinahalper.com/)、[youtube](https://www.youtube.com/@SabrinaHalper) | [Inside the intelligence explosion — Will DePu…](https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361) | 1 | 1 | 5 | 科技投资人与播客主持人 Sabrina Halper Sabrina Halper 播客视频官方发布频道 | [查看档案](people/Sabrina%20Halper.md) |
| Sam Altman | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Altman%2C+Sam)、[X](https://x.com/sama) | [OpenAI begins testing Private Inference for b…](https://x.com/sama/status/2125638790593274259) | 1 | 1 | 1 | 发布 Private Inference 测试公告的一手账号 | [查看档案](people/Sam%20Altman.md) |
| Scott Searle | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Searle%2C+Scott) | [Airship AI Announces \$29.0M of Firm Fixed Pri…](https://ir.airship.ai/news-events/press-releases/detail/52/airship-ai-reports-third-quarter-2026-financial-results) | 1 | 1 | 2 | — | [查看档案](people/Scott%20Searle.md) |
| Sean Rad (@seanrad) | [X](https://x.com/seanrad) | [Replay: From Swipe to Scale: How Tinder Becam…](https://a16z.simplecast.com/episodes/replay-from-swipe-to-scale-how-tinder-became-1-2024-6396tu7J) +1 | 1 | 2 | 1 | Sean Rad 官方 X 账号 | [查看档案](people/Sean%20Rad%20%28%40seanrad%29.md) |
| Shaun Maguire | [X](https://x.com/shaunmmaguire) | [Shaun Maguire X Commentary Defending Nvidia C…](https://www.washingtonpost.com/technology/2026/11/12/elon-musk-bill-ackman-online-bots-defend-jensen-huang-online/) +1 | 1 | 2 | 3 | — | [查看档案](people/Shaun%20Maguire.md) |
| Sources Podcast | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Podcast%2C+Sources) | [TIME magazine owner Marc Benioff says more AI…](https://www.youtube.com/shorts/yxndxNh5Rek) +5 | 6 | 6 | 10 | — | [查看档案](people/Sources%20Podcast.md) |
| Thibaut Ceyrolle | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Thibaut%20Ceyrolle.md) |
| Tim Pool | — | 待补 | 1 | 0 | 6 | — | [查看档案](people/Tim%20Pool.md) |
| Tobi Lütke | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Tobi%20L%C3%BCtke.md) |
| Tom Brown | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Tom%20Brown.md) |
| Tomasz Tunguz | [Personal Blog](https://tomtunguz.com/) | [The 10x Wall](https://tomtunguz.com/the-10x-wall/) | 1 | 1 | 2 | — | [查看档案](people/Tomasz%20Tunguz.md) |
| Victor Huang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Huang%2C+Victor) | [Airship AI Announces \$29.0M of Firm Fixed Pri…](https://ir.airship.ai/news-events/press-releases/detail/52/airship-ai-reports-third-quarter-2026-financial-results) | 1 | 1 | 2 | — | [查看档案](people/Victor%20Huang.md) |
| Will DePue | [x](https://x.com/willdepue)、[website](https://willdepue.net/) | [Inside the intelligence explosion — Will DePu…](https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361) +1 | 1 | 2 | 5 | 前 OpenAI 研究员（Sora、GPT-5 后训练），Macrogrants 发起人 前 OpenAI 研究员，Macrogrants … | [查看档案](people/Will%20DePue.md) |
| Will Manidis | [作者独立网站](https://willmanidis.com/) | [The Commanding Heights](https://commanding-heights.com/) | 1 | 1 | 2 | • ScienceIO创始人，公司售予大型EMR厂商。 • 参与Chroma、Thatch等早期投资。 • 合著长文，聚焦AI价值分配与权力… | [查看档案](people/Will%20Manidis.md) |
| Yuguang (YG) Yuan | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Yuguang%20%28YG%29%20Yuan.md) |
| 海伦子Hellen (@hailunzihellen) | [YouTube](https://www.youtube.com/@hailunzihellen) | [一扇门被打开-星舰16飞精彩回顾](https://www.youtube.com/watch?v=WTL03n9_Cew) | 1 | 1 | 1 | — | [查看档案](people/%E6%B5%B7%E4%BC%A6%E5%AD%90Hellen%20%28%40hailunzihellen%29.md) |
| 白呀白Talk | [YouTube](https://www.youtube.com/channel/UCjEqklvNFQYeqUPEmLY30jg) | [中国发布新一代“钻石芯片”：它如何让AI芯片散热提升80%？能否成为下一代芯片突破的关键材…](https://www.youtube.com/watch?v=147O8ncgf8w) | 1 | 1 | 2 | 深圳 BSP 工程师硬科技科普频道 | [查看档案](people/%E7%99%BD%E5%91%80%E7%99%BDTalk.md) |
| 金山（Shan Jin） | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/%E9%87%91%E5%B1%B1%EF%BC%88Shan%20Jin%EF%BC%89.md) |
| 黄燕萍（Yanping Huang） | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/%E9%BB%84%E7%87%95%E8%90%8D%EF%BC%88Yanping%20Huang%EF%BC%89.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @arampell (X) | [X](https://x.com/arampell) | [REPLAY: The Story of Apple Pay \| Jennifer Bai…](https://a16z.simplecast.com/episodes/replay-the-story-of-apple-pay-jennifer-bailey-2024-0WemB8oE) | 1 | 1 | 1 | — | [查看档案](companies/%40arampell%20%28X%29.md) |
| a16z (@a16z) | [Simplecast](https://a16z.simplecast.com/)、[X](https://x.com/a16z) | [How to Win Bots and Influence Purchases](https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents) +2 | 3 | 3 | 4 | Andreessen Horowitz 官方社交媒体分发账号。 | [查看档案](companies/a16z%20%28%40a16z%29.md) |
| Airship AI | [Official IR](https://ir.airship.ai/)、[Official Site](https://airship.ai/) | [Airship AI Holdings, Inc. Form 10-Q for the Q…](https://www.sec.gov/Archives/edgar/data/1842566/000165495426009546/airsp_10q.htm) +2 | 1 | 3 | 2 | NASDAQ: AISP官方IR新闻稿发布源 公司主体官网 | [查看档案](companies/Airship%20AI.md) |
| Airtable | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Airtable.md) |
| Alphabet | [official\_site](https://abc.xyz/) | [Alphabet Inc. · SEC Form 8-K (2026-12-29)](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm) | 1 | 1 | 1 | Google LLC 母公司，纳斯达克代码 GOOGL / GOOG。 | [查看档案](companies/Alphabet.md) |
| Android | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Android.md) |
| Anthropic | [网站](https://www.anthropic.com/)、[github](https://github.com/anthropics)、[X](https://x.com/AnthropicAI) | [Anthropic, PBC IPO Investor Roadshow Presenta…](https://www.sec.gov/edgar/browse/?CIK=0002130357) +6 | 8 | 7 | 14 | 与库内既有 Anthropic 主体一致 同一主体社交入口 | [查看档案](companies/Anthropic.md) |
| Apple | [Web](https://www.apple.com/) | [Apple celebrates 10 years of Apple Pay](https://www.apple.com/newsroom/2024/10/apple-celebrates-10-years-of-apple-pay/) | 1 | 1 | 1 | — | [查看档案](companies/Apple.md) |
| Applied Compute | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Applied%20Compute.md) |
| AppXite | [Official Site](https://www.appxite.com/) | [Aries Global Acquires AppXite to Accelerate t…](https://www.aries.global/newsroom/aries-global-acquires-appxite-modern-channel-commerce) | 1 | 1 | 3 | 多层级 IT 渠道市场管理、CPQ 与订阅/用量计费 SaaS 平台 | [查看档案](companies/AppXite.md) |
| Aries Global | [Official Site](https://www.aries.global/) | [Aries Global Raises \$500 Million from Genera…](https://www.aries.global/newsroom/aries-global-general-catalyst) | 1 | 1 | 3 | 英国伦敦总部人工智能并购与转型平台官网 | [查看档案](companies/Aries%20Global.md) |
| Atea | [Official Site](https://www.atea.com/) | [Aries Global Acquires AppXite to Accelerate t…](https://www.aries.global/newsroom/aries-global-acquires-appxite-modern-channel-commerce) | 1 | 1 | 3 | AppXite 原控股股东与核心商业伙伴 | [查看档案](companies/Atea.md) |
| Audrow Nash Podcast | [web](https://audrownashpodcast.com/) | [Two Million Hours of Human Data for Robots: M…](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap) | 1 | 1 | 5 | 前 Open Robotics 工程师、ROS 2 Humble 发布负责人 Audrow Nash 个人播客官方网站。 | [查看档案](companies/Audrow%20Nash%20Podcast.md) |
| Bending Spoons | [web](https://bendingspoons.com/)、[Official IR](https://bendingspoons.com/investors)、[web](https://investors.bendingspoons.com/) | [Bending Spoons S.p.A. (NASDAQ: BSP) SEC Form …](https://www.sec.gov/edgar/browse/?CIK=0002004711) +7 | 6 | 8 | 14 | SEC CIK 0002004711 / NASDAQ: BSP | [查看档案](companies/Bending%20Spoons.md) |
| Bessemer Venture Partners | [VC Official Site](https://www.bvp.com/) | [Investing in fal: the generative media compan…](https://www.bvp.com/atlas/investing-in-fal-the-generative-media-company) | 1 | 1 | 2 | 领投 Fal \$1.3B Series F，合伙人 Talia Goldberg 加入 Fal 董事会 | [查看档案](companies/Bessemer%20Venture%20Partners.md) |
| BidClub | [Web](https://bidclub.ai/) | [A Conversation with Jensen Huang: Rebuilding …](https://bidclub.ai/dl/conversation-jensen-huang-rebuilding-trust-throu/transcript.md) | 1 | 1 | 1 | 提供完整英文 Markdown 转写文本。 | [查看档案](companies/BidClub.md) |
| Bureau of Industry and Security | [美国政府官网](https://www.bis.gov/) | [Addressing Remote Access to Advanced Semicond…](https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors) | 1 | 1 | 3 | — | [查看档案](companies/Bureau%20of%20Industry%20and%20Security.md) |
| Chronosphere | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Chronosphere.md) |
| Colossus | — | 待补 | 1 | 0 | 0 | — | [查看档案](companies/Colossus.md) |
| CyberArk | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/CyberArk.md) |
| DeepSeek（深度求索） | [Official Website](https://www.deepseek.com/) | [Monolith Management (SEC CIK 0001931557)、中基协 …](https://www.sec.gov/edgar/browse/?CIK=0001931557) | 1 | 1 | 3 | — | [查看档案](companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) |
| eBay | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/eBay.md) |
| Einsia AI | [官网](https://einsia.ai/) | [InsightPro: Condensed Domain Knowledge as a F…](https://arxiv.org/abs/2611.40962) | 1 | 1 | 3 | 受访者杨凯森所在实验室 | [查看档案](companies/Einsia%20AI.md) |
| Elbit Systems | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Elbit%20Systems.md) |
| Elorian | [机构官网](https://elorian.ai/) | [Read on the Elorian blog →](https://elorian.ai/blog/introducing-glimpse) | 1 | 1 | 0 | — | [查看档案](companies/Elorian.md) |
| Eventbrite | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Eventbrite.md) |
| Facebook | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Facebook.md) |
| Fal (fal.ai) | [Company Official Site](https://fal.ai/)、[GitHub](https://github.com/fal-ai) | [The work and the people behind the build](https://fal.ai/blog/the-work-and-the-people-behind-the-build) | 1 | 1 | 2 | AI 生成式媒体推理基础设施与 Serverless 云平台 开源 FlashPack 等推理基础设施代码库 | [查看档案](companies/Fal%20%28fal.ai%29.md) |
| Founders Podcast | [Official Site](https://www.founderspodcast.com/)、[Apple Podcasts](https://podcasts.apple.com/us/podcast/founders/id1141877104)、[Spotify](https://open.spotify.com/show/7txiovdzPARhjm18NwMUYj)、[rss](https://feeds.megaphone.fm/DSLLC6297708582) | [David Senra — Official Podcast Hub & Founders…](https://www.davidsenra.com/) +7 | 5 | 8 | 9 | David Senra 主持的传记阅读播客 Apple Podcasts 频道 ID 1141877104。 Spotify 频道 ID 7… | [查看档案](companies/Founders%20Podcast.md) |
| Founders Podcast YouTube | [YouTube](https://www.youtube.com/@founderspodcast1) | [Founders Podcast Official Hub & Episode Catal…](https://www.founderspodcast.com/) | 1 | 1 | 2 | @founderspodcast1 | [查看档案](companies/Founders%20Podcast%20YouTube.md) |
| FourWeekMBA | [website](https://fourweekmba.com/) | [An Ex-OpenAI Researcher's Anthropic Hiring Cl…](https://fourweekmba.com/ai-an-ex-openai-researchers-anthropic-hiring-claim-checked/) | 1 | 1 | 5 | 商业模式分析与 AI 产业事实核查媒体 | [查看档案](companies/FourWeekMBA.md) |
| GF Securities | — | 待补 | 1 | 0 | 5 | — | [查看档案](companies/GF%20Securities.md) |
| GF Securities Co., Ltd. | [web](https://www.gf.com.cn/) | [Jeff Pu (GF Securities) Apple iPhone 18 Pro &…](https://www.macrumors.com/guide/jeff-pu/) +3 | 1 | 4 | 5 | — | [查看档案](companies/GF%20Securities%20Co.%2C%20Ltd..md) |
| Google | [Official Site](https://blog.google/) | [Sundar Pichai on what's next for Google Gemin…](https://sources.news/p/sundar-pichai-gemini-4-google-other-bets) | 1 | 1 | 2 | Google 官方发布与产品进展信源 | [查看档案](companies/Google.md) |
| Icahn Enterprises | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Icahn%20Enterprises.md) |
| IDC | [Official Site](https://www.idc.com/) | [IDC：半年出货 2.5 万台，同比增长432.1%：全球人形机器人商业化探索持续升温](https://www.idc.com/resource-center/blog/%E5%8D%8A%E5%B9%B4%E5%87%BA%E8%B4%A7-2-5-%E4%B8%87%E5%8F%B0%EF%BC%8C%E5%90%8C%E6%AF%94%E5%A2%9E%E9%95%BF432-1%EF%BC%9A%E5%85%A8%E7%90%83%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%95%86%E4%B8%9A/) | 1 | 1 | 2 | 市场研究与咨询机构 | [查看档案](companies/IDC.md) |
| Instinct | [Official Website](https://instinct.com/) | [Instinct — Personal Assistant (Spear Street T…](https://instinct.com/) +1 | 1 | 2 | 3 | Spear Street Technology, Inc. | [查看档案](companies/Instinct.md) |
| Internet History Podcast (Brian McCullough) | [web](https://www.internethistorypodcast.com/) | [a16z Podcast: How the Internet Happened (2018…](https://a16z.com/podcast/a16z-podcast-how-the-internet-happened/) | 1 | 1 | 1 | — | [查看档案](companies/Internet%20History%20Podcast%20%28Brian%20McCullough%29.md) |
| Invest Like The Best | [YouTube](https://www.youtube.com/@ILTB_Podcast) | [Max Levchin on the PayPal Mafia, Building Aff…](https://colossus.com/episode/return-on-ideas/) | 1 | 1 | 1 | — | [查看档案](companies/Invest%20Like%20The%20Best.md) |
| IS Decisions | [Official Site](https://www.isdecisions.com/) | [Aries Global Acquires IS Decisions to Expand …](https://www.aries.global/newsroom/aries-global-acquires-is-decisions) | 1 | 1 | 3 | 专注微软 Active Directory 与混合企业访问安全的软件公司 | [查看档案](companies/IS%20Decisions.md) |
| Kenon Holdings | [Official Website](https://www.kenon-holdings.com/) | [Kenon Holdings Ltd. (KEN) (6-K) — 重大合同/订单披露 (…](https://www.sec.gov/Archives/edgar/data/1611005/000117891326005875/exhibit_99-1.htm) | 1 | 1 | 1 | SEC EDGAR 为法定披露渠道，主体归属于发行人官网。 | [查看档案](companies/Kenon%20Holdings.md) |
| KULR Technology Group | [Official Website](https://kulr.ai/) | [KULR Technology Group, Inc. (KULR) (8-K) — 重大…](https://www.sec.gov/Archives/edgar/data/1662684/000110465926141005/tm2632825d1_ex99-1.htm) | 1 | 1 | 1 | SEC EDGAR 为法定披露渠道，主体归属于发行人官网。 | [查看档案](companies/KULR%20Technology%20Group.md) |
| MarketBeat / TradingView | [Official Site](https://www.tradingview.com/) | [Cloudflare Lands Record \$8.6 Billion AI Deal …](https://www.tradingview.com/news/marketbeat:42d439d84094b:0-cloudflare-lands-record-8-6-billion-ai-deal-with-mystery-customer/) | 1 | 1 | 0 | — | [查看档案](companies/MarketBeat%20_%20TradingView.md) |
| Mem | [官网](https://mem.ai/)、[官网](https://get.mem.ai/) | [Mem is shutting down \| A note from Kevin](https://get.mem.ai/blog/mem-is-shutting-down) +1 | 1 | 2 | 2 | Mem Labs, Inc. 官方站点，公司将于 2027 年 1 月 15 日停止服务。 官方产品介绍与博客站点。 | [查看档案](companies/Mem.md) |
| Microsoft | [Official Docs](https://learn.microsoft.com/) | [Usage-based billing for Microsoft 365 Copilot…](https://learn.microsoft.com/en-us/partner-center/pricing/usage-based-billing-copilot) | 1 | 1 | 3 | Microsoft 365 Copilot Business CSP 用量计费规范一手出处 | [查看档案](companies/Microsoft.md) |
| Miro | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Miro.md) |
| Moonshot AI | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Moonshot%20AI.md) |
| mp.weixin.qq.com | [wechat](https://mp.weixin.qq.com/) | [冷却芯片防翘曲不妨学习Cerebras多打孔](https://mp.weixin.qq.com/s/jZfsSvMumN_gOdLz8ZCpOw) +1 | 2 | 2 | 2 | — | [查看档案](companies/mp.weixin.qq.com.md) |
| Nature | [Academic Journal](https://www.nature.com/) | [This physicist found incredibly rare ‘gluebal…](https://www.nature.com/articles/d41586-026-03732-6) | 1 | 1 | 1 | Nature 主站 | [查看档案](companies/Nature.md) |
| Navan | [Official Site](https://navan.com/) | [Charts of the Week: There is No Gen Z](https://www.a16z.news/p/charts-of-the-week-there-is-no-gen) | 1 | 1 | 2 | — | [查看档案](companies/Navan.md) |
| Netscape | — | 待补 | 1 | 0 | 0 | — | [查看档案](companies/Netscape.md) |
| NeXT | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/NeXT.md) |
| Nothing | [Official Site](https://nothing.tech/) | [Taking On Apple & Building a Cult Following \|…](https://www.davidsenra.com/episode/carl-pei) | 2 | 1 | 2 | Nothing 与 CMF 产品发布主入口 | [查看档案](companies/Nothing.md) |
| Novi Space, Inc. | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Novi%20Space%2C%20Inc..md) |
| NVIDIA | [Official Website](https://www.nvidia.com/) | [NVIDIA Form 8-K & Exhibit 99.1 (2026-11-12): …](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000082/nvidiaannouncesceotransiti.htm) +1 | 1 | 2 | 3 | 论文主导研究机构官网。 | [查看档案](companies/NVIDIA.md) |
| Oculus | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Oculus.md) |
| One Stop Systems, Inc. | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/One%20Stop%20Systems%2C%20Inc..md) |
| OpenAI | [Official Site](https://openai.com/) | [Introducing ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/) +7 | 5 | 8 | 12 | 复用库内既有 OpenAI 主体 | [查看档案](companies/OpenAI.md) |
| OpenRouter | [website](https://openrouter.ai/) | [State of AI 2026](https://openrouter.ai/state-of-ai/2026) | 1 | 1 | 3 | Multi-model LLM gateway and token marketplace; publisher of State of A… | [查看档案](companies/OpenRouter.md) |
| Palantir | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Palantir.md) |
| Palo Alto Networks | [Official Site](https://www.paloaltonetworks.com/)、[Investor Relations](https://investors.paloaltonetworks.com/) | [Palo Alto Networks Q1 FY2027 Financial Result…](https://www.sec.gov/Archives/edgar/data/1327567/000132756726000030/ex991q127earningsrelease.htm) +4 | 1 | 5 | 3 | 全球网络安全平台产品与 AI 安全方案官方主站 季度财报、业绩新闻稿与 SEC 申报汇总入口 | [查看档案](companies/Palo%20Alto%20Networks.md) |
| Pangram Labs | [Official Website](https://www.pangram.com/) | [Technical Report on the Pangram AI-Generated …](https://arxiv.org/abs/2402.14873) | 1 | 1 | 8 | — | [查看档案](companies/Pangram%20Labs.md) |
| Qualcomm | [机构官网](https://www.qualcomm.com/) | [Qualcomm Official 6G Trajectory, 3GPP Release…](https://www.qualcomm.com/news/releases/2026/03/qualcomm-and-other-industry-leaders-commit-to-6g-trajectory-towa) +2 | 3 | 3 | 2 | — | [查看档案](companies/Qualcomm.md) |
| Reddit | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Reddit.md) |
| Reflection AI | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Reflection%20AI.md) |
| Robinhood | [website](https://robinhood.com/) | [Robinhood’s CEO on letting AI trade your mone…](https://sources.news/p/robinhood-ceo-ai-trading) | 1 | 1 | 3 | Robinhood Markets 官方网站 | [查看档案](companies/Robinhood.md) |
| Sacra | [Web](https://sacra.com/) | [Perplexity Revenue, Valuation & News Tracker](https://sacra.com/c/perplexity/news/) | 1 | 1 | 6 | 第三方收入与融资跟踪。 | [查看档案](companies/Sacra.md) |
| Shopify | [Official Website](https://www.shopify.com/) | [Tobi Lütke on the AI agent revolution and fut…](https://sources.news/p/tobi-lutke-shopify-ai-agents) | 2 | 1 | 4 | 独立商户电商基础设施平台 | [查看档案](companies/Shopify.md) |
| Silver Lake | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Silver%20Lake.md) |
| Snapchat | — | 待补 | 1 | 0 | 5 | — | [查看档案](companies/Snapchat.md) |
| Snowflake | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Snowflake.md) |
| SoftBank | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/SoftBank.md) |
| Solaris Energy Infrastructure | [Official Website](https://www.solaris-energy.com/) | [Solaris Energy Infrastructure, Inc. · SEC For…](https://www.sec.gov/Archives/edgar/data/1697500/000119312526117930/d69360d8k.htm) +1 | 2 | 2 | 2 | — | [查看档案](companies/Solaris%20Energy%20Infrastructure.md) |
| SpaceX | [官方网站](https://www.spacex.com/)、[X](https://x.com/SpaceX) | [Space Exploration Technologies Corp. Form 10-…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm) | 2 | 1 | 6 | 商业航天、Starlink 与轨道/地面 AI 算力公司（NASDAQ: SPCX）；2026 年 6 月完成 IPO，采用 Class A… | [查看档案](companies/SpaceX.md) |
| Stripe | [Official Website](https://stripe.com/) | [Stripe helps Muse, Meta's new personal AI age…](https://stripe.com/newsroom/news/stripe-helps-meta-muse-shop-with-link) | 1 | 1 | 2 | 官方新闻室承载与 Meta Muse 的集成披露。 | [查看档案](companies/Stripe.md) |
| Substack | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Substack.md) |
| Tempus AI | [website](https://www.tempus.com/) | [Tempus AI, Inc. Form 8-K Exhibit 99.1 (Comple…](https://www.sec.gov/Archives/edgar/data/1717115/000119312526308469/d124162dex991.htm) | 1 | 1 | 5 | — | [查看档案](companies/Tempus%20AI.md) |
| Tesla | [公司官网](https://www.tesla.com/) | [Tesla, Inc. Form 10-Q (Q3 2026, Period Ended …](https://www.sec.gov/Archives/edgar/data/1318605/000162828026066775/tsla-20260930.htm) | 2 | 1 | 10 | 全球电动汽车、自动驾驶（FSD / Robotaxi）与人形机器人（Optimus）公司；2026 年 11 月推出 FSD v15.0.1… | [查看档案](companies/Tesla.md) |
| The Prompting Company | [Official Website](https://promptingcompany.com/) | [How personal agents choose](https://promptingcompany.com/research/how-personal-agents-choose) | 1 | 1 | 2 | 与 a16z 合作执行 11,307 次个人 Agent 购物测试的数据生产方。 | [查看档案](companies/The%20Prompting%20Company.md) |
| Work 365 | [Official Site](https://www.work365apps.com/) | [Aries Global Acquires Work 365](https://www.aries.global/newsroom/aries-global-acquires-work-365) | 1 | 1 | 3 | 面向微软 CSP 经销商与 MSP 的计费及订阅营收平台 | [查看档案](companies/Work%20365.md) |
| Xometry | [Investor Relations](https://investors.xometry.com/)、[website](https://www.globenewswire.com/news-release/2026/11/03/3190820/0/en/Xometry-Reports-Record-Third-Quarter-2026-Results.html)、[Official Website](https://www.xometry.com/) | [Xometry Form 8-K (Item 2.02 / Ex. 99.1): Q3 2…](https://www.sec.gov/Archives/edgar/data/1657573/000119312526444354/xmtr-ex99_1.htm) +27 | 28 | 28 | 44 | 发行人官方公告与 SEC 备案入口 | [查看档案](companies/Xometry.md) |
| XPLR Infrastructure | [Official Site](https://www.xplrinfrastructure.com/) | [XPLR Infrastructure, LP (XIFR) (8-K) — 重大合同/订…](https://www.sec.gov/Archives/edgar/data/1603145/000110465926140786/tm2632419d1_ex99-2.htm) | 1 | 1 | 1 | 原 NextEra Energy Partners（NYSE: XIFR）。 | [查看档案](companies/XPLR%20Infrastructure.md) |
| XVC 官方网站 | [website](https://www.xvc.com/) | [LLM会吞噬一切吗：谈谈我认为被低估的AI投资机会](https://mp.weixin.qq.com/s/mawLmJu5-daArOMoIPyrAg) | 1 | 1 | 2 | 含机构介绍、团队成员及 XVC 观点和思考专栏 | [查看档案](companies/XVC%20%E5%AE%98%E6%96%B9%E7%BD%91%E7%AB%99.md) |
| XVC 知乎专栏 | [zhihu](https://zhuanlan.zhihu.com/xvcfund) | [LLM会吞噬一切吗：谈谈我认为被低估的AI投资机会](https://mp.weixin.qq.com/s/mawLmJu5-daArOMoIPyrAg) | 1 | 1 | 2 | 公众号同源品牌账号 xvcfund | [查看档案](companies/XVC%20%E7%9F%A5%E4%B9%8E%E4%B8%93%E6%A0%8F.md) |
| Zhihu | [Official Site](https://www.zhihu.com/)、[Investor Relations](https://ir.zhihu.com/) | [Zhihu Inc. (NYSE: ZH / HKEX: 02390) 2026 年 9–…](https://www.sec.gov/edgar/browse/?CIK=0001835724) | 1 | 1 | 3 | — | [查看档案](companies/Zhihu.md) |
| 具身阿尔法 | [wechat](https://mp.weixin.qq.com/) | [AI 10X acceleration in 2027](https://x.com/eladgil/status/2133665154470683001) | 1 | 1 | 2 | Elad Gil 原帖中译发布渠道 | [查看档案](companies/%E5%85%B7%E8%BA%AB%E9%98%BF%E5%B0%94%E6%B3%95.md) |
| 苔源 MossCode | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/%E8%8B%94%E6%BA%90%20MossCode.md) |
| 蔚来 | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/%E8%94%9A%E6%9D%A5.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z | [web](https://a16z.com/)、[Podcast](https://a16z.com/podcasts/a16z-podcast/)、[Podcast](https://feeds.simplecast.com/JGE3yC0V) | [Charts of the Week: There is No Gen Z](https://www.a16z.news/p/charts-of-the-week-there-is-no-gen) +14 | 12 | 15 | 19 | 发行机构官网 The a16z Show 播客矩阵入口 | [查看档案](funds/a16z.md) |
| a16z News | [substack](https://www.a16z.news/) | [Charts of the Week: There is No Gen Z](https://www.a16z.news/p/charts-of-the-week-there-is-no-gen) +3 | 4 | 4 | 13 | — | [查看档案](funds/a16z%20News.md) |
| Coatue Management | [Official Site](https://www.coatue.com/) | [AI Agents Will Upend Investing Even More Than…](https://www.youtube.com/watch?v=AYFcmnQrZCg) | 1 | 1 | 2 | 本轮逾 2 亿美元 A 轮融资领投机构 | [查看档案](funds/Coatue%20Management.md) |
| General Catalyst | [Official Site](https://www.generalcatalyst.com/) | [Aries Global Raises \$500 Million from Genera…](https://www.aries.global/newsroom/aries-global-general-catalyst) +1 | 1 | 2 | 3 | 领投方及 Quentin Clark 所属机构 | [查看档案](funds/General%20Catalyst.md) |
| Monolith Management（砺思资本） | [Official Site](https://monolithmgt.com/) | [Monolith Management (SEC CIK 0001931557)、中基协 …](https://www.sec.gov/edgar/browse/?CIK=0001931557) | 1 | 1 | 3 | — | [查看档案](funds/Monolith%20Management%EF%BC%88%E7%A0%BA%E6%80%9D%E8%B5%84%E6%9C%AC%EF%BC%89.md) |
| Situational Awareness LP | [web](https://situational-awareness.ai/) | [Situational Awareness LP · Letter 5 (Q3 2026,…](https://situational-awareness.ai/) | 1 | 1 | 2 | — | [查看档案](funds/Situational%20Awareness%20LP.md) |
| Theory Ventures | [Official Website](https://theoryvc.com/) | [The 10x Wall](https://tomtunguz.com/the-10x-wall/) | 1 | 1 | 2 | — | [查看档案](funds/Theory%20Ventures.md) |
| Y Combinator | [YouTube](https://www.youtube.com/@ycombinator) | [DoorDash CEO: Customer Obsession, Surviving S…](https://www.ycombinator.com/library/MJ-doordash-ceo-customer-obsession-surviving-startup-death-creating-a-new-market) | 1 | 1 | 2 | — | [查看档案](funds/Y%20Combinator.md) |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 20VC (@20VC) | [YouTube](https://www.youtube.com/@20VC) | [Best Founder, Best Investor, Biggest Comeback…](https://www.youtube.com/watch?v=utTTa5vPlrw) | 1 | 1 | 3 | — | [查看档案](labs/20VC%20%28%4020VC%29.md) |
| 36氪（36Kr） | [Media](https://36kr.com/) | [《梁文锋攒了一个老乡局：老钱花35.5亿上船，但说不上话》（投中网 / 36氪参考原文）](https://eu.36kr.com/zh/p/4061947637699713) | 1 | 1 | 3 | — | [查看档案](labs/36%E6%B0%AA%EF%BC%8836Kr%EF%BC%89.md) |
| @AurelionRsch (X) | [X](https://x.com/AurelionRsch) | [7 Trades for 2027 Beyond the AI Boom \| Léo-Pi…](https://www.youtube.com/watch?v=IiUeL7bry88) | 1 | 1 | 2 | — | [查看档案](labs/%40AurelionRsch%20%28X%29.md) |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [From Swipe to Scale: How Tinder Became #1](https://a16z.com/podcast/how-tinder-became-1/) | 1 | 1 | 1 | — | [查看档案](labs/a16z%20YouTube.md) |
| AI Engineer | [YouTube](https://www.youtube.com/@aiDotEngineer) | [AI Agents Will Upend Investing Even More Than…](https://www.youtube.com/watch?v=AYFcmnQrZCg) | 1 | 1 | 2 | AI Engineer 峰会官方 YouTube 频道，首发本场 14 分 04 秒主题演讲录像。 | [查看档案](labs/AI%20Engineer.md) |
| BESIII Collaboration | [IHEP BESIII](http://bes3.ihep.ac.cn/) | [Lightest 0⁻⁺ Glueball as Dominant Constituent…](https://arxiv.org/abs/2607.20366) | 1 | 1 | 1 | 依托 BEPCII 运行的北京谱仪 III 实验官网 | [查看档案](labs/BESIII%20Collaboration.md) |
| Breaking Points | [website](https://www.breakingpoints.com/) | [12/7/26: Secret NSA Plan On AI Encryption, Sa…](https://podcasts.apple.com/us/podcast/12-7-26-secret-nsa-plan-on-ai-encryption-sam-altman/id1570045623?i=1000806205414) | 1 | 1 | 5 | Krystal Ball 与 Saagar Enjeti 主持的独立新闻与深度访谈节目官方站点 | [查看档案](labs/Breaking%20Points.md) |
| Business Insider | [Website](https://www.businessinsider.com/) | [The 5 Wildest AI Predictions From Leopold Asc…](https://www.businessinsider.com/leopold-aschenbrenner-leaked-investor-letter-situational-awareness-ai-predictions-anthropic-2026-11) | 1 | 1 | 5 | — | [查看档案](labs/Business%20Insider.md) |
| CISA | [website](https://www.cisa.gov/) | [Joint Statement on Recent Advances in Cryptog…](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) | 1 | 1 | 5 | — | [查看档案](labs/CISA.md) |
| Electric Twin | [Website](https://www.electrictwin.com/) | [What we get wrong about Gen Z (Gen Z is Unbou…](https://www.electrictwin.com/research/gen-z-unbound) | 1 | 1 | 2 | — | [查看档案](labs/Electric%20Twin.md) |
| Fortune | [web](https://fortune.com/) | [How David Senra built the podcast the world’s…](https://fortune.com/2026/07/05/how-david-senra-built-founders-podcast-powerful-ceos-spotify-bezos-coinbase-ramp-tbpn/) | 1 | 1 | 2 | — | [查看档案](labs/Fortune.md) |
| Founders Podcast | [YouTube](https://www.youtube.com/@FoundersPodcast) | [David Senra — Official Podcast Hub & Founders…](https://www.davidsenra.com/) +2 | 4 | 3 | 5 | 同源播客主品牌账号 | [查看档案](labs/Founders%20Podcast.md) |
| Founders Podcast (X) | [X](https://x.com/FoundersPodcast) | [David Senra — Official Podcast Hub & Founders…](https://www.davidsenra.com/) +1 | 2 | 2 | 4 | @FoundersPodcast | [查看档案](labs/Founders%20Podcast%20%28X%29.md) |
| Future of Life Institute | [website](https://futureoflife.org/) | [12/7/26: Secret NSA Plan On AI Encryption, Sa…](https://podcasts.apple.com/us/podcast/12-7-26-secret-nsa-plan-on-ai-encryption-sam-altman/id1570045623?i=1000806205414) | 1 | 1 | 5 | Future of Life Institute 官方网站 | [查看档案](labs/Future%20of%20Life%20Institute.md) |
| Gartner | [机构官网](https://www.gartner.com/en/newsroom) | [Gartner Forecasts Worldwide IT Spending to Gr…](https://www.gartner.com/en/newsroom/press-releases/2026-07-27-gartner-forecasts-worldwide-it-spending-to-grow-14-point-2-percent-in-2026-totaling-6-point-37-trillion) | 1 | 1 | 2 | • IT研究与顾问机构，发布市场预测。 • 文章估2026全球IT支出\$6.37万亿，增14.2%。 • 面向企业技术与投资决策者。 | [查看档案](labs/Gartner.md) |
| Invest Like The Best | [YouTube](https://www.youtube.com/@Colossus-InvestLikeTheBest) | [Why the Best in the World Obsess Over the Det…](https://www.youtube.com/watch?v=RtpUypVOF_I) | 1 | 1 | 0 | Colossus 旗下 Invest Like The Best 官方 YouTube 频道主页 | [查看档案](labs/Invest%20Like%20The%20Best.md) |
| Latent Space | [web](https://www.latent.space/)、[网站](https://latent.space/) | [Perplexity hits a \$1B revenue run rate, up 4x…](https://latent.space/p/ainews-perplexity-hits-a-1b-revenue-run-rate-up-4x-in-2026/) +3 | 4 | 4 | 12 | swyx.ai 运营的 AI 工程师日报与播客 swyx .ai 主办的 AI 工程研究媒体 | [查看档案](labs/Latent%20Space.md) |
| MacRumors | [web](https://www.macrumors.com/) | [Jeff Pu (GF Securities) Apple iPhone 18 Pro &…](https://www.macrumors.com/guide/jeff-pu/) +3 | 1 | 4 | 5 | — | [查看档案](labs/MacRumors.md) |
| METR | [Website](https://metr.org/) | [Independent Assessment of AI R&D Acceleration…](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) | 1 | 1 | 2 | — | [查看档案](labs/METR.md) |
| No Priors | [YouTube](https://www.youtube.com/@NoPriorsPod) | [A Conversation with Jensen Huang: Rebuilding …](https://bidclub.ai/dl/conversation-jensen-huang-rebuilding-trust-throu/transcript.md) | 1 | 1 | 1 | 本集专访发布来源（原视频 RW2ExRs1U3o）。 | [查看档案](labs/No%20Priors.md) |
| PYMNTS | [Web](https://www.pymnts.com/) | [Perplexity Secures \$35 Billion Valuation as I…](https://www.pymnts.com/news/artificial-intelligence/2026/perplexity-secures-35-billion-dollar-valuation-pivots-enterprise-work-agents/) | 1 | 1 | 6 | 收录并嵌引 Aravind Srinivas 2026-12-14 X 原帖全文。 | [查看档案](labs/PYMNTS.md) |
| QbitAI Research | [Official Site](https://www.qbitai.com/) | [这，就是2026中国AI的风向标！最值得关注的公司、产品、人物和方案，都在这里了（MEET…](https://www.qbitai.com/2026/12/516096.html) | 1 | 1 | 2 | AI 产业媒体与智库研究机构 | [查看档案](labs/QbitAI%20Research.md) |
| SocialNews.XYZ | [Official Website](https://www.socialnews.xyz/) | [Elon Musk, Bill Ackman back NVIDIA chief Huan…](https://www.socialnews.xyz/2026/11/08/elon-musk-bill-ackman-back-nvidia-chief-huang-amid-controversy/) | 1 | 1 | 3 | 刊载 IANS 2026-11-08 关于 Musk、Ackman 与 Maguire 声援黄仁勋的完整电讯 | [查看档案](labs/SocialNews.XYZ.md) |
| TechCrunch | [web](https://techcrunch.com/) | [AI inference startup fal doubles its valuatio…](https://techcrunch.com/2026/11/03/ai-inference-startup-fal-doubles-its-valuation-to-16b-as-demand-surges/) +1 | 2 | 2 | 5 | — | [查看档案](labs/TechCrunch.md) |
| The Midas Project | [Official Website](https://www.themidasproject.com/) | [Nvidia Sockpuppets Spring Into Action (The Mi…](https://reallyducksoup.blogspot.com/2026/11/nvidia-sockpuppets-spring-into-action.html) | 1 | 1 | 3 | AI 问责与企业透明度非营利监督机构，2026-11 发布多份 NVIDIA 舆论操弄调查 | [查看档案](labs/The%20Midas%20Project.md) |
| The MisAnthropic Statement | [website](https://misanthropicstatement.com/) | [The MisAnthropic Statement](https://misanthropicstatement.com/) | 1 | 1 | 5 | 反对 Anthropic 以安全品牌包装加速递归自进化竞赛的学者与业界联署官网 | [查看档案](labs/The%20MisAnthropic%20Statement.md) |
| The Monetary Matters Network | [YouTube](https://www.youtube.com/@Monetary-Matters) | [7 Trades for 2027 Beyond the AI Boom \| Léo-Pi…](https://www.youtube.com/watch?v=IiUeL7bry88) +1 | 2 | 2 | 3 | — | [查看档案](labs/The%20Monetary%20Matters%20Network.md) |
| The Motley Fool | [YouTube](https://www.youtube.com/@MotleyFool) | [The Thorn in Micron’s Side](https://www.youtube.com/watch?v=Elq94zFCSUw) | 1 | 1 | 2 | Hidden Gems Investing 播客发布主体 | [查看档案](labs/The%20Motley%20Fool.md) |
| The Washington Post | [Official Website](https://www.washingtonpost.com/) | [Shaun Maguire X Commentary Defending Nvidia C…](https://www.washingtonpost.com/technology/2026/11/12/elon-musk-bill-ackman-online-bots-defend-jensen-huang-online/) | 1 | 1 | 3 | 主流财经科技媒体，报道 2026-11-12 硅谷声援与伪装账号事件 | [查看档案](labs/The%20Washington%20Post.md) |
| 中国科学院高能物理研究所（IHEP CAS） | [IHEP CAS](https://english.ihep.cas.cn/) | [BESIII Experiment Identifies X(2370) as a Glu…](https://english.ihep.cas.cn/nw/han/y26/202608/t20260804_1186878.html) | 1 | 1 | 1 | BEPCII 与 BESIII 实验依托单位官方网站 | [查看档案](labs/%E4%B8%AD%E5%9B%BD%E7%A7%91%E5%AD%A6%E9%99%A2%E9%AB%98%E8%83%BD%E7%89%A9%E7%90%86%E7%A0%94%E7%A9%B6%E6%89%80%EF%BC%88IHEP%20CAS%EF%BC%89.md) |
| 中国科学院（CAS） | [CAS](https://www.cas.cn/) | [中国科学院高能所研究员黄燕萍入选《自然》2026年度十大科学人物](https://www.cas.cn/yw/202612/t20261208_5125840.shtml) | 1 | 1 | 1 | 国家自然科学最高学术机构官方发布平台 | [查看档案](labs/%E4%B8%AD%E5%9B%BD%E7%A7%91%E5%AD%A6%E9%99%A2%EF%BC%88CAS%EF%BC%89.md) |
| 凤凰网科技 | [ifeng](https://tech.ifeng.com/) | [DeepSeek悄悄投了一家机器人新公司](https://tech.ifeng.com/c/8yezQTN7quw) | 1 | 1 | 5 | — | [查看档案](labs/%E5%87%A4%E5%87%B0%E7%BD%91%E7%A7%91%E6%8A%80.md) |
| 投中网（ChinaVenture） | [Media](https://www.chinaventure.com.cn/) | [《梁文锋攒了一个老乡局：老钱花35.5亿上船，但说不上话》（投中网 / 36氪参考原文）](https://eu.36kr.com/zh/p/4061947637699713) | 1 | 1 | 3 | — | [查看档案](labs/%E6%8A%95%E4%B8%AD%E7%BD%91%EF%BC%88ChinaVenture%EF%BC%89.md) |
| 晚点LatePost | [官方网站](https://www.latepost.com/) | [芯片管制收紧， 汽车智驾可能成为第一批受害者](https://mp.weixin.qq.com/s/i9-V0wrEAxgcpVyayGKDuQ) | 1 | 1 | 3 | 与库内既有晚点LatePost主体对齐 | [查看档案](labs/%E6%99%9A%E7%82%B9LatePost.md) |
| 硅谷101 | [YouTube](https://www.youtube.com/@sv101) | [实地探访美国数据中心：抗议者到底在反对什么？ 【101 Explain】](https://www.youtube.com/watch?v=QHU1URoa2JQ) | 1 | 1 | 0 | 硅谷101 官方 YouTube 频道主页。 | [查看档案](labs/%E7%A1%85%E8%B0%B7101.md) |


待补账号入口：SpaceX、Tesla。

arXiv作者索引仅用于按署名检索论文，不能证明同名作者的账号身份。
