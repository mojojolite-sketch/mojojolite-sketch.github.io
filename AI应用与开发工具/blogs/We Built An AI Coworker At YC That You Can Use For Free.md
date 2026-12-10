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

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇解析 YC Labs 开源的自托管团队级多人协作代理编排框架 QM（Quartermaster，仓库 yc-software/qm，MIT 协议）。其将员工私密工作区、共享频道（Slack 与 Web/Desktop）及定时/Webhook 任务绑定至独立作用域（Scope），以 Postgres 持久化会话与队列，并将工具执行下沉至按 Scope 隔离的持久化云端计算机（Per-scope Sandbox，支持 Docker、Fly、AWS、E2B、Modal、Agent37 等），解决个人本地代理难以集中权限治理与多端协作的痛点。
- 背景与归属（口径与利益相关方披露）：一手主源为 Y Combinator 旗下 YC Labs 工程师 Josh France（Head of YC Labs）与 Regan Bell（Member of Technical Staff）2026-11-28 发布的 Full Stack 视频、官方文档站（labs.ycombinator.com/qm）及 GitHub 仓库。发布方兼任孵化器与开源维护者，兼顾开发者生态与自托管推广（文档推荐第三方托管商 Agent37）。视频字幕因机器人校验受阻，技术事实均核验自官方全量文档（agents.txt）、源码配置与 SECURITY.md。
- 核心实证与边界：截至 2026-12-04 仓库获 16,211 stars 与 2,017 forks（服务端 v0.1.20、桌面端 0.1.7）。YC 在内部托管 50+ 个 OpenClaw 风格代理遇治理瓶颈后自研 QM；但文档仅披露设计上限（单 Swarm 默认 16 代理、单轮 900,000 ms）与威胁模型限制（默认命令策略空规则且可绕过、沙盒运行态凭证为明文），未公开内部实测延迟、吞吐或外部客户留存。

### 架构拆解与工程控制点（核验自一手文档与源码）

1. 身份、持久状态与前端协同层（Core + Postgres + Surfaces）
   - 核心服务使用 Node >=24.22.1 与 TypeScript（Fastify），依赖 Postgres（pg 与 pg-boss 持久队列）存储会话、内置笔记记忆与任务状态；不启用 Postgres 时仅保留进程内存，重启即失。
   - 交互界面统一覆盖 Slack（@slack/bolt 进程内插件）、Vite + Lit 构建的 Web UI 及桌面端（QM Desktop 0.1.7），通过 Principal Links 合并同一员工的邮箱、Slack 与外部 IdP 身份，并支持在组织配置下对同一核心切换 Pi（默认 @earendil-works/pi-ai / pi-coding-agent）、OpenCode、Codex 或 Claude Code 等循环引擎。

2. 作用域隔离、持久化沙盒与临时凭证计算机
   - QM 划分 Personal、Channel/Group、Project、Organization 四类 Scope，默认采用 Isolated 策略。开启 Opt-in 的 Open 共享模式后，个人自愿共享的文件与技能可在共享频道被调用，但个人记忆与原始密钥池绝不跨区暴露。
   - 沙盒接口（src/sandbox/）解耦底层算力：部署向导原生支持 Docker（本地端口 8082）、Fly.io（Fly Machines）与 AWS（ARM64 ECS Fargate + Lambda MicroVM）；代码层及 ADRs 同时接入 E2B（公开模板 qm-sandbox 标配 8 vCPU / 8 GiB，需配 E2B_MAX_LIFETIME_SEC=3600 适配 1 小时套餐上限）、Modal、Porter、Render、Sprites、smolmachines、Superserve 与 Agent37（单次 exec 限 280 s，空闲 5 分钟休眠仅计磁盘费）。
   - 本工作台核查发现一个关键工程隔离设计：当共享对话中的命令需要调用非组织托管代理服务（AGENT_CREDENTIAL_TOKEN）之外的个人或连接器凭证时，Core 会将该命令强制路由至回合级一次性 scratch 计算机（回合结束销毁），后台任务则落入独立 job-<id> 计算机（跳过快照并在结束时由 reaper 清理），防止明文凭证残留进共享工作区磁盘。

3. 多代理池（Swarms）与模型网关治理
   - 依据 docs/swarms.md，人工发起的 Swarm 默认限制上限 16 个代理、单轮默认 turnMs=900,000 ms，每轮 outbox 扫描最多调度 16 个挂起任务并由 4 槽位并发调节资源；每个 worker 获得全新空白沙盒（不继承父会话文件与命令审批授权），同时共享一块 forumSandboxId 看板计算机。
   - 经 ModelGateway（支持 LiteLLM 的 /v1/models 与 /model_group/info 端点，每 5 分钟刷新目录）路由推理时，Core 自动注入 x-qm-session-id、HMAC-SHA256 匿名化的 32 位 x-qm-actor 哈希、x-qm-scope、x-qm-origin 与 x-qm-purpose（含 turn、compaction、judge、security_screen、sandbox 等 16 类用途）实现细粒度预算归因与日/月花费封顶，并支持 OpenAI Ultrafast（6x 标价，2027-02-28 前按 3x 计费）及 Ollama 本地模型。

4. 威胁模型与公开限制（依据 SECURITY.md 自述）
   - 姿态分级与不可越权墙：提供 Strict（每次工具调用均需人工审批）、Auto（默认，禁私网访问并按 off/observe/enforce 筛查外部内容）与 Dangerous（无审批停顿）。QM 刻意将「身份冒充（Impersonation）」与「命令审批（Command-approval）」锁死为仅 Web Portal 人类可达，未向 Agent 开放自调用接口，阻断注入攻击触发的自审批循环。
   - 自述软肋（不可等同零信任边界）：SECURITY.md 坦承默认不自带任何 Command policy 规则且文本匹配可被编码或落盘脚本绕过；沙盒内环境变量/文件携带的凭证在进程运行期仍是明文；Browser runner 动作不经过核心命令审批与 egress 代理；组织管理员在审计日志记录下可免用户二次同意直接读取聊天与模型请求原文。同时 .npmrc 通过 min-release-age=7 强制 npm 新包 7 天冷静期以缓解供应链投毒。

### 横向对比

- 对比本地桌面多 Agent 编排器（Conductor / Melty Labs）：Conductor 通过 macOS 本地 git worktree 与 APFS 写时复制解决单机多分支并行编码冲突（其云端版本 Conductor Cloud 已于 2026-11-20 随 Meta 收购关停）；QM 则将战线前移至团队持久化基础设施，以 Postgres + 云端 MicroVM/容器把个人助手与频道协作统一起来，但也因此引入云主机运维与凭证托管复杂度。
- 对比单人常驻代理（OpenClaw / Hermes）与云端 MicroVM 原生厂商（E2B / Modal）：OpenClaw 面向单用户且在团队规模化托管时（YC 自身测试 50+ 实例）引发配置与权限碎片化；E2B 与 Modal 提供底层 150 ms 级 MicroVM/无服务器容器算力底座（E2B 亦直接为 QM 维护 qm-sandbox 与 qm-core 模板），而 QM 占据的是其上层的组织身份映射、预算网关与 Slack/Web 会话状态控制面。本工作台推断，当企业同时使用多家模型网关与多类沙盒供应商时，类似 QM 的轻量控制面与网关归因层将决定可审计性与成本上限，但其自身安全仍重度依赖底层容器强隔离与外部网络策略。

### 核心观点

- ==观点==：本工作台核查认为，YC Labs 开源 QM 的产业信号不在于又推出一款聊天机器人前端，而在于验证了「50 人以上团队运行常驻 Agent 必须从单机本地工具转向 Postgres 状态层 + 按 Scope 隔离的持久化沙盒 + Portal 硬隔离审批墙」的工程收敛路径；但其 SECURITY.md 揭示的明文凭证、浏览器旁路与可绕过命令策略表明，开源多租户 Agent 框架目前仅适合组织内部受控团队自托管，尚不具备对外公开多租户安全边界（判断归属：本工作台基于 yc-software/qm 一手文档与源码）。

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
  > \*\*A multiplayer agent harness for teams. In Slack and on the web.\*\*\<br\> Run it in your own cloud, with your own models and keys. — 原文提取
  > Most agents are designed like personal assistants. You can make one work for a whole team, but it quickly gets complex. QM is designed for teams. — 原文提取
- yc-software/qm SECURITY.md (Threat Model & Limitations) · YC Labs (Y Combinator) · [原站](https://github.com/yc-software/qm/blob/main/SECURITY.md) · [主体档案：YC Labs](../entities/companies/YC%20Labs.md) · [本地原件](../../../raw/21b88c1c4d22e780ceca28177cb8dc416649b446a17e744f0c018358fe46e366)
  材料版本 `digest-material-21b88c1c4d22e780ceca28177cb8dc416649b446a17e744f0c018358fe46e366@1`；获取方式 `http_full_text`。
  > QM is designed to isolate each person's data and activity by scope. — 原文提取
  > Please report suspected vulnerabilities privately through this repository's \*\*Security → Report a vulnerability\*\* flow. Do not open a public issue, discussion, or pull request with exploit details. — 原文提取
- yc-software/qm docs/swarms.md (Agent Swarms Spec) · YC Labs (Y Combinator) · [原站](https://github.com/yc-software/qm/blob/main/docs/swarms.md) · [主体档案：YC Labs](../entities/companies/YC%20Labs.md) · [本地原件](../../../raw/c2bb0728e056c730afde6fdbeec6a614b5f2bd08df55bd28b45bc97b5fc75afb)
  材料版本 `digest-material-c2bb0728e056c730afde6fdbeec6a614b5f2bd08df55bd28b45bc97b5fc75afb@1`；获取方式 `http_full_text`。
  > A swarm coordinates ordinary QM sessions. The initiating session is its root; workers have their own durable transcripts, runs, identity, and editable JSON character/context. — 原文提取
  > Sandbox resources are always on. Configure a sandbox backend with its required credentials and deployment-specific settings. — 原文提取

归属与范围：本次 YouTube 原视频字幕逐字稿受机器人/IP 校验阻断（已登记 unavailable 缺口），已完整抓回并归档 YC Labs 官方技术文档全集（labs.ycombinator.com/qm/agents.txt）、GitHub 开源主仓 README、SECURITY.md 威胁模型与 docs/swarms.md 多代理池规范，纠正此前自动摘要误标的 Bob McGrew / Lightcone 来源标签。

来源缺口：

- `unavailable`：YouTube 视频（2e0fJekCBxk）字幕逐字稿因 IP/机器人校验（Sign in to confirm you're not a bot）未能在本地抓回；核心技术机制与参数已由 YC Labs 官方文档全集（agents.txt）与 GitHub 源码仓库（yc-software/qm）一手穿透补全，讲者口述演示细节待后续人工或有 Cookie 环境补录。 [线索](https://www.youtube.com/watch?v=2e0fJekCBxk)
- `not_disclosed`：YC Labs 未在开源仓库或文档中披露内部 50+ 代理迁移 QM 后的延迟对比基准、月度 token/算力账单变化及外部企业真实生产留存指标。 [线索](https://github.com/yc-software/qm)

[返回赛道总览](../赛道总览.md#digest-465fda530b1949e0) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
