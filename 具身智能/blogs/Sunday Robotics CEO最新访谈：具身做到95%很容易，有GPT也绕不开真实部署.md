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

## 观点
- 观点：通用家用机器人可先以轮式三指硬件切入刚需家务，==依靠真实部署回流数据跨越长尾可靠性鸿沟==。
- 定义：Sunday Robotics 以家用机器人 Memo、ACT-2 策略及自研采数手套构成全栈闭环，用高保真人类接触数据弥补大模型在毫米级操作上的缺口。
- 背景与归属：South Park Commons（2026-12-10，Finn Meeks 主持）专访 Sunday Robotics CEO Tony Zhao；利益披露：创始方自述。
## 一、提问前提：两入机器人、家庭通用性与「最后一毫米」
- 提问前提：具身智能赛道长期争论两大问题——通用机器人应先攻工厂还是先攻家庭，硬件形态是否必须一步到位押注双足人形。Tony Zhao 给出的立论前提十分直接：「机器人最难的地方在于最后一毫米和最后 1%；要训练最通用的智能，必须聚焦最通用的应用场景，而我们相信家庭就是最通用的应用场景。」2024 年初团队在融资路演中甚至提出「给我们几百万美元，我们会比 Tesla 更大」，核心押注便在于家庭高频家务的数据飞轮。
- 概念界定：ACT（Action Chunking with Transformers，基于 Transformer 将视觉观测直接映射为连续动作分块的模仿学习策略）、零微调泛化（zero-shot / one-shot generalization，指机器人进入从未见过的陌生家庭与物品布局时，无需重新采数或微调即可直接完成任务）、端侧本地推理（on-device inference，指将蒸馏压缩后的策略模型部署在机器人机身本地算力芯片运行，摆脱对家庭 Wi-Fi 上行链路与云端响应的依赖）。
- 两入机器人与创业约束：Tony Zhao 中学阶段便沉迷机电一体化改装，进入 UC Berkeley 本科转攻 NLP（自然语言处理）并接触 GPT-3 后，判断规模定律同样适用于物理机器人，由此第二次回到机器人领域，参与推出约 10 行代码即可搭建的双臂遥操作平台 ALOHA 及 ACT 算法。在 Google DeepMind 扩展约 10 套 ALOHA 单元并观察到规模数据涌现出连贯智能后，他于 2024 年初自斯坦福退学，与同门 Cheng Chi（Diffusion Policy 与 UMI 作者）从公寓起步，获 Conviction（Sarah Guo）约 \$500 万种子轮；早期资金约束倒逼团队走垂直整合的精简全栈路线。
## 二、推导链条：硬件取舍、千人手套采数与端侧迁回
- 推导链条：访谈沿「以叠衣服切入毫米级通用操作→用轮式三指压低成本并确保被动安全→以千人手套采集接触力与端侧本地推理跨越 95% 幻觉」三步展开论证。
- 二八法则与单任务向千任务并行跃迁：团队认为解决 20% 高频厌恶家务即可覆盖 80% 家庭痛点，首个切入点锁定叠衣服（涵盖数百万服装 SKU、柔性织物极难仿真且要求毫米级操作精度），并将核心里程碑锚定在==零微调新家庭泛化==（ACT-2 Preview 提前 3–4 个月展现出单次涌现泛化能力），否则每入一户重新采数将直接摧毁商业模型。跨越单任务门槛后，Tony Zhao 进一步追问：「既然我们已经有了攻克单一任务的通用配方，为何不同步并行攻克一千项任务。」
- 形态取舍与风险分层：Memo 采用三指手（规避 20 自由度灵巧手成本二次方攀升且收益递减）配重型轮式底座（被动防倾倒，先跑通数据闭环、上下楼梯留待后续迭代）及亲和外观（对话陪伴拟接入外部语音模型）；明火刀具烹饪等高危场景刻意后置，优先攻克低风险且可随时安全暂停的家务流程。
- 千人手套采数与端侧本地推理：团队在美部署超 1,000 名采数员佩戴自研手套在真实家庭空间采集数据（轨迹可跨轮式与足式本体映射），预训练追求环境与物体最大化多样性；相比第一视角视频极易遭遇手物遮挡，拧螺丝或单手拿两只高脚杯等最后 1% 精度仍高度依赖不可见的接触力与位姿信息。真实家庭 Beta 同时暴露出相机掉帧、运输标定失准与千人数据审核等系统木桶效应，且普通家庭 Wi-Fi 上行可靠性低于策略模型本身，迫使团队在几天内完成模型蒸馏压缩，==将推理全量迁回端侧本地运行==。
## 三、分歧与隐含假设：95% 幻觉与横向路线对比
- 分歧与隐含假设：市场核心分歧在于通用前沿大模型（如 GPT-6 Astra）能否直接接管真机闭环，以及轮式三指形态能否守住中长期硬件天花板。Tony Zhao 指出，GPT-6 Astra 虽抬高通用大脑上限，但难跑通真机实时闭环；在 90%–95% 成功率之后，每增加一个「9」，工程与长尾数据难度都呈指数级放大（「95% 幻觉」）。Sunday 路线隐含的关键假设是：高保真手套接触数据结合端侧蒸馏策略，能比纯视觉遥操或仿真迁移更快把长尾可靠性推过家用商用临界点。

| 对比维度 | Sunday Robotics（Memo + ACT-2） | 通用前沿多模态大模型（GPT-6 Astra） | 高自由度双足人形路线 |
| --- | --- | --- | --- |
| 本体与稳定性 | 轮式被动稳定底盘 + 三指手，倒伏风险低 | 硬件无关，依赖外部接口与底盘封装 | 双足高重心，需高频全身平衡控制 |
| 数据供给 | 千人采数手套高保真位姿与接触力数据 | 互联网图文/仿真合成与跨任务 RL | 遥操作动捕与大规模仿真迁移 |
| 推理延迟与部署 | 端侧蒸馏本地推理，规避 Wi-Fi 上行瓶颈 | 云端推理耗时高（实测原生均值 18.56 秒） | 需极低延迟端侧闭环防跌倒碰撞 |
| 公开可靠性边界 | 99.1%（单件叠衣自评）/ 99.8%（Beta 无遥操时长） | 擅长高层规划，细粒度接触泛化受限 | 长尾家庭真实部署闭环披露有限 |

## 交叉核查与口径边界
- 口径辨析（本工作台核查）：ACT-2 Preview（2026-07-17）实测为 31 户 785 次叠衣成功 778 次（99.1%±0.3%，排除袜子内衣、单件评测）；2026-12-03 20 户秋季 Beta（121 次任务 / 1,860 件）所谓「99.8% 自主率」分母为无遥操时间占比，不等价于零协助完成率。
- 延迟与融资核对（本工作台核查）：NVIDIA Astranomy（2026-10）测得 GPT-6 Astra 原生抓取均值 18.56 秒，印证实时硬约束；Sunday 已于 2026-03 完成 Coatue 领投 \$1.65 亿 B 轮（估值 \$11.5 亿，团队超 70 人），已过渡至重资产量产爬坡阶段。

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
- `pending_verification`：实体关系入库跳过 (Tony Z. Zhao --founded--\> Sunday Robotics)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-aa0e0d1266cb9bb7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
