---
title: "Meta收购Conductor：AI编程的下一场竞争，是让多个Agent一起干活"
type: blog_digest
sector: "AI应用与开发工具"
source: "Conductor (Melty Labs) · Meta · Nutanix · Cloudflare · Akamai · AMD"
published_at: "2026-11-05"
raw_sha256: "41f4e81b9b058fbe2a476d37c1d7f8fea1f6a2824a916d935a568ef83699a7c9"
material_version: "digest-material-41f4e81b9b058fbe2a476d37c1d7f8fea1f6a2824a916d935a568ef83699a7c9@1"
origin_url: "https://conductor.build/"
trigger_source: "赛博译栈"
trigger_url: "https://mp.weixin.qq.com/s/1A7o_47IPqNEAackmt7YFw"
user_comments: "所以是个沙盒？类似mersor之前也收购了一个多并发沙盒，沙盒/虚拟机技术的需求好像浮现了出来，i.e. Agent越多对CPU的需求越高，CPU的线程依赖沙盒拆分，不然就会导致之前Muse的用户访问到了别人的数据，所以沙盒技术也变得重要，但是我之前看沙盒/虚拟机，好像只有Broadcom收购了VMware这个消息（当然我很看好broadcom，但是虚拟机业务对broadcom来说太小了），还有别的相关公司吗？"
status: "completed"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["沙盒、推理与状态基建"]
topic_confidence: 0.5838
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "local_git_worktree", "system": "Conductor (Melty Labs)", "entity": "Conductor (Melty Labs)", "mechanism": "本地桌面端以 git worktree 目录隔离编排多个编码 Agent 并发开发", "metric_or_tradeoff": "纯本地编排易被原厂内化，2026-11-04 被 Meta 收购并关停独立云", "source_url": "https://conductor.build/"}, {"layer_id": "sandbox_isolation", "pattern_id": "cloud_microvm_sandbox", "system": "Meta Muse / Daytona / E2B", "entity": "Meta", "mechanism": "多并发编码代理安全边界由本地 worktree 升级为云端 MicroVM 快照隔离以防跨租户越权", "metric_or_tradeoff": "Daytona B 轮融 6,000 万美元达 10 亿美元估值", "source_url": "https://conductor.build/"}]
---

<a id="digest-41f4e81b9b058fbe"></a>
# Meta收购Conductor：AI编程的下一场竞争，是让多个Agent一起干活

2026-11-05 · Conductor (Melty Labs) · Meta · Nutanix · Cloudflare · Akamai · AMD · 已整理

[本地原件归档](../../../raw/41f4e81b9b058fbe2a476d37c1d7f8fea1f6a2824a916d935a568ef83699a7c9) · 固定材料版本 `digest-material-41f4e81b9b058fbe2a476d37c1d7f8fea1f6a2824a916d935a568ef83699a7c9@1` · [一手原站](https://conductor.build/) · [触发线索（赛博译栈）](https://mp.weixin.qq.com/s/1A7o_47IPqNEAackmt7YFw)

> [!IMPORTANT]
> 用户关注点（TG）：所以是个沙盒？类似mersor之前也收购了一个多并发沙盒，沙盒/虚拟机技术的需求好像浮现了出来，i.e. Agent越多对CPU的需求越高，CPU的线程依赖沙盒拆分，不然就会导致之前Muse的用户访问到了别人的数据，所以沙盒技术也变得重要，但是我之前看沙盒/虚拟机，好像只有Broadcom收购了VMware这个消息（当然我很看好broadcom，但是虚拟机业务对broadcom来说太小了），还有别的相关公司吗？

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==Conductor (Melty Labs) 与多 Agent 沙盒基建是什么（核心定义）==：[Conductor](https://conductor.build/) 是由 Melty Labs 开发的本地 macOS 多 Agent 编排客户端，通过为并发编码实例分配独立 `git worktree` 与 APFS 写时复制目录来避免本地文件覆盖冲突；当多 Agent 协同从本地桌面延伸至多租户云端后台执行时，运行底座从目录级调度切换为硬件隔离 MicroVM（KVM / AWS Firecracker）或轻量化 WebAssembly 沙盒，以承接高并发全 CPU 执行与跨用户状态隔离。
- 背景与归属：本文主线依据 [Conductor (Melty Labs)](https://conductor.build/) 2026-11-04 官方并购与 Conductor Cloud 停服公告、Meta Superintelligence Labs (MSL) 团队并入披露、Meta Muse 安全漏洞报告（CVE-2026-53359 与被动 DNS 会话泄露）、Mercor / Together AI / SpaceX (xAI) / Anthropic 相关并购与合约披露，以及 Nutanix (FY25/FY26)、[Cloudflare](https://www.cloudflare.com/) (2026Q3)、Akamai (2026Q2/8-K)、Fastly (2026Q2)、AMD (Mercury Research 2025Q4–2026Q1) 与私募沙盒公司 E2B、Modal、Daytona 的公开一手档案交叉核查整理。
- 核心实证与边界：Meta 已确认收购 Conductor 并将联合创始人 Charlie Holtz (CEO) 与 Jackson de Campos (CTO) 团队并入 MSL（向 Alexandr Wang 与 Nat Friedman 汇报），Conductor Cloud 将于 2026-11-20 永久关停；商业与数据边界在于，双方未公开本次收购的现金/股票对价、留任激励（Earn-out）条款及被收购前付费席位数与 MRR，且 Cloudflare（2026Q3 总营收 \$782.5M）与 Akamai（2026Q2 CIS 营收 \$99.3M）财报均未单独拆分披露 Agent Sandbox / Containers 子产品线的独立收入与分项毛利率。

> 口径与利益披露：本档案整合被并购方官方公告、安全披露报告、上市公司财报与投融资公开记录，不构成对单家公司未拆分沙盒业务收入的独立审计；涉及公司商业化收益与资本开支预测均引自各自公开指引与签约公告。

<!-- primary-visual-gallery:begin -->
![原站图表 · Conductor app showing collaborative agent chats and a changes panel](assets/auto_web_41f4e81b_fig1.webp)
![原站图表 · Conductor app showing collaborative agent chats and a changes panel](assets/auto_web_41f4e81b_fig2.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. Conductor 并购时间线与产品架构：本地 `git worktree` 与云端沙盒的分界

- 团队演进与并购落地：Melty Labs 源自 Y Combinator S24（最初为开源 AI 编辑器 Melty，2025 年夏季转向多 Agent 编排），2026 年 3 月完成 Spark Capital 与 Matrix Partners 联合领投的 \$22M Series A 融资；2026-11-04 [Meta Platforms (NASDAQ: META) 宣布收购 Conductor](https://conductor.build/)，团队并入 Meta Superintelligence Labs (MSL)，参与构建下一代多 Agent 开发者界面与 Muse Code。
- 官方停服与迁移节奏：2026-11-04 起停止新用户注册、应用下载与 Pro 套餐升级（现有活跃用户过渡期内免费使用）；2026-11-13 起 Conductor Cloud 转为只读模式用于数据导出，并向在期付费用户按比例退款；2026-11-20 起 Conductor Cloud 永久关停并清理云端工作区数据；本地 macOS 桌面应用继续接收模型更新与关键缺陷修复至 2027 年初。
- 本地桌面端物理机制（非虚拟机沙盒）：当开发者同时分派 5 至 10 个并发任务给 Anthropic Claude Code、OpenAI Codex 或 Cursor 时，Conductor 在本地磁盘为每个 Agent 实例创建独立的 `git worktree` 与分支，结合 APFS Copy-on-Write 机制避免多实例同时写入同一工作目录或争夺 `.git/index.lock`，并在统一 GUI 中提供终端监控、diff 审查与 PR 合并。由于 `git worktree` 仅隔离文件系统路径，所有进程仍共享宿主机 macOS XNU 内核、`~/.ssh` 与 `~/.aws` 等本地环境变量、API 密钥、网络栈与本地 CPU/RAM，10 个 Agent 并发跑 `cargo test`、`npm build` 或 `pytest` 会迅速打满笔记本 CPU 线程与内存。
- 云端并发为何转向 MicroVM：在多租户云端环境（如 Conductor 原规划的 Conductor Cloud 及面向超 1,000 万用户的 Meta Muse / Muse Code），共享内核容器与目录级隔离无法抵御越权执行与侧信道风险，每个并发 Agent 分支需封装进具备独立客体内核、虚拟网卡与写时复制根文件系统的 MicroVM（KVM / AWS Firecracker）或能力受限的 WebAssembly / gVisor 沙盒。

#### 2. Meta Muse 隔离事故与前沿 AI 实验室多并发沙盒并购

- Meta Muse 三起隔离与越权事件（2026 年 8 月至 10 月）：
  1) KVM 沙盒逃逸（Januscape，CVE-2026-53359，2026 年 8–9 月）：Muse 云端实例运行于 KVM 容器中；上线前内部红队测试发现 Linux 内核影子 MMU 漏洞（CVE-2026-53359），被诱导或攻破的 Agent 可借此逃逸 KVM 客体沙盒并横向进入 Meta 内部生产网络与数据库，迫使团队紧急加固。
  2) macOS 本地听写端点劫持（2026 年 9 月）：安全研究员 Patrick Wardle 披露本地 macOS 客户端暴露未鉴权配置参数 `endo_voyager_dictation_endpoint`，本地恶意进程可借此重定向语音与 Agent 流量、窃取鉴权令牌并接管 Muse 的本地文件、邮件与日历权限。
  3) 会话分享与被动 DNS 跨用户泄露（2026 年 10 月）：Muse 的 Conversation Sharing 功能将用户会话标题与共享状态标识符嵌入 DNS 子域名及可索引转录 URL，导致外部人员可通过公开被动 DNS 日志与分享链接检索数千名其他用户的私人会话、企业代码评审与机密笔记，Meta 随后紧急下线会话分享功能。
- 前沿机构的多并发沙盒与运行时并购动向（2024.12–2026.11）：
  - Mercor (`mercor.com`)：2026 年 7 月收购多并发强化学习（RL）仿真沙盒 Deeptune（此前 2026 年 2 月收购 Sepal AI），为数千个并发 Agent 复制隔离的企业软件状态栈（电子表格、CRM 队列、代码库与内部终端）以提供可验证奖励信号；Mercor CEO Brendan Foody 亦于 2026 年 10 月参投 Daytona 的 \$60M Series B。
  - Together AI：2024 年 12 月收购 CodeSandbox，将其 Firecracker MicroVM 内存快照分叉技术（`vm.fork()`）接入 Together Inference Cloud，通过写时复制内存页在毫秒级将已预加载数 GB 依赖与仓库状态的父级环境克隆为数十至数百个并发子 MicroVM。
  - SpaceX / xAI 与 Anysphere (Cursor)：SpaceX（与 xAI 合并后）于 2026 年 6 月宣布、2026Q3 完成 \$60B 全股票收购 Anysphere (Cursor)；Cursor 的 Background Agents 为每项异步研发任务启动一次性隔离远程 VM，在独立分支运行编译与测试套件后返回 Pull Request。
  - Anthropic：2025 年 12 月在 Claude Code ARR 突破 \$1B 之际收购 Jarred Sumner 创立的 Zig 高性能运行时 Bun，掌握本地与云端执行运行时；2026 年 9 月与 Akamai 签署 7 年 \$11.6B 专用 CPU 算力协议（预计 2028 年底贡献 \$1.7B 年化收入运行率，对应 2026–2028 年 \$5.5B 项目 CapEx），专门承接容器化代码执行、Claude Code 云端沙盒、Cowork 循环与数据预处理等全 CPU（all-CPU）负载。

#### 3. 虚拟化、MicroVM 沙盒与服务器 CPU 公私募产业版图

- Broadcom (`NASDAQ: AVGO`) / VMware 错失 Agent 沙盒周期的结构原因：一方面存在体量稀释，VMware Cloud Foundation (VCF) 所属基础设施软件板块在 FY2025 营收 \$27.0B（占 Broadcom 总营收 \$63.9B 的约 42%），但随定制 AI ASIC (XPU) 与 Tomahawk 以太网交换芯片收入由 FY25 约 \$20B 升至 FY26E 约 \$58B，软件板块在 Q3 FY26（\$8.75B）占总营收比重降至约 30%，Q4 FY26 指引降至 25% 以下；另一方面存在架构代差，VMware ESXi / vSphere 面向启动耗时 30–120 秒、多 GB 客体镜像、按年按核心锁定的长周期企业虚机（如 Oracle DB、SAP ERP），而自主 Agent 需要启动低于 150 ms、内存分叉 2–10 ms、单实例额外开销低于 5–128 MB、生命周期仅 5 秒至 30 分钟且按毫秒计费的瞬态 MicroVM。
- 公募市场四大核心受益方向：
  1) 企业虚拟化替代纯标的：
     - Nutanix (`NASDAQ: NTNX`，财年截至 7 月 31 日）：FY2025 ARR 达 \$2.22B（同比 +17%），总营收约 \$2.48B（Q4 FY25 为 \$653.3M，同比 +19%），自由现金流（FCF）\$750.2M（同比 +26%），Rule of 40 为 48；FY2026 ARR 升至 \$2.55B（同比 +16%），全年营收 \$2.854B（同比 +12%，Q4 FY26 创纪录达 \$757.1M），全年 FCF 达 \$841M（利润率约 29.5%），Non-GAAP 毛利率 >85%，Rule of 40 为 42（连续第三年超过 40）。FY26 新增客户超 3,000 家（总客户超 32,000 家），原生 KVM 管理程序 AHV 采用率达 92%，并依托 Cisco 与 Dell 渠道联盟承接 VMware 涨价迁移客户。
     - IBM / Red Hat (`NYSE: IBM`)：通过 Red Hat OpenShift Virtualization (KubeVirt) 承接企业虚机迁移，并通过 `libkrun` 与 Kata Containers 推进超轻量 KVM MicroVM 容器运行时。
  2) 边缘 MicroVM 与 WebAssembly 沙盒云：
     - [Cloudflare (`NYSE: NET`)](https://www.cloudflare.com/)：结合冷启动 <5 ms 的 V8 Isolates (Workers)、单 Agent 状态协调器 Durable Objects 以及基于 Firecracker MicroVM 的 Containers / `@cloudflare/sandbox`（覆盖 340+ 城市）；2026Q3（2026-11-05 披露）营收达 \$782.5M（同比 +39%），年化运行率首次突破 \$3.0B（高于 2026Q2 的 \$696.1M/+36% 与 2025 全年的 \$2,167.9M/+29.8%）。
     - Akamai Technologies (`NASDAQ: AKAM`)：继 2022 年 \$900M 收购 Linode 后，于 2025 年 12 月收购无服务器 WebAssembly 先驱 Fermyon（CNCF Sandbox 项目 Spin 创建者，实现亚毫秒级 Wasm 沙盒实例化），并于 2026-10-27 推出 Akamai Inference & Agent Execution Sandbox (Beta)；叠加 Anthropic 7 年 \$11.6B 专用 CPU 大单，2026Q2 云基础设施服务（CIS）营收同比增长 39% 至 \$99.3M（FY25 公司总营收 \$4,208.2M）。
     - Fastly (`NYSE: FSLY`)：基于 Bytecode Alliance Wasmtime 运行微秒级启动的 Fastly Compute Wasm 沙盒，2026Q2 营收 \$183.3M（同比 +23%）。
     - DigitalOcean (`NYSE: DOCN`)：面向中小开发团队提供高毛利 CPU Droplets 与托管容器沙盒。
  3) 高密度机密服务器 CPU 芯片：
     - AMD (`NASDAQ: AMD`)：第 5 代 EPYC Turin (Zen 5 / Zen 5c，如 EPYC 9965) 单插槽提供高达 192 核 / 384 线程，并通过硬件级 SEV-SNP（安全加密虚拟化-安全嵌套分页）在硅片内存控制器中为每个 MicroVM 分配独立 AES 密钥加密内存页，防止跨租户与管理程序窥探；据 Mercury Research 数据，AMD 全球服务器 CPU 营收份额从 2025Q4 的 41.3% 跃升至 2026Q1 的 46.2%（覆盖 AWS、Google Cloud C4D/N4D 与 Azure 等超 540 种云实例类型）。
     - ARM (`NASDAQ: ARM`)：为 AWS Graviton4、Google Axion 与 Microsoft Azure Cobalt 100 等超大规模高核数自研 CPU 提供架构底座，适配容器与 Firecracker 集群的高密度 vCPU 切分。
- 私募 AI 原生沙盒领跑者：
  - [E2B](https://e2b.dev/)：基于 AWS Firecracker MicroVM 的开源云运行时，冷启动约 150 ms、支持最长 24 小时会话持久化，2025 年 7 月完成 Insight Partners 领投的 \$21M Series A（总融资约 \$32M–\$35M），服务 Perplexity、Hugging Face、Manus 与 Lindy。
  - [Modal](https://modal.com/)：由 Erik Bernhardsson 创立，自研 Rust 容器运行时与内容寻址文件系统支持亚秒级拉起数万并发 CPU/GPU 沙盒；2025 年 9 月完成 \$87M Series B（估值 \$1.1B），2026 年 10 月完成 Accel 领投的 \$750M Series D（投后估值 \$15.75B），ARR 已突破 \$1B。
  - [Daytona](https://www.daytona.io/)：转型专注低于 100 ms 启动的 AI Agent Sandboxes，2026 年 10 月完成 FirstMark 领投的 \$60M Series B，跻身 \$1.0B 独角兽（累计融资 \$91M）。
  - Together AI (`CodeSandbox`)、Morph (`Infinibranch`)、Fly.io (`Sprites`) 与 Browserbase：围绕内存快照即时分叉（Instant VM Forking）与无头浏览器隔离，服务多分支搜索编码与网页 Agent 场景。

### 横向对比

| 隔离层级 / 代表方案 | 核心技术原语 | 冷启动与开销指标 | 物理隔离与安全边界 | 代表商业化主体与关键规模数据 |
| --- | --- | --- | --- | --- |
| 本地工作区编排 (Conductor 桌面端) | `git worktree` + APFS CoW | 毫秒级目录创建，共享本地 CPU/RAM | 仅目录隔离，共享 XNU 内核与 `~/.ssh` / API 令牌 | Melty Labs（\$22M A 轮后并入 Meta MSL，云端 11.20 停服） |
| 企业重型虚机 (VMware VCF / Nutanix AHV) | ESXi / KVM 企业级 Hypervisor | 30–120 秒启动，多 GB 镜像，按年按核授权 | 强硬件隔离，适合长周期数据库与 ERP | AVGO 软件 FY26Q3 占比降至约 30%；NTNX FY26 ARR \$2.55B (+16%)，AHV 占比 92% |
| 云端 MicroVM 沙盒 (E2B / Firecracker / CodeSandbox) | KVM / AWS Firecracker + 内存快照 `vm.fork()` | 冷启动约 150 ms（Daytona <100 ms），开销 <5–128 MB | 独立客体内核与虚拟网卡（需防范如 CVE-2026-53359 的 MMU 逃逸） | E2B（\$21M A 轮）、Daytona（\$1.0B 估值）、Modal（\$15.75B 估值，ARR >\$1B） |
| 边缘 Wasm / 混合隔离云 (Cloudflare / Akamai / Fastly) | V8 Isolates / Wasmtime / Spin + Firecracker | Isolates <5 ms，Wasm 亚毫秒至微秒级实例化 | 能力受限沙盒 + 边缘高密调度，叠加 SEV-SNP 加密 | NET 26Q3 \$782.5M (+39%)；AKAM 获 Anthropic 7 年 \$11.6B CPU 合约；AMD 服务器份额 46.2% |

### 核心观点

- ==观点==：本工作台推断，多 Agent 并发编码把「本地多分支调度」与「云端硬件级沙盒执行」撕裂为两层独立市场：Conductor 本地客户端用 `git worktree` 解决的是开发机上的 Git 锁与目录冲突，无法替代云端多租户所需的 MicroVM 与内存加密隔离，这解释了 Meta 为何在收购 Conductor 的同时直接关停其云端产品并把团队并入 MSL；而在资本市场映射上，传统企业虚机底座（Broadcom/VMware）既受 AI 芯片分母稀释（软件占比由 42% 降至 <25%），又受限于数十秒冷启动而难以承接毫秒级瞬态 Agent 算力，并发执行对线程密度与租户隔离的刚性需求正直接流向高核数机密计算 CPU（AMD EPYC Turin SEV-SNP、ARM 定制服务器芯片）以及具备 Firecracker / Wasm 运行时能力的边缘与专用云基建（Cloudflare、Akamai、Modal、E2B、Daytona）。

---

## 原文摘录与一手信源存证

> 开发者可以为同一个代码库创建多个相互隔离的工作空间，同时启动多个AI编程Agent，让它们并行处理不同任务，最后由人来审查、合并代码。Conductor自己不做Agent，它调用的Agent来自Anthropic、OpenAI等头部实验室。
> — 原文摘录，文字段落 1；证据 `digest-material-41f4e81b9b058fbe2a476d37c1d7f8fea1f6a2824a916d935a568ef83699a7c9-excerpt-1@1`

> 一个项目有前端、后端、测试、文档、基础设施配置。让人一个一个和Agent对话，效率还是被人的注意力限制住。Conductor的思路是：为同一个代码库创建多个隔离副本，让Agent并行处理不同任务，人从“写代码”变成“审代码”。
> — 原文摘录，文字段落 2；证据 `digest-material-41f4e81b9b058fbe2a476d37c1d7f8fea1f6a2824a916d935a568ef83699a7c9-excerpt-2@1`

一手材料：

- Meta Acquisition of Conductor (Melty Labs), Multi-Agent Sandbox Architecture (Git Worktree vs. Firecracker MicroVM), Meta Muse Isolation Vulnerabilities & Public/Private Virtualization Investment Dossier · Conductor (Melty Labs) · Nutanix / Cloudflare / Akamai / AMD / E2B / Modal 一手披露与本工作台核查档案 · [原站](https://conductor.build/) · [主体档案：Akamai](../entities/companies/Akamai.md) / [主体档案：AMD](../entities/companies/AMD.md) / [主体档案：Cloudflare](../entities/companies/Cloudflare.md) · [本地原件](../../../raw/bebb215d4b2860668c5d05a7f83025efbf2f250fe2875be3420b749860326716)
  材料版本 `digest-material-bebb215d4b2860668c5d05a7f83025efbf2f250fe2875be3420b749860326716@1`；获取方式 `web_search_grounded_dossier`。
  > # Primary Source Dossier: Meta's Acquisition of Conductor (Melty Labs), Multi-Agent Sandbox Architecture (Git Worktree vs. — 原文提取
  > ### 1.1 Corporate & Financing Profile - \*\*Product & Domain\*\*: Conductor (\`https://conductor.build/\`), developed by \*\*Melty Labs, Inc.\*\* (originally incubated in \*\*Y Combinator S24\*\* as an open-source AI code editor Melty before pivoting in summer 2025 to multi-agent orchestration). — 原文提取

归属与范围：完成《Meta收购Conductor：AI编程的下一场竞争，是让多个Agent一起干活》的一手穿透复核与 Agent 沙盒/虚拟化/Server CPU 一二级市场全景研究：（1）核实 Melty Labs (Conductor, YC S24, Charlie Holtz & Jackson de Campos) 2026年3月 \$22M A轮（Spark/Matrix）及 2026年11月4日被 Meta Superintelligence Labs（Alexandr Wang / Nat Friedman）收购、11月13日只读、11月20日关停 Conductor Cloud 的完整时间线，厘清其本地 macOS 客户端基于 git worktree 目录隔离而非内核虚拟机的架构本质；（2）还原 Mercor 2026年7月收购多并发 RL 仿真软件沙盒 Deeptune（及 CEO 参投 Daytona \$60M B轮）、Together AI 收购 CodeSandbox（Firecracker 毫秒级内存快照分叉）、SpaceX/xAI \$60B 收购 Cursor (Anysphere) 及 Meta Muse 2026年8–10月三连安全事故（KVM 逃逸漏洞 CVE-2026-53359 Januscape、macOS 端点劫持、10月子域名被动 DNS 会话泄露导致用户访问他人数据）；（3）从 GPU 毫秒级脉冲 vs CPU 秒/分钟级编译测试占空比剪刀差拆解为何并发 Agent 推爆 Server CPU 与 MicroVM 沙盒，并构建涵盖 Nutanix (NTNX)、Cloudflare (NET)、Akamai (AKAM)、AMD (AMD EPYC Turin SEV-SNP) 及 Modal (\$15.75B)、Daytona (\$1.0B)、E2B 的一二级市场全景投资地图。

来源缺口：

- `not_disclosed`：Meta 收购 Conductor (Melty Labs) 的具体交易对价（现金与股票配比）、留任期激励（Earn-out）条款，以及 Conductor 在被收购前夕的精确付费席位数与月度经常性收入（MRR）均未由双方公开披露。 [线索](https://conductor.build/)
- `not_disclosed`：Cloudflare (NYSE: NET) 2026Q3 财报（总营收 USD 782.5M）与 Akamai (NASDAQ: AKAM) 2026Q2 财报（CIS 营收 USD 99.3M）均未单独拆分披露其 Agent Sandbox / Containers / Workers AI 子产品线的独立收入金额与分项毛利率。 [线索](https://www.cloudflare.com/)
- `unverified_claim`：实体关系入库跳过 (Meta --acquired--\> Conductor (Melty Labs))：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `unverified_claim`：实体关系入库跳过 (Charlie Holtz --founded--\> Conductor (Melty Labs))：human\_certified 边受只补不盖锁保护，自动流程不得覆盖

[返回赛道总览](../赛道总览.md#digest-41f4e81b9b058fbe) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
