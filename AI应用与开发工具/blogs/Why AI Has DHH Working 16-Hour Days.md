---
title: "Why AI Has DHH Working 16-Hour Days"
type: blog_digest
sector: "AI应用与开发工具"
source: "The a16z Show (a16z Podcast)"
published_at: "2026-11-20"
raw_sha256: "ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88"
material_version: "digest-material-ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88@1"
origin_url: "https://www.youtube.com/watch?v=TtOoLanFzGw"
trigger_source: "The a16z Show (a16z Podcast)"
trigger_url: "https://www.youtube.com/watch?v=TtOoLanFzGw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.5774
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Omarchy PR Review Pipeline", "entity": "Omacom Foundation", "mechanism": "针对高可变 Agent 编写的 bash/QML 系统配置与 7000 个社区 PR，采用 Omabot、Greptile 自动代码审查与 Agentic QA 分层把关最后 2% 稳定性", "metric_or_tradeoff": "18 天 20 万次 ISO 下载；设 10 万美元 HackerOne 漏洞赏金对抗配置投毒风险", "source_url": "https://www.youtube.com/watch?v=TtOoLanFzGw"}]
---

<a id="digest-ec09de70f42407e3"></a>
# Why AI Has DHH Working 16-Hour Days

2026-11-20 · The a16z Show (a16z Podcast) · 有来源缺口

[本地原件归档](../../../raw/ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88) · 固定材料版本 `digest-material-ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88@1` · [一手原站](https://www.youtube.com/watch?v=TtOoLanFzGw)

## 观点

- 观点：==DHH 与 Omacom Foundation 借 Arch Linux/Hyprland 纯文本配置、CLI 与 23 款免锁定 Ag==ent 编排将桌面 OS 重构为「可塑计算机」，Omarchy Quattro 18 天达 200,000+ ISO 下载；但约 \$24M 资助含多年期现金与 Token 承诺，且 ARM 驱动尚早，短期仍以极客工作站为主。
- 定义：DHH 主导、Omacom Foundation 运营的 Agent-First 桌面发行版 Omarchy 及 37signals 的 API+CLI+Skill 路线。
- 背景与归属：综合 a16z 访谈、Omarchy 公告/手册与 HEY World 核验；YouTube 字幕受拦截。

<!-- primary-visual-gallery:begin -->
![原站图表 · The agent setup panel with subscription agents, pay-as-you-go providers, and local model…](assets/auto_web_ec09de70_fig1.webp)
<!-- primary-visual-gallery:end -->

## 「可塑计算机」交互架构、23 路 Agent 编排与跨架构提速

DHH（37signals 联合所有者兼 CTO、Ruby on Rails/Hotwire/Kamal/Basecamp/HEY/Omarchy 缔造者）认为编码代理正重新打开桌面 OS 竞争窗口：过去劝退普通用户的 CLI、纯文本 dotfiles 与详细错误日志，在 Agent 接管后成为最高效的机器控制面。代码生成走向充裕后，胜负转向品味（taste）与打磨最后 2%（the final 2%）细节，小团队可撬动千人生产力。2026 年 11 月发布的 Omarchy 4.5（Quattro RS，12 周 180+ 贡献者合并 740+ PR）交付三层工程能力：

1. 桌面套件与低门槛迁移：`Super + L` 在平铺（tiling）、滚动（scrolling）与浮动（floating）工作区循环切换并带底部 Dock；基于 C++ 与 Qt Quick 预装 Hype（单 Markdown 双向幻灯片）、Signed（PDF 签名）、Disktree、Monologue、Gliff（SSH 远控）与 Elsewhen（全球时区），以 Monologue/Omacut 替代 OBS/Kdenlive，封装 Microsoft Office/Teams/OneDrive 独立 Web Apps，内置 Superwhisper 语音听写（云端首 10,000 词免费，支持全本地离线）、50 种语言与 5 套东亚输入法。
2. 23 款免锁定 Agent 与多账号限额调度：除 Hermes 外均经 `mise` 懒安装（每 4 小时静默查更，禁用 `claude update`/`codex update` 防篡改 `PATH`），涵盖 `claude`、`codex`、`opencode`、`agy`（Google Antigravity CLI）、`amp`、`copilot`、`cursor-agent`、`devin`、`dsh`（DeepSeek Harness，支持 `DSH_TELEMETRY_MODE=DISABLED`）、`grok`、`kimi`、`mcode`、`muse`、`ori`（OpenRouter 跨路由）、`pi` 与 `qwen` 等 23 路入口；`Super + ~` 唤出下拉控制台，自动切至 `~/Work` 避开主目录信任报错，`systemd-coredump` 崩溃即调 `diagnose-crash` skill，并把系统 skill 软链至 6 大代理目录。顶栏每 15 分钟经 `omarchy agent usage-update` 聚合多账号 5 小时/周度限额，80% 时加密至每 3 分钟检查、95% 自动切至余量最高账号且跨账号共享 `claude --continue` 历史。
3. 硬件扩展、提速与安全加固：Omarchy M 推出原生 macOS 安装器（`brew install omacom/mac/omarchy`），支持 M1–M3/Neo MacBook 双系统与 Touch ID（M4–M6 适配中）；发布首个 ARM ISO 覆盖 NVIDIA DGX Spark（GB10）与 RTX Spark 机型及 Snapdragon X2 笔记本。F1 预构建根镜像将约 940 软件包安装耗时减半（AMD 笔记本实测 7 秒），Hyprland 直连跳过 60 ms 冷启，最慢检查由 200 ms 压至 16 ms，终端提示符提前 30 ms，Limine 引导由 6 秒缩至 1 秒；同步修复 Windows VM RDP 命令行密码泄漏、`/tmp` 录屏状态、休眠 `sudo` 过期、无公钥禁密码 `sshd` 与 Voxtype 二进制劫持。

## DHH 三阶段范式跃迁与 Omacom 资助结构

HEY World 三篇长文勾勒出 DHH 的转向：2026-01-07《Promoting AI agents》区分打断思路的编辑器内联补全与终端自主代理，实测 Opus 4.5、Codex 5、Gemini 3、MiniMax M2.1 与 GLM-4.7 达「监督式协作」但批纯 vibe coding；03-25《Basecamp becomes agent accessible》在 18 个月原生 AI-infused UI 试错未达标后，全面重构 Basecamp/Fizzy/HEY API+CLI+Agent Skill 联动 Sentry MCP；10-06《Over my dead pencil》在 Rails World 现场调查后宣称程序员应「放下铅笔」，开发单价暴跌将激发海量新软件需求。

| 资助 / 分发维度 | 一手披露数值与构成 | 口径说明与边界 |
| --- | --- | --- |
| Founding Patrons（12 人） | 每人 \$1M（合计 \$12M） | 含 Tobi Lütke、Patrick Collison、Michael Dell、Jack Dorsey、Matthew Prince、Jason Fried、Drew Houston、DHH 等 |
| Corporate Patrons（4 企） | 每家 \$1M/年×3 年 或 \$1.5M Token | Meta Superintelligence Labs（Token）、DigitalOcean（现金）、Alibaba Cloud（现金）、SpaceXSI（Grok Token） |
| Distinguished 与社区 | 4 人各 \$100k + 10 企各 \$100k/年×3 或 \$150k Token + 800+ 捐赠超 \$120k | 企含 OpenAI、OpenRouter、Fireworks、1Password、37signals、Greptile、Beelink；总计约 \$24M 含多年期现金与非现金 Token |
| Quattro 18 天下载量 | 200,000+ 完整 ISO（每 8 秒 1 次，峰值 1,165/小时），覆 215 国（美 28%） | 1Password 周末排第 1、工作日第 2（超 Fedora）；未披露去重装机与真实 DAU 留存 |

## 交叉核查与口径边界

本工作台核查确认 YouTube（`TtOoLanFzGw`）字幕接口受反机器人校验拦截且 Simplecast 未公开逐字稿，全部工程参数均已穿透 Omarchy 官方新闻、AI 手册与 HEY World 原文核实；约 \$24M 基金混合了多年期现金与赞助方 Token 额度，且未披露 Omarchy 真实 DAU 及 37signals 内部团队规模、测试耗时对比与 AI 代码占比。本工作台推断，Omarchy 短期将作为工程师与多模型重度用户的防锁定工作站扩散，撬动大众桌面仍受限于非开发商业软件与 ARM/M4–M6 驱动成熟度。

---

## 原文摘录与一手信源存证

> David Heinemeier Hansson thinks the agent era is reopening a window in computing that has been closed for decades: the chance to build a new operating system people actually want to use.
> — 原文摘录，文字段落 1；证据 `digest-material-ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88-excerpt-1@1`

> DHH joins a16z General Partners Martin Casado and Anish Acharya to explain why he’s building Omarchy, an agent-first Linux distribution designed around a computer that users can modify simply by asking.
> — 原文摘录，文字段落 2；证据 `digest-material-ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88-excerpt-2@1`

> They discuss why the command lines, config files, and detailed error messages that once made Linux intimidating now make it unusually well suited to agents, and why DHH believes software development has become cheap enough to challenge decades-old platform lock-in.
> — 原文摘录，文字段落 3；证据 `digest-material-ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88-excerpt-3@1`

一手材料：

- Why AI Has DHH Working 16-Hour Days · The a16z Show (a16z Podcast) · [原站](https://www.youtube.com/watch?v=TtOoLanFzGw) · [主体档案：a16z](../entities/funds/a16z.md) / [主体档案：@eriktorenberg (X)](../entities/people/%40eriktorenberg%20%28X%29.md) · [本地原件](../../../raw/ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88)
  材料版本 `digest-material-ec09de70f42407e3d247277a84cb29cab1dfa79f9fe0d04e3e41ac29ef8a7d88@1`；获取方式 `tg_approved_rss_full_text`。
  > David Heinemeier Hansson thinks the agent era is reopening a window in computing that has been closed for decades: the chance to build a new operating system people actually want to use. — 原文提取
  > DHH joins a16z General Partners Martin Casado and Anish Acharya to explain why he’s building Omarchy, an agent-first Linux distribution designed around a computer that users can modify simply by asking. — 原文提取
- Omacom Foundation launches with \$24 million · Omarchy (Omacom Foundation) · [原站](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/) · [主体档案：Omarchy](../entities/companies/Omarchy.md) / [主体档案：David Heinemeier Hansson (DHH)](../entities/people/David%20Heinemeier%20Hansson%20%28DHH%29.md) · [本地原件](../../../raw/9edb2ceee6a669d99f5a9e9186f24da24341d5e5c8af4c293a983a1ecb1e3cfe)
  材料版本 `digest-material-9edb2ceee6a669d99f5a9e9186f24da24341d5e5c8af4c293a983a1ecb1e3cfe@1`；获取方式 `http_full_text`。
  > It’s time to dream big. Omarchy Quattro has given people a chance to experience what the malleable computer of the future looks like, and they like it (a lot!). — 原文提取
  > To do just that, I’m incorporating the Omacom Foundation to ensure that this mission is fully funded, durable, and ready to accelerate. — 原文提取
- Omarchy Quattro crosses 200,000 ISO downloads · Omarchy (Omacom Foundation) · [原站](https://omarchy.org/news/2026/09/quattro-crosses-200000-iso-downloads/) · [主体档案：Omarchy](../entities/companies/Omarchy.md) · [本地原件](../../../raw/3074b1f73075e08610e28ee89ffe9329e6a350df061196b91b922c164242bf17)
  材料版本 `digest-material-3074b1f73075e08610e28ee89ffe9329e6a350df061196b91b922c164242bf17@1`；获取方式 `http_full_text`。
  > Two hundred thousand ISO downloads of Omarchy Quattro in just 18 days! On average, someone has pulled a fresh Omarchy every 8 seconds since Quattro shipped. At the peak, we shipped 1,165 ISOs in a single hour. — 原文提取
  > Downloads come from 215 countries and territories. That’s more places than the UN has members! Over half the downloads come from outside the top five countries. — 原文提取
- Omarchy 4.5 floats, speaks 50 languages, and runs on your Mac · Omarchy (Omacom Foundation) · [原站](https://omarchy.org/news/2026/11/omarchy-4-5/) · [主体档案：Omarchy](../entities/companies/Omarchy.md) · [本地原件](../../../raw/a0fe1e3b08a4f4ee9d95d542a4a4fc1fa2854fad14ce94fd7b03acd19e878723)
  材料版本 `digest-material-a0fe1e3b08a4f4ee9d95d542a4a4fc1fa2854fad14ce94fd7b03acd19e878723@1`；获取方式 `http_full_text`。
  > Omarchy 4.5 (aka Quattro RS!) is the first big feature release since Quattro, and it’s a whopper: over 740 pull requests merged from more than 180 contributors in just twelve weeks. — 原文提取
  > Super + L now cycles any workspace between tiling, scrolling, and floating. — 原文提取
- AI - Omarchy Manual · Omarchy (Omacom Foundation) · [原站](https://omarchy.org/manual/ai/) · [主体档案：Omarchy](../entities/companies/Omarchy.md) · [本地原件](../../../raw/ffbe3be4c303752efab6b39e7448f62fc144d32028c0937981263e1fc0aad5d6)
  材料版本 `digest-material-ffbe3be4c303752efab6b39e7448f62fc144d32028c0937981263e1fc0aad5d6@1`；获取方式 `http_full_text`。
  > Omarchy includes launchers for the coding agents below without choosing a default for you. Run a command to install its CLI on first use, then authenticate when prompted. — 原文提取
  > ori is the odd one out: it runs the other harnesses against OpenRouter’s whole model catalog, so ori claude, ori codex, or ori opencode start those agents on whichever model you point them at, and ori code is Ori’s own agent. — 原文提取
- Over my dead pencil · DHH (HEY World) · [原站](https://world.hey.com/dhh/over-my-dead-pencil-fb0f3647) · [主体档案：37signals](../entities/companies/37signals.md) / [主体档案：David Heinemeier Hansson (HEY World)](../entities/people/David%20Heinemeier%20Hansson%20%28HEY%20World%29.md) · [本地原件](../../../raw/464ba8b1ccb053c6e171145c9c282ecc710d17df751e6600d39b9d171ca07150)
  材料版本 `digest-material-464ba8b1ccb053c6e171145c9c282ecc710d17df751e6600d39b9d171ca07150@1`；获取方式 `http_full_text`。
  > . We're not going to write the vast majority of code by hand any longer. Coding agents have gotten so good that it's simply not an economically viable enterprise going forward to have humans typing out lines of Ruby, Rust, or C++. — 原文提取
  > for how many people were still writing a material amount of code by hand on a weekly basis, only a handful put up their hands. So they all knew this, but it still came as a shock to many to actually hear it. — 原文提取
- Promoting AI agents · DHH (HEY World) · [原站](https://world.hey.com/dhh/promoting-ai-agents-3ee04945) · [主体档案：David Heinemeier Hansson (HEY World)](../entities/people/David%20Heinemeier%20Hansson%20%28HEY%20World%29.md) · [本地原件](../../../raw/14fa1bf36ff8e04d45ef3d0e618bfd57d5c24745cb1592e890ddcbc9eb17a185)
  材料版本 `digest-material-14fa1bf36ff8e04d45ef3d0e618bfd57d5c24745cb1592e890ddcbc9eb17a185@1`；获取方式 `http_full_text`。
  > At the end of last year, AI agents really came alive for me. Partly because the models got better, but more so because we gave them the tools to take their capacity beyond pure reasoning. — 原文提取
  > we taught them in plain English. Reality is fast catching the hype! — 原文提取
- Basecamp becomes agent accessible · DHH (HEY World) · [原站](https://world.hey.com/dhh/basecamp-becomes-agent-accessible-3ae6b949) · [主体档案：37signals](../entities/companies/37signals.md) / [主体档案：David Heinemeier Hansson (HEY World)](../entities/people/David%20Heinemeier%20Hansson%20%28HEY%20World%29.md) · [本地原件](../../../raw/cb5bdb9c1b31b6ff80bdba8b7b5bf7d927f7cec826b5cc0e105a510721f95266)
  材料版本 `digest-material-cb5bdb9c1b31b6ff80bdba8b7b5bf7d927f7cec826b5cc0e105a510721f95266@1`；获取方式 `http_full_text`。
  > In the past 18 months, we've experimented with a ton of AI-infused features at 37signals. — 原文提取
  > In the meantime, agents have emerged has the killer app for AI. — 原文提取

归属与范围：已完成对 The a16z Show《Why AI Has DHH Working 16-Hour Days》（Simplecast 标题《Why the Agent Era Needs a New Operating System | DHH》）的一手信息交叉穿透，补齐并归档 Omacom Foundation 资助清单（~\$24M 承诺、12 名 \$1M 个人赞助人与 Meta/Alibaba Cloud/SpaceXSI/DigitalOcean/OpenAI/Fireworks 等企业及 Token 赞助方）、Omarchy 4.5 与 Quattro 分发数据（单周 100,000 下载/~1 PB 流量、18 天 200,000 ISO、740+ PR）及 DHH 在 HEY World 的三篇一手长文（Over my dead pencil、Promoting AI agents、Basecamp becomes agent accessible）；保留 YouTube/Simplecast 完整逐字稿未公开及 37signals 内部迁移前后端效率对比未披露两项明确来源缺口，并建立 DHH、37signals、Omacom Foundation、Omarchy 与合作/竞争主体图谱边。

来源缺口：

- `unavailable`：YouTube 视频（TtOoLanFzGw）字幕接口受反机器人登录校验拦截，且 a16z.news/s/podcast 与 Simplecast（Why the Agent Era Needs a New Operating System | DHH，MP3 约 51.3 MB）未公开发布完整逐字稿文本，故节目中部分口语细节与社区复刻 Lightroom 等段落未能核对逐字句级时间戳，已通过 Omarchy 官方新闻、AI 手册与 DHH HEY World 一手博文交叉核验。 [线索](https://a16z.simplecast.com/episodes/why-the-agent-era-needs-a-new-operating-system-dhh-aj7iuAnL)
- `not_disclosed`：37signals 未公开披露内部员工总数、工程人员规模及技术团队从 MacBook 迁往 Framework/Beelink 与 Omarchy 后的 Rails 测试耗时对比、人均产出或 AI 生成代码占比统计；Omacom Foundation 披露的约 \$24M 资助含多年期现金与 Token 承诺，Omarchy 实际留存日活（DAU）亦未从 ISO 下载量（200,000+）中拆分公布。 [线索](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/)

[返回赛道总览](../赛道总览.md#digest-ec09de70f42407e3) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
