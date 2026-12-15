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

- ==观点==：本工作台推断，==Hercules以自建底层基础设施与自动安全审计切入存量中小企业ERP与CRM替代，商业留存取决于生产级运维可靠性与实际业务贴合度==。
- ==定义==：==Hercules是Zeus AI Labs推出的企业软件AI构建与托管平台==，用自然语言生成并运行含认证、数据库、支付与自动审计的业务系统。
- 背景与归属：据Hercules官方公告（Brendan Falk，2026-12-09）及财经报道；融资方披露ARR未获独立审计（利益披露）。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_e5a1e62a_fig1.webp)
![触发稿配图](assets/auto_web_e5a1e62a_fig2.webp)
<!-- primary-visual-gallery:end -->

## 一、融资结构、创始脉络与市场定位

- 融资与治理结构：2026年12月9日，美国旧金山AI企业软件平台Hercules（注册实体Zeus AI Labs, Inc.）宣布完成4,100万美元A轮融资，由General Catalyst领投，Andreessen Horowitz（a16z）、Square Peg、Skip Capital、Athletic Ventures及来自OpenAI、Anthropic、SpaceX与Google的天使投资人参与跟投。此前a16z已于2025年向公司投入500万美元未公开种子轮，累计融资达4,600万美元；本轮后前SAP与Dropbox首席技术官（CTO）、现任General Catalyst董事总经理Quentin Clark加入Hercules董事会。
- 创始团队背景：公司由CEO Brendan Falk（哈佛大学毕业）与CTO Grant Gurvis于2025年联合创立。二人此前于2020年共同创办命令行开发工具Fig（General Catalyst自2020年起即投资Fig），2023年Fig被Amazon Web Services（AWS）收购（时年Falk 25岁），二人随后分别出任Amazon Q Developer首席产品经理与Amazon Q CLI首席工程师（该工具后演进为Amazon Kiro CLI）。
- 客群转向存量实体企业：Brendan Falk明确将Salesforce、SAP与ServiceNow视为直接竞争对手，主攻制造业、建筑业、物流与批发等已具备稳定经营现金流的企业客户，用于替代刚性标准化SaaS以及报价数十万美元、交付周期6至8个月的传统外包开发。

## 二、全栈自建底座与生产级安全审计架构

- 自建十项基础设施原语：针对非工程人员使用Claude Code或Codex耗费数万美元却难以部署上线（涉及数据库设计、权限边界、软删除保护、域名与邮件配置及持续维护）的工程断层，Hercules自建全部底层运行组件：Hercules AI Harness（替代Claude Code与Codex）、Hercules Auth（替代Clerk与Auth0）、Hercules Hosting（替代Vercel与Cloudflare）、Hercules Commerce（替代Stripe与Adyen）、Hercules Email（替代Resend与SendGrid）、Hercules Files & Media（替代Cloudinary与Cloudflare Images）、Hercules Roadmap（替代Linear与Jira）、Hercules Mobile（替代Expo并支持Google Play与App Store打包）、Hercules AI Gateway（替代OpenRouter）及Hercules Notifications（替代OneSignal与Knock）。
- 应用复杂度与代码可迁移性：平台默认将数据库、版本控制、权限与支付集成至每个生成应用，部分客户生产应用已超过100万行代码并经历10,000次以上代码提交，同时支持用户随时导出完整代码迁移至其他云环境托管。
- 24/7自动化安全审计机制：2026年11月16日上线并持续更新的Hercules Security在每次应用发布后及近两周有访问记录的应用每日夜间自动触发Quick Audit，排查代码硬编码密钥、未鉴权后端函数、无速率限制登录表单与含已知漏洞的旧依赖包；付费方案支持在Autopilot面板按每小时至每四周调度Comprehensive Audit（消耗AI credits），并可开启自动修复在预览验证通过后重新发布，配合Hercules Audits与SWAT工程支持团队提供架构加固。服务条款仍明确由客户自行承担访问控制配置责任。

## 三、企业落地案例与商业变现口径

- 平台规模与定价阶梯：官网披露已服务超10万家企业，数千家客户从Salesforce、HubSpot、SAP与QuickBooks迁移而来。产品定价分为Free（0美元/月，含15 AI credits）、Pro（25美元/月，50 AI credits及20倍Hercules Cloud用量）、Business（199美元/月，含团队协作、RBAC与每日备份，年付享15%折扣）及Enterprise（定制定价，含SSO/SAML、SCIM与审计日志）；实际客户月支出横跨50美元至数万美元。
- Petony Transportes（巴西货运，2026-06-26案例）：总部位于圣保罗瓜鲁柳斯，拥有45名员工与70名司机，月均承运约400车次，服务Heineken、Nestle、Johnson & Johnson与Ambev。创始人Pedro Amaral此前两次委托外部开发商均未交付并损失3.3万美元（1.7万美元与1.5万美元），新系统外包报价23万美元、周期8个月；其通过Hercules在2个月内自行上线涵盖报价、调度、司机合规与跨州税务的一体化ERP，避免增聘6名行政人员，替代月费约1,500美元的旧运输管理系统（年省1.8万美元），并据其估算营收增长约20%（且计划为新州仓库构建管理系统再省约9,600美元/年）。
- MMA Plumbing（荷兰管道与家居维修）：成立于2002年，年服务约4,000名客户、拥有100余名全职员工与自由职业者。创始人Rachid Ghazil拒绝最低25万欧元的外包报价，数周内在Hercules建成含46个模块的内部系统MMA Workflow，全面替代Exact与Visma；另用2天借助Hercules Internationalization、Files & Media与Audits重构含4,000个荷兰城市着陆页的SEO站点并无损继承旧URL权重（此前外包排期约6个月）。
- McHale Komatsu与Kingdom Construction：英国及爱尔兰小松工程机械经销商McHale Komatsu（年营收数亿美元级）将CRM与配置定价报价（CPQ）从Salesforce整体迁移至Hercules；美国德州总承包商Kingdom Construction通过自建系统替代4家软件供应商，年省3万美元。
- 收入增长指标：Falk披露Hercules年化收入运行率（ARR Run Rate）由2026年1月约100万美元攀升至11月数千万美元，人均年化收入约300万美元，部分客户因业务流程贴合带来营收增益而愿意支付高于原SaaS的月费。

## 四、交叉核查与口径边界

- ARR运行率与分母披露边界：`本工作台核查`显示，Hercules未公开精确营收、本轮投后估值、员工总人数、付费客户数量与净留存率（NDR），亦无经独立审计的财务报表；依据单月订阅加AI credit消耗年化推算的ARR Run Rate受建站迁移初期脉冲消费影响显著，与长期契约型SaaS收入稳定性存在结构差异。
- 客户ROI证言与代码安全边界：Petony Transportes（节省23万美元与营收增长20%）、MMA Plumbing（25万欧元对比）均出自公司与客户单方证言，缺乏第三方审计验证，且McHale Komatsu尚未公开独立案例页可供交叉复核。此外，财经报道引述IBM 2026年6月分析指出AI辅助开发交付提速4倍但安全问题增加10倍，另有研究显示45%的AI生成代码任务存在安全漏洞；同一时期AI应用构建平台Anything与Rocket相继宣布关服，验证了缺乏持续运营留存与生产级可靠性的平台面临高流失压力。

## 五、横向对比

| 标的 | 目标客群与切入场景 | 底层交付与商业模式 | 披露融资与规模口径 | 主要风险与边界 |
| --- | --- | --- | --- | --- |
| Hercules (Zeus AI Labs) | 存量实体中小企业（制造/物流/建筑/批发）替代Salesforce与SAP | 自建10项生产原语 + 24/7自动安全审计；Free至199美元/月+AI credits及Enterprise定制 | 累计融资4,600万美元（A轮4,100万美元由General Catalyst领投）；称ARR从1月100万美元增至11月数千万美元 | ARR与客户ROI未经审计，权限配置责任归客户，安全漏洞与建站完成后的长期留存待验证 |
| [Rocket (Rocket.new / 原 DhiWise)](./%E5%8F%88%E4%B8%80%E5%AE%B6%E9%AB%98%E4%BC%B0%E5%80%BCAI%E6%98%8E%E6%98%9F%E6%9A%B4%E9%9B%B7%EF%BC%9A%E8%9E%8D%E8%B5%842500%E4%B8%87%E7%BE%8E%E9%87%91%E3%80%81%E5%8F%AB%E6%9D%BFLovable%EF%BC%8C%E6%9C%88%E5%BA%95%E5%85%B3%E6%9C%8D%E6%B8%85%E7%AE%97%EF%BC%8CVibe%20Coding%E7%AC%AC%E4%B8%80%E5%BC%A0%E5%A4%9A%E7%B1%B3%E8%AF%BA%E9%AA%A8%E7%89%8C%E5%80%92%E4%B8%8B%E4%BA%86.md) | 创业者、产品团队与SMB应用构建及战略分析 | 组合大模型生成PRD、全栈/移动应用与竞品情报；25至350美元/月 | 累计股权融资2,520万美元；2026年拟以5亿美元估值再融失败，于2026年12月31日关服清算 | 尽调被指实际ARR远低于对外口径且票据不符，缺乏不依赖单一创始人的留存曲线 |
| Lovable / Replit | 个人开发者、创作者与初创团队快速原型及Web应用生成 | AI编程沙盒与第三方云/认证/数据库集成；订阅加用量计费 | 行业头部Vibe Coding平台（Hercules与Rocket共同对标的参考对象） | 面临基础模型原生能力下沉，部分项目验证结束后即停止付费 |
| [Aries Global (General Catalyst CVF)](../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/blogs/AI%E8%AE%A9%E8%BD%AF%E4%BB%B6%E6%9B%B4%E5%A5%BD%E5%81%9A%E4%BA%86%EF%BC%8C%E4%B8%80%E5%AE%B6%E8%8B%B1%E5%9B%BD%E5%88%9D%E5%88%9B%E5%85%AC%E5%8F%B8%E5%8D%B4%E8%9E%8D%E4%BA%865%E4%BA%BF%E7%BE%8E%E5%85%83%E5%8E%BB%E6%94%B6%E8%B4%AD%E8%80%81%E8%BD%AF%E4%BB%B6.md) | 永久收购并AI改造传统B2B垂直软件（医疗/政企/金融） | General Catalyst CVF 5亿美元非稀释收益分成资金 + AriesOne与驻场工程师改造 | 成立2年收购逾10家标的（过往ARR 1,500万至2,000万美元），团队超400人、服务逾6,000家客户 | CVF收益分成比率与封顶倍数未公开，驻场改造成本与净留存率增量待验证 |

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
