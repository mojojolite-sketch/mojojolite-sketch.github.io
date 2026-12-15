---
title: "俄亥俄州 AIDC 与表后燃气电站研究：装机台账、物理约束与 2030 交付情景"
type: blog_digest
sector: "分布式计算"
source: "WNT Energy Research (Tony Hwong) · 加村Energy这些事"
published_at: "2026-12-04"
raw_sha256: "80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af"
material_version: "digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af@1"
origin_url: "https://mp.weixin.qq.com/s/3hXTJQopGHE5qUK-3G0rLw"
trigger_source: "加村Energy这些事"
trigger_url: "https://mp.weixin.qq.com/s/3hXTJQopGHE5qUK-3G0rLw"
trigger_title: "俄亥俄州 AIDC 建设与表后燃气电站深度研究"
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
# 俄亥俄州 AIDC 与表后燃气电站研究：装机台账、物理约束与 2030 交付情景

2026-12-04 · WNT Energy Research (Tony Hwong) · 加村Energy这些事 · 有来源缺口

[本地原件归档](../../../raw/80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af) · 固定材料版本 `digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af@1` · [一手原站](https://mp.weixin.qq.com/s/3hXTJQopGHE5qUK-3G0rLw)

> [!IMPORTANT]
> 用户关注点（TG）：尽量收录完整哈

## 观点
- 观点：2026-11-19 OPSB 同日核准 Ashville（800 MW）与 Fairfield（1,350 MW）两座纯表后燃气电站，将俄亥俄州已批数据中心 BTM 燃气净出力推升至 3.49 GW（41% 园区在建转化率仅次于北弗吉尼亚），确立美国第二极地位；
- 但 2027–2030 年交付上限已由审批切换为施工技工、中部 6%–9% 剩余 PM2.5 空间与 2027 年新州长重组 OPSB 三重硬约束，基准兑现率为 7–9 GW（相对 25–29 GW 规划仅 25%–35%）。
- 定义：表后燃气供电（BTM）指 AI 数据中心在场内自建燃气轮机、往复式内燃机或固体氧化物燃料电池（SOFC），绕开 PJM 4 年以上并网排队与 AEP Ohio 大负荷担保门槛的能源交付路径。
- 背景与归属：WNT Energy Research（母体 WNT Energy Inc.）于 2026 年 11 月编制、CTO Tony Hwong 于 2026-12-04 发布，数据截止 2026-11-27，
- 交叉锚定 AEP Ohio、Ohio Chamber、U.S. EIA、SB Energy Form S-1/A、SoftBank、PJM 2028/2029 BRA、FERC ER27-126-000、OPSB 案卷、Ohio EPA PTI 与 BLS 统计。
- 利益披露：WNT Energy Inc. 于 2026-09-15 与东方汽轮机签署加拿大 50 Hz Dongfang G50 推广协议，设备偏好带有服务商商业视角。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · WATER READINESS](assets/auto_pdf_80a5c795_p1.webp)
<!-- primary-visual-gallery:end -->

## 全州 AIDC 盘口与供电矛盾
- 算力管线扩张：全州数据中心管线由 2026-08 的 178 项 / 24.20 GW（在运 3.56 GW）扩至 2026-10 的 265 项 / 29.41 GW（在运 4.14 GW），开发中园区在建转化率 41%（20/49），落后北弗吉尼亚（47%）但领先德州（32%）与佐治亚（24%）。
- 电网与容量危机：AEP Ohio 截至 2026-02-12 签约数据中心 ESA 达 17,861 MW（历史峰荷仅 8,000–10,500 MW）；PJM 2028/2029 BRA 容量短缺 6,831.3 MW UCAP 并按 \$325.00/MW-日上限出清（总费用 \$164 亿，天然气占出清电源 46%），FERC 批复的 EIT 快速通道仅批电源不批负荷且 3 年 COD 难解近渴。
- 主要开发商格局：CleanView 2026-10 快照中，SB Energy 17 项 9,999.4 MW（Pike 县，
- S-1/A IT 口径 8,024 MW）、AWS 106 项 6,587.1 MW（在运 1,991.9 MW）、Meta 35 项 3,258.0 MW、EdgeConneX 1,522.0 MW、Google 1,182.4 MW、Vantage 1,154.4 MW、Cologix 1,045.9 MW；Licking 与 Franklin 两县占全州在运容量 82.8%。

## 四重物理与制度硬约束
- 气候与水资源优势：哥伦布属 ASHRAE 5A 温带气候，相较西德州 40°C+ 夏季致航改燃机降额 15%–25% 具显著能效优势；
- Upper Scioto 流域可用水超 10,700 MGD，2030 年 DC 需水仅占 0.25%–0.5%，燃气轮机耗水 ~200 gal/MWh（Fairfield 50,400 gpd、Ashville 1,400 gpd），仅湿冷 CCGT（10–25 MGD）受低流量与 NPDES 约束。
- 气源充裕但干线支线卡点：2026.1–8 俄州产气 5.88 Bcf/d（发电用气 1.51 Bcf/d），产销盈余 ~2 Bcf/d，但 Rover 利用率 >90%，痛点在于绕开 LDC 直连干线的 OPSB 支线许可（耗时 6–12 月）；
- 按 85% 负荷率，简单循环耗气 0.205 Bcf/d/GW、往复机 0.169、CCGT 0.134，中部基准新增供气 1.2–1.6 Bcf/d 支撑 6–8 GW 装机。
- 大气 PM2.5 红线：US EPA 将 PM2.5 年均 NAAQS 收紧至 9.0 µg/m³，联邦终版指定大限 2027-02-06；
- Fairfield 草案 PTI P0140492 模拟 PM2.5 年均累积达 8.43764 µg/m³（占标 93.8%，仅余 0.56 µg/m³）、24h 达 31.81728 µg/m³（占标 90.9%），中部仅剩 2–4 GW 空气空间，DLN + SCR（NOx <=2.0 ppmvd）与氧化催化成标配。
- 政局切换与技工天花板：2025-08 生效的 HB 15 确立 150 天硬时限与 BTM 合法性，但 2026-11 地方 18 项暂停令全数通过，民主党州长 Amy Acton 将于 2027-01-11 就职并可重组 OPSB 7 席中的 5 席；
- BLS 显示哥伦布熟练机械安装工仅 180 人、全州锅炉工 300 人，叠加 Intel Ohio One 爬坡至 ~4,000 人，中部本地技工年投运上限仅 1.0–1.5 GW（引入外州 travelers 达 2–3 GW/年）。

## 12 个数据中心 BTM 项目与 PORTS-Pike 拆解
| 项目名称 (县) | 开发商 / 客户 | 状态 | 铭牌 / 净出力 | 主机选型与关键案号 |
| --- | --- | --- | --- | --- |
| PowerConneX I / II / III (Licking) | PowerConneX / EdgeConneX | 运营 / 在建 / 待批 | 142.1/120；283.1/216；566.3/450 MW | Jenbacher+Mainspring；15×/30×Wärtsilä 18V50SG（PCX III PTI P0140005 暂停） |
| Socrates South / North / Younger (Licking) | Williams / Meta | 运营 / 运营 / 已批 | 278.5/200×2；339.5/250 MW | Solar Titan130/250 + SGT-400 + Cat G3520 + BESS |
| Apollo (Wood) / Neo (Licking) | Williams / Meta | 在建 / 待批 | 493.1/350；678.1/500 MW | SGT-800/700/A35 + Titan130 + Cat；Neo PTI P0140740 公示中 |
| Ashville (Pickaway) | PowerConneX / EdgeConneX | 11-19 已批 | 954.3 / 800 MW | 40×Wärtsilä + 26×MTU + 8×LM6000S；PTI A0081870 Pending、81.61% 公投反对 |
| Fairfield (Fairfield) | Advanced Power / Vantage OH2 | 11-19 已批 | 1,523.1 / 1,350 MW | 16×SGT-800 + 24×Titan130 + 1,040 MW BESS（含 150 MW 临时 Cat）；直连干线 <500ft |
| AWS Scioto / Cologix SOFC | AEP Ohio / AWS & Cologix | 在建 / 已公告 | 72.9 / 72.9；25.0 / 25.0 MW | Bloom Energy 燃料电池（OPSB 25-0649 / PUCO 25-134） |
- 软银 / OpenAI PORTS-Pike 双基地收敛：Pike 县存在四口径——17 栋 OpenAI 20 年租约 8,024 MW-IT（前 9 栋 4,248 MW-IT 2031 RFS）、AEP 终期 9,200 MW、FERC ER27-126-000 评估 10,370 MW、以及 77 台 GE Vernova 燃机研究清单（MFO 9,908.77 MW）。
- 物理制约倒逼项目聚焦首期：因 Pike 供水极限 2.52 MGD 且浅层存在 TCE 与 Tc-99 污染羽流，EC II（26-1070）停滞在预申请并将 6 列 7HA.2 移至 51 英里外俄亥俄河畔 Gavin；
- 厂内仅保留 48 台航改零水耗 PORTS EC I（26-0746，1,549.01 MW MFO，2028-12 投运），叠加 Baku–Gavin 765 kV 线首期 N-1 上限 3,066 MW（总输电升至 ≥\$51 亿），合计 4.6 GW 精准咬合前 9 栋与 NVIDIA \$1,050 亿残值担保；
- 软银 SB7 为此核销 \$37.3 亿退出冗余槽位，将 \$56 亿（85%）留存预付款锚定 PORTS-Pike。

## 横向对比
| 对比维度 | 德克萨斯（ERCOT） | 弗吉尼亚（PJM-Dominion） | 俄亥俄（PJM-AEP Ohio） |
| --- | --- | --- | --- |
| 2026-10 总容量 | 86.42 GW（取消 2.00 GW） | 50.24 GW（取消 2.40 GW） | 29.41 GW（较 08 月净增 +5.22 GW） |
| 2025 工业电价 | 6.35 ¢/kWh | 9.49 ¢/kWh | 8.39 ¢/kWh（同比 +18.2%） |
| 气源与选址制度 | Permian 气极充裕、TCEQ 极快但投机水分高 | 无本土气田、县级收紧封死 BTM | 本土气充裕 + HB 15 优先，受 PM2.5 与 2027 政局制约 |
| 2030 BTM 定位 | 第一极 | 存量消化为主 | 第二极（保守 4–5 / 基准 7–9 / 进取 12–15 GW，重心南移） |

## 交叉核查与口径边界
- 本工作台核查：对比本库 11-06 旧文，PORTS EC I（26-0746）已进入 OPSB 实质审查而非全案三无，但 77 台中其余机组仍未融资签约；PowerConneX III 官方容量 450 MW（CleanView 440 MW 属折算），Ashville 采纳 46 条+6 修改（非 41 条），Fairfield 1,523.1 MW 含 150 MW 临时 Cat。
- 本工作台推断：WNT 合作的东方 G50 为 50 Hz 机型，直投美国 60 Hz 电网需额外变频承担 1.5%–2.5% 损耗且受 FEOC/关税壁垒制约，短期优先落地加拿大阿尔伯塔。

---

## 原文摘录与一手信源存证

> 【事实】2026年 11 月 19 日，俄亥俄电力选址委员会（OPSB）以 7:0 全票同日核准Ashville（800 MW）与 Fairfield（1,350 MW + 1,040 MW BESS）两座纯表后燃气电站，推动全州已获批数据中心BTM 燃气净出力从约 1.34 GW 跃升至 3.49 GW（OPSB全口径已发证 BTM 达 4,520.7 MW，含非数据中心工业项目961.8 MW）。
> — 原文摘录，文字段落 1；证据 `digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af-excerpt-1@2`

> 【分析】按CleanView 2026 年 8 月全量口径，俄亥俄数据中心总盘（24.20 GW）尚居德克萨斯（90.09 GW）与弗吉尼亚（53.36 GW）之后；但截至 11 月初，俄亥俄开发中园区在建转化率达 41%（20/49），仅次于北弗吉尼亚（47%）。随着北弗吉尼亚在土地、主网冗余与地方许可（SPEX/DCOZOD）上趋近饱和，俄亥俄凭借阿巴拉契亚本土气源富余（5.88 Bcf/d）、温带气候（Free Cooling PUE 与燃机夏季出力保持）、AEP 专项电价倒逼效应及HB 15 法定 150 天州级优先核准权，有望在 2027–2030 年承接美东—中西部算力外溢，形成“德州第一极、俄亥俄第二极”的 BTM 格局。
> — 原文摘录，文字段落 2；证据 `digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af-excerpt-2@2`

一手材料：

- WNT Energy Inc. Corporate Profile & Dongfang G50 Canada Cooperation Disclosure · WNT Energy Inc. · [原站](https://www.wntenergy.ca/) · [主体档案：WNT Energy Inc.](../entities/companies/WNT%20Energy%20Inc..md) · [本地原件](../../../raw/5296995abf722fc990c66b7157974327633e88251493752907a2af0abd8df0fb)
  材料版本 `digest-material-5296995abf722fc990c66b7157974327633e88251493752907a2af0abd8df0fb@1`；获取方式 `http_full_text`。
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
