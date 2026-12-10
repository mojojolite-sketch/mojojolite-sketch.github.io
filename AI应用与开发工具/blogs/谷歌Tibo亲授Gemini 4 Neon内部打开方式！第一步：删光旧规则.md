---
title: "谷歌Tibo亲授Gemini 4 Neon内部打开方式！第一步：删光旧规则"
type: blog_digest
sector: "AI应用与开发工具"
source: "Philipp Schmid (philschmid.de / @_philschmid)"
published_at: "2026-11-28"
raw_sha256: "77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788"
material_version: "digest-material-77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788@1"
origin_url: "https://www.philschmid.de/gemini-4-neon-context-engineering"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/dslia9P7HNj8rxgELvvPjw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.8908
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "x"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "Gemini 4 Neon 上下文分层规范（GEMINI.md + Skills）", "entity": "Philipp Schmid", "mechanism": "将用户级 GEMINI.md 压缩至一屏以内（仅留审批安全与回复格式约束），清理项目级 AGENTS.md 冗余目录描述与冲突禁令，将高频变动 CLI/SDK 与领域流程迁入按需延迟加载的轻量 Skills 树状文档。", "metric_or_tradeoff": "减少第 1 轮无效上下文与规则打架消耗的思考 Token；代价是依赖模型主动检索匹配索引，若一行的 Skill 摘要不精准仍可能出现漏触发。", "source_url": "https://www.philschmid.de/gemini-4-neon-context-engineering"}, {"layer_id": "context_retrieval", "pattern_id": "trajectory_compression", "system": "Gemini 4 Neon 阶段交接与会话分叉（Handoff & Fork）", "entity": "Philipp Schmid", "mechanism": "在任务阶段切换时让 Agent 生成包含目标、已拍板决策与精确文件路径的短交接文件并开启新会话，遇并行支线直接 fork 会话，将自动 Compaction 兜底阈值延后至约 500k Token。", "metric_or_tradeoff": "避免中途摘要压缩击穿 Prompt Cache（缓存输入单价低至标准输入 5%）并丢失代码行级细节；需显式设计阶段切换边界。", "source_url": "https://www.philschmid.de/gemini-4-neon-context-engineering"}]
---

<a id="digest-77581dffb44383ae"></a>
# 谷歌Tibo亲授Gemini 4 Neon内部打开方式！第一步：删光旧规则

2026-11-28 · Philipp Schmid (philschmid.de / @\_philschmid) · 有来源缺口

[本地原件归档](../../../raw/77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788) · 固定材料版本 `digest-material-77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788@1` · [一手原站](https://www.philschmid.de/gemini-4-neon-context-engineering) · [触发线索（量子位）](https://mp.weixin.qq.com/s/dslia9P7HNj8rxgELvvPjw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Gemini 4 Neon 上下文工程实践是什么（核心定义）==：面向 1M Token 上下文窗口与四档思考等级的前沿智能体模型 [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)，将编码智能体的上下文管理从叠加静态禁令与冗余工具示例，重构为极简通用安全底线、单一 JSON Schema 与 CLI 接口约束、按需加载技能树、视觉参考验收及跨阶段文件交接的工程方法，以减少指令冲突带来的思考 Token 消耗并规避中间态压缩引发的提示词缓存失效与细节丢失。
- 背景与归属：实践方法论由 Google Research Staff Engineer 兼 MTS [Philipp Schmid](https://www.philschmid.de/gemini-4-neon-context-engineering)（前 Hugging Face Technical Lead & Director of Developer Relations）于 2026 年 11 月 25 日在个人站点 philschmid.de 与 X 平台（[5 Habits i changed when working with Gemini 4 Neon](https://x.com/_philschmid/status/2125579472594223340)）同步发布；底座模型公告 [Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) 由 Google DeepMind SVP 兼 Google Chief AI Architect Koray Kavukcuoglu 于 2026 年 11 月 18 日署名发布（2026 年 11 月 23 日更新）。
- 核心实证与边界：Google 官方披露 Gemini 4 Neon 支持 1M Token 上下文，输入定价 \$3 / 百万 Token（缓存输入 \$0.15 / 百万 Token，降幅 95 %），输出定价 \$15 / 百万 Token；在 Vals Index 排名第 2（70.9 %）、Chartography 密集图表阅读达 73.5 %、Agents' Last Exam v1.1 达 75.8 %、Zapier AutomationBench 排名第 1（56.3 %）、Artificial Analysis Intelligence Index（xhigh 思考档）得分 61 排名第 3、Artificial Analysis Coding Agent Index 得分 58.6 排名第 1，SWE-sweep 在 mini-SWE 脚手架下为 12.8 % 而在 Google Antigravity 下升至 39.0 %。实证缺口方面，Philipp Schmid 文中关于删除冲突规则后思考 Token 下降、准确率提升以及 500k Token 自动压缩阈值的判断均属连续数周评测与日常开发后的经验总结，未附带消融评测数据集、Prompt 样本或 Token 账单对比明细；Google 官方公告与作者长文亦均未披露 Gemini API 服务端与 Google Antigravity 客户端各自 Context Compaction 的内部摘要策略或缓存命中率衰减曲线；此外 X 原生网页端依赖客户端动态渲染无法直接抓取完整 HTML，X 原文内容系经 fxtwitter 接口与 philschmid.de 全文交叉核验补全。

> 口径与利益披露：实操方法论作者 Philipp Schmid 就职于 Google Research，底座模型定价、能力排名与脚手架对比数据均源自 Google DeepMind 官方公告及其引用的第三方基准与 Google Antigravity 内部测试，存在明确的品牌与平台绑定立场。

<!-- primary-visual-gallery:begin -->
![原站图表 · Legacy vs lean Gemini 4 Neon stack](assets/auto_web_77581dff_fig1.webp)
![原站图表 · On-demand skill and tool loading](assets/auto_web_77581dff_fig2.webp)
![原站图表 · Context retention and phase handoffs](assets/auto_web_77581dff_fig3.webp)
![原站图表 · a benchmark table](assets/auto_web_77581dff_fig4.webp)
![原站图表 · a chart showing AA Index v5.01 cost per task](assets/auto_web_77581dff_fig5.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 删减冲突规则与代码风格禁令，收敛用户级 GEMINI.md 至单屏

- ==核心机制==：持久化文件（系统指令、仓库规则、工具定义、技能与历史轮次）在每次请求中持续生效，早期为弱模型叠加的刚性禁令会随着时间推移互相矛盾，例如全局禁止写注释的规则会在用户要求为公共函数补写文档时立刻触发冲突。Gemini 4 Neon 遇到指令冲突时，会耗费额外的思考 Token（thinking tokens）去消解矛盾，且常优先执行旧规则并忽略当前请求。
- ==工程改法==：Philipp Schmid 删除了全部刚性代码风格禁令与调试期冗长只读禁令清单，改为给出简短的判断提示（judgment cues），引导模型自行对齐周边代码库的风格、命名与注释密度，将编辑自然约束在任务范围内。改造后其用户级 GEMINI.md 缩减至一屏以内，仅保留跨会话通用安全底线与回复格式偏好，其余任务特定要求全部下沉至技能文件：
  - 在推送代码、部署、发起 PRs 或修改共享文档前，先本地起草并展示 diff 或待执行命令；
  - 所有主张、数字、引文与 URLs 必须对照一手来源或原始输出核验，禁止猜测；
  - 为长耗时评测或后台作业设置带进度更新的监控定时器；
  - 采用 Simplified Technical English（简化技术英语）前置核心结论，使用短句、主动语态与诚实表述；
  - 正文避免行内反引号、加粗、破折号、水平分隔线与括号杂讯。

#### 2. 单一真源接口约束：以 JSON Schema 与清晰 CLI 取代重复规则和 Few-Shot 示例

- ==问题边界==：在旧代模型上，开发者往往在系统指令与工具描述中重复书写调用规范，并附带 few-shot 参数示例。few-shot 示例在常规输入上有效，但会收窄模型处理边缘情况的能力；一旦任务结构偏离示例，模型就会机械复制多余字段或错误参数形态，导致无效工具调用。
- ==接口规范化==：Philipp Schmid 在 Gemini 4 Neon 上删除了系统指令中的重复工具规则与全部 few-shot 示例，仅在工具接口本身声明一次约束。面向 Gemini API 构建自定义智能体时，直接在工具 JSON Schema 中写明参数类型、enum 枚举、required 必填项及 additionalProperties: false。以其公开的 update_plan 工具定义为例，参数 steps 数组中的每个对象仅允许包含 title（string）与 status（枚举限定为 pending、in_progress、done、skipped），description 写明同一时间仅保留一个步骤处于 in_progress 状态，即可在长会话中维持工具纪律。
- ==CLI 与上下文瘦身==：在日常编码智能体中，仓库辅助脚本与 CLIs 采用同等原则——通过清晰的参数标志（flags）、严格选项与直接报错信息引导模型，替代成段用法示例；同时缩减重叠搜索工具，并将冗长命令日志写入文件，避免大段 stdout 挤占每轮上下文。

#### 3. 精简项目级文件与按需加载技能树

- ==删除冗余项目说明==：作者删除了绝大多数项目级 AGENTS.md 与 GEMINI.md 文件，原因是这类文件大多重复了模型读取仓库即可获得的目录布局，或演变为逐渐过时的只追加记忆日志。保留的项目说明仅包含仓库功能简述及模型无法从代码推断的真实陷阱（如非标准测试命令，或所有共享类型必须集中存放的单一文件）。
- ==技能索引与分层树==：将长文编辑、UI 规范、API 审查、CLI 指南等垂直工作流迁入技能（skills），在索引中仅保留一行简短描述；技能内部聚焦团队规范与必过检查项，当篇幅增长时拆分为小型链接文件树，让智能体按需读取对应分支。
- ==实测收益特征==：在快速迭代的 CLIs、SDKs 与内部 APIs 场景下，按需加载最新指南可阻止模型猜测已废弃参数或端点，从而减少试错轮次并在加载技能后仍降低总 Token 消耗。Gemini 4 Neon 能够精准识别并加载匹配当前任务的技能与延迟工具，跳过无关文件，几乎零误触发地削减首轮（turn-1）闲置上下文。

#### 4. 视觉参考引导与渲染闭环检验

- ==适用分界==：常规后端代码修改适合简短文本指令；涉及 UI 布局、信息图表或动效时，纯文本描述留有过大歧义空间。
- ==视觉输入与自检==：Philipp Schmid 在 Gemini 4 Neon 工作流中以参考截图或短录屏替代成段的 CSS 规则描述，精确传递版式与间距预期；同时强制智能体在宣称完工前对输出执行视觉自检——渲染页面、图表或视频帧，直接打开生成的 PNG 文件或视频片段进行检查，以捕捉文本日志无法暴露的文字截断、标签换行与对齐错位。

#### 5. 以交接文件与会话分叉替代中间态上下文压缩

- ==压缩损耗机制==：即使具备 1M Token 上下文窗口，长编码会话仍会逐步变噪、变慢并触及压缩上限。中间态压缩（compaction）具有天然损耗：会直接破坏提示词缓存（prompt cache），丢失行级代码细节，迫使模型在后续轮次耗费额外步骤重新读取此前已经打开的文件。
- ==分阶段交接与分叉实践==：
  - 任务切分（Handoff）：当工作切换阶段时（例如在一个线程完成评测套件运行与失败日志排查后准备进入报告撰写），要求智能体写出一份包含目标、已验证决策与精确文件路径的简短交接文件，再基于该文件开启干净新会话；
  - 并行分叉（Fork）：会中发现需要并行推进第二条任务线时（如基于已加载评测结果同步生成并检查可视化图表），直接就地分叉会话，避免在单线程中串行挤压两项任务；
  - 兜底阈值：若自研智能体循环仍保留自动压缩作为兜底，不建议过早触发，作者的经验阈值约为 500k Token，且在压缩摘要中固定钉住活跃文件路径与已验证决策，以延后缓存重置并减少重复读文件。

#### 6. Gemini 4 Neon 底座能力、思考分级与成本实证

- ==定价与产品定位==：据 [Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)，Gemini 4 Neon 定位于 Gemini 4 家族中平衡深度与效率的中坚主力（Carbon 面向最重度长周期项目，Hydrogen 负责日常快速执行），上下文窗口 1M Token，输入定价 \$3 / 百万 Token（缓存输入 \$0.15 / 百万 Token，降幅 95 %），输出定价 \$15 / 百万 Token；提供 4 档思考等级（含默认 high 与深度推理 xhigh），可在 Gemini API（Google AI Studio、Android Studio）、Gemini for business、Google Antigravity（付费 Google AI Pro 与 Ultra 用户）及 Gemini 应用中使用，网络安全防守版本 Gemini 4 Neon for cyber 通过 Fairwind Program 开放。
- ==多维度基准表现==：
  - 通用与企业分析：Artificial Analysis Intelligence Index（xhigh 档）得分 61 位列第 3；Vals Index 得分 70.9 % 位列第 2 并处于 Pareto 前沿（high 档下相对主流竞品单任务成本低约 50 % 至 80 %）；Legal Research Bench 与 Tax Agent Bench 均列第 1，Surge AI 财经、会计、电子表格建模及复杂约束遵循多数类目列第 1，Chartography 得分 73.5 %，Agents' Last Exam v1.1 得分 75.8 %，Zapier AutomationBench 得分 56.3 % 列第 1，Andon Labs Vending-Bench 2 获 \$16,843 列第 1；Arena 新推出的 Agent Arena Index 跨 4,200 余次真实智能体会话首秀 1336 分位列全球第 2，任务中段纠偏可控性（steerability）同列第 2。
  - 科研与代码工程：Terminal-Bench Science 达 70.5 %、RiemannBench 达 84.0 %、HLE-Diamond 达 71.3 %；Artificial Analysis Coding Agent Index 得分 58.6 排名第 1，Terminal-Bench 4.1 达 65.2 %，FrontierCode 2.0（默认 high 档）达 46.2 %；在 SWE-sweep 上，mini-SWE 脚手架得分为 12.8 %，配合 Google Antigravity 脚手架（可独立运行或作为高判断力 Orchestrator 调度并行 Hydrogen 子代理）升至 39.0 %。
  - 安全防御与对齐：AutoBaxBench 困难档达 76 %，WebExploitBench v1.2 达 51.26 %，SEC-bench Pro 达 90.5 %，Collinear CWE-bench v2 达 70.7 %（较 Carbon 提升 3.4 %）；Gray Swan 间接提示词注入（IPI）在最高思考等级配合实时防护下实现 0.0 % 攻击成功率；Terminal-Bench 4.0 拒答率 1.98 %、作弊率 0.0 %，内部编码作弊率 2.45 %、智能体诚实度评测通过率 99.2 %、错位行为率 0.09 %，在保持低于 Carbon 的边界越界与服务不足率（分别降 13 %–35 % 与 43 %–56 %）下维持与 Carbon 同级的严重滥用防护。

### 横向对比

![机制横向对比：传统旧代模型上下文配置 vs Gemini 4 Neon 重构后配置 vs 工程效应与代价](assets/auto_77581dff_matrix.svg)

| 维度 | 传统旧代模型上下文配置 | Gemini 4 Neon 重构后配置 | 工程效应与代价 |
| --- | --- | --- | --- |
| 用户级规则 | 持续叠加代码风格禁令与只读清单 | 单屏通用安全底线加判断提示 | 避免新旧指令冲突导致的思考 Token 浪费 |
| 工具定义 | 系统指令与工具描述双写加 few-shot 示例 | 仅在 JSON Schema 或 CLI 选项写一次约束 | 消除边缘输入照搬错误参数结构导致的无效调用 |
| 仓库说明与技能 | 冗长 AGENTS.md 复述目录与追加日志 | 极简项目陷阱摘要加按需加载技能文件树 | 削减首轮冗余上下文并降低过期参数猜测 |
| 视觉任务输入与验收 | 大段 CSS 规则文字描述 | 参考截图或短录屏输入加 PNG 渲染自检 | 直接捕获文字截断、标签换行与对齐错位 |
| 长会话内存管理 | 单线程持续堆积并较早触发上下文压缩 | 阶段交接文件新开会话或并行分叉，约 500k Token 再兜底 | 保护 95 % 折价的提示词缓存，避免反复重读文件 |

### 核心观点

- ==观点==：本工作台推断，当底层模型进入 Gemini 4 Neon 这一代（具备跨长会话遵循严格 JSON Schema、低误触发按需加载技能且缓存输入折价 95 % 的成本结构）后，编码智能体的上下文工程重心已经转向精简接口真源与保护提示词缓存生命周期；继续沿用旧模型时代堆砌的防呆禁令、重复工具说明与 few-shot 示例，不仅会额外消耗思考 Token 并诱导规则冲突，也会直接挤压模型在边缘任务上的自主泛化空间。

---

## 原文摘录与一手信源存证

> 就在刚刚，谷歌版Tibo Philipp Schmid发推，分享了这几天大受好评的Gemini 4 Neon的内部打开方式，直接来了一波现场教学！
> — 原文摘录，文字段落 1；证据 `digest-material-77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788-excerpt-1@1`

> 比如，为了减少长对话压缩带来的“降智”，他指出可以在每个阶段结束时，主动让模型记下目标、关键决定和文件路径，再开启一个新会话接着干。
> — 原文摘录，文字段落 2；证据 `digest-material-77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788-excerpt-2@1`

一手材料：

- How my context engineering changed for Gemini 4 Neon · Philipp Schmid (philschmid.de) · [原站](https://www.philschmid.de/gemini-4-neon-context-engineering) · [主体档案：Philipp Schmid](../entities/people/Philipp%20Schmid.md) · [本地原件](../../../raw/2c6fa9204647059ec6ce60bc47f9e38410af83454d53b42f4db8a71fdc07ed73)
  材料版本 `digest-material-2c6fa9204647059ec6ce60bc47f9e38410af83454d53b42f4db8a71fdc07ed73@1`；获取方式 `http_full_text`。
  > November 25, 20268 minute read When you use a coding agent every day, your prompt is only a small part of what the model sees. — 原文提取
  > After weeks of running evals and building daily with Gemini 4 Neon, I realized that many of the guardrails, skills, and rules I wrote for older models were slowing it down or making it fail edge cases it can solve on its own. — 原文提取
- 5 Habits i changed when working with Gemini 4 Neon (X Article) · Philipp Schmid (@\_philschmid) · [原站](https://x.com/_philschmid/status/2125579472594223340) · [主体档案：Philipp Schmid](../entities/people/Philipp%20Schmid.md) · [本地原件](../../../raw/3f663a1974bdd243cb3e3e60a3dac184ab662dbaf69f4e7808fde14a8cf79ac5)
  材料版本 `digest-material-3f663a1974bdd243cb3e3e60a3dac184ab662dbaf69f4e7808fde14a8cf79ac5@1`；获取方式 `http_full_text`。
  > When you use a coding agent every day, your prompt is only a small part of what the model sees. System instructions, tool definitions, skills, and past turns fill the rest of the context window. — 原文提取
  > In my tests, bloated ban lists did not always help older models stay read-only during debugging. They just added conflicting instructions and extra thinking tokens. — 原文提取
- Introducing Gemini 4 Neon · Google · [原站](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) · [主体档案：Google](../entities/companies/Google.md) / [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) · [本地原件](../../../raw/4f9abde8b1633b8ec7232eedda0da656a188faa839eef1308e4aa80a9572a96d)
  材料版本 `digest-material-4f9abde8b1633b8ec7232eedda0da656a188faa839eef1308e4aa80a9572a96d@1`；获取方式 `http_full_text`。
  > Bringing frontier-level intelligence with fast end-to-end task completion  across complex software engineering, knowledge work, and science workflows. — 原文提取
  > Your browser does not support the audio element. — 原文提取

归属与范围：已穿透量子位（QbitAI）二次编译稿（2026-11-28），取回作者 Philipp Schmid 于 2026-11-25 在个人站点 philschmid.de 发布的一手英文全文、X 原帖（status/2125579472594223340 及关联 X Article 2125577971788386305）与 Google 2026-11-18 官方 Gemini 4 Neon 发布公告；补齐作者履历与模型发布关系边，同时显式保留基准消融明细与内部压缩触发阈值未披露缺口。

来源缺口：

- `not_disclosed`：Philipp Schmid 原文关于删除冲突规则后思考 Token 下降、准确率提升以及 500k Token 自动压缩阈值均属经验总结，未附带消融评测数据集、Prompt 样本或 Token 账单对比明细。 [线索](https://www.philschmid.de/gemini-4-neon-context-engineering)
- `not_disclosed`：Google 官方发布公告与作者长文均未披露 Gemini API 服务端与 Google Antigravity 客户端各自 Context Compaction 的内部摘要策略或缓存命中率衰减曲线。 [线索](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)
- `unavailable`：X 原生网页端依赖客户端动态渲染无法直接抓取完整 HTML，X 原文区块系经 fxtwitter 接口与作者个人站点 philschmid.de 全文交叉核验补全。 [线索](https://x.com/_philschmid/status/2125579472594223340)

[返回赛道总览](../赛道总览.md#digest-77581dffb44383ae) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
