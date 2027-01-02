# AI应用与开发工具 · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/AI%E5%BA%94%E7%94%A8%E4%B8%8E%E5%BC%80%E5%8F%91%E5%B7%A5%E5%85%B7/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 99 | 75 | 63 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 133 | 259 | 107 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 8 | 26 | 19 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 41 | 58 | 41 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| 37signals | [Official Site](https://37signals.com/) | [查看档案](companies/37signals.md) |
| @aleximm (X) | [X](https://x.com/aleximm) | [查看档案](companies/%40aleximm%20%28X%29.md) |
| @illscience (X) | [X](https://x.com/illscience) | [查看档案](companies/%40illscience%20%28X%29.md) |
| @OwenColby (X) | [X](https://x.com/OwenColby) | [查看档案](companies/%40OwenColby%20%28X%29.md) |
| @VirtualElena (X) | [X](https://x.com/VirtualElena) | [查看档案](companies/%40VirtualElena%20%28X%29.md) |
| @YODELAGARZA (X) | [X](https://x.com/YODELAGARZA) | [查看档案](companies/%40YODELAGARZA%20%28X%29.md) |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [查看档案](labs/a16z%20YouTube.md) |
| aakaran | [GitHub](https://github.com/aakaran) | [查看档案](companies/aakaran.md) |
| AI + a16z | [Apple Podcasts](https://podcasts.apple.com/us/podcast/ai-a16z/id1740178076) | [查看档案](labs/AI%20%2B%20a16z.md) |
| Alec Flowers | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Flowers%2C+Alec) | [查看档案](people/Alec%20Flowers.md) |
| Alex Heath | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Heath%2C+Alex) | [查看档案](people/Alex%20Heath.md) |
| Anthropic | [Official Site](https://claude.com/) | [查看档案](companies/Anthropic.md) |
| Anthropic | [github](https://github.com/anthropics) | [查看档案](companies/Anthropic.md) |
| Arjun Shukla | [GitHub](https://github.com/arjun988) | [查看档案](people/Arjun%20Shukla.md) |
| BeyondMath | [LinkedIn](https://www.linkedin.com/company/beyondmath/) | [查看档案](companies/BeyondMath.md) |
| BeyondMath | [X (Twitter)](https://x.com/BeyondMathLtd) | [查看档案](companies/BeyondMath.md) |
| Blender Skills | [official\_site](https://blender-skills.vercel.app/) | [查看档案](labs/Blender%20Skills.md) |
| Carolyn Jane Anderson | [arXiv](https://arxiv.org/search/?searchtype=author&query=Anderson%2C+C+J) | [查看档案](people/Carolyn%20Jane%20Anderson.md) |
| Chroma | [Official Site](https://www.trychroma.com/) | [查看档案](companies/Chroma.md) |
| Cognizant | [Official Site](https://www.cognizant.com/) | [查看档案](companies/Cognizant.md) |
| Cosign | [website](https://cosign.co/) | [查看档案](companies/Cosign.md) |
| Deepgram | [web](https://deepgram.com/) | [查看档案](companies/Deepgram.md) |
| Engineering at Meta | [website](https://engineering.fb.com/) | [查看档案](companies/Engineering%20at%20Meta.md) |
| Flow Engineering | [Official Docs](https://docs.flowengineering.com/) | [查看档案](companies/Flow%20Engineering.md) |
| Flow Engineering | [Official Website](https://www.flowengineering.com/) | [查看档案](companies/Flow%20Engineering.md) |
| Flow Engineering | [Official Blog](https://www.flowengineering.com/blog) | [查看档案](companies/Flow%20Engineering.md) |
| Flow Engineering | [LinkedIn](https://www.linkedin.com/company/flowengineer/) | [查看档案](companies/Flow%20Engineering.md) |
| Flow Engineering | [X](https://x.com/flowenghq) | [查看档案](companies/Flow%20Engineering.md) |
| Founders Podcast | [podcast\_rss](https://feeds.megaphone.fm/) | [查看档案](companies/Founders%20Podcast.md) |
| Goodfire | [web](https://www.goodfire.com/) | [查看档案](companies/Goodfire.md) |
| Goodfire | [x](https://x.com/GoodfireAI) | [查看档案](companies/Goodfire.md) |
| Google | [Official Site](https://aistudio.google.com/) | [查看档案](companies/Google.md) |
| Google | [Official Site](https://antigravity.google/) | [查看档案](companies/Google.md) |
| Google | [Official Site](https://blog.google/) | [查看档案](companies/Google.md) |
| Google | [Official Site](https://developers.google.com/) | [查看档案](companies/Google.md) |
| Google | [website](https://developers.googleblog.com/) | [查看档案](companies/Google.md) |
| Google | [Official Site](https://egm.dev/) | [查看档案](companies/Google.md) |
| Google | [GitHub](https://github.com/google) | [查看档案](companies/Google.md) |
| Google | [GitHub](https://github.com/googlecolab) | [查看档案](companies/Google.md) |
| Google | [GitHub](https://github.com/googleworkspace) | [查看档案](companies/Google.md) |
| Google | [Official Site](https://one.google.com/) | [查看档案](companies/Google.md) |
| Google | [Official Site](https://support.google.com/) | [查看档案](companies/Google.md) |
| Hatchery (Clavia, Inc.) | [github](https://github.com/clavia-labs) | [查看档案](companies/Hatchery%20%28Clavia%2C%20Inc.%29.md) |
| Hatchery (Clavia, Inc.) | [website](https://hatchery.build/) | [查看档案](companies/Hatchery%20%28Clavia%2C%20Inc.%29.md) |
| Hatchery (Clavia, Inc.) | [website](https://tardigrade.sh/) | [查看档案](companies/Hatchery%20%28Clavia%2C%20Inc.%29.md) |
| Hello工控 | [wechat](https://mp.weixin.qq.com/) | [查看档案](labs/Hello%E5%B7%A5%E6%8E%A7.md) |
| Herdr | [GitHub](https://github.com/herdrdev) | [查看档案](companies/Herdr.md) |
| Herdr | [Official Site](https://herdr.dev/) | [查看档案](companies/Herdr.md) |
| Horizon Team | [github](https://github.com/horizon-rust) | [查看档案](companies/Horizon%20Team.md) |
| Hyperagent | [机构官网](https://hyperagent.com/) | [查看档案](companies/Hyperagent.md) |
| IDEA研究院 (International Digital Economy Academy) | [arXiv](https://arxiv.org/search/?query=Heung-Yeung+Shum&searchtype=author) | [查看档案](people/IDEA%E7%A0%94%E7%A9%B6%E9%99%A2%20%28International%20Digital%20Economy%20Academy%29.md) |
| Ideogram | [Hugging Face](https://huggingface.co/ideogram-ai) | [查看档案](companies/Ideogram.md) |
| Interconnects | [web](https://www.interconnects.ai/) | [查看档案](companies/Interconnects.md) |
| Invest Like The Best | [YouTube](https://www.youtube.com/@ILTB_Podcast) | [查看档案](companies/Invest%20Like%20The%20Best.md) |
| Jason Liu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Liu%2C+Jason) | [查看档案](people/Jason%20Liu.md) |
| KeyBanc Capital Markets | [website](https://www.key.com/businesses-institutions/industry-expertise/library-saas-resources.html) | [查看档案](companies/KeyBanc%20Capital%20Markets.md) |
| LangChain | [youtube](https://www.youtube.com/@LangChain) | [查看档案](companies/LangChain.md) |
| Lee Marom | [arxiv](https://arxiv.org/search/cs?searchtype=author&query=Marom%2C+L) | [查看档案](people/Lee%20Marom.md) |
| Lex Fridman | [YouTube](https://www.youtube.com/@lexfridman) | [查看档案](companies/Lex%20Fridman.md) |
| Markus J. Buehler | [arxiv](https://arxiv.org/search/cs?searchtype=author&query=Buehler%2C+M+J) | [查看档案](people/Markus%20J.%20Buehler.md) |
| Microsoft | [机构官网](https://www.microsoft.com/en-us/research/) | [查看档案](companies/Microsoft.md) |
| Mohammad Norouzi | [X](https://x.com/mo_norouzi) | [查看档案](people/Mohammad%20Norouzi.md) |
| Montaj | [Web](https://montaj.ag/) | [查看档案](companies/Montaj.md) |
| MoonBit | [Official Site](https://www.moonbitlang.com/) | [查看档案](companies/MoonBit.md) |
| moonbitlang | [GitHub](https://github.com/moonbitlang) | [查看档案](companies/moonbitlang.md) |
| Omarchy | [Official Site](https://omarchy.org/) | [查看档案](companies/Omarchy.md) |
| Orca (@orca\_build) | [X](https://x.com/orca_build) | [查看档案](companies/Orca%20%28%40orca_build%29.md) |
| PhysicsX | [Official Website](https://www.physicsx.ai/) | [查看档案](companies/PhysicsX.md) |
| Pratik Poudel | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Poudel%2C+Pratik) | [查看档案](people/Pratik%20Poudel.md) |
| Qian Lou | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Lou%2C+Qian) | [查看档案](people/Qian%20Lou.md) |
| SaaStr | [website](https://www.saastr.com/) | [查看档案](companies/SaaStr.md) |
| Safran Tech | [Official Website](https://www.safran-group.com/) | [查看档案](companies/Safran%20Tech.md) |
| Shopify | [Official Website](https://www.shopify.com/) | [查看档案](companies/Shopify.md) |
| Sources Podcast | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Podcast%2C+Sources) | [查看档案](people/Sources%20Podcast.md) |
| SpaceX | [SpaceXSI / xAI 官方域](https://x.ai/) | [查看档案](companies/SpaceX.md) |
| Stably AI | [GitHub](https://github.com/stablyai) | [查看档案](companies/Stably%20AI.md) |
| Stably AI (Orca) | [Official Site](https://orca.dev/) | [查看档案](companies/Stably%20AI%20%28Orca%29.md) |
| Stripe Developers | [website](https://stripe.dev/) | [查看档案](companies/Stripe%20Developers.md) |
| Super Rad Company | [Official Site](https://superrad.company/) | [查看档案](companies/Super%20Rad%20Company.md) |
| Surrogate Models | [Official Website](https://surrogatemodels.com/) | [查看档案](companies/Surrogate%20Models.md) |
| Team Beef Studios | [Official Site](https://www.teambeefvr.com/) | [查看档案](companies/Team%20Beef%20Studios.md) |
| The Motley Fool | [youtube](https://www.youtube.com/@motleyfool) | [查看档案](companies/The%20Motley%20Fool.md) |
| The Pragmatic Engineer | [Substack](https://newsletter.pragmaticengineer.com/) | [查看档案](companies/The%20Pragmatic%20Engineer.md) |
| Tushar Nayan | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Nayan%2C+Tushar) | [查看档案](people/Tushar%20Nayan.md) |
| Uber | [Official Site](https://www.uber.com/) | [查看档案](companies/Uber.md) |
| Uber | [Uber Blog](https://www.uber.com/us/en/blog/) | [查看档案](companies/Uber.md) |
| Uber Engineering Blog | [website](https://www.uber.com/blog/) | [查看档案](companies/Uber%20Engineering%20Blog.md) |
| Volupe | [Official Website](https://volupe.com/) | [查看档案](companies/Volupe.md) |
| WhipScribe | [Transcript Archive](https://podcasts.whipscribe.com/) | [查看档案](companies/WhipScribe.md) |
| YC Labs | [GitHub](https://github.com/yc-software) | [查看档案](companies/YC%20Labs.md) |
| Yoko Li | [X](https://x.com/stuffyokodraws) | [查看档案](people/Yoko%20Li.md) |
| Yuede Ji | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Ji%2C+Yuede) | [查看档案](people/Yuede%20Ji.md) |
| Zixuan Wu | [arXiv](https://arxiv.org/search/?searchtype=author&query=Wu%2C+Z) | [查看档案](people/Zixuan%20Wu.md) |
| 智猩猩AI | [wechat](https://mp.weixin.qq.com/) | [查看档案](companies/%E6%99%BA%E7%8C%A9%E7%8C%A9AI.md) |
| 视启未来 (Visincept) | [Official Site](https://visincept.com/) | [查看档案](companies/%E8%A7%86%E5%90%AF%E6%9C%AA%E6%9D%A5%20%28Visincept%29.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @eriktorenberg (X) | [X](https://x.com/eriktorenberg) | [Why AI Has DHH Working 16-Hour Days](https://www.youtube.com/watch?v=TtOoLanFzGw) +3 | 4 | 4 | 2 | — | [查看档案](people/%40eriktorenberg%20%28X%29.md) |
| @joshelman (X) | [X](https://x.com/joshelman) | [Reid Hoffman on How AI Will Reach the Rest of…](https://www.youtube.com/watch?v=-UcrbIE1Mu0) | 1 | 1 | 0 | — | [查看档案](people/%40joshelman%20%28X%29.md) |
| @karpathy (X) | [X](https://x.com/karpathy) | [Creating Luck and Latent Space ft @pragmatice…](https://www.youtube.com/watch?v=yqnEXp6Zsi0) | 1 | 1 | 1 | — | [查看档案](people/%40karpathy%20%28X%29.md) |
| @labenz (X) | [X](https://x.com/labenz) | [AI:AM: GPT-Ada the Discovery Machine, Anthrop…](https://www.cognitiverevolution.ai/ai-am-gpt-ada-the-discovery-machine-anthropic-s-slide-into-rsi-rep-liccardo-wants-pacing-ideas/) | 1 | 1 | 0 | — | [查看档案](people/%40labenz%20%28X%29.md) |
| @melvinjohnsonp (X) | [X](https://x.com/melvinjohnsonp) | [Gemini Is at the Frontier. Now Comes the Prod…](https://a16z.simplecast.com/episodes/gemini-is-at-the-frontier-now-comes-the-product-race-Cw6_WV2g) | 1 | 1 | 0 | — | [查看档案](people/%40melvinjohnsonp%20%28X%29.md) |
| @OfficialLoganK (X) | [X](https://x.com/OfficialLoganK) | [Gemini Is at the Frontier. Now Comes the Prod…](https://a16z.simplecast.com/episodes/gemini-is-at-the-frontier-now-comes-the-product-race-Cw6_WV2g) | 1 | 1 | 0 | — | [查看档案](people/%40OfficialLoganK%20%28X%29.md) |
| @reidhoffman (X) | [X](https://x.com/reidhoffman) | [Reid Hoffman on How AI Will Reach the Rest of…](https://www.youtube.com/watch?v=-UcrbIE1Mu0) | 1 | 1 | 0 | — | [查看档案](people/%40reidhoffman%20%28X%29.md) |
| @steph\_zhang (X) | [X](https://x.com/steph_zhang) | [Where 11 a16z Investors See the Biggest Oppor…](https://www.youtube.com/watch?v=GYrXuzZLoP4) | 1 | 1 | 0 | — | [查看档案](people/%40steph_zhang%20%28X%29.md) |
| @swyx (X) | [X](https://x.com/swyx) | [Creating Luck and Latent Space ft @pragmatice…](https://www.youtube.com/watch?v=yqnEXp6Zsi0) | 1 | 1 | 1 | — | [查看档案](people/%40swyx%20%28X%29.md) |
| Alec Flowers | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Flowers%2C+Alec) | [Run Any Inference Engine in Its Own Container…](https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/) | 1 | 1 | 0 | — | [查看档案](people/Alec%20Flowers.md) |
| Alex Heath | [podcast](https://sources.news/)、[arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Heath%2C+Alex)、[youtube](https://www.youtube.com/@sourcespod) | [We are so early](https://sources.news/p/we-are-so-early) +7 | 8 | 8 | 11 | 发布完整访谈视频与短视频切片 | [查看档案](people/Alex%20Heath.md) |
| Ali Ghodsi | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Ali%20Ghodsi.md) |
| Andrew Mager | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Andrew%20Mager.md) |
| Anish Acharya | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Anish%20Acharya.md) |
| Arjun Guha | [arXiv](https://arxiv.org/search/?searchtype=author&query=Guha%2C+A) | [The Best Programming Language for Tokenmaxxin…](https://arxiv.org/abs/2607.22807) | 1 | 1 | 1 | Arjun Guha, Northeastern University | [查看档案](people/Arjun%20Guha.md) |
| Arjun Kumar | [x](https://x.com/arjunkmrm) | [The bitter lesson for agent memory](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) | 1 | 1 | 1 | 作者 X 主页 | [查看档案](people/Arjun%20Kumar.md) |
| Arjun Shukla | [GitHub](https://github.com/arjun988) | [arjun988/blender-skills: 95 Specialized Skill…](https://github.com/arjun988/blender-skills) +2 | 1 | 3 | 1 | 开源 3D 技术美术技能包 blender-skills 与决策引擎 Kev 作者 | [查看档案](people/Arjun%20Shukla.md) |
| Barry McCardel | [X](https://x.com/barrald) | [A new era for Hex, and data](https://hex.tech/blog/hex-new-era/) | 1 | 1 | 2 | • Hex联合创始人兼CEO，前Palantir前线部署工程师。 • 主导推翻6年架构重写4.0，提出一切皆代码。 • 指出AI数据散乱与传… | [查看档案](people/Barry%20McCardel.md) |
| Benedict Evans | — | 待补 | 1 | 0 | 0 | — | [查看档案](people/Benedict%20Evans.md) |
| Bertie Vidgen | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Vidgen%2C+Bertie) | [The AI Consumer Index (ACE, arXiv:2512.04921)…](https://arxiv.org/abs/2512.04921) +1 | 1 | 2 | 6 | — | [查看档案](people/Bertie%20Vidgen.md) |
| Brendan Falk | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Brendan%20Falk.md) |
| Brendan Foody | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Foody%2C+Brendan) | [The AI Consumer Index (ACE, arXiv:2512.04921)…](https://arxiv.org/abs/2512.04921) +1 | 1 | 2 | 6 | Mercor 联合创始人兼 CEO（Thiel Fellow），主导收购 Deeptune 与 Sepal AI，并个人参投 Agent 代… | [查看档案](people/Brendan%20Foody.md) |
| Carolyn Jane Anderson | [arXiv](https://arxiv.org/search/?searchtype=author&query=Anderson%2C+C+J) | [The Best Programming Language for Tokenmaxxin…](https://arxiv.org/abs/2607.22807) | 1 | 1 | 1 | Carolyn Jane Anderson, Wellesley College | [查看档案](people/Carolyn%20Jane%20Anderson.md) |
| Charlie Holtz | [X](https://x.com/charlieholtz) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | Conductor (Melty Labs) 联合创始人兼 CEO，2026年11月率团队加入 Meta Superintelligence… | [查看档案](people/Charlie%20Holtz.md) |
| cubk | [github](https://github.com/cubk1) | [别他妈使用 Rust 重写 Minecraft 的东西了](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm) | 1 | 1 | 3 | 独立开发者与逆向工程师，个人站点 cubk.cn，GitHub 353 followers | [查看档案](people/cubk.md) |
| Daniel Balsam | [x](https://x.com/DanJBalsam) | [Do AI Models Know When They’re Cheating? — Da…](https://latent.space/p/goodfire-2/) | 1 | 1 | 0 | Goodfire 联合创始人兼 CTO 官方 X 账号 | [查看档案](people/Daniel%20Balsam.md) |
| Dave Rensin | [Medium](https://medium.com/@drensin) | [EGM Architecture & System Lifecycle (docs/des…](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md) | 1 | 1 | 2 | 发表 EGM 原型理念文章并署名仓库系统架构文档 | [查看档案](people/Dave%20Rensin.md) |
| David George | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=George%2C+David) | [The a16z Show: The \$1 Trillion AI Buildout (S…](https://a16z.com/podcasts/a16z-podcast/the-1-trillion-ai-buildout-state-of-markets) | 1 | 1 | 2 | — | [查看档案](people/David%20George.md) |
| David Haber | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/David%20Haber.md) |
| David Heinemeier Hansson (DHH) | [Official Site](https://dhh.dk/) | [Omacom Foundation launches with \$24 million](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/) | 1 | 1 | 2 | DHH 官方主页 | [查看档案](people/David%20Heinemeier%20Hansson%20%28DHH%29.md) |
| David Heinemeier Hansson (HEY World) | [Official Site](https://world.hey.com/dhh) | [Over my dead pencil](https://world.hey.com/dhh/over-my-dead-pencil-fb0f3647) +2 | 1 | 3 | 2 | DHH 一手博文 | [查看档案](people/David%20Heinemeier%20Hansson%20%28HEY%20World%29.md) |
| David Senra | [web\_search\_only](https://www.davidsenra.com/)、[rss](https://feeds.megaphone.fm/david-senra)、[YouTube](https://www.youtube.com/@davidsenra)、[X](https://x.com/davidsenra) | [Brian Armstrong, Coinbase - David Senra](https://www.davidsenra.com/episode/brian-armstrong) +4 | 3 | 5 | 5 | David Senra 节目可自动采集 RSS 源 发布 Why Great Founders Obsess Over Every Doll… | [查看档案](people/David%20Senra.md) |
| Deepak Dhanak | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Deepak%20Dhanak.md) |
| Diana Hu | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Diana%20Hu.md) |
| Diogo Almeida | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Diogo%20Almeida.md) |
| Fabrizio Serafini | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Fabrizio%20Serafini.md) |
| ffroliva | [GitHub](https://github.com/ffroliva) | [ffroliva/gflow-cli README](https://raw.githubusercontent.com/ffroliva/gflow-cli/main/README.md) | 1 | 1 | 2 | MIT 协议独立第三方作者 | [查看档案](people/ffroliva.md) |
| Flesymeb (Haoyang Yan) | [GitHub](https://github.com/Flesymeb) | [GitHub - Flesymeb/HarnessOfHarness: Multi-Day…](https://github.com/Flesymeb/HarnessOfHarness) +1 | 1 | 2 | 3 | 项目页归属账户 | [查看档案](people/Flesymeb%20%28Haoyang%20Yan%29.md) |
| Frederick P. Brooks, Jr. | [高校学术主页](https://www.cs.unc.edu/~brooks/) | [No Silver Bullet — Essence and Accident in So…](https://worrydream.com/refs/Brooks_1986_-_No_Silver_Bullet.pdf) | 1 | 1 | 0 | 论文唯一作者，北卡罗来纳大学教堂山分校计算机科学教授。 | [查看档案](people/Frederick%20P.%20Brooks%2C%20Jr..md) |
| Gergely Orosz | [YouTube](https://www.youtube.com/@pragmaticengineer) | [How Anthropic builds software in 2026 with Ka…](https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in) | 1 | 1 | 3 | The Pragmatic Engineer 创始人兼播客主持人 | [查看档案](people/Gergely%20Orosz.md) |
| Grant Gurvis | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Grant%20Gurvis.md) |
| Greg Isenberg | [YouTube](https://www.youtube.com/@GregIsenberg) | [\$100M ARR Founder: The Next Big AI Opportunit…](https://www.youtube.com/watch?v=st61aKW8P5A) | 1 | 1 | 2 | • Late Checkout CEO，曾创办5by与Islands。 • 5by售予StumbleUpon，Islands售予WeWork… | [查看档案](people/Greg%20Isenberg.md) |
| Guillermo Rauch | [个人主页](https://rauchg.com/) | [Vercel CEO: How 1 Person + AI Agents Could Bu…](https://www.youtube.com/watch?v=W9YfKZaK7KI) | 1 | 1 | 4 | • Vercel创始人兼CEO，阿根廷籍工程师。 • 创办Next.js、Socket.io与Mongoose。 • 主张自驱动基础设施与后… | [查看档案](people/Guillermo%20Rauch.md) |
| Haoyang Yan (闫浩扬) | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Haoyang%20Yan%20%28%E9%97%AB%E6%B5%A9%E6%89%AC%29.md) |
| Harrison Chase | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Harrison%20Chase.md) |
| Hongbo Zhang (bobzhang) | [GitHub](https://github.com/bobzhang) | [MoonBit vs Rust: AI Agent Token Efficiency on…](https://github.com/bobzhang/minisql-moonbit-vs-rust) +2 | 1 | 3 | 3 | IDEA 研究院基础软件中心首席科学家、MoonBit 项目负责人。 | [查看档案](people/Hongbo%20Zhang%20%28bobzhang%29.md) |
| Howie Liu | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Howie%20Liu.md) |
| IDEA研究院 (International Digital Economy Academy) | [arXiv](https://arxiv.org/search/?query=Heung-Yeung+Shum&searchtype=author) | [SWE-AGI: Benchmarking Specification-Driven So…](https://arxiv.org/abs/2602.09447) | 1 | 1 | 3 | 粤港澳大湾区数字经济研究院（IDEA），由沈向洋任创院理事长、郑立中任院长兼首席科学家。 | [查看档案](people/IDEA%E7%A0%94%E7%A9%B6%E9%99%A2%20%28International%20Digital%20Economy%20Academy%29.md) |
| Ivan Zhao | [x](https://x.com/ivanhzhao) | [The Next Era of Notion](https://www.notion.com/blog/the-next-era-of-notion) | 1 | 1 | 3 | — | [查看档案](people/Ivan%20Zhao.md) |
| Jacob Sansbury | [website](https://workbyjacob.com/) | [Entities: The New Work & Written for Readers …](https://workbyjacob.com/thoughts/entities) | 1 | 1 | 3 | Spawn 创始人兼 CEO 个人一手写作与工程记录主站 | [查看档案](people/Jacob%20Sansbury.md) |
| Jason Jingzhou Liu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Liu%2C+Jason+Jingzhou) | [Detecting and Mitigating Query-Based System P…](https://arxiv.org/abs/2610.36295v1) | 1 | 1 | 0 | — | [查看档案](people/Jason%20Jingzhou%20Liu.md) |
| Jason Lemkin | [X](https://x.com/jasonlk) | [KeyBanc's 2026 AI x Software Survey: 24% Medi…](https://www.saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product/) | 1 | 1 | 3 | — | [查看档案](people/Jason%20Lemkin.md) |
| Jason Liu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Liu%2C+Jason) | [Detecting and Mitigating Query-Based System P…](https://arxiv.org/abs/2610.36295v1) | 1 | 1 | 0 | — | [查看档案](people/Jason%20Liu.md) |
| Jason Varbedian | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Jason%20Varbedian.md) |
| John Carmack | [X](https://x.com/ID_AA_Carmack) | [John Carmack (@ID\_AA\_Carmack)：愿为 Team Beef VR…](https://x.com/ID_AA_Carmack/status/2075319665564234012) | 1 | 1 | 2 | Keen Technologies 创始人，前 Oculus VR CTO、Meta Consulting CTO 及 id Softwar… | [查看档案](people/John%20Carmack.md) |
| Josh Elman | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Josh%20Elman.md) |
| Josh France | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Josh%20France.md) |
| Julian Marx | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Julian%20Marx.md) |
| Justine Moore | [X](https://x.com/venturetwins) | [AI, Design, and the Power of Open Models (AI …](https://a16z.com/podcast/ai-design-and-the-power-of-open-models/) | 1 | 1 | 3 | a16z AI Partner | [查看档案](people/Justine%20Moore.md) |
| Karri Saarinen | [x](https://x.com/karrisaarinen) | [Why is quality so rare?](https://linear.app/now/why-is-quality-so-rare) | 1 | 1 | 3 | — | [查看档案](people/Karri%20Saarinen.md) |
| Katelyn Lesse | [website](https://www.katelynlesse.com/) | [What the CPU shortage means for software team…](https://www.katelynlesse.com/blog/cpu-shortage-software-teams) +1 | 1 | 2 | 3 | Anthropic Claude Platform 工程负责人 | [查看档案](people/Katelyn%20Lesse.md) |
| Lauren Tan | [X (Twitter)](https://x.com/poteto) | [pstack: Agent Skills & /poteto-mode Playbook …](https://raw.githubusercontent.com/cursor/plugins/main/pstack/README.md) | 1 | 1 | 2 | SpaceXSI Grok Bot 核心工程师，前 Cursor、Netflix、Meta 及 React 核心团队成员，pstack 作者… | [查看档案](people/Lauren%20Tan.md) |
| Lee Marom | [arxiv](https://arxiv.org/search/cs?searchtype=author&query=Marom%2C+L) | [FormalGen: Agentic formalization and verifica…](https://arxiv.org/abs/2611.41809) | 1 | 1 | 2 | MIT CEE 研究员，FormalGen 框架主要作者与软件实现者 | [查看档案](people/Lee%20Marom.md) |
| Ludovic Marie | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Ludovic%20Marie.md) |
| Markus J. Buehler | [arxiv](https://arxiv.org/search/cs?searchtype=author&query=Buehler%2C+M+J) | [FormalGen: Agentic formalization and verifica…](https://arxiv.org/abs/2611.41809) | 1 | 1 | 2 | MIT 教授，LAMM 实验室负责人 | [查看档案](people/Markus%20J.%20Buehler.md) |
| Michael Chiang | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Michael%20Chiang.md) |
| Mihail Eric | [website](https://www.mihaileric.com/)、[x](https://x.com/mihail_eric)、[github](https://github.com/mihail911) | [mihail911/modern-software-dev-assignments (Fa…](https://github.com/mihail911/modern-software-dev-assignments) +1 | 1 | 2 | 4 | Stanford CS146S 主讲人、Monaco Head of AI、前 Storia AI 联合创始人及 Amazon Alexa … | [查看档案](people/Mihail%20Eric.md) |
| Mohammad Norouzi | [X](https://x.com/mo_norouzi) | [AI, Design, and the Power of Open Models (AI …](https://a16z.com/podcast/ai-design-and-the-power-of-open-models/) | 1 | 1 | 3 | Ideogram 联合创始人兼 CEO | [查看档案](people/Mohammad%20Norouzi.md) |
| Neil Ashton | [arXiv Author Index](https://arxiv.org/search/physics?searchtype=author&query=Ashton%2C+N) | [DrivAerML: High-Fidelity Computational Fluid …](https://arxiv.org/abs/2408.11969) | 1 | 1 | 3 | 汽车外流场高保真公开数据集 DrivAerML（arXiv:2408.11969）第一作者。 | [查看档案](people/Neil%20Ashton.md) |
| Noah Ziems | [Personal Blog](https://noahziems.com/)、[GitHub](https://github.com/Ziems) | [Hierarchical Map Reduce for Trace Science](https://noahziems.com/trace-science) +1 | 1 | 2 | 2 | Resident @ Laude Institute，前 MIT CSAIL，Notre Dame 博士，DSPy 核心贡献者 维护 Zie… | [查看档案](people/Noah%20Ziems.md) |
| Oliver Newth | [GitHub](https://github.com/n3wth) | [google/elephant-goldfish-model Repository & R…](https://github.com/google/elephant-goldfish-model) | 1 | 1 | 2 | EGM 开源仓库核心维护者 | [查看档案](people/Oliver%20Newth.md) |
| Olivia Koshy | [个人主页](https://oliviakoshy.com/) | [Introducing Hex 4.0](https://hex.tech/blog/introducing-hex-4-0/) | 1 | 1 | 2 | • Hex产品主管，主导Hex AI与核心分析产品。 • 毕业于UC Berkeley，曾创办ML@Berkeley。 • 主笔Hex 4.… | [查看档案](people/Olivia%20Koshy.md) |
| Ovais Tariq (@ovaistariq) | [X](https://x.com/ovaistariq) | [Dropbox \$350M Acquisition of Tigris Data, DBX…](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) | 1 | 1 | 8 | • Tigris Data联合创始人兼CEO，前Uber存储平台工程负责人。 • 主导研发基于FoundationDB与不可变日志的全球分布… | [查看档案](people/Ovais%20Tariq%20%28%40ovaistariq%29.md) |
| Pari Singh | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Pari%20Singh.md) |
| Philipp Schmid | [Official Site](https://www.philschmid.de/)、[X](https://x.com/_philschmid) | [How my context engineering changed for Gemini…](https://www.philschmid.de/gemini-4-neon-context-engineering) +1 | 1 | 2 | 3 | Philipp Schmid 个人博客与 Context Engineering 一手文章发布站 Philipp Schmid 官方 X 账… | [查看档案](people/Philipp%20Schmid.md) |
| Pratik Poudel | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Poudel%2C+Pratik) | [Detecting and Mitigating Query-Based System P…](https://arxiv.org/abs/2610.36295v1) | 1 | 1 | 0 | — | [查看档案](people/Pratik%20Poudel.md) |
| Qian Lou | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Lou%2C+Qian) | [Detecting and Mitigating Query-Based System P…](https://arxiv.org/abs/2610.36295v1) | 1 | 1 | 0 | — | [查看档案](people/Qian%20Lou.md) |
| Quentin Clark | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Quentin%20Clark.md) |
| Raghu Raghuram | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Raghuram%2C+Raghu) | [The a16z Show: The \$1 Trillion AI Buildout (S…](https://a16z.com/podcasts/a16z-podcast/the-1-trillion-ai-buildout-state-of-markets) | 1 | 1 | 2 | — | [查看档案](people/Raghu%20Raghuram.md) |
| Rahul Shingala | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Rahul%20Shingala.md) |
| Regan Bell | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Regan%20Bell.md) |
| Sam Padilla (@theSamPadilla) | [GitHub](https://github.com/theSamPadilla) | [theSamPadilla/montaj: README & 2026-11-27 Ren…](https://github.com/theSamPadilla/montaj) | 1 | 1 | 3 | — | [查看档案](people/Sam%20Padilla%20%28%40theSamPadilla%29.md) |
| Sarah Wang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Wang%2C+Sarah) | [The a16z Show: The \$1 Trillion AI Buildout (S…](https://a16z.com/podcasts/a16z-podcast/the-1-trillion-ai-buildout-state-of-markets) | 1 | 1 | 2 | — | [查看档案](people/Sarah%20Wang.md) |
| Sasha Sheng | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Sasha%20Sheng.md) |
| Shuyue Hu (胡舒悦) | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Shuyue%20Hu%20%28%E8%83%A1%E8%88%92%E6%82%A6%29.md) |
| SolidBoris | [Official Site](https://solidboris.com/) | [Dassault Systèmes Will Charge for AI by Usage…](https://solidboris.com/our-blog/tpost/solidworks-ai-pricing) | 1 | 1 | 2 | • CADChain 联合创始人运营的 SOLIDWORKS 许可与数据治理商业博客。 • 追踪达索系统 Blue Tokens、3DEXP… | [查看档案](people/SolidBoris.md) |
| Sources Podcast | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Podcast%2C+Sources) | [AI CEO says agents can do the work of 10 extr…](https://www.youtube.com/shorts/vHfFV46xFJQ) | 1 | 1 | 0 | — | [查看档案](people/Sources%20Podcast.md) |
| Steven Sinofsky | — | 待补 | 1 | 0 | 0 | — | [查看档案](people/Steven%20Sinofsky.md) |
| swyxio | [GitHub](https://github.com/swyxio) | [Creating Luck and Latent Space ft @pragmatice…](https://www.youtube.com/watch?v=yqnEXp6Zsi0) | 1 | 1 | 1 | — | [查看档案](people/swyxio.md) |
| Sydney Runkle | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Sydney%20Runkle.md) |
| Tuhin Srivastava | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Tuhin%20Srivastava.md) |
| Tushar Nayan | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Nayan%2C+Tushar) | [Detecting and Mitigating Query-Based System P…](https://arxiv.org/abs/2610.36295v1) | 1 | 1 | 0 | — | [查看档案](people/Tushar%20Nayan.md) |
| Uday Kiran Medisetty | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Uday%20Kiran%20Medisetty.md) |
| unknowbug | [github](https://github.com/unknowbug) | [CoreSwap: We took the 'Java' out of Minecraft…](https://github.com/unknowbug/CoreSwap) | 1 | 1 | 3 | CoreSwap 项目发起者 | [查看档案](people/unknowbug.md) |
| Vishal Virani | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Vishal%20Virani.md) |
| Yoko Li | [X](https://x.com/stuffyokodraws)、[Substack](https://substack.com/@stuffyokodraws) | [AI, Design, and the Power of Open Models (AI …](https://a16z.com/podcast/ai-design-and-the-power-of-open-models/) +1 | 2 | 2 | 3 | a16z Partner，聚焦开发者与创意工具 | [查看档案](people/Yoko%20Li.md) |
| Yuede Ji | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Ji%2C+Yuede) | [Detecting and Mitigating Query-Based System P…](https://arxiv.org/abs/2610.36295v1) | 1 | 1 | 0 | — | [查看档案](people/Yuede%20Ji.md) |
| Zixuan Wu | [arXiv](https://arxiv.org/search/?searchtype=author&query=Wu%2C+Z) | [The Best Programming Language for Tokenmaxxin…](https://arxiv.org/abs/2607.22807) | 1 | 1 | 1 | Zixuan Wu, Northeastern University | [查看档案](people/Zixuan%20Wu.md) |
| 海伦子Hellen (@peng\_hellen) | [X](https://x.com/peng_hellen) | [商业太空只买 SpaceX 就够了吗？SpaceX/RKLB/PL 2026总结](https://www.youtube.com/watch?v=KBxOYF-Vc9c) | 1 | 1 | 1 | — | [查看档案](people/%E6%B5%B7%E4%BC%A6%E5%AD%90Hellen%20%28%40peng_hellen%29.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 37signals | [Official Site](https://37signals.com/) | [Over my dead pencil](https://world.hey.com/dhh/over-my-dead-pencil-fb0f3647) +1 | 1 | 2 | 2 | Basecamp / HEY 开发主体 | [查看档案](companies/37signals.md) |
| @aleximm (X) | [X](https://x.com/aleximm) | [Gemini Is at the Frontier. Now Comes the Prod…](https://a16z.simplecast.com/episodes/gemini-is-at-the-frontier-now-comes-the-product-race-Cw6_WV2g) | 1 | 1 | 0 | — | [查看档案](companies/%40aleximm%20%28X%29.md) |
| @illscience (X) | [X](https://x.com/illscience) | [Gemini Is at the Frontier. Now Comes the Prod…](https://a16z.simplecast.com/episodes/gemini-is-at-the-frontier-now-comes-the-product-race-Cw6_WV2g) | 1 | 1 | 0 | — | [查看档案](companies/%40illscience%20%28X%29.md) |
| @OwenColby (X) | [X](https://x.com/OwenColby) | [Where 11 a16z Investors See the Biggest Oppor…](https://www.youtube.com/watch?v=GYrXuzZLoP4) | 1 | 1 | 0 | — | [查看档案](companies/%40OwenColby%20%28X%29.md) |
| @VirtualElena (X) | [X](https://x.com/VirtualElena) | [Where 11 a16z Investors See the Biggest Oppor…](https://www.youtube.com/watch?v=GYrXuzZLoP4) | 1 | 1 | 0 | — | [查看档案](companies/%40VirtualElena%20%28X%29.md) |
| @YODELAGARZA (X) | [X](https://x.com/YODELAGARZA) | [Where 11 a16z Investors See the Biggest Oppor…](https://www.youtube.com/watch?v=GYrXuzZLoP4) | 1 | 1 | 0 | — | [查看档案](companies/%40YODELAGARZA%20%28X%29.md) |
| aakaran | [GitHub](https://github.com/aakaran) | [Finetuning with Sampling: Can SFT Learn Witho…](https://www.youtube.com/watch?v=otiXuaf4XoA) | 1 | 1 | 1 | — | [查看档案](companies/aakaran.md) |
| ABB | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/ABB.md) |
| Akamai | [Official Website](https://www.akamai.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) +2 | 2 | 3 | 8 | — | [查看档案](companies/Akamai.md) |
| Amazon Web Services (AWS) | [Official Site](https://aws.amazon.com/) | [Amazon and Instinct partner to make agentic s…](https://www.aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping) | 1 | 1 | 0 | — | [查看档案](companies/Amazon%20Web%20Services%20%28AWS%29.md) |
| AMD | [web](https://www.amd.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | — | [查看档案](companies/AMD.md) |
| Anduril | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Anduril.md) |
| Anthropic | [github](https://github.com/anthropics)、[网站](https://www.anthropic.com/)、[Official Site](https://claude.com/) | [Akamai Q3 2026 Form 10-Q & Financial Results:…](https://www.akamai.com/newsroom/press-release/akamai-reports-third-quarter-2026-financial-results) +19 | 16 | 20 | 20 | 与库内既有 Anthropic 主体一致 Claude 官方入口 | [查看档案](companies/Anthropic.md) |
| Arda Industries | [LinkedIn](https://www.linkedin.com/company/arda-industries/) | [Arda Industries – AI for Manufacturing](https://arda.ai/) | 1 | 1 | 3 | • 制造业AI助手，把设计转为可产工艺。 • 案例披露Anduril部署。 • CNBC称2026-10融资\$230m，估值\$1.5b。 | [查看档案](companies/Arda%20Industries.md) |
| AspenTech | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/AspenTech.md) |
| AVEVA | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/AVEVA.md) |
| Bending Spoons | [web](https://investors.bendingspoons.com/) | [Bending Spoons S.p.A. Form 6-K Ex-99.1: Compl…](https://www.sec.gov/Archives/edgar/data/2004711/000200471126000013/bsp_ex99-1.htm) +1 | 1 | 2 | 1 | — | [查看档案](companies/Bending%20Spoons.md) |
| Betterment | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Betterment.md) |
| BeyondMath | [Official Website](https://beyondmath.com/)、[Developer Blog](https://blog.beyondmath.com/)、[Physics Factory Platform](https://physicsfactory.beyondmath.com/)、[X (Twitter)](https://x.com/BeyondMathLtd)、[LinkedIn](https://www.linkedin.com/company/beyondmath/) | [Cadgen2: Generating and Solving a 50-Variant …](https://blog.beyondmath.com/posts/20260919-cadgen2-tablet-variant-study/) +3 | 1 | 4 | 3 | 英国伦敦生成式物理与 AI CAE 软件公司（2022 年由 Alan Patterson 与 Darren Garvey 创立），研发 P… | [查看档案](companies/BeyondMath.md) |
| Broccoli | [FinanceWire / Webdisclosure（分发）](https://broccoli.com/)、[Official Site](https://www.broccoli.com/) | [Broccoli Raises \$52M Led by Khosla Ventures t…](https://www.webdisclosure.com/press-release/broccoli-raises-52m-led-by-khosla-ventures-to-help-home-services-businesses-book-more-jobs-and-keep-customers-So2mNmsdWQy) +1 | 1 | 2 | 3 | • 家庭服务商AI语音接待与预约代理。 • 覆盖HVAC、屋顶、光伏、清洁等场景。 • 新闻稿称1500+企业使用；融资\$52m，估值未披… | [查看档案](companies/Broccoli.md) |
| By Crux | [Web](https://bycrux.com/) | [theSamPadilla/montaj: README & 2026-11-27 Ren…](https://github.com/theSamPadilla/montaj) | 1 | 1 | 3 | — | [查看档案](companies/By%20Crux.md) |
| Chroma | [Official Site](https://www.trychroma.com/) | [Context Rot: How Increasing Input Tokens Impa…](https://www.trychroma.com/research/context-rot) | 1 | 1 | 2 | Chroma 官网主入口 | [查看档案](companies/Chroma.md) |
| Circleback | [Official Site](https://circleback.ai/) | [Circleback raises \$2.5M in seed funding](https://circleback.ai/blog/seed-funding) +4 | 1 | 5 | 3 | Circleback 官方主站 | [查看档案](companies/Circleback.md) |
| Cloudflare | [Official Site](https://www.cloudflare.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) +1 | 2 | 2 | 13 | 全球边缘网络与 Serverless 执行云平台，旗下 Cloudflare R2 主打 \$0.015/GB/月零出口费对象存储。 | [查看档案](companies/Cloudflare.md) |
| Cognite | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Cognite.md) |
| Cognition | [Official Site](https://cognition.com/) | [Do it all with Devin: Announcing our Series E](https://cognition.com/blog/series-e) +19 | 4 | 20 | 8 | Cognition AI 官方技术博客与产品主站 | [查看档案](companies/Cognition.md) |
| Cognizant | [Official Site](https://www.cognizant.com/) | [Cognizant and Cognition put autonomous AI eng…](https://news.cognizant.com/2026-09-23-Cognizant-and-Cognition-put-autonomous-AI-engineering-into-production-at-Odyssey-Logistics,-with-a-37-percent-net-cost-saving) | 1 | 1 | 3 | IT 服务集成商，与 Cognition 合作培训超 3,000 名员工并主导 Odyssey Logistics 交付 | [查看档案](companies/Cognizant.md) |
| Conductor (Melty Labs) | [Official Site](https://conductor.build/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | AI 编程多 Agent 并行编排客户端开发商（YC S24），2026年3月完成 Spark 与 Matrix 领投的 2,200 万美元… | [查看档案](companies/Conductor%20%28Melty%20Labs%29.md) |
| Cosign | [website](https://cosign.co/) | [High taste companies \| Cosign](https://cosign.co/) | 1 | 1 | 3 | — | [查看档案](companies/Cosign.md) |
| Cursor (Anysphere) | [GitHub](https://github.com/cursor)、[Official Site](https://www.cursor.com/)、[Official Site](https://cursor.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) +2 | 3 | 3 | 9 | SpaceX 于 2026 年 8 月收购的 AI 编程平台，托管 pstack 官方插件代码库。 头部 AI 原生代码编辑器与云端后台 A… | [查看档案](companies/Cursor%20%28Anysphere%29.md) |
| Dassault Systèmes | [Official Website](https://www.3ds.com/)、[Investor Relations](https://investor.3ds.com/)、[SOLIDWORKS Product Website](https://www.solidworks.com/)、[SOLIDWORKS Official Blog](https://blogs.solidworks.com/) | [Virtual Companion Units (Blue Tokens) Pricing…](https://www.3ds.com/store/blue-tokens) +4 | 2 | 5 | 5 | • 全球工业软件与虚拟孪生龙头（DSY.PA），截至 2026 年服务超 39 万企业客户。 • 2026 CMD 确立 3D UNIV+R… | [查看档案](companies/Dassault%20Syst%C3%A8mes.md) |
| Databricks | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Databricks.md) |
| Daytona | [Official Site](https://www.daytona.io/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | 专注亚百毫秒级（\<100ms）AI Agent 专用代码执行沙盒基础设施，2026年10月完成 FirstMark 领投的 6,000 万… | [查看档案](companies/Daytona.md) |
| DCVC | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/DCVC.md) |
| Deepgram | [web](https://deepgram.com/) | [The Future of Computing Is a Conversation — K…](https://latent.space/p/dailygram/) | 1 | 1 | 3 | 收购 Daily 并将 Pipecat 纳入开源生态 | [查看档案](companies/Deepgram.md) |
| Dropbox | [Official Site](https://www.dropbox.com/) | [Dropbox \$350M Acquisition of Tigris Data, DBX…](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) +5 | 5 | 6 | 8 | — | [查看档案](companies/Dropbox.md) |
| E2B | [Official Site](https://e2b.dev/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | 开源 AI Agent 云端代码执行沙盒标准制定者（基于 AWS Firecracker 实现 150ms 极速启动完整 Linux Mic… | [查看档案](companies/E2B.md) |
| Emmi AI | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Emmi%20AI.md) |
| Engineering at Meta | [website](https://engineering.fb.com/) | [How Meta Used AI to Map Tribal Knowledge in L…](https://engineering.fb.com/2026/04/06/developer-tools/how-meta-used-ai-to-map-tribal-knowledge-in-large-scale-data-pipelines/) | 1 | 1 | 3 | — | [查看档案](companies/Engineering%20at%20Meta.md) |
| Factory | [official\_site](https://factory.com/) | [Factory \| Agent-Native Software Development](https://factory.com/) +8 | 1 | 9 | 3 | — | [查看档案](companies/Factory.md) |
| Fal (fal.ai) | [Company Official Site](https://fal.ai/) | [Dropbox \$350M Acquisition of Tigris Data, DBX…](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) | 1 | 1 | 8 | AI 生成式媒体推理基础设施与 Serverless 云平台 | [查看档案](companies/Fal%20%28fal.ai%29.md) |
| Figma | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Figma.md) |
| Fisher Controls | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Fisher%20Controls.md) |
| Flow Engineering | [Official Website](https://www.flowengineering.com/)、[Official Docs](https://docs.flowengineering.com/)、[Official Blog](https://www.flowengineering.com/blog)、[X](https://x.com/flowenghq)、[LinkedIn](https://www.linkedin.com/company/flowengineer/) | [Waterfall → Iterative → Agentic: Our new hand…](https://www.flowengineering.com/blog/ai-handbook) +4 | 2 | 5 | 5 | 官方产品与客户案例主页 集中记录 Systems Graph、FLOW.md Skills、Automations API、Branchin… | [查看档案](companies/Flow%20Engineering.md) |
| Founders Podcast | [podcast\_rss](https://feeds.megaphone.fm/) | [Brian Armstrong, Coinbase - David Senra](https://www.davidsenra.com/episode/brian-armstrong) +1 | 2 | 2 | 4 | — | [查看档案](companies/Founders%20Podcast.md) |
| GC AI | [Official Site](https://gc.ai/) | [GC AI Raises \$60 Million Series B to Give Eve…](https://gc.ai/blog/gc-ai-raises-60-million-series-b-to-give-every-company-a-legal-advantage) +6 | 1 | 7 | 2 | 聚焦企业内部法务团队的 Legal AI 工作台，由 Cecilia Ziniti 与 Bardia Pourvakil 于 2023-11… | [查看档案](companies/GC%20AI.md) |
| GoEngineer | [Official Website](https://www.goengineer.com/) | [SOLIDWORKS AI Blue Tokens - FAQ (GoEngineer)](https://www.goengineer.com/blog/solidworks-ai-blue-tokens-faq) | 1 | 1 | 3 | 负责企业级 SOLIDWORKS 许可与 Blue Tokens 线下/企业租户交付。 | [查看档案](companies/GoEngineer.md) |
| Goodfire | [web](https://www.goodfire.com/)、[x](https://x.com/GoodfireAI) | [Do AI Models Know When They’re Cheating? — Da…](https://latent.space/p/goodfire-2/) | 1 | 1 | 0 | 受访公司 Goodfire 官网 Goodfire 官方 X 账号 | [查看档案](companies/Goodfire.md) |
| Google | [GitHub](https://github.com/google)、[Official Site](https://egm.dev/)、[Official Site](https://blog.google/)、[Official Site](https://one.google.com/)、[Official Site](https://support.google.com/)、[Official Site](https://developers.google.com/)、[Official Site](https://aistudio.google.com/)、[Official Site](https://antigravity.google/)、[website](https://developers.googleblog.com/)、[GitHub](https://github.com/googlecolab)、[GitHub](https://github.com/googleworkspace) | [Google AI plans with cloud storage](https://one.google.com/about/google-ai-plans/) +17 | 3 | 18 | 7 | Google 官方开源组织账号 EGM 官网 Google 官方发布与产品进展信源 Google One 订阅服务入口 Google Hel… | [查看档案](companies/Google.md) |
| Harvey | [机构官网](https://www.harvey.ai/) | [How Harvey is Building a Frontier Marketing O…](https://www.harvey.ai/blog/how-harvey-is-building-a-frontier-marketing-org) | 1 | 1 | 2 | • 法律与专业服务AI，客户是律所与企业法务。 • 覆盖合同、尽调、合规、研究与工作流。 • 官网披露融资\$550m，估值\$15.5b。 | [查看档案](companies/Harvey.md) |
| Hatchery | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Hatchery.md) |
| Hatchery (Clavia, Inc.) | [website](https://hatchery.build/)、[github](https://github.com/clavia-labs)、[website](https://tardigrade.sh/) | [clavia-labs/agent-memory-benchmarks](https://github.com/clavia-labs/agent-memory-benchmarks) +2 | 1 | 3 | 1 | 官网主页 GitHub 官方组织 框架文档站 | [查看档案](companies/Hatchery%20%28Clavia%2C%20Inc.%29.md) |
| Hercules | [Official Site](https://hercules.app/) | [Hercules raises \$41M Series A led by General …](https://hercules.app/blog/series-a) +5 | 1 | 6 | 2 | 企业官网主入口 | [查看档案](companies/Hercules.md) |
| Herdr | [Official Site](https://herdr.dev/)、[GitHub](https://github.com/herdrdev) | [Herdr Official Site: Terminal Runtime & Self-…](https://herdr.dev/) | 1 | 1 | 3 | herdrdev/herdr 官网 Herdr 开源组织 | [查看档案](companies/Herdr.md) |
| Hex | [机构官网](https://hex.tech/) | [A new era for Hex, and data](https://hex.tech/blog/hex-new-era/) +1 | 1 | 2 | 2 | • 协作式数据分析与AI数据应用平台，创办于2019。 • 获Peak XV/137领投1亿美元D轮，估值12亿美元。 • 推倒重写4.0，… | [查看档案](companies/Hex.md) |
| Horizon (horizon-rust) | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Horizon%20%28horizon-rust%29.md) |
| Horizon Team | [github](https://github.com/horizon-rust) | [Horizon: Minecraft 26.3 rewritten in Rust](https://github.com/horizon-rust/horizon) | 1 | 1 | 3 | 由 Ludovic Marie 发起的 Rust 重写 Minecraft 26.3 项目团队 | [查看档案](companies/Horizon%20Team.md) |
| Hyperagent | [机构官网](https://hyperagent.com/) | [Hyperagent Official Site: Agents that ship re…](https://hyperagent.com/) | 1 | 1 | 2 | Hyperagent 官方产品与平台主页 | [查看档案](companies/Hyperagent.md) |
| Ideogram | [Website](https://ideogram.ai/)、[GitHub](https://github.com/ideogram-oss)、[Hugging Face](https://huggingface.co/ideogram-ai) | [Ideogram 4.0 Technical Details: Open model at…](https://ideogram.ai/blog/ideogram-4.0/) +3 | 1 | 4 | 3 | 含订阅制、按量积分与 REST API 单价 Apache 2.0 推理代码仓库 托管 ideogram-4-nf4 与 ideogram-… | [查看档案](companies/Ideogram.md) |
| Interconnects | [web](https://www.interconnects.ai/) | [2026 Interconnects year in review](https://www.interconnects.ai/p/2026-interconnects-year-in-review) | 1 | 1 | 2 | 聚焦开源模型、后训练与 AI 政策的技术通讯 | [查看档案](companies/Interconnects.md) |
| Invest Like The Best | [YouTube](https://www.youtube.com/@ILTB_Podcast) | [The Race to Patch the World — Invest Like the…](https://colossus.com/episode/the-race-to-patch-the-world) | 1 | 1 | 2 | — | [查看档案](companies/Invest%20Like%20The%20Best.md) |
| Jack & Jill | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Jack%20%26%20Jill.md) |
| Jane Street | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Jane%20Street.md) |
| Joby Aviation | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Joby%20Aviation.md) |
| KeyBanc Capital Markets | [website](https://www.key.com/businesses-institutions/industry-expertise/library-saas-resources.html) | [AI-Native Software Companies Lead on Growth, …](https://www.prnewswire.com/news-releases/ai-native-software-companies-lead-on-growth-but-stronger-economics-have-not-yet-followed-302939303.html) | 1 | 1 | 3 | KeyCorp 旗下企业及投资银行部门，连续 17 年发布年度软件基准调研。 | [查看档案](companies/KeyBanc%20Capital%20Markets.md) |
| LangChain | [youtube](https://www.youtube.com/@LangChain)、[web](https://www.langchain.com/) | [Building a Harness with Jev](https://www.langchain.com/blog/building-a-harness-with-jev) +3 | 1 | 4 | 3 | LangChain 官方 YouTube 频道 LangChain 官网 | [查看档案](companies/LangChain.md) |
| Lex Fridman | [YouTube](https://www.youtube.com/@lexfridman) | [AI Breaking Cryptography, Encryption, Securit…](https://www.youtube.com/watch?v=NljjYWP_4g0) | 1 | 1 | 1 | — | [查看档案](companies/Lex%20Fridman.md) |
| Linear | [website](https://linear.app/) | [Why is quality so rare?](https://linear.app/now/why-is-quality-so-rare) +1 | 1 | 2 | 3 | — | [查看档案](companies/Linear.md) |
| Mercor | [Hugging Face](https://huggingface.co/mercor) | [The AI Consumer Index (ACE, arXiv:2512.04921)…](https://arxiv.org/abs/2512.04921) +1 | 1 | 2 | 6 | Mercor 官方 Hugging Face 开源基准与数据集组织入口。 | [查看档案](companies/Mercor.md) |
| Mercor Research | [Official Site](https://www.mercor.com/research/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) +2 | 2 | 3 | 11 | Mercor 研究主页 | [查看档案](companies/Mercor%20Research.md) |
| Meta | [Official Website](https://ai.meta.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | 一作 Anikait Singh 与通讯/资深作者 Rémi Munos 归属 Meta Superintelligence Labs。 | [查看档案](companies/Meta.md) |
| Microsoft | [机构官网](https://www.microsoft.com/en-us/research/) | [LLM-as-Jev: LLMs Are Already Jev-Style Decisi…](https://arxiv.org/abs/2610.02076) | 1 | 1 | 1 | • Microsoft Research 研究团队发布 LLM-as-Jev（arXiv:2610.02076v3）。 | [查看档案](companies/Microsoft.md) |
| Modal | [Official Site](https://modal.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | — | [查看档案](companies/Modal.md) |
| Model Hardware Standard (MHS) | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Model%20Hardware%20Standard%20%28MHS%29.md) |
| Modular | [official](https://www.modular.com/)、[github](https://github.com/modular) | [MAX 26.8: 20 new models across 13 architectur…](https://www.modular.com/blog/max-26-8-20-new-models-across-13-architectures-and-mojo-1-3-sum-types) | 1 | 1 | 2 | MAX 推理平台与 Mojo 系统编程语言官方发布主体 MAX 与 Mojo 开源代码与内核仓库入口 | [查看档案](companies/Modular.md) |
| Montaj | [Web](https://montaj.ag/) | [theSamPadilla/montaj: README & 2026-11-27 Ren…](https://github.com/theSamPadilla/montaj) | 1 | 1 | 3 | — | [查看档案](companies/Montaj.md) |
| MoonBit | [Official Site](https://www.moonbitlang.com/) | [MoonBit vs Rust: AI Agent Token Efficiency on…](https://github.com/bobzhang/minisql-moonbit-vs-rust) +5 | 1 | 6 | 3 | 由 IDEA 研究院基础软件中心打造并孵化的 AI 原生编程语言与工具链。 | [查看档案](companies/MoonBit.md) |
| moonbitlang | [GitHub](https://github.com/moonbitlang) | [Office for MoonBit (office.mbt): DOCX/XLSX/PP…](https://github.com/moonbitlang/office.mbt) +1 | 1 | 2 | 3 | 托管 moonbitlang/SWE-AGI 与 moonbitlang/SWE-AGI-Eval。 | [查看档案](companies/moonbitlang.md) |
| Notion | [website](https://www.notion.com/) | [The Next Era of Notion](https://www.notion.com/blog/the-next-era-of-notion) +4 | 1 | 5 | 3 | — | [查看档案](companies/Notion.md) |
| Nutanix | [Official Site](https://www.nutanix.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | 企业级超融合与虚拟化替代纯正龙头（NASDAQ: NTNX），凭自研 KVM 虚拟化管理程序 AHV（核心采用率 92%）大举承接逃离 Br… | [查看档案](companies/Nutanix.md) |
| NVIDIA | [Official Website](https://www.nvidia.com/)、[GitHub](https://github.com/NVIDIA) | [NVIDIA/auto-ontology: Open-Source Enterprise …](https://github.com/NVIDIA/auto-ontology) +8 | 7 | 9 | 12 | 论文主导研究机构官网。 母体研发代码主页 | [查看档案](companies/NVIDIA.md) |
| Ollama | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Ollama.md) |
| Omarchy | [Official Site](https://omarchy.org/) | [Omacom Foundation launches with \$24 million](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/) +3 | 1 | 4 | 2 | Omarchy 官方手册 | [查看档案](companies/Omarchy.md) |
| OnePWR Solutions | [机构官网](https://www.onepwrsolutions.com/) | [Turn ideas into physical objects with Claude …](https://claude.com/resources/articles/claude-3d-builds) | 1 | 1 | 0 | — | [查看档案](companies/OnePWR%20Solutions.md) |
| OpenAI | [Official Site](https://openai.com/) | [Accelerating engineering for the physical wor…](https://openai.com/index/accelerating-engineering-for-the-physical-world/) +6 | 7 | 7 | 3 | 复用库内既有 OpenAI 主体 | [查看档案](companies/OpenAI.md) |
| Orca (@orca\_build) | [X](https://x.com/orca_build) | [Orca Bots: Bots Inside Your Agent IDE & Offic…](https://orca.dev/bots) | 1 | 1 | 2 | Orca 官方 X 账号 | [查看档案](companies/Orca%20%28%40orca_build%29.md) |
| OSIsoft | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/OSIsoft.md) |
| PhysicsX | [Official Website](https://www.physicsx.ai/) | [How an AI Agent Cracked an Industry Benchmark](https://www.physicsx.ai/resources/how-an-ai-agent-cracked-an-industry-benchmark) +1 | 1 | 2 | 2 | PhysicsX 公司主页 | [查看档案](companies/PhysicsX.md) |
| Pi (Earendil Inc.) | [Official Site](https://pi.dev/) | [Pi Official Site: Minimal Coding Agent Harnes…](https://pi.dev/) | 1 | 1 | 3 | Mario Zechner (badlogic) 主导的极简编码 Agent 工具链 | [查看档案](companies/Pi%20%28Earendil%20Inc.%29.md) |
| Ping Labs (T3 Tools) | [GitHub](https://github.com/pingdotgg) | [pingdotgg/t3code GitHub Repository & README (…](https://github.com/pingdotgg/t3code) +1 | 1 | 2 | 3 | pingdotgg GitHub 组织 | [查看档案](companies/Ping%20Labs%20%28T3%20Tools%29.md) |
| Plato | [机构官网](https://plato.so/) | [Plato Raises \$16 Million to Build the Trainin…](https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html) +2 | 1 | 3 | 2 | • 浏览器/计算机工作agent仿真环境公司。 • Computer Work Val含300个真实工作任务环境。 • 2026-10 A轮… | [查看档案](companies/Plato.md) |
| Railway | [机构官网](https://railway.com/) | [Dropbox \$350M Acquisition of Tigris Data, DBX…](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) | 1 | 1 | 8 | • 新一代开发者优先的云应用即时部署与基础设施平台。 • Tigris Data核心平台客户，代表AI与现代应用开发者的分发网络。 | [查看档案](companies/Railway.md) |
| Replit | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Replit.md) |
| Rivian | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Rivian.md) |
| Rocket (Rocket.new / DhiWise) | [web](https://www.rocket.new/) | [Rocket (Rocket.new) Official Site — Vibe Solu…](https://www.rocket.new/) | 1 | 1 | 3 | 核实产品定位与 1.5M 用户官方表述 | [查看档案](companies/Rocket%20%28Rocket.new%20_%20DhiWise%29.md) |
| Rosemount | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Rosemount.md) |
| Rosie | [Official Site](https://www.rosiematch.com/) | [Rosie Raises \$7 Million to Bring Flexible Chi…](https://www.prnewswire.com/news-releases/rosie-raises-7-million-to-bring-flexible-childcare-and-household-support-beyond-seattle-302913603.html) +3 | 1 | 4 | 3 | 面向护理与家政人员（Pros）的入驻与职业阶梯规则页。 | [查看档案](companies/Rosie.md) |
| RV Tech | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/RV%20Tech.md) |
| SaaStr | [website](https://www.saastr.com/) | [KeyBanc's 2026 AI x Software Survey: 24% Medi…](https://www.saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product/) +4 | 1 | 5 | 3 | B2B 软件创始人社区与基准研究发布平台。 | [查看档案](companies/SaaStr.md) |
| Safran Tech | [Official Website](https://www.safran-group.com/) | [PLAID: A Unified Data Model for Machine Learn…](https://arxiv.org/abs/2505.02974) | 1 | 1 | 2 | Safran 集团工业研发中心 | [查看档案](companies/Safran%20Tech.md) |
| Salesforce | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Salesforce.md) |
| Scale AI Labs | [Official Site](https://labs.scale.com/)、[github](https://github.com/scaleapi)、[web](https://scale.com/)、[huggingface](https://huggingface.co/ScaleAI) | [scaleapi/mcp-atlas — MCP Atlas](https://github.com/scaleapi/mcp-atlas) +6 | 4 | 7 | 2 | — | [查看档案](companies/Scale%20AI%20Labs.md) |
| Schneider Electric | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Schneider%20Electric.md) |
| SemiAnalysis | [website](https://semianalysis.com/)、[substack](https://newsletter.semianalysis.com/)、[website](https://gdpx.semianalysis.com/) | [GDPx: Measuring Frontier Model Capabilities A…](https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities) | 1 | 1 | 2 | 半导体与 AI 基础设施研究机构 SemiAnalysis 主站 SemiAnalysis Substack 研究通讯入口 GDPx 官方评… | [查看档案](companies/SemiAnalysis.md) |
| Sequoia Capital | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Sequoia%20Capital.md) |
| Shopify | [Official Website](https://www.shopify.com/) | [Tobi Lütke on the AI agent revolution and fut…](https://sources.news/p/tobi-lutke-shopify-ai-agents) | 1 | 1 | 2 | 独立商户电商基础设施平台 | [查看档案](companies/Shopify.md) |
| Siemens | [Official Website](https://www.siemens.com/) | [Xometry Reports Record Third Quarter 2026 Res…](https://www.globenewswire.com/news-release/2026/11/03/3190820/0/en/Xometry-Reports-Record-Third-Quarter-2026-Results.html) +2 | 2 | 3 | 3 | 母体公司规范主体 | [查看档案](companies/Siemens.md) |
| Slack | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Slack.md) |
| SpaceX | [官方网站](https://www.spacex.com/)、[SpaceXSI / xAI 官方域](https://x.ai/) | [Grok Bot 101 · Grok Bot Guides](https://x.ai/bot/guides/grok-bot-101) | 1 | 1 | 2 | 商业航天、Starlink 与轨道/地面 AI 算力公司（NASDAQ: SPCX）；2026 年 6 月完成 IPO，采用 Class A… | [查看档案](companies/SpaceX.md) |
| Spawn | [website](https://spawn.co/) | [What we're building \| Spawn (含 Spawn 7、Savi、C…](https://spawn.co/about) | 1 | 1 | 3 | Jacob Sansbury 创立的 AI 原生多人游戏共创平台官网 | [查看档案](companies/Spawn.md) |
| Stably AI | [Official Site](https://stably.ai/)、[GitHub](https://github.com/stablyai) | [Orca Bots: Bots Inside Your Agent IDE & Offic…](https://orca.dev/bots) +2 | 2 | 3 | 5 | Stably AI 母公司官网（YC W22） Stably AI GitHub 官方组织 | [查看档案](companies/Stably%20AI.md) |
| Stably AI (Orca) | [Official Site](https://orca.dev/) | [Orca Bots: Bots Inside Your Agent IDE & Offic…](https://orca.dev/bots) +3 | 2 | 4 | 5 | Stably AI 旗下 Orca 官网 | [查看档案](companies/Stably%20AI%20%28Orca%29.md) |
| Stoke Space | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Stoke%20Space.md) |
| Stripe | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Stripe.md) |
| Stripe Developers | [website](https://stripe.dev/) | [Meet Stripe's Knowledge AI Platform](https://stripe.dev/blog/meet-stripes-knowledge-ai-platform) | 1 | 1 | 3 | — | [查看档案](companies/Stripe%20Developers.md) |
| Super Rad Company | [Official Site](https://superrad.company/) | [Microsandbox — Open-Source MicroVM Sandboxes …](https://microsandbox.dev/) | 1 | 1 | 3 | Y Combinator 孵化公司，开发开源项目 Microsandbox | [查看档案](companies/Super%20Rad%20Company.md) |
| Surrogate Models | [Official Website](https://surrogatemodels.com/) | [BeyondMath opens Physics Factory to everyone](https://surrogatemodels.com/news/beyondmath-physics-factory) | 1 | 1 | 3 | 非商业化行业跟踪网站，系统编目物理代理模型动态、论文与公开数据集。 | [查看档案](companies/Surrogate%20Models.md) |
| T3 Code | [Official Site](https://t3.codes/) | [pingdotgg/t3code GitHub Repository & README (…](https://github.com/pingdotgg/t3code) +2 | 1 | 3 | 3 | T3 Code 产品主页 | [查看档案](companies/T3%20Code.md) |
| Team Beef Studios | [Official Site](https://www.teambeefvr.com/) | [Team Beef - VR Game Ports & Mods](https://www.teambeefvr.com/) | 1 | 1 | 2 | 2019 年创立于 VR 模组社区、2025 年注册为商业游戏移植公司 Team Beef Studios，长期维护 id Tech 开源引… | [查看档案](companies/Team%20Beef%20Studios.md) |
| The Motley Fool | [youtube](https://www.youtube.com/@motleyfool) | [The AI Trade in 2027: What Changes Next Year](https://www.youtube.com/watch?v=hOBJdME3kPA) | 1 | 1 | 0 | Hidden Gems Investing 节目发布方 | [查看档案](companies/The%20Motley%20Fool.md) |
| The Pragmatic Engineer | [Substack](https://newsletter.pragmaticengineer.com/) | [How Anthropic builds software in 2026 with Ka…](https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in) | 1 | 1 | 3 | Gergely Orosz 创办的软件工程深度通讯与播客平台 | [查看档案](companies/The%20Pragmatic%20Engineer.md) |
| Tigris Data | [Website](https://www.tigrisdata.com/) | [Dropbox \$350M Acquisition of Tigris Data, DBX…](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) +4 | 1 | 5 | 8 | — | [查看档案](companies/Tigris%20Data.md) |
| Together AI | [Official Site](https://www.together.ai/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 5 | 头部开源大模型推理与训练云平台，2024年12月全资收购 CodeSandbox，将毫秒级 Firecracker MicroVM 内存快照… | [查看档案](companies/Together%20AI.md) |
| TypeSafe AI | [机构官网](https://typesafe.ai/)、[web](https://docs.typesafe.ai/) | [Introducing System One Models & Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev) +6 | 2 | 7 | 4 | • System One 决策模型 Jev 开发商，本论文以其模型与公开 JevBench 分数作为对标基线。 TypeSafe Docs | [查看档案](companies/TypeSafe%20AI.md) |
| Uber | [Official Site](https://www.uber.com/)、[Uber Blog](https://www.uber.com/us/en/blog/) | [How Uber Evals 1 Million Agent Skill Invocati…](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) | 1 | 1 | 3 | Uber 企业官网 Uber 官方博客主页 | [查看档案](companies/Uber.md) |
| Uber Engineering Blog | [website](https://www.uber.com/blog/) | [Running a Software Factory Efficiently at Ube…](https://www.uber.com/us/en/blog/efficient-software-factory/) | 1 | 1 | 3 | — | [查看档案](companies/Uber%20Engineering%20Blog.md) |
| Vercel | [Official Site](https://vercel.com/) | [Vercel CEO: How 1 Person + AI Agents Could Bu…](https://www.youtube.com/watch?v=W9YfKZaK7KI) +5 | 1 | 6 | 4 | Next.js 与 v0 缔造者，聚焦前端云与自驱动 Agent 基础设施平台。 | [查看档案](companies/Vercel.md) |
| Volupe | [Official Website](https://volupe.com/) | [AI agents for Simcenter STAR-CCM+ via MCP](https://volupe.com/simcenter-ai-agents/) | 1 | 1 | 2 | 提供 Simcenter 软件许可与欧洲托管开源 LLM Token 包 | [查看档案](companies/Volupe.md) |
| WhipScribe | [Transcript Archive](https://podcasts.whipscribe.com/) | [Scott Wu: Invest Like the Best Ep. 502 Full T…](https://podcasts.whipscribe.com/invest-like-the-best-with-patrick-oshaughnessy/scott-wu-on-cybersecurity-compute-and-the-future-of-engineering-invest-like-the) | 1 | 1 | 2 | 非原始版权方，仅作第 502 期完整逐字稿文本取证入口 | [查看档案](companies/WhipScribe.md) |
| Xometry | [Official Website](https://www.xometry.com/) | [Xometry Reports Record Third Quarter 2026 Res…](https://www.globenewswire.com/news-release/2026/11/03/3190820/0/en/Xometry-Reports-Record-Third-Quarter-2026-Results.html) | 1 | 1 | 1 | — | [查看档案](companies/Xometry.md) |
| YC Labs | [GitHub](https://github.com/yc-software) | [yc-software/qm README & Architecture](https://github.com/yc-software/qm) +2 | 1 | 3 | 2 | 官方代码托管组织 | [查看档案](companies/YC%20Labs.md) |
| 智猩猩AI | [wechat](https://mp.weixin.qq.com/) | [Google DeepMind研究员：我删掉了90%的Harness，Coding Age…](https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA) | 1 | 1 | 2 | 演讲中文整理发布渠道 | [查看档案](companies/%E6%99%BA%E7%8C%A9%E7%8C%A9AI.md) |
| 视启未来 (Visincept) | [Official Site](https://visincept.com/) | [EgoTwin: High-Quality Ego 3D Hand Alignment E…](https://visincept.com/en/engine/egotwin) | 1 | 1 | 3 | IDEA 研究院讲席科学家张磊创立的视觉原生世界模型与空间智能企业。 | [查看档案](companies/%E8%A7%86%E5%90%AF%E6%9C%AA%E6%9D%A5%20%28Visincept%29.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z | [web](https://a16z.com/)、[Podcast](https://feeds.simplecast.com/JGE3yC0V) | [The \$1 Trillion AI Buildout \| State of Market…](https://a16z.com/podcast/the-1-trillion-ai-buildout-state-of-markets/) +17 | 13 | 18 | 19 | 发行机构官网 | [查看档案](funds/a16z.md) |
| a16z News | [substack](https://www.a16z.news/) | [Dropbox \$350M Acquisition of Tigris Data, DBX…](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) +2 | 3 | 3 | 12 | — | [查看档案](funds/a16z%20News.md) |
| Basis Set Ventures | [机构官网](https://www.basisset.ventures/) | [Dropbox \$350M Acquisition of Tigris Data, DBX…](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) | 1 | 1 | 8 | • 专注于AI、自动化与开发者基础设施的早期风投基金。 • 早期投资Tigris Data并参与其2500万美元Series A轮融资。 | [查看档案](funds/Basis%20Set%20Ventures.md) |
| David George | [Official Site](https://a16z.com/author/david-george/) | [There are only two paths left for software](https://a16z.com/there-are-only-two-paths-left-for-software/) | 1 | 1 | 2 | State of Markets 系列及 Software Two Paths 原文作者。 | [查看档案](funds/David%20George.md) |
| General Catalyst | [Official Site](https://www.generalcatalyst.com/) | [Hercules raises \$41M Series A led by General …](https://hercules.app/blog/series-a) | 1 | 1 | 2 | 领投方及 Quentin Clark 所属机构 | [查看档案](funds/General%20Catalyst.md) |
| NEA | [official\_site](https://www.nea.com/) | [Factory: The Platform for Agent-Native Develo…](https://www.nea.com/blog/factory-the-platform-for-agent-native-development) | 1 | 1 | 3 | New Enterprise Associates（1977 年创立，多阶段科技与医疗 VC；官方洞察与投资备忘主站） | [查看档案](funds/NEA.md) |
| Spark Capital | [机构官网](https://www.sparkcapital.com/) | [Dropbox \$350M Acquisition of Tigris Data, DBX…](https://www.tigrisdata.com/blog/dropbox-acquires-tigris/) | 1 | 1 | 8 | • 美国一线风险投资机构，横跨早期与成长期科技投资。 • 2025年10月领投Tigris Data 2500万美元A轮融资，一年后迎3.5… | [查看档案](funds/Spark%20Capital.md) |
| Y Combinator | [YouTube](https://www.youtube.com/@ycombinator) | [The FDE Playbook for AI Startups with Bob McG…](https://www.youtube.com/watch?v=Zyw-YA0k3xo) +2 | 3 | 3 | 5 | — | [查看档案](funds/Y%20Combinator.md) |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 20VC | [Podcast](https://twentyminutevc.libsyn.com/) | [20VC: 2027 Predictions: Biggest Acquisition o…](https://thetwentyminutevc.libsyn.com/20vc-2027-predictions-biggest-acquisition-of-2027-will-ipo-floodgates-open-which-mag-7-stock-to-buy-vs-short-which-major-tech-ceo-will-lose-their-job-in-2027) | 1 | 1 | 1 | — | [查看档案](labs/20VC.md) |
| @cogrev\_podcast (X) | [x](https://x.com/cogrev_podcast) | [AI:AM: GPT-Ada the Discovery Machine, Anthrop…](https://www.cognitiverevolution.ai/ai-am-gpt-ada-the-discovery-machine-anthropic-s-slide-into-rsi-rep-liccardo-wants-pacing-ideas/) +1 | 2 | 2 | 0 | Cognitive Revolution 官方发布账号 | [查看档案](labs/%40cogrev_podcast%20%28X%29.md) |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [How Spawn Uses Claude to Build Games and Run …](https://www.youtube.com/watch?v=5SLCzk56hb8) | 1 | 1 | 3 | — | [查看档案](labs/a16z%20YouTube.md) |
| AI + a16z | [Apple Podcasts](https://podcasts.apple.com/us/podcast/ai-a16z/id1740178076) | [AI, Design, and the Power of Open Models (AI …](https://a16z.com/podcast/ai-design-and-the-power-of-open-models/) | 1 | 1 | 3 | Andreessen Horowitz 旗下 AI 主题播客 | [查看档案](labs/AI%20%2B%20a16z.md) |
| AIPressRoom | [News Media](https://aipressroom.com/) | [Arda Industries Lands \$232M to Automate US Ma…](https://aipressroom.com/arda-industries-232m-manufacturing-ai/) | 1 | 1 | 3 | 跟踪 AI 工业自动化与大额融资交易的新闻站点。 | [查看档案](labs/AIPressRoom.md) |
| BigGo Finance | [Official Site](https://finance.biggo.com/) | [Hercules Raises \$41 Million to Take On Salesf…](https://finance.biggo.com/news/84a68944-5e07-4fb0-b7eb-ed8a0a376913) | 1 | 1 | 2 | 已登记新闻媒体机构 | [查看档案](labs/BigGo%20Finance.md) |
| Blender Skills | [official\_site](https://blender-skills.vercel.app/) | [arjun988/blender-skills: 95 Specialized Skill…](https://github.com/arjun988/blender-skills) | 1 | 1 | 1 | 承载 95 项 Blender MCP 技能树、12 类标准管线与跨宿主安装规范的官方站点 | [查看档案](labs/Blender%20Skills.md) |
| Business Insider | [Website](https://www.businessinsider.com/) | [Shopify CEO Says Jensen Huang's Ouster Looked…](https://www.businessinsider.com/shopify-ceo-says-jensen-huangs-ouster-looked-choreographed-2026-11) | 1 | 1 | 2 | — | [查看档案](labs/Business%20Insider.md) |
| CNBC | [CNBC Press Room](https://pressroom.versantmedia.com/cnbc/press-releases) | [CNBC Exclusive: Transcript: Prometheus Co-Fou…](https://pressroom.versantmedia.com/cnbc/press-releases/cnbc-exclusive-transcript-prometheus-co-founders-and-co-ceos-jeff-bezos-and-vik) | 1 | 1 | 3 | • CNBC商业新闻频道，Pressroom称月触达近5亿。 • 文章发布Prometheus创始人访谈记录。 • 受访者不等同发布主体。 | [查看档案](labs/CNBC.md) |
| Cognitive Revolution | [web](https://www.cognitiverevolution.ai/) | [AI:AM: GPT-Ada the Discovery Machine, Anthrop…](https://www.cognitiverevolution.ai/ai-am-gpt-ada-the-discovery-machine-anthropic-s-slide-into-rsi-rep-liccardo-wants-pacing-ideas/) +1 | 2 | 2 | 0 | Nathan Labenz 主持的 AI 播客 | [查看档案](labs/Cognitive%20Revolution.md) |
| Colossus (Invest Like the Best) | [Podcast Site](https://colossus.com/) | [The Race to Patch the World — Invest Like the…](https://colossus.com/episode/the-race-to-patch-the-world) | 1 | 1 | 2 | Colossus 音频研究矩阵 | [查看档案](labs/Colossus%20%28Invest%20Like%20the%20Best%29.md) |
| Crunchbase News | [News Media](https://news.crunchbase.com/) | [A Startup General Counsel Knew What Corporate…](https://news.crunchbase.com/venture/nontech-startup-general-counsel-built-legal-tech-gc-ai-ziniti/) | 1 | 1 | 2 | 美国创投媒体 Crunchbase News 官方报道入口。 | [查看档案](labs/Crunchbase%20News.md) |
| Delphi | [YouTube](https://www.youtube.com/@withdelphi) | [Vercel CEO: How 1 Person + AI Agents Could Bu…](https://www.youtube.com/watch?v=W9YfKZaK7KI) | 1 | 1 | 4 | • 海外AI访谈平台，推出数字分身与对话播客。 • 深度对谈全球顶尖科技创始人与工程师。 • 原视频发布频道，非受访者个人账号。 | [查看档案](labs/Delphi.md) |
| Fortune | [web](https://fortune.com/) | [Exclusive: Cognition launches Devin Bots to c…](https://fortune.com/2026/11/17/exclusive-cognition-bets-on-devin-bots-coding-agents-in-challenge-to-anthropics-duet-and-openais-dots/) | 1 | 1 | 3 | — | [查看档案](labs/Fortune.md) |
| Google DeepMind | [website](https://deepmind.google/)、[github](https://github.com/google-deepmind) | [Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) +1 | 2 | 2 | 3 | Google DeepMind 官方主站 Google DeepMind 官方 GitHub 组织入口 | [查看档案](labs/Google%20DeepMind.md) |
| Google Research | [GitHub](https://github.com/google-research)、[Official Site](https://research.google/) | [Proactive AI for Superintelligent Agents](https://research.google/pubs/proactive-ai-for-superintelligent-agents/) +3 | 2 | 4 | 4 | Google Research 官方 GitHub 组织入口 早期论文代表发布主体入口 | [查看档案](labs/Google%20Research.md) |
| Hello工控 | [wechat](https://mp.weixin.qq.com/) | [从AI代码生成到工厂协同：MCP、分级安全与实机闭环如何重塑工业 AI Agent ？](https://mp.weixin.qq.com/s/qCv7NSjJBxT0xR2vwudzsw) | 1 | 1 | 2 | 工业自动化与工业 AI Agent 原创专栏 | [查看档案](labs/Hello%E5%B7%A5%E6%8E%A7.md) |
| IDEA-XL | [GitHub](https://github.com/IDEA-XL) | [BioKinema: Physically Grounded Generative Mod…](https://github.com/IDEA-XL/BioKinema) | 1 | 1 | 3 | 托管 BioKinema 推理代码与基准脚本。 | [查看档案](labs/IDEA-XL.md) |
| Latent Space (@LatentSpacePod) | [网站](https://latent.space/)、[YouTube](https://www.youtube.com/@LatentSpacePod) | [Finetuning with Sampling: Can SFT Learn Witho…](https://www.youtube.com/watch?v=otiXuaf4XoA) +5 | 6 | 6 | 6 | swyx .ai 主办的 AI 工程研究媒体 同一主体多入口归并 | [查看档案](labs/Latent%20Space%20%28%40LatentSpacePod%29.md) |
| MIT LAMM | [official\_site](https://lamm.mit.edu/)、[github](https://github.com/lamm-mit) | [FormalGen: Agentic formalization and verifica…](https://arxiv.org/abs/2611.41809) +1 | 1 | 2 | 2 | MIT Laboratory for Atomistic and Molecular Mechanics (PI: Markus J. Bu… | [查看档案](labs/MIT%20LAMM.md) |
| MLQ.ai | [Financial News](https://mlq.ai/) | [Cognition is in talks to raise at a \$75 billi…](https://mlq.ai/news/cognition-is-in-talks-to-raise-at-a-75-billion-valuation-two-months-after-its-48-billion-round/) +1 | 1 | 2 | 3 | — | [查看档案](labs/MLQ.ai.md) |
| Moneycontrol | [web](https://www.moneycontrol.com/) | [Emergent’s \$100 million ARR puzzle: What coun…](https://www.moneycontrol.com/news/business/startup/emergent-s-100-million-arr-puzzle-what-counts-as-revenue-in-the-ai-era-13874558.html) +1 | 1 | 2 | 3 | 报道 Emergent \$100M ARR 口径拆解与投资方访谈 | [查看档案](labs/Moneycontrol.md) |
| NBER (National Bureau of Economic Research) | [机构官网](https://www.nber.org/) | [The future of the firm (OpenAI Intelligence A…](https://openai.com/index/the-future-of-the-firm/) | 1 | 1 | 1 | • 美国国家经济研究局（National Bureau of Economic Research），全球顶级经济学工作论文发布机构。 • 2… | [查看档案](labs/NBER%20%28National%20Bureau%20of%20Economic%20Research%29.md) |
| Northeastern University Khoury College | [Official Site](https://www.khoury.northeastern.edu/) | [The Best Programming Language for Tokenmaxxin…](https://arxiv.org/abs/2607.22807) | 1 | 1 | 1 | Khoury College of Computer Sciences, Northeastern University | [查看档案](labs/Northeastern%20University%20Khoury%20College.md) |
| Northwestern University | [Official Website](https://www.northwestern.edu/) | [Harness^2: Recursive Agent Harnessing for an …](https://arxiv.org/abs/2610.14224) | 1 | 1 | 2 | 共同作者所属高校主体 | [查看档案](labs/Northwestern%20University.md) |
| NVIDIA LPR Lab | [Official Website](https://research.nvidia.com/labs/lpr/) | [CPU-ARC: Agentic Reasoning Caching for on-CPU…](https://arxiv.org/abs/2611.09891) +2 | 2 | 3 | 6 | AI-Aided Engineering 研究组隶属 LPR Lab | [查看档案](labs/NVIDIA%20LPR%20Lab.md) |
| Road to VR | [News Media](https://roadtovr.com/) | [Former Oculus CTO John Carmack Puts up \$1M fo…](https://roadtovr.com/john-carmack-1m-guarantee-id-software-vr-games/) | 1 | 1 | 2 | — | [查看档案](labs/Road%20to%20VR.md) |
| Shanghai AI Lab (上海人工智能实验室) | [Official Website](https://www.shlab.org.cn/) | [Harness-of-Harness: Multi-Day Autonomous Soft…](https://arxiv.org/abs/2609.01481) | 1 | 1 | 3 | 机构主页 | [查看档案](labs/Shanghai%20AI%20Lab%20%28%E4%B8%8A%E6%B5%B7%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%AE%9E%E9%AA%8C%E5%AE%A4%29.md) |
| SiliconANGLE | [website](https://siliconangle.com/) | [Jeff Bezos’ Project Prometheus reportedly acq…](https://siliconangle.com/2025/11/26/jeff-bezos-project-prometheus-reportedly-acquires-ai-startup-general-agents/) | 1 | 1 | 3 | Enterprise and robotics news outlet | [查看档案](labs/SiliconANGLE.md) |
| Stanford Bulletin | [web](https://bulletin.stanford.edu/) | [Stanford Bulletin: CS 146S The Modern Softwar…](https://bulletin.stanford.edu/courses/2274401) | 1 | 1 | 4 | — | [查看档案](labs/Stanford%20Bulletin.md) |
| Stanford CS146S | [website](https://themodernsoftware.dev/) | [Stanford Bulletin: CS 146S The Modern Softwar…](https://bulletin.stanford.edu/courses/2274401) +1 | 1 | 2 | 4 | Stanford University AI 原生软件工程课（CS146S: The Modern Software Developer）总… | [查看档案](labs/Stanford%20CS146S.md) |
| Stanford CS329Z | [website](https://cs329z.stanford.edu/)、[github](https://github.com/cs329z) | [CS 329Z: Engineering AI Agents (Stanford Fall…](https://cs329z.stanford.edu/) | 1 | 1 | 2 | Stanford University Agent 工程课（CS329Z: Engineering AI Agents, Fall 2026… | [查看档案](labs/Stanford%20CS329Z.md) |
| Superpower Daily | [News Media](https://superpowerdaily.com/) | [Broccoli AI raises \$30 million to automate ca…](https://superpowerdaily.com/posts/broccoli-ai-raises-30-million-to-automate-calls-and-office-work-for-contractors) | 1 | 1 | 3 | 完整转述 Fortune 2026-10-28 对 AJ Jain 与 Marcelle Flowers 的专访细节。 | [查看档案](labs/Superpower%20Daily.md) |
| Tech Bytes | [News Media](https://techbytes.app/) | [From dishes to diapers: Seattle home-help sta…](https://techbytes.app/posts/from-dishes-to-diapers-seattle-home-help-startup-rosie-raises/) | 1 | 1 | 3 | 转载 GeekWire 2026-10-21 对 Rosie CEO Mitra Raman 深度专访的科技资讯站。 | [查看档案](labs/Tech%20Bytes.md) |
| TechCrunch | [web](https://techcrunch.com/) | [Jeff Bezos’s Prometheus raises \$12B to build …](https://techcrunch.com/2026/06/11/jeff-bezoss-prometheus-raises-12b-to-build-an-artificial-general-engineer-for-the-physical-world/) +4 | 3 | 5 | 9 | — | [查看档案](labs/TechCrunch.md) |
| Tectonic Defense | [News Media](https://www.tectonicdefense.com/) | [Arda Emerges from Stealth with \$232M for Auto…](https://www.tectonicdefense.com/arda-emerges-from-stealth-with-232m-for-automated-manufacturing/) | 1 | 1 | 3 | 报道美国防务工业软件、ArsenalOS 与制造自动化融资的一手行业媒体。 | [查看档案](labs/Tectonic%20Defense.md) |
| The Economic Times | [web](https://economictimes.indiatimes.com/) | [AI startup Rocket in talks to raise \$40-50 mi…](https://economictimes.indiatimes.com/tech/funding/ai-startup-rocket-in-talks-to-raise-40-50-million-sources/articleshow/132055768.cms) | 1 | 1 | 3 | 首发 2026-06 Rocket 与 360 ONE Asset 估值 \$500M 融资谈判报道 | [查看档案](labs/The%20Economic%20Times.md) |
| The Market Reporter | [News Media](https://www.themarketreporter.co.uk/) | [Bezos explores \$100 billion AI-driven manufac…](https://www.themarketreporter.co.uk/companies/news/1089242/bezos-explores-100-billion-ai-driven-manufacturing-fund-wsj-reports-1089242.html) | 1 | 1 | 3 | 留存《华尔街日报》关于 Jeff Bezos 探索设立 \$100B 制造业转型收购基金的公开报道摘要。 | [查看档案](labs/The%20Market%20Reporter.md) |
| UNC-Chapel Hill Department of Computer Science | [高校院系主页](https://www.cs.unc.edu/) | [No Silver Bullet — Essence and Accident in So…](https://worrydream.com/refs/Brooks_1986_-_No_Silver_Bullet.pdf) | 1 | 1 | 0 | 软件工程研究与《没有银弹》论文产出单位。 | [查看档案](labs/UNC-Chapel%20Hill%20Department%20of%20Computer%20Science.md) |
| University of Technology Sydney | [机构官网](https://www.uts.edu.au/) | [Replacing Large Language Models with Jev Deci…](https://arxiv.org/abs/2609.22753) | 1 | 1 | 1 | • 悉尼科技大学（UTS）工程研究团队，发布边缘计算低延迟 Jev 替代实证论文。 | [查看档案](labs/University%20of%20Technology%20Sydney.md) |
| UploadVR | [News Media](https://www.uploadvr.com/) | [John Carmack Reminds Microsoft He'll Guarante…](https://www.uploadvr.com/john-carmack-reminds-microsoft-hell-guarantee-1-million-to-bring-team-beefs-ports-to-vr/) | 1 | 1 | 2 | — | [查看档案](labs/UploadVR.md) |


待补账号入口：Fal (fal.ai)、Flow Engineering、Noah Ziems、Stanford CS329Z (John Yang)、Stanford CS329Z (Michael Ryan)、Stanford University (CS329Z)、Tigris Data。

arXiv作者索引仅用于按署名检索论文，不能证明同名作者的账号身份。
