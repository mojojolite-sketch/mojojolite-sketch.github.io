---
title: "We Built An AI Coworker At YC That You Can Use For Free"
type: blog_digest
sector: "AI应用与开发工具"
source: "YC Labs (Y Combinator) · GitHub yc-software/qm"
published_at: "2026-11-28"
raw_sha256: "465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412"
material_version: "digest-material-465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412@1"
origin_url: "https://labs.ycombinator.com/qm/"
trigger_source: "Y Combinator"
trigger_url: "https://www.youtube.com/watch?v=2e0fJekCBxk"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["沙盒、推理与状态基建"]
topic_confidence: 0.4728
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "cloud_microvm_sandbox", "system": "QM Per-Scope Sandbox & Scratch/Job Isolation", "entity": "YC Labs", "mechanism": "每个个人、频道或项目 Scope 绑定独立持久化计算机（支持 Docker、Fly Machines、AWS ARM64 ECS Fargate + Lambda MicroVM、E2B、Modal、Agent37 等后端）；共享对话调用凭证自动路由至回合级一次性 scratch 计算机或后台 job-<id> 计算机", "metric_or_tradeoff": "E2B 公开模板提供 8 vCPU / 8 GiB（需设置 E2B_MAX_LIFETIME_SEC=3600），Agent37 限单次 exec 280 s 且空闲 5 分钟休眠仅计磁盘费；运行态凭证仍以明文存于沙盒环境，无法防住已沦陷代理进程外泄", "source_url": "https://labs.ycombinator.com/qm/agents.txt"}, {"layer_id": "multi_agent_topology", "pattern_id": "hierarchical_map_reduce", "system": "QM Swarms (Durable Agent Pools)", "entity": "YC Labs", "mechanism": "依托 Postgres durable-map 与 outbox 为每个 worker 分配空白沙盒与共享 forumSandboxId 看板计算机，通过 /v1/swarm 支持带 seq 去重、wake:false 邮箱与 goal 预算循环（token_cap/floor.minMs）的层级协作", "metric_or_tradeoff": "默认单 swarm 上限 16 代理、单轮 turnMs=900,000 ms，每次 outbox 扫描最多调节 16 个 swarm 且并发 4 槽位；worker 不继承父会话文件与命令审批授权，必须独立申请", "source_url": "https://github.com/yc-software/qm/blob/main/docs/swarms.md"}, {"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "QM Portal-Only Walls & Three-Tier Posture", "entity": "YC Labs", "mechanism": "将身份切换（Impersonation）与命令审批（Command-approval）硬隔离为仅 Web Portal 人类可达接口，配合 Strict/Auto/Dangerous 姿态、securityScreen（off/observe/enforce）及 7 天 npm 依赖冷静期", "metric_or_tradeoff": "彻底堵死提示词注入触发的自审批闭环；但 SECURITY.md 披露默认无内置命令策略规则且静态命令文本检查可被脚本编码绕过，属于纵深减速带而非硬沙盒边界", "source_url": "https://github.com/yc-software/qm/blob/main/SECURITY.md"}]
---

<a id="digest-465fda530b1949e0"></a>
# We Built An AI Coworker At YC That You Can Use For Free

2026-11-28 · YC Labs (Y Combinator) · GitHub yc-software/qm · 有来源缺口

[本地原件归档](../../../raw/465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412) · 固定材料版本 `digest-material-465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412@1` · [一手原站](https://labs.ycombinator.com/qm/) · [触发线索（Y Combinator）](https://www.youtube.com/watch?v=2e0fJekCBxk)

## 观点

- 观点：==YC 内部托管 50+ 代理遭遇治理碎片化后开源 QM，获 16,211 stars 与 2,017 forks==（服务端 v0.1.20、桌面端 0.1.7），但仅公开设计上限与安全限制，缺实测吞吐与留存数据。
- 定义：YC Labs 基于 MIT 协议开源的自托管团队级代理编排框架 QM（Quartermaster，仓库 yc-software/qm），以 Scope 隔离、Postgres 持久化队列与云端沙盒承接多人协作。
- 背景与归属：主源为 YC Labs 工程师 Josh France（Head of YC Labs）与 Regan Bell（MTS）2026-11-28 Full Stack 视频、官方文档站与 GitHub 仓库，文档推荐第三方托管商 Agent37。

## 旧范式痛点与工程基线对照

当编码与办公代理走出个人终端、进入数十人规模的日常协作环境时，单用户架构的治理短板会迅速暴露。YC 在内部实际托管超过 50 个 OpenClaw 风格的常驻代理实例后，直接遇到了配置碎片化、身份权限混杂、会话状态易失以及共享环境下的密钥泄露隐患。单人代理通常把记忆文件、外部连接器令牌与命令行执行权限放在同一台本地机器或孤立容器里，一旦多人共用 Slack 频道或共享工作区，既无法阻止 A 员工触发的代理误读 B 员工的私人凭据，也难以对模型调用成本按人和任务维度记账。

QM（Quartermaster）的工程切入点在于把代理编排重构为一套团队级状态控制面：上层统一收口组织身份、持久化队列与多端协作界面，中层通过严格的作用域边界切分个人记忆与公共技能，底层把工具执行下沉至按作用域隔离的云端持久化计算机与一次性凭证沙盒，并把高风险审批锁定在仅人类可达的网页入口。

## 身份、持久状态与前端协同层（Core + Postgres + Surfaces）

QM 的主控服务端采用 Node >=24.22.1 与 TypeScript（基于轻量级 Web 框架 Fastify）构建，底层依赖关系型数据库 Postgres（PostgreSQL，通过 `pg` 驱动与基于数据库实现的持久任务队列 `pg-boss`）存储会话记录、内置笔记记忆与异步任务状态。系统支持无数据库模式启动，但未接入 Postgres 时全部状态仅存于内存，服务重启即会丢失。

在交互界面层（Surfaces），QM 同时覆盖 Slack（基于官方框架 `@slack/bolt`）、Vite + Lit 构建的 Web UI 以及独立客户端 QM Desktop 0.1.7。为解决同一员工跨平台身份割裂的问题，系统引入 Principal Links（主体身份关联机制，将同一用户在不同系统中的账号映射到统一内部标识），把企业邮箱、Slack 账号与外部 IdP（身份提供商，负责统一登录认证的目录服务）合并为单一身份主体。在代理执行引擎上，QM 保持可插拔设计，默认采用 Pi（`@earendil-works/pi-ai` 与 `pi-coding-agent`），同时支持按需切换至 OpenCode、Codex 或 Claude Code 循环引擎。

## 作用域隔离、持久化沙盒与临时凭证计算机

为兼顾团队共享与个人隐私，QM 将运行边界划分为四类作用域（Scope，将用户、频道或项目的数据与执行权限框定在独立边界内的逻辑容器）：Personal（个人）、Channel/Group（频道或群组）、Project（项目）与 Organization（组织），默认全部处于 Isolated（严格隔离）模式。管理员或用户开启 Opt-in Open 后，可在指定边界内共享文件与技能脚本，但个人记忆库与原始密钥池始终禁止跨区流转。

在算力执行层，`src/sandbox/` 模块将控制面与底层容器或微虚拟机完全解耦，实现按 Scope 绑定的持久化云端计算机（Per-scope Sandbox）。初始化向导原生支持 Docker（监听 8082 端口）、Fly.io 与 AWS（基于 ARM64 架构的 ECS Fargate 容器与 Lambda MicroVM 微虚拟机）；源码与架构决策记录（ADRs）则进一步接入了 E2B（定制模板 `qm-sandbox` 配置 8 vCPU 与 8 GiB 内存，单实例最长存活参数 `E2B_MAX_LIFETIME_SEC=3600`）、Modal、Porter、Render、Sprites、smolmachines、云端沙盒托管商 Superserve 以及官方推荐的第三方托管商 Agent37（单次 `exec` 命令执行上限 280 s，空闲 5 分钟后自动休眠并仅计磁盘存储费用）。

在凭证安全处理上，QM 设计了两套关键的工程隔离路径。其一，当共享对话需要调用除 `AGENT_CREDENTIAL_TOKEN` 之外的个人凭据或外部连接器密钥时，Core 会强制把该次执行路由至回合级一次性 `scratch` 计算机（仅服务于单轮工具调用的临时隔离环境，回合结束即彻底销毁），防止明文凭证残留在共享磁盘上。其二，定时任务与 Webhook 触发的后台作业统一落入独立的 `job-<id>` 计算机中运行，执行期间跳过磁盘快照保存，并在结束后由后台清理进程 `reaper` 回收资源。

- 50+ 单用户常驻代理共用团队频道引发权限混杂与密钥泄露 → QM 划分四类 Scope 并把含个人凭据的共享调用路由至回合级一次性 `scratch` 计算机 → ==阻断明文凭证残留共享盘，但运行态内存明文与浏览器旁路尚未根治==。

## 多代理池（Swarms）与模型网关治理

针对复杂并行协作场景，`docs/swarms.md` 规定了多代理池（Swarms，由主控节点并行调度多个子代理分头执行子任务的协同机制）的默认资源边界：人工发起的 Swarm 默认上限为 16 个代理，单轮执行超时阈值 `turnMs=900,000 ms`（即 15 分钟），每轮消息发件箱（outbox）最多调度 16 个挂起任务，并由 4 个并发槽位进行流量调节。为防止状态污染与越权继承，每个子代理（worker）启动时都会获得一台全新空白沙盒，既不继承父代理的本地文件，也不继承父级已获得的审批权限，仅通过共享的 `forumSandboxId` 看板计算机交换阶段性产出。

- 多代理并行协作易触发状态污染与提示词注入自我审批 → Swarm 子代理启用全新空白沙盒（默认上限 16 代理、单轮 15 分钟）且审批锁死在人类 Web Portal → ==阻断越权继承与自我放行，但默认命令策略为空仍可被编码绕过==。

在模型路由与成本管控侧，内置的 ModelGateway（模型网关，统一代理多厂商大模型 API 请求并执行计费审计的中间层）兼容 LiteLLM 的 `/v1/models` 与 `/model_group/info` 接口，每 5 分钟自动刷新可用模型列表。网关会在每次上游请求中自动注入五类追踪标头：`x-qm-session-id`（会话标识）、经 HMAC-SHA256 算法生成的 32 位 `x-qm-actor` 哈希（脱敏后的触发人标识）、`x-qm-scope`（作用域）、`x-qm-origin`（触发来源）以及 `x-qm-purpose`（细分 16 类调用用途，涵盖 `turn`、`compaction`、`judge`、`security_screen`、`sandbox` 等），借此实现精细化预算归因与日、月消费封顶。模型后端同时兼容本地推理框架 Ollama 以及 OpenAI Ultrafast 档位（标价为基准 6x，在 2027-02-28 之前按 3x 计费）。

## 威胁模型、公开限制与横向对比

根据仓库 `SECURITY.md` 披露的安全模型，QM 提供三档安全姿态：Strict（每次工具调用均须人工审批）、Auto（默认档位，禁止访问内网私有地址，并对外部输入内容提供 `off`、`observe`、`enforce` 三档安全筛查）与 Dangerous（完全取消审批）。针对提示词注入攻击可能诱骗代理替自己放行的风险，QM 将身份冒用（Impersonation）与命令审批（Command-approval）接口锁死在仅人类可通过 Web Portal 访问的路径上，从机制上阻断代理自我审批。同时，仓库 `.npmrc` 配置了 `min-release-age=7`，强制要求所有 npm 新发布包经过 7 天冷静期以降低供应链投毒风险。

与此同时，官方文档坦承了四项尚未根治的安全软肋：默认安装下 Command policy 命令策略规则为空，且基于文本匹配的校验可被命令编码或先落盘脚本再执行的方式绕过；沙盒运行期间注入的凭证在内存或环境中仍以明文形态存在；Browser runner（无头浏览器执行器）会绕过常规命令审批链与出站 egress 代理；系统管理员在触发审计日志记录的前提下，无需二次同意即可读取会话原文。这些公开限制意味着，QM 现阶段适合在内部受控团队中自托管，尚不适合直接开放给高风险外部多租户环境。

| 框架或底座 | 架构与运行位置 | 在团队代理栈中的生态定位 | 相对 QM 的工程取舍与现状 |
| :--- | :--- | :--- | :--- |
| QM（YC Labs） | Postgres 状态面 + 按 Scope 隔离云端沙盒 | 团队级多端身份、预算网关与协作控制面 | 承接 50+ 团队治理，但引入云运维与凭证隔离复杂度 |
| Conductor / Melty Labs | macOS 本地 git worktree + APFS 写时复制 | 个人与小团队本地并行编码工作区 | 轻量免云端运维，Conductor Cloud 已于 2026-11-20 随 Meta 收购关停 |
| OpenClaw / Hermes | 单用户独立常驻实例 | 个人专属常驻代理运行时 | 部署直接，但 YC 实测 50+ 实例后出现严重治理碎片化 |
| E2B / Modal | 约 150 ms 级冷启动 MicroVM 与容器集群 | 底层弹性沙盒算力基础设施 | 专注安全执行底座，E2B 维护 `qm-sandbox` 与 `qm-core` 模板供 QM 上层调用 |

## 交叉核查与口径边界

本工作台核查确认，因 2026-11-28 Full Stack 视频字幕获取受阻，本文全部工程架构、参数上限与安全限制均交叉核验自 `labs.ycombinator.com/qm` 官方 `agents.txt`、`yc-software/qm` 源码、`docs/swarms.md` 与 `SECURITY.md`；仓库截至 2026-12-04 的公开资料未披露 YC 内部实测延迟、并发吞吐或外部客户留存指标。本工作台推断，50 人以上团队部署常驻代理必然走向 Postgres 持久状态、Scope 隔离沙盒与人类 Portal 审批墙的组合架构，但在明文运行态凭证、浏览器旁路与命令策略可绕过问题收敛前，QM 仅宜作为受控内网的自托管控制面使用。

---

## 原文摘录与一手信源存证

> In this episode of Full Stack, Josh France and Regan Bell of the YC Labs team walk through how they developed QM, YC’s open source multiplayer agent harness.
> — 原文摘录，文字段落 1；证据 `digest-material-465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412-excerpt-1@2`

一手材料：

- We Built An AI Coworker At YC That You Can Use For Free · Y Combinator · [原站](https://www.youtube.com/watch?v=2e0fJekCBxk) · [主体档案：Y Combinator](../entities/funds/Y%20Combinator.md) · [本地原件](../../../raw/465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412)
  材料版本 `digest-material-465fda530b1949e01628a38620bfe13f740f2b6350063e0f08c05d36e2098412@1`；获取方式 `tg_approved_rss_full_text`。
  > In this episode of Full Stack, Josh France and Regan Bell of the YC Labs team walk through how they developed QM, YC’s open source multiplayer agent harness. — 原文提取
- QM Official Documentation (agents.txt) · YC Labs (Y Combinator) · [原站](https://labs.ycombinator.com/qm/agents.txt) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d1bad1a5a6c6ab39bdd14ffa461ca3e59b1ed5b78320528da3dd4ca99c91b893)
  材料版本 `digest-material-d1bad1a5a6c6ab39bdd14ffa461ca3e59b1ed5b78320528da3dd4ca99c91b893@1`；获取方式 `http_full_text`。
  > All documentation pages from this site, in reading order. Linked external guides are references, not included in full. — 原文提取
  > QM gives every person and every shared room an always-on agent with its own computer, memory and schedule. Everyone's agent is isolated, rooms share theirs, and it all runs in your own cloud, in Slack and on the web. — 原文提取
- yc-software/qm README & Architecture · YC Labs (Y Combinator) · [原站](https://github.com/yc-software/qm) · [主体档案：YC Labs](../entities/companies/YC%20Labs.md) · [本地原件](../../../raw/b976a682536ffb885f605b87df82d3efb769bd03d88bd4a2fc048944fcb135b4)
  材料版本 `digest-material-b976a682536ffb885f605b87df82d3efb769bd03d88bd4a2fc048944fcb135b4@1`；获取方式 `http_full_text`。
  > A multiplayer agent harness for teams. In Slack and on the web.\<br\> Run it in your own cloud, with your own models and keys. — 原文提取
  > Most agents are designed like personal assistants. You can make one work for a whole team, but it quickly gets complex. QM is designed for teams. — 原文提取
- yc-software/qm SECURITY.md (Threat Model & Limitations) · YC Labs (Y Combinator) · [原站](https://github.com/yc-software/qm/blob/main/SECURITY.md) · [主体档案：YC Labs](../entities/companies/YC%20Labs.md) · [本地原件](../../../raw/21b88c1c4d22e780ceca28177cb8dc416649b446a17e744f0c018358fe46e366)
  材料版本 `digest-material-21b88c1c4d22e780ceca28177cb8dc416649b446a17e744f0c018358fe46e366@1`；获取方式 `http_full_text`。
  > QM is designed to isolate each person's data and activity by scope. — 原文提取
  > Please report suspected vulnerabilities privately through this repository's Security → Report a vulnerability flow. Do not open a public issue, discussion, or pull request with exploit details. — 原文提取
- yc-software/qm docs/swarms.md (Agent Swarms Spec) · YC Labs (Y Combinator) · [原站](https://github.com/yc-software/qm/blob/main/docs/swarms.md) · [主体档案：YC Labs](../entities/companies/YC%20Labs.md) · [本地原件](../../../raw/c2bb0728e056c730afde6fdbeec6a614b5f2bd08df55bd28b45bc97b5fc75afb)
  材料版本 `digest-material-c2bb0728e056c730afde6fdbeec6a614b5f2bd08df55bd28b45bc97b5fc75afb@1`；获取方式 `http_full_text`。
  > A swarm coordinates ordinary QM sessions. The initiating session is its root; workers have their own durable transcripts, runs, identity, and editable JSON character/context. — 原文提取
  > Sandbox resources are always on. Configure a sandbox backend with its required credentials and deployment-specific settings. — 原文提取

归属与范围：本次 YouTube 原视频字幕逐字稿受机器人/IP 校验阻断（已登记 unavailable 缺口），已完整抓回并归档 YC Labs 官方技术文档全集（labs.ycombinator.com/qm/agents.txt）、GitHub 开源主仓 README、SECURITY.md 威胁模型与 docs/swarms.md 多代理池规范，纠正此前自动摘要误标的 Bob McGrew / Lightcone 来源标签。

来源缺口：

- `unavailable`：YouTube 视频（2e0fJekCBxk）字幕逐字稿因 IP/机器人校验（Sign in to confirm you're not a bot）未能在本地抓回；核心技术机制与参数已由 YC Labs 官方文档全集（agents.txt）与 GitHub 源码仓库（yc-software/qm）一手穿透补全，讲者口述演示细节待后续人工或有 Cookie 环境补录。 [线索](https://www.youtube.com/watch?v=2e0fJekCBxk)
- `not_disclosed`：YC Labs 未在开源仓库或文档中披露内部 50+ 代理迁移 QM 后的延迟对比基准、月度 token/算力账单变化及外部企业真实生产留存指标。 [线索](https://github.com/yc-software/qm)

[返回赛道总览](../赛道总览.md#digest-465fda530b1949e0) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
