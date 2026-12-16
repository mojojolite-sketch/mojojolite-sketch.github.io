---
title: "高温轨道算力漏电约束拆解（Jiawei Jing）：静态漏电 22 K 翻倍吞噬九成减重与 ΔT 压缩破局"
type: blog_digest
sector: "分布式计算"
source: "Jiawei Jing (Makuhari Development Corporation)"
published_at: "2026-11-15"
raw_sha256: "e3bd3a924f5a667c26f8f6b4e55f54bbec4b620f179d019b4a5592921feb3ba6"
material_version: "digest-material-e3bd3a924f5a667c26f8f6b4e55f54bbec4b620f179d019b4a5592921feb3ba6@1"
origin_url: "https://www.researchgate.net/publication/406874564"
trigger_source: "Jiawei Jing et al. (Preprint)"
trigger_url: "https://www.researchgate.net/publication/406874564"
trigger_title: "Running orbital AI data centers hot: chip leakage matters as much as temperature tolerance"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "轨道算力与商业航天"
topic_confidence: 0.9674
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "capex_orbital_frontier", "pattern_id": "orbital_space_compute", "system": "轨道算力高温辐射与静态漏电耦合闭合质量模型", "entity": "Makuhari Development Corporation", "mechanism": "耦合芯片结温、冷却回路、辐射器与光伏阵列质量；硅晶体管静态漏电在 85 摄氏度附近每升温 22 K 翻倍，高温运行导致光伏扩容和漏电废热抵消 90% 散热器减重。", "metric_or_tradeoff": "芯片/HBM 耐温升至 150 摄氏度净减重仅 2.6%（零漏电理想为 23.5%）；将芯片至冷却液温差从 40 K 压至 25 K 可净减重 8.0%", "source_url": "https://www.researchgate.net/publication/406874564"}]
---

<a id="digest-e3bd3a924f5a667c"></a>
# 高温轨道算力漏电约束拆解（Jiawei Jing）：静态漏电 22 K 翻倍吞噬九成减重与 ΔT 压缩破局

2026-11-15 · Jiawei Jing (Makuhari Development Corporation) · 有来源缺口

[本地原件归档](../../../raw/e3bd3a924f5a667c26f8f6b4e55f54bbec4b620f179d019b4a5592921feb3ba6) · 固定材料版本 `digest-material-e3bd3a924f5a667c26f8f6b4e55f54bbec4b620f179d019b4a5592921feb3ba6@1` · [一手原站](https://www.researchgate.net/publication/406874564)

## 观点

- 观点：Jiawei Jing 的闭合在轨质量模型戳破了轨道算力「靠 T^4 高温散热大幅减重」的叙事盲区——因硅基晶体管静态漏电在 85 °C 附近每升高 22 K 翻倍，把芯片与 HBM 耐温硬抬至 150 °C 的理论 23.5% 减重收益被漏电废热与光伏扩容吃掉九成，现实净减重仅剩 2.6%；真正有效的工程杠杆是把芯片至冷却液温差（Delta-T）由 40 K 压至 25 K，可获 8.0% 净减重。
- 定义：串联芯片结温、静态漏电、冷却回路、辐射翼与光伏太阳翼的轨道 AI 数据中心耦合质量核算模型。
- 背景与归属：独立研究者 Jiawei Jing（日本千叶 Makuhari Development Corporation）2026-10 发表于 Research Square（DOI 10.21203/rs.3.rs-11473415 / ResearchGate 406874564），属半导体物理纠偏立场。

## 漏电指数反噬、Delta-T 破局与四大流派交叉对账

部分高温轨道方案试图将辐射面推高至 350–385 K，借 T^4 定律缩减散热翼，但叠加芯片至辐射面温差后要求逻辑芯片与 HBM 耐受 117–174 °C（远超地面商用 85 °C / 95 °C 上限）。本工作台量纲对账证实：辐射面由 300 K 升至 360 K 虽使辐射通量增至 2.07 倍，但若结温由 85 °C 同步升 65 K 至 150 °C，按每 22 K 翻倍计静态漏电暴增 7.75 倍；当高温漏电占总功耗 20%–35% 时，每 MW 须配 4–5 倍于辐射翼面积的光伏太阳翼随之膨胀，直接吞噬 90% 减重收益（23.5%→2.6%）。反之，通过封装与微通道液冷把芯片-冷却液 Delta-T 从 40 K 压至 25 K，可在不加热晶体管的前提下抬高散热温度，斩获 8.0% 净减重。

与站内三份太空算力档案交叉对账可见清晰的物理互补：该模型从半导体侧反向补强了 Gaalema ISCR 40 °C 低温路线（arXiv:2604.07760）避开 85 °C 漏电倍增区的合理性；同时证明仅靠 150 °C 耐高温芯片（仅省 2.6% 质量）远不足以跨越 Turyshev（arXiv:2604.27197，34–59 kg/kW）划定的数倍成本鸿沟；而对照 Shaun Maguire 披露的 SpaceX StarMind（辐射 335–353 K、GPU ~97 °C、目标 10.0–13.3 kg/kW、2028 年 250 发星舰 1.9–3.75 GW），高温刀锋派已紧贴 HBM4 85–95 °C 与漏电拐点。

| 轨道算力热设计流派 | 目标辐射 / 结温 | 标称整星质量 | 静态漏电惩罚暴露度 |
| --- | --- | --- | --- |
| Turyshev 保守派（arXiv:2604.27197） | 辐射 ~300 K（2,500 m²/MW） | 34–59 kg/kW（基准 40） | 低，但发射质量过重难闭合 |
| Gaalema ISCR（arXiv:2604.07760） | 结温 ~40 °C（2,750 m²/MW） | >100 kW/吨（~9.4 kg/kW） | 极低，受限于超大柔性阵列与热余量 |
| SpaceX StarMind（Maguire 模型） | 辐射 335–353 K / GPU ~97 °C | 目标 10.0–13.3 kg/kW | 高，依赖 Delta-T 压缩与定制低漏电硅 |
| Jiawei Jing 警示边界 | 耐温 150 °C 现实仅减重 2.6% | 降 Delta-T（40→25 K）减重 8.0% | 量化证明高温减重九成被漏电吞噬 |

热学边界补充：该框架（Framing）涵盖高带宽内存（High-Bandwidth Memory）的 HBM-to-coolant 传热极限、Chip-to-Coolant Delta-T 温差预算与高温漏电惩罚（Leakage Penalty），并参考 Chiba（Japan）等地热学封装测试基准作为替代方案（Alternative）对照。

## 交叉核查与口径边界

本工作台核查确认 T^4 与 22 K 漏电倍增算术自洽，但预印本尚未经同行评审，且未单列 FD-SOI 或宇航高阈值电压定制制程的流片成本与算力密度折扣。本工作台推断，轨道算力逼近 10–13 kg/kW 的真正抓手在于低漏电工艺与 <=25 K 封装热阻工程，而非硬扛高结温。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 2026年10月研究论文。构建耦合芯片结温、冷却回路、辐射器与光伏阵列的闭合在轨质量模型，指出尽管将辐射器工作温度升至350–385 K可依Stefan-Boltzmann T^4定律缩小散热面积与质量，但半导体芯片漏电功耗随温度指数上升，会大幅抵消高温散热减重收益。
> — 原文摘录，文字段落 1；证据 `digest-material-e3bd3a924f5a667c26f8f6b4e55f54bbec4b620f179d019b4a5592921feb3ba6-excerpt-1@1`

一手材料：

- Running orbital AI data centers hot: chip leakage matters as much as temperature tolerance · Jiawei Jing (Makuhari Development Corporation) · [原站](https://www.researchgate.net/publication/406874564) · [主体档案：Jiawei Jing](../entities/people/Jiawei%20Jing.md) · [本地原件](../../../raw/4f16432e5656295c62e186035d48d1d535625f7f586fb0712e6be7dbfccaaffb)
  材料版本 `digest-material-4f16432e5656295c62e186035d48d1d535625f7f586fb0712e6be7dbfccaaffb@1`；获取方式 `web_search_verified_primary`。
  > 2. Transistor Leakage Penalty vs. Thermal Tolerance: - Static transistor leakage power grows exponentially with rising silicon junction temperature: near 85 °C (median baseline), leakage power doubles roughly every 22 K. — 原文提取

归属与范围：已通过 search\_web 核验 ResearchGate 406874564 / Research Square DOI 10.21203/rs.3.rs-11473415 论文主体归属（Jiawei Jing，Makuhari Development Corporation，日本千叶）与全套核心定量指标（350–385 K 辐射面对应 117–174 °C 结温需求、85 °C 附近每 22 K 漏电翻倍、150 °C 理想零漏电减重 23.5% vs 现实漏电抵消 90% 后仅剩 2.6%、冷却温差 40 K 压缩至 25 K 净减重 8.0%），并与本库三篇太空算力档案交叉对账。

来源缺口：

- `unavailable`：受沙箱无外网直连及 ResearchGate / Research Square 全文抓取限制，未能下载 DOI 10.21203/rs.3.rs-11473415 完整 PDF；模型中太阳翼比功率（W/kg）、辐射器面密度（kg/m^2）及具体半导体工艺节点（FinFET/GAA 漏电拟合系数）逐式参数尚未核对。 [线索](https://www.researchgate.net/publication/406874564)
- `not_disclosed`：公开摘要未拆分逻辑芯片与 HBM 各自独立的静态漏电功率占比，亦未给出极端高漏电工艺下高温运行反转为「在轨总质量净增重」的临界拐点温度。 [线索](https://www.researchgate.net/publication/406874564)

[返回赛道总览](../赛道总览.md#digest-e3bd3a924f5a667c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
