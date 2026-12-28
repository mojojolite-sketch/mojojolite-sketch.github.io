---
title: "Fractile 创始人访谈：从内存墙到兆瓦墙，3D 堆叠 DRAM 与推理算力经济学"
type: blog_digest
sector: "分布式计算"
source: "20VC (Walter Goodwin · Fractile)"
published_at: "2026-12-20"
raw_sha256: "f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e"
material_version: "digest-material-f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e@1"
origin_url: "https://www.youtube.com/watch?v=UZ8eYaAf08M"
trigger_source: "20VC (NeuralTalk 整理)"
trigger_url: "https://mp.weixin.qq.com/s/5Ww-7Uu_eu4saU1ZvZLB9w"
trigger_title: "Fractile 创始人深度访谈：推理瓶颈转移、后端设计、量产与 tapeout、土地电力与中国、推理需求与算力经济学"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "silicon_memory_arch", "pattern_id": "wafer_sram_near_memory", "system": "Fractile 3D DRAM 推理芯片与整机柜", "entity": "Fractile", "mechanism": "自握后端物理设计，绕开博通平台化与前沿 HBM 拥挤队列，将定制 DRAM 直接 3D 堆叠在逻辑裸片上方（纵向铜线从几千根增至数百万根），底层面积全留给张量核心", "metric_or_tradeoff": "目标兼得 SRAM 带宽与 DRAM 容量，消除 GPU+SRAM 混搭导致的配比搁浅；目前已有硅片回片并在试产，尚未商用，整机柜跑通参考负载里程碑为 task zero", "source_url": "https://www.youtube.com/watch?v=UZ8eYaAf08M"}]
---

<a id="digest-f5af3e6e322abb42"></a>
# Fractile 创始人访谈：从内存墙到兆瓦墙，3D 堆叠 DRAM 与推理算力经济学

2026-12-20 · 20VC (Walter Goodwin · Fractile) · 有来源缺口

[本地原件归档](../../../raw/f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e) · 固定材料版本 `digest-material-f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e@1` · [一手原站](https://www.youtube.com/watch?v=UZ8eYaAf08M) · [触发线索（20VC (NeuralTalk 整理)）](https://mp.weixin.qq.com/s/5Ww-7Uu_eu4saU1ZvZLB9w)

## 观点

- 观点：==卡住前沿大模型推理与长程 agent 的第一瓶颈是内存带宽与兆瓦级电力约束==；Fractile 赌 3D 堆叠 DRAM 能在单颗芯片内兼得带宽、容量与算力密度，避免异构混搭带来的机房容量搁浅。
- 定义：英国推理芯片公司 Fractile 创始人兼 CEO Walter Goodwin 做客 20VC 的 76 分钟一手访谈，涵盖物理架构、后端供应链、能源瓶颈与算力价值链分配。
- 背景与归属：20VC 官方访谈（Walter Goodwin，2026-12-20 归档），属未商用阶段芯片创业公司 CEO 的一手口述。

## 物理瓶颈与芯片路线对比

过去 25 年芯片浮点算力（flop）提升约 100 万倍，内存带宽仅提升约 40 倍，两者拉开 2.5 万倍差距。生成文本每吐一个词都要把全部权重与上下文搬入处理器，导致前沿模型受限在约 80 tokens/s。同时，DRAM 只能横向接在芯片边缘“滨海土地”，铜线仅数千根；而 SRAM 虽与逻辑同工艺，但单位面积容量不到 DRAM 的十分之一。

| 路线/代表 | 内存与接口特征 | 核心优势 | 物理短板/约束 |
| --- | --- | --- | --- |
| HBM 阵营（GPU/TPU/Jalapeno/MTIA/Etched/MatX） | 外置 HBM，横向数千根铜线 | 容量较大，逻辑面积利用率高 | 抢同一代 HBM 与后端平台，受限于带宽 |
| SRAM 阵营（Groq/Cerebras） | 片上 SRAM，极近计算单元 | 极快延迟与高带宽 | 容量小且贵，难撑长上下文与 prefill |
| Fractile（3D 堆叠 DRAM） | 定制 DRAM 堆叠于逻辑裸片上方，纵向铜线达数百万根 | 目标兼具带宽、容量与 100% 底层张量核心 | 工程复杂、需重塑供应链；目前仍在试产向 task zero 推进 |

## 后端自主、量产节奏与能源转移

- 绕开后端平台拥挤：Goodwin 称 TPU、Jalapeno、MTIA、MatX、Etched 多共用博通后端与相近台积电节点，犹如同一块乐高底座“只能换颜料”。Fractile 自握物理设计后端，并采用非 HBM 定制 3D 集成工艺，相当于“在沙发缝里翻出吉瓦级产能”。
- 里程碑与团队：已有硅片从代工厂回片并跑试产，几个月后做完整产品 tapeout（交付 GDS2 文件做掩膜版），内部真正盯的是整柜跑通参考负载的 task zero。前 Meta 算力系统负责人 Dan Rabinovich 近期加盟统筹芯片至机柜/网络/数据中心全栈，公司在美国与台湾设有据点，融资 7.2 亿 USD 主要用于锁定供应链长期协议与多代前瞻实验。
- 从硅片墙转向兆瓦墙：英美并网排队规模比电网可用电多出一个数量级，廉价工业地与 90 天燃气轮机许可几乎耗尽。以 500 MW 机房跑万亿参数快速模式为例，若 chips 处于低效曲线，聚合吞吐会不够；而中国把 15 GW 算力直接建在水电站旁边，欧洲则可考虑紧邻苏格兰风电场。

## 推理算力经济学与价值链判断

- 需求无底洞：训练是固定成本，部署推理才是长期支出。参照 OpenAI 约 1 万个 agent 跑 80 小时（公开口径约 88 小时加 17 小时形式化验证）解纳维-斯托克斯问题，算力需求会涨数千倍，但机房数量不可能涨数千倍，只能靠每 6–7 年换机（很多撑不过 2–3 年）持续提升每兆瓦产出。与 2000 年暗光纤不同，当前通电 GPU 基本满载。
- 谁拿走钱，谁最危险：最看好芯片层（设计/流片/服役周期长，避免纯软件逐底竞争）与前沿模型层；最看空纯软件异构编排层（“芯片路由”）。GPU+Groq 的混搭把共享权重放 SRAM、非共享上下文放 HBM，一旦上下文变长或模型变大，固定比例的资本开支会让兆瓦容量被搁浅。谈及英伟达买 Groq 与 OpenAI-Cerebras，他认为 SRAM 是上一阶段的快速聊天方案，难吃下长程代理。
- 推理服务商 vs NeoCloud：更看好 Modal、Fireworks、Baseten、Together 这类未锁死重资产机房的推理服务商；长期市场不会留十家，但会出现几家数千亿 USD 公司。若只能押一只股：供应商选台积电，新锐客户点名伦敦 Inherent，竞争对手看好同走 3D DRAM 路线的 D-Matrix。
- 本工作台核查：文中关于英伟达收购 Groq 与 OpenAI-Cerebras 同签于 12 月 24 日的口述存在日期误差，整理稿已注明后者公开公告晚约三周（1 月 14 日）；其余未点名客户与良率指标仍保留在缺口项。

---

## 原文摘录与一手信源存证

> Fractile 做推理芯片和整机柜系统，卖的是芯片和机柜里的算力，明确不做模型、不和客户抢生意。团队从机器学习研究员一路铺到每隔几周飞台湾的工艺专家，再到盯散热和机械结构的人，台湾和美国都有据点，几周前刚把 Dan Rabinovich 从 Meta 挖来——他在 Meta 做过大量 AI 算力系统，到 Fractile 负责从芯片往上一直到机柜、网络和数据中心集成的整套系统。
> — 原文摘录，文字段落 1；证据 `digest-material-f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e-excerpt-1@2`

> 供应链上，他们把后端的物理设计握在自己手里，拉着几家比自己大得多的伙伴做高度定制的内存堆叠。进度方面，节目里他给出的说法是：已经有硅片从代工厂回来，正在跑更多试产，几个月后做完整产品的 tapeout；公司内部真正盯的里程碑叫 task zero，也就是某个参考负载在整柜 Fractile 芯片上跑通的那天。不过，整场节目他没有点名任何客户，也没有拿出已经商用的产品。
> — 原文摘录，文字段落 2；证据 `digest-material-f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e-excerpt-2@2`

一手材料：

- The AI Compute Crisis: Why We Need Thousands of Times More Computing Power | Fractile Founder · 20VC · [原站](https://www.youtube.com/watch?v=UZ8eYaAf08M) · [主体档案：NeuralTalk](../entities/companies/NeuralTalk.md) · [本地原件](../../../raw/f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e)
  材料版本 `digest-material-f5af3e6e322abb42183c2bfb4e39ae3a0c505c9d16311d9979e91890cfbe892e@2`；获取方式 `local_archive`。
  > Fractile 做推理芯片和整机柜系统，卖的是芯片和机柜里的算力，明确不做模型、不和客户抢生意。团队从机器学习研究员一路铺到每隔几周飞台湾的工艺专家，再到盯散热和机械结构的人，台湾和美国都有据点，几周前刚把 Dan Rabinovich 从 Meta 挖来——他在 Meta 做过大量 AI 算力系统，到 Fractile 负责从芯片往上一直到机柜、网络和数据中心集成的整套系统。 — 原文提取
  > 供应链上，他们把后端的物理设计握在自己手里，拉着几家比自己大得多的伙伴做高度定制的内存堆叠。进度方面，节目里他给出的说法是：已经有硅片从代工厂回来，正在跑更多试产，几个月后做完整产品的 tapeout；公司内部真正盯的里程碑叫 task zero，也就是某个参考负载在整柜 Fractile 芯片上跑通的那天。不过，整场节目他没有点名任何客户，也没有拿出已经商用的产品。 — 原文提取

归属与范围：本地已归档 NeuralTalk 整理的 20VC 长访谈中文稿（35,234 bytes，原视频 https://www.youtube.com/watch?v=UZ8eYaAf08M）。全文完整保留内存墙物理账、3D DRAM 架构取舍、博通后端平台化约束、task zero 里程碑、土地电力与英伟达买 Groq 推演及 7.2 亿 USD 融资后布局。访谈中未点名具体客户，OpenAI/Cerebras 交易日期差异已在文内标注（12 月 24 日 vs 次年 1 月 14 日）。

来源缺口：

- `not_disclosed`：Goodwin 全程未点名任何已签约客户，也未披露硅片良率、单机柜功耗、实测 tokens/s/MW 或完整产品 tapeout 的确切月份。
- `pending_verification`：口述称英伟达-Groq 与 OpenAI-Cerebras 两笔交易均签在 12 月 24 日，原文整理者已备注公开公告分别为 12 月 24 日与三周后的 1 月 14 日；另外“7.2 亿 USD 到账”与“英伟达前瞻倍数低于思科泡沫后”未附一手财报/披露链接。
- `unverified_claim`：实体关系入库跳过 (Walter Goodwin --produces--\> Fractile)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-f5af3e6e322abb42) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
