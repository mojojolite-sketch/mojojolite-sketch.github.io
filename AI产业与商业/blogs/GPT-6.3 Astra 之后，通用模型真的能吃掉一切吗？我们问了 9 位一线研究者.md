---
title: "GPT-6.3 Astra 之后，通用模型真的能吃掉一切吗？我们问了 9 位一线研究者"
type: blog_digest
sector: "AI产业与商业"
source: "Founder Park（9 位一线研究者圆桌/访谈）"
published_at: "2026-12-21"
raw_sha256: "82c75472910fa63c83c8f3ae6ba263efbea0a62d7dcb7592142e0595d03a6628"
material_version: "digest-material-82c75472910fa63c83c8f3ae6ba263efbea0a62d7dcb7592142e0595d03a6628@1"
origin_url: "https://mp.weixin.qq.com/s/zpV6v0giC-QV4gJMG9IxZw"
trigger_source: "Founder Park"
trigger_url: "https://mp.weixin.qq.com/s/zpV6v0giC-QV4gJMG9IxZw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
topic_confidence: 0.8851
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "press"
---

<a id="digest-82c75472910fa63c"></a>
# GPT-6.3 Astra 之后，通用模型真的能吃掉一切吗？我们问了 9 位一线研究者

2026-12-21 · Founder Park（9 位一线研究者圆桌/访谈） · 有来源缺口

[本地原件归档](../../../raw/82c75472910fa63c83c8f3ae6ba263efbea0a62d7dcb7592142e0595d03a6628) · 固定材料版本 `digest-material-82c75472910fa63c83c8f3ae6ba263efbea0a62d7dcb7592142e0595d03a6628@1` · [一手原站](https://mp.weixin.qq.com/s/zpV6v0giC-QV4gJMG9IxZw)

## 观点

- 观点：GPT-6.3 Astra 打破通用模型只擅长慢活的预期 → ==通用能力越强，模型之外的私有数据、真实场景经验与问题品味越值钱==，专用模型退守效率、连续信号建模与持续学习。
- 定义：Founder Park 联合九坤创投策划的 9 位一线研究者圆桌访谈，覆盖基模、Agent、RSI、Physical AI、AI4S 与安全方向。
- 背景与归属：核自 Founder Park 公众号原创整理稿（2026-12-21），含 7 位具名与 2 位匿名研究者，外部事实核查单列末节。

<!-- primary-visual-gallery:begin -->
![原论文 p.3 · Figure 1 Organizing literature for a limited working context. Extrapolating the sampl…](assets/auto_pdf_82c75472_fig1.webp)
![原论文 p.4 · Figure 2 From condensed knowledge to a research proposal. (a) An agent organizes pape…](assets/auto_pdf_82c75472_fig2.webp)
![原论文 p.7 · Figure 4 Evaluation overview. Generation assesses research value, Reconstruction asse…](assets/auto_pdf_82c75472_fig4.webp)
![原论文 p.13 · Figure 5 Agreement between LLM judges and human experts. Each cell is the item-level…](assets/auto_pdf_82c75472_fig5.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

圆桌聚焦四个互相关联的命题：通用模型通过代码与工具扩张到何处、基模迭代后垂直壁垒落在哪里、RSI（递归自我改进）跑通多少、AI 加速研发后研究者价值落在何处。

文中反复出现四个操作框架：
- 通用指数与冰山分工（杨凯森）：模态映射类任务占 99%，以语言模态占比衡量通用程度 → 通用模型对齐人类原生输入输出并统筹 Tool，专用模型承担效率或连续非离散信号建模。
- 学习与使用二分（张牧涵）：精确计算与实时交互走工具调用，高频判断知识内化参数 → 未来模型从按行业划分转向 Personal Agent 背后的 Personal Model。
- Harness 与真实场景积累（海外 Frontier Lab 研究员）：同一 VLA 或世界模型受工具与反馈组织影响显著 → 物理世界真正拉开差距在于持续部署学习的效率。
- 浓缩领域知识与 Bench 品味（杨凯森、刘睿）：执行研究已逐步自动化 → 下一步卡在浓缩上下文提出好问题，以及以 Benchmark 定义演化方向。

## 通用边界与外部壁垒（9 位研究者立场对齐）

- 边界扩张机制：刘睿（华为香港研究所小艺大模型应用实验室主任）指出 Astra 6.3 与 Skydive 让 CUA（Computer Use Agent）跨入低时延实时交互，拓展 RUA（Robot Use Agent）空间；张驰（西湖大学 AGI 实验室负责人，前腾讯科学家）认为聪明人可学会之事基模大概率能学会，音频波形等感知范围可能超人类。
- 工具、上下文与 Bitter Lesson：刘淼（星曜同谐联合创始人、清华 AI 学院助理教授，前 Meta GenAI 高级研究科学家）强调 Context is all you need，很多专业任务失败源于上下文缺失；施泽昆（NeurIPS 2024 Best Paper 一作，Sea AI Lab AI4Science 研究工程师）认为 Bitter Lesson 仍成立，但原子尺度 AI4S（量子化学、凝聚态物理）数据稀缺，先验降低样本复杂度仍不可缺，物理仿真与机器人控制等工具类专用模型多以 tool call 形式被保留。
- 经济账与不可言说智能：刘睿、刘淼、施泽昆均指向高频推理成本、时延、数据安全与分发入口，端侧专用模型承担实时感知，后台通用模型承担复杂决策；张驰补充围棋等难以用语言完整描述的端到端智能仍属专用模型。
- 私有经验与 Personal Model：张牧涵（无涯智远首席科学家、北大 AI 研究院助理教授，前 Meta AI Research Scientist）指出基金十年投资哲学等隐性经验难靠通用模型加 Context 和 Skill 扮演，关键技术难点在于把海量非结构化个人经验持续学习、低成本更新且不遗忘；海外 Frontier Lab 研究员以特斯拉早期部署为例，指出工厂关注十人协作自动化与运转时间缩短，异常数据与经验难以靠复制权重获得。

## RSI、验证瓶颈与研究者价值

- RSI 进度分歧：杨凯森（Einsia AI Lab 负责人，清华计算机系本科生）按「促进下一代训练」定义认为 RSI 已全面爆发，并在 InsightPro: Condensed Domain Knowledge as a First Step toward Autonomous Research 中尝试让 Agent 自主选题；刘睿预计 2027 年上半年头部 Frontier Lab 在特定任务跑通「训练—测评—调优」端到端自循环。
- 环境与验证约束：Google DeepMind 研究员指出 Blender、Maya 等规则清晰的专业软件提供了低成本试错环境，架构研究转为快速实验后探索超预期；施泽昆对比 OpenAI 与 Anthropic 在数学的突破（验证便宜）与 AIDD（AI 驱动药物发现，验证昂贵），提出有效里程碑是模型能否提出连自己都解不开的猜想。
- 安全与对齐风险：刘东瑞（上海人工智能实验室智能体安全负责人，WAIC 2026 云帆奖「明日之星」，ACL 杰出论文奖）指出大规模 RSI 的卡点是可信完备验证信号，自进化会放大 Reward Hacking 与 Misalignment → 不存在永久对齐，须以训练内化叠加外部独立安全校验系统形成多层信任链，持续审计与制动。
- 人的剩余价值：刘睿提出「大 Bench 时代」下 Bench 即品味；Google DeepMind 研究员提出若 AI 产出有效发现快于人类理解速度，人的理解力可能成为研究瓶颈。

## 交叉核查与口径边界

- 本工作台核查（GPT-6.3 Astra 评级）：OpenAI System Card（2026-12-11，deploymentsafety.openai.com/gpt-6-3-astra）确将 AI Self-Improvement 评为 High（另设网络安全 Critical、生化 High），FGF 失控风险为 Tier 1。
- 本工作台核查（InsightPro）：arXiv:2611.40962 由 Einsia AI、清华与 NAVER Lab 发布，聚合 256,227 篇论文与 856 个子领域，提炼 53,301 条 insight 与 51,858 条 problem，压缩比约 137×，目前属上下文知识库与提示工作流。
- 本工作台推断：99% 模态映射占比、Skydive 实时能力及 Gemini 提速归因均缺公开测试集，宜作一线共识信号，不宜当定量预测口径。

---

## 原文摘录与一手信源存证

> 以这样的速度，通用模型的能力边界还会不断往外推。今天花大力气训练一个专用模型，究竟还有多大意义？未来还有哪些专业能力需要训练专用模型来解决？建立在模型之上的垂直应用，又还有多长的窗口期？今天积累的技术、数据和行业经验，哪些会变成新的创业机会？
> — 原文摘录，文字段落 1；证据 `digest-material-82c75472910fa63c83c8f3ae6ba263efbea0a62d7dcb7592142e0595d03a6628-excerpt-1@1`

> 围绕这些问题，Founder Park 联合九坤创投，策划并邀请了 9 位一线研究者分享他们的思考。从下一代模型架构到 RSI，这次参与讨论的研究者的研究方向涵盖基座模型、Agent、自进化、Physical AI、AI for Science 和 AI 安全。
> — 原文摘录，文字段落 2；证据 `digest-material-82c75472910fa63c83c8f3ae6ba263efbea0a62d7dcb7592142e0595d03a6628-excerpt-2@1`

一手材料：

- GPT-6.3 Astra System Card - OpenAI Deployment Safety Hub · OpenAI · [原站](https://deploymentsafety.openai.com/gpt-6-3-astra) · [主体档案：OpenAI](../entities/companies/OpenAI.md) · [本地原件](../../../raw/481abbf14b5927695509c8f98ea3e181faaa11d2d5bd802e0b5b2f7a5854aa5f)
  材料版本 `digest-material-481abbf14b5927695509c8f98ea3e181faaa11d2d5bd802e0b5b2f7a5854aa5f@1`；获取方式 `http_full_text`。
  > Biological and Chemical capabilities and AI Self-Improvement. — 原文提取
  > GPT-6.3 Astra was also more likely to proceed without asking. — 原文提取
- InsightPro: Condensed Domain Knowledge as a First Step toward Autonomous Research · Einsia AI / Tsinghua University / NAVER Lab · [原站](https://arxiv.org/abs/2611.40962) · [主体档案：Einsia AI](../entities/companies/Einsia%20AI.md) · [本地原件](../../../raw/8f79f063ba87b64511a236f38ae89e98c52b6c7c6a10712812b45c5d6c49bcaf)
  材料版本 `digest-material-8f79f063ba87b64511a236f38ae89e98c52b6c7c6a10712812b45c5d6c49bcaf@1`；获取方式 `http_full_text`。
  > Abstract:Research ideation is a pivotal first step toward autonomous scientific discovery. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已定位原创圆桌主源（Founder Park 2026-12-21）并完成两项外部一手交叉核查：OpenAI GPT-6.3 Astra System Card（AI Self-Improvement 评级 High，Tier 1 失控风险）与 arXiv:2611.40962 InsightPro 论文。全部 9 位受访者立场均已保留在正文主线内。

来源缺口：

- `not_disclosed`：9 位受访者含 2 位匿名研究者（Google DeepMind 研究员、海外 Frontier Lab 研究员），且原文经 Founder Park 编辑整理，未公开单人完整 QA 原稿与具体访谈日期。
- `not_disclosed`：文中提及的 99% 模态映射占比、Skydive 实时桌面交互及 DeepMind 将 Gemini 提速归功于 RSI 均未附公开基准或量化测算口径。
- `unavailable`：微信公众号原文已通过本地入库归档至 work/raw/，但 ingest.py 的通用 HTTP 主源抓取器不支持微信直链复抓（ValueError）。 [线索](https://mp.weixin.qq.com/s/zpV6v0giC-QV4gJMG9IxZw)

[返回赛道总览](../赛道总览.md#digest-82c75472910fa63c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
