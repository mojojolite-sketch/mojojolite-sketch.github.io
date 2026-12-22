---
title: "Hercules raises $41M Series A led by General Catalyst"
type: blog_digest
sector: "AI应用与开发工具"
source: "Hercules · BigGo Finance"
published_at: "2026-12-09"
raw_sha256: "e5a1e62a4003cdf47fe09386d50dd8c45eb3631d61062de8b9faaee831f07093"
material_version: "digest-material-e5a1e62a4003cdf47fe09386d50dd8c45eb3631d61062de8b9faaee831f07093@1"
origin_url: "https://hercules.app/blog/series-a"
trigger_source: "Vibehood"
trigger_url: "https://mp.weixin.qq.com/s/eJwXFip3UEhWq66r-JmXAA"
trigger_title: "Hercules 融资 4100 万美元：Vibe Coding 不再造玩具，开始挑战 Salesforce 和 SAP"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["企业交付、评测与FDE治理", "AI编程与多Agent协作"]
topic_confidence: 0.3798
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Hercules Security & Audits", "entity": "Hercules", "mechanism": "每次发布后及近两周有访问的应用每日夜间自动运行 Quick Audit 排查硬编码密钥、未鉴权函数与漏洞包，付费版支持按小时至四周定时执行 Comprehensive Audit，并可通过 Autopilot 在预览验证后自动修复发布。", "metric_or_tradeoff": "自建 10 项全栈原语与 24/7 自动审计降低非工程用户上线风险，但服务条款仍由客户自行承担访问控制配置责任且需消耗 AI credits。", "source_url": "https://hercules.app/blog/hercules-security"}]
---

<a id="digest-e5a1e62a4003cdf4"></a>
# Hercules raises \$41M Series A led by General Catalyst

2026-12-09 · Hercules · BigGo Finance · 有来源缺口

[本地原件归档](../../../raw/e5a1e62a4003cdf47fe09386d50dd8c45eb3631d61062de8b9faaee831f07093) · 固定材料版本 `digest-material-e5a1e62a4003cdf47fe09386d50dd8c45eb3631d61062de8b9faaee831f07093@1` · [一手原站](https://hercules.app/blog/series-a) · [触发线索（Vibehood）](https://mp.weixin.qq.com/s/eJwXFip3UEhWq66r-JmXAA)

## 观点
- 观点：==Hercules（Zeus AI Labs）完成 General Catalyst 领投的 \$4,100 万 A 轮融资，以全栈自建==10 项底层原语与 24/7 自动化安全审计切入存量中小企业 ERP 与 CRM 替代，但长期留存取决于百万行级生成应用的运维可靠性与业务贴合度。
- 定义：Hercules 是面向非工程人员的企业软件 AI 构建与托管平台，借自然语言生成并托管含认证、数据库、支付与自动安全审计的生产系统。
- 背景与归属：据 CEO Brendan Falk 2026-12-09 官方公告及 BigGo Finance 报道；累计融资 \$4,600 万（含 2025 年 a16z \$500 万种子轮）；自报客户规模与 ROI 未经独立审计。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_e5a1e62a_fig1.webp)
![触发稿配图](assets/auto_web_e5a1e62a_fig2.webp)
<!-- primary-visual-gallery:end -->

## 提问前提：生成代码已普及，为什么非工程企业仍用不上生产级软件

在 Claude Code 与 Codex 等 AI 编程工具普及之后，市场常认为只要自然语言能写出代码，中小企业就能告别昂贵软件。但实体企业落地暴露出尖锐断层：制造业、建筑、物流与批发等现金流稳健的存量企业，真正卡住上线的环节集中在工程托管与安全合规（鉴权、数据库、支付、邮件、移动端打包与漏洞防护）。非工程负责人即便用通用工具生成代码，仍难以独立部署运维；传统路径同样昂贵，Salesforce、SAP、ServiceNow 等套件流程刚性，定制外包则动辄报价数十万美元、耗时 6 至 8 个月。

Hercules 的核心前提由此成立：要让非工程人员独立运行企业级 ERP（企业资源计划，统筹采购、库存与财务的核心系统）与 CRM（客户关系管理，追踪线索与订单的业务系统），平台必须把代码生成之外的整套云端底座与安全运维全部封装成内置原语。

## 推导链条：融资治理、全栈十项原语与实体企业落地实证

### 融资治理与创始脉络

本轮 \$4,100 万 A 轮由 General Catalyst 领投，a16z、Square Peg、Skip Capital、Athletic Ventures 及来自 OpenAI、Anthropic、SpaceX、Google 的天使跟投；叠加 2025 年 a16z \$500 万种子轮，累计融资 \$4,600 万。前 SAP 与 Dropbox CTO、现任 General Catalyst 董事总经理 Quentin Clark 加入董事会，补齐企业软件治理经验。

创始团队由 CEO Brendan Falk（哈佛毕业）与 CTO Grant Gurvis 于 2025 年联合创立。二人 2020 年创办命令行工具 Fig（2023 年被 AWS 收购），随后分别任 Amazon Q Developer 首席产品经理与 Amazon Q CLI（后演进为 Amazon Kiro CLI）首席工程师。

### 自建十项底层原语与 24/7 安全审计

为填补非工程人员从代码生成到生产上线的断层，Hercules 选择全栈自建十项原语：
- 基础底座（前 5 项）：AI Harness（驱动模型调用与多步编排的底层框架，替 Claude Code/Codex）、Auth（身份鉴权，替 Clerk/Auth0）、Hosting（云端托管，替 Vercel/Cloudflare）、Commerce（在线收单，替 Stripe/Adyen）与 Email（邮件发送，替 Resend/SendGrid）。
- 扩展模块（后 5 项）：Files & Media（媒体存储，替 Cloudinary）、Roadmap（排期追踪，替 Linear/Jira）、Mobile（双端打包，替 Expo）、AI Gateway（多模型路由，替 OpenRouter）及 Notifications（消息推送，替 OneSignal/Knock）。

工程规模上，部分客户生产应用超 100 万行代码、经历逾 10,000 次提交且支持随时导出代码迁移。安全侧，2026-11-16 上线的 Hercules Security 在每次发布及近两周有访问的应用夜间自动运行 Quick Audit（快速巡检），排查硬编码密钥、未鉴权后端、无速率限制登录与漏洞依赖；付费版支持按小时至四周运行 Comprehensive Audit（全面深度审计）并自动修复重发。

### 定价阶梯与实体企业落地案例

平台披露已服务超 10 万家企业，数千家从 Salesforce、HubSpot、SAP 与 QuickBooks 迁移。定价分 Free（\$0/月、15 credits）、Pro（\$25/月、50 credits）、Business（\$199/月含 RBAC 基于角色的访问控制与每日备份，年付 85 折）及 Enterprise（定制含 SSO/SAML 企业单点登录、SCIM 账号自动同步与审计日志），实际月付横跨 \$50 至数万美元。

- 巴西货运商 Petony Transportes（45 名员工、70 名司机、月均 400 车次，服务 Heineken、Nestle、Ambev）：此前两次外包失利亏损 \$3.3 万、新外包报价 \$23 万且耗时 8 个月；改用 Hercules 2 个月自建含报价、调度、合规与跨州税务的一体化 ERP，避免增聘 6 名行政、替代月费 \$1,500 旧系统（年省 \$1.8 万，含年省 \$9,600 仓储软件费），并自估营收增约 20%。
- 荷兰维修商 MMA Plumbing（百余人、年服务 4,000 客户）：拒绝最低 25 万欧元外包报价，数周建成 46 模块内部系统替代 Exact 与 Visma，并仅用 2 天重构 4,000 个荷兰城市 SEO（搜索引擎优化）着陆页且无损继承旧 URL 权重（原外包排期 6 个月）。

## 分歧与隐含假设：百万行自演进系统的边际运维成本

Hercules 抓住了「生成代码容易、托管鉴权与安全运维极难」的真痛点，但商业模型仍依赖两项待检验的隐含假设。其一，除 AI 自动编码与安全巡检外，公司仍配套 Hercules Audits 代码审计与 SWAT 人工专家急救支持，托底支付、权限与数据迁移等高风险上线环节。本工作台推断，当百万行级自演进应用进入长期迭代，数据库 Schema（表结构定义）迁移与复杂故障排查难度将非线性上升，SWAT 团队的边际人力成本将直接考验其软件毛利率。其二，自动化修复无法替代企业 IT 的制度治理，客户度过初期建站红利后的长期续约与留存表现尚缺公开验证。

## 交叉核查与口径边界
- 原文出处：官方公告 https://hercules.app/blog/series-a 与 BigGo Finance 报道；Falk 称年化收入运行率由 1 月约 \$1M 增至 11 月数千万美元、人均约 \$3M，但未披露精确数字与付费客户数。
- 本工作台核查确认，服务条款明确规定访问控制配置责任仍由客户自行承担，自动审计与自动修复无法豁免客户合规风险。
- 官网宣称的超 10 万家企业、Petony 20% 营收增长及 MMA 替代 ROI 均属融资官宣与客户精选案例，缺乏第三方留存率、NDR（净美元留存率）与生产故障率审计数据。

---

## 原文摘录与一手信源存证

> AI 编程工具正在从个人开发场景向企业市场延伸。过去一年，Lovable、Replit 等产品让用户通过自然语言快速搭建网站和应用，但生成一个能够运行的 Demo，与交付一套支撑企业日常经营的软件系统，仍有很大距离。
> — 原文摘录，文字段落 1；证据 `digest-material-e5a1e62a4003cdf47fe09386d50dd8c45eb3631d61062de8b9faaee831f07093-excerpt-1@2`

> 企业需要的 CRM、ERP 和供应链管理系统，涉及数据库、权限管理、业务流程、系统集成、安全及长期维护。过去，这些需求通常依赖专业开发团队或外部软件服务商完成。AI 编程正在降低开发门槛，也让企业重新评估定制软件的成本。
> — 原文摘录，文字段落 2；证据 `digest-material-e5a1e62a4003cdf47fe09386d50dd8c45eb3631d61062de8b9faaee831f07093-excerpt-2@2`

一手材料：

- Hercules raises \$41M Series A led by General Catalyst · Hercules · [原站](https://hercules.app/blog/series-a) · [主体档案：Hercules](../entities/companies/Hercules.md) / [主体档案：a16z](../entities/funds/a16z.md) / [主体档案：General Catalyst](../entities/funds/General%20Catalyst.md) · [本地原件](../../../raw/f0fcbed7c9fa1ca2f1d11994b548538dd66e94776acb75f2de025bc43b489730)
  材料版本 `digest-material-f0fcbed7c9fa1ca2f1d11994b548538dd66e94776acb75f2de025bc43b489730@1`；获取方式 `http_full_text`。
  > Today, Hercules is announcing its \$41M Series A, led by General Catalyst. Quentin Clark, the former CTO of SAP and Dropbox, will be joining our board. — 原文提取
  > Hercules makes it easy to build custom software for your business. Our customers don’t build small little hobby apps or internal tools, they build full systems of record that they run their entire business on. — 原文提取
- About Hercules | The Best AI App Builder for Business · Hercules · [原站](https://hercules.app/about) · [主体档案：Hercules](../entities/companies/Hercules.md) · [本地原件](../../../raw/fd9622143e6c0e0404108cc5ebd2444017b4c8f9b3ba0adbebc78eb09b15680c)
  材料版本 `digest-material-fd9622143e6c0e0404108cc5ebd2444017b4c8f9b3ba0adbebc78eb09b15680c@1`；获取方式 `http_full_text`。
  > Hercules is the best AI app builder for business. Describe what your business needs in plain language, and Hercules builds, hosts, and runs it without a developer. — 原文提取
  > Most businesses outgrow spreadsheets long before they can justify a six-figure agency build or an in-house engineering team. Off-the-shelf SaaS forces the company to change how it works to fit someone else's template. — 原文提取
- Pricing | Hercules · Hercules · [原站](https://hercules.app/pricing) · [主体档案：Hercules](../entities/companies/Hercules.md) · [本地原件](../../../raw/8bf28ac8663ab0e66d94243dacf824ef16d49ed9c84462a3e717a59b70cbf840)
  材料版本 `digest-material-8bf28ac8663ab0e66d94243dacf824ef16d49ed9c84462a3e717a59b70cbf840@1`；获取方式 `http_full_text`。
  > Hercules is free to start: the Free plan costs \$0 and includes AI credits every month. Paid plans are priced per month, and Enterprise pricing is custom. The plans on this page show current prices. — 原文提取
  > Hercules makes it easy to build beautiful apps, websites, and prototypes using AI. — 原文提取
- Hercules Security: automatic app security audits and fixes · Hercules · [原站](https://hercules.app/blog/hercules-security) · [主体档案：Hercules](../entities/companies/Hercules.md) · [本地原件](../../../raw/278ffc2fcda99d5eca9263041c375f211d0e4fd80a37c4321db143821e835886)
  材料版本 `digest-material-278ffc2fcda99d5eca9263041c375f211d0e4fd80a37c4321db143821e835886@1`；获取方式 `http_full_text`。
  > People building their own software on Hercules are experts in their businesses, and they know they want the apps they create to be secure. But they might not know how to do that. — 原文提取
  > Today, we’re taking that a step further by launching Hercules Security. It’s a 24/7 security team for your app. It audits your app every time you publish and on a schedule, and it can fix what it finds automatically. — 原文提取
- Petony Transportes saved \$230k with its own ERP · Hercules · [原站](https://hercules.app/customers/petony-transportes) · [主体档案：Hercules](../entities/companies/Hercules.md) · [本地原件](../../../raw/371a66cdaafc1a7f88a9f16de3037cfba73d2b7e05f367eac729d42d630bdb14)
  材料版本 `digest-material-371a66cdaafc1a7f88a9f16de3037cfba73d2b7e05f367eac729d42d630bdb14@1`；获取方式 `http_full_text`。
  > Petony Transportes is a Brazilian freight company. It runs road freight across Brazil for clients like Heineken, Nestle, Johnson & Johnson, and Ambev. — 原文提取
  > Pedro fully rebuilt and migrated his entire company's ERP and internal portal to an app he built on Hercules. His Hercules-built ERP runs quoting, dispatch, driver onboarding, finance, tax, and HR all from a single place. — 原文提取
- MMA Plumbing built a 46-module ERP and 4,000 SEO pages on Hercules · Hercules · [原站](https://hercules.app/customers/mma-plumbing) · [主体档案：Hercules](../entities/companies/Hercules.md) · [本地原件](../../../raw/1c8277f25f513bcdb38f7c6459667d68d49f7aead7009053ebdb18f85f63be19)
  材料版本 `digest-material-1c8277f25f513bcdb38f7c6459667d68d49f7aead7009053ebdb18f85f63be19@1`；获取方式 `http_full_text`。
  > MMA Plumbing is a plumbing and home services business based in the Netherlands. It handles plumbing, drain unblocking, and home repairs for ~4,000 clients per year. It was started in 2002 by its founder, Rachid Ghazil. — 原文提取
  > MMA Plumbing's business now completely runs on Hercules. Rachid built his company's own internal operating system (called "MMA Workflow"). — 原文提取
- Hercules Raises \$41 Million to Take On Salesforce and SAP With AI-Built Enterprise Software · BigGo Finance · [原站](https://finance.biggo.com/news/84a68944-5e07-4fb0-b7eb-ed8a0a376913) · [主体档案：BigGo Finance](../entities/labs/BigGo%20Finance.md) · [本地原件](../../../raw/c43147ffcf57edbdeb1707bec67ffc5647a2017ace6c4905f3d6731d800992ed)
  材料版本 `digest-material-c43147ffcf57edbdeb1707bec67ffc5647a2017ace6c4905f3d6731d800992ed@1`；获取方式 `http_full_text`。
  > Hercules, a San Francisco startup founded in 2025 by Fig founder Brendan Falk and Grant Gurvis, has raised \$41 million in a Series A round led by General Catalyst, bringing total funding to \$46 million. — 原文提取
  > The raise lands in an increasingly crowded field of so-called vibe coding platforms, where users describe what they want in natural language and artificial intelligence writes the code. — 原文提取

归属与范围：已穿透抓取 Hercules 官方 A 轮融资公告、关于页面、定价页、安全审计公告、Petony Transportes 与 MMA Plumbing 案例全文以及 BigGo Finance 英文财经报道（共 7 份 HTTP 200 一手及权威转引材料），并交叉对照本库既有 Rocket (Rocket.new) 暴雷复盘与 Aries Global 5 亿美元并购案例；TechCrunch 原站返回 HTTP 403 及未披露财务分母已登记于来源缺口。

来源缺口：

- `unavailable`：TechCrunch 原发专访（https://techcrunch.com/2026/12/09/founder-who-sold-fig-to-amazon-raises-41m-to-bring-vibe-coding-to-businesses/）返回 Cloudflare HTTP 403 拦截；已通过 Hercules 官方博客、官方客户案例与 BigGo Finance 完整报道替代取证。
- `not_disclosed`：Hercules 未公开精确营收金额、A 轮投后估值、员工总人数、付费客户总数与净留存率（NDR），亦未发布经独立审计财务报表；McHale Komatsu 迁移 Salesforce 的具体节约金额与周期未在官网单独披露案例页。

[返回赛道总览](../赛道总览.md#digest-e5a1e62a4003cdf4) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
