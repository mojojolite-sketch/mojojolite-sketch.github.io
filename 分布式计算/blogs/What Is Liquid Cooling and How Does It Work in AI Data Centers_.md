---
title: "What Is Liquid Cooling and How Does It Work in AI Data Centers?"
type: blog_digest
sector: "分布式计算"
source: "I/O Fund"
published_at: "2026-12-30"
raw_sha256: "1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7"
material_version: "digest-material-1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7@1"
origin_url: "https://io-fund.com/ai-stocks/liquid-cooling-ai-data-centers"
trigger_source: "I/O Fund"
trigger_url: "https://io-fund.com/ai-stocks/liquid-cooling-ai-data-centers"
user_comments: ""
status: "processed"
primary_topic: "液冷、水务与机房落地"
topic_confidence: 0.9645
doc_kind: "research"
research_lens: "tech_arch"
---

<a id="digest-1ff851b65adfbb69"></a>
# What Is Liquid Cooling and How Does It Work in AI Data Centers?

2026-12-30 · I/O Fund · 已整理

[本地原件归档](../../../raw/1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7) · 固定材料版本 `digest-material-1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7@1` · [一手原站](https://io-fund.com/ai-stocks/liquid-cooling-ai-data-centers)

## 观点
- 观点：==AI 单机柜功率跃升至 120 kW 迫使液冷成为算力上限的刚性约束，散热省下的每兆瓦电力均可直转为 GPU 有效算力，流体输送件增速将跑赢 CDU==。
- 定义：本文梳理数据中心三种液冷路线、PUE 能效账本与 2030 年 \$30B 市场测算（锚定 Nvidia GB200/Vera Rubin NVL72 与 IEA 数据）。
- 背景与归属：I/O Fund 编辑团队（Aiswarya Gopan 参与撰写，含投资教育免责与订阅导流，行业综述整合 Nvidia、IEA 与 Dell'Oro 公开资料）。

## 单机柜功率飙升 15 倍击穿风冷上限，散热决定电网受限下的有效算力

![原站图表 · Nvidia’s GB200 NVL72 packs 72 GPUs into a rack drawing approximately 120 kW. As AI cooli…](assets/auto_web_1ff851b6_fig1.webp)

传统企业级服务器机柜平均功率仅约 7.8 kW，依靠风扇与机房空调即可排热。AI 训练集群将 HBM、NVLink 交换芯片与光模块高密度堆叠于同一机柜；据 Nvidia DGX GB Rack Scale Systems 用户指南，单柜 GB200 NVL72 容纳 72 颗 Blackwell GPU，功耗跃升至约 120–130 kW（超传统均值 15 倍以上）。

芯片消耗的电力几乎全部转化为废热。继续靠风冷排热须大幅提高风扇转速与风量，不仅吞噬宝贵的机柜空间与电力，还会拉高机房整体能耗 → 电网接入容量受限时，散热省下的 1 MW 电力等于额外释放 1 MW 可用计算与网络功率。

| 能效与密度指标 | 传统风冷/低效基线 | 液冷/高密 AI 场景 |
| --- | --- | --- |
| 典型机柜功率 | ~7.8 kW | ~120–130 kW（GB200 NVL72） |
| 1 MW 所需机柜数（简化算例） | 100 柜（10 kW/柜） | 10 柜（100 kW/柜） |
| 冷却用电占比（IEA） | 最高超 30%（低效企业机房） | ~7%（高效超大规模站点） |
| 100 MW 供电可分配 IT 电力 | ~67 MW（PUE 1.5） | ~83 MW（PUE 1.2，提升约 25%） |

液冷需前置投入泵、管路、冷板与 CDU 资本开支，回本周期取决于电价、设备利用率、当地气候及原有冷却系统效率。

## 三种液冷路线权衡可维护性与改造成本，密封直冷成当前主流

液冷属成熟技术，早期 IBM 大型机已采用水冷；如今 GPU 单芯片功耗越过阈值，使液体散热重回主流。原理类比汽车发动机水冷循环（散热排向室外释热，低温液体回流吸热）：等体积水每升高 1℃ 可携带远高于空气的热量，细管路即可搬运巨量废热。行业三条主路线分工明确：

- 芯片直冷（Direct-to-Chip，DTC）：冷却液（处理水或水加乙二醇混合液）在密封冷板与管路内流经 GPU/CPU，经冷量分配单元（CDU，负责调控温度、压力与流量）热交换传至楼宇冷却环路再排向室外，液体不接触电子元件 → 已被 Nvidia Blackwell 与 CoreWeave 等云厂商大规模采用，同时配置漏液传感器、专用快接头、压力监控与预防性运维以防范漏液停机。
- 浸没式冷却（Immersion）：整台服务器浸入不导电液体，彻底取消服务器风扇，但须改造兼容硬件并重建检修维护流程。
- 背门热交换器（Rear-Door Heat Exchanger）：将机柜背门替换为液冷散热排以吸收热风，适合存量风冷机房改造或承接 DTC 机柜的残余风冷热量。

关于水耗与节能误区，文章强调数据中心耗水主要由室外散热方式决定（冷却塔无论风冷液冷均需蒸发水），封闭循环干冷器反复使用同一批冷却液；但高温气候下削减水耗往往需额外耗电驱动风机或机械制冷。

## Vera Rubin 转向 45℃ 全液冷，流体输送部件增速预期跑赢 CDU

硬件演进正在改写散热资本开支结构。GB200 NVL72 仅对 GPU、CPU 与 NVLink 交换芯片采用液冷，其余部件仍靠风扇风冷；下一代 Vera Rubin NVL72 迈向 100% 全液冷设计，并支持高达 45℃（113℉）的进水温度。

更温热的冷却液扩大了室外自然风散热的气候适用窗口，有望在部分站点削减传统机械冷水机组（chillers）需求 → 与此同时，机柜内液冷覆盖面扩大直接推高冷板、歧管与接头用量。Nvidia 也在筹备面向未来兆瓦级机柜的 800V 直流供电架构。

市场规模与并购信号同步印证景气度（IEA 预计全球数据中心耗电量将从 2024 年约 415 TWh 升至 2030 年约 945 TWh）：

- Dell'Oro Group 预测 2025–2030 年全球数据中心液冷设备营收 CAGR 超 30%，2030 年逼近 \$30B；2026 年 12 月新口径已纳管管路、阀门与接头等「流体输送」（fluid conveyance）部件。
- 结构性分化：1 台 CDU 可服务多座机柜，而每新增 1 台液冷服务器均须独立配置管路与快接头 → Dell'Oro 预期流体输送细分增速快于 CDU 本身。
- 产业验证：Vertiv 2026 年 Q3 营收同比增长 61%；Samsung 同意以约 \$14.5B 收购原名 Modine 的冷却设备商 Modexus Solutions。

---

## 原文摘录与一手信源存证

> Liquid cooling removes heat from AI chips by circulating coolant through metal plates attached to the processors, so data centers can fit more computing power into each rack.
> — 原文摘录，文字段落 1；证据 `digest-material-1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7-excerpt-1@1`

> AI racks need liquid cooling as they draw far more power than traditional servers.
> — 原文摘录，文字段落 2；证据 `digest-material-1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7-excerpt-2@1`

> The IEA estimates that cooling can take up over 30% of a data center's electricity at less efficient sites.
> — 原文摘录，文字段落 3；证据 `digest-material-1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7-excerpt-3@1`

一手材料：

- What Is Liquid Cooling and How Does It Work in AI Data Centers? · I/O Fund · [原站](https://io-fund.com/ai-stocks/liquid-cooling-ai-data-centers) · [主体档案：I/O Fund](../entities/funds/I_O%20Fund.md) · [本地原件](../../../raw/1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7)
  材料版本 `digest-material-1ff851b65adfbb69230d3bcf763880e9f6c9d4acc79b19561e0dc0d5bb6aa6e7@1`；获取方式 `tg_approved_full_text`。
  > Liquid cooling removes heat from AI chips by circulating coolant through metal plates attached to the processors, so data centers can fit more computing power into each rack. — 原文提取
  > AI racks need liquid cooling as they draw far more power than traditional servers. — 原文提取

归属与范围：已读完全部 15,274 字原文，完整保留三种液冷路线、PUE 电力换算与流体输送件结构性分化。

[返回赛道总览](../赛道总览.md#digest-1ff851b65adfbb69) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
