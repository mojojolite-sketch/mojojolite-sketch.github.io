---
title: "Multi-Agents: What's Actually Working（多智能体实践复盘：哪些模式真正有效）"
type: blog_digest
sector: "AI应用与开发工具"
source: "Cognition · Anthropic · Cursor (Anysphere) · Chroma"
published_at: "2026-04-22"
raw_sha256: "bde0c64655f5407495829fc48be764e3ada630afce7124b54c1000a7cad10088"
material_version: "digest-material-bde0c64655f5407495829fc48be764e3ada630afce7124b54c1000a7cad10088@1"
origin_url: "https://cognition.com/blog/multi-agents-working"
trigger_source: "Cognition"
trigger_url: "https://cognition.com/blog/multi-agents-working"
trigger_title: "Multi-Agents: What's Actually Working"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.9544
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "Devin Review / Chroma", "entity": "Cognition", "mechanism": "Devin Review 与编码代理彻底隔离上下文，仅从纯净 Diff 倒推实现以对抗 Chroma 18 模型实测的 Context Rot", "metric_or_tradeoff": "平均每 PR 检出 2 个缺陷，其中约 58% 属严重问题", "source_url": "https://cognition.com/blog/multi-agents-working"}, {"layer_id": "model_inference_routing", "pattern_id": "lead_sidekick_fusion", "system": "Cognition Smart Friend", "entity": "Cognition", "mechanism": "由 SWE-1.6 或双前沿 Claude 与 GPT 按子任务专长互调，避免 SWE-1.5 能力差过大锁死天花板", "metric_or_tradeoff": "SWE-1.5 950 tok/s 受限，SWE-1.6 追平 Opus-4.5 水平", "source_url": "https://cognition.com/blog/multi-agents-working"}, {"layer_id": "model_inference_routing", "pattern_id": "api_native_advisor", "system": "Anthropic Advisor Tool", "entity": "Anthropic", "mechanism": "在单次 API 请求内内置 advisor_20260301 工具，由 Sonnet/Haiku 主动调用 Opus 返回 400–700 Token 建议", "metric_or_tradeoff": "SWE-bench Multilingual +2.7 pct 且降本 11.9%；Haiku BrowseComp 由 19.7% 升至 41.2%", "source_url": "https://claude.com/resources/articles/the-advisor-strategy"}, {"layer_id": "multi_agent_topology", "pattern_id": "hierarchical_map_reduce", "system": "Manager Devin", "entity": "Cognition", "mechanism": "Manager Devin 经内部 MCP 拆分跨 10 PR 或十余服务任务并派生 Child Devins 执行后汇总", "metric_or_tradeoff": "需针对性训练克服 Manager 过度微观指挥与误判状态共享", "source_url": "https://cognition.com/blog/multi-agents-working"}, {"layer_id": "multi_agent_topology", "pattern_id": "lockfree_parallel_write", "system": "Cursor Planners-Workers", "entity": "Cursor (Anysphere)", "mechanism": "放弃互斥锁与乐观并发（20 代理吞吐跌至 2–3 个），改由 Planners 派单、Workers 无锁并发写入", "metric_or_tradeoff": "约 1 周从零写出超 100 万行代码浏览器，仍需后期大量人工 Review", "source_url": "https://cursor.com/blog/scaling-agents"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Devin Review Loop", "entity": "Cognition", "mechanism": "在人类打开 PR 前由独立上下文的 Devin Review 与 Devin 多轮往复修复，Devin 负责过滤超范围误报", "metric_or_tradeoff": "平均每 PR 捕获 2 个缺陷，样本 PR 分母未公开", "source_url": "https://cognition.com/blog/multi-agents-working"}]
---

<a id="digest-bde0c64655f54074"></a>
# Multi-Agents: What's Actually Working（多智能体实践复盘：哪些模式真正有效）

2026-04-22 · Cognition · Anthropic · Cursor (Anysphere) · Chroma · 有来源缺口

[本地原件归档](../../../raw/bde0c64655f5407495829fc48be764e3ada630afce7124b54c1000a7cad10088) · 固定材料版本 `digest-material-bde0c64655f5407495829fc48be764e3ada630afce7124b54c1000a7cad10088@1` · [一手原站](https://cognition.com/blog/multi-agents-working)

## 观点
- 观点：==生产级多智能体有效范式已收敛于单线程写入配多线程贡献智能，无确定性验证器的并行写入集群仍易陷入决策冲突与 15 倍 Token 消耗==。
- 定义：本篇拆解 Cognition 围绕 Devin 与 Windsurf 验证的三类多智能体架构——洁净上下文审查、智能顾问路由与分层委派。
- 背景与归属：出自 Cognition 联创 Walden Yan 2026-04-22 工程博客，结合 Anthropic 与 Chroma 18 模型实证交叉核查；作者具产品立场。

<!-- primary-visual-gallery:begin -->
![原站图表 · Multi-Agents: What's Actually Working](assets/auto_web_bde0c646_fig1.webp)
![原站图表 · Introducing SWE-1.5: Our Fast Agent Model](assets/auto_web_bde0c646_fig2.webp)
![原站图表 · Introducing SWE 1.6: Improving Model UX](assets/auto_web_bde0c646_fig3.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
- 并行写入碎片化痛点：十个月前 Cognition 提出“Don't Build Multi-Agents”，指出并行写入智能体会在代码风格、边界处理与设计模式上作出冲突的隐式决策；早期落地因此局限于检索或 Devin 调用 DeepWiki 等只读 Subagent（子智能体）。
- 双重压力重塑基线：近半年大型企业客户 Devin 用量暴涨约 8 倍，使规划、管理与审查成为新瓶颈；同时 Mythos 级超大前沿模型临近，全链路调用在延迟与费用上不可持续。
- 演示项目与商业工程分界：外部虽有 200k LOC（Lines of Code，代码行数，亦常简写为 LoC）浏览器、100k LoC Rust 版 C 编译器及万次迭代 LLM 训练脚本演示，但均依赖编译通过或单测等单一强确定性验证器；真实软件工程须缩放人类架构判断与品味。
- 长上下文退化实证基线：Chroma 对 18 款主流模型（覆盖 Claude、GPT、Gemini 与 Qwen 四大 Family 家族）的评测揭示 Context Rot（上下文腐化）机制——在传统 RAG（Retrieval-Augmented Generation，检索增强生成，通过外部检索引入片段以缓解窗口压力）之外，直接塞入长文本仍会触发显著性能衰减。
- 关键长上下文测试术语：Chroma 采用 Needle（藏于长文本中的目标关键信息）与 Haystack（充当背景的长篇干扰文本堆）构成的 NIAH 范式，评估低字面重合下的 Needle-Question（目标信息与提问间的语义跨度）Similarity（相似度）及 Distractors（诱导模型误判的相似干扰项）对 Output（输出）与最终 Answer（作答）准确率的侵蚀。

## 三类生产级单线程写入架构与量化实证
- 洁净上下文代码审查闭环（Code-Review-Loop）：Devin 与 Devin Review 对抗迭代，在 Devin 提交的 PR 上平均每条检出 2 个缺陷，其中约 58% 属逻辑错误、边界遗漏或安全漏洞等严重级别。
- 洁净上下文因果链：编码端数小时累积的命令与试错日志推高 Context 长度引发注意力稀释 → 审查端不继承历史轨迹而仅据 diff 从零逆向推导，再经沟通桥接提示词过滤误报 → ==每条 PR 均值拦截 2 个缺陷（58% 严重），同时阻断死循环与越界修改==（失效边界：若桥接提示词未锚定原始用户需求，审查端可能误删合规业务折中）。
- 智能顾问（Smart Friend）与大小模型边界：Windsurf 在 2025-10 推出基于 GB200 NVL72 集群与 Cascade 底座端到端 RL 训练的 SWE-1 系列升级版 SWE-1.5（Cerebras 推理达 950 tok/s，较 Haiku 4.5 快 6 倍、较 Sonnet 4.5 快 13 倍，重写 lint 与命令管线后单步减耗最高 2s），并配 Sonnet 4.5 作顾问。
- 弱主模型瓶颈与升级拐点：实测显示 SWE-1.5 作为主模型难以判断提问时机与上下文截取范围，收益受限；升级至 SWE-1.6（Fireworks 免费版 200 tok/s、Cerebras 付费版 950 tok/s，SWE-Bench Pro 较 1.5 提分超 10% 达 Opus-4.5 水准）后始现正向收益。
- 跨前沿能力路由与 Anthropic 互证：生产中 Claude 与 GPT 协同已转为按调试、视觉与测试专长路由；同期 Anthropic Advisor Strategy 证实，Sonnet/Haiku 配 Opus 4.6 顾问（限 3 次、仅出 400–700 tokens 规划且不调工具），在 SWE-bench Multilingual 提分 +2.7pp 且单任务成本降 11.9%。
- 分层委派（Higher-Level Delegation）：面对跨 10 条 PR、十余微服务、耗时一周的迁移任务，Devin 上线“管理者 Devin + 子 Devin”经内部 MCP 协同，重点抑制管理者微观指令、破除“父子默认共享状态”假设并打通跨分支回传；生产形态收敛于 Map-Reduce + 分层管理，取代无结构自由集群（unstructured swarms）。

## 极端并行压力测试与长上下文退化对照
- 并行写入编译器的算力代价：Anthropic 研究员 Nicholas Carlini 用 16 个 Claude Opus 4.6 实例在隔离 Docker 容器中借 git 任务锁并行开发，历经近 2,000 次会话、消耗 20 亿输入与 1.4 亿输出 tokens（API 费近 \$20,000）。
- 编译器产出与 SSA 结构：该团队无网洁净产出 100k LOC Rust 版 C 编译器（内置 SSA，即 Static Single Assignment 静态单赋值中间表示，用于支撑多趟编译优化），可编译 x86/ARM/RISC-V 的 Linux 6.9 及 Doom，通过 99% 测试集。
- 编译器并行瓶颈因果链：编译 Linux 内核属单一大任务，16 实例反复撞上同一缺陷并互相覆盖修改 → 引入 GCC 作为在线预言机随机切分文件定位缺陷并辅以 delta debugging → ==突破单点阻塞，但仍缺 16 位 x86 实模式、汇编与链接器，效率逊于无优化 GCC==（失效边界：无外部现成预言机与严格测试集时，并行写入难以自发收敛）。
- Chroma 长上下文失效模式：在重复词复现测试（含 San Francisco / Francisco 与 sf 词对）及 113k vs 300 tokens 对照中，GPT-4（含 GPT-4 Turbo 等第四代 OpenAI 旗舰系列）与 GPT-4.1 出现 2.55% 拒答与重复词漂移。
- 跨家族退化特征：同组评测中 Claude Opus 4 拒答率达 2.89%，Gemini 2.5 Pro 在 500–750 词后出现随机乱码，印证单纯拉长上下文窗口无法替代结构化上下文工程。

## 交叉核查与口径边界
- Token 乘数与并发边界：本工作台核查 Anthropic Research 报告，单智能体 Token 消耗约普通对话 4 倍，多智能体 Subagents（多子智能体）高达 15 倍（解释 BrowseComp 80% 方差）；Cursor 百级并发一周产超 100 万行代码（1,000 文件），同样受限于强可验证与事后人工兜底。
- 架构选型判断：本工作台推断，除非具备高价值并行只读检索或强确定性验证器（如编译器/单测），团队 CTO 与 SWE 负责人落地多智能体时应坚持单写者收敛，避免盲目追捧去中心化并行集群。

---

## 原文摘录与一手信源存证

> Even when we look at Devin usage in our largest enterprises segment, the segment that has traditionally been cautious toward adopting new technologies, we see an explosion over the last 6 months (~8x).
> — 原文摘录，文字段落 1；证据 `digest-material-bde0c64655f5407495829fc48be764e3ada630afce7124b54c1000a7cad10088-excerpt-1@4`

> The practical shape is map-reduce-and-manage: a manager splits work, children execute, the manager synthesizes and reports back.
> — 原文摘录，文字段落 2；证据 `digest-material-bde0c64655f5407495829fc48be764e3ada630afce7124b54c1000a7cad10088-excerpt-2@4`

一手材料：

- Multi-Agents: What's Actually Working · Cognition · [原站](https://cognition.com/blog/multi-agents-working) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/bde0c64655f5407495829fc48be764e3ada630afce7124b54c1000a7cad10088)
  材料版本 `digest-material-bde0c64655f5407495829fc48be764e3ada630afce7124b54c1000a7cad10088@2`；获取方式 `http_full_text`。
  > Even when we look at Devin usage in our largest enterprises segment, the segment that has traditionally been cautious toward adopting new technologies, we see an explosion over the last 6 months (~8x). — 原文提取
  > The practical shape is map-reduce-and-manage: a manager splits work, children execute, the manager synthesizes and reports back. — 原文提取
- Introducing SWE-1.5: Our Fast Agent Model · Cognition · [原站](https://cognition.com/blog/swe-1-5) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/21ee82e005297a5a97fa3d541c7eb598e94f5619e28d8b57ebff415093205d66)
  材料版本 `digest-material-21ee82e005297a5a97fa3d541c7eb598e94f5619e28d8b57ebff415093205d66@1`；获取方式 `http_full_text`。
  > Today we’re releasing SWE-1.5, the latest in our family of models optimized for software engineering. It is a frontier-size model with hundreds of billions of parameters that achieves near-SOTA coding performance. — 原文提取
  > Developers shouldn’t have to choose between an AI that thinks fast and one that thinks well. Yet, this has been a seemingly inescapable tradeoff in AI coding so far. — 原文提取
- Introducing SWE 1.6: Improving Model UX · Cognition · [原站](https://cognition.com/blog/swe-1-6) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/d0e6181e634566dd006890f40c42d05b2f421af3b8a2b463a34b1ec321249241)
  材料版本 `digest-material-d0e6181e634566dd006890f40c42d05b2f421af3b8a2b463a34b1ec321249241@1`；获取方式 `http_full_text`。
  > We’re releasing SWE-1.6, our latest model built for software engineering agents, and we’re making it generally available in Windsurf. SWE-1.6 is optimized for both intelligence and model UX. — 原文提取
  > Last month, we released SWE-1.6 Preview, which improved on SWE-Bench Pro by more than 10% compared to our previous model SWE-1.5 while being post-trained on the same pre-trained model. — 原文提取
- The advisor strategy: Give Sonnet an intelligence boost with Opus · Anthropic · [原站](https://claude.com/resources/articles/the-advisor-strategy) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/7e87583aebf7714fc66d9c78bfaa9558a4f702db4ffbd3b6a738a7259ee7a33c)
  材料版本 `digest-material-7e87583aebf7714fc66d9c78bfaa9558a4f702db4ffbd3b6a738a7259ee7a33c@1`；获取方式 `http_full_text`。
  > Developers who want to better balance intelligence and cost have converged on what we call the advisor strategy: pair Opus as an advisor with Sonnet or Haiku as an executor. — 原文提取
  > Today we're introducing the advisor tool on the Claude Platform to make the advisor strategy a one-line change in your API call. — 原文提取
- How we built our multi-agent research system · Anthropic · [原站](https://www.anthropic.com/research/multi-agent-research-system) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/be756d9654beaabb97b69c15843554b98f8027fd30463966a045bcc4bddbf8c6)
  材料版本 `digest-material-be756d9654beaabb97b69c15843554b98f8027fd30463966a045bcc4bddbf8c6@1`；获取方式 `http_full_text`。
  > Claude now has Research capabilities that allow it to search across the web, Google Workspace, and any integrations to accomplish complex tasks. — 原文提取
  > The journey of this multi-agent system from prototype to production taught us critical lessons about system architecture, tool design, and prompt engineering. — 原文提取
- Building a C compiler with parallel Claudes · Anthropic · [原站](https://www.anthropic.com/research/building-c-compiler) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/59af8159bdadc015258d09707aada20926198bb94bc3bd1d2102b780232ee1d0)
  材料版本 `digest-material-59af8159bdadc015258d09707aada20926198bb94bc3bd1d2102b780232ee1d0@1`；获取方式 `http_full_text`。
  > Written by Nicholas Carlini, a researcher on our Safeguards team. — 原文提取
  > I've been experimenting with a new approach to supervising language models that we’re calling "agent teams." — 原文提取
- Scaling long-running autonomous coding · Cursor (Anysphere) · [原站](https://cursor.com/blog/scaling-agents) · [主体档案：Cursor (Anysphere)](../entities/companies/Cursor%20%28Anysphere%29.md) · [本地原件](../../../raw/f55e28edf5d1a58707afe88260357d6066c6faae6b6a80e540e5c1f1987621b3)
  材料版本 `digest-material-f55e28edf5d1a58707afe88260357d6066c6faae6b6a80e540e5c1f1987621b3@1`；获取方式 `http_full_text`。
  > We've been experimenting with running coding agents autonomously for weeks. — 原文提取
  > Our goal is to understand how far we can push the frontier of agentic coding for projects that typically take human teams months to complete. — 原文提取
- Context Rot: How Increasing Input Tokens Impacts LLM Performance · Chroma · [原站](https://www.trychroma.com/research/context-rot) · [主体档案：Chroma](../entities/companies/Chroma.md) · [本地原件](../../../raw/3850154fc226d9a7aa0067b842af75776d72e2652f0f041850ab14b327072d7a)
  材料版本 `digest-material-3850154fc226d9a7aa0067b842af75776d72e2652f0f041850ab14b327072d7a@1`；获取方式 `http_full_text`。
  > Recent developments in LLMs show a trend toward longer context windows, with the input token count of the latest models reaching the millions. — 原文提取
  > However, NIAH is fundamentally a simple retrieval task, in which a known sentence (the “needle”) is placed in a long document of unrelated text (the “haystack”), and the model is prompted to retrieve it. — 原文提取

归属与范围：已采集 Cognition 官方工程博客原件（2026-04-22，Walden Yan），并穿透核验文中引用的 7 篇关键一级技术文献（Cognition SWE-1.5 / SWE-1.6、Anthropic The Advisor Strategy / Multi-Agent Research System / Building a C Compiler、Cursor Scaling Agents、Chroma Context Rot，连同原文共 8/14 条技术引用完成正文取证）；Devin Review 抽样 PR 分母与 Smart Friend 内部对照得分未公开，已登记 not\_disclosed 缺口。

来源缺口：

- `not_disclosed`：Cognition 未披露 Devin Review「平均每个 PR 检出 2 个缺陷且约 58% 为严重缺陷」背后的 PR 抽样总量（分母）、仓库覆盖分布及多轮生成器-验证器对抗循环增加的单任务耗时与推理成本；亦未披露 SWE-1.5 / SWE-1.6 与 Sonnet 4.5 / Opus-4.5 搭配 Smart Friend 时的具体基准得分差值。 [线索](https://cognition.com/blog/multi-agents-working)
- `unavailable`：文中引用的 Anthropic 245 页《Claude Mythos Preview System Card》（2026-04-07）因 PDF 体积较大未做全篇逐页解析，文中涉及 Mythos 级模型成本上升趋势的论述按两家公司官方公告摘要核对。 [线索](https://www-cdn.anthropic.com/08ab9158070959f88f296514c21b7facce6f52bc.pdf)

[返回赛道总览](../赛道总览.md#digest-bde0c64655f54074) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
