---
title: "TerraFirma 29 亿美元估值拆解：混合自主施工与垂直土方总包模式"
type: blog_digest
sector: "具身智能"
source: "TerraFirma 官网 & Felicis 领投公告"
published_at: "2026-12-03"
raw_sha256: "3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c"
material_version: "digest-material-3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c@1"
origin_url: "https://www.felicis.com/blog/breaking-ground-terrafirma-series-b-investment"
trigger_source: "机械智心"
trigger_url: "https://mp.weixin.qq.com/s/kRyvheNcETZZY3i15Ux9Rg"
trigger_title: "Terrafirma再获2.9亿美元B轮融资！"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "TerraFirma 垂直土方总包体系 (Mission Control)", "entity": "TerraFirma", "mechanism": "在常规挖掘机、推土机与轮式装载机上加装传感器、LiDAR、GPS 与计算单元后接入奥斯汀 Mission Control 中心，采取自持重资产机队直接承包土方工程的垂直交付模式（未向传统施工方销售套件）。", "metric_or_tradeoff": "单名操作员远程监管 3 至 4 台设备并解锁三班倒 24 小时作业，截至 2026-11 机队达 80 台、团队 166 人，预计 2026 年营收超 9000 万美元；代价是扩产高度依赖资产负债表资本开支，需自行兜底设备折旧、现场维保与项目空档期稼动率风险。", "source_url": "https://www.felicis.com/blog/breaking-ground-terrafirma-series-b-investment"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "TerraFirma 混合自主人机接力与 LiDAR 安全环", "entity": "TerraFirma", "mechanism": "平地、挖沟、压实等高重复动作由端侧自主策略与调度软件执行，配合 LiDAR 实时核查场地高程及多层安全冗余系统探测现场人员与障碍；一旦遭遇非结构化异常工况，系统即时将控制权移交 Mission Control 远程驾驶员接管处置后切回自动。", "metric_or_tradeoff": "主动放弃 100% 全无人长尾攻坚（规避最后数个百分点可靠性所需的指数级研发成本），先以一控四压缩四分之三驾驶室人力；实证边界在于远程人工介入延迟、跨区网络波动及多机并发下的现场安全事故率尚未公开定量指标。", "source_url": "https://siliconangle.com/2026/12/01/terrafirma-raises-290m-at-a-2-9b-valuation-to-expand-its-robotic-construction-fleet/"}]
---

<a id="digest-3c5a2846df0df717"></a>
# TerraFirma 29 亿美元估值拆解：混合自主施工与垂直土方总包模式

2026-12-03 · TerraFirma 官网 & Felicis 领投公告 · 有来源缺口

[本地原件归档](../../../raw/3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c) · 固定材料版本 `digest-material-3c5a2846df0df7176d33e578229422620a4780868cd3d08c3d5a095ace18d85c@1` · [一手原站](https://www.felicis.com/blog/breaking-ground-terrafirma-series-b-investment) · [触发线索（机械智心）](https://mp.weixin.qq.com/s/kRyvheNcETZZY3i15Ux9Rg)

## 观点
- 观点：==奥斯汀施工机器人公司 TerraFirma 借「混合自主（远程一控三至四机 + 三班倒稼动率跃升）+ 垂直土方总包（自持设备直接卖工程结==果）」，在 2 年内进入 >\$90M 年化创收周期并获 \$2.9B 估值，但 32 倍市销率仍面临重资产折旧与毛利率检验。
- 定义：在常规挖掘机、推土机与轮式装载机上加装 LiDAR、摄像头、GPS 与计算单元，由德州 Mission Control 实施人机在环混合自主调度，直接承接土方总包。
- 背景与归属：综合 TerraFirma 官网、Felicis 合伙人 2026-12-01 备忘录、A3 总监 Aaron Prather 拆解及 SiliconANGLE 报道。前 SpaceX 工程师 2024 年创办，累计融资 \$405M；因多方持正面立场，引入 A3 独立校对。

<!-- primary-visual-gallery:begin -->
![原站图表 · Two charts. Left (illustrative): cost versus autonomy rises sharply as autonomy approach…](assets/auto_web_3c5a2846_fig1.webp)
<!-- primary-visual-gallery:end -->

## 提问前提与讨论语境
美国建筑业规模达 \$2T，其中土方工程约 \$200B、政府基建约 \$550B/年。Austan Goolsbee 与 Chad Syverson 的研究显示，2020 年美国建筑业人均增加值较 1970 年降约 40%。在低生产率、偏远招工难与传统承包商薄利的背景下，市场讨论聚焦于两个问题：一是重型施工机器人向传统承包商推销套件为何频频受阻；二是由前 SpaceX 工程师 Noah Schochet（CEO，曾参与 Starship/Starlink/Starshield）与 Noah McGuinness（CTO）于 2024 年创办的 TerraFirma，凭什么在两年内连获 Kleiner Perkins 领投 \$115M A 轮（2026-07）与 Felicis 领投 \$290M B 轮（2026-12-01，参投含 Bain Capital Ventures 等，累计 \$405M、投后 \$2.9B），并预期 2026 年真实施工营收超 \$90M。

拆解这笔高估值争议，需先区分信源立场：TerraFirma 官网、领投方 Felicis 合伙人 Graham Littlehale 与 Sundeep Peechu 的投资备忘录，以及客户 Rogers-O'Brien Construction CIO Todd Wynne 的评价均偏正面；北美自动化协会 A3 总监 Aaron Prather 的独立行业拆解则回到工地排班与资产经济学，提供关键平衡视角。

## 推导链条与论据
TerraFirma 的商业叙事建立在「技术降维 + 模式重构 + 排班算术」三段推导之上：

1. 三层软件与执行栈支撑半自主作业。施工前规划 Mission Planner 基于二维图纸自动生成三维切填方仿真、报价与排班；德州远程中枢 Mission Control 统筹跨工地多机协同；现场层 Accelerated Operations 在常规挖掘机、推土机与轮式装载机上加装 LiDAR、摄像头、GPS 与计算单元，完成场地平整、挖沟与压实作业，配多层安全冗余与 LiDAR 实时高程核查。
2. 放弃 100% 全无人长尾的经济学。Felicis 指出，追求完全无人自主的长尾成本呈指数攀升。TerraFirma 采用人机在环混合自主（Mixed Autonomy）：算法承担高重复土方动作，罕见异常交由远程操作员即时接管，实现 1 名远程飞行员监管 3 至 4 台设备，砍掉约 3/4 单机驾驶室人力；后续计划扩展至自卸卡车、铲运机及地下管网、混凝土与钢结构。
3. 仿照国防总包切入垂直交付，并用三班倒拉升稼动率。为绕开薄利承包商采购阻力，TerraFirma 自持 80 台改装机队与 166 人团队（6 月为 53 人），直接卖工程结果，已在全球三大洲落地 16 至 18+ 个项目（含北奥斯汀 Andrews 小学、COTA F1 赛道场地、服务约 1 万户的 Kohlenberg 变电站地基与保障房水库）。A3 拆解指出，「工期缩至传统 1/3」核心来自德州中心支持早中晚三班倒：24 小时连轴转 10 天完成 240 设备工时，对比传统单班 8 小时需 30 天。

## 分歧与隐含假设
围绕 \$2.9B 估值，分歧集中在「效率来源」与「重轻资产路线」。正面立场将超 \$90M 预期营收与工期压缩视作商业化拐点；审慎立场则提示，三倍加速源于三班倒拉长日工时，单机小时效率本身未翻三倍，且受暴雨与前置工序制约。与同城竞品 Bedrock Robotics 对照可见路线差异：

| 维度 | TerraFirma | Bedrock Robotics | 传统土方承包商 |
| --- | --- | --- | --- |
| 商业角色 | 垂直土方总包，直接向业主卖工程结果 | 轻资产技术输出，向承包商销售改装套件 | 按工程量/工期报价的传统施工方 |
| 人机配比与自主 | 混合自主：Mission Control 1 人控 3–4 机 | 改装挖掘机自主作业（2026-08 首批无驾驶室人员部署） | 1 名司机驻守单机驾驶室 |
| 班次与稼动率 | 远程三班倒，合适工况工期最多压至 1/3 | 依赖客户既有现场排班 | 受限于单班 8 小时与偏远招工难 |
| 资产与估值 | 自持 80 台机队，2026-12 B 轮 \$290M（估值 \$2.9B，2026E >\$90M） | 轻资产授权，2026-10 C 轮 \$600M（前 Waymo 团队，估值 \$4.1B） | 重资产低倍数，受人力与工期拖累 |

这一高估值隐含着关键假设：垂直总包扩容后须跑出高于传统承包商的资本回报率与利润弹性；机队突破百台后的折旧、运维与并发安全成本仍缺财报级验证。

## 交叉核查与口径边界
- 本工作台核查：A3 拆解表明「3 倍加速」来自三班倒延长日工时，单机时效未翻三倍，且受暴雨与前置工序制约；\$2.9B 估值对应 2026E 营收达 32x P/S，但未披露经审计 GAAP 报表、项目毛利率、BOM 成本及 SEC Form D，部分 4–8 小时改装与电竞招工细节亦缺一手核验。
- 本工作台推断：对比轻资产竞品 Bedrock Robotics，重资产总包高估值能否兑现，取决于百台机队扩容后的单机资本回报率、自由现金流与并发安全记录。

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
