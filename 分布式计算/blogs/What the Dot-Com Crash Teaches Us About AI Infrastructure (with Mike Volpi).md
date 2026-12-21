---
title: "What the Dot-Com Crash Teaches Us About AI Infrastructure (with Mike Volpi)"
type: blog_digest
sector: "分布式计算"
source: "The a16z Show"
published_at: "2026-11-11"
raw_sha256: "01ef5f9f29b4be4f26bf62188f1ea3a277dd70d36d3526da1c05f7f527f3196a"
material_version: "digest-material-01ef5f9f29b4be4f26bf62188f1ea3a277dd70d36d3526da1c05f7f527f3196a@1"
origin_url: "https://www.youtube.com/watch?v=LI3lxzHfRrU"
trigger_source: "The a16z Show"
trigger_url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEtaxGiHwjJnbQ_aCkRPngZUbZp7FwmRbqgMWqXdLOXcOA4syPHTEedn9TgawX0GF_jDJ93y8y_6mrE6EYsS0QuHo1-7b2n15DK4q6Gabi9QsohvZFnhdJ-tBx4d4YfNIqp"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "云厂扩张、CapEx与信贷"
topic_confidence: 0.7989
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "youtube"
stack_claims: [{"layer_id": "capex_orbital_frontier", "pattern_id": "neocloud_rpo_take_or_pay", "system": "Neocloud 资本缓冲与巨头供应商融资闭环", "entity": "CoreWeave", "mechanism": "约200家薄资本Neocloud面对重定价洗牌，超大规模云厂与芯片商则以股权注资和表外租赁担保换取模型厂十年算力RPO锁单。", "metric_or_tradeoff": "CoreWeave无担保债二级收益率达约15%，Project Jupiter贷款报89-91美分；Anthropic背负8954亿美元远期算力承诺。", "source_url": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEtaxGiHwjJnbQ_aCkRPngZUbZp7FwmRbqgMWqXdLOXcOA4syPHTEedn9TgawX0GF_jDJ93y8y_6mrE6EYsS0QuHo1-7b2n15DK4q6Gabi9QsohvZFnhdJ-tBx4d4YfNIqp"}, {"layer_id": "interconnect_networking", "pattern_id": "cpo_optical_switch", "system": "智算集群确定性光电路交换 (OCS) 演进", "entity": "Google", "mechanism": "AI集体通信(All-Reduce/All-to-All)流量连续可预测，可摒弃传统以太网电交换大缓存与查表统计复用，转向电路化光网络。", "metric_or_tradeoff": "OCS在TPU Pod降低互联功耗并提升效率，但多租户短连接Agent推理仍需分组交换弹性。", "source_url": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEtaxGiHwjJnbQ_aCkRPngZUbZp7FwmRbqgMWqXdLOXcOA4syPHTEedn9TgawX0GF_jDJ93y8y_6mrE6EYsS0QuHo1-7b2n15DK4q6Gabi9QsohvZFnhdJ-tBx4d4YfNIqp"}, {"layer_id": "silicon_memory_arch", "pattern_id": "gpu_hbm_scaleup", "system": "晶圆供给约束与 GPU 每瓦 Token 迭代", "entity": "NVIDIA", "mechanism": "晶圆厂与先进封装在3-5年维度锁死芯片供给上限并支撑旧卡留存，但数据中心电力封顶后Vera Rubin代际每瓦Token收入将加速旧卡淘汰。", "metric_or_tradeoff": "H100时租守住1.82-3.00美元以上并突破5年财务折旧，但新代架构单机架每瓦创收高2-3倍。", "source_url": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEtaxGiHwjJnbQ_aCkRPngZUbZp7FwmRbqgMWqXdLOXcOA4syPHTEedn9TgawX0GF_jDJ93y8y_6mrE6EYsS0QuHo1-7b2n15DK4q6Gabi9QsohvZFnhdJ-tBx4d4YfNIqp"}]
---

<a id="digest-01ef5f9f29b4be4f"></a>
# What the Dot-Com Crash Teaches Us About AI Infrastructure (with Mike Volpi)

2026-11-11 · The a16z Show · 有来源缺口

[本地原件归档](../../../raw/01ef5f9f29b4be4f26bf62188f1ea3a277dd70d36d3526da1c05f7f527f3196a) · 固定材料版本 `digest-material-01ef5f9f29b4be4f26bf62188f1ea3a277dd70d36d3526da1c05f7f527f3196a@1` · [一手原站](https://www.youtube.com/watch?v=LI3lxzHfRrU) · [触发线索（The a16z Show）](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEtaxGiHwjJnbQ_aCkRPngZUbZp7FwmRbqgMWqXdLOXcOA4syPHTEedn9TgawX0GF_jDJ93y8y_6mrE6EYsS0QuHo1-7b2n15DK4q6Gabi9QsohvZFnhdJ-tBx4d4YfNIqp)

## 观点

- 观点：AI 算力基建更可能重演「物理资产 100% 留存、高杠杆中间所有者洗牌」的出清路径，晶圆制造 3–5 年瓶颈避免了 1990 年代 WDM 一夜扩能 40–80 倍式的脉冲过剩，但电力封顶与巨头举债正重塑旧卡寿命与信用边界。
- 定义：a16z 播客对比 1995–2001 电信光纤泡沫与 2026 AI 算力周期的周期复盘，拆解供给弹性、GPU 折旧、Cisco 并购溃败及数据中心光电路交换演进。
- 背景与归属：The a16z Show（2026-11-11）Raghu Raghuram、Guido Appenzeller 对谈前 Cisco CSO 暨 Index Ventures 联创 Mike Volpi；三方均为一级市场投资人，具备看多底层长期效用与软件捕获窗口的立场。

## 光纤泡沫与 AI 基建对照及信贷穿透

| 维度 | 1995–2001 电信光纤周期 | 2026 AI 算力基建周期 |
| :--- | :--- | :--- |
| 宏观体量与供给 | CapEx 占 GDP 不足 1%；WDM 使单纤容量暴涨 40–80 倍 | 占 GDP 约 2%；晶圆与封装约束锁死 3–5 年供给弹性 |
| 寿命与出清 | 暗光纤长期闲置；WorldCom 等破产，设备商承压 | H100 守住 \$1.82–\$3.00/h；约 200 家薄资本 Neocloud 面临洗牌 |

1. Cisco 溃败复盘与并购纪律：Volpi 亲历客户恐慌性重复下单与供应商融资，下游违约令 Cisco 单季业绩骤降 35%–40%、减记约 \$2.5B 库存、股价 6 个月从约 \$80 跌至约 \$9。其操盘约 70 宗并购（1/3 爆款 / 1/3 稳健 / 1/3 失败，代表作 \$6.9B 收购 Cerent），强调在产品验证期买入并保留独立建制。
2. 确定性光交换范式迁移：Volpi 指出大型集群集体通信流量高度连续可预测，终将推动数据中心内部由统计分组交换转向确定性电路光交换，给传统以太网交换霸主带来创新者窘境，与 Google TPU Pod 部署 OCS 相互印证。
3. 跨周期资本开支与信用对账：将本场访谈与 [a16z Growth《The $1 Trillion AI Buildout》报告](../../AI应用与开发工具/blogs/The%20a16z%20Show_%20The%20$1%20Trillion%20AI%20Buildout%20%28State%20of%20Markets%29%20&%20Raghu%20Raghuram%20on%20AI,%20Robotics%20and%20the%20Rebirth.md)、[Will Manidis & Joe Roberts《The Commanding Heights》导读](../../AI产业与商业/blogs/硅谷教父蒂尔门徒145页雄文震动华尔街：大模型只是免费赠品%EF%BC%81巴菲特买报社亏掉60%的教训正在AI重演.md) 对照可见，电力配额正取代光纤铺设成为硬边界；需求端承诺与二级信用定价可进一步对照 [Anthropic 路演及 S-1/A 核查](../../AI产业与商业/blogs/Anthropic%20路演纪要全文+PPT.md) 与 [Barclays《AI CDS》信贷研究导读](../../宏观与金融/blogs/2008再现%EF%BC%81一文读懂华尔街最热门交易：AI%20CDS.md)。

## 交叉核查与口径边界

- 本工作台核查：Guido 警告电力封顶下 Vera Rubin 每瓦产值代差将迫使老卡退场；信贷重定价已现（Project Jupiter 跌至 89–91 美分、CoreWeave 债息约 15%、Amazon TTM FCF -\$423.57 亿、长债增至 \$1,731.25 亿、Anthropic 承诺 \$8,954 亿，10 家 AI 发行人占 CDX IG 8% 权重却占 16% 风险）。
- 本工作台推断：供应商融资已升级为巨头股权注资加表外担保换取十年锁单，薄资本 Neocloud 与项目 SPV 将率先承压。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Index Ventures联合创始人Mike Volpi与Raghu Raghuram、Guido Appenzeller在《The a16z Show》对比1990年代光纤泡沫与本轮AI基建投资。
> — 原文摘录，文字段落 1；证据 `digest-material-01ef5f9f29b4be4f26bf62188f1ea3a277dd70d36d3526da1c05f7f527f3196a-excerpt-1@1`

一手材料：

- What the Dot-Com Crash Teaches Us About AI Infrastructure (with Mike Volpi) · The a16z Show · [原站](https://www.youtube.com/watch?v=LI3lxzHfRrU) · [主体档案：a16z](../entities/funds/a16z.md) · [本地原件](../../../raw/86a5157969414062d9fbdd465ae0fd8924942acd67b358c1d3e47453c26afc9e)
  材料版本 `digest-material-86a5157969414062d9fbdd465ae0fd8924942acd67b358c1d3e47453c26afc9e@1`；获取方式 `search_web_verified_summary`。
  > Official Episode Chapters (YouTube ID: LI3lxzHfRrU): - 00:00 Intro - 00:53 The internet buildout vs. — 原文提取
  > Verified Core Arguments & Quantitative Data Points (from search\_web cross-verification): 1. Scale & GDP Share: Guido Appenzeller notes that 1990s internet infrastructure investment consumed only a fraction of a percent of U.S. — 原文提取

归属与范围：一手信源穿透至 The a16z Show 于 2026-11-11 发布的官方单集（YouTube 视频 ID LI3lxzHfRrU《What the Dot-Com Crash Teaches Us About AI Infrastructure (with Mike Volpi)》与 Simplecast 同步单集《What the Internet Boom Teaches Us About the AI Buildout》），对话嘉宾为 Index Ventures 联合创始人、前 Cisco 企业发展高级副总裁 Mike Volpi，主持人 Raghu Raghuram（a16z 普通合伙人、前 VMware CEO）与 Guido Appenzeller（a16z 合伙人）。受沙箱访问限制未能下载 54 分钟完整音视频逐字稿，已留存 search\_web 多路核验摘要快照并显式登记 unavailable 缺口；正文结合库内 ING 数据中心债 BWIC、AWS CEO 访谈与 26Q3 10-Q、Barclays AI CDS 与 Anthropic S-1/A 完成实证对账。

来源缺口：

- `unavailable`：完整播客音频流（约 54 分钟全片）及逐字稿全文（Full Transcript）受沙箱网络限制未本地下载归档，当前一手存证基于 search\_web 多路交叉核验的官方单集章节大纲（00:00–53:46）、逐字引语与定量摘要。 [线索](https://www.youtube.com/watch?v=LI3lxzHfRrU)

[返回赛道总览](../赛道总览.md#digest-01ef5f9f29b4be4f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
