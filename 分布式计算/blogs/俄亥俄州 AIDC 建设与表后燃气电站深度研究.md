---
title: "俄亥俄州 AIDC 建设与表后燃气电站深度研究"
type: blog_digest
sector: "分布式计算"
source: "WNT Energy Research (Tony Hwong) · 加村Energy这些事"
published_at: "2026-12-04"
raw_sha256: "80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af"
material_version: "digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af@1"
origin_url: "https://mp.weixin.qq.com/s/3hXTJQopGHE5qUK-3G0rLw"
trigger_source: "加村Energy这些事"
trigger_url: "https://mp.weixin.qq.com/s/3hXTJQopGHE5qUK-3G0rLw"
user_comments: "尽量收录完整哈"
status: "processed_with_gaps"
primary_topic: "供电、燃机与并网基建"
topic_confidence: 0.9559
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "press"
stack_claims: [{"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "俄亥俄州模块化表后燃气电站与多机混编架构", "entity": "PowerConneX / Advanced Power / Williams / SB Energy", "mechanism": "采用 15–65 MW 档航改燃机、中型简单循环及大缸径往复式内燃机多机并联，配合 1,040 MW 构网型 BESS、DLN+SCR（NOx 2.0 ppmvd）及直连州际干线绕开 LDC 与 PJM 排队。", "metric_or_tradeoff": "全州已批数据中心 BTM 达 3,486 MW 净出力；受限于哥伦布仅 180 名机械安装工与中部 93.8% PM2.5 占标，2030 基准交付 7–9 GW。", "source_url": "https://mp.weixin.qq.com/s/3hXTJQopGHE5qUK-3G0rLw"}, {"layer_id": "power_grid_generation", "pattern_id": "utility_grid_fast_tariff", "system": "AEP Ohio 专项电价与 PJM 容量短缺/EIT 通道", "entity": "AEP Ohio / PJM Interconnection", "mechanism": "PUCO 批准 AEP Ohio 实施高抵押、4 年爬坡最低需量及 8–12 年长约专项电价清洗投机排队；PJM 2028/29 BRA 缺口触及价格上限并设 EIT 通道。", "metric_or_tradeoff": "AEP 签约 17,861 MW 远超 8–10.5 GW 峰荷，PJM 2028/29 缺口 6,831.3 MW 按 325 美元/MW-日出清；EIT 三年 COD 门槛难解新建燃机。", "source_url": "https://www.aepohio.com/company/news/view?releaseID=10753"}, {"layer_id": "thermal_cooling_facility", "pattern_id": "ultrapure_water_closed_loop", "system": "ASHRAE 5A 温带气候闭式冷却与零工艺水耗 BTM", "entity": "Vantage Data Centers / EdgeConneX / SB Energy", "mechanism": "利用哥伦布温带干湿球条件提升 Free Cooling 时数并保住燃机夏季出力，叠加简单循环/往复机或闭式干冷使电厂与机房工艺水耗压至千至数万加仑/日。", "metric_or_tradeoff": "Ashville 耗水仅 1,400 gpd、Fairfield 50,400 gpd（对比湿冷 CCGT 10–25 MGD）；若改湿冷则在内陆小支流触及旱季稀释与 NPDES 约束。", "source_url": "https://ohiochamberfoundation.com/wp-content/uploads/Ohio-Water-Readiness_6-8-26.pdf"}, {"layer_id": "capex_orbital_frontier", "pattern_id": "project_finance_credit_hedging", "system": "PORTS-Pike 工程—担保—设备预付款收敛结构", "entity": "SB Energy / SoftBank Group / NVIDIA", "mechanism": "以 AEP 首期 765 kV N-1 送电能力（3,066 MW）叠加厂内 PORTS EC I 1.6 GW 保证出力匹配前 9 栋 4,248 MW-IT 担保边界，并主动核销无电网支撑槽位。", "metric_or_tradeoff": "SB7 确认 37.3 亿美元调整损失（换最高 21 亿美元返利），将留存 66 亿美元预付款中的 85%（56 亿美元）集中锚定 PORTS-Pike 回款。", "source_url": "https://www.sec.gov/Archives/edgar/data/2133037/000162828026059639/sbenergy-sx1.htm"}]
---

<a id="digest-80a5c795f630f5a9"></a>
# 俄亥俄州 AIDC 建设与表后燃气电站深度研究

2026-12-04 · WNT Energy Research (Tony Hwong) · 加村Energy这些事 · 有来源缺口

[本地原件归档](../../../raw/80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af) · 固定材料版本 `digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af@1` · [一手原站](https://mp.weixin.qq.com/s/3hXTJQopGHE5qUK-3G0rLw)

> [!IMPORTANT]
> 用户关注点（TG）：尽量收录完整哈

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==俄亥俄州 AIDC 与表后燃气供电（BTM）架构（核心定义）==：指面向 AI 数据中心（AIDC）高密度算力负荷，以场内自建天然气燃气轮机、往复式内燃机及固体氧化物燃料电池（SOFC）形成独立或半独立表后供电系统，绕开 PJM 主网 4 年以上并网排队与 AEP Ohio 大负荷担保门槛的能源交付路径，旨在解决美东—中西部算力外溢期的物理上电时序缺口。
- 背景与归属：本报告原始出处为工程研究机构 WNT Energy Research（母体为加拿大温哥华能源开发与工程咨询机构 [WNT Energy Inc.](https://www.wntenergy.ca/)）于 2026 年 11 月编制、CTO Tony Hwong（Tony老师傅）于 2026-12-04 公开释放的中文原创行业深度研究长稿，数据截止 2026-11-27（涵盖 2026-11-19 OPSB 同日裁决及最新 EIA、BLS、PJM 与 Ohio EPA 数据）。核心数据交叉锚定 [AEP Ohio 2026-02-13 向 PUCO 提交的负荷更新](https://www.aepohio.com/company/news/view?releaseID=10753)、[Ohio Chamber Foundation 2026-06 水资源报告](https://ohiochamberfoundation.com/wp-content/uploads/Ohio-Water-Readiness_6-8-26.pdf)、[U.S. EIA 俄亥俄天然气产销统计](https://www.eia.gov/dnav/ng/hist/n9050oh2m.htm)、[SB Energy Form S-1/A](https://www.sec.gov/Archives/edgar/data/2133037/000162828026059639/sbenergy-sx1.htm)、[SoftBank Group 2026-09-02 官方公告](https://group.softbank/en/news/press/20260902)、PJM 2028/2029 BRA 报告、FERC ER27-126-000、OPSB 裁决案卷（26-0196/26-0160/26-0746/26-1070/26-0426/26-0361/26-0627）、Ohio EPA PTI 草案及 BLS OEWS/CES 统计。
- 核心实证与边界：
  - 量化实证与监管结果：2026-11-19 俄亥俄电力选址委员会（OPSB）以 7:0 全票同日核准 Ashville（800 MW 净出力）与 Fairfield（1,350 MW 净出力 + 1,040 MW BESS）两座纯表后燃气电站，推动全州已批数据中心 BTM 燃气净出力从约 1.34 GW（1,336 MW）跃升至 3.49 GW（3,486 MW），OPSB 全口径已发证 >=50 MW BTM 达 4,520.7 MW（含非数据中心工业项目 961.8 MW）。全州数据中心总管线由 2026 年 8 月的 178 项 / 24.20 GW（运行 3.56 GW）扩至 10 月的 265 项 / 29.41 GW（运行 4.14 GW），截至 11-04 开发中园区在建转化率达 41%（20/49），仅次于北弗吉尼亚（47%），领先德州（32%）与佐治亚（24%）。电网侧，AEP Ohio 截至 2026-02-12 累计签约数据中心 ESA 达 17,861 MW（远超历史系统峰荷 8,000–10,500 MW），PJM 2028/2029 BRA 可靠容量较目标短缺 6,831.3 MW UCAP 并按 \$325.00/MW-日上限出清。但真实交付受四重约束阶梯制约：哥伦布熟练机械安装工仅 180 人（全州锅炉工 300 人）、Fairfield 模拟 PM2.5 年均累积达 8.43764 µg/m³（占 9.0 µg/m³ 联邦标准 93.8%，最终指定大限 2027-02-06）、2027-01-11 新州长 Amy Acton 就职后可重组 OPSB 7 席中的 5 席，以及跨州确定性输气管网扩容节奏；2030 年基准情景累计投运预计 7–9 GW（保守 4–5 GW、进取 12–15 GW，相对 25–29 GW 规划净兑现率 25%–35%）。
  - 实证与资料边界：CleanView 商业数据库（2026-08/10/11 快照）、WNT 内部供气/技工工作底稿及评估模型属未公开底表；OPSB 11-19 两案尚处截至约 2026-12-19 的 30 天法定复议窗内，Ashville 空气施工许可 A0081870 仍为 Pending 且 REX 175,000 Dth/d 输气支线大概率落入 2027 年新 OPSB 审查；SB Energy PORTS-Pike 77 台 GE Vernova 燃机清单中仅 48 台航改机（1,549.01 MW MFO）进入实质审查，其 S-1 明确披露 9.2 GW 规划电厂尚未融资、建设或签约。

> 口径与利益披露：本报告属于中文原创工程与能源市场深度研究，作者所属 WNT Energy Inc. 于 2026-09-15 与东方汽轮机签署了加拿大市场 50 Hz Dongfang G50 燃气轮机推广协议，其在实操建议中对 40–65 MW 档燃机及 OEM 一体化交付的偏好带有工程服务商与设备合作方的商业视角；监管案卷、EIA、BLS 与 PJM 口径均为客观官方统计或公开申报。

### 一、核心机制与关键数据

![机制横向对比：德克萨斯 vs 弗吉尼亚 vs 俄亥俄](assets/auto_80a5c795_matrix.svg)

#### 1. 全州 AIDC 与表后燃气电站核心定量坐标

- 供电矛盾由电价转向物理上电时序：PJM 2027/2028 与 2028/2029 连续两次基本残余拍卖（BRA）跌破 20% 目标备用率（IRM）并触发价格上限，表前并网排队拉长至 4 年以上；叠加 AEP Ohio 签约负荷远超峰荷，推动超大规模云厂与托管商转向强锚定租户绑定的表后燃气自备供电（BTM）。
- 全州核心评估指标速览（报告表 1 核验基准）：

| 评估维度 | 关键基准指标（核验值） | 数据口径与来源 | 对 2027–2030 开发的核心含义 |
| :--- | :--- | :--- | :--- |
| 全州 AIDC 总盘 | 2026-08：178 项 / 24.20 GW（运行 3.56 GW）；2026-10：265 项 / 29.41 GW（运行 4.14 GW） | CleanView 2026-08 & 2026-10 快照【事实】 | 规划/运行比 5.6x–6.1x；Licking + Franklin 占在运容量的 82.8% |
| 在建项目转化率 | 全州 49 个开发中园区：20 个在建（41%）、29 个规划 | CleanView 2026-11-04 园区级去重快照【事实】 | 仅次于北弗吉尼亚（47%），领先德州（32%）与佐治亚（24%） |
| 数据中心 BTM 燃气盘 | 已批/在建/在运：8 项 3,486 MW（约 3.5 GW）；在审待批：2 项 950 MW（Neo 500 + PCX III 450） | CleanView 11-25 & OPSB 11-20 核准统计【事实】 | OPSB 全口径已发证 BTM 达 4,520.7 MW（含非 DC 工业 961.8 MW） |
| 电网与容量缺口 | AEP Ohio 签约 DC 17,861 MW vs 峰荷 8–10.5 GW；PJM 2028/29 BRA 缺口 6,831 MW @ \$325/MW-日 | AEP Ohio 2026-02 & PJM 2026-07 官方报告【事实】 | 高额担保与长排队周期倒逼云商与托管商采用 BTM 供电 |
| 气源与管网能力 | 俄州产气 5.88 Bcf/d（2026.1–8），发电用气 1.51 Bcf/d；TCO ASP 拟 2030 扩建 +0.8 Bcf/d | EIA 原始报表 & TC Energy 开放季【事实】 | 本土分子总量充裕，但 Rover >90% 满载，痛点在于确定性支线审批 |
| 大气与政局窗口 | Fairfield PM2.5 累积占标 93.8%（年均）/ 90.9%（24h）；联邦指定大限 2027-02-06；新州长 2027-01-11 就职 | Ohio EPA 草案 PTI P0140492 & 选务/OPSB【事实】 | 中部俄州空气余量不足 10%，2027 年初政局切换后纯燃气新案从严 |
| 施工技工瓶颈 | 哥伦布电工 7,210、管工 3,060、机械安装工 180 人；全州锅炉工 300 人；建筑就业同比 +17.0% | BLS OEWS 2025-05 & CES 2026-09 原始数据【事实】 | 叠加 Intel 爬坡至 ~4,000 人，中部俄州本地技工年投运上限仅 1.0–1.5 GW |
| 2030 BTM 情景预测 | 保守 4–5 GW / 基准 7–9 GW / 进取 12–15 GW | 报告情景模型测算【分析】 | 相对于 25–29 GW 账面规划，全州真实兑现率预计落在 25%–35% |

#### 2. 自然禀赋、水气供应、电网规则、政局转向与大气/人力硬约束

- 区位与气候双侧能效增益：哥伦布都市区在《Site Selection》北美科技枢纽指数列第 10 位，集中全州 95% 以上数据中心容量，属 ASHRAE 气候区 5A（温带大陆性气候）。对比服务器推荐运行温度 10–30°C，全美数据中心平均水利用效率（WUE）为 1.8 L/kWh，大型托管与云厂实测降至 0.2–1.15 L/kWh（均值 0.45 L/kWh）；自然冷却/经济器 WUE 为 0.001–1.5 L/kWh，直接液冷（传热密度 202 W/cm²，对比风冷 37 W/cm²）低至 0.001–0.45 L/kWh。相对西德州（ERCOT West）夏季常态 40°C 以上高温，俄亥俄在算力端减少机械制冷小时数并降低开放式蒸发冷却水耗；在发电端，燃机 ISO 基准为 15°C（59°F），环境温度每升 1°C 简单循环出力衰减 0.5%–0.9%，西德州 40°C+ 峰值下未配进气冷却的燃机可较 ISO 降额 15%–25%，俄亥俄温和夏季显著保住了航改与简单循环夏季出力。
- 水文资源总量充裕与工艺路线分化（报告表 2）：据 [Ohio Chamber 2026-06《水资源报告》](https://ohiochamberfoundation.com/wp-content/uploads/Ohio-Water-Readiness_6-8-26.pdf)，哥伦布走廊 Upper Scioto HUC-8 流域可用水资源超 10,700 MGD（Scioto 地表径流占 94%、年径流超 4 万亿加仑，地下水 189,000 MG 占 4%，水库蓄水 90,000 MG 占 2%）。2030 年哥伦布走廊由 ~1.9 GW 增至 10–15 GW 时，DC 直接耗水在低/基/高情景下仅 5.1 / 28.8 / 43.7 MGD（占可用资源 0.25%–0.5%，区域总取水 300–400 MGD 低于 5%）；辛辛那提–代顿对照区拥有地下水 4,000 MGD 与地表水 >600,000 MGD（2030 年 DC 直接需水 0.1 / 2.2 / 3.5 MGD，最坏配套发电 ~5 MGD）。全州 85% 以上燃气电厂采用燃机，平均耗水仅 ~200 gal/MWh（对比煤电与常规核电 950 gal/MWh）：Fairfield 1,350 MW SCGT 电站耗水 50,400 gpd（废水 20,160 gpd）+ Vantage OH2 闭式冷却 15,000 gpd（Vantage 出资至多 \$5,000 万升级 Millersport 市政供水）；Ashville 800 MW 往复式与航改混编电站运行耗水仅 ~1,400 gpd（消防均值 ~3,700 gpd，第 43 条约定初始上限 50,000 gpd）。局部边界在于：Upper Scioto 每十年约经历 75 周 D0 偏旱与 34 周 D1 中旱（2024 秋曾启用备用水库），取水超 100,000 gpd 须向 ODNR 申报（ORC §1521.16），若改建湿冷吉瓦级 CCGT 则单厂需水跳升至 10–25 MGD 并触发低流量稀释与 Ohio EPA NPDES 直排制约。
- 天然气资源底座、干线格局与耗气换算（报告表 3）：据 [EIA `N9050OH2` 原始统计](https://www.eia.gov/dnav/ng/hist/n9050oh2m.htm) 及 `N3045OH2a`，俄亥俄州商品产量 2019 年达峰 2,651,631 MMcf（~7.26 Bcf/d），2025 年为 2,100,726 MMcf（~5.76 Bcf/d），2026 年 1–8 月累计 1,429,173 MMcf（日均 ~5.88 Bcf/d，8 月达 6.04 Bcf/d）；2025 年全州终端交付 1,373,756 MMcf（~3.76 Bcf/d），其中发电用气 552,057 MMcf（~1.51 Bcf/d）、工业 332,749 MMcf、居民 298,791 MMcf、商业 188,843 MMcf，全州长期产销盈余 ~2 Bcf/d。阿巴拉契亚产区稳定在 34–36 Bcf/d（2026-03 单周曾达 38.7 Bcf/d），但 EQT CFO 于 2026-02-23 提示俄州 Utica 干气优质资源 2030 年后将步入衰减。当前卡点不在分子总量，而在确定性（Firm）干线余量与绕开地方配气公司（LDC）直连干线的短支线 OPSB 许可（耗时 6–12 个月）：

| 州际干线 / 扩建项目 | 运营方 | 核定运力 / 扩建规模 | 现状、关键制约与项目绑定 |
| :--- | :--- | :--- | :--- |
| Rover Pipeline | Energy Transfer | 二期 3.25 Bcf/d | 常年利用率 >90%，剩余可分配确定性空间极少 |
| Rockies Express (REX) Zone 3 | Tallgrass | 东向西 2.6 Bcf/d（2017 口径） | 2024 年 MVP 投运后现季节性余量；正为 Ashville 建 ≤175,000 Dth/d 支线（须另报 OPSB） |
| Columbia Gas (TCO) / Leach Xpress | TC Energy | Leach Xpress 1.5 Bcf/d；ASP +0.8 Bcf/d（可扩至 2.0） | ASP 投资 \$15 亿专供发电，目标 2030 年投运；预测俄州用气十年增 >30% |
| Texas Eastern / NEXUS | Enbridge / DTE | NEXUS 1.5 Bcf/d；Texas Eastern 穿越中部 | Texas Eastern 穿越 Fairfield 县；Fairfield 电站接驳管线 <500 英尺 |
| EQT Clarington Connector | EQT | 400 MMcf/d（上调 33%） | 将宾州气源引入俄亥俄，直供数据中心与干线互联 |
| Borealis / TC Crossroads | Boardwalk / TC Energy | Borealis 2.0 Bcf/d；Crossroads +1.5 Bcf/d | 处于早期或非约束性阶段（目标 2030 Q4 或延后），受上游 Rover 运力及跨州环评制约 |

- 耗气强度与中部供气天花板：按 HHV 1,037 Btu/cf 与 N+x 冗余后 85% 综合负荷率折算，简单循环燃机（净热耗率 10.4 MMBtu/MWh；Fairfield 草案 PTI 实测 10.45 MMBtu/MWh）满负荷耗气 0.241 Bcf/d/GW、85% 负荷为 0.205 Bcf/d/GW；往复式内燃机（8.6 MMBtu/MWh）85% 负荷耗气 0.169 Bcf/d/GW（Ashville 175,000 Dth/d REX 支线按 9.0 MMBtu/MWh 折算恰可支撑 ~810 MW）；F/H 级 CCGT（6.8 MMBtu/MWh）85% 负荷仅耗 0.134 Bcf/d/GW（同等气量可撑装机高出 ~53%）。据此测算，2027–2030 年中部俄州在保守（新增发电用气 0.6–0.8 Bcf/d）、基准（1.2–1.6 Bcf/d）与进取（2.5–3.0 Bcf/d）供气情景下，分别对应支撑 3–4 GW、6–8 GW 与 12–15 GW 简单循环/往复式装机。
- AEP Ohio 专项电价倒逼与 PJM 容量/并网规则（可对照本库已有导读 [PJM Files "Fast Energization" Tariff Overhaul (FERC Docket ER27-531-000) and 50 MW Ride-Through Standards](PJM%20Files%20_Fast%20Energization_%20Tariff%20Overhaul%20%28FERC%20Docket%20ER27-531-000%29%20and%2050%20MW%20Ride-Through%20Standards.md)）：[AEP Ohio 2026-02-13 向 PUCO 报告](https://www.aepohio.com/company/news/view?releaseID=10753) 显示，截至 2026-02-12 已签约数据中心 ESA 达 17,861 MW（PUCO 2025 年夏批复 Data Center Tariff 前签约 12,219 MW + 新电价下 5,642 MW，分批投运至 2035 年；原申请 >30,000 MW，付费工程研究 13,022.7 MW），远超其 8,000–10,500 MW 历史峰荷（全州 2024 峰荷 30.5 GW），新电价强制高额抵押、4 年爬坡后最低需量电费、8–12 年长约及退出违约金（2026 春加征最低月度客户费）。在 RTO 层面，PJM 2027/2028 BRA 容量短缺 6,516 MW UCAP 并按 \$333.44/MW-日上限出清；2026-07-14 发布的 2028/2029 BRA 出清 138,317.8 MW + FRR 10,863.8 MW = 149,181.6 MW UCAP，较目标 156,013 MW UCAP（20% IRM）短缺 6,831.3 MW UCAP（实际储备率压低至 14.4%，含 FRR 14.7%），全区按上限 \$325.00/MW-日 UCAP（\$256.75/MW-日 ICAP）出清、总费用 \$164 亿（无上限官方模拟 RTO 价达 \$554.72/MW-日、ComEd 达 \$776.69/MW-日、总费用 \$297 亿），当期仅吸纳 524.7 MW UCAP 新建与增容（上年 774.3 MW），出清电源中天然气占 46%（68,272.9 MW）、核电 20%、煤电 18%（同比减 2,941 MW）。FERC 于 2026-06-09 批准 PJM 临时快速并网通道（EIT，2026-07-31 至 2027 年底，每年 ≤10 项/总上限 20 项，要求 ≥250 MW UCAP、3 年 COD、\$500,000 研究费 + \$15,000/MW 成熟度保证金；参考此前 RRI 51 项共 11.79 GW 中燃气占 68.9% 容量/76.5% 项数），但 EIT 仅批电源不批负荷、不免网络升级费，且 3 年 COD 门槛难救 2027–2028 年新建大型燃机。
- HB 15 州级立法与 2027 年初政局切换：2025-08-14 生效的俄亥俄 HB 15 确立三大支柱：（1）45 天完整性判定 + 150 天终局裁决硬时限，逾期自动批准；（2）在 ORC 4928.73 下确立第三方独立 BTM 系统（mercantile customer self-power）合法性并禁止受监管配电公用事业持有发电资产；（3）2027 税年起新建发电设备按 7% 评估率征收财产税，且 OPSB 证书凌驾于乡镇公投。但 2026-11 中选期间地方 18 项数据中心暂停令/排除措施全数高票通过，现任州长 Mike DeWine 于 2026-06 暂停数据中心建材销售税豁免（HB 646 拟设研究委），而民主党人 Amy Acton 当选州长并将于 2027-01-11 就职。由于 OPSB 7 个表决席位中 5 席由州长任命的内阁部门局长担任（PUCO 主席 + 发展、自然资源、卫生、环保、农业五部门负责人），2027 年起新申报纯燃气项目将面临支线卡点（如 Ashville REX 支线）、公共利益裁量从严及 Ohio EPA 累积模拟收紧三重重构。
- 大气环境容量红线与技术工人极度短缺（报告表 4）：哥伦布臭氧维持区（Delaware、Fairfield、Franklin、Licking 四县）2023–2025 年设计值为 0.068 ppm（逼近 0.070 ppm 标准）；2024 年 US EPA 将 PM2.5 年均 NAAQS 从 12.0 收紧至 9.0 µg/m³，Franklin 县 4 个监测点剔除山火例外事件后为 8.7 / 9.0 / 9.4（2021 无效）/ 8.5 µg/m³。2026-10 US EPA 第五区 120 天函暂列 Butler 等 6 县未列 Franklin，Ohio EPA 11-04 提交第二份补充报告力争维持达标（T640/T640x 监测偏高偏差），联邦终版指定大限为 2027-02-06。Fairfield 草案 PTI `P0140492` 的 AERMOD v24142 累积模拟显示，叠加周边 Intel Ohio、Vantage OH2 等 6 个源后，PM2.5 年均累积达 8.43764 µg/m³（占 9.0 µg/m³ 标准的 93.75%/93.8%，仅余 0.56 µg/m³）、24 小时达 31.81728 µg/m³（占 35 µg/m³ 标准的 90.91%/90.9%），NO2 年均与 PM10 24h 分别消耗 PSD 二类区增量的 56.8% 与 64.4%；单 GW 简单循环/往复机带来 250–400 TPY 直接 PM2.5，中部仅余 2–4 GW 净增空气空间（全州其余区域可达 8–12 GW），且 DLN + SCR（NOx <=2.0 ppmvd @ 15% O2）与氧化催化（CO <=2.0 ppmvd）已成标配 BACT。人力方面，哥伦布建筑业就业（CES）由 2022-09 的 50.2 千人升至 2026-09 的 73.0 千人（+17.0% YoY / +45.4% 4 年），工会工时由 400 万增至 2,000 万小时（40% 被 DC 占用，仅谷歌三园区 2025 年耗 650 万工时），2026-09 IBEW 第四区发起工地现场招工（job blitz）并调动外州 travelers，同期哥伦布在建与规划资本项目达 \$1,600 亿（含 New Albany Intel Ohio One \$280 亿，技工将由 ~1,600 人于 2027 年底爬坡至 ~4,000 人；Vantage OH2 ~2,500 岗；Fairfield ~2,900 岗；Ashville ~3,600 岗；AEP 2026–2030 年 \$720 亿输配电开支）：

| 施工工种（SOC 编码） | 哥伦布都市区就业（人） | 哥伦布平均年薪（USD） | 俄亥俄全州就业（人） | 全州平均年薪（USD） |
| :--- | :--- | :--- | :--- | :--- |
| 建筑与采掘大类（47-0000） | 39,220 | \$69,790 | 196,920 | \$65,900 |
| 电工（47-2111） | 7,210 | \$69,240 | 28,950 | \$68,840 |
| 管道工 / 管工（47-2152） | 3,060 | \$69,140 | 16,390 | \$69,700 |
| 操作工程师（47-2073） | 3,290 | \$78,470 | 16,920 | \$71,830 |
| 钢结构工（47-2221） | 370 | \$80,030 | 2,290 | \$72,700 |
| 机械安装工 / 磨坊工（49-9044） | 180 | \$70,200 | 1,930 | \$71,780 |
| 锅炉工（47-2011） | 未公布（样本极小） | — | 300 | \$79,910 |

- 物理施工投运上限：按 1 GW BTM 电站峰值需 500–900 技工（管工/锅炉工/机械安装工占 30%–40%、电工 20%–25%）、1 GW IT 园区需 3,000–5,000 技工（电工 35%–45%）及全职年均 1,900 工时折算，哥伦布工会活跃池约 10,500 人（4,200 人已被 DC 锁定），仅 180 名机械安装工与全州 300 名锅炉工严重制约多座吉瓦级电站同步吊装，中部本地技工年投运上限仅 1.0–1.5 GW（引入外州 travelers 后中部 2–3 GW/年、全州 3–4 GW/年）。

#### 3. 全州 AIDC 开发商格局、12 个 BTM 项目完整台账与 PORTS-Pike/Gavin 深度拆解

- 全州开发商版图与两极外溢（报告表 5）：CleanView 2026-10-10 快照显示全州 265 个项目共计 29,410.9 MW（在运 80 项 4,138.6 MW；规划/在建 185 项 25,272.3 MW，其中 2026/2027/2028 年分别计划投产 864.2 / 3,360.0 / 5,296.7 MW 合计 9,520.9 MW，2029–2033 年 12,498.2 MW，未标年份 3,253.2 MW）。Licking 县（103 项 7,015.7 MW，在运 2,155.0 MW 占全州 52.1%）与 Franklin 县（35 项 1,541.1 MW，在运 1,272.0 MW 占 30.7%）合计占在运总量的 82.8%。新增项目正沿西北轴（Wood 县 Meta/Apollo、Miami 县 Meta Piqua 1,400 MW、Erie/Portage）与南部/中南部轴（Pickaway、Fairfield、Fayette AWS/Bluegrass、Pike 县 PORTS）外溢：

| 开发商 / 主体 | 项目数 | 总容量 (MW) | 运行 (MW) | 规划 (MW) | 核心区位与 BTM 配套特征 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| SB Energy（软银） | 17 | 9,999.4 | 0.0 | 9,999.4 | 全部集中于 Pike 县（17 栋×588.2 MW 设施口径；S-1/A IT 口径 8,024 MW），配 PORTS EC I & Gavin |
| Amazon (AWS) | 106 | 6,587.1 | 1,991.9 | 4,595.2 | Licking/Franklin/Union 存量运行；外扩 Fayette（1,738.8 MW）、Clinton（619.2 MW）、Shelby；配 72.9 MW SOFC |
| Meta | 35 | 3,258.0 | 637.4 | 2,620.6 | New Albany 存量 + 规划（配 Williams Socrates/Neo）；外扩 Miami 县 Piqua（1,400 MW）及 Wood 县（321 MW，配 Apollo） |
| EdgeConneX | — | 1,522.0 | 0.0 | 1,522.0 | New Albany（722 MW，配 PCX I/II/III）与南向 Pickaway 县 Ashville（800 MW，配 Ashville BTM）双核 |
| Google | 19 | 1,182.4 | 922.7 | 259.7 | 深耕哥伦布环线：Franklin（400.4 运行）、Licking（371.6 运行）、Fairfield（150.7 运行 + 74.8 规划） |
| Vantage Data Centers | — | 1,154.4 | 83.2 | 1,071.2 | Licking（运行 83.2 + 规划 166.4）；主力扩至 Fairfield 县 Millersport OH2（904.8 MW，配 Fairfield 1,350 MW BTM） |
| Cologix | 14 | 1,045.9 | 78.0 | 967.9 | Franklin 运行 78 MW；主力位于 Licking 县 Johnstown（799.8 MW，含 25 MW Bloom SOFC）及 Delaware 县 |
| Aligned / Microsoft / 其他 | 58 | 4,661.7 | 425.4 | 4,236.3 | 含 Aligned 905.4 MW、Microsoft 285.0 MW 及 Portage（Bitdeer 750.4 MW）、Trumbull（600 MW）、Van Wert（500 MW）等 |
| 全州合计（2026-10） | 265 | 29,410.9 | 4,138.6 | 25,272.3 | 在运 80 项、规划/在建 185 项（对比 2026-08 口径为 178 项 / 24,195 MW） |

- 两套 BTM 装机口径校准：CleanView 11-25 纯数据中心燃气口径在 11-19 前为 6 座合计 1,336 MW（PCX I 120 + PCX II 216 + Apollo 350 + Socrates the Younger 250 + Socrates South 200 + Socrates North 200），计入 Ashville（800 MW）与 Fairfield（1,350 MW）后增至 8 座 3,486 MW（约 3.5 GW），加上在审 2 座（Neo 500 + PCX III 450）为 4,436 MW；计入 2 座 Bloom 燃料电池（72.9 + 25.0 MW）后 12 个项目总铭牌达 5,634.5 MW。OPSB 11-20 官方 >=50 MW BTM 统计为 4,520.7 MW（运营 561.8 MW 含 Socrates South/North 各 200 及 OSU CHP 105.5、UC 56.3；已批未投 3,958.9 MW 含 DC 燃气 2,736、AWS SOFC 72.9 及服务 Fayette L-H 电池厂的 Bluegrass 800.0 MW），剔除 3 个非 DC 项目（961.8 MW）后纯 DC 已发证 BTM 为 3,558.9 MW，与 CleanView 口径完全对接。
- 俄亥俄州 12 个数据中心现场发电项目完整台账（报告表 6）：

| 编号 / 电站名称 (县) | 开发商 / 服务对象 | 状态 (投运) | 铭牌 / 净出力 | 机组选型与 OEM | OPSB / Ohio EPA 案号 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1. PowerConneX I (Licking) | PowerConneX / EdgeConneX | 运营 (2026) | 142.1 / 120 MW | 28×Jenbacher J624 + 4×J620 + 16×Mainspring | 25-0090-EL-BLN / PTI P0137967 (终版) |
| 2. Socrates South (Licking) | Williams / Meta New Albany | 运营 (2026-08) | 278.5 / 200 MW | 9×Titan130 + 3×Titan250 + 3×SGT-400 + 7×Cat G3520* | 25-0185-EL-BLN / PTI P0137838 (终版) |
| 3. Socrates North (Licking) | Williams / Meta North | 运营 (2026-11) | 278.5 / 200 MW | 9×Titan130 + 3×Titan250 + 3×SGT-400 + 7×Cat G3520 | 25-0188-EL-BGN / PTI P0140900 (终版) |
| 4. PowerConneX II (Licking) | PowerConneX / EdgeConneX | 在建 (2027) | 283.1 / 216 MW | 15×Wärtsilä 18V50SG 往复机 (18.875 MW) | 25-0302-EL-BGN / PTI P0137967 (终版) |
| 5. Apollo (Wood) | Williams / Meta Bowling Green | 在建 (2027) | 493.1 / 350 MW | 2×SGT-800 + 3×SGT-A35 + 10×Titan130 + 6×SGT-400 + 6×Cat | 25-0973-EL-BLN / PTI P0139272 (终版) |
| 6. Socrates Younger (Licking) | Williams / Meta North | 已批 (2028) | 339.5 / 250 MW | 18×Titan130 + 2×SMT-130 + 4×Cat G3520 + BESS | 26-0169-EL-BLN / PTI P0139969 (草案) |
| 7. Ashville (Pickaway) | PowerConneX / EdgeConneX | 已批 (2027) | 954.3 / 800 MW | 40×Wärtsilä 20V34SG + 26×MTU 20V4000 + 8×LM6000S | 26-0196-EL-BGN (11-19) / PTI A0081870 (Pending) |
| 8. Fairfield (Fairfield) | Advanced Power / Vantage OH2 | 已批 (2027–28) | 1,523.1 / 1,350 MW | 16×SGT-800 + 24×Titan130 + 1,040 MW BESS (+79 临时 Cat) | 26-0160-EL-BGN (11-19) / PTI P0140492 (草案) |
| 9. Neo (Licking) | Williams / Meta Neo | 待批 (2028) | 678.1 / 500 MW | 4×SGT-800 + 3×SGT-700 + 20×Titan130 + 4×Cat + BESS | 26-0627-EL-BGN / PTI P0140740 (公示) |
| 10. PowerConneX III (Licking) | PowerConneX / EdgeConneX | 待批 (2028) | 566.3 / 450 MW | 30×Wärtsilä 18V50SG 往复机 (18.875 MW) | 26-0361-EL-BGN / PTI P0140005 (暂停) |
| 11. AWS Scioto SOFC (Franklin) | AEP Ohio / AWS CMH072 | 已批/在建 (2027) | 72.9 / 72.9 MW | 228×Bloom Energy Server 6.5 燃料电池 | 25-0649-EL-BLN / PTIO 2025-10-08 |
| 12. Cologix SOFC (Licking) | AEP Ohio / Cologix Johnstown | 已公告 (2028) | 25.0 / 25.0 MW | Bloom Energy 燃料电池 | PUCO 25-134-EL-AEC (OPSB 豁免) |

- 软银 / OpenAI Stargate 双基地（PORTS-Pike & Gavin）四口径与 77 台燃机清单（报告表 7）：对照 [SB Energy Form S-1/A](https://www.sec.gov/Archives/edgar/data/2133037/000162828026059639/sbenergy-sx1.htm) 与前期研判 [软银燃气轮机订单正在违约](%E8%BD%AF%E9%93%B6%E7%87%83%E6%B0%94%E8%BD%AE%E6%9C%BA%E8%AE%A2%E5%8D%95%E6%AD%A3%E5%9C%A8%E8%BF%9D%E7%BA%A6%20%26%2011.19%E9%9C%80%E8%A6%81%E9%87%8D%E7%82%B9%E5%85%B3%E6%B3%A8%E8%8D%B7%E5%85%B0%E9%93%B6%E8%A1%8CING%E5%87%BA%E5%94%AE%E7%9A%84%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%E5%80%BA%E7%9A%84%E4%BB%B7%E6%A0%BC.md)，Pike 县前 DOE Portsmouth 铀浓缩厂区存在四组互不替代的容量口径：（1）DC IT 负荷 8,024 MW-IT（17 栋于 2026-08-17 与 OpenAI 签 20 年三净租约：1–9 栋 4,248 MW-IT / 2031 RFS、10–17 栋 3,776 MW-IT / 2032 RFS；CleanView 按 588.2 MW/栋计 9,999.4 MW）；（2）AEP 终期负荷申报 9,200 MW（媒体称 \$333 亿 9.2 GW）；（3）FERC ER27-126-000（2026-10-13 提交）评估 Baku 765 kV 站 +9,570 MW 与 Monza 345 kV 初期 800 MW 合计 10,370 MW；（4）FERC Schedule B 电源研究清单共 77 台 GE Vernova 燃机 + 12 台 H53 汽机（毛出力 10,171.54 MW、MFO 9,908.77 MW、CIR 9,514.02 MW），S-1 明确其由关联方 Portsmouth Gas DevCo 开发且截至 2026-08 底尚未融资、建设或签约：

| 接入点 (POI) | 机型与发电机配置 | 台数 | 单机毛出力 (MW) | MFO (MW) | 申请 CIR (MW) | OPSB 立案状态 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Artemis (Piketon) | LM2500 Xpress (G4) 航改 | 32 | 33.0015 | 1,028.65 | 989.99 | PORTS EC I (26-0746) 在审 |
| Artemis (Piketon) | TM2500 DLE 航改 | 16 | 33.1411 | 520.36 | 502.27 | PORTS EC I (48 台小计 1,549.01 MW MFO) |
| Artemis (Piketon) | 6F 重型燃机 (GE A35) | 17 | 78.9880 | 1,402.57 | 1,257.75 | 对应 EC II (26-1070)，仅 3 页预申请 |
| Artemis (Piketon) | 7HA.2 1×1 联合循环 | 6 | 602.2650 | 3,479.76 | 3,376.74 | 滞留 EC II 预申请，未正式申报 |
| Gavin (俄亥俄河畔) | 7HA.2 1×1 联合循环 | 6 | 604.8080 | 3,477.42 | 3,387.27 | 尚无 OPSB 发电立案（仅 765 kV 线案） |
| 全案研究合计 | 77 台燃机 + 12 台 H53 汽机 | 77 | 10,171.54（总毛） | 9,908.77 | 9,514.02 | 48 台已正式进入 OPSB 实质审查 |

- 二期转移 Gavin、765 kV 首期瓶颈与工程—担保—资金咬合：二期 `26-1070` 停摆因三重硬阻隔：（1）Pike 公用供水极限 2.52 MGD（上限 4.1 MGD）vs 8 GW 算力加 3.5 GW 湿冷重燃需水 45–68 MGD（单 3.5 GW CCGT 需 18–25 MGD），叠加浅层三氯乙烯（TCE）与锝-99（Tc-99）核污染羽流禁大流量打井，若改 ACC 夏季降额 8%–12% 且 1 英里内 230 个敏感点 49 dBA 噪声超标，故 6 列 7HA.2 移至 ~51 英里外俄亥俄河畔 Gavin 旧址；（2）一期 48 台已需 28 英里 36 英寸 ~0.3 Bcf/d（17,200 MMBtu/hr），叠加重燃需 1.0+ Bcf/d；（3）一期已报 NOx 780.68 tpy 与 CO2e 914 万吨/年。厂内仅留零水耗 PORTS EC I（`26-0746-EL-BGN`，776 英亩 48 台航改 95°F 1.77 GW 毛 / 1.6 GW 保证、DLE+SCR、2027 Q1 开工 / 2028-12 投运）。输电侧，AEP 51.31 英里 Baku–Gavin 765 kV 线（`26-0426-EL-BTX`）与 68 英亩 Baku 站（`26-0867-EL-BLN`，单站客户负担 ~\$12 亿、总输电 \$42 亿升至 ≥\$51 亿）82% 为绿地、涉 334 宗地/216 地主（ROW 延至 2029 初）、砍林 849.76 英亩限 10-01 至 03-31 蝙蝠保护窗、跨 18 处采空区采用 Y 型单立柱铁塔+直升机吊装（~\$2,150 万/英里），且 N-1 载流上限 2,340 A（~3.1 GW）锁定首期仅送 3,066 MW。将此与 NVIDIA 对 1–9 栋（4,248 MW-IT，最晚 RFS 2031，~4.9 GW 设施用电 ≈ 首期电网 3,066 MW + 厂内 1,549 MW MFO）提供上限 \$1,050 亿残值担保对账，即可解释软银 FY26 Q2 及 2026-11-12 IR 更新：SB7 在累计 \$94.8 亿预付基础上主动确认 \$37.3 亿合同调整损失（不可退定金 \$28.5 亿 + 修改结算 \$8.8 亿，换十年最高 \$21 亿新购返利）退出无电网支撑槽位，留存 \$66 亿预付款中 85%（\$56 亿：近期 \$34 亿 + 2027 底前 \$22 亿）精准锚定 PORTS-Pike 发电回款。

#### 4. 2026-11-19 OPSB 同日双标杆案与在审 950 MW 盘口（报告表 8）

- 7 分 14 秒快批窗口：2026-11-19 下午 OPSB 以 7:0 全票批准 Ashville 与 Fairfield（Fairfield 审议仅 34 秒无修改），合计新增 2,150 MW 净出力；依据 R.C. 4906.12 与 4903.10，30 天法定复议窗约截至 2026-12-19，驳回后可直诉俄州最高法院。
- Ashville vs Fairfield 与后续 Neo / PCX III 对比：

| 对比维度 | Ashville Energy Center（26-0196-EL-BGN） | Fairfield Energy Center（26-0160-EL-BGN） |
| :--- | :--- | :--- |
| 开发商 / 终端客户 | PowerConneX (EdgeConneX / EQT) / EdgeConneX | Advanced Power (Alpha Gen 运营) / Vantage OH2 |
| 区位与占地 | Pickaway 县 Ashville 村 ~110 英亩（供 195 英亩 \$4.5 亿 2 栋 DC，ZR2025-66） | Fairfield 县 Millersport 永久 ~122 + 临时 ~105 英亩（供 \$21 亿 4 栋 904.8 MW 园） |
| 许可净出力 / 铭牌 | 800 MW（PUE 1.5 对应 ~530 MW-IT）/ 954.3 MW | 1,350 MW / 1,523.1 MW（40 台永久燃机 1,341.7 MW + 150 MW 临时 Cat） |
| 主机与储能配置 | 74 台 + 145 台 34.5 kV 变：40×Wärtsilä 20V34SG (10.6 MW) + 26×MTU 20V4000 GS (2.521 MW) + 8×GE LM6000S (58.1 MW)；无 BESS | 40 台永久燃机：10×SGT-800 (57 MW) + 6×SGT-800 (62 MW) + 24×Titan T-130 (16.5 MW) + 1,040 MW/2,080 MWh BESS (~480 台 Megapack) + 150 MW 临时 Cat (48×G3520K + 31×XGC1900 限 12 月) |
| 供气与水耗 | 须另报 OPSB 建 REX 175,000 Dth/d 支线；运行水耗 ~1,400 gpd；零电网互联（第 39 条） | 场内直连干线 <500 英尺绕开 LDC（12,700/14,102 MMBtu/h ≈ 0.326 Bcf/d）；电站 50,400 gpd + DC 15,000 gpd |
| OPSB 条件与地方财务 | 全数采纳 46 条 + 6 处修改（M1–M6）；11-03 村公投 1,469:331（81.61% 反对，11-19 更新 1,504:339）被裁决分离；\$3,500 万基建 + \$350 万捐赠 + Harrison 镇 \$300 万不受影响 | 实质 35 条无修改 34 秒全票通过；35 年企业区协议 \$1.57 亿房产税（\$8,700 万归学区）；年均 ~2,900 施工岗；无村级公投掣肘 |
| 环保 PTI 与落地风险 | 空气申请 A0081870 (0165000424) 仍 Pending（报 PM10/PM2.5 402 tpy、NOx 154 tpy、CO/VOC 291 tpy、氨 123 tpy）；叠加上诉（6–12 月不确定）与 REX 支线落入新 OPSB（¶137 禁无气投运） | 草案 PSD PTI P0140492 (0123000448) 待终版（NOx 486、CO 686、VOC 221、PM2.5 333、SO2 86 TPY、GHG 723.3 万吨 CO2e）；PM2.5 占标 93.8%/90.9%，仅待收尾 |

- 抢跑 2027-01-11 的 950 MW 在审项目：Licking 县 Williams Neo（`26-0627-EL-BGN`，500 MW 净出力 / 678.1 MW 铭牌，4×SGT-800 + 3×SGT-700 + 20×Titan 130 + 4×Cat + BESS，服务 Meta Jersey Township，PTI `P0140740` 公示中，预计换届前落槌）与 PowerConneX III（`26-0361-EL-BGN`，450 MW 净出力 / 566.3 MW 铭牌，30×Wärtsilä 18V50SG，法定 150 天大限 2027-01-04，但 PTI `P0140005` 因年排放计算错误暂停审查）。

#### 5. 德州、弗吉尼亚与俄亥俄三州格局与 OEM 实操（报告表 9、表 10）

- 全美规划虚高与三州真实分化：据 [WNT《美国数据中心全景 2026-08》](https://research.wntenergy.ca/en/a018/)，全美 Planned 容量中 66%（约 208.8 GW）未标明确投运年份，有年份者按期兑现率仅 50%–60%，另有 38.2 GW（11%）搁浅。2026-08 至 2026-10 间，德州由 90.09 GW（7.19 运行 / 82.91 规划）回落至 86.42 GW（8.16 运行 / 76.26 规划 / 取消 2.00 GW），弗州由 53.36 GW（17.38 运行 / 33.43 规划）回落至 50.24 GW（17.26 运行 / 30.57 规划 / 取消 2.40 GW），犹他为 30.09 GW，宾州为 21.77 GW（7% 在建），唯独俄亥俄由 24.20 GW 净增至 29.41 GW：

| 对比维度 | 德克萨斯（Texas） | 弗吉尼亚（Virginia） | 俄亥俄（Ohio） |
| :--- | :--- | :--- | :--- |
| DC 容量 (08 月 / 10 月) | 08 月 90.09 GW（11.5x）；10 月 86.42 GW（取消 2.00 GW） | 08 月 53.36 GW（1.9x）；10 月 50.24 GW（取消 2.40 GW） | 08 月 24.20 GW（5.6x）；10 月 29.41 GW（净增 +5.22 GW） |
| 工业平均电价 (EIA-861) | 2024 年 6.12 → 2025 年 6.35 ¢/kWh（全美最低梯队） | 2024 年 8.99 → 2025 年 9.49 ¢/kWh（连年显著上行） | 2024 年 7.10 → 2025 年 8.39 ¢/kWh（同比 +18.2%） |
| 电网体系与拥堵 | ERCOT 独立电网无 FERC 跨州管辖；>=75 MW 走 Large Load Section 9；BTM 自由 | PJM-Dominion；北弗托管空置仅 21.5 MW；成熟 ESA 16.9 GW / ELOA 30.1 GW 排至 2030 | PJM-AEP Ohio；签约 DC 17.86 GW 超峰荷；2028/29 BRA 缺 6,831 MW @ \$325/MW-日 |
| 气源与气候适应性 | Permian 气极充裕，西德州建支线 \$1–3M/mi；夏季 40°C+ 致航改机降额 15%–25% | 无本土主力气田；跨州管线受阻，BTM 燃气几无落地空间 | 本土 5.88 Bcf/d + 阿巴拉契亚过境；ASHRAE 5A 温带气候利好 PUE 与出力 |
| 环保与选址制度 | TCEQ Standard Permit (1–2 月) vs PSD；2025 批燃气 167 项/79.8 GW | 县级制度性收紧（Loudoun SPEX / PWC DCOZOD）+ 州级减碳政策 | HB 15 法定 150 天优先；中部 PM2.5 占标 91%–94%（2027-02-06 大限），Acton 2027-01-11 就职 |
| BTM 定位与兑现逻辑 | 第一极；须剔除无租约/无实单水分（如 Horizon 停滞、Borden/Scurry 1.74 GW 退订） | 存量消化为主，高确定性低增量 | 有望居德州之后的第二极；强锚定绑定，受技工/PM2.5/管网三阶段硬约束 |

- 2027–2030 年三情景与重心南移（报告表 10）：以 3.49 GW 为起点，俄亥俄交付受“2027–2028 技工与设备交期 → 2028–2030 中部 PM2.5 与新 OPSB → 2030 后跨州干线接续”三阶段约束阶梯控制：（1）保守 4–5 GW（2027/28 各 ~1.5 GW，2029–30 降至 0.5–1.0 GW/年，Ashville 延 6–12 月、Acton 从严且中部 2027-02 被划不达标触发 LAER）；（2）基准 7–9 GW（年增 1.5–2.5 GW，已批/待批 ~4.5 GW 建成、PORTS EC I 2028 起投运、外围/西北增 1–2 GW、TCO ASP 2030 投运）；（3）进取 12–15 GW（2029–30 提速至 3–4 GW/年，PORTS EC II / Gavin 与 CPV Walker 1.45 GW 转供 DC，ASP 2.0 Bcf/d 或 Borealis 提前）。物理重心将从哥伦布核心圈不可逆南移（南部已有 PORTS I/II 6.77 GW、CPV Walker 1.45 GW、Chestnut Run 1.30 GW 与 Bluegrass 0.80 GW 卡位）。设备与开发商实操层面，15–65 MW 模块化 + SCR/氧化催化（NOx/CO 2.0 ppmvd）主导已批项目，40–65 MW 与 50 MW 级重燃契合“先 SCGT 后改造 CCGT”，具备自有安装调试与 LTSA 能力者享有溢价；中国背景 OEM 在美面临关税、FEOC 与白名单壁垒，宜以加拿大阿尔伯塔省作为先行示范切入点（可结合本库前文 [源荷协同：重构 AIDC 冗余体系，降低建设成本](%E6%BA%90%E8%8D%B7%E5%8D%8F%E5%90%8C%EF%BC%9A%E9%87%8D%E6%9E%84%20AIDC%20%E5%86%97%E4%BD%99%E4%BD%93%E7%B3%BB%EF%BC%8C%E9%99%8D%E4%BD%8E%E5%BB%BA%E8%AE%BE%E6%88%90%E6%9C%AC.md)）。

### 二、跨文校准与口径核查

- ⚠️ 本工作台核查（PORTS-Pike 进程更新：对比 2026-11-06 截面）：本库既有分析 [软银燃气轮机订单正在违约 & 11.19需要重点关注荷兰银行ING出售的数据中心债的价格](%E8%BD%AF%E9%93%B6%E7%87%83%E6%B0%94%E8%BD%AE%E6%9C%BA%E8%AE%A2%E5%8D%95%E6%AD%A3%E5%9C%A8%E8%BF%9D%E7%BA%A6%20%26%2011.19%E9%9C%80%E8%A6%81%E9%87%8D%E7%82%B9%E5%85%B3%E6%B3%A8%E8%8D%B7%E5%85%B0%E9%93%B6%E8%A1%8CING%E5%87%BA%E5%94%AE%E7%9A%84%E6%95%B0%E6%8D%AE%E4%B8%AD%E5%BF%83%E5%80%BA%E7%9A%84%E4%BB%B7%E6%A0%BC.md) 基于 11 月初披露判定 PORTS-Pike 9.2 GW 处于“无空气许可、无气源管线、无项目融资”三无状态；截至 2026-11-27 最新案卷，PORTS EC I（`26-0746-EL-BGN`，48 台航改 1,549.01 MW MFO）已正式进入 OPSB 实质审查并计划 2027 Q1 开工、2028-12 投运，仅二期 `26-1070` 停滞在预申请并将 6 列 7HA.2 移往 Gavin，同时软银 SB7 主动核销 \$37.3 亿退出无电网支撑冗余槽位并将 \$56 亿（85%）留存预付款聚焦 PORTS-Pike——两份材料共同印证其商业逻辑是按首期 4.6 GW 物理供电边界主动收敛前 9 栋（4,248 MW-IT）交付，但 77 台总规划中其余项目仍属未融资未签约状态。
- ⚠️ 本工作台核查（报告与一手原件细项口径校准）：（1）PowerConneX III（OPSB `26-0361-EL-BGN`）官方最大发电能力为 450 MW，CleanView 数据库所列 440 MW 无案卷出处（应系 N+x 折算）；（2）Ashville 裁决书原件（¶254–256）全数采纳和解协议 46 条条件并作 6 处修改（M1–M6），媒体新闻稿所引“41 条”系滞后于 Staff Report 阶段口径；（3）Fairfield 1,523.1 MW 铭牌包含限运行 12 个月的 150 MW 施工期临时 Cat 内燃机，40 台永久燃机加总约 1,341.7 MW；（4）报告第四章将 40–65 MW 档与 50 MW 级（G50）重燃并提，需注意北美电网及常规数据中心配电为 60 Hz 体系，而 WNT 合作的东方 G50 原型为 50 Hz 机型，若直投美国 60 Hz 负荷端需额外引入全功率变频/PCS 变换并承担前文测算的 1.5%–2.5% 转换损耗，故该机型优先落地阿尔伯塔省亦存在频率与关税/白名单双重约束。

### 三、横向对比

| 标的 / 区域路线 | 代表项目 / 口径 | 电源与冷却工程架构 | 核心物理与制度边界 | 2027–2030 交付确定性 |
| :--- | :--- | :--- | :--- | :--- |
| 中部俄亥俄（哥伦布核心圈） | Fairfield 1,350 MW + 1,040 MW BESS；Williams Neo 500 MW | 16–57 MW 航改/中型简单循环 + 吉瓦级 GFM BESS + DLN/SCR 2.0 ppmvd + 闭式冷却 | PM2.5 累积占标 91%–94%（2027-02-06 指定大限），哥伦布仅 180 名机械安装工 | 已批项目高确定（Fairfield 胜过 Ashville），2027 后新案触及空气与新 OPSB 天花板 |
| 中部近郊公投冲突型 | Ashville 800 MW（EdgeConneX） | 40×Wärtsilä + 26×MTU + 8×LM6000S 零电网互联；水耗 1,400 gpd | PTI A0081870 Pending、81.61% 公投反对伴随 TVCA 上诉、REX 支线跨入新 OPSB | 获批不等于按期投运，保守情景存在 6–12 个月延期风险 |
| 南部阿巴拉契亚棕地超大型 | PORTS-Pike EC I 1.6 GW 保证 + Gavin 6×7HA.2（4.6 GW 首期） | 厂内 48 台航改零水耗 + 51 英里 765 kV 异地接入俄亥俄河畔 CCGT | Pike 供水极限 2.52 MGD 与 TCE/Tc-99 羽流；765 kV 单回 N-1 锁定首期 3,066 MW 上限 | 前 9 栋（4,248 MW-IT）资金与担保咬合紧密，后 8 栋（3,776 MW-IT）及 EC II 仍为选择权 |
| 跨州对比：西德州（ERCOT）vs 北弗吉尼亚（PJM-Dominion） | 德州 86.42 GW / 弗州 50.24 GW | 德州大规模简单循环/移动燃机（高温降额 15%–25%）；弗州纯主网慢释放 | 德州 TCEQ 极快但投机水分高；弗州 Loudoun SPEX/PWC DCOZOD 与无本土气田封死增量 | 德州居 BTM 第一极，俄亥俄凭借强租约与三阶段优势承接弗州外溢居第二极 |

### 核心观点

- ==观点==：本工作台推断，俄亥俄州在 2026 年 11 月以 3.49 GW 已批数据中心 BTM 燃气基线和 41% 在建转化率确立了美国 BTM 第二极的制度先手，但未来四年的决定性约束已从“HB 15 能否批出电站证书”切换为“施工技工池（180 名哥伦布机械安装工）、中部 6%–9% 剩余 PM2.5 空间（2027-02-06 联邦大限）与 2027-01-11 换届后新 OPSB 对天然气支线的审批卡点”；因此在投资与供应链排序上，2027–2028 年交付红利集中于已取证且直连干线的标杆项目（Fairfield、Socrates 系列及 PORTS EC I 首期），而具备自有现场安装调试团队与低 NOx/PM2.5 排放控制能力的分布式燃机/往复机 + 构网 BESS 集成方将获取最实质的议价权。

---

## 原文摘录与一手信源存证

> 【事实】2026年 11 月 19 日，俄亥俄电力选址委员会（OPSB）以 7:0 全票同日核准Ashville（800 MW）与 Fairfield（1,350 MW + 1,040 MW BESS）两座纯表后燃气电站，推动全州已获批数据中心BTM 燃气净出力从约 1.34 GW 跃升至 3.49 GW（OPSB全口径已发证 BTM 达 4,520.7 MW，含非数据中心工业项目961.8 MW）。
> — 原文摘录，文字段落 1；证据 `digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af-excerpt-1@2`

> 【分析】按CleanView 2026 年 8 月全量口径，俄亥俄数据中心总盘（24.20 GW）尚居德克萨斯（90.09 GW）与弗吉尼亚（53.36 GW）之后；但截至 11 月初，俄亥俄开发中园区在建转化率达 41%（20/49），仅次于北弗吉尼亚（47%）。随着北弗吉尼亚在土地、主网冗余与地方许可（SPEX/DCOZOD）上趋近饱和，俄亥俄凭借阿巴拉契亚本土气源富余（5.88 Bcf/d）、温带气候（Free Cooling PUE 与燃机夏季出力保持）、AEP 专项电价倒逼效应及HB 15 法定 150 天州级优先核准权，有望在 2027–2030 年承接美东—中西部算力外溢，形成“德州第一极、俄亥俄第二极”的 BTM 格局。
> — 原文摘录，文字段落 2；证据 `digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af-excerpt-2@2`

一手材料：

- WNT Energy Inc. Corporate Profile & Dongfang G50 Canada Cooperation Disclosure · WNT Energy Inc. · [原站](https://www.wntenergy.ca/) · [主体档案：WNT Energy Inc.](../entities/companies/WNT%20Energy%20Inc..md) / [主体档案：WNT Energy Research Catalog](../entities/people/WNT%20Energy%20Research%20Catalog.md) · [本地原件](../../../raw/12772fe8988b87130b18b4d84042930e28b0e96f36508855713b3f4cf9a89271)
  材料版本 `digest-material-12772fe8988b87130b18b4d84042930e28b0e96f36508855713b3f4cf9a89271@1`；获取方式 `curl_verified_primary`。
  > Practical power solutions for data centers, computing loads, and industrial users. — 原文提取
  > On 15 September 2026, WNT Energy Inc. and Dongfang Turbine Co., Ltd. signed a cooperation agreement to promote the Dongfang G50 gas turbine in Canada. — 原文提取
- WNT Energy Research: US Data Center Panorama – 2026 (August) · WNT Energy Research Catalog · [原站](https://research.wntenergy.ca/en/a018/) · [主体档案：WNT Energy Research Catalog](../entities/people/WNT%20Energy%20Research%20Catalog.md) · [本地原件](../../../raw/b0fca79122830b71ca73f92071bd4a1c07f2d3568c9c440517c42b106460c891)
  材料版本 `digest-material-b0fca79122830b71ca73f92071bd4a1c07f2d3568c9c440517c42b106460c891@1`；获取方式 `http_full_text`。
  > 2026-08-08 · AIDC / Datacenter · WNT Energy Inc. — 原文提取
  > As of August 2026, the U.S. data center industry is undergoing a historic scale revaluation and structural transformation. — 原文提取
- AEP Ohio Updates PUCO on Data Center Load: Figures Show Tariff is Working (17,861 MW Contracted) · AEP Ohio · [原站](https://www.aepohio.com/company/news/view?releaseID=10753) · [主体档案：AEP Ohio](../entities/companies/AEP%20Ohio.md) · [本地原件](../../../raw/c61083f5715c81f7df2f5daa79a6ae488e5432b33703689b3373ac9429e24dde)
  材料版本 `digest-material-c61083f5715c81f7df2f5daa79a6ae488e5432b33703689b3373ac9429e24dde@1`；获取方式 `web_fetch_verified_primary`。
  > at the Public Utilities Commission of Ohio (PUCO) showing that its Data Center Tariff is working as designed to ensure new infrastructure investments are right-sized and all costs are allocated to data centers, protecting residential, commercial and industrial customers across Ohio. — 原文提取
  > AEP Ohio's filing updates the energy load for which data centers were willing to sign binding contracts and provide collateral. — 原文提取
- Ohio Chamber Foundation: Water Readiness and Data Centers: A Near-Term Study for Ohio (June 2026) · Ohio Chamber of Commerce Research Foundation · [原站](https://ohiochamberfoundation.com/wp-content/uploads/Ohio-Water-Readiness_6-8-26.pdf) · [主体档案：Ohio Chamber of Commerce Research Foundation](../entities/labs/Ohio%20Chamber%20of%20Commerce%20Research%20Foundation.md) · [本地原件](../../../raw/894468a478b7f2f2770ff17ad1837f1dcf4040907e8704fb4b26181d2d219954)
  材料版本 `digest-material-894468a478b7f2f2770ff17ad1837f1dcf4040907e8704fb4b26181d2d219954@1`；获取方式 `http_pdf`。
  > This study presents a focused analysis of the impact of data centers on water resources in Ohio. It is intended to provide greater clarity on local impacts. — PDF p.3
  > This report focuses on water as a critical resource needed to support data center growth in two specific development corridors centered around Columbus and Cincinnati–Dayton and does not cover other regions of Ohio. — PDF p.3
- U.S. EIA: Ohio Natural Gas Marketed Production Monthly & Annual Series (N9050OH2) · U.S. Energy Information Administration (EIA) · [原站](https://www.eia.gov/dnav/ng/hist/n9050oh2m.htm) · [主体档案：U.S. Energy Information Administration (EIA)](../entities/labs/U.S.%20Energy%20Information%20Administration%20%28EIA%29.md) · [本地原件](../../../raw/99d93893b4c8529f2a977bfecc78bbe9d2946478edd43991fd42d0fe4805c71c)
  材料版本 `digest-material-99d93893b4c8529f2a977bfecc78bbe9d2946478edd43991fd42d0fe4805c71c@1`；获取方式 `http_full_text`。
  > = Withheld to avoid disclosure of individual company data. — 原文提取
- SB Energy, Inc. SEC Form S-1/A (PORTS-Pike Technology Campus 8,024 MW-IT & Gas Generation Disclosures) · SB Energy · [原站](https://www.sec.gov/Archives/edgar/data/2133037/000162828026059639/sbenergy-sx1.htm) · [主体档案：SB Energy](../entities/companies/SB%20Energy.md) · [本地原件](../../../raw/02956f0132a0edd5323b174da5113fa3ee6d4575b562c7866c8f305f080dee8a)
  材料版本 `digest-material-02956f0132a0edd5323b174da5113fa3ee6d4575b562c7866c8f305f080dee8a@1`；获取方式 `sec_edgar_verified_excerpt`。
  > \[PORTS-Pike Technology Campus @ 22175\]  dated January 9, 2026, between us and OpenAI Infra Holdings, LLC, which was amended and restated by the Amended and Restated OpenAI Warrant Agreement. — 原文提取
  > \[PORTS-Pike Technology Campus @ 28578\] center capacity is currently in operation. Our first data center projects, the Cosmos Technology Campus and Milam County Data Center, are under construction. — 原文提取
- SoftBank Group Corp.: SB Energy Announces Public Filing of Registration Statement for Proposed IPO · SoftBank Group Corp. · [原站](https://group.softbank/en/news/press/20260902) · [主体档案：SoftBank Group Corp.](../entities/funds/SoftBank%20Group%20Corp..md) · [本地原件](../../../raw/61871400d6a842f21bd28d3224c6a7b685c3f80f8c1d1210f5c9e9e34e22d2b5)
  材料版本 `digest-material-61871400d6a842f21bd28d3224c6a7b685c3f80f8c1d1210f5c9e9e34e22d2b5@1`；获取方式 `http_full_text`。
  > SB Energy, Inc. (“SB Energy”), a subsidiary of SoftBank Group Corp. (“SBG”), announced that, on September 1, 2026 (U.S. time), it has publicly filed a registration statement on Form S-1 (the “Registration Statement”) with the U.S. — 原文提取
  > J.P. Morgan, Goldman Sachs & Co. LLC, Morgan Stanley, Citigroup and Mizuho are acting as joint lead book-running managers for the Proposed Offering. — 原文提取

归属与范围：确认为 WNT Energy Research（母体 WNT Energy Inc.）CTO Tony Hwong（Tony老师傅）发布的中文原创俄亥俄州 AIDC 与表后燃气电站深度研究报告（数据截止 2026-11-27）。已核验并归档 7 份上游官方/机构一手信源（WNT Energy 官网、WNT 美国数据中心全景 2026-08 报告、AEP Ohio 2026-02-13 向 PUCO 更新数据中心负荷官方新闻稿、Ohio Chamber Foundation 2026-06 水资源评估 50 页 PDF、U.S. EIA N9050OH2 俄州天然气产量表、SB Energy Form S-1/A SEC 招股书节选与 SoftBank Group 2026-09-02 官方新闻稿）；OPSB/Ohio EPA/FERC 案卷、PJM 2028/29 BRA PDF、SoftBank FY26 Q2 IR 及 CleanView 商业底表受门户访问限制或未公开披露已显式登记 gaps，并完成与本库既有 PJM、软银燃机及源荷协同导读的交叉校准。

来源缺口：

- `unavailable`：PJM 2028/2029 Base Residual Auction Report PDF 及 Inside Lines 报道因运行环境代理 SSL 握手超时未能自动拉取直存，已通过检索交叉核验 6,831 MW 短缺、149,182 MW 总容量及 \$325.00/MW-日上限参数。 [线索](https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2028-2029/2028-2029-bra-results-report.pdf)
- `unavailable`：OPSB 案卷（26-0196-EL-BGN、26-0160-EL-BGN、26-0746-EL-BGN、26-1070-EL-BGN、26-0426-EL-BTX、26-0361-EL-BGN、26-0627-EL-BGN）、Ohio EPA PTI 草案（P0140492/A0081870）及 FERC ER27-126-000 案卷全文因政府门户 404/访问受限未直拉 PDF 原件，核心裁决与参数已通过公开搜索与原文引据交叉核对。 [线索](https://opsb.ohio.gov/)
- `not_disclosed`：CleanView 2026-08/10/11 付费数据库快照及 WNT 内部工作底稿（03\_供气能力.docx、04\_技术工人劳动力.docx、05\_综合评估.docx、俄亥俄评估数据表.xlsx）属商业订阅或内部工程底稿，未随文公开原始逐项底表；另 Ashville/Fairfield 2026-11-19 OPSB 裁决仍处于截至约 2026-12-19 的 30 天法定复议窗口内。

[返回赛道总览](../赛道总览.md#digest-80a5c795f630f5a9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
