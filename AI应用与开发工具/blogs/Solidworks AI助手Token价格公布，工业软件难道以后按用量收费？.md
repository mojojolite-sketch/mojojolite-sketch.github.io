---
title: "Dassault Systèmes SOLIDWORKS Blue Tokens 定价与 Q3 2026 业绩拆解：工业软件按量计费边界与隐私权衡"
type: blog_digest
sector: "AI应用与开发工具"
source: "Dassault Systèmes · SOLIDWORKS Blue Tokens & Q3 2026"
published_at: "2026-11-24"
raw_sha256: "bbb50933ded0a6f5e30276451935dd8154ba21cf2a50ff72f4f84d9079fe3b03"
material_version: "digest-material-bbb50933ded0a6f5e30276451935dd8154ba21cf2a50ff72f4f84d9079fe3b03@1"
origin_url: "https://www.3ds.com/store/blue-tokens"
trigger_source: "AIE 加速工业进化"
trigger_url: "https://mp.weixin.qq.com/s/9KtyMC_5Wf9JF5zoIRWzag"
trigger_title: "Solidworks AI助手Token价格公布，工业软件难道以后按用量收费？"
user_comments: "solidwok是啥"
status: "processed_with_gaps"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.9659
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-bbb50933ded0a6f5"></a>
# Dassault Systèmes SOLIDWORKS Blue Tokens 定价与 Q3 2026 业绩拆解：工业软件按量计费边界与隐私权衡

2026-11-24 · Dassault Systèmes · SOLIDWORKS Blue Tokens & Q3 2026 · 有来源缺口

[本地原件归档](../../../raw/bbb50933ded0a6f5e30276451935dd8154ba21cf2a50ff72f4f84d9079fe3b03) · 固定材料版本 `digest-material-bbb50933ded0a6f5e30276451935dd8154ba21cf2a50ff72f4f84d9079fe3b03@1` · [一手原站](https://www.3ds.com/store/blue-tokens) · [触发线索（AIE 加速工业进化）](https://mp.weixin.qq.com/s/9KtyMC_5Wf9JF5zoIRWzag)

> [!IMPORTANT]
> 用户关注点（TG）：solidwok是啥

## 观点

- 观点：==达索借 Blue Tokens 为 800 万+ SOLIDWORKS 工程师引入 AI 伴侣==（25,000 枚年度包 \$1,250、单枚 \$0.05），开启「席位订阅 + 结果扣费」双轨试验，但单次技能价目未明、仍处 Early Access 且严禁抓客户数据训练，短期对 €6.4B 体量拉动有限。
- 定义：达索系统在 3DEXPERIENCE 与 OUTSCALE 主权云为 SOLIDWORKS 推出的三大 AI 伴侣（AURA、LEO、MARIE）及租户共享点数 Blue Tokens。
- 背景与归属：综合达索官方商城、CEO Manish Kumar 访谈（2026-10-07）、GoEngineer 实测（2026-09-04）与 Q3 2026 财报核验。

<!-- primary-visual-gallery:begin -->
![原站图表 · Virtual Companions \> Dassault Systèmes](assets/auto_web_bbb50933_fig1.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

工业 CAD 软件在引入生成式 AI 时，两类旧基线方案均存在明显工程与商业摩擦：其一是传统桌面端预测式 AI（如 SOLIDWORKS 既有 Command Predictor），仅能基于历史点击模式推荐下一步单条命令，缺乏物理规律约束与多步推理能力，面对大型机械装配体加载卡顿或跨零件材料核算仍须资深专家逐件手工排查；其二是通用云端 AI 常见的「按输入输出 Token 字数计费 + 客户数据回流训练」范式，前者在复杂图纸与多轮迭代中极易导致企业预算不可控，后者则直接触碰航空航天、汽车与医疗器械客户的图纸知识产权红线。

针对上述断层，达索系统在 3DEXPERIENCE 平台与自建 OUTSCALE 主权云上推出三大 Virtual Companions（云端智能工程伴侣，分别是负责项目文档与知识检索的 AURA、聚焦大型机械装配体诊断/宏生成与仿真优化的 LEO，以及专注材料科学属性推理的 MARIE），并配套推出按任务结果复杂度分档扣费的租户共享点数 Blue Tokens，将「免费桌面单步命令辅助」与「云端重推理伴侣」清晰切割。

## Blue Tokens 定价条款、三伴侣架构与隐私精度权衡

2026-07-23，SOLIDWORKS（覆盖超 800 万工程师，CEO 兼研发 VP Manish Kumar）携 19 项 competencies 正式上线三大 Virtual Companions（须升级至 SOLIDWORKS Design 2026 SP3.0 及以上）。商业化上，Blue Tokens 直购包为 25,000 枚/年、定价 \$1,250（不含税，\$0.05/枚），绑定五项刚性条款：12 个月到期清零不结转、默认自动续费、售出不可退订、企业租户级共享，且仅限 25 国通过 Public Cloud 直购。

为降低存量客户试用摩擦，每个活跃 SOLIDWORKS 许可一次性赠送 2,000 枚 Blue Tokens，叠加 3DSwymer 赠送 100 枚合 2,100 枚（不按年刷新）；同时桌面端既有传统预测式 AI（如 Command Predictor）继续免费且不耗 Token。渠道商 GoEngineer 于 2026-09-04 的实测确认该体系仍处 Early Access 阶段。

在计量与技术架构上，达索采用按任务结果复杂度分档扣费（Low / Moderate / High 三档定性消耗），规避按字数计费带来的预算不可控，但商城与渠道文档均未明示三档对应的精确点数。Manish Kumar 在 2026-10-07 访谈中强调，新一代伴侣已跃迁至锚定真实物理规律的 ReAct 推理循环（thinking model）：以 LEO 为例，其可先诊断大型装配体卡顿根因，再自动执行导入紧固件去螺纹（defeaturing）与子装配体 SpeedPaks 轻量化，实测加载最高提速 10×。同期 SOLIDWORKS 2027 基础 CAD 亦同步补齐 Fastener Pattern Assistance、Large Design Review 编辑保存优化、Sheet Metal Stamp on Bend、UV Unwrapping 与多实体组草图约束等客户高频诉求。

- 大型机械装配体加载卡顿需资深专家手工排查 → LEO 以 ReAct 物理推理循环自动去螺纹并建 SpeedPaks 轻量化 → ==实测装配体加载最高提速 10×，按结果复杂度分三档扣费==。

但在数据合规上，达索严禁抓取客户私有 CAD 模型训练通用模型，仅用自有与合成数据训练；Manish Kumar 坦言这条隐私红线限制了开箱即用精度上限，须待后续开放企业私域微调接口方能大幅跃升。对大型制造业客户而言，这一取舍短期内虽然牺牲了跨行业异形件的一次通过率，却避免了机密图纸与工艺知识产权外泄风险，也是航空航天、汽车与医疗器械客户采购工业 AI 时最关注的前提条件。在合规边界明确的前提下，后续能否开放客户租户级私域微调与明码扣费表，将直接决定付费包复购率。

- 达索严禁抓取客户私有 CAD 模型训练通用模型 → 守住军工汽车医疗图纸合规红线但限制开箱异形件一次通过率 → ==付费包复购率取决于后续开放租户私域微调与明码扣费表==。

## Q3 2026 财报底座与云转型成色

达索 Q3 2026 财报（2026-10-28）呈现稳健基本盘：IFRS 营收 €1.55B（YTD €4.62B）、IFRS 营利率 20.9%、EPS €0.22；非 IFRS 恒定汇率口径下，总营收与软件收入均同比增长 5%、ARR 增 6%、3DEXPERIENCE 劲增 25%、云软件增 14%，非 IFRS 营利率扩张 150 bps 至 31.6%，EPS 达 €0.32（+8%），YTD 经营现金流同比增 20%（现金转换率 111%）。叠加 ArisGlobal 并表，管理层将 FY26 全年营收指引上调至 €6.399B–€6.459B。

| 评估维度 | SOLIDWORKS Blue Tokens / AI 伴侣 | 达索 Q3 2026 整体财报（2026-10-28） |
| --- | --- | --- |
| 定价与规模 | 25,000 枚/年 = \$1,250（\$0.05/枚）；一次性赠 2,100 枚 | IFRS 营收 €1.55B（YTD €4.62B）；FY26 指引 €6.399B–€6.459B |
| 增速与阶段 | GoEngineer 2026-09-04 确认 Early Access；限 25 国 | 非 IFRS ARR +6%、3DEXPERIENCE +25%、云软件 +14% |
| 关键约束 | Low/Moderate/High 未明码标价；禁抓客户数据限精度 | 非 IFRS 营利率 31.6%（+150 bps），OCF 转换率 111% |

## 交叉核查与口径边界

本工作台核查确认 Blue Tokens 商城条款、Manish Kumar 访谈与 Q3 2026 财报主要数字均有一手支撑；边界在于达索未公开单次技能精确扣费表与 Blue Tokens 独立营收，且投资者关系站 403、帮助中心 JS 壳与官方说明页超时导致部分细则待补。本工作台推断，工业软件短期将以「席位年费保底 + 高算力仿真/AI 伴侣按量叠加」演进，短期难以颠覆席位制基本盘。

---

## 原文摘录与一手信源存证

> 近日，达索系统正式公布了其AI虚拟伙伴的具体收费标准，即通过Blue Token方式，按量进行年度订阅，1,250美元（不含税）25,000个Blue Tokens。
> — 原文摘录，文字段落 1；证据 `digest-material-bbb50933ded0a6f5e30276451935dd8154ba21cf2a50ff72f4f84d9079fe3b03-excerpt-1@2`

> 每个SOLIDWORKS Design客户端都会获得一次性的2,100个免费Token用于体验，再之后使用时就需要订阅Blue Token按用量付费了。
> — 原文摘录，文字段落 2；证据 `digest-material-bbb50933ded0a6f5e30276451935dd8154ba21cf2a50ff72f4f84d9079fe3b03-excerpt-2@2`

一手材料：

- Virtual Companion Units (Blue Tokens) Pricing & FAQ · Dassault Systèmes · [原站](https://www.3ds.com/store/blue-tokens) · [主体档案：Dassault Systèmes](../entities/companies/Dassault%20Syst%C3%A8mes.md) · [本地原件](../../../raw/fbd5b01395994c3acd6f32cd80015c81562ac894f2ceba1bb8bdfadac5e53449)
  材料版本 `digest-material-fbd5b01395994c3acd6f32cd80015c81562ac894f2ceba1bb8bdfadac5e53449@1`；获取方式 `http_full_text`。
  > AURA, LEO and MARIE run on one principle: Blue tokens consumption reflects value delivered. — 原文提取
  > This value-based model means blue tokens track real engineering productivity, not just usage. — 原文提取
- SOLIDWORKS AI 101: Understanding How Tokens Work · Dassault Systèmes · [原站](https://blogs.solidworks.com/products/solidworks/solidworks-ai-101-understanding-how-tokens-work/) · [主体档案：Dassault Systèmes](../entities/companies/Dassault%20Syst%C3%A8mes.md) · [本地原件](../../../raw/86bbc6cd1616be20228784613993c60b00d89ab7d04e0d4591a1983233ada244)
  材料版本 `digest-material-86bbc6cd1616be20228784613993c60b00d89ab7d04e0d4591a1983233ada244@1`；获取方式 `http_full_text`。
  > In this post, I’ll define what tokens are, explain how they relate to your Virtual Companions and SOLIDWORKS AI, and how you can use them and get more when you need them. — 原文提取
  > AI in engineering has the power to transform the way you work. SOLIDWORKS Design currently features many AI-driven design tools, powered by the SOLIDWORKS AI Virtual Companions, AURA and LEO, that automate design tasks. — 原文提取
- Dassault Systèmes Expands the 3DEXPERIENCE AI-Native Agentic Platform with New Virtual Companion Skills · Dassault Systèmes · [原站](https://www.3ds.com/newsroom/press-releases/dassault-systemes-expands-3dexperience-ai-native-agentic-platform-new-virtual-companion-skills-co-engineer-humans) · [主体档案：Dassault Systèmes](../entities/companies/Dassault%20Syst%C3%A8mes.md) · [本地原件](../../../raw/e37025b749193eae4f7b5b68423d0cbd99331d641dcaeb8dfdd96e993b421d30)
  材料版本 `digest-material-e37025b749193eae4f7b5b68423d0cbd99331d641dcaeb8dfdd96e993b421d30@1`；获取方式 `http_full_text`。
  > VELIZY-VILLACOUBLAY, France — July 23, 2026 — Dassault Systèmes (Euronext Paris: FR0014003TT8, DSY.PA) today announced the availability of its Virtual Companions AURA for program management, LEO for complex engineering and MARIE for deep science on the 3DEXPERIENCE platform, as well as Virtual Twin Factories for industries. — 原文提取
  > Enriched with 19 competencies, AURA, LEO and MARIE unleash a new way to co-create and cooperate with users, to co-develop products, assets and services, solving complex industrial challenges in a faster and more efficient way. — 原文提取
- Dassault Systèmes Q3 2026 Financial Results Press Release · Dassault Systèmes · [原站](https://www.3ds.com/newsroom/press-releases/dassault-systemes-strong-q3-performance-improved-fy26-objectives-and-step-change-life-sciences) · [主体档案：Dassault Systèmes](../entities/companies/Dassault%20Syst%C3%A8mes.md) · [本地原件](../../../raw/be9ca874bd7aba82fe81c135e7fff4db49cf2f14193f40b7370d8497d56ba6aa)
  材料版本 `digest-material-be9ca874bd7aba82fe81c135e7fff4db49cf2f14193f40b7370d8497d56ba6aa@1`；获取方式 `http_full_text`。
  > VELIZY-VILLACOUBLAY, France — October 28, 2026 — Dassault Systèmes (Euronext Paris: FR0014003TT8, DSY.PA) today reports its IFRS unaudited estimated financial results for the third quarter 2026 and nine months ended September 30, 2026. — 原文提取
  > Improving full-year objectives: new revenue range of €6.399 - €6.459 billion, reflecting 4% to 5% growth, from previous range of 3% to 5%. Raising operating margin range to 32.5% - 32.7%, and EPS growth range to 6% - 7%. — 原文提取
- What's New in SOLIDWORKS 2027 – CEO Manish Kumar Interview · Dassault Systèmes · [原站](https://blogs.solidworks.com/products/solidworks/headline-whats-new-in-solidworks-2027-ceo-manish-kumar-on-ai-raising-the-bar-and-the-future-of-cad/) · [主体档案：Dassault Systèmes](../entities/companies/Dassault%20Syst%C3%A8mes.md) · [本地原件](../../../raw/a246d5893cae0c45caa8171081f54c4ea9502f0cebfbc05a4bdc6234191e5abd)
  材料版本 `digest-material-a246d5893cae0c45caa8171081f54c4ea9502f0cebfbc05a4bdc6234191e5abd@1`；获取方式 `http_full_text`。
  > Manish talks about his favorite SOLIDWORKS enhancements like the AI virtual companion LEO, customer-driven enhancements, including point-cloud updates, the option to save to a different version, and more. — 原文提取
  > This year, we sat down with Manish Kumar, CEO and VP of R&D for SOLIDWORKS, to talk about what’s new in the SOLIDWORKS 2027 3D modeling software, from the next generation of SOLIDWORKS AI, design and modeling, to the platform improvements, making it easier than ever to get started. — 原文提取
- SOLIDWORKS AI Blue Tokens - FAQ (GoEngineer) · GoEngineer · [原站](https://www.goengineer.com/blog/solidworks-ai-blue-tokens-faq) · [主体档案：GoEngineer](../entities/companies/GoEngineer.md) · [本地原件](../../../raw/009eacb7b2e1da054332b93a7bb8d1a99d4154f18fe7a2764daffe337930ede7)
  材料版本 `digest-material-009eacb7b2e1da054332b93a7bb8d1a99d4154f18fe7a2764daffe337930ede7@1`；获取方式 `http_full_text`。
  > Our translation team is diligently working to provide a fully localized experience. — 原文提取
  > If you spot any English text, rest assured we're on it—thank you for your understanding. — 原文提取

归属与范围：已穿透至达索系统与 SOLIDWORKS 官方一手披露完成交叉取证，包括：(1) 达索官方商店页 3ds.com/store/blue-tokens（确认 \$1,250/年/25,000 Blue Tokens 不含税、12 个月到期清零、默认自动续费、不可退订、租户共享池及 25 个公有云直购国名单不含中国）；(2) SOLIDWORKS 官方博客 AI 101（2026-08-13，确认 2,100 一次性免费额度拆分为 Design 2,000 + 3DSwymer 100，门槛为 2026 SP3.0+ / R2026x FD03）；(3) 达索 2026-07-23 官方新闻稿（AURA、LEO、MARIE 随 19 项能力上线 3DEXPERIENCE 与 OUTSCALE 主权云）；(4) 达索 2026-10-28 Q3 财报新闻稿（单季 IFRS 营收 €1.55B、3DEXPERIENCE 软件 +25%、Cloud +14%）；(5) SOLIDWORKS CEO Manish Kumar 2026-10-07 版 2027 访谈（披露 800 万+用户与 30 年知识沉淀、ReAct 代理循环、训练数据溯源及供给瓶颈）；(6) 头部代理商 GoEngineer FAQ（2026-10-15，确认截至 2026-09-04 仍为 Early Access 且纯桌面传统 AI 功能不耗 Token）。二手公众号《AIE风向标》退居触发线索，并纠正其将“Apply a steel appearance”错译为“对零件进行外观优化”、漏提 MARIE 等偏差。各 Skill 精确扣费价目表、solidworks.com/solution/ai-tokens 超时页及 Q3 单季独立营收未披露部分保留规范缺口。

来源缺口：

- `not_disclosed`：达索系统官方商店与 SOLIDWORKS 文档未公开单次 AI Skill 调用的具体 Blue Token 扣除价目表（如 STEP 转参数化模型、自动生成工程图或大型装配体优化分别扣除多少枚 Token），亦未在 Q3 2026 业绩通稿中单独披露 Blue Tokens 收入或 Mainstream Innovation 板块内 SOLIDWORKS 独立营收金额。 [线索](https://www.3ds.com/store/blue-tokens)
- `unavailable`：investor.3ds.com 完整 Q3 2026 财报附表及 FY2025 全年详表在直连 HTTP 请求下返回 403 Forbidden，help.solidworks.com 帮助文档为纯前端 JS 渲染壳（仅 125 字符），solidworks.com/solution/ai-tokens 在并发复抓时触发 ReadTimeout，且触发线索引用之国产渠道（智诚科技 ICT）及“R2027 版本 11 项 AI 功能”前文列表未找到官方独立英文对应清单以供逐条拉取验证。 [线索](https://investor.3ds.com/)

[返回赛道总览](../赛道总览.md#digest-bbb50933ded0a6f5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
