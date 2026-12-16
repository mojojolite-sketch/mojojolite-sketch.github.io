---
title: "The State of Robotics Data In 2027"
type: blog_digest
sector: "具身智能"
source: "Sam Padilla (@theSamPadilla) · By Crux"
published_at: "2026-11-09"
raw_sha256: "c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3"
material_version: "digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3@1"
origin_url: "https://x.com/theSamPadilla/status/2119497107446878510"
trigger_source: "Sam Padilla · By Crux"
trigger_url: "https://x.com/theSamPadilla/status/2119497107446878510"
user_comments: "这是Eidon AI的CEO在破产之后进行大量访谈，汇总的新文章；结合他之前的破产总结文章https://x.com/eidon_ai/status/2102153839616926175，两者可以看出对于模型能力快速迭代，推进数据类型迭代更新，对中小数采公司的生存挤压，最终回到maxinsight提出的两个基座：1. 如何提高per hour marginal data information; 2. pipeline良率如何把控；同时可以结合我们已经收录的Generalist自采百万小时的那篇文章，是否我们可以稍微窥探到数采行业的真实瓶颈在哪、i.e.哪些环节才是不会被大厂自建替代的"
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.8711
doc_kind: "research"
research_lens: "sector_macro"
origin_domain: "x"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "2027 具身数据多模态分层采集体系", "entity": "By Crux / Maxinsights", "mechanism": "具身采集按传感器栈分化为单目第一视角、双目深度相机(视差测距)+UMI/腕部相机+全身动捕、及多维触觉手套三代模态，商业现场准入与独占性决定信息密度", "metric_or_tradeoff": "单目已降至5美元/h过剩；双目BOM 200至1,000+美元(百人5万美元)仅2家有约1,750h现货；触觉达100-120美元/h", "source_url": "https://x.com/theSamPadilla/status/2119497107446878510"}, {"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "T-Rex / Eidon Gloves 触觉传感与手部操作", "entity": "NVIDIA / UC Berkeley / Eidon AI", "mechanism": "触觉手套采集接触力信号Ct，T-Rex使用22-DoF触觉机械手与4倍于视觉帧率的触觉时钟，但信号绑定特定传感器物理结构且手套易磨损", "metric_or_tradeoff": "触觉手套单副4,500-8,000美元(百人CapEx 45万-80万美元)，需售45-80h回本硬件；跨传感器迁移未解", "source_url": "https://x.com/theSamPadilla/status/2119497107446878510"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "MaxLoop 质检管线与 Generalist 100PB 管线", "entity": "Maxinsights / Generalist AI", "mechanism": "MaxSLAM+MaxLoop以当日质检闭环将标定/同步/标注/质检四关串联良率拉至96%；Generalist以无源1-DoF UMI+SD卡快递+Airflow 4+AV1 10:1直读构建百PB自建管线", "metric_or_tradeoff": "单关良率若跌至70%则端到端良率坍塌至24%(成本涨4.16倍)；MaxLoop砍掉90%人工审校、降本80%", "source_url": "https://x.com/theSamPadilla/status/2119497107446878510"}]
---

<a id="digest-c1a1f9ee91308120"></a>
# The State of Robotics Data In 2027

2026-11-09 · Sam Padilla (@theSamPadilla) · By Crux · 有来源缺口

[本地原件归档](../../../raw/c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3) · 固定材料版本 `digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3@1` · [一手原站](https://x.com/theSamPadilla/status/2119497107446878510)

> [!IMPORTANT]
> 用户关注点（TG）：这是Eidon AI的CEO在破产之后进行大量访谈，汇总的新文章；结合他之前的破产总结文章https://x.com/eidon\_ai/status/2102153839616926175，两者可以看出对于模型能力快速迭代，推进数据类型迭代更新，对中小数采公司的生存挤压，最终回到maxinsight提出的两个基座：1. 如何提高per hour marginal data information; 2. pipeline良率如何把控；同时可以结合我们已经收录的Generalist自采百万小时的那篇文章，是否我们可以稍微窥探到数采行业的真实瓶颈在哪、i.e.哪些环节才是不会被大厂自建替代的

## 观点

- 观点：2027 年具身数据市场已从按小时计价切换为按传感密度、B2B 商业现场稀缺性与端到端良率定价，单目视频跌至 \$5/h 过剩、双目现货售罄、触觉报价 \$100–\$120/h 却受制于高昂硬件与跨传感迁移，独立第三方终局仅存专用传感硬件、商业现场准入与中立真机评测三处生态位。
- 定义：对 2026–2027 年全球具身智能训练数据供需分层、模态定价梯度及模型迭代淘汰旧规格机制的一线市场复盘。
- 背景与归属：作者 Sam Padilla（Eidon AI 联合创始人兼前 Head of Product，CEO 实为前 DeepMind 研究员 Peter Toth）关停 Eidon 后经 46 天 180 场访谈、审查 47 家供应商发布，随后联创具身数据撮合平台 By Crux（ByCrux）并共建 roboticsmap.org；其强调「硬件与关系双护城河」契合掮客定位，需剥离看空软件与质检层偏置。

## 模态定价断层、47 家供应商实盘与资本格局

1. 五因子定价与三代模态账本：单小时报价跨度 \$5–\$120/h，由模态（Modality）、美国本地地理来源、商业现场、独占性（Exclusivity）与标注（Annotations，拉价弱于预期）五因子决定。纯单目（Mono）已商品化死去（\$5/h，赚 \$1M 需交 20 万小时，App Store 众包窗口关闭，China/India 等地单目供给严重过剩）；双目（Stereo camera）成新基线（BOM-only 约 \$200、商用超 \$1,000，百人前置约 \$50k），47 家供应商中仅约 25% 具备双目能力且仅 2 家有共计约 1,750 小时现货；触觉（如筹备 Eidon Gloves 询价）报价 \$100–\$120/h（1 万小时即达 \$1M），但单副手套 \$4,500–\$8,000（百人 CapEx \$450k–\$800k，需卖 45–80 小时才回本硬件）且跨传感迁移未解（如 NVIDIA/Berkeley T-Rex 仅 50h 微调）；双目/腕部/UMI 中层甜点区（倒推 \$20–\$60/h）达成 \$1M 所需工时较单目少 4–12 倍。
2. 巨头跨界与头部集中：Defined.ai 于 CES 切入物理数据，DoorDash 用外卖员录家务，micro1 机器人数据年化超 \$100M 并建 Malibu 硬件安全评测室，Polyshares 联合 Amelia Robotics 借 CAD 经纪网切入美国商业工位（企业 \$10/h）；同期 XDOF 融资 \$70M、Mecka AI 获 Sequoia 领投 \$60M B 轮，拉高行业门槛。

## 规格淘汰机制与大厂自建替代边界

当百万小时人类视频把基础视觉先验喂饱，真机瓶颈转向三维深度、末端接触几何与接触力，买方沿 Maxinsights 双基座（单位小时边际信息增益 + 端到端串联良率）加速出清中小散户。对照 Generalist AI 自建 100 PB UMI 管道，价值链呈现清晰分化：

| 产业链环节 | 大厂自建替代性 | 真实瓶颈与生态位边界 |
| :--- | :--- | :--- |
| 常规单目与同构单臂 UMI 采集清洗 | 极易被替代 | 头部实验室可自建管线加真机车队回流，消灭中间抽成 |
| 通用软件质检与标注工具 | 标配，难独撑估值 | 多模态 Agent 与 LLM 外包巨头迅速平权化 |
| 专用多模态传感硬件（双目/触觉手套） | 难以单家自建 | 涉及光学/柔性电子良率与 10x 硬件 CapEx 门槛 |
| 非住宅商业/工业现场准入网络 | 极难短期自建 | 跨越美国 HVAC/车间保险合规与 B2B 线下分成地推 |
| 中立跨模型真机评测与安全基准 | 不可替代 | 买方与监管需要裁判运动员分离的第三方公信力 |

## 交叉核查与口径边界

- 本工作台核查：Padilla 将 QC/Ops/标注统称无护城河的标配存在误导——按 Maxinsights 串联良率公式，四关单环跌至 70% 将致总良率坍塌至 24%、采集成本暴涨 4 倍以上，工厂内部高良率（如 MaxSLAM 99.90% 帧完整率加 MaxLoop 96% 交付）仍是生存底线；且文中 \$5–\$120/h 源自不透明双边询价样本。
- 本工作台推断：无传感硬件壁垒与 B2B 现场网络的中小众包作坊将持续出清，数据工厂竞争已升级为重资产硬件周转与良率工程之战。

---

## 原文摘录与一手信源存证

> I had 180 meetings in the last 46 days. Since posting my @Eidon\_AI post-mortem, I have spoken with dozens of investors, researchers, and founders across robotics. And since posting @ByCrux's intro form, we vetted 47 data producers and collected their detailed data specs.
> — 原文摘录，文字段落 1；证据 `digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3-excerpt-1@3`

> The value of one hour of robotics data varies based on five primary factors: Modality, Geos, Environment, Exclusivity, and Annotations.
> — 原文摘录，文字段落 2；证据 `digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3-excerpt-2@3`

> This is a new baseline for what kind of data is useful in the industry. And one that significantly raises the barrier to entry. Stereo cameras go for \$200 BOM-only on the low end, up to over \$1,000 for high-quality off-the-shelf stereo cams.
> — 原文摘录，文字段落 3；证据 `digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3-excerpt-3@3`

> At \$4,500 to \$8,000 a pair, deploying 100 collectors costs you \$450k to \$800k, roughly ten times the stereo bill. At \$100 an hour, 45–80 hours of sales would cover the glove hardware alone.
> — 原文摘录，文字段落 4；证据 `digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3-excerpt-4@1`

> This trend keeps pointing back to a core realization of these 180 meetings: The two remaining moats of robotics data are hardware and relationships. Everything in between, like processing, QC, ops, annotation, data visualization, and even sim tooling, is valuable but table stakes.
> — 原文摘录，文字段落 5；证据 `digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3-excerpt-5@1`

> At \$5 an hour, \$1M of mono takes 200,000 hours. That’s a volume game on extremely thin and dwindling margins. At \$100 an hour, tactile takes only 10,000 hours, but the hardware isn’t solved, is expensive, and data usage is still an open research question.
> — 原文摘录，文字段落 6；证据 `digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3-excerpt-6@1`

一手材料：

- The State of Robotics Data In 2027 · Sam Padilla · By Crux · [原站](https://x.com/theSamPadilla/status/2119497107446878510) · [主体档案：By Crux](../entities/companies/By%20Crux.md) / [主体档案：Eidon AI](../entities/companies/Eidon%20AI.md) / [主体档案：Sam Padilla (@theSamPadilla)](../entities/people/Sam%20Padilla%20%28%40theSamPadilla%29.md) · [本地原件](../../../raw/c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3)
  材料版本 `digest-material-c1a1f9ee9130812018fc4f5a3137209517f3dfdc4e7d51d0a751300a7892adb3@2`；获取方式 `x_article_full_text`。
  > I had 180 meetings in the last 46 days. Since posting my @Eidon\_AI post-mortem, I have spoken with dozens of investors, researchers, and founders across robotics. And since posting @ByCrux's intro form, we vetted 47 data producers and collected their detailed data specs. — 原文提取
  > The value of one hour of robotics data varies based on five primary factors: Modality, Geos, Environment, Exclusivity, and Annotations. — 原文提取

归属与范围：完整归档 Sam Padilla (@theSamPadilla) 2026-11-09 X Article《The State of Robotics Data In 2027》全文，修正主体职务口径（CEO 为 Peter Toth，Sam Padilla 为前联合创始人兼产品负责人、现 By Crux 联合创始人），交叉核验内嵌引用推文（micro1 \$100M+ run rate / Malibu 真机评测实验室、NVIDIA × Berkeley T-Rex \`arXiv:2606.17055\`、Lightwheel 100K 小时开源 Ego、Polyshares × Amelia Robotics \$10/h+\$1/h 经纪模式），并系统回答模型迭代对中小数采商的挤压机制（映射至 Maxinsights 双基座）与结合 Generalist 百万小时自建 Infra 后大厂无法替代的三类行业真瓶颈。

来源缺口：

- `not_disclosed`：文中引用的 \$5/h（单目）、中层硬件组合及 \$100–\$120/h（触觉）单小时报价为作者基于 180 场访谈的主观区间估算，未附具体买卖双方合约样本或各区域分项毛利率审计明细。
- `unavailable`：文章内嵌链接 https://arxiv.org/html/2608.08285v1（用于佐证 \$200 BOM-only 双目相机成本）与 https://data.bycrux.com/ 及 https://roboticsmap.org/ 在采集期受 Cloudflare/403 拦截，未取回对应原始页面快照，后续按需补抓。

[返回赛道总览](../赛道总览.md#digest-c1a1f9ee91308120) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
