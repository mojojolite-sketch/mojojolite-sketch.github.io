---
title: "Why the Future of Robotics Starts With Laundry | Tony Zhao, Sunday Robotics（为什么机器人的未来从叠衣服开始：Sunday Robotics CEO Tony Zhao 访谈）"
type: blog_digest
sector: "具身智能"
source: "South Park Commons"
published_at: "2026-12-10"
raw_sha256: "aa0e0d1266cb9bb71ae501b145308666cb39878d670d78d55b19cd9f69d7f0aa"
material_version: "digest-material-aa0e0d1266cb9bb71ae501b145308666cb39878d670d78d55b19cd9f69d7f0aa@1"
origin_url: "https://www.youtube.com/watch?v=15veevmbVAM"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/YCR6EOPjCO_2Lfyl5Nvnfg"
trigger_title: "Sunday Robotics CEO最新访谈：具身做到95%很容易，有GPT也绕不开真实部署"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.4017
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "ACT / ACT-2", "entity": "Sunday Robotics", "mechanism": "以 Action Chunking with Transformers 映射视觉观测与关节状态为动作块，并以多样化人类预训练缩小跨家庭泛化鸿沟", "metric_or_tradeoff": "ACT-2 Preview 在 31 个未见家庭 9 类衣物 785 次叠衣测试中成功 778 次（99.1%），排除袜子与内衣", "source_url": "https://www.sunday.ai/blog/act-2-preview"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Skill Capture Glove", "entity": "Sunday Robotics", "mechanism": "与机器人三指末端几何对齐的穿戴式采数手套，直接捕捉手部精确位姿、手指关节角与接触力信息，支持向轮式或双足本体映射", "metric_or_tradeoff": "美国采数团队超 1,000 人；弥补头戴视频手物遮挡与力学缺失，需配套自动审核与存储基建", "source_url": "https://www.youtube.com/watch?v=15veevmbVAM"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Memo Wheeled Home Robot", "entity": "Sunday Robotics", "mechanism": "采用重型轮式底座提供底层被动稳定性与三指灵巧手，配合类人体身高比例与亲和外观进入真实家庭", "metric_or_tradeoff": "任何模型姿态指令均不倾倒且成本低于高自由度双足五指方案，代价是当前无法上下楼梯", "source_url": "https://www.youtube.com/watch?v=15veevmbVAM"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Memo Onboard Distilled Policy", "entity": "Sunday Robotics", "mechanism": "针对家庭 Wi-Fi 上行链路不可靠的实测瓶颈，将云端策略在数天内蒸馏压缩并迁移至机器人端侧本地推理", "metric_or_tradeoff": "消除家庭网络上行掉线对策略执行的阻断，但受限于机载算力与端侧模型体积", "source_url": "https://www.youtube.com/watch?v=15veevmbVAM"}]
---

<a id="digest-aa0e0d1266cb9bb7"></a>
# Why the Future of Robotics Starts With Laundry | Tony Zhao, Sunday Robotics（为什么机器人的未来从叠衣服开始：Sunday Robotics CEO Tony Zhao 访谈）

2026-12-10 · South Park Commons · 有来源缺口

[本地原件归档](../../../raw/aa0e0d1266cb9bb71ae501b145308666cb39878d670d78d55b19cd9f69d7f0aa) · 固定材料版本 `digest-material-aa0e0d1266cb9bb71ae501b145308666cb39878d670d78d55b19cd9f69d7f0aa@1` · [一手原站](https://www.youtube.com/watch?v=15veevmbVAM) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/YCR6EOPjCO_2Lfyl5Nvnfg)

## 核心观点
- ==观点==：通用家用机器人可先以轮式三指硬件切入刚需家务，==依靠真实部署回流数据跨越长尾可靠性鸿沟==。
- ==核心定义==：Sunday Robotics 以家用机器人 Memo、ACT-2 策略及自研采数手套构成全栈闭环，==用高保真人类接触数据弥补大模型在毫米级操作上的缺口==。
- 背景与归属：South Park Commons 2026-12-10 访谈（Finn Meeks 主持），Sunday Robotics CEO Tony Zhao 自述（利益披露：创始方）。

## 从 NLP 与 ALOHA 到全栈家用机器人路线
Tony Zhao 在访谈中追溯了将大语言模型范式迁入具身智能的技术起点。本科于 UC Berkeley 从事 NLP 研究并早期接触 GPT-3 后，他判断在 NLP 与视频生成中奏效的规模定律（模型、数据与基础设施）同样适用于机器人领域。

### 研究起点：ALOHA 与 ACT 的工程解耦
2020 年前后，机器人领域同时面临算法与数据集匮乏的双重约束。Tony Zhao 选择优先修补数据采集接口，参与推出仅约 10 行代码即可搭建的双臂遥操作平台 ALOHA，随后提出 Action Chunking with Transformers（ACT），将相机观测与关节信息直接映射为动作序列分块，以消化高频示范数据。

### 规模化转折与创业约束
早期仅凭 50 次示范即跑通 ALOHA 任务曾令 Tony 怀疑是否存在过拟合；随后他在 Google DeepMind 参与扩展约 10 套 ALOHA 工作单元的数据采集，观察到机器人在规模数据下展现出近似 GPT-3 初期的连贯智能。2024 年初，Tony 从斯坦福大学博士项目退学，与同门 Cheng Chi（Stanford 与 Columbia 背景，Diffusion Policy 与 Universal Manipulation Interface即 UMI 作者）在公寓以两台机器人起步，向 Conviction 的 Sarah Guo 争取到数百万美元种子轮融资。Tony 认为早期资金约束迫使团队坚持垂直整合全栈路线，保持团队精简与高度专注，避免盲目多线押注或用过早扩编掩盖组织结构问题。

## 场景切口与硬件取舍：Memo 的三指手与轮式底座
### 家庭作为通用智能试炼场与二八法则
在商业切口选择上，Tony 认为家庭环境复杂度最高，攻克家庭场景即接近解决 Physical AGI；同时现实部署无需坐等完美通用智能诞生。日常家务厌恶度高度集中，解决约 20% 的核心高频任务即可覆盖用户 80% 的痛点。

Sunday Robotics 将首个攻关任务锁定在叠衣服：一方面服装 SKU 达数百万级、柔性可变形物体难以物理仿真且需要毫米级操作精度，单一任务内部包含百万级子任务；另一方面团队将研发重心放在零微调环境泛化上（ACT-2 Preview 提前三四个月达标）。若每进入一个新家庭均需重新采数并做后训练微调，家用机器人商业模式便无法成立。

### 形态、外观与分层安全设计
- 三指末端执行器：机械手自由度增加极易遭遇边际收益递减，单夹爪已能胜任大量任务，在 20 个执行器基础上再叠加新关节几乎难以解锁新技能，却在有限手部体积内带来线性乃至二次方级成本攀升。三指手在维修便利性、成本与家务覆盖度之间提供了现阶段最优平衡点。
- 轮式底盘优先：重型轮式底座赋予 Memo 底层被动稳定性，即便策略模型输出极端姿态指令，机身也不会倾倒；这让团队得以先入场跑通数据回流闭环，将上下楼梯等足式地形能力留待后续演进。
- 亲和外观与交互延伸：Memo 在工业设计上参考人类服饰配色与体态比例，消除传统机械冷硬感。外部家庭 beta 部署还揭示了用户强烈的对话陪伴诉求，团队计划通过接入外部生态语音模型与轻量微调满足该需求，暂不自研语音全栈。
- 风险分层控制：家庭任务的暂停机制安全性远高于高速公路自动驾驶（后者路中急停存在高风险）；团队将「Gordon Ramsay 即服务」等涉及明火、刀具或 24 小时烤箱遗忘隐患的烹饪场景后置，优先在低风险任务上迭代系统。

## 数据飞轮与系统工程：千人采数与端侧本地推理
### 高保真接触数据与数据多样性
Sunday Robotics 在美国拥有超过 1,000 名数据采集人员，佩戴自研数据采集手套在真实生活空间完成示范（动作可同时映射至轮式与足式本体）。在模型预训练阶段，团队刻意追求环境、物体与任务的最大化多样性，依靠跨任务协同带动叠衣等特定能力提升。

针对行业对第一视角人类视频的追捧，Tony 指出头戴相机存在手物遮挡，无法捕捉接触力大小方向、手部精确位姿及手指关节状态。在诸如拧螺丝或单手抓取两只高脚酒杯等精细操作中，相机无法直接观测不可见的接触力，最后一毫米精度及从 99% 迈向 100% 的最后 1% 稳定性，依然高度依赖可无偏差映射至硬件的高保真触力与位姿数据。

### 系统木桶效应与 Wi-Fi 上行倒逼本地部署
Tony 批评机器人行业每隔两年追逐新名词的周期性风潮（两年前推崇 VLA，如今转向世界动作模型）。在他看来，相机掉帧、电气故障或跨 101 号公路运输颠簸导致的标定失准，均是纯模型迭代无法解决的系统工程问题；同时，千人采数规模下的自动化数据审核、存储加载与硬件故障自检软件同样是核心瓶颈。

在真实家庭 beta 测试中，团队发现普通家庭 Wi-Fi（尤其是上行链路）的可靠性甚至低于策略模型本身。Sunday 的机器学习基建团队在几天内完成模型蒸馏压缩，将原本依赖云端的推理链路全部迁回机器人端侧本地运行。

## 前沿大模型对比与「最后几个 9」的部署现实
面对 OpenAI 发布的 GPT-6 Astra 在空间理解与机器人控制上的进展，Tony 给出审慎界定：基础智能上限抬高对行业属于利好，但以自动驾驶类比，Astra 或许能充当合格的通用「大脑」，仍难直接部署于旧金山真实城市街道。

具身智能领域存在显著的「95% 幻觉」：将系统做到 90%—95% 成功率相对容易，但此后每增加一个「9」，工程与长尾数据难度均呈指数级放大。此外，前沿基础模型本身也是由 MoE、专用子模型与工具调用构成的复合系统；越接近毫米级操作精度与极低延迟的即时反馈环节，底层硬件与软件策略的协同设计优势便越突出。

## 交叉核查与口径边界
- ACT-2 与秋季 Beta 口径核查：==本工作台核查==，访谈提及的 ACT-2 Preview（2026-07-17 发布）公开实测为在 31 个未见家庭中覆盖 9 类衣物共 785 次叠衣测试，成功 778 次（成功率 99.1%±0.3%，排除袜子与内衣，单件叠放为评测单元，内部双审标注）。而 Sunday 于 2026-12-03 公布的 20 户家庭秋季 Beta 成果（121 次任务、处理 1,860 件衣物）中，所谓「99.8% 自主率」的分母为无远程操作员接管的时间占比（0.2% 时长由人工介入，单次接管均值低于 3 分钟），并不等价于零协助任务完成率，且两项指标均尚无第三方独立基准审计。
- GPT-6 Astra 机器人延迟核查：==本工作台核查==，英伟达西雅图机器人实验室（SRL）2026 年 10 月发布的实证研究《Astranomy》显示，GPT-6 Astra 直接作为原生机器人策略执行桌面抓取时单次推理平均耗时达 18.56 秒。该延时实测数据与 Tony Zhao 关于「跨形态大模型在毫秒级实时反馈与软硬件协同环节存在硬约束」的判断相互印证。
- 融资规模阶段变化：==本工作台核查==，访谈重点阐述 2024 年初数百万美元种子轮的节俭启动文化（公开资料显示为约 500 万美元）；截至 2026 年 3 月，Sunday Robotics 已完成 Coatue 领投的 1.65 亿美元 B 轮融资（估值 11.5 亿美元），研发与工程团队超 70 人。公司已从早期极低资本约束阶段过渡至重资产数据运维与量产爬坡阶段。

| 对比维度 | Sunday Robotics（Memo + ACT-2） | 通用前沿多模态大模型（如 GPT-6 Astra） | 高自由度双足人形路线 |
| --- | --- | --- | --- |
| 本体与稳定性 | 轮式被动稳定底盘 + 三指手，倒伏风险低 | 硬件无关，依赖外部接口与底盘封装 | 双足高重心，需高频全身平衡控制 |
| 核心数据供给 | 千人采数手套高保真位姿与接触力数据 | 互联网图文/仿真合成与跨任务 RL | 遥操作动捕与大规模仿真迁移 |
| 推理延迟与部署 | 端侧蒸馏本地推理，规避家庭 Wi-Fi 上行瓶颈 | 云端推理耗时高（实测原生策略均值 18.56 秒） | 需极低延迟端侧闭环以防跌倒与碰撞 |
| 公开可靠性边界 | 99.1%（单件叠衣自评）/ 99.8%（Beta 无遥操时长） | 擅长高层规划与 3D 理解，细粒度接触泛化受限 | 长尾家庭真实部署闭环数据披露仍有限 |

---

## 原文摘录与一手信源存证

> 具身 AI 很容易给人一种错觉：做到 90%、95%，其实相对容易；但当你继续追求更多个 9 时，难度会以指数级增长。
> — 原文摘录，文字段落 1；证据 `digest-material-aa0e0d1266cb9bb71ae501b145308666cb39878d670d78d55b19cd9f69d7f0aa-excerpt-1@4`

> 我们开始把机器人部署到家庭里测试时，发现家庭 Wi-Fi 的可靠性比模型表现还差。
> — 原文摘录，文字段落 2；证据 `digest-material-aa0e0d1266cb9bb71ae501b145308666cb39878d670d78d55b19cd9f69d7f0aa-excerpt-2@3`

一手材料：

- Why the Future of Robotics Starts With Laundry | Tony Zhao, Sunday Robotics · South Park Commons · [原站](https://www.youtube.com/watch?v=15veevmbVAM) · [主体档案：Sunday Robotics](../entities/companies/Sunday%20Robotics.md) / [主体档案：South Park Commons](../entities/funds/South%20Park%20Commons.md) / [主体档案：Tony Z. Zhao](../entities/people/Tony%20Z.%20Zhao.md) · [本地原件](../../../raw/a1f73119701b928f497c759e33b5e70bb3035b18ba9afa92f974cbbe824640f9)
  材料版本 `digest-material-a1f73119701b928f497c759e33b5e70bb3035b18ba9afa92f974cbbe824640f9@1`；获取方式 `gemini_youtube_transcript`。
  > Title: Why the Future of Robotics Starts With Laundry | Tony Zhao, Sunday Robotics Channel: South Park Commons (https://www.youtube.com/@southparkcommons) Video URL: https://www.youtube.com/watch?v=15veevmbVAM Published At: 2026-12-10 Host: Finn Meeks (General Partner, South Park Commons) Guest: Tony Z. — 原文提取
  > \*\*\[00:00\] Tony Zhao:\*\* The hardest thing about robotics is the last millimeter and the last 1%. — 原文提取
- ACT-2 Preview: Generalizing Reliability · Sunday Robotics · [原站](https://www.sunday.ai/blog/act-2-preview) · [主体档案：Sunday Robotics](../entities/companies/Sunday%20Robotics.md) · [本地原件](../../../raw/75b122a64fbc959ee052876827d7e9cd59c8230f3adf44bdee8553db23d6b081)
  材料版本 `digest-material-75b122a64fbc959ee052876827d7e9cd59c8230f3adf44bdee8553db23d6b081@1`；获取方式 `http_full_text`。
  > In 1903, the Wright brothers’ first flight lasted twelve seconds. It proved powered flight was possible, decades before flying became safe and commonplace. — 原文提取
  > Today, we preview ACT-2, the first robotics model to achieve reliability by unifying broad generalization with high performance. — 原文提取

归属与范围：已穿透定位 South Park Commons《Minus One》栏目原访谈视频（2026-12-10 发布，General Partner Finn Meeks 主持，时长 41:43），并结合 Sunday Robotics 官方 ACT-2 Preview 博客（2026-07-17）及 20 户家庭 Beta 报告（2026-12-03）完成口径核查。已对 ACT-2 叠衣成功率（778/785，99.1%）与 Beta 自主时长占比（99.8%）作分母边界区分；输入上下文中的 NeXT 为文本解析误匹配，正文未涉及该公司。

来源缺口：

- `not_disclosed`：访谈未披露 Memo 机器人的最终零售定价、量产交付时间表以及 2026 年秋季 Beta 扩展后的具体入户数量与地理分布；目前公开数据仍以公司自报叠衣评测与无遥操时长占比为主，缺乏第三方独立基准测试。 [线索](https://www.youtube.com/watch?v=15veevmbVAM)
- `unavailable`：上游 YouTube 视频未公开发布完整官方文字逐字稿，且 ACT-2 模型权重、训练数据具体配比与手部力传感标定细节均未开源。 [线索](https://www.sunday.ai/blog/act-2-preview)
- `not_applicable`：待收录上下文中匹配到的 NeXT 实体未出现在访谈与原文任何段落中，属于上游文本解析误匹配，不纳入核心背景补全。
- `unverified_claim`：实体关系入库跳过 (Tony Z. Zhao --founded--\> Sunday Robotics)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-aa0e0d1266cb9bb7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
