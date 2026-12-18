---
title: "具身智能多源动态合辑：西湖大学隐式世界模型、Robocurve 120 次实机榜单与 MakerMods 低成本开源臂"
type: blog_digest
sector: "具身智能"
source: "西湖大学 / 瞬恒智能 / OlloBot / Robocurve / MakerMods"
published_at: "2026-11-01"
raw_sha256: "33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2"
material_version: "digest-material-33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2@1"
origin_url: "https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html"
trigger_source: "SourceMind"
trigger_url: ""
trigger_title: "西湖大学成立世界模型研究中心 / Meta联手傅利叶开发人形机器人/ 瞬恒智能完成首批交付 / AI操控机械臂秘密通信"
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
# 具身智能多源动态合辑：西湖大学隐式世界模型、Robocurve 120 次实机榜单与 MakerMods 低成本开源臂

2026-11-01 · 西湖大学 / 瞬恒智能 / OlloBot / Robocurve / MakerMods · 有来源缺口

[本地原件归档](../../../raw/33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2) · 固定材料版本 `digest-material-33aa680fa2095f7cb9e2c9bd823fd4049c1e54672638fd4a862e482bfbb1a9a2@1` · [一手原站](https://www.westlake.edu.cn/news_events/westlakenews/News/202610/t20261031_70866.html)

## 观点

- 观点：西湖大学、瞬恒智能、OlloBot、Robocurve 与 MakerMods 五方一手动态共同揭示具身智能的工程分化——==Robocurve 120 次实机榜单暴露前沿编码代理（97.3%/\$9.46）与专用 VLA（9.5%–59.5%/\$0.05–\$0.15）间存在近百倍成本-成功率断层==，同时开源低成本机械臂与隐式物理推理正加速补齐开发闭环。
- 定义：横评隐式概念世界模型 Awomo、22-DoF 工业双臂 SynDexy C1、开源物理评测框架 Inspect Robots、低成本开源臂 MakerMods 与陪伴终端 OlloNi SS1 五条同期工程路径。
- 背景与归属：综合 2026 年 10–11 月五方官网与 PRNewswire 一手披露整理。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · 西湖大学成立世界模型研究中心 / Meta联手傅利叶开发人形机器人](assets/auto_pdf_33aa680f_p1.webp)
![原论文 p.2 · 图 1 | 西湖世界模型研究中心揭牌现场。](assets/auto_pdf_33aa680f_p2.webp)
![原论文 p.3 · 11 月 1 日，家庭 AI 陪伴机器人品牌 OlloBot 公布 CES 2027 参展计划\[4\]。公司计划在](assets/auto_pdf_33aa680f_p3.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

具身智能从实验室演示走向工程落地正撞上三道旧范式墙，五家机构分别从推理底座、评测透明化与硬件降本切入破局：
- 像素级视频世界模型（如 Sora 类路线）：生成逼真画面消耗巨量算力，却不等价于理解物理因果（如判断杯子滑向桌边的力学结局） → 西湖大学于开丞与金耀初院士团队在 2024 年获 ECCV 自动驾驶世界冠军后主动转向「隐式概念世界模型（Awomo）」：跳过逐像素渲染，直接在紧凑隐空间做物理概念与状态重组，2026 年 10 月 31 日成立西湖世界模型研究中心，并孵化获超亿元融资的西湖数智，设想将后训练数据压至 20–30 小时。
- 剪辑视频黑箱评测与端云能力错位：行业长期只放精选成功剪辑，掩盖单次成本与失败率 → 公益公司 Robocurve（\$10M 种子轮）开源 MIT 协议评测框架 Inspect Robots（PyPI 下载超 112k+），在 RoboDojo-RC Tier 1 上对每套配置执行 120 次真实物理尝试（设定上限：大模型 40 次调用、VLA 3,600 控制步、编码代理限时 20 分钟且不限调用，Antigravity 限时 60 分钟），首次把成功率、耗时与美元账单拉到同一帕累托前沿。
- 高价封闭机械臂与难教难调：传统工业臂动辄数万美元且封闭生态 → Founders, Inc. 支持的 MakerMods 推出 \$299 至 \$2,499 开源臂家族，并支持重力补偿 DAgger 示教（Dataset Aggregation，允许人在零重力阻尼下直接拖动机械臂纠偏并聚合新样本）与 Dream Labs 的单次示教云端微调服务 FaaS（Fine-tuning as a Service）。

同期硬件落地分出工业与消费两条支线：北京瞬恒智能 6 个月完成 22 自由度轮式双臂 SynDexy C1（1 ms 控制周期、自研 0.02 N 力分辨率视触觉传感器 SynDexy TS 与 90% 自动处理数采平台 D1），于 10 月 30 日宣布消费电子产线小批量交付（自测关键任务 >98%）；会畅通讯（300578.SZ）旗下 OlloBot 推出 Cyber Pet 终端 OlloNi SS1，获 IFA 2026 荣誉并预告 CES 2027 推出台灯形态与二代机。

## Robocurve 120 次实机榜单与 MakerMods 硬件矩阵

RoboDojo-RC Tier 1（每配置 120 次真实物理尝试）暴露出编码代理编排与端侧专用模型间的剧烈分化：

| 模型 / 代理系统 | 类型 | 120 次均分 | 单次耗时 | 单次成本（估算） | 关键效率特征 |
| --- | --- | --- | --- | --- | --- |
| GPT-6.2 Astra (Codex high) | 编码代理编排 | 97.3% | 5.6 分钟 | \$9.46 | 榜首成功率，但单次成本为 Dream-1 的 63 倍 |
| Gemini 4 Neon (Antigravity) | 编码代理编排 | 89.7% | 37.5 分钟 | \$5.46 | 长时程深思换高分，单次耗时最长 |
| Fable 5.2 (Claude Code) | 编码代理编排 | 89.0% | 9.7 分钟 | 未单列 | 较裸调用 Fable 5.2（57.5%/4.5 分）暴涨 31.5pp |
| Waddle-1 全系统 | 专用编排系统 | 81.4% | 7.4 分钟 | \$2.46 | 中间帕累托平衡点 |
| Dream-1 | 专用世界动作模型 | 59.5% | 1.5 分钟 | \$0.15 | 速度与成本双优，但成功率落后 Codex 37.8pp |
| MolmoAct2 / GR00T N1.7 | 开源专用 VLA | 19.5% / 9.5% | — | \$0.07 / \$0.05 | 成本压至几美分，但复杂通用任务断崖落后 |

- 推理加速与长程视界趋势：Robocurve 引用 Artificial Analysis 称各智力梯队输出速度年增 2.3x–7.8x（Fable 5 级月增 2.1x），METR 50% 成功率任务视界由 2023 年 GPT-4 的 4 分钟跃升至 2026 年 4 月 Claude Mythos Preview 的 17.4 小时。
- MakerMods 三档开源机械臂与运费实况：入门 SO-101 定价 \$299；Maker Arm 负载 1.5 kg（DIY 套件 \$999 / 整机 \$1,199，运费 \$129）；CNC 全铝 Metal Arm 负载 3 kg、重复精度 ±0.1 mm、出厂 95% 预装校准（单臂 \$2,499 + \$199 运费，双臂站 \$4,999 + \$299 运费，DAgger 套件 \$598），SDK 与固件采用 MIT 协议开源并原生对接 Dream-1 与 FaaS。

## 工程边界与可复现条件

| 机构 / 系统 | 已公开硬指标 | 未披露缺口与核查边界 |
| --- | --- | --- |
| 西湖大学 / Awomo | 宣称登顶四项国际机器人评测、超亿元融资 | 本工作台核查：未具名具体评测集与基线分值，20–30h 数据降本尚属目标设想。 |
| 瞬恒智能 SynDexy | 22 DoF / 1 ms / 0.02 N / 自测 >98% | 未披露消费电子客户、交付台数与第三方节拍审计。 |
| Robocurve | PyPI 112k+；120 次真实物理实测 | 算力成本按 RunPod 与公开挂牌价估算；各类模型设不同调用与时长上限。 |
| MakerMods | Metal Arm 3 kg / ±0.1 mm / MIT SDK | 绑定 Dream Labs 商业云端微调（FaaS），缺第三方独立精度实测。 |

- 抓取缺口与范式判断：本工作台核查确认，The Information 关于 Meta 联手傅利叶的报道受付费墙阻断，Robocurve 与 MakerMods 在 X 平台的原帖受抓取限制未取回，未纳入展开。本工作台推断，当前具身工程仍卡在「百倍成本-成功率断层」：编码代理跨过 90% 门槛却耗时数分钟且耗费近十美元，端侧 VLA 压至几美分却亟待补齐通用推理泛化。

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
