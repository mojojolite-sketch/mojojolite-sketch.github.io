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
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "Gemini 4 Neon 上下文分层规范（GEMINI.md + Skills）", "entity": "Philipp Schmid", "mechanism": "将用户级 GEMINI.md 压缩至一屏以内（仅留审批安全与回复格式约束），清理项目级 AGENTS.md 冗余目录描述与冲突禁令，将高频变动 CLI/SDK 与领域流程迁入按需延迟加载的轻量 Skills 树状文档。", "metric_or_tradeoff": "减少第 1 轮无效上下文与规则打架消耗的思考 Token；代价是依赖模型主动检索匹配索引，若一行的 Skill 摘要不精准仍可能出现漏触发。", "source_url": "https://www.philschmid.de/gemini-4-neon-context-engineering"}, {"layer_id": "context_retrieval", "pattern_id": "trajectory_compression", "system": "Gemini 4 Neon 阶段交接与会话分叉（Handoff & Fork）", "entity": "Philipp Schmid", "mechanism": "在任务阶段切换时让 Agent 生成包含目标、已拍板决策与精确文件路径的短交接文件并开启新会话，遇并行支线直接 fork 会话，将自动 Compaction 兜底阈值延后至约 500k Token。", "metric_or_tradeoff": "避免中途摘要压缩击穿 Prompt Cache（缓存输入单价低至标准输入 5%）并丢失代码行级细节；需显式设计阶段切换边界。", "source_url": "https://www.philschmid.de/gemini-4-neon-context-engineering"}]
---

<a id="digest-77581dffb44383ae"></a>
# 谷歌Tibo亲授Gemini 4 Neon内部打开方式！第一步：删光旧规则

2026-11-28 · Philipp Schmid (philschmid.de / @\_philschmid) · 有来源缺口

[本地原件归档](../../../raw/77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788) · 固定材料版本 `digest-material-77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788@1` · [一手原站](https://www.philschmid.de/gemini-4-neon-context-engineering) · [触发线索（量子位）](https://mp.weixin.qq.com/s/dslia9P7HNj8rxgELvvPjw)

## 深度拆解与复核

场景与利益披露：本篇基于量子位（QbitAI）2026-11-28 编译稿溯源至 Philipp Schmid 个人技术博客 [How my context engineering changed for Gemini 4 Neon](https://www.philschmid.de/gemini-4-neon-context-engineering)（2026-11-25 发布）及同步发布的 [X 原帖与长文](https://x.com/_philschmid/status/2125579472594223340)。作者 Philipp Schmid 现任 Google DeepMind Staff Engineer / MTS（此前任 Hugging Face 技术负责人），主责 Agents 与 Gemini API 开发者体验，尽管其在个人主页声明仅代表个人观点，客观上仍具备推广 Gemini 4 Neon 与 Google Antigravity 生态的立场激励，且全文未披露内部对比评测样本集。

### 一、核心机制与上下文五层重构

==当推理型前沿模型接管长程编码工作流时，沿用老模型时代累加出来的防御性规则库与 Few-shot 示例，反而会在指令冲突与格式机械照搬中吞噬思考 Token 并拉低准确率==。Philipp Schmid 围绕 Gemini 4 Neon（1M Token 上下文窗口）的日常编码与评测实践，按上下文层次拆出五项减法与契约化改造：

1. 清理冲突规则与一屏化用户配置：删除全局禁写注释等刚性代码风格禁令，改为要求模型参照当前仓库风格与注释密度自主判断；用户级 GEMINI.md 压缩至一屏之内，仅保留跨会话通用底线，原文示例包含：Draft locally 后先展示 diff 与命令再执行推送或改共享文档，Verify 所有主张、数字与 URLs 时必须核对一手来源，对长时评测 Set 进度监控定时器，Front-load 结论并采用 Simplified Technical English 短句主动语态，Avoid 正文内联反引号、粗体、破折号与括号堆砌。
2. Tool 规则单点契约化：Previous 旧配置往往在 System 指令与工具描述里双写规则并塞入 Example 少样本示例，结果模型在边界任务上照搬示例多余字段导致调用失败；针对 Gemini 4 Neon，作者删除系统提示里的重复工具说明与少样本示例，将参数类型、枚举取值（如 update_plan 的 pending、in_progress、done、skipped 四态）、必填字段与 additionalProperties: false 约束一次写进 JSON Schema 接口，同时缩减重叠搜索工具并把长命令输出重定向到文件按需读取。
3. 项目级文件瘦身与 Skills 按需加载：删除大量重复仓库目录结构的项目级 AGENTS.md 与 GEMINI.md，仅留从代码无法推断的真实陷阱（如非标准测试命令或全局共享类型存放文件）；具体工作流拆为轻量 Skills（长内容拆成互链文件树），在索引留一行描述供 Gemini 4 Neon 按需延迟加载。
4. 多模态参考与渲染自检：UI 布局、图表与动效任务直接投喂参考截图或十余秒录屏替代大段 CSS 文字描述，并在交付前要求 Agent 真实渲染页面或视频帧后打开 PNG 检查文字截断、换行与对齐。
5. 阶段交接与会话分叉替代中途 Compaction：中途压缩不仅丢失行级代码细节迫使后续轮次重读文件，还会直接打断 Prompt Cache 命中；作者改用阶段末落盘短交接文件（记录目标、已定决策与精确文件路径）再开新会话，遇并行支线直接从当前节点分叉（fork），若自研 Agent 保留自动 Compaction 作兜底则建议延后至约 500k Token 触发。

### 二、一手原文对照、官方发布核查与工程边界

本工作台核查对照量子位编译稿、philschmid.de 一手长文及 Google 官方 [Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) 公告，核验结果如下：

- ✅ 一手来源与作者履历真实：QbitAI 文末参考链接确系 Philipp Schmid 2026-11-25 13:16 UTC 所发 X 长文（X 端截至检索录得 193,476 浏览、2,582 书签、1,846 赞），而 philschmid.de 同日发布完整图文版，完整保留了量子位文中引用的 GEMINI.md 节选（Draft / Verify / Set / Front-load / Avoid）与 update_plan JSON Schema；作者 2025 年由 Hugging Face Tech Lead 转入 Google DeepMind 担任 Staff Engineer / MTS 与外部资料一致。
- ✅ 1M 上下文与 Prompt Cache 经济性契合官方口径：Google 2026-11-18 官方公告确认 Gemini 4 Neon 具备 1M Token 单一多模态上下文窗口、四档 thinking levels（含默认 high 与 xhigh），在 Artificial Analysis Coding Agent Index 以 58.6 分列第 1、Terminal-Bench 4.1 达 65.2%、SWE-sweep 在 mini-SWE 框架为 12.8% 而在 Google Antigravity 升至 39.0%；API 输入定价 \$3/1M tokens、输出 \$15/1M tokens，而缓存输入仅 \$0.15/1M tokens（95% 折扣），印证作者强调尽量晚触发 Compaction、避免击穿 Prompt Cache 的成本合理性。
- ⚠️ 量子位标题修辞与实证缺口需剥离：标题所称「谷歌Tibo」系量子位借用 Anthropic / OpenAI 开发者关系代表人物做的媒体类比，并非 Google 官方头衔；原文更贴近「删减旧规则、单点接口化、按需加载 Skills」，而非不加区分「删光所有规则」。此外，作者未公开删减规则前后的思考 Token 降幅、任务准确率对比表与 500k Token 阈值消融曲线，属于工程经验口径。
- ❌ 不宜把「删除示例」教条化外推至所有任务：本工作台推断，去掉 Few-shot 示例的前提是目标域具备强类型 JSON Schema（如固定 enum 与严格布尔开关）且模型底座足够强；对于非结构化风格迁移、私有 DSL 语法或小参数量路由模型，完全移除示例仍可能导致格式漂移。

### 三、与现有 Agent 上下文工程实践的横向对比

从工具链治理维度看，Philipp Schmid 的方案与近期多 Agent 工程收敛方向高度一致：在接口侧，将约束收束进强类型 Schema 与 CLI 错误提示，等价于把自然语言软提示替换为确定性代码边界，减少系统提示词膨胀；在状态侧，相比依赖单线程无限拉长再靠摘要压缩续命，Handoff 文件加轻量会话分叉把「上下文状态管理」显式化，既保住 Prompt Cache 的 95% 成本折让，也避免摘要信息损毁引发的二次读库开销。不过该模式把部分责任转移给了 Skills 索引质量与阶段切分纪律，若项目级规范缺乏自动化校验门禁，长期仍可能退化回人为维护的陈旧文档。

### 观点与可反驳条件

- ==观点==：面向具备强推理与工具遵循能力的新一代编码模型（如 Gemini 4 Neon），上下文工程的核心杠杆已从「堆叠禁止性规则与 Few-shot 示例」转向「极简通用底线 + 强类型工具 Schema + 阶段性 Handoff 保全 Prompt Cache」。
- ==推翻条件==：① 若第三方受控基准（如 Terminal-Bench 4.1 或 SWE-sweep）的公开消融实验显示，在 Gemini 4 Neon 上剔除系统指令中的 Few-shot 示例与风格约束后，复杂边界任务的工具调用一次成功率或通过率反而显著低于保留示例的对照组。
- ==推翻条件==：② 若 Google 后续在 Gemini API 或 Antigravity 服务端推出无损前缀缓存感知的自动 Compaction 机制，使 200k–500k Token 区间压缩后的缓存重命中成本与长程准确率衰减趋近于零，从而使人工维护 Handoff 文件与会话分叉失去净收益。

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
