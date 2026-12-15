---
title: "The bitter lesson for agent memory"
type: blog_digest
sector: "AI应用与开发工具"
source: "Hatchery (Clavia, Inc.) · Arjun Kumar"
published_at: "2026-12-02"
raw_sha256: "344d57d644ba35253ed9daf9824f7d141710889420313ea45abfee5fd33134b5"
material_version: "digest-material-344d57d644ba35253ed9daf9824f7d141710889420313ea45abfee5fd33134b5@1"
origin_url: "https://hatchery.build/blog/the-bitter-lesson-for-agent-memory"
trigger_source: "NeuralTalk"
trigger_url: "https://mp.weixin.qq.com/s/Ih_4h7PZdg5YUWCZByEf4A"
trigger_title: "Agent Memory 的苦涩教训：直接搜索原始日志，胜过复杂记忆系统"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "沙盒、推理与状态基建"
topic_confidence: 0.9191
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "Tardigrade Raw Event Log (SQL + SQLite FTS5)", "entity": "Hatchery (Clavia, Inc.)", "mechanism": "放弃写入期事实抽取与后台摘要，逐字追加 SQLite 事件日志并在查询时通过 FTS5 与只读 SQL 检索。", "metric_or_tradeoff": "DolphinBench 达 85.7% / 4.73 美元（Mem0 为 70.7% / 96.21 美元）；代价是每轮增加检索工具调用延迟且未公开延迟指标。", "source_url": "https://hatchery.build/blog/the-bitter-lesson-for-agent-memory"}]
---

<a id="digest-344d57d644ba3525"></a>
# The bitter lesson for agent memory

2026-12-02 · Hatchery (Clavia, Inc.) · Arjun Kumar · 有来源缺口

[本地原件归档](../../../raw/344d57d644ba35253ed9daf9824f7d141710889420313ea45abfee5fd33134b5) · 固定材料版本 `digest-material-344d57d644ba35253ed9daf9824f7d141710889420313ea45abfee5fd33134b5@1` · [一手原站](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) · [触发线索（NeuralTalk）](https://mp.weixin.qq.com/s/Ih_4h7PZdg5YUWCZByEf4A)

## 观点
- ==观点==：==Agent 记忆应将信息压缩推迟至查询时，强模型直接用 SQL 与 FTS5 搜索不可变原始日志即可超越专门记忆系统==，后台做梦整理在强模型上无额外增益。
- ==定义==：记忆是在写入期保存历史并在查询期通过 ==闭环 Agentic Search 对 SQLite 原始事件日志做只读检索==，以降低未来任务不确定性的系统。
- 背景与归属：Hatchery（Clavia, Inc.）Arjun Kumar 发布（2026-12-02）；利益相关：团队同为 Tardigrade 开发方。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 图 2：DolphinBench 成本与准确率。在DolphinBench 的 600 个任务上，原始日志方案取得 85.7% 的通过率和 4.73 美元总成本；Grapho…](assets/auto_web_344d57d6_fig1.webp)
![触发稿配图 · 图 6：经验编码流程。典型编码流程有两条写入路径。后台模块可以从最近对话轮次中抽取信息，Agent 也能在当前循环里调用写入工具。存储形式可以是事实、图结构或笔记；历史记录则…](assets/auto_web_344d57d6_fig2.webp)
![触发稿配图 · 图 7：Mem0 编码与检索。Mem0 在写入阶段调用一次 LLM，把对话提炼成可独立使用的事实，原始措辞随后被丢弃。查询阶段只把向量搜索得到的前 k 条事实注入上下文。信息…](assets/auto_web_344d57d6_fig3.webp)
![触发稿配图 · 表 1：主流系统对比表。七类方案的主要差别集中在三个位置：写入时是否抽取，空闲时是否整理，查询时是否允许 Agent 根据反馈继续搜索。原始日志方案省略了前两类加工，把更多工…](assets/auto_web_344d57d6_fig7.webp)
![触发稿配图 · 表 2：跨会话工具。四个工具分别负责定位会话、全文搜索、逐字读取和执行 SQL。FTS5 搜索先返回带位置的片段，Agent 再用 查看完整上下文；只凭片段不够时，还能继续扩…](assets/auto_web_344d57d6_fig8.webp)
![触发稿配图 · 图 10：Codex 记忆整理结构。Codex 启动时重建记忆索引，始终把 注入上下文。摘要不足时，Agent 再通过 grep 和文件读取查看会话摘要与原始 JSONL 记…](assets/auto_web_344d57d6_fig4.webp)
![触发稿配图 · 图 11：闭环整理实验。三个候选版本分别执行合并重复事实、重写摘要和删除过期事实。系统把它们放回相同的历史检查点运行，比较任务误差，再提升表现最好的版本。这里的记忆库优化依赖…](assets/auto_web_344d57d6_fig5.webp)
![触发稿配图 · 表 4：Wiki 工具。这套 Wiki 工具同时支持页面搜索、双向链接和日志来源引用。任务 Agent 只留下简短笔记，做梦 Agent 负责读取笔记、改写页面并发布顶层索引…](assets/auto_web_344d57d6_fig11.webp)
![触发稿配图 · 图 12：经验检索流程。检索同样有两条路径，运行框架可以自动查询记忆库并注入结果，Agent 也能主动调用查询工具，必要时继续读取历史。前者减少了当前轮次的模型决策，后者允许…](assets/auto_web_344d57d6_fig6.webp)
![触发稿配图 · 表 5：五项基准设置。、、、和 既包含对话中的事实与偏好，也包含网页、企业软件和 SQL 任务轨迹。历史规模从约 11.5 万 token 延伸到 1000 万 token。…](assets/auto_web_344d57d6_fig13.webp)
![触发稿配图 · 图 14：跨会话原始日志结构。每个历史会话对应一个独立的 SQLite 与 FTS5 日志。当前会话只接收 Agent 选中的历史内容，跨会话库保持只读。会话列表、搜索、读取…](assets/auto_web_344d57d6_fig9.webp)
![触发稿配图 · 图 15：单会话原始日志结构。当前上下文仍可能经过窗口压缩，但完整事件日志独立保存在 SQLite 中。Agent 可以把最近轮次与日志检索结合起来：近期内容直接读取，较早内…](assets/auto_web_344d57d6_fig10.webp)
![触发稿配图 · 图 16：日志与 Wiki 流程。任务结束后，系统把任务评分作为反馈，与事件日志一起交给反思流程。反思结果写入 Wiki，供下一个任务搜索。这个实验臂用来检验：在原始日志之外…](assets/auto_web_344d57d6_fig12.webp)
![触发稿配图 · 图 17：DolphinBench 示例。测试历史包含约 3400 个会话和 50 万 token。2023 年的一句“如果出门够早，我还是会去 Blue Bottle”，与…](assets/auto_web_344d57d6_fig14.webp)
![触发稿配图 · 图 18：持续学习基准示例。第 2 题中，GPT-6.1 Terra 还不知道数据库结构，经过四次探索查询仍选错字段。到第 18 题，它从日志中复用早期探索结果，直接查询 中…](assets/auto_web_344d57d6_fig15.webp)
![触发稿配图 · 图 19：模型能力与成本。实验包含 600 个任务，采用高推理强度，由 GPT-5.6 Sol 担任评分模型。蓝线为原始日志，灰线为裸 ICL。GPT-6.1 Sol 使用原…](assets/auto_web_344d57d6_fig16.webp)
![触发稿配图 · 图 20：模型升级带来的分数增量。纵轴是 GPT-6.1 Sol 相对 GPT-6 Luna 的分数增量。BEAM-500K 的增幅为 4.9 个百分点，低于相邻测试点，因此…](assets/auto_web_344d57d6_fig17.webp)
![触发稿配图 · 图 21：Wiki 整理消融实验。实验采用中等推理强度。空心柱是无状态基线，蓝柱是原始日志，灰柱是原始日志加 Wiki，误差线表示多次运行的最小值与最大值。Wiki 对弱模型…](assets/auto_web_344d57d6_fig18.webp)
![触发稿配图 · 图 22：事件日志上的缓存。Agent 从第 1042 和 1187 个事件推断用户位于里斯本，把位置和时区缓存为 ，同时保留来源序号。以后预订会议时直接读取缓存即可。如果新…](assets/auto_web_344d57d6_fig19.webp)
![触发稿配图 · 图 24：三层记忆结构。Agent 优先读取 L0，未命中时通过 L1 找到日志位置，最后回到 L2 核查完整事件。越往下容量越大、访问成本越高；越往上内容越接近当前任务，但…](assets/auto_web_344d57d6_fig20.webp)
<!-- primary-visual-gallery:end -->

## 一、记忆系统分类框架：编码、整理与检索的开环闭环

Hatchery 基于信息论与认知神经科学将 Agent Memory 拆解为编码（encoding）、整理（consolidating）与检索（retrieving）三阶段持续循环，并依据控制理论区分开环（open-loop，按固定规则执行、不观察输出误差）与闭环（closed-loop，根据中间结果改写动作）。

### 主流系统对比与设计取舍

| 系统 | 存储形态 | 编码方式 | 整理方式 | 检索方式 |
| --- | --- | --- | --- | --- |
| Compaction | 摘要检查点 | 开环（触及窗口上限摘要） | 无 | 开环（前插摘要） |
| Mastra | 带时间戳摘要 | 开环（observer） | 开环（reflector） | 开环（前插摘要） |
| Mem0 | 原子事实向量 | 开环（逐轮 LLM 抽取） | 无 | 开环（top_k 向量检索） |
| Supermemory | 事实 + 时间图 | 开环（批量异步抽取） | 开环（后台 dreaming） | 开环（画像 + 混合搜索） |
| Codex | 摘要 + 原始 JSONL | 开环（空闲 rollout 摘要） | 开环（启动重建 root 索引） | 混合（注入 memory_summary.md + 闭环读取） |
| Letta / Claude | Git 文件或链接 Wiki | 闭环（shell/文件工具） | 开环（sleep / dreaming） | 闭环（固定 /system 文件 + grep/read） |
| Raw logs（Tardigrade） | 不可变事件日志 | 无（逐字追加） | 无 | 闭环（Agentic FTS5 + SQL） |

提前编码在未来查询未知时必须猜测保留哪些事实（如 Mem0 丢弃原始措辞），一旦猜错便造成不可逆信息损失；Claude、Codex 与 Letta 通过混合方案在延迟敏感交互中保留原始记录作为核查通道。

## 二、实验设计与五项基准实证：原始日志的成本与准确率前沿

研究团队在开源仓库 clavia-labs/agent-memory-benchmarks 中构建无编码、无整理的基线方案，按单会话与跨会话场景提供两套只读 SQLite 与 FTS5 工具集：

### 原始日志与对照 Wiki 工具接口

- 单会话（Tardigrade log 库）：`describe`（查看事件类型、字段模式与样例）、`search`（SQLite FTS5 全文搜索返回排序片段）、`query`（对事件表执行只读 SQL 查询）。
- 跨会话（sessions 库）：`sessions_list`（按日期筛选列出会话 ID 与轮数）、`sessions_search`（跨会话 FTS5 搜索）、`sessions_read`（按 `fromSeq` 至 `toSeq` 逐字读取单会话片段）、`sessions_query`（查询全局 `sessions` 与 `turns` 索引表）。
- 反思对照组（Log + wiki）：参照 Anthropic 方法在每轮任务后引入做梦 Agent 读写笔记与 Wiki，提供 `wiki_list`、`wiki_read`、`wiki_search`、`wiki_links`、`wiki_note`、`wiki_notes`、`wiki_write`、`wiki_set_index` 共八个工具。

### 五项基准与成本准确率表现

实验覆盖五项回忆（recall）与迁移（transfer）基准：DolphinBench（600 任务、约 500K token、约 3,400 会话，含 2023 年随口偏好决定 2026 年 `place_order` 选店等跨年用例）、LongMemEval V1（S 约 115K / M 约 1.5M token，各 500 题）、LongMemEval V2（Small 451 题含截图）、BEAM（100K、500K、1M、10M token 长对话）及 Continual Learning Bench（40 个有状态 SQL `database_exploration` 回合，含中途表结构迁移）。

- DolphinBench（GPT-5.6 Luna 高推理强度、GPT-5.6 Sol 裁判、\$0 写入成本）：Raw logs（Tardigrade）取得 85.7% 通过率与 \$4.73 总成本，优于 Graphon V1（84.0%、\$11.84）、Supermemory（83.0%、\$71.18）、Mem0（70.7%、\$96.21）、Hindsight（69.5%、\$84.65）、Honcho（68.5%、\$142.85）与 Built-in（65.7%、\$61.48）；相比 Mem0 成本约为二十分之一。
- LongMemEval 与 BEAM：Raw logs 在 LongMemEval V1 取得 S 集 94.6%、M 集 92.2%，并在 BEAM 四个上下文档位（100K 至 10M token）全面领先；LongMemEval V2 得 79.8%，仅次于同样在原始对话记录上使用 `grep` 做智能体搜索的 AgentRunbook-C（81.2%）。

## 三、模型缩放与做梦消融：强模型无需预整理脚手架

### 能力缩放：原始日志相对裸 ICL 维持约 8-10 倍成本优势

在 DolphinBench 600 任务上，原始日志方案随模型升级从 GPT-6 Luna 的 87.2%（\$2.47）升至 GPT-6.1 Terra 的 90.5%（\$20.32）与 GPT-6.1 Sol 的 93.8%（\$36.38），全档位击败将 500K token 直接塞入上下文的裸 ICL（分别为 74.0%/\$23.66、82.8%/\$152.22、91.7%/\$309.15），总费用压缩至约十分之一。

长上下文跨度越长，强模型编写 SQL 查询的能力增量越明显（GPT-6 Luna 升至 GPT-6.1 Sol）：
- BEAM-100K：67.8% 升至 74.2%（+6.4 个百分点）；BEAM-500K：70.2% 升至 75.1%（+4.9 个百分点）；BEAM-1M：65.4% 升至 75.3%（+9.9 个百分点）；BEAM-10M：53.2% 升至 67.0%（+13.8 个百分点）。
- LongMemEval V1：V1-S 提升 8.8 个百分点，V1-M 提升 10.8 个百分点；DolphinBench 500K 提升 6.6 个百分点。

### 做梦消融：Wiki 仅充当弱模型脚手架

在 Continual Learning Bench `database_exploration`（40 回合含中途 schema 迁移，中等推理强度 5 次均值）中，仅靠原始日志即可使前沿模型平均奖励翻倍：Opus 5.5 从无状态基线 0.422 升至 0.768，GPT-6.1 Terra 从 0.282 升至 0.727（GPT-6.1 Sol 从 0.368 升至 0.676）。

叠加睡眠时间 Wiki 整理后，中弱模型增益显著：Sonnet 5.5 从 0.407 升至 0.634（+0.227，基线 0.350）、Haiku 5.5 从 0.293 升至 0.427（+0.134，基线 0.216）、GPT-6 Luna 从 0.442 升至 0.560（+0.118，基线 0.197）。但在强模型上收益消失或落入波动区间：GPT-6.1 Sol 增 0.039（0.676 至 0.715），GPT-6.1 Terra 为 -0.004（0.727 至 0.723），Opus 5.5 为 -0.011（0.768 至 0.757）。

典型失败案例中，表迁移后同时存在 `prc`、`prc_usd` 与 `prc_v2` 三列价格字段：Sonnet 5.5 即使拥有日志与 Wiki 仍因笔记漏记迁移后列名而四次查询答错；Opus 5.5 仅靠原始日志检索到第 67-68 号事件中的 `items_g2` 与 `prc_v2`，再用 `position >= 76 OR record LIKE '%prc_v2%'` 确认迁移尾部记录并一次写出正确 `AVG(ABS(...))` 美元换算 SQL。

## 四、查询时压缩与三层存储设想：用缓存和信息气味降检索成本

Letta 睡眠时间计算研究同样显示，仅当未来查询可预测时离线预计算最有效；查询不可预测时，Stateful GSM-Symbolic 与 Agentic SWE-Features 上提高测试时计算预算直接压过预计算存储。Hatchery 进一步以主动推断（Active inference）中的认知觅食与认知价值（epistemic value）重定义记忆系统：重点从猜测未来转向降低不可变日志的搜索跳数。

1. 物化缓存：对高频事实（如用户所在城市与时区 Europe/Lisbon，溯源至事件 1042 与 1187）建立零跳物化视图，并在新事件冲突时立即失效与重链；类比 Kimi K3 混合线性注意力提速、全注意力保精确回忆的分工。
2. 信息气味索引（Information scent）：用 FTS5 片段、表名与分层摘要索引（如 Codex 根摘要链向会话文件）充当局部线索，避免 Agent 在 8 跳无线索漫游后过早放弃。

基于计算机无限日志存储与生物感官瞬逝的约束差异，作者提出模仿 CPU 缓存—内存—磁盘的三层派生架构（原文未作实现与性能评测）：

- L0 热缓存：物化视图，零跳读取，按访问频率分配容量。
- L1 索引：指向事件日志的高气味指针，单跳定位。
- L2 事件日志：无损真源，容量随生命周期持续扩展。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| BEAM 提示调优 | BEAM-100K/500K/1M 使用 20 题调优 | 本工作台核查：评分细则非显式导致使用子集调优，虽称对齐惯例但仍存在过拟合边界 |
| 榜单一手对称性 | DolphinBench 全面优于竞品 | 本工作台核查：Graphon V1 与 Supermemory 为自报成绩；Raw logs 写入 \$0 但未报告单轮工具延迟 |
| L0/L1/L2 架构 | 提出三层派生视图记忆体系 | 本工作台核查：仅概念框架，原文明确说明未实现且无基准数据支撑 |
| 作者产品关联 | 论证 Tardigrade 原生日志胜过记忆库 | 本工作台核查：Hatchery 为 Tardigrade 商业开发方，评测设计与产品路线存在直接利益绑定 |

---

## 原文摘录与一手信源存证

> Hatchery 研究员 Arjun Kumar\[1\] 在 2026 年 12 月发表的《The bitter lesson for agent memory》\[2\]中，给出了一组值得关注的实验：保留完整事件日志，让 Agent 用 SQL 和全文搜索自行查找历史，在多项测试中可以匹配或超过专门设计的记忆系统，成本也更低。模型能力增强后，额外整理 Wiki 的收益还会逐渐缩小。
> — 原文摘录，文字段落 1；证据 `digest-material-344d57d644ba35253ed9daf9824f7d141710889420313ea45abfee5fd33134b5-excerpt-1@1`

> 这个实验很容易让人联想到克里斯托弗·诺兰执导的电影《记忆碎片》。主人公莱纳德·谢尔比患有顺行性遗忘症，无法形成新的长期记忆，只能依靠拍立得照片、纸条和纹身维持上下文。今天的大模型也面临类似处境：模型状态停留在训练结束时，跨会话经历需要外部系统保存。
> — 原文摘录，文字段落 2；证据 `digest-material-344d57d644ba35253ed9daf9824f7d141710889420313ea45abfee5fd33134b5-excerpt-2@1`

一手材料：

- The bitter lesson for agent memory · Hatchery (Clavia, Inc.) · [原站](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) · [主体档案：Hatchery (Clavia, Inc.)](../entities/companies/Hatchery%20%28Clavia%2C%20Inc.%29.md) / [主体档案：Arjun Kumar](../entities/people/Arjun%20Kumar.md) · [本地原件](../../../raw/501908c0206696b4bd89d33bde2045f8f0d5113432d6e63af716cc9832f68972)
  材料版本 `digest-material-501908c0206696b4bd89d33bde2045f8f0d5113432d6e63af716cc9832f68972@2`；获取方式 `http_full_text`。
  > Time is a river which sweeps me along, but I am the river. — 原文提取
  > In Christopher Nolan's Memento, Leonard Shelby is set upon a seemingly impossible task. To find the man who killed his wife, despite the anterograde amnesia caused by a blow to his head. — 原文提取
- clavia-labs/agent-memory-benchmarks · Clavia Labs (GitHub) · [原站](https://github.com/clavia-labs/agent-memory-benchmarks) · [主体档案：Hatchery (Clavia, Inc.)](../entities/companies/Hatchery%20%28Clavia%2C%20Inc.%29.md) · [本地原件](../../../raw/3970e31a92660e5cd3bfeef9e33f412c3eedb51905ababd768c2eadb33a46dc0)
  材料版本 `digest-material-3970e31a92660e5cd3bfeef9e33f412c3eedb51905ababd768c2eadb33a46dc0@4`；获取方式 `http_full_text`。
  > Reproducible Tardigrade agent setups, custom sessions and wiki libraries, and benchmark runners for The bitter lesson for agent memory. — 原文提取
  > Full evaluation trajectories, predictions, official grades, and cost logs are published on HuggingFace at clavia-labs/agent-memory-benchmarks. — 原文提取
- Log | Tardigrade · Tardigrade (Clavia Labs) · [原站](https://tardigrade.sh/docs/libraries/log) · [主体档案：Hatchery (Clavia, Inc.)](../entities/companies/Hatchery%20%28Clavia%2C%20Inc.%29.md) · [本地原件](../../../raw/ae831e06106093bd79302b1f4fdb33fd8f1c1d07cd2eb1ec142dfc0700ada881)
  材料版本 `digest-material-ae831e06106093bd79302b1f4fdb33fd8f1c1d07cd2eb1ec142dfc0700ada881@4`；获取方式 `http_full_text`。
  > The log library lets an agent run sql queries on its own event log. — 原文提取
  > Discover columns, event types, schemas, and observed fields. — 原文提取

归属与范围：已穿透并抓取一手原文 hatchery.build/blog/the-bitter-lesson-for-agent-memory、基准仓库 clavia-labs/agent-memory-benchmarks 及 Tardigrade log 文档；补齐 Hatchery、Arjun Kumar 与 Tardigrade 主体档案及本体边。

来源缺口：

- `unverified_claim`：实体关系入库跳过 (Hatchery --produces--\> Tardigrade)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-344d57d644ba3525) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
