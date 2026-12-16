---
title: "Google AI 个人订阅梯度与 Antigravity 四工具链：配额账本、赠金规则与自动化边界"
type: blog_digest
sector: "AI应用与开发工具"
source: "Google · Google Cloud · Google Developers"
published_at: "2026-11-26"
raw_sha256: "c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d"
material_version: "digest-material-c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d@1"
origin_url: "https://one.google.com/about/google-ai-plans/"
trigger_source: "大林的AI透视镜"
trigger_url: "https://mp.weixin.qq.com/s/U4EuDUJuj2erDCG5imGz2w"
trigger_title: "别让白送的A100显卡和100美元过期，把这4个工具接进Antigravity，一个对话框榨干Google会员隐藏福利"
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
# Google AI 个人订阅梯度与 Antigravity 四工具链：配额账本、赠金规则与自动化边界

2026-11-26 · Google · Google Cloud · Google Developers · 有来源缺口

[本地原件归档](../../../raw/c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d) · 固定材料版本 `digest-material-c94c7bfe58d37b827eff8b1829f75aa742c825cb2ccedcee0d5d75c7ed41f78d@1` · [一手原站](https://one.google.com/about/google-ai-plans/) · [触发线索（大林的AI透视镜）](https://mp.weixin.qq.com/s/U4EuDUJuj2erDCG5imGz2w)

> [!IMPORTANT]
> 用户关注点（TG）：哇，好好整理一下gemini ultra附送的权益才行

## 观点

- 观点：Google AI 个人 `@gmail.com` 订阅把高配额 Gemini 4、Colab GPU/TPU 算力单元、Flow 视频积分与每月最高 US\$100 Cloud 赠金打包进单一阶梯，配合 Antigravity 与四类 CLI/MCP 工具可压低独立开发者算力成本，但赠金预付激活、家庭不可共享、非官方 Flow 反爬与个人号 Chat 写权限限制决定了其更适合作原型与个人批处理而非企业生产底座。
- 定义：针对 Google AI Plus/Pro/Ultra 个人订阅权益清单及四套周边代理工具链（Antigravity、`google-colab-cli`、`gflow-cli`、`gwscli`/`gws`）的实操拆解与条款核验。
- 背景与归属：综合 Google One 与 Google Developer Program（GDP）官方条款、GitHub 仓库文档及开发者实测整理；微信原标题强调「白送 A100 显卡和 100 美元」，实为绑定付费档位与预付现金门槛的阶梯权益。

<!-- primary-visual-gallery:begin -->
![原站图表 · AI interface with a prompt bar, agent manager, flight tracker widget, and a hotel websit…](assets/auto_web_c94c7bfe_fig1.webp)
<!-- primary-visual-gallery:end -->

## 四档个人订阅配额与 GDP 赠金条款

个人 `@gmail.com` 订阅与 Google Workspace 企业账号互斥。原独立销售的 GDP Premium（\$299/年）已于 2026-09-18 停止续费并全面并入 Google One 订阅体系，使云赠金、远程算力与多模态创作积分统一归口至个人会员梯度。四档核心权益差异如下：

| 订阅档位 | 月费与存储 | 模型与 Colab 算力（CCUs） | Flow / Music 月配额与专属权益 | GDP Cloud 月赠金 |
| --- | --- | --- | --- | --- |
| Plus | 400 GB / 2 TB | Gemini 4 Hydrogen；50 CCUs | Flow 200 / Music 3,000 | 无 |
| Pro | US\$19.99/月；5 TB | Gemini 4 Neon 1M；200 CCUs | Flow 1,000 / Music 10,000；含 YT Premium Lite / Home Standard | US\$10/月 |
| Ultra 5x | \$100 档；20 TB | Pro 5× 配额，Gemini 4 Carbon；1,000 CCUs + 后台/Premium GPU | Flow 10,000 / Music 30,000；含 YT Premium Family / Home Advanced | US\$40/月 |
| Ultra 20x | \$200 档；30 TB | Pro 20× 配额；2,000 CCUs + 后台/Premium GPU | Flow 25,000 + Veo 3.1 Lite 零积分低优；独占 Project Genie | US\$100/月 |

- 赠金发放与激活限制：GDP 月度 Cloud credits 按首次领取周年日按月发放，自发放起 12 个月过期，且仅限订阅主账号领取、不可通过家庭组共享；Prepay 预付账单账户必须先充值 >=\$5 现金激活，一旦现金余额归零，剩余促销赠金将暂停抵扣。
- 计费隔离与模型退场：AI Studio 通过 API Key 调用预览模型或代理流程不消耗 Google One 订阅配额，而是直接走付费 API 账单扣减赠金；Flow 旧版模型 Veo 3.1 Fast/Quality 与 Omni Flash 1.1 定于 2026-12-05 退役，旧工作流须提前迁移至新版管线。

## Antigravity 与四类 CLI/MCP 工具链实测边界

通过本地终端与 MCP 协议把分散在网页端的会员权益接入同一代理对话窗，是开发者榨干配额的主要打法，但四套工具在官方支持度与风控边界上差异显著：

- Google Antigravity：提供 App、CLI、IDE 与 SDK 四种形态，面向 18+ 英语区用户；Pro/Ultra 档每 5 小时刷新配额，支持 `/boost` 临时提速与 Orchestrator 多任务编排，企业版起价 \$30/席位。
- `google-colab-cli`（官方开源）：仅支持 macOS 与 Linux，可直接调度 T4、L4、G4、A100、H100 GPU 及 TPU v5e1/v6e1，内置 `run`、`exec`、`ssh`、`drivemount`、`usage` 子命令及 Colab MCP 接口，将远程算力无缝接入本地编码代理。
- `gflow-cli`（Flavio Oliva，MIT 协议非官方）：封装 70+ CLI 命令与 29 个 MCP 工具，内置 `--no-spend` 与 `--max-credits` 防超支护栏；但纯 HTTP 请求受 401 鉴权与 reCAPTCHA 拦截，必须依赖持久化 Playwright Chrome 与 Xvfb 虚拟显示维持会话。
- 官方 `gwscli`：动态发现 9 大 Google Workspace 服务，支持 `is_agentic` OAuth 标记与 HITL 人工审批，但默认开启元数据遥测且个人 `@gmail.com` 账号不支持 Google Chat 写入。
- 社区 Rust `gws`：额外支持 Model Armor `--sanitize` 脱敏与 Service Account，惟未验证测试应用受约 25 个 scope 上限约束，目前开发与维护重心已移交官方 `gwscli`。

## 交叉核查与口径边界

本工作台核查确认三项边界：其一，A100/H100 实际分配受 Colab 动态库存与 CCUs 消耗速率制约，Ultra 档虽含后台运行与 Premium GPU 入口，并不等同于独占物理卡；其二，`gflow-cli` 属社区逆向封装，面临 Google 前端风控随时失效风险；其三，各档位定价与 YouTube/Home 捆绑权益存在地区差异，非美区账号以本地结算页为准。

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
