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
- 观点：硅谷具身一线从业者形成务实共识：推理期逐帧生成视频的 WAM 受制于欠指定与高昂算力成本难以落地，近期竞争转向端侧高纯度数据提纯、跨形态抽象控制接口与低成本标准双臂硬件收敛。
- 定义：聚焦 VLA（视觉语言动作）、ICL（上下文学习）与 WAM（世界动作模型）三条控制路线，结合商用多模态 API 定价与双臂机械臂参数交叉核对。
- 背景与归属：整理自《硅谷101》2026-12-02 发布的 Alignment 2026 线下大会 42 分钟圆桌（YRm4UuK-_tY），Blue River 工程师 Junwu Zhang 主持，嘉宾为 PrismaX CEO Bayley Wang、Skild AI 预训练研究员 Jiachen Zhu、Amazon FAR 与芝加哥大学学者 Haozhi Qi。

## 提问前提与讨论语境
随着多模态大模型与视频生成持续演进，具身智能的核心议题已从单点演示转向规模部署的经济性。本次 42 分钟圆桌将问题落在四个工程前提上：端侧算力与网络受限时，数据应追求海量多源多样性，还是转向高纯度提纯；以 DreamZero 为代表、推理期先生成未来视频再映射动作的 WAM 路线，商业算力账能否成立；纯视觉在力学与遮挡场景下的盲区，触觉手套与灵巧手短期能否补齐；大模型公司与机器人团队各守何种分工边界，双臂硬件又向何处收敛。

三位嘉宾分别对应产业链不同位置：Jiachen Zhu（Skild AI）代表通用机器人基础模型预训练阵营，关注跨场景泛化与互联网先验吸收；Bayley Wang（PrismaX）站在商业落地与端侧部署视角，以功耗、单小时推理成本、可维护性与供应链约束为标尺；Haozhi Qi（Amazon FAR 与芝加哥大学）兼顾高校研究与工业实验室视角，聚焦预训练与真机微调衔接、触觉迁移及控制接口抽象。

## 推导链条与论据
数据策略上，三方分化明显。Jiachen Zhu 主张长期多样性胜过单一高质量采样，YouTube 人类日常互动与第一视角视频覆盖极广的物体与长尾动作，构成理解物理交互的底座。

Bayley Wang 从端侧物理约束反推数据路线：机器人端侧散热与功耗存在刚性上限，且真实环境网络不可靠（常规 Zoom 都会掉线），实时推理必须驻留端侧。他引用 Tim Dettmers 等人在 NeurIPS 2022 提出的 LLM.int8()（arXiv:2208.07339），指出模型在 C4/Common Crawl 语料上训至约 6.7B 参数才涌现离群特征相变；而现代 3B 模型凭借三层数据提纯（去重过滤→质量打分→教材、代码与合成数据，代表工作包括 FineWeb-Edu、DCLM、Textbooks Are All You Need）叠加数万亿 token 充分训练，已超越仅训 300B tokens 的 175B 早期 GPT-3。他类比前沿实验室按吨采购扫描书、并斥资数十亿美元向 Mercor 等采购后训练与 RL 数据，主张端侧机器人采用高纯度针对性数据，与 [Skild AI 按 1:3 质控筛选 10 万小时](Skild%20AI营收破1亿美元、收购自动化解决方案提供商｜CEO最新拆解数据飞轮与真实部署账.md) 及学界 CUPID、DataMIL 方向形成呼应。Haozhi Qi 则主张两段式金字塔：底层通用多源预训练打底，上层用少量真实交互与触觉数据精调。

模型范式上，Jiachen Zhu 界定了三条路线：VLA 由简单文本加当前观测直出动作；ICL 在上下文提供示范或 1–2 分钟历史重试轨迹；WAM（如 DreamZero）在测试时先生成未来视频或图像 token 再预测动作。Zhu 指出「拿起水杯」对应 10–20 种合法轨迹，WAM 凭简短文本生成未来像素同样面临欠指定（Underspecification），因此否定的是推理期生成像素的 WAM，同时认可世界模型作为物理先验的价值。

视觉盲区与触觉瓶颈方面，开重门与轻门、拿满杯与空杯在像素层面难辨力道。Haozhi Qi 指出徒手第一视角视频缺失力学与遮挡扭矩，其团队研发了人机通用同规格触觉手套（Tactile Glove）并完成小规模迁移。Bayley Wang 指出商业部署优先可随时替换的单自由度无传感器夹爪，原因在于触觉与灵巧手初创众多、缺乏跨传感器迁移标准且叠加美国零部件采购限制；他提出 2027 年可证伪标准：触觉须在装紧固件、拧罐子等常规高频任务中显著提效，将玫瑰丛摘花从 0% 提至 30% 不算过关。

智能体分层与分工上，Bayley Wang 指出直接用 Claude 或现场估算达 15 万亿参数的 GPT-6 Astra 控机耗时数分钟、弹钢琴每键耗费 10 美分，LLM 价值在于语义空间自我反思与高层规划。Jiachen Zhu 透露 99% 团队已接入 LLM，因第一视角视频仅覆盖 20%–30% 场景，剩余 70%–80% 依赖互联网常识；但大模型厂不可能派千人驻厂，现场工程仍属机器人公司（可互参虚时科技 CTO 何泳澔的六步 Real-Sim Loop）。

## 分歧、成本核查与硬件收敛
三位嘉宾在四项核心议题上的立场对照如下：

| 议题维度 | Jiachen Zhu（Skild AI） | Bayley Wang（PrismaX） | Haozhi Qi（Amazon FAR / 芝大） |
| --- | --- | --- | --- |
| 数据策略 | 长期多样性优先，重 YouTube 与第一视角广度 | 端侧受限，主张三层提纯高纯度针对性数据 | 两段式金字塔：通用预训练加真机触觉精调 |
| WAM 与世界模型 | 否定推理期生像素 WAM，肯定物理先验价值 | 实时生视频贵过美国人工，扩散随机性弱化可控 | 关注跨形态表征与真实交互物理反馈闭环 |
| 触觉与末端执行器 | 肯定泛化底座价值，关注规模化数据采集 | 优先可替换单自由度夹爪，设 2027 常规任务门槛 | 研发人机通用同规格触觉手套完成小规模迁移 |
| 软硬接口与分工 | 99% 团队接 LLM 补常识，现场工程归机器人公司 | LLM 负责高层规划，双臂硬件正向 YAM 收敛 | 强调抽象控制接口（类比游戏手柄）解耦上下游 |

针对 WAM 算力账，Bayley Wang 估算商用图像生成约 1 美分/帧、视频约 20–30 美分/10 秒，实时生成视频算力高于雇佣美国人工，且扩散随机性令提示词沦为参考（如左右两收纳箱难稳定区分）。本工作台 /r 核查一手商业 API 定价全面印证了这一成本红线：
- OpenAI GPT Image 1（1024×1024）：Low 档 \$0.011/张，Medium 档 \$0.042/张，High 档 \$0.167/张。
- Google Gemini API（\$12/1M output tokens）：360p 约 \$0.023/秒（10 秒 \$0.23），720p 为 \$0.07/秒（10 秒 \$0.70），1080p 为 \$0.104/秒（10 秒 \$1.04）；交互世界模型 Genie 4（24 fps、5,760 tokens/s）约 \$0.10/秒（每分钟 \$6.05）。
- Runway API（1 credit=\$0.01）：480p 约 \$0.05/秒；720p 下 Kling 3.0 Standard 为 \$0.09/秒、Kling 4 Flash 为 \$0.094/秒、Kling 3.0 Pro 达 \$0.12–\$0.17/秒。
- 单路连续小时成本：360p 下限即达 \$72–\$108/小时，720p 及实时世界模型飙升至 \$252–\$363/小时，显著高于美国仓储服务时薪。

硬件收敛方面，Haozhi Qi 强调需建立类似游戏手柄的抽象控制接口；Bayley Wang 称去年超 250 家团队研发双臂与准直驱（QDD）机械臂，今年已向 I2RT YAM 等收敛。本工作台核查 I2RT YAM 官方文档：采用 6-DoF CAN（1 Mbit/s）QDD 构型（肩部 3×DM4340 加肘腕 3×DM4310），重 4.3–5.0 kg、负载 2 kg、臂展 750–813 mm；官网定价 Standard \$2,999、Pro \$3,499、Ultra \$4,299、Big YAM \$4,999（Leader Arm \$2,999，移动双臂约 \$15,999），已获 NVIDIA GEAR Lab Vesta（60 幕评测）与 UMI-Live 采用；低价 DIY 可选开源 RobStride Maker Arm（套件 \$999、双臂 \$2,796）。

## 交叉核查与口径边界
本工作台核查确认两项关键校正与一手定价边界：其一，旧入库将一手主体误标为 PrismaX，核验实为《硅谷101》2026-12-02 首发圆桌；其二，GPT Image 1、Gemini API/Genie 4、Runway/Kling 商业定价及 I2RT YAM、RobStride Maker Arm 参数均已核对官方文档，支撑单路小时成本 \$72–\$108（360p 下限）至 \$252–\$363（720p/实时世界模型）的测算。需注意三位嘉宾存在明确机构利益对应，GPT-6 Astra 15T 参数与每键 10 美分属现场口头估算，无统一基准脚本。本工作台推断，在视频推理单价下降两个数量级前，生成式世界模型将停留在离线仿真与数据合成层，难以进入高并发端侧实时控制闭环。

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
