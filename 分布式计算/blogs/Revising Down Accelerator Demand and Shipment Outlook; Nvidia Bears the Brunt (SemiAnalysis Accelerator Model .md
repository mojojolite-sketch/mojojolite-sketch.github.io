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
- 观点：==SemiAnalysis下修2027–2030E全球AI加速卡名义支出19%至41%（2030E降至\$923B）==与新增功耗（2030E降34%至80.7 GW），Nvidia 2030E计算营收砍66%，Broadcom ASIC仅降11%，Amazon Trainium零下修。
- 定义：独立半导体研究机构SemiAnalysis（Myron Xie、Ivan Chiam于2026年11月13日发布）对比11月2日版专有Accelerator & HBM Model的全面修订（题为Revising Down Accelerator Demand and Shipment Outlook; Nvidia Bears the Brunt），映射AI基建从债务军备竞赛转向电力与融资质量筛选的拐点。
- 背景与归属：第三方付费机构研究（非SEC注册投资顾问），文末披露作者及附属投资实体可能持有相关公司头寸，远期降价与ASIC替代斜率高度依赖专有模型假设。

## 触发起因与主体业务锚定
2026年11月13日，SemiAnalysis罕见发布大幅度模型下修，直指市场此前按线性外推编制的2027至2030年AI算力资本开支预测已脱离现实约束。此次下修（Down Accelerator Demand与Shipment Outlook，即对加速卡需求与出货前景的系统性调降）由三股力量共同触发：首先，2026年第三季度前沿大模型实验室净新增年化经常性收入（ARR）增速放缓，倒逼生态重估总词元收入对算力折旧的覆盖能力；其次，债市与股市同步收紧，缺乏超大规模云厂商（Hyperscaler）承购担保的数据中心（Datacenter，指承载高密度AI集群的土地、电力与土建机房壳体）与算力融资项目面临信用冻结；第三，美国中期选举出现「Blue Wave」结果，导致原定2027下半年至2028上半年投运的5.8 GW美国数据中心电力审批推迟（前两项为主导诱因）。

在主体业务定位与冲击传导上，模型引入了「每瓦/每美元性能（perf/W、perf/TCO）叠加全案融资兜底能力」的双重筛网，导致五大算力平台遭遇高度非对称的分化。作为通用GPU霸主，英伟达（Nvidia，承受本轮下修最大冲击，即Nvidia Bears the Brunt）由于在前沿实验室多平台堆栈中居于边际位置，且对长尾新兴云（Neocloud）敞口最高，其未来旗舰架构费曼（Feynman，英伟达继Rubin之后的新一代AI GPU架构及Ultra/Next衍生代际）被迫同时承受出货砍单与毛利率压缩。定制芯片巨头博通（Broadcom，主导谷歌TPU、OpenAI与Anthropic高端AI ASIC设计并具备债权融资背书能力）凭借顶级能耗比与全案融资兜底，成为本轮下修中最抗跌的赢家。联发科（MediaTek，台湾IC设计大厂，承接谷歌TPU v9/v10及字节跳动ASIC设计，但不替客户采购HBM且缺乏整站融资兜底）则因融资短板与封装良率风险遭遇大幅砍单。AMD依托Meta与OpenAI认股权证绑定及Anthropic优惠定价稳住中盘；亚马逊自研Trainium则凭借自有数据中心管线、低物料成本（BOM）与战略补贴实现近两年零下修。未披露口径方面，模型未公开各云厂具体单卡协议折扣与债务利率阈值，且明确声明下修幅度不计入黄仁勋辞任CEO带来的额外管理层过渡下行风险。

本轮模型重构的财务与物理传导可提炼为三条因果链：
- 前沿实验室Q3净新增ARR放缓叠加无云厂承购项目融资冻结 → 算力需求从全面扩张转向perf/TCO与融资兜底筛选 → ==Nvidia 2027–2030E计算营收被砍22%至66%，Broadcom ASIC汇总仅降11%==
- HBM供需趋缓触发内存降价并叠加Nvidia主动让利 → 名义资本开支2030E骤降41%至\$923B → ==逻辑硅片出货面积仅降17%（2030E仍达139k m²、五年增近5.8倍），HBM位需求仅降12%至9.6 EB==
- 电网容量成为硬约束迫使芯片路线图压降单芯功耗上限 → 2030E削减-42,065 MW中单芯功耗收敛占60.6%（出货减少仅占39.4%） → ==Feynman Next由12.2 kW降至6.0 kW、MI700由16.0 kW降至6.7 kW==

## HBM通缩传导、硅片「量稳于价」与功耗收敛
拆解名义支出大砍的内部结构可见，2027至2030年资本开支下修很大程度上源于HBM高带宽内存价格通缩向BOM成本的传导，以及英伟达从Feynman世代起被迫下调加价率以应对竞争，物理硅片与存储位需求的扩张趋势依然稳健。具体来看，2026至2030E全球逻辑硅片出货面积（不含HBM与中介层）仅下修17%，2030E仍达139千平方米，五年累计增长近5.8倍（其中英伟达独自承担了66%的面积削减量）；全供应商HBM位需求2030E仅微降12%至9.6 EB（1 EB等于10亿GB）。在电力需求侧，2030E新增加速卡功耗下修34%至80.7 GW（总计削减42,065 MW），但其中60.6%来自芯片路线图主动收敛单芯系统综合功耗（All-in Chip Power），出货量减少仅贡献39.4%，使得修订后的部署规模能够匹配全球（除中国外）2027至2029年的实际电网供给上限。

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

## 五大平台非对称洗牌与季度排产曲线
分平台细项修订清晰勾勒出2026至2030年的产业链重新排位。英伟达在2027E至2030E计算营收分别下调22%、39%、56%、66%（功耗口径下调14%、35%、50%、59%），降幅覆盖GPU、Groq LPU与独立CPU；Feynman均价由\$110k降至\$78k（降29.3%），Feynman Ultra由\$175k降至\$98k（降44.2%），Feynman Next由\$191k降至\$118k。叠加长尾Neocloud信用脆弱性及RASA法案拟将远程调用GPU纳入出口管制的合规阴影，英伟达全公司单季营收在2Q27触及\$146.90B峰值后回落，4Q30数据中心计算营收收于\$66.99B。短期排产上，3Q26约10万颗Vera Rubin L6主板推迟至4Q26（2026全年约98万颗不变），3Q26由额外13万颗GB300填补，4Q26则削减26万颗GB300与15万颗H200，对应3Q26总营收\$109.1B、4Q26总营收\$125.3B；此外ODM模型同步削减微软2027年200台Vera Rubin机架订单。

博通2026至2030年汇总ASIC营收仅微降11%，且主因HBM降价传导。其三大支柱项目（谷歌TPU、OpenAI、Anthropic）兼具高能耗比与债权融资背书：OpenAI项目虽在2029年削减1 GW二代Serrano，但2030年三代Gen 3大幅上调26%至56%，推动博通3Q30单季ASIC营收冲至\$83.26B；Anthropic的700 MW TPU因德州机房暂停（Crusoe/Goodnight推迟275 MW、Nexus Hubbard 330 MW未获批）由2027年顺延至2028年，初创芯片MatX需求亦被调减。联发科因不代采HBM，营收变动纯粹反映砍单：受EMIB-T封装良率风险影响，TPU v9（Humufish）2028至2029年生命周期削减47万颗；面向Anthropic外售的TPU v9i（Triggerfish）因缺融资兜底被砍42%，致3Q28至4Q29营收降9%至36%，后续TPU v10t（Icefish）放量顺延至2030年，仅ByteDance ASIC保持零下修。AMD凭借Meta与OpenAI认股权证及Anthropic优惠价守住推理性价比第二顺位，2027年功耗持平（营收降11%），2028至2030E营收降29%、35%、32%（功耗降23%、55%、57%），且4Q26提前拉货2.5万颗MI400与3万颗Meta定制MI450-MC，4Q30稳步扩至\$22.63B。亚马逊Trainium在2027至2028年保持0 MW零下修，2029年将Trainium4切换至Trainium5延寿并放缓Trainium6爬坡。

| 算力平台 | perf/TCO 与融资定位 | 2027–2030E 修订幅度 | 关键排产与客户博弈 |
| --- | --- | --- | --- |
| Nvidia | 实验室边际平台 + 长尾 Neocloud 与 RASA 敞口 | 计算营收砍 22%–66%；Feynman ASP 降 29.3%–44.2% | 2Q27 全公司峰值 \$146.90B 后下行至 4Q30 计算 \$66.99B |
| Broadcom | 顶级 perf/W + 全案债权融资兜底 | 2026–2030 汇总 ASIC 营收仅降 11% | OAI Gen 3 2030 上调 26%–56%，3Q30 单季冲至 \$83.26B |
| MediaTek | 无融资兜底 + EMIB-T 良率风险 | Triggerfish 生命周期砍 42%；3Q28–4Q29 营收降 9%–36% | Icefish 延至 2030 放量；ByteDance ASIC 零下修 |
| AMD | Meta/OAI 权证绑定 + Anthropic 优惠价 | 2027 功耗持平；2028–2030 营收降 29%–35% | 4Q26 提前拉货 MI400/MI450-MC，4Q30 稳扩至 \$22.63B |
| Amazon Trainium | 自建机房 + 低 BOM + 战略补贴 | 2027–2028 零下修（0 MW）；29–30 仅小修 | 2029 切 Trainium5 延寿，放缓 Trainium6 爬坡 |

![图 11：Nvidia 2026Q3–2030Q4 分 SKU 出货量、ASP 与数据中心计算营收预测表](assets/semianalysis-accelerator-model-20261113/p10_fig11.png)
![图 12：Broadcom 2027Q1–2030Q4 分客户 AI ASIC 出货量与营收预测表](assets/semianalysis-accelerator-model-20261113/p11_fig12.png)
![图 13：MediaTek 2026Q1–2030Q4 分项目 TPU 与 ByteDance ASIC 出货量及营收预测表](assets/semianalysis-accelerator-model-20261113/p13_fig13.png)
![图 14：AMD 2026Q1–2030Q4 分代际 MI 系列 GPU 与 Thunderball 出货量及营收预测表](assets/semianalysis-accelerator-model-20261113/p14_fig14.png)

## 交叉核查与口径边界
本工作台核查确认，上述GW与MW功耗拆分在跨表核算上完全自洽，且与Anthropic S-1/A披露的\$8,954亿算力承诺（其中\$2,138亿附带融资与并网先决条件，并优先直租重签Broadcom、GCP与AWS）及AI信用违约互换（CDS）收紧的真实市场动态高度咬合；此外模型同步将TPU v9i（Whalefish）更名为TPU v8i Max，并将B300 1200W TDP调整为1100W（综合系统功耗不变）。需警惕两处模型假设偏置：报告单边压低英伟达远期定价（假设Feynman Ultra ASP大幅削减44.2%），同时对博通OpenAI Gen 3隐含了零良率延误的完美执行假设。本工作台推断，该报告2029至2030年的ASIC替代斜率宜作为高斜率压力情景测试参考，不宜直接视作不可逆的产业终局。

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
