---
title: "Vercel 首席执行官 Guillermo Rauch 访谈与智能体基建栈：Fluid Compute、Sandbox 与 eve 1.0 性能核查"
type: blog_digest
sector: "AI应用与开发工具"
source: "Delphi 访谈 & Vercel 官方产品与工程文档"
published_at: "2026-11-04"
raw_sha256: "fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916"
material_version: "digest-material-fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916@1"
origin_url: "https://www.youtube.com/watch?v=W9YfKZaK7KI"
trigger_source: "AGI 2050"
trigger_url: ""
trigger_title: "Vercel 创始人：一人支撑万亿美元公司的时代或将到来，人类未来的核心工作是资本分配"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "沙盒、推理与状态基建"
topic_confidence: 0.5312
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "serverless_gpu_runtime", "system": "Vercel Agent Stack", "entity": "Vercel", "mechanism": "以 Fluid Compute、Vercel Sandbox 与 AI Gateway 构建自驱动云运行时承接 Agent 高频部署与预览", "metric_or_tradeoff": "软件直接消费者转向 Coding Agents", "source_url": "https://www.youtube.com/watch?v=W9YfKZaK7KI"}, {"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Vercel", "entity": "Vercel", "mechanism": "警示编码 Agent 易编写表面全绿的无效测试沉淀隐性技术债，必须依赖真实部署运行门禁验证", "metric_or_tradeoff": "单纯测试通过率已不足以保证生产可靠", "source_url": "https://www.youtube.com/watch?v=W9YfKZaK7KI"}]
---

<a id="digest-fa95bbde0e59181d"></a>
# Vercel 首席执行官 Guillermo Rauch 访谈与智能体基建栈：Fluid Compute、Sandbox 与 eve 1.0 性能核查

2026-11-04 · Delphi 访谈 & Vercel 官方产品与工程文档 · 有来源缺口

[本地原件归档](../../../raw/fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916) · 固定材料版本 `digest-material-fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916@1` · [一手原站](https://www.youtube.com/watch?v=W9YfKZaK7KI)

## 观点

- 观点：Vercel 正从前端托管平台全面演进为面向 AI 智能体的云基础设施栈，借 Fluid Compute、Firecracker 沙箱、零加价模型网关与 Workflow SDK 抢占高并发代理执行层，但官方披露的商业增速与毛利细节仍高度保留。
- 定义：本篇结合 Delphi 56 分钟深度对谈（此处仅作背景指代，不作标题）与 Vercel 五份官方技术文档，拆解其智能体运行时产品矩阵、基准测试数据及商业扩张战略。
- 背景与归属：素材综合 Delphi 播客专访 Guillermo Rauch 及 2026 年 11 月 17 日前发布的 Vercel Agent Stack、Fluid Compute、Sandbox、AI Gateway 与 eve 1.0 官方文档，经本工作台交叉核查。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Vercel 创始人：一人支撑万亿美元公司的时代或将到来，人类未来](assets/auto_pdf_fa95bbde_p1.webp)
![原论文 p.12 · Nous 与 Cloudflare 创始人对谈：智能体流量已全面超越人类，大模型终局是无差别大](assets/auto_pdf_fa95bbde_p12.webp)
![原论文 p.13 · cdada 广东7小时前](assets/auto_pdf_fa95bbde_p13.webp)
<!-- primary-visual-gallery:end -->

## 智能体基础设施栈：并发执行、微虚拟机与零加价网关

- Fluid Compute 重构无服务器计费：面对智能体长时间等待模型响应的空闲瓶颈，Fluid Compute 允许单个函数实例内复用并发请求，官方测算在典型 AI 代理负载下可削减超过 50% 的计算成本。
- Vercel Sandbox 隔离不可信代码：基于 Firecracker 微虚拟机提供秒级冷启动的隔离执行环境；以美东 iad1 区域 1 vCPU 与 2 GB 内存规格计，满载运行约 \$4.09 每日、1% 低活跃闲置约 \$1.05 每日，完全停机状态计费为 \$0。
- AI Gateway 统一路由与零加价策略：模型网关原生聚合超 400 款大模型且实行 0% 账单加价，仅作为流量与可观测性入口；案例客户 Zo Computer 接入后系统可靠性提升 20 倍、新模型上线从 1 小时压缩至 30 秒，端到端推理延迟下降 25%。
- 安全鉴权与 Workflow 编排底座：配套推出短生命周期令牌服务 Vercel Connect，并借 Workflow SDK 5.5 管理跨分钟乃至跨天级的有状态智能体任务恢复。

## eve 1.0 运行时基准与客户落地样本

- eve 1.0 模拟基准提速 7.3 倍：在 100 轮模拟模型交互压力测试中，eve 1.0 将中位端到端耗时从 3.036 秒压缩至 414 毫秒（提速 7.3 倍；官方文档脚注另列另一口径为 626 毫秒），95 分位耗时从 3.692 秒降至 633 毫秒。
- 长程调用成本显著下探：在 50 轮连续工作流测算中，新运行时将单次编排基础设施开销从 5.4 美分压降至 1.3 美分，降幅达 76%，缓解了多步代理高频状态持久化的账单压力。
- 标杆企业迁移实效：官方披露教育软件商 Evisions 迁移后删减约 2.5 万行胶水代码、AI 综合成本降 50%、任务运行时间减 66%；财税初创 Rillet 执行提速 3 倍；数据平台 Clay 内部工具 monty 每周已有 30% 至 40% 员工高频使用。

## 商业扩张路径、协议押注与组织极简主义

- 电商性能楔子与同心圆扩张：Rauch 复盘 Vercel 早期以电商转化率切入（页面加载提速 200% 直接拉动营收，并通过 Vercel.store 打造样板间），随后借品牌许可力向外同心圆延伸至企业级应用与智能体云。
- 自下而上渗透与无头协议押注：公司坚持开发者自发采用后向上穿透企业采购的路线（例如 12 人团队 Delphi 从 AWS 整体迁入 Vercel），同时将模型上下文协议（MCP）视作面向智能体的新一代超文本传输协议，押注无头架构。
- 精简低代码软件与终极愿景：Vercel 内部已裁撤 4 至 5 款传统低代码 SaaS 工具改由自研智能体流替代；Rauch 进一步提出一人万亿美元公司及 AI 自主资本配置的远期构想，但亦承认目前仍处于极早期探索阶段。

- 计费范式从请求驱动转向空闲复用：传统无服务器架构按函数独占墙钟时长计费，在代理频繁等待外部大模型流式输出时存在严重资源空转；Fluid Compute 与按活跃度分档计费的 Firecracker 微虚拟机直接瞄准这一痛点，重塑智能体云的单位经济模型。
- 网关零加价背后的生态卡位逻辑：AI Gateway 对超 400 款模型实行零加价透传，表面让渡直接模型转售毛利，实则借统一鉴权、延迟观测与故障切换锁住企业多模型调用入口，进而拉动下游 Sandbox 执行层与 Workflow 持久化编排的付费转化。
- 组织精简与内部实战验证：通过裁撤多款传统低代码 SaaS 工具并全面转向自研代理流，Vercel 试图将自身打造为智能体原生组织的样板间，以此强化开发者群体向上渗透企业 IT 采购的说服力。

- 开发者体验与环境变量平滑迁移：在 AI Gateway 与智能体运行时设计上，Vercel 强调极低迁移摩擦，开发者仅需将原有 `ANTHROPIC_API_KEY` 等直连密钥替换为 `AI_GATEWAY_API_KEY`，即可在不改写业务代码的前提下接入统一可观测性、多模型回退路由与限流治理。
- APIs、CLIs 与 MCPs 构成智能体交互层：Rauch 认为 AI-powered 应用的底层调用范式正在从图形界面转向面向机器的 APIs、CLIs 与 MCPs 协同网络；当模型能力持续逼近 AGI 阶段，具备高并发隔离执行与低延迟全球边缘分发的无头基础设施，将比传统按席位收费的图形化 SaaS 更具长期议价权。
- 商业化演进中的竞争格局：面对传统超大规模云厂商与新兴无服务器平台在微虚拟机沙盒、模型路由及持久化工作流上的全面卡位，Vercel 能否在维持 0% 网关加价的同时把开发者流量高效转化为高毛利企业级算力与安全合规订阅，是下一阶段的观测重点。

## 交叉核查与口径边界

- 基准测试与利益关联披露：本工作台核查发现，eve 1.0 的 7.3 倍提速数据基于模拟模型响应环境测得，真实外部大模型推理时延将大幅摊薄编排层提速感知；此外所有客户案例均系厂商精选，且 Rauch 本人作为天使投资人参与了多家 Vercel 生态初创公司。
- 财务透明度缺口：本工作台推断，Vercel 在开发者生态与智能体运行时的产品组合极具卡位优势，但官方未披露年度经常性收入、各产品线毛利率及微虚拟机底层算力成本结构，商业变现效率仍待独立财务数据检验。

---

## 原文摘录与一手信源存证

> 本期对话源自海外对话平台 Delphi。访谈始于一个戏剧性的插曲：Delphi 团队在进行系统重构时，技术团队在未提前汇报的情况下，直接将整个底层从庞然大物 AWS 迁移到了Vercel。
> — 原文摘录，PDF p.1；证据 `digest-material-fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916-excerpt-1@1`

> 了早期提出“做更好的 AWS”这一幼稚战略的教训；剖析了当下 AI 编程浪潮中智能体大量编写无效测试代码的系统性隐患；阐述了为什么拒绝接入智能体的传统企业软件将被时代淘汰；并预言在智能体极大压低技术门槛后，人类终将走向以“资本与资源分配”为核心的新分工时代。
> — 原文摘录，PDF p.1；证据 `digest-material-fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916-excerpt-2@1`

> 本期内容来自 Delphi 播客，2026 年 10 月 29 日播出，原视频时长 56 分钟。
> — 原文摘录，PDF p.2；证据 `digest-material-fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916-excerpt-3@1`

一手材料：

- Vercel CEO: How 1 Person + AI Agents Could Build a \$1T Company | Guillermo Rauch · Delphi · [原站](https://www.youtube.com/watch?v=W9YfKZaK7KI) · [主体档案：Vercel](../entities/companies/Vercel.md) / [主体档案：Delphi](../entities/labs/Delphi.md) / [主体档案：Guillermo Rauch](../entities/people/Guillermo%20Rauch.md) · [NotebookLM](https://notebook.google.com/notebook/a5a6cb11-e073-464c-ae6c-a945ef70f174) · [Drive](https://drive.google.com/file/d/1UhJ0RvNyxOjs2-vyKqG8nOnu1dmfRhMH/view?usp=drivesdk)
  材料版本 `digest-material-8e543636b91b0c3f31ec0dfc15fa732e6d5e60326c15944f8dc40353e57a8ffa@2`；获取方式 `notebooklm_youtube_transcript`。
  > you're not confronting as much pain as you could be about the things that are broken or shitty what's the most challenging moment of your career in the middle of the night the freaking house caught fire not everyone made it out — 原文提取
  > and so I think I do think that trust is going to be one of the most valuable modes you could call it for a postagi business uh but I think trust is an output not an input i I one mental model that I like to share with — 原文提取
- The Agent Stack - Vercel · Vercel · [原站](https://vercel.com/blog/agent-stack) · [主体档案：Vercel](../entities/companies/Vercel.md) · [本地原件](../../../raw/996d4d4a9b94fa539d3ad4a6ea875efc5f692203fd8fc6fdbb2c66ce129893ba)
  材料版本 `digest-material-996d4d4a9b94fa539d3ad4a6ea875efc5f692203fd8fc6fdbb2c66ce129893ba@1`；获取方式 `http_full_text`。
  > Agents are designed to do almost any kind of work, from answering support tickets to writing code. — 原文提取
  > Implementing these capabilities to build a complete agent forces developers to choose between vendor lock-in with a single provider API, stitching together solutions, or building abstractions themselves. — 原文提取
- Fluid Compute - Vercel · Vercel · [原站](https://vercel.com/fluid) · [主体档案：Vercel](../entities/companies/Vercel.md) · [本地原件](../../../raw/e86c50589bd95d6f189a3af152ef111f378d7f048d09802ca214975078ae15bc)
  材料版本 `digest-material-e86c50589bd95d6f189a3af152ef111f378d7f048d09802ca214975078ae15bc@1`；获取方式 `http_full_text`。
  > Fluid compute combines the efficiency of servers and the flexibility of serverless, enabling real-time, dynamic workloads like APIs, streaming, and AI. — 原文提取
  > Fluid runs many requests on a single instance. Billing is based on CPU usage. — 原文提取
- Vercel Sandbox Documentation · Vercel · [原站](https://vercel.com/docs/sandbox) · [主体档案：Vercel](../entities/companies/Vercel.md) · [本地原件](../../../raw/07e07c21b1e7eb6a0109f4c08fa6266fede1bc062cab6541af2def7fa8accd8d)
  材料版本 `digest-material-07e07c21b1e7eb6a0109f4c08fa6266fede1bc062cab6541af2def7fa8accd8d@1`；获取方式 `http_full_text`。
  > Vercel Sandbox is an AI sandbox that runs untrusted or agent-generated code in isolated Linux microVMs. Use it to execute code, run coding agents, persist state with Drives, and control network access. — 原文提取
  > : Execute AI agent output, user uploads, or third-party scripts without exposing your production systems. — 原文提取
- AI Gateway - Vercel · Vercel · [原站](https://vercel.com/ai-gateway) · [主体档案：Vercel](../entities/companies/Vercel.md) · [本地原件](../../../raw/457dab03e177bc30aaff21928fdde9862b09a9dc2415f9b681265e96d89830a6)
  材料版本 `digest-material-457dab03e177bc30aaff21928fdde9862b09a9dc2415f9b681265e96d89830a6@1`；获取方式 `http_full_text`。
  > 400+ models at provider speed with near-zero overhead. One endpoint, no markup. Text, image, video, audio, realtime, retrieval, decisions, and tools. — 原文提取
  > If a provider degrades, the Gateway fails over to the same model on another provider. Identical output, no downtime. — 原文提取
- Introducing eve 1.0 - Vercel · Vercel · [原站](https://vercel.com/blog/eve-is-now-generally-available) · [主体档案：Vercel](../entities/companies/Vercel.md) · [本地原件](../../../raw/acb1ee5f3dfdb4ec886416ecb3b2670cf08a5b7b8456c5c64909b04a32a3b776)
  材料版本 `digest-material-acb1ee5f3dfdb4ec886416ecb3b2670cf08a5b7b8456c5c64909b04a32a3b776@1`；获取方式 `http_full_text`。
  > Today we're announcing eve 1.0 , the open-source framework for building production-ready agents. — 原文提取
  > Since the public preview in June , we've worked with early adopters to prepare eve for 1.0, shipping 230+ releases and merging thousands of pull requests. With this release, eve is now generally available. — 原文提取

归属与范围：已穿透提取 Delphi 56 分钟原视频完整英文自动转录（50,889 字符，2026-10-29），并核验 Vercel 官方发布的 Agent Stack、Fluid Compute、Vercel Sandbox（Firecracker microVM）、AI Gateway、AI SDK v7 与 eve 1.0 GA（2026-11-17）一手工程文档及性能基准；核查补充 Vercel 与 Delphi、Shopify、GC AI、Cloudflare、AWS 的本体关系边；Delphi 自 AWS 迁移的节省幅度与“一人万亿美元公司”长期预言仍保留为 pending\_verification 证据缺口。

来源缺口：

- `pending_verification`：访谈中提及的 Delphi 团队在主持人休假期间自 AWS 全量迁移至 Vercel 的真实费用节省百分比、延迟对比与 SLA 稳定性表现，均属主机双方口头叙述，尚未经第三方独立架构审计披露明细。 [线索](https://www.youtube.com/watch?v=W9YfKZaK7KI)
- `pending_verification`：关于“单人支撑万亿美元公司”的终局设想及由 AI 代理自主掌管种子资金的探索案例，被 Guillermo Rauch 明确表述为早期愿景与小规模实验，尚无经审计的规模化财务样本验证。 [线索](https://www.youtube.com/watch?v=W9YfKZaK7KI)
- `not_disclosed`：Vercel 尚未公开披露公司最新季度 ARR 体量、Fluid Compute / Agent Stack / Sandbox 在总收入中的拆分占比及推理代理零加价（0% markup）模式下的整体平台毛利率结构。 [线索](https://vercel.com/blog/agent-stack)
- `pending_verification`：实体关系入库跳过 (Guillermo Rauch --founded--\> Vercel)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖

[返回赛道总览](../赛道总览.md#digest-fa95bbde0e59181d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
