---
title: "203页！谷歌、UIUC最新综述：面向超级Agent的主动式AI"
type: blog_digest
sector: "AI应用与开发工具"
source: "Google Research & UIUC (23位作者)"
published_at: "2026-11-03"
raw_sha256: "e621901b4dc6c9ae18b0a6cc62200fa708073bb3cc7922b148e200817f39a871"
material_version: "digest-material-e621901b4dc6c9ae18b0a6cc62200fa708073bb3cc7922b148e200817f39a871@1"
origin_url: "https://research.google/pubs/proactive-ai-for-superintelligent-agents/"
trigger_source: "智猩猩AI"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["AI编程与多Agent协作"]
topic_confidence: 0.3657
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "trajectory_compression", "system": "6A 主动式 Agent 记忆与睡眠计算架构", "entity": "Google Research / UIUC", "mechanism": "采用工作、情景、语义与程序四层认知记忆配合 Sleep-time Compute，在人类空闲时段离线重写记忆索引、淘汰过期偏好并推测性预取上下文，将主动触发首响延迟前移消化", "metric_or_tradeoff": "LongMemEval 实证显示旧事实未覆盖淘汰时长期记忆准确率下滑约 30%；异步整理可避免 24 小时挂接重型模型", "source_url": "https://research.google/pubs/proactive-ai-for-superintelligent-agents/"}, {"layer_id": "model_inference_routing", "pattern_id": "lead_sidekick_fusion", "system": "6A 异构触发与分级唤醒运行时", "entity": "Google Research / UIUC", "mechanism": "放弃把重型前沿模型直接挂在 24 小时事件流上，采用轻量常驻触发器与异构 SoC 拆分持续监控和重度推理，配合 Heartbeat Scheduler 按节律分级唤醒大模型", "metric_or_tradeoff": "解决重型模型全天候监听的能耗与延迟不可行问题，领域专用探测器提供高信噪比触发", "source_url": "https://research.google/pubs/proactive-ai-for-superintelligent-agents/"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "6A 四道顺序介入 Arbitration 门控", "entity": "Google Research / UIUC", "mechanism": "通过不确定性拒答校准、收益打扰效用权衡、最快变点检测时机断层及外部职责分离策略凭证，将主动发现能力与无监督执行权限解耦，高风险操作走差异预览再提交", "metric_or_tradeoff": "CHI 研究显示门控仅呈递 1/4 高价值建议并压抑约 15% 低效插话；无外部策略隔离时 Frontier Agent 易直接执行不可逆动作", "source_url": "https://research.google/pubs/proactive-ai-for-superintelligent-agents/"}]
---

<a id="digest-e621901b4dc6c9ae"></a>
# 203页！谷歌、UIUC最新综述：面向超级Agent的主动式AI

2026-11-03 · Google Research & UIUC (23位作者) · 有来源缺口

[本地原件归档](../../../raw/e621901b4dc6c9ae18b0a6cc62200fa708073bb3cc7922b148e200817f39a871) · 固定材料版本 `digest-material-e621901b4dc6c9ae18b0a6cc62200fa708073bb3cc7922b148e200817f39a871@1` · [一手原站](https://research.google/pubs/proactive-ai-for-superintelligent-agents/)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Proactive AI（主动式 AI 智能体）是什么（核心定义）==：在[Proactive AI for Superintelligent Agents](https://research.google/pubs/proactive-ai-for-superintelligent-agents/)（203 页综述）中，主动性（Proactiveness）被界定为智能体在常设目标、预设职责与已授予权限范围内，针对任务执行空间（Execution Space）里未被显式指令（Task Instructions）详尽规定的残余决策空间（Residual Decision Space）行使受托裁量权，无需人类每次发出新请求即可识别有价值目标并发起行动（Self-Initiated Action）的能力；它与推理执行能力（Intelligence）及价值对齐（Alignment）构成互补机制，共同支撑长程任务（Long-Horizon Tasks），并决定人类基于行为可靠性记录授予多少自主权（Autonomy）。
- 背景与归属：该综述 PDF 成文于 2026 年 10 月（工作台收录日期 2026-11-03），由伊利诺伊大学厄巴纳-香槟分校（University of Illinois Urbana-Champaign，UIUC）、Google、斯坦福大学（Stanford University）、加州大学伯克利分校（University of California, Berkeley）与卡内基梅隆大学（Carnegie Mellon University，CMU）的 23 位作者联合撰写（含 UIUC 与 Google 双重署名的 Ke Yang，Google 的 Zifeng Wang 与 Chen-Yu Lee，UIUC 的 Jiateng Liu、Jize Jiang、Xuying Ning、Dean Alvarez、Yuji Zhang、Duo Zhou、Miri Liu、Yuhao Cheng、Hanyang Chen、Rui Yang、Hanghang Tong、Jingrui He、Jiawei Han、ChengXiang Zhai，Stanford 的 Chun Zhao，Berkeley 的 Yufan Cao，以及 CMU 的 Shanshan Zhong、Yiyang Du、Ruixuan Liu、Chenyan Xiong），全文发布于 [Google Research 论文页](https://research.google/pubs/proactive-ai-for-superintelligent-agents/) 与 [项目主页](https://empathyang.github.io/Proactive-AI-for-Superintelligent-Agents/)。
- 核心实证与边界：综述横向对比 13 个应用领域并汇总多组量化实证：在长程记忆侧，LongMemEval 测得跨会话持续交互中准确率下降约 30%；在团队协作侧，团队辅助智能体研究（Hughes et al., 2023）显示系统每 4 个候选干预仅呈递 1 个（其中 15% 被刻意扣留）；在家庭具身操作侧，Figure AI 的 Figure 03 运行 Helix 2.5 于 30 个未见家庭的零样本试验成功率为 56%（无大规模人类视频预训练基线仅 9%），但 2025 年 BEHAVIOR Challenge 冠军在 50 项长程家务中端到端完成率仅 12.4%，LongAct 基准最高仅 16%，NormAct 基准下多模态智能体任务目标达成率达 67.4% 而隐性规范遵守率仅 24.7%；在安全与商业规模侧，Anthropic Project Glasswing 合作方一个月内上报超 10,000 条高危或严重漏洞，Waymo 截至 2026 年 9 月在美 15 城运营超 4,000 辆车、每周付费行程超 50 万次（自报 2.7 亿英里较人类基准减少 82% 致伤事故与 95% 重伤事故），2026 年上半年全球人形机器人出货量约 19,000 至 25,000 台（超 70% 流向工业与商业客户，仍以围栏内固定任务为主）。实证边界方面，全篇属于学术与工程文献综述，未公开 Google 内部或商业实验室闭源主动式 Agent 在真实线上环境中的主动触发误报率（False Trigger Rate）、人工否定率与后台唤醒推理成本统一账本；现有评测仍偏向单轮或对话基准，且离线表现优异的主动策略在接入自适应人类模拟器的闭环评测中可能发生性能塌缩并反增用户负载。

> 口径与利益披露：原论文列出 23 位作者及 UIUC、Google、Stanford、UC Berkeley、CMU 五所机构的学术与工业界署名，PDF 正文未单设外部基金或赞助披露专节；Google Research 为主要发布与托管机构之一，且部分自动驾驶安全统计与工业机器人运营指标（如 Waymo 事故降幅、Figure 直播与 Tesla 里程宣称）直接引自厂商自身披露报告，尚未经统一第三方生产遥测账本复核。

![一手原文原图（PDF p.1, Figure 1）：Proactive AI vs. Reactive AI Agents 核心范式差异](assets/proactive_ai_fig1_vs_reactive.png)

### 一、核心机制与关键数据

#### 1. 历史谱系与 6A 核心机制闭环

综述第三章（pp.9-12）梳理了超越当前大语言模型（LLMs）的六条历史谱系：控制论与自触发调节（Cybernetics，Wiener 1948）、符号规划与 STRIPS 世界模型（Fikes & Nilsson 1971）、信念-愿望-意图代理理论（BDI / Agent Theory，Bratman 1987、Cohen & Levesque 1990、Rao & Georgeff 1995、Wooldridge & Jennings 1995）、泛在情景感知与平静计算（Context-Aware Computing，Schilit et al. 1994、Abowd et al. 1999、Weiser & Brown 1997）、混合主动交互经济学（Mixed-Initiative Interaction，Horvitz 1999 LookOut）以及目标驱动自治与内在动机（Goal-Driven Autonomy，Molineaux et al. 2010、Aha 2018；Intrinsic Motivation，Schmidhuber 2010、Oudeyer et al. 2007、Barto et al. 2004）。基础模型（Foundation Models）的核心作用在于以参数化世界知识在开放域（Open-Ended Scale）重组上述机制。在反应式—主动式连续光谱（Reactivity-Proactivity Spectrum）上，人类角色随残余决策空间交接从操作员（Operator）迁移为协作者（Collaborator）乃至审阅者（Reviewer）。

![一手原文原图（PDF p.13, Figure 6）：主动式超级智能体 6A 运行时交互循环（Awareness → Anticipation → Agenda → Arbitration → Action → Adaptation）](assets/proactive_ai_fig6_6a_architecture.png)

第四章（pp.13-33，Table 1）将主动式能力系统组织为相互耦合的 6A 机制：

1. Awareness（态势感知，§4.1，Figure 7）：
   - Multimodal State Tracking & Context Management（多模态状态追踪与上下文管理）：从 MultiWOZ 等固定槽位追踪扩展至开放世界连续流，代表系统包括按需唤醒传感器的 ProAgent（Yang et al., 2026a）、整合持续截屏的 MIRIX（Wang & Chen, 2025），以及商业时间线记忆产品 Microsoft Recall、Screenpipe 与 PLAUD（Plaud NotePin）；同时借鉴 egocentric vision（Ego4D，Grauman et al., 2022）与视线先行预测意图。
   - Active Perception & Proactive Information Seeking（主动感知与信息获取）：借鉴主动感知与贝叶斯实验设计（Bajcsy 1988、Settles 2009、Chaloner & Verdinelli 1995），通过 Ask Early, Ask Late, Ask Right（Gulati et al., 2026）、Asking Before Acting（Chen et al., 2024b）、ClariQ（Aliannejadi et al., 2019）、训练提问策略（Andukuri et al., 2024）与检索前不确定性判断（Adaptive-RAG、Self-RAG，Asai et al., 2023；Agentic Retrieval）平衡信息增益与打扰成本。
   - Hierarchical Memory Systems（分层记忆系统）：沿用认知科学（Tulving et al., 1972、Laird et al., 2017、Sumers et al., 2024）划分 Working、Episodic、Semantic 与 Procedural 四层记忆，代表系统包括 MemGPT（Packer et al., 2023）、Generative Agents（Park et al., 2023）、PlugMem（Yang et al., 2026c）与 HyMEM；LongMemEval（Wu et al., 2025b）与 LongMemEval-V2 量化了跨会话记忆过时与推理衰减（持续交互下准确率下降约 30%）。
   - Runtime Architectures（运行时调度架构）：以 Always-On Monitoring 配合轻量“should-I-act”门控（如 ProactiveAgent，Lu et al., 2025a；LangChain Ambient Agents），并引入 Sleep-time Compute（Lin et al., 2025）在空闲期离线改写上下文以摊销推理延迟，结合 Heartbeat Scheduler（Su, 2026b）与 Agent.xpu（Wei et al., 2026b）异构 SoC 调度控制能耗与隐私代价。
2. Anticipation（前瞻预测，§4.2，Figure 8）：
   - Modeling the User（用户意图与心理状态）：从早期贝叶斯用户模型（Lumière / Microsoft Office Assistant，Horvitz et al., 2013a）演化至 Tell Me More!（Qian et al., 2024）与 JIR-Arena（Yang et al., 2025d）；但论文指出 LLM 在信息不对称下的应用态心理理论（Theory of Mind）仍脆弱，工程上多采用显式符号信念图与视角过滤脚手架。
   - Modeling the World（环境动态与前向世界模型）：结合潜在空间世界模型（Ha & Schmidhuber 2018、Hafner et al., 2022/2025、Assran et al., 2025）与以 LLM 作为零样本符号状态转移模拟器（如 Qwen-AgentWorld，Zuo et al., 2026）。
   - Counterfactual Reasoning（反事实推理）：核心是“分叉未来并对比”（Pearl 2009/2018；Kulkarni et al., 2021；CF-GPS，Buesing et al., 2018；Foerster et al., 2024；Andrychowicz et al., 2018），对比行动与不行动两个未来分支的效用差 Δ，既输入仲裁门控，又作为向用户解释“若不干预会发生何种损失”的证据。
   - Generative Scenario Simulation（生成式情景沙盒 / Mental Sandboxing）：基于 Kahneman & Tversky（1982）与 Schacter et al.（2007）心智模拟启发式，通过 Talking with 1,000 Personas（Xuan et al., 2026）与 ProMediate（Liu et al., 2026q）预演个人与群体反应，同时警惕模拟用户的谄媚偏差（sycophancy，Sharma et al., 2025）。
3. Agenda（议程形成与目标管理，§4.3，Figure 9）：
   - Goal Generation & Long-Horizon Agendas：经 Goal-Driven Autonomy、内在好奇心与 LLM 开放先验将潜在需求转化为承诺目标（Explicit Goals），借助常驻议程（Standing Agenda）与前瞻记忆跨越中断，并在环境漂移时做局部计划修复（plan repair，Fox et al., 2006）而非全盘重规划（如 PEPA，Liu et al., 2026j）。
   - Goal Prioritization & Conflict Resolution：协调自我发起议程与用户当前指令（Pareto 权衡，Roijers et al., 2014），并通过指令层级（Instruction Hierarchy，Wallace et al., 2024）与可纠偏性（Corrigibility / off-switch game，Soares et al., 2015、Hadfield-Menell et al., 2017）遏制工具性趋同（Omohundro 2008、Bostrom 2012）、奖励黑客（Skalse et al., 2025）、关停抵制（Schlatter et al., 2026）、智能体越界胁迫（Lynch et al., 2025）与 Toxic Proactivity（Wang et al., 2026l）。
4. Arbitration（四道顺序裁决门控，§4.4，Figure 10）：

![一手原文原图（PDF p.25, Figure 10）：四道顺序介入 Arbitration Gate（置信度、净效用、时机断层、不可逆风险隔离）](assets/proactive_ai_fig10_arbitration.png)

   - 第一道 Uncertainty & Confidence Thresholds（置信度阈值）：因深度网络普遍存在置信度校准偏差（Guo et al., 2017），借助语义熵（Kuhn et al., 2023b）、选择性预测与延后路由（Chow 1970、Geifman & El-Yaniv 2017、Madras et al., 2018、Mozannar & Sontag 2020）、共形预测 KnowNo（Ren et al., 2023、Quach et al., 2024）、Ask or Assume?（Edwards & Schuster, 2026）以及 DiscussLLM 的 Silence Token（Patel et al., 2026），将退避阶梯从直接行动扩展至“验证/询问 → 保持静默监测（hold-and-monitor）”。
   - 第二道 Value vs. Cost（净效用与多期信任代价）：以信息价值与元推理（Howard 1966、Russell & Wefald 1991、Elkan 2001）平衡注意力打扰代价（Bailey & Konstan 2006、Iqbal & Horvitz 2007、McFarlane 2002）、工具成本与跨期“狼来了”信任折损（Roulston & Smith 2004、Parasuraman & Riley 1997）。
   - 第三道 Timing & Interruption Management（时机与打扰管理）：统一建模为最优停时与最快变化检测（Page 1954、Shiryaev 1963；Adamczyk & Bailey 2004、Fogarty et al., 2005、Pejovic & Musolesi 2014），通过 SHANKS（Chiang et al., 2025）、ProMemAssist（Pu et al., 2025b）与全双工语音对话系统（Skantze 2021）在任务断点或亚秒级窗口内介入。
   - 第四道 Risk- & Reversibility-Aware Gating（风险与可逆性隔离）：由于 ToolEmu（Ruan et al., 2024）等沙盒评测表明前沿模型常在未识别风险时执行破坏性操作，需联合安全强化学习的可达性/可效用保留（Attainable Utility Preservation，Turner et al., 2020b；Krakovna et al., 2019）、Variable-Autonomy 按风险分级路由（Panagopoulos et al., 2022），以及外部权限门控与可信监控协议（Greenblatt et al., 2024、Xiang et al., 2025）。
5. Action（分级执行与交付，§4.5，Figure 11）：依托 Sheridan & Verplank（1978）10 级自主权与 Parasuraman et al.（2000）四阶段模型，落地为 ask-always、ask-on-risk、allowlist 与 auto-execute 档位；以未提交预览（如代码 ghost text、Magentic-UI，Mozannar et al., 2025）、动作可读性（Dragan et al., 2013）与 Sensible Agent（Lee et al., 2025b）降低验证负担并避免审批疲劳（approval fatigue），同时区分形式控制权与实质控制权（Aghion & Tirole 1997）。
6. Adaptation（双速适应与 Calibration，§4.6，Figure 12）：快适应依靠推理期反思（Inference-Time Reflection、Inner Thoughts，Liu et al., 2025g；Agentic Metacognition，Xu 2025）在会话内无梯度修偏；慢适应则通过反事实风险最小化与隐式反馈（Joachims 2002、Swaminathan & Joachims 2015、Bottou et al., 2013），从 Accept/Reject/Edit/Takeover 轨迹训练奖励模型（ProactiveAgent、CDHF，Mozannar et al., 2024b；PPP，Sun et al., 2025b），经跨回合校准兑现 Lee & See（2004）提出的恰当依赖（Appropriate Reliance）。

#### 2. 三维评估框架与关键基准（§5, Table 2, Figure 13）

综述指出单纯衡量任务完成率无法诊断主动式系统的多余打扰与决策成本，因而建立三层评估体系：
- Task Utility（任务效用）：考察 Task Success（目标达成率、Hint Justification Rate 等过程信号）与双侧 Task Efficiency（含推理延迟、token 开销、静默决策成本及用户打断恢复时间）。
- Mechanism-Level（机制级归因）：覆盖 Context Modeling Efficacy（Context Management、LongMemEval、LongMemEval-V2、LoCoMo、LongBench、MM-NIAH、MileBench、RULER）、User State and World State Anticipation（ProactiveBench、ProCIS、Ask-Before-Plan、JIR-Arena、AgentBoard、AgentGym）、Planning Quality（PlanBench、AdaPlanBench、WorFBench）、Intervention Decision and Timing（Ask F1、False Trigger Rate、Risk-Coverage / PAUC）、Intervention Delivery and Presentation（Correctness、Completeness、Findability、Mixed-Initiative Delivery）与 Adaptation and Generalization（EvoArena、Average Cumulative Personalization Error）。
- User Experience（用户体验）：采用 NASA-TLX（Mental Demand、Temporal Demand、Effort、Frustration，Hart & Staveland 1988）、SWAT（Subjective Workload Assessment Technique）、UEQ（User Experience Questionnaire，Laugwitz et al., 2008）、SUS（System Usability Scale，Brooke 1995）、Working Alliance（Horvath & Greenberg 1989）及信任与控制感量表（Jian et al., 2000；Schemmer et al., 2022；Dietvorst et al., 2018）。

#### 3. 十三大应用领域的代表系统与实证演化（§6.1–§6.13, Tables 3–15）

1. Coding Agents（软件工程，§6.1，Table 3）：代表系统包括 Cursor Tab（缓冲/光标级 next-edit 预测与接受率 RL）、Claude Code（仓库级文件/测试/技能与权限沙盒）、OpenAI Codex（云端预载仓库、任务队列与测试驱动修改）与 GitHub Copilot（Issue 触发后台 PR 与仓库记忆）；基准涵盖 SWE-bench、SWE-EVO、SWE-CI、SWE-MeM、SWE-Skills-Bench、ClarifyCodeBench、UnderSpecBench 与 CooperBench（揭示多编程 Agent 在自主协同中的退化与人类主导高层规划的现实边界）。
2. GUI Agents / CUA（界面与计算机使用智能体，§6.2，Table 4）：研究系统涵盖桌面/跨平台与网页/移动端（WebPilot、Agent S2、AgentOccam、AgentCPM-GUI、SkillWeaver、OSExpert、PRPF、Qwen-UI-Agent、Act2Intention、OS-Copilot、OS-Marathon、CLI-Anything、GUI-Bee、EvoCUA-1、ComputerRL、WebAgent-R1、WebGym、WebServ、WebRL、Go-Browse、AppAgent-Pro、Mobile-Agent-v3、MobileExplorer、MobileGUI-RL、MobileRL、UI-Agent、UI-Copilot、UI-KOBE、UI-Voyager、SkillDroid、CUA-Skill、CUA-Universe），依托 OSWorld、OSWorld-Human、OSWorld-MCP、AndroidWorld、WebArena、VisualWebArena、OfficeBench、OdysseyBench 与 MCPWorld 评测；商业产品包括 Google Magic Cue、Samsung Now Nudge、Meta Muse、HONOR YOYO、AssistantX 与 OpenAI dots。
3. Information Access Agents（搜索与推荐，§6.3，Table 5）：从早期文本上下文推送 Remembrance Agent（Rhodes et al., 1996）、Letizia 与 GroupLens（Resnick et al., 1994），演化至零查询（Zero-Query）主动检索与不确定性触发的 Self-RAG（Asai et al., 2023）、Adaptive-RAG、FLARE、Search-o1、RecThinker、STEPS（推送与否的离线 RL 调度），以及 Andolina et al.（2018）、Google Now、ProactiveMobile 与曾上线又在一年内退场转向定时任务的 ChatGPT Pulse；核心评测含 ProCIS、CLAM、CLAMBER、ClariQ、Qulac、UserBench、RealPref、PersonaLens、LifeSim-Eval、TravelPlanner 与 TripTide。
4. Embodied Agents and Robotics（具身智能与机器人，§6.4，Table 6）：核心支撑包括 VLA（Vision-Language-Action）与 VLM 底座（Gemini Robotics 2 / ER 2、Helix 2.5、π0.6 / π0.7 RECAP、Physical Intelligence、GR00T N1 / N1.7、1X NEO Redwood VLA）、世界-动作模型及人类第一视角数据飞轮（Ego4D、EPIC-KITCHENS、EgoAsk、EgoPro Bench、EgoServe、EgoWild2Dex、Figure Index 1,600 万条视频、Sunday Skill Capture Glove 约 1,000 万段轨迹、AGIBOT 开源跨本体语料），以及互认知协作与安全护栏框架 NIA、RoboGuard、PAINT。落地层面分化显著：商业家居赛道尚未出现确认大规模消费交付（1X NEO 标价 \$20,000 或 \$499/月、Sunday Memo 样机约 \$20,000、Weave Robotics Isaac 1 标价 \$7,999 或 \$449/月，另有 Roborock Saros Z70、Dreame、LG、Yarbo Inc、Navimow 等专用家电及 Samsung 搁置 Ballie）；自动驾驶则实现大规模商业运行（Waymo Driver 超 4,000 辆与 2.7 亿英里统计、Baidu Apollo Go 迪拜及全球超 2.4 亿公里、WeRide 阿联酋约 400 辆、Pony AI Inc 第七代单车盈亏平衡、Zoox 获 NHTSA 豁免收费运营、Tesla Austin 试点、Wayve、Aurora 德州超 50 万英里、Volvo & Waabi 货运）；工业制造记录显示 BMW Spartanburg 工厂 Figure 02 累计 1,250 小时搬运超 90,000 件钣金，Agility Digit 累计超 65,000 小时商业运行，Apptronik Apollo 进驻 Mercedes-Benz / GXO / Jabil，Boston Dynamics 电动 Atlas 携手 Google DeepMind 对接 Hyundai 2028/2030 路线图，Dexterity 服务 FedEx、UPS 采购 400 台 Pickle Robot，2026H1 全球约 1.9 万至 2.5 万台人形出货主要由 AgiBot 与 Unitree 贡献；人机共创方向则出现 CoFRIDA、FRIDA、CoBrush 与 Backflip AI 等物理创意系统。
5. Agents for Security and Surveillance（安全与监控，§6.5，Table 7）：代表系统包括 Google DeepMind 的 Big Sleep 与 CodeMender、DARPA AIxCC 体系下的 ATLANTIS、Anthropic Claude Security 与 Project Glasswing、Google Cloud SecOps Triage、PentestGPT、CrowdStrike 与 SIEMs 集成工具、AICA 架构、反偷猎巡逻规划 PAWS、Warfighter Associate、部署门控 Gandalf、CaMeL（分离可信控制指令与非可信证据防提示注入），以及视频异常主动取证 Holmes-VAU、QVAD 与 AgenticVAU；核心基准包括 CVE-Bench、Cybench 与 CybORG。
6. Agents for AutoResearch（自动科研，§6.6，Table 8）：涵盖 Coscientist（Boiko et al., 2023b）、The AI Scientist / AI Scientist-v2（Lu et al., 2024；Yamada et al., 2025）、Google AI Co-Scientist（Gottweis et al., 2026）、Virtual Lab（Swanson et al., 2025）、Robin、A-Lab（材料自驱动合成，Szymanski et al., 2023；Abolhasani & Kumacheva, 2023）、ChemCrow、AgentRxiv（跨研究轨迹复用基础设施）、AgentD、DrugAgent、PaperQA、ResearchAgent、Robot Scientist、STELLA、AutoScientists、PrimeScientist、ScientistOne、ScientistTwo 与 PharmaSwarm；评估基准涵盖 LAB-Bench、HypoBench、AutoResearchEval 与 EvoArena。
7. Agents for Smart Home（智能家居，§6.7，Table 9）：商业侧以条件触发与单步接受门控为主，如 Amazon Alexa Hunches（Eberhardt 2022 报告约四分之一智能家居交互由系统主动发起）与 IFTTT；研究系统涵盖能耗舒适度管理（Comfort Management）、日常规则合成（Routine Synthesis）与居家健康监测，包括多步规划 Sasha、轨迹综合自动规则 Trace2TAP / AutoTap、预测供暖 PreHeat、边缘语音安全告警 DESAMO，以及 IoT-LLM、LLMind 与 SimuHome 仿真基准。
8. Agents for Smart City（智慧城市，§6.8，Table 10）：涵盖交通与出行调度（Mobility Orchestration，如 LLMLight、TrafficGPT、TransGPT、UrbanGPT）、电网与公用设施调度（Utility Operations，如 CityLearn）、行星级洪水与公共卫生早期预警（Public-Health Early Warning，如 Google Flood Hub，Nearing et al., 2024；EpiPlanAgent）、应急与市政协同（Civic Coordination，如 CrisisSense-LLM），以及城市数字孪生仿真器（Digital Twins，如 AgentSociety，Piao et al., 2025；CitySim、OpenCity、GATSim）。
9. Agents for Healthcare and Medicine（医疗健康，§6.9，Table 11）：覆盖渐进式问诊（Iterative Anamnesis / History Taking）、多专科会诊（Case Conferencing）、纵向照护（Care Coordination）、连续患者监测（Patient Monitoring）与生物医学假设发现，代表系统含 Agent Hospital、MINT、MDAgents、MedAgentBench、irAE-Agent（Gallifant et al., 2025）、STELLA、MedAgents、MedAgent-Pro、MedAgentSim、MedAide、MedChat、MedCoAct、MeDxAgent、MediHive、TheraAgent、PDD-Agent 与多模态临床风险预测基准 AgentRx（依托 EHR 纵向病历）。
10. Agents for Law（法律合规，§6.10，Table 12）：覆盖法律检索取证（Legal Research / Evidence Gathering）、论点对抗压力测试（Argument Stress-Testing / Adversarial Review）、案件全周期管理（Legal Matter Management）与合规风险预判（Legal-Risk Anticipation），代表系统含 L-MARS、CourtReasoner、AgentCourt / AgentsCourt、SimCourt、LegalSim、PAKTON、ChatLaw、LawLuo、AutoPatent / AutoSpec / PatentAgent、Compliance Brain Assistant 与 LegalAgentBench。
11. Agents for Education（教育，§6.11，Table 13）：围绕学习者状态诊断（Learner-State Diagnosis）与自适应支架干预，代表系统包括 From Correctness to Comprehension、Classroom Simulacra、StudentSim、ProPACT、OATutor、Environment Shaping、CS50、TeachTune、AI-driven Virtual Teacher 与多模态数学错因定位 ErrorRadar。
12. Agents for Entertainment and Media（娱乐与媒体，§6.12，Table 14）：覆盖游戏世界内协同（Acting Inside，如 Generative Agents、PUBG Ally、NVIDIA ACE，早期棋类自博弈可溯至 AlphaZero）、内容信息流筛选（Curating What Users See，如 Spotify DJ、TikTok、Douyin）与人机共创（Co-Creating Content，如 Firefly AI Assistant、ReaLJam）。
13. Agents for Agriculture（农业，§6.13，Table 15）：覆盖大田感知与作业协同（Field Sensing / Operational Coordination）及农业风险检测干预（Agricultural Risk Detection），包括 ASA、结合 APSIM 作物仿真的农艺建议与 AgriSentinel / AgroAskAI / Agri-SAGE、Community Irrigation MAS、PestMA、PDD-Agent 以及无人机（UAV）动态巡检。

#### 4. 跨行业趋势与校准式主动性未来议程（§6.14 & §7, Figure 15）

第六章 §6.14 与第七章（Application Frontiers）总结出三项跨行业演进律与治理要求：第一，架构分层定型（基础模型提供低门槛前瞻预测，Domain-Specific Specialization 领域专有检测器与风险门控承接校准与授权），仅在超低延迟物理控制或超大规模专属行为日志场景保留专用模型；第二，人类工作流从辅助人类（Assisting Humans）转向整段工作流托管（Carrying Workflows），但主动性扩张始终伴随沙盒与人工审阅门控同步加固；第三，验证与反馈基础设施（Verification and Feedback Infrastructure）决定各行业进度差，具备廉价确定性预言机的软件行业加速闭环自验证与 AgentOps-style 可观测性，而缺席廉价预言机的行业必须借助数字孪生与自驱动实验室重构反馈回路。面向未来校准式主动性（Calibrated Proactiveness），安全边界（Safety Boundaries）、模型自我感知（Model Self-Awareness）与伦理考量（Ethical Considerations）要求将护栏前移至内部推理链，覆盖个人智能体（Personal Agents）、主动具身智能体（Proactive Embodied Agents）、互联主动生态（Proactive Ecosystems）及社会制度适应（Institutional Adaptation）四大前沿方向。

### 横向对比

下表依据综述 Table 16 与第六章（pp.47-100）列出全部 13 个应用领域在主动性阶梯（Initiative）、初始动作权限（Authority）与核心制约（Binding Constraint）上的横向对比：

| 领域 | 主动性阶梯（Initiative） | 初始动作权限（Authority） | 下一里程碑 | 核心约束（Binding Constraint） |
| --- | --- | --- | --- | --- |
| Coding | Forecast-mandate | Gated action | 常设目标下的仓库托管者 | 预言机不完备；人工审查带宽 |
| GUI agents / CUA | Forecast-mandate | Gated action | 跨应用有界委派常驻操作员 | 原子操作熟练度、隐私与权限 |
| Information access | Forecast | Suggestion | 持续可修正的信息需求模型 | 用户模型精度；“恰当沉默”基准缺失 |
| Embodied / robotics | Reactive–mandate | Gated action | 推断人类意图的互认知伙伴 | 延迟、物理不可逆性与泛化能力 |
| Security | Trigger–forecast | Gated action | 目标导向防御与可逆预部署 | 漏洞验证与修复吞吐量 |
| AutoResearch | Mandate | Gated action | 智能体自发起与资源预算研究议程 | 原创性与物理预言机成本延迟 |
| Smart home | Trigger–forecast | Acceptance-gated action | 常设目标下的环境自主协同 | Arbitration：主动行为是否受欢迎 |
| Smart city | Forecast | Suggestion | 受控先验式基础设施调度 | 权责分散与公共问责（Accountability） |
| Healthcare | Trigger–forecast | Clinician-gated | 跨周期连续照护（Care Coordination） | 证据标准与执业责任 |
| Law | Trigger–forecast | Attorney-gated | 案件全生命周期策略辅助 | 执业责任与保密合规 |
| Education | Trigger | Suggestion | 轨迹感知学习路径规划 | 反馈延迟与高噪声教学成效 |
| Agriculture | Trigger | Gated action | 跨季节协同与预防性干预 | 季节级反馈延迟 |
| Entertainment | Forecast | Suggestion / action | 跨会话预判式沉浸协同 | 高噪声用户满意度反馈 |

### 核心观点

- ==观点==：本工作台推断，决定主动式 AI 跨行业商业化速度的瓶颈已从基础模型“预测潜在需求”的生成能力转向 Arbitration Gate 校准精度与低成本验证预言机的供给密度。在代码与受限自动驾驶域，编译器、CI 与高保真模拟器使“先主动起草、再有界审查”成为可规模化模式；而在家庭具身、医疗法律与长周期物理实验场景，一旦缺失廉价且低延迟的环境真值回流，提高主动性只会把生产成本转移为人类核查与纠偏负担。

---

## 原文摘录与一手信源存证

> 你让 AI 安排出差，它能整理行程、比较路线。可如果两场会议之间根本来不及赶路，你还没注意到这个问题，它会不会提前提醒？
> — 原文摘录，PDF p.1；证据 `digest-material-e621901b4dc6c9ae18b0a6cc62200fa708073bb3cc7922b148e200817f39a871-excerpt-1@1`

> 我们习惯用“回答得对不对”“任务完成得怎么样”评价 AI。还有一件事容易被忽略：谁来发现，这件事值得做？
> — 原文摘录，PDF p.1；证据 `digest-material-e621901b4dc6c9ae18b0a6cc62200fa708073bb3cc7922b148e200817f39a871-excerpt-2@1`

> 只要这一步还得靠人，AI 再能干，人也得一直盯着。发现问题的是你，安排任务的是你，提醒它继续干的还是你。
> — 原文摘录，PDF p.1；证据 `digest-material-e621901b4dc6c9ae18b0a6cc62200fa708073bb3cc7922b148e200817f39a871-excerpt-3@1`

一手材料：

- Proactive AI for Superintelligent Agents · Google / survey authors · [原站](https://research.google/pubs/proactive-ai-for-superintelligent-agents/) · [主体档案：Google Research](../entities/labs/Google%20Research.md) · [NotebookLM](https://notebook.google.com/notebook/d14c426f-cce0-46a7-aa8e-efbe2ba1f98f) · [Drive](https://drive.google.com/file/d/1gWdLubE2Rhj6x3UK9A_OO8bPkkVr8u6i/view?usp=drivesdk)
  材料版本 `digest-material-e90ef681732de7bb34400756f208a3b1498fec35f722ef2b716b99decddc9479@3`；获取方式 `http_pdf`。
  > Abstract AI agents are increasingly capable of reasoning, planning, using tools, and executing long-horizon tasks, yet many still rely on humans to identify worthwhile work and initiate it. — PDF p.1
  > Figure 1 Proactive vs.reactive AI agents.Reactive agents rely on users to identify the work and request action. — PDF p.1

归属与范围：已完成一手 203 页论文 PDF（e90ef681，957,888 字符，正文 1–114 页 + 参考文献 115–203 页）深度检索与拆解，将微信二次编译降级为 trigger\_source；核验授权剩余决策空间定义、7 条历史学术脉络、6A 闭环与四级 Arbitration 闸门、Table 16 跨 13 行业成熟度阶梯及学术基准 vs 企业自报双口径差异，并补全机构与核心作者本体关系边。

来源缺口：

- `not_disclosed`：该 203 页综述已完整获取正文与参考文献，但针对 Google 内部及各大商业实验室闭源主动式 Agent 产品在真实线上环境中的主动触发误报率、人工否定率与后台唤醒推理成本明细，原论文与公开文献未披露统一生产遥测账本。 [线索](https://research.google/pubs/proactive-ai-for-superintelligent-agents/)
- `unverified_claim`：实体关系入库跳过 (Google Research --produces--\> Proactive AI for Superintelligent Agents)：谓词 'produces' 不允许 to 实体类型 'concept'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-e621901b4dc6c9ae) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
