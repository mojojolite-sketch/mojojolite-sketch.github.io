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


<!-- primary-visual-gallery:begin -->
![原站图表 · Multi-Agents: What's Actually Working](assets/auto_web_bde0c646_fig1.webp)
![原站图表 · Introducing SWE-1.5: Our Fast Agent Model](assets/auto_web_bde0c646_fig2.webp)
![原站图表 · Introducing SWE 1.6: Improving Model UX](assets/auto_web_bde0c646_fig3.webp)
<!-- primary-visual-gallery:end -->

## 观点
- 观点：单线程写入+多线程贡献智能是当前生产级多智能体落地的有效范式，去中心化并行写入集群仍易陷入隐式决策冲突与通信失灵。
- 定义：以上下文工程控制写入权限，通过洁净上下文审查闭环、能力路由式智能顾问（Smart Friend）及分层委派协同推进复杂软件工程。
- 背景与归属：Cognition 联合创始人 Walden Yan 于 2026-04-22 发布的工程复盘，利益披露：作者为 Devin 与 Windsurf 开发方，文中产品实测与模型选型包含自家商业产品路线视角。

## 范式演进：从并行写入禁忌到单线程写入协同
十个月前 Cognition 曾提出「Don't Build Multi-Agents」，指出并行智能体会在代码风格、边界处理与设计模式上各自做出隐式决策，导致系统碎片化；早期多数生产系统因此局限于网页检索或 Devin 调用 DeepWiki 等只读子智能体。

近半年随着模型原生智能体能力提升，Cognition 大型企业客户群的 Devin 用量在 6 个月内增长约 8 倍，形成双向驱动力：
- 需求侧推力：智能体数量激增使规划、管理与代码审查成为新瓶颈，催生脚本化管理 Devin 与编码-审查迭代工作流。
- 成本侧拉力：随 Mythos 级超大前沿模型临近，全链路调用前沿模型在成本与延迟上难以承受，倒逼分层协同架构。

外部虽出现 20 万行代码（200k LOC）浏览器、10 万行代码（100k LOC）C 编译器及上万次迭代优化训练脚本等演示，但这类任务具备单一可验证成功标准；真实商业软件工程需缩放人类工程品味与架构判断。

## 三类生产级多智能体架构与辅助实证

### 1. 洁净上下文代码审查闭环（Code-Review-Loop）
Devin 与 Devin Review 原生对抗迭代：在 Devin 编写的 PR 上，Devin Review 平均每条 PR 检出 2 个缺陷，其中约 58% 属严重级别（逻辑错误、边界遗漏与安全漏洞）。
- 隔离上下文机制：审查智能体不继承编码智能体的历史轨迹，仅基于 diff 从零逆向推导并按需回溯代码库。
- 注意力衰减规避：长程编码累积的指令与试错日志会触发 Context Rot（注意力分散导致推理质量下滑），缩短审查端上下文可直接恢复推理敏锐度；沟通桥接提示词则负责让编码智能体结合用户原始需求过滤误报，防止死循环与越界修改。

### 2. 智能顾问模式（Smart Friend）与大小模型协同边界
为兼顾响应速度与推理深度，Cognition 在 Windsurf 中测试由高速主模型按需向前沿大模型求助的机制，并在底层模型与路由策略上得出明确边界：

| 架构/模型组合 | 推理速度与配额（一手归档数据） | 协同机制与实测表现 | 失效边界与演进方向 |
| --- | --- | --- | --- |
| SWE-1.5 + Sonnet 4.5 | Cerebras 推理达 950 tok/s（较 Haiku 4.5 快 6 倍、较 Sonnet 4.5 快 13 倍），单步工具开销削减最高 2s | 搭配 Sonnet 4.5 规划可小幅补齐能力差，保持低成本与高吞吐 | 弱主模型难以判断自身能力边界与提问时机，整体质量上限仍受制于 SWE-1.5 |
| SWE-1.6 + 前沿顾问 | Fireworks 免费版 200 tok/s（限时 3 个月），Cerebras 付费版 950 tok/s；SWE-Bench Pro 较 SWE-1.5 提升超 10%，达 Opus-4.5 水平 | 并行工具调用增多、终端循环减少，作为主模型使该模式开始产生正向收益 | 弱主模型向强顾问求助仍属训练层面未完全解决的校准问题 |
| Claude + GPT 跨前沿协同 | 生产环境长期并行运行 | 从「弱者向强者升级求助」转为「按子任务专长路由」（调试、视觉推理、测试编写各取所长） | 依赖双向上下文协议，需防止顾问在缺文件信息时凭空编造假设 |

本工作台核查：同步归档的 Anthropic「Advisor Strategy」测评显示，以 Sonnet 或 Haiku 为执行器、Opus 4.6 为顾问（单次请求上限 max_uses 设为 3，顾问仅输出 400–700 tokens 规划文本且不直接调用工具），在 SWE-bench Multilingual 上较单用 Sonnet 提升 2.7 个百分点，同时单任务平均成本下降 11.9%，印证了双向通信协议对大小模型协同的决定性作用。

### 3. 分层委派（Higher-Level Delegation）与结构化收敛
针对跨 10 条 PR、十余个微服务、周期达一周的大型功能或迁移，Devin 已上线「管理者 Devin + 子 Devin」架构，通过内部 MCP 协调进度。
- 工程改造重点：抑制管理者在缺乏局部代码库细节时的过度微观指令、消除智能体对「父子默认共享状态」的错误假设，以及显式打通子智能体向管理者回传跨分支发现的通道。
- 收敛形态判断：任意智能体自由协商的无结构集群（unstructured swarms）实用性有限，生产环境收敛于「Map-Reduce + 分层管理」——管理者拆解任务、子智能体并行执行、管理者汇总归并并维持单线程决策一致性。

## 交叉核查与口径边界
| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| 长上下文退化（Context Rot）归因 | 归因于长上下文下注意力头资源受限导致细节遗漏 | Chroma 18 模型实证补充：输入增至 ~113k tokens（对比 ~300 tokens 聚焦输入）时，即使任务复杂度恒定，非字面匹配、干扰项及有序文本结构仍会引发非均匀性能衰减，其中 Claude 家族在歧义下倾向拒答 |
| 大规模并行编码规模对比 | 提及外部 200k LOC 浏览器与 100k LOC C 编译器演示 | Anthropic 16 个 Opus 实例耗时近 2,000 次会话、API 成本约 \$20,000 产出 100k LOC Rust 版 C 编译器；Cursor 百级并发运行约一周产出超 100 万行代码（1,000 文件），二者均依赖编译器/测试集等强确定性验证器 |
| 多智能体 Token 消耗乘数 | 强调大型模型高频调用引发成本激增 | Anthropic Research 实证量化：单智能体 Token 消耗约为普通对话的 4 倍，多智能体系统高达 15 倍（Token 用量解释了 BrowseComp 80% 方差），高价值并行检索方能覆盖算力溢价 |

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
