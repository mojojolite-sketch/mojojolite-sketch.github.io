# BookList · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/BookList/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 4 | 3 | 4 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 2 | 8 | 7 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 1 | 3 | 1 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 5 | 4 | 3 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| Founders Podcast | [rss](https://feeds.megaphone.fm/DSLLC6297708582) | [查看档案](companies/Founders%20Podcast.md) |
| Miller Value Partners | [official\_site](https://millervalue.com/) | [查看档案](funds/Miller%20Value%20Partners.md) |
| Santa Fe Institute | [official\_site](https://www.santafe.edu/) | [查看档案](labs/Santa%20Fe%20Institute.md) |
| Skeptical Inquirer (CSI) | [Journal](https://skepticalinquirer.org/) | [查看档案](labs/Skeptical%20Inquirer%20%28CSI%29.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Bill Miller | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Bill%20Miller.md) |
| David Senra | [website](https://www.davidsenra.com/) | [Reinventing American Banking with Palmer Luck…](https://www.davidsenra.com/episode/jacob-hirshman) +1 | 2 | 2 | 3 | David Senra official website | [查看档案](people/David%20Senra.md) |
| Richard Wiseman | [Official Website](https://richardwiseman.wordpress.com/)、[YouTube](https://www.youtube.com/@Quirkology)、[X](https://x.com/RichardWiseman) | [The Luck Factor (Skeptical Inquirer, Vol. 27,…](https://uhra.herts.ac.uk/id/eprint/2319/1/902384.pdf) | 1 | 1 | 1 | 英国赫特福德大学公众心理学教授，《The Luck Factor》第一作者 Quirkology 官方实验演示与公众心理学频道 个人公开研究… | [查看档案](people/Richard%20Wiseman.md) |
| Warren Buffett | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Warren%20Buffett.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Berkshire Hathaway | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/Berkshire%20Hathaway.md) |
| Founders Podcast | [Official Site](https://www.founderspodcast.com/)、[rss](https://feeds.megaphone.fm/DSLLC6297708582) | [Reinventing American Banking with Palmer Luck…](https://www.davidsenra.com/episode/jacob-hirshman) +7 | 7 | 8 | 4 | David Senra 主持的传记阅读播客 Founders Podcast Megaphone RSS feed | [查看档案](companies/Founders%20Podcast.md) |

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
| MacRumors | [web](https://www.macrumors.com/) | [Best Buy Offers Same-Day Pickup on Last-Minut…](https://www.macrumors.com/2026/12/24/best-buy-last-minute-apple-deals/) | 1 | 1 | 0 | 苹果生态资讯站点 | [查看档案](labs/MacRumors.md) |
| Santa Fe Institute | [official\_site](https://www.santafe.edu/) | [Bill Miller inaugurates namesake campus (Sant…](https://santafe.edu/news-center/news/bill-miller-inaugurates-namesake-campus) | 1 | 1 | 2 | 跨学科复杂适应系统与复杂经济学非营利研究机构，Bill Miller 任终身理事兼名誉主席 | [查看档案](labs/Santa%20Fe%20Institute.md) |
| Skeptical Inquirer (CSI) | [Journal](https://skepticalinquirer.org/) | [The Luck Factor (Skeptical Inquirer, Vol. 27,…](https://uhra.herts.ac.uk/id/eprint/2319/1/902384.pdf) | 1 | 1 | 1 | 2003 年 Vol. 27 No. 3 首发 Richard Wiseman《The Luck Factor》一文 | [查看档案](labs/Skeptical%20Inquirer%20%28CSI%29.md) |
| The Guardian | [Official Site](https://www.theguardian.com/) | [Psychologist gets a lucky break](https://www.theguardian.com/education/2003/jan/03/highereducation.uk) | 1 | 1 | 1 | 2003-01-03 首发《The Luck Factor》出版日专访 | [查看档案](labs/The%20Guardian.md) |
| University of Hertfordshire | [Institutional Repository](https://uhra.herts.ac.uk/) | [The Luck Factor (Skeptical Inquirer, Vol. 27,…](https://uhra.herts.ac.uk/id/eprint/2319/1/902384.pdf) | 1 | 1 | 1 | University of Hertfordshire 学术论文官方存证平台 | [查看档案](labs/University%20of%20Hertfordshire.md) |


待补账号入口：Founders Podcast (David Senra)。
