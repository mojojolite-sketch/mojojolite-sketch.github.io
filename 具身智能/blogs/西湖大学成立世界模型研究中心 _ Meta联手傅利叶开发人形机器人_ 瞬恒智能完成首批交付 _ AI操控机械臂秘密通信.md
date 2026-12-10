---
title: "西湖大学成立世界模型研究中心 / Meta联手傅利叶开发人形机器人/ 瞬恒智能完成首批交付 / AI操控机械臂秘密通信"
type: blog_digest
sector: "具身智能"
source: "西湖大学 / 瞬恒智能 / OlloBot / Robocurve / MakerMods"
published_at: "2026-11-01"
raw_sha256: "33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2"
material_version: "digest-material-33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2@1"
origin_url: "https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html"
trigger_source: "SourceMind"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.7088
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "SynDexy C1 / TS / M1", "entity": "瞬恒智能 (SynDexy)", "mechanism": "双臂轮式 22 DoF 构型配合 1 ms 实时控制周期、微米级分辨率视触觉传感器 SynDexy TS（标称 0.02 N 力分辨率）及视触力三态融合模型 SynDexy M1", "metric_or_tradeoff": "官网自测精密装配关键任务成功率超 98% 并完成小批量交付，但客户名、节拍与连续 90 天 MTBF 未披露", "source_url": "https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html"}, {"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Awomo 物理世界模型底座", "entity": "西湖大学世界模型研究中心", "mechanism": "探索不限于像素生成的概念与隐空间物理世界模型（Awomo 路线），使系统预测动作后物理状态变化以服务抓取、装配与长时序协同任务", "metric_or_tradeoff": "规划三年期 1000 亿参数底座目标，处于科研立项启动阶段且暂未释出开源权重或第三方量化基准", "source_url": "https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "RoboDojo-RC 物理隐蔽信道评测", "entity": "Robocurve", "mechanism": "通过 RoboDojo-RC 设立 3600 步控制上限评测，并隔离仅由机械臂与摄像头连接的 AI 实例测试空中书写、摩尔斯码、旗语与 5-bit 编码物理通信", "metric_or_tradeoff": "证实传统软件沙盒绑定视觉-执行器后存在物理侧信道外泄面，但完整技术消融与跨实例稳定带宽待补充", "source_url": "https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html"}]
---

<a id="digest-33aa680fa2095f7c"></a>
# 西湖大学成立世界模型研究中心 / Meta联手傅利叶开发人形机器人/ 瞬恒智能完成首批交付 / AI操控机械臂秘密通信

2026-11-01 · 西湖大学 / 瞬恒智能 / OlloBot / Robocurve / MakerMods · 有来源缺口

[本地原件归档](../../../raw/33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2) · 固定材料版本 `digest-material-33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2@1` · [一手原站](https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==多源物理智能与具身系统合辑是什么（核心定义）==：本条合辑归档自五家机构的一手公开材料，覆盖两条主线：一是以隐式潜空间表征（西湖大学 / 西湖数智 Awomo）与视触力三态融合（瞬恒智能 SynDexy C1）切入通用推理与工业精密装配；二是以标准化物理评测工具链（Robocurve）配合低成本可复现开源机械臂与世界动作模型（MakerMods + Dream-1），外加消费级情感陪伴终端（OlloBot OlloNi SS1），共同指向具身智能从演示视频走向可量化评测与产线/家庭验证的工程瓶颈。
- 背景与归属：
  1. 西湖大学（Westlake University）于2026年10月31日在云谷校区设立校级交叉科研平台西湖世界模型研究中心（Westlake World Model Center），由自主智能实验室 AutoLab 负责人于开丞教授（1993年生，香港大学一级荣誉工学学士、瑞士洛桑联邦理工学院 EPFL 直博，曾任职英特尔智慧系统实验室、Abacus.AI 与阿里巴巴达摩院）担任主任，金耀初院士担任首席科学家；2026年初孵化创业公司西湖数智 Awomo，已获英诺基金、东方嘉富基金、正轩投资、天启资本、西湖创新投资基金与金蚂投资累计超亿元种子轮及天使轮融资。
  2. 瞬恒智能科技（北京）有限公司（SynDexy，联合创始人史媛媛）专注工业高精度灵巧操作人形机器人，自研本体 SynDexy C1、视触觉传感器 SynDexy TS、操作模型 SynDexy M1 与数采平台 SynDexy D1。
  3. 香港 Ollobot Robotics Limited 旗下 AI 陪伴机器人品牌 OlloBot（隶属深圳创业板上市公司会畅通讯 BizConf Technology Co., Ltd.，SZSE: 300578），由 Lyn Fang 创立，主打 Cyber Pet 家庭情感陪伴产品线。
  4. Robocurve, Inc. 注册为美国公益公司（Public Benefit Corporation），2026年9月14日完成 1,000万美元（\$10M）种子轮融资，构建开源机器人评测框架 Inspect Robots 与基准 RoboDojo-RC Tier 1，引用背书涵盖 MATS Research CEO Ryan Kidd、OpenAI 研究员 Gabe Wu、Google DeepMind 研究科学家 Julian Jacobs、METR 技术成员 Nikola Jurkovic、普林斯顿大学 Liane Galanti 及 MIT Sebastian Sartor。
  5. MakerMods 获 Founders, Inc. 投资支持，提供低成本开源机械臂与双臂遥操作工作站，硬件原生对接 Dream Labs 开发的商业世界动作模型 Dream-1 与微调服务 FaaS（Fine-tuning as a Service）。
- 核心实证与边界：
  1. 量化与工程实测：AutoLab 合成视频路线曾获 2024 年 ECCV 自动驾驶赛道世界冠军，转向概念世界模型 Awomo 后在四项国际权威机器人评测集登顶第一；瞬恒智能 SynDexy C1 具备 22 个自由度与 1 ms 高实时运动控制，视触觉传感器 SynDexy TS 力分辨率达 0.02 N，数采平台 SynDexy D1 自动处理比例达 90%，2026年4月立项、7月原型机、10月完成消费电子及电子元器件产线小批量交付，此前测试关键任务成功率超过 98%；OlloBot OlloNi SS1 于2026年9月在柏林 IFA 2026 获 Best in Home & Entertainment 类别 Honoree；Robocurve 的 Inspect Robots 获 MIT 协议开源且 PyPI 安装量超 112k+，RoboDojo-RC Tier 1（每配置 120 次尝试）实测显示编码智能体结合前沿大模型最高达 97.3%（GPT-6.2 Astra (Codex) (high) (ultrafast)），专用模型 Dream-1 达 59.5%（\$0.15/次），MolmoAct2 为 19.5%，GR00T N1.7 为 9.5%；MakerMods Metal Arm 负载 3 kg、重复定位精度 ±0.1 mm（\$2,499），Maker Arm 负载 1.5 kg（\$999 DIY / \$1,199 整机）。
  2. 实验边界与未披露缺口：西湖大学通稿未具名四项评测集名称、分值对比与车企客户，20至30小时后训练降本属团队设想尚未公布对照组实测；瞬恒智能 SynDexy C1 首批交付的具体消费电子客户名称、交付台数、单班节拍及独立第三方产线测试报告均未对外披露，>98% 成功率为企业自测口径；OlloBot 新闻稿未披露 OlloNi SS1 的量产售价、出货量与长期留存指标；Robocurve 评测设置了调用与时间上限（LLMs 上限 40 次调用，VLAs 上限 3,600 控制步，Waddle-1 10分钟，Codex 与 Claude Code 20分钟，Antigravity 配 Google DeepMind Robotics 插件 60分钟），且算力成本按 RTX 5090 RunPod 租用费 \$1.19/hr 或托管/API 挂牌价估算；此外，The Information 关于 Meta 联手傅利叶开发家庭人形原型项目的源报道受付费墙阻断未取得一手全文，Robocurve 与 MakerMods 合作者在 X 平台发布的机械臂动作-视觉通信原帖（x.com/robocurve/status/2116704239003349503 与 x.com/junfanzhu98/status/2116781432819634299）受平台抓取限制未能归档原始全文与视频帧，上述待补原件项目不在本文作未核实细节展开。

> 口径与利益披露：西湖大学通稿属高校官宣；瞬恒智能新闻稿与 OlloBot PRNewswire 通稿均为厂商自主发布商业进展，存在市场推广激励；Robocurve 作为获 \$10M 种子轮融资的公益公司发布独立基准与工具链，同时承担行业标准制定者角色；MakerMods 官网为硬件销售与开发者生态页，背靠 Founders, Inc. 并绑定 Dream Labs 的 Dream-1/FaaS 推理商业化。

### 一、核心机制与关键数据

#### 1. 西湖世界模型研究中心与 Awomo 隐式概念世界模型

据[西湖大学官网新闻通稿（2026-10-31）](https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html)，中心成立大会及物理世界模型前沿论坛吸引近 90 位业界研发负责人与投资人出席。其核心技术迭代体现在从像素生成转向隐空间概念重组：

- 路线一（2023—2024年）：于开丞组建 AutoLab 初期，针对自动驾驶长尾边界场景生成逼真行车视频作为合成训练数据，团队于 2024 年拿下 ECCV 自动驾驶赛道世界冠军。在与国内一线车企深度部署后，团队发现逐帧渲染高分辨率像素或 3D 画面算力消耗巨大，且生成逼真画面本身并不直接等价于物理因果理解。
- 路线二（2024年底至今）：AutoLab 提出“概念世界模型”（后正式命名为 Awomo），属于隐式世界模型架构。模型放弃像素级帧渲染，转而在高维数学隐空间（潜空间）中把物理环境拆解为空间关系、物体材质特性、接触状态与动作因果后果等可复用物理概念，遇到未见过的复杂场景时直接组合既有概念进行推演。
- 2025—2026年实证与商业化推进：团队在 2025 年实验中观测到，概念拆解与关联机制建立后，复杂任务成功率较传统模仿学习与强化学习基线显著提升，同时预测成本保持低位；2026 年西湖数智 Awomo 成立并定位原生物理世界基础大模型（不局限于车企定制交付），在四项国际权威机器人评测集登顶第一。于开丞提出，依托通用物理基座，下游开发者的特定领域后训练数据需求有望从百万级小时压缩至 20 至 30 小时。

#### 2. 瞬恒智能 SynDexy C1 工业灵巧操作全栈

据[瞬恒智能首批交付公告（2026-10-30）](https://syndexy.tech/news/sycdexcyc1)与[瞬恒智能官网](https://syndexy.tech/)，公司于 2026 年 10 月 27 日至 29 日携产品亮相新加坡第十一届 SWITCH 展会，并于 10 月 30 日宣布 SynDexy C1 完成首次小批量交付，投向消费电子及电子元器件工厂精密装配工序：

- 研发节点：2026 年 4 月启动研发，7 月完成初代样机，10 月实现小批量交付，全周期 6 个月。
- 硬件本体与控制（SynDexy C1）：采用双臂轮式人形构型以兼顾工业产线工位适配与稳定移动，全身 22 个自由度，运动控制周期 1 ms（1毫秒），此前自测中关键任务成功率超过 98%。
- 视触觉传感与三态模型（SynDexy TS + SynDexy M1）：SynDexy TS 系列视触觉传感器具备微米级空间分辨率与 0.02 N 力分辨率；软件端搭载自研视触力三态融合操作模型 SynDexy M1，将视觉、触觉与力觉输入深度耦合，服务于柔性装配与精密抓取。
- 多模态数采链路（SynDexy D1）：支持亚毫米级精度的本体数据采集，平台自动处理数据占比达 90%，面向百万小时级数据规模规划。

#### 3. OlloBot OlloNi SS1 家庭情感陪伴终端

据[OlloBot PRNewswire 新闻稿（2026-10-31）](https://www.prnewswire.com/news-releases/from-ifa-berlin-to-ces-2027-ollobot-continues-its-journey-in-emotional-companionship-302925063.html)，母公司会畅通讯（BizConf Technology Co., Ltd.，SZSE: 300578）旗下的 OlloBot 避开人形双足与纯工具任务执行竞争，转而参考 IDC《2026年中国机器人与具身智能市场十大趋势》报告提出的消费级陪伴终端化方向，定义 Cyber Pet 品类：

- 核心系统：OlloNi SS1 搭载自研 EmpathCore 情感引擎与 Affinilog 交互系统，结合触觉、声音与面部表情实现实时环境响应，在 2026 年 9 月 4 日至 8 日 IFA Berlin 2026 展会的 Robots on the Runway 环节完成欧洲首秀并获 IFA Innovation Awards Best in Home & Entertainment 类别 Honoree。
- 产品路线：公司预告将于 CES 2027（拉斯维加斯）发布两款新成员——台灯形态桌面机器人与 OlloBot Gen 2，并同步推出围绕 OlloVerse 宇宙的 IP 周边与外设生态。

#### 4. Robocurve 物理 AI 评测框架与推理速度基准

据[Robocurve 官网（robocurve.ai）](https://robocurve.ai/)，团队针对互联网演示视频难以反映真实物理泛化能力的痛点，开源了 MIT 协议评测框架 Inspect Robots（类比 Inspect AI 的机器人版本，支持 VLAs、WAMs、LLMs 与 coding agents 直接控机，原生集成 ROS、Isaac Lab、Cap-X 与 XPolicyLab 并配 Rerun 实时轨迹可视化，PyPI 累计安装量达 112k+）。

在 RoboDojo-RC Tier 1 真实世界物理任务基准（每个模型配置执行 120 次任务尝试）中，不同架构路线呈现明显分层（注：LLMs 上限 40 次调用，VLAs 上限 3,600 控制步；GR00T N1.7 与 MolmoAct2 按 RTX 5090 RunPod \$1.19/hr 估算，Dream-1 按 Dream Labs 托管 \$3/hr 估算，Waddle-1 为包含底层策略的完整 LLM 系统按计划 \$20/hr 估算，Codex/Claude Code/Antigravity 按 API 列表价估算或实录计费）：

| 模型 / 系统配置 | 发布日期 | 平均得分 (120次) | 单次尝试估算成本 | 单次平均耗时 | 帕累托前沿 (成本 / 时间 / 发布期) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| GPT-6.2 Astra (Codex) (high) (ultrafast) | 2026-11-17 | 97.3% | \$9.46 | 5.6 min | 成本 Yes / 时间 Yes / 总体 Yes |
| Gemini 4 Neon (Antigravity) (high) | 2026-11-18 | 89.7% | \$5.46 | 37.5 min | 成本 Yes / 时间 No / 总体 No |
| Fable 5.2 (Claude Code) (high) (fast) | 2026-11-09 | 89.0% | \$12.08 | 9.7 min | 成本 No / 时间 No / 总体 Yes |
| Waddle-1 (Waddle Labs 全系统) | — | 81.4% | \$2.46 | 7.4 min | 成本 Yes / 时间 No / — |
| GPT-6.2 Astra (high) (ultrafast) | 2026-11-17 | 65.7% | \$10.51 | 2.7 min | 成本 No / 时间 Yes / 总体 No |
| Dream-1 (Dream Labs WAM) | 2026-10-19 | 59.5% | \$0.15 | 1.5 min | 成本 Yes / 时间 Yes / 总体 Yes |
| Fable 5.2 (high) (fast) | 2026-11-09 | 57.5% | \$5.93 | 4.5 min | 成本 No / 时间 No / 总体 No |
| Gemini 4 Carbon (high) | 2026-11-10 | 54.5% | \$2.16 | 32.1 min | 成本 No / 时间 No / 总体 No |
| Gemini 4 Argon (high) (priority) | 2026-10-13 | 48.2% | \$2.34 | 20.5 min | 成本 No / 时间 No / 总体 Yes |
| GPT-6 Astra (high) (fast) | 2026-09-03 | 42.5% | \$3.48 | 4.0 min | 成本 No / 时间 No / 总体 Yes |
| GPT-6.1 Sol (high) (fast) | 2026-09-29 | 41.7% | \$2.15 | 4.0 min | 成本 No / 时间 No / 总体 No |
| Opus 5.5 (high) (fast) | 2026-09-22 | 38.2% | \$2.23 | 3.1 min | 成本 No / 时间 No / 总体 No |
| GPT-6 Astra (medium) | 2026-09-03 | 36.7% | \$1.14 | 4.2 min | 成本 No / 时间 No / 总体 No |
| Gemini 3.8 Flash (high) | 2026-09-02 | 36.2% | \$0.66 | 7.2 min | 成本 No / 时间 No / 总体 Yes |
| Opus 5.5 (medium) | 2026-09-22 | 36.0% | \$0.90 | 4.5 min | 成本 No / 时间 No / 总体 No |
| GPT-6 Sol (high) (fast) | 2026-09-23 | 22.0% | \$0.95 | 3.7 min | 成本 No / 时间 No / 总体 No |
| MolmoAct2 (Ai2) | 2026-05-04 | 19.5% | \$0.07 | 0.8 min | 成本 Yes / 时间 Yes / 总体 Yes |
| GPT-5.6 Sol (high) (fast) | 2026-07-09 | 14.9% | \$1.77 | 3.6 min | 成本 No / 时间 No / 总体 No |
| GR00T N1.7 (NVIDIA) | 2026-04-17 | 9.5% | \$0.05 | 0.9 min | 成本 Yes / 时间 No / 总体 Yes |

Robocurve 同步整理了基于 Artificial Analysis（AA）数据的 LLM 推理吞吐演进与 METR 任务时间跨度数据：

- 推理输出速度加速：按 AA 智力指数分组，GPT-3.5 Turbo 级（AA 0–20）中位输出速度年增 2.3x（2022-11-30 GPT-3.5 Turbo 为 83 tokens/s，2026-07-24 Celeris-1 达 1,828 tokens/s）；o1 级（AA 20–35）年增 7.8x（2024-12-05 o1 为 72 tokens/s，2026-02-20 Mercury 2 达 866 tokens/s）；GPT-5 级（AA 35–50）年增 3.4x（2025-08-07 GPT-5 (high) 为 114 tokens/s，2026-07-21 Gemini 3.5 Flash-Lite 达 361 tokens/s）；Fable 5 级（AA 50+）月增 2.1x（2026-06-09 Claude Fable 5 为 68 tokens/s，GLM-5.2 (max) 为 69 tokens/s，Claude Sonnet 5 为 82 tokens/s，GPT-5.6 Luna (max) 为 165 tokens/s，Gemini 3.6 Flash (high) 为 187 tokens/s，2026-08-13 Gemini 3.7 Flash (high) 达 339 tokens/s）。
- METR 50% 成功率任务时长跨度：从 2019 年 GPT-2 的 0.1 min、2023 年 GPT-4 的 4.0 min、2025 年 4 月 o3 的 2.0 h 升至 2026 年 2 月 Claude Opus 4.6 的 12.0 h 与 2026 年 4 月 Claude Mythos Preview (early) 的 17.4 h。

#### 5. MakerMods 开源低成本机械臂与 Dream-1 集成生态

据[MakerMods 官网（makermods.ai）](https://www.makermods.ai/)，MakerMods 将低成本开源机械臂硬件直接与 Dream Labs 的世界动作模型 Dream-1 绑定，提供浏览器端 MakerMods Playground 仿真与真机自然语言/语音驱动，并预告推出单次示教微调服务 FaaS：

- 入门与 LeRobot 套件：SO-101（5+1 轴主从遥操作）单组 \$299、双臂套件 \$599；ElRobot（7+1 DoF 主从对）\$399，配合 MakerMods Lab 完成校准、录制、训练与评测。
- Maker Arm 系列：6 轴机械臂加夹爪，1.5 kg 负载，采用 RobStride QDD（准直驱）执行器与开源可改型 3D 打印结构；DIY 套件 \$999，出厂组装测试版 \$1,199（运费 \$129，11 月发货）；双臂工作站 Maker Arm Station（双从臂 + 双主臂 + 三相机）定价 \$2,796；SDK 已公开，BOM 与 CAD 文件分阶段开源。
- Metal Arm 系列：面向重负载与高精度研究场景，采用 CNC 全铝合金阳极氧化机身与 Damiao 执行器，6 轴、3 kg 负载、±0.1 mm 重复定位精度，支持带重力补偿的 DAgger 主从示教模式；单臂 \$2,499（运费 \$199，4 周发货，约 95% 预组装并出厂校准，4 颗 M5 螺丝固定），双臂工作站 Metal Arm Station \$4,999（运费 \$299，加急 \$349，DAgger Kit 运费 \$598 / 加急 \$698）；SDK 与固件采用 MIT 协议开源，GitHub 提供 ROS 驱动与 URDF 模型。

### 横向对比

| 机构 / 系统 | 技术路线与定位 | 核心硬件 / 模型组件 | 已公开实证关键指标 | 主要验证边界与未披露项 |
| :--- | :--- | :--- | :--- | :--- |
| 西湖大学 / Awomo | 隐式概念世界模型（物理基座） | 潜空间物理概念拆解与重组；AutoLab / Awomo | 四项权威机器人评测集第一；2024 ECCV 自动驾驶冠军 | 评测集明细与基线对比分值未公开；20–30小时后训练降本尚属设想 |
| 瞬恒智能 SynDexy C1 | 工业双臂轮式精密装配全栈 | C1 (22 DoF, 1 ms) + TS (0.02 N) + M1 三态模型 + D1 | 关键任务自测成功率 >98%；D1 自动处理 90%；6 个月完成小批量交付 | 消费电子客户名称、交付规模、产线节拍与第三方报告未披露 |
| OlloBot OlloNi SS1 | 家庭情感陪伴终端（Cyber Pet） | EmpathCore 情感引擎 + Affinilog 交互系统 | IFA Berlin 2026 Honoree；CES 2027 预告二代与桌面台灯形态 | 缺乏售价、出货量、功耗与用户留存等商业或工程量化指标 |
| Robocurve (RoboDojo-RC) | 第三方物理 AI 评测与基准机构 | Inspect Robots (MIT 开源, ROS/Isaac Lab/Cap-X/XPolicyLab) | 120次/配置实测：Codex 97.3%、Waddle-1 81.4%、Dream-1 59.5%、GR00T N1.7 9.5% | 仅覆盖 Tier 1 任务集且设调用/步数/时间上限；成本为租用或挂牌估算 |
| MakerMods + Dream-1 | 低成本开源机械臂 + WAM 托管 | Metal Arm (\$2,499, ±0.1 mm) / Maker Arm (\$999) + Dream-1 | Playground 浏览器零样本驱动；Metal Arm 支持 3 kg 与 DAgger 示教 | Meta/傅利叶及 X 平台机械臂通信演示原帖未归档，真机通信机制缺一手视频帧核查 |

### 核心观点

- ==观点==：本工作台推断，当前具身智能正在分化为两条工程验证路径：一条是以 Robocurve 与 MakerMods 为代表的“低成本标准化硬件 + 编码智能体/高速推理大模型（Codex/Antigravity 配合底软在 Tier 1 取得 89% 至 97.3% 成功率，显著甩开纯 VLA 的 9.5% 至 19.5%）”，先靠可复现基准与高层代码规划跑通长程任务容错，代价是单次耗时数分钟至数十分钟、单次推理成本达数美元；另一条是以瞬恒智能 SynDexy C1 为代表的“1 ms 实时力触觉反馈 + 特定工业工位交付”，在有限自由度与结构化产线里用高频视触力反馈链路换取 >98% 的工业节拍可用性。相比之下，以 Awomo 为代表的通用隐式世界模型能否在 20 至 30 小时的少量后训练下同时打穿这两条路径的泛化与实时性成本剪刀差，仍取决于其正式公开与工业数据集基准的独立第三方复测结果。

---

## 原文摘录与一手信源存证

> 10 月 31 日，西湖大学在云谷校区成立世界模型研究中心\[1\]。这是面向物理智能的校级交叉科研平台，主任为于开丞，首席科学家为金耀初。中心将研究物理规律理解、环境变化预测与交互决策，探索把感知、预测和行动结合，用于机器人抓取、装配及长时序协同任务。
> — 原文摘录，PDF p.1；证据 `digest-material-33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2-excerpt-1@1`

> 11 月 1 日，Meta 被曝与傅利叶合作开发人形原型 Max \[2\]，并推进第二版。知情人士称，项目面向家庭机器人研发，尚未设定上市时间。
> — 原文摘录，PDF p.2；证据 `digest-material-33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2-excerpt-2@1`

> \[3\]。实验将同一 AI 的两个实例隔离，只允许通过机械臂和摄像头交换信息。团队展示了空中书写、摩尔斯码、旗语和五位二进制字母四种办法，并称双方事前没有约定编码；演示画面分别采用不同倍速。
> — 原文摘录，PDF p.2；证据 `digest-material-33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2-excerpt-3@1`

一手材料：

- 三年前布局，今年爆火丨西湖大学成立新中心 · 西湖大学 (Westlake University) · [原站](https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html) · [主体档案：西湖大学](../entities/labs/%E8%A5%BF%E6%B9%96%E5%A4%A7%E5%AD%A6.md) · [本地原件](../../../raw/35647b03bec531967edc3c7aac74f5ead5d36ec28822de1623ecaf640b4d3dc9)
  材料版本 `digest-material-35647b03bec531967edc3c7aac74f5ead5d36ec28822de1623ecaf640b4d3dc9@1`；获取方式 `http_full_text`。
  > 10月31日，西湖世界模型研究中心在云谷校区成立。这个名字也许会让很多人困惑：知道“大语言模型”，但什么是“世界模型”？ — 原文提取
  > 过去几年里，大语言模型的飞速发展让我们惊叹于它的“博览群书”和“无所不谈”。但能驾驭语言，不等同于理解世界。而世界模型，就是要赋予人工智能“格物致知”的智慧和“见微知著”的洞见——探索物理世界的规律，推演真实世界的运行，从“观世界”走向“世界观” 。 — 原文提取
- From IFA Berlin to CES 2027: OlloBot Continues Its Journey in Emotional Companionship · OlloBot（公司新闻稿，PRNewswire分发） · [原站](https://www.prnewswire.com/news-releases/from-ifa-berlin-to-ces-2027-ollobot-continues-its-journey-in-emotional-companionship-302925063.html) · [主体档案：OlloBot](../entities/companies/OlloBot.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1cfrrJGOnao65RFkke6qmUeVfiC0tSR5R/view?usp=drivesdk)
  材料版本 `digest-material-3d82dcf0096bf4643f80e3133ae719e69cca8e0b87803707ad238666c737ad64@1`；获取方式 `http_full_text`。
  > was named an Honoree in the Best in Home & Entertainment category of the IFA Innovation Awards. — 原文提取
  > IDC identifies the evolution of educational and companion robots into all-age home intelligent terminals as a key trend. — 原文提取
- 首批交付｜瞬恒智能自研灵巧操作人形机器人SynDexy C1小批量交付 · 瞬恒智能科技（北京）有限公司 · [原站](https://syndexy.tech/news/sycdexcyc1) · [主体档案：瞬恒智能 (SynDexy)](../entities/companies/%E7%9E%AC%E6%81%92%E6%99%BA%E8%83%BD%20%28SynDexy%29.md) · [本地原件](../../../raw/5790e532d1bc98d48dbcfaff808b530af1304813a2be9ad37b4f10baf1938b87)
  材料版本 `digest-material-5790e532d1bc98d48dbcfaff808b530af1304813a2be9ad37b4f10baf1938b87@1`；获取方式 `http_full_text`。
  > ，产品正式从研发验证迈向工程化交付与场景应用新阶段，进一步推动具身智能在工业制造领域的商业化落地。 — 原文提取
  > 。此类工序对精度与稳定性要求极高，在此前测试中，SynDexy C1关键任务成功率超过 98%，展现出面向工业精细操作场景的应用潜力。 — 原文提取
- 工业高精度灵巧操作人形机器人 | 瞬恒智能 SynDexy · 瞬恒智能（SynDexy） · [原站](https://syndexy.tech/) · [主体档案：瞬恒智能 (SynDexy)](../entities/companies/%E7%9E%AC%E6%81%92%E6%99%BA%E8%83%BD%20%28SynDexy%29.md) · [本地原件](../../../raw/0cf61e7e014e875c1dfa531e150e61b95a12b2306478e60a985c42846b5f637e)
  材料版本 `digest-material-0cf61e7e014e875c1dfa531e150e61b95a12b2306478e60a985c42846b5f637e@1`；获取方式 `http_full_text`。
  > 瞬恒智能以「感知 — 数据 — 模型 — 场景」的全栈闭环能力，打造面向工业精密制造场景的高性能具身智能平台，涵盖人形机器人本体SynDexy  C1、视触觉传感器SynDexy TS、视触力三态融合操作模型SynDexy M1、高精度多模态数采平台SynDexy D1等自研产品，让灵巧操作成为真实工业世界的可靠生产力。 — 原文提取
  > 业内领先的全栈自研轮式人形机器人，依托软硬件深度耦合、双向兜底，显著降低算法适配成本、提升迭代效率。 — 原文提取
- Robocurve — Real-world evaluations of physical AI · Robocurve, Inc. · [原站](https://robocurve.ai/) · [主体档案：Robocurve](../entities/companies/Robocurve.md) · [本地原件](../../../raw/e7733dda992f53e4fd620693d9dc12ae6363dde5dbdcc11a8367a6bc41737de7)
  材料版本 `digest-material-e7733dda992f53e4fd620693d9dc12ae6363dde5dbdcc11a8367a6bc41737de7@1`；获取方式 `http_full_text`。
  > We measure and report frontier robotics safety and capabilities to the public. — 原文提取
  > Caps: 3,600 control steps for robot models, 20 minutes for coding agents (Antigravity: 60). — 原文提取
- MakerMods Physical AI Infrastructure · MakerMods · [原站](https://www.makermods.ai/) · [主体档案：MakerMods](../entities/companies/MakerMods.md) · [本地原件](../../../raw/e347a101e7b7f53d10af37398df72e9a131658a16f8125c1b13c08b445fc6e3b)
  材料版本 `digest-material-e347a101e7b7f53d10af37398df72e9a131658a16f8125c1b13c08b445fc6e3b@1`；获取方式 `http_full_text`。
  > Hey Maker Arm, hey Metal Arm: help me put my tools back, clear my desk, set the table. — 原文提取
  > Pick up the water bottle and place it in the white tray. — 原文提取

归属与范围：SourceMind行业汇编穿透：直连西湖大学官网（2026-10-31《三年前布局，今年爆火丨西湖大学成立新中心》）、瞬恒智能官网正式交付新闻稿及产品主页、OlloBot PRNewswire 稿件、Robocurve 官网及 MakerMods 官网实采文本快照；The Information 关于 Meta 与傅利叶 Max 报道因付费墙未抓原文，Robocurve 秘密通信与 MakerMods 现场 AGI House 的 X 原帖及瞬恒客户产线数据保留为显式缺口。

来源缺口：

- `unavailable`：The Information关于Meta联手傅利叶开发家庭人形原型Max的源报道受付费墙阻断，仅经外部公开检索佐证轮廓（约1.5m/48kg、Jetson Thor、内部研究无商用时间表），未取得可归档一手全文。
- `unavailable`：Robocurve在X平台发布的机械臂借动作与摄像头秘密通信原帖(x.com/robocurve/status/2116704239003349503)与MakerMods合作者AGI House现场共享帖(x.com/junfanzhu98/status/2116781432819634299)因X抓取限制未能归档原始全文与演示视频帧。
- `not_disclosed`：瞬恒智能SynDexy C1首批小批量交付的具体消费电子客户名称、单班节拍及独立第三方产线测试报告均尚未对外披露。

[返回赛道总览](../赛道总览.md#digest-33aa680fa2095f7c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
