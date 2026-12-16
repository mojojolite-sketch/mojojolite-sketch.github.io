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
- 观点：分发端，Omarchy Quattro 发布后 18 天服务器端完整 ISO 下载达 200,000+ 次（平均每 8 秒 1 次，峰值单小时 1,165 次即每 3 秒 1 次），覆盖 215 个国家和地区（美国占 28%，北欧三国人均下载率超美国两倍），在 1Password 跨 Linux 发行版统计中工作日排第 2（领先 Fedora）、周末升至第 1；
- 续前：工程端，Omarchy 4.5（Quattro RS）在 12 周内由 180+ 贡献者合并 740+ PR，F1 预构建根镜像安装器将约 940 个软件包的安装耗时减半（AMD 笔记本实测 7 秒装机），菜单直连 Hyprland 跳过 60 ms 进程启动延迟，最慢检查由 200 ms 降至 16 ms，终端提示符提前 30 ms 出现。
- 续前：原件边界方面：YouTube 视频（TtOoLanFzGw）字幕接口受反机器人登录校验拦截，且 `a16z.news/s/podcast` 与 Simplecast 未公开发布完整逐字稿文本，节目具体口语细节已通过 Omarchy 官方新闻、AI 手册与 DHH HEY World 一手博文交叉核验；
- 续前：此外，Omacom Foundation 披露的约 \$24M 资助含多年期现金与 Token 承诺（非一次性到账现金），Omarchy 真实 DAU 留存未从 ISO 下载量中拆分公布，37signals 内部团队规模、迁往 Linux 后的测试耗时对比及 AI 生成代码占比亦未公开披露。
- 定义：Omarchy 是由 David Heinemeier Hansson（DHH）主导构建、非营利组织 Omacom Foundation 运营的 Arch Linux / Hyprland Agent-First 桌面发行版，通过纯文本配置文件、CLI 接口、统一多代理启动器与可共享技能目录把操作系统改造为可用自然语言驱动的“可塑计算机（malleable computer）”。
- 续前：以挑战 macOS 与 Windows 的长期桌面锁定。
- 背景与归属：主讲人 David Heinemeier Hansson（DHH）为 37signals 联合所有者兼 CTO，曾创建 Ruby on Rails、Hotwire、Kamal、Basecamp、HEY 与 Omarchy，并担任 Omacom Foundation 创始人兼主席；
- 续前：对谈首发于 [The a16z Show](https://www.youtube.com/watch?v=TtOoLanFzGw)（2026-11-20），由 a16z General Partners Martin Casado 与 Anish Acharya 参与对话、Erik Torenberg 主持；
- 续前：硬件与算力生态由非营利机构 [Omacom Foundation](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/) 承接，持有商标并资助开源上游开发。

<!-- primary-visual-gallery:begin -->
![原站图表 · The agent setup panel with subscription agents, pay-as-you-go providers, and local model…](assets/auto_web_ec09de70_fig1.webp)
<!-- primary-visual-gallery:end -->

### 定义、背景归属与实证边界

> 口径与利益披露：a16z 在节目说明中明确提示内容仅供参考，不构成法律、商业、税务或投资建议，且 a16z 及其关联方可能持有被讨论公司的投资权益；DHH 同时作为 37signals CTO 与 Omacom Foundation 主席出镜布道，而 Omacom Foundation 接受 OpenAI、Meta Superintelligence Labs、Alibaba Cloud、SpaceXSI、OpenRouter、Fireworks、Greptile、Beelink、1Password 与 37signals 等软硬件及模型厂商的现金或 Token 赞助，其产品路线与资助方生态存在高度利益协同。

---

### 1. “可塑计算机”架构与 Agent 时代的 Linux 优势

在 [The a16z Show](https://www.youtube.com/watch?v=TtOoLanFzGw) 对话中，DHH 提出编码代理正在重新打开持续数十年的操作系统竞争窗口：过去令普通用户却步的命令行（CLI）、纯文本配置文件（dotfiles / Hyprland 规则）与详细错误输出，在 Agent 接管执行后转变为最高效的机器控制面，用户只需通过自然语言提问即可修改整个桌面环境。随着代码生成成本大幅下降，软件开发从稀缺变为充裕，DHH 认为决定产品胜负的核心转向品味（taste）、工艺以及打磨最后 2%（the final 2%）细节的意愿，同时小团队借助代理能力可撬动过往千人规模才具备的生产力，90 年代黑客与 Demo 文化以及匿名开发者生态正在回流。

2026 年 11 月发布的 [Omarchy 4.5（Quattro RS）](https://omarchy.org/news/2026/11/omarchy-4-5/) 将这一理念拆解为具体的交互与桌面层工程实现：
- 混合工作区与低迁移门槛：`Super + L` 在平铺（tiling）、滚动（scrolling）与浮动（floating）工作区之间循环切换，浮动模式下窗口带有主题配色标题栏及底部 Dock（支持固定应用、运行态视图、全部应用网格与 `Super + M` 最小化），兼顾来自 macOS 与 Windows 用户的过渡体验。
- 预装原生生产力套件与通信集成：利用 C++ 与 Qt Quick 栈（遵循 `omarchy-app` 技能，默认预置编译器与 Qt 组件）打造 Hype（单 Markdown 文件生成并双向编辑幻灯片。
- 续前：导出 PDF / PowerPoint）、Signed（替代 Xournal++ 进行 PDF 签名填表）、Disktree（磁盘占用树状图与缓存清理标记）、Monologue（一键录制摄像头）、Gliff（基于 SSH 的多标签远程桌面，顶栏显示远控提示）与 Elsewhen（全球时区时钟与城市联系人视图，`Super + Ctrl + Alt + E` 呼出。
- 续前：支持 `t` 切换 12/24 小时制及 `Alt + T` 切换 °F/°C），并用 Monologue 与 Omacut 取代 OBS Studio 和 Kdenlive、在全新安装中移除 Lazydocker（保留 Docker 与 Docker Compose）。
- 续前：同时通过 `Install > Service > Microsoft` 将 Outlook、Word、Excel、PowerPoint、Teams 与 OneDrive 封装为独立窗口 Web Apps，并内置 Slack 服务入口及酒店/机场 Wi-Fi 强制门户自动探测（Open Captive Portal）。
- 默认语音听写与多语种本地化：默认集成 Superwhisper（云端首 10,000 词免费，可切换至全本地免费离线模型，保留 Voxtype 备选），通过 `Alt + Space` 或长按 `Right Alt` 触发；
- 续前：系统界面支持 50 种语言（`omarchy language <code>` 即时生效）与 5 套输入法——Japanese（Mozc）、Korean（Hangul）、Simplified Chinese（Pinyin）、Taiwan（Zhuyin）与 Hong Kong（Cangjie），支持 Dvorak、Colemak、AZERTY 布局并保留 `Shift` 键快速切换拉丁字母习惯。

### 2. 23 款免锁定 Agent 编排层与多账号限额调度

根据 [AI - Omarchy Manual](https://omarchy.org/manual/ai/) 与 [Omarchy 4.5 发布说明](https://omarchy.org/news/2026/11/omarchy-4-5/)，Omarchy 将系统级 Agent 支撑从早期的 6 个扩展至 23 个编码代理与模型提供方，且刻意不在出厂时强绑定单一默认模型：

- 懒加载包装器与隔离升级路径：除 Hermes 外，所有 CLI 代理均由 `mise` 管理懒安装（首次调用时拉取 CLI，最多每 4 小时在启动前或 Shell 提示符后台静默检查更新，离线或失败时自动回退本地版本；可通过 `mise install --include-lazy` 预拉取，由 `omarchy update` 或 `mup` 统一升级）。
- 续前：官方手册明确警示禁止使用 `claude update`、`codex update` 或 x.ai 的 `curl | bash` 安装器（会写入 `~/.grok/bin` 并篡改 `PATH` 覆盖 Omarchy 包装器），如需自管安装需在 `disable_tools` 中屏蔽对应项。
- 23 路启动器与 OpenRouter 跨路由机制：涵盖 `claude`（Claude Code，自动配置 Chromium/Chrome/Brave/Brave Origin/Edge 浏览器扩展，不支持 Firefox 与 Zen）、`codex`（OpenAI Codex）、`opencode`（OpenCode）、`agy`（Google Antigravity CLI，替代旧 Gemini CLI。
- 续前：保留 `gemini` 别名）、`amp`（Amp）、`commandcode`（Command Code）、`copilot`（GitHub Copilot CLI）、`crush`（Crush）、`cursor-agent`（Cursor CLI）、`devin`（Cognition Devin CLI）、`dsh`（DeepSeek Harness。
- 续前：默认在 `127.0.0.1:3080` 启动浏览器 UI 且使用无审批模式，官方 API 默认上传会话日志，可通过 UI 或 `DSH_TELEMETRY_MODE=DISABLED` 关闭）、`freebuff`（Codebuff 免费广告支持代理）、`grok`（xAI Grok Build）、`hermes`（Nous Research Hermes Desktop。
- 续前：安装于 `~/.hermes`）、`kilo`（Kilo）、`kimi`（Kimi Code）、`kiro-cli`（Kiro CLI）、`mcode`（MiniMax Code，交互会话仍要求权限确认）、`muse`（Meta Muse Code）、`omp`（Oh My Pi）、`ori`（OpenRouter harness。
- 续前：可用 `ori claude`、`ori codex`、`ori opencode` 在 OpenRouter 全目录模型上运行外部框架，或运行 `ori code`）、`pi`（Mario Zechner Pi）与 `qwen`（Alibaba Qwen Code）。
- 桌面级快捷唤醒、主题同步与崩溃自诊：`Super + ~` 可唤出 Quake-style 下拉控制台常驻默认代理，`Super + Shift + Ctrl + A` 打开独立终端代理，终端内提供 `a`、`c`（OpenCode）、`cx`（Claude Code）、`cy`（Codex）快捷命令，且从 `$HOME` 启动时会自动切至 `~/Work`（避开在用户主目录直接运行）。
- 续前：以规避代理拒绝信任主目录的限制；系统内置桌面端图形入口（ChatGPT、Claude Linux beta 含 Chat/Cowork/Claude Code 标签、Grok Bot、Hermes Desktop、OpenClaw Control UI、Perplexity、T3 Code AppImage）以及 LM Studio 与 Ollama 本地开源权重运行环境；
- 续前：系统通过 `systemd-coredump` 监听进程段错误，点击通知即可调用默认代理与 `diagnose-crash` skill 分析核心转储。
- 续前：并把系统定制 skill 软链接至 `~/.claude/skills`、`~/.codex/skills`、`~/.pi/agent/skills`、`~/.gemini/config/skills`、`~/.hermes/skills` 与 `~/.agents/skills`。
- 多账号限额监控与自动切换引擎：顶栏 Agents 面板每 15 分钟经由 `omarchy agent usage-update` 聚合各账号 5 小时会话额度与周度限额（覆盖 Claude Code、Codex、Grok、Kimi、Cursor 及 Grok Bot 配额、GitHub Copilot、Muse、Antigravity、Kimchi、Devin。
- 续前：以及 OpenCode Zen/Go、Z.ai GLM Coding Plan、Ollama Cloud、MiniMax Token Plan、Synthetic、Fireworks、OpenRouter、DeepSeek 余额与 Local models），并支持多机同步。
- 续前：通过 `omarchy agent account add` 可在隐私窗口隔离登录多个 Claude、Codex 或 Grok 订阅，`omarchy agent account copy` 经 SSH 迁移登录态（始终优先尊重 `CLAUDE_CONFIG_DIR`、`CODEX_HOME`、`GROK_HOME` 环境变量）；
- 续前：当主账号用量达到阈值（默认 95%，进入阈值前 15 个百分点即 80% 时检查间隔加密为每 3 分钟一次）时，系统提醒或经 `omarchy agent account mode auto` 自动切换至余量最充裕账号，对话历史跨账号共享，确保 `claude --continue` 无缝衔接。

### 3. 跨架构硬件扩展、性能与安全加固

- Apple Silicon 与 ARM 生态扩展：Omarchy M 团队交付原生 macOS 安装器（`brew install omacom/mac/omarchy`），无需 U 盘即可在 M1 / M2 / M3 / Neo MacBook 上并存安装并询问启用 Touch ID，同时推进 M4、M5 与 M6 适配以延续 Asahi Linux 路线；
- 续前：4.5 同步推出首个 ARM ISO（支持 `aarch64` 的 `stable` 与 `rc` 通道），初步覆盖 NVIDIA DGX Spark（GB10）桌面机与基于 NVIDIA RTX Spark 的 Dell XPS 16 Creator Edition、ASUS ProArt P14 及 Lenovo Pro 9。
- 续前：修复了骁龙（Snapdragon / Snapdragon X2）笔记本磁盘解锁前黑屏、键盘无响应与登录摄像头缺失问题，并补齐 HP EliteBook Ultra G1q 麦克风、Intel Wildcat Lake 硬件解码、Arrow Lake-H 直播镜像崩溃、Motorcomm YT6801 Ethernet 驱动与 Elgato Cam Link 4K 虚拟摄像头（16:9）兼容；
- 续前：因架构差异，ARM 端屏蔽了 GeForce NOW、Battle.net 与 Lutris 安装项。
- 安装与启动管线提速：F1 安装器以预构建根镜像解包替换原本逐包安装约 940 个软件包，安装耗时约减半（AMD 笔记本实测 7 秒完成）；
- 续前：移除启动阶段 `binfmt` 阻塞，主题选择器即时开启（此前约 0.25 秒延迟），Hyprland 直连面板免除 60 ms 进程冷启，Omarchy Menu 最慢检测由 200 ms 压至 16 ms，新终端早 30 ms 出提示符，Limine 引导菜单由 6 秒改为 1 秒静默启动；升级期统一 `sudo` 单次鉴权（覆盖 AUR 更新与启动校验）及全盘加密 4096-byte 扇区优化。
- 桌面与系统安全加固（Security）：4.5 合并多项高危边界修复——将 Windows VM 密码移出 RDP 客户端命令行参数，将录屏状态迁出全局可写的 `/tmp` 目录，休眠恢复后收紧免密 `sudo` 过期判定，绑定更新抑制器清理至创建进程，隔离 OCaml 清理授权，锁定恢复出厂设置提权命令并清除对应指纹模板，将指纹与 FIDO2 的 polkit 配置交还 `system-auth`。
- 续前：禁止无 SSH 公钥时保留开启密码登录的 `sshd`，并阻断 Voxtype 升级期间本地用户替换二进制程序及限制非路径名称的 hook 注入。

### 4. DHH 的三阶段工程范式演进与 Basecamp Agent 化

结合 DHH 在 HEY World 连续发表的三篇一手长文，可完整还原其个人从排斥 AI 辅助到全面转向代理编排的演化轨迹：
- 2026-01-07 [Promoting AI agents](https://world.hey.com/dhh/promoting-ai-agents-3ee04945)：DHH 明确区分了早期以 GitHub Copilot、Cursor 为代表的编辑器内联自动补全（曾于 Lex Fridman 播客表示该模式会打断编码思路）与 2025 年底兴起的终端自主编码代理。
- 续前：通过在 OpenCode 中实测 Claude Opus 4.5、Codex 5、Gemini 3 以及中国开源权重模型 MiniMax M2.1、GLM-4.7，他认定代理借助终端执行、运行测试与阅读 Skill 已达到“监督式协作（supervised collaboration）”的生产级标准，但也指出网上宣称代理写出 90%+ 代码的说法在坚守质量与内聚度前提下远未成立。
- 续前：纯 vibe coding 尚不适用于严肃商业代码库。
- 2026-03-25 [Basecamp becomes agent accessible](https://world.hey.com/dhh/basecamp-becomes-agent-accessible-3ae6b949)：在 Fizzy 与 Basecamp 过去 18 个月内尝试多种原生“AI-infused”界面功能均未达到可交付水准后。
- 续前：37signals 切换技术路线——重构 Basecamp API、发布全新 CLI 并封装官方 Agent Skill，使外部代理可完成读写待办、发帖、上传文件、排期并与 Sentry MCP 或客服系统联动分析缺陷与客诉（后续扩展至 Fizzy 与 HEY）。
- 续前：DHH 指出过去极少 Basecamp 客户直接调用 API，而 OpenClaw 的流行正在倒逼 ChatGPT、Gemini、Grok 等主流入口内嵌个人执行代理，从而极大释放 API+CLI 需求。
- 2026-10-06 [Over my dead pencil](https://world.hey.com/dhh/over-my-dead-pencil-fb0f3647)：在 Rails World 现场就“每周仍手写相当比例代码者”进行举手调查发现仅寥寥数人后，DHH 公开宣称程序员应“放下铅笔”，人工逐行敲写绝大多数 Ruby、Rust、C++ 代码在经济上已不再可行；
- 续前：开发单价暴跌将像互联网普及一样激发海量尚未自动化的软件需求，唯一面临淘汰风险的是拒绝与新代理同事协作的开发者。

### 5. Omacom Foundation 资助结构与早期分发数据

| 资助/指标维度 | 一手披露数值与构成 | 口径说明与边界 | 来源 |
| --- | --- | --- | --- |
| Founding Patrons（12 人） | 每人 \$1M（合计 \$12M） | 含 Tobi Lütke、Patrick Collison、Michael Dell、Jack Dorsey、Matthew Prince、Brendan Iribe、Jason Fried、Drew Houston、Peter Steinberger、Brian Armstrong、Yunjie Dai 与 DHH | [Omacom Foundation](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/) |
| Founding Corporate Patrons（4 家） | 每家 \$1M/年×3 年 或 \$1.5M Token | Meta Superintelligence Labs（Token）、DigitalOcean（现金）、Alibaba Cloud（现金）、SpaceXSI（Grok Token） | [Omacom Foundation](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/) |
| Distinguished（4 人 + 10 企） | 个人各 \$100,000；企业各 \$100,000/年×3 年 或 \$150,000 Token | 个人含 Ryan R. Hughes、Ed Huang（PingCAP）、Adrien Treccani（Metaco）、Max Schoening（Notion）；企业含 1Password、37signals、Four Technologies、Fireworks、OpenAI、OpenRouter、OrcaRouter、Namespace（算力）、Greptile（PR 审查 Token）、Beelink（硬件/现金） | [Omacom Foundation](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/) |
| 公开社区捐赠 | 800+ 捐赠者，累计超 \$120,000 | 连同上述个人与企业承诺合计约 \$24M（含多年期现金与非现金算力/Token 额度） | [Omacom Foundation](https://omarchy.org/news/2026/08/omacom-foundation-launches-with-8-million/) |
| Quattro 发行 18 天下载量 | 200,000+ 次完整 ISO 下载 | 服务器端已完成下载口径；平均每 8 秒 1 次，峰值 1,165 次/小时；覆盖 215 个国家与地区，美国占 28%；未披露去重装机量与 DAU | [Omarchy Quattro](https://omarchy.org/news/2026/09/quattro-crosses-200000-iso-downloads/) |

---

### 横向对比

| 维度 | 传统桌面 OS（macOS / Windows） | IDE 内联助手（早期 Copilot / Cursor） | Omarchy Agent-First OS + Basecamp CLI/Skill |
| --- | --- | --- | --- |
| 人机与代理控制面 | 图形界面与封闭系统配置为主，API 碎片化 | 局限于编辑器光标处单行或局部代码块补全 | 纯文本 dotfiles、CLI、`systemd-coredump` 日志与系统 Skill 目录打通系统全层 |
| 模型与账号绑定 | 厂商自带封闭生态绑定单一账号/入口 | 依赖编辑器订阅或内置单通道计费 | 23 款代理 `mise` 懒加载免默认绑定；支持 OpenRouter `ori` 路由及多账号 95%/80% 自动切换 |
| 硬件与软件栈约束 | 各自绑定苹果自研芯片或 x86/ARM 商业授权 | 跨平台运行于应用层，不介入 OS 调度 | 基于 Arch Linux + Hyprland，原生扩展至 M1–M3 Mac、NVIDIA DGX/RTX Spark 及 Snapdragon ARM |
| SaaS 业务集成方式 | 依赖人工操作网页或重型定制脚本 | 仅处理代码仓库上下文 | 重构 API + 独立 CLI + Agent Skill（Basecamp / Fizzy / HEY），联动外部 MCP 工具 |

---

### 观点

- 观点：本工作台推断，DHH 与 Omacom Foundation 押注的战略锚点在于用“纯文本配置 + CLI + 标准化 Skill + 多账号限额调度”将桌面操作系统重构为跨模型、防供应商锁定的本地 Agent 运行底座，这在开发者与高频多模型用户群中具备明确的工程效率红利（200,000+ ISO 下载与 1Password 周末第 1 排位即体现极客自发拉动）；
- 续前：但约 \$24M 基金池中混合了多年期现金与各家 Token 算力额度，且 Apple Silicon（M4–M6 仍在开发中）、Snapdragon X2 早期驱动粗糙度以及纯 Linux 桌面在非开发人群中的硬件与商业软件生态摩擦，决定其短期内更可能先作为工程师与 AI 重度用户的专用工作站扩散，能否真正撬动大众消费级桌面存量仍取决于后续非开发场景的留存与真机稳定性数据。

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
