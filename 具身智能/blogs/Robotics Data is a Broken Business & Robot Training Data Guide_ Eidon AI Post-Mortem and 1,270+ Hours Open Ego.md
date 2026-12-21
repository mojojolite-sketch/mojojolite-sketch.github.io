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
- 观点：Eidon AI 停摆并开源 1,270+ 小时家庭第一视角+IMU 数据，直接证伪了「低精度众包穿戴原始数据掮客」商业路径。该模式同时受限于 ~20 家前沿买家池、重硬件运维与定制重定向损耗，以及客户真机车队回流后的内置消亡期；但需与高良率同步传感硬件及中立仿真评测区分。
- 定义：Sam Padilla（前 Google Cloud）与 Peter Toth（前 DeepMind）创立的去中心化具身数采项目，获 Framework Ventures 与 cyber·Fund \$3.5M 种子轮。
- 背景与归属：2026-09-22 关停并开源 `eidon-ai/tracker-pov` 与 `tracker-pov-imu`（CC-BY-4.0），作者脱离募资立场撰写复盘，后转型 By Crux。

## 物理折损与重运营摩擦

- 管线还原：向家庭寄送头戴第一视角相机、追踪手套、7 点上肢 IMU 与初代 Eidon hand，采集非结构化家务视频。
- 有效时长流失（本工作台核查）：相较 Ego4WAM、UVTA 视触觉外骨骼与 UMI-Live，轻量化头戴+IMU 在白墙易 SLAM 漂移、积分漂移且缺末端 6-DoF 绝对位姿与接触力；各实验室 URDF 重定向格式迥异（Shifting Customer Specs），令录制时长远大于可训练有效时长。叠加硬件 CapEx、损坏率、跨国清关与人工清洗，轻资产众包演变为重运营业务。

## 三类数据商业模式横评

| 维度 | LLM 后训练数据商（Scale/Mercor） | 第三方独立具身数采（Eidon AI） | 全栈基模自建（Generalist/π/Skild） |
| --- | --- | --- | --- |
| 有效大买家池 | 数百家（大厂+垂直企业） | 约 20 家融资过亿机器人实验室 | 内部自用，无定制拉锯 |
| 交付标准化 | 极高（JSONL、Docker） | 极低（内参/IMU/自由度各异） | 与自家模型原生紧耦合 |
| 边际交付成本 | 纯软件多客复用 | 硬件制造、寄送损耗与标定清洗 | 前重后轻，靠车队零边际回流 |
| 终局生命周期 | 随持续后训练长期存在 | 临时拐杖（Safety Drivers） | 随商业工位扩张呈复利 |

- 本工作台推断：独立具身数据层可持续的生态位在于两类——具备硬件同步壁垒的新一代传感与中立物理评测工具链（如 Maxinsights 与 micro1 评测），以及稀缺现场准入网络下的部署数据回流。

- 原文归属与语料备注（本工作台核查）：该篇《Robotics Data is a Broken Business》由 Co-founder Sam Padilla 在 Seed Backing（\$3.5M）终结与 Discord 社区告别后发布，复盘 Crowdsourced Capture Pipeline 在狭窄 Enterprise Buyer Pool 下的结构性困境，并将全量 Corpus 以开源协议释出至 Embodied AI 社区。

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
