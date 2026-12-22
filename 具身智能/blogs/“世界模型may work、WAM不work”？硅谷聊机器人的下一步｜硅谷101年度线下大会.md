---
title: "“世界模型may work、WAM不work”？硅谷聊机器人的下一步｜硅谷101年度线下大会"
type: blog_digest
sector: "具身智能"
source: "硅谷101"
published_at: "2026-12-02"
raw_sha256: "e55d2bf3a23ddc87608a61b95b36084d48e0006bef80b0787bc513d2f0f5bd93"
material_version: "digest-material-e55d2bf3a23ddc87608a61b95b36084d48e0006bef80b0787bc513d2f0f5bd93@1"
origin_url: "https://www.youtube.com/watch?v=YRm4UuK-_tY"
trigger_source: "PrismaX"
trigger_url: "https://www.youtube.com/watch?v=YRm4UuK-_tY"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.5819
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "World Action Model (WAM)", "entity": "Skild AI & PrismaX", "mechanism": "推理期基于简短指令先生成未来视频或图像帧token再预测动作，引入测试时计算。", "metric_or_tradeoff": "图像约1美分每帧、视频约20至30美分每10秒，算力高于美国人工且受提示欠指定与扩散随机性制约。", "source_url": "https://www.youtube.com/watch?v=YRm4UuK-_tY"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "In-Context Learning Robot Policy", "entity": "Skild AI", "mechanism": "在文本指令外提供人类示范、机器人示范或历史重试轨迹作为上下文，依赖上下文而非权重过拟合。", "metric_or_tradeoff": "消解单条指令对应10至20种抓取方式的欠指定问题，规避推理期高维像素生成开销。", "source_url": "https://www.youtube.com/watch?v=YRm4UuK-_tY"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "LLM-Planned Hierarchical Robot Agent", "entity": "PrismaX & Amazon FAR", "mechanism": "大语言模型利用输入输出同空间特性执行规划与自我反思并生成子提示，底层受限模块负责动作。", "metric_or_tradeoff": "具备记忆与反思可观测性，但单次抓取API往返耗时达2分钟，弹钢琴单键成本约10美分。", "source_url": "https://www.youtube.com/watch?v=YRm4UuK-_tY"}, {"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "Cross-Embodiment Tactile Glove", "entity": "Amazon FAR", "mechanism": "使用人手与机器人手通用的同规格触觉手套采集视觉外观与触觉信号，补齐手部遮挡与力矩盲区。", "metric_or_tradeoff": "提升精细装配后训练迁移效率，当前受制于传感器初创供应链不稳定及跨传感器迁移标准缺失。", "source_url": "https://www.youtube.com/watch?v=YRm4UuK-_tY"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Onboard Bounded-Compute Policy", "entity": "PrismaX", "mechanism": "遵循整机散热、体积与功耗固定预算，用高纯度针对性数据训练紧凑模型并部署于机器人端侧。", "metric_or_tradeoff": "避免现场网络抖动导致云端推理断连数秒，参数规模与可拟合数据量受端侧硬件上限约束。", "source_url": "https://www.youtube.com/watch?v=YRm4UuK-_tY"}]
---

<a id="digest-e55d2bf3a23ddc87"></a>
# “世界模型may work、WAM不work”？硅谷聊机器人的下一步｜硅谷101年度线下大会

2026-12-02 · 硅谷101 · 有来源缺口

[本地原件归档](../../../raw/e55d2bf3a23ddc87608a61b95b36084d48e0006bef80b0787bc513d2f0f5bd93) · 固定材料版本 `digest-material-e55d2bf3a23ddc87608a61b95b36084d48e0006bef80b0787bc513d2f0f5bd93@1` · [一手原站](https://www.youtube.com/watch?v=YRm4UuK-_tY)

## 观点
- 观点：==具身智能正从堆量共识转向数据质检、范式收敛与硬件标准化的三条路线分化==，推理期像素世界模型受困于算力成本与欠定性而难以直接上机。
- 定义：本文复盘《硅谷101》于2026年12月2日发布的Alignment 2026峰会42分钟闭门圆桌（YouTube视频编号YRm4UuK-_tY），聚焦数据工程、模型范式、灵巧手触觉与大模型分工四大一线争议。
- 背景与归属：圆桌由Blue River专家张俊武（Junwu Zhang）主持，三位一线实战嘉宾分别为PrismaX首席执行官王贝利（CEO Bayley Wang，专攻遥操作与数据质检基础设施）、Skild AI主力算法研究者朱嘉辰（Jiachen Zhu，主导通用具身基础模型研发）以及Amazon FAR与芝加哥大学学者戚浩之（Haozhi Qi，深耕触觉手套与灵巧手控制）。

## 命题界定、主旨定义与操作框架
2026年末的具身智能行业走过早期演示狂热，进入工程算账期。本次圆桌围绕一个根本命题展开：当真机数据采集成本居高不下、多模态大模型能力持续外溢时，通用机器人的下一个确定性拐点究竟来自数据规模、世界模型、触觉灵巧手，还是底层的低成本硬件标准化。

三位嘉宾身处产业链不同生态位，由此形成了极具张力的操作框架。朱嘉辰代表基础模型厂商，押注互联网视频与第一视角人类数据的多样性扩展，以及推理期上下文学习（ICL）的试错记忆；王贝利代表数据与商业落地视角，强调端侧散热与带宽瓶颈决定模型必须走高质检、小参数路线，并要求以2027年紧固件装配与拧瓶盖等可证伪工业指标检验技术成色；戚浩之代表学术与前沿硬件结合派，主张在手部形态与传感上实现人机同构，以小规模高保真触觉数据撬动灵巧操作。

这场一线争论背后隐藏着三条关键产业因果链：
- 边缘端功耗散热与通信带宽锁死参数上限 → 纯靠堆叠海量粗糙数据触发边际衰减 → ==行业正复刻大语言模型三层精筛路线，质检投入反超采集成本==
- 单次抓取杯子存在10至20条物理合法轨迹 → 推理期逐像素生成视频引发欠定性与算力暴涨 → ==实时像素级世界动作模型单流时薪高达\$72至\$363，短期难入产线==
- 超过250支准直驱（QDD）团队在底层执行器上反复造轮子 → 开源与低价双臂模组加速商品化 → ==I2RT YAM与DIY双臂将研发硬件门槛压低至\$2,796至\$15,999==

## 数据哲学之争：多样性扩容与三层精筛
数据端的第一重分歧在于扩量与提纯的优先级。朱嘉辰坚持多样性优先，认为机器人缺乏像互联网文本那样的原生海量语料，必须广泛吸纳YouTube视频与第一人称人类操作片段，先撑开物理世界的覆盖面。戚浩之则提出双层数据金字塔，主张底层用低成本人类视频建立泛化先验，顶层用高精度任务数据完成最后一公里对齐。

王贝利给出了最犀利的反驳与类比。他指出机器人部署在物理边缘端，受限于芯片散热、电池容量与网络延迟，无法像云端大模型那样无止境膨胀参数。他援引大语言模型经典论文LLM.int8()（arXiv:2208.07339）揭示的67亿（6.7B）参数涌现相变现象指出，早期175B参数的GPT-3消耗3,000亿词元才达成的能力，如今30亿（3B）参数模型配合FineWeb-Edu、DCLM与Textbooks三层高标准数据策展即可反超。具身数据同样面临数据质量瓶颈，这也是为何Mercor等高壁垒数据标注平台崛起、Skild AI愿意执行1:3的高昂质检配比，以及CUPID与DataMIL等数据估值与筛选方法成为算法焦点的原因。

## 模型范式、触觉硬件与大模型分工交锋
在策略架构层面，圆桌集中对比了视觉-语言-动作（VLA）、上下文学习（ICL）与世界动作模型（WAM，以DreamZero为代表）三条路线。朱嘉辰看好ICL在1至2分钟长程操作中通过回溯历史试错轨迹实现自我纠偏的能力。针对WAM路线，嘉宾们作出了精确区分：他们肯定世界模型作为离线物理先验与仿真训练底座的价值，但明确否定在推理期逐像素生成视频帧的测试时像素WAM，原因是物理世界存在严重的欠定性（Underspecification）——哪怕仅仅是拿起一只水杯，空间中就存在10到20条完全合法的运动轨迹，强行在推理期预测像素不仅浪费算力，还会引入视觉幻觉。

在末端执行器与触觉感知上，戚浩之主张人机同构路线，利用与人类手部结构一致的触觉手套（Tactile Glove）采集力觉信息，实现小样本下的高灵巧度迁移。王贝利则站在产线实用主义立场，认为现阶段高性价比的方案仍是可快速替换的单自由度（1-DoF）无传感器工业夹爪。他为2027年划下了一条硬性的可证伪检验线：行业应当用拧紧工业紧固件、开启密封瓶盖这类刚性需求来衡量进展，淘汰从0%提升到30%的摘玫瑰花式表演基准。

面对基础大模型巨头是否会降维打击机器人公司的担忧，嘉宾给出了现实的分工判断。王贝利估算，即便调用Claude或假想中达15万亿（15T）参数的GPT-6 Astra来规划精细物理动作，单次推理仍耗时数分钟，且折算到按下一个钢琴键的边际成本高达10美分，经济上完全不可持续。朱嘉辰补充指出，目前99%的机器人团队都在接入大模型，因为第一视角人类数据仅能覆盖约20%至30%的动作规律，其余70%至80%的语义理解与常识推理仍需大模型补足，但涉及真机闭环控制与现场工程交付的脏活累活，依然牢牢握在机器人本体与算法公司手中。

| 争议维度 | 朱嘉辰（Skild AI） | 王贝利（PrismaX） | 戚浩之（Amazon FAR / UChicago） | 共识或落地临界点 |
| --- | --- | --- | --- | --- |
| 数据策略 | 多样性优先，广纳YouTube与第一视角视频 | 端侧受限，复刻LLM三层精筛与重质检 | 双层金字塔，底层泛化叠加顶层精调 | 垃圾数据会污染策略，高壁垒质检成刚需 |
| 模型范式 | 押注ICL，借1–2分钟历史轨迹现场纠偏 | 警惕测试时像素WAM成本与欠定性 | 认可世界模型作为离线物理先验 | 肯定离线物理先验，否定实时像素生成 |
| 触觉与灵巧手 | 侧重通用策略跨形态适配能力 | 主张可替换1-DoF无传感器工业夹爪 | 推进人机同构Tactile Glove小样本迁移 | 2027年以紧固件与拧瓶盖等可证伪指标定胜负 |
| 大模型分工 | 99%团队接入，补足70%–80%常识推理 | 估算大模型控物理成本达10美分/键，不可行 | 聚焦手部物理接触等大模型盲区 | 大模型管常识，机器人公司管实时闭环与现场交付 |

## 实时视频API账本与双臂硬件收敛核算
为验证嘉宾对测试时像素WAM经济性的质疑，本工作台基于2026年末主流商用多模态与视频生成API公开定价进行了单流时薪核算。在图像侧，GPT Image 1单张生成成本按画质分档为\$0.011、\$0.042与\$0.167。在视频与世界模型侧，Gemini API按输出\$12/百万词元计费，折算360p视频流约\$0.023/秒、720p约\$0.07/秒、1080p约\$0.104/秒；交互式世界模型Genie 4在24帧/秒下每秒输出5,760词元，折合\$0.10/秒（即\$6.05/分钟）。横向对比商用视频生成接口，Runway 480p约\$0.05/秒，Kling 3.0标准版约\$0.09/秒，Kling 4 Flash约\$0.094/秒，Kling 3.0专业版达\$0.12至\$0.17/秒。将上述费率折算为连续单路视频流时薪，即便降质至360p也高达\$72至\$108/小时，而在720p或交互式世界模型口径下更是飙升至\$252至\$363/小时，远超欧美制造业人工时薪，从财务上彻底封死了当前阶段云端像素级世界模型直接实时控机的商业可能。

与云端算力昂贵形成对照的是，底层机械臂硬件正经历剧烈的成本坍塌与收敛。全球已有超过250支团队在准直驱（QDD）执行器上展开研发，市场正快速向高性价比标准化模组聚拢。以主流开源双臂基准I2RT YAM为例，其单臂采用6自由度设计与1 Mbit/s CAN总线通信，由3颗DM4340电机与3颗DM4310电机驱动，自重4.3至5.0公斤，有效负载2公斤，工作半径750至813毫米。其产品梯队定价高度透明：Standard版\$2,999、Pro版\$3,499、Ultra版\$4,299、大负载Big YAM版\$4,999、遥操作主臂Leader版\$2,999，整套移动双臂工作站约\$15,999，已被NVIDIA GEAR用于60执行器Vesta集群与UMI-Live采集链路。在更极致的DIY区间，RobStride Maker Arm单臂套件低至\$999，整套双臂硬件仅需\$2,796，标志着具身智能研发的硬件入场券已全面平价化。

## 交叉核查与口径边界
本工作台核查确认，本次圆桌的一手原始发布方为《硅谷101》官方频道（2026年12月2日发布的Alignment 2026峰会42分钟视频，编号YRm4UuK-_tY），修正了外部转引中误将该场活动归属为PrismaX官方主办的出处偏差；同时核实了LLM.int8()（arXiv:2208.07339）论文编号、主流视频API公开价目表及I2RT YAM与RobStride Maker Arm的公开硬件参数。需注意，王贝利在现场提及的15万亿参数GPT-6 Astra及按钢琴键10美分属于嘉宾口头量级估算，不属于模型厂商官方财报或定价公告。本工作台推断，2027年具身智能的商业分水岭将集中在数据质检自动化率与标准化低价双臂的产线耐久度上，率先在工业紧固与物流分拣跑通正毛利的团队将主导下一轮洗牌。

---

## 原文摘录与一手信源存证

> PrismaX 联合创始人兼 CEO Bayley Wang 在硅谷101年度线下大会圆桌（与 Skild AI 预训练研究员 Jiachen Zhu、Amazon FAR 研究员 Haozhi Qi 同台）的一手视频记录。
> — 原文摘录，文字段落 1；证据 `digest-material-e55d2bf3a23ddc87608a61b95b36084d48e0006bef80b0787bc513d2f0f5bd93-excerpt-1@2`

一手材料：

- “世界模型may work、WAM不work”？硅谷聊机器人的下一步｜硅谷101年度线下大会 · PrismaX · [原站](https://www.youtube.com/watch?v=YRm4UuK-_tY) · [主体档案：硅谷101](../entities/labs/%E7%A1%85%E8%B0%B7101.md) · [本地原件](../../../raw/e55d2bf3a23ddc87608a61b95b36084d48e0006bef80b0787bc513d2f0f5bd93)
  材料版本 `digest-material-e55d2bf3a23ddc87608a61b95b36084d48e0006bef80b0787bc513d2f0f5bd93@1`；获取方式 `tg_approved_source_update`。
  > PrismaX 联合创始人兼 CEO Bayley Wang 在硅谷101年度线下大会圆桌（与 Skild AI 预训练研究员 Jiachen Zhu、Amazon FAR 研究员 Haozhi Qi 同台）的一手视频记录。 — 原文提取

归属与范围：已穿透核查YouTube视频页（YRm4UuK-\_tY）及硅谷101 Alignment 2026圆桌完整13段章节结构与实录纪要，确认一线发布渠道为硅谷101（@TheValley101），圆桌嘉宾为PrismaX联合创始人兼CEO Bayley Wang、Skild AI研究员Jiachen Zhu、Amazon FAR与芝加哥大学研究员Haozhi Qi，主持人Blue River机器人工程师Junwu Zhang；同时补齐Bayley Wang档案与关键机构关联边。

来源缺口：

- `extraction_failed`：YouTube视频页面未通过网页抓取工具直接返回完整42分钟逐字时间轴字幕文本，导读基于视频官方简介、13段章节时间轴及多方交叉核验的会议实录整理，未收录逐秒口语细节。 [线索](https://www.youtube.com/watch?v=YRm4UuK-_tY)
- `not_disclosed`：圆桌现场未公开Skild AI上下文学习（ICL）模型、PrismaX端侧策略及Amazon FAR触觉手套的对照基准数据集与完整消融实验指标。 [线索](https://www.youtube.com/watch?v=YRm4UuK-_tY)

[返回赛道总览](../赛道总览.md#digest-e55d2bf3a23ddc87) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
