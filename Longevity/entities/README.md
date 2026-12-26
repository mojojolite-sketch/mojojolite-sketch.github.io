# Longevity · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/Longevity/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 23 | 14 | 13 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 20 | 42 | 13 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 1 | 2 | 1 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 68 | 96 | 23 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| @julesyoo (X) | [X](https://x.com/julesyoo) | [查看档案](companies/%40julesyoo%20%28X%29.md) |
| American Journal of Psychiatry | [web](https://psychiatryonline.org/journal/ajp) | [查看档案](labs/American%20Journal%20of%20Psychiatry.md) |
| Asian Journal of Andrology | [web](https://journals.lww.com/ajandrology/) | [查看档案](labs/Asian%20Journal%20of%20Andrology.md) |
| Blueprint | [official\_site](https://blueprint.bryanjohnson.com/) | [查看档案](companies/Blueprint.md) |
| BMJ | [Official Site](https://www.bmj.com/) | [查看档案](labs/BMJ.md) |
| Cell | [Official Site](https://www.cell.com/) | [查看档案](labs/Cell.md) |
| Community Servings | [Official Site](https://www.servings.org/) | [查看档案](companies/Community%20Servings.md) |
| Geisinger Health | [Official Site](https://www.geisinger.org/) | [查看档案](companies/Geisinger%20Health.md) |
| Huberman Lab Podcast RSS | [播客 RSS](https://feeds.megaphone.fm/hubermanlab) | [查看档案](people/Huberman%20Lab%20Podcast%20RSS.md) |
| Huberman Lab YouTube Channel | [YouTube](https://www.youtube.com/@hubermanlab) | [查看档案](companies/Huberman%20Lab%20YouTube%20Channel.md) |
| Insulin IQ | [机构官网](https://insuliniq.com/) | [查看档案](companies/Insulin%20IQ.md) |
| International Journal of Obesity | [journal](https://www.nature.com/ijo/) | [查看档案](companies/International%20Journal%20of%20Obesity.md) |
| JMIR Publications | [Journal Publisher](https://www.jmir.org/) | [查看档案](companies/JMIR%20Publications.md) |
| MDPI | [Publisher](https://www.mdpi.com/) | [查看档案](companies/MDPI.md) |
| Nature Neuroscience | [Journal](https://www.nature.com/neuro/) | [查看档案](labs/Nature%20Neuroscience.md) |
| Robert Lustig UCSF Academic Profile | [university](https://profiles.ucsf.edu/robert.lustig) | [查看档案](companies/Robert%20Lustig%20UCSF%20Academic%20Profile.md) |
| Science Translational Medicine | [Journal](https://www.science.org/journal/stm) | [查看档案](labs/Science%20Translational%20Medicine.md) |
| The Journal of Urology | [web](https://www.auajournals.org/journal/juro) | [查看档案](labs/The%20Journal%20of%20Urology.md) |
| The New England Journal of Medicine | [Academic Journal](https://www.nejm.org/) | [查看档案](labs/The%20New%20England%20Journal%20of%20Medicine.md) |
| Translational Andrology and Urology | [web](https://tau.amegroups.org/) | [查看档案](labs/Translational%20Andrology%20and%20Urology.md) |
| USDA FoodData Central | [Government Database](https://fdc.nal.usda.gov/) | [查看档案](companies/USDA%20FoodData%20Central.md) |
| WHOOP Inc. | [Official Website](https://www.whoop.com/) | [查看档案](companies/WHOOP%20Inc..md) |
| WHOOP Support | [Official Documentation](https://support.whoop.com/) | [查看档案](companies/WHOOP%20Support.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @eriktorenberg (X) | [X](https://x.com/eriktorenberg) | [Replay: On Food as Medicine (2020)](https://a16z.simplecast.com/episodes/replay-on-food-as-medicine-2020-6pgEsA1X) | 1 | 1 | 2 | — | [查看档案](people/%40eriktorenberg%20%28X%29.md) |
| @joshhix (X) | [X](https://x.com/joshhix) | [Replay: On Food as Medicine (2020)](https://a16z.simplecast.com/episodes/replay-on-food-as-medicine-2020-6pgEsA1X) | 1 | 1 | 2 | — | [查看档案](people/%40joshhix%20%28X%29.md) |
| Andrew Huberman | [Official](https://www.hubermanlab.com/) | [How Sugar & Processed Foods Impact Your Healt…](https://www.hubermanlab.com/episode/dr-robert-lustig-how-sugar-processed-foods-impact-your-health) +2 | 3 | 3 | 5 | Andrew Huberman 播客与健康科学工具官方入口 | [查看档案](people/Andrew%20Huberman.md) |
| Bear Liu (@bearliu) | [X](https://x.com/bearliu) | [@bearliu：体检微弱缺钙与生物电检查原帖](https://x.com/bearliu/status/2015571895362433348) | 1 | 1 | 2 | X 账号 @bearliu | [查看档案](people/Bear%20Liu%20%28%40bearliu%29.md) |
| Benjamin Bikman | [个人官网](https://benbikman.com/) | [Ben Bikman, PhD \| Metabolic Health, The Metab…](https://benbikman.com/) | 1 | 1 | 3 | 杨百翰大学细胞生物学与生理学教授、代谢科学家 | [查看档案](people/Benjamin%20Bikman.md) |
| Bruce Qin (@qzhxjhj) | [X](https://x.com/qzhxjhj) | [@qzhxjhj (Bruce Qin)：其实这些正确的话，反而需要在特定条件下才能成立](https://x.com/qzhxjhj/status/2124441238908878981) | 1 | 1 | 2 | AI/超级个体/身心整合创作者，Base Chingmai（粉丝数 17,308） | [查看档案](people/Bruce%20Qin%20%28%40qzhxjhj%29.md) |
| Bryan Johnson | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Bryan%20Johnson.md) |
| David Feldman | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/David%20Feldman.md) |
| Huberman Lab Podcast RSS | [播客 RSS](https://feeds.megaphone.fm/hubermanlab) | [How Sugar & Processed Foods Impact Your Healt…](https://www.hubermanlab.com/episode/dr-robert-lustig-how-sugar-processed-foods-impact-your-health) +1 | 2 | 2 | 4 | — | [查看档案](people/Huberman%20Lab%20Podcast%20RSS.md) |
| Jingsong Luo | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Jingsong%20Luo.md) |
| Matthew Budoff | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/Matthew%20Budoff.md) |
| Nick Norwitz | [YouTube](https://www.youtube.com/@nicknorwitzMDPhD) | [The Lipid Energy Model: Reimagining Lipoprote…](https://pmc.ncbi.nlm.nih.gov/articles/PMC9147253/) | 1 | 1 | 4 | Harvard Medical School 医学博士生 / Oxford 神经代谢博士 Nick Norwitz 官方频道 | [查看档案](people/Nick%20Norwitz.md) |
| Paul Stamets | [个人官网](https://paulstamets.com/) | [Polypore mushroom mycelia as an adjunct to CO…](https://bmcimmunol.biomedcentral.com/articles/10.1186/s12865-026-00809-9) | 1 | 1 | 2 | 关联 Fungi Perfecti, LLC（https://fungi.com/）与 Host Defense 商业线 | [查看档案](people/Paul%20Stamets.md) |
| paulwei (@coolish) | [X](https://x.com/coolish) | [@coolish (paulwei)：我练肌肉到第19年（2024）](https://x.com/coolish/status/2109113369131180386) +2 | 2 | 3 | 4 | X 创作者 paulwei（粉丝数 69,541） | [查看档案](people/paulwei%20%28%40coolish%29.md) |
| Peter Attia | [official\_site](https://peterattiamd.com/) | [Erectile dysfunction as an indicator of cardi…](https://peterattiamd.com/erectile-dysfunction-and-cardiovascular-health/) | 1 | 1 | 3 | Medicine 3.0 预防医学与心血管风险管理代表人物 | [查看档案](people/Peter%20Attia.md) |
| Rui Chen | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/Rui%20Chen.md) |
| Steven Bartlett | [个人官网](https://stevenbartlett.com/) | [Independent Research & Further Reading: Dr. B…](https://stevenbartlett.com/wp-content/uploads/2025/02/DOAC-Benjamin-Bikman-independent-research.pdf) | 1 | 1 | 3 | 节目创始人、主持人及 FlightStory Studio 联合创始人 | [查看档案](people/Steven%20Bartlett.md) |
| Yan Wang | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/Yan%20Wang.md) |
| Yiguo Wang | — | 待补 | 1 | 0 | 4 | — | [查看档案](people/Yiguo%20Wang.md) |
| 孙自锁 | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/%E5%AD%99%E8%87%AA%E9%94%81.md) |
| 杨万水 | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/%E6%9D%A8%E4%B8%87%E6%B0%B4.md) |
| 陈海阳 (Haiyang Chen) | — | 待补 | 1 | 0 | 2 | — | [查看档案](people/%E9%99%88%E6%B5%B7%E9%98%B3%20%28Haiyang%20Chen%29.md) |
| 项永兵 | — | 待补 | 1 | 0 | 1 | — | [查看档案](people/%E9%A1%B9%E6%B0%B8%E5%85%B5.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @julesyoo (X) | [X](https://x.com/julesyoo) | [Replay: On Food as Medicine (2020)](https://a16z.simplecast.com/episodes/replay-on-food-as-medicine-2020-6pgEsA1X) | 1 | 1 | 2 | — | [查看档案](companies/%40julesyoo%20%28X%29.md) |
| Blueprint | [official\_site](https://blueprint.bryanjohnson.com/) | [How I’m de-aging my penis (Blueprint Protocol…](https://blueprint.bryanjohnson.com/blogs/news/how-i-m-de-aging-my-penis) | 1 | 1 | 3 | Bryan Johnson 旗下长寿协议与补充剂品牌 | [查看档案](companies/Blueprint.md) |
| Community Servings | [Official Site](https://www.servings.org/) | [Association Between Receipt of a Medically Ta…](https://pubmed.ncbi.nlm.nih.gov/31009050/) | 1 | 1 | 2 | Community Servings 官网 | [查看档案](companies/Community%20Servings.md) |
| FlightStory Studio | [机构官网](https://flightstory.com/) | [Independent Research & Further Reading: Dr. B…](https://stevenbartlett.com/wp-content/uploads/2025/02/DOAC-Benjamin-Bikman-independent-research.pdf) | 1 | 1 | 3 | Steven Bartlett 联合创立的媒体制作工作室 | [查看档案](companies/FlightStory%20Studio.md) |
| Geisinger Health | [Official Site](https://www.geisinger.org/) | [Effect of an Intensive Food-as-Medicine Progr…](https://pubmed.ncbi.nlm.nih.gov/38147326/) | 1 | 1 | 2 | Geisinger 医疗系统官网 | [查看档案](companies/Geisinger%20Health.md) |
| Huberman Lab YouTube Channel | [YouTube](https://www.youtube.com/@hubermanlab) | [How Sugar & Processed Foods Impact Your Healt…](https://www.hubermanlab.com/episode/dr-robert-lustig-how-sugar-processed-foods-impact-your-health) +1 | 2 | 2 | 4 | 单集视频发布渠道（本集视频 ID: 7mEK5wZHpto） | [查看档案](companies/Huberman%20Lab%20YouTube%20Channel.md) |
| Insulin IQ | [机构官网](https://insuliniq.com/) | [Ben Bikman, PhD \| Metabolic Health, The Metab…](https://benbikman.com/) | 1 | 1 | 3 | 基于 Benjamin Bikman 研究建立的商业课程与教练社区 | [查看档案](companies/Insulin%20IQ.md) |
| International Journal of Obesity | [journal](https://www.nature.com/ijo/) | [Effects of aspartame-, monk fruit-, stevia- a…](https://pubmed.ncbi.nlm.nih.gov/27956737/) | 1 | 1 | 2 | Peer-reviewed obesity research journal | [查看档案](companies/International%20Journal%20of%20Obesity.md) |
| JMIR Publications | [Journal Publisher](https://www.jmir.org/) | [WHOOP, There It Is: Lessons From WHOOP's FDA …](https://pmc.ncbi.nlm.nih.gov/articles/PMC12822547/) +2 | 2 | 3 | 4 | Journal of Medical Internet Research 出版主体 | [查看档案](companies/JMIR%20Publications.md) |
| MDPI | [Publisher](https://www.mdpi.com/) | [A Validation of Six Wearable Devices for Esti…](https://pmc.ncbi.nlm.nih.gov/articles/PMC9412437/) +18 | 5 | 19 | 17 | MDPI 开放获取期刊出版平台 | [查看档案](companies/MDPI.md) |
| PubMed / NCBI | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/PubMed%20_%20NCBI.md) |
| Robert Lustig UCSF Academic Profile | [university](https://profiles.ucsf.edu/robert.lustig) | [The Metabolic Matrix: Re-engineering ultrapro…](https://pubmed.ncbi.nlm.nih.gov/37063330/) | 1 | 1 | 2 | UCSF institutional verification for Dr. Robert Lustig | [查看档案](companies/Robert%20Lustig%20UCSF%20Academic%20Profile.md) |
| SICHUAN RUZHEN EDIBLE MUSHROOM CO. LTD. | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/SICHUAN%20RUZHEN%20EDIBLE%20MUSHROOM%20CO.%20LTD..md) |
| TIME | — | 待补 | 1 | 0 | 8 | — | [查看档案](companies/TIME.md) |
| Twitter | — | 待补 | 1 | 0 | 2 | — | [查看档案](companies/Twitter.md) |
| USDA FoodData Central | [Government Database](https://fdc.nal.usda.gov/) | [USDA FoodData Central Foundation Foods: Blueb…](https://fdc.nal.usda.gov/) | 1 | 1 | 4 | 美国农业部官方食品成分数据库 | [查看档案](companies/USDA%20FoodData%20Central.md) |
| WHOOP Inc. | [Official Website](https://www.whoop.com/) | [Observational study protocol for an arrhythmi…](https://pmc.ncbi.nlm.nih.gov/articles/PMC11149124/) +10 | 2 | 11 | 4 | 可穿戴设备与 Performance Science / Data Science 研究团队母体 | [查看档案](companies/WHOOP%20Inc..md) |
| WHOOP Support | [Official Documentation](https://support.whoop.com/) | [Observational study protocol for an arrhythmi…](https://pmc.ncbi.nlm.nih.gov/articles/PMC11149124/) +10 | 2 | 11 | 4 | Healthspan 与算法指标官方口径入口 | [查看档案](companies/WHOOP%20Support.md) |
| Wuhan University | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/Wuhan%20University.md) |
| YouTube | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/YouTube.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z | [Podcast](https://feeds.simplecast.com/JGE3yC0V)、[web](https://a16z.com/) | [Replay: On Food as Medicine (2020)](https://a16z.simplecast.com/episodes/replay-on-food-as-medicine-2020-6pgEsA1X) +1 | 1 | 2 | 2 | 发行机构官网 | [查看档案](funds/a16z.md) |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Aging Cell (Wiley) | [Journal](https://onlinelibrary.wiley.com/journal/14749726) | [Dietary Hercynine Protects Intestinal Stem Ce…](https://pmc.ncbi.nlm.nih.gov/articles/PMC13798140/) | 1 | 1 | 2 | Aging Cell 官方期刊主页。 | [查看档案](labs/Aging%20Cell%20%28Wiley%29.md) |
| American College of Sports Medicine (ACSM) | [Official Site](https://www.acsm.org/) | [American College of Sports Medicine position …](https://pubmed.ncbi.nlm.nih.gov/17277604/) | 1 | 1 | 2 | ACSM 官方运动补液与电解质指南发布机构（PMID 17277604） | [查看档案](labs/American%20College%20of%20Sports%20Medicine%20%28ACSM%29.md) |
| American Heart Association (AHA) | [Official Site](https://www.heart.org/) | [Dietary Cholesterol and Cardiovascular Risk: …](https://pubmed.ncbi.nlm.nih.gov/31838890/) | 1 | 1 | 4 | 美国心脏协会官方网站 | [查看档案](labs/American%20Heart%20Association%20%28AHA%29.md) |
| American Journal of Psychiatry | [web](https://psychiatryonline.org/journal/ajp) | [Sleep-related penile tumescence as a function…](https://pubmed.ncbi.nlm.nih.gov/168790/) | 1 | 1 | 3 | 发表 Karacan 1975 跨全年龄段 NPT 奠基研究 | [查看档案](labs/American%20Journal%20of%20Psychiatry.md) |
| American Physiological Society | [Society Publisher](https://journals.physiology.org/) | [Accurate comparison of wearables requires con…](https://pmc.ncbi.nlm.nih.gov/articles/PMC12701519/) +2 | 2 | 3 | 4 | Journal of Applied Physiology 与 AJP Heart 出版商 | [查看档案](labs/American%20Physiological%20Society.md) |
| American Society for Nutrition / AJCN | [web](https://nutrition.org/) | [Impact of dietary cholesterol from eggs and s…](https://pubmed.ncbi.nlm.nih.gov/40339906/) +1 | 2 | 2 | 12 | — | [查看档案](labs/American%20Society%20for%20Nutrition%20_%20AJCN.md) |
| Asia Pacific Journal of Clinical Nutrition | [Academic Journal](https://apjcn.nhri.org.tw/) | [Increases in plasma lycopene concentration af…](https://pubmed.ncbi.nlm.nih.gov/15927929/) | 1 | 1 | 2 | — | [查看档案](labs/Asia%20Pacific%20Journal%20of%20Clinical%20Nutrition.md) |
| Asian Journal of Andrology | [web](https://journals.lww.com/ajandrology/) | [Consecutive nightly measurements are needed f…](https://pmc.ncbi.nlm.nih.gov/articles/PMC6958982/) | 1 | 1 | 3 | 发表 105 人连续两夜 RigiScan NPTR 首夜效应定量研究 | [查看档案](labs/Asian%20Journal%20of%20Andrology.md) |
| Australian Institute of Sport (AIS) | [Official Site](https://www.ausport.gov.au/) | [AIS Sports Supplement Framework: Sports Drink…](https://www.ausport.gov.au/ais/nutrition/supplements/group_a) | 1 | 1 | 2 | 澳大利亚体育学院官方运动营养与补剂分级框架发布主体 | [查看档案](labs/Australian%20Institute%20of%20Sport%20%28AIS%29.md) |
| BMC Immunology | [学术期刊](https://bmcimmunol.biomedcentral.com/) | [Polypore mushroom mycelia as an adjunct to CO…](https://bmcimmunol.biomedcentral.com/articles/10.1186/s12865-026-00809-9) | 1 | 1 | 2 | 发表 Saxe et al. 2026 FoTv 新冠疫苗佐剂 RCT（27:24） | [查看档案](labs/BMC%20Immunology.md) |
| BMC Primary Care | [BioMed Central](https://bmcprimcare.biomedcentral.com/) | [Sedentary behavior, physical activity, and ca…](https://bmcprimcare.biomedcentral.com/articles/10.1186/s12875-026-03652-4) | 1 | 1 | 2 | Springer Nature 旗下 BioMed Central 开放获取全科医学期刊 | [查看档案](labs/BMC%20Primary%20Care.md) |
| BMJ | [Official Site](https://www.bmj.com/) | [Egg consumption and risk of cardiovascular di…](https://pmc.ncbi.nlm.nih.gov/articles/PMC7190072/) | 1 | 1 | 4 | British Medical Journal 出版主体 | [查看档案](labs/BMJ.md) |
| Brigham Young University | [高校官网](https://www.byu.edu/) | [Ben Bikman, PhD \| Metabolic Health, The Metab…](https://benbikman.com/) | 1 | 1 | 3 | 杨百翰大学（细胞生物学与生理学系） | [查看档案](labs/Brigham%20Young%20University.md) |
| Buck Institute for Research on Aging | [Official Research Institute](https://www.buckinstitute.org/) | [The WHOOP Healthspan Feature: Advancing Perso…](https://assets.ctfassets.net/rbzqg6pelgqa/3ONehqJslbqxI7CQlwGjfT/36429d6f66940e1fd866a772ed5bfc93/WHOOP_2025_White_Paper_Healthspan__6_.pdf) +1 | 2 | 2 | 6 | Independent biomedical research institute focused on aging and chronic… | [查看档案](labs/Buck%20Institute%20for%20Research%20on%20Aging.md) |
| Capital Medical University | [web](https://www.ccmu.edu.cn/) | [Accelerometer-derived real-world sleep stages…](https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005213) | 1 | 1 | 2 | — | [查看档案](labs/Capital%20Medical%20University.md) |
| Cell | [Official Site](https://www.cell.com/) | [Ketogenic Diets Alter the Gut Microbiome Resu…](https://pubmed.ncbi.nlm.nih.gov/32437658/) +2 | 2 | 3 | 7 | Cell Press 生命科学期刊集群 | [查看档案](labs/Cell.md) |
| Central Queensland University | [University Portal](https://www.cqu.edu.au/) | [A Validation of Six Wearable Devices for Esti…](https://pmc.ncbi.nlm.nih.gov/articles/PMC9412437/) +4 | 2 | 5 | 4 | Dean J. Miller 所在睡眠实验室母体机构 | [查看档案](labs/Central%20Queensland%20University.md) |
| Citizen Science Foundation | [Official Site](https://citizensciencefoundation.org/) | [Carbohydrate Restriction-Induced Elevations i…](https://pmc.ncbi.nlm.nih.gov/articles/PMC11450898/) +1 | 1 | 2 | 4 | Citizen Science Foundation 官网 | [查看档案](labs/Citizen%20Science%20Foundation.md) |
| Cochrane Library | [学术数据库官网](https://www.cochranelibrary.com/) | [Zinc for prevention and treatment of the comm…](https://pubmed.ncbi.nlm.nih.gov/38719213/) +3 | 2 | 4 | 6 | Cochrane 循证医学系统综述平台 | [查看档案](labs/Cochrane%20Library.md) |
| Deakin University IPAN | [deakin.edu.au](https://www.deakin.edu.au/ipan) | [Ascorbic acid supplementation improves skelet…](https://pubmed.ncbi.nlm.nih.gov/26774673/) +3 | 1 | 4 | 3 | — | [查看档案](labs/Deakin%20University%20IPAN.md) |
| Endocrine Society | [学会期刊官网](https://academic.oup.com/jcem) | [A single night of partial sleep deprivation i…](https://pubmed.ncbi.nlm.nih.gov/20371664/) | 1 | 1 | 3 | The Journal of Clinical Endocrinology & Metabolism 所属学会出版入口 | [查看档案](labs/Endocrine%20Society.md) |
| European Journal of Nutrition (Springer) | [Springer](https://link.springer.com/journal/394) | [Effects of daily consumption of wild blueberr…](https://pmc.ncbi.nlm.nih.gov/articles/PMC8572198/) | 1 | 1 | 4 | 营养学与代谢研究同行评议期刊官方入口 | [查看档案](labs/European%20Journal%20of%20Nutrition%20%28Springer%29.md) |
| Florida State University | [University Portal](https://www.fsu.edu/) | [Early Detection of COVID-19 in Female Athlete…](https://pmc.ncbi.nlm.nih.gov/articles/PMC10333556/) | 1 | 1 | 2 | Renteria et al. 2024 独立女运动员 COVID 研究机构 | [查看档案](labs/Florida%20State%20University.md) |
| Frontiers | [Journal Publisher](https://www.frontiersin.org/) | [Cardiac autonomic and behavioral signatures o…](https://pmc.ncbi.nlm.nih.gov/articles/PMC13793530/) | 1 | 1 | 2 | — | [查看档案](labs/Frontiers.md) |
| Frontiers in Immunology | [学术期刊](https://www.frontiersin.org/journals/immunology) | [Adaptive resilience: agarikon mycelium modula…](https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2026.1946950/full) | 1 | 1 | 2 | 发表 Fungi Perfecti R&D 团队 2026 年 Agarikon 体外研究 | [查看档案](labs/Frontiers%20in%20Immunology.md) |
| Frontiers in Nutrition | [Frontiers](https://www.frontiersin.org/journals/nutrition) | [The Metabolic Matrix: Re-engineering ultrapro…](https://pubmed.ncbi.nlm.nih.gov/37063330/) +2 | 3 | 3 | 8 | Open-access peer-reviewed nutrition journal | [查看档案](labs/Frontiers%20in%20Nutrition.md) |
| Frontiers in Science | [web](https://www.frontiersin.org/science) | [SCIENCE NEWS Published on 24 Nov 2026 Frontie…](https://www.frontiersin.org/news/2026/11/24/frontiers-in-science-fertility-technology-alone-wont-reverse-global-fertility-decline-experts-warn) | 1 | 1 | 0 | 多学科同行评审开放获取期刊 | [查看档案](labs/Frontiers%20in%20Science.md) |
| Gastroenterology | [期刊官网](https://www.gastrojournal.org/) | [Obesity Energetics: Body Weight Regulation an…](https://pubmed.ncbi.nlm.nih.gov/28193517/) | 1 | 1 | 3 | American Gastroenterological Association 旗舰期刊 | [查看档案](labs/Gastroenterology.md) |
| Harvard Medical School | [Official Site](https://hms.harvard.edu/) | [Marine n-3 Fatty Acids and Prevention of Card…](https://pubmed.ncbi.nlm.nih.gov/30415637/) +1 | 2 | 2 | 7 | Harvard Medical School 官方主页 | [查看档案](labs/Harvard%20Medical%20School.md) |
| Heliyon (Elsevier) | [Publisher](https://www.sciencedirect.com/journal/heliyon) | [Effect of domestic cooking methods on the ant…](https://pmc.ncbi.nlm.nih.gov/articles/PMC6475894/) | 1 | 1 | 4 | 同行评审开放获取期刊主页 | [查看档案](labs/Heliyon%20%28Elsevier%29.md) |
| International Journal of Food Science (Wiley Hindawi) | [Publisher](https://onlinelibrary.wiley.com/journal/20905297) | [Chemical Components, Antioxidant Activity, an…](https://pmc.ncbi.nlm.nih.gov/articles/PMC9033360/) | 1 | 1 | 4 | 食品科学开放获取期刊主页 | [查看档案](labs/International%20Journal%20of%20Food%20Science%20%28Wiley%20Hindawi%29.md) |
| International Society of Sports Nutrition (ISSN) | [Official Site](https://www.sportsnutritionsociety.org/) | [International society of sports nutrition pos…](https://pubmed.ncbi.nlm.nih.gov/28919842/) | 1 | 1 | 2 | JISSN 官方立场声明发布机构（PMID 28919842） | [查看档案](labs/International%20Society%20of%20Sports%20Nutrition%20%28ISSN%29.md) |
| Japanese Urological Association | [web](https://www.urol.or.jp/) | [Study on nocturnal penile tumescence (NPT) in…](https://pubmed.ncbi.nlm.nih.gov/7990298/) | 1 | 1 | 3 | 发表 Horita & Kumamoto (1994) 189 人健康男性 NPT 年龄曲线研究 | [查看档案](labs/Japanese%20Urological%20Association.md) |
| Journal of Clinical Biochemistry and Nutrition | [Publisher](https://www.jstage.jst.go.jp/browse/jcbn) | [The effects of lutein, zeaxanthin and anthocy…](https://pmc.ncbi.nlm.nih.gov/articles/PMC13412534/) | 1 | 1 | 4 | 临床生化学与营养学同行评审期刊 | [查看档案](labs/Journal%20of%20Clinical%20Biochemistry%20and%20Nutrition.md) |
| Journal of the Academy of Nutrition and Dietetics | [Academic Journal](https://www.jandonline.org/) | [Effect of dietary linoleic acid on markers of…](https://pubmed.ncbi.nlm.nih.gov/22889633/) | 1 | 1 | 2 | — | [查看档案](labs/Journal%20of%20the%20Academy%20of%20Nutrition%20and%20Dietetics.md) |
| Journal of the American College of Cardiology (JACC) | [期刊官网](https://www.jacc.org/) | [Erectile dysfunction and risk of cardiovascul…](https://pubmed.ncbi.nlm.nih.gov/21920268/) +1 | 2 | 2 | 6 | American College of Cardiology 旗舰期刊 | [查看档案](labs/Journal%20of%20the%20American%20College%20of%20Cardiology%20%28JACC%29.md) |
| Lund University | [Research Portal](https://portal.research.lu.se/) | [Sedentary behavior, physical activity, and ca…](https://bmcprimcare.biomedcentral.com/articles/10.1186/s12875-026-03652-4) | 1 | 1 | 2 | Scania Targeted Health Dialogues 研究主力机构仓储 | [查看档案](labs/Lund%20University.md) |
| Maastricht University CRIS | [maastrichtuniversity.nl](https://cris.maastrichtuniversity.nl/) | [Sedentary behaviour and cardiometabolic healt…](https://pubmed.ncbi.nlm.nih.gov/40483777/) +1 | 1 | 2 | 3 | — | [查看档案](labs/Maastricht%20University%20CRIS.md) |
| Metabolic Syndrome and Related Disorders | [期刊官网](https://home.liebertpub.com/publications/metabolic-syndrome-and-related-disorders/167) | [Prevalence of Optimal Metabolic Health in Ame…](https://pubmed.ncbi.nlm.nih.gov/30484738/) | 1 | 1 | 3 | Mary Ann Liebert 旗下代谢综合征研究期刊 | [查看档案](labs/Metabolic%20Syndrome%20and%20Related%20Disorders.md) |
| MIT News | [Official Website](https://news.mit.edu/) | [The aging human brain exhibits reduced hemody…](https://pubmed.ncbi.nlm.nih.gov/43026299/) | 1 | 1 | 2 | Massachusetts Institute of Technology research press office covering L… | [查看档案](labs/MIT%20News.md) |
| Nature Neuroscience | [Journal](https://www.nature.com/neuro/) | [Attentional failures after sleep deprivation …](https://pubmed.ncbi.nlm.nih.gov/41162627/) | 1 | 1 | 2 | Peer-reviewed neuroscience journal publishing Lewis lab sleep deprivat… | [查看档案](labs/Nature%20Neuroscience.md) |
| Nutrition Reviews | [Journal](https://academic.oup.com/nutritionreviews) | [Dietary Patterns Associated With Anti-inflamm…](https://pmc.ncbi.nlm.nih.gov/articles/PMC13161761/) +1 | 2 | 2 | 5 | Peer-reviewed nutrition review journal publishing USP & Yale UPF infla… | [查看档案](labs/Nutrition%20Reviews.md) |
| Peking University | [Peking University](https://www.pku.edu.cn/) | [Accelerometer-derived real-world sleep stages…](https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005213) +1 | 2 | 2 | 6 | 北京大学公共卫生学院，第一作者 Jingsong Luo 与合作者 Wangnan Cao 所在机构 | [查看档案](labs/Peking%20University.md) |
| PLOS Medicine | [web](https://journals.plos.org/plosmedicine/) | [Accelerometer-derived real-world sleep stages…](https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005213) | 1 | 1 | 2 | — | [查看档案](labs/PLOS%20Medicine.md) |
| PLOS ONE | [Journal Publisher](https://journals.plos.org/plosone/) | [Wearable-derived maternal heart rate variabil…](https://pmc.ncbi.nlm.nih.gov/articles/PMC10829979/) +3 | 2 | 4 | 4 | 发表 WHOOP COVID-19 呼吸率预测与压力研究 | [查看档案](labs/PLOS%20ONE.md) |
| Queen Mary University of London | [qmul.ac.uk](https://www.qmul.ac.uk/) | [Vitamin D supplementation to prevent acute re…](https://pubmed.ncbi.nlm.nih.gov/39993397/) +1 | 1 | 2 | 3 | BMJ 2017 个体数据汇总主导机构 | [查看档案](labs/Queen%20Mary%20University%20of%20London.md) |
| Science Translational Medicine | [Journal](https://www.science.org/journal/stm) | [Closed-loop auditory stimulation in phase wit…](https://pubmed.ncbi.nlm.nih.gov/42715349/) | 1 | 1 | 2 | AAAS translational medicine journal publishing closed-loop auditory CS… | [查看档案](labs/Science%20Translational%20Medicine.md) |
| The American Journal of Clinical Nutrition | [Official Site](https://ajcn.nutrition.org/)、[journal](https://www.sciencedirect.com/journal/the-american-journal-of-clinical-nutrition) | [Sucrose-sweetened beverages increase fat stor…](https://pubmed.ncbi.nlm.nih.gov/22205311/) +4 | 4 | 5 | 9 | PMID 43103468 原始发表期刊官网 Peer-reviewed nutrition journal | [查看档案](labs/The%20American%20Journal%20of%20Clinical%20Nutrition.md) |
| The Diary Of A CEO | [podcast\_rss](https://rss2.flightcast.com/xmsftuzjjykcmqwolaqn6mdn)、[Apple Podcasts](https://podcasts.apple.com/us/podcast/the-diary-of-a-ceo-with-steven-bartlett/id1291423644)、[YouTube](https://www.youtube.com/@TheDiaryOfACEO) | [Independent Research & Further Reading: Dr. B…](https://stevenbartlett.com/wp-content/uploads/2025/02/DOAC-Benjamin-Bikman-independent-research.pdf) +1 | 1 | 2 | 3 | Steven Bartlett 创办的《The Diary Of A CEO》旗舰长对话播客官方 RSS The Diary Of A CE… | [查看档案](labs/The%20Diary%20Of%20A%20CEO.md) |
| The Journal of Clinical Investigation | [期刊官网](https://www.jci.org/) | [Elevated insulin receptor content in human br…](https://pubmed.ncbi.nlm.nih.gov/2243127/) | 1 | 1 | 3 | American Society for Clinical Investigation 旗下期刊 | [查看档案](labs/The%20Journal%20of%20Clinical%20Investigation.md) |
| The Journal of Sexual Medicine | [web](https://academic.oup.com/jsm) | [Erectile Dysfunction Predicts Cardiovascular …](https://pubmed.ncbi.nlm.nih.gov/31104857/) +1 | 1 | 2 | 3 | 发表 Loprinzi & Nooe 2015 NHANES 死亡率研究 | [查看档案](labs/The%20Journal%20of%20Sexual%20Medicine.md) |
| The Journal of Urology | [web](https://www.auajournals.org/journal/juro) | [Nocturnal penile tumescence and rigidity moni…](https://pubmed.ncbi.nlm.nih.gov/9598488/) | 1 | 1 | 3 | 确立 RigiScan 硬度与时长临床诊断基准 | [查看档案](labs/The%20Journal%20of%20Urology.md) |
| The New England Journal of Medicine | [Academic Journal](https://www.nejm.org/) | [Absence of an effect of liposuction on insuli…](https://pubmed.ncbi.nlm.nih.gov/15201411/) | 1 | 1 | 3 | NEJM 主站 | [查看档案](labs/The%20New%20England%20Journal%20of%20Medicine.md) |
| The Ohio State University | [University Portal](https://www.osu.edu/) | [Validation of nocturnal resting heart rate an…](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/) | 1 | 1 | 2 | Dial et al. 2025 独立 ECG RHR/HRV 验证机构 | [查看档案](labs/The%20Ohio%20State%20University.md) |
| Translational Andrology and Urology | [web](https://tau.amegroups.org/) | [Wearable penile devices: the TechRing (Saffat…](https://pubmed.ncbi.nlm.nih.gov/39974806/) | 1 | 1 | 3 | 发表 2025 年穿戴式阴茎勃起监测设备述评 | [查看档案](labs/Translational%20Andrology%20and%20Urology.md) |
| Tsinghua University | [Official Website](https://www.tsinghua.edu.cn/) | [A gut-derived hormone regulates cholesterol m…](https://pubmed.ncbi.nlm.nih.gov/38503280/) | 1 | 1 | 4 | 全库产出 356 篇、6 篇入选 Top 50 | [查看档案](labs/Tsinghua%20University.md) |
| Tufts Food is Medicine Institute | [Official Site](https://tuftsfoodismedicine.org/) | [Medically tailored meals receipt and healthca…](https://pubmed.ncbi.nlm.nih.gov/42230753/) +1 | 1 | 2 | 2 | Tufts Food is Medicine Institute | [查看档案](labs/Tufts%20Food%20is%20Medicine%20Institute.md) |
| UK Biobank | [UK Biobank](https://www.ukbiobank.ac.uk/) | [Accelerometer-derived real-world sleep stages…](https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1005213) +1 | 2 | 2 | 6 | 英国生物样本库，覆盖 502,129 名基线参与者及 95,559 名完整 7 天加速度计佩戴子队列 | [查看档案](labs/UK%20Biobank.md) |
| University of Antwerp | [University Portal](https://www.uantwerpen.be/) | [A performance validation of six commercial wr…](https://pmc.ncbi.nlm.nih.gov/articles/PMC12038347/) | 1 | 1 | 2 | Schyvens et al. 2025 独立 PSG 验证团队机构 | [查看档案](labs/University%20of%20Antwerp.md) |
| University of Connecticut | [Official Site](https://uconn.edu/) | [Plasma LDL and HDL characteristics and carote…](https://pmc.ncbi.nlm.nih.gov/articles/PMC1386675/) | 1 | 1 | 4 | 康涅狄格大学官方主页 | [查看档案](labs/University%20of%20Connecticut.md) |
| University of Helsinki | [helsinki.fi](https://www.helsinki.fi/) | [Zinc lozenges and the common cold: a meta-ana…](https://pubmed.ncbi.nlm.nih.gov/28515951/) | 1 | 1 | 3 | JRSM Open 2017 锌含片与 Cochrane 2013 维C综述通讯作者单位 | [查看档案](labs/University%20of%20Helsinki.md) |
| University of Otago | [otago.ac.nz](https://www.otago.ac.nz/) | [Carbohydrate quality and human health: a seri…](https://pubmed.ncbi.nlm.nih.gov/30638909/) | 1 | 1 | 3 | Lancet 2019 碳水化合物质量与膳食纤维研究主导机构 | [查看档案](labs/University%20of%20Otago.md) |
| University of Pittsburgh | [pitt.edu](https://www.pitt.edu/) | [Behaviorally Assessed Sleep and Susceptibilit…](https://pubmed.ncbi.nlm.nih.gov/26118561/) | 1 | 1 | 3 | Sleep 2015 睡眠时长与鼻病毒易感性试验主体单位 | [查看档案](labs/University%20of%20Pittsburgh.md) |
| Washington University School of Medicine | [medicine.wustl.edu](https://medicine.wustl.edu/) | [Nicotinamide mononucleotide increases muscle …](https://pubmed.ncbi.nlm.nih.gov/33888596/) | 1 | 1 | 3 | Science 2021 NMN 人体临床试验主导机构 | [查看档案](labs/Washington%20University%20School%20of%20Medicine.md) |
| World Health Organization | [who.int](https://www.who.int/) | [Physical activity & sedentary behaviour recom…](https://www.who.int/news-room/fact-sheets/detail/physical-activity) +1 | 2 | 2 | 6 | Lancet 2019 资助与指南制定机构 | [查看档案](labs/World%20Health%20Organization.md) |
| Yale School of Medicine | [University Portal](https://medicine.yale.edu/) | [Observational study protocol for an arrhythmi…](https://pmc.ncbi.nlm.nih.gov/articles/PMC11149124/) | 1 | 1 | 2 | WHOOP 房颤通知 WARN 研究合作医疗中心 | [查看档案](labs/Yale%20School%20of%20Medicine.md) |
| 四川大学华西医院 (West China Hospital, Sichuan University) | [Official Website](https://www.wchscu.cn/) | [Dietary Hercynine Protects Intestinal Stem Ce…](https://pmc.ncbi.nlm.nih.gov/articles/PMC13798140/) +1 | 1 | 2 | 2 | 四川大学华西医院。 | [查看档案](labs/%E5%9B%9B%E5%B7%9D%E5%A4%A7%E5%AD%A6%E5%8D%8E%E8%A5%BF%E5%8C%BB%E9%99%A2%20%28West%20China%20Hospital%2C%20Sichuan%20University%29.md) |
| 安徽医科大学公共卫生学院 | [Official Site](https://ggws.ahmu.edu.cn/) | [安徽医科大学公共卫生学院：杨万水团队在《美国临床营养学杂志》发表 MASLD 精准营养预防…](https://ggws.ahmu.edu.cn/2026/1130/c1049a207544/page.htm) | 1 | 1 | 1 | 第一完成单位与通讯作者杨万水团队所属学院官网 | [查看档案](labs/%E5%AE%89%E5%BE%BD%E5%8C%BB%E7%A7%91%E5%A4%A7%E5%AD%A6%E5%85%AC%E5%85%B1%E5%8D%AB%E7%94%9F%E5%AD%A6%E9%99%A2.md) |
