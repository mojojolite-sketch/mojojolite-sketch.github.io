---
title: "My Conversation with Dylan Patel and Stacy Rasgon（CASPA 2026半导体展望：载板与光器件瓶颈、存储涨价及NVIDIA定价权）"
type: blog_digest
sector: "分布式计算"
source: "Chipstrat · Austin Lyons (Dylan Patel & Stacy Rasgon)"
published_at: "2026-10-24"
raw_sha256: "88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813"
material_version: "digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813@1"
origin_url: "https://newsletter.chipstrat.com/p/my-conversation-with-dylan-patel"
trigger_source: "观复研究"
trigger_url: ""
trigger_title: "SemiAnalysis × 伯恩斯坦深度对话：AI最缺的可能不是电力，当下该如何审视英伟达？"
user_comments: ""
status: "processed"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.6454
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-88f5d08d5f9af095"></a>
# My Conversation with Dylan Patel and Stacy Rasgon（CASPA 2026半导体展望：载板与光器件瓶颈、存储涨价及NVIDIA定价权）

2026-10-24 · Chipstrat · Austin Lyons (Dylan Patel & Stacy Rasgon) · 已整理

[本地原件归档](../../../raw/88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813) · 固定材料版本 `digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813@1` · [一手原站](https://newsletter.chipstrat.com/p/my-conversation-with-dylan-patel)

## 观点

- 观点：==算力基建步入重杠杆与供应链硬约束期，决定格局的是基板、高带宽内存与单吉瓦性能兑现==；若性能涨幅跑输涨价，头部芯片商 70% 以上毛利率将松动。
- 定义：梳理 2026 年 10 月 23 日华美半导体协会峰会圆桌，聚焦算力融资、瓶颈排序与通用及定制芯片博弈。
- 背景与归属：Austin Lyons 于 10 月 24 日发在订阅平台 Substack，嘉宾为 Dylan Patel 与 Stacy Rasgon（Rasgon）。

## 命题界定、主旨定义与操作框架

随着 10 年期美债收益率突破 5%，超大规模云厂商自由现金流持续承压（Meta 算力与数据中心承诺总额达 \$1.4 万亿），算力融资成本明显抬升。新云厂商 CoreWeave 无担保债券收益率攀至约 15%，Volta 旗下 Anthropic 集群融资票息 12% 并以 95 美分折价发行，实际资金成本同样约 15%。

高息环境倒逼上游芯片商下场兜底：Nvidia 向 Sharon AI、Fermi 与 Lambda 等新云提供 10% 至 50% 收入分成或 \$3.50 托底担保；Broadcom 则向 Anthropic 提供芯片租赁及租购方案。资金稀缺同步推高现货溢价，SpaceX 阵营租用短期现货算力的折算成本已逼近每吉瓦 \$500 亿。

## 五大供应链瓶颈与内存利润重构

嘉宾按紧缺度排出未来数年的五层供给约束，显示行业扩张正受制于上游基础材料与洁净室物理极限：

- 封装基板与印制电路板材料：日系上游材料商扩产策略极度保守，成为最难快速缓解的隐性卡点。
- 存储芯片与高带宽内存：HBM 耗费晶圆面积达 DDR5 内存的 3 至 4 倍，单座机柜 70% 至 80% 硅片为存储，毛利率飙至 88% 至 90%。Gartner 测算 2026 年全球半导体营收 \$1.56 万亿，存储占 \$8,373 亿（54% 份额、83% 增量），源于 COVID（2020 年新冠疫情）后厂商拉升平均售价 ASPs（单价 ASP）。
- 光学互联：共封装光学与近封装光学所需的激光器与光纤耦合产能在 2028 年前难以规模爬坡。
- 晶圆制造设备：拉姆研究口径显示晶圆厂设备支出将由 2026 年的 \$1,550 亿增至 2027 年的超 \$2,000 亿，现有洁净室已满载至 2028 至 2029 年，连基础阀门与质量流量控制器都出现短缺。
- 电力供给：预计明年全球新增数据中心近 50 吉瓦（美国约 35 吉瓦、中国 7 至 8 吉瓦），行业普遍靠现场燃气轮机、发动机与燃料电池绕开电网并网瓶颈。

## 单吉瓦造价攀升与竞争格局分化

全栈基建通胀使单吉瓦数据中心建造成本由 2024 年的约 \$400 亿涨至 2026 年的超 \$600 亿（剔除芯片商毛利后约 \$200 亿），而头部模型商 Anthropic 单吉瓦推理年化收入已达 \$700 亿至 \$800 亿，仍能覆盖重资产投入。

- 节奏与毛利率防线：在黄仁勋 Jensen 的一年一代节奏与首席科学家 Bill Dally 提出的未来十年百万倍目标下（过去十年千倍），Nvidia 守住 70% 以上毛利率依赖性能涨幅跑赢提价。Ampere 至 Hopper 涨价 2 倍换 10 倍性能，Hopper 至 Blackwell 涨价 50% 换 3 至 30 倍性能。
- 世代跃迁风险：Blackwell 单吉瓦 \$250 亿跨向 Rubin 单吉瓦 \$400 亿对应 10 倍性能；若后续 Feynman 架构仅提速 20% → 客户投资回报率失衡 → 溢价体系将出现裂缝。
- 封装与产能 Competition（竞争）：在台积电 TSMC 的先进封装 CoWoS（晶圆级芯片封装工艺）与 HBM 分配中，Nvidia 份额预计在 2026 至 2027 年被 Google TPU、Amazon Trainium、AMD 及定制芯片 XPUs（定制加速芯片 XPU）摊薄，但总盘子扩张仍支撑其盈利翻倍。
- 定制芯片追赶信号：OpenAI 与 Broadcom 联手研发的首代芯片 Jalapeño，仅耗 1.5 个月软件点亮便在 SemiAnalysis InferenceX 基准跑赢 Blackwell（传统 Nvidia 与 AMD 芯片需 6 至 9 个月）。
- 企业级 Adoption（商业采用）：Nvidia 营收约半数来自非超大规模客户（含约 20% 实验室）。代码生成成首个杀手级应用，Rasgon 团队分析师用 Claude 80 分钟搭出十年财务模型；但 Dylan Patel 预计，多数企业最终将直接采购令牌，少建自持 GPUs（GPU）集群。

## 交叉核查与口径边界

本工作台核查确认，Gartner 半导体营收预测、拉姆研究设备指引及 OpenAI 携手 Broadcom 流片动态均有公开行业佐证；但全球 50 吉瓦增量及单吉瓦 \$400 亿至 \$600 亿造价属分析师模型估算，受机柜功率密度与电力方案差异影响较大。本工作台推断，未来 18 个月需重点追踪三项风向标：2028 年洁净室投产后的存储周期拐点、上游芯片商担保新云债务形成的或有负债敞口，以及 Rubin 世代真实令牌总拥有成本能否兑现十倍增益。

---

## 原文摘录与一手信源存证

> 10月23日，在CASPA 2026 CEO Summit上，SemiAnalysis创始人兼CEO Dylan Patel与Bernstein（伯恩斯坦）资深半导体分析师Stacy Rasgon展开了一场产业展望圆桌讨论，由Chipstrat分析师Austin Lyons主持。
> — 原文摘录，PDF p.1；证据 `digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813-excerpt-1@1`

> 两位分析师围绕2027—2029年的AI基础设施建设、融资、半导体供需和GPU竞争提出了多个值得关注的判断：AI算力最大的瓶颈可能不是电力，而是先进封装载板、PCB材料和存储，甚至包括激光器、光纤耦合等光学器件；融资收紧可能延缓产能过剩；半导体收入创纪录的增长高度依赖存储涨价；与此同时，AI辅助芯片开发可能降低自研XPU门槛，而英伟达能否守住高毛利，最终取决于每一代产品能否持续为客户创造超过价格涨幅的计算价值。
> — 原文摘录，PDF p.1；证据 `digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813-excerpt-2@1`

> Rasgon指出，巨额资本开支正在持续消耗大型云厂商的自由现金流，而融资成本上升开始影响AI基础设施建设。以CoreWeave（CRWV）为例，其部分无担保债券二级市场收益率一度达到约15%，反映出新兴云厂商较高的潜在再融资成本，但并不意味着现有全部债务都承担这一利率。
> — 原文摘录，PDF p.1；证据 `digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813-excerpt-3@1`

一手材料：

- My Conversation with Dylan Patel and Stacy Rasgon · Austin Lyons · [原站](https://newsletter.chipstrat.com/p/my-conversation-with-dylan-patel) · [主体档案：Austin Lyons (Chipstrat)](../entities/people/Austin%20Lyons%20%28Chipstrat%29.md) · [NotebookLM](https://notebook.google.com/notebook/aebbbb1d-f497-4850-ab5d-f6b2f53c5e05) · [Drive](https://drive.google.com/file/d/1m1myjntIhHvcgJdjBv1WZl7NiW8qC026/view?usp=drivesdk)
  材料版本 `digest-material-043fd7a2c7d8969e0f9ff134532ae5f649e26cf9f1e4b362d6a64b24cb76162c@5`；获取方式 `notebooklm_indexed_text`。
  > Financing, bottlenecks, pricing power, Nvidia, GPUs vs XPUs, enterprise AI. — 原文提取
  > A quick personal note first. I went independent on October 1. — 原文提取

[返回赛道总览](../赛道总览.md#digest-88f5d08d5f9af095) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
