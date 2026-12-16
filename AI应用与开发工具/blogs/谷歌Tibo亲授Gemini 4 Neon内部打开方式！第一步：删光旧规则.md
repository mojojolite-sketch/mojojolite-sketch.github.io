---
title: "Gemini 4 Neon 上下文工程实践：单屏规则、单一 Schema、按需技能树与 500k 交接分叉"
type: blog_digest
sector: "AI应用与开发工具"
source: "Philipp Schmid (philschmid.de / @_philschmid)"
published_at: "2026-11-28"
raw_sha256: "77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788"
material_version: "digest-material-77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788@1"
origin_url: "https://www.philschmid.de/gemini-4-neon-context-engineering"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/dslia9P7HNj8rxgELvvPjw"
trigger_title: "谷歌Tibo亲授Gemini 4 Neon内部打开方式！第一步：删光旧规则"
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
# Gemini 4 Neon 上下文工程实践：单屏规则、单一 Schema、按需技能树与 500k 交接分叉

2026-11-28 · Philipp Schmid (philschmid.de / @\_philschmid) · 有来源缺口

[本地原件归档](../../../raw/77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788) · 固定材料版本 `digest-material-77581dffb44383ae4a6547f20fe15a54a38226be5f38c0fedca800939afe0788@1` · [一手原站](https://www.philschmid.de/gemini-4-neon-context-engineering) · [触发线索（量子位）](https://mp.weixin.qq.com/s/dslia9P7HNj8rxgELvvPjw)

## 观点

- 观点：面向 1M 上下文与缓存输入折价 95% 的 Gemini 4 Neon，上下文工程重心应从堆砌旧代防呆禁令转向单屏通用底线、单一 Schema 约束、按需技能树与显式交接分叉，以省去冲突思考 Token 并保护缓存。
- 定义：Google Research 工程师 Philipp Schmid 总结的 Gemini 4 Neon 智能体上下文重构五步法，配以 Google DeepMind 官方发布基准与定价实证。
- 背景与归属：方法论刊于 `philschmid.de` 与 X（2026-11-25），模型公告由 Koray Kavukcuoglu 署名（2026-11-18，11-23 更新）；作者就职于 Google Research，存在平台绑定立场。

<!-- primary-visual-gallery:begin -->
![原站图表 · Legacy vs lean Gemini 4 Neon stack](assets/auto_web_77581dff_fig1.webp)
![原站图表 · On-demand skill and tool loading](assets/auto_web_77581dff_fig2.webp)
![原站图表 · Context retention and phase handoffs](assets/auto_web_77581dff_fig3.webp)
<!-- primary-visual-gallery:end -->

## 五项上下文重构习惯

- 收敛用户级 `GEMINI.md` 至单屏：持久化禁令随时间相互打架（如全局禁写注释与要求补文档冲突），诱发 Gemini 4 Neon 消耗额外思考 Token 并误守旧规。作者删光刚性代码风格禁令与冗长只读清单，改用简短判断提示对齐周边代码，用户级规则仅留五条跨会话底线（推送/PR 前先展示 diff、数字与 URL 须核对一手输出、长任务设监控、简化技术英语前置结论、正文去格式杂讯）。
- 单一真源接口取代重复规则与 Few-Shot：旧代 few-shot 示例在边缘输入上易诱发模型机械照抄错误字段。重构后删除系统指令中的工具重复说明与全部示例，仅在工具 JSON Schema（类型、enum、required、`additionalProperties: false`，如 `update_plan` 限制单步 `in_progress`）或清晰 CLI 标志与报错中声明一次，并将大段 stdout 落盘。
- 精简项目说明与按需加载技能树：删除复述目录结构或沦为过期日志的仓库级 `AGENTS.md`/`GEMINI.md`，仅保留模型无法从代码推断的真实陷阱；将长文、UI、API 与 CLI 规范迁入按需读取的技能索引树，Gemini 4 Neon 几乎零误触发地加载匹配分支，减少猜测废弃参数与首轮闲置上下文。
- 视觉参考输入与渲染自检：前端版式、图表与动效以参考截图或短录屏替代大段 CSS 文字描述，并要求智能体在完工前实际渲染并查看 PNG 或视频帧，直接捕获截断与错位。
- 交接文件与分叉替代过早压缩：中间态 compaction 会击穿 95% 折价的提示词缓存并丢失行级代码细节。作者在阶段切换时产出含目标、已验证决策与精确路径的交接文件新开会话，并行支线直接分叉；若保留自动压缩兜底，经验阈值设在约 500k Token 并钉住活跃路径与决策。

## Gemini 4 Neon 底座定位、成本与基准实证

Gemini 4 Neon 定位为家族中平衡深度与效率的中坚模型（Carbon 主攻重度长周期，Hydrogen 负责日常快速执行），原生支持 1M 上下文与 4 档思考等级（默认 `high` 兼顾速度与精度、最高 `xhigh` 用于复杂推理），定价为输入 \$3 / 百万 Token、缓存输入 \$0.15 / 百万 Token（直降 95%）、输出 \$15 / 百万 Token。值得留意的是，同一模型在不同智能体脚手架下表现差距悬殊——SWE-sweep 在通用 `mini-SWE` 下仅得 12.8%，换入 Google Antigravity 原生脚手架后跃升至 39.0%，侧面印证上下文与工具边界设计对最终能力的决定性影响。

| 评估维度 | 代表基准与实测得分 | 相对位置与脚手架边界 |
| --- | --- | --- |
| 通用与企业分析 | Vals Index 70.9%（#2）、Intelligence Index xhigh 61（#3）、Chartography 73.5%、Zapier AutomationBench 56.3%（#1）、Vending-Bench 2 \$16,843（#1） | Agent Arena Index 1336（#2）；high 档单任务成本较主流竞品低约 50%–80% |
| 科研与代码工程 | Coding Agent Index 58.6（#1）、Terminal-Bench 4.1 65.2%、Science 70.5%、RiemannBench 84.0%、HLE-Diamond 71.3%、FrontierCode 2.0 46.2% | SWE-sweep 在 mini-SWE 下 12.8%，换 Google Antigravity 脚手架跃至 39.0% |
| 安全防御与对齐 | AutoBaxBench 76%、WebExploitBench v1.2 51.26%、SEC-bench Pro 90.5%、CWE-bench v2 70.7%、诚实度 99.2% | Gray Swan IPI 最高思考档+实时防护攻击率 0.0%；编码作弊率 2.45% |

## 交叉核查与口径边界

本工作台核查确认定价与全部基准数据均出自 Google 官方公告，X 原文经 fxtwitter 与个人站全文互证；边界在于 Philipp Schmid 的思考 Token 降幅、准确率提升与 500k 压缩阈值均为个人数周开发经验，未附消融数据集或账单明细，官方亦未公开 API 与 Antigravity 内部压缩策略及缓存衰减曲线。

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
