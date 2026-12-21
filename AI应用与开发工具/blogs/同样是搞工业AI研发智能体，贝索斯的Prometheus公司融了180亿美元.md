---
title: "同样是搞工业AI研发智能体，贝索斯的Prometheus公司融了180亿美元"
type: blog_digest
sector: "AI应用与开发工具"
source: "CNBC Squawk on the Street (Jeff Bezos / Vik Bajaj 专访) & TechCrunch"
published_at: "2026-08-04"
raw_sha256: "c316db982f676ea892eeae63147a15517859f7e01fc697d922632b9e939cac98"
material_version: "digest-material-c316db982f676ea892eeae63147a15517859f7e01fc697d922632b9e939cac98@1"
origin_url: "https://pressroom.versantmedia.com/cnbc/press-releases/cnbc-exclusive-transcript-prometheus-co-founders-and-co-ceos-jeff-bezos-and-vik"
trigger_source: "AIE 加速工业进化"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.9016
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "press"
---

<a id="digest-c316db982f676ea8"></a>
# 同样是搞工业AI研发智能体，贝索斯的Prometheus公司融了180亿美元

2026-08-04 · CNBC Squawk on the Street (Jeff Bezos / Vik Bajaj 专访) & TechCrunch · 有来源缺口

[本地原件归档](../../../raw/c316db982f676ea892eeae63147a15517859f7e01fc697d922632b9e939cac98) · 固定材料版本 `digest-material-c316db982f676ea892eeae63147a15517859f7e01fc697d922632b9e939cac98@1` · [一手原站](https://pressroom.versantmedia.com/cnbc/press-releases/cnbc-exclusive-transcript-prometheus-co-founders-and-co-ceos-jeff-bezos-and-vik)

## 观点

- 观点：==贝索斯联创的 Project Prometheus 凭 \$182 亿融资与约 \$410 亿估值押注通用工程智能体（AGE）==，试图以专有物理实验数据与大规模算力重构 \$70 万亿实体经济研发周期；其资本壁垒居同业之首，但目前零公开付费客户、零营收与零第三方评测，重资产实验飞轮能否跑通仍高度未验证。
- 定义：Project Prometheus 由 Jeff Bezos 与 Vik Bajaj 共同领导，聚焦航空航天、半导体与精密制造的物理 AI 研发智能体。
- 背景与归属：CNBC「Squawk on the Street」2026-06-11 独家专访（David Faber 主持，非官方转录本），辅以 TechCrunch、SiliconANGLE 及 Proactive/WSJ 报道。

## 命题界定、主旨定义与操作框架

2026 年 6 月 11 日美东时间（EST），CNBC 节目「Squawk on the Street」（文中简称 Street）主持人戴维·费伯（David Faber，对话标记 FABER）专访 Project Prometheus 两位联席创始人兼联席 CEO——杰夫·贝索斯（Jeff Bezos，标记 JEFF）与前 Google X/Verily 联合创始人维克·巴贾吉（Vik Bajaj，标记 VIK/BAJAJ）。公司自 2024 年底秘密筹建，2025 年 11 月以 \$62 亿首轮融资走出隐身（贝索斯领投），2026 年 6 月再完成 \$120 亿 B 轮（投后估值约 \$410 亿，投资方含贝索斯、摩根大通、高盛与贝莱德），累计融资 \$182 亿，团队约 150 人分布于旧金山、伦敦与苏黎世。

访谈主旨是构建「通用人工智能工程师（AGE，Artificial General Engineer）」，切入规模约 \$70 万亿、占全球 GDP 约 60% 的实体经济。两人以「构想-制造闭环（Dream-Build Loop）」界定瓶颈：喷气发动机研发周期常超 10 年，Prometheus 试图压缩至 5 年、2 年甚至 1 年；类似复杂度遍布光刻机巨头阿斯麦（ASML，荷兰极紫外光刻设备垄断厂商，涉及高精度氦气光束与多物理场耦合）及一部 iPhone 背后横跨青铜时代铸造到现代光刻的数千道制造工序。

操作框架包含三项工程主张：

- 保留记录系统、重构物理推理：AutoCAD 等传统软件仍作工程记录系统（System of Record），Prometheus 则端到端联合建模三维几何、时变物理力学与可制造性约束。
- 自建物理实验数据集：贝索斯以「读完 1,000 本体操书仍做不出体操动作」作喻，指出仅靠文本预训练无法落地物理工程，必须自建实验设施生成专有数据（路径近似获 \$3 亿融资的 Periodic Labs），并以公平市场价向 AWS 及多渠道采购算力。
- 并购桌面智能体操作工业软件：公司约于 2025 年 6 月收购 General Agents（由前 DeepMind 的 Sherjil Ozair 与前 OpenAI 的 William Guss 创立），纳入其基于 VLA 架构的 Ace 桌面控制模型（`ace-control-small`/`medium`），直接操控复杂 CAD/CAE 软件。

纯文本大模型缺失三维力学与工艺真值 → 自建物理实验数据闭环并整合 VLA 桌面操控代理 → ==试图把跨学科工业研发周期从十年级压缩至一至两年==（失效边界：专有实验采集周期长、资本消耗极高，尚未公开单点客户提速实证）。

## 资本架构、三条工业 AI 路径对照与宏观边界

![物理 AI 与工业智能体三条商业路径对比：Prometheus（\$18.2B）vs Arda Industries vs Xometry（\$252.4M Q3 营收）](assets/prometheus_vs_industrial_ai_peers.svg)

横向对比当前物理 AI 与工业智能体，市场已分化出三条不同商业路径：

| 代表公司 | 定位与产品形态 | 资本 / 营收锚点 | 已验证商业进展与边界 |
| --- | --- | --- | --- |
| Project Prometheus | 通用工程研发智能体（AGE）+ 专有物理实验数据 | 累计融资 \$18.2B；估值约 \$41B | 150 人团队 + 收购 General Agents；零公开付费客户与营收 |
| Arda Industries | 制造规划与产线工程软件智能体 | 累计融资 \$230M；估值 \$1.5B | 在 Anduril 落地，实现制造规划提速 5–10 倍 |
| Xometry | AI 定价驱动的按需定制制造平台 | Q3 营收 \$252.4M（+40%）；首录 GAAP 盈利 \$1.9M | 西门子 \$50M 战略入股；属已盈利撮合平台 |

宏观层面，华尔街日报（Journal）与 Proactive 于 2026 年 3 月披露，贝索斯团队正探索设立一只独立的约 \$1,000 亿制造业转型基金（潜在出资方含中东与新加坡主权基金，并呼应摩根大通 \$100 亿供应链韧性基金），瞄准芯片、航空航天与国防制造资产。针对就业与监管争议，贝索斯提出「劳动力稀缺（Labor Scarcity）」判断（预期由双职工加班转向单职工低工时），并主张监管聚焦于具体应用层，避免在底层技术端一刀切（「不应禁止刀具本身」）。

## 交叉核查与口径边界

| 核查项 | 报道与访谈口径 | 核查边界（本工作台核查） |
| --- | --- | --- |
| 融资与估值 | 媒体援引 \$62 亿 + \$120 亿两轮及约 \$410 亿估值 | 本工作台核查：无美国 SEC Form D 备案可穿透核验，General Agents 收购价亦未披露。 |
| 转录本权威性 | 引用 CNBC 专访完整对话 | 本工作台核查：转录稿属非官方版本，口语细节存在误差风险，需以官方视频为准。 |
| 商业化进度 | 宣称重塑 \$70 万亿经济并筹备 \$1,000 亿基金 | 本工作台核查：零公开付费客户、零营收、零外部评测基准，\$1,000 亿基金尚未关闭。 |

---

## 原文摘录与一手信源存证

> 你没看错，是180亿美元。2026年6月，Prometheus 官宣B轮融资120亿美元，加上第一轮的60亿美元，累计融资达到了180亿美元。
> — 原文摘录，PDF p.1；证据 `digest-material-c316db982f676ea892eeae63147a15517859f7e01fc697d922632b9e939cac98-excerpt-1@1`

> 伴随着融资，公司估值也来到了410亿美元，这一估值已经逼近了Autodesk ，然而Prometheus于2025 年 11 月刚成立，目前尚未推出任何产品。
> — 原文摘录，PDF p.1；证据 `digest-material-c316db982f676ea892eeae63147a15517859f7e01fc697d922632b9e939cac98-excerpt-2@1`

> 之所以能融这么多，主要因为Prometheus 的创始人是杰夫贝索斯，即亚马逊以及蓝色起源的创始人，联合创始人则是斯坦福大学医学院的教授维克·巴贾杰，他此前还曾参与创立了Alphabet 旗下的 Verily 公司。
> — 原文摘录，PDF p.1；证据 `digest-material-c316db982f676ea892eeae63147a15517859f7e01fc697d922632b9e939cac98-excerpt-3@1`

一手材料：

- CNBC Exclusive: Transcript: Prometheus Co-Founders and Co-CEOs Jeff Bezos and Vik Bajaj Speak with CNBC’s David Faber on “Squawk on the Street” Today · CNBC / Squawk on the Street · [原站](https://pressroom.versantmedia.com/cnbc/press-releases/cnbc-exclusive-transcript-prometheus-co-founders-and-co-ceos-jeff-bezos-and-vik) · [主体档案：CNBC](../entities/labs/CNBC.md) · [NotebookLM](https://notebook.google.com/notebook/d14c426f-cce0-46a7-aa8e-efbe2ba1f98f) · [Drive](https://drive.google.com/file/d/1AWtfU15hQ5sVGq7-HWiPXsc0jpmqND0_/view?usp=drivesdk)
  材料版本 `digest-material-26c7365a6ba8acbe2a1c885fb7f9ed518b182b123c8c48b8c8cbcdc41388ce32@1`；获取方式 `http_full_text`。
  > Following is the unofficial transcript of a CNBC exclusive interview with Prometheus Co-Founders and Co-CEOs Jeff Bezos and Vik Bajaj on "Squawk on the Street" (M-F, 9AM-12PM ET) today, Thursday, June 11. — 原文提取
  > DAVID FABER: Prometheus is a startup co-founded by Jeff Bezos and Vik Bajaj. It is raising its Series B round to \$12 billion and it does value the company now at roughly \$41 billion. — 原文提取
- Jeff Bezos’s Prometheus raises \$12B to build an ‘artificial general engineer’ for the physical world · TechCrunch · [原站](https://techcrunch.com/2026/06/11/jeff-bezoss-prometheus-raises-12b-to-build-an-artificial-general-engineer-for-the-physical-world/) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [本地原件](../../../raw/cc7a0ddba524263ae2a1ab8ccb80f357e095e21187550cbc8ce30681ef64e964)
  材料版本 `digest-material-cc7a0ddba524263ae2a1ab8ccb80f357e095e21187550cbc8ce30681ef64e964@1`；获取方式 `http_full_text`。
  > Prometheus, the physical AI startup co-founded by Jeff Bezos and Vik Bajaj, the former co-founder of Verily, Google’s life sciences unit, announced it raised \$12 billion at a \$41 billion valuation. — 原文提取
  > The new funds came from Bezos, as well as from JPMorgan Chase, Goldman Sachs, and BlackRock, among others. — 原文提取
- Jeff Bezos’ Project Prometheus reportedly acquires AI startup General Agents · SiliconANGLE · [原站](https://siliconangle.com/2025/11/26/jeff-bezos-project-prometheus-reportedly-acquires-ai-startup-general-agents/) · [主体档案：SiliconANGLE](../entities/labs/SiliconANGLE.md) · [本地原件](../../../raw/3e873ca27c920b7d52461b4fb3bcbf442ed19e860745ccbc2e6d1de2f685c492)
  材料版本 `digest-material-3e873ca27c920b7d52461b4fb3bcbf442ed19e860745ccbc2e6d1de2f685c492@1`；获取方式 `http_full_text`。
  > Project Prometheus, a new company co-led by Jeff Bezos, has reportedly acquired a low-profile artificial intelligence startup called General Agents. — 原文提取
  > Wired reported the deal today. The amount of the deal wasn’t revealed. — 原文提取
- Bezos explores \$100 billion AI-driven manufacturing fund, WSJ reports · Proactive / The Market Reporter · [原站](https://www.themarketreporter.co.uk/companies/news/1089242/bezos-explores-100-billion-ai-driven-manufacturing-fund-wsj-reports-1089242.html) · [主体档案：The Market Reporter](../entities/labs/The%20Market%20Reporter.md) · [本地原件](../../../raw/46a4f325d4225262750c6cee252d48a8fdd84ef9762a550d8c17831224631c86)
  材料版本 `digest-material-46a4f325d4225262750c6cee252d48a8fdd84ef9762a550d8c17831224631c86@1`；获取方式 `http_full_text`。
  > Billionaire entrepreneur Jeff Bezos is exploring the creation of a roughly \$100 billion investment fund focused on acquiring manufacturing companies and applying artificial intelligence to improve automation, the Wall Street Journal reported. — 原文提取
  > The proposed vehicle, described as a “manufacturing transformation” fund, would target industries including chipmaking, aerospace and defense, according to the report. — 原文提取

归属与范围：已沿转述链核查 CNBC 2026-06-11 对 Jeff Bezos 与 Vik Bajaj 的原始专访全文字幕（31,997 字符）、TechCrunch 2026-06-11 融资报道、SiliconANGLE 2025-11-26 General Agents 收购报道及 WSJ 2026-03 \$100B 制造基金报道（经 Proactive 归档），微信公众号「AIE共进社」退居触发线索（trigger\_source）。重点完成标题「融了180亿美元」真实口径核查：首轮实为 2025-11 披露的 \$6.2B（非微信稿所写 \$6.0B），叠加 2026-06 CNBC 披露 B 轮 \$12B（投后估值约 \$41B），两轮合计约 \$18.2B（未获 SEC Form D 或官方条款书确认）；另厘清 \$100B 制造企业收购资金尚属 WSJ 报道的独立筹资构想而非 Prometheus 已到账股本。

来源缺口：

- `unavailable`：尚未取得 Project Prometheus 首轮（报道称 \$6.2B）与 B 轮（CNBC 主持人称 \$12B / 估值约 \$41B）的 SEC Form D 备案、股权融资条款书或公司书面公告；CNBC 文字实录标注为 unofficial transcript，具体分期交割条件与投资方各自出资份额未披露。 [线索](https://pressroom.versantmedia.com/cnbc/press-releases/cnbc-exclusive-transcript-prometheus-co-founders-and-co-ceos-jeff-bezos-and-vik)
- `unavailable`：General Agents 并购对价、\$100B 制造业转型收购基金是否完成募集关闭，以及截至 2026-08 外部商用产品上市时间表、真实付费客户与内部仿真基准详细结果均无一手交易或审计文件披露。 [线索](https://www.themarketreporter.co.uk/companies/news/1089242/bezos-explores-100-billion-ai-driven-manufacturing-fund-wsj-reports-1089242.html)
- `pending_verification`：Bezos 在 CNBC 专访中表示「自 2024 年末开始与 Vik 作为投资人推进该项目」，而媒体报道公司正式对外亮相为 2025 年 11 月；前者指向隐身研发起点，后者指向公开融资与主体亮相，尚缺公司法定注册章程核对具体设立日期。 [线索](https://techcrunch.com/2026/06/11/jeff-bezoss-prometheus-raises-12b-to-build-an-artificial-general-engineer-for-the-physical-world/)

[返回赛道总览](../赛道总览.md#digest-c316db982f676ea8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
