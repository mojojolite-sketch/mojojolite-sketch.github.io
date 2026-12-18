---
title: "SemiAnalysis 2027–2030 AI 加速卡模型下修拆解：单芯功耗收敛、Nvidia 承压与 Broadcom 融资叠加层"
type: blog_digest
sector: "分布式计算"
source: "SemiAnalysis"
published_at: "2026-11-13"
raw_sha256: "58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc"
material_version: "digest-material-58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc@1"
origin_url: "https://semianalysis.com/institutional/revising-down-accelerator-demand-and-shipment-outlook-nvidia-bears-the-brunt/"
trigger_source: "SemiAnalysis"
trigger_url: "https://semianalysis.com/institutional/revising-down-accelerator-demand-and-shipment-outlook-nvidia-bears-the-brunt/"
trigger_title: "Revising Down Accelerator Demand and Shipment Outlook; Nvidia Bears the Brunt (SemiAnalysis Accelerator Model Update)"
user_comments: "收录这个"
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
secondary_topics: ["云厂扩张、CapEx与信贷"]
topic_confidence: 0.6481
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "press"
stack_claims: [{"layer_id": "silicon_memory_arch", "pattern_id": "custom_asic_tpu", "system": "2027-2030 AI 加速卡功耗上限收敛与 HBM4E/5 成本传导", "entity": "NVIDIA / Broadcom / AMD", "mechanism": "受制于可用电力上限，2029-2030 世代主动下压单颗系统功耗（Feynman 降至 4500 W、MI700 降至 6700 W、TPU v12i 降至 9000 W），HBM4/5 降价传导至 ASP。", "metric_or_tradeoff": "2030 年新增功耗削减 42.1 GW 中 60.6% 来自单芯功耗上限下调；Feynman ASP 降 29.3%-44.2%，TPU 降幅仅 2.4%-7.2%", "source_url": "https://semianalysis.com/institutional/revising-down-accelerator-demand-and-shipment-outlook-nvidia-bears-the-brunt/"}, {"layer_id": "capex_orbital_frontier", "pattern_id": "neocloud_rpo_take_or_pay", "system": "算力平台资产负债表融资叠加层（Financing Overlay）", "entity": "Broadcom / Anthropic / NVIDIA", "mechanism": "在债股双紧下，芯片商全案债权融资兜底能力与超大规模云厂承购成为核心筛选器，Anthropic 2138 亿美元算力承诺附带项目融资闭合或电网并网先决条件。", "metric_or_tradeoff": "Broadcom 靠全案融资仅降 11% 营收，MediaTek 因缺融资工具且 EMIB-T 良率风险被砍 Triggerfish 42% 销量", "source_url": "https://semianalysis.com/institutional/revising-down-accelerator-demand-and-shipment-outlook-nvidia-bears-the-brunt/"}, {"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "Anthropic 表后燃机锁定与电力许可滞后制约", "entity": "Anthropic", "mechanism": "因德州 Crusoe/Goodnight 延后及 Nexus 未获许可，700 MW TPU 推迟至 2028 年；Anthropic 自掏 47 亿美元担保电力设备并斥资 34 亿美元锁定 1.7 GW 卡特彼勒燃机。", "metric_or_tradeoff": "2028-2030 年可用电网容量约束将 2030E 全球新增算力功耗上限压低至 80.7 GW（较前版下修 34%）", "source_url": "https://semianalysis.com/institutional/revising-down-accelerator-demand-and-shipment-outlook-nvidia-bears-the-brunt/"}]
---

<a id="digest-58d10bf4e878d844"></a>
# SemiAnalysis 2027–2030 AI 加速卡模型下修拆解：单芯功耗收敛、Nvidia 承压与 Broadcom 融资叠加层

2026-11-13 · SemiAnalysis · 有来源缺口

[本地原件归档](../../../raw/58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc) · 固定材料版本 `digest-material-58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc@1` · [一手原站](https://semianalysis.com/institutional/revising-down-accelerator-demand-and-shipment-outlook-nvidia-bears-the-brunt/)

> [!IMPORTANT]
> 用户关注点（TG）：收录这个

## 观点

- 观点：SemiAnalysis 下修 2027–2030E 全球 AI 加速卡名义支出（-19% 至 -41%，2030E 降至 \$923B）与新增功耗（2030E -34% 至 80.7 GW），Nvidia 2030E 计算营收砍 66%，Broadcom ASIC 仅降 11%，Amazon Trainium 零下修。
- 定义：SemiAnalysis（Myron Xie、Ivan Chiam，2026-11-13）对比 11-02 版专有 Accelerator & HBM Model 的全面修订，映射 AI 算力从债务军备竞赛转向电力与融资质量筛选的拐点。
- 背景与归属：独立第三方付费研究（非 SEC 注册投顾），文末披露作者及附属基金可能持有相关公司头寸，远期降价与 ASIC 份额排序高度依赖专有假设。

## 三重下修动因、HBM 通缩传导与「量稳于价」

下修源于三因：Q3 前沿实验室净新增 ARR 放缓、债股收紧压缩缺云厂承购项目、以及美国中期选举「Blue Wave」致 5.8 GW 数据中心电力推迟（前两项为主导）。名义支出大砍很大程度来自 HBM 降价传导与 Nvidia 毛利率下压，，而不是物理出货坍塌：2026–2030E 逻辑硅片出货面积仅下修 17%（2030E 仍达 139k m²，五年增近 5.8 倍，Nvidia 占削减量 66%）；2030E HBM 位需求仅降 12% 至 9.6 EB。功耗端 2030E 削减 -42,065 MW 中，出货减少仅占 39.4%，主动下调单芯系统功耗上限（Feynman Next 12.2→6.0 kW、MI700 16.0→6.7 kW）占 60.6%。

![图 1：2022–2030E 全球 AI 加速卡资本开支修订对比（新版 vs 前版，十亿美元）](assets/semianalysis-accelerator-model-20261113/p04_fig01.png)
![图 2：SK hynix HBM 各世代 2027–2030 年单 Gb 价格变动（美元/Gb 与降幅百分比）](assets/semianalysis-accelerator-model-20261113/p04_fig02.png)
![图 3：Samsung HBM 各世代 2027–2030 年单 Gb 价格变动（美元/Gb 与变动百分比）](assets/semianalysis-accelerator-model-20261113/p04_fig03.png)
![图 4：Micron HBM 各世代 2027–2030 年单 Gb 价格变动（美元/Gb 与变动百分比）](assets/semianalysis-accelerator-model-20261113/p04_fig04.png)
![图 5：Nvidia、Broadcom 与 AMD 全系列加速卡 ASP 修订对比（美元与变动幅度）](assets/semianalysis-accelerator-model-20261113/p05_fig05.png)
![图 6：2026–2030E 逻辑硅片出货面积预测对比（千平方米，不含 HBM 与中介层）](assets/semianalysis-accelerator-model-20261113/p06_fig06.png)
![图 7：2026–2030E 全供应商 HBM 位需求预测对比（EB，1 EB = 10 亿 GB）](assets/semianalysis-accelerator-model-20261113/p06_fig07.png)
![图 8：2022–2030E 每年新增 AI 加速卡功耗需求修订对比（GW，滞后出货一个季度）](assets/semianalysis-accelerator-model-20261113/p07_fig08.png)
![图 9：2026–2030 年分平台加速卡功耗下修分解：总量变化 vs 出货量贡献 vs 单芯片功耗收敛（MW）](assets/semianalysis-accelerator-model-20261113/p07_fig09.png)
![图 10：2027–2030 年各主力芯片 SKU 综合系统功耗（All-in Chip Power）修订对比（W）](assets/semianalysis-accelerator-model-20261113/p08_fig10.png)

## 五大平台非对称洗牌与季度曲线

| 算力平台 | perf/TCO 与融资定位 | 2027–2030E 修订幅度 | 关键排产与客户博弈 |
| --- | --- | --- | --- |
| Nvidia | 实验室外围 + 长尾 Neocloud 与 RASA 敞口 | 计算营收砍 22%–66%；Feynman ASP 降 29.3%–44.2% | 2Q27 全公司峰值 \$146.90B 后下行至 4Q30 计算 \$66.99B |
| Broadcom | 顶级 perf/W + 全案债权融资兜底 | 2026–2030 汇总 ASIC 营收仅降 11% | OAI Gen 3 2030 上调 26%–56%，3Q30 单季冲至 \$83.26B |
| MediaTek | 无融资兜底 + EMIB-T 良率风险 | Triggerfish 生命周期砍 42%；3Q28–4Q29 营收降 9%–36% | Icefish 延至 2030 放量；ByteDance ASIC 零下修 |
| AMD | Meta/OAI 权证绑定 + Anthropic 优惠价 | 2027 功耗持平；2028–2030 营收降 29%–35% | 4Q26 提前拉货 MI400/MI450-MC，4Q30 稳扩至 \$22.63B |
| Amazon Trainium | 自建机房 + 低 BOM + 战略补贴 | 2027–2028 零下修（0 MW）；29–30 仅小修 | 2029 切 Trainium5 延寿，放缓 Trainium6 爬坡 |

![图 11：Nvidia 2026Q3–2030Q4 分 SKU 出货量、ASP 与数据中心计算营收预测表](assets/semianalysis-accelerator-model-20261113/p10_fig11.png)
![图 12：Broadcom 2027Q1–2030Q4 分客户 AI ASIC 出货量与营收预测表](assets/semianalysis-accelerator-model-20261113/p11_fig12.png)
![图 13：MediaTek 2026Q1–2030Q4 分项目 TPU 与 ByteDance ASIC 出货量及营收预测表](assets/semianalysis-accelerator-model-20261113/p13_fig13.png)
![图 14：AMD 2026Q1–2030Q4 分代际 MI 系列 GPU 与 Thunderball 出货量及营收预测表](assets/semianalysis-accelerator-model-20261113/p14_fig14.png)

## 交叉核查与口径边界

本工作台核查确认 GW/MW 跨表精确自洽，且与站内 Anthropic S-1/A（\$8,954 亿算力承诺中 \$2,138 亿附融资/并网先决条件、直租重签 Broadcom/GCP/AWS）及 AI CDS 信贷收紧实况高度咬合；但模型单边压低 Nvidia（Feynman Ultra ASP 腰斩 44.2%）并隐含 Broadcom OAI Gen 3 零良率延误的完美执行假设。本工作台推断，其 2029–2030 年 ASIC 替代斜率应作高斜率情景测试，而不是既定终局。

---

## 原文摘录与一手信源存证

> We revise down our forecast of AI chip/server shipments, spend, and power demand across our forecast horizon, with forecasts more significantly impacted from 2028 to 2030. This is via a combination of lower volumes, pricing reductions, and moderating power-per chip assumptions for future accelerator programs in 2029 and 2030.
> — 原文摘录，PDF p.2；证据 `digest-material-58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc-excerpt-1@3`

> These reductions will not flow down uniformly to chip platforms and suppliers. Our framework here is that customers will continue to prioritize chips that offer the best perf/TCO and perf/W, with a financing overlay on top, and platforms that rank worst on these metrics will see disproportionate cuts. The result is Nvidia is impacted the most, with the majority of the spending reduction.
> — 原文摘录，PDF p.3；证据 `digest-material-58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc-excerpt-2@3`

> We reduce Nvidia shipments significantly by 22%/39%/56%/66% on a compute revenue basis in 2027E/2028E/2029E/2030E and 14%/35%/50%/59% on an all-in power basis. We also reduce ASP assumptions beyond the HBM cost adjustment for Feynman and beyond, as we believe Nvidia will need to accept lower margins to maintain competitiveness with other programs.
> — 原文摘录，PDF p.8；证据 `digest-material-58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc-excerpt-3@3`

一手材料：

- Revising Down Accelerator Demand and Shipment Outlook; Nvidia Bears the Brunt (SemiAnalysis Accelerator Model Update) · SemiAnalysis · [原站](https://semianalysis.com/institutional/revising-down-accelerator-demand-and-shipment-outlook-nvidia-bears-the-brunt/) · [主体档案：SemiAnalysis](../entities/companies/SemiAnalysis.md) / [主体档案：Myron Xie](../entities/people/Myron%20Xie.md) · [本地原件](../../../raw/58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc)
  材料版本 `digest-material-58d10bf4e878d844843388507a45180d60bfd83245bd6707e6cb7863198241dc@2`；获取方式 `tg_pdf_attachment`。
  > We revise down our forecast of AI chip/server shipments, spend, and power demand across our forecast horizon, with forecasts more significantly impacted from 2028 to 2030. This is via a combination of lower volumes, pricing reductions, and moderating power-per chip assumptions for future accelerator programs in 2029 and 2030. — PDF p.2
  > These reductions will not flow down uniformly to chip platforms and suppliers. Our framework here is that customers will continue to prioritize chips that offer the best perf/TCO and perf/W, with a financing overlay on top, and platforms that rank worst on these metrics will see disproportionate cuts. The result is Nvidia is impacted the most, with the majority of the spending reduction. — PDF p.3

归属与范围：一手来源已锚定用户通过 Telegram 转发的 SemiAnalysis Institutional（2026-11-13）《Revising Down Accelerator Demand and Shipment Outlook; Nvidia Bears the Brunt》19 页完整付费墙原件 PDF（含正文与 14 张 Accelerator & HBM Model 预测表图），同步关联原站链接并登记作者 Myron Xie 与机构 SemiAnalysis 入口；因交互式 Excel 模型文件（Download Model）及正文超链接引用的多份姊妹付费研报未附于本次 PDF 且受付费墙与离线沙箱隔离限制，显式登记 not\_disclosed 与 unavailable 缺口。

来源缺口：

- `not_disclosed`：正文第 1 与第 14 页标注的交互式 Excel 模型（Download Model）未随 PDF 附带，导致各芯片平台逐季 BOM 成本拆分、HBM 供需平衡参数以及配套 Datacenter Model / ODM Model 的具体机房级排期明细暂未公开。 [线索](https://semianalysis.com/accelerator-hbm-model/)
- `unavailable`：正文引用并超链接指向的姊妹付费研报与配套模型——《ARR Is Not Enough to Sustain the Full Buildout》（2026-11-10）、《Trouble in Paradise: Framing the AI Debt Market》、《Elections Post-Mortem: SpaceX in Pain, 5.8GW Delayed》（含《US Midterm Impact: How the Blue Wave Hits the Datacenter Buildout》）及配套《Memory Model Update》（Accelerator & HBM / AI Cloud & TCO Model）——受机构付费墙及沙箱网络隔离限制尚未抓取归档。 [线索](https://semianalysis.com/institutional/arr-is-not-enough-to-sustain-the-full-buildout/)

[返回赛道总览](../赛道总览.md#digest-58d10bf4e878d844) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
