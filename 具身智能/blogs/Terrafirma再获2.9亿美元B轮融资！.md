---
title: "Terrafirma再获2.9亿美元B轮融资！"
type: blog_digest
sector: "具身智能"
source: "TerraFirma 官网 & Felicis 领投公告"
published_at: "2026-12-03"
raw_sha256: "3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c"
material_version: "digest-material-3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c@1"
origin_url: "https://www.felicis.com/blog/breaking-ground-terrafirma-series-b-investment"
trigger_source: "机械智心"
trigger_url: "https://mp.weixin.qq.com/s/kRyvheNcETZZY3i15Ux9Rg"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "TerraFirma 垂直土方总包体系 (Mission Control)", "entity": "TerraFirma", "mechanism": "在常规挖掘机、推土机与轮式装载机上加装传感器、LiDAR、GPS 与计算单元后接入奥斯汀 Mission Control 中心，采取自持重资产机队直接承包土方工程的垂直交付模式（未向传统施工方销售套件）。", "metric_or_tradeoff": "单名操作员远程监管 3 至 4 台设备并解锁三班倒 24 小时作业，截至 2026-11 机队达 80 台、团队 166 人，预计 2026 年营收超 9000 万美元；代价是扩产高度依赖资产负债表资本开支，需自行兜底设备折旧、现场维保与项目空档期稼动率风险。", "source_url": "https://www.felicis.com/blog/breaking-ground-terrafirma-series-b-investment"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "TerraFirma 混合自主人机接力与 LiDAR 安全环", "entity": "TerraFirma", "mechanism": "平地、挖沟、压实等高重复动作由端侧自主策略与调度软件执行，配合 LiDAR 实时核查场地高程及多层安全冗余系统探测现场人员与障碍；一旦遭遇非结构化异常工况，系统即时将控制权移交 Mission Control 远程驾驶员接管处置后切回自动。", "metric_or_tradeoff": "主动放弃 100% 全无人长尾攻坚（规避最后数个百分点可靠性所需的指数级研发成本），先以一控四压缩四分之三驾驶室人力；实证边界在于远程人工介入延迟、跨区网络波动及多机并发下的现场安全事故率尚未公开定量指标。", "source_url": "https://siliconangle.com/2026/12/01/terrafirma-raises-290m-at-a-2-9b-valuation-to-expand-its-robotic-construction-fleet/"}]
---

<a id="digest-3c5a2846df0df717"></a>
# Terrafirma再获2.9亿美元B轮融资！

2026-12-03 · TerraFirma 官网 & Felicis 领投公告 · 有来源缺口

[本地原件归档](../../../raw/3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c) · 固定材料版本 `digest-material-3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c@1` · [一手原站](https://www.felicis.com/blog/breaking-ground-terrafirma-series-b-investment) · [触发线索（机械智心）](https://mp.weixin.qq.com/s/kRyvheNcETZZY3i15Ux9Rg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界
- ==TerraFirma 是什么（核心定义）==：一家总部位于美国德州奥斯汀（Buda 基地）的自主施工与土方工程公司，通过在常规挖掘机、推土机与轮式装载机上加装激光雷达（LiDAR）、摄像头、GPS 与计算单元，并由集中式远程调度中心 Mission Control 执行「混合自主（Mixed Autonomy）+ 一控多机」调度，以垂直总承包商身份直接交付场地平整、挖沟与压实等土方工程结果，解决重型建筑业长期面临的熟练机手短缺与设备昼夜稼动率低下问题。
- 背景与归属：本文综合四份一手公开材料交叉核对——TerraFirma 官网主站（[terrafirma.inc](https://terrafirma.inc/)）、2026 年 12 月 1 日领投机构 Felicis 合伙人 Graham Littlehale 与 Sundeep Peechu 发布的官方投资备忘录（[Breaking Ground](https://www.felicis.com/blog/breaking-ground-terrafirma-series-b-investment)）、北美自动化行业协会 A3 Market Intelligence 总监 Aaron Prather 的行业拆解（[A3 Industry Insights](https://www.automate.org/robotics/industry-insights/the-2-9-billion-construction-robotics-company-that-doesnt-sell-robots/boa)）以及 SiliconANGLE 现场融资报道（[SiliconANGLE](https://siliconangle.com/2026/12/01/terrafirma-raises-290m-at-a-2-9b-valuation-to-expand-its-robotic-construction-fleet/)）。公司由前 SpaceX 工程师 Noah Schochet（CEO，曾参与 Starship、Starlink 与 Starshield）与 Noah McGuinness（CTO）于 2024 年创办；2026 年 7 月完成 \$115M 融资（含 Kleiner Perkins 领投的 \$100M A 轮），2026 年 12 月 1 日宣布完成由 Felicis 领投的 \$290M B 轮融资，投后估值达 \$2.9B（累计融资约 \$405M），参投方涵盖 Kleiner Perkins、Bain Capital Ventures、Lithos Capital、Trust Ventures、Banner Ventures、Glade Brook Capital Partners、137 Ventures、Saga Ventures、Definition Capital、Ravelin Capital、Riot Ventures 与 Katie Haun。
- 核心实证与边界：
  - 量化实证：截至 2026 年 11 月，TerraFirma 团队由 6 月的 53 人扩至 166 人，改装机器人机队自 7 月以来翻倍至 80 台（涵盖挖掘机、推土机与轮式装载机），已在全球三大洲落地 16 至 18+ 个实际工程项目（涵盖北奥斯汀 Andrews 小学、Circuit of The Americas F1 赛道场地、可服务约 1 万户居民的 Kohlenberg 变电站地基、American Housing Corp 保障房及水库等），预计 2026 年来自真实施工项目的营收超过 \$90M。单名远程飞行员（robot pilot）可在德州 Mission Control 中心同时监管 3 至 4 台设备并推行三班倒作业，使合适项目的土方工期最多缩短至传统承包商的三分之一。
  - 实证与披露边界：公司尚未公开经审计的 GAAP 财务报表、项目级毛利率、设备采购与改装 BOM 成本及资产负债表债务结构（预期营收超 \$90M 与盈利声明均来自 CEO 公开表态）；SEC EDGAR 尚未检索到公开 Form D 文件，BusinessWire 原通稿抓取超时且 Forbes 报道原文受访问限制，部分关于单机改装 4 至 8 小时、极端障碍远程接管与电竞背景操机手招募的细节缺乏一手原始文本逐字核验。
> 口径与利益披露：核心业务叙事与技术架构来自 TerraFirma 官网、领投方 Felicis 合伙人背书文章及客户 Rogers-O'Brien Construction CIO Todd Wynne 证言，各方均对「混合自主 + 垂直总包」路径持正面立场；本文同时引入第三方行业协会 A3 对工时算术归因与 32 倍市销率估值的独立审视进行平衡校对。

<!-- primary-visual-gallery:begin -->
![原站图表 · Two charts. Left (illustrative): cost versus autonomy rises sharply as autonomy approach…](assets/auto_web_3c5a2846_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 「混合自主 + 远程一控四机」技术栈与成本拐点
- 三层软件与执行栈：TerraFirma 官网披露其人机在环自主（Human-in-the-loop autonomy）架构由三部分构成——① 施工前规划套件 Mission Planner，负责基于二维图纸自动生成三维地形切填方（Cut/Fill）仿真、项目报价、施工排班与物流编排；② 远程指挥中枢 Mission Control，部署于德州总部，用于跨工地统筹设备作业时序与多机协同；③ 现场执行层 Accelerated Operations，将常规重型工程机械加装摄像头、LiDAR、GPS 与计算单元实现半自主作业，并配备多层自动安全冗余系统探测人员与避障，同时借助 LiDAR 实时核查场地高程（grade check）。
- 放弃 100% 全无人长尾的经济学逻辑：Felicis 在投资备忘录中指出，重型施工现场若追求 100% 全无人自主，最后数个百分点长尾场景的研发与可靠性成本呈指数级攀升。TerraFirma 选择「混合自主（Mixed Autonomy）」——平地、挖沟、装车与压实等高重复动作由算法自动完成，一旦出现软件无法独立解决的罕见突发情况，直接由总部操作员即时接管手柄处置后切回自主模式。从单车单人提升至 1 名操作员监管 3 至 4 台设备（即砍掉约四分之三单机驾驶室人力），其边际降本幅度远超从 1 控 4 继续爬坡至 1 控 7 或追求完全无人的收益；后续车队扩张计划还将纳入自卸卡车（haul trucks）与铲运机（scrapers），并逐步延伸至地下管网、混凝土基础与钢结构工程。

#### 2. 垂直土方总包模式（Construction Prime）与三班倒稼动率机制
- 行业背景与痛点切口：Felicis 引用行业测算称，美国建筑业体量达 \$2T，其中仅挖掘与场地准备（excavation / site work）即构成约 \$200B 市场（占典型项目总成本约 10%），政府年均基建投资约 \$550B；然而经济学家 Austan Goolsbee 与 Chad Syverson 的研究显示，2020 年美国建筑工人人均增加值较 1970 年下降约 40%，同期全经济体整体劳动生产率约翻倍。两位创始人在 SpaceX 期间发现，地面设施建设速度频繁成为火箭与星舰基础设施的卡点，且传统土建承包商利润微薄、工期紧张，对直接采购高价新机器人硬件顾虑极深。
- 「卖结果」的国防总包类比：引用 CEO Noah Schochet 与客户方 Rogers-O'Brien Construction CIO Todd Wynne 的原话——「客户不想买机器人，他们为工程结果买单（We don't buy robots, we pay for outcomes）」。TerraFirma 仿照过去三年国防科技领域突破慢决策体系的路径，直接持有工程总包合同并自持 80 台机械与施工班组：一线工程遇到现场问题当天即可反馈给随行 SpaceX/Tesla 背景工程师迭代修复，且每次算法或调度效率提升的经济学红利全部留存在公司自身损益表中。
- 三班倒排班与产能爬坡：由于操作员不再受限于偏远工地驾驶室，德州 Mission Control 更易组织早中晚三班倒连续作业（night shifts）。A3 总监 Aaron Prather 给出清晰的工时对照算术：传统单班每天 8 小时作业需 30 天才能累计 240 设备工时；在场地与许可条件允许下，远程三班倒 24 小时连轴转理论上只需 10 天即可完成同等 240 设备工时，这构成了「工期缩短至传统三分之一」的核心物理机制。

### 二、交叉核查与横向对比

![机制横向对比：TerraFirma vs Bedrock Robotics vs 传统土方承包商](assets/auto_3c5a2846_matrix.svg)

- ✅ 商业形态交叉核查（TerraFirma vs Bedrock Robotics）：对照本工作台《具身基模之上，还有应用层》已归档的同城竞品 Bedrock Robotics（2026 年 10 月以 \$4.1B 估值完成 \$600M C 轮融资，前 Waymo 团队在奥斯汀创立，经历一年驾驶室留人测试后于 2026 年 8 月启动首批无驾驶室人员部署），两家估值数十亿美元的重型施工机器人龙头选择了截然相反的变现层级——Bedrock 向既有建筑承包商销售自主改装套件（轻资产工具输出），TerraFirma 采取自持重资产机队直接竞标土方施工（重资产工程交付）。两条路径均印证重型土方赛道的刚性需求与远程/混合自主先行规律，轻资产技术输出与重资产总包的规模毛利率仍有待双方财报期裁决（`本工作台核查`）。
- ⚠️ 「3 倍加速」归因与 32 倍营收估值倍数核查：A3 行业分析（2026-12-01）对市场宣传口径提出明确边界修正——TerraFirma 最高 3 倍的项目交付提速主要源自三班倒提升设备日均工作时长（8 小时单班扩至 24 小时），并不代表单台挖掘机单位小时挖掘效率提升 3 倍，且实际工地仍受暴雨天气、设备维保、场地准入与前置工序限制；与此同时，\$2.9B 估值对应 2026 年 \$90M+ 预期营收约为 32 倍市销率（P/S），在建筑行业属极端软件级定价，公司扩容必须持续购置实体机械并承担设备空档期折旧与安全合规兜底责任，在经审计项目毛利率披露前仍存在重资产回报周期验证风险（`本工作台核查`）。
- ⚠️ 交付项目口径与社交细节核查边界：Felicis 博客记录已交付「18+ 个项目」，SiliconANGLE 与 A3 新闻稿表述为「16 个以上项目」，属不同统计截止时间下的跨三大洲工程计数差异；部分关于单机 4 至 8 小时快速改装、现场挖出旧浴缸由远程操作员接管以及从电竞选手中招募操机手等传播细节源自受访问限制媒体或社交帖文，本次未取得一手原始原文验证，已单列于来源缺口中持续追踪。

| 维度 | TerraFirma | Bedrock Robotics | 传统土方承包商 |
| --- | --- | --- | --- |
| 商业角色与收费对象 | 垂直土方总承包商，直接向业主/总包交付土方工程结果 | 自主技术供应商，向既有建筑承包商销售/部署改装套件 | 传统工程承包商，按工程量或工期向业主报价施工 |
| 自主与人机配比 | 混合自主：1 名 Mission Control 远程员监管 3 至 4 台半自主设备 | 改装挖掘机自主作业（2026-08 启动首批无驾驶室人员部署） | 1 名人类司机驻守单台机械驾驶室 |
| 班次与设备稼动率 | 远程中心支持早中晚三班倒，合适工况下工期最多压至传统 1/3 | 依赖客户施工方的现场排班与设备调度体系 | 通常受限于单班每天 8 小时与偏远工地招工难 |
| 资本开支与估值锚点 | 自持 80 台机队与 166 人团队，2026-12 B 轮 \$290M（估值 \$2.9B，2026E 营收 >\$90M） | 轻资产改装授权模式，2026-10 C 轮 \$600M（估值 \$4.1B） | 重资产低估值倍数，受人力成本与工期磨合拖累 |

### 核心观点
- ==观点==：TerraFirma 通过「混合自主（放弃 100% 全无人长尾攻坚，用远程一控四机配合三班倒换取稼动率跃升）+ 垂直工程总包（自持设备直接卖工程结果）」，在 2 年内将重型施工机器人拉入 >\$90M 年化创收周期，打破了机器人硬件向薄利传统承包商推销难的死结（综合 Felicis 投资逻辑与 A3 行业拆解）；`本工作台推断` 其 \$2.9B（约 32 倍 2026E 营收）高估值的真正兑现前提在于单台重型机械的资本回报率与跨周期稼动率能显著超越传统承包商均值，后续需重点跟踪其车队从 80 台向百台以上扩容后的自由现金流、项目级毛利率及远程多机并发安全事故记录。

---

## 原文摘录与一手信源存证

> TerraFirma 刚刚拿下了 由Felicis领投的 2.9 亿美元 B 轮融资，估值飙到 29 亿美元。
> — 原文摘录，文字段落 1；证据 `digest-material-3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c-excerpt-1@1`

> 这家由两名前 SpaceX 工程师在 2024 年创办的智能施工公司，今年靠 80 多台改装设备做土方，营收接近 9000 万美元，而且已经实现盈利。
> — 原文摘录，文字段落 2；证据 `digest-material-3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c-excerpt-2@1`

一手材料：

- Breaking Ground: Why Felicis led TerraFirma's \$290M Series B · Felicis · [原站](https://www.felicis.com/blog/breaking-ground-terrafirma-series-b-investment) · [主体档案：Felicis](../entities/funds/Felicis.md) · [本地原件](../../../raw/e74b1eb768847d6f34a6936a431fdcb39d627914cdaa9ae185506f93ef7f148f)
  材料版本 `digest-material-e74b1eb768847d6f34a6936a431fdcb39d627914cdaa9ae185506f93ef7f148f@3`；获取方式 `http_full_text`。
  > Construction's autonomous revolution starts with a company that's unafraid to own the job site and the outcome. Why we led TerraFirma's Series B. — 原文提取
  > Before a substation can deliver power or a school can open its doors, someone has to move the dirt. Crews clear land, level it, and compact the ground. Nothing else on the project can start until they finish. — 原文提取
- TerraFirma · Redefining construction from the ground up · TerraFirma · [原站](https://terrafirma.inc/) · [主体档案：TerraFirma](../entities/companies/TerraFirma.md) · [本地原件](../../../raw/f516bafd99083bb8ed70b0921e8c91a06258933f2dd4a1af86084546946ea620)
  材料版本 `digest-material-f516bafd99083bb8ed70b0921e8c91a06258933f2dd4a1af86084546946ea620@2`；获取方式 `http_full_text`。
  > TerraFirma is building the tools to unblock the bottlenecks in construction through software, operational improvements, and robotics. — 原文提取
  > Physical infrastructure is the backbone of society, but it is currently too slow, costly, and dangerous to build. We’re rethinking construction from first principles. — 原文提取
- The \$2.9 Billion Construction Robotics Company That Doesn't Sell Robots · Association for Advancing Automation (A3) · [原站](https://www.automate.org/robotics/industry-insights/the-2-9-billion-construction-robotics-company-that-doesnt-sell-robots/boa) · [主体档案：Association for Advancing Automation (A3)](../entities/labs/Association%20for%20Advancing%20Automation%20%28A3%29.md) · [本地原件](../../../raw/f3ca78e45440f6a00ff7fb02b087ceaea047224f2b4a586ebcfd77224d8d1b61)
  材料版本 `digest-material-f3ca78e45440f6a00ff7fb02b087ceaea047224f2b4a586ebcfd77224d8d1b61@1`；获取方式 `http_full_text`。
  > An Austin, Texas, startup has raised \$290 million to expand its robotic construction operations, reaching a \$2.9 billion valuation just two years after its founding. — 原文提取
  > TerraFirma announced its Series B financing on December 1, led by Felicis, bringing total funding to approximately \$405 million. — 原文提取
- TerraFirma raises \$290M at a \$2.9B valuation to expand its robotic construction fleet · SiliconANGLE · [原站](https://siliconangle.com/2026/12/01/terrafirma-raises-290m-at-a-2-9b-valuation-to-expand-its-robotic-construction-fleet/) · [主体档案：SiliconANGLE](../entities/labs/SiliconANGLE.md) · [本地原件](../../../raw/8eaee7fc50c71b4d155fdeaba02c26341cd3155674474cd31ee9e8c3a2714e52)
  材料版本 `digest-material-8eaee7fc50c71b4d155fdeaba02c26341cd3155674474cd31ee9e8c3a2714e52@2`；获取方式 `http_full_text`。
  > Robotic construction startup TerraFirma Inc. today announced that it has raised \$290 million in new funding on a \$2.9 billion valuation, less than five months after its last raise. — 原文提取
  > The funding is intended to help the Austin-based company expand its robotic fleet, add new equipment types and take on larger public and private projects. — 原文提取

归属与范围：已穿透抓取 TerraFirma 官网（terrafirma.inc）、领投机构 Felicis 官方投资备忘录（2026-12-01）、北美自动化协会 A3 分析文章与 SiliconANGLE 融资报道四份一手公开材料；完成与同赛道已有标的 Bedrock Robotics 的交叉核查，并对工期三倍提速的排班归因、32x 估值倍数及未披露项目财务边界登记明确缺口。

来源缺口：

- `unavailable`：SEC Form D 备案（在 EDGAR 检索 TerraFirma 暂未取得公开文本）、BusinessWire 原始通稿（抓取超时）及 Forbes 报道全文（HTTP 403 拒绝访问）未直接取回全文，优先股条款与单轮出资拆分暂依 Felicis、A3 与 SiliconANGLE 交叉核对。
- `unavailable`：单机改装耗时（4 至 8 小时）、地下埋藏旧浴缸现场远程接管实例、电竞职业选手招聘细节及行业媒体在社交评论区提出的重资产稼动率追问等社交动态与受限媒体片段，因平台抓取限制未能直接验证原始帖文全文。
- `not_disclosed`：TerraFirma 未披露经审计的 2026 年 GAAP 营收明细、项目级毛利率、单台改装套件 BOM 成本、80 台设备采购资本开支与融资租赁比例，以及支撑「最多缩短至三分之一工期」的对照施工基线样本与停工损耗统计（\>\$90M 预期营收与盈利表述仅源于 CEO 公开表态）。

[返回赛道总览](../赛道总览.md#digest-3c5a2846df0df717) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
