---
title: "Coatue：用 AI 做投资，把一个对冲基金写成一个函数"
type: blog_digest
sector: "AI产业与商业"
source: "Coatue Management · AI Engineer NYC 2026"
published_at: "2026-11-09"
raw_sha256: "ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8"
material_version: "digest-material-ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8@1"
origin_url: "https://www.youtube.com/watch?v=AYFcmnQrZCg"
trigger_source: "大声思考ThinkingAloud"
trigger_url: "https://mp.weixin.qq.com/s/5uZ4DM0ecWxgktBMIAkO3g"
user_comments: "coatue真是前沿啊…"
status: "processed_with_gaps"
primary_topic: "AI并购运营与企业转型"
topic_confidence: 0.8108
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
---

<a id="digest-ee6d45945db42f87"></a>
# Coatue：用 AI 做投资，把一个对冲基金写成一个函数

2026-11-09 · Coatue Management · AI Engineer NYC 2026 · 有来源缺口

[本地原件归档](../../../raw/ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8) · 固定材料版本 `digest-material-ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8@1` · [一手原站](https://www.youtube.com/watch?v=AYFcmnQrZCg) · [触发线索（大声思考ThinkingAloud）](https://mp.weixin.qq.com/s/5uZ4DM0ecWxgktBMIAkO3g)

> [!IMPORTANT]
> 用户关注点（TG）：coatue真是前沿啊…

## 针对性追查与回应

### 定义、背景归属与实证边界

- ==Coatue 对冲基金函数化架构是什么（定义）==：Coatue Management 提出的一套多执行器投研工程流水线，将对冲基金抽象为函数 `fund(c_external, c_internal) -> (selection, size, timing)`，把外部市场信息流与机构内部逾十年的交易决策档案压缩为可审计、可按 North Star 指标逐节点爬坡优化的子函数图，以解决长上下文单体大模型直接做组合决策时不可控与信号失真的问题；当前公开演讲未披露实盘业绩归因与底层模型及数据源配置。
- 背景与归属：核心主讲人为 Coatue Management 对冲基金团队 Head of AI & Partner Frank Long（2025 年加入 Coatue，此前曾任 Goldman Sachs Global Institute / Office of Applied Innovation VP 及 Google Product Manager；其个人 LinkedIn、X 与大会讲者目录均未检索到公开索引账号），演讲发表于 [AI Engineer NYC 2026（AIE NYC）](https://www.youtube.com/watch?v=AYFcmnQrZCg) 官方频道 [AI Engineer](https://www.youtube.com/@aiDotEngineer)（2026-11-05 发布，片长 14m04s）；[Coatue Management](https://www.coatue.com/) 由 Philippe Laffont（Tiger Cub）于 1999 年创立，横跨一二级科技市场投资，公开第三方估算其 AUM 处于 \$70B 至 \$90B+ 区间。
- 实证与边界：演讲基于 8 页幻灯片与生产级架构全景图（12:39 展示的屏保级复杂流水线图）拆解工程范式，给出「仅开放 25 % 必要系统登录权限则顶级投资人亦无法发挥能力」的 Screen-to-API Parity 量化类比，以及生产图谱中单节点至少 10 个超参数、每参数至少 20 个有效取值的搜索空间规模边界；实证与商业披露边界明确存在缺口——这场 14 分钟公开演讲未披露 Coatue 内部实盘 PnL 归因、夏普比提升幅度、具体 API Schema、实际选用的模型与 harness 供应商配比，以及私密另类数据源清单。

> 口径与利益披露：本分析完全依据 [AI Engineer NYC 2026 主题演讲原视频](https://www.youtube.com/watch?v=AYFcmnQrZCg) 与 [Coatue 官网](https://www.coatue.com/) 公开信息；Frank Long 作为 Coatue Management 在任合伙人兼 AI 负责人，在行业开发者大会演讲天然带有展示技术壁垒、吸引 AI 工程人才及确立投研自动化方法论话语权的立场激励，关键机密参数与实盘收益均属未披露项。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_ee6d4594_fig1.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig2.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig3.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig4.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig5.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig6.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig7.webp)
![触发稿配图](assets/auto_web_ee6d4594_fig8.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

#### 1. 顶层函数抽象与 Screen-to-API Parity 原则

Frank Long 在 [AI Engineer NYC 2026 演讲](https://www.youtube.com/watch?v=AYFcmnQrZCg) 中提出核心论点：AI agents 对投资行业的重塑幅度将超过软件工程与编码本身，原因在于投资本质上是超大规模的信息压缩问题（giant information-compression problem）。

- ==顶层函数签名==：整个基金运作被形式化为 `fund(c_external, c_internal) -> (selection, size, timing)`，输出三元组分别对应买什么（selection）、配多少仓位（size）与何时行动（timing），基金的最终产品即为该三元组随时间推移形成的投资组合时间序列。
- ==Screen-to-API Parity（屏幕与接口对等）==：人类分析师在屏幕上能看到的任何像素级信息，都必须通过 API/function 调用开放给内部 AI agents；若仅向号称最聪明的投资人提供 25 % 所需工具系统的登录权限，其智力将因工具链缺失而无从施展。
- ==双输入结构==：`c_external` 通过 APIs 编程化接入市场新闻、价格与监管申报文件，替代人工复制粘贴；`c_internal` 则是 Coatue 历时 10 余年积累的数据科学与制度性记忆壁垒，涵盖当前持仓、潜在流动性（latent liquidity）、单只标的特定风险约束，以及数十年来每一笔已执行交易与放弃交易（passed trades）的历史案例复盘与笔记（记录哪些投资论点成立、哪些失效）。

#### 2. 流水线拆解与「阅读韩国半导体新闻」子模块

由于无法把海量原始数据塞入单一上下文窗口后直接吐出 `(selection, size, timing)`，顶层 `fund` 函数被拆解为阶段化的 `gather -> analyze -> decide` 流水线，每个阶段向下一阶段输出带类型约束的中间结果，使各环节具备可检查性（Inspectable Sub-Functions）。在相关性判定上，Long 举例说明表面无关的信息可能存在隐含映射：例如 NBA 篮球新闻通常与二级市场科技股无关，但若某条报道揭示地方数据中心建设许可受阻，就会直接影响算力与数据中心投资判断。

演讲第 4 部分以 `gather` 阶段下的「阅读韩国半导体与 AI 新闻（Korean Semiconductor / AI News）」为例，把单一微分子模块展开为五步链条 `collect -> filter -> translate/extract -> check -> propose/update`：

- collect（采集）：通过 MCP 或 CLI 从授权且清洗过的数据源抓取内容，在此环节即产生分块策略（chunking strategy）、原始图像直入与 OCR/text 提取之间的工程权衡。
- filter（过滤）：对照当前持仓与研究主题剔除无关噪音，例如同源频道中的韩国 NBA 球迷报道（Korean NBA）。
- translate/extract（翻译与抽取）：对比整篇摘要（summarization）与结构化字段抽取两种输出形态。
- check（交叉核验）：将抽取出的信号与 `c_internal` 进行比对，检索对象包括内部研报笔记、既有历史观点、访谈对话转录稿及会议录音。
- propose/update（建议与更新）：向后续分析节点输出增量变更提案。

#### 3. 多执行器范式与 GPU-CPU 协同分工

Long 明确反对全盘 LLM 化（No "LLM Everything"），强调「为自动化而自动化毫无荣光可言（There is no glory in automating for the sake of automation）」，每个节点均以绝对输出质量为优化目标（不以提升 LLM 调用占比为目的）。同时，结合 Frank Long 与 Nick Gagnet 在 [Coatue 官网](https://www.coatue.com/) 联合署名的技术文章「Agents Are the New Users of CPUs」，Coatue 将智能体执行拆分为 GPU-CPU 双循环：GPUs 负责 token-time 的规划与推理，CPUs 负责 tool-time 的确定性代码执行与数据库查询。

在演讲幻灯片中，节点按执行器类型进行颜色编码（黑色代表确定性代码，绿色代表经典机器学习，灰色代表 LLM，红色代表人类），真实生产节点大多由多种执行器混合编排而成：

- ==Deterministic 代码（黑色节点）==：具备快速、低成本与高可靠性，承担如 P/E < 15 量化筛选或每 24 小时定时 API 拉取等任务。
- ==Classical 统计与 ML（绿色节点）==：承担回归拟合与非线性模式建模。
- ==LLMs / AI agents（灰色节点）==：当前最适合处理传统 if-statements 难以胜任的非结构化综合与摘要任务，内部调优旋钮包括模型规格（large / medium / small）、思考深度（thinking effort: xhigh / high / medium）以及 harness 配置（选用何种 harness、skills 与 hooks）。
- ==人类投资人（红色节点）==：负责管理层面对面访谈（Long 调侃称不会派 Unitree 机器人或 LLM 去参加管理层会议）、复杂模糊情境下的真实世界判断，以及关键的一环——Long 明确指出 LLMs 目前非常不擅长将研究洞察直接转化为投资组合权重影响（translating insights directly into portfolio impact），该环节更适合由人类借助确定性检索与搜索工具完成。

#### 4. 控制流搜索空间与 North Star 评估纪律

工作流拓扑结构存在多种分支可能，分支顺序本身构成架构级超参数：例如先翻译还是先去重（translate-first vs dedupe-first），再接过滤、外部数值拉取、原话引文抽取与溯源核验（source verification），或对既有笔记执行红队对抗检验（red-teaming）。

- ==North Star 爬坡指标==：面对组合爆炸的调参空间，工程团队必须将子组件隔离并绑定清晰的 North Star 指标进行爬坡测试（hill-climbing）；缺乏 North Star 基准时，团队只会在超参数组合间原地打转。
- ==真实复杂度（Search Space）==：Long 在 12:39 展示的生产级流水线全貌图显示，真实图谱中每个节点至少拥有 10 个超参数，每个超参数至少有 20 个有效取值，构成近乎无限的搜索空间。这套复杂状态机既需要在技术上可拆解理解，也需要在组织与文化层面被团队吸纳；Long 认为该范式同样适用于政策制定、非营利组织、药物研发与企业战略等领域。

### 横向对比

| 执行器类型 | 幻灯片色标 | 核心擅长环节 | 明确边界与不适用场景 |
| :--- | :--- | :--- | :--- |
| Deterministic 确定性代码 | 黑色 | 固定规则筛选（如 P/E < 15）、24 小时定时 API 拉取、确定性检索 | 无法直接理解非结构化跨语种语义与模糊上下文 |
| Classical 统计 / ML | 绿色 | 回归分析、非线性数值模式建模 | 不擅长多模态文档综合摘要与跨源逻辑归纳 |
| LLMs / AI Agents | 灰色 | 非结构化综合、翻译与结构化抽取、多工具调用规划（GPU 推理） | 不擅长将洞察直接映射为组合仓位变动，受模型/思考深度/harness 超参影响大 |
| 人类（Humans） | 红色 | 管理层访谈、模糊情境判断、借助确定性检索将洞察转化为组合决策 | 受限于屏幕手工操作带宽，需依赖 Screen-to-API Parity 释放信息处理规模 |

### 观点

- ==观点==：本工作台推断，Coatue 这套工程体系真正拉开与常规 AI 投研差距的护城河，在于 10 余年沉淀且可被 check 节点实时检索的 `c_internal` 历史交易与放弃交易档案库，配合将组合仓位映射显式留给人类（拒绝全盘 LLM 接管）以及按 North Star 指标做子模块爬坡的工程克制；但鉴于 14 分钟公开演讲未披露实盘 PnL 归因、夏普比提升与实际模型及数据源配比，外部尚无法从公开资料验证该架构对二级市场超额收益的真实边际贡献，后续可跟踪 Coatue 工程团队是否发布基于特定子任务基准的量化消融实验数据或开源 harness 组件。

---

## 原文摘录与一手信源存证

> 你可以把对冲基金看成一个函数：它接收两个参数——外部上下文和内部上下文——然后输出一个元组：selection、size、timing。买什么？买多少？什么时候？
> — 原文摘录，文字段落 1；证据 `digest-material-ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8-excerpt-1@2`

> 任何一个人能在屏幕像素上看到的东西，你公司里的 agent 都应该能通过 API 看到。我常用的类比是：想象你把史上最聪明的人、在世最伟大的投资者招进公司，但你给他的电脑只有 25% 的服务有登录权限。
> — 原文摘录，文字段落 2；证据 `digest-material-ee6d45945db42f87d3f1a2e5db690c276446ca769e9ff03f9ff28226d0f388b8-excerpt-2@2`

一手材料：

- AI Agents Will Upend Investing Even More Than Coding — Frank Long, Coatue · Coatue Management · Frank Long (AI Engineer NYC 2026) · [原站](https://www.youtube.com/watch?v=AYFcmnQrZCg) · [主体档案：Coatue Management](../entities/funds/Coatue%20Management.md) / [主体档案：AI Engineer](../entities/labs/AI%20Engineer.md) · [本地原件](../../../raw/6a8d490e9a602afac9394f8d066600a1ba25c6d355f79e20c5a0e3ed3fa23f35)
  材料版本 `digest-material-6a8d490e9a602afac9394f8d066600a1ba25c6d355f79e20c5a0e3ed3fa23f35@1`；获取方式 `web_search_verified_primary`。
  > Primary Source Verification Snapshot (#344) =========================================  1. Talk & Primary Video Metadata -------------------------------- - Title: AI Agents Will Upend Investing Even More Than Coding - Speaker: — 原文提取
  > Coatue has spent over a decade building internal data science teams, ingestion pipelines, and an organizational note-taking culture capturing rationale behind every trade made or passed over decades.  3. Engineering Architecture — 原文提取

归属与范围：已穿透至 AI Engineer NYC 2026 原演讲 https://www.youtube.com/watch?v=AYFcmnQrZCg（2026-11-05，14 分 04 秒），并核实讲者 Frank Long（Coatue Management Head of AI & Partner，2025 年加入，此前任 Goldman Sachs Global Institute VP 与 Google Product Manager）及 Philippe Laffont 创立的 Coatue 一二级科技投研平台背景；微信公众号「大声思考ThinkingAloud」全文中译稿退居 trigger\_source 触发线索，正文重排为状态压缩函数架构先行并补齐本体关系边。

来源缺口：

- `not_disclosed`：这场 14 分钟大会公开演讲未披露 Coatue 内部实盘 PnL 归因、夏普比提升、具体 API Schema、实际选用的模型与 harness 供应商配比，以及私密另类数据源清单。 [线索](https://www.youtube.com/watch?v=AYFcmnQrZCg)
- `unavailable`：经多次公开检索，LinkedIn、X 与 AI Engineer 讲者目录均未公开索引 Frank Long 个人官方社交账号 URL（仅核实其 2025 年加入 Coatue 任 Head of AI & Partner，此前任 Goldman Sachs Global Institute VP 及 Google Product Manager），故未在实体入口中凭空构造个人社交链接。 [线索](https://www.coatue.com/)

[返回赛道总览](../赛道总览.md#digest-ee6d45945db42f87) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
