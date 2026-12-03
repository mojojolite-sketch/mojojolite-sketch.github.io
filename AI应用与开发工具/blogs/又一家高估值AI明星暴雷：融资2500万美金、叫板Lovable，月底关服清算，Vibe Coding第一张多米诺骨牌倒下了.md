---
title: "又一家高估值AI明星暴雷：融资2500万美金、叫板Lovable，月底关服清算，Vibe Coding第一张多米诺骨牌倒下了"
type: blog_digest
sector: "AI应用与开发工具"
source: "Rocket (Rocket.new) · TechCrunch (original report) · Moneycontrol"
published_at: "2026-11-30"
raw_sha256: "055e1c2aaa4c0f9e9694374d6a3ea9557041b6d431a9852e1d1d2cb410669f93"
material_version: "digest-material-055e1c2aaa4c0f9e9694374d6a3ea9557041b6d431a9852e1d1d2cb410669f93@1"
origin_url: "https://www.rocket.new/"
trigger_source: "深思SenseAI"
trigger_url: "https://mp.weixin.qq.com/s/M-YpVZb2KOSQOtVL3Zr7tg"
user_comments: "有趣，在日报中增加倒闭的高估值AI公司吧，这样我们可以体感一下泡沫消散的速度"
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["创始人与产品增长"]
topic_confidence: 0.5017
---

<a id="digest-055e1c2aaa4c0f9e"></a>
# 又一家高估值AI明星暴雷：融资2500万美金、叫板Lovable，月底关服清算，Vibe Coding第一张多米诺骨牌倒下了

2026-11-30 · Rocket (Rocket.new) · TechCrunch (original report) · Moneycontrol · 有来源缺口

[本地原件归档](../../../raw/055e1c2aaa4c0f9e9694374d6a3ea9557041b6d431a9852e1d1d2cb410669f93) · 固定材料版本 `digest-material-055e1c2aaa4c0f9e9694374d6a3ea9557041b6d431a9852e1d1d2cb410669f93@1` · [一手原站](https://www.rocket.new/) · [触发线索（深思SenseAI）](https://mp.weixin.qq.com/s/M-YpVZb2KOSQOtVL3Zr7tg)

> [!IMPORTANT]
> 用户关注点（TG）：有趣，在日报中增加倒闭的高估值AI公司吧，这样我们可以体感一下泡沫消散的速度

## 针对性追查与回应

- ==核心定义==：本条目核查印度 Vibe Coding 创业公司 Rocket（前身 DhiWise / Rocket.new）宣布于 2026-12-31 永久关服清算事件，并回应用户在日报中增设「高估值 AI 倒闭/清算追踪台账」以观测泡沫出清速率的机制需求。
- 背景与归属（口径与利益）：本篇研判优先核验被研究主体官方主站 [Rocket (Rocket.new)](https://www.rocket.new/)（因其未发公开关服博客，仅通过用户私信邮件与付款页弹窗通知下线）及原始一手调查报道——TechCrunch（2025-09-22、2026-04-06、2026-11-29 独家专访与关服邮件/声明核实）、Moneycontrol（2026-03-30、2026-11-18 采访 7 位知情人士的安永尽调调查）与 The Economic Times（2026-06-29 融资条款报道）原文；触发线索微信公众号 Sense AI（深思SenseAI，2026-11-30）二手编译已按规范退居 trigger_source。本工作台与文中任何机构及公司无利益关联。
- 核心实证与边界：一手报道（TechCrunch、Moneycontrol 与 The Economic Times）核实 Rocket 累计融资约 \$2,500 万、从 2025-09 种子轮至 2026-11 宣布清算仅历时 14 个月，产品历经 DhiWise → Rocket.new（Vibe Solutioning）→ Rocket 1.0（\$250–\$350/月战略报告订阅）三次转向后仍因安永尽调争议与留存承压进入外部清算；边界在于 Rocket 未发公开博客，部分内部财务与尽调细节来源于知情人士转述，已标明缺口并配套提出可量化准入门槛（峰值估值 >= \$1 亿或融资 >= \$1,500 万）的泡沫出清台账设计。

### 一、业务切口、核心机制与日报「泡沫消散追踪」台账设计回应

![原站图表 · Rocket’s website shows its shutdown dateImage Credits:Jagmeet Singh / TechCrunch](assets/auto_web_055e1c2a_fig1.png)

针对用户建议在日报（daily_report.py）中增加「倒闭的高估值 AI 公司」栏目以体感泡沫消散速度，本工作台给出如下可执行台账设计与机制落地方案：

1. 入库准入门槛与口径分级：建议在日报巡检与归档台账中设立「AI 高估值倒闭/清算追踪（Bubble Deflation Tracker）」，准入硬门槛设定为「峰值估值达到 \$1 亿以上，或累计/单轮股权融资达到 \$1,500 万以上（含 Accel、Salesforce Ventures、Khosla Ventures 等头部机构背书）」，且发生明确终局事件——区分「有序关服清算（如 Rocket 于 2026-12-31 永久下线并聘请外部机构清算）」「破产重整」与「折价人才并购后关停独立云服务（如 Meta 并购 Conductor 后关停独立云）」，严禁把正常溢价并购退出混入泡沫破灭计数。
2. 台账核心字段：每条记录固定包含 8 个字段——公司名与核心产品、赛道标签、峰值/拟定估值与累计融资额、代表投资方、巅峰对外口径 ARR 与核查/尽调口径、终局类型与关键日期（断流日/下线日）、上一轮融资至宣布关停的「生存半衰期月数」（Rocket 从 2025-09 种子轮至 2026-11 宣布清算仅 14 个月）、以及一手公告或权威调查报道直链。
3. 泡沫消散速率仪表盘指标：在日报头部汇总区增设三项滚动速率指标——过去 30 天与 90 天新增倒闭/清算公司家数、对应一级市场已蒸发股权融资总额（百万美元）、以及「融资至清算中位月数」，用来观测 AI 应用层从盲目给 10 倍以上 ARR 溢价到尽调挤水分的出清加速度。

回到 Rocket（前身 DhiWise / Rocket.new）本身，其业务演化分为三段：2021 年 4 月由 Vishal Virani、Rahul Shingala 与 Deepak Dhanak 在印度古吉拉特邦苏拉特创立 DhiWise，最初做面向开发者的工作流自动化与 Figma 设计稿转前后端代码工具；2025 年 6 月受大模型直出代码冲击，团队重做工程底座上线 Vibe Coding 平台 Rocket.new，主打「Vibe Solutioning」（解决上线第二天 Day-Two 的生产问题，生成首个全栈应用耗时约 25 分钟而非同行 3 分钟原型，并支持直接对接用户现有 Supabase 后端生成网页与原生移动应用）；2026 年 4 月 6 日推出 Rocket 1.0，在代码生成之外接入 Meta 广告库、Similarweb API 与自建爬虫等 1,000 余个数据源，转型生成麦肯锡式（McKinsey-style）商业战略与竞品 PDF 咨询报告，月订阅阶梯拉高至 \$250 至 \$350。

### 二、核心数据核查、口径纠偏与财务/产品边界

![原站图表 · Rocket’s platform generates consulting-style reports Based on text prompts given by user…](assets/auto_web_055e1c2a_fig2.png)

✅ 本工作台核查（融资历程、区域分布与关停时间线，来源：[TechCrunch 2025-09-22](https://techcrunch.com/2025/09/22/rocket-new-one-of-indias-first-vibe-coding-startups-snags-15m-from-accel-salesforce-ventures/)、[TechCrunch 2026-11-29](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)）：据 Tracxn 与 Moneycontrol 统计，Rocket 自 DhiWise 至今累计股权融资 \$2,520 万，其中早期包含 2022 年 India Quotient 与 Dholakia Ventures 参与的 \$250 万种子轮及 Accel、Together Fund 领投的 \$700 万 A 轮；2025 年 9 月（公测 3 个月后）完成 Salesforce Ventures（投资人 Kartik Gupta）领投、Accel 与 Together Fund 跟投的 \$1,500 万种子轮（估值约 \$6,000 万）。彼时 CEO Vishal Virani 披露用户突破 40 万（覆盖 180 个国家和地区）、付费订阅超 1 万人、ARR 达 \$450 万、毛利率 50% 至 55%（目标数月内升至 60%–70%），美国收入占比 26%，欧洲占 15% 至 20%，印度本土占 10%，并喊出 2025 年底 ARR \$2,000 万–\$2,500 万、2026 年 6 月冲刺 \$6,000 万–\$7,000 万的目标。2026 年 11 月 29 日，TechCrunch 记者 Jagmeet Singh 核实 Rocket 已邮件通知用户并关闭新购与续费入口：12 月 5 日切断 AI 构建消耗功能（12 月后订阅按天退款），12 月 31 日永久关服下线，公司已委任外部机构接管债务核验、投资人退出与余款遣散。

⚠️ 本工作台核查（\$5 亿估值谈判破裂与 EY 尽调红旗罗生门，来源：[The Economic Times 2026-06-29](https://economictimes.indiatimes.com/tech/funding/ai-startup-rocket-in-talks-to-raise-40-50-million-sources/articleshow/132055768.cms)、[Moneycontrol 2026-11-18](https://www.moneycontrol.com/news/business/startup/due-diligence-red-flags-why-vibe-coding-startup-rocket-s-funding-talks-fell-through-14083368.html)）：2026 年 6 月底 The Economic Times 披露 Rocket 正与 360 ONE Asset（拟出资 \$2,000 万–\$2,500 万）及 Avataar 等机构洽谈 \$4,000 万–\$5,000 万（5000 万美元上限）融资，估值跃升至约 \$5 亿。11 月 18 日 Moneycontrol 独家援引 7 位知情人士称，360 ONE 聘请曾审计 Emergent 的安永（EY）进场做财务尽调时发现三项红旗：Rocket 路演申报约 \$6,000 万 ARR，但安永核查真实 ARR 仅个位数百万美元（虚增近 10 倍）；营销支出存在前后不一致；部分发票与供应商付款记录对不上账。Rocket 发言人向 Moneycontrol 与 TechCrunch 坚决否认收入造假，辩称 9 月底 CEO Vishal Virani 突发「几乎致命的医疗事件」并确诊严重心脏疾病、回归时间未定导致融资暂停、EY 财务尽调未完结，律所法律尽调已过且无负面发现，所有银行实收款与 MRR 口径完全一致——但公司两轮长声明均拒绝公布任何经审计或脱敏后的具体收入数字，核心财务争议处于无法证伪的不透明状态。

❌ 本工作台核查（团队扩编失约与现金跑道数学矛盾，来源：[TechCrunch 2025-09-22](https://techcrunch.com/2025/09/22/rocket-new-one-of-indias-first-vibe-coding-startups-snags-15m-from-accel-salesforce-ventures/)、[TechCrunch 2026-04-06](https://techcrunch.com/2026/04/06/indian-startup-rocket-wants-its-ai-to-do-mckinsey-style-consulting-at-a-fraction-of-the-cost/)）：2025 年 9 月融资时 Rocket 团队共 58 人（主力位于低成本的苏拉特，拟在 Palo Alto 设美国总部），曾承诺未来 12 个月将印度工程与产品团队翻倍；但 2026 年 4 月团队不增反降至 57 人。更为关键的是，若真存在 \$6,000 万 ARR 与超 50% 毛利率，年毛利约 \$3,000 万，在不到 60 人的印度二线城市团队架构下理应高度造血；然而公司发言人承认 2026 年 9 月融资取消时账上「只剩一两个月现金跑道」，且离开 Virani 即无法推进下一版研发。==在缺乏单一关键人不可替代性、且仅剩数月现金的双重约束下，即便剔除匿名尽调爆料，公开运营数据本身已证伪其「高毛利千万级稳态现金奶牛」叙事。==

⚠️ 本工作台推断（产品转型散焦与实测质量边界，来源：[TechCrunch 2026-04-06](https://techcrunch.com/2026/04/06/indian-startup-rocket-wants-its-ai-to-do-mckinsey-style-consulting-at-a-fraction-of-the-cost/)）：2026 年 4 月 Rocket 1.0 宣称用户升至 150 万、年化 ARPU 约 \$4,000，却拒绝透露付费客户总数。Virani 当时坦言「现在每个人都能生成代码，代码已成为大宗商品」，试图上切 \$250–\$350/月的麦肯锡式战略咨询报告以摆脱同质化价格战；但 TechCrunch 上线前实测发现其 PDF 报告主要拼凑已有公开定价模式与竞品信息，缺少可独立核验的一手洞察。该转型未能建立高客单价企业复购壁垒，反而稀释了全栈应用生成的原始产品定位。

### 三、赛道横向对比：Vibe Coding 脉冲式 ARR 与中游挤压

1. AI 时代 ARR 口径失真与同业对照：Moneycontrol（2026-03-30）[关于 Emergent 的深度调查](https://www.moneycontrol.com/news/business/startup/emergent-s-100-million-arr-puzzle-what-counts-as-revenue-in-the-ai-era-13874558.html)揭示了印度乃至全球 Vibe Coding 赛道的共性估值陷阱。Emergent（2025-09 获 Prosus、Lightspeed、Together Fund \$2,300 万，后获 Google 战略投资及 Khosla Ventures、SoftBank 领投 \$7,000 万，估值 \$3 亿）在 2026 年 1 月宣布 \$2,500 万 ARR，数日内翻倍至 5000 万美元，2 月触及 \$1 亿，CEO Mukund Jha 坦言这是按单月实收 \$830 万–\$840 万乘以 12 外推的「年化实收运行率（Run Rate）」。传统企业 SaaS 的 ARR 依托 1–2 年期契约与高迁移成本（今年收 1000 万美元，明年大概率稳健续收 1100 万美元）；而以按 Token/Credit 额度消费为主的 Vibe Coding 工具，极易把社交媒体爆款演示带来的单月尝鲜脉冲直接乘以 12 当作稳态 ARR。印度创投圈因此将 Rocket 事件与早年 Byju's、GoMechanic、BharatPe 等治理风波并提，预计后续 B/C 轮尽调将把核心锚点从名义 Run Rate 强制切换为净留存率（NDR）与银行净现金流。
2. 产业生态位上下夹击：在 Vibe Coding 赛道，上游模型原厂 Anthropic（Claude Code）与 OpenAI（Codex）持续将全栈代码生成与执行环境内化为底座能力，下游头部平台 Cursor、Replit 与 Lovable 已占据开发者与产品经理心智及社区生态。Rocket 这类依赖 Anthropic、OpenAI 与 Google Gemini 多模型路由封装、又未建立私有执行闭环或深厚企业级合约留存的中间层应用，在模型能力拉平后用户迁移成本趋近于零，一旦一级市场停止输血即迅速触发清算。

### 核心观点
- ==观点==：Rocket 的关服清算并非孤立的创始人生病偶发事件，而是 Vibe Coding 中游封装应用在「脉冲式用量流水误作企业 SaaS ARR」与「上下游双向挤压」下的首次估值出清；缺乏私有执行闭环与真实净留存验证的高估值 AI 应用工具，将在 B 轮前后财务尽调中集中面临估值折价或停摆。

---

## 原文摘录与一手信源存证

> 你能想象一家五个月前还在谈 5 亿美元估值、对外宣称年化收入冲到 6000 万美元的 AI 编程明星，突然群发邮件通知所有用户一个月后彻底关服吗？2026 年 11 月 29 日，印度 Vibe Coding 创业公司 Rocket 做了这个决定。用户打开它的付款页面，系统已经不再接受新注册、新订阅和续费，屏幕上直接挂着一行倒计时通知，要求大家在 12 月 31 日之前把自己的代码和数据全部导走。
> — 原文摘录，文字段落 1；证据 `digest-material-055e1c2aaa4c0f9e9694374d6a3ea9557041b6d431a9852e1d1d2cb410669f93-excerpt-1@1`

> 把时间往回拨十四个月，Rocket 当时还是印度 AI 圈最风光的一张名片。2025 年 9 月，它在产品公测仅仅三个月后，就拿到了 Salesforce Ventures 领投、Accel 和 Together Fund 跟投的 1500 万美元种子轮，估值约 6000 万美元。
> — 原文摘录，文字段落 2；证据 `digest-material-055e1c2aaa4c0f9e9694374d6a3ea9557041b6d431a9852e1d1d2cb410669f93-excerpt-2@1`

一手材料：

- Rocket (Rocket.new) Official Site — Vibe Solutioning · Rocket (Rocket.new) · [原站](https://www.rocket.new/) · [主体档案：Rocket (Rocket.new / DhiWise)](../entities/companies/Rocket%20%28Rocket.new%20_%20DhiWise%29.md) · [本地原件](../../../raw/46a3bdad23f925b7599eb4ad7e0bee065ab1697b649cbb8a124c4b239a6185f9)
  材料版本 `digest-material-46a3bdad23f925b7599eb4ad7e0bee065ab1697b649cbb8a124c4b239a6185f9@1`；获取方式 `http_full_text`。
  > 1.5 million people have tried Rocket across 180 countries . — 原文提取
  > Rocket is the world's first Vibe Solutioning platform. — 原文提取
- Rocket, an Indian rival to Lovable and Replit, is shutting down · TechCrunch · [原站](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [本地原件](../../../raw/4332a871d5c10a91382fe2746a8db9e8e265c611d035a2ff194eee2b29746fc6)
  材料版本 `digest-material-4332a871d5c10a91382fe2746a8db9e8e265c611d035a2ff194eee2b29746fc6@1`；获取方式 `http_full_text`。
  > , an Indian AI startup that sought to compete with the likes of Lovable and Replit in the vibe-coding tools market, is shutting down by the end of December, the company has informed its users. — 原文提取
  > In a notice emailed to its users, Rocket said it would shut down on December 31 and urged them to download their code and data before that date. — 原文提取
- Due diligence red flags: Why vibe-coding startup Rocket's funding talks fell through · Moneycontrol · [原站](https://www.moneycontrol.com/news/business/startup/due-diligence-red-flags-why-vibe-coding-startup-rocket-s-funding-talks-fell-through-14083368.html) · [主体档案：Moneycontrol](../entities/labs/Moneycontrol.md) · [本地原件](../../../raw/eb13f43cb12943ebc509bae3b8a7a2b97572e2ce145297476a5eada7b4de9fe3)
  材料版本 `digest-material-eb13f43cb12943ebc509bae3b8a7a2b97572e2ce145297476a5eada7b4de9fe3@1`；获取方式 `http_full_text`。
  > Sometime in mid-2026, Rocket, the vibe-coding startup formerly known as DhiWise, was in advanced talks to raise \$40-50 million at a valuation of about \$500 million, a sharp increase from the roughly \$60 million valuation it commanded about a year earlier. — 原文提取
  > Investors 360 One and Avataar were planning to issue a term sheet to the Surat-based startup, which counts Accel, Together, Salesforce Ventures and India Quotient, Dholakia Ventures, as early investors. — 原文提取
- AI startup Rocket offers vibe McKinsey-style reports at a fraction of the cost · TechCrunch · [原站](https://techcrunch.com/2026/04/06/indian-startup-rocket-wants-its-ai-to-do-mckinsey-style-consulting-at-a-fraction-of-the-cost/) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [本地原件](../../../raw/f483affb4de02bef3f4f3308d9f023b309c045c7cd4a1cd4ac1638a19d75c3bd)
  材料版本 `digest-material-f483affb4de02bef3f4f3308d9f023b309c045c7cd4a1cd4ac1638a19d75c3bd@1`；获取方式 `http_full_text`。
  > is betting that the next big opportunity is the part before vibe coding: having AI help people decide what to build. It has launched a platform that produces consulting-style product strategies. — 原文提取
  > The startup, based in Surat, India, on Tuesday launched its platform, Rocket 1.0, which connects research, product building, and competitive intelligence in a single workflow. — 原文提取
- Rocket.new, one of India's first vibe-coding startups, snags \$15M from Accel, Salesforce Ventures · TechCrunch · [原站](https://techcrunch.com/2025/09/22/rocket-new-one-of-indias-first-vibe-coding-startups-snags-15m-from-accel-salesforce-ventures/) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [本地原件](../../../raw/48b231935a28f6a3d34e7dd1144597451f27a594aab9c07dfae50f5be8fc2986)
  材料版本 `digest-material-48b231935a28f6a3d34e7dd1144597451f27a594aab9c07dfae50f5be8fc2986@1`；获取方式 `http_full_text`。
  > , an Indian startup building an AI-powered app development platform, has raised \$15 million in a seed round led by Salesforce Ventures to take on viral vibe-coding rivals like Lovable, Cursor, and Bolt by letting users build full, production-ready apps from natural-language prompts rather than just quick prototypes. — 原文提取
  > Accel and Together Fund joined Salesforce Ventures in the all-equity seed round, which comes only three months after Rocket.new launched its platform in beta in June. — 原文提取
- AI startup Rocket in talks to raise \$40-50 million: sources · The Economic Times · [原站](https://economictimes.indiatimes.com/tech/funding/ai-startup-rocket-in-talks-to-raise-40-50-million-sources/articleshow/132055768.cms) · [主体档案：The Economic Times](../entities/labs/The%20Economic%20Times.md) · [本地原件](../../../raw/8f281fa8d040c4d2ae1c9e71b265a4d9595a9e6e8d628e73a501f43ce61f25df)
  材料版本 `digest-material-8f281fa8d040c4d2ae1c9e71b265a4d9595a9e6e8d628e73a501f43ce61f25df@1`；获取方式 `http_full_text`。
  > If completed at the current terms, the round will mark a sharp re-rating for the company less than a year after it raised \$15 million from Salesforce Ventures, Accel and Together Fund at a valuation of around \$60 million. — 原文提取
  > and Together Fund at a valuation of around \$60 million. — 原文提取
- Emergent’s \$100 million ARR puzzle: What counts as revenue in the AI era · Moneycontrol · [原站](https://www.moneycontrol.com/news/business/startup/emergent-s-100-million-arr-puzzle-what-counts-as-revenue-in-the-ai-era-13874558.html) · [主体档案：Moneycontrol](../entities/labs/Moneycontrol.md) · [本地原件](../../../raw/13ddd28f6f4a90cff608a31a45dc34d136b01ff60df1dfa76edd319bf4567333)
  材料版本 `digest-material-13ddd28f6f4a90cff608a31a45dc34d136b01ff60df1dfa76edd319bf4567333@1`；获取方式 `http_full_text`。
  > Emergent, a Bengaluru and San Francisco-based Artificial Intelligence (AI) startup, has found itself at the centre of a widening debate on how artificial intelligence companies report revenue. — 原文提取
  > The discussion has intensified after the company  announced a series of revenue milestones in quick succession, raising questions on whether traditional SaaS metrics apply to new-age AI businesses. — 原文提取

归属与范围：触发稿件为微信公众号「深思SenseAI」（2026-11-30）二手编译评述，已退居 trigger\_source；本工作台直接穿透并抓取 Rocket 官方主站（rocket.new）及 6 篇 TechCrunch、Moneycontrol 与 The Economic Times 一手报道全文入库。核心核查确认：Rocket 累计股权融资 \$25.2M（含 2025-09 Salesforce Ventures 领投 \$15M 种子轮），2026-06 拟以 \$500M 估值融资 \$40M-\$50M 期间被安永（EY）查出实收 ARR 仅个位数百万美元（与对外 \$60M 口径差近十倍）及营销/发票/供应商付款不一致，叠加 CEO Vishal Virani 9 月底严重心脏事件，公司于 2026-11-29 宣布 12 月 5 日切断构建功能、12 月 31 日彻底关服并由外部机构接管有序清算（通过用户邮件及付款页弹窗通知，未发公开博客）。

来源缺口：

- `not_disclosed`：安永（EY）财务尽调底稿未公开，7 位知情人士披露实际 ARR 为个位数百万美元且营销支出与发票/供应商付款存在不一致；Rocket 发言人否认但全程未公开银行实收流水或具体真实收入数字。 [线索](https://www.moneycontrol.com/news/business/startup/due-diligence-red-flags-why-vibe-coding-startup-rocket-s-funding-talks-fell-through-14083368.html)
- `not_disclosed`：2026 年 4 月 Rocket 1.0 发布时公司披露累计用户 150 万与约 \$4,000 年化 ARPU，但拒绝披露付费客户总数及净留存率（NDR）；2026 年 11 月委任的外部清算机构具体名称亦未披露。 [线索](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)
- `unavailable`：前身 DhiWise 2022 年两轮早期融资（\$2.5M 种子轮与 \$7M A 轮）的原始官方公告未附于本批候选链接，累计融资 \$25.2M 口径源自 TechCrunch 所引 Tracxn 与 Moneycontrol 报道。 [线索](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)

[返回赛道总览](../赛道总览.md#digest-055e1c2aaa4c0f9e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
