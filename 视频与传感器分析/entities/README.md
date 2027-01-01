# 视频与传感器分析 · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/%E8%A7%86%E9%A2%91%E4%B8%8E%E4%BC%A0%E6%84%9F%E5%99%A8%E5%88%86%E6%9E%90/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 4 | 1 | 3 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 7 | 16 | 8 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 0 | 0 | 0 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 4 | 4 | 3 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| Airship AI | [Official Site](https://airship.ai/) | [查看档案](companies/Airship%20AI.md) |
| Airship AI | [Official IR](https://ir.airship.ai/) | [查看档案](companies/Airship%20AI.md) |
| Silynxcom Ltd. | [Official Site](https://silynxcom.com/) | [查看档案](companies/Silynxcom%20Ltd..md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Jeff Pu 蒲得宇 (@sssjeffpu) | [X](https://x.com/sssjeffpu) | [iPhone Air 2 and iPhone 18 Rumored to Feature…](https://www.macrumors.com/2026/11/24/iphone-air-2-and-iphone-18-thicker-cameras/) | 1 | 1 | 1 | — | [查看档案](people/Jeff%20Pu%20%E8%92%B2%E5%BE%97%E5%AE%87%20%28%40sssjeffpu%29.md) |
| Nir Klein | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Nir%20Klein.md) |
| Paul Allen | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Paul%20Allen.md) |
| Victor Huang | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/Victor%20Huang.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Airship AI | [Official IR](https://ir.airship.ai/)、[Official Site](https://airship.ai/) | [Airship AI Holdings, Inc. Form 8-K Exhibit 99…](https://www.sec.gov/Archives/edgar/data/1842566/000165495426009547/airsp_ex991.htm) +1 | 1 | 2 | 1 | NASDAQ: AISP官方IR新闻稿发布源 公司主体官网 | [查看档案](companies/Airship%20AI.md) |
| Apple | [Web](https://www.apple.com/) | [iPhone Air - Technical Specifications (Apple …](https://www.apple.com/iphone-air/specs/) | 1 | 1 | 1 | — | [查看档案](companies/Apple.md) |
| Hesai Group | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Hesai%20Group.md) |
| Ouster IR | [Company IR](https://investors.ouster.com/) | [Ouster Q3 2026 Form 10-Q: Revenue +50% YoY to…](https://www.sec.gov/edgar/browse/?CIK=0001816581) +1 | 2 | 2 | 3 | Ouster IR 官方入口 | [查看档案](companies/Ouster%20IR.md) |
| Ouster, Inc. | [Official Website](https://ouster.com/) | [Ouster BlueCity with REV8 Selected for Second…](https://investors.ouster.com/news-releases/news-release-details/ouster-bluecity-rev8-selected-second-multimillion-dollar-traffic) +4 | 2 | 5 | 3 | Ouster, Inc. 官方主体入口 | [查看档案](companies/Ouster%2C%20Inc..md) |
| Silynxcom Ltd. | [Official Site](https://silynxcom.com/) | [Silynxcom Ltd. Form 6-K Exhibit 99.1 (Follow-…](https://www.sec.gov/Archives/edgar/data/1976443/000121390026127077/ea031465101ex99-1.htm) +5 | 1 | 6 | 1 | Silynxcom Ltd. 公司官网 | [查看档案](companies/Silynxcom%20Ltd..md) |
| 禾赛科技官网 | [Official Site](https://www.hesaitech.com/) | [Hesai Becomes World’s First to Surpass 5 Mill…](https://www.hesaitech.com/hesai-becomes-worlds-first-to-surpass-5-million-lidar-deliveries/) | 1 | 1 | 0 | 全球车载与机器人激光雷达厂商 | [查看档案](companies/%E7%A6%BE%E8%B5%9B%E7%A7%91%E6%8A%80%E5%AE%98%E7%BD%91.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Engadget | [Web](https://www.engadget.com/) | [New leaks reveal the iPhone 18e will have a r…](https://www.engadget.com/2325828/new-leaks-reveal-the-iphone-18e-will-have-a-redesigned-camera-plateau/) | 1 | 1 | 1 | — | [查看档案](labs/Engadget.md) |
| MacRumors | [web](https://www.macrumors.com/) | [iPhone Air 2 and iPhone 18 Rumored to Feature…](https://www.macrumors.com/2026/11/24/iphone-air-2-and-iphone-18-thicker-cameras/) | 1 | 1 | 1 | — | [查看档案](labs/MacRumors.md) |
| Traffic Technology Today | [Industry Media](https://www.traffictechnologytoday.com/) | [Nashville adds 100 lidar intersections to Blu…](https://www.traffictechnologytoday.com/news/traffic-management/nashville-adds-100-lidar-intersections-to-bluecity-traffic-network.html) | 1 | 1 | 2 | ITS 行业专业媒体入口 | [查看档案](labs/Traffic%20Technology%20Today.md) |
| University of Antwerp IDLab | [web](https://www.uantwerpen.be/en/research-groups/idlab/) | [Radiogolven van smartphones geven omvang meni…](https://www.uantwerpen.be/en/research-groups/idlab/news/smartphones-mensenmassa/) | 1 | 1 | 1 | Universiteit Antwerpen IDLab 官方主页。 | [查看档案](labs/University%20of%20Antwerp%20IDLab.md) |
