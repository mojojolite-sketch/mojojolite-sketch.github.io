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
- 观点：定量指标集中于推理成本与数据覆盖上限，包括图像生成API约每帧1美分、实时视频生成约每10秒20至30美分、大模型驱动弹钢琴约每键10美分、机器人智能体单次抓取耗时达2分钟，以及第一视角视频仅覆盖约20%至30%真实场景（其余70%至80%依赖互联网先验）。边界在于本圆桌属于工程实践与行业趋势对谈，未随附统一基准评测脚本或公开消融实验曲线，部分参数量估算（如GPT-6 Astra约15万亿参数）为嘉宾现场推算值。
- 定义：本场圆桌讨论围绕物理AI从实验室演示走向规模化部署的核心约束展开，对比视觉-语言-动作模型（VLA）、上下文学习（In-Context Learning, ICL）与世界动作模型（WAM）的策略泛化与推理经济性，界定数据多样性、力触觉传感及硬件本体收敛在当前工程落地中的边界条件。
- 背景与归属：本材料为科技媒体《硅谷101》（YouTube频道 @TheValley101）于2026年12月2日发布的Alignment 2026年度线下大会42分钟圆桌实录（视频编号 YRm4UuK-_tY），由Blue River机器人工程师Junwu Zhang主持，受邀嘉宾包括PrismaX联合创始人兼CEO Bayley Wang、Skild AI预训练研究员Jiachen Zhu。
- 续前：以及Amazon FAR成员兼芝加哥大学教职Haozhi Qi。
- 续前：利益相关方面，三位嘉宾的判断与其所在机构的业务及研究定位直接对应：PrismaX运营去中心化遥操作数据采集与机器人真实场景部署网络，故CEO Bayley Wang侧重算力单位经济性、高质量针对性数据与供应链可控性；Skild AI研发跨本体通用机器人基础模型，故Jiachen Zhu强调数据多样性与上下文学习驱动的一脑多体扩展；
- 续前：Amazon FAR与芝加哥大学深耕灵巧操作与视触觉融合，故Haozhi Qi聚焦力觉缺失与触觉预训练。

### 定义、背景归属与实证边界

本工作台核查：原入库分诊摘要将一手发布主体标注为PrismaX；经核验视频页面（YRm4UuK-_tY）与频道归属，该视频由《硅谷101》制作并首发于其官方YouTube频道，PrismaX联合创始人兼CEO Bayley Wang为圆桌三位对谈嘉宾之一。

### 一、数据策略分化：多样性优先、经济性约束与金字塔分层

三位嘉宾从不同环节拆解了机器人数据缩放定律（Scaling Law）的现实权衡：

- 长期多样性优先（Jiachen Zhu，Skild AI）：约1年半前行业发布VLA模型时普遍依赖高纯度遥操作与UMI数据，原因在于当时预训练底座较弱，单任务过拟合更易出结果。随着模型与数据集规模扩大，仅拟合少数场景已触及上限，YouTube人类互动视频及第一视角视频虽与机器人本体形态差距较大，却具备更高场景多样性，长期来看多样性将决定泛化上限。
- 高纯度针对性数据与端侧上限（Bayley Wang，PrismaX）：Wang结合大语言模型演进指出，Dettmers等人2022至2023年的研究表明模型在Common Crawl上约60亿参数出现显著拟合拐点，而当下通过更严格的数据筛选，30亿参数模型即可在多数实用任务上超越早期GPT-3；前沿实验室已转向按吨采购扫描图书及投入数十亿美元通过Mercor等机构合成后训练与RL环境数据。
- 续前：映射到机器人领域，受Agility Robotics等同行确认的整机散热、体积与功耗硬上限约束，加之现场网络难以保证全天候无卡顿（如Zoom会议亦会掉线，断连数秒即意味着机器失去大脑），推理必须驻留端侧，因此模型规模与可拟合数据量均存在上限，少量极高质量、针对性数据更具商业可行性。
- 分层数据金字塔（Haozhi Qi，Amazon FAR / 芝加哥大学）：Qi提出两段式分工框架，预训练阶段依赖大规模多样化数据建立通用物理规律与语义先验，精细交互后段则依赖真实物理交互与触觉等多模态数据；一旦底座具备通用先验，仅需少量多模态信号即可建立新模态与视觉之间的映射。

| 嘉宾及机构 | 核心数据立场 | 关键工程或商业依据 |
| :--- | :--- | :--- |
| Jiachen Zhu（Skild AI） | 长期多样性胜过单一高质量 | 预训练变强后，单任务过拟合不足以支撑跨场景泛化 |
| Bayley Wang（PrismaX） | 端侧受限下的高纯度针对性数据 | 整机散热功耗固定且网络不可靠，端侧小模型适配高纯度数据 |
| Haozhi Qi（Amazon FAR） | 金字塔分层（通用打底、触觉收尾） | 通用物理先验之上可用少量多模态交互信号完成精调 |

本工作台补充（[Common Crawl](https://commoncrawl.org/)、Dettmers 6.7B 拐点与 3B 模型超越早期 GPT-3 机制）：
- [Common Crawl](https://commoncrawl.org/) 为非营利组织持续维护的 PB 级开源网页抓取语料库，作为早期大语言模型（含 [GPT-3](https://arxiv.org/abs/2005.14165) 及基于其清洗衍生的 C4、OPT 验证集等）的原始互联网预训练底座，含有大量重复页与低质噪声。
- Tim Dettmers 等人在 [LLM.int8()（NeurIPS 2022，arXiv:2208.07339）](https://arxiv.org/abs/2208.07339) 中测试 OPT 等模型并在 C4（Common Crawl 清洗子集）上度量困惑度时发现：Transformer 语言模型在参数规模跨过约 6.7B（67 亿）临界点后。
- 续前：隐层激活会系统性涌现极端离群特征（emergent outliers，幅度可达其余维度 20 倍），标志大模型表征容量进入结构相变阶段。
- 现代 3B 模型在多数实用任务上超过 175B 早期 GPT-3 的核心原因有两重：据 [GPT-3 原论文（Brown et al., 2020，arXiv:2005.14165）](https://arxiv.org/abs/2005.14165) 早期 175B GPT-3 仅训练约 300B tokens（按后续。
- 续前：[Chinchilla 缩放律（Hoffmann et al., 2022，arXiv:2203.15556）](https://arxiv.org/abs/2203.15556) 属严重欠训练），而现代小模型将预算转向三层数据提纯（严格去重与启发式过滤 → 分类器质量打分筛选 → 教材/代码与高质量合成数据配比。
- 续前：代表工作如 [FineWeb / FineWeb-Edu（Penedo et al., 2024，arXiv:2406.17557）](https://arxiv.org/abs/2406.17557)、[DCLM（Li et al., 2024，arXiv:2406.11794）](https://arxiv.org/abs/2406.11794)。
- 续前：[Textbooks Are All You Need（Gunasekar et al., 2023，arXiv:2306.11644）](https://arxiv.org/abs/2306.11644)）并配合数万亿 token 充分训练。

这一逻辑与 [Skild AI 1:3 质控筛选](Skild%20AI%E8%90%A5%E6%94%B6%E7%A0%B41%E4%BA%BF%E7%BE%8E%E5%85%83%E3%80%81%E6%94%B6%E8%B4%AD%E8%87%AA%E5%8A%A8%E5%8C%96%E8%A7%A3%E5%86%B3%E6%96%B9%E6%A1%88%E6%8F%90%E4%BE%9B%E5%95%86%EF%BD%9CCEO%E6%9C%80%E6%96%B0%E6%8B%86%E8%A7%A3%E6%95%B0%E6%8D%AE%E9%A3%9E%E8%BD%AE%E4%B8%8E%E7%9C%9F%E5%AE%9E%E9%83%A8%E7%BD%B2%E8%B4%A6.md)（从数百万小时中筛出 10 万小时）及 [机器人需要多少训练数据](%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md) 的轨迹影响力筛选（CUPID / DataMIL）处于同一条数据提纯主线。

### 二、WAM路线质疑：欠指定难题与商业算力账

圆桌中段约10分钟集中辩论了VLA、ICL与WAM三条策略架构路径。Jiachen Zhu将三者界定为：VLA依据简单文本指令与当前观测直接预测动作；ICL在文本指令外提供人类示范、机器人示范或过去1至2分钟历史重试轨迹，使策略主要依据上下文而非权重记忆执行；WAM（如DreamZero）在测试阶段先生成代表未来视频或图像的token，再以此为条件预测动作。

- 欠指定（Underspecification）与算力冗余（Jiachen Zhu）：简单指令如「拿起水杯」对应10到20种物理抓取轨迹，VLA因提示信息不足而记忆观测噪点导致过拟合。WAM在测试时生成未来像素，但从简短文本到未来视频的映射同样面临提示词欠指定，视频生成模型本身仍需扩写提示词才能稳定输出，因此WAM以高昂的测试时计算（Test-time compute）重复面对同一难题。
- 续前：Zhu明确区分了概念边界：其否定的是推理期生成像素的WAM范式，而世界模型作为物理先验学习框架仍具研究价值。
- 推理单位经济性与扩散不可控（Bayley Wang）：按当前商用API价格，图像生成约每帧1美分，视频生成约每10秒20至30美分；在机器人工作期间实时生成全分辨率未来视频并同步计算动作，单卡算力成本即超过在美国直接雇佣人工。此外，动作本身是高度压缩的时空表征，强制让动作模块生成高维像素会引入扩散模型的随机性，使提示词沦为参考建议（例如面对两个收纳箱时难以稳定区分左右）。
- 本工作台 /r 核查（商用图/视频 API 一手定价与 WAM 小时算力账）：
- 图像生成（核对「约 1 美分/帧」）：据 [OpenAI GPT Image 1 官方定价文档](https://developers.openai.com/api/docs/models/gpt-image-1)。
- 续前：1024×1024 分辨率 Low 档为 \$0.011/张（约 1.1 美分/帧）、Medium 档 \$0.042/张、High 档 \$0.167/张（1024×1536 Low 档 \$0.016/张）；Bayley 所引 1 美分/帧对应入门低清档底价。
- 视频生成（核对「约 20–30 美分/10 秒」）：据 [Google Gemini API 官方定价页](https://aistudio.google.dev/docs/pricing) 标准计费（\$12/1M output tokens），视频生成 360p 约 \$0.023/秒（10 秒约 \$0.23，落入 20–30 美分区间），720p 约 \$0.07/秒（10 秒 \$0.70）。
- 续前：1080p 约 \$0.104/秒（10 秒 \$1.04）；交互式世界模型 Genie 4（24 fps、5,760 tokens/s）有效费率约 \$0.10/秒（10 秒 \$1.00，每分钟约 \$6.05）。
- 续前：[Runway Developer API 定价页](https://docs.dev.runwayml.com/guides/pricing/)（1 credit = \$0.01）下，480p 档约 5 credits/秒（\$0.05/秒，10 秒 \$0.50）。
- 续前：720p 主流档位如 Kling 3.0 Standard 无音频 9 credits/秒（10 秒 \$0.90）、Kling 4 Flash 720p 9.4 credits/秒（10 秒 \$0.94）、Kling 3.0 Pro 12–17 credits/秒（10 秒 \$1.20–\$1.70）。
- 小时成本对照边界：即便按 360p 下限 \$0.20–\$0.30/10 秒连续实时生成，单路每小时 API 开销即达 \$72–\$108/小时；按 720p 或实时世界模型 \$0.07–\$0.10/秒测算达 \$252–\$363/小时，明显高于美国一线仓储与服务业人工时薪，印证 Bayley 的商业经济性判断。

本工作台推断：结合此前学术界对世界模型提供物理先验的共识，当前产业分歧焦点已从「世界模型能否理解物理」下沉为「是否将视频像素生成移出端侧推理闭环」；后续具身基模若保留世界模型预训练收益同时剥离推理期像素重建，有望兼顾物理先验与端侧延迟预算。

### 三、视觉盲区与触觉瓶颈：物理不可观测性与供应链锁定

针对主持人Junwu Zhang提出的「开重门与轻门、拿满水杯与空水杯在视频中外观相近但所需动作力道不同」的反例，嘉宾从采集与供应链两端给出判断：

- 第一视角采集的力觉盲区与统一手套方案（Haozhi Qi）：当前头戴第一视角相机徒手采集的百万级视频数据缺乏力学信息，在组装家具或拧紧CPU电路板微小螺丝时手部会遮挡目标且扭矩无法通过像素观测。Qi团队曾研发人手与机器人手通用的同规格触觉手套（Tactile Glove），在保持视觉外观与传感器一致的前提下完成小规模后训练迁移；一旦廉价可靠的触觉传感器量产，采集数百万小时视触觉数据纳入预训练将成为核心方向。
- 商业分化、供应链锁定与2027年严苛验证标准（Bayley Wang）：重金投入商业部署的团队正优先落地可控的成熟方案（如可随时替换第三方产品的单自由度无传感器夹爪），而触觉探索仍集中在高校实验室与大公司前沿部门。
- 续前：Wang指出触觉规模化的核心障碍来自供应链与政策风险：当前灵巧手与触觉传感器厂商多为初创公司，缺乏成熟大厂背书且存在倒闭或战略转向风险，跨传感器迁移（Cross-tactile transfer）缺少行业标准，叠加美国即将出台的机器人零部件采购限制，企业忌惮被单一供应商锁定。
- 续前：Wang提出2027年的可证伪观察里程碑：触觉必须证明在常规任务（如装配紧固件、拧开罐子）上显著提升策略表现，而在玫瑰丛摘花这类天生依赖力觉的场景中将成功率从0%升到30%不计入有效验证。

### 四、机器人智能体（Robot Agents）与跨本体泛化前景

- 语言模型引入成为行业共识，但现场部署构成护城河：Bayley Wang实测指出，直接用Claude或估算达15万亿参数、需兆瓦级服务器供电的GPT-6 Astra控制机器人时，论文高成功率依赖反复试错，真实执行耗时数分钟且成本高于雇佣博士（如弹钢琴演示单次按键推理成本达10美分）。
- 续前：语言模型的价值在于输入与输出处于同一语义空间，支持自我反思与RL对齐，而扩散动作模型缺少该机制；未来更可行的是大模型在高层生成规划子提示，受限底层策略负责执行以换取可观测性。
- 续前：Jiachen Zhu补充，约99%的机器人团队已意识到必须引入LLM——即便购入全球第一视角视频也仅覆盖20%至30%场景，剩余70%至80%常识必须继承LLM的互联网先验；但大模型公司缺乏派遣千名工程师驻厂部署的意愿，现场工程经验与有效数据筛选仍属于机器人公司。
- 一脑多体与硬件形态收敛：Jiachen Zhu认为同一机器人大脑可经统一接口驱动人形、双臂、机器狗及无人机；Haozhi Qi认同该方向但强调控制接口须处于抽象层（类似游戏手柄发送前进、攻击指令，避免逐关节直控）。Bayley Wang指出VLA/VLM视觉先验高度跨本体通用，去年市场存在超过250家厂商同质化竞争双臂系统与准直驱（QDD）机械臂，今年已向YAM等少数成熟本体收敛，预计灵巧手与轮式人形亦将经历并购出清。

- 本工作台核查（现场工程与虚时科技 Real-Sim Loop 互参、I2RT YAM 与 QDD 收敛证据）：
- 虚时科技 Real-Sim Loop 互参（角色核对：作者为何泳澔 CTO）：针对 Jiachen Zhu「现场工程与数据筛选属于机器人公司」的判断。
- 续前：[具身智能的仿真热潮，又回来了？](%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD%E7%9A%84%E4%BB%BF%E7%9C%9F%E7%83%AD%E6%BD%AE%EF%BC%8C%E5%8F%88%E5%9B%9E%E6%9D%A5%E4%BA%86%EF%BC%9F.md)（作者为虚时科技 CTO 何泳澔。
- 续前：该公司创始人为前亚马逊 Alexa 大模型技术负责人王德駪）提出进一步工程化的六步 Real-Sim Loop——把客户现场故障直接沉淀为仿真回归测试集，把交付排错前移至入场前。
- QDD 准直驱与 I2RT YAM 双臂收敛证据：据 [I2RT Robotics YAM 官方文档](https://doc.i2rt.com/products/yam) 与 [i2rt-robotics/i2rt 开源仓库](https://github.com/i2rt-robotics/i2rt)。
- 续前：YAM（Yet Another Manipulator）为 6 自由度 CAN 总线（1 Mbit/s）准直驱（QDD，肩部 3× DM4340 + 肘腕 3× DM4310）机械臂，自重约 4.3–5.0 kg、额定负载约 2 kg、臂展约 750–813 mm，官方提供 Python SDK、MuJoCo MJCF/URDF、重力补偿与主从遥操；
- 续前：单臂官网定价为 Standard \$2,999、Pro \$3,499、Ultra \$4,299、Big YAM \$4,999（Leader Arm \$2,999，移动双臂工作站约 \$15,999）。
- 续前：站内多篇一手评测印证桌面双臂研究向 YAM 收敛：如 [Vesta（NVIDIA GEAR Lab）](Vesta_%20A%20Generalist%20Embodied%20Reasoning%20Model.md) 采用 I2RT 双臂 YAM + GR00T-N1.6 完成 60 幕记忆真机评测。

[UMI-Live](%E4%BB%8E%E9%9B%B6%E4%BB%B6%E7%BB%84%E8%A3%85%E3%80%81%E6%95%B0%E6%8D%AE%E9%87%87%E9%9B%86%E5%88%B0%E6%A8%A1%E5%9E%8B%E8%AE%AD%E7%BB%83%EF%BC%8CUMI-Live%E5%85%A8%E6%B5%81%E7%A8%8B%E5%BC%80%E6%BA%90%EF%BD%9C%E5%8F%AF%E5%8A%A0%E8%A3%85%E8%A7%A6%E8%A7%89.md) 在双 i2RT YAM 上实测 π0.5 与 MolmoAct2；同时低价 DIY 档位出现开源 RobStride QDD 方案，如 [Maker Arm](%E8%A5%BF%E6%B9%96%E5%A4%A7%E5%AD%A6%E6%88%90%E7%AB%8B%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E7%A0%94%E7%A9%B6%E4%B8%AD%E5%BF%83%20_%20Meta%E8%81%94%E6%89%8B%E5%82%85%E5%88%A9%E5%8F%B6%E5%BC%80%E5%8F%91%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA_%20%E7%9E%AC%E6%81%92%E6%99%BA%E8%83%BD%E5%AE%8C%E6%88%90%E9%A6%96%E6%89%B9%E4%BA%A4%E4%BB%98%20_%20AI%E6%93%8D%E6%8E%A7%E6%9C%BA%E6%A2%B0%E8%87%82%E7%A7%98%E5%AF%86%E9%80%9A%E4%BF%A1.md)（DIY 套件 \$999、双臂工作站 \$2,796）。

### 观点

- 观点：硅谷101 Alignment 2026圆桌表明，具身智能商业落地的核心约束已由「参数规模不足」转向「推理单位算力成本、优质交互数据获取及供应链可替换性」；以测试时生成全分辨率视频驱动动作的WAM路线在商业经济性与提示可控性上均面临严峻瓶颈，短期行业演进将依托「LLM/VLM高层抽象规划 + 上下文学习/轻量化端侧策略 + 硬件本体收敛」推进，并将于2027年前后迎来触觉增强常规操作能力的公开实证检验。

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
