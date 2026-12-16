# Daytona

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：专注亚百毫秒级（\<100ms）AI Agent 专用代码执行沙盒基础设施，2026年10月完成 FirstMark 领投的 6,000 万美元 B 轮融资，估值达 10 亿美元跻身独角兽。
- 关联账号与官方入口：
  - Official Site（Daytona）：[机构／作者主页](https://www.daytona.io/) · 登记对象 `digest-publisher-1ebe7c0a1f68df16690565ed` — 专注亚百毫秒级（\<100ms）AI Agent 专用代码执行沙盒基础设施，2026年10月完成 FirstMark 领投的 6,000 万美元 B 轮融资，估值达 10 亿美元跻身独角兽。

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 创立与核心团队：2023 年创立，由 Ivan Burazin（CEO）、Vedran Jukić（CTO）与 Goran Draganić（Chief Architect）联合创办，早期从开源开发环境切入，后全面转向 AI Agent 云端执行基础设施。
- 核心产品与技术定位：专注面向自主 AI Agent 的亚百毫秒级（\<100ms）代码执行沙盒基础设施，提供高并发、强隔离的云端微虚拟机/容器工作区，解决多 Agent 并行运行下的内核隔离、文件系统持久化、并发调度与凭据安全边界问题。
- 融资与生态地位：2026 年 10 月完成由 FirstMark Growth 领投、Mercor（及 CEO Brendan Foody）等参投的 \$60M B 轮融资，累计融资达 \$91M，投后估值达 \$1B 跻身独角兽，成为后训练 RL 环境与云端多 Agent 编排的核心底层沙盒之一。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Brendan Foody](../people/Brendan%20Foody.md) · 投资 / 领投 [2026-10-01..至今]（human_certified/verified）
- ← [Mercor](../companies/Mercor.md) · 收购 RL 沙盒 Deeptune 并参投 Daytona \$60M B 轮（human_certified/verified）
- ← [Scale AI Labs](../companies/Scale%20AI%20Labs.md) · 合作 / 联合研发 · sandbox\_compute\_infrastructure [2026-12-01..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Meta 收购 Conductor 与多 Agent 沙盒基建：本地 Worktree 边界及云端 MicroVM 版图](../../blogs/Meta%E6%94%B6%E8%B4%ADConductor%EF%BC%9AAI%E7%BC%96%E7%A8%8B%E7%9A%84%E4%B8%8B%E4%B8%80%E5%9C%BA%E7%AB%9E%E4%BA%89%EF%BC%8C%E6%98%AF%E8%AE%A9%E5%A4%9A%E4%B8%AAAgent%E4%B8%80%E8%B5%B7%E5%B9%B2%E6%B4%BB.md)

2026-11-05 · 来源：Conductor (Melty Labs) · Meta · Nutanix · Cloudflare · Akamai · AMD · 状态：已整理

[单篇导读（blogs/）](../../blogs/Meta%E6%94%B6%E8%B4%ADConductor%EF%BC%9AAI%E7%BC%96%E7%A8%8B%E7%9A%84%E4%B8%8B%E4%B8%80%E5%9C%BA%E7%AB%9E%E4%BA%89%EF%BC%8C%E6%98%AF%E8%AE%A9%E5%A4%9A%E4%B8%AAAgent%E4%B8%80%E8%B5%B7%E5%B9%B2%E6%B4%BB.md) · [微信原件](../../../../raw/41f4e81b9b058fbe2a476d37c1d7f8fea1f6a2824a916d935a568ef83699a7c9) · 固定版本 `digest-material-41f4e81b9b058fbe2a476d37c1d7f8fea1f6a2824a916d935a568ef83699a7c9@1`

> 开发者可以为同一个代码库创建多个相互隔离的工作空间，同时启动多个AI编程Agent，让它们并行处理不同任务，最后由人来审查、合并代码。Conductor自己不做Agent，它调用的Agent来自Anthropic、OpenAI等头部实验室。

> 一个项目有前端、后端、测试、文档、基础设施配置。让人一个一个和Agent对话，效率还是被人的注意力限制住。Conductor的思路是：为同一个代码库创建多个隔离副本，让Agent并行处理不同任务，人从“写代码”变成“审代码”。

关联一手材料：

- Meta Acquisition of Conductor (Melty Labs), Multi-Agent Sandbox Architecture (Git Worktree vs. Firecracker MicroVM), Meta Muse Isolation Vulnerabilities & Public/Private Virtualization Investment Dossier（Conductor (Melty Labs) · Nutanix / Cloudflare / Akamai / AMD / E2B / Modal 一手披露与本工作台核查档案）· [原站](https://conductor.build/) · [本地原件](../../../../raw/bebb215d4b2860668c5d05a7f83025efbf2f250fe2875be3420b749860326716) · 版本 `digest-material-bebb215d4b2860668c5d05a7f83025efbf2f250fe2875be3420b749860326716@1`
  > # Primary Source Dossier: Meta's Acquisition of Conductor (Melty Labs), Multi-Agent Sandbox Architecture (Git Worktree vs. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《Meta 收购 Conductor 与多 Agent 沙盒基建：本地 Wor…》

- 所以是个沙盒？类似mersor之前也收购了一个多并发沙盒，沙盒/虚拟机技术的需求好像浮现了出来，i.e. Agent越多对CPU的需求越高，CPU的线程依赖沙盒拆分，不然就会导致之前Muse的用户访问到了别人的数据，所以沙盒技术也变得重要，但是我之前看沙盒/虚拟机，好像只有Broadcom收购了VMware这个消息（当然我很看好broadcom，但是虚拟机业务对broadcom来说太小了），还有别的相关公司吗？

关联文章：[《Meta 收购 Conductor 与多 Agent 沙盒基建：本地 Worktree 边界及云端 MicroVM 版图》](../../blogs/Meta%E6%94%B6%E8%B4%ADConductor%EF%BC%9AAI%E7%BC%96%E7%A8%8B%E7%9A%84%E4%B8%8B%E4%B8%80%E5%9C%BA%E7%AB%9E%E4%BA%89%EF%BC%8C%E6%98%AF%E8%AE%A9%E5%A4%9A%E4%B8%AAAgent%E4%B8%80%E8%B5%B7%E5%B9%B2%E6%B4%BB.md)

> 追查结论摘要：观点：Meta 收购本地多 Agent 编排工具 Conductor（Melty Labs）并将团队并入 MSL，同时 16 天内永久关停 Conductor Cloud；这揭示 AI 编程正裂变为“本地目录调度”与“云端 MicroVM 沙盒”两层市场，传统虚机（VMware）因冷启动慢错失周期，红利流向高核数机密 CPU（AMD/ARM）及边缘沙盒云。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Meta 收购 Conductor (Melty Labs) 的具体交易对价（现金与股票配比）、留任期激励（Earn-out）条款，以及 Conductor 在被收购前夕的精确付费席位数与月度经常性收入（MRR）均未由双方公开披露。 [线索](https://conductor.build/)（关联：[《Meta 收购 Conductor 与多 Agent 沙盒基建：本地 Worktree 边界及云端 MicroVM 版图》](../../blogs/Meta%E6%94%B6%E8%B4%ADConductor%EF%BC%9AAI%E7%BC%96%E7%A8%8B%E7%9A%84%E4%B8%8B%E4%B8%80%E5%9C%BA%E7%AB%9E%E4%BA%89%EF%BC%8C%E6%98%AF%E8%AE%A9%E5%A4%9A%E4%B8%AAAgent%E4%B8%80%E8%B5%B7%E5%B9%B2%E6%B4%BB.md)）
- `not_disclosed`：Cloudflare (NYSE: NET) 2026Q3 财报（总营收 USD 782.5M）与 Akamai (NASDAQ: AKAM) 2026Q2 财报（CIS 营收 USD 99.3M）均未单独拆分披露其 Agent Sandbox / Containers / Workers AI 子产品线的独立收入金额与分项毛利率。 [线索](https://www.cloudflare.com/)（关联：[《Meta 收购 Conductor 与多 Agent 沙盒基建：本地 Worktree 边界及云端 MicroVM 版图》](../../blogs/Meta%E6%94%B6%E8%B4%ADConductor%EF%BC%9AAI%E7%BC%96%E7%A8%8B%E7%9A%84%E4%B8%8B%E4%B8%80%E5%9C%BA%E7%AB%9E%E4%BA%89%EF%BC%8C%E6%98%AF%E8%AE%A9%E5%A4%9A%E4%B8%AAAgent%E4%B8%80%E8%B5%B7%E5%B9%B2%E6%B4%BB.md)）
- `pending_verification`：实体关系入库跳过 (Meta --acquired--\> Conductor (Melty Labs))：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《Meta 收购 Conductor 与多 Agent 沙盒基建：本地 Worktree 边界及云端 MicroVM 版图》](../../blogs/Meta%E6%94%B6%E8%B4%ADConductor%EF%BC%9AAI%E7%BC%96%E7%A8%8B%E7%9A%84%E4%B8%8B%E4%B8%80%E5%9C%BA%E7%AB%9E%E4%BA%89%EF%BC%8C%E6%98%AF%E8%AE%A9%E5%A4%9A%E4%B8%AAAgent%E4%B8%80%E8%B5%B7%E5%B9%B2%E6%B4%BB.md)）
- `pending_verification`：实体关系入库跳过 (Charlie Holtz --founded--\> Conductor (Melty Labs))：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《Meta 收购 Conductor 与多 Agent 沙盒基建：本地 Worktree 边界及云端 MicroVM 版图》](../../blogs/Meta%E6%94%B6%E8%B4%ADConductor%EF%BC%9AAI%E7%BC%96%E7%A8%8B%E7%9A%84%E4%B8%8B%E4%B8%80%E5%9C%BA%E7%AB%9E%E4%BA%89%EF%BC%8C%E6%98%AF%E8%AE%A9%E5%A4%9A%E4%B8%AAAgent%E4%B8%80%E8%B5%B7%E5%B9%B2%E6%B4%BB.md)）

- [《Meta 收购 Conductor 与多 Agent 沙盒基建：本地 Worktree 边界及云端 MicroVM 版图》](../../blogs/Meta%E6%94%B6%E8%B4%ADConductor%EF%BC%9AAI%E7%BC%96%E7%A8%8B%E7%9A%84%E4%B8%8B%E4%B8%80%E5%9C%BA%E7%AB%9E%E4%BA%89%EF%BC%8C%E6%98%AF%E8%AE%A9%E5%A4%9A%E4%B8%AAAgent%E4%B8%80%E8%B5%B7%E5%B9%B2%E6%B4%BB.md)：完成《Meta收购Conductor：AI编程的下一场竞争，是让多个Agent一起干活》的一手穿透复核与 Agent 沙盒/虚拟化/Server CPU 一二级市场全景研究：（1）核实 Melty Labs (Conductor, YC S24, Charlie Holtz & Jackson de Campos) 2026年3月 \$22M A轮（Spark/Matrix）及 2026年11月4日被 Meta Superintelligence Labs（Alexandr Wang / Nat Friedman）收购、11月13日只读、11月20日关停 Conductor Cloud 的完整时间线，厘清其本地 macOS 客户端基于 git worktree 目录隔离而非内核虚拟机的架构本质；（2）还原 Mercor 2026年7月收购多并发 RL 仿真软件沙盒 Deeptune（及 CEO 参投 Daytona \$60M B轮）、Together AI 收购 CodeSandbox（Firecracker 毫秒级内存快照分叉）、SpaceX/xAI \$60B 收购 Cursor (Anysphere) 及 Meta Muse 2026年8–10月三连安全事故（KVM 逃逸漏洞 CVE-2026-53359 Januscape、macOS 端点劫持、10月子域名被动 DNS 会话泄露导致用户访问他人数据）；（3）从 GPU 毫秒级脉冲 vs CPU 秒/分钟级编译测试占空比剪刀差拆解为何并发 Agent 推爆 Server CPU 与 MicroVM 沙盒，并构建涵盖 Nutanix (NTNX)、Cloudflare (NET)、Akamai (AKAM)、AMD (AMD EPYC Turin SEV-SNP) 及 Modal (\$15.75B)、Daytona (\$1.0B)、E2B 的一二级市场全景投资地图。
