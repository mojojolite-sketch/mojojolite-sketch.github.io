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

- 观点：==Agent 记忆应将信息压缩推迟至查询时，强模型用 SQL 与 FTS5 搜索原始日志即可超越专门记忆系统==，后台做梦整理在强模型上无额外增益。
- 定义：记忆是在写入期无损保存历史、在查询期通过闭环 Agentic Search 对 SQLite 原始事件日志做只读检索，以降低未来任务不确定性的系统。
- 背景与归属：Hatchery（Clavia, Inc.）Arjun Kumar 于 2026-12-02 发布；利益相关：作者团队同时为 Tardigrade（无损事件日志代理运行库）开发方。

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

## 旧范式痛点与工程基线对照

Hatchery 结合信息论与认知神经科学，将 Agent Memory 拆解为编码（encoding）、整理（consolidating）与检索（retrieving）三阶段持续循环，并引入控制理论划分两类执行机制：开环（open-loop）按固定规则触发，不根据输出误差调整动作；闭环（closed-loop）允许系统观察中间检索结果并动态改写后续查询。既有主流方案大多在写入或空闲阶段投入重型摘要与事实抽取，各系统的架构差异如下表所示。

| 系统 | 存储形态 | 编码方式 | 整理方式 | 检索方式 |
| --- | --- | --- | --- | --- |
| Compaction | 摘要检查点 | 开环（触及窗口上限摘要） | 无 | 开环（前插摘要） |
| Mastra | 带时间戳摘要 | 开环（observer） | 开环（reflector） | 开环（前插摘要） |
| Mem0 | 原子事实向量 | 开环（逐轮 LLM 抽取） | 无 | 开环（top_k 向量检索） |
| Supermemory | 事实 + 时间图 | 开环（批量异步抽取） | 开环（后台 dreaming） | 开环（画像 + 混合搜索） |
| Codex | 摘要 + 原始 JSONL | 开环（空闲 rollout 摘要） | 开环（启动重建 root 索引） | 混合（注入 memory_summary.md + 闭环读取） |
| Letta / Claude | Git 文件或链接 Wiki | 闭环（shell/文件工具） | 开环（sleep / dreaming） | 闭环（固定 /system 文件 + grep/read） |
| Raw logs（Tardigrade） | 不可变事件日志 | 无（逐字追加） | 无 | 闭环（Agentic FTS5 + SQL） |

旧范式的首要痛点在于「提前编码」面临不可逆的信息损失。在写入当下，系统无法预知未来任务的查询维度，只能猜测哪些字段值得保留。以 Mem0 为代表的逐轮 LLM 原子事实抽取会丢弃原始措辞与上下文细节，Compaction 与 Mastra 的开环摘要同样会在触及上下文上限或定时反思时抹平细粒度线索，一旦未来查询落在被压缩掉的细节上，系统便失去纠偏通道。Claude、Codex 与 Letta 采取混合折中方案，在延迟敏感交互中先注入摘要或固定系统文件，同时保留原始 JSONL 或链接 Wiki 作为核查底座。Raw logs（Tardigrade）则彻底取消写入期编码与离线整理，只做不可变事件逐字追加，将全部推理与筛选算力集中到查询期的闭环 SQL 与 FTS5（SQLite 内置全文检索引擎）检索。

## 实验设计与五项基准实证

![The bitter lesson for agent mem…：DolphinBench 通过率对比](assets/auto_344d57d6_bar.svg)

研究团队在开源仓库 `clavia-labs/agent-memory-benchmarks` 中构建了无编码、无整理的极简基线，按单会话与跨会话场景分别提供只读 SQLite 与 FTS5 工具集：单会话场景（Tardigrade log 库）仅暴露 `describe`、`search`、`query` 三项工具；跨会话场景（sessions 库）提供 `sessions_list`、`sessions_search`、`sessions_read`、`sessions_query` 四项工具；用于消融对比的反思对照组（Log + wiki）则额外挂载 8 个 wiki 读写与整理工具。

评测覆盖五项回忆与迁移基准，横跨文本对话、多模态截图与有状态数据库探索：DolphinBench（偏好回忆与迁移基准）包含 600 项任务、约 500K token 与约 3,400 段会话；LongMemEval V1（长对话记忆基准）包含 S 集（约 115K token）与 M 集（约 1.5M token），各 500 题；LongMemEval V2 的 Small 集包含 451 题并引入截图载荷；BEAM（多尺度长上下文记忆基准）覆盖 100K、500K、1M 与 10M token 四个上下文尺度；Continual Learning Bench 包含 40 个有状态 SQL `database_exploration` 回合，并在中途注入表结构（schema）迁移以检验记忆抗陈旧能力。

在 DolphinBench 统一评测配置下（GPT-5.6 Luna 高推理强度执行、GPT-5.6 Sol 担任裁判、Raw logs 写入成本为 \$0），各系统在通过率与总费用上的对照如下：

| 系统 | DolphinBench 通过率 | 总成本（美元） | 相对 Raw logs 成本倍数 |
| --- | ---: | ---: | ---: |
| Raw logs（Tardigrade） | 85.7% | \$4.73 | 1.0x |
| Graphon V1 | 84.0% | \$11.84 | 2.5x |
| Supermemory | 83.0% | \$71.18 | 15.0x |
| Mem0 | 70.7% | \$96.21 | 20.3x |
| Hindsight | 69.5% | \$84.65 | 17.9x |
| Honcho | 68.5% | \$142.85 | 30.2x |
| Built-in | 65.7% | \$61.48 | 13.0x |

在成本与准确率双重前沿上，Raw logs 以 85.7% 居首且总开销仅为 \$4.73，约为 Mem0（\$96.21）的二十分之一、Honcho（\$142.85）的三十分之一。在其他四项基准中，该路线同样保持领先：LongMemEval V1 取得 S 集 94.6%、M 集 92.2% 的成绩；BEAM 四个上下文档位全面居首；LongMemEval V2 取得 79.8%，仅次于同样在原始对话记录上使用 `grep` 执行智能体搜索的 AgentRunbook-C（81.2%），两者的相近表现进一步说明「无损原文 + 闭环搜索」的共性优势。

- 写入期提前摘要与原子事实抽取造成不可逆信息损失 → 取消写入编码并在查询期由强模型闭环执行 SQL 与 FTS5 检索 → ==DolphinBench 达 85.7% 仅耗 \$4.73，成本为 Mem0 的 1/20、Honcho 的 1/30==。

## 模型缩放、做梦消融与查询时压缩

原始日志路线的另一显著特征是直接吃满底座模型的缩放红利。在 DolphinBench 600 项任务上，随着推理模型由 GPT-6 Luna 升级至 GPT-6.1 Terra 与 GPT-6.1 Sol，Raw logs 通过率从 87.2%（\$2.47）稳步抬升至 90.5%（\$20.32）与 93.8%（\$36.38）。全档位均大幅击败 500K 裸 ICL（In-Context Learning，上下文学习，即把全量历史直接塞进提示词窗口的基线）对照（同期为 74.0%/\$23.66、82.8%/\$152.22、91.7%/\$309.15），且总费用压缩至约十分之一。跨基准缩放趋势一致：从 GPT-6 Luna 升至 GPT-6.1 Sol，BEAM-100K、500K、1M 与 10M 分别提升 +6.4、+4.9、+9.9 与 +13.8 pp，LongMemEval V1-S 与 V1-M 分别提升 +8.8 与 +10.8 pp，上下文越长，强模型按需检索原始日志的边际增益越大。

在 Continual Learning Bench（40 回合含中途 schema 迁移，取 5 次运行均值）的消融实验中，团队检验了「后台做梦整理（睡眠时间 Wiki）」对不同能力档位模型的影响。仅凭原始日志，前沿模型平均奖励即实现跨越式提升：Opus 5.5 从 0.422 升至 0.768，GPT-6.1 Terra 从 0.282 升至 0.727，GPT-6.1 Sol 从 0.368 升至 0.676。叠加睡眠时间 Wiki 整理后，收益出现显著分化：中弱模型获得明显补偿，Sonnet 5.5 上升 +0.227 至 0.634，Haiku 5.5 上升 +0.134 至 0.427，GPT-6 Luna 上升 +0.118 至 0.560；而在前沿强模型上，预整理脚手架的增益归零甚至略微拖累，GPT-6.1 Sol 仅 +0.039，GPT-6.1 Terra 为 -0.004，Opus 5.5 为 -0.011。

- 睡眠时间 Wiki 预整理在表结构迁移后易陈旧失真 → 跨档位模型消融对比原始日志与做梦脚手架 → ==中弱模型获补偿（Sonnet 5.5 升 +0.227），强模型增益归零（Opus 5.5 为 -0.011）==。

具体失败病例清晰揭示了预整理陈旧化的机制：当数据库在中途发生表结构迁移、同时出现 `prc`、`prc_usd`、`prc_v2` 三列时，Sonnet 5.5 即使配备了 Wiki 整理工具，仍因整理阶段漏记新列名而连续答错四次；Opus 5.5 仅靠原始日志直接定位到事件 67–68 中的 `items_g2` 与 `prc_v2`，一次写出正确 SQL。这一结果与 Letta 睡眠时间计算研究的结论一致，即离线预计算仅在未来查询高度可预测时最有效。

面向未来的工程演进，Hatchery 借鉴主动推断中的认知觅食与认知价值概念，提出模仿 CPU 缓存、内存与磁盘的三层派生存储设想（目前尚未实现与评测）：
- L0 热缓存：零跳物化视图，记录高频稳定事实并绑定溯源指针（例如 `Europe/Lisbon` 溯源至事件 1042/1187），一旦检测到新事件冲突即触发失效。
- L1 信息气味索引：汇总 FTS5 片段、表名与分层摘要指针，为闭环搜索提供导航线索，防止模型在 8 跳漫游后过早放弃。
- L2 不可变事件日志：全量保留的无损真源，兜底所有细粒度核查与回溯需求。

## 工程边界与可复现条件

该架构在落地与复现时受四项工程边界约束。第一是底座模型门槛：消融实验表明，当业务因成本或部署限制必须使用中弱模型（如 Haiku 5.5、Sonnet 5.5 或 GPT-6 Luna 档位）时，完全取消 Wiki 预整理会带来明显的奖励折损，脚手架的去留取决于所选模型是否跨越自主检索规划的临界点。第二是查询期延迟与写入成本的置换：Raw logs 将写入成本降至 \$0，代价是把筛选计算后置到查询期的多轮闭环 SQL 与 FTS5 调用，在高并发低延迟交互中，多跳检索的端到端耗时与长尾漫游失败风险仍缺乏实测披露。

第三是模态与工具接口边界：在纯文本对话与结构化 SQL 场景下，SQLite 与 FTS5 工具集足以支撑高效定位；但在包含截图等多模态载荷的 LongMemEval V2 中，原始文本日志方案（79.8%）仍略低于直接检索的专用方案，扩展至富媒体记忆时仍需配套视觉解析管线。第四是派生架构成熟度：L0/L1/L2 三层构想尚未进入代码实现与基准评测阶段，其缓存失效判定开销与索引维护复杂度仍有待生产环境检验。

## 交叉核查与口径边界

本工作台核查：BEAM-100K/500K/1M 评测存在基于 20 题调优的过拟合边界；DolphinBench 中 Graphon V1（84.0%/\$11.84）与 Supermemory（83.0%/\$71.18）为自报成绩，与团队统一复测口径存在差异；Raw logs 写入成本为 \$0，但原文未披露单轮工具延迟与长尾耗时分布；L0/L1/L2 三层存储仅为未实现概念框架；Hatchery 同时为 Tardigrade 开发方，具备直接利益绑定。

本工作台推断：随着前沿推理模型工具调用能力继续增强，将记忆写入层降维为无损日志在离线分析与长程研发代理场景已具备明确性价比优势；但在面向消费者的实时对话产品中，如何在不引入陈旧摘要的前提下压低多跳检索延迟，将是决定该范式能否全面替代专门记忆系统的关键分水岭。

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

- `pending_verification`：实体关系入库跳过 (Hatchery --produces--\> Tardigrade)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-344d57d644ba3525) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
