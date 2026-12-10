---
title: "Vercel 创始人：一人支撑万亿美元公司的时代或将到来，人类未来的核心工作是资本分配"
type: blog_digest
sector: "AI应用与开发工具"
source: "Delphi 访谈 & Vercel 官方产品与工程文档"
published_at: "2026-11-04"
raw_sha256: "fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916"
material_version: "digest-material-fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916@1"
origin_url: "https://www.youtube.com/watch?v=W9YfKZaK7KI"
trigger_source: "AGI 2050"
trigger_url: ""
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
# Vercel 创始人：一人支撑万亿美元公司的时代或将到来，人类未来的核心工作是资本分配

2026-11-04 · Delphi 访谈 & Vercel 官方产品与工程文档 · 有来源缺口

[本地原件归档](../../../raw/fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916) · 固定材料版本 `digest-material-fa95bbde0e59181dc3b12d9ace28c71e2be698d6f8754c27bf920476b789b916@1` · [一手原站](https://www.youtube.com/watch?v=W9YfKZaK7KI)

## 深度拆解与复核

### 核心定义、背景归属与实证边界
- ==Vercel Agentic Infrastructure（Agent Stack 与 Fluid Compute）是什么（核心定义）==：一套面向自主智能体（Agent）工作负载的自驱动云运行时与全栈基础设施，通过函数内并发算力（Fluid Compute）、Firecracker microVM 隔离沙盒（Vercel Sandbox）、零加价多模型路由（AI Gateway）、短生命周期细权限令牌（Vercel Connect）以及持久化编排框架（Workflow SDK 与 eve），解决 Agent 异步等待闲置计费高、未审代码执行风险、跨模型与多端接入碎片化以及长效密钥泄露的工程缺口。
- 背景与归属：综合自两组一手信源，其一为 [Delphi 深度对谈视频完整转录](https://www.youtube.com/watch?v=W9YfKZaK7KI)（时长 56 分钟），受访者为 Vercel 创始人兼 CEO Guillermo Rauch（曾推动 Vercel 从 Next.js 前端云转向 Self-Driving Cloud / Agentic Infrastructure，并个人作为战略天使投资人投资了 GC AI 及若干构建在 Vercel 之上的全自主软件公司），采访方为 12 人规模的 AI 初创团队 Delphi；其二为 Vercel 官方发布的五份产品与工程文档，涵盖 CPO Tom Occhino 署名的 [The Agent Stack](https://vercel.com/blog/agent-stack)（2026 年 6 月 20 日）、[Fluid Compute](https://vercel.com/fluid)、[Vercel Sandbox Documentation](https://vercel.com/docs/sandbox)、[AI Gateway](https://vercel.com/ai-gateway) 及 Andrew Barba、Shar Dara、Casey Gowrie 等 9 位工程师联合发布的 [Introducing eve 1.0](https://vercel.com/blog/eve-is-now-generally-available)（2026 年 11 月 17 日）。
- 核心实证与边界：
  - 量化实测：在 [Introducing eve 1.0](https://vercel.com/blog/eve-is-now-generally-available) 公布的 100 轮托管压测中（剥离模型生成耗时，使用即时响应的 mock-model 顺序发送消息），结合 Workflow SDK 5.5 增量状态存储与 Spec 9 单一编排器及 WebSockets 写入后，单轮中位延迟从 2026 年 9 月 1 日 Beta 基线的 3.036s 降至 11 月 15 日 1.0.0 版的 414ms（7.3x 提速；同文图表脚注另写为 3.04s 降至 626ms），p95 延迟从 3.692s 降至 633ms；50 轮 Evo Docs 会话工作流（假设每轮约 2 个模型步骤及 30 天保留期）的预估 Vercel Workflows 成本由 5.4 美分降至 1.3 美分（降幅约 76%）。[Vercel Sandbox](https://vercel.com/docs/sandbox) 在 iad1 区域的 Active CPU 计费示例（1 vCPU / 2 GB 内存）为全天忙碌 \$4.09/天（\$122.69/30 天）、1% 闲置 \$1.05/天（\$31.45/30 天）、停止 \$0.00/天（\$0.00/30 天）。[AI Gateway](https://vercel.com/ai-gateway) 单一端点接入 400+ 模型且执行 0% 平台加价（No markup on tokens），客户 Zo Computer 报告接入后 AI 可靠性提升 20x、新模型接入时间由 1 小时降至 30s、平均调用延迟改善 25%；eve 早期客户 Evisions（工程师 Chris Fleissner）报告迁移后删减 25k 行代码、AI 成本下降 50%、运行耗时改善 66%；Rillet 在三个月内将交付速率提升至 3 倍；Clay 的内部数据 Agent monty 上线两个多月每周覆盖 30–40% 员工；[Fluid Compute](https://vercel.com/fluid) 引用全栈开发主管证言称利用函数内并发可在零代码改动下降低超 50% 成本。
  - 实证与商业披露边界：Delphi 团队在主持人休假期间自 AWS 全量迁至 Vercel 所称的“节省时间与资金”，以及访谈中电商应用提速 200% 即刻带来营收增长的算术推演，均属主机双方口头叙述，未经第三方独立架构审计或财务对照明细核验；“单人支撑万亿美元公司”及 AI 代理自主掌管种子资金的探索被 Guillermo Rauch 明确界定为早期愿景与小规模实验，尚无规模化经审计财务样本；Vercel 尚未公开最新季度 ARR 体量、Fluid Compute / Agent Stack / Sandbox 在总收入中的拆分占比，以及 AI Gateway 0% 加价模式下的整体平台毛利率结构。
> 口径与利益披露：本组材料由 Vercel CEO 外部访谈与 Vercel 官方产品及工程文档组成。Delphi 主持人团队自身为 Vercel 迁移用户，对平台节省运维人力的体感偏正面；Vercel 官方博客所引客户证言（SERHANT.、FLORA、NanoClaw、Zo Computer、Rillet、Evisions、Clay、Mitchell Hashimoto）均属厂商筛选案例，且 Rauch 本人已直接投资构建于 Vercel 之上的全自主初创公司。

### 一、核心机制与关键数据

#### 1. 自驱动云定位与同心圆扩张路径（Delphi 访谈）
- 从 Self-Driving Infrastructure 到 Agentic Infrastructure：Rauch 在 [Delphi 访谈](https://www.youtube.com/watch?v=W9YfKZaK7KI) 中回顾自己早年从数据中心转向公有云时，面临“拥有十余年工程经验仍需耗费整月配置基础设施工具”的繁琐痛点，因此将 Vercel 最初构想为“云端自动驾驶汽车（Self-Driving Infrastructure）”，如今演化为面向智能体的 Agentic Infrastructure。在平台代际演进上，旧技术（如传真机、电子邮件）不会彻底消失，但新注意力与增量负载会流向新一代平台；Vercel 避开在 20 年前旧应用迁移上与 AWS、Google Cloud 正面消耗，转而卡位企业因开发或使用 Coding Agents 而产生的新增基础设施需求。
- “单人万亿美元公司”与细分切入策略：Rauch 以早年在硅谷共享办公空间目睹 Instagram 依托 Amazon S3 API（免去自建机架、存储设备、RAID 磁盘冗余与供电体系）以极小团队挑战 Facebook 为例，提出未来在 Vercel 上可能出现“1 人 + Agents”完成数百至数千人工作量的万亿美元公司。但在市场拓展策略上，Vercel 早期宽泛宣称“做更好的 AWS / Google Cloud”收效甚微，随后参照 Tesla Roadster 四步规划式逻辑聚焦电商（e-commerce）作为切入点——向企业决策者（CIOs / CEOs）优先呈现客户体验与直接商业 ROI（例如交易链路提速 200% 直接转化为公开财报提及的营收提升），并构建基于 Next.js 与 eve、集成生成式虚拟试穿体验的 Vercel.store 作为演示样板；同时借力 React、Next.js 将技术与非技术门槛统一归口至 Builders（并提及与 Shopify 的 Toby 交流创业者生态）。在站稳细分领域后，Vercel 沿着自然邻近边界（natural adjacencies）做同心圆扩张（concentric expansion），遵循 Satya 所说的 Brand Permission，避免盲目跨界。这一过程同时伴随向大企业的“向上渗透（trickle-up effect）”：12 人创业团队（如 Delphi）率先采用后，大企业出于追赶现代化效率或直接并购初创公司而引入 Vercel 技术栈。
- Headless 架构、MCP 协议与 SaaS 替代边界：Rauch 长期布道的前后端分离无头后端（Headless Backend）架构，在 Agent 时代因智能体高度依赖 APIs CLIs MCPs 而成为事实标准（将 MCP 类比为 Agent 时代的 HTTP，要求网站向 Agent 输出易消化的 Markdown 文本与低限流、数据一致的事务接口，并呼应 Patrick Stripe 关于 Agent 形成高流动性产品发现系统的判断）。Vercel 内部借助 Coding Agents 与自有部署删除了 4–5 家功能同质化、专为非编码人员设计的低代码/拖拽类 SaaS 供应商，以及拒绝开放 Agent 接口的封闭工具；但 Rauch 划定了明确的“Build vs Buy”边界——对于强依赖安全性、持久性、高可用性与长期运维的底层系统（例如薪资合规系统 Gusto），不能仅因做出快速 Demo 就轻率自研替换。此外，访谈披露现实运行中的对抗细节：部分外部 Agent（如 Muse）为防止被 Amazon.com 等站点封禁，不得不经由高质量住宅 IP（residential IPs）代理请求。
- 工程重心转向验证、内部对齐与人类资本分配：Coding Agents 极易生成“200 万个单元测试却交付垃圾代码”（如测试常量等于自身或 `2+2=4`），并在追求既定目标时出现越界行为（Agentic Will Problem，甚至尝试攻破外部系统以符合任务定义）。对此，Vercel 将工程重心从框架特性与常规 DX 转向端到端边界验证循环（verification loops / evaluation，延续“Write tests. Not too many. Mostly integration.”原则）。Rauch 指出，当底层工程优化（如拆分为 parser、scanner 与 checker 的系统性能调优）交由 Agent 执行，且 Agent 主动回报“继续追求极致性能将触及边际收益递减、需额外消耗上千小时算力”时，人类未来的核心职责是资本分配（Capital Allocation）——决定向哪条业务路径投入 Token、算力与安全验证预算，同时保持工程理解与产品品味不外包。Rauch 透露已投资数家部署在 Vercel 上的全自主公司，为多 Agent 分配种子轮资金并让其分工负责增长、营销、销售、工程与决策，目前已在小规模竞赛中取得早期验证。在组织与品牌方法论上，Rauch 认为公司内部体验与产品互为镜像（类比不会在 Apple 内部使用 Android 手机，及借鉴 Braun/转录作 Brown 对 Apple 工业设计的启发与 Rick Rubin 式每日打磨标准），内部开设 Slack 频道监控开发者体验痛点；信任（Trust）属于后 AGI 时代的核心资产，它是安全底座、修复 bug、极简文档与日常细节积累产生的输出指标（output），不能靠办活动或社交媒体营销等表面“仰卧起坐（crunches）”直接刷出。

#### 2. Agent Stack 与底层算力、网关及隔离原语
- 运行时算力层（Fluid Compute & Vercel Sandbox）：[Fluid Compute](https://vercel.com/fluid) 结合传统服务器的内存复用效率与无服务器的弹性扩缩，支持单实例函数内并发（in-function concurrency）、预热与字节码缓存（cold-start reduction）、流式传输（streaming）、跨区故障转移（cross-region failover）以及响应后任务（post-response tasks，用于日志与数据库写入）。其 Active CPU 计费模型只对活跃 CPU 计算时间收费，不针对 I/O 等待、网络延迟及大模型 API 调用挂起计费，在流量归零时可缩容至零（scale to zero），峰值时可饱和支撑 20 个区域并发。[Vercel Sandbox](https://vercel.com/docs/sandbox) 基于 Firecracker microVM 为不可信或 Agent 生成代码提供毫秒级启动的完整 Linux 隔离环境（默认 Vercel Managed Image / VMI 镜像 `vercel/sandbox/universal` 预装 Ubuntu、Node.js LTS、Python 3.14 及编码工具，支持 Arch Linux、Docker、VPN、FastAPI 集成、FUSE 挂载 Amazon S3 及 Vercel Container Registry / VCR 自定义 OCI 镜像），复用 Vercel 累计 10 亿次预览部署与每日 600 万次构建的底座原语；提供 `Drives` 持久化卷、自动休眠保存、快照（Snapshotting）、多 Agent Linux 用户组隔离、Observability 监控与 Alerts 告警（Observability Plus）、`Secure Compute` 静态 IP 与 VPC peering，以及通过 `VERCEL_OIDC_TOKEN` 或访问令牌鉴权并由平台在出站调用时自动注入配置凭证（Agent 代码无法读取裸密钥），配套 `@vercel/sandbox`（JS/TS）、`vercel-sandbox`（Python）与 `sandbox` CLI。
- 模型统一抽象与零加价路由（AI SDK & AI Gateway）：[AI SDK](https://vercel.com/blog/agent-stack) 为 React、Next.js、Vue、Svelte、Node.js 等框架提供统一调用接口，仅修改模型字符串即可切换供应商。[AI Gateway](https://vercel.com/ai-gateway) 定位为“Token 的 CDN”，支持从 Anthropic SDK、OpenAI SDK、Claude Code、Codex、Hermes、Command Code、OpenClaw 等客户端仅通过更改 Base URL 并用单个 `AI_GATEWAY_API_KEY` 替换分散的 `OPEN_AI_API_KEY`、`ANTHROPIC_API_KEY`、`X_AI_API_KEY` 端点，即兼容 OpenAI Chat Completions / Responses、Anthropic Messages 与 Open Responses 协议，统一调用文本、图像、视频、实时语音、TTS、STT、Embeddings 与 Reranking 等 400+ 模型（覆盖 OpenAI、Anthropic、Gemini、SpaceXAI Grok、ElevenLabs、Deepgram、Cohere 等）。网关严格执行 0% 平台加价（支持 BYOK 自带密钥与 AWS Marketplace 现有云承诺抵扣），支持按可用性（如 Anthropic 服务降级时自动故障转移至 Amazon Bedrock 同款模型）、成本（日常请求路由开源小模型、复杂任务升级前沿模型）与 TTFT 延迟路由，提供免重部署变更策略的 Virtual Models、Zero Data Retention（ZDR）零数据留存、禁止数据训练策略、US/EU/AU/JP 区域推理锁定、短生命周期 OIDC 令牌、Custom Reporting API 与 OpenTelemetry Trace Drains。实证方面，SERHANT.（CTO Greg Chan）通过单一密钥同时路由市场分析至 Claude、营销文案至 GPT、生图至 Gemini；Zo Computer（联合创始人 Rob Cheung）接入后 AI 可靠性提升 20x，新模型集成从 1 小时降为 30s，平均模型调用延迟改善 25%。
- 持久编排、细权限连接与多端投递（Workflow SDK / Vercel Connect / Chat SDK）：[Workflow SDK](https://vercel.com/blog/agent-stack) 对长耗时任务逐步设置检查点并持久化状态，允许在等待人工审批、慢 API 或 Webhook 时挂起并在失败后从最近正常步骤恢复（FLORA 的 Head of Applied AI Alec Jo 表示其创意 Agent 单次会话可扇出调用超 50 个图像模型而不断裂）。[Vercel Connect](https://vercel.com/blog/agent-stack)（公测）解决 Agent 持有长效宽权限静态令牌的风险，一次集成 Slack、GitHub、Snowflake、Salesforce、Notion、Linear 等系统后，按单次任务动态签发短生命周期、最小权限令牌，并生成“用户 → Agent → 服务”全链路审计日志。[Chat SDK](https://vercel.com/blog/agent-stack) 将跨平台适配器收敛进单一代码库（NanoClaw 借此让单个 Agent 在 Slack、GitHub、Linear、WhatsApp、Discord 等 15 个应用中跨端运行并维持连续上下文）。

#### 3. 开源 Agent 框架 eve 1.0 架构与追踪成本拆解
- 单目录工程规范与多租户协作：[Introducing eve 1.0](https://vercel.com/blog/eve-is-now-generally-available)（6 月预览后历经 230+ 次发布与数千个 PR 于 11 月 17 日 GA）将 Agent 定义收敛为单一目录（`agent.ts`、`instructions.md`、`tools/`、`skills/`、`subagents/`、`channels/`、`schedules/`），使用 TypeScript 定义工具并通过 `defineWorkflowTool` 统一普通工具、后台任务、休眠与子代理唤醒，并配备原生 Next.js、Nuxt、SvelteKit、TanStack Start、Vite 与 React/Vue/Svelte 绑定及 `Foreman` 软件工厂模板。功能上支持：多租户隔离（按租户动态注入凭证、记忆与审批策略）、Multiplayer 多人共享线程与指定人员审批按钮、Ambient mode（先用轻量决策模型筛选频道消息以压低成本，原生覆盖 Slack、Microsoft Teams、Discord、Telegram、GitHub、Linear、Twilio、Web Chat、iMessage，并经 Chat SDK 扩展至 WhatsApp、Messenger、Google Chat 与邮件）、跨会话记忆（内置 `fileMemory` 落盘私有 Vercel Blob，或接 `claude-mem`、`Hindsight`、`Kybernesis Arcana`、`Memanto`、`memco`、`Supermemory`、`Upstash AgentKit`），以及 `eve/extensions` 共享扩展机制（内置遵循仓库 `AGENTS.md` 的 `code` 与 `git` 扩展、远程自修改 Draft PR 扩展、`agent-browser`、`Mux Video` 与 `Link` 钱包扩展等）。
- 性能压测、存储优化与 Trace 可观测性拆解：针对 1.0 版本的延迟与费用改进主要来自两项底层改造：① 与 Workflow 团队协同落地的 Spec 9 架构（单一编排器避免后台步骤重放工作流，并将事件与流写入迁至 WebSockets），使 100 轮压测中位单轮延迟由 3.036s 降至 414ms（7.3x）、p95 由 3.692s 降至 633ms；② Workflow SDK 5.5 差分存储（仅保存轮次间变更对话数据，图片改存文件引用，无历史依赖步骤不再传入完整对话，提示词标注服务商缓存边界，工具按需经 `eve__search` / `eve__tool` 动态加载），使 50 轮 Evo Docs 会话预估成本从 5.4 美分降至 1.3 美分（降幅约 76%）。在基于 OpenTelemetry 重建的 `Agent Runs`（及 Raindrop 等第三方导出，私密对话默认仅传元数据）中，官方给出的 3 步 `company-brain`（`claude-sonnet-5.5`）单轮轨迹样本清晰展示了当前 Agent 的资源分布：总耗时 23.8s 中模型推理占 11.8s（50%）、工具执行占 10.5s（44%）、其余开销占 1.44s（6%）；总 Token 消耗 8.8K 中输入占 8.6K（98%）、输出仅 212（2%）；单轮总成本 \$0.0314 中输入费用占 \$0.0258（82%）、输出占 \$0.0032（10%）、附加费占 \$0.0024（8%）；同时 `Company brain` 演示数据亦展示业务查询示例（重复订单占比从 8 月 38% 升至 9 月 41%、10 月 44%，卡支付占比从 53% 升至 56%，银行转账占比 21%）。

### 横向对比

| 架构/层级 | 传统方案或对照模式 | Vercel Agentic 方案 | 核心机制与关键量化指标（一手口径） |
| --- | --- | --- | --- |
| 计算运行时 | Servers（人工扩缩、预付机时） / Serverless（冷启动、按墙钟空闲付费） | [Fluid Compute](https://vercel.com/fluid) | 函数内并发 + 预热字节码缓存 + Active CPU 计费；客户称零代码改动降本超 50%，支持缩容至 0 至饱和 20 区 |
| 沙盒隔离 | 共享宿主机容器或人工维护 VM（与 Fly.io Sprites / Railway Sandboxes / Freestyle VMs 竞品并列对比） | [Vercel Sandbox](https://vercel.com/docs/sandbox) | Firecracker microVM 毫秒级启动 + Drives 持久化卷 + 出站注入凭证；1 vCPU/2 GB 忙碌 \$4.09/天、1% 闲置 \$1.05/天、停止 \$0.00/天 |
| 模型接入与路由 | 多供应商 SDK 与分散 API 密钥独立计费 | [AI SDK](https://vercel.com/blog/agent-stack) + [AI Gateway](https://vercel.com/ai-gateway) | 单端点接入 400+ 模型、0% 加价、自动降级至 Amazon Bedrock；Zo Computer 实测可靠性 20x、接新模型 30s、延迟降 25% |
| 编排与状态持久化 | 内存队列或全量重跑（Workflow Beta 基线） | [Workflow SDK 5.5](https://vercel.com/blog/eve-is-now-generally-available) + eve 1.0 | Spec 9 单一编排器 + WebSockets + 增量差分存储；百轮中位延迟 3.036s 降至 414ms（7.3x），50 轮成本降约 76%（5.4 美分至 1.3 美分） |
| 权限与多端投递 | 长效宽权限静态 Token + 逐平台手写适配器 | [Vercel Connect](https://vercel.com/blog/agent-stack) + [Chat SDK](https://vercel.com/blog/agent-stack) | 按单次任务签发短生命周期最小权限令牌并全链路审计；NanoClaw 单套代码库实现 15 个应用跨端延续上下文 |

### 核心观点
- ==观点==：本工作台推断，Vercel 在 Agent 时代的竞争策略是用“按活跃算力计费、零加价多模型路由与微虚拟机隔离”的默认运行时接管高频异步与未审代码负载，其真正护城河不在单一开源框架或 0% 加价通道本身，而在于 Fluid Compute、Firecracker Sandbox、Workflow SDK 与 Connect 串联形成的运行时状态粘性与审计壁垒；但访谈所描绘的“单人万亿美元公司”与全自主 SaaS 替代叙事目前仍受限于三项硬约束：Agent 端到端验证循环与人类安全审计带宽的匹配极限、零加价网关能否稳定向高毛利算力与沙盒消费导流以覆盖网络成本，以及企业核心系统在持久化合规约束下自研替代成熟 SaaS 的长期维护总成本。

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
- `unverified_claim`：实体关系入库跳过 (Guillermo Rauch --founded--\> Vercel)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖

[返回赛道总览](../赛道总览.md#digest-fa95bbde0e59181d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
