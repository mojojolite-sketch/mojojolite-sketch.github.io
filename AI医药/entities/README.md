# AI医药 · 主体档案库（Entities）

按「个人 / 公司 / 基金 / 机构」四类主体聚合本赛道收录的微信文章、一手论文/报告（含 NotebookLM 与 Google Drive 归档）、用户追问及待核查缺口。账号、作者与机构身份在底层 `registry.sqlite3` 中严格分开。

[返回赛道总览](../赛道总览.md) · [单篇导读索引](../blogs/README.md) · [交互式逻辑演变图谱](https://mojojolite-sketch.github.io/AI%E5%8C%BB%E8%8D%AF/index.html)

| 主体分类 | 主体数量 | 覆盖一手材料数 | 关联文章数 | 说明 |
| --- | --- | --- | --- | --- |
| [👤 个人与学者 (People)](#people) | 17 | 8 | 8 | 学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。 |
| [🏢 公司与产业主体 (Companies)](#companies) | 44 | 48 | 25 | 机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。 |
| [💰 基金与投资机构 (Funds)](#funds) | 5 | 7 | 5 | 风险投资机构、产业基金与二级市场投资载体档案。 |
| [🏛️ 实验室、高校与机构平台 (Labs & Institutions)](#labs) | 10 | 12 | 5 | 高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。 |

## ⚠️ 未分组待审（Unassigned Audit Bucket）

新入口先显式挂起，必须先核实母体/平台关系并写入 `state/publisher_groups.json` 后移入正式组，不得凭名称猜测合并。

| 主体名称 | 平台与入口 | 档案入口 |
| --- | --- | --- |
| @JayRughani (X) | [X](https://x.com/JayRughani) | [查看档案](companies/%40JayRughani%20%28X%29.md) |
| @JorgeCondeBio (X) | [X](https://x.com/JorgeCondeBio) | [查看档案](companies/%40JorgeCondeBio%20%28X%29.md) |
| @OpenAI (X) | [X](https://x.com/OpenAI) | [查看档案](companies/%40OpenAI%20%28X%29.md) |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [查看档案](labs/a16z%20YouTube.md) |
| Anew Labs | [Official Website](https://anewbt.com/) | [查看档案](companies/Anew%20Labs.md) |
| D3 Bio | [Web](https://www.d3bio.com/) | [查看档案](companies/D3%20Bio.md) |
| Daphne Koller | [Official Profile](https://www.insitro.com/people/) | [查看档案](people/Daphne%20Koller.md) |
| Gareth Baynam | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Baynam%2C+Gareth) | [查看档案](people/Gareth%20Baynam.md) |
| insitro | [Substack](https://deepphenotype.substack.com/) | [查看档案](companies/insitro.md) |
| insitro | [Official Website](https://www.insitro.com/) | [查看档案](companies/insitro.md) |
| insitro | [Official Website](https://www.insitro.com/publications-press/) | [查看档案](companies/insitro.md) |
| International Journal of Obesity | [journal](https://www.nature.com/ijo/) | [查看档案](companies/International%20Journal%20of%20Obesity.md) |
| JMIR Publications | [Journal Publisher](https://www.jmir.org/) | [查看档案](companies/JMIR%20Publications.md) |
| Kaon | [Official Website](https://kaon.bio/) | [查看档案](companies/Kaon.md) |
| Kaon | [X](https://x.com/KaonBrain) | [查看档案](companies/Kaon.md) |
| Loubna Chadli | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Chadli%2C+Loubna) | [查看档案](people/Loubna%20Chadli.md) |
| Lucia Cesnakova | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Cesnakova%2C+Lucia) | [查看档案](people/Lucia%20Cesnakova.md) |
| Merge Labs | [Official Website](https://merge.io/) | [查看档案](companies/Merge%20Labs.md) |
| Nature | [Academic Journal](https://www.nature.com/) | [查看档案](companies/Nature.md) |
| Nature Reviews Drug Discovery | [Nature Portfolio](https://www.nature.com/nrd/) | [查看档案](companies/Nature%20Reviews%20Drug%20Discovery.md) |
| Neuralink | [Official Website](https://neuralink.com/) | [查看档案](companies/Neuralink.md) |
| Nina Frost | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Frost%2C+Nina) | [查看档案](people/Nina%20Frost.md) |
| Paradromics | [Official Website](https://paradromics.com/) | [查看档案](companies/Paradromics.md) |
| Science | [Academic Journal](https://www.science.org/) | [查看档案](labs/Science.md) |
| Tacit Labs | [web](https://www.tacitlabs.co/) | [查看档案](companies/Tacit%20Labs.md) |
| Tacit Labs | [x](https://x.com/tacitlabsco) | [查看档案](companies/Tacit%20Labs.md) |
| Tencent AI for Life Sciences Lab | [GitHub](https://github.com/TencentAI4S) | [查看档案](labs/Tencent%20AI%20for%20Life%20Sciences%20Lab.md) |
| The New England Journal of Medicine | [Academic Journal](https://www.nejm.org/) | [查看档案](labs/The%20New%20England%20Journal%20of%20Medicine.md) |
| Valkai | [web](https://www.valkai.com/) | [查看档案](companies/Valkai.md) |
| Yu Kan Au | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Au%2C+Yu) | [查看档案](people/Yu%20Kan%20Au.md) |

<a id="people"></a>
## 👤 个人与学者 (People)

学者、创始人、工程师与独立研究者档案；同名 arXiv 作者索引仅作论文署名聚合，不自动合并社交账号身份。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @ashokaraj\_ (X) | [X](https://x.com/ashokaraj_) | [Why OpenAI Acquired a Biotech Startup](https://www.youtube.com/watch?v=RwYz8XhZiu0) +1 | 1 | 2 | 3 | — | [查看档案](people/%40ashokaraj_%20%28X%29.md) |
| @eriktorenberg (X) | [X](https://x.com/eriktorenberg) | [Why OpenAI Acquired a Biotech Startup](https://www.youtube.com/watch?v=RwYz8XhZiu0) | 1 | 1 | 3 | — | [查看档案](people/%40eriktorenberg%20%28X%29.md) |
| Andreessen Horowitz (a16z) | [substack](https://a16z.news/) | [Investing in Valkai](https://a16z.news/p/investing-in-valkai) | 1 | 1 | 0 | a16z 投资官宣与深度研究内容分发主站 | [查看档案](people/Andreessen%20Horowitz%20%28a16z%29.md) |
| Connor W. Coley | [MIT课题组主页](https://coley.mit.edu/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 麻省理工学院化学工程系与电气工程及计算机科学系副教授，开源逆合成路线规划与反应条件预测系统ASKCOS核心开发者。 | [查看档案](people/Connor%20W.%20Coley.md) |
| Daphne Koller | [Official Profile](https://www.insitro.com/people/) | [Drug Discovery Has No Magic Wands Part 3: Get…](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) | 1 | 1 | 3 | insitro 创始人兼 CEO | [查看档案](people/Daphne%20Koller.md) |
| David Baker | [Baker Lab 实验室主页](https://www.bakerlab.org/) | [David Baker 2026 Royal Society Croonian Lectu…](https://rfd4-proteina.org/) | 1 | 1 | 1 | 2024年诺贝尔化学奖得主、华盛顿大学蛋白质设计研究所（UW IPD）所长、HHMI研究员，开创Rosetta、RFdiffusion、Pr… | [查看档案](people/David%20Baker.md) |
| Eddie Chang | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Eddie%20Chang.md) |
| Gareth Baynam | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Baynam%2C+Gareth) | [Defining a Core Digital Measure Set for Pedia…](https://www.jmir.org/2026/1/e99599) | 1 | 1 | 0 | — | [查看档案](people/Gareth%20Baynam.md) |
| Klavs F. Jensen | [MIT教授主页](https://cheme.mit.edu/profile/klavs-f-jensen/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 麻省理工学院化学工程系Warren K. Lewis教授，微反应工程、连续流化学与模块化自动化药物合成系统权威学者，与Connor Cole… | [查看档案](people/Klavs%20F.%20Jensen.md) |
| Lee Cronin | [格拉斯哥大学课题组主页](https://www.chem.gla.ac.uk/cronin/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 英国格拉斯哥大学化学系Regius教授，提出「Chemputation」概念与通用化学编程语言χDL，创立自动化化学合成独角兽Chemify… | [查看档案](people/Lee%20Cronin.md) |
| Loubna Chadli | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Chadli%2C+Loubna) | [Defining a Core Digital Measure Set for Pedia…](https://www.jmir.org/2026/1/e99599) | 1 | 1 | 0 | — | [查看档案](people/Loubna%20Chadli.md) |
| Lucia Cesnakova | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Cesnakova%2C+Lucia) | [Defining a Core Digital Measure Set for Pedia…](https://www.jmir.org/2026/1/e99599) | 1 | 1 | 0 | — | [查看档案](people/Lucia%20Cesnakova.md) |
| Nicole Fitzgerald | [x](https://x.com/ninklefitz) | [Why AI Labs Could Become Drug Companies (The …](https://www.youtube.com/watch?v=MlasZDbo5YQ) | 1 | 1 | 4 | — | [查看档案](people/Nicole%20Fitzgerald.md) |
| Nina Frost | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Frost%2C+Nina) | [Defining a Core Digital Measure Set for Pedia…](https://www.jmir.org/2026/1/e99599) | 1 | 1 | 0 | — | [查看档案](people/Nina%20Frost.md) |
| Peng Cong | — | 待补 | 1 | 0 | 3 | — | [查看档案](people/Peng%20Cong.md) |
| Yu Kan Au | [arXiv Author Index](https://arxiv.org/search/?searchtype=author&query=Au%2C+Yu) | [Defining a Core Digital Measure Set for Pedia…](https://www.jmir.org/2026/1/e99599) | 1 | 1 | 0 | — | [查看档案](people/Yu%20Kan%20Au.md) |
| 李承喜 (Chengxi Li) | [浙江大学个人主页](https://person.zju.edu.cn/chengxili) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 浙江大学化学工程与生物工程学院「百人计划」研究员、博导，2018-2022年于MIT Bradley L. Pentelute与Stephe… | [查看档案](people/%E6%9D%8E%E6%89%BF%E5%96%9C%20%28Chengxi%20Li%29.md) |

<a id="companies"></a>
## 🏢 公司与产业主体 (Companies)

机器人本体、模型算法、传感器、自动化与算力基础设施公司档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @JayRughani (X) | [X](https://x.com/JayRughani) | [Why OpenAI Acquired a Biotech Startup](https://www.youtube.com/watch?v=RwYz8XhZiu0) | 1 | 1 | 3 | — | [查看档案](companies/%40JayRughani%20%28X%29.md) |
| @JorgeCondeBio (X) | [X](https://x.com/JorgeCondeBio) | [Why OpenAI Acquired a Biotech Startup](https://www.youtube.com/watch?v=RwYz8XhZiu0) | 1 | 1 | 3 | — | [查看档案](companies/%40JorgeCondeBio%20%28X%29.md) |
| @OpenAI (X) | [X](https://x.com/OpenAI) | [OpenAI acquires Orchestra Bio (2026-10-20)](https://openai.com/index/openai-to-acquire-orchestra-bio/) | 1 | 1 | 3 | OpenAI 官方 X 账号 | [查看档案](companies/%40OpenAI%20%28X%29.md) |
| AlphaFold | — | 待补 | 1 | 0 | 4 | — | [查看档案](companies/AlphaFold.md) |
| Anew Labs | [Official Website](https://anewbt.com/) | [Training AnewMind on Real Wet-Lab Data: A Clo…](https://anewbt.com/blog/anewmind-wetlab-rl) +1 | 1 | 2 | 1 | AI drug discovery company spun off from ByteDance, author of AnewDDE p… | [查看档案](companies/Anew%20Labs.md) |
| Anthropic | [网站](https://www.anthropic.com/) | [anthropics/via-align — Fast search and alignm…](https://github.com/anthropics/via-align) | 1 | 1 | 2 | 与库内既有 Anthropic 主体一致 | [查看档案](companies/Anthropic.md) |
| AstraZeneca | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/AstraZeneca.md) |
| Chai Discovery | [公司官网](https://www.chaidiscovery.com/) | [David Baker 2026 Royal Society Croonian Lectu…](https://rfd4-proteina.org/) | 1 | 1 | 1 | 由前Meta ESM负责人Joshua Meier创立的全原子生物分子大模型独角兽（Chai-1/2/3），2026年7月完成4亿美元C轮融… | [查看档案](companies/Chai%20Discovery.md) |
| Chemify | [公司官网](https://www.chemify.io/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 英国格拉斯哥自动化化学合成公司，通过χDL化学编程语言驱动工业级Chemifarm无人反应堆，2025-2026年完成超5,000万美元B轮… | [查看档案](companies/Chemify.md) |
| Cradle | [公司官网](https://www.cradle.bio/) | [David Baker 2026 Royal Society Croonian Lectu…](https://rfd4-proteina.org/) | 1 | 1 | 1 | 欧洲生成式AI蛋白质优化SaaS龙头，累计融资超1亿美元（IVP领投7,300万美元B轮），向诺和诺德（Novo Nordisk）、强生（J… | [查看档案](companies/Cradle.md) |
| D3 Bio | [Web](https://www.d3bio.com/) | [Guardant Health Announces Strategic Partnersh…](https://www.prnewswire.com/apac/news-releases/guardant-health-announces-strategic-partnership-to-support-d3-bios-oncology-development-302952622.html) +2 | 1 | 3 | 2 | — | [查看档案](companies/D3%20Bio.md) |
| Emerald Cloud Lab | [公司官网](https://www.emeraldcloudlab.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 远程云实验室先驱，开发SLL符号实验室语言接入200+台仪器；因重资产自建实验室高折旧与低满载率于2024年关闭南旧金山实验室，转向为药企输… | [查看档案](companies/Emerald%20Cloud%20Lab.md) |
| Exact Sciences | [公司官网](https://www.exactsciences.com/) | [Guardant Health, Inc. (NASDAQ: GH, CIK 000157…](https://www.sec.gov/edgar/browse/?CIK=0001576280) | 1 | 1 | 2 | 全球结直肠癌无创早筛龙头（核心产品Cologuard及二代Cologuard Plus，2026年3月被雅培Abbott并购）；BLUE-C… | [查看档案](companies/Exact%20Sciences.md) |
| Generate Biomedicines | [公司官网](https://generatebiomedicines.com/) | [David Baker 2026 Royal Society Croonian Lectu…](https://rfd4-proteina.org/) | 1 | 1 | 1 | Generate:Biomedicines（NASDAQ: GENB），Flagship Pioneering孵化的生成式AI大分子药物公司… | [查看档案](companies/Generate%20Biomedicines.md) |
| GRAIL | [公司官网](https://grail.com/) | [Guardant Health, Inc. (NASDAQ: GH, CIK 000157…](https://www.sec.gov/edgar/browse/?CIK=0001576280) +2 | 3 | 3 | 2 | — | [查看档案](companies/GRAIL.md) |
| Guardant Health | [Web](https://guardanthealth.com/) | [Guardant Health, Inc. (NASDAQ: GH, CIK 000157…](https://www.sec.gov/edgar/browse/?CIK=0001576280) +2 | 3 | 3 | 5 | — | [查看档案](companies/Guardant%20Health.md) |
| insitro | [Substack](https://deepphenotype.substack.com/)、[Official Website](https://www.insitro.com/)、[Official Website](https://www.insitro.com/publications-press/) | [Drug Discovery Has No Magic Wands Part 3: Get…](https://deepphenotype.substack.com/p/getting-data-to-grow-in-a-dish) +5 | 1 | 6 | 3 | insitro 科学博客与管理层长文主阵地 公司官方新闻发布主体 收录公司同行评审论文清单 | [查看档案](companies/insitro.md) |
| International Journal of Obesity | [journal](https://www.nature.com/ijo/) | [A pooled Cell Painting CRISPR screening platf…](https://www.nature.com/articles/s41467-025-66778-6) +1 | 1 | 2 | 3 | Peer-reviewed obesity research journal | [查看档案](companies/International%20Journal%20of%20Obesity.md) |
| JMIR Publications | [Journal Publisher](https://www.jmir.org/) | [Defining a Core Digital Measure Set for Pedia…](https://www.jmir.org/2026/1/e99599) +1 | 2 | 2 | 1 | Journal of Medical Internet Research 出版主体 | [查看档案](companies/JMIR%20Publications.md) |
| Kaon | [Official Website](https://kaon.bio/)、[X](https://x.com/KaonBrain) | [Kaon Official Site — Deciphering the Neural C…](https://kaon.bio/) | 1 | 1 | 3 | Kaon 官网 Kaon 官方 X 账号 | [查看档案](companies/Kaon.md) |
| Lila Sciences | [公司官网](https://www.lila.ai/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | Flagship Pioneering于2025年推出的科学超级智能与自主实验室公司，累计完成2亿美元种子轮及3.5亿美元A轮融资（估值超1… | [查看档案](companies/Lila%20Sciences.md) |
| Medtronic | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Medtronic.md) |
| Merge Labs | [Official Website](https://merge.io/) | [Introducing Merge Labs](https://merge.io/blog) | 1 | 1 | 3 | Merge Labs 主站 | [查看档案](companies/Merge%20Labs.md) |
| Natera | [公司官网](https://www.natera.com/) | [Guardant Health, Inc. (NASDAQ: GH, CIK 000157…](https://www.sec.gov/edgar/browse/?CIK=0001576280) +3 | 4 | 4 | 5 | — | [查看档案](companies/Natera.md) |
| Nature | [Academic Journal](https://www.nature.com/) | [A high-performance neuroprosthesis for speech…](https://www.nature.com/articles/s41586-023-06443-4) +1 | 1 | 2 | 3 | Nature 主站 | [查看档案](companies/Nature.md) |
| Nature Reviews Drug Discovery | [Nature Portfolio](https://www.nature.com/nrd/) | [Artificial intelligence in drug discovery — w…](https://www.nature.com/articles/s41573-026-01496-2) | 1 | 1 | 3 | 药学综述同行评审期刊 | [查看档案](companies/Nature%20Reviews%20Drug%20Discovery.md) |
| Neuralink | [Official Website](https://neuralink.com/) | [Clinical Trials (PRIME & VOICE) — Neuralink](https://neuralink.com/trials/) +1 | 1 | 2 | 3 | Neuralink 主站 | [查看档案](companies/Neuralink.md) |
| Novo Nordisk | [公司官网](https://www.novonordisk.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 全球GLP-1与多肽药物巨头诺和诺德，与MIT Pentelute实验室及Broad研究所在口服多肽、自动化大分子合成及靶向递送领域开展长期… | [查看档案](companies/Novo%20Nordisk.md) |
| OpenAI | [Official Site](https://openai.com/) | [OpenAI acquires Orchestra Bio (2026-10-20)](https://openai.com/index/openai-to-acquire-orchestra-bio/) +5 | 2 | 6 | 7 | 复用库内既有 OpenAI 主体 | [查看档案](companies/OpenAI.md) |
| Orchestra Bio | [Official Website](https://orchestra.bio/) | [Orchestra Bio is joining OpenAI (Official Hom…](https://orchestra.bio/) | 1 | 1 | 3 | 药物研发多智能体协同平台开发商，2026-10-20 宣布并入 OpenAI | [查看档案](companies/Orchestra%20Bio.md) |
| Paradromics | [Official Website](https://paradromics.com/) | [Connexus BCI & Connect-One Clinical Study — P…](https://paradromics.com/) +1 | 1 | 2 | 3 | Paradromics 主站 | [查看档案](companies/Paradromics.md) |
| Recursion Pharmaceuticals | [公司官网](https://www.recursion.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) +1 | 2 | 2 | 3 | — | [查看档案](companies/Recursion%20Pharmaceuticals.md) |
| Sarepta Therapeutics | [公司官网](https://www.sarepta.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 美国基因治疗与反义寡核苷酸（PMO，如杜氏肌营养不良症药物Eteplirsen）龙头药企，与MIT Pentelute实验室及李承喜合作在N… | [查看档案](companies/Sarepta%20Therapeutics.md) |
| Scale AI Labs | [Official Site](https://labs.scale.com/) | [CliniCARE-Bench: Clinical Calibrated Audit of…](https://arxiv.org/abs/2608.07796) | 1 | 1 | 1 | — | [查看档案](companies/Scale%20AI%20Labs.md) |
| Tacit Labs | [web](https://www.tacitlabs.co/)、[x](https://x.com/tacitlabsco) | [Announcing Tacit Labs' Series A & Company Blo…](https://www.tacitlabs.co/) +2 | 2 | 3 | 4 | 官方公司门户 | [查看档案](companies/Tacit%20Labs.md) |
| Tempus AI | [website](https://www.tempus.com/)、[website](https://investors.tempus.com/) | [Tempus AI, Inc. (NASDAQ: TEM) Q3 2026 Form 10…](https://www.sec.gov/edgar/browse/?CIK=0001717115) +1 | 2 | 2 | 5 | SEC EDGAR 为法定披露管道不生成主体，归属 Tempus AI | [查看档案](companies/Tempus%20AI.md) |
| Valkai | [web](https://www.valkai.com/) | [Introducing Valkai & How It Works - Agent Sys…](https://www.valkai.com/how-it-works) | 1 | 1 | 0 | 官方产品说明、新闻稿与安全合规中心唯一一手站点 | [查看档案](companies/Valkai.md) |
| Verily | — | 待补 | 1 | 0 | 3 | — | [查看档案](companies/Verily.md) |
| Xaira Therapeutics | [公司官网](https://www.xaira.com/) | [David Baker 2026 Royal Society Croonian Lectu…](https://rfd4-proteina.org/) | 1 | 1 | 1 | 由David Baker与前基因泰克CSO Marc Tessier-Lavigne于2024年4月联合创立的AI制药旗舰公司，首轮融资超1… | [查看档案](companies/Xaira%20Therapeutics.md) |
| 字节跳动（ByteDance） | — | 待补 | 1 | 0 | 1 | — | [查看档案](companies/%E5%AD%97%E8%8A%82%E8%B7%B3%E5%8A%A8%EF%BC%88ByteDance%EF%BC%89.md) |
| 晶泰科技 (XtalPi) | [公司官网](https://www.xtalpi.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 晶泰控股（2228.HK），由MIT博士后团队创立的量子物理+AI+机器人自动化湿实验平台公司；2025全年营收8.026亿元人民币（+20… | [查看档案](companies/%E6%99%B6%E6%B3%B0%E7%A7%91%E6%8A%80%20%28XtalPi%29.md) |
| 肽为生物 (Peptway) | [公司官网](https://www.peptway.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 杭州肽为生物科技有限公司（Hangzhou Peptway Biotechnology Co., Ltd.），2024年11月25日成立于杭… | [查看档案](companies/%E8%82%BD%E4%B8%BA%E7%94%9F%E7%89%A9%20%28Peptway%29.md) |
| 腾讯 | [web](https://www.tencent.com/) | [De novo design of high-potency dual-target th…](https://doi.org/10.1038/s41586-026-11338-1) | 1 | 1 | 2 | 腾讯公司官方网站入口 | [查看档案](companies/%E8%85%BE%E8%AE%AF.md) |
| 英硅智能 (Insilico Medicine) | [公司官网](https://insilico.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 英硅智能（3696.HK），构建Pharma.AI（PandaOmics + Chemistry42）平台，特发性肺纤维化候选药Rentos… | [查看档案](companies/%E8%8B%B1%E7%A1%85%E6%99%BA%E8%83%BD%20%28Insilico%20Medicine%29.md) |

<a id="funds"></a>
## 💰 基金与投资机构 (Funds)

风险投资机构、产业基金与二级市场投资载体档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z | [web](https://a16z.com/)、[Podcast](https://feeds.simplecast.com/JGE3yC0V) | [Why OpenAI Acquired a Biotech Startup](https://www.youtube.com/watch?v=RwYz8XhZiu0) +4 | 4 | 5 | 10 | 发行机构官网 | [查看档案](funds/a16z.md) |
| Sequoia Capital | [web](https://sequoiacap.com/) | [Partnering with Tacit Labs: Advancing the Sci…](https://sequoiacap.com/article/partnering-with-tacit-labs-advancing-the-scientific-frontier) | 1 | 1 | 4 | — | [查看档案](funds/Sequoia%20Capital.md) |
| 上海天使会 | [机构官网](https://www.angelcoinvest.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 长三角早期科技成果转化与联合天使投资平台，参与肽为生物2026年11月数千万元天使轮联合投资。 | [查看档案](funds/%E4%B8%8A%E6%B5%B7%E5%A4%A9%E4%BD%BF%E4%BC%9A.md) |
| 道生资本 (Daocin Capital) | [机构官网](http://www.daocin.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 由唯品会联合创始人吴彬于2015年创立的早期风险投资机构（杭州道生灵境等主体），独家投资肽为生物数百万元种子轮。 | [查看档案](funds/%E9%81%93%E7%94%9F%E8%B5%84%E6%9C%AC%20%28Daocin%20Capital%29.md) |
| 风物资本 (FineWill Capital) | [机构官网](http://finewillcap.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 聚焦合成生物学、生物制造、医疗健康与硬科技早中期投资的风险投资机构，2026年11月领投肽为生物数千万元天使轮融资，合伙人李巍出任肽为生物董… | [查看档案](funds/%E9%A3%8E%E7%89%A9%E8%B5%84%E6%9C%AC%20%28FineWill%20Capital%29.md) |

<a id="labs"></a>
## 🏛️ 实验室、高校与机构平台 (Labs & Institutions)

高校实验室、企业研究院、开源合作组织、政府与行业研究机构档案。

| 主体名称 | 平台与入口 | 关注来源 | 收录文章 | 一手材料 | 问题/缺口 | 定位与说明 | 档案入口 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| a16z YouTube | [YouTube](https://www.youtube.com/@a16z) | [Why AI Labs Could Become Drug Companies (The …](https://www.youtube.com/watch?v=MlasZDbo5YQ) | 1 | 1 | 4 | — | [查看档案](labs/a16z%20YouTube.md) |
| Fortune | [web](https://fortune.com/) | [Exclusive: Tacit Labs lands \$48 million Serie…](https://fortune.com/2026/12/10/exclusive-tacit-labs-lands-48-million-series-a-led-by-a16z-and-sequoia/) | 1 | 1 | 4 | — | [查看档案](labs/Fortune.md) |
| MIT Buchwald Lab | [实验室官网](https://chemistry-buchwald.mit.edu/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 麻省理工学院化学系Stephen L. Buchwald教授实验室，国际有机合成与过渡金属催化交叉偶联领域核心团队，与Pentelute实验… | [查看档案](labs/MIT%20Buchwald%20Lab.md) |
| MIT Pentelute Lab | [实验室官网](https://pentelutelabmit.com/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 麻省理工学院化学系Bradley L. Pentelute教授实验室，开创自动快流多肽/蛋白合成（AFPS）与反义PMO寡核苷酸高温流化学合… | [查看档案](labs/MIT%20Pentelute%20Lab.md) |
| Science | [Academic Journal](https://www.science.org/) | [A neural code for generative speech productio…](https://pubmed.ncbi.nlm.nih.gov/43056455/) | 1 | 1 | 3 | AAAS Science 主站 | [查看档案](labs/Science.md) |
| Tencent AI for Life Sciences Lab | [GitHub](https://github.com/TencentAI4S) | [De novo design of high-potency dual-target th…](https://doi.org/10.1038/s41586-026-11338-1) +2 | 1 | 3 | 2 | TencentAI4S GitHub 组织主页 | [查看档案](labs/Tencent%20AI%20for%20Life%20Sciences%20Lab.md) |
| The New England Journal of Medicine | [Academic Journal](https://www.nejm.org/) | [Neuroprosthesis for Decoding Speech in a Para…](https://pmc.ncbi.nlm.nih.gov/articles/PMC8972947/) | 1 | 1 | 3 | NEJM 主站 | [查看档案](labs/The%20New%20England%20Journal%20of%20Medicine.md) |
| UCSF | [University Website](https://www.ucsf.edu/) | [A high-performance neuroprosthesis for speech…](https://www.nature.com/articles/s41586-023-06443-4) +4 | 1 | 5 | 3 | UCSF 主站 | [查看档案](labs/UCSF.md) |
| UW Institute for Protein Design (IPD) | [研究所官网](https://www.ipd.uw.edu/) | [David Baker 2026 Royal Society Croonian Lectu…](https://rfd4-proteina.org/) | 1 | 1 | 1 | 华盛顿大学蛋白质设计研究所（UW IPD），由David Baker于2012年创立，全球从头蛋白质与人工酶计算设计核心学术大本营，累计孵化… | [查看档案](labs/UW%20Institute%20for%20Protein%20Design%20%28IPD%29.md) |
| 浙江大学 / 浙大杭州国际科创中心 | [高校官网](https://www.zju.edu.cn/) | [Peptway (杭州肽为生物) & Prof. Chengxi Li Primary V…](https://doi.org/10.1021/jacs.5c16902) | 1 | 1 | 2 | 浙江大学化学工程与生物工程学院及浙江大学杭州国际科创中心生物与分子智造研究院，为肽为生物底层DAN连接子专利（CN202410573195.… | [查看档案](labs/%E6%B5%99%E6%B1%9F%E5%A4%A7%E5%AD%A6%20_%20%E6%B5%99%E5%A4%A7%E6%9D%AD%E5%B7%9E%E5%9B%BD%E9%99%85%E7%A7%91%E5%88%9B%E4%B8%AD%E5%BF%83.md) |


待补账号入口：SEC EDGAR (Natera)。

arXiv作者索引仅用于按署名检索论文，不能证明同名作者的账号身份。
