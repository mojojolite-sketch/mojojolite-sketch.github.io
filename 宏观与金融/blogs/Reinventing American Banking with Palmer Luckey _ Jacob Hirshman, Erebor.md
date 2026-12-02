---
title: "Reinventing American Banking with Palmer Luckey | Jacob Hirshman, Erebor"
type: blog_digest
sector: "宏观与金融"
source: "David Senra (Founders Podcast) · OCC Conditional Approval #1348"
published_at: "2026-11-25"
raw_sha256: "a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950"
material_version: "digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950@1"
origin_url: "https://www.davidsenra.com/episode/jacob-hirshman"
trigger_source: "Founders Podcast"
trigger_url: "https://www.davidsenra.com/episode/jacob-hirshman"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI资本开支与信用定价"
topic_confidence: 0.9139
---

<a id="digest-a34091cccd6b4b98"></a>
# Reinventing American Banking with Palmer Luckey | Jacob Hirshman, Erebor

2026-11-25 · David Senra (Founders Podcast) · OCC Conditional Approval #1348 · 有来源缺口

[本地原件归档](../../../raw/a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950) · 固定材料版本 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950@1` · [一手原站](https://www.davidsenra.com/episode/jacob-hirshman)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：Erebor（法定主体 Erebor Bank, National Association）是 2025 年 5 月发起、2026 年 2 月开业的美国新设（de novo）全牌照国民银行，通过「内部 50% 存贷比上限 + 自研 API-first 银行核心与承销软件 + OCC 许可的高流动性与虚拟资产托管合规框架」，为防务科技、AI 供应链及海外美元需求方填补硅谷银行（Silicon Valley Bank / SVB）与 First Republic Bank 倒闭后的美国专业科技银行缺口。
- 口径与利益（背景与归属）：本导读以 [David Senra 访谈 Jacob Hirshman 原文逐字稿（82,508 字符）](https://www.davidsenra.com/episode/jacob-hirshman) 与 [OCC Conditional Approval #1348 官方批文（2025-10-15）](https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2025/ca1348.pdf) 为一手双锚；节目由 Founders 播客主理人 David Senra 录制（同期插播赞助商包括 Ramp、Deel、AppLovin、WorkOS 与 Router——Router 宣称将模型成本降低 92%），受访者 Jacob Hirshman 为 Erebor 联合创始人兼 CSO，对自身「美国历史上增长最快的银行」评价与竞争壁垒叙事带有创始人利益立场，需结合 OCC 批文刚性条件校准。
- 核心实证与边界：OCC（Office of the Comptroller of the Currency）批文证实 Erebor 在 2025-06 递交申请后仅 4 个月即于 2025-10-15 获有条件批准（Control No. 2025-Charter-342076），并获准以无控股公司模式合并 Erebor Group, Inc. 且在表内持有有限非资产背书虚拟货币支付链上 Gas 费；但截至本集录制（2026-11-25），逐字稿与 OCC 批文均未公开其具体存款余额、贷存规模与净息差财务报表，开行半年余的增速表现尚待 FFIEC 监管季报实测验证。

### 一、业务切口与核心机制：监管窗口、50% 存贷比与自研 API-first 核心

1. SVB 真空与监管开闸窗口：2008 年金融危机及 Federal Reserve 紧缩周期后十余年间美国几乎停止批复新设全牌照国民银行（拜登政府 Biden 时期亦极少放行），2023 年 SVB 与 First Republic Bank 倒闭后美国科技、AI 与防务公司缺乏理解长周期重资产与数字资产的专属银行。Hirshman 凭借金融监管律师背景预判新政府下 OCC（Comptroller 监管体系）将重启 de novo 牌照，于 2025 年 5 月联合 Palmer Luckey、Owen Rapoport、Trevor Capozza（转写为 Trevor Kapausa）与 Aaron Pelz（转写为 Aaron Pells）启动筹建，6 月递表、10 月获批、2026 年 2 月开业；机构股东涵盖 Haun Ventures（Katie/Kay Haun）与 Joe Lonsdale 等科技风投，抢跑于随后获有条件批复的 NuBank（NewBank 需筹资约 \$560M）、Mercury 与 Revolut。
2. 保守资产负债表换取低资金成本（50% 存贷比 vs 12% 杠杆率）：Erebor 自设 50% 存贷比（loan-to-deposit ratio）政策红线，显著低于美国银行业约 70% 的均值，目前实际放贷比例远低于 50%。在资金端，用高安全垫换取极低存款成本（例如利差 2% 至 6% 与 3% 至 7% 等同于 400 bps 空间）；在资产端，对接五角大楼（Pentagon）Office of Strategic Capital 约 \$205B 信贷补贴权限以重塑美国本土 AI 与防务供应链（当前约 40% 供应链仍在海外）。据 Hirshman 测算，若以低 100 bps（1%）的利率为美国制造工厂放贷，该 1% 利差即可留存企业再投资；同时参考 Sam Zell 在 \$150M 借款时主动以 7.75% 替代 7.25% 报价（多付 50 bps 维护核心放贷方长期关系）及 Jay Pritzker、Buffett 与 Charlie Munger、David Geffen 的长期信用逻辑，打造面向 AI 与硬科技产业的「Industry-specific 科技农行（farmer's bank for tech）」。
3. 自研核心、前创始人密度（40%）与全球美元通道：不同于外购传统银行核心受制于旧式 UI 与封闭接口，Erebor 40% 员工为前创业公司创始人（呼应 Jimmy Soni《The Founders》中 PayPal 时期 Max Levchin 与 Elon 的用人原则），并从零构建 API-first 与现代 APIs 银行核心及承销软件（包含对制造工厂现场尽调的风控体系，类似服务 OpenAI、Anthropic、Cursor、ElevenLabs、DoorDash、Shopify、Uber、Fluidstack 与 B2B SaaS 客群所需的高并发账户需求）。针对 AI 时代深伪欺诈，Hirshman 认可 Jamie Dimon 自 2018 年起逆势新开 1,000 家物理网点对 Chase Manhattan Bank（J.P. Morgan，占全美银行体系超 10% 资产）的线下核验护城河（类似 Apollo 借 Athene 锁定低成本长期负债）；在海外业务上，针对 Venezuela（Caracas、Hugo Chavez 后通胀环境，本币季度贬值达 25%–30%）、Colombia（Bogota）等 Latin / South American 高通胀市场（访谈亦提及 FARC、ELN 与 Narcos 历史背景下的边境合规挑战及 Airware 时期故事），Erebor 100% 通过当地持牌合规机构合作，为全球用户提供受 US-regulated 监管的美元存款接入。命名上 Palmer Luckey 原提议「The Real Bank」，最终因 Joe Lonsdale 玩笑比喻《Harry Potter》Gringotts 与团队偏爱 J.R.R. Tolkien《Lord of the Rings》《Silmarillion》（Feanor、Silmarils、Smaug 与 Lonely Mountain 矮人宝库意象）而定名 Erebor。

### 二、核心数据核查、口径纠偏与合规边界

- 本工作台核查：对照 [OCC Conditional Approval #1348](https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2025/ca1348.pdf) 与访谈历史类比（Susan Berfield《The Hour of Fate》所记 Industrial Revolution 时期 Pierpont Morgan 的 Morganization 对 Rockefeller Standard Oil、Carnegie、Vanderbilt 与 Theodore Roosevelt 格局的重塑）完成 3 项关键校验：
  1. 牌照审批时间线与无控股公司架构 ✅ 核查：OCC 批文确认签发日期为 2025-10-15（与 2025-06 递表、2025-12-16 FDIC 获批及 2026-02 开业一致）；且 Erebor 采用由 Delaware 公司 Erebor Group, Inc.（EGI）直接并入 Erebor Bank, N.A. 的无银行控股公司结构（原 EGI 子公司 Atticus Digital, Inc. 转为银行全资子公司），依据 12 CFR 223.42(i) 豁免部分 Section 23A 关联交易限制，同时 Preopening Requirements 第 8 条明确要求向 Novel Bank Supervision Office 提交包含自研核心系统在内的完整信息架构图与 Appendix B 安全评估。
  2. 50% 存贷比背后的刚性监管铁箍 ⚠️ 纠偏：访谈将 50% 存贷比表述为团队主动保守哲学，但 OCC 批文 Condition 1 与 Condition 2 揭示了硬性监管约束——Erebor 在开业前三年必须维持最低 12% Tier 1 杠杆率（高于 CBLR 法定 9% 充足线），且任何涉及高流动性风险限额的偏离均须提前 60 天书面报备并取得 OCC 无异议函；高级管理人员（含 BSA Officer 与 CISO）及董事任命亦须经 OCC 预先无异议审查。这意味着「高流动性低杠杆」既是市场叙事，也是换取快速发牌与涉币业务的监管前置条件。
  3. 链上 Gas 费与防务信贷口径 ✅/⚠️ 核查：OCC 援引 12 USC 24(Seventh) 与 12 CFR 7.1000(d)(1)（及 IL 1170/1174/1184），正式认定国民银行可在表内持有有限非资产背书虚拟货币用于支付链上交易 Gas 费（仅限托管附随业务）；至于五角大楼 OSC 的 \$205B 信贷补贴授权池，属政府联邦信用预算总盘，Erebor 实际可参与的银团配比仍受其 12% 杠杆率与单一借款人集中度上限制约。

### 三、赛道横向对比与实体映射

- 跨主体与同业对照：本导读衔接工作台 [Erebor 档案](../entities/companies/Erebor.md)、[Palmer Luckey 档案](../entities/people/Palmer%20Luckey.md)、[Jacob Hirshman 档案](../entities/people/Jacob%20Hirshman.md)、[David Senra 档案](../entities/people/David%20Senra.md) 与 [Founders Podcast 档案](../entities/labs/Founders%20Podcast.md)。对比 Chase Manhattan / J.P. Morgan（World War II 后积淀的万亿级实体网点与全美超 10% 资产份额），Erebor 以无历史技术债的 API-first 自研核心切入防务重资产、AI 算力与合规虚拟货币托管客群；对比依赖合作银行吸储发卡的纯软件 fintech（如早期借助 B2B SaaS 外包核心层），全牌照国民银行可直接捕获存款利差与联储主账户通道，但须承受前三年 12% 一级杠杆率对 ROE 的结构性稀释。
- 本工作台推断：Erebor 能否真正复刻产业银行家在工业化周期中的枢纽地位，取决于两项硬财务检验——其一，在维持 50% 存贷比与 12% 杠杆率约束下，能否依靠低息企业活期沉淀存款（含海外合作 USD 账户）与托管/结算非息手续费覆盖自研工程与合规团队开支；其二，其重点服务的 AI 硬件、防务与加密客户在宏观紧缩时存在高度同向流动性抽血风险，跨周期存款留存率尚待真实信贷周期压力测试。

### 观点与可反驳条件

- ==观点==：Erebor 趁 2025 年美国 OCC 重启新设银行牌照窗口抢先拿下无控股公司国民银行全牌照，并以「12% 强监管杠杆率 + 50% 内部存贷比上限 + 链上托管附随持币权 + 自研 API-first 核心」重建了后 SVB 时代的硬科技专业银行基础设施，但高资本冗余约束决定了其短期盈利高度依赖非息手续费与低成本活期存款沉淀，长期 ROE 存在被监管流动性铁箍压低的结构性上限。
- ==推翻条件==：
  ① 截至 2027-06-30，若美国联邦金融机构检查委员会（FFIEC）连续两个季度 Call Report 显示 Erebor 资产回报率（ROA）低于 0.6% 或净息差（NIM）受高息揽储挤压跌破 2.2%，同时非息收入占总营收比低于 15%，则其「以高安全垫换取极低存款成本并维持高盈利」的单位经济模型将被证伪。
  ② 若至 2027-12-31，OCC 或 FDIC 对 Erebor 出具公开监管整改令（Consent Order）或因 BSA/AML 与拉美跨境美元合作通道合规瑕疵限制其存款扩张，则其「合规护城河支撑防务与跨境美元扩张」的核心假设将被推翻。

---

## 原文摘录与一手信源存证

> Jacob Hirshman is the co-founder of Erebor, a national bank he started with Palmer Luckey in May 2025.
> — 原文摘录，文字段落 1；证据 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950-excerpt-1@1`

> This transcript was generated using speech recognition software and may contain errors. Please review the episode audio before quoting from this transcript.
> — 原文摘录，文字段落 2；证据 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950-excerpt-2@1`

> \[David Senra\] Erebor is the fastest-growing bank in American history. How did this happen?
> — 原文摘录，文字段落 3；证据 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950-excerpt-3@1`

一手材料：

- Reinventing American Banking with Palmer Luckey | Jacob Hirshman, Erebor · Founders Podcast · [原站](https://www.davidsenra.com/episode/jacob-hirshman) · [主体档案：Founders Podcast](../entities/labs/Founders%20Podcast.md) / [主体档案：David Senra](../entities/people/David%20Senra.md) · [本地原件](../../../raw/a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950)
  材料版本 `digest-material-a34091cccd6b4b980dc96557986262daa30f7473665b8bfedefdc9b15cdc1950@1`；获取方式 `tg_approved_full_text`。
  > Jacob Hirshman is the co-founder of Erebor, a national bank he started with Palmer Luckey in May 2025. — 原文提取
  > This transcript was generated using speech recognition software and may contain errors. Please review the episode audio before quoting from this transcript. — 原文提取
- OCC Conditional Approval #1348: Erebor Bank, National Association · Office of the Comptroller of the Currency (OCC) · [原站](https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2025/ca1348.pdf) · [主体档案：Office of the Comptroller of the Currency (OCC)](../entities/labs/Office%20of%20the%20Comptroller%20of%20the%20Currency%20%28OCC%29.md) · [本地原件](../../../raw/bd2c9802e54c4c669a2b9b58c6493a297e8341155af3e9b74216f102525b7071)
  材料版本 `digest-material-bd2c9802e54c4c669a2b9b58c6493a297e8341155af3e9b74216f102525b7071@1`；获取方式 `http_full_text`。
  > Application to Charter Erebor Bank, National Association, Columbus, Ohio (Proposed), OCC Control No. 2025-Charter-342076, Proposed Charter No. 25357 Application for Residency Waivers, OCC Control No. — 原文提取
  > Dear Ms. Goldberg: The Office of the Comptroller of the Currency (OCC) has reviewed your application to establish a new national bank with the title of Erebor Bank, National Association (proposed Bank). — 原文提取

归属与范围：已核验 davidsenra.com/episode/jacob-hirshman 完整 82,508 字符访谈逐字稿，并穿透取得美国货币监理署 OCC Conditional Approval #1348 官方 PDF（2025-10-15，Control No. 2025-Charter-342076，Proposed Charter No. 25357）与 FDIC 批准记录。确认 Erebor Bank, N.A. 采用无银行控股公司（Erebor Group, Inc. 并入银行实体）架构、3 年内维持最低 12% Tier 1 杠杆率及 50% 内部存贷比上限，并获准在资产负债表持有有限非资产背书虚拟货币以支付链上 Gas 费。

来源缺口：

- `not_disclosed`：Jacob Hirshman 在访谈中自称 Erebor 为美国历史上增长最快的银行且维持远低于 50% 上限的实际贷存比，但逐字稿与 OCC 批文均未披露开行后的精确存款总额、贷款余额、净息差（NIM）及股权融资估值细节（外部二级市场报道提及 C 轮/后续融资估值传闻未由银行官方财务报表或 FFIEC Call Report 核对）。 [线索](https://www.davidsenra.com/episode/jacob-hirshman)

[返回赛道总览](../赛道总览.md#digest-a34091cccd6b4b98) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
