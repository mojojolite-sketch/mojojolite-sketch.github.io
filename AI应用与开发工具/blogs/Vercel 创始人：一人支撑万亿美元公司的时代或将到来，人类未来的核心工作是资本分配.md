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
- 观点：==Vercel 正将前端托管底座重塑为全栈 Agent 云基础设施==；按活跃算力计费与零加价网关构成切入抓手。
- 定义：拆解 Vercel CEO Guillermo Rauch 阐述的 `Agent Stack` 技术栈、商业扩张飞轮及企业级自下而上渗透路径。
- 背景与归属：基于 Delphi 56 分钟专访以及截至 2026 年 11 月 17 日 `eve 1.0` 正式版发布的五份 Vercel 官方产品与定价文档。

## 命题界定、主旨定义与操作框架
过去十年，前端云 `Platforms`（云端托管与运行平台，指为开发者统一提供代码构建、全球边缘分发与无服务器运行的综合云服务）的竞争焦点在于静态页面加载速度。随着大语言模型进入工具调用与自主执行阶段，Guillermo Rauch 提出了一套面向智能体时代的重构框架：`Agent Stack`（智能体技术栈，指 Vercel 围绕 AI 智能体构建的涵盖弹性计算、沙盒隔离、模型路由与凭证授权的一体化基础设施组合）。

这套操作框架沿着三条主线展开：底层依托 `OSS`（开源软件生态，指以 Next.js、AI SDK 为代表的开放源码工具链，用于低摩擦吸纳全球开发者）锁定开发入口；中层将原本支撑 10 亿次预览部署与每日 600 万次构建的底层原语产品化，向外开放计算、沙盒与网关服务；上层通过无头接口与命令行工具顺应 `Agentic` 工作流，让智能体直接调用云资源，进而实现从个人开发者向 `Enterprise` 客户的自下而上渗透。

## 基础设施拆解：计算、沙盒、网关与凭证层
智能体工作负载具有高 I/O 等待、不可信代码执行、多模型高频切换三大特征，传统云函数与静态虚拟机均难以适配。Vercel 针对这三类痛点逐层补齐组件，将单点工具串联为闭环。

### 弹性计算与安全隔离
在计算层，`Fluid Compute`（流式并发计算，指 Vercel 推出的支持单实例内多请求并发且仅按实际 CPU 占用计费的无服务器运行模型）直接运行于 Vercel `Functions`（无服务器云函数，指按需拉起、无需人工运维底层服务器的轻量级事件驱动代码执行单元）之上。传统无服务器架构在等待大模型流式输出期间持续计费，而 `Fluid Compute` 剔除网络 I/O 挂起计费 → 开发者零改代码即可削减 AI 智能体计算成本超 50%，并原生承载基于 `GET`（HTTP 读取请求方法，用于向服务端拉取状态或只读数据）与 POST 的 `REST`（表述性状态转移架构风格，指基于标准 HTTP 动词与无状态资源路径进行通信的接口规范）`API` 及长连接流式响应。

在安全隔离层，`Vercel Sandbox`（Vercel 隔离沙盒，指基于 Firecracker 轻量级微虚拟机构建、专供 AI 智能体安全执行生成代码的隔离 Linux 环境）将多租户隔离与 Drives 持久化存储封装为标准 `Sandboxes` 服务。按 `iad1` 区域 1 vCPU / 2 GB 规格的 Active `CPU` `Pricing` 口径：全天满载约 \$4.09/天（30 天 \$122.69），1% 活跃闲置约 \$1.05/天（30 天 \$31.45），完全停止状态计费 \$0.00，有效匹配智能体间歇性爆发的算力曲线。

### 模型路由、凭证边界与编排框架
在模型路由与分发层，AI `Gateway`（AI 模型网关，指统一接入 400 余款主流大模型、提供自动故障切换与零加价计费的单一代理入口）把内容分发 `Network` 的 `Delivery`（全球边缘分发机制，指借助分布式边缘节点降低跨区请求延迟与抖动的网络传输能力）理念迁移至 Token 路由。开发者仅需将环境变量 `ANTHROPIC_API_KEY` 替换为 `AI_GATEWAY_API_KEY`，即可实现零加价多模型调度；客户 Zo Computer 借此获得 20 倍可靠性提升，新模型接入耗时从 1 小时压缩至 30 秒，端到端延迟下降 25%；SERHANT. `CTO` Greg Chan 亦通过单一密钥同时路由 Claude、GPT 与 Gemini。

在凭证与编排层，`Vercel Connect` 负责 `Security` 边界，向 Slack、GitHub、Snowflake、Salesforce、Notion 与 Linear 派发短期最小权限令牌；上层配套 `Chat SDK`（如 NanoClaw 接入 15 款应用）与 `Workflow SDK` 5.5（提供持久化检查点，支撑 FLORA 调度 50 余款图像模型）。2026 年 11 月 17 日正式发布的 `eve 1.0` 则提供 `CLI` 命令 `npx eve@latest init` 一键 `Create` 智能体，内置 OpenTelemetry 链路追踪与 Slack 多人协作及环境常驻模式。

## 性能实测、客户用例与商业扩张飞轮
为验证编排层开销与真实业务回报，官方文档与访谈披露了多组量化对照数据：

| 验证维度 | 关键指标与前后对比 | 业务场景与落地客户 |
| --- | --- | --- |
| `eve 1.0` 100 轮压测 | 中位延迟 3.036s → 414ms（提速 7.3 倍；图注另录 626ms）；p95 3.692s → 633ms | 模拟模型高频工具调用编排压力测试 |
| `eve 1.0` 50 轮成本 | 单次工作流编排成本 5.4¢ → 1.3¢（降幅 76%） | 结合 `Fluid Compute` 剔除等待计费的综合账单 |
| 外部客户迁移 | Evisions 删减 2.5 万行代码、AI 成本降 50%、耗时降 66%；Rillet 交付速率升 3 倍 | 企业级数据报告自动化与财务软件研发 |
| 内部与生态实践 | Clay 内部智能体 `monty` 周活跃使用率达 30%–40%；12 人团队 Delphi 迁离 AWS | 验证自下而上的团队级采纳与无运维迁移 |

在商业路径上，Rauch 总结了同心圆扩张逻辑：早期以电商站点的性能加速为楔子（页面提速 200% 直接转化为成交回报，并以 `Vercel.store` 作为活体样板），借可量化的 ROI 赢得品牌许可，再将开发者口碑转化为企业采购。==面对智能体时代，Vercel 主动拆解界面依赖，押注无头 `API`、`CLI` 与 MCP 协议成为新流量入口==。公司内部已借自研智能体砍掉 4 至 5 款低代码 SaaS 订阅，Rauch 据此提出单人万亿美元公司的远期构想，强调小团队依托自动化 `Compute` 与 `Sandbox` 即可撬动过去大型组织的产出体量。

## 交叉核查与口径边界
- 本工作台核查：`eve 1.0` 提速 7.3 倍（3.036s → 414ms）系基于 Mock 模拟模型测得，真实生产环境下大语言模型首字与生成延迟将大幅稀释编排层加速比例；同期文档正文与图注亦存在 414ms 与 626ms 两组微差读数。
- 本工作台核查：访谈及文档展示的 Zo Computer、Evisions、Rillet 等客户案例均属精选标杆，且 Rauch 本人以天使投资人身份参与多家生态初创公司，存在天然立场关联。
- 本工作台推断：全套公开材料未披露 Vercel 年度经常性收入（ARR）、AI `Gateway` 零加价模式下的毛利结构以及 Firecracker 微虚拟机单机成本，商业化盈利质量仍待财报级数据验证。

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
