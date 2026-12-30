---
title: "The Future of Computing Is a Conversation — Kwindla Hultman Kramer, Deepgram"
type: blog_digest
sector: "AI应用与开发工具"
source: "Latent Space"
published_at: "2026-12-29"
raw_sha256: "f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b"
material_version: "digest-material-f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b@1"
origin_url: "https://latent.space/p/dailygram/"
trigger_source: "Latent Space · YouTube频道"
trigger_url: "https://latent.space/p/dailygram/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "沙盒、推理与状态基建"
topic_confidence: 0.6995
doc_kind: "dialogue"
research_lens: "tech_arch"
---

<a id="digest-f12cb3add930e7e3"></a>
# The Future of Computing Is a Conversation — Kwindla Hultman Kramer, Deepgram

2026-12-29 · Latent Space · 有来源缺口

[本地原件归档](../../../raw/f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b) · 固定材料版本 `digest-material-f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b@1` · [一手原站](https://latent.space/p/dailygram/)

## 观点

- 观点：实时交互的工程壁垒在==非阻塞主循环、跨模型上下文共享与低延迟调度==；实验室押注长程编程，生产语音仍由 GPT-4.1 与开源后训练补位。
- 定义：Pipecat 与 RCS（实时上下文标准）组成的复合架构，将语音主循环与异步推理循环解耦。
- 背景与归属：Latent Space（2026-12-29），swyx 访谈 Deepgram 开源负责人 Kwindla Hultman Kramer（76 分钟逐字稿）。

## 1. 行业窗口与 Daily 并入 Deepgram

- 实时多模态回归（00:00–05:42）：swyx 提到三日内 Google Gemini Live Duplex 1、Thinking Machines 交互模型与 OpenAI GPT Live 1.2 密集发布（后者即 Skydive 的 API 版本，底层采用 GPT-6.1 Tera，用较小模型换实时响应）。行业此前偏向多日运行、上万 Agent 的长推理系统，此刻向 System 1 实时人机交互回摆；人类说话速度约为打字 3 倍，且携带情绪与停顿等高带宽信号。
- 十年同批与早期验证（07:27–13:31）：Daily 与 Deepgram 同属 YC W16 批次；Kwindla 种子轮曾接触约 15 位 VC，约 12 位否认视频通话需求，直到 COVID 期间实时音视频爆发。Daily 现承接 Epic（远程医疗）、Adobe（播客）、Indeed（视频面试）、Handshake 与 Mercor（数据标注）的全球 WebRTC 与电话网络。2024 年 GPT-4（早于 GPT-4o）首次跨过长对话连贯性拐点，促使 Daily 开源 Pipecat（Unix 管道隐喻，按模块串联多模态处理图）。
- 并购动机与商业体量（40:35–43:35）：Deepgram 累计处理约 600 亿次转写推理请求，具备约 150 人 GTM 与企业销售团队。CEO Scott 提出以开源 Pipecat 作为 Deepgram 下一阶段底座；Daily 借并购跳过自建百人销售队伍，并把开源中立性作为首要前提。Kwindla 在录播前一天正式就任 Deepgram 开源负责人。
- 需求结构（14:44–17:44）：企业客服语音成为硅谷 VC 眼中仅次于编程 Agent 的第二大可变现 LLM 场景，AWS、Nvidia、ServiceNow、Cisco、Salesforce 均已标准化采用 Pipecat，约三分之一 YC 批次公司带语音组件。消费端方面，Kwindla 将 Meta Muse 视为个人助理形态的“GPT-4 时刻”，指出语音与打字的主次将反转。

## 2. 延迟预算、模型错配与生产架构取舍

- 三项生产硬约束（19:44–20:37）：① 延迟（latency）；② 长多轮对话的指令遵循与工具调用稳定性；③ 自然度（naturalness，跨过恐怖谷，涵盖打断处理与实时反馈）。
- GPT-4.1 仍居主流（25:54–27:12）：GPT-4.1 是最后一个非推理 SOTA 模型，2027 年 2 月即将停服（end-of-life），至今仍是生产语音中使用最广泛的模型。推理模型需先输出大量思考令牌，即便关闭推理模式，实测延迟往往仍高于 GPT-4.1。实验室集中资源做长程编程与高思考预算强化学习，留下的低延迟空白正由开源权重模型补位，Deepgram 与 Daily 已在 Nemotron 3 与 Gemma 上做大量后训练。
- 端到端 Speech-to-Speech 的现实边界（27:12–28:32）：Moshi 等端到端语音到语音模型演示惊艳，生产采用极少。现阶段端到端模型在指令遵循、工具调用精度、延迟、成本、可观测性与灵活性六项指标上均落后于多模型工程管线。Kwindla 反对继续沿用“cascade（级联）”标签，强调结构是“快速语音主循环 + 多个永不阻塞主循环的异步并行推理循环”。
- AI Engineer 礼宾基准（31:42–33:03）：基于世界博览会礼宾应用的开源基准 `aiewf-evals` 要求 30 轮以上对话、大知识库检索与精确工具调用，设定首答令牌第 95 百分位（P95）1,500 ms 门槛。多款高精度前沿模型在此延迟线下落榜，GPT-5.6 Tera 在延迟与精度之间表现较均衡；自建开源模型托管虽具成本与延迟杠杆，小团队往往难担运维负担。
- 复合系统与 System 1 原语（33:28–36:52）：大实验室内部偏好 Bitter Lesson（端到端大模型包揽一切），长期抵触 thinker-talker 分层方案。Kwindla 认为 thinker-talker 只是走向模块化多模型组合的中间一步，TypeSafe 发布决策模型 Jev 后，业界才直观理解 System 1 模型与慢思考 LLM 在同一复合架构中的分工。

## 3. 上下文标准、异步阻塞教训与软件五项原语

- RCS 与生态分层（37:12–40:35）：Pipecat 体系已汇集约 200 个模型与工具插件，以及 400 多名贡献者；协议层原有客户端—服务端消息标准 RTVI 与 RTVS，此次进一步公开制定 Real-Time Context Standard（RCS），用于在不同形状模型（Jev、思考型 LLM、本地端侧小分类器、遗留企业系统）之间共享流式或离散上下文。
- 语音早于编程踩过的坑（46:00–47:19）：Kwindla 现场试用刚公开发布的 Claude Code 时，遇到界面提示“compacting”导致无法继续打字。语音 Agent 在一年半前已采用异步非阻塞上下文压缩，同时早于编程 Agent 约两年并行调度多个推理循环（subagents）。
- 未来软件五项原语（47:19–50:30）：
  - 语音无处不在：以语音作为默认主输入，重构现有软件交互。
  - 子 Agent 与推理即函数调用：足够小的模型将替代正则表达式等确定性解析器。
  - 超长上下文（无限记忆）：受算力成本约束，需配套开发者记忆管理原语。
  - 持续学习：工具在使用过程中动态适配个体与业务变化。
  - 生成式 UI：界面按需实时生成，尚缺类似 Next.js 的底层显示协议与框架标准。
- 评测与仿真陷阱（28:32–31:13，50:55–52:24）：Kwindla 对通用公开基准持否定态度，认为全栈指标耦合导致“仿真评测往往测的是仿真器漏洞，与模型真实表现脱节”。企业落地仍依赖前线部署工程师（FDE）协助建立点状评测与可观测性；Pipecat 已对接约 9 至 10 家语音评测工具（含 Waymo 仿真背景团队创立的 Coval），Arize 也将语音列为三大投入方向之一。

## 4. 统一内存调度、三条语音模型路线与基金会治理

- 端侧统一内存调度实验（1:03:33–1:07:24）：Kwindla 在 DGX Spark（统一内存架构，瓶颈在内存带宽）上运行本地语音投影桌编程环境。工程优化包括：① 将 Gradium 的 Phonon 语音合成模型卸载至 CPU，为 GPU 释放内存带宽；② 拆分 LLM prefill 与 decode 调度优先级，第一句回答令牌须极速输出，后续语速受限于人类听觉，仅需慢速生成；③ 为输入输出令牌附带元数据以重构类似 vLLM 的流式调度器。
- 转写看不见的声学事件（1:07:24–1:07:53）：救护车鸣笛驶过时，纯文字转写可能完整无误，系统却须依据声学上下文推断“对方未听清且本轮识别置信度极低”，主动等待噪音结束并复述确认。这也是 RCS 要传递的非文本元数据。
- 三条语音模型路线（1:09:44–1:12:51）：
  - 端到端语音到语音（S2S）：最契合 Bitter Lesson，仍受困于输出潜在空间失稳（节目举例 GPT Live 偶发在无提示情况下由英语切至日语），以及正式版相较早鸟版（EA）砍掉唱歌与音乐理解能力。
  - 中等规模开源权重 LLM 后训练：30B 稠密或 110B MoE 模型，通过弱化思考预算强化 50 轮工具调用。Deepgram 研究团队据此发布基于 Nemotron 3 后训练的开源模型 PhoneLLM。
  - 音频输入、文本输出（Audio-in / Text-out）：ServiceNow 开源的 Apriel 模型（节目口述推测基于 Gemma 后训练），绕开高难度的音频生成端，把训练算力集中投入音频理解。
- Pipecat Foundation 与小模型机会（1:13:11–1:16:09）：为打消收购后中立性顾虑，Deepgram 正筹建独立 Pipecat Foundation，邀请竞争对手进入技术指导委员会，统筹 PR 合并、生态扩展与标准制定。Kwindla 鼓励开发者利用消费级 GPU 或云端 RTX 6000 配合 Claude/Codex 训练几十亿参数级的专用小音频模型（如“音频版 Jev”或挂载音频编码器）。

## 交叉核查与口径边界

- 本工作台核查：节目中（57:03）swyx 提及“今天是 Anthropic 的 IPO 日”，结合本库既有 SEC Form S-1/A 与公开市场记录，Anthropic IPO 发生于 2026 年 11 月 19 日（定价 \$83），可知本期访谈系 2026 年 11 月中下旬录制、12 月 29 日上线播客。
- 本工作台推断：Kwindla 所称“OpenAI 不会开源 GPT-4.1 且 gpt-oss 采用普通开源架构”属行业观察与未证实内幕交流，引用时须保留说话人主观口径边界。

---

## 原文摘录与一手信源存证

> You ask a conference concierge which talk to go to next. It finds the right session and gives you the right room number. How long did you spend listening to dead air?
> — 原文摘录，文字段落 1；证据 `digest-material-f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b-excerpt-1@1`

> Kwindla Hultman Kramer, co-founder of Daily and Head of Open Source at Deepgram, built a voice benchmark around the AI Engineer World’s Fair concierge. His target is a first answer token within 1.5 seconds at the 95th percentile.
> — 原文摘录，文字段落 2；证据 `digest-material-f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b-excerpt-2@1`

> 31:48 Which model would you pick if you sorted the leaderboard by time to first answer?
> — 原文摘录，文字段落 3；证据 `digest-material-f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b-excerpt-3@1`

一手材料：

- The Future of Computing Is a Conversation — Kwindla Hultman Kramer, Deepgram · Latent Space · YouTube频道 · [原站](https://latent.space/p/dailygram/) · [主体档案：Deepgram](../entities/companies/Deepgram.md) / [主体档案：Latent Space (@LatentSpacePod)](../entities/labs/Latent%20Space%20%28%40LatentSpacePod%29.md) · [本地原件](../../../raw/f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b)
  材料版本 `digest-material-f12cb3add930e7e354a9c8a8247e0d96bef338c6bb490ee2a57ffcb559ffcf4b@1`；获取方式 `tg_approved_podcast_transcript`。
  > You ask a conference concierge which talk to go to next. It finds the right session and gives you the right room number. How long did you spend listening to dead air? — 原文提取
  > Kwindla Hultman Kramer, co-founder of Daily and Head of Open Source at Deepgram, built a voice benchmark around the AI Engineer World’s Fair concierge. His target is a first answer token within 1.5 seconds at the 95th percentile. — 原文提取

归属与范围：基于 Latent Space 官方页面完整 76 分钟逐字稿（92,864 字符）完成 V5 详实保留导读，记录 Daily 并入 Deepgram、Pipecat 独立基金会、GPT-4.1 生产主导、RCS 上下文标准、统一内存调度与三条语音模型路线。

来源缺口：

- `not_disclosed`：Deepgram 收购 Daily 的交易对价、股权结构与交割细节未在节目中披露。
- `not_disclosed`：Pipecat Foundation 技术指导委员会具体席位与治理章程尚在筹建中。
- `unverified_claim`：实体关系入库跳过 (Kwindla Hultman Kramer --affiliated\_with--\> Deepgram)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-f12cb3add930e7e3) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
