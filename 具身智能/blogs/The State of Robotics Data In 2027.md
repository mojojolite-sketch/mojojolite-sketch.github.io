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

- 观点：==2027 具身数据切向传感密度与 B2B 现场稀缺性定价，单目跌至 \$5/h、双目售罄、触觉 \$100–\$120/h==，独立第三方终局仅存传感硬件、现场准入与中立评测。
- 定义：对 2026–2027 年全球具身训练数据供需分层、模态定价梯度与规格淘汰机制的一线复盘。
- 背景与归属：前 Eidon AI 联创 Sam Padilla 访谈 180 场并核查 47 家供应商，后联创 ByCrux，存看空软件层偏置。

## 命题界定、主旨定义与操作框架

关停 Eidon AI 后，Sam Padilla 在 46 天内完成 180 场访谈并借新创办的具身数据撮合平台 ByCrux（连接实验室与数据供应商的经纪网络）审查 47 家供应商规格，在 Austin 的 CoRL 机器人大会期间发文回答：百万小时人类视频后，实验室仍在买什么数据。他提出五因子定价框架，并在文末给出 TL;DR 简明结论，解释 \$5–\$120/h 的巨大跨度：

- 模态定区间，四因子调价：传感模态（Modality）定价格带；地理上美国本土（American，北美目标部署场景）居顶，India、China 与东南亚（Southeast Asia）过剩垫底；商业环境（Environment / Environments，如暖通电工实景）高于住宅；独占（Exclusivity，买断并阻隔竞品）推高溢价；标注（Annotations / Annotation）拉价弱于预期。

## 三代模态账本、行业成熟与大厂替代边界

市场步入成熟期（Market Maturing，头部涌入、门槛抬升）：Defined.ai 于 CES 切入物理数据，DoorDash 借外卖员录家务，Micro1 机器人数据年化超 \$100M，XDOF 融 \$70M、Mecka AI 获 \$60M B 轮，Polyshares 联手商业现场数据商 Amelia Robotics（借 CAD 经纪网切入美国工位）扩产。三代模态投入产出分化：

- 单目已死与双目售罄：纯单目已死（Mono is Dead，\$5/h，赚 \$1M 需 20 万小时），靠应用商店（App Store）众包窗口关闭；双目（Stereo）成新基线，纯物料成本（BOM-only，硬件底价）约 \$200、商用超 \$1,000，百人前置 \$50k，47 家中仅 25% 具备能力、仅 2 家有约 1,750 小时现货。
- 触觉前沿与中层甜点：触觉（筹备触觉手套 Eidon Gloves 时询价）达 \$100–\$120/h（1 万小时达 \$1M），但单副 \$4,500–\$8,000（百人 \$450k–\$800k，需卖 45–80 小时回本）且跨传感迁移未解（T-Rex 论文 Dexterous Manipulation 仅 50h 微调）；双目/腕部/UMI 倒推 \$20–\$60/h，达 \$1M 工时比单目少 4–12 倍。
  - 视觉先验饱和叠加硬件门槛 → 实验室收紧单目并自建常规管线（Generalist AI 100 PB UMI） → ==独立第三方仅剩传感硬件、B2B 现场准入与中立真机评测==（边界：巨头若开放低价套件将收窄硬件壁垒）。

| 产业链环节 | 大厂自建替代性 | 真实瓶颈与生态位边界 |
| --- | --- | --- |
| 常规单目与同构单臂 UMI | 极易被替代 | 头部实验室自建管线加真机车队回流，消灭抽成 |
| 通用软件质检与标注工具 | 标配，难独撑估值 | 多模态 Agent 与大厂外包迅速平权化 |
| 专用多模态传感与 B2B 现场 | 极难短期自建 | 涉及柔性电子良率、10x 硬件投入与美国工位地推 |
| 中立跨模型真机评测 | 不可替代 | 买方与监管需要裁判与运动员分离的第三方公信力 |

## 交叉核查与口径边界

- 本工作台核查：Padilla 将 QC/Ops 贬为无护城河标配有失偏颇——按串联良率公式，四关单环跌至 70% 将致总良率坍塌至 24%、成本暴涨 4 倍，内部高良率仍是底线；\$5–\$120/h 源自不透明询价样本。
- 本工作台推断：无传感硬件与 B2B 现场网络的中小作坊将持续出清，竞争已升级为重资产硬件周转与良率工程之战。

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
