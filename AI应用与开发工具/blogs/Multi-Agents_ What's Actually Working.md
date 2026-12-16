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

- 观点：Cognition 联合创始人 Walden Yan 的工程复盘证实，当前生产级多智能体落地的有效范式已收敛为“单线程写入 + 多线程贡献智能”（洁净上下文代码审查、能力路由式智能顾问与分层委派），而缺乏确定性验证器的去中心化并行写入集群仍易陷入隐式决策冲突、Context Rot 与 15 倍 Token 消耗陷阱。
- 定义：本文拆解 Cognition 围绕 Devin 与 Windsurf 验证的三类生产级多智能体协同模式——Code-Review-Loop、Smart Friend 大小模型顾问及 Higher-Level Delegation 分层委派。
- 背景与归属：出自 Walden Yan 2026-04-22 官方工程博客，结合 Anthropic Advisor Strategy、Anthropic Research、Cursor 与 Chroma 18 模型长上下文实证交叉核对；作者代表 Devin/Windsurf 商业产品立场。

<!-- primary-visual-gallery:begin -->
![原站图表 · Multi-Agents: What's Actually Working](assets/auto_web_bde0c646_fig1.webp)
![原站图表 · Introducing SWE-1.5: Our Fast Agent Model](assets/auto_web_bde0c646_fig2.webp)
![原站图表 · Introducing SWE 1.6: Improving Model UX](assets/auto_web_bde0c646_fig3.webp)
<!-- primary-visual-gallery:end -->

## 从并行写入禁忌到单线程写入协同

- 推翻无约束并行集群：十个月前 Cognition 曾提出“Don't Build Multi-Agents”，指出并行写入智能体在代码风格、边界处理与设计模式上各自做隐式决策，必然导致系统碎片化；早期生产落地因此局限于检索或 Devin 调用 DeepWiki 等只读子智能体。
- 需求与成本双轮驱动：近半年随着原生智能体能力跃升，Cognition 大型企业客户 Devin 用量 6 个月暴涨约 8 倍，使规划、管理与代码审查成为新瓶颈；同时 Mythos 级前沿大模型临近，全链路调用前沿模型在成本与延迟上不可承受，倒逼分层协同。
- 演示与商业工程的分界：外部虽有 200k LOC 浏览器与 100k LOC Rust 版 C 编译器等大规模并行演示，但均依赖编译器/测试集等单一强确定性验证器；真实商业软件工程需缩放人类工程品味与架构判断。

## 三类生产级多智能体架构与量化实证

- 洁净上下文代码审查闭环（Code-Review-Loop）：Devin 与 Devin Review 对抗迭代，在 Devin 所写 PR 上平均每条 PR 检出 2 个缺陷，其中约 58% 属严重级别（逻辑错误、边界遗漏与安全漏洞）。审查端不继承编码端历史轨迹，仅据 diff 逆向推导以规避长程试错日志引发的 Context Rot，再由沟通桥接提示词结合原始需求过滤误报，防止死循环与越界修改。
- 智能顾问（Smart Friend）与大小模型边界：在 Windsurf 实测中，SWE-1.5（Cerebras 950 tok/s，较 Haiku 4.5 快 6 倍、较 Sonnet 4.5 快 13 倍，单步工具开销减最高 2s）配 Sonnet 4.5 顾问因弱主模型不善判断提问时机而受限。
- 升级至 SWE-1.6（Fireworks 免费版 200 tok/s、Cerebras 付费版 950 tok/s，SWE-Bench Pro 较 1.5 提升超 10% 达 Opus-4.5 水平）后始现正向收益；Claude 与 GPT 跨前沿协同则转向按调试、视觉与测试专长路由。
- 同步核查 Anthropic 的 Advisor Strategy 证实：Sonnet/Haiku 执行配 Opus 4.6 顾问（限 3 次调用、仅出 400–700 tokens 规划且不调工具），在 SWE-bench Multilingual 提分 +2.7pp 且单任务成本降 11.9%。
- 分层委派（Higher-Level Delegation）：针对跨 10 条 PR、十余微服务、周期达一周的大型迁移，Devin 上线“管理者 Devin + 子 Devin”经内部 MCP 协同，重点抑制管理者微观指令、破除“父子默认共享状态”误解并打通跨分支回传；生产形态收敛于“Map-Reduce + 分层管理”，取代无结构自由集群（unstructured swarms）。
- 需求与成本双侧拉力：过去半年 Cognition 大型企业客户群的 Devin 用量增长约 8 倍，需求侧使规划、管理与代码审查成为新瓶颈，催生脚本化管理 Devin 与编码—审查迭代流；成本侧随 Mythos 级超大前沿模型临近，全链路调用前沿模型在延迟与费用上不可持续，倒逼分层协同。
- 洁净上下文与 Context Rot 缓解：Devin Review 在 Devin 提交的 PR 上平均每条检出 2 个缺陷（其中约 58% 属逻辑错误、边界遗漏或安全漏洞等严重级别）；审查端不继承编码历史轨迹而仅基于 diff 从零逆向推导，直接规避长程编码累积日志引发的 Context Rot，并靠桥接提示词过滤误报防止死循环。
- 演示项目与商业工程边界：外部 20 万行代码浏览器、10 万行代码 C 编译器及上万次迭代优化脚本均具备单一可验证成功标准，而真实商业软件工程需持续缩放人类工程品味与架构判断；此外 SWE-1.5 在 Cerebras 虽达 950 tok/s（较 Haiku 4.5 快 6 倍、较 Sonnet 4.5 快 13 倍），却因弱主模型难以判断提问时机而受限。

## 交叉核查与口径边界

- 本工作台核查 Chroma 18 模型实证：输入增至 ~113k tokens（对比 ~300 tokens）时，即使任务复杂度不变，非字面匹配与干扰项仍会触发非均匀性能衰减（Claude 家族在歧义下倾向拒答），印证 Context Rot 非单一注意力头假设所能穷尽。
- 核查并行编码与 Token 乘数：Anthropic 16 实例耗近 2,000 会话、约 \$20,000 API 费产出 100k LOC 编译器；Cursor 百级并发一周产超 100 万行代码（1,000 文件）；Anthropic Research 量化单智能体耗 Token 约普通对话 4 倍，多智能体高达 15 倍（解释 BrowseComp 80% 方差）。
- 本工作台推断：除非具备高价值并行检索或强确定性验证器，否则多智能体架构必须坚持单写者收敛以守住成本与质量底线。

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
