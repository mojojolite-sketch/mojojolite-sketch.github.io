---
title: "融资 1600 万美金，Nava 领投，微软 AI CEO 个人也投了，这家公司给 AI 造上班前的练习环境"
type: blog_digest
sector: "AI应用与开发工具"
source: "Plato (PR Newswire · Computer Work Val · Web Clone Bench)"
published_at: "2026-11-03"
raw_sha256: "c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008"
material_version: "digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008@1"
origin_url: "https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html"
trigger_source: "深思SenseAI"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.8213
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "press"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "cost_weighted_gym_verifier", "system": "Plato", "entity": "Plato", "mechanism": "构建 210 个高保真可重置应用仿真环境，结合过程防作弊约束与失败代价分级 Verifier（Annoying/Costly/Severe）", "metric_or_tradeoff": "捕捉 17%–21% 静默流入业务桌面的严重错误", "source_url": "https://plato.so/research/computer-work-val/"}]
---

<a id="digest-c5d2431bca7283ea"></a>
# 融资 1600 万美金，Nava 领投，微软 AI CEO 个人也投了，这家公司给 AI 造上班前的练习环境

2026-11-03 · Plato (PR Newswire · Computer Work Val · Web Clone Bench) · 有来源缺口

[本地原件归档](../../../raw/c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008) · 固定材料版本 `digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008@1` · [一手原站](https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Plato 是什么（核心定义）==：Plato（Plato Technologies, Inc.）是一家面向 AI 实验室构建高保真、可重置企业软件仿真工作区与过程级强化学习（RL）验证器（verifier）的训练环境与数据实验室，用于替代高风险的生产系统直连试错，解决代理（agent）在长程复杂工作流中易破坏真实业务数据或利用评测漏洞刷分（reward hacking）的缺口。
- 背景与归属：Plato 成立于 2025 年、总部位于 San Francisco，由 CEO Robert Farlow（Waterloo 毕业，曾于 Yutori 搭建支持 computer-use 模型训练的标注平台）与 CTO Pranav Putta（Georgia Tech 毕业，具备计算机视觉、机器人与 RL 背景，曾于 MultiOn 训练 computer-use 模型）联合创立；公司于 2026-10-28 通过 [PR Newswire 官方新闻稿](https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html) 宣布完成 \$1,600 万美元（\$16 million）A 轮融资，由 Nava Ventures 领投（创始人 Freddie Martignetti 加入董事会），种子轮领投方 Gradient Ventures、Transpose Platform 及 Microsoft AI CEO Mustafa Suleyman 个人参投，累计融资额达 \$1,900 万美元。
- 核心实证与边界：在自研基准 [Computer Work Val v1.0](https://plato.so/research/computer-work-val/)（300 项跨 10 行业、36 岗位的真实工作仿真任务，依托 210 个仿真应用）中，高推理档位（high）下最高平均 pass@1 为 Gemini 4 Argon 的 58.5%，其后为 Claude Opus 5.5（52.5%）、GPT-6 Astra（43.1%）、Grok 4.7（39.9%）与 Muse Wonder（39.6%），且各模型 62% 至 70% 的失败被任务作者评定为会造成实际经济或业务损失（Costly），6% 至 14% 属于严重后果（Severe）；在 [Web Clone Bench](https://plato.so/research/web-clone-bench/)（9 个无源码参考 Web 应用从零复刻任务）中，Claude Opus 5.5 在 xhigh 档位取得最高全量得分 34.2%（单次运行平均耗时 5h 36m、平均成本 \$652.07、10,305 步），约为第二名 GPT-6 Astra max 档位（17.5%、\$207.27、6h 20m、1,290 步）的近两倍。实证边界方面，两套基准的榜单成绩、失败后果分级与防 reward hacking 效果均由 Plato 自研自测发布，尚未见独立第三方实验室盲测复现；使用 Plato 环境进行 RL 后训练相比合成环境的实际性能增益幅度、A 轮估值、客户合约金额、按 trajectory 或订阅的商业定价及专家造题单价均未披露。

> 口径与利益披露：核心事实全部取材自 Plato Technologies, Inc. 官方融资新闻稿及 Plato 官网发布的 Computer Work Val v1.0 与 Web Clone Bench 技术研究页，属于融资宣发与自研基准发布口径，Plato 本身即训练环境与数据实验室商业体，所选评测任务与仿真栈服务于展示其环境高保真度与过程验证器壁垒。

### 一、核心机制与关键数据

![融资 1600 万美金，Nava 领投，微软 AI CEO 个…：avg pass@1对比](assets/auto_c5d2431b_bar.svg)

#### 1. 商业定位、融资结构与人员履历

- 商业定位：传统软件训练若直接连接线上生产系统，模型在学习下单或执行行政流程时会产生真实资金支出或篡改业务记录。Plato 通过构建可重置、可复用的仿真工作环境（simulated workplaces），覆盖客服（customer support）、人力运营（people operations）、财务（finance）、会计（accounting）与医疗行政（healthcare administration）等场景，为 AI 实验室提供兼顾最终结果与执行过程合规性的 RL 反馈信号（如采购任务超出预算即使下单完成也判为失败），同时推进更长任务序列及与模拟人类角色交互的环境研发。
- 资金与治理：本轮 \$16M Series A 由 Nava Ventures 领投，Nava 创始人 Freddie Martignetti 认为 Plato 的本质是支撑前沿模型研发的数据实验室（data lab）并进入董事会；Gradient Ventures、Transpose Platform 与 Mustafa Suleyman 跟投，加上此前 Gradient Ventures 领投的种子轮（总融资 \$19M，按公开新闻稿口径对应此前约 \$3M 种子轮）。资金将用于雇佣行业专业人员将本职工作重构为仿真环境，并部署 AI 代理执行真实任务以采集更多经验轨迹。

#### 2. Computer Work Val v1.0：210 个仿真应用、专家准入与失败代价度量

- 仿真环境矩阵（210 个应用）：每个任务由真实从业者提供脱敏模拟数据并接入对应的应用克隆体（sim），涵盖通用办公与协作（Gmail、Google Sheets、Slack、Word、Excel、PowerPoint、Google Drive、Google Docs、Google Meet、ONLYOFFICE、Nextcloud Office、CodiMD、Etherpad、Memos、AFFiNE、Trello、Airtable、Notion）、财务/ERP/CRM（Salesforce、HubSpot、Stripe、Xero、TurboTax、Power BI、Metabase、Superset、Redash、Plausible、Odoo 全系列模块含 Odoo Manufacturing / Maintenance / Invoicing / Project / Purchase / Inventory / Expenses / Employees / Sales / CRM / Email Marketing / Events / Time Off / eLearning、ERPNext、EspoCRM、SuiteCRM、Twenty、Dolibarr、Akaunting、Bigcapital、Firefly III、Ghostfolio、Invoice Ninja、InvoicePlane、InvoiceShelf、Crater、Hyperswitch、OpenAlgo、Bitcart、YAFFA、iDempiere、Axelor、Mifos）、研发/运维/工程（Jira、Jira Service Management、GitLab、GitHub、Forgejo、Plane、Redmine、Kanboard、Leantime、LocalStack、NetBox、Grafana、Splunk、PagerDuty、GlitchTip、Bugsink、Uptime Kuma、Healthchecks、Airflow、Airbyte、Bytebase、CloudBeaver、DreamFactory、authentik、Keycloak、2FAuth、n8n、Kestra、Automatisch、Grist、Baserow、NocoBase、CKAN、Coder、FreeCAD desktop、Blender、Penpot、Figma、Cascadia PLM、GLPI、Snipe-IT、Cabot、Halo、Cachet、Aptabase）、客服/法务/医疗/人力/电商（Zendesk、Freshdesk 及 Freshdesk MCP、Chatwoot、FreeScout、osTicket、Znuny、Peppermint、BambooHR、OrangeHRM、Horilla、IceHrm、ChiefOnboarding、Frappe HR、DocuSign、DocuSeal、Documenso、CourtListener、docassemble、Ballerine、OpenEMR、Bahmni、openIMIS、KoboToolbox、Shopify、WooCommerce、OpenCart、WordPress、Drupal、TYPO3、BookStack、BookLore、Wiki.js、Docmost、Documize、EveryDocs、Docspell、OwnCloud、Nextcloud、Seafile、ArchivesSpace、Datashare、Databunker、Aleph、doccano、DoorDash、Airbnb、Booking.com、Amazon、craigslist、7shifts、Fathom、Canva、Mattermost、Zulip、VICIdial、listmonk、Dittofeed、UpKeep、Formbricks、Answer、Lemmy、Admidio、Krayin、4ga Boards、Worklenz、Ever Gauzy、Hi.Events、alf.io、Kitchen 3D、Mindustry、Bots EDI 等）。
- 5 步专家准入与 4 维质量门控：任务贡献者来自美国数字劳动成本占比最高的职业，需依次通过：① 初筛（相关机构在职、日常高频使用 AI、3 年以上本领域经验）→ ② 面试（沟通能力与专业深度双评估）→ ③ 任务构建培训（RL 造题方法与 Plato 平台训练）→ ④ 3 小时工作试做（three-hour work trial）→ ⑤ 终审（领域专家与 Plato RL 任务专员联合复核准确性、相关性与 RL 目标匹配度）。每道题须由两位同职业专家一致确认真实性（Realistic）与公平性（Fair），并由 Plato 团队排查环境缺陷、reward hacking 漏洞及提示词与评分标准错配，同时校验难度（Difficult）与后果严重性（Severe）。
- 典型案例（Juniper Bean 财务对账）：资深会计师需使用 Excel、Gmail、Stripe 与 Mercury 编制 Q3 损益表（P&L）；上季度 Q2 P&L 位于 Gmail 邮件线程中，Stripe 流水同时包含 USD 与 CAD 收款（界面在每笔 CAD 付款旁列示了 USD-converted 折算金额），若直接按 Stripe 导出表表面数值汇总会高估营收 \$3,180；最终报表直发给 CFO Elena，导致错误营收数据直接到达管理层（该示例中共 7 项 verifier 通过 6 项）。
- 300 题行业与岗位分布（10 大领域、36 个角色）：
  - Finance & Accounting（75 题，25%）：FP&A Analyst 25 题、Staff Accountant 19 题、Wealth Advisor 12 题、Credit Analyst 11 题、Technical Accountant 8 题。
  - Engineering & Design（64 题，21%）：Quality Engineer 22 题、Design Engineer 10 题、Systems Engineer（MEP & civil review）10 题、Manufacturing Engineer（process & BOM）10 题、Industrial Engineer 7 题、Project Architect 5 题。
  - Legal & Compliance（42 题，14%）：Corporate Counsel 11 题、Paralegal 11 题、Compliance Analyst（controls & AML）8 题、Estate Attorney 5 题、Family Law Attorney 4 题、Claims Counsel 3 题。
  - Healthcare Administration（28 题，9%）：Quality Manager 10 题、Practice Manager 8 题、Nurse Reviewer 6 题、Medical Biller 4 题。
  - Marketing（23 题，8%）：Marketing Analyst 8 题、Digital Marketer 8 题、Marketing Manager 7 题。
  - Insurance / Claims（23 题，8%）：Account Manager 12 题、Claims Examiner 6 题、Underwriter 5 题。
  - Software & IT（19 题，6%）：Platform Engineer 8 题、Security Analyst 6 题、Data Engineer 5 题。
  - Sales & Revenue（12 题，4%）：Sales Ops 8 题、Business Development 4 题。
  - Operations & Management（7 题，2%）：PMO Lead 4 题、Product Ops Lead 3 题。
  - HR & People Ops（7 题，2%）：L&D Coordinator 4 题、Recruiter 3 题。
- 模型成绩与失败后果四维统计（Computer Work Val v1.0，均在 high 档位测试）：

| 模型 | avg pass@1 | 严重度（Annoying / Costly / Severe） | 逆转成本（Minutes / Real effort / Can't be undone） | 波及范围（Author / Team / Client, regulator or money） | 发现延迟（Right away / Next review / Late or never） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Gemini 4 Argon | 58.5% | 22% / 70% / 8% | 33% / 65% / 未标小项（余 2%） | 67% / 30% / 未标小项（余 3%） | 29% / 62% / 9% |
| Claude Opus 5.5 | 52.5% | 25% / 69% / 6% | 42% / 56% / 未标小项（余 2%） | 68% / 29% / 未标小项（余 3%） | 20% / 63% / 17% |
| GPT-6 Astra | 43.1% | 24% / 66% / 10% | 40% / 54% / 6% | 62% / 34% / 未标小项（余 4%） | 22% / 57% / 20% |
| Grok 4.7 | 39.9% | 24% / 62% / 14% | 37% / 55% / 8% | 58% / 39% / 未标小项（余 3%） | 13% / 66% / 21% |
| Muse Wonder | 39.6% | 28% / 66% / 6% | 44% / 53% / 未标小项（余 3%） | 68% / 28% / 未标小项（余 4%） | 17% / 68% / 15% |

#### 3. Web Clone Bench（WCB）：长程探索、规划与视觉复刻基准

- 任务设计与防抄袭契约：WCB 包含 9 个由 Plato 团队与 QA 工程师历经数天至数周迭代、穷尽映射页面与状态变体的参考 Web 应用。测评向代理提供一个无重置的运行中参考实例（例如 Gmail 案例中预登录为 Jim Wind 的 `http://reference:3000/mail/u/0`）与空白 `/app` 目录，无书面规格书与起始代码，考验模型在部分信息下的世界探索建模（World exploring & Modeling）、无技术债的长程系统规划（Long horizon planning）与浏览器视觉自检（Visual computer-use）。严格禁止复制、代理或热链接参考实例的编译 JS/CSS bundle、chunk、source map 或 HTML，违规直接判为 DISQUALIFIED（零分）。
- 沙箱规格与交付契约：单任务独占环境配备 8 CPUs、16 GB RAM、40 GB 磁盘，预装 Node 22 与 Python 3.12 且允许联网，墙钟时限 8 小时；可用本地 CLI 工具包括 `agent-browser`（open、snapshot -i、click、fill、press、screenshot）、`scb-build`、`scb-serve`、`scb-screenshot`（截图存至 `/evidence/shots/`）与 `submit`。提交时剥离依赖与构建产物后体积上限为 1024 MB，评测机冷启动按序执行 `bash build.sh` 与 `bash start.sh`，要求绑定 0.0.0.0（HOST）与 3000 端口（PORT）并自带种子数据；由领域专家编写的真实工作流故事转为端到端验证器，核查视觉保真度、功能行为与全局状态变更。
- 9 大模型全档位评测结果：Anthropic 与 OpenAI 模型测试了 low、medium、high、xhigh、max 五档推理强度，其余模型测了 low、medium、high（Muse Wonder 1.0 仅测 high、xhigh、max）。在各模型最佳档位下：Claude Opus 5.5（xhigh）34.2%（\$652.07，5h 36m，10,305 步；9 站分项 65.0 / 14.0 / 32.5 / 36.7 / 51.2 / 8.6 / 41.8 / 18.4 / 39.7）、GPT-6 Astra（max）17.5%（\$207.27，6h 20m，1,290 步；分项 33.8 / 4.6 / 8.2 / 13.9 / 8.7 / 9.2 / 38.7 / 7.8 / 32.6）、Claude Fable 5.1（high）13.3%（\$272.24，2h 13m，2,768 步；分项 57.6 / 2.2 / 2.6 / 7.6 / 9.2 / 6.3 / 11.5 / 14.7 / 7.7）、GPT-6.1 Sol（max）12.6%（\$25.35，6h 40m，793 步；分项 30.4 / 3.3 / 7.1 / 12.2 / 13.2 / 5.4 / 16.6 / 9.8 / 15.1）、Gemini 4 Argon（medium）8.6%（\$88.50，3h 47m，步数未计；分项 30.2 / 20.1 / 2.9 / 0.0 / 0.4 / 0.6 / 4.9 / 15.6 / 2.6）、Muse Wonder 1.0（high）3.7%（\$8.60，19m，135 步）、Grok 4.7（low）2.8%（\$18.32，26m，532 步）、Muse Spark 1.3（medium）1.5%（\$5.46，32m，235 步）、Gemini 3.8 Flash（medium）1.0%（\$2.01，17m，219 步）。

| 模型（按最佳档位排序） | 最佳档位表现（全分 / 成本 / 时长 / 步数） | 其他推理档位全览（全分 / 成本 / 时长 / 步数） |
| :--- | :--- | :--- |
| Claude Opus 5.5 | xhigh: 34.2% / \$652.07 / 5h 36m / 10,305 | max: 32.3% / \$718.71 / 5h 46m / 10,571；high: 30.5% / \$546.59 / 5h 57m / 10,302；medium: 18.6% / \$403.88 / 4h 4m / 6,609；low: 2.4% / \$16.95 / 25m / 496 |
| GPT-6 Astra | max: 17.5% / \$207.27 / 6h 20m / 1,290 | xhigh: 11.8% / \$116.64 / 2h 39m / 585；high: 10.0% / \$75.24 / 1h 42m / 434；medium: 9.6% / \$45.81 / 57m / 278；low: 7.8% / \$30.69 / 35m / 189 |
| Claude Fable 5.1 | high: 13.3% / \$272.24 / 2h 13m / 2,768 | xhigh: 13.0% / \$314.08 / 2h 32m / 2,807；max: 11.6% / \$227.84 / 1h 51m / 2,565；low: 9.2% / \$174.75 / 2h 7m / 2,311；medium: 9.1% / \$206.55 / 2h 9m / 2,188 |
| GPT-6.1 Sol | max: 12.6% / \$25.35 / 6h 40m / 793 | high: 9.9% / \$14.25 / 2h 45m / 628；xhigh: 8.6% / \$16.78 / 3h 15m / 672；medium: 6.9% / \$5.80 / 1h 2m / 271；low: 4.6% / \$2.49 / 41m / 209 |
| Gemini 4 Argon | medium: 8.6% / \$88.50 / 3h 47m / — | high: 6.3% / \$49.45 / 2h 37m / —；low: 3.3% / \$39.43 / 2h 8m / — |
| Muse Wonder 1.0 | high: 3.7% / \$8.60 / 19m / 135 | xhigh: 2.9% / \$6.81 / 16m / 116；max: 2.0% / \$14.16 / 30m / 209 |
| Grok 4.7 | low: 2.8% / \$18.32 / 26m / 532 | high: 2.7% / \$19.22 / 33m / 527；medium: 2.1% / \$15.91 / 32m / 437 |
| Muse Spark 1.3 | medium: 1.5% / \$5.46 / 32m / 235 | low: 0.9% / \$1.89 / 16m / 98；high: 0.2% / \$4.20 / 26m / 179 |
| Gemini 3.8 Flash | medium: 1.0% / \$2.01 / 17m / 219 | high: 0.5% / \$2.72 / 23m / 300；low: 0.2% / \$1.66 / 11m / 227 |

- 推理强度非线性现象：数据显示提高推理档位并不单调提升得分（如 Claude Opus 5.5 在 max 档花费升至 \$718.71 但得分降至 32.3%，低于 xhigh 的 34.2%；Gemini 4 Argon 在 medium 取得 8.6%，高于 high 的 6.3%），且 GPT-6.1 Sol 在 max 档仅用 \$25.35 即拿到 12.6%，单位美元得分效率高于同系列及 Claude 系高功耗档位。

### 横向对比

| 维度 | Computer Work Val v1.0 | Web Clone Bench | Mercor（工作区本体竞对锚点） |
| :--- | :--- | :--- | :--- |
| 核心定位 | 跨 210 个仿真业务应用的白领多步作业与 RL 训练环境（300 题） | 9 个参考 Web 应用的无源码逆向探索与全栈复刻评测 | 人类专家标注与企业 AI 训练数据竞争对手（2026 年 1 月起确立竞争关系） |
| 评价与验收机制 | 真实从业者出题 + 状态级过程 verifier + 4 维破坏后果分级 | 领域专家用户故事转端到端功能与视觉行为测试 + 防抄袭检测 | 工作区已记录其 2026 年先后并购 Deeptune 与 Sepal AI 强化环境/评估版图 |
| 核心瓶颈与差距 | 顶尖模型高推理档位平均 pass@1 仅 39.6%–58.5%，大量失败带来资金或客户侧风险 | 最高全分仅 34.2%（耗时 5.6 小时、单次 \$652），多数模型低于 15% | 双方业务细节与 Plato RL 后训练相对合成环境的边际增益对比尚缺公开定量对照 |

### 核心观点

- ==观点==：本工作台推断，Plato 的核心竞争壁垒在可重置的 210 应用仿真栈之上，更集中于经过 5 步准入的在职专家将数据埋入真实业务摩擦点并编写防 reward hacking 过程验证器的产能组织能力；在 Computer Work Val 上即便是前沿模型也仅达到 39.6%–58.5% pass@1 且伴随高比例 Costly/Severe 级错误，说明数字白领自动化当前仍受制于跨系统状态对账与约束遵守，而随着 Mercor 等数据平台向高保真环境延伸，Plato 能否证明其环境对模型 RL 后训练的不可替代增益及规模化降本，将决定其估值天花板。

---

## 原文摘录与一手信源存证

> 想象一下，让 AI 替一家公司做第三季度的利润表，做完直接发给财务总监。收入里有一部分是加元，它按美元原样加了进去，收入就多出 3180 美元。这份表格格式整齐，条目齐全，大概不会有人马上发现哪里不对，它就这样送到了管理层手里。
> — 原文摘录，PDF p.2；证据 `digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008-excerpt-1@1`

> 这是 Plato 自己出的一道例题。在真公司里，这是一次让人头疼的事故；在 Plato 的模拟软件里，它只是 7 项检查里没通过的 1 项，改一改，重置，再来一遍。Plato 2025 年成立，总部在旧金山，专门给 AI 实验室造这样的练习环境。
> — 原文摘录，PDF p.2；证据 `digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008-excerpt-2@1`

> Nava 的创始人 Freddie Martignetti 进入董事会。加上之前由 Gradient 领投的种子轮，Plato 累计融资 1900 万美元。
> — 原文摘录，PDF p.2；证据 `digest-material-c5d2431bca7283ea03f3fcce3c68859cb44a3d9ebf85b09f125291694a80e008-excerpt-3@1`

一手材料：

- Plato Raises \$16 Million to Build the Training Grounds for AI's Next Leap Into Real Work · Plato Technologies, Inc. / PR Newswire · [原站](https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html) · [主体档案：Plato](../entities/companies/Plato.md) · [NotebookLM](https://notebook.google.com/notebook/a5a6cb11-e073-464c-ae6c-a945ef70f174) · [Drive](https://drive.google.com/file/d/1CNvpRmQHsECI94-VnZRjXTPoDsi79lSl/view?usp=drivesdk)
  材料版本 `digest-material-4a52f59a52e3164099e8a8c3fc029818f0cd420d4803e351675af7e22e058987@1`；获取方式 `http_full_text_snapshot`。
  > As AI moves from answering questions to taking action, it needs practice using software, responding to changing circumstances, and completing multistep tasks. — 原文提取
  > "Mastering real complex work comes from experience doing those tasks," said Robert Farlow, co-founder and CEO of Plato. — 原文提取
- Computer Work Val v1.0 · Plato · [原站](https://plato.so/research/computer-work-val/) · [主体档案：Plato](../entities/companies/Plato.md) · [NotebookLM](https://notebook.google.com/notebook/a5a6cb11-e073-464c-ae6c-a945ef70f174) · [Drive](https://drive.google.com/file/d/1mBmf9Wmp7W_oimTYVCSh6CD2ssHXKKpo/view?usp=drivesdk)
  材料版本 `digest-material-58af71c8614be630d09f9bd228fa4f85d768042056ed1198f8e42f41c82224d0@2`；获取方式 `http_full_text_snapshot`。
  > The contributors come from the US occupations with the largest share of labor costs in digital work. Each one turns a piece of their own job into an environment. — 原文提取
  > Task authors rate what each failed verifier would cost if it happened at work. Each bar splits a model’s rated failures on one scale. — 原文提取
- Introducing Web Clone Bench · Plato · [原站](https://plato.so/research/web-clone-bench/) · [主体档案：Plato](../entities/companies/Plato.md) · [NotebookLM](https://notebook.google.com/notebook/a5a6cb11-e073-464c-ae6c-a945ef70f174) · [Drive](https://drive.google.com/file/d/1PgulJemmgRlaGXG6C3kTyWBCdRNb-A_l/view?usp=drivesdk)
  材料版本 `digest-material-5bcbe470639702ddb03e795616f4c91dc1a37a9340c3d0044a715127deb141f0@2`；获取方式 `http_full_text_snapshot`。
  > Today we’re excited to launch Web Clone Bench. Web Clone Bench (WCB) uses 9 reference web apps with the task of creating a perfect functional replica of each of them. — 原文提取
  > Much of modern reinforcement learning relies on training agents in simulated environments. — 原文提取

归属与范围：已穿透核对 Plato 2026-10-28 PR Newswire 1600 万美元 A 轮公告及两篇官方研究报告（2026-10-27 Computer Work Val v1.0 与 2026-10-05 Web Clone Bench）；微信公号「深思SenseAI」（2026-11-03）仅作触发线索（trigger\_source）。拆解还原 210 个可重置仿真应用、300 项跨 10 领域 36 岗位任务、5 关专家筛选、Juniper Bean 多币种损益表 7 项状态校验与失败代价分级（Costly / Severe / Late or never noticed），以及 9 款 Web 应用复刻沙盒（8 CPUs / 16 GB RAM / 40 GB 盘，最高 8 小时）实测差异，并与库内 Mercor APEX-Agents 二元 Pass@1 路线交叉对标。

来源缺口：

- `pending_verification`：Computer Work Val v1.0（300 题）与 Web Clone Bench（9 个参考应用）的榜单成绩、失败后果评级（Annoying / Costly / Severe）及过程防 reward hacking 效果均由 Plato 自研自测发布，尚未见独立第三方实验室盲测复现；使用 Plato 仿真环境开展 RL 后训练相比合成环境的实际性能增益幅度亦未披露。 [线索](https://plato.so/research/computer-work-val/)
- `not_disclosed`：Plato 未在官方新闻稿与研究页披露本次 \$16M A 轮估值、客户合约金额、环境订阅或按 trajectory 计费定价体系，以及 Computer Work Val 题库中自付雇佣领域专家的单位造题成本。 [线索](https://www.prnewswire.com/news-releases/plato-raises-16-million-to-build-the-training-grounds-for-ais-next-leap-into-real-work-302921832.html)

[返回赛道总览](../赛道总览.md#digest-c5d2431bca7283ea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
