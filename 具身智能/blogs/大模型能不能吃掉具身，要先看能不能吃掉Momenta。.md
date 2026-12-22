---
title: "Momenta 港股招股书与 NVIDIA SRL Astranomy：车端数据飞轮的盈利拐点，与纯推理智能体在物理闭环中的时延瓶颈"
type: blog_digest
sector: "具身智能"
source: "Momenta · 港交所招股章程 / NVIDIA SRL Astranomy"
published_at: "2026-11-04"
raw_sha256: "6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0"
material_version: "digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0@1"
origin_url: "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"
trigger_source: "天南具身公园"
trigger_url: ""
trigger_title: "大模型能不能吃掉具身，要先看能不能吃掉Momenta。"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.801
doc_kind: "filing"
research_lens: "tech_arch"
origin_domain: "exchange"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Momenta Adaptor", "entity": "Momenta", "mechanism": "通过Three Pillars（Adaptor/Framework/Box）将车端传感器标定、SoC与基础软件适配预标准化，支撑先技术开发导流、后量产按台许可收毛利的双线结构。", "metric_or_tradeoff": "预标准化阶段复用80%-90%主线性能，带动整体毛利率由17.5%升至71.6%；但单车许可由2,480元降至1,900元，且具身缺少统一域控架构。", "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "System 2通用模型 + System 1/0端侧分层", "entity": "Momenta", "mechanism": "在System 2归通用大模型、System 0毫秒级控制归本体的分层下，结合Astranomy实证推演大模型仅能作离线教师蒸馏或低频规划，无法直管实时控制。", "metric_or_tradeoff": "GPT-6 Astra Direct平均18.56秒/次（66.3%）、Agentic 13.37秒/次（74.8%，单集36.40美元）且依赖暂停仿真时钟。", "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"}]
---

<a id="digest-6b9138cf3ae13366"></a>
# Momenta 港股招股书与 NVIDIA SRL Astranomy：车端数据飞轮的盈利拐点，与纯推理智能体在物理闭环中的时延瓶颈

2026-11-04 · Momenta · 港交所招股章程 / NVIDIA SRL Astranomy · 有来源缺口

[本地原件归档](../../../raw/6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0) · 固定材料版本 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0@1` · [一手原站](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf)

## 观点

- 观点：==Momenta 车端授权推升毛利至 71.6% 逼近盈亏平衡，Astranomy 暴露纯推理高频控制时延瓶颈==；封闭车载与开放操作分野清晰。
- 定义：本文交叉对比量产辅助驾驶“数据飞轮”商业化闭环（Momenta 招股书）与通用代码推理智能体物理操作基准（Astranomy 论文）的工程边界。
- 背景与归属：综合 2026-06-29 Momenta Hong Kong IPO Prospectus（6880.HK）及 2026-10-14 NVIDIA SRL CoRL LBR 论文，经本工作台交叉核查。

## 触发起因与主体业务锚定

2026 年 6 月 29 日，智能驾驶软件商 Momenta Global Limited（6880.HK）在 HONG KONG（香港特别行政区，Hong Kong）刊发 GLOBAL OFFERING（全球发售）正式 PROSPECTUS（招股说明书，简称 Prospectus，采用全电子 APPLICATION / Application 申购流程），拟以每股 HK\$295.60 发行 19,938,300 股 OFFER SHARES（香港公开发售 1,993,840 股、国际发售 17,944,460 股，预计 7 月 8 日上市），隐含市值 HK\$69,625.0M。公司采用同股不同权架构（A 类普通股 1 票、B 类 10 票），由首席执行官曹旭东与联合创始人夏炎、孙刚、孙环等领衔。

同期，2026 年 10 月 14 日 NVIDIA 空间机器人实验室（SRL）发布 Astranomy 论文（Jenai Xuning Yang 等，CoRL 2026 LBR），在 RoboLab-120 基准上评测纯大模型推理智能体用于桌面物理操作的上限与代价。将两份一手材料并置，可清晰锚定具身智能的两条现实分野：封闭车载域内的高频专用闭环已跑通盈利模型，而开放通用操作仍卡在推理时延与算力经济学门槛。

## Momenta 招股书：软件授权放量与飞轮财务拆解

Momenta 主营 BUSINESS（主营业务）为向 OEM（整车厂）提供量产辅助驾驶软件 Solutions（解决方案）与技术开发服务（DEVELOPMENT / Development）。过去三年，随着量产车型爬坡，高毛利软件授权迅速取代一次性工程开发费成为增长引擎：

| 关键财务与运营指标（RMB 计价） | 2023 年 | 2024 年 | 2025 年 | 2026 年初进展 / 口径说明 |
| --- | --- | --- | --- | --- |
| 总营收（FINANCIAL 披露） | 742.7M | 1,324.7M（+78.4%） | 2,412.5M（+82.1%） | 持续高速放量 |
| 软件授权收入及占比 | 占比 3.1% | 占比 22.1% | 967.9M（占比 40.1%） | 按量产装车收授权费 |
| 综合毛利率 | 17.5% | 49.0% | 71.6% | 商业模式向软件切换 |
| IFRS 净亏损 / 经调整净亏损 | -2,570.3M / -1,093.0M | -3,205.7M / -959.2M | -3,457.9M / -302.8M | 期末现金 1,306.8M；IFRS 含优先股公允变动 |
| 研发开支（其中云算力占比） | 1,281.1M（18.6%） | 1,508.3M（22.6%） | 1,868.9M（35.6% / 664.8M） | 研发团队 1,157 人，算力刚性攀升 |
| 量产 SOP 车型 / 累计装车量 | 8 款 / 5.2 万辆 | 26 款 / 17.0 万辆 | 68 款 / 超 68 万辆 | 截至 2026-02-28 达 180 款定点、超 73.3 万辆 |

客户与市场（MARKET）结构同步优化：截至 2025 年末覆盖 24 家主机厂（全球前十占 8 家，2026 年 2 月签下福特后达 9 家；中国前十全覆盖），前五大客户收入占比从 86.7% 降至 62.6%。据灼识咨询报告，其在全球独立第三方城区领航辅助市场份额达 64.5%。

技术工程化依赖“一飞轮两条腿”与三大支柱底座（Adaptor 适配层实现 80%–90% 预标准化，配合 Framework 与 Box 硬件），并通过 ASPICE 与 ISO 26262 ASIL D 车规安全认证。新一代 R6 强化学习大模型已在别克至境 L7、奇瑞风云 T11 等量产 Vehicle（量产乘用车）落地，依托超 68.5 亿公里驾驶数据、日均约 63 万条有效视频片段与 1–2 天迭代周期，内部测试显示弱势交通参与者安全性升 8 倍、车道线保持 4 倍、变道 2.5 倍、制动平顺性 2 倍：

高占比软件授权与预标准化适配 → 拉动综合毛利率跃升至 71.6% → ==经调整净亏损三年收窄七成，逼近车端数据飞轮盈利拐点==

招股书 RISK（风险因素，即 RISK FACTORS 章节）与 PRO FORMA（备考财务信息，FORMA 为拉丁文法定备考口径缩写）亦坦承多重约束：其一，2026 年因优先股公允价值变动与持续研发，预计 IFRS 净亏损将显著扩大（优先股将于 Offering 完成上市时自动转为普通股，重新分类至权益）；其二，无人出租车（Robotaxi）业务收入目前微不足道，且国内近期收紧部分 Robotaxi 新牌照审批（现有量产 L2+ 辅助驾驶不受直接影响）；其三，美国商务部 BIS 依据 EAR（美国出口管制条例，15 C.F.R. Parts 730–774）实施的先进车规 SoC 芯片与超算出口限制构成长期供应链隐忧。此外，招股书未披露自研芯片所有权或车端模型向人形机器人复用的商业安排。

## NVIDIA SRL Astranomy：纯推理智能体的操作上限与时延代价

转向通用物理操作领域，NVIDIA SRL 在 RoboLab-120 仿真套件上评测 Astranomy 框架，直接对比前沿代码推理智能体、编排式视觉语言策略与端到端动作模型在桌面抓取放置任务中的表现：

| 评测策略类型 | RoboLab-120 成功率 | 单步推理耗时 / 成本口径 | 关键物理闭环瓶颈 |
| --- | --- | --- | --- |
| GPT-6 Astra（Codex 智能体策略） | 74.8%（综合分 83.6） | 13.37 秒/步；3,092 万词元（\$36.40/回合） | 推理等待占回合 97.0%–97.8%，成本极高 |
| 编排式视觉语言策略 | 66.5% | 依赖大模型阶段规划 | 实时高频反馈能力受限 |
| 直接末端执行器控制 | 66.3% | 18.56 秒/步；16 万词元（\$1.96/回合） | 单步时延同样难以匹配真实动态环境 |
| Lakeside / Cosmos3-Nano / π0.5 | 51.0% / 36.8% / 28.0% | 轻量化端到端前向推理 | 零样本语义泛化落后纯推理智能体 |

纯大模型代码推理虽在零样本成功率上大幅领先端到端小模型，但实验运行在“推理期间暂停物理时钟”的 15 Hz 理想仿真中：

大模型多步代码推理 → 单步耗时 13.37–18.56 秒且单回合耗费 \$36.40 → ==真实动态物理世界无法暂停时钟，纯推理难以直接闭环==

实验仅覆盖 5 个随机种子的桌面抓取放置，尚未触及接触密集型灵巧操作。对比 Momenta 招股书，两项一手证据指向同一工程结论：大模型规划擅长长程任务分解与语义泛化，但必须向低时延轻量化策略蒸馏并依托分层解耦，才能在高频物理世界中实现商业可行。

## 交叉核查与口径边界

- 本工作台核查：Momenta 64.5% 市场份额仅限独立第三方城区领航口径，不含主机厂全栈自研体系；R6 各项倍数提升均属公司内部测试口径，暂无公开第三方基准。
- 本工作台核查：招股书 SHARE / Shares 发行定价 HK\$295.60 对应较高市销率，二级市场估值高度依赖软件授权占比能否延续 40.1% 以上扩张。
- 本工作台推断：Momenta 验证了封闭车载域内专用数据飞轮的盈利拐点，而 Astranomy 证明通用具身操作跨越时延与算力成本门槛前，仍需“慢思考规划 + 快执行蒸馏”的分层架构。

---

## 原文摘录与一手信源存证

> 真的很难从短中长期说服彼此 buy in自己的推演逻辑，但这些 battle 讨论肯定是非常有意义的。
> — 原文摘录，PDF p.1；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-1@1`

> 这几天我们又刷到一篇外网博客，作者说跟 50 位机器人一线的朋友聊完，他们的结论是Astra 本身就是机器人的GPT- 3 时刻，说自动驾驶或许也会被大模型吃掉等等。
> — 原文摘录，PDF p.1；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-2@1`

> System 2 大概率是大模型公司的囊中之物；System 0 或许会是本体公司的附属品；那做大脑的这些公司大概率就得卷 System 1，围绕着部署和落地方面的需求来训练模型。
> — 原文摘录，PDF p.2；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-3@1`

一手材料：

- MOMENTA GLOBAL LIMITED 全球发售招股章程 · 香港交易所披露易 · [原站](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf) · [主体档案：Momenta](../entities/companies/Momenta.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1sKan5WwWArn_fUdxyais9rFgrpPCXIcU/view?usp=drivesdk)
  材料版本 `digest-material-f66dff96b9e2be19e09f014b2b4784a1f30209eeb6b26a6f7a1d593cd7151a1f@2`；获取方式 `http_pdf`。
  > \* The vehicle displayed is merely an illustration, instead of a real-world vehicle or a product of our Company. Our Company is principally engaged in providing OEMs with driving automation software solutions. — PDF p.1
  > If you are in any doubt about any of the contents in this prospectus, you should obtain independent professional advice. — PDF p.2
- Astranomy: An empirical study of GPT-6 Astra as a native robot policy (NVIDIA SRL / CoRL 2026 LBR) · NVIDIA Seattle Robotics Lab · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：NVIDIA Seattle Robotics Lab](../entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · [本地原件](../../../raw/6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1)
  材料版本 `digest-material-6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1@1`；获取方式 `web_fetch_full_text`。
  > Overview 1. Introduction 2. Study Design 2.1. Policy Configurations 2.2. Inference-time ablations 3. Results 3.1. What information and action choices affect Astra's behavior? 3.1.1. — 原文提取
  > Key takeaways A general-purpose model has the capability of operating as a native robot policy for general-purpose pick-and-place. — 原文提取

归属与范围：保留归档Momenta港交所法定全球发售招股章程PDF原件（6880.HK），逐项核对2023-2025年技术开发服务与许可服务收入、营业成本平缓带来的毛利率跃升（17.5%-\>71.6%）、研发与云/训练开支（6.65亿）及Momenta Adaptor 80%-90%主线复现率；本轮新增抓取NVIDIA Seattle Robotics Lab的Astranomy项目全文，实证核对GPT-6 Astra 18.56秒延迟与36.40美元/episode成本及其“推理期间仿真暂停”实验前提；同时纠偏文章所谓“10月底Momenta发自研芯片”实为兄弟独立芯片企业新芯航途（XHEART）发布X7 Ultra协同Momenta R7 Ultra，招股书外芯片股权边界与具身Adaptor推演仍保留缺口。

来源缺口：

- `pending_verification`：文章将Momenta在汽车电子电气架构下实现的Adaptor 80%-90%主线适配自动化率外推至非标具身集成商的复用率假设，以及Momenta 2026年7月港股上市后700亿港元以上市值与10月29日XHEART X7 Ultra/R7 Ultra生态协同成效，属推演假设与上市后媒体口径，未在2026-06-29招股章程中覆盖。
- `not_disclosed`：Momenta与孵化关联芯片公司新芯航途（XHEART）之间的交叉持股比例、知识产权切分及车规级SoC量产采购条款，以及具体单一OEM车型的单车许可阶梯降价条款，未在港交所招股章程中披露。

[返回赛道总览](../赛道总览.md#digest-6b9138cf3ae13366) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
