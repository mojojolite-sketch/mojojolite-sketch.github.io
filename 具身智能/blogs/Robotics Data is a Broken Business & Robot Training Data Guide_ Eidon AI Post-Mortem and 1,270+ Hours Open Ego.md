---
title: "Robotics Data is a Broken Business & Robot Training Data Guide: Eidon AI Post-Mortem and 1,270+ Hours Open Egocentric-IMU Corpus"
type: blog_digest
sector: "具身智能"
source: "Sam Padilla (@theSamPadilla) · By Crux"
published_at: "2026-06-15"
raw_sha256: "fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083"
material_version: "digest-material-fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083@1"
origin_url: "https://bycrux.com/insights/robotics-data-is-a-broken-business"
trigger_source: "Sam Padilla (@theSamPadilla) · By Crux"
trigger_url: "https://bycrux.com/insights/robotics-data-is-a-broken-business"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.8628
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "x"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Eidon AI Tracker-POV-IMU", "entity": "Eidon AI", "mechanism": "向全球家庭众包寄送头戴第一视角相机、追踪手套与 7 点上肢 IMU 套件，采集家务视频并开源 1,270+ 小时 CC-BY-4.0 配对数据集。", "metric_or_tradeoff": "缺乏毫米级 6-DoF 绝对位姿（SLAM 与 IMU 积分易漂移）与指尖力反馈，且客户 URDF 重定向格式割裂导致有效工时折损。", "source_url": "https://bycrux.com/insights/robotics-data-is-a-broken-business"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Crowdsourced Robotics Data Pipeline", "entity": "Eidon AI", "mechanism": "自建分布式硬件制造寄送、传感器漂移标定与逐条人工质检清洗管线，向前沿机器人实验室交付外部采集数据。", "metric_or_tradeoff": "大买家池仅约 20 家、硬件 CapEx 与清关损耗重、格式无法多客复用，且部署车队起量后即替代外部数采，最终停摆。", "source_url": "https://bycrux.com/insights/robotics-data-is-a-broken-business"}]
---

<a id="digest-fa59eab89cce0cbc"></a>
# Robotics Data is a Broken Business & Robot Training Data Guide: Eidon AI Post-Mortem and 1,270+ Hours Open Egocentric-IMU Corpus

2026-06-15 · Sam Padilla (@theSamPadilla) · By Crux · 有来源缺口

[本地原件归档](../../../raw/fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083) · 固定材料版本 `digest-material-fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083@1` · [一手原站](https://bycrux.com/insights/robotics-data-is-a-broken-business)

## 观点

- 观点：==纯第三方众包卖具身原始数据是Broken Business，受困20家买家池、硬件摩擦与内置消亡期==；关停开源1,270+小时。
- 定义：Eidon AI停摆复盘及开源1,270+小时家庭视频加7点IMU语料。
- 背景与归属：Co-founder Sam Padilla停摆后撰写，脱离募资激励。

## 命题界定、主旨定义与操作框架

2026-09-22，运营逾两年的去中心化Embodied AI数采公司Eidon AI（官号EIDON，注册实体Solidic Labs Inc，简称Labs Inc即其美国注册法人主体）宣布停摆，并将1,270+至1,500+小时配对家庭第一视角视频与7点上肢IMU Corpus语料以CC-BY-4（创作共用署名4.0宽松开源许可协议）开源至Hugging Face。该公司由Sam Padilla与前DeepMind研究员Peter Toth联合创立，曾获Framework Ventures（专注Web3与去中心化基础设施的领投风投机构）领投、cyber·Fund参投的\$3.5M种子Backing融资，早期经Discord（贡献者测试与反馈的即时社区平台）动员全球家庭采集员并自研初代Eidon hand与Capture Pipeline（头戴相机、追踪手套加7点上肢IMU的穿戴式众包采集管线）。

Padilla复盘指出，纯第三方兜售具身原始数据是结构性Broken Business（商业模式难以闭环的破产生意），卡死在三重约束：

- 狭窄买家池：不同于企业SaaS或LLM后训练，全球付得起百万美元级数据合同的Enterprise Buyer Pool（具备采购预算的机构买家池）仅约20家Frontier Labs（融资过亿的前沿具身模型实验室，如Physical Intelligence、Figure、Skild AI、Generalist AI、Tesla、1X）。
- 极重物理摩擦与非标需求：前置硬件CapEx、跨国寄送损毁、标定漂移清洗，叠加各实验室互不兼容的Customer Specs（涵盖原始IMU流到特定URDF重定向格式的定制交付规范），彻底摧毁跨客户毛利复用率，导致录制小时远不等于可用训练小时。
- 内置消亡期：第三方数采商自带Expiration Date（商业生命周期到期日），沦为临时安全员——一旦全栈实验室部署商业车队，真机自动回流高价值同分布长尾数据，纯外包数采即被去中介化。

约20家买家池叠加非标定制硬件摩擦 → 跨客毛利归零且面临真机车队回流替代 → ==Eidon AI两年烧完\$3.5M后关停并开源1,270+小时语料==（失效边界：该证伪针对低精度众包数据掮客，不涵盖高良率硬同步传感与中立评测工具）。

| 维度 | LLM后训练数据商 | 第三方独立具身数采（Eidon AI） | 全栈基模自建管线 |
| --- | --- | --- | --- |
| 有效大买家 | 数百家大厂与垂直企业 | 仅约20家前沿实验室 | 内部自用免定制拉锯 |
| 交付标准化 | 极高（文本/代码JSONL） | 极低（内参/IMU/URDF各异） | 与自家基模原生紧耦合 |
| 终局生命周期 | 随持续后训练长期存在 | 车队起量后即被替代 | 随商业工位扩张复利回流 |

## 交叉核查与口径边界

- 本工作台核查（物理折损）：家庭无纹理墙面易致轻量化SLAM与7点IMU积分漂移且缺指尖力反馈，证实其“录制时长不等于可用时长”的判断成立。
- 本工作台推断（生存空间分化）：独立具身数据商若想存活，须转向高良率硬同步传感/中立物理评测工具链，或绑定高复用末端硬件切入闭环现场部署回流。

---

## 原文摘录与一手信源存证

> Robotics Data is a Broken Business — Post-Mortem on Eidon AI & Practical Guide to Robot Training Data Author: Sam Padilla (@theSamPadilla), Co-founder of By Crux & Co-founder / Head of Product at Eidon AI (Solidic Labs
> — 原文摘录，文字段落 1；证据 `digest-material-fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083-excerpt-1@1`

> contributors in their homes. After operating for over two years, Eidon AI wound down operations and released over 1,270+ hours of paired egocentric video and 7-point arm-tracking sensor data (\`tracker-pov-imu\` and \`tracker-pov\`)
> — 原文摘录，文字段落 2；证据 `digest-material-fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083-excerpt-2@1`

> CapEx for custom hardware manufacturing, global shipping, customs delays, sensor calibration drift, and manual quality filtering. Every robotics lab demands incompatible formats—ranging from raw camera + IMU streams to specific
> — 原文摘录，文字段落 3；证据 `digest-material-fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083-excerpt-3@1`

一手材料：

- Robotics Data is a Broken Business & Robot Training Data Guide: Eidon AI Post-Mortem and 1,270+ Hours Open Egocentric-IMU Corpus · Sam Padilla (@theSamPadilla) · By Crux & Eidon AI · [原站](https://bycrux.com/insights/robotics-data-is-a-broken-business) · [主体档案：By Crux](../entities/companies/By%20Crux.md) / [主体档案：Eidon AI](../entities/companies/Eidon%20AI.md) / [主体档案：cyber·Fund](../entities/funds/cyber%C2%B7Fund.md) · [本地原件](../../../raw/fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083)
  材料版本 `digest-material-fa59eab89cce0cbc9626b5b7049efd93ddca9efbc2377c8aa1a760dd1bc86083@1`；获取方式 `user_curated_source_seed`。
  > Robotics Data is a Broken Business — Post-Mortem on Eidon AI & Practical Guide to Robot Training Data Author: Sam Padilla (@theSamPadilla), Co-founder of By Crux & Co-founder / Head of Product at Eidon AI (Solidic Labs — 原文提取
  > contributors in their homes. After operating for over two years, Eidon AI wound down operations and released over 1,270+ hours of paired egocentric video and 7-point arm-tracking sensor data (\`tracker-pov-imu\` and \`tracker-pov\`) — 原文提取
- @eidon\_ai (EIDON AI)：After 2+ years, we're winding down Eidon. · Eidon AI (@eidon\_ai) · [原站](https://x.com/eidon_ai/status/2102153839616926175) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/ee669ff97d786abe0d7736d06a587448cf6218fb641713b0a782cbd87a1fc668)
  材料版本 `digest-material-ee669ff97d786abe0d7736d06a587448cf6218fb641713b0a782cbd87a1fc668@2`；获取方式 `x_official_wind_down_announcement`。
  > We started out chasing multimodal data but at the beginning of 2025 we turned toward robotics, and from there our team built a full arm-tracking and egocentric video data platform and the first Eidon hand. — 原文提取
  > None of this could have been done without the people who collected, tested, argued in Discord, and backed us early. Contributors, supporters, investors, frens — thank you. — 原文提取

归属与范围：合并归档 @eidon\_ai 官方关停公告（2026-09-22，https://x.com/eidon\_ai/status/2102153839616926175）至 Sam Padilla (@theSamPadilla) Eidon AI 停摆复盘与 \>1,270 小时 Hugging Face 开源具身数采规范导读，修正来源简称截断（By Cr → By Crux）并交叉关联续篇《The State of Robotics Data In 2027》。

来源缺口：

- `not_disclosed`：Eidon AI 在两年运营期内的单小时有效清洗后配对数据（tracker-pov-imu）综合硬件+人工摊销成本（\$/hour）具体明细未在公开复盘中披露精确财务表。

[返回赛道总览](../赛道总览.md#digest-fa59eab89cce0cbc) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
