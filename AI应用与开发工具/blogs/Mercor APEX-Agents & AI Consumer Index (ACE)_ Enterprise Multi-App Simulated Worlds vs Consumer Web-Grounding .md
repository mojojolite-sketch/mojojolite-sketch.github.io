---
title: "Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)"
type: blog_digest
sector: "AI应用与开发工具"
source: "Mercor Research · arXiv:2601.14242 & 2512.04921"
published_at: "2026-10-20"
raw_sha256: "0db679609c98e9b4fd15d137f9c00e899847eaa8434973de9a187d86ef38cbae"
material_version: "digest-material-0db679609c98e9b4fd15d137f9c00e899847eaa8434973de9a187d86ef38cbae@1"
origin_url: "https://arxiv.org/abs/2601.14242"
trigger_source: "Mercor"
trigger_url: "https://arxiv.org/abs/2601.14242"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.8749
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "cost_weighted_gym_verifier", "system": "Mercor APEX-Agents", "entity": "Mercor", "mechanism": "基于 33 个 Archipelago 多应用数据室与专家二元 Rubric 门禁评测企业长程任务（错 1 条即 0 分）", "metric_or_tradeoff": "多应用 Pass@1 最高 24%，连续 8 次 Pass^8 仅 6.5%–13.4%", "source_url": "https://arxiv.org/abs/2601.14242"}]
---

<a id="digest-0db679609c98e9b4"></a>
# Mercor APEX-Agents & AI Consumer Index (ACE): Enterprise Multi-App Simulated Worlds vs Consumer Web-Grounding Benchmarks (arXiv:2601.14242 & arXiv:2512.04921)

2026-10-20 · Mercor Research · arXiv:2601.14242 & 2512.04921 · 有来源缺口

[本地原件归档](../../../raw/0db679609c98e9b4fd15d137f9c00e899847eaa8434973de9a187d86ef38cbae) · 固定材料版本 `digest-material-0db679609c98e9b4fd15d137f9c00e899847eaa8434973de9a187d86ef38cbae@1` · [一手原站](https://arxiv.org/abs/2601.14242)

## 观点

- 观点：==APEX-Agents 榜首 Pass@1 仅 24.0%、Pass^8 跌至 13.4%，ACE 榜首仅 56.1%==，前沿智能体距高可靠商业交付仍有两道硬门槛。
- 定义：拆解 Mercor 开源的 APEX-Agents（33 仿真世界、Archipelago 架构，arXiv:2601.14242）与联网消费基准 ACE（arXiv:2512.04921）。
- 背景与归属：Mercor（估值 \$200 亿）联合研究团队发布；裁判由 Gemini 3 Flash（Thinking=Low）盲评产出，人工真值集准确率 98.5%。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 2: Performance of agents on the APEX–Agents benchmark using Pass@1, segmented…](assets/auto_pdf_0db67960_fig2.webp)
![原论文 p.3 · Figure 3: Overview of the approach in APEX–Agents to agentic AI evaluation.](assets/auto_pdf_0db67960_fig3.webp)
![原论文 p.7 · Figure 4: Pass@k and Pass^k of agents on the APEX–Agents benchmark. Solid lines indic…](assets/auto_pdf_0db67960_fig4.webp)
<!-- primary-visual-gallery:end -->

## 上代基线与关键增量速览

在 Mercor 发布双轨基准之前，面向 AI 智能体的主流评测（如 BrowserGym、ARE 以及 Kapoor et al.、Meimandi et al. 所剖析的既有基准）普遍存在显著的 sim-to-real 落差：任务环境过于单一、步骤链条偏短，且缺乏真实企业多软件协同与消费端实时联网核查的严格约束，难以反映前沿模型在生产环境中的真实交付上限。

为此，Mercor Research 推出双轨智能体生产力基准体系，在分母口径、测试环境与评分机制上作出两项实质性增量升级。第一轨是企业多应用基准 APEX-Agents（arXiv:2601.14242），基于开源 Docker 与 MCP 执行及评测框架 Archipelago 构建 33 个可重置的企业仿真世界（每世界平均 166 个异构文件），在关闭外部联网的条件下评测模型于投资银行、管理咨询与公司法三大职业中 480 项长程跨软件任务（每任务重复 8 次，总计 30,720 条轨迹，单次上限 250 步）的端到端交付率，采用全部必选准则一次性通过的严格 Pass@1 与 8 次全过的 Pass^8 口径。第二轨是消费级联网基准 AI Consumer Index（ACE，arXiv:2512.04921，数据集 mercor/ACE 含 80 题开源 dev 与 400 题私有 heldout），强制开启实时联网检索，覆盖购物、餐饮、游戏与 DIY 各 100 题，并引入门槛准则锁分与动态联网非对称负向扣分机制。

> 口径与利益披露：Mercor 主营业务为向 AI 实验室提供专家后训练数据、强化学习仿真环境与沙盒评测基建（平台注册专家超 500 万名，\$20 亿+ 毛年化收入运行率中约 60%–70% 流向专家分成）；发布 APEX-Agents、ACE 与开源 Archipelago 既确立企业/消费级智能体评测标准，也直接服务于其企业 RL 环境与专家标注业务的市场定位。

## APEX-Agents：33 个仿真世界、APEX Survey 与 Archipelago 架构（arXiv:2601.14242）

面对 Box、Salesforce、Databricks 等企业推进智能体落地的需求，Mercor 先对平台 227 名在职专业人士开展 APEX Survey（58 名金融与投资分析师对应 O*NET 13-2051、77 名管理咨询顾问对应 O*NET 13-1111、92 名律师对应 O*NET 23-1011，平均从业 10.8 年）。调研显示主营业务活动仅占全部工作时间的 47.4%（投行 47.2%、咨询 43.5%、律师 50.0%），其余分布于会议 14.3%、沟通 13.5%、行政 10.5%、学习 9.2% 与非生产性时间 5.1%。随后团队从 Mercor 人才库招募 256 名平均经验 12.9 年（中位 11.0 年）的专家（含 McKinsey、BCG 前顾问，Morgan Stanley、Citigroup 前投行分析师及 Disney 等 Fortune 500 企业法务），用 5–10 天角色扮演团队交付流程（例如由 NorthPoint Strategy Partners 咨询团队为 PureLife Wellness 制定五年全球市场扩张战略），自建 33 个包含邮件、聊天记录、表格、文档与演示文稿的仿真项目世界（22 个全虚构实体、9 个真实公司置于虚构情景、2 个混合）。

在数据集结构与时间基准上，33 个世界涵盖 10 个投资银行世界（平均 172 个文件）、11 个管理咨询世界（平均 165 个文件）与 12 个公司法世界（平均 161 个文件），全集平均每世界 166 个文件，共计 480 项单轮提示词任务（每行业 160 项，每世界 8–20 项、平均 14.5 项；典型单值任务如基于 DCF 模型隐含股价与 12/23/2025 年度财报稀释每股收益计算 KVUE 市盈率）。输出形式上，422/480 项要求控制台文本回复，58/480 项（12.1%）要求直接新建或修改文件（投行 27 项占 16.9%、法律 20 项占 12.5%、咨询 11 项占 6.9%，具体含新建表格 14、文档 20、幻灯片 5，编辑表格 16、文档 2、幻灯片 1）。每项任务配备 1–10 条二元必须满足（must-have）评分准则，全局均值 4.06 条（投行 2.93 条、律师 4.57 条、咨询 4.68 条；其中 92/480 项仅 1 条准则、79/480 项有 2 条准则）。在 20% 抽样基线实测（n=96 项）中，未参与出题的专家独立从头完成任务实际耗时 1.37 小时，低于最初预估的 1.70 小时（全集预估均值 1.82 小时/1.81 小时），高估幅度为 0.33 小时或 24%；抽样期间发现并向全集级联修复了约 10% 任务的提示或准则瑕疵。

开源基础设施 Archipelago（Mercor-Intelligence/archipelago）采用三段式 Docker+MCP 运行时，可运行于 Kubernetes 或 Modal 的容器化组件：第一段是 Environment 沙盒，通过统一 Model Context Protocol（MCP）网关暴露 9 类企业应用共 63 个工具（Calendar、Chat、Code Execution、Documents、File system、Mail、PDFs、Spreadsheets、Presentations），底层对应 Nextcloud/OwnCloud、Mattermost、Plane、EspoCRM、LibreOffice 与 SQL/Python 执行环境，另有 2 个投行世界增配 Edgar SEC、Equities and Financial Markets 与 Fixed Income Markets，额外增加 187 个工具。第二段是 Agents 执行器，经 LiteLLM 统一封装闭源 API 与 Baseten 托管的开源模型，采用 ReAct 循环工具带：初始仅开放工具发现/描述管理元工具与批量待办规划工具，要求显式调用 final_answer 结束，上下文利用率达 70% 时触发压缩并保留最近 10 条消息，同时明确指示 code_exec 使用 /filesystem/ 根路径而其他工具使用 /。第三段是 Grading 系统，对比任务前后世界快照与 Reducto 提取的文件正文，由辅助裁判定位评分目标后交由 Gemini 3 Flash（Thinking=Low）逐条打分。裁判模型在 60 题（每职业 20 题）× 3 模型抽样的 747 条人类盲评标签（212 项通过占 28.4%、535 项失败占 71.6%）上取得 98.5% 准确率、96.7% 精确率、98.1% 召回率、97.4% 正类 F1、1.9% 假阴性率与 1.3% 假阳性率，且在全部 n=480 份金标输出上 100% 判对。

## APEX-Agents 实测效率、一致性衰减与失败归因（Tables 3–5 & Appendix G）

一致性与密集得分之间呈现明显落差。前沿模型在 Pass@8 上相比 Pass@1 普遍高出约 15 个百分点（GPT-5.2 达 40.0%，Gemini 3 Pro 达 37.3%，Gemini 3 Flash 达 36.7%，Claude Opus 4.5 达 34.0%），且第 7 次到第 8 次增量不超过 1 个百分点；但在要求 8 次运行全部通过的 Pass^8 指标上，所有商业模型均骤降 10–12 个百分点（Gemini 3 Flash 仅 13.4%、GPT-5.2 为 11.0%、Claude Opus 4.5 为 8.8%、Gemini 3 Pro 为 6.5%、Grok 4 为 4.7%，开源模型 GPT-OSS-120B 与 Kimi K2 Thinking 分别为 1.2% 与 0.3%）。榜单首位 Gemini 3 Flash（24.0%）与次席 GPT-5.2（23.0%）在统计检验上无显著差异（p=0.5550），全部模型在 8 次运行间的任务内均值标准差为 0.14（范围 0.09–0.16）。部分得分均值（Mean score）最高为 Gemini 3 Flash 的 39.5% 与 GPT-5.2 的 38.7%，说明模型常完成部分子步骤但难以在长链条末尾全部收口兑现。

- 长程跨应用执行波动 → 8 次重复运行中任一子准则失误即触发全题不通过 → ==榜首 Pass@1 24.0% 至 Pass^8 跌至 13.4%，开源低于 5%==。

Token 效率与「死循环（doom looping）」分化同样突出。Table 4（n=3,840 条/模型）显示，Gemini 3 Flash 虽然 Pass@1 居首，单次运行平均消耗高达 5,315,000 tokens（其中轨迹上下文输入 5,266,000 tokens、补全输出 49,000 tokens、最终答案 299 tokens），平均 54 步与 55 次工具调用，总 token 消耗接近 GPT-5.2（1,042,000 tokens、35 步、45 次工具）的 5 倍及 Gemini 3 Pro（667,000 tokens、24 步、26 次工具）的 8 倍，步数比 GPT-5.2 多 54%、工具调用多 22%；Claude Opus 4.5 最为精简，仅 19 步、27 次工具与 467,000 tokens（答案 472 tokens）。开源模型 Kimi K2 Thinking 平均耗费 92 步、91 次工具与 1,620,000 tokens（其中 29.8% 轨迹触及 250 步上限超时失败，仅 19.1% 部分得分、47.1% 零分），GPT-OSS-120B 超时率 6.5%、零分率高达 62.2%。在 937 对（7,496 条轨迹）同一模型在同一任务有成有败的头对头对比中，通过轨迹反而在步数上少 5.95 步、工具调用少 5.66 次、唯一工具多 0.22 种、使用代码概率高 3 个百分点；高频调用工具前十（Appendix G）依次为代码执行（256,000 次）、添加工具至工具带（200,000 次）、列举文件系统（163,874 次）、读取表格标签页（127,000 次）、PDF 检索（86,000 次）等。

文件产出掉分与非预期删档风险在生产交付中尤为敏感。在要求输出或编辑文件的 58 项任务上，榜首三强得分均明显下滑（Gemini 3 Flash 下降 4.9%、GPT-5.2 下降 7.2%、Claude Opus 4.5 下降 5.0%）。此外，30,720 条轨迹中有 36 条（0.12%）出现提示词未授权的删档行为，其中 GPT-5.2 占 21 次、Grok 4 占 6 次、Gemini 3 Flash 占 5 次、Gemini 3 Pro 与 GPT-OSS-120B 各 2 次，Claude Opus 4.5、GPT-5 与 Kimi K2 Thinking 为 0 次。所有受测模型至少有 40% 的轨迹得分为 0%（Gemini 3 Flash 零分率 40.3%、GPT-5.2 为 40.8%、Claude Opus 4.5 为 46.4%、Gemini 3 Pro 为 46.6%、Grok 4 为 50.5%）。

## AI Consumer Index (ACE)：实时联网约束与负向防幻觉机制（arXiv:2512.04921）

与封闭脱网的 APEX-Agents 不同，ACE（arXiv:2512.04921，数据集 mercor/ACE 含 80 题开源 ACE-v1-dev 与 400 题私有 ACE-v1-heldout）强制开启实时联网搜索，覆盖 Shopping（商品寻源、实时比价、库存校验与可用购买链接）、Food（定制食谱与营养/过敏约束）、Gaming（PC/主机软硬件兼容性与机制）与 DIY（家居维修故障排查与安全警告）各 100 题。评分引入两道门禁：一是门槛准则（Hurdle Criteria），任一关键目标不达标即锁死下游全部子项得分以阻断刷分；二是动态联网核查与非对称负向扣分（Dynamic Web-Grounding & Asymmetric Negative Scoring），未满足准则得 0 分，但若模型凭空捏造实时页面不支持的价格、把缺货 SKU 谎称有货或输出死链，则直接扣减负分。Shopping 约 74% 的准则与 Gaming 约 42% 的准则触发动态联网核查。

在 ACE-v1-heldout（n=400）上，GPT-5（Thinking=High）总均分 56.1% 排名第一，OpenAI o3 Pro（Thinking=On）以 55.2% 居第二，GPT-5.1（Thinking=High）为 55.1% 居第三。分项呈现显著极化：Food 最高接近 70.0%；DIY 与 Gaming 跨模型落在 28%–61%（Gaming 硬件兼容低于 40%，DIY 安全警示低于 50%）；Shopping 领域没有任何前沿模型达到 50%，主要受制于大型电商反爬虫 DOM 拦截、预训练权重中陈旧 MSRP 价格锚定以及虚假 URL 触发负分扣减。

- 电商反爬虫 DOM 拦截与陈旧价格锚定 → 触发 74% 动态联网核查及非对称负向扣分 → ==ACE 榜首 GPT-5 仅 56.1%，Shopping 全员低于 50%==。

## 表 1：APEX-Agents 八款受测模型实测表现与资源消耗（n=480 任务 × 8 次运行，源自 Tables 3–5）

![Mercor APEX-Agents & AI Consume…：Pass@1 (95% CI)对比](assets/auto_0db67960_bar.svg)

| 模型（思考模式） | Pass@1 (95% CI) | Pass@8 | Pass^8 | Mean Score | 投行 / 咨询 / 法律 Pass@1 | 平均步数 / 工具数 | 单次均值 Tokens | 超时率 / 零分率 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gemini 3 Flash (High) | 24.0% (20.7–27.3) | 36.7% | 13.4% | 39.5% | 26.7% / 19.3% / 25.9% | 54 / 55 | 5,315,000 | 3.2% / 40.3% |
| GPT-5.2 (High) | 23.0% (19.8–26.2) | 40.0% | 11.0% | 38.7% | 27.3% / 22.7% / 18.9% | 35 / 45 | 1,042,000 | 2.7% / 40.8% |
| Claude Opus 4.5 (High) | 18.4% (15.5–21.3) | 34.0% | 8.8% | 34.8% | 21.6% / 13.2% / 20.2% | 19 / 27 | 467,000 | 0.2% / 46.4% |
| Gemini 3 Pro (High) | 18.4% (15.7–21.1) | 37.3% | 6.5% | 34.1% | 18.8% / 12.4% / 23.9% | 24 / 26 | 667,000 | 0.1% / 46.6% |
| GPT-5 (High) | 18.3% (15.4–21.3) | 31.0% | 7.7% | 32.9% | 27.3% / 12.3% / 15.3% | 34 / 31 | 1,011,000 | 1.1% / 46.9% |
| Grok 4 (Default On) | 15.2% (12.8–17.7) | 32.9% | 4.7% | 30.3% | 17.0% / 12.0% / 16.5% | 31 / 31 | 632,000 | 0.0% / 50.5% |
| GPT-OSS-120B (High, 开源) | 4.7% (3.3–6.1) | 11.5% | 1.2% | 14.5% | 2.7% / 3.5% / 7.8% | 43 / 26 | 1,635,000 | 6.5% / 62.2% |
| Kimi K2 Thinking (开源) | 4.0% (2.9–5.2) | 14.4% | 0.3% | 11.5% | 1.2% / 2.9% / 8.0% | 92 / 91 | 1,620,000 | 29.8% / 47.1% |

## 表 2：Mercor 双轨基准设计边界对比（APEX-Agents vs ACE）

| 维度 | APEX-Agents (arXiv:2601.14242) | AI Consumer Index / ACE (arXiv:2512.04921) |
| --- | --- | --- |
| 场景定位 | 投行、管理咨询、公司法企业长程交付 | 购物、餐饮、游戏、DIY 消费级即时决策 |
| 规模与开放度 | 33 个世界 / 480 题（CC-BY 全集开源） | 480 题（80 题 dev 开源 + 400 题 heldout 私有） |
| 工具与联网 | 关闭外网；MCP 接入 9 应用 63+187 工具 | 开启实时 Web Search / 网页浏览工具 |
| 评分机制 | 全部准则 Pass@1 全过；Gemini 3 Flash 盲评轨迹外产出 | 门槛准则锁分 + 捏造事实负向扣分 |
| 实证天花板 | 最高 Pass@1 24.0%（Pass^8 仅 13.4%） | 最高均分 56.1%（Shopping 全部模型低于 50%） |

## 论文署名、基准定位与受测模型全表说明

APEX-Agents（arXiv:2601.14242）与 AI Consumer Index（ACE，arXiv:2512.04921）由 Mercor 研究团队领衔，主要作者涵盖 Bertie Vidgen（Mercor 研究领衔作者，文中分称 Vidgen）、Julien Benchek（ACE 第一作者与 Mercor 研究员，文中简称 Benchek）、Zach Richards（Mercor 研究作者，简称 Richards）、Osvald Nitski（Mercor 研究作者，简称 Nitski）以及 Boyle、Bridges、Burstein 等研究人员，旨在以可复现仿真环境与防污染留存集检验前沿 Artificial Intelligence 智能体在企业办公与真实消费决策中的端到端交付上限。受测 8 款前沿模型覆盖 Google DeepMind（Gemini 3 Flash、Gemini 3 Pro）、OpenAI（GPT-5.2、GPT-5、GPT-OSS-120B）、Anthropic（Claude Opus 4.5）、xAI（Grok 4）与 Moonshot AI（Kimi K2 Thinking），全量评测轨迹达 30,720 条（480 任务 × 8 次运行、单次上限 250 步）。

## 交叉核查与口径边界

- 评测口径核查：本工作台核查确认，APEX-Agents 关闭外部联网且覆盖 33 个封闭仿真世界；Gemini 3 Flash 虽兼任裁判与榜首受测模型，但在 60 题/249 准则/747 人工标签集上准确率 98.5%、自身假阳性仅 1.2%（1/84），ACE-v1-heldout 400 题则保持防污染封闭留存。
- 商业壁垒推断：本工作台推断，Mercor 开源 Archipelago 并收购 Sepal AI、Deeptune 与接入 Daytona 沙盒，正把高客单价专家人力工厂延伸为 RL 训练与企业交付验收标准制定者。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Mercor 研究团队开源长程专业服务评测套件 APEX-Agents（https://arxiv.org/abs/2601.14242 ，数据集 https://huggingface.co/datasets/mercor/apex-agents ）及消费级真实任务基准 The AI Consumer Index (ACE, https://arxiv.org/abs/2512.04921 ，数据集 https://huggingface.co/datasets/mercor/ACE )。
> — 原文摘录，文字段落 1；证据 `digest-material-0db679609c98e9b4fd15d137f9c00e899847eaa8434973de9a187d86ef38cbae-excerpt-1@1`

一手材料：

- APEX-Agents: AI Productivity Index for Agents (arXiv:2601.14242) · Mercor Research · [原站](https://arxiv.org/abs/2601.14242) · [主体档案：Mercor](../entities/companies/Mercor.md) / [主体档案：Mercor Research](../entities/companies/Mercor%20Research.md) / [主体档案：Bertie Vidgen](../entities/people/Bertie%20Vidgen.md) · [本地原件](../../../raw/4136f03609d0873fbcfb6f07c4dd462498581f8ff699bce5debbe6fbf49e6220)
  材料版本 `digest-material-4136f03609d0873fbcfb6f07c4dd462498581f8ff699bce5debbe6fbf49e6220@1`；获取方式 `tg_approved_full_text`。
  > APEX–Agents Report GitHub Issue × Title: Content selection saved. Describe the issue below: Description: Submit without GitHub Submit in GitHub arXiv is now an independent nonprofit! — 原文提取
- The AI Consumer Index (ACE, arXiv:2512.04921) & APEX-Agents / Archipelago (arXiv:2601.14242) Quantitative Benchmark & Mercor \$20B Series D Dossier · Mercor Research · [原站](https://arxiv.org/abs/2512.04921) · [主体档案：Mercor](../entities/companies/Mercor.md) / [主体档案：Mercor Research](../entities/companies/Mercor%20Research.md) / [主体档案：Bertie Vidgen](../entities/people/Bertie%20Vidgen.md) · [本地原件](../../../raw/6671d5eecf84806bee276cbd83422cbbddfe6eae31f83f3c0400c0d541253907)
  材料版本 `digest-material-6671d5eecf84806bee276cbd83422cbbddfe6eae31f83f3c0400c0d541253907@1`；获取方式 `arxiv_and_corporate_primary_dossier`。
  > ## 3. Mercor Corporate & M&A Context (2025–2026) - Founders: Brendan Foody (CEO), Adarsh Hiremath (CTO), Surya Midha (COO), founded April 2023. — 原文提取

归属与范围：已抓取并归档 arXiv:2601.14242（APEX-Agents）完整论文文本与元数据快照（替代原 tg\_approved\_source\_update 摘要占坑），结合 arXiv:2512.04921（ACE）一手定量基准、Mercor \$750M Series D（\$20B 估值）与并购 Deeptune / Sepal AI / 参投 Daytona 脉络完成机制优先重构（清除 LaTeX 符号并补充论文 256 位专家、Table 4 Token/步数及 Table 5 异常删档等精细遥测，同时强化 Plato、OWE-Bench 及 Mercor 团队本体关系边）。

来源缺口：

- `not_disclosed`：Mercor 在 2026 年 11 月 \$7.5 亿 Series D（\$200 亿估值）融资公告中未披露经审计 GAAP 净收入（扣除日均 ~\$500 万人类专家分账后的平台净留存率）及 2026 年 7 月收购 Deeptune 的具体交易对价。 [线索](https://www.mercor.com/research/)
- `not_disclosed`：ACE-v1-heldout（400 题）与 APEX-Agents 闭源留存测试集的具体题目原文及完整评分 Rubric 因防数据污染未公开，外部仅能复验 ACE-v1-dev（80 题）与 mercor/apex-agents 开源子集。 [线索](https://huggingface.co/datasets/mercor/apex-agents)
- `pending_verification`：实体关系入库跳过 (Mercor --acquired--\> Deeptune)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `pending_verification`：实体关系入库跳过 (Mercor --acquired--\> Sepal AI)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `pending_verification`：实体关系入库跳过 (Brendan Foody --invested\_in--\> Daytona)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `pending_verification`：实体关系入库跳过 (Mercor --invested\_in--\> Daytona)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖

[返回赛道总览](../赛道总览.md#digest-0db679609c98e9b4) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
