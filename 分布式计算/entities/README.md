# 分布式计算 · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 52 | 33 | 36 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 133 | 132 | 84 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 13 | 19 | 16 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 24 | 28 | 24 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [查看档案](labs/a16z%20YouTube.md) |
| Alberta Electric System Operator (AESO) | [Official Website](https://www.aeso.ca/) | [查看档案](companies/Alberta%20Electric%20System%20Operator%20%28AESO%29.md) |
| Alberta Market Surveillance Administrator (MSA) | [Official Website](https://www.albertamsa.ca/) | [查看档案](companies/Alberta%20Market%20Surveillance%20Administrator%20%28MSA%29.md) |
| Asianometry | [YouTube](https://www.youtube.com/@Asianometry) | [查看档案](companies/Asianometry.md) |
| Bernstein | [website](https://www.bernsteinresearch.com/) | [查看档案](labs/Bernstein.md) |
| Clinton Staley | [arXiv](https://arxiv.org/search/?searchtype=author&query=Staley%2C+Clinton) | [查看档案](people/Clinton%20Staley.md) |
| ECOC Exhibition | [conference\_site](https://www.ecocexhibition.com/) | [查看档案](companies/ECOC%20Exhibition.md) |
| Fermi America | [website](https://investor.fermiamerica.com/) | [查看档案](companies/Fermi%20America.md) |
| Flex | [Corporate IR](https://investors.flex.com/) | [查看档案](companies/Flex.md) |
| Leah Martin | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Martin%2C+Leah) | [查看档案](people/Leah%20Martin.md) |
| Martin Casado | [X](https://x.com/martin_casado) | [查看档案](people/Martin%20Casado.md) |
| MiniMax | [web](https://www.minimax.io/) | [查看档案](companies/MiniMax.md) |
| MiniMax-AI | [github](https://github.com/MiniMax-AI) | [查看档案](companies/MiniMax-AI.md) |
| Modine Manufacturing | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Manufacturing%2C+Modine) | [查看档案](people/Modine%20Manufacturing.md) |
| NeuralTalk | [wechat](https://mp.weixin.qq.com/) | [查看档案](companies/NeuralTalk.md) |
| nVent Electric | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Electric%2C+nVent) | [查看档案](people/nVent%20Electric.md) |
| Ohm Rishabh Venkatachalam | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Venkatachalam%2C+Ohm) | [查看档案](people/Ohm%20Rishabh%20Venkatachalam.md) |
| Orbit Alpha | [Website](https://www.orbitalpha.cloud/) | [查看档案](companies/Orbit%20Alpha.md) |
| PyTorch | [website](https://pytorch.org/) | [查看档案](companies/PyTorch.md) |
| Raghu Raghuram | [rss](https://substack.com/) | [查看档案](people/Raghu%20Raghuram.md) |
| Raghu Raghuram | [X](https://x.com/RaghuRaghuram) | [查看档案](people/Raghu%20Raghuram.md) |
| Repsol Official Website | [web](https://www.repsol.com/) | [查看档案](companies/Repsol%20Official%20Website.md) |
| Samsung Electronics | [website](https://news.samsung.com/global/) | [查看档案](companies/Samsung%20Electronics.md) |
| Samuel Indyk | [arXiv](https://arxiv.org/search/?searchtype=author&query=Indyk%2C+Samuel) | [查看档案](people/Samuel%20Indyk.md) |
| Siemens Energy / Omterra Official Website | [website](https://www.omterra.com/global/en/home.html) | [查看档案](companies/Siemens%20Energy%20_%20Omterra%20Official%20Website.md) |
| Slava G. Turyshev | [arXiv](https://arxiv.org/search/?searchtype=author&query=Turyshev%2C+Slava+G) | [查看档案](people/Slava%20G.%20Turyshev.md) |
| Stephen Gaalema | [arXiv](https://arxiv.org/search/?searchtype=author&query=Gaalema%2C+Stephen) | [查看档案](people/Stephen%20Gaalema.md) |
| thyssenkrupp nucera Official Website | [web](https://www.thyssenkrupp-nucera.com/) | [查看档案](companies/thyssenkrupp%20nucera%20Official%20Website.md) |
| Tigris Data | [GitHub](https://github.com/tigrisdata) | [查看档案](companies/Tigris%20Data.md) |
| Turner & Townsend | [Official Website](https://www.turnerandtownsend.com/) | [查看档案](companies/Turner%20%26%20Townsend.md) |
| US Data Center Projects | [Official Site](https://usdatacenterprojects.com/) | [查看档案](companies/US%20Data%20Center%20Projects.md) |
| Vertiv Holdings | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Holdings%2C+Vertiv) | [查看档案](people/Vertiv%20Holdings.md) |
| Xe Iaso | [official\_site](https://xeiaso.net/) | [查看档案](people/Xe%20Iaso.md) |
| Yikai Li | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Li%2C+Yikai) | [查看档案](people/Yikai%20Li.md) |
| Zheng Wang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Wang%2C+Zheng) | [查看档案](people/Zheng%20Wang.md) |
| Zhongkai Yu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Yu%2C+Zhongkai) | [查看档案](people/Zhongkai%20Yu.md) |
| 宁南山 | [wechat](https://mp.weixin.qq.com/) | [查看档案](people/%E5%AE%81%E5%8D%97%E5%B1%B1.md) |
| 广发证券（GF Securities） | [Official Site](https://www.gfgroup.com.hk/) | [查看档案](companies/%E5%B9%BF%E5%8F%91%E8%AF%81%E5%88%B8%EF%BC%88GF%20Securities%EF%BC%89.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Abdul Dakkak | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Dakkak%2C+Abdul) | [Matrix Multiplication on Blackwell & Structur…](https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1) | 1 | 1 | 0 | — | [查看档案](people/Abdul%20Dakkak.md) |
| Ace of Razgriz (@raz\_liu) | [X](https://x.com/raz_liu) | [Ace of Razgriz (@raz\_liu) 追踪朱雀三号遥二（Zhuque-3 Y…](https://x.com/raz_liu/status/2089861699444801785) | 1 | 1 | 2 | X 平台航天发射追踪与开源观测账号（@raz\_liu），持续记录蓝箭航天朱雀三号遥二（Zhuque-3 Y2）、长征十号乙（CZ-10B）… | [查看档案](people/Ace%20of%20Razgriz%20%28%40raz_liu%29.md) |
| Alex Haro | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Alex%20Haro.md) |
| Alex Heath | [podcast](https://sources.news/)、[X](https://x.com/alexeheath)、[youtube](https://www.youtube.com/@sourcespod) | [Amazon AWS CEO: AI boom is just getting start…](https://sources.news/p/aws-ceo-matt-garman-1-trillion) +1 | 3 | 2 | 7 | Silicon Valley 科技记者与 Sources 创始人 发布完整访谈视频与短视频切片 | [查看档案](people/Alex%20Heath.md) |
| Austin Lyons (Chipstrat) | [Substack](https://newsletter.chipstrat.com/) | [My Conversation with Dylan Patel and Stacy Ra…](https://newsletter.chipstrat.com/p/my-conversation-with-dylan-patel) | 1 | 1 | 0 | • 独立半导体/AI战略分析师，全职运营Chipstrat。 • 订阅超1.3万，读者为科技领袖与投资人。 • 访谈SemiAnalysis… | [查看档案](people/Austin%20Lyons%20%28Chipstrat%29.md) |
| Ben Wild | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Ben%20Wild.md) |
| Charlie Holtz | [X](https://x.com/charlieholtz) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | Conductor (Melty Labs) 联合创始人兼 CEO，2026年11月率团队加入 Meta Superintelligence… | [查看档案](people/Charlie%20Holtz.md) |
| Charlie Weise | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Charlie%20Weise.md) |
| Chris Lattner | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Lattner%2C+Chris) | [Matrix Multiplication on Blackwell & Structur…](https://www.modular.com/blog/matrix-multiplication-on-blackwell-part-1) | 1 | 1 | 0 | — | [查看档案](people/Chris%20Lattner.md) |
| Clinton Staley | [arXiv](https://arxiv.org/search/?searchtype=author&query=Staley%2C+Clinton) | [Reduced-Mass Orbital AI Inference via Integra…](https://arxiv.org/abs/2604.07760) | 1 | 1 | 2 | University of Austin (UATX) 科学学院院长兼计算机科学教授，arXiv:2604.07760 共同作者。 | [查看档案](people/Clinton%20Staley.md) |
| Dave G Investing | [YouTube](https://www.youtube.com/@daveginvesting) | [Rocket Lab Q3 2026 Earnings Summary (SEC Form…](https://www.orbitalpha.cloud/results/rklb-q3-2026) | 1 | 1 | 2 | 商业航天与科技股跟踪频道 | [查看档案](people/Dave%20G%20Investing.md) |
| Devvrit Khatri | [arxiv](https://arxiv.org/search/?searchtype=author&query=Khatri%2C+Devvrit) | [The Art of Scaling Reinforcement Learning Com…](https://arxiv.org/abs/2510.13786) | 1 | 1 | 2 | UT Austin / Meta；ScaleRL (arXiv:2510.13786) 第一作者 | [查看档案](people/Devvrit%20Khatri.md) |
| Dwarkesh Patel | [Substack](https://www.dwarkesh.com/) | [SpaceX StarMind (AI1) Orbital AI Data Center …](https://x.com/elonmusk/status/2013676764099199156) | 2 | 1 | 4 | — | [查看档案](people/Dwarkesh%20Patel.md) |
| Elon Musk | [X](https://x.com/elonmusk) | [ING Groep \$500M Data Center Loan Portfolio BW…](https://www.reuters.com/markets/rates-bonds/ing-puts-500-million-data-center-loan-portfolio-up-sale-2026-11-05/) +3 | 4 | 4 | 8 | — | [查看档案](people/Elon%20Musk.md) |
| Gerard Williams III | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Gerard%20Williams%20III.md) |
| Guido Appenzeller | [X](https://x.com/appenz) | [The a16z Show: What the Internet Boom Teaches…](https://podcasts.apple.com/in/podcast/what-the-internet-boom-teaches-us-about-the-ai/id842818711?i=1000801194308) | 1 | 1 | 2 | Simplecast Show Notes 显式列明的本期主持之一。 | [查看档案](people/Guido%20Appenzeller.md) |
| Jeff Pu 蒲得宇 (@sssjeffpu) | [X](https://x.com/sssjeffpu) | [Nvidia attempts to rebound after Huang's resi…](https://seekingalpha.com/news/4534731-nvidia-attempts-to-rebound-after-huangs-resignation-gf-joins-the-downgrade-parade) +1 | 2 | 2 | 0 | — | [查看档案](people/Jeff%20Pu%20%E8%92%B2%E5%BE%97%E5%AE%87%20%28%40sssjeffpu%29.md) |
| Jiawei Jing | [ResearchGate](https://www.researchgate.net/search/publication?q=Jiawei+Jing+Makuhari+Development+Corporation) | [Running orbital AI data centers hot: chip lea…](https://www.researchgate.net/publication/406874564) | 1 | 1 | 2 | 围绕轨道 AI 数据中心热物理、太空碎片避让（DOI 10.21203/rs.3.rs-11500348/v1）及发射生命周期评估发表多项预… | [查看档案](people/Jiawei%20Jing.md) |
| John Bruno | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/John%20Bruno.md) |
| John Carmack | [X](https://x.com/ID_AA_Carmack) | [John Carmack & Elon Musk X Technical Thread o…](https://www.techspot.com/news/111952-john-carmack-proposes-fiber-optic-loops-high-speed.html) +1 | 2 | 2 | 4 | Keen Technologies 创始人，前 Oculus VR CTO、Meta Consulting CTO 及 id Softwar… | [查看档案](people/John%20Carmack.md) |
| Kohei Nakajima | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Nakajima%2C+Kohei) | [Scalable physical deep learning using optical…](https://doi.org/10.1038/s43588-026-01075-w) | 1 | 1 | 3 | 东京大学信息理工学系研究科副教授，物理储备池计算与直接反馈对齐（DFA）光学硬件训练核心学者，联合博士生张永博（Yongbo Zhang）与… | [查看档案](people/Kohei%20Nakajima.md) |
| Leah Martin | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Martin%2C+Leah) | [Seraphim Announces The Annual Reconstitution …](https://seraphim.vc/news/seraphim-announces-the-annual-reconstitution-for-the-seraphim-new-space-index/) | 1 | 1 | 1 | — | [查看档案](people/Leah%20Martin.md) |
| Martin Casado | [X](https://x.com/martin_casado) | [Why This Isn't the Dot-Com Bubble \| Martin Ca…](https://a16z.com/podcast/why-this-isnt-the-dot-com-bubble-martin-casado-on-wsjs-bold-names/) | 1 | 1 | 2 | 主导 a16z 基础设施投资。 | [查看档案](people/Martin%20Casado.md) |
| Matt Garman | [LinkedIn](https://www.linkedin.com/in/matt-garman) | [Amazon AWS CEO: AI boom is just getting start…](https://sources.news/p/aws-ceo-matt-garman-1-trillion) | 3 | 1 | 7 | 2024 年 6 月出任 AWS CEO；2005 年加入 Amazon，曾任 EC2 首位产品经理、计算业务副总裁及全球销售与营销高级副总… | [查看档案](people/Matt%20Garman.md) |
| Mike Volpi | [X](https://x.com/mavolpi) | [The a16z Show: What the Internet Boom Teaches…](https://podcasts.apple.com/in/podcast/what-the-internet-boom-teaches-us-about-the-ai/id842818711?i=1000801194308) | 1 | 1 | 2 | Simplecast Show Notes 显式列明的本期唯一受访嘉宾。 | [查看档案](people/Mike%20Volpi.md) |
| Ming-Chi Kuo (@mingchikuo) | [X](https://x.com/mingchikuo) | [Ming-Chi Kuo: 1H27 base iPhone 18 & iPhone 18…](https://x.com/mingchikuo/status/2070545159620809003) | 1 | 1 | 4 | 产业链一手调研首发入口 | [查看档案](people/Ming-Chi%20Kuo%20%28%40mingchikuo%29.md) |
| Modine Manufacturing | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Manufacturing%2C+Modine) | [2026Q3 数据中心液冷与流体管理季报对账：Modine 斩获 \$4B 长期产能协议（含…](https://investors.modine.com/news-releases/2026-11-q2-fy27-results) | 1 | 1 | 1 | — | [查看档案](people/Modine%20Manufacturing.md) |
| Myron Xie | [SemiAnalysis Author](https://semianalysis.com/myron-xie/) | [Revising Down Accelerator Demand and Shipment…](https://semianalysis.com/institutional/revising-down-accelerator-demand-and-shipment-outlook-nvidia-bears-the-brunt/) | 1 | 1 | 2 | SemiAnalysis 研究员，《Revising Down Accelerator Demand and Shipment Outloo… | [查看档案](people/Myron%20Xie.md) |
| nVent Electric | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Electric%2C+nVent) | [2026Q3 数据中心液冷与流体管理季报对账：Modine 斩获 \$4B 长期产能协议（含…](https://investors.modine.com/news-releases/2026-11-q2-fy27-results) | 1 | 1 | 1 | — | [查看档案](people/nVent%20Electric.md) |
| Ohm Rishabh Venkatachalam | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Venkatachalam%2C+Ohm) | [PLoRA: An NDP-Enhanced Pooled-Memory System f…](https://arxiv.org/abs/2608.05483v1) | 1 | 1 | 0 | — | [查看档案](people/Ohm%20Rishabh%20Venkatachalam.md) |
| Pat Gelsinger (X) | [X](https://x.com/PGelsinger) | [Former Intel CEO: Why This is the Best Time t…](https://a16z.com/podcast/former-intel-ceo-why-this-is-the-best-time-to-build-hardware/) | 1 | 1 | 2 | 现任 Playground Global 普通合伙人，前 Intel CEO（2021–2024）与前 VMware CEO。 | [查看档案](people/Pat%20Gelsinger%20%28X%29.md) |
| Paul Kunhart | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Paul%20Kunhart.md) |
| Peter Beck | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Peter%20Beck.md) |
| Qingyuan Lin | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/Qingyuan%20Lin.md) |
| Raghu Raghuram | [X](https://x.com/RaghuRaghuram)、[rss](https://substack.com/) | [The a16z Show: What the Internet Boom Teaches…](https://podcasts.apple.com/in/podcast/what-the-internet-boom-teaches-us-about-the-ai/id842818711?i=1000801194308) | 1 | 1 | 2 | Simplecast Show Notes 显式列明的本期主持之一。 | [查看档案](people/Raghu%20Raghuram.md) |
| Ram Srinivasan | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Ram%20Srinivasan.md) |
| Samuel Indyk | [arXiv](https://arxiv.org/search/?searchtype=author&query=Indyk%2C+Samuel) | [Reduced-Mass Orbital AI Inference via Integra…](https://arxiv.org/abs/2604.07760) | 1 | 1 | 2 | University of Austin (UATX) 研究人员，arXiv:2604.07760 共同作者。 | [查看档案](people/Samuel%20Indyk.md) |
| Shaun Maguire | [X](https://x.com/shaunmmaguire) | [SpaceX StarMind (AI1) Orbital AI Data Center …](https://x.com/elonmusk/status/2013676764099199156) +1 | 3 | 2 | 6 | — | [查看档案](people/Shaun%20Maguire.md) |
| Slava G. Turyshev | [arXiv](https://arxiv.org/search/?searchtype=author&query=Turyshev%2C+Slava+G) | [Orbital Data Centers: Spacecraft Constraints …](https://arxiv.org/abs/2604.27197) | 1 | 1 | 2 | NASA Jet Propulsion Laboratory (JPL) / Caltech 研究员，长期研究航天器系统工程与轨道数据中心可… | [查看档案](people/Slava%20G.%20Turyshev.md) |
| Stefanos Kaxiras | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Kaxiras%2C+Stefanos) | [Who Needs DRAM? We Have Fiber](https://arxiv.org/abs/2607.08407) | 1 | 1 | 3 | 乌普萨拉大学计算机体系结构讲席教授，长期深耕缓存一致性、内存层级能效与超算互连，主导 Fiber Memory 延迟线权重广播研究。 | [查看档案](people/Stefanos%20Kaxiras.md) |
| Stephen Gaalema | [arXiv](https://arxiv.org/search/?searchtype=author&query=Gaalema%2C+Stephen) | [Reduced-Mass Orbital AI Inference via Integra…](https://arxiv.org/abs/2604.07760) | 1 | 1 | 2 | 芯片与系统设计工程师（曾任职 Black Forest Engineering / Luminar Technologies），arXiv:… | [查看档案](people/Stephen%20Gaalema.md) |
| Tony Hwong (Tony老师傅) | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Tony%20Hwong%20%28Tony%E8%80%81%E5%B8%88%E5%82%85%29.md) |
| Vertiv Holdings | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Holdings%2C+Vertiv) | [2026Q3 数据中心液冷与流体管理季报对账：Modine 斩获 \$4B 长期产能协议（含…](https://investors.modine.com/news-releases/2026-11-q2-fy27-results) | 1 | 1 | 1 | — | [查看档案](people/Vertiv%20Holdings.md) |
| Vince is Bullish | [YouTube](https://www.youtube.com/@vinceisbullish) | [Rocket Lab Q3 2026 Earnings Summary (SEC Form…](https://www.orbitalpha.cloud/results/rklb-q3-2026) | 1 | 1 | 2 | 社区型航天投资观察者，与 Dave G、Scott O、Matt 联合制作 Rocket Lab Weekly。 | [查看档案](people/Vince%20is%20Bullish.md) |
| WNT Energy Research Catalog | [Research Portal](https://research.wntenergy.ca/) | [WNT Energy Research: US Data Center Panorama …](https://research.wntenergy.ca/en/a018/) | 1 | 1 | 3 | 非商业研究目录门户 | [查看档案](people/WNT%20Energy%20Research%20Catalog.md) |
| Xe Iaso | [official\_site](https://xeiaso.net/) | [Presigned URLs are technically a security vul…](https://www.tigrisdata.com/blog/presigned-urls-security-vuln/) | 1 | 1 | 0 | — | [查看档案](people/Xe%20Iaso.md) |
| Xingang Guo | [GitHub](https://github.com/xingang2) | [xingang2/image\_process — GitHub Repository Up…](https://github.com/xingang2/image_process) | 1 | 1 | 0 | — | [查看档案](people/Xingang%20Guo.md) |
| Yichen Lin | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Lin%2C+Yichen) | [PLoRA: An NDP-Enhanced Pooled-Memory System f…](https://arxiv.org/abs/2608.05483v1) | 1 | 1 | 0 | — | [查看档案](people/Yichen%20Lin.md) |
| Yikai Li | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Li%2C+Yikai) | [PLoRA: An NDP-Enhanced Pooled-Memory System f…](https://arxiv.org/abs/2608.05483v1) | 1 | 1 | 0 | — | [查看档案](people/Yikai%20Li.md) |
| Zheng Wang | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Wang%2C+Zheng) | [PLoRA: An NDP-Enhanced Pooled-Memory System f…](https://arxiv.org/abs/2608.05483v1) | 1 | 1 | 0 | — | [查看档案](people/Zheng%20Wang.md) |
| Zhongkai Yu | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Yu%2C+Zhongkai) | [PLoRA: An NDP-Enhanced Pooled-Memory System f…](https://arxiv.org/abs/2608.05483v1) | 1 | 1 | 0 | — | [查看档案](people/Zhongkai%20Yu.md) |
| 宁南山 | [wechat](https://mp.weixin.qq.com/) | [静悄悄的超越---为什么我对大陆半导体产业最终超过台湾感到乐观](https://mp.weixin.qq.com/s/DiUDhjB8Kv3M5e56I61Qyw) | 1 | 1 | 3 | 具身智能行业评论原创专栏 | [查看档案](people/%E5%AE%81%E5%8D%97%E5%B1%B1.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Advanced Power | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Advanced%20Power.md) |
| AEP Ohio | [Official Website](https://www.aepohio.com/) | [AEP Ohio Updates PUCO on Data Center Load: Fi…](https://www.aepohio.com/company/news/view?releaseID=10753) | 1 | 1 | 3 | AEP 旗下俄亥俄配电公用事业主体，服务中部与南部俄亥俄数据中心走廊 | [查看档案](companies/AEP%20Ohio.md) |
| Akamai | [Official Website](https://www.akamai.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) +4 | 3 | 5 | 3 | — | [查看档案](companies/Akamai.md) |
| Alberta Electric System Operator (AESO) | [Official Website](https://www.aeso.ca/) | [AESO Newsroom: Albertans Asked to Conserve Po…](https://www.aeso.ca/aeso/newsroom/albertans-asked-to-conserve-power-to-minimize-potential-for-rotating-outages/) | 1 | 1 | 2 | 负责阿省电网实时调度、警报发布与大负荷并网队列管理 | [查看档案](companies/Alberta%20Electric%20System%20Operator%20%28AESO%29.md) |
| Alberta Market Surveillance Administrator (MSA) | [Official Website](https://www.albertamsa.ca/) | [Alberta Electricity System Events on January …](https://www.albertamsa.ca/assets/Documents/January-and-April-2024-Event-Report.pdf) | 1 | 1 | 2 | 阿省电力与天然气市场独立监管机构 | [查看档案](companies/Alberta%20Market%20Surveillance%20Administrator%20%28MSA%29.md) |
| Amazon Web Services (AWS) | [Official Site](https://aws.amazon.com/) | [AWS announces TorchNeuron: Native PyTorch Sup…](https://aws.amazon.com/about-aws/whats-new/2026/10/aws-announce-native-pytorch-support-trainium/) +1 | 1 | 2 | 1 | — | [查看档案](companies/Amazon%20Web%20Services%20%28AWS%29.md) |
| Amazon.com, Inc. | [website](https://ir.aboutamazon.com/)、[website](https://www.aboutamazon.com/) | [Amazon.com, Inc. (NASDAQ: AMZN) Q3 2026 Form …](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm) +3 | 3 | 4 | 5 | Amazon.com, Inc. 官方定价公告 Amazon 企业官方新闻中心 | [查看档案](companies/Amazon.com%2C%20Inc..md) |
| AMD | [web](https://www.amd.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | — | [查看档案](companies/AMD.md) |
| AMEC | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/AMEC.md) |
| Anthropic | [网站](https://www.anthropic.com/) | [Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Sl…](https://www.sec.gov/) +2 | 3 | 3 | 7 | 与库内既有 Anthropic 主体一致 | [查看档案](companies/Anthropic.md) |
| Apple | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Apple.md) |
| APR Energy | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/APR%20Energy.md) |
| Arista Networks | [公司官网](https://www.arista.com/)、[公司IR](https://investors.arista.com/) | [Arista Networks, Inc. (NYSE: ANET) Q3 2026 Fo…](https://www.sec.gov/edgar/browse/?CIK=0001596532) | 1 | 1 | 1 | — | [查看档案](companies/Arista%20Networks.md) |
| Arm | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Arm.md) |
| Asianometry | [YouTube](https://www.youtube.com/@Asianometry) | [Looking Back at 2026](https://www.youtube.com/watch?v=so5AeaU7srU) | 1 | 1 | 0 | — | [查看档案](companies/Asianometry.md) |
| Ayar Labs | [机构官网](https://ayarlabs.com/) | [Wiwynn, Ayar Labs, and GUC Advance Co-Package…](https://www.wiwynn.com/news/wiwynn-ayar-labs-and-guc-advance-co-packaged-optics-with-live-demonstration-of-integrated-optical-compute-system-at-ocp-global-summit-2026) | 1 | 1 | 2 | • 硅光子与光学I/O芯片企业，主研TeraPHY与SuperNova。 • 专注AI算力集群Scale-up域超低功耗高密度光互连。 • … | [查看档案](companies/Ayar%20Labs.md) |
| Bloom Energy | [机构官网](https://www.bloomenergy.com/) | [ING Groep \$500M Data Center Loan Portfolio BW…](https://www.reuters.com/markets/rates-bonds/ing-puts-500-million-data-center-loan-portfolio-up-sale-2026-11-05/) | 1 | 1 | 1 | • 固体氧化物燃料电池（SOFC）龙头（NYSE: BE）。 • 获Project Jupiter最高2.45GW微电网订单（签约1.2GW… | [查看档案](companies/Bloom%20Energy.md) |
| Broadcom | [official\_site](https://www.broadcom.com/) | [Scaling Optical Interconnects for AI: Manufac…](https://www.ecocexhibition.com/wp-content/uploads/ECOC26-Market-Focus-R.Pancholy.pdf) | 1 | 1 | 1 | AI 交换芯片（Tomahawk 系列）、定制 XPU、DSP 与硅光 CPO/OCI 原厂 | [查看档案](companies/Broadcom.md) |
| Cadence Design Systems | [web](https://www.cadence.com/)、[Official Site](https://community.cadence.com/) | [Scale-Up Ethernet Ecosystem Ramps Up: Cadence…](https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available) | 1 | 1 | 3 | 硅 IP 与 EDA 厂商官方域名根目录 | [查看档案](companies/Cadence%20Design%20Systems.md) |
| Cadence SoC and IP Blogs | [web](https://community.cadence.com/cadence_blogs_8/b/ip) | [Scale-Up Ethernet Ecosystem Ramps Up: Cadence…](https://community.cadence.com/cadence_blogs_8/b/ip/posts/scale-up-ethernet-ecosystem-ramps-up-cadence-esun-controller-ip-available) | 1 | 1 | 3 | 接口 IP 与高速互连技术文章官方发布索引页 | [查看档案](companies/Cadence%20SoC%20and%20IP%20Blogs.md) |
| Cambricon | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Cambricon.md) |
| Caterpillar | [website](https://www.caterpillar.com/) | [Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Sl…](https://www.sec.gov/) +1 | 2 | 2 | 3 | — | [查看档案](companies/Caterpillar.md) |
| Cerebras Systems Inc. | [website](https://cerebras.ai/)、[website](https://investors.cerebras.ai/) | [Cerebras Systems Q3 2026 Earnings Release (SE…](https://www.sec.gov/Archives/edgar/data/2021728/000162828026073366/cbrsannouncesfinancialresu.htm) +1 | 1 | 2 | 2 | 晶圆级 AI 算力公司官网 CIK 0002021728 财报归属主体 | [查看档案](companies/Cerebras%20Systems%20Inc..md) |
| ChipMOS TECHNOLOGIES INC. | [公司官网](https://www.chipmos.com/) | [CHIPMOS TECHNOLOGIES INC (IMOS) (6-K) — 重大合同/…](https://www.sec.gov/Archives/edgar/data/1123134/000119312526513910/imos-ex99_1.htm) | 1 | 1 | 1 | 台湾外包半导体封测厂商（TWSE: 8150 / Nasdaq: IMOS） | [查看档案](companies/ChipMOS%20TECHNOLOGIES%20INC..md) |
| Cloudflare | [Official Site](https://www.cloudflare.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | 全球边缘网络与 Serverless 执行云平台，旗下 Cloudflare R2 主打 \$0.015/GB/月零出口费对象存储。 | [查看档案](companies/Cloudflare.md) |
| Conductor (Melty Labs) | [Official Site](https://conductor.build/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | AI 编程多 Agent 并行编排客户端开发商（YC S24），2026年3月完成 Spark 与 Matrix 领投的 2,200 万美元… | [查看档案](companies/Conductor%20%28Melty%20Labs%29.md) |
| CoreWeave | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/CoreWeave.md) |
| Cursor (Anysphere) | [Official Site](https://www.cursor.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | 头部 AI 原生代码编辑器与云端后台 Agent 平台（Background Agents 基于独立远程虚拟机沙盒并行执行分支任务），202… | [查看档案](companies/Cursor%20%28Anysphere%29.md) |
| CXMT | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/CXMT.md) |
| Daytona | [Official Site](https://www.daytona.io/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | 专注亚百毫秒级（\<100ms）AI Agent 专用代码执行沙盒基础设施，2026年10月完成 FirstMark 领投的 6,000 万… | [查看档案](companies/Daytona.md) |
| DeepSeek API Docs | [Web](https://api-docs.deepseek.com/) | [Models & Pricing \| DeepSeek API Docs](https://api-docs.deepseek.com/quick_start/pricing) +1 | 1 | 2 | 2 | — | [查看档案](companies/DeepSeek%20API%20Docs.md) |
| DeepSeek（深度求索） | [GitHub](https://github.com/deepseek-ai)、[Official Website](https://www.deepseek.com/) | [DeepInfer: High-performance, large-scale infe…](https://github.com/deepseek-ai/DeepInfer/blob/main/README.md) +3 | 3 | 4 | 7 | — | [查看档案](companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) |
| Doosan Enerbility | [机构官网](https://www.doosanenerbility.com/) | [Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Sl…](https://www.sec.gov/) +1 | 2 | 2 | 3 | • 韩国重型能源装备与核电/燃机锻造龙头（KRX: 034020），全球第 5 家掌握独立 H 级重型燃气轮机设计与超合金涡轮叶片制造的主机… | [查看档案](companies/Doosan%20Enerbility.md) |
| Dropbox | [Official Site](https://www.dropbox.com/) | [The Most Expensive ClickHouse Query Is the Re…](https://www.tigrisdata.com/blog/clickhouse-zero-egress/) +14 | 15 | 15 | 6 | — | [查看档案](companies/Dropbox.md) |
| DuPont | [Official IR / SEC Filings](https://www.investors.dupont.com/) | [Singapore Green Data Centre Roadmap & BCA-IMD…](https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/singapore-green-data-centre-roadmap) | 1 | 1 | 1 | 旗下 DuPont Water Solutions 供应 FilmTec 抗污染反渗透膜 (RO)、IntegraFlux 超滤膜 (UF)… | [查看档案](companies/DuPont.md) |
| E2B | [Official Site](https://e2b.dev/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | 开源 AI Agent 云端代码执行沙盒标准制定者（基于 AWS Firecracker 实现 150ms 极速启动完整 Linux Mic… | [查看档案](companies/E2B.md) |
| Eco Wave Power | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Eco%20Wave%20Power.md) |
| ECOC Exhibition | [conference\_site](https://www.ecocexhibition.com/) | [Scaling Optical Interconnects for AI: Manufac…](https://www.ecocexhibition.com/wp-content/uploads/ECOC26-Market-Focus-R.Pancholy.pdf) | 1 | 1 | 1 | ECOC 2026 Special Symposium 与 Market Focus 官方演讲文档发布平台 | [查看档案](companies/ECOC%20Exhibition.md) |
| Ecolab | [Official IR / SEC Filings](https://www.ecolab.com/investors) | [Singapore Green Data Centre Roadmap & BCA-IMD…](https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/singapore-green-data-centre-roadmap) | 1 | 1 | 1 | 旗下 Nalco Water 垄断北美 AIDC 冷却塔 3D TRASAR 药剂，并斥资 \$6.55B 收购 Ovivo Electro… | [查看档案](companies/Ecolab.md) |
| EdgeConneX | [Web](https://www.edgeconnex.com/) | [PowerConneX Ashville Energy Center Project In…](https://www.edgeconnex.com/ashville-oh-energy-center/) | 2 | 1 | 7 | PowerConneX 关联母公司及 Ashville 数据中心园区开发商官网 | [查看档案](companies/EdgeConneX.md) |
| Fermi America | [website](https://investor.fermiamerica.com/) | [Fermi Inc. Q3 2026 Form 10-Q (Project Matador…](https://www.sec.gov/Archives/edgar/data/2071778/000207177826000058/frmi-20260930.htm) | 1 | 1 | 2 | Fermi America 投资者关系入口 | [查看档案](companies/Fermi%20America.md) |
| Flex | [Corporate IR](https://investors.flex.com/) | [FLEX LTD. (FLEX) (8-K) — 重大合同/订单披露 (2026-12-1…](https://www.sec.gov/Archives/edgar/data/866374/000119312526495915/d176167dex991.htm) | 1 | 1 | 2 | — | [查看档案](companies/Flex.md) |
| Ford From the Road Newsroom | [Official Website](https://www.fromtheroad.ford.com/) | [Ford takes stake in spacecraft maker Revoluti…](https://www.automotiveworld.com/news/ford-takes-stake-in-spacecraft-maker-revolution-space/) | 1 | 1 | 3 | 发布本次战略投资原始通稿的官方新闻平台 | [查看档案](companies/Ford%20From%20the%20Road%20Newsroom.md) |
| Ford Motor Company | [Official Website](https://www.ford.com/) | [Ford takes stake in spacecraft maker Revoluti…](https://www.automotiveworld.com/news/ford-takes-stake-in-spacecraft-maker-revolution-space/) | 1 | 1 | 3 | 汽车工业制造能力输出方母体 | [查看档案](companies/Ford%20Motor%20Company.md) |
| FTAI Aviation | [website](https://www.ftaiaviation.com/) | [Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Sl…](https://www.sec.gov/) +3 | 4 | 4 | 6 | FTAI Aviation 官网入口 | [查看档案](companies/FTAI%20Aviation.md) |
| FuelCell Energy | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/FuelCell%20Energy.md) |
| GE Aerospace | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/GE%20Aerospace.md) |
| GE Vernova | [website](https://www.gevernova.com/) | [GE Vernova LM6000 Aeroderivative Gas Turbine …](https://www.gevernova.com/gas-power/products/gas-turbines/lm6000) +1 | 2 | 2 | 4 | GE Vernova 官网入口 | [查看档案](companies/GE%20Vernova.md) |
| GEOST | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/GEOST.md) |
| Heraeus Covantics | [Official Website](https://www.heraeus-covantics.com/) | [Next Generation Fiber Technologies for AI DC …](https://www.ecocexhibition.com/wp-content/uploads/Mon-1500-Jan-Vydra-202609-ECOC-Presentation.pdf) +1 | 1 | 2 | 1 | Specialty optical fiber and quartz manufacturer partnering with Micros… | [查看档案](companies/Heraeus%20Covantics.md) |
| Heron Power | [website](https://www.heronpower.com/) | [Intersect Reserves 1.5 GW of Heron Link Manuf…](https://www.heronpower.com/news/intersect-reserves-1-5-gw-of-heron-link-manufacturing-capacity-for-solar) | 1 | 1 | 2 | Heron Power Electronics 官网主页（前 Tesla 高管 Drew Baglino 创立） | [查看档案](companies/Heron%20Power.md) |
| Hua Hong Semiconductor | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Hua%20Hong%20Semiconductor.md) |
| Huawei | [昇腾官网](https://www.hiascend.com/)、[机构官网](https://www.huawei.com/) | [Atlas 950 SuperPoD Product Specifications (As…](https://www.hiascend.com/en-sg/hardware/cluster) +1 | 1 | 2 | 4 | — | [查看档案](companies/Huawei.md) |
| Hubble Network | [Website](https://hubble.com/) | [Hubble Network Opens Satellite Coverage to Al…](https://hubble.com/news/hubble-network-opens-satellite-coverage-to-all-bluetooth-devices-raises-200-million-series-c-at-1.6-billion-valuation) +4 | 1 | 5 | 2 | 低功耗蓝牙直连近地轨道卫星物联网网络运营商（YC W22） | [查看档案](companies/Hubble%20Network.md) |
| HUMAIN | [机构官网](https://www.humain.com/) | [Qualcomm Unveils AI200 and AI250 with Saudi H…](https://www.qualcomm.com/news/releases/2025/10/qualcomm-unveils-ai200-and-ai250-redefining-rack-scale-data-center-inference-performance-for-the-ai-era) | 1 | 1 | 3 | • 沙特主权AI全栈旗舰公司（PIF持股51% + 沙特阿美持股49%，CEO Tareq Amin）。 • 统筹沙特GW级AI数据中心（H… | [查看档案](companies/HUMAIN.md) |
| INNIO | [机构官网](https://www.innio.com/) | [ING Groep \$500M Data Center Loan Portfolio BW…](https://www.reuters.com/markets/rates-bonds/ing-puts-500-million-data-center-loan-portfolio-up-sale-2026-11-05/) | 1 | 1 | 1 | • 颜巴赫与瓦克夏燃气内燃机母公司（Nasdaq: INIO）。 • 数据中心微电网推动在手订单达80亿美元、排产至2031年。 • 上市后… | [查看档案](companies/INNIO.md) |
| Intel | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Intel.md) |
| Intersect Power | [website](https://www.intersectpower.com/) | [Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Sl…](https://www.sec.gov/) +1 | 2 | 2 | 5 | Intersect Power 官网主页（Alphabet 收购的清洁能源与数据中心开发平台） | [查看档案](companies/Intersect%20Power.md) |
| King Environmental Services (KES) | [Official Website](https://www.kingenvironmental.co.uk/) | [2026Q3 数据中心液冷与流体管理季报对账：Modine 斩获 \$4B 长期产能协议（含…](https://investors.modine.com/news-releases/2026-11-q2-fy27-results) | 1 | 1 | 1 | — | [查看档案](companies/King%20Environmental%20Services%20%28KES%29.md) |
| MediaTek | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/MediaTek.md) |
| Mercor Research | [Official Site](https://www.mercor.com/research/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | Mercor 研究主页 | [查看档案](companies/Mercor%20Research.md) |
| Meta | [Official Website](https://ai.meta.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) +1 | 2 | 2 | 2 | 一作 Anikait Singh 与通讯/资深作者 Rémi Munos 归属 Meta Superintelligence Labs。 | [查看档案](companies/Meta.md) |
| Micron | [website](https://investors.micron.com/) | [Micron Technology, Inc. Reports Record Fiscal…](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/) +1 | 1 | 2 | 1 | CIK 0000723125 官方投资者页面 | [查看档案](companies/Micron.md) |
| MiniMax | [web](https://www.minimax.io/) | [MiniMax M4: The Intelligence Frontier Under C…](https://www.minimax.io/blog/m4) | 1 | 1 | 4 | — | [查看档案](companies/MiniMax.md) |
| MiniMax-AI | [github](https://github.com/MiniMax-AI) | [MiniMax-AI/MFlashKV: Accelerator-driven 4 KiB…](https://github.com/MiniMax-AI/MFlashKV) +2 | 2 | 3 | 7 | MiniMax 官方 GitHub 开源组织账号 | [查看档案](companies/MiniMax-AI.md) |
| Mitsubishi Power | [Official Website](https://power.mhi.com/) | [FT4000 SWIFTPAC Product Specification Page (F…](https://power.mhi.com/products/aerogasturbines/lineup/ft4000sp) | 1 | 1 | 2 | 三菱重工旗下火力与航改燃气轮机品牌 | [查看档案](companies/Mitsubishi%20Power.md) |
| Mitsubishi Power Aero | [Official Website](https://power.mhi.com/group/aero/) | [FT4000 SWIFTPAC Gas Turbine Package Official …](https://power.mhi.com/group/aero/media/941/download/FT4000.pdf) +2 | 1 | 3 | 2 | 三菱重工旗下航改燃气轮机子公司，运营 FT8 与 FT4000 产品线 | [查看档案](companies/Mitsubishi%20Power%20Aero.md) |
| Modal | [Official Site](https://modal.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | — | [查看档案](companies/Modal.md) |
| Modine Manufacturing | [Investor Relations](https://investors.modine.com/) | [2026Q3 数据中心液冷与流体管理季报对账：Modine 斩获 \$4B 长期产能协议（含…](https://investors.modine.com/news-releases/2026-11-q2-fy27-results) | 1 | 1 | 1 | — | [查看档案](companies/Modine%20Manufacturing.md) |
| Modular | [official](https://www.modular.com/)、[github](https://github.com/modular) | [Qualcomm HBC Demonstrates AI Inference Leader…](https://www.qualcomm.com/news/onq/2026/11/qualcomm-hbc-demonstrates-ai-inference-leadership-with-validated-silicon) +1 | 2 | 2 | 3 | MAX 推理平台与 Mojo 系统编程语言官方发布主体 MAX 与 Mojo 开源代码与内核仓库入口 | [查看档案](companies/Modular.md) |
| Montage Technology | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Montage%20Technology.md) |
| MTU Aero Engines | [Official Website](https://www.mtu.de/) | [MTU Aero Engines JT8D-200 Official Technical …](https://www.mtu.de/engines/commercial-aircraft-engines/narrowbody-and-regional-jets/jt8d-200/) +2 | 1 | 3 | 2 | 普惠 JT8D-200（12.5%）、PW2000（21.2%）与 IAE V2500（16%）风险收益共担合作伙伴 | [查看档案](companies/MTU%20Aero%20Engines.md) |
| Mynaric | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Mynaric.md) |
| Nanya Technology | [website](https://www.nanya.com/) | [Nanya Technology Reports Results for the Thir…](https://www.nanya.com/Content/InvestorCalendar/6729_20261012_Press%20Release_NTC%203Q26%20Financial%20Report.pdf) | 1 | 1 | 2 | 南亚科技股份有限公司（TWSE: 2408）官方投资者页面 | [查看档案](companies/Nanya%20Technology.md) |
| NAURA | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/NAURA.md) |
| NeuralTalk | [wechat](https://mp.weixin.qq.com/) | [The AI Compute Crisis: Why We Need Thousands …](https://www.youtube.com/watch?v=UZ8eYaAf08M) | 1 | 1 | 3 | 20VC 访谈中文深度整理渠道 | [查看档案](companies/NeuralTalk.md) |
| Nutanix | [Official Site](https://www.nutanix.com/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | 企业级超融合与虚拟化替代纯正龙头（NASDAQ: NTNX），凭自研 KVM 虚拟化管理程序 AHV（核心采用率 92%）大举承接逃离 Br… | [查看档案](companies/Nutanix.md) |
| NuvaCore | [Official Site](https://nuvacore.ai/) | [NUVACORE to Raise Over \$200 Million to Redef…](https://nuvacore.ai/news/nuvacore-to-raise-over-200-million-to-redefine-cpu-performance-for-the-ai-era) +1 | 1 | 2 | 3 | 管理层履历与工程分工一手档案 | [查看档案](companies/NuvaCore.md) |
| Nuvia | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Nuvia.md) |
| nVent Electric | [Investor Relations](https://investors.nvent.com/) | [2026Q3 数据中心液冷与流体管理季报对账：Modine 斩获 \$4B 长期产能协议（含…](https://investors.modine.com/news-releases/2026-11-q2-fy27-results) | 1 | 1 | 1 | — | [查看档案](companies/nVent%20Electric.md) |
| NVIDIA | [Official Website](https://www.nvidia.com/) | [NVIDIA GB200 NVL72 Official Architecture & Sp…](https://www.nvidia.com/en-sg/data-center/gb200-nvl72/) +5 | 6 | 6 | 10 | 论文主导研究机构官网。 | [查看档案](companies/NVIDIA.md) |
| OnePWR Solutions | [机构官网](https://www.onepwrsolutions.com/) | [Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Sl…](https://www.sec.gov/) | 1 | 1 | 3 | — | [查看档案](companies/OnePWR%20Solutions.md) |
| OpenAI | [Official Site](https://openai.com/) | [From better models to faster inference with E…](https://openai.com/index/faster-inference-with-etched) | 1 | 1 | 1 | 复用库内既有 OpenAI 主体 | [查看档案](companies/OpenAI.md) |
| OPPO | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/OPPO.md) |
| Opus Bloom Capital | — | 待补 | 1 | 0 | 9 | — | [查看档案](companies/Opus%20Bloom%20Capital.md) |
| Oracle | [机构官网](https://www.oracle.com/) | [ING Groep \$500M Data Center Loan Portfolio BW…](https://www.reuters.com/markets/rates-bonds/ing-puts-500-million-data-center-loan-portfolio-up-sale-2026-11-05/) | 1 | 1 | 1 | • 全球云基础设施与数据库巨头（NYSE: ORCL）。 • Stargate与新墨西哥州Project Jupiter主承租人。 • 因天… | [查看档案](companies/Oracle.md) |
| Orbit Alpha | [Website](https://www.orbitalpha.cloud/) | [Rocket Lab Q3 2026 Earnings Summary (SEC Form…](https://www.orbitalpha.cloud/results/rklb-q3-2026) +1 | 1 | 2 | 2 | 因 Rocket Lab 官网及 GlobeNewswire 返回 403 拦截，作为 Q3 8-K 数字核验辅助入口。 | [查看档案](companies/Orbit%20Alpha.md) |
| Piotech | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Piotech.md) |
| PowerConneX | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/PowerConneX.md) |
| Pratt & Whitney | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Pratt%20%26%20Whitney.md) |
| PW Power Systems | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/PW%20Power%20Systems.md) |
| PyTorch | [website](https://pytorch.org/) | [Introducing TorchNeuron: Native PyTorch backe…](https://pytorch.org/blog/introducing-torchneuron-native-pytorch-backend-for-aws-trainium/) | 1 | 1 | 1 | 开源深度学习框架官方站点 | [查看档案](companies/PyTorch.md) |
| Qualcomm | [机构官网](https://www.qualcomm.com/) | [Qualcomm HBC Demonstrates AI Inference Leader…](https://www.qualcomm.com/news/onq/2026/11/qualcomm-hbc-demonstrates-ai-inference-leadership-with-validated-silicon) | 1 | 1 | 3 | — | [查看档案](companies/Qualcomm.md) |
| RATLOG | [Website](https://www.ratlog.space/) | [RATLOG: Reusable heavy-lift rockets powered b…](https://www.ycombinator.com/launches/Vkz-ratlog-reusable-heavy-lift-rockets-powered-by-an-engine-with-90-fewer-parts) +1 | 1 | 2 | 2 | 德国德累斯顿可复用重型运载火箭初创公司（YC F26） | [查看档案](companies/RATLOG.md) |
| Repsol | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Repsol.md) |
| Repsol Official Website | [web](https://www.repsol.com/) | [Repsol boosts Spanish industry with its large…](https://www.repsol.com/en/press-room/press-releases/2026/repsol-boosts-spanish-industry-largest-renewable-hydrogen-investment-tarragona/index.cshtml) | 2 | 1 | 4 | — | [查看档案](companies/Repsol%20Official%20Website.md) |
| Revolution Space | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Revolution%20Space.md) |
| Rocket Lab | [Official Website](https://www.rocketlabcorp.com/)、[Investor Relations](https://investors.rocketlabcorp.com/)、[GitHub](https://github.com/rocketlab) | [Rocket Lab Q3 2026 Earnings Summary (SEC Form…](https://www.orbitalpha.cloud/results/rklb-q3-2026) +3 | 2 | 4 | 5 | 航天发射与太空系统主体官网 发布 GEOST 收购交割公告的官方 IR 渠道 官方代码托管入口。 | [查看档案](companies/Rocket%20Lab.md) |
| Rocket Lab (X) | [X](https://x.com/RocketLab) | [Rocket Lab Q3 2026 Earnings Summary (SEC Form…](https://www.orbitalpha.cloud/results/rklb-q3-2026) | 1 | 1 | 2 | 发布发射任务实时动态与硬件测试进展。 | [查看档案](companies/Rocket%20Lab%20%28X%29.md) |
| RTX | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/RTX.md) |
| Samsung Electronics | [website](https://news.samsung.com/global/) | [Samsung Electronics Announces Third Quarter 2…](https://news.samsung.com/global/samsung-electronics-announces-third-quarter-2026-results) | 1 | 1 | 2 | 三星电子官方全球新闻与季度财报发布站 | [查看档案](companies/Samsung%20Electronics.md) |
| SB Energy | [机构官网](https://sbenergy.com/) | [ING Groep \$500M Data Center Loan Portfolio BW…](https://www.reuters.com/markets/rates-bonds/ing-puts-500-million-data-center-loan-portfolio-up-sale-2026-11-05/) +1 | 2 | 2 | 4 | 软银集团旗下能源与AI数据中心基础设施开发平台 | [查看档案](companies/SB%20Energy.md) |
| SemiAnalysis | [website](https://semianalysis.com/) | [Nvidia and the World Without Jensen](https://semianalysis.com/p/nvidia-and-the-world-without-jensen) +1 | 2 | 2 | 4 | 半导体与 AI 基础设施研究机构 SemiAnalysis 主站 | [查看档案](companies/SemiAnalysis.md) |
| Siemens Energy | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Siemens%20Energy.md) |
| Siemens Energy / Omterra Official Website | [website](https://www.omterra.com/global/en/home.html) | [Siemens Energy Annual Report 2026 (Note 31 Su…](https://assets.omterra.com/dam/291c5ae6-7070-4bb0-ae3b-b51c008ba5dc/2026-12-10_Siemens-Energy-Annual-Report-2026_EN-pdf_Original%20file.pdf) +3 | 1 | 4 | 2 | 同主体统一官网入口 | [查看档案](companies/Siemens%20Energy%20_%20Omterra%20Official%20Website.md) |
| SK Hynix | [website](https://news.skhynix.com/) | [SK hynix Announces 3Q26 Financial Results](https://news.skhynix.com/en/q3-2026-business-results/) | 1 | 1 | 1 | 官方季度业绩与产能公告站点 | [查看档案](companies/SK%20Hynix.md) |
| SMIC | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/SMIC.md) |
| Solaris Energy Infrastructure | [Official Website](https://www.solaris-energy.com/) | [Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Sl…](https://www.sec.gov/) +1 | 2 | 2 | 3 | — | [查看档案](companies/Solaris%20Energy%20Infrastructure.md) |
| SpaceX | [官方网站](https://www.spacex.com/) | [Fusion Fund Investment Methodology, CXO Netwo…](https://www.fusionfund.com/insights) +4 | 5 | 5 | 13 | 商业航天、Starlink 与轨道/地面 AI 算力公司（NASDAQ: SPCX）；2026 年 6 月完成 IPO，采用 Class A… | [查看档案](companies/SpaceX.md) |
| Tecogen | — | 待补 | 1 | 0 | 9 | — | [查看档案](companies/Tecogen.md) |
| Tenaga Nasional Berhad (TNB) | [TNB Official Site](https://www.tnb.com.my/) | [Southeast Asia & US Data Centre Regulatory, G…](https://www.cushmanwakefield.com/en/insights/asia-pacific-data-centre-update) | 1 | 1 | 1 | 马来西亚国家电网运营商与算力供电核心审批方。 | [查看档案](companies/Tenaga%20Nasional%20Berhad%20%28TNB%29.md) |
| thyssenkrupp nucera AG & Co. KGaA | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/thyssenkrupp%20nucera%20AG%20%26%20Co.%20KGaA.md) |
| thyssenkrupp nucera Official Website | [web](https://www.thyssenkrupp-nucera.com/) | [thyssenkrupp nucera to supply 150 MW of scalu…](https://www.thyssenkrupp-nucera.com/newsroom/news-press-releases/thyssenkrupp-nucera-to-supply-150-mw-of-scalumr-modules-for-tarragona-electrolyzer-co-owned-by-repsol-and-enagas-renovable) +1 | 2 | 2 | 4 | — | [查看档案](companies/thyssenkrupp%20nucera%20Official%20Website.md) |
| Tigris Data | [Website](https://www.tigrisdata.com/)、[GitHub](https://github.com/tigrisdata) | [The Most Expensive ClickHouse Query Is the Re…](https://www.tigrisdata.com/blog/clickhouse-zero-egress/) +5 | 6 | 6 | 6 | — | [查看档案](companies/Tigris%20Data.md) |
| Tigris Object Storage Blog | [official\_blog](https://www.tigrisdata.com/blog/) | [SigV4 authentication is surprisingly complica…](https://www.tigrisdata.com/blog/sigv4/) | 1 | 1 | 1 | — | [查看档案](companies/Tigris%20Object%20Storage%20Blog.md) |
| Together AI | [Official Site](https://www.together.ai/) | [Meta Acquisition of Conductor (Melty Labs), M…](https://conductor.build/) | 1 | 1 | 0 | 头部开源大模型推理与训练云平台，2024年12月全资收购 CodeSandbox，将毫秒级 Firecracker MicroVM 内存快照… | [查看档案](companies/Together%20AI.md) |
| TSMC | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/TSMC.md) |
| Turbalance | [机构官网](https://www.turbalabs.com/) | [Breaking Through the Network Wall: Petabit-Cl…](https://hoti.org/) | 1 | 1 | 5 | • AI 基础设施性能仿真与优化软件公司（数字孪生、GPU 吞吐与路由调优），帕洛阿尔托 / 海德堡；非交换芯片厂商。 • 与 LBNL 合… | [查看档案](companies/Turbalance.md) |
| Turner & Townsend | [Official Website](https://www.turnerandtownsend.com/) | [Turner & Townsend Data Centre Construction Co…](https://www.turnerandtownsend.com/insights/data-centre-construction-cost-index-2026-27/) | 1 | 1 | 2 | 全球基础设施与工料测量咨询机构 | [查看档案](companies/Turner%20%26%20Townsend.md) |
| US Data Center Projects | [Official Site](https://usdatacenterprojects.com/) | [OPSB Greenlights Behind-the-Meter Power for D…](https://usdatacenterprojects.com/ohio/opsb-greenlights-2150-mw-behind-the-meter-gas-generation-for-ohio-data-centers) | 1 | 1 | 3 | 覆盖美国 50 州数据中心建设、并网装机与项目追踪 | [查看档案](companies/US%20Data%20Center%20Projects.md) |
| Vantage Data Centers | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Vantage%20Data%20Centers.md) |
| Veolia | [Official IR](https://www.veolia.com/en/veolia-group/finance) | [Singapore Green Data Centre Roadmap & BCA-IMD…](https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/singapore-green-data-centre-roadmap) | 1 | 1 | 1 | 旗下 Veolia Water Technologies (HPD) 垄断全球高盐浓水强制循环蒸发结晶零液体排放 (ZLD) 系统，2025… | [查看档案](companies/Veolia.md) |
| Vertiv Holdings | [Investor Relations](https://investors.vertiv.com/) | [2026Q3 数据中心液冷与流体管理季报对账：Modine 斩获 \$4B 长期产能协议（含…](https://investors.modine.com/news-releases/2026-11-q2-fy27-results) | 1 | 1 | 1 | — | [查看档案](companies/Vertiv%20Holdings.md) |
| Winbond Electronics | [website](https://www.winbond.com/) | [Winbond Announces Q3 2026 Business Results](https://www.winbond.com/hq/about-winbond/news-and-events/news/news00593.html?__locale=en) | 1 | 1 | 2 | 华邦电子股份有限公司官方投资者与新闻发布站 | [查看档案](companies/Winbond%20Electronics.md) |
| WNT Energy Inc. | [website](https://www.wntenergy.ca/) | [WNT Energy Inc. Corporate Profile & Dongfang …](https://www.wntenergy.ca/) +1 | 4 | 2 | 9 | WNT Energy Inc. 官网入口 | [查看档案](companies/WNT%20Energy%20Inc..md) |
| Xylem | [Official IR / SEC Filings](https://www.xylem.com/en-us/investors/) | [Singapore Green Data Centre Roadmap & BCA-IMD…](https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/singapore-green-data-centre-roadmap) | 1 | 1 | 1 | 2023 年 \$7.5B 全股票收购 Evoqua，提供晶圆厂与数据中心前置 UF/RO/EDI 超纯水撬装站及 Bell & Gosse… | [查看档案](companies/Xylem.md) |
| YMTC | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/YMTC.md) |
| 中科星图 | [机构官网](https://www.geovis.com.cn/) | [中科星图股份有限公司关于拟与关联方共同投资设立参股公司暨关联交易的公告](http://static.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-16/688568_20261016_SZAU.pdf) | 1 | 1 | 3 | • 数字地球与空天信息软件企业，科创板上市。 • 业务覆盖特种领域、智慧政府、气象生态及云服务。 • 市值约200亿元（2026年口径），未… | [查看档案](companies/%E4%B8%AD%E7%A7%91%E6%98%9F%E5%9B%BE.md) |
| 国星宇航 | [机构官网](https://www.adaspace.com/) | [成都国星宇航科技股份有限公司 聆讯后资料集](https://www1.hkexnews.hk/app/sehk/2026/108536/documents/sehk26102900163_c.pdf) | 1 | 1 | 2 | • 商业卫星研制与星基解决方案独角兽，赴港上市。 • 研制AI大模型智算卫星，运营星算计划星座。 • 2026年4月Pre-IPO轮融资投后… | [查看档案](companies/%E5%9B%BD%E6%98%9F%E5%AE%87%E8%88%AA.md) |
| 广发证券（GF Securities） | [Official Site](https://www.gfgroup.com.hk/) | [GF SECURITIES Lowers Forecast for DRAM Price …](https://longbridge.com/en/news/306912924) | 2 | 1 | 3 | 广发证券香港机构主页 | [查看档案](companies/%E5%B9%BF%E5%8F%91%E8%AF%81%E5%88%B8%EF%BC%88GF%20Securities%EF%BC%89.md) |
| 纬颖科技 | [机构官网](https://www.wiwynn.com/) | [Wiwynn, Ayar Labs, and GUC Advance Co-Package…](https://www.wiwynn.com/news/wiwynn-ayar-labs-and-guc-advance-co-packaged-optics-with-live-demonstration-of-integrated-optical-compute-system-at-ocp-global-summit-2026) | 1 | 1 | 2 | • 云端IT基础设施与服务器ODM厂商，纬创集团旗下。 • 提供超大规模数据中心机架级计算、存储与液冷系统。 • 台湾上市公司（2382.T… | [查看档案](companies/%E7%BA%AC%E9%A2%96%E7%A7%91%E6%8A%80.md) |
| 蓝箭航天 | [机构官网](https://www.landspace.com/) | [朱雀二号改进型遥四运载火箭一箭十星任务取得圆满成功](https://www.landspace.com/news-detail.html?itemid=78) | 1 | 1 | 3 | • 国内民营运载火箭企业，主研液氧甲烷火箭。 • 研制朱雀二号、朱雀三号，提供常态商业发射。 • 估值/市值未披露。 | [查看档案](companies/%E8%93%9D%E7%AE%AD%E8%88%AA%E5%A4%A9.md) |
| 锐捷网络 (Ruijie Networks) | [official\_site](https://www.ruijie.com.cn/) | [锐捷网络股份有限公司向不特定对象发行可转换公司债券募集说明书（申报稿）](http://static.cninfo.com.cn/finalpage/2026-12-29/1225753420.PDF) | 1 | 1 | 2 | 股票代码 301165，控股股东为星网锐捷。 | [查看档案](companies/%E9%94%90%E6%8D%B7%E7%BD%91%E7%BB%9C%20%28Ruijie%20Networks%29.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z | [Podcast](https://feeds.simplecast.com/JGE3yC0V)、[web](https://a16z.com/)、[Podcast](https://a16z.com/podcasts/a16z-podcast/) | [What the Dot-Com Crash Teaches Us About AI In…](https://www.youtube.com/watch?v=LI3lxzHfRrU) +5 | 4 | 6 | 7 | 发行机构官网 The a16z Show 播客矩阵入口 | [查看档案](funds/a16z.md) |
| Baron Capital | [机构官网](https://www.baroncapitalgroup.com/) | [33rd Annual Baron Investment Conference: Elon…](https://www.baroncapitalgroup.com/) | 1 | 1 | 2 | • 美国知名长线成长型投资机构（1982年由Ron Baron创立），特斯拉与SpaceX最大的机构多头股东之一。 • 截至2026年9月3… | [查看档案](funds/Baron%20Capital.md) |
| Blue Owl Capital | [Official Site](https://www.blueowl.com/) | [ING Groep \$500M Data Center Loan Portfolio BW…](https://www.reuters.com/markets/rates-bonds/ing-puts-500-million-data-center-loan-portfolio-up-sale-2026-11-05/) | 1 | 1 | 1 | Blue Owl Capital (NYSE: OWL) | [查看档案](funds/Blue%20Owl%20Capital.md) |
| Coatue Management | [Official Site](https://www.coatue.com/) | [NUVACORE to Raise Over \$200 Million to Redef…](https://nuvacore.ai/news/nuvacore-to-raise-over-200-million-to-redefine-cpu-performance-for-the-ai-era) | 1 | 1 | 3 | 本轮逾 2 亿美元 A 轮融资领投机构 | [查看档案](funds/Coatue%20Management.md) |
| Fusion Fund | [机构官网](https://www.fusionfund.com/) | [Fusion Fund Investment Methodology, CXO Netwo…](https://www.fusionfund.com/insights) | 1 | 1 | 3 | • 硅谷知名早期深科技VC（2015年由张璐创立，前身为NewGen Capital），管理规模超5亿美元（2025年Fund IV超募1.… | [查看档案](funds/Fusion%20Fund.md) |
| I/O Fund | [web](https://io-fund.com/) | [What Samsung’s \$14.5 Billion Modexus Deal Mea…](https://io-fund.com/ai-stocks/samsung-modexus-deal-data-center-cooling-stocks) +1 | 2 | 2 | 0 | Beth Kindig 团队运营的科技投资研究博客 | [查看档案](funds/I_O%20Fund.md) |
| ING Groep N.V. | [Official Site](https://www.ing.com/) | [ING Groep \$500M Data Center Loan Portfolio BW…](https://www.reuters.com/markets/rates-bonds/ing-puts-500-million-data-center-loan-portfolio-up-sale-2026-11-05/) | 1 | 1 | 1 | ING Groep N.V. (NYSE: ING) | [查看档案](funds/ING%20Groep%20N.V..md) |
| Mach33 (Aaron Burnett) | [机构官网](https://www.33fg.com/) | [SpaceX StarMind (AI1) Orbital AI Data Center …](https://x.com/elonmusk/status/2013676764099199156) | 2 | 1 | 4 | • 由 Aaron Burnett 创立的太空经济与商业航天独立投研及资产管理机构。 • 构建了轨道 AI 数据中心（StarMind / … | [查看档案](funds/Mach33%20%28Aaron%20Burnett%29.md) |
| Sequoia Capital | [web](https://sequoiacap.com/) | [Google's AI Infrastructure Chief, Amin Vahdat…](https://sequoiacap.com/podcast/google-s-ai-infrastructure-chief-amin-vahdat-on-the-physics-economics-of-frontier-ai) +1 | 2 | 2 | 3 | — | [查看档案](funds/Sequoia%20Capital.md) |
| Seraphim Space | [机构官网](https://seraphim.vc/) | [Fusion Fund Investment Methodology, CXO Netwo…](https://www.fusionfund.com/insights) +1 | 2 | 2 | 4 | — | [查看档案](funds/Seraphim%20Space.md) |
| SoftBank Group Corp. | [Official Website](https://group.softbank/) | [SoftBank Group Corp.: SB Energy Announces Pub…](https://group.softbank/en/news/press/20260902) | 1 | 1 | 3 | SB Energy 母公司及 Stargate 生态发起方 | [查看档案](funds/SoftBank%20Group%20Corp..md) |
| SoftBank Group Corp. Official Website | [website](https://group.softbank/en/) | [SoftBank Group Corp. Financial Report Q2 FY20…](https://group.softbank/media/Project/sbg/sbg/pdf/ir/financials/financial_reports/financial-report_q2fy2026_01_en.pdf) | 1 | 1 | 2 | 软银集团官网入口 | [查看档案](funds/SoftBank%20Group%20Corp.%20Official%20Website.md) |
| Y Combinator | [YouTube](https://www.youtube.com/@ycombinator) | [RATLOG: Reusable heavy-lift rockets powered b…](https://www.ycombinator.com/launches/Vkz-ratlog-reusable-heavy-lift-rockets-powered-by-an-engine-with-90-fewer-parts) | 1 | 1 | 2 | — | [查看档案](funds/Y%20Combinator.md) |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [The a16z Show: What the Internet Boom Teaches…](https://podcasts.apple.com/in/podcast/what-the-internet-boom-teaches-us-about-the-ai/id842818711?i=1000801194308) +1 | 2 | 2 | 4 | — | [查看档案](labs/a16z%20YouTube.md) |
| Bernstein | [website](https://www.bernsteinresearch.com/) | [China AI: DeepSeek + Huawei - Is there any CU…](https://www.bernsteinresearch.com/report/china-ai-deepseek-huawei-cuda-moat-2026-12-03) | 1 | 1 | 4 | Global Digital Assets 研报发布机构主体 | [查看档案](labs/Bernstein.md) |
| Bloomberg | [Official Site](https://www.bloomberg.com/) | [Weekend Listen: Apple’s Former Chief Chip Arc…](https://podcasts.apple.com/gb/podcast/weekend-listen-apples-former-chief-chip-architect-on/id1611767434?i=1000801895131) | 1 | 1 | 3 | Power On / Bloomberg Tech 节目发布方 | [查看档案](labs/Bloomberg.md) |
| Cushman & Wakefield | [Cushman & Wakefield Official Site](https://www.cushmanwakefield.com/) | [Southeast Asia & US Data Centre Regulatory, G…](https://www.cushmanwakefield.com/en/insights/asia-pacific-data-centre-update) | 1 | 1 | 1 | 全球商业地产与数据中心基础设施容量研究机构。 | [查看档案](labs/Cushman%20%26%20Wakefield.md) |
| IMDA Singapore | [IMDA Official Site](https://www.imda.gov.sg/) | [Singapore Green Data Centre Roadmap & BCA-IMD…](https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/singapore-green-data-centre-roadmap) | 1 | 1 | 1 | 新加坡数字基础设施与AI算力准入核心监管机构。 | [查看档案](labs/IMDA%20Singapore.md) |
| Latitude Media | [web](https://www.latitudemedia.com/)、[YouTube](https://www.youtube.com/@LatitudeMediaInc) | [Every renewable energy law needs to be rewrit…](https://www.latitudemedia.com/news/every-renewable-energy-law-needs-to-be-rewritten/) +3 | 4 | 4 | 0 | Shayle Kann 主持 Catalyst 播客的发行平台 | [查看档案](labs/Latitude%20Media.md) |
| Lawrence Berkeley National Laboratory | [机构官网](https://www.lbl.gov/) | [Breaking Through the Network Wall: Petabit-Cl…](https://hoti.org/) | 1 | 1 | 5 | • 美国能源部下属国家实验室，John Shalf 长期从事超算体系结构与互连研究。 • HotI 2026 论文合作方，提供 HPC 互连… | [查看档案](labs/Lawrence%20Berkeley%20National%20Laboratory.md) |
| NTT Device Technology Laboratories | [机构官网](https://www.rd.ntt/e/) | [Scalable physical deep learning using optical…](https://doi.org/10.1038/s43588-026-01075-w) | 1 | 1 | 3 | 日本电信电话巨头 NTT 旗下位于神奈川县厚木市的器件技术研究所（NTT Device Technology Laboratories），主… | [查看档案](labs/NTT%20Device%20Technology%20Laboratories.md) |
| NVIDIA | [Official Site](https://research.nvidia.com/) | [A Code-Agnostic Streaming AI Decoder for Real…](https://research.nvidia.com/publication/2026-12_code-agnostic-streaming-ai-decoder-real-time-quantum-error-correction) | 1 | 1 | 1 | — | [查看档案](labs/NVIDIA.md) |
| Ohio Chamber of Commerce Research Foundation | [Official Website](https://ohiochamberfoundation.com/) | [Ohio Chamber Foundation: Water Readiness and …](https://ohiochamberfoundation.com/wp-content/uploads/Ohio-Water-Readiness_6-8-26.pdf) | 1 | 1 | 3 | 发布俄亥俄州数据中心水资源与基础设施官方研究报告 | [查看档案](labs/Ohio%20Chamber%20of%20Commerce%20Research%20Foundation.md) |
| Peking University | [Peking University](https://www.pku.edu.cn/) | [MFlashKV: LLM Model and Storage Infrastructur…](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) | 2 | 1 | 7 | 北京大学公共卫生学院，第一作者 Jingsong Luo 与合作者 Wangnan Cao 所在机构 | [查看档案](labs/Peking%20University.md) |
| PJM Interconnection | [website](https://www.pjm.com/) | [PJM Plan Would Cut Interconnection Process Ti…](https://insidelines.pjm.com/pjm-proposal-would-cut-interconnection-process-time-in-half/) | 1 | 1 | 2 | 负责北美 13 州及华盛顿特区电网调度与容量市场（含北弗吉尼亚 Data Center Alley），2026-11-16 向 FERC 提… | [查看档案](labs/PJM%20Interconnection.md) |
| Reuters | [媒体官网](https://www.reuters.com/) | [ING Groep \$500M Data Center Loan Portfolio BW…](https://www.reuters.com/markets/rates-bonds/ing-puts-500-million-data-center-loan-portfolio-up-sale-2026-11-05/) | 1 | 1 | 1 | • 国际权威财经通讯社，追踪全球信贷与基础设施融资。 • 披露ING约5亿美元数据中心贷款组合BWIC竞价及定价基准。 | [查看档案](labs/Reuters.md) |
| Signal Cleveland | [Web](https://signalcleveland.org/) | [Ohio approves two large power plants exclusiv…](https://signalcleveland.org/ohio-approves-two-large-power-plants-exclusively-for-data-centers/) | 1 | 1 | 4 | — | [查看档案](labs/Signal%20Cleveland.md) |
| TechCrunch | [web](https://techcrunch.com/) | [Next-gen CPU startup Nuvacore hits \$2.2B val…](https://techcrunch.com/2026/11/30/next-gen-cpu-startup-nuvacore-hits-2-2b-valuation/) | 1 | 1 | 3 | — | [查看档案](labs/TechCrunch.md) |
| Thailand BOI | [Thailand Board of Investment Official Site](https://www.boi.go.th/) | [Southeast Asia & US Data Centre Regulatory, G…](https://www.cushmanwakefield.com/en/insights/asia-pacific-data-centre-update) | 1 | 1 | 1 | 泰国国家投资审批与数字基建招商主管机构。 | [查看档案](labs/Thailand%20BOI.md) |
| The Next Platform | [媒体官网](https://www.thenextplatform.com/) | [Qualcomm HBC Demonstrates AI Inference Leader…](https://www.qualcomm.com/news/onq/2026/11/qualcomm-hbc-demonstrates-ai-inference-leadership-with-validated-silicon) | 1 | 1 | 3 | • 全球权威超算、AI基础设施与数据中心芯片架构分析媒体。 • 由Timothy Prickett Morgan与Jeff Burt等资深架… | [查看档案](labs/The%20Next%20Platform.md) |
| TrendForce 集邦咨询 | [website](https://www.trendforce.com/) | [TrendForce Press Release (2026-11-25): Changi…](https://www.trendforce.com/presscenter/news/20261125-13321.html) +4 | 4 | 5 | 7 | 独立半导体市场研究机构 | [查看档案](labs/TrendForce%20%E9%9B%86%E9%82%A6%E5%92%A8%E8%AF%A2.md) |
| U.S. Energy Information Administration (EIA) | [Official Website](https://www.eia.gov/) | [U.S. EIA: Ohio Natural Gas Marketed Productio…](https://www.eia.gov/dnav/ng/hist/n9050oh2m.htm) | 1 | 1 | 3 | 美国联邦能源统计权威机构 | [查看档案](labs/U.S.%20Energy%20Information%20Administration%20%28EIA%29.md) |
| University of Chinese Academy of Sciences | [Official Site](https://www.ucas.ac.cn/) | [MFlashKV: LLM Model and Storage Infrastructur…](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) | 2 | 1 | 7 | 中国科学院大学官方主页 | [查看档案](labs/University%20of%20Chinese%20Academy%20of%20Sciences.md) |
| University of Tokyo (Nakajima Lab) | [高校官方主页](https://www.u-tokyo.ac.jp/en/) | [Scalable physical deep learning using optical…](https://doi.org/10.1038/s43588-026-01075-w) | 1 | 1 | 3 | 东京大学（The University of Tokyo）信息理工学系研究科中嶋浩平（Kohei Nakajima）副教授与国吉康夫（Yas… | [查看档案](labs/University%20of%20Tokyo%20%28Nakajima%20Lab%29.md) |
| Uppsala University | [高校官方主页](https://www.uu.se/en) | [Who Needs DRAM? We Have Fiber](https://arxiv.org/abs/2607.08407) | 1 | 1 | 3 | 瑞典顶尖研究型大学（1477 年创立），其计算机体系结构团队于 2026 年 7 月提出利用 1,000 km 级联多芯光纤（MCF）+ C… | [查看档案](labs/Uppsala%20University.md) |
| World Economic Forum | [WEF Official Site](https://www.weforum.org/) | [Singapore Green Data Centre Roadmap & BCA-IMD…](https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/singapore-green-data-centre-roadmap) | 1 | 1 | 1 | 国际经济与可持续发展研究平台。 | [查看档案](labs/World%20Economic%20Forum.md) |
| 硅谷101 | [YouTube](https://www.youtube.com/@sv101) | [2026，AI超过了人类｜硅谷101视频年终回顾](https://www.youtube.com/watch?v=KY4A6v7QQ58) | 1 | 1 | 1 | 硅谷101 官方 YouTube 频道主页。 | [查看档案](labs/%E7%A1%85%E8%B0%B7101.md) |


待补账号入口：Federal Energy Regulatory Commission (FERC)、TileLang。

arXiv作者索引仅用于按署名检索论文，不能证明同名作者的账号身份。
