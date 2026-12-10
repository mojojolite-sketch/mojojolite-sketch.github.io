---
title: "别让白送的A100显卡和100美元过期，把这4个工具接进Antigravity，一个对话框榨干Google会员隐藏福利"
type: blog_digest
sector: "AI应用与开发工具"
source: "Google · Google Cloud · Google Developers"
published_at: "2026-11-26"
raw_sha256: "c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d"
material_version: "digest-material-c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d@1"
origin_url: "https://one.google.com/about/google-ai-plans/"
trigger_source: "大林的AI透视镜"
trigger_url: "https://mp.weixin.qq.com/s/U4EuDUJuj2erDCG5imGz2w"
user_comments: "哇，好好整理一下gemini ultra附送的权益才行"
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["沙盒、推理与状态基建"]
topic_confidence: 0.4933
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-c94c7bfe58d37b82"></a>
# 别让白送的A100显卡和100美元过期，把这4个工具接进Antigravity，一个对话框榨干Google会员隐藏福利

2026-11-26 · Google · Google Cloud · Google Developers · 有来源缺口

[本地原件归档](../../../raw/c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d) · 固定材料版本 `digest-material-c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d@1` · [一手原站](https://one.google.com/about/google-ai-plans/) · [触发线索（大林的AI透视镜）](https://mp.weixin.qq.com/s/U4EuDUJuj2erDCG5imGz2w)

> [!IMPORTANT]
> 用户关注点（TG）：哇，好好整理一下gemini ultra附送的权益才行

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==Google AI 订阅生态与 Antigravity 工具编排是什么（核心定义）==：Google One 将消费级 Gemini 4 模型配额、Google Colab GPU/TPU 算力单元、Google Flow 音视频生成积分与 Google Developer Program（亦称 Google Developer Programme）月度 Cloud 赠金合并打包进统一订阅体系，并借助原生 Antigravity 代理平台及 Colab、Flow、Google Workspace 系列 CLI 与 MCP Server 将上述权益直接接入单一终端或对话式工作流。
- 背景与归属：核心订阅方案、AI Studio 计费与开发者权益由 Google（Google One、Google Cloud、Google Colab、Google Labs、Google Workspace Developers）官方定义与维护；编排接入层涵盖 Google 官方开源的 [google-colab-cli](https://raw.githubusercontent.com/googlecolab/google-colab-cli/main/README.md) 与官方推出的 [Google Workspace CLI (gwscli)](https://developers.google.com/workspace/guides/workspace-cli)，以及独立开发者 Flavio Oliva（`ffroliva`）以 MIT-licensed 协议维护的 [gflow-cli](https://raw.githubusercontent.com/ffroliva/gflow-cli/main/README.md) 和社区 Apache-2.0 开源项目 [googleworkspace/cli (gws)](https://raw.githubusercontent.com/googleworkspace/cli/main/README.md)。
- 核心实证与边界：Google AI 个人订阅划分为 Plus、Pro（US\$19.99/月）、Ultra 5x（20 TB，\$100 USD 档，月赠 US\$40 Cloud credits 与 1,000 CCUs）与 Ultra 20x（30 TB，\$200 USD 档，月赠 US\$100 Cloud credits 与 2,000 CCUs），且仅限个人 `@gmail.com` Google Accounts 订阅，与 Google Workspace 组织账号互斥。当前一手资料存在三项显式实证边界：（1）[Google One 方案页](https://one.google.com/about/google-ai-plans/) 静态源码未内嵌分地区月费标价（由地区结账接口动态加载），仅 [Google Developer Program 定价页](https://developers.google.com/program/plans-and-pricing) 明确 Pro 为 \$19.99/月、[Google Flow 帮助文档](https://support.google.com/flow/answer/16526234?hl=en) 标明 Ultra \$100 与 \$200 两档；（2）[Colab 官方博客](https://developers.googleblog.com/colab-is-now-part-of-your-google-ai-plan/) 与帮助文档未公布 T4、L4、G4、A100 GPU、H100 或 TPU VM（v5e1/v6e1）的固定每小时 CCU 扣费率（按实例内存配置与负载动态计费），也未单列附赠 CCU 是否按 90 天滚动失效的条款；（3）工程接入侧，`google-colab-cli`（Colab CLI）仅支持 macOS 与 Linux（不支持 Windows），`gflow-cli` 因 `aisandbox-pa.googleapis.com`（Flow API 私有后端）视频上传接口在非 Chrome 环境下返回 HTTP 401 且依赖 reCAPTCHA 而无法纯 HTTP 无头调用（必须启动本地 Chromium 或 Linux Xvfb），`gwscli` 的 Google Chat API 写入操作仅限 Workspace 组织账号且需开启伴生 Google Workspace MCP 服务。
> 口径与利益披露：Google One、Google Developer Program、Google AI Studio、Google Flow、Google Antigravity 与 `gwscli` 文档均系 Google 官方商业定价与开发者引导材料，受 Google Privacy Policy、Google Cloud Terms、Gemini API Additional Terms 与 Google APIs Terms 约束，商业动机在于提升 Pro/Ultra 高客单订阅渗透率，并通过月度赠金与 \$5 Prepay 绑定门槛将个人开发者留在 Google Cloud Billing 与 Gemini API 生态内（`gwscli` 默认开启命令元数据 Telemetry）；`gflow-cli` 为独立个人开发者基于浏览器自动化维护的第三方开源工具（通过 GitHub Sponsors 募资承担真机测试消耗的 Google Flow Credits，并专设 `ACCOUNT_SAFETY`、`KNOWN_ISSUES` 与 `DISCLAIMER` 文档提示账号封控风险），`gws` 在其 README 中已明确声明非 Google 官方支持产品。

<!-- primary-visual-gallery:begin -->
![原站图表 · AI interface with a prompt bar, agent manager, flight tracker widget, and a hotel websit…](assets/auto_web_c94c7bfe_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. Google AI 订阅四档权益矩阵与消费级配额规则

根据 [Google AI Plans 官方对比页](https://one.google.com/about/google-ai-plans/) 与 [Google AI Ultra 帮助中心](https://support.google.com/googleone/answer/16286513?hl=en)，个人 Google Account 默认仅含 15 GB 基础存储；升级至 Google AI 系列方案后，权益按 Plus、Pro、Ultra 5x、Ultra 20x 四级展开：

- 存储与大语言模型基线：Google AI Plus（原 Google AI Premium 改名而来）提供 400 GB 或 2 TB 存储（覆盖 Gmail、Google Drive 与 Google Photos，支持最多 5 名家庭成员共享）、Gemini 4 Hydrogen 模型与 2 倍于非 AI 方案的用量上限（学生优惠可通过 SheerID 验证享 1 年免费或 Pro 叠加 YouTube Premium 最高 70% 折扣，最长 4 年且不含校方发行账号）。Google AI Pro（US\$19.99/月）升级为 5 TB 存储、Gemini 4 Neon（扩展至 One million / 100 万 token 上下文窗口）、Gemini Live、4 倍用量上限及 Deep Research 扩展访问。Google AI Ultra 分为 Ultra 5x（20 TB 起步，Pro 方案 5 倍配额）与 Ultra 20x（30 TB，Pro 方案 20 倍配额），解锁前沿推理模型 Gemini 4 Carbon（针对代码工程、网络安全与长程验证循环优化）、Gemini Apps 最多 1,500 页大文件上传及成员 Discord 频道；Google Search AI Mode 中 Pro 与 Ultra 亦开放 Gemini 4 Carbon 与 Nano Banana Pro 图像生成及 Personal Intelligence 早期访问（限 US）。
- 算力、研发与学习权益：Google Colab 在 Plus / Pro / Ultra 5x / Ultra 20x 分别附带每月 50 / 200 / 1,000 / 2,000 Compute Units（CCUs）。据 [2026-09-22 Google Developers Blog 公告](https://developers.googleblog.com/colab-is-now-part-of-your-google-ai-plan/)（作者 Spencer Shumway、Niv Govindaraju、Mae LaPresta），Pro 与 Ultra 解锁更高优先级加速器与更长运行时，Ultra 额外解锁不中断后台执行（uninterrupted background execution）与 Premium GPU 访问，且若用户原有 Colab Pro 等独立订阅可叠加配额；[Ultra 帮助文档](https://support.google.com/googleone/answer/16286513?hl=en) 明确 Colab 权益仅限网页端、18 岁以上用户与 Google One 家庭管理员使用（试用期会员不可用）。Android Studio 中 Pro 与 Ultra 分别提供扩展及最高限额的 Gemini 4 Neon / Gemini 4 Carbon 代理式 AI-assistance，代码受保护不用于模型训练；搭配 Gemini Code Assist 与 30 个 Firebase Studio 工作区组成完整开发包。Google Developer Program 方面，Pro / Ultra 5x / Ultra 20x 分别月赠 US\$10 / US\$40 / US\$100 的 GenAI & Google Cloud credits，标准档案加入 GEAR 或 Google Cloud Innovators 后另含每月 35 个 Google Skills（原 Google Cloud Skills Boost）学习积分（覆盖 700+ 课程与实验）。
- 多媒体创作（Google Flow 与 Google Flow Music）：据 [Google Flow 积分文档](https://support.google.com/flow/answer/16526234?hl=en)，所有用户（含非订阅者）每日可获 50 个基础 Google Flow Credits（首次生成触发 24 小时刷新，不跨日滚存；非订阅者在 UTC 14:00–17:00 高峰时段可能无法生成视频，仅可使用生图与 Google Flow Agent）。订阅者在每个计费周期首日额外获月度积分：Plus 200/月、Pro 1,000/月、Ultra \$100 档 10,000/月、Ultra \$200 档 25,000/月，未用完的月度积分不跨月结转；除 Japan 外支持地区可额外购买 AI Credits（支持家庭共享）。扣费颗粒度按单次生成条数而非请求次数计算：Gemini Omni Flash 1.2 生成 1–10 秒视频在 360p 下为 1 积分/秒（11–15 秒额外每秒 2 积分），720p 下为 3 积分/秒（11–15 秒额外每秒 6 积分），1080p 放大 1–10 秒 0 积分，4K 放大（仅 Ultra）1–10 秒 50 积分；Veo 3.1 Lite（4s/6s/8s 720p）非 Ultra 用户每次 10 积分、Ultra 用户每次 5 积分，Ultra 20x 订阅者与家庭管理员使用 Lower Priority 模式消耗 0 积分。Google Flow 已于 2026-11-05 下线 Veo Extend，并将于 2026-12-05 正式退役 Veo 3.1 Fast、Veo 3.1 Quality 与 Omni Flash 1.1。音频侧 [Google Flow Music](https://support.google.com/googleone/answer/16286513?hl=en)（`flowmusic.app`，基于 Lyria 3.5）向 Plus / Pro / Ultra 提供每月 3,000 / 10,000 / 30,000 独立积分（Ultra 对应约 6,000 首歌曲，含商业使用权）。
- 生态订阅与地区限定功能：Pro 附带 YouTube Premium Lite 个人版（多数创作者视频减少广告，YouTube Music 与音乐视频仍可能有广告且不含离线/后台播放，已有等效或完整会员时无法激活），Ultra 附带 YouTube Premium Family Plan 家庭版（覆盖 100+ 国家含 United Kingdom 等，需由家庭管理员购买以共享给同住最多 5 名成员，切换家庭组有 12 个月限制）。硬件与家居服务中，Pro 与 Ultra 均包含 Google Health Premium（替代原 Fitbit Premium，通过 Google Health Coach 与 Google Fitbit / Pixel Watch 整合 Google Fit、Health Connect、Apple Health 与个人病历），Pro 附带 Google Home Premium Standard（价值 US\$10/月，30 天事件历史），Ultra 升级为 Google Home Premium Advanced（价值 US\$20/月，24/7 事件历史）。生产力与实验室产品方面：Gemini Notebook 在 Ultra 下可支持每本最多 600 个来源；Google Meet 提供视频通话增强与 "Take notes for me"，Google Calendar 提供高级预约调度，Vids 与 Docs/Sheets/Gmail 集成 Gemini 辅助；Project Genie（Google Deepmind Genie 3 交互世界模型原型）仅向 140+ 国家的 Ultra 20x（18+）开放；AI Inbox in Gmail 与 AI Mode Deep Search 仅限 US；Chrome auto browse（需 Google Chrome 144+）限 US 与 India；Google Earth Gemini、Dreambeans（照片连接不含 Illinois 与 Texas）、Playground、Google TV Create Hub（TCL Gemini-enabled TCL Google TV）与 Google Photos Remix / Veo3 照片转视频（输出均带可见水印与不可见 SynthID 数字水印）限 US；Tasks in Gemini 除 European Union、Iceland、Liechtenstein、Nigeria、Norway、Switzerland 与 United Kingdom 外全球多数地区可用。

#### 2. Google Developer Program 赠金领用、激活周期与 Prepay 门槛

据 [Google Developer Program Plans & Pricing](https://developers.google.com/program/plans-and-pricing)、[Google Developer Program Benefits FAQ（2026-11-09 更新）](https://developers.google.com/profile/help/benefits) 与 [Google AI Studio 计费文档](https://aistudio.google.com/docs/google-ai-plans)：

- 发放时间锚点与有效期：月度 Google Cloud 赠金（Pro \$10 USD、Ultra 5x \$40 USD、Ultra 20x \$100 USD）严格按首次在 Google Developer Program My Benefits 激活领取该权益的月度周年日发放（例如 1 月 15 日首次领取则每月 15 日入账），既不按自然月 1 日发放，也不随 Google One 订阅扣费日对齐。每笔月度赠金自授予之日起 12 个月后过期，不支持跨年滚存；若 Cloud Billing 账户结算币种为英镑（GBP）或欧元（EUR），会在领取瞬间按当时汇率折算为本地币种。标准版免费权益仍包含开发者文档内的 Side Panel Chat、Code Explain 与 Search Summaries。
- 领取路径与账户绑定限制：赠金仅限主订阅人的同一 `@gmail.com` 个人账号领取（家庭组其他成员及 AI Plus 档位均无资格），且每笔赠金仅可应用至单一具备 `billing.accounts.redeemPromotion` IAM 权限的 Cloud Billing 账户（已入账赠金不可迁移至其他计费账户）。在 AI Studio 左侧菜单点击 Claim Google Cloud Credits（或 Claim free API credits），选用 Default Gemini Project 或已有项目，在 Google Cloud Console（GCP Console）绑定或新建计费账户并勾选 `Always use this billing account`（或 `Auto-apply future Google Developer Program credits`）后，后续月度赠金将自动入账。
- Prepay \$5 现金门槛与 Postpay 对比：若选择新建 Prepay Cloud Billing 预付账户，用户必须先充值至少 \$5 现金以激活大于 \$0 的付费余额（Paid Balance）；系统在扣费时优先消耗促销赠金再动用 \$5 现金余额，但一旦 Prepay 现金余额耗尽至 \$0，剩余促销赠金会立刻暂停生效，直至账户重新充值。赠金适用范围覆盖 Gemini API、Google AI Studio、Firebase、Gemini Enterprise Agent Platform（支持 Google GenAI 模型及 Imagen、Veo）与 Google Maps Platform（Google Maps API），并受 Google Cloud 标准 Discount Exclusions 约束；已绑定的付费 `GEMINI_API_KEY` 可在 AI Studio Playground、Build mode Code Assistant 及外部生产应用中通用，用户可在 AI Studio Spend 页面配置月度项目预算与 Spend Caps（或申请免绑卡的 Starter Tier 全栈部署试用）。

#### 3. 接入 Antigravity 与 AI 代理的四类核心工具链机制

1. Google Antigravity 原生代理开发平台（[Google Antigravity 定价页](https://antigravity.google/pricing)）
   - 运行界面覆盖 Antigravity App 桌面端（Windows / macOS / Linux，仅支持 English 提示词，需 18+）、Antigravity CLI、IDE Extensions 与 Python SDK，内置后台并行代理、subagents、browser use 与定时任务。
   - 配额与模型结构：个人免费版（\$0/月）按周刷新基线配额，包含 Gemini 4 Hydrogen（以及将于 2026-11-30 下线的 Gemini 3.8 Flash、Claude Sonnet 4.6 / Opus 4.6 thinking 与 GPT-OSS-120b）。Google AI Pro 与 Google AI Ultra 将配额周期缩短为每 5 小时刷新一次并提高周总量上限（Antigravity Agent Requests），解锁 `/boost` 深度推理、multi-agent teamwork、Remote Control 以及 Gemini 4 Neon、Gemini 4 Carbon、Gemini 4 Argon、Orchestrator 和 Claude Sonnet 5.5 / Opus 5.5（thinking，正式付费版 Pro 与 Ultra 可用），Ultra 另通过 Vertex AI Model Garden 获得最高限额与优先流量。基线配额耗尽后，用户可在 Settings 或 Models 选择器设置 AI Credits 超额开关（Never / Always），按标准 API 定价扣减在 `one.google.com/ai/credits` 购买的 AI Credits。组织端可采用 Gemini Enterprise Standard/Plus（\$30/席位/月起，含 \$10/\$15 席位池额度，且 Orchestrator 固定为 Gemini 4 Carbon 规划搭配 Gemini 4 Hydrogen 执行）或 \$0 席位费的 Pay-as-you-go 按量计费（第三方合作伙伴模型需管理员在 Cloud Console 开启并按 low / medium / high / max 四档思考深度计费）。

2. `google-colab-cli` 与 Colab MCP Server（[googlecolab/google-colab-cli README](https://raw.githubusercontent.com/googlecolab/google-colab-cli/main/README.md)）
   - 由 Google Colab 官方开源，支持 macOS 与 Linux（暂不支持 Windows），推荐通过 `uv tool install google-colab-cli` 或 `pip install google-colab-cli` 安装；面向交互式 Jupyter Notebooks 内代理辅助的场景另提供配套的 Colab MCP Server（`github.com/googlecolab/colab-mcp`）。
   - 核心控制面：直接从本地终端或代理 shell 调度 CPU-based VM、GPU（T4、L4、G4、A100 GPU、H100）及 TPU VM（v5e1、v6e1）运行时。常用命令包括 `colab new [-s NAME] [--gpu GPU] [--tpu TPU] [--high-mem]`（高内存规格仅对支持该规格的硬件生效且要求 Colab Pro/Pro+ 或对应高阶权益，L4 与 TPU 忽略此参数）、`colab sessions`、`colab status`、`colab stop`、`colab restart-kernel`、`colab url --open`；执行侧提供一次性临时作业调度器 `colab run`（自动开机、转发 `ARGS` 跑完脚本、Checkpoint Retrieval 回传文件并自动释放实例，亦支持 `#!/usr/bin/env -S colab run --gpu L4 --keep` shebang 直跑）、免预先上传直连执行的 `colab exec [-s NAME] [-f FILE]`（支持 `.py` 与 `.ipynb`，通过 Jupyter Contents API 传输并可在无 TTY 时配合 IPython `!` 或 `%%bash` 执行远程 shell）、非交互 EOF 管道兼容的 `colab repl`（Python REPL），以及基于 WebSocket 与 OpenSSH `ProxyCommand` 桥接 IDE 远程开发的 `colab ssh -- CMD`（要求本地具备 `ssh` 客户端与密钥）。文件与自动化命令涵盖 `colab ls/upload/download/rm/edit`（支持调用本地 `EDITOR`）、`colab drivemount`（Drive Integration，默认挂载至 `/content/drive`）、`colab install`（优先 `uv`、回退 `pip`）、`colab auth`（注入 BigQuery 与 Google Cloud Storage / GCS 凭证）、`colab usage`（实时查询 CCU 消耗率与余额）、`colab pay` 与 `colab log`（导出 `.ipynb`、Markdown、`.txt` 或 JSONL 格式日志）。鉴权默认走 OAuth2（会话元数据存于 `~/.config/colab-cli/sessions.json` 与 `settings.json`），亦可通过 `--auth adc`（Application Default Credentials）调用 `gcloud auth application-default login` 授权 `cloud-platform` 与 `colaboratory` scope。

3. `gflow-cli`：Google Flow 非官方 CLI 与 MCP Server（[ffroliva/gflow-cli README](https://raw.githubusercontent.com/ffroliva/gflow-cli/main/README.md)）
   - 由独立开发者 Flavio Oliva 以 MIT 许可在 PyPI 发布，兼容 Python 3.11+ 与 macOS、Windows、Linux，已收录于官方 MCP Registry（`io.github.ffroliva/gflow-cli`），可直连 Claude Code、Claude Desktop、Cursor、Codex、VS Code 与 Antigravity。其不依赖 Gemini 或 Vertex AI API Key，而是直接驱动用户已登录的个人 Google Flow 会话消耗月度/每日 Flow 积分。
   - 协议与代理接口：单一 Python 包同时提供 70+ 终端命令（支持 `--json`、`--out-file PATH` 与结构化退出码 `GFLOW_CLI_EXIT_CODES=2`）与 29 个 MCP 工具（由 CI-enforced 契约校验 CLI 与 MCP 能力对齐），支持 stdio（`gflow mcp run`）、Streamable HTTP（`gflow serve` 暴露 `/mcp`）以及 OpenAI-compatible REST API 图像端点（`POST /v1/images/generations` 返回 `b64_json`），仓库内自带 `AGENTS.md`、`CLAUDE.md`、`llms.txt`（LLM-readable 摘要）与 Agent Skills 配置。功能覆盖 Veo 3.1 与 Omni 1.2 Flash 视频生成（`t2v`/`i2v`/`r2v`）、`video extend --segments N`（突破单段 8 秒限制）、`video chain`（多段衔接）、`scene create`（服务端免费拼接）、Nano Banana 2.1 / Nano Banana Pro / Imagen 4 生图（输出 PNG/GIF）、角色一致性库 `gflow character create`（`@Name` 与 UUID 引用）、4K 放大、`gflow movie` 多场景渲染、`gflow instructions` 持久化 Agent-Mode 简报以及通过 `GFLOW_CLI_STORAGE_URI` 路由至 S3、MinIO 或 GCS（本地输出由 `GFLOW_CLI_OUTPUT_DIR` 控制）。
   - 传输约束、竞品边界与防烧币护栏：由于 Google 私有后端 `aisandbox-pa.googleapis.com` 在非 Chrome 环境下对视频上传返回 HTTP 401 且要求无头浏览器无法生成的 reCAPTCHA 令牌，纯 HTTP 方案已被列入受阻路径；生产环境通过持久化 Playwright Chromium（约 150 MB，首次冷启动 30–90 秒，Linux 服务器需 Xvfb，支持 `GFLOW_CLI_BROWSER_PROXY`）自适应驱动 `labs.google` 与新版 `flow.google.com`（`batchexecute` 协议，可通过 `GFLOW_CLI_FLOW_HOST` 切换，架构参考了 Keysight 网络抓包分析与 `edge-tts` / `googleapis/python-genai` 社区模式）。与 `GTAI-1/flow-mcp`、`ByteLandTechnology/flow-mcp`、`kodelyx/flow-agent` 等同类开源项目相比，`gflow-cli` 主打 `--no-spend`（不注册任何扣费工具）、`--dry-run`、`--max-credits`、已计费请求不自动重试，以及在所有报错载荷强制附带 `charged: yes | no | maybe` 与 `next_action` 字段。

4. Google Workspace CLI 官方 `gwscli` 与社区项目 `gws`（[Google Workspace CLI 官方文档](https://developers.google.com/workspace/guides/workspace-cli) & [googleworkspace/cli README](https://raw.githubusercontent.com/googleworkspace/cli/main/README.md)）
   - 官方 `gwscli`：Google 官方推出的统一命令行代理网关（官方文档明确点名适配 Claude Code、Codex 与 Antigravity），提供 Linux（x86_64 与 Linux ARM64）、macOS（Apple Silicon 与 Intel）与 Windows（x86_64 与 Windows ARM64，PowerShell `Invoke-WebRequest` / `DownloadString`）预编译二进制（支持 `GWSCLI_INSTALL_DIR` 自定义安装路径）。覆盖 Google Calendar、Google Chat、Google Docs、Google Drive、Gmail、People API、Google Sheets、Google Slides、Google Tasks 九大服务，采用运行时动态发现机制（支持 `--help`、`--schema` 与 `--show-scopes` 自省，输出结构化 JSON 供 `jq` 管道消费并支持导出 PDFs 等 MIME 类型），并支持 `gwscli skills install --dir ~/.agents/skills` 一键部署嵌入式技能文件。接入前置要求是在 GCP 项目中同时开启产品 API（如 `drive.googleapis.com`、`gmail.googleapis.com`、`calendar-json.googleapis.com`、`chat.googleapis.com`、`docs.googleapis.com`、`sheets.googleapis.com`、`slides.googleapis.com`、`tasks.googleapis.com`）与伴生 MCP 服务（`*mcp.googleapis.com`，唯 People API 共用 `people.googleapis.com`），Personal mode 可在 Auth Platform 预选上述服务并自动为 OAuth Clients 打上 `is_agentic`（Use this client for an AI-powered agent）标记以跳过普通应用审核；默认支持 `--bundle=readonly` 最小只读授权，OAuth 访问令牌每 1 小时自动刷新（本地回调依赖 `http://127.0.0.1:<port>/`，远程或 SSH 无头场景可通过端口转发或传 `--oauth_token` 注入 `ACCESS_TOKEN`）。安全侧受 Google Workspace AI Controls、Google Admin 管理员策略与人工在环确认（HITL）约束：发信、外部分享、移入 Trash / Spam 或删除等敏感写操作会在 stderr 暂停等待标准输入 `ALLOW_ONCE`、`ALLOW_TOOL_ALWAYS` 或 `DENY_ONCE`；关闭默认开启的操作元数据遥测需执行 `gwscli logging off` 或设置环境变量 `GWSCLI_TELEMETRY_ENABLED=0`。
   - 社区 `gws`（`googleworkspace/cli`）：基于 Rust 与 Google Discovery Service（Discovery Document 缓存 24 小时）实现两阶段动态 `clap` 命令树解析的 Apache-2.0 社区项目（支持 Node.js `npm install -g @googleworkspace/cli`、`brew`、`cargo`、`nix` 与 GitHub Releases 二进制，Windows 兼容 Git Bash 与 WSL，并适配 OpenClaw、Gemini CLI Extension 与 100+ `SKILL.md`）。特点是覆盖全量 Google Workspace APIs（含 `+agenda`、`+triage`、`+standup-report`、`+weekly-digest` 等便捷 helper、`--page-all` NDJSON 自动分页配默认 100 ms `--page-delay`、AES-256-GCM 凭证加密、以及通过 `GOOGLE_WORKSPACE_CLI_SANITIZE_TEMPLATE` 与 `GOOGLE_WORKSPACE_CLI_SANITIZE_MODE` 接入 Google Cloud Model Armor `--sanitize` 防提示词注入），支持经 `GOOGLE_WORKSPACE_CLI_TOKEN`、`GOOGLE_WORKSPACE_CLI_CREDENTIALS_FILE`、`GOOGLE_WORKSPACE_CLI_CLIENT_ID`、`GOOGLE_WORKSPACE_CLI_CLIENT_SECRET`、`GOOGLE_WORKSPACE_CLI_CONFIG_DIR`、`GOOGLE_WORKSPACE_CLI_KEYRING_BACKEND`、`GOOGLE_WORKSPACE_CLI_LOG`、`GOOGLE_WORKSPACE_CLI_LOG_FILE` 与 `GOOGLE_WORKSPACE_PROJECT_ID` 控制行为并直接挂载 Service Account 密钥文件；同时需要注意测试模式未验证应用受限于约 25 个 Google OAuth scope（使用 `recommended` 85+ scope 预设会报错）。`gws` 官方 README 已明确公告未来开发重心全面移交 Google 官方 `gwscli`，仅在需调用 `gwscli` 尚未收录的边缘 API 或直接使用服务账号密钥时作为保留方案。

### 二、事实纠偏与跨文冲突

- AI Studio 文档与 Antigravity / Google One 文档的订阅配额边界冲突：[Google AI Studio 官方计费文档](https://aistudio.google.com/docs/google-ai-plans) 声明 Google AI 计划不包含 Deep Research 或 Antigravity Preview 等代理的订阅配额，调用此类功能需使用绑定计费账户的付费 API Key；而 [Google Antigravity 定价页](https://antigravity.google/pricing) 与 [Google AI Ultra 帮助中心](https://support.google.com/googleone/answer/16286513?hl=en) 明确规定 Pro 与 Ultra 订阅直接涵盖 Antigravity 应用/CLI/IDE 的每 5 小时刷新基线配额与 Gemini 应用内的 Deep Research 扩展权限。实际边界在于：订阅额度仅在独立客户端或网页端产品内消耗，通过 AI Studio API 或外部 SDK 调用预览代理端点时仍按付费 API Key 计费并扣减 Developer Program 赠金。
- Google Developer Program FAQ 页面摘要与正文政策冲突：[Google Developer Program Benefits FAQ](https://developers.google.com/profile/help/benefits) 的页面自动摘要及底部历史元数据仍写有 Google Developer Program Premium 独立会员年费 \$299、年度 \$500 Cloud 赠金、认证考券、无限 Google Skills 与专家咨询；但同一页面标注 2026-11-09 UTC 更新的正文明确指出，独立 Google Developer Program Premium 与 Google Developer Program Enterprise 订阅已自 2026-09-18 起停止续费（已有月付延至 2026-10-18、年付延至 2027-09-18），权益全面并入 Google One AI Pro / Ultra（每月 \$10 / \$40 / \$100 赠金），原认证考券、\$500 考试奖励与 1 对 1 咨询均不再包含于 Google AI 计划中。
- 用量倍率分母切换与双轨积分池隔离陷阱：[Google AI Plans 对比页](https://one.google.com/about/google-ai-plans/) 中，Plus（2x）与 Pro（4x）的倍率以非 AI 方案为基准分母，而 Ultra 5x 与 Ultra 20x 切换为以 Pro 方案为基准分母；同时 FAQ 正文笼统提及 Ultra 含 Project Genie，但脚注 8 将 Project Genie 严格限定为 Ultra 20x（30 TB 档）专属。此外，Google One AI Credits（用于 Gemini、Flow、Antigravity 超额扣费，除日本外可购买且支持家庭共享）与 Developer Program Google Cloud Credits（用于 Gemini API / AI Studio / GCP / Firebase，仅限主订阅人 `@gmail.com` 使用且要求 Prepay 账户现金余额大于 \$0）属于完全独立的两套资金池，互不通用。

### 横向对比

| 订阅档位 | 存储与定价基准 | 模型与 Antigravity 配额 | Colab CCU | Flow / Flow Music 月积分 | Developer Program 月赠金 | 专属与家庭共享边界 |
| --- | --- | --- | --- | --- | --- | --- |
| Google AI Plus | 400 GB 或 2 TB；官网未嵌静态美元价 | Gemini 4 Hydrogen；Gemini 2x（非 AI 基准）；Antigravity 受限 | 50 CCUs/月 | Flow 200/月；Music 3,000/月 | 无 | 支持 5 人家庭共享；学生可享 1 年免费 |
| Google AI Pro | 5 TB；US\$19.99/月（GDP 页披露） | Gemini 4 Neon / 4 Carbon（Search）；Gemini 4x；Antigravity 5 小时刷新 | 200 CCUs/月 | Flow 1,000/月；Music 10,000/月 | US\$10/月（12 个月有效） | 含 YouTube Premium Lite、Health Premium、Home Standard（US\$10/月值）；赠金不可共享 |
| Google AI Ultra 5x | 20 TB；Flow 文档标 \$100 档 | Gemini 4 Carbon / Neon；Pro 5x 配额；Antigravity 高配额 5 小时刷新 | 1,000 CCUs/月；含后台运行与 Premium GPU | Flow 10,000/月；Music 30,000/月 | US\$40/月（12 个月有效） | 含 YouTube Premium Family、Home Advanced（US\$20/月值）；不含 Project Genie |
| Google AI Ultra 20x | 30 TB；Flow 文档标 \$200 档 | Gemini 4 Carbon / Neon；Pro 20x 配额；Antigravity 最高优先级配额 | 2,000 CCUs/月；含后台运行与 Premium GPU | Flow 25,000/月 + Veo 3.1 Lite 零积分低优模式；Music 30,000/月 | US\$100/月（12 个月有效） | 独占 Project Genie（140+ 国家）；Colab 与 GDP 仅限主账号/家庭管理员 |

| 工具名称 | 维护主体与协议 | 接入形态与核心能力 | 鉴权与运行依赖 | 关键硬约束与风险边界 |
| --- | --- | --- | --- | --- |
| Google Antigravity | Google 官方商业平台 | App / CLI / IDE Extensions / Python SDK；5 小时刷新代理池、`/boost`、Orchestrator | 个人 Google Account（Pro/Ultra）或 Gemini Enterprise（\$30/席位/月起） | 仅支持英文提示词与 18+；个人订阅与 Workspace 账号互斥 |
| `google-colab-cli` | Google Colab 官方开源 | CLI 调度 T4/L4/G4/A100/H100 GPU 与 v5e1/v6e1 TPU；`run`/`exec`/`ssh`/`drivemount`；配套 Colab MCP Server | OAuth2 或 `gcloud` ADC（`colaboratory` scope） | 仅支持 macOS 与 Linux（不支持 Windows）；`--high-mem` 需高阶权益且对 L4/TPU 无效 |
| `gflow-cli` | 独立开发者 Flavio Oliva（MIT） | 70+ CLI 与 29 个 MCP 工具（stdio / HTTP `/mcp` / OpenAI 图像端点）；`--no-spend` 与 `--max-credits` | Playwright 持久化真实 Chrome 会话登录 Flow | 非 Google 官方产品；纯 HTTP 因 401 与 reCAPTCHA 受阻；2026-12-05 前需切离将退役的 3 款旧视频模型 |
| `gwscli`（对照社区 `gws`） | Google 官方支持（`gws` 为 Apache-2.0 社区过渡项目） | 运行时动态发现 9 大 Workspace 服务、JSON 输出、`skills install`、HITL 审批（`gws` 额外含 Model Armor `--sanitize` 与 Service Account） | GCP 项目同时启用服务 API 与 `*mcp.googleapis.com`；Personal mode OAuth `is_agentic` | `gwscli` Chat 写入不支持个人账号且默认开启元数据 Telemetry；`gws` 未验证测试应用限 ~25 个 scope |

### 核心观点

- ==观点==：本工作台推断，Google AI Pro 与 Ultra 实质上是将消费级存储及音视频会员与开发者算力打包捆绑的分发渠道，其中具备最高工程杠杆的是可通过独立凭证直接挂入自动化代理工作流的四大可编程入口（Antigravity 5 小时刷新代理池、Colab CCU 云端 GPU/TPU、Developer Program 月度 Cloud 赠金与 `gwscli` 工作区连接器），网页端对话限额只是辅助层。但在实际配置时，工程侧必须将「Google One AI Credits 消费池」「Developer Program Cloud 赠金（需先充值 \$5 激活 Prepay 且禁止家庭共享）」「`gflow-cli` 有头浏览器会话积分」三条计费与安全边界严格隔离，并避免在脚本中硬编码 `gwscli` 动态命令签名或依赖将于 2026-12-05 下线的 Veo 3.1 Fast / Quality 与 Omni Flash 1.1 模型。

---

## 原文摘录与一手信源存证

> 前两天有个做短视频的朋友跟我吐槽，他一条480P的数字人口播发平台被判画质太低违规，拿本地电脑跑免费超分工具预计要卡整整6个小时，结果听劝扔给Google AI会员自带的云端L4显卡，实际开机渲染只花了153秒就拿回了1080P成片，打开后台一看，账户里居然躺着598个没用过的免费算力单元。
> — 原文摘录，文字段落 1；证据 `digest-material-c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d-excerpt-1@1`

> 其实90%订了Google AI Pro或Ultra的人，都把每月白送的A100云端显卡、10到100美元真金白银、上万点Flow视频积分和30TB云盘放过期了，今天这篇就教你把4个命令行工具接进Antigravity，连浏览器网页都不用开，待在一个对话框里把这些隐藏福利彻底榨干。
> — 原文摘录，文字段落 2；证据 `digest-material-c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d-excerpt-2@1`

一手材料：

- Google AI plans with cloud storage · Google · [原站](https://one.google.com/about/google-ai-plans/) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/60c53935fa85dbe329428faa10368f4f5e77d32031aade20ad01aacbbccd904d)
  材料版本 `digest-material-60c53935fa85dbe329428faa10368f4f5e77d32031aade20ad01aacbbccd904d@1`；获取方式 `http_full_text_snapshot`。
  > Access to Gemini 4 Hydrogen and Deep Research in Gemini. — 原文提取
  > Gemini in Google apps to help you proofread in Gmail. — 原文提取
- Use Google AI Ultra benefits - Google One Help · Google · [原站](https://support.google.com/googleone/answer/16286513?hl=en) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/366441d5c6c435d9a6b72e97dc60d40f16f1d6261ba963499cfac96981c600c8)
  材料版本 `digest-material-366441d5c6c435d9a6b72e97dc60d40f16f1d6261ba963499cfac96981c600c8@1`；获取方式 `http_full_text_snapshot`。
  > Each product has its own AI usage limits. Your usage limits depend on the features you use and your Google AI plan. — 原文提取
  > With a Google AI Ultra plan, you get the highest access to Google AI. Based on your specific Google AI Ultra plan, you get 5x or 20x usage quota in Gemini and Google Antigravity compared to the Google AI Pro plan. — 原文提取
- Google Developer Program Plans & Pricing · Google · [原站](https://developers.google.com/program/plans-and-pricing) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/94a0506094950e1b721c8073cb48750a2df5017fa9c81e86b1ca1e31ac69026b)
  材料版本 `digest-material-94a0506094950e1b721c8073cb48750a2df5017fa9c81e86b1ca1e31ac69026b@1`；获取方式 `http_full_text_snapshot`。
  > Start building in AI Studio, Gemini platform or any Google product. — 原文提取
  > Access to the entire catalog of 700+ courses, hands-on labs, and skill badges. — 原文提取
- Google Developer Program Benefits FAQ · Google · [原站](https://developers.google.com/profile/help/benefits) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/3807451f8fabd4db131c99561b1cfa4b76f041a493f53b99f40db42e5d3ed9aa)
  材料版本 `digest-material-3807451f8fabd4db131c99561b1cfa4b76f041a493f53b99f40db42e5d3ed9aa@1`；获取方式 `http_full_text_snapshot`。
  > Save and categorize content based on your preferences. — 原文提取
  > The Google Developer Program offers free tools, resources, and community support to aid developers in their journey. — 原文提取
- Google AI plans in Google AI Studio · Google · [原站](https://aistudio.google.com/docs/google-ai-plans) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/8d1db2f72df8095349f311c9401fed544a3133edf20f6cbcf66ed29db7e79447)
  材料版本 `digest-material-8d1db2f72df8095349f311c9401fed544a3133edf20f6cbcf66ed29db7e79447@1`；获取方式 `http_full_text_snapshot`。
  > Use your Google AI subscription plan in Google AI Studio and claim monthly Gemini API credits without leaving the app. — 原文提取
  > Google AI Pro and Ultra plans give you higher daily usage limits, access to more models, and monthly Google Cloud credits for the Gemini API. — 原文提取
- Manage your Google Flow credits · Google · [原站](https://support.google.com/flow/answer/16526234?hl=en) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/4b4355fad936ecf9330d670e2cd61caeb39f41a63b46790742f25afd2acb1b6e)
  材料版本 `digest-material-4b4355fad936ecf9330d670e2cd61caeb39f41a63b46790742f25afd2acb1b6e@1`；获取方式 `http_full_text_snapshot`。
  > To generate content in Google Flow, you need to use Google Flow credits or AI credits. Your Google Flow or AI credits are shared across your account, regardless of which device you use. — 原文提取
  > During peak hours, roughly 2 PM to 5 PM UTC, you may not be able to generate videos without a subscription. — 原文提取
- Google Antigravity - Pricing · Google · [原站](https://antigravity.google/pricing) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/3d54b14900739eafb61fd50dbbfabaec97ece1879625c2e13ae17f5446c9705c)
  材料版本 `digest-material-3d54b14900739eafb61fd50dbbfabaec97ece1879625c2e13ae17f5446c9705c@1`；获取方式 `http_full_text_snapshot`。
  > Start building for free, scale daily agent workflows with Google AI Pro or Ultra, or deploy organization-wide on Google Cloud. — 原文提取
  > Scale multi-workspace agent workflows across the app, CLI, and IDE Extensions with higher 5-hour refreshed quotas. — 原文提取
- Colab is now part of your Google AI plan · Google · [原站](https://developers.googleblog.com/colab-is-now-part-of-your-google-ai-plan/) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/b37bec2b74603c0cb5461c3f764d8b6b02d1d6e2b599b3e3c9e76c8acdf9ca5c)
  材料版本 `digest-material-b37bec2b74603c0cb5461c3f764d8b6b02d1d6e2b599b3e3c9e76c8acdf9ca5c@1`；获取方式 `http_full_text_snapshot`。
  > benefits, including priority access to faster accelerators and more powerful machines. — 原文提取
  > . If you already subscribe to Colab there are no changes to your subscription, Google AI subscription benefits can be stacked giving even more access to premium Colab features. — 原文提取
- googlecolab/google-colab-cli README · Google Colab · [原站](https://raw.githubusercontent.com/googlecolab/google-colab-cli/main/README.md) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/e1378de8dfe326750c7d6367db6596385a2109f18a7d8a486a461fdede0bde09)
  材料版本 `digest-material-e1378de8dfe326750c7d6367db6596385a2109f18a7d8a486a461fdede0bde09@1`；获取方式 `http_full_text_snapshot`。
  > A command-line interface for Google Colab. Provision high-performance CPU, GPU, and TPU runtimes, execute local code, manage remote files, and orchestrate automated cloud pipelines — directly from your terminal. — 原文提取
  > Designed to support seamless developer productivity, headless automation, and AI agent integrations. — 原文提取
- ffroliva/gflow-cli README · ffroliva (第三方开源) · [原站](https://raw.githubusercontent.com/ffroliva/gflow-cli/main/README.md) · [主体档案：ffroliva](../entities/people/ffroliva.md) · [本地原件](../../../raw/314e90e8e61e004160e38b3e5753ccb93202578af8726693b13facfb7f38cd1e)
  材料版本 `digest-material-314e90e8e61e004160e38b3e5753ccb93202578af8726693b13facfb7f38cd1e@1`；获取方式 `http_full_text_snapshot`。
  > \> \*\*gflow-cli is an open-source MCP server and command-line tool that automates \[Google Flow\](https://labs.google/fx/tools/flow).\*\* It generates Veo 3.1 and Omni video and Nano Banana and Imagen images from Claude Code, Claude Desktop, Cursor, Codex, VS Code or your terminal, billed to your own Google account's Flow credits. — 原文提取
  > An independent project, not affiliated with Google. — 原文提取
- googleworkspace/cli (gws) README · googleworkspace/cli (社区项目) · [原站](https://raw.githubusercontent.com/googleworkspace/cli/main/README.md) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/adfe1c02dd51ee7e99f316abf5b80b931d0780e90d9924a50eeeec83d12204c1)
  材料版本 `digest-material-adfe1c02dd51ee7e99f316abf5b80b931d0780e90d9924a50eeeec83d12204c1@1`；获取方式 `http_full_text_snapshot`。
  > \*\*One CLI for all of Google Workspace — built for humans and AI agents.\*\*\<br\> Drive, Gmail, Calendar, and every Workspace API. Zero boilerplate. Structured JSON output. 40+ agent skills included. — 原文提取
  > \> \[!NOTE\] \> The official Google Workspace CLI (\`gwscli\`) is now available. It's supported by Google and built for AI agents. Give it a try and \[tell us\](https://forms.gle/4rSpc9941Cecg1BUA) what's missing. — 原文提取
- Google Workspace CLI (gwscli) Documentation · Google · [原站](https://developers.google.com/workspace/guides/workspace-cli) · [主体档案：Google](../entities/companies/Google.md) · [本地原件](../../../raw/82760e4e0fa1be84bbc35771948e80fabcf9d624176fbf80f698487fa64ddcc0)
  材料版本 `digest-material-82760e4e0fa1be84bbc35771948e80fabcf9d624176fbf80f698487fa64ddcc0@1`；获取方式 `http_full_text_snapshot`。
  > Some Google Workspace MCP tools are currently rolling out and might be temporarily unavailable. — 原文提取
  > Save and categorize content based on your preferences. — 原文提取

归属与范围：已完成对公众号《大林的AI透视镜》所述 Google AI Pro/Ultra 权益及 4 个命令行/MCP 工具的跨一手核查，穿透至 Google One 方案页、Google AI Ultra/Pro 官方帮助中心、Google Developer Program 定价与 FAQ、Google AI Studio 计费文档、Google Flow 积分规则、Google Antigravity 定价、Google Developers 官方博客与各开源仓库 README，厘清 5x/20x 双档差异、存储与赠金口径偏差、Flow 不滚存限制、账号/家庭组/地域门槛以及社区 gws 与官方 gwscli 主体归属差异。

来源缺口：

- `not_disclosed`：one.google.com/about/google-ai-plans/ 静态网页源码未内嵌分地区月费标价（由地区结账接口动态加载），官方页面仅在 Google Developer Program 明确 Google AI Pro 为 19.99 美元/月，在 Google Flow 帮助文档标出 Google AI Ultra 100 美元与 200 美元两档，Ultra 5x 99.99 美元/月与 Ultra 20x 199.99 美元/月（早先首发 249.99 美元/月）的零头定价来自第三方追踪摘要交叉印证。 [线索](https://one.google.com/about/google-ai-plans/)
- `not_disclosed`：Google Colab 官方 FAQ 与公告未公布 T4、L4、A100 等 GPU 的固定每小时 CU 扣费标准（按实例内存配置与动态负载实时计费），也未单列 Google AI 计划附赠 CU 是否严格按 90 天（3 个月）滚动失效的公开条款页，公众号引用的 T4 1.15 CU/h、L4 1.94 CU/h 及 5 CU 跑 20 秒视频均属于外部单次实测采样。 [线索](https://research.google.com/colaboratory/faq.html)

[返回赛道总览](../赛道总览.md#digest-c94c7bfe58d37b82) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
