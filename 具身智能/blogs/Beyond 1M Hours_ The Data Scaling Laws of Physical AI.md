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
- 观点：Maxinsights 一手实锤为 Dyna-2 最大第一视角数据供应商及 Genesis AI（GENE-26.5）200,000 h 数据与 MaxGlove 伙伴。行业转向以「Scale × Density」与单位新信息成本定价，但 20–30 家买家集中与车队回流迫使其向评测与部署延伸。
- 定义：白皮书 MI-RSCH-001 提出有效物理经验 ≈ 小时数 × 每小时信息量，借 MaxSLAM、MaxLoop 与 MaxGlove 支撑 1,000 万小时靶向采集引擎。
- 背景与归属：Maxinsights 官方工程博客（2026-09-09），发布于 Peak XV 领投 \$30M 种子轮前夕，文内定义难题均精准对应其在售三大产品，具明确商业立场。

![Maxinsights《Beyond 1M Hours》核心架构：双轴正交矩阵 (Breadth × Depth)、五元物理状态转移与三级制造良率账本](assets/maxinsights_beyond_1m_hours_scaling_matrix.svg)

## 团队产能账本与自研三件套

Maxinsights 总部位于加州 Santa Clara（中国实体海宇数维），2026 年 10 月完成 Peak XV 领投 \$30M 种子轮。CEO 袁宇光（前 Eaton 高管，直管 \$150M 业务线）带来制造业良率工程视角，CTO 汪堃（前 Google X / 轻舟智航联创，装车超百万辆）主攻传感器同步与数据闭环。现场横跨 8 国（巴西扩建中），签约 3,500–5,000+ 名采集员覆盖 50,000+ 真实场景，累计采集超 200 万小时、交付 150 万小时模型就绪语料（峰值月吞吐 450,000 h，服务 30+ 团队、8 份复购年框）。

- MaxSLAM（硬同步双目 + IMU）：在 20 段真实操作序列（58.37 min，光学动捕真值）内部评测中，ATE RMSE 为 4.24 mm（P95 8.63 mm）、姿态误差 0.57°、帧完整率 99.90%；同集横评全面压制 ORB-SLAM3（完整率 74.30%、14.89 mm）、OKVIS2（72.50%、13.94 mm）与 Basalt（99.80%、80.12 mm）。
- MaxLoop（实时 AI 质检与四层标注）：把采集员纠偏反馈由 1–2 周压至当日，削减 90% 人工审核规模与 ~80% 质检成本，输出 4 级语义与 9 类物理模态。
- MaxGlove（轻标定触觉手套）：针对传统动捕手套日有效采集仅 10–20 分钟的痛点，目标 2027 年交付 100 万小时接触力数据。

## 供应链核查与同名消歧

| 核查对象 | 主体与核心团队 | 与 Maxinsights 关系核验 | 消歧与边界 |
| --- | --- | --- | --- |
| Dyna Robotics | 获 \$120M A 轮（估值 \$600M） | 官方实锤：Dyna-2 最大人类第一视角数据供应商（1K -> 1M h 嵌套缩放） | 一手双边咬合：外包广度先验 + 自采错误恢复 |
| Genesis AI（GENE-26.5） | 周宪与 Théophile Gervet 创立；\$105M 种子轮 | 官方实锤（即口语 Genie）：交付 200,000 h 第一视角并共研 MaxGlove | 一手双边咬合：代表 Axis II 高密度交互 |
| 智元机器人 AgiBot Genie | 彭志辉等创立；自建临港遥操厂 | 公开未见官宣采购 Maxinsights；AgiBot World 为自建真机遥操产出 | 主体严格消歧，切勿与 Genesis AI 混同 |

![Maxinsights 具身数据供应链穿透：Dyna-2 与 Genesis AI (GENE-26.5) 底座咬合、主体消歧及 Eidon AI 正反对账](assets/maxinsights_dyna_genesis_vs_eidon_supply_chain.svg)

## 正交双轴、五元状态转移与三大定价锚

- 单位经济学三级跃迁：录制小时成本 -> 可用训练小时成本（四道质检门连乘良率，Maxinsights 以 96%–99% 单门良率将 200 万 h 实采转为 150 万 h 交付） -> 单位新增物理信息成本（越过百万小时后被动录制重复度骤升，须主动覆盖稀缺状态）。
- 五元物理状态转移方程：Axis I 是广度（新增 1,000 间厨房），Axis II 是深度（记录已有厨房内的接触与物体状态）。物理交互基本单元为 $(S_t, a_t) \to S_{t+1}$，其中 $S_t = (H_t, B_t, O_t, C_t, E_t)$（手部位姿、身体构型、物体 6D 位姿与几何、接触力与状态、三维环境几何）。成本排序依次为 $H_t$（最廉价） -> $B_t, E_t$（双目 SLAM 可规模化） -> $O_t$（需强先验） -> $C_t$（最难但每比特信息价值最高）。
- 1,000 万小时四步主动闭环：状态级库存盘点 -> 稀疏空洞估计 -> 双目标靶向采集（稀缺交互与失败恢复） -> 按期望信息价值分级路由监督预算。
- 三大市场定价标尺：端到端管线良率（当前唯一清晰度量）、每交付小时边际信息增益、相对显式状态分类学覆盖率（后两项仍为开放难题，先定义者掌握定价标准）。

## 正反对账：对比 Eidon AI 与下半场风险

- 上半场胜负（本工作台核查）：Eidon AI 靠 Web3 散户众包与 7 点 IMU 套件两年仅采 1,270 h 即停摆（死于物流折损、白墙 SLAM 漂移与人工洗片）；Maxinsights 以新兴市场 8 国 SOP 劳务网络 + 硬同步 MaxSLAM + 当日 AI 质检赢下冷启动窗口。
- 下半场铁墙（本工作台推断）：30+ 客户与 8 份年框侧面验证全球百万美元级买家池仅 20–30 家。随下游真机车队跨过万台拐点，现场同分布失败恢复轨迹在控制精度上天然优于跨形态人手数据，迫使 Maxinsights 明确转向真实世界评测与部署工具链。此外，穿戴触觉手套擅长柔性/日常法向压力捕获，难以替代精密刚性装配中的机载六维力/力矩与微米级视触觉闭环。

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
