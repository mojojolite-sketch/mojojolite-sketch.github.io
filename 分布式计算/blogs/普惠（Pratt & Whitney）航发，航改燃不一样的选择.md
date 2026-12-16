---
title: "普惠（Pratt & Whitney）航发，航改燃不一样的选择"
type: blog_digest
sector: "分布式计算"
source: "WNT Energy (Tony Hwong) · 加村Energy这些事"
published_at: "2026-10-10"
raw_sha256: "f207d95220bcea08c6eb7fb8d94a3659f590db310ca266f9635daacba03c0e28"
material_version: "digest-material-f207d95220bcea08c6eb7fb8d94a3659f590db310ca266f9635daacba03c0e28@1"
origin_url: "https://mp.weixin.qq.com/s/FaQ1xPIc8hsAg9x1qSWd5A"
trigger_source: "加村Energy这些事"
trigger_url: "https://mp.weixin.qq.com/s/FaQ1xPIc8hsAg9x1qSWd5A"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "供电、燃机与并网基建"
topic_confidence: 0.9899
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "press"
stack_claims: [{"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "普惠 JT8D-219 改制 FT8 SWIFTPAC / MOBILEPAC 航改燃机", "entity": "Pratt & Whitney / Mitsubishi Power", "mechanism": "沿用 7 级高压压气机、9 火焰筒环管燃烧室与单级高压涡轮，低压压气机 6 改 8 级配 CDA 与 ACC，后接 4 级自由动力透平 PT8 及第 13 级 PTTB 推力平衡，实现 10 分钟冷启动。", "metric_or_tradeoff": "单机 28.5–30.9 MW、简单循环效率 34.7%–36.7%；交付 9–14 个月快于新机 26–36 个月，但 LCOE 57.7 美元/MWh 高于全新 LM6000（51.3 美元/MWh）", "source_url": "https://power.mhi.com/group/aero/media/941/download/FT8.pdf"}, {"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "普惠 PW4000 衍生 FT4000 SWIFTPAC 70/140 航改燃机", "entity": "Mitsubishi Power / PW Power Systems", "mechanism": "以 PW4000 高涵道涡扇核心机驱动独立自由动力透平（3,000/3,600 rpm），免除减速齿轮箱并支持无离合器同步调相，覆盖简单循环与 1x1 联合循环。", "metric_or_tradeoff": "单机 70.2–71.9 MW（效率 40.4%–41.5%），联合循环净效率 50.7%–51.1%；PW4000-94 退役较慢导致核心机与备件稀缺，翻新交期 14–20 个月", "source_url": "https://power.mhi.com/products/aerogasturbines/lineup/ft4000sp"}]
---

<a id="digest-f207d95220bcea08"></a>
# 普惠（Pratt & Whitney）航发，航改燃不一样的选择

2026-10-10 · WNT Energy (Tony Hwong) · 加村Energy这些事 · 有来源缺口

[本地原件归档](../../../raw/f207d95220bcea08c6eb7fb8d94a3659f590db310ca266f9635daacba03c0e28) · 固定材料版本 `digest-material-f207d95220bcea08c6eb7fb8d94a3659f590db310ca266f9635daacba03c0e28@1` · [一手原站](https://mp.weixin.qq.com/s/FaQ1xPIc8hsAg9x1qSWd5A)

## 观点

- 观点：在 2026–2028 年北美 AIDC 表后供电（BTM）抢装窗口期，普惠系退役航发中具备即期可行性与资本效率的机型高度集中于 JT8D-219，其次为 PW4000-94（FT4000，5.58 分）；开发商须明确航改机 LCOE（\$57.7/MWh）高于全新 LM6000（\$51.3/MWh），其本质是用低残值 Run-out 核心机购买 12–16 个月提前上电期权，而非廉价基荷电源。
- 定义：航改型工业燃气轮机通过拆除民航涡扇风扇与涵道并重构低压压气机及动力透平，将退役核心机转化为 25–70 MW 级 BTM 发电装备，普惠系主力为 FT8（30 MW 级）与 FT4000（70 MW 级）。
- 背景与归属：原分析源自 WNT Energy CTO Tony Hwong 公众号“加村Energy这些事”（带工程选型立场，WNT 曾与东汽签 G50 协议），本工作台结合 Mitsubishi Power Aero（`FT8MP-FS-0525`、`FT4K-FS-0525`）、MTU 与 GE Vernova 官方规格交叉核验。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_f207d952_fig1.webp)
![触发稿配图](assets/auto_web_f207d952_fig2.webp)
![触发稿配图](assets/auto_web_f207d952_fig3.webp)
![触发稿配图](assets/auto_web_f207d952_fig4.webp)
![触发稿配图](assets/auto_web_f207d952_fig5.webp)
![触发稿配图](assets/auto_web_f207d952_fig6.webp)
![触发稿配图](assets/auto_web_f207d952_fig7.webp)
![触发稿配图](assets/auto_web_f207d952_fig8.webp)
![触发稿配图](assets/auto_web_f207d952_fig9.webp)
![触发稿配图](assets/auto_web_f207d952_fig10.webp)
<!-- primary-visual-gallery:end -->

## 普惠航发谱系与 FT8/FT4000 工程实测

- 四大候选关键机分水岭：JT8D 全系产 14,782 台（-200 系列超 2,900 台，MD-80 已于 2019–2020 年退役），拆解池沉淀上千台 Run-out 核心机，残值仅 \$100k–\$450k；PW4000（60,000 lbf，总压比 29.8:1）退役偏慢、备件较稀缺。
- 补充细项：PW2000（缺现成透平，需 >=30 台订单摊薄 NRE，2.35 分）与 IAE V2500（7,900+ 台多在壮年、2030 年方迎 520 台/年退役潮且拆风扇气动悬崖，2.05 分）短期不具经济性。
- JT8D-219 改 FT8 重构机理：燃气发生器 GG8 沿用 7 级高压压气机与单级高压涡轮，拆风扇后将低压压气机由 6 级扩为 8 级（加 CDA 增压级与前 3 级可调静子）、低压涡轮由 3 级缩为 2 级并配主动间隙控制（ACC）以维持转子自平衡；外配 4 级自由动力涡轮 PT8 与 PTTB 推力平衡，叠加碳封严与冷气缓冲将寿命延展至 25,000 h 热端检查与 50,000 h 大修。
- 官方实测性能与归属沿革：Mitsubishi Power Aero（2013 年三菱重工收购原 PWPS，2021 年更名。
- 补充细项：原厂图纸不对外开放）手册核实，FT8 MOBILEPAC 60 Hz 出力 30,941 kW（LHV 36.7%，累计交付 >150 台，SWIFTPAC 超 400 台），FT4000 SWIFTPAC 70 为 71,928 kW（41.5%，双机 144,243 kW，1×1 联合循环净效 50.7%–51.1%），冷启均 10 分钟。
- 补充细项：历史上普惠 1990 年起亦向西门子 3A 重型燃机输出 PW4000 气动与冷却技术，助推其 F/H 级燃烧室演进。

## 经济性壁垒、纠偏与竞品横评

- 时间差护城河 vs LCOE 劣势：JT8D-219 改制 EPC 造价 \$820–\$1,150/kW（低端约 \$624/kW），交期 9–14 个月，虽 LCOE（\$57.7/MWh）不及全新 GE LM6000（\$51.3/MWh，\$1,350–\$1,700/kW，交期 26–36 个月），但锁住了 12–16 个月算力抢跑窗口。
- 补充细项：横向对照，FTAI Mod-1（CFM56，25 MW，6–18 个月，约 \$800–\$975/kW）主打 2 天换心，斗山 380 MW H 级燃机须配高压大管径气源，CAT 往复机排产至 2029 年且占地大。
- 两项关键事实纠偏：原文称 FT4000 为“单轴直驱、无自由动力透平、出力 60–70 MW”，经核官方 `FT4K-FS-0525` 实为自由动力透平（Free Turbine）并省去减速齿轮箱与离合器，单机标定 70.2–71.9 MW；另据 MTU 官方更新，JT8D 当前在役已降至约 200 台（非旧口径 2,400 台），拆解池更充沛。

- 退役供给池与加权评分拆解：2020–2035 年间，CF6-80C2 年均稳定退役 150–230 台，RB211-535 在 2024–2028 年处 90–110 台/年峰值（但三转子改双转子需配 RT56/RT62 透平与 8 个轴承腔，工程难度高），V2500 要到 2030 年方迎 520 台/年退役潮。
- 补充细项：按工程 25%/排放 20%/投资 25%/交付 15%/供应链 15% 加权矩阵，JT8D-219 以 7.85 分居首，PW4060/FT4000 获 5.58 分（翻新周期 14–20 个月、交易成本较 LM6000 低 50% 以上），PW2040 仅 2.35 分，V2500 仅 2.05 分。
- FT8 与 FT4000 全量运行边界：官方手册核实，FT8 SWIFTPAC 30（50/60 Hz 约 30.7–30.9 MW，36.4%–36.6%）与双机一发 SWIFTPAC 60（61.6–62.1 MW）可降单千瓦造价；双拖车 MOBILEPAC 无基础 1 日就位（95 dBA，80×54 ft，干态最小减载 5%、稳排 50%）
- 补充细项：FT4000 SWIFTPAC 70/140 排气温度 422–431°C，单机/双机最小减载 50%/25%，85 dBA，适合高负载与联合循环扩容。

## 交叉核查与口径边界

- 本工作台核查 xAI 供电机队（并购 APR Energy 收编 TM2500/FT8、叠加 FTAI 1 GW 与斗山 4.56 GW）验证了航改机 2026–2028 年的桥接定位。
- 原文全生命周期成本未充分计入北美固定基荷环保改造：FT8 标准版注水控 NOx 仅 25 ppm，而俄亥俄等州长期基荷须压至 <=2.0 ppmvd 并加装 DLN+SCR 脱硝与氧化催化，且未计入高频热端返修对训练集群可用率的折损。
- 本工作台推断：航改机适合抢占通电期权，落地预算须同步计提脱硝改造与热端备机池隐性成本。

---

## 原文摘录与一手信源存证

> 核心结论：JT8D-219 是当前最具价值的首选机型——它是四型中唯一“不需要重造轮子”的一条腿，有 FT8 三十余年的成熟工业谱系做图纸背书，退役存量巨大、采购成本较低。其次是 PW2000 与 PW4000-94：PW4000-94 有 FT4000 的原型背书、单机 60–70 MW、直驱效率高，是中期大容量主力；PW2000 的核心机热力学优秀但缺乏现成货架式航改产品，需定制动力透平，开发门槛显著更高。需要清醒的是：缺价格数据不等于便宜，改装机的真正护城河是“交付时间”（9–14 个月 vs 新机 26–36 个月），而不是度电成本。
> — 原文摘录，文字段落 1；证据 `digest-material-f207d95220bcea08c6eb7fb8d94a3659f590db310ca266f9635daacba03c0e28-excerpt-1@2`

一手材料：

- FT4000 SWIFTPAC Gas Turbine Package Official Brochure (FT4K-FS-0525) · Mitsubishi Power Aero LLC · [原站](https://power.mhi.com/group/aero/media/941/download/FT4000.pdf) · [主体档案：Mitsubishi Power Aero](../entities/companies/Mitsubishi%20Power%20Aero.md) · [本地原件](../../../raw/ed8e0e495f129f80598b015d3f8f0af222578daefa172d0def7168200454cfa6)
  材料版本 `digest-material-ed8e0e495f129f80598b015d3f8f0af222578daefa172d0def7168200454cfa6@1`；获取方式 `notebooklm_indexed_text`。
  > FT4000 FT4000 ADDITIONAL SPECS SWIFTPAC70 SWIFTPAC140 Gas fuel hot section hours 25,000 25,000 Overhaul hours 50,000 50,000 Sound level, near ﬁeld 85 85 (dBA average) Footprint (approx. — PDF p.2
  > Copyright © 2025 Mitsubishi Power Aero LLC FT4000® and SWIFTPAC® are trademarks of Mitsubishi Power Aero LLC Mitsubishi Power is a power solutions brand of Mitsubishi Heavy Industries. — PDF p.2
- FT8 MOBILEPAC Gas Turbine Package Official Brochure (FT8MP-FS-0525) · Mitsubishi Power Aero LLC · [原站](https://power.mhi.com/group/aero/media/941/download/FT8.pdf) · [主体档案：Mitsubishi Power Aero](../entities/companies/Mitsubishi%20Power%20Aero.md) · [本地原件](../../../raw/4d073f5184e2cf63022da8c6ceeafd33f9bf1db0ea580cd33706b627cf3f10b2)
  材料版本 `digest-material-4d073f5184e2cf63022da8c6ceeafd33f9bf1db0ea580cd33706b627cf3f10b2@1`；获取方式 `notebooklm_indexed_text`。
  > The MOBILEPAC® gas turbine package utilizes the proven FT8® aero-derivative engine to deliver 31 MW of fast, ﬂexible, and mobile power, ideal for your most demanding applications. — PDF p.1
  > Mitsubishi Power is a power solutions brand of Mitsubishi Heavy Industries. — PDF p.1
- FT4000 SWIFTPAC Product Specification Page (Free Power Turbine Architecture) · Mitsubishi Power · [原站](https://power.mhi.com/products/aerogasturbines/lineup/ft4000sp) · [主体档案：Mitsubishi Power](../entities/companies/Mitsubishi%20Power.md) · [本地原件](../../../raw/be2da259e0ae7cf23d272337e5edc89626fc2ae8971a2c3038103667622002ce)
  材料版本 `digest-material-be2da259e0ae7cf23d272337e5edc89626fc2ae8971a2c3038103667622002ce@1`；获取方式 `notebooklm_indexed_text`。
  > unit is the world's largest-capacity aero-derivative gas turbine power supply package. The unit performs with a simple-cycle efficiency of 41% or higher and rated outputs of 70 to 140 MW. — 原文提取
  > gas turbine packages, that decreases site installation work. — 原文提取
- Mitsubishi Power Aero Corporate History (TP&M 1961 to PWPS 2013 Acquisition & 2021 Rebrand) · Mitsubishi Power Aero LLC · [原站](https://power.mhi.com/group/aero/company/history) · [主体档案：Mitsubishi Power Aero](../entities/companies/Mitsubishi%20Power%20Aero.md) · [本地原件](../../../raw/a531df66fe8ae1b5dca286d449dfb765e74d97976a4a8b07c457a660e58f68c1)
  材料版本 `digest-material-a531df66fe8ae1b5dca286d449dfb765e74d97976a4a8b07c457a660e58f68c1@1`；获取方式 `notebooklm_indexed_text`。
  > The Pratt and Whitney Aircraft Division of United Aircraft Corporation initiated development of the FT4A gas turbine engine – derived from the J75/JT4 turbojet – for marine and industrial power plants. — 原文提取
  > United Technologies Corporation (UTC; formerly United Aircraft) founded a wholly owned subsidiary, Turbo Power and Marine Systems, Inc. — 原文提取
- MTU Aero Engines JT8D-200 Official Technical Specifications (12.5% Program Partner) · MTU Aero Engines · [原站](https://www.mtu.de/engines/commercial-aircraft-engines/narrowbody-and-regional-jets/jt8d-200/) · [主体档案：MTU Aero Engines](../entities/companies/MTU%20Aero%20Engines.md) · [本地原件](../../../raw/02c800b4553b8e1b28459e0336cfca3cf0d36fbea6c6b3c414d4580ab1adc65f)
  材料版本 `digest-material-02c800b4553b8e1b28459e0336cfca3cf0d36fbea6c6b3c414d4580ab1adc65f@1`；获取方式 `notebooklm_indexed_text`。
  > The JT8D-200 is a series of Pratt & Whitney’s highly successful JT8D family, with more than 14,750 units sold worldwide. This engine series is primarily used in the Boeing MD-80 aircraft family. — 原文提取
  > MTU has held a 12.5 percent share in the JT8D-200 series as a risk-and-revenue-sharing partner of Pratt & Whitney since 1984. MTU is responsible for manufacturing individual parts of various assemblies. — 原文提取
- MTU Aero Engines PW2000 Official Technical Specifications (21.2% Program Partner) · MTU Aero Engines · [原站](https://www.mtu.de/engines/commercial-aircraft-engines/narrowbody-and-regional-jets/pw2000/) · [主体档案：MTU Aero Engines](../entities/companies/MTU%20Aero%20Engines.md) · [本地原件](../../../raw/3774dde6268ee13604b611ec98dfa27ada882a90276fa3e85f36150d6f297972)
  材料版本 `digest-material-3774dde6268ee13604b611ec98dfa27ada882a90276fa3e85f36150d6f297972@1`；获取方式 `notebooklm_indexed_text`。
  > MTU has been working in cooperation with Pratt & Whitney on developing and manufacturing the PW2000 engine family since 1979. — 原文提取
  > MTU’s program share of 21.2 percent in the construction of this successful engine comprises the development of the low-pressure turbine and the turbine exit case as well as the production of the most important parts of the low-pressure turbine and other high-quality components. — 原文提取
- MTU Aero Engines IAE V2500 Official Technical Specifications (16% Program Partner) · MTU Aero Engines · [原站](https://www.mtu.de/engines/commercial-aircraft-engines/narrowbody-and-regional-jets/v2500/) · [主体档案：MTU Aero Engines](../entities/companies/MTU%20Aero%20Engines.md) · [本地原件](../../../raw/4a780e06134362a7695372e20c772575596d53e725dbb578400bc81c26aa6db1)
  材料版本 `digest-material-4a780e06134362a7695372e20c772575596d53e725dbb578400bc81c26aa6db1@1`；获取方式 `notebooklm_indexed_text`。
  > The IAE V2500 is a two-shaft turbofan engine specially designed for narrowbody aircraft. It is used to power a number of aircraft, including the Airbus A319, A320, and A321. — 原文提取
  > MTU has a 16 percent share in the IAE V2500 and is responsible for the entire low-pressure turbine as well as for numerous accessories. — 原文提取
- GE Vernova LM6000 Aeroderivative Gas Turbine Official Specifications · GE Vernova · [原站](https://www.gevernova.com/gas-power/products/gas-turbines/lm6000) · [主体档案：GE Vernova](../entities/companies/GE%20Vernova.md) · [本地原件](../../../raw/d54c192b941997cd760b734728a9cbff79e7990f118afcb68bea22cd1d577c62)
  材料版本 `digest-material-d54c192b941997cd760b734728a9cbff79e7990f118afcb68bea22cd1d577c62@1`；获取方式 `notebooklm_indexed_text`。
  > A leader in the +50 MW space, the LM6000\* has ~60 million operating hours and more than 1,500 units sold. — 原文提取
  > With ~60 million operating hours and more than 1,500 units sold, GE Vernova’s LM6000 aeroderivative gas turbine has more operating experience than any other aeroderivative gas turbine greater in the +40 MW space. — 原文提取
- WNT Energy Inc. Corporate Profile & Dongfang G50 Canada Cooperation Disclosure · WNT Energy Inc. · [原站](https://www.wntenergy.ca/) · [主体档案：WNT Energy Inc.](../entities/companies/WNT%20Energy%20Inc..md) · [本地原件](../../../raw/5296995abf722fc990c66b7157974327633e88251493752907a2af0abd8df0fb)
  材料版本 `digest-material-5296995abf722fc990c66b7157974327633e88251493752907a2af0abd8df0fb@1`；获取方式 `http_full_text`。
  > Practical power solutions for data centers, computing loads, and industrial users. — 原文提取
  > On 15 September 2026, WNT Energy Inc. and Dongfang Turbine Co., Ltd. signed a cooperation agreement to promote the Dongfang G50 gas turbine in Canada. — 原文提取

归属与范围：确认为 WNT Energy Inc. CTO Tony Hwong（Tony老师傅）于微信公众号「加村Energy这些事」发布的中文原创航改燃气轮机深度工程分析。本工作台已抓取并归档 8 份上游制造商与合作方一手文件（Mitsubishi Power Aero FT4000/FT8 官方产品手册 PDF 与历史沿革页、Mitsubishi Power FT4000 规格页、MTU Aero Engines JT8D-200/PW2000/V2500 官方参数页、GE Vernova LM6000 官方规格页及 WNT Energy Inc. 官网），发现并纠偏原文对 FT4000 自由动力透平架构与 JT8D 现役台数的口径差异，同时与本库 FTAI Aviation、Solaris、Doosan、Caterpillar 及俄亥俄州 BTM 研究完成交叉对账；Pratt & Whitney 官网（403）、ASME 论文库（403）、FAA DRS 动态页面及内部 Grok+AGY/WNT 模型底稿已显式登记 gaps。

来源缺口：

- `unavailable`：Pratt & Whitney 官网 JT8D/PW2000/PW4000 产品页与 RTX 新闻稿（2012 年 6 月 IAE 收购）在当前执行环境返回 HTTP 403，ASME 论文库（98-GT-417 / 89-GT-295 / GT2019-90617）返回 403 且 FAA DRS（TCDS E2EA / E9NE）为动态渲染壳未能直接抓取 PDF 原件，已通过公开搜索与合作伙伴 MTU 官方参数页交叉核验。 [线索](https://www.prattwhitney.com/en/products/commercial-engines/jt8d)
- `not_disclosed`：《退役航发盘点》供给池预测模型（2020–2035）与经济性测算（WNT 内部测算）及 Grok+AGY 双源加权评估底表属非公开模型工作底稿，Run-out 核心机 \$100k–\$450k 与 EPC 造价（\$624–\$1,150/kW）属挂牌要价或概念量级估算，非约束性成交报价。

[返回赛道总览](../赛道总览.md#digest-f207d95220bcea08) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
