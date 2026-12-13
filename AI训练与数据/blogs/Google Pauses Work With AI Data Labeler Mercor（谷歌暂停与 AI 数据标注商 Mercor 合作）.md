---
title: "Google may have paused its work with data labeling startup Mercor（谷歌暂停与 AI 数据标注商 Mercor 合作）"
type: blog_digest
sector: "AI训练与数据"
source: "TechCrunch"
published_at: "2026-12-12"
raw_sha256: "ddac00eaf4343c9b0f72b464421c00cb0586d0c47674001eb4cc4c23bf0c4b48"
material_version: "digest-material-ddac00eaf4343c9b0f72b464421c00cb0586d0c47674001eb4cc4c23bf0c4b48@1"
origin_url: "https://techcrunch.com/2026/12/12/google-may-have-paused-its-work-with-data-labeling-startup-mercor/"
trigger_source: "数据标注手册"
trigger_url: "https://mp.weixin.qq.com/s/zAgxiB59yz2jwNA1qs5tuQ"
trigger_title: "数据标注|谷歌暂停和Mercor合作：中国收入不到1%，最大客户还是停了"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据基建与交互RL环境"
topic_confidence: 0.926
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "press"
---

<a id="digest-ddac00eaf4343c9b"></a>
# Google may have paused its work with data labeling startup Mercor（谷歌暂停与 AI 数据标注商 Mercor 合作）

2026-12-12 · TechCrunch · 有来源缺口

[本地原件归档](../../../raw/ddac00eaf4343c9b0f72b464421c00cb0586d0c47674001eb4cc4c23bf0c4b48) · 固定材料版本 `digest-material-ddac00eaf4343c9b0f72b464421c00cb0586d0c47674001eb4cc4c23bf0c4b48@1` · [一手原站](https://techcrunch.com/2026/12/12/google-may-have-paused-its-work-with-data-labeling-startup-mercor/) · [触发线索（数据标注手册）](https://mp.weixin.qq.com/s/zAgxiB59yz2jwNA1qs5tuQ)

## 观点

- ==观点==：==数据合规与客户立场已成为高估值 AI 标注商的准入门槛==，头部客户暂停合作将直接重估其收入稳定性。
- ==定义==：本次事件指谷歌暂停与专家数据供应商 Mercor 的项目合作，背景为美国前沿实验室对跨境数据流向与模型蒸馏的集中审查。
- 背景与归属：综合 Forbes 与 TechCrunch 报道，兼采 Micro1 政策简报；利益披露：Micro1 系同业竞对。

## 谷歌暂停合作与多方冲突时间线

据 Forbes 于 2026 年 12 月 11 日援引两位知情人士报道，谷歌已暂停与 AI 数据供应商 Mercor 的项目合作；谷歌是 Mercor 最大的客户之一，双方发言人（含 Mercor 发言人 Heidi Hagberg）均拒绝就具体客户关系置评。知情人士向 Forbes 称谷歌此次暂停与 Mercor 的中国业务无关，但暂停发生在 Mercor 深陷对华数据供应争议的数日之内，市场与行业高管普遍将两者关联定价：

- 2026 年 12 月 1 日，竞对 Micro1 发布政策简报《Protecting the American data moat》，指出中国 AI 实验室正通过蒸馏美国模型以及向同一批美国供应商采购相同的专家后训练数据与 RL 环境来缩小代差（简报中该段估算未点名具体供应商）。
- 随后，X 平台上一个自称 Mercor 员工的匿名账号直接指控 Mercor 允许中国公司蒸馏美国模型（即用 OpenAI、Anthropic 等现有模型输出训练新模型）。
- Mercor CEO Brendan Foody 在 X 上公开否认指控，强调公司执行严格的「反蒸馏政策」，并披露==中国市场销售额占 Mercor 总营收不到 1%==，同时称其他数据供应商服务中国市场的规模远大于 Mercor。
- Micro1 CEO Ali Ansari 随即在 X 上反问，争议焦点在于美国专有数据以及与美国前沿实验室共同设计的数据，「你们承认将其出口到竞争对手国家，营收占比到多少才愿意划线」。
- 2026 年 12 月 10 日，《经济学人》（The Economist）报道 Mercor 正在逐步终止与中国客户的业务，Mercor 声明称该决定源于对国家安全影响与客户信任的全面评估（而就在数周前，The Information 曾报道 Mercor 计划于 2027 年开设东南亚办公室以承接包括中国客户在内的区域需求）。
- 12 月 11 日 Forbes 披露谷歌暂停合作后，Meta 首席 AI 官、Scale AI 创始人 Alexandr Wang 在 X 上转发评论「fuck around find out」；此前 Wang 曾公开称针对 Mercor 的指控「相当令人担忧」。

## 后训练数据供应链与地缘博弈动因

结合 Micro1 于 12 月 1 日发布的政策简报及《经济学人》12 月 10 日的行业调研，本次风波背后是 AI 数据层从低门槛外包向高壁垒专业知识迁移的结构性变化：

- ==产业价值迁移==：Micro1 指出，前沿模型进步的供给瓶颈已转向长程专家任务、评分标准（Rubrics）、推理轨迹（Reasoning Traces）及高保真软件/工作流 RL 环境，单条专家任务报价达 200 至 2,000 美元；真正稀缺的资产是在与美国前沿实验室长期迭代反馈中沉淀的「任务规格定义与质检体系」。
- ==中美采购规模与能力差测算==：Menlo Ventures 估算截至 2026 年 9 月该领域年化营收约 150 亿美元；Micro1 估算中国头部 6 家实验室每年向美国供应商采购约 5 亿美元专家数据与 RL 环境。引用 Institute for Progress（IFP）框架测算，美国约 16 倍的训练算力优势对应约 13 个月前沿领先，但因蒸馏与同源专家数据等捷径，当前实际领先缩窄至约 6.5 个月；Micro1 模型推演，若立即切断美国专家数据供应（叠加 Anthropic 等 2026 年秋季部署的防蒸馏措施，后者使蒸馏采集量下降 90%–99%），美国领先优势可在 12–18 个月内重新扩大至 10–14 个月。
- ==渠道穿透与合规升级==：12 月 11 日 Micro1 另行披露，一家总部位于中国的 AI 开发商曾通过新加坡实体接洽，书面要求配置曾服务于 OpenAI 与 Anthropic 项目的专家，并索取训练方法论及美国模型思维链输出，Micro1 称已拒绝并终止合作（同时放弃八位数美元级别的中国区潜在收入）。美国众议院对中共特设委员会主席 John Moolenaar 与参议院情报委员会副主席 Mark Warner 亦于 12 月初就数据出口国家安全风险提出审查呼吁。

## 客户集中度、200 亿美元估值与历史前车之鉴

- ==高估值下的收入结构脆性==：2026 年 11 月 10 日，Mercor 刚完成 7.5 亿美元 D 轮融资（含部分员工老股转让，未设单一领投方），估值达 200 亿美元（较 2025 年 10 月 3.5 亿美元 C 轮时的 100 亿美元翻倍），投资方涵盖 Benchmark、General Catalyst、Felicis、Apollo 关联基金以及产业链战略方 NVIDIA、Salesforce 与 Zoom；同期 Mercor 年化收入运行率（ARR）达 30 亿美元，专家网络超 500 万人，日均向专家支付报酬超 500 万美元。在仅 6.7 倍 ARR 估值、面向企业级评测扩张的节点上，谷歌此类大客户暂停合作直接冲击其主干营收预期。
- ==Scale AI 先例与 Meta 立场博弈==：2025 年 6 月 Meta 斥资 143 亿美元收购 Scale AI 49% 无投票权股权（估值约 290 亿美元）并挖角 Alexandr Wang 担任 Meta 首席 AI 官后，OpenAI 与 Google 等客户相继削减或终止与 Scale AI 的合作（Google 于数月后才部分恢复）。数据供应商的客户名单天然同时映射商业收入表与立场信任度；Alexandr Wang 本次高调发声，既体现行业安全关切，也包含 Meta 与 Scale AI 在数据赛道对抗头号对手 Mercor 的竞争利益。
- ==年内第二次大客户中断==：本工作台核查，此次并非谷歌一家率先暂停。2026 年 3 月 31 日 Mercor 确认因开源库 LiteLLM 恶意版本（仅留存约 40 分钟的凭证窃取载荷）遭供应链攻击，黑客声称窃取约 4TB 内部与承包商数据；随后 Meta 于 4 月初无限期暂停了与 Mercor 的全部合约，OpenAI 亦启动暴露评估。

## 交叉核查与口径边界

本工作台核查发现，围绕本次事件存在三处明显口径张力与事实边界，研判时需严格区分：

- ==暂停动因的归因张力==：Forbes 引述知情人士称谷歌的暂停决定「与 Mercor 的中国业务无关」，但谷歌、Mercor 均未披露真实原因、受影响项目范围及持续时长；而市场舆论与 Alexandr Wang 的公开表态均将其与中国数据风波直接挂钩。在官方原因披露前，两种归因均无法证伪，但叠加 4 月 Meta 因安全漏洞暂停合作的先例，表明大客户对供应商治理与数据隔离的容忍度已显著收紧。
- ==1% 营收占比与绝对体量差==：Brendan Foody 称中国收入占总营收不到 1%，以 Mercor 11 月约 30 亿美元 ARR 估算，不到 1% 仍对应最高数千万美元级别年收入，并非可忽略的零头；此外，Foody 指称其他美国供应商在华业务规模更大，而 Micro1、Scale AI 与 Handshake 均公开声明不服务中国客户，各家在离岸实体与转售口径上的合规标准尚无第三方独立审计。
- ==匿名指控的证据强度==：最早指控 Mercor 允许中国公司蒸馏美国模型的 X 账号为匿名发帖，且 Mercor 坚决否认；该匿名指控本身未经独立取证证实。

| 对比维度 | Mercor | Scale AI | Micro1 |
| --- | --- | --- | --- |
| 最新估值与融资 | 200 亿美元（2026-11 D 轮 7.5 亿美元） | 约 290 亿美元（2025-06 Meta 143 亿美元购 49%） | 41 亿美元（2026-12 B 轮 1 亿美元） |
| 披露营收体量 | 约 30 亿美元 ARR（2026-11） | 2025 年接近 10 亿美元，2026 年预计超 10 亿美元 | 过去 12 个月约 4.5 亿美元（9 月单月 8600 万美元） |
| 战略股东与关键人 | NVIDIA、Salesforce、Benchmark；CEO Brendan Foody | Meta 持股 49%；创始人 Alexandr Wang 赴 Meta | CEO Ali Ansari（持股约 38%） |
| 2025–2026 大客户波动 | 2026-04 Meta 因泄露暂停；2026-12 谷歌暂停 | 2025-06 Meta 入股后 OpenAI、Google 一度切割 | 主动拒绝中国实验室新加坡实体需求（公开声明） |
| 对华业务立场 | 称营收占比不到 1%，2026-12 宣布逐步终止 | 公开声明不服务中国客户 | 公开倡议封堵对华专家数据与 RL 环境销售 |

---

## 原文摘录与一手信源存证

> 福布斯12 月 11 日援引两位知情人士报道，谷歌已暂停与Mercor这家数据标注公司的合作；谷歌是 Mercor 最大的客户之一，谷歌方面拒绝置评，Mercor 发言人称不对客户关系发表评论。
> — 原文摘录，文字段落 1；证据 `digest-material-ddac00eaf4343c9b0f72b464421c00cb0586d0c47674001eb4cc4c23bf0c4b48-excerpt-1@2`

一手材料：

- Google may have paused its work with data labeling startup Mercor · TechCrunch · [原站](https://techcrunch.com/2026/12/12/google-may-have-paused-its-work-with-data-labeling-startup-mercor/) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [本地原件](../../../raw/fe3de5d1ec1b47d7ac728601433ca47b485a44a5de948125af158605e9269f63)
  材料版本 `digest-material-fe3de5d1ec1b47d7ac728601433ca47b485a44a5de948125af158605e9269f63@1`；获取方式 `http_full_text`。
  > Google has reportedly suspended its work with Mercor, an AI data labeling startup that’s spent recent weeks pushing back against accusations of helping Chinese AI companies catch up to their U.S. — 原文提取
  > Forbes reported that Google — one of Mercor’s biggest customers — has paused its work with the data labeler. Sources said this decision wasn’t related to Mercor’s business in China. — 原文提取
- Protecting the American data moat · micro1 · [原站](https://www.micro1.ai/blog/protecting-the-american-data-moat) · [主体档案：micro1](../entities/companies/micro1.md) · [本地原件](../../../raw/cb2dba01316c110eba7a51f26d088f341f6592226a5f71d5eacde60e989fb9cf)
  材料版本 `digest-material-cb2dba01316c110eba7a51f26d088f341f6592226a5f71d5eacde60e989fb9cf@1`；获取方式 `http_full_text`。
  > The U.S. frontier leads China by roughly six months, far less than its compute advantage implies, because Chinese labs have been able to import the results of U.S. compute and research through two shortcuts: distilling U.S. — 原文提取
  > The Institute for Progress explains that gap with two levers: a ~16x U.S. training-compute advantage, worth ~13 months on its own, and Chinese distillation of U.S. models, which claws back about half. — 原文提取
- Mercor and Micro1 billionaire CEOs clash over selling AI training data to China · Forbes Australia · [原站](https://www.forbes.com.au/news/innovation/mercor-and-micro1-billionaire-ceos-clash-over-selling-ai-training-data-to-china/) · [主体档案：Forbes Australia](../entities/labs/Forbes%20Australia.md) · [本地原件](../../../raw/16c09854244a2edd3e97b7d6b175a62d1bef5ad0afde4d080ad525d67e4d5352)
  材料版本 `digest-material-16c09854244a2edd3e97b7d6b175a62d1bef5ad0afde4d080ad525d67e4d5352@1`；获取方式 `http_full_text`。
  > The billionaire founders of prominent AI data labelling startups Micro1 and Scale are publicly knifing rival Mercor for selling training data used by American frontier labs to Chinese companies. — 原文提取
  > AI’s 20-something data billionaires are fighting again. This time, they’re brawling over whether they should make money from a lucrative, but reputationally radioactive source: Chinese AI labs. — 原文提取
- Brendan Foody on Mercor anti-distillation policy and China revenue share · Brendan Foody (Mercor CEO) · [原站](https://x.com/BrendanFoody/status/2127960806012981252) · [主体档案：Mercor](../entities/companies/Mercor.md) / [主体档案：Brendan Foody](../entities/people/Brendan%20Foody.md) · [本地原件](../../../raw/97073282b41a1cf4db24353745b4f4504675fa3e7f9693f1e3cc36f7332c3099)
  材料版本 `digest-material-97073282b41a1cf4db24353745b4f4504675fa3e7f9693f1e3cc36f7332c3099@1`；获取方式 `http_full_text`。
  > Brendan (can/do) on X: "These allegations are false. Mercor has a strict policy against distillation. We use frontier labs’ models to help create data for their own datasets only with their explicit authorization. — 原文提取
  > Sales to China account for less than 1% of our revenue. Other data vendors serve the Chinese market at a much larger scale." — 原文提取
- Ali Ansari response to Brendan Foody on exporting frontier lab data · Ali Ansari (micro1 CEO) · [原站](https://x.com/aliansarinik/status/2127985140710473853) · [主体档案：micro1](../entities/companies/micro1.md) / [主体档案：Ali Ansari](../entities/people/Ali%20Ansari.md) · [本地原件](../../../raw/0e638824b7172d4ccdc53e057b6adb78515ea6239666b87480b9bef2849d67e4)
  材料版本 `digest-material-0e638824b7172d4ccdc53e057b6adb78515ea6239666b87480b9bef2849d67e4@1`；获取方式 `http_full_text`。
  > Ali Ansari on X: "we’re talking about proprietary data from the U.S., along with data designed in collaboration with U.S. frontier labs, and you’re admitting to exporting it to adversarial nations. — 原文提取
  > we’re talking about proprietary data from the U.S., along with data designed in collaboration with U.S. frontier labs, and you’re admitting to exporting it to adversarial nations. — 原文提取
- Alexandr Wang post quoting Forbes scoop on Google pausing Mercor · Alexandr Wang (Meta Chief AI Officer) · [原站](https://x.com/alexandr_wang/status/2131616741126193171) · [主体档案：Alexandr Wang](../entities/people/Alexandr%20Wang.md) · [本地原件](../../../raw/35eaa3b717e005462ea88e98115da25d749e5d06df418d6ccc4bb0cf547002ba)
  材料版本 `digest-material-35eaa3b717e005462ea88e98115da25d749e5d06df418d6ccc4bb0cf547002ba@1`；获取方式 `http_full_text`。
  > Scoop: Google has suspened work with Mercor, according to sources familiar with the decision. The news comes just days after Mercor was dragged into a public fight over whether it supplied training data to Chinese labs. — 原文提取
- Alexandr Wang post calling Mercor allegations pretty concerning · Alexandr Wang (Meta Chief AI Officer) · [原站](https://x.com/alexandr_wang/status/2127945894985417171) · [主体档案：Alexandr Wang](../entities/people/Alexandr%20Wang.md) · [本地原件](../../../raw/e6422a61b5f75fe689813b1346ccf08fb5b0622fd4eaa60e8c488976eee5f7e6)
  材料版本 `digest-material-e6422a61b5f75fe689813b1346ccf08fb5b0622fd4eaa60e8c488976eee5f7e6@1`；获取方式 `http_full_text`。
  > Post  Log in  Sign up  Post  Log in  Sign up  Alexandr Wang on X: "Pretty concerning…"  Conversation  Alexandr Wang  @alexandr\_wang  Pretty concerning…  dogboosted  @dogboosted  Dec 2  i’ve heard of other data companies doing — 原文提取
  > 2  i’ve heard of other data companies doing this as well but Mercor is the most egregious  no data company that works with US frontier labs should be working with chinese labs, especially a company at the scale of Mercor  shame — 原文提取

归属与范围：已穿透定位并核查可 HTTP 200 直采的一手英文信源：TechCrunch（2026-12-12，Anthony Ha 报道全文）、micro1 官方政策简报《Protecting the American data moat》（2026-12-01，已读取全文）、Forbes Australia 公开报道（2026-12-02）以及 Brendan Foody、Ali Ansari、Alexandr Wang 的 X 公开原帖。Forbes US（2026-12-11）与 The Economist（2026-12-10）原文受付费墙阻断（HTTPError），已移出 primary\_sources 并在 gaps 显式登记 unavailable，关键事实由 TechCrunch 全文与 micro1 博客交叉确认。

来源缺口：

- `not_disclosed`：谷歌与 Mercor 均拒绝公开置评，谷歌暂停合作的具体触发原因、涉及项目范围及预计持续时间尚未披露。 [线索](https://techcrunch.com/2026/12/12/google-may-have-paused-its-work-with-data-labeling-startup-mercor/)
- `unavailable`：Forbes 原文（2026-12-11）受付费墙限制返回 HTTPError 无法直采，谷歌暂停合作与知情人士表述等关键事实已由 TechCrunch 12 月 12 日全文与 micro1 博客交叉确认。 [线索](https://www.forbes.com/sites/rashishrivastava/2026/12/11/google-pauses-work-with-ai-data-labeler-mercor/)
- `unavailable`：The Economist 原文（2026-12-10）受付费墙限制返回 HTTPError 无法直采，Mercor 逐步退出中国业务声明与行业规模引述已由 TechCrunch 12 月 12 日全文与 micro1 博客交叉确认。 [线索](https://www.economist.com/business/2026/12/10/china-may-have-found-a-new-way-to-steal-american-ai)
- `conflict`：Forbes 匿名消息源称谷歌暂停决定与 Mercor 中国业务无关，但该决定发生在 Mercor 遭蒸馏指控并宣布退出中国数日后，业界与 Alexandr Wang 公开将其关联；此外尚无独立审计验证 Mercor 称中国营收不到 1% 的口径或匿名 X 账号的蒸馏指控。 [线索](https://techcrunch.com/2026/12/12/google-may-have-paused-its-work-with-data-labeling-startup-mercor/)

[返回赛道总览](../赛道总览.md#digest-ddac00eaf4343c9b) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
