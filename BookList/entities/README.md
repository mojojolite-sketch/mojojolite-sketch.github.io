# BookList · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/BookList/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 18 | 15 | 16 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 7 | 10 | 10 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 1 | 3 | 1 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 15 | 13 | 10 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| Assertion-Evidence Initiative | [web](https://www.assertion-evidence.com/) | [查看档案](companies/Assertion-Evidence%20Initiative.md) |
| Ben Shneiderman | [official\_site](https://hcil.umd.edu/) | [查看档案](people/Ben%20Shneiderman.md) |
| Benjamin B. Bederson | [official\_site](https://www.cs.umd.edu/~bederson/) | [查看档案](people/Benjamin%20B.%20Bederson.md) |
| Founders Podcast | [rss](https://feeds.megaphone.fm/DSLLC6297708582) | [查看档案](companies/Founders%20Podcast.md) |
| Michael Alley (Penn State) | [web](https://www.writing.engr.psu.edu/speaking.html) | [查看档案](companies/Michael%20Alley%20%28Penn%20State%29.md) |
| Miller Value Partners | [official\_site](https://millervalue.com/) | [查看档案](funds/Miller%20Value%20Partners.md) |
| Santa Fe Institute | [official\_site](https://www.santafe.edu/) | [查看档案](labs/Santa%20Fe%20Institute.md) |
| Skeptical Inquirer (CSI) | [Journal](https://skepticalinquirer.org/) | [查看档案](labs/Skeptical%20Inquirer%20%28CSI%29.md) |
| Zettelkasten.de | [website](https://zettelkasten.de/) | [查看档案](companies/Zettelkasten.de.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Andy Matuschak | [official\_site](https://notes.andymatuschak.org/)、[official\_site](https://andymatuschak.org/) | [Evergreen notes (with 15 directly linked work…](https://notes.andymatuschak.org/Evergreen_notes) | 1 | 1 | 2 | 含常青笔记方法论与关联概念图谱 与 working notes 同一作者主体入口 | [查看档案](people/Andy%20Matuschak.md) |
| Ben Shneiderman | [official\_site](https://hcil.umd.edu/) | [The Eyes Have It: A Task by Data Type Taxonom…](https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf) | 1 | 1 | 3 | 论文标注隶属 UMD 计算机科学系、HCIL 与系统研究所（ISR） | [查看档案](people/Ben%20Shneiderman.md) |
| Benjamin B. Bederson | [official\_site](https://www.cs.umd.edu/~bederson/) | [Pad++: A Zooming Graphical Interface for Expl…](https://www.cs.umd.edu/hcil/pad++/papers/uist-94-pad/uist-94-pad.pdf) | 1 | 1 | 4 | Pad++ 后续迁移至 UMD HCIL 维护归档 | [查看档案](people/Benjamin%20B.%20Bederson.md) |
| Bill Miller | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Bill%20Miller.md) |
| Christian Tietze | [personal\_blog](https://christiantietze.de/) | [The Collector’s Fallacy](https://zettelkasten.de/posts/collectors-fallacy/) | 1 | 1 | 1 | Author's personal homepage. | [查看档案](people/Christian%20Tietze.md) |
| Clay Shirky | [personal\_site](https://shirky.com/) | [Ontology is Overrated: Categories, Links, and…](http://www.shirky.com/writings/ontology_overrated.html) | 1 | 1 | 1 | 原 shirky.com/writings/ 路径现并入 shirky.com/essays/，统一归属 Clay Shirky 主体档案 | [查看档案](people/Clay%20Shirky.md) |
| David Senra | [web\_search\_only](https://www.davidsenra.com/) | [Reinventing American Banking with Palmer Luck…](https://www.davidsenra.com/episode/jacob-hirshman) +2 | 3 | 3 | 4 | — | [查看档案](people/David%20Senra.md) |
| Fernando C. Pereira | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Fernando%20C.%20Pereira.md) |
| George D. Gopen | [web](https://georgegopen.com/) | [The Science of Scientific Writing](https://www.usenix.org/sites/default/files/gopen_and_swan_science_of_scientific_writing.pdf) | 1 | 1 | 1 | 原任杜克大学写作项目主任与英语教授。 | [查看档案](people/George%20D.%20Gopen.md) |
| Laurent Itti | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/Laurent%20Itti.md) |
| Michael Kremer | [web](https://economics.uchicago.edu/directory/michael-kremer) | [The O-Ring Theory of Economic Development](https://doi.org/10.2307/2118400) | 1 | 1 | 2 | 发表本文时受哈佛/MIT 同仁与 Robert Barro 讨论启发。 | [查看档案](people/Michael%20Kremer.md) |
| Mike Bostock | [个人技术站](https://bost.ocks.org/mike/)、[GitHub](https://github.com/mbostock) | [Object Constancy](https://bost.ocks.org/mike/constancy/) | 1 | 1 | 0 | D3.js 作者，曾任 Square 数据可视化工程师。 D3.js 代码与文档归属入口。 | [查看档案](people/Mike%20Bostock.md) |
| Naftali Tishby | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/Naftali%20Tishby.md) |
| Pierre Baldi | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/Pierre%20Baldi.md) |
| Richard Wiseman | [Official Website](https://richardwiseman.wordpress.com/)、[YouTube](https://www.youtube.com/@Quirkology)、[X](https://x.com/RichardWiseman) | [The Luck Factor (Skeptical Inquirer, Vol. 27,…](https://uhra.herts.ac.uk/id/eprint/2319/1/902384.pdf) | 1 | 1 | 1 | 英国赫特福德大学公众心理学教授，《The Luck Factor》第一作者 Quirkology 官方实验演示与公众心理学频道 个人公开研究… | [查看档案](people/Richard%20Wiseman.md) |
| Tina Seelig | [官网](https://tinaseeligauthor.com/) | [Tina Seelig's Profile \| Stanford Profiles](https://profiles.stanford.edu/tina-seelig) +2 | 1 | 3 | 2 | Tina Seelig 个人著作与演讲官网 | [查看档案](people/Tina%20Seelig.md) |
| Warren Buffett | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Warren%20Buffett.md) |
| William Bialek | — | 待补 | 1 | 0 | 5 | — | [查看档案](people/William%20Bialek.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Assertion-Evidence Initiative | [web](https://www.assertion-evidence.com/) | [Rethinking the Design of Presentation Slides:…](https://writing.engr.psu.edu/speaking/IMECE2004-61889.pdf) | 1 | 1 | 3 | Alley & Neeley (2005) 首发期刊实际为 Technical Communication Vol. 52 No. 4 pp… | [查看档案](companies/Assertion-Evidence%20Initiative.md) |
| Berkshire Hathaway | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Berkshire%20Hathaway.md) |
| Founders Podcast | [Official Site](https://www.founderspodcast.com/)、[rss](https://feeds.megaphone.fm/DSLLC6297708582) | [Reinventing American Banking with Palmer Luck…](https://www.davidsenra.com/episode/jacob-hirshman) +7 | 7 | 8 | 4 | David Senra 主持的传记阅读播客 Founders Podcast Megaphone RSS feed | [查看档案](companies/Founders%20Podcast.md) |
| Michael Alley (Penn State) | [web](https://www.writing.engr.psu.edu/speaking.html) | [Rethinking the Design of Presentation Slides:…](https://writing.engr.psu.edu/speaking/IMECE2004-61889.pdf) | 1 | 1 | 3 | Michael Alley 曾任 Virginia Tech 教职，后转入 Penn State College of Engineerin… | [查看档案](companies/Michael%20Alley%20%28Penn%20State%29.md) |
| Square | — | 待补 | 1 | 0 | 0 | — | [查看档案](companies/Square.md) |
| The New York Times | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/The%20New%20York%20Times.md) |
| Zettelkasten.de | [website](https://zettelkasten.de/) | [The Collector’s Fallacy](https://zettelkasten.de/posts/collectors-fallacy/) | 1 | 1 | 1 | Zettelkasten knowledge-management community and blog. | [查看档案](companies/Zettelkasten.de.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Miller Value Partners | [official\_site](https://millervalue.com/) | [The Value Investor's Case for Bitcoin?! (Mill…](https://millervalue.com/a-value-investors-case-for-bitcoin/) +2 | 1 | 3 | 2 | 存档 Legg Mason Value Trust 1991–2008 致股东信及 Miller Value Partners 市场评论 | [查看档案](funds/Miller%20Value%20Partners.md) |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| American Scientist | [journal](https://www.americanscientist.org/) | [The Science of Scientific Writing](https://www.usenix.org/sites/default/files/gopen_and_swan_science_of_scientific_writing.pdf) | 1 | 1 | 1 | 跨学科科学评论双月刊，创刊于 1913 年。 | [查看档案](labs/American%20Scientist.md) |
| iLab, University of Southern California | [university\_lab](https://ilab.usc.edu/) | [Bayesian surprise attracts human attention (V…](https://pmc.ncbi.nlm.nih.gov/articles/PMC2782645/) | 1 | 1 | 4 | Primary research lab homepage. | [查看档案](labs/iLab%2C%20University%20of%20Southern%20California.md) |
| Institute for Genomics and Bioinformatics, UC Irvine | [university\_lab](https://www.igb.uci.edu/) | [Bayesian surprise attracts human attention (V…](https://pmc.ncbi.nlm.nih.gov/articles/PMC2782645/) | 1 | 1 | 4 | Co-author institutional research home. | [查看档案](labs/Institute%20for%20Genomics%20and%20Bioinformatics%2C%20UC%20Irvine.md) |
| NEC Laboratories America | [corporate\_lab](https://www.nec-labs.com/) | [The information bottleneck method](https://arxiv.org/abs/physics/0004057) | 1 | 1 | 5 | Institutional successor website for NEC Research Institute. | [查看档案](labs/NEC%20Laboratories%20America.md) |
| Penn State College of Engineering | [web](https://www.engr.psu.edu/) | [Rethinking the Design of Presentation Slides …](https://www.writing.engr.psu.edu/speaking/rethinking_psu.pdf) | 1 | 1 | 3 | 长期承载工程沟通与演示设计教学资料。 | [查看档案](labs/Penn%20State%20College%20of%20Engineering.md) |
| Santa Fe Institute | [official\_site](https://www.santafe.edu/) | [Bill Miller inaugurates namesake campus (Sant…](https://santafe.edu/news-center/news/bill-miller-inaugurates-namesake-campus) | 1 | 1 | 2 | 跨学科复杂适应系统与复杂经济学非营利研究机构，Bill Miller 任终身理事兼名誉主席 | [查看档案](labs/Santa%20Fe%20Institute.md) |
| School of Computer Science and Engineering, Hebrew University of Jerusalem | [university\_department](https://www.cs.huji.ac.il/) | [The information bottleneck method](https://arxiv.org/abs/physics/0004057) | 1 | 1 | 5 | Primary academic home of lead author Naftali Tishby. | [查看档案](labs/School%20of%20Computer%20Science%20and%20Engineering%2C%20Hebrew%20University%20of%20Jerusalem.md) |
| Skeptical Inquirer (CSI) | [Journal](https://skepticalinquirer.org/) | [The Luck Factor (Skeptical Inquirer, Vol. 27,…](https://uhra.herts.ac.uk/id/eprint/2319/1/902384.pdf) | 1 | 1 | 1 | 2003 年 Vol. 27 No. 3 首发 Richard Wiseman《The Luck Factor》一文 | [查看档案](labs/Skeptical%20Inquirer%20%28CSI%29.md) |
| Stanford University | [高校官网](https://knight-hennessy.stanford.edu/about-knight-hennessy-scholars/khs-team-0) | [Tina Seelig's Profile \| Stanford Profiles](https://profiles.stanford.edu/tina-seelig) | 1 | 1 | 2 | 斯坦福大学 Knight-Hennessy Scholars 官方团队页 | [查看档案](labs/Stanford%20University.md) |
| The Diary Of A CEO | [YouTube](https://www.youtube.com/@TheDiaryOfACEO) | [Tina Seelig Official Author Site](https://tinaseeligauthor.com/) +1 | 1 | 2 | 2 | The Diary Of A CEO 官方 YouTube 频道 | [查看档案](labs/The%20Diary%20Of%20A%20CEO.md) |
| The Guardian | [Official Site](https://www.theguardian.com/) | [Psychologist gets a lucky break](https://www.theguardian.com/education/2003/jan/03/highereducation.uk) | 1 | 1 | 1 | 2003-01-03 首发《The Luck Factor》出版日专访 | [查看档案](labs/The%20Guardian.md) |
| The Quarterly Journal of Economics | [journal](https://academic.oup.com/qje) | [The O-Ring Theory of Economic Development](https://doi.org/10.2307/2118400) | 1 | 1 | 2 | 创刊于 1886 年的同行评审经济学期刊。 | [查看档案](labs/The%20Quarterly%20Journal%20of%20Economics.md) |
| University of Hertfordshire | [Institutional Repository](https://uhra.herts.ac.uk/) | [The Luck Factor (Skeptical Inquirer, Vol. 27,…](https://uhra.herts.ac.uk/id/eprint/2319/1/902384.pdf) | 1 | 1 | 1 | University of Hertfordshire 学术论文官方存证平台 | [查看档案](labs/University%20of%20Hertfordshire.md) |
| University of Maryland | [official\_site](https://www.cs.umd.edu/hcil/pad++/)、[official\_site](https://www.cs.umd.edu/) | [The Eyes Have It: A Task by Data Type Taxonom…](https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf) +1 | 2 | 2 | 7 | 托管本文 UIST '94 论文与项目资料 CS-TR-3665 技术报告发布机构 | [查看档案](labs/University%20of%20Maryland.md) |
| Vision Research (Elsevier / ScienceDirect) | [journal](https://www.sciencedirect.com/journal/vision-research) | [Bayesian surprise attracts human attention (V…](https://pmc.ncbi.nlm.nih.gov/articles/PMC2782645/) | 1 | 1 | 4 | Official journal homepage. | [查看档案](labs/Vision%20Research%20%28Elsevier%20_%20ScienceDirect%29.md) |


待补账号入口：Founders Podcast (David Senra)。
