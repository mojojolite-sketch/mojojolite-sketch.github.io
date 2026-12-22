---
title: "AIDC 表后燃气供电（BTM）与造价通胀实证：Turner & Townsend 2026-27、WNT 25 GW 窗口与阿尔伯塔电网复盘"
type: blog_digest
sector: "分布式计算"
source: "WNT Energy Inc. (Tony Hwong) · 加村Energy这些事"
published_at: "2026-11-28"
raw_sha256: "bb4328eb3d9f4a23e20f53b033784dc6bf2f66df66a1f41ff022a2422b52243b"
material_version: "digest-material-bb4328eb3d9f4a23e20f53b033784dc6bf2f66df66a1f41ff022a2422b52243b@1"
origin_url: "https://www.wntenergy.ca/"
trigger_source: "加村Energy这些事"
trigger_url: "https://mp.weixin.qq.com/s/exslglukrcJZ44YCpEo4UA"
trigger_title: "源荷协同：重构 AIDC 冗余体系，降低建设成本"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "供电、燃机与并网基建"
secondary_topics: ["液冷、水务与机房落地"]
topic_confidence: 0.6442
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "阿尔伯塔 50 MW BTM 源荷协同微电网", "entity": "WNT Energy Inc.", "mechanism": "上游双燃料燃机+站级 GFM BESS 接力配机柜 48V BBU 替 2N 中央大 UPS 及 60MW 柴发，五级时间尺度无盲区切换并支持 20%-30% 负荷 20-500ms DTT 快切。", "metric_or_tradeoff": "净减配电及柴发约 3,940 美元/kW-IT；若租户强制 60Hz 交流母线，50Hz 燃机需加全功率 AFE+PCS 带来 1.5%-2.5% 损耗。", "source_url": "https://mp.weixin.qq.com/s/exslglukrcJZ44YCpEo4UA"}, {"layer_id": "thermal_cooling_facility", "pattern_id": "ultrapure_water_closed_loop", "system": "高温 DLC + 极寒闭式绝热干冷系统", "entity": "WNT Energy Inc.", "mechanism": "单相冷板 DLC 将供回液温升至 25-32/35-45°C（36 台 1.35MW CDU 带走 82% 显热），耦合 16 台 -45°C 闭式干冷器与板换取消冷水机组。", "metric_or_tradeoff": "年均 PUE 1.097（峰值 1.15）、WUE 低于 0.15 m³/MWh；冷源投资降 61.9%（减 760 美元/kW-IT），乙二醇折减限制干管流速。", "source_url": "https://mp.weixin.qq.com/s/exslglukrcJZ44YCpEo4UA"}]
---

<a id="digest-bb4328eb3d9f4a23"></a>
# AIDC 表后燃气供电（BTM）与造价通胀实证：Turner & Townsend 2026-27、WNT 25 GW 窗口与阿尔伯塔电网复盘

2026-11-28 · WNT Energy Inc. (Tony Hwong) · 加村Energy这些事 · 有来源缺口

[本地原件归档](../../../raw/bb4328eb3d9f4a23e20f53b033784dc6bf2f66df66a1f41ff022a2422b52243b) · 固定材料版本 `digest-material-bb4328eb3d9f4a23e20f53b033784dc6bf2f66df66a1f41ff022a2422b52243b@1` · [一手原站](https://www.wntenergy.ca/) · [触发线索（加村Energy这些事）](https://mp.weixin.qq.com/s/exslglukrcJZ44YCpEo4UA)

## 观点

- 观点：==北美 AI 机房造价已升至 US\$14.00–16.00/W 且 2029–2030 年存在约 25 GW 表后供电名义缺口，自备燃气==发电与确定性管输（NGTL 直连）正成为可融资交付硬约束，但关联设备方 50 MW 降本模型待 OEM 与监管终裁核验。
- 定义：面向高密度 AIDC（人工智能数据中心）负荷，以天然气表后发电（BTM/BYOP/BYOG，电网表计后自建电源）绕开并网排队并配合管输锁定的能源基建路径。
- 背景与归属：综合温哥华顾问 WNT Energy（CTO Tony Hwong，2026-09-15 签约推广东方汽轮机 50 Hz Dongfang G50）、Turner & Townsend 2026-27 报告与阿尔伯塔 AESO、MSA 官方报告。

<!-- primary-visual-gallery:begin -->
![原论文 p.27 · Figure 17: Spinning reserve directives (January 13, 2024)](assets/auto_pdf_bb4328eb_p27.webp)
![原论文 p.51 · Figure 39: Spinning reserve directives (April 5, 2024)](assets/auto_pdf_bb4328eb_p51.webp)
<!-- primary-visual-gallery:end -->

## 全球造价通胀与规模效应失灵

高密度 AI 算力负载全面取代通用云计算后，传统数据中心「做大单体即可摊薄单瓦造价」的规模经济法则正在失效。工程咨询机构 Turner & Townsend 于 2026-10-22 发布《Data Centre Construction Cost Index 2026-27》，以 60 MW 典型设计为统一基准，覆盖全球 62 个市场（含 17 个欧洲市场、13 个北美市场及新增香港、里约热内卢、巴塞罗那等 12 个市场）、500+ 在建或已完工项目与 401 位行业受访者，清晰呈现了本轮造价通胀结构：

- 造价通胀与 AI 溢价分层：52% 受访者经历 6%–15% 的显著建造成本通胀，北美与欧洲单位瓦特造价同比大涨 13%。美国市场均价升至 US\$12.08/W，AI-ready 设施较通用云计算中心存在约 10% 溢价；配备超高密机柜、直接液冷（Direct Liquid Cooling，将冷却液直接导入芯片冷板散热的高密方案）与加速赶工的最先进 AI-specific 机房，单瓦造价已推升至 US\$14.00–16.00/W。
- 全球成本梯度与技工短缺：东京以 US\$18.28/W 连续四年居全球最高，大阪（US\$17.15/W）与苏黎世（US\$15.93/W）紧随其后。工程要素端，81% 受访者面临 MEP（机械、电气与暖通空调系统，机电土建核心环节）熟练技工短缺。需求侧过去 12 个月已有 39% 受访者主建 AI-ready 设施，53% 预计未来一年转向 AI-dominant（人工智能主导型）负载，赶工与高密改造持续推高边际成本。

## 北美 134 GW 硬上限与 25 GW BTM 窗口

WNT Energy 在 2026-11 专题研究中逐项核查了北美 2027–2028 年已申报队列中的 616 个项目（合计约 75 GW，覆盖总队列 96%）。从交付节奏看，2027 年新增容量约 95% 来自已在建项目，而 2030 年交付高度依赖尚未破土的新建产能。2027–2030 年基准累计交付为 134 GW，已在 2026-11-03 美国中期选举后因许可与补贴预期微调下修约 6.9 GW（降幅 4.9%）。电力供应构成绝对硬上限：产能上行弹性仅约 10 GW，政策与并网审批滞后带来的下行风险高达约 18 GW。

由于公用电网并网排队动辄数年，自 2029 年起新增兆瓦将高度依赖表后自备发电（BTM，Behind-the-Meter，现场电源直接向算力园区供电），2029–2030 年北美 BTM 名义需求窗口约 25 GW。重型燃机等长周期主设备订单须提前 12–18 个月锁定。在审批路径上，美国得州算力园区已分化为两条线：接入主干网走 ERCOT（得州电力可靠性委员会）大负荷并网审计，纯表后燃气路径则走 TCEQ（得州环境质量委员会）空气排放许可，借此绕开电网排队。

## 阿尔伯塔电网双事件实证与管输选型约束

加拿大阿尔伯塔省 2024 年两起供电危机，为高可靠性算力园区倾向自备电源提供了直接实证。据阿尔伯塔市场监测机构 MSA（Market Surveillance Administrator，独立电力与天然气市场监管机构）2024-08-06 官方审查报告，两起事件的触发机制截然不同：

第一起是 2024-01-13 极寒尖峰事件。当日气温跌破 -40°C，创纪录用电负荷叠加机组非计划跳机，加上卑诗省（BC）与美国西北方向（US NW）跨省进口受限，电力调度机构 AESO 在约 12,000 MW 系统负荷下预警 100–200 MW 供电缺口（卡尔加里负荷约 1,650 MW，若启动轮停每次 30 分钟须压降 50 MW）。最终当局通过电视、广播与手机应用发布全省阿尔伯塔应急警报（Alberta Emergency Alert），1 小时内压降约 350 MW 负荷，才险免刚性切负荷（firm load shed，防止电网频率崩溃的强制断电保护）。

第二起是 2024-04-05 非高峰刚性切负荷事件，高用电需求与该事故无直接关联。早在 4 月 3 日，系统原本处于供给盈余，但风电与光伏同步骤降约 3,000 MW，迅速翻转为能源紧急警报（Energy Emergency Alert）；延续至 4 月 5 日清晨，火电机组接连连锁跳机减少约 4,000 MW 出力，叠加风电较预测再少约 400 MW，最终迫使电网执行 244 MW 刚性切负荷——这是 2013 年以来阿尔伯塔首次刚性切负荷。

针对暴露出的调度制度短板，MSA 在供给缓冲监管规则（Supply Cushion Regulation, SCR，要求保留最低安全发电备用的制度）框架下提出 7 项整改建议，其中五项核心机制包括：第一，在重构电力市场（Restructured Energy Market, REM）与日前市场（Day-Ahead Market, DAM，提前一天锁定发用电计划的机制）建立高效机组组合（unit commitment）——4 月 5 日切负荷时 Battle River 5 号机组处于商业离线状态，若适用 SCR 则 AESO 本可提前指令其开机；第二，复核市场供给缓冲（Market Supply Cushion）测算并留存公开数据（含净进口与受约束压减出力）；第三，超越 ISO 规则 203.6，公开卑诗省与蒙大拿-阿尔伯塔联络线（BC/MATL）紧急进口能力核算方法；第四，发布系统事故审查报告并强化 SCR 合规监测；第五，要求市场参与者改进实时可用出力申报，纠正忽视气温与厂址限制、惯性按满额装机申报的做法。

转向表后燃气供电后，风险转移至燃料管输确定性。WNT-WP-GAS-2026-01 引用 AER ST98 展望显示，阿尔伯塔可销售天然气产量将由 2025 年 11.5 Bcf/d 升至 2035 年 13.5 Bcf/d，但新增气源集中于西北部 Montney 与 Foothills Front，与中部及南部算力园区选址明显错位。远期气价自 2026 冬季重返 C\$3/GJ 上方，冬季一次可中断限气造成的算力停机损失足以吞噬全年 C\$0.1–0.2/GJ 气价折扣，因此确定性（Firm，供给紧张时不被削减的最高优先级保障）管输合约必须在项目融资前锁定：

| 路径 / 市场口径 | 关键约束与适用条件 | 一手数据锚点 |
| --- | --- | --- |
| 本地燃气公用事业 | 城镇边缘起步接口简单，受配气网容量上限约束 | WNT-WP-GAS-2026-01 |
| 生产商 / 中游处理厂支线 | 贴近 Deep Basin 气田具距离优势，需防单点中断 | WNT-WP-GAS-2026-01 |
| NGTL 主干网直连 | 最易获贷款机构承保认可，须配确定性输气合约 | WNT-WP-GAS-2026-01 |
| 阿尔伯塔 BTM vs 得州 BTM | 阿尔伯塔跟踪 AHI/Wheatland/Redcliff/Grande Prairie/ALTO 5 园区；得州 BTM 走 TCEQ 空气许可 | WNT 2026-11 报告 |

## 交叉核查与口径边界

本工作台核查确认：WNT Energy 与东方汽轮机存在商业推广关联（Dongfang G50 首批 2027 交付），其阿尔伯塔 50 MW 预算属 Pre-FEED Class 4+（精度 -20%/+30%）模型且缺商业签约底价；中国预制设备关税须提前获 CBSA 预裁定，50 Hz 燃机切油窗与干式低排放免注水待 OEM 协议锁定；AUC Proceeding 30261、Synapse Olds 驳回卷及拟议 Bill 42、Bill 12 因监管站 403 或超时未抓原件，待补档。

本工作台推断，2029–2030 年表后燃气供电的真实融资门槛已由单纯度电成本，转向 NGTL 确定性管输锁量、空气排放许可进度与 OEM 交付担保的三重核验。

---

## 原文摘录与一手信源存证

> 评估任何数据中心降本方案之前，首先需要在全球造价坐标系中确立客观锚点。根据 Turner & Townsend 发布的《2026–27 全球数据中心建设成本指数》（覆盖全球 62 个市场、500 余个真实交付项目与 401 位行业受访者，以 60 MW 风冷超大规模项目纯建安口径为基准）\[1\]，全球 62 个市场的平均建造单价已达11.70 US\$/W（中位数11.57 US\$/W），但区域分化极为显著：最低的上海为5.79 US\$/W，最高的东京达18.28 US\$/W，极差高达3.16 倍——这意味着同一座 60 MW设施仅建造端投资便相差约 7.50 亿美元（上海约 3.47 亿美元，东京约 10.97 亿美元）。
> — 原文摘录，文字段落 1；证据 `digest-material-bb4328eb3d9f4a23e20f53b033784dc6bf2f66df66a1f41ff022a2422b52243b-excerpt-1@2`

> 上述四大病灶清晰表明：要在北美实现大幅度降本，须依次精简跨层重复冗余设备（改架构）、打破西方单一硬件溢价（改供应链）、把高工时精细配线焊接移出北美寒区现场（改制造边界），并压缩总包层级与工期（改组织模式）。
> — 原文摘录，文字段落 2；证据 `digest-material-bb4328eb3d9f4a23e20f53b033784dc6bf2f66df66a1f41ff022a2422b52243b-excerpt-2@2`

一手材料：

- WNT Energy Inc. Corporate Profile & Dongfang G50 Canada Cooperation Disclosure · WNT Energy Inc. · [原站](https://www.wntenergy.ca/) · [主体档案：WNT Energy Inc.](../entities/companies/WNT%20Energy%20Inc..md) · [本地原件](../../../raw/5296995abf722fc990c66b7157974327633e88251493752907a2af0abd8df0fb)
  材料版本 `digest-material-5296995abf722fc990c66b7157974327633e88251493752907a2af0abd8df0fb@1`；获取方式 `http_full_text`。
  > Practical power solutions for data centers, computing loads, and industrial users. — 原文提取
  > On 15 September 2026, WNT Energy Inc. and Dongfang Turbine Co., Ltd. signed a cooperation agreement to promote the Dongfang G50 gas turbine in Canada. — 原文提取
- Turner & Townsend Data Centre Construction Cost Index 2026-27 · Turner & Townsend · [原站](https://www.turnerandtownsend.com/insights/data-centre-construction-cost-index-2026-27/) · [主体档案：Turner & Townsend](../entities/companies/Turner%20%26%20Townsend.md) · [本地原件](../../../raw/6638a367a6b468ecfeaa13ce9d71fec4d0834d495a4601ddc72845d1ac03c836)
  材料版本 `digest-material-6638a367a6b468ecfeaa13ce9d71fec4d0834d495a4601ddc72845d1ac03c836@1`；获取方式 `curl_verified_primary`。
  > Our tenth annual index is here and it's the broadest view of the global data centre market we've ever produced. — 原文提取
  > The global data centre sector has moved from a niche part of commercial real estate to a major driver of construction activity and the wider economy. — 原文提取
- AESO Newsroom: Albertans Asked to Conserve Power to Minimize Potential for Rotating Outages (January 13, 2024) · Alberta Electric System Operator (AESO) · [原站](https://www.aeso.ca/aeso/newsroom/albertans-asked-to-conserve-power-to-minimize-potential-for-rotating-outages/) · [主体档案：Alberta Electric System Operator (AESO)](../entities/companies/Alberta%20Electric%20System%20Operator%20%28AESO%29.md) · [本地原件](../../../raw/b4475583239db97a88809c40674970ea1f1ebb0baf5f9d9a2c89dac1e930e955)
  材料版本 `digest-material-b4475583239db97a88809c40674970ea1f1ebb0baf5f9d9a2c89dac1e930e955@1`；获取方式 `curl_verified_primary`。
  > CALGARY, ALBERTA, January 13, 2024—The AESO declared a Grid Alert today at 3:30 p.m. in response to ongoing extreme cold temperatures across western Canada, restricted imports and very high demand. — 原文提取
  > Albertans are asked to immediately reduce their electricity use to essential needs only. Reducing peak electricity demand through province-wide conservation will minimize the high potential for rotating outages this evening. — 原文提取
- Alberta Electricity System Events on January 13 and April 5, 2024: MSA Review and Recommendations · Alberta Market Surveillance Administrator (MSA) · [原站](https://www.albertamsa.ca/assets/Documents/January-and-April-2024-Event-Report.pdf) · [主体档案：Alberta Market Surveillance Administrator (MSA)](../entities/companies/Alberta%20Market%20Surveillance%20Administrator%20%28MSA%29.md) · [本地原件](../../../raw/25f96d5bd98af9ee84b152cb2c15bb14afcc31d4da24224921e754fb218bb927)
  材料版本 `digest-material-25f96d5bd98af9ee84b152cb2c15bb14afcc31d4da24224921e754fb218bb927@1`；获取方式 `curl_verified_primary`。
  > EXECUTIVE SUMMARY ........................................................................................................... — PDF p.2
  > 1.1 Event summary ........................................................................................................... — PDF p.2

归属与范围：确认为 WNT Energy Inc. CTO Tony Hwong（Tony老师傅）于微信公众号「加村Energy这些事」发布的原创工程经济研究深化版（基于 WNT Energy 2026-11《北美 AIDC 造价解构与系统级降本路径深度分析》）。已抓站核验并归档 4 份上游一手/参照来源（WNT Energy 官网含 2026-09-15 东方汽轮机 G50 加拿大合作披露、Turner & Townsend 2026–27 全球数据中心建设成本指数、AESO 2024-01-13 Grid Alert 公告、Alberta MSA 2024 年 1 月与 4 月电力事件审查报告 PDF），并锚定 Tony Hwong、WNT Energy Inc. 与 Dongfang Turbine Co., Ltd. 实体关系；AUC Proceeding 30261 / Synapse Olds 裁决与阿省拟议 Bill 42/Bill 12 原卷因目标站点 403/SSL 超时以第三方权威检索交叉核验并显式登记 unavailable 缺口。

来源缺口：

- `unavailable`：AUC Proceeding 30261（Greenlight Electricity Centre 1,864 MW 联合循环电厂及邻近 Meta Sturgeon County 园区）与 2026-08-17 AUC 驳回 Synapse Olds 园区（1.4 GW 燃气 + 600 台/1,800 MW 应急柴油机）裁决原卷，以及阿尔伯塔省 2026 年 11 月拟议 Bill 42（近零冷却水消耗、余热回收与 600 m 住宅退距）与 Bill 12 立法文本，因目标监管站点返回 403 或 SSL 超时未直拉全本，已通过 CBC、Blakes、WaterTechOnline 与 RMA Alberta 公开检索交叉核验核心裁决结论与条款。 [线索](https://www.auc.ab.ca/)
- `not_disclosed`：文中阿尔伯塔 50 MW Critical IT 算例的 WBS-00 至 WBS-09 预算属于 Pre-FEED Class 4+（精度带 -20% / +30%）工程经济模型，未披露具体供应商非公开报价底价与已签约商业项目主体；中国预制设备关税归类须在锁定订单前取得 CBSA 约束性预裁定（Advance Ruling），50 Hz 燃机在线切油时间窗与干式 DLE 免注水能力须由 OEM 技术协议实测锁定，且阿省 Bill 42 截至 2026-11-28 仍为拟议立法状态。

[返回赛道总览](../赛道总览.md#digest-bb4328eb3d9f4a23) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
