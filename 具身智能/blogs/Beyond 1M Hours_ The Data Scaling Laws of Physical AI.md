---
title: "Beyond 1M Hours: The Data Scaling Laws of Physical AI"
type: blog_digest
sector: "具身智能"
source: "Maxinsights · Official Engineering Blog"
published_at: "2026-09-09"
raw_sha256: "7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a"
material_version: "digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a@2"
origin_url: "https://www.maxinsights.ai/beyond-1m-hours.html"
trigger_source: "Max Insights · Official Engineering Blog"
trigger_url: "https://www.maxinsights.ai/beyond-1m-hours.html"
user_comments: "[TG#245] dyna和genie的数据都是用max insight的，这篇博客很有参考价值 | [TG#246] \"GENE's data engine combines these sources rather than choosing one: third-person video for breadth, egocentric video for natural interaction, and instrumented gloves for high-fidelity hand motion and tactile signals.\" | [TG#247] \"So the scaling law is also a manufacturing law, and that changes which metric the business runs on. Cost per recorded hour is easy to measure and is what procurement asks for. What governs the business is cost per usable training hour — one that cleared calibration, sync, annotation, and QC for the supervision actually being bought. What governs the model is one step further out: cost per unit of new physical information — the measure that tells you whether each additional decade of hours is still buying capability.\" - 这段真是太好了 | [TG#248] \"One clarification, since this is where the framework is easiest to attack: Axis I coverage is breadth — more environments, people, and objects across the same kind of recording. Axis II is depth — how much of each interaction the recording preserves. Adding a thousand new kitchens is Axis I; capturing contact and object states inside the kitchens you already have is Axis II.\" - tech details with clear definition，这篇文章竟然是免费的。 | [TG#249] \"It should know what it already holds, at the level of state coverage rather than hours and task labels. It should estimate where that coverage is thin. It should acquire against that estimate alongside its volume targets, seeking new states as well as new hours — rare interactions, difficult geometries, underrepresented object classes. And it should route each hour to the level of supervision its expected value justifies, since full geometric annotation is worth paying for on some recordings and wasted on others.\" 我太同意了 | [TG#250] \"Three numbers make that measurable: end-to-end pipeline yield, marginal information gain per delivered hour, and coverage against a declared state taxonomy. Only the first is well-defined today. The second and third are open problems, and whoever defines them first will set the standard the market prices against.\""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.8945
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "MaxSLAM 与四步主动数据引擎", "entity": "Maxinsights", "mechanism": "自研双目硬同步穿戴终端 MaxSLAM 结合 8 国劳务网络与状态级库存盘点，实现按信息增益靶向采集第一视角多模态交互数据", "metric_or_tradeoff": "MaxSLAM 绝对轨迹误差 RMSE 4.24mm、帧完整率 99.90%；截至 2026 秋累计采集 200 万小时并交付 150 万小时可用语料", "source_url": "https://www.maxinsights.ai/beyond-1m-hours.html"}, {"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "GENE-26.5 三源引擎与 MaxGlove", "entity": "Genesis AI", "mechanism": "融合第三视角视频、20 万小时第一视角视频及 1:1:1 电子皮肤触觉手套，显式采集手部运动学与指尖接触力映射全尺寸灵巧手", "metric_or_tradeoff": "多项复杂灵巧技能仅需不足 1 小时真机数据即达自主执行，但穿戴手套难替代刚性精密装配中的机载六维力矩闭环", "source_url": "https://www.maxinsights.ai/beyond-1m-hours.html"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "MaxLoop 自动化质检与标注管线", "entity": "Maxinsights", "mechanism": "流式多模态 Agent 在数据上传瞬间校验标定漂移、亚毫秒帧同步与手部遮挡，并按期望价值分级路由四级语义及 9 类物理模态标注", "metric_or_tradeoff": "反馈周期压缩至当日、人工质检成本降 80%；端到端四门良率由 81.45% 升至 96.06%（实证综合交付率超 75%）", "source_url": "https://www.maxinsights.ai/beyond-1m-hours.html"}]
---

<a id="digest-7cd8c0adb7118dba"></a>
# Beyond 1M Hours: The Data Scaling Laws of Physical AI

2026-09-09 · Maxinsights · Official Engineering Blog · 有来源缺口

[本地原件归档](../../../raw/7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a) · 固定材料版本 `digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a@2` · [一手原站](https://www.maxinsights.ai/beyond-1m-hours.html)

> [!IMPORTANT]
> 用户关注点（TG）：\[TG#245\] dyna和genie的数据都是用max insight的，这篇博客很有参考价值 | \[TG#246\] "GENE's data engine combines these sources rather than choosing one: third-person video for breadth, egocentric video for natural interaction, and instrumented gloves for high-fidelity hand motion and tactile signals." | \[TG#247\] "So the scaling law is also a manufacturing law, and that changes which metric the business runs on. Cost per recorded hour is easy to measure and is what procurement asks for. What governs the business is cost per usable training hour — one that cleared calibration, sync, annotation, and QC for the supervision actually being bought. What governs the model is one step further out: cost per unit of new physical information — the measure that tells you whether each additional decade of hours is still buying capability." - 这段真是太好了 | \[TG#248\] "One clarification, since this is where the framework is easiest to attack: Axis I coverage is breadth — more environments, people, and objects across the same kind of recording. Axis II is depth — how much of each interaction the recording preserves. Adding a thousand new kitchens is Axis I; capturing contact and object states inside the kitchens you already have is Axis II." - tech details with clear definition，这篇文章竟然是免费的。 | \[TG#249\] "It should know what it already holds, at the level of state coverage rather than hours and task labels. It should estimate where that coverage is thin. It should acquire against that estimate alongside its volume targets, seeking new states as well as new hours — rare interactions, difficult geometries, underrepresented object classes. And it should route each hour to the level of supervision its expected value justifies, since full geometric annotation is worth paying for on some recordings and wasted on others." 我太同意了 | \[TG#250\] "Three numbers make that measurable: end-to-end pipeline yield, marginal information gain per delivered hour, and coverage against a declared state taxonomy. Only the first is well-defined today. The second and third are open problems, and whoever defines them first will set the standard the market prices against."

## 观点

- 观点：==物理AI数据竞争已从纯小时数堆砌转向“规模×单小时经验密度”与端到端制造良率==；Maxinsights凭200万+小时与99.90% SLAM完整度切入头部底座，但面临买方集中压力。
- 定义：Maxinsights（海宇数维）白皮书MI-RSCH-001提出双轴缩放框架、五元状态转移模型与三级单位经济账本。
- 背景与归属：综合Maxinsights 2026-09白皮书、MaxSLAM博客、2026-10 Business Wire融资稿及Dyna-2.1一手披露。

## 旧范式痛点与工程基线对照

2026年上半年全球物理AI领域融资额攀升至\$47.4B（约合2025年下半年的4x），但头部具身模型团队普遍撞上“录得多、训不进”的供给墙：低成本粗采的第一视角视频充斥丢帧、手部遮挡、同步漂移与重复动作，导致下游模型训练有效利用率暴跌。

Maxinsights（海宇数维，总部位于美国Santa Clara，并在中国、印尼、土耳其、墨西哥设有运营基地）在2026-09-09发布的白皮书MI-RSCH-001中提出物理AI数据缩放公式：有效经验（Effective experience）约等于总时长（Scale/Breadth）乘以单小时信息量，即Experience Density（经验密度，衡量单位录制小时内包含的新颖物理交互状态与有效动作信息量）。在2026-10-22经BUSINESS（商业资讯机构前缀）WIRE（美国商业资讯通稿平台，全称Business Wire）修订发布的融资稿中，这家由Waymo、Google与Microsoft ALUMS（前员工校友团队）创立的公司宣布完成\$30M融资，由Peak XV Partners（Rohit Agarwal）领投，Tola、SPC、INCE与Alumni Ventures跟投。

![Maxinsights《Beyond 1M Hours》核心架构：双轴正交矩阵 (Breadth × Depth)、五元物理状态转移与三级制造良率账本](assets/maxinsights_beyond_1m_hours_scaling_matrix.svg)

## 三级良率账本、五元状态与全栈产品矩阵

白皮书把第一视角数据生产拆解为三级单位经济账本，揭示了良率复利对真实训练成本的决定性作用：

- 第一级（Recorded Hour，原始录制小时）：表面人工与场租报价集中在\$2至\$10/小时。
- 第二级（Usable Training Hour，可用训练小时）：须连过采集规范、传感器同步、SLAM重建与质检四关。单关95%对应端到端良率0.95^4 = 81.45%（约81%），提至99%则达0.99^4 = 96.06%（约96%），15个百分点在1,000万小时产线上省下150万小时返工；若单关仅70%，综合良率跌至24.01%，\$8/小时将折算暴涨至\$33.3/小时。
- 第三级（Unit of New Physical Information，单位新增物理信息）：按五元物理状态转移(S_t, a_t) → S_{t+1}建模，S_t = (H_t手部, B_t身体, O_t物体, C_t接触力, E_t环境)。成本梯度为H_t最便宜、B_t/E_t居中、O_t昂贵、C_t最难但信息密度最高。白皮书据此提出四步生产引擎与三项KPI（管线良率、边际信息增益、状态覆盖度），并坦承后两项仍属开放难题。

四道质检环节复利放大导致低良率产线真实成本飙升4倍 → 自研MaxSLAM、MaxLoop当天闭环与MaxGlove触觉手套压高良率 → ==将累计采集推至超200万小时（150万小时可入模、峰值45万小时/月），切入Dyna-2与Genesis AI底座==（失效边界：全球愿为百万小时级数据买单的前沿基础模型客户上限仅约20至30家，买方自建或转型评估将压制纯数据代工溢价）。

### 三款自研工具与公开评测基准

公司由CEO Yuguang "YG" Yuan（上海交大/Haas，曾创Mega Gear Robotics并退出，后在Eaton掌管\$150M业务及1,500+团队）与CTO（首席技术官）Kun Wang（北大出身，曾任Google X/Waymo及轻舟智航QCraft高管，带过1,000+团队与百万辆级量产车）领衔，目前已铺开8国网络（3,500至5,000+外包采集员、50,000+真实场景点位），服务30+客户（8家高频复购）。配套三款自研工程组件：

- MaxSLAM（2026-08-20博客）：面向动态第一视角的多目重建引擎，在覆盖Picking与Placing（机械臂或人手将目标物精确放置到指定位置的动作类别）等4类共20条序列（58.37分钟）中，绝对轨迹误差ATE（衡量估计Trajectory空间轨迹与真值整体偏差）的RMSE（均方根误差）低至4.24 mm、P95误差8.63 mm、姿态角0.57度、Trajectories（多条三维轨迹集合）完整度99.90%。
- 横向基线对照：同一20条序列集上，ORB-SLAM3完整度74.30%（14.89 mm）、OKVIS2完整度72.50%（13.94 mm）、Basalt完整度99.80%但误差高达80.12 mm，MaxSLAM较Basalt把轨迹误差压降了94.7%。
- MaxLoop与MaxGlove：MaxLoop将1至2周离线抽检压至当天实时反馈，声称削减90%审核人力与80%质检成本；MaxGlove直击手套每天10至20分钟重复标定痛点，目标2027年交付100万小时力觉接触数据。

## 供应链穿透验证与竞品正反对账

通过交叉比对下游模型发布稿，Maxinsights的两大头部客户合作关系得到一手印证，且须严格区分同名主体：

![Maxinsights 具身数据供应链穿透：Dyna-2 与 Genesis AI (GENE-26.5) 底座咬合、主体消歧及 Eidon AI 正反对账](assets/maxinsights_dyna_genesis_vs_eidon_supply_chain.svg)

- Dyna-2底座供给：Maxinsights是Dyna Robotics旗下Dyna-2最大第一视角供应商；Dyna-2在1K/10K/100K/1M小时验证幂律增益，零样本成功率从Dyna-1的46%升至87%，39项任务均值从约20%升至53%。
- Dyna-2.1长程验证：2026-09-29发布的Dyna-2.1在Taku本体跑出1小时无剪辑叠衣及24小时850+餐巾（99.4%），引入URR、高层规划Orchestrator（编排器，拆解长程指令并调度底层策略）与METR 50%时间视界，并参照BUILD AI的Egocentric-100K。
- Genesis AI：Maxinsights为其GENE-26.5（GENE系列模型，获\$105M种子轮，采用第三视角加第一视角加触觉手套三源引擎、覆盖5个轴向且仅用不到1小时机器人本体数据）供应20万小时第一视角数据，并担任MaxGlove内测伙伴。该主体与上海临港自建数采工厂的智元机器人（AgiBot Genie）完全无关，二者不可混同。

与反向样本Eidon AI（仅跑出1,270小时采集规模即关停）对照，Maxinsights的壁垒在于把众包人力改造成了高良率工业产线；但面向2027年，Insights（产业研究洞察与评估服务）团队已面临买方结构天花板。

## 交叉核查与口径边界

- 本工作台核查与推断（商业模式）：PitchBook 2026-11-09指出前沿数据商正“逃离纯数据代工”，具百万小时预算客户全球仅20至30家，本工作台推断Maxinsights向评估与部署延伸意在防压价。
- 本工作台推断（触觉域差）：MaxGlove指尖力受人体软组织阻尼影响，与工业刚性6轴力/力矩传感器存在物理域差，2027年100万小时力觉数据的跨域迁移率尚待第三方检验。
- 本工作台核查（自报口径）：200万+小时总采集、45万小时/月峰值及MaxLoop降本比例均为厂商自报，MaxSLAM的4.24 mm评测基于内部20条序列集，未见独立第三方复现。

---

## 原文摘录与一手信源存证

> The first million hours showed that human experience can scale physical intelligence. The next frontier is to scale not only how many hours we collect, but how much learnable physical information each hour contains.
> — 原文摘录，文字段落 1；证据 `digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a-excerpt-1@2`

> For years, one of the central questions in robotics has been whether Physical AI can follow a scaling path similar to language and vision.
> — 原文摘录，文字段落 2；证据 `digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a-excerpt-2@2`

> Dyna Robotics' Dyna-2 is an important data point for how that bottleneck breaks.
> — 原文摘录，文字段落 3；证据 `digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a-excerpt-3@2`

一手材料：

- Beyond 1M Hours: The Data Scaling Laws of Physical AI (MI-RSCH-001) · Maxinsights · Official Engineering Blog · [原站](https://www.maxinsights.ai/beyond-1m-hours.html) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) / [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) / [主体档案：Maxinsights](../entities/companies/Maxinsights.md) · [本地原件](../../../raw/7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a)
  材料版本 `digest-material-7cd8c0adb7118dba4b0d396babe2d976c18bcccde2eea617d5da32bb6529592a@2`；获取方式 `official_spa_bundle_verbatim_extract`。
  > The first million hours showed that human experience can scale physical intelligence. The next frontier is to scale not only how many hours we collect, but how much learnable physical information each hour contains. — 原文提取
  > For years, one of the central questions in robotics has been whether Physical AI can follow a scaling path similar to language and vision. — 原文提取
- MaxSLAM: Millimeter-Level Spatial Trajectories for Egocentric Embodied AI Data · Maxinsights · Official Engineering Blog · [原站](https://www.maxinsights.ai/maxslam.html) · [主体档案：Maxinsights](../entities/companies/Maxinsights.md) · [本地原件](../../../raw/fd804bdd429c3add170c3cce93a167e2525a3cb9e44d5d9361e4888e620030dd)
  材料版本 `digest-material-fd804bdd429c3add170c3cce93a167e2525a3cb9e44d5d9361e4888e620030dd@1`；获取方式 `official_spa_bundle_verbatim_extract`。
  > Enabling robots to learn from human actions requires accurately capturing spatial changes throughout task execution. MaxSLAM is our spatial trajectory engine built for egocentric manipulation scenarios. — 原文提取
  > The camera trajectories recovered by MaxSLAM achieved millimeter-level positional agreement with motion-capture reference trajectories, with sub-degree orientation error. — 原文提取
- CORRECTING and REPLACING Waymo, Google and Microsoft Alums Raise \$30M to Build the Data Layer for Physical AI · Maxinsights（公司更正新闻稿，Business Wire分发） · [原站](https://www.businesswire.com/news/home/20261022672609/en/) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) / [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) / [主体档案：Maxinsights](../entities/companies/Maxinsights.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1Xonxn_FFjceKhKst7wQ9j_XCtTCsQMOX/view?usp=drivesdk)
  材料版本 `digest-material-205fe390ebab7205efa6a019de548b78d5f1ce3b5a6f423c2a349f1083c19f8c@1`；获取方式 `notebooklm_indexed_text`。
  > Maxinsights, the company building the data layer for physical AI, today announced \$30 million in seed funding led by PeakXV, with participation from Tola Capital, South Park Commons, INCE Capital, and Alumni Ventures. — 原文提取
  > , a sensor glove for capturing tactile touch and force for a new era of data collection. — 原文提取
- Dyna-2.1: A Physical Agent for End-to-End Workflows · Dyna Robotics · [原站](https://www.dyna.co/dyna-2.1) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk)
  材料版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`；获取方式 `http_full_text_snapshot`。
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取
  > Dyna-2.1: The first physical agent to automate an end-to-end workflow—one hour, uncut. — 原文提取

归属与范围：完整归档 Maxinsights《Beyond 1M Hours》（MI-RSCH-001）与《MaxSLAM》两篇官方工程原文，关联其 \$30M 种子轮更正版官方通稿与 Dyna-2.1 官方技术页；实锤核验 Dyna Robotics（Dyna-2 最大第一视角数据供应商）与 Genesis AI（GENE-26.5 20万小时第一视角数据供应 + MaxGlove 触觉手套联合测试），严格消歧同音主体智元机器人 AgiBot Genie，并与本库 Eidon AI 停摆复盘、NVIDIA GR00T 2 Human-1M、通研院/Sharpa UVTA 及狮子山 Lion-ER / Re-Mix 完成全维度对账。

来源缺口：

- `not_disclosed`：虽已结合 2026-11-09 PitchBook 专访补齐 2026 预计年化运行率（\$250M ARR）与前三大客户收入占比（30%），但 Maxinsights 向 Dyna Robotics 与 Genesis AI 交付可用训练工时的具体阶梯单价（\$/hour）与经审计毛利率明细仍未公开。
- `pending_verification`：主体消歧与一线交叉线索边界：公开一手材料已 100% 证实美国/法国 Genesis AI（GENE-26.5）采购 Maxinsights 20 万小时数据并共测 MaxGlove；而同名谐音的国内智元机器人 AgiBot（Genie-1 / AgiBot World）公开主打上海自建百台真机遥操作数采厂，其是否另行外采第三方第一视角人手视频仍属待独立核实的行业非公开线索。

[返回赛道总览](../赛道总览.md#digest-7cd8c0adb7118dba) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
