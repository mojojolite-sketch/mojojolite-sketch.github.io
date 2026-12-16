# Meta

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：Meta AI 部门与 Superintelligence Labs（由首席 AI 官 Alexandr Wang 与产品负责人 Nat Friedman 领衔），2026年8月推出 Muse Code 与 Muse Agent（超千万用户），11月收购 Conductor。
- 关联账号与官方入口：
  - Official Site（Meta）：[机构／作者主页](https://ai.meta.com/) · 登记对象 `digest-publisher-278254c1e0630e9d39c63c30` — Meta AI 部门与 Superintelligence Labs（由首席 AI 官 Alexandr Wang 与产品负责人 Nat Friedman 领衔），2026年8月推出 Muse Code 与 Muse Agent（超千万用户），11月收购 Conductor。

<!-- curated-profile:begin -->
## 背景与核心定位
- 公司概况：Meta Platforms, Inc.（NASDAQ: META）创立于 2004 年，由 Mark Zuckerberg 联合创办并任 CEO，总部位于美国加州门洛帕克。
- AI 组织与产品：旗下 Meta AI 与 Superintelligence Labs 由首席 AI 官 Alexandr Wang 及产品负责人 Nat Friedman 领衔，2026 年 8 月推出 Muse Code 与 Muse Agent（超千万用户），并联合 Stripe Link 落地代理钱包结账。
- 技术与并购动态：2026 年 11 月收购多 Agent 编程编排工具 Conductor（Melty Labs）并入 Muse Code，同时在 ICLR 2026 联合 UT Austin 发表大模型强化学习计算缩放规律研究。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← Williams · 供应 / 服务（rule_verified/verified）
- ← [John Carmack](../people/John%20Carmack.md) · 任职 / 隶属 · Consulting CTO（曾任） [已离任/曾任]（rule_verified/verified）
- → [Conductor (Melty Labs)](../companies/Conductor%20%28Melty%20Labs%29.md) · 2026-11-05 被并入 MSL / Muse Code (11.20 关停独立云) [2026-11-05..至今]（human_certified/verified）
- ← [Jean-Rémi King](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/people/Jean-R%C3%A9mi%20King%20%28%40JeanRemiKing%29.md) · 任职 / 隶属（rule_verified/verified）
- ← [Wilson Yan](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Wilson%20Yan.md) · 任职 / 隶属 · Researcher (AI at Meta)（曾任） [已离任/曾任]（rule_verified/verified）
- ← [Stripe](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/Stripe.md) · 合作 / 联合研发 · Muse\_Link\_agent\_wallet\_checkout [2026-11-01..至今]（decision1_verified/verified）
- → [UT Austin](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/UT%20Austin.md) · 合作 / 联合研发 · The Art of Scaling Reinforcement Learning Compute for LLMs（rule_verified/verified）
- ← [Lauren Tan](../people/Lauren%20Tan.md) · 任职 / 隶属 · Software Engineer / React Core Team（曾任） [已离任/曾任]（rule_verified/verified）
- → Oculus VR · 并购 / 接盘（rule_verified/verified）
- ← [Qualcomm](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/Qualcomm.md) · 供应 / 服务 · Dragonfly C1000 Oryon 服务器 CPU · Multi-generation Dragonfly C1000 server CPU [2026-06-01..至今]（rule_verified/verified）
- ← Hubert Banville · 任职 / 隶属（rule_verified/verified）
- ← David Brandfonbrener · 任职 / 隶属 · researcher（rule_verified/verified）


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
