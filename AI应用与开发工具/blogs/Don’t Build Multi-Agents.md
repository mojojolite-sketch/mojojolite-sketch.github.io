---
title: "Don’t Build Multi-Agents"
type: blog_digest
sector: "AI应用与开发工具"
source: "Cognition"
published_at: "2025-06-12"
raw_sha256: "a9d5002900ea060af7ba29d9a9c4c64b0f7a70265ae49dff54c0fef4ba3bbb13"
material_version: "digest-material-a9d5002900ea060af7ba29d9a9c4c64b0f7a70265ae49dff54c0fef4ba3bbb13@1"
origin_url: "https://cognition.com/blog/dont-build-multi-agents"
trigger_source: "Cognition"
trigger_url: "https://cognition.com/blog/dont-build-multi-agents"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.8754
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "trajectory_compression", "system": "Cognition Devin", "entity": "Cognition", "mechanism": "单线程线性轨迹配合微调小模型压缩历史动作与状态，避免子任务丢弃隐式决策", "metric_or_tradeoff": "减少长程复合错误，压缩小模型参数规模未披露", "source_url": "https://cognition.com/blog/dont-build-multi-agents"}, {"layer_id": "context_retrieval", "pattern_id": "parallel_readonly_subagent", "system": "Anthropic Claude Code", "entity": "Anthropic", "mechanism": "子代理仅执行只读信息检索以隔离探索噪音，不参与并行代码写入", "metric_or_tradeoff": "延长主代理有效上下文寿命，但无法并行加速写入交付", "source_url": "https://www.anthropic.com/research/building-effective-agents"}, {"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "Cognition Devin", "entity": "Cognition", "mechanism": "反对 OpenAI Swarm/AutoGen 式对等并行写手，将写操作集中至单线程主干以防隐式假设碰撞", "metric_or_tradeoff": "规避不可合并的代码冲突，受单线程吞吐约束", "source_url": "https://cognition.com/blog/dont-build-multi-agents"}]
---

<a id="digest-a9d5002900ea060a"></a>
# Don’t Build Multi-Agents

2025-06-12 · Cognition · 有来源缺口

[本地原件归档](../../../raw/a9d5002900ea060af7ba29d9a9c4c64b0f7a70265ae49dff54c0fef4ba3bbb13) · 固定材料版本 `digest-material-a9d5002900ea060af7ba29d9a9c4c64b0f7a70265ae49dff54c0fef4ba3bbb13@1` · [一手原站](https://cognition.com/blog/dont-build-multi-agents)


<!-- primary-visual-gallery:begin -->
![原站图表 · Don’t Build Multi-Agents](assets/auto_web_a9d50029_fig1.webp)
<!-- primary-visual-gallery:end -->

## 观点
- 观点：长时运行生产级智能体的可靠性取决于上下文工程，并行多智能体因决策分散与轨迹割裂极易引发级联错误，单线程线性架构配合专用压缩模型更为稳妥。
- 定义：Cognition 联合创始人 Walden Yan 提出的智能体上下文工程两项设计原则，界定动作隐含决策与完整轨迹共享的架构边界。
- 背景与归属：Cognition 联合创始人 Walden Yan 发表，场景与利益：服务于 Devin 编码智能体架构实践，对 OpenAI Swarm 与 Microsoft AutoGen 等多智能体框架提出架构批判。

## 上下文工程的两项架构原则
- 类比演进：Web 开发自 1993 年 HTML 诞生到 2013 年 Facebook 推出 React 后才确立响应式与模块化范式；2025 年的大语言模型（LLM）与 AI 智能体开发仍处于早期拼装阶段，提示词工程正升级为动态系统的上下文工程（Context Engineering）。
- 原则一（共享完整轨迹）：必须共享完整智能体轨迹（traces），仅传递单条指令消息远远不够。以构建 Flappy Bird 克隆游戏为例，主控若将任务拆分为背景与小鸟两个子任务，子智能体可能分别误解为 Super Mario Bros 风格背景与非游戏素材小鸟，导致最终汇总失败；多轮对话与工具调用产生海量隐性语境，单纯复制原始提示词仍无法消除歧义。
- 原则二（动作携带隐含决策）：智能体的每一步动作都包含未预先规定的隐含假设，并行子智能体彼此不可见其执行过程，会基于冲突假设输出视觉风格割裂的模块。由于 2025 年模型尚不具备人类工程师解决代码合并冲突般的高效长上下文主动协商能力，强行并行协作只会导致决策分散与系统脆弱。

## 单线程主线与行业架构实证
- 单线程线性与压缩模型：最可靠的实现方式是采用单线程线性智能体以保持上下文连续。面对超长任务导致的上下文窗口溢出，Cognition 在内部实践中引入专用 LLM（甚至微调小型模型）将历史动作与对话压缩为关键细节、事件与决策，以延长有效执行跨度。
- 工程实践对照：截至 2025 年 6 月，Claude Code 虽然会派生子任务（Subagents），但坚持串行执行且仅让子智能体回答明确问题、不直接修改代码，从而避免并行冲突并防止调查过程占用主智能体上下文；在 2024 年流行的「编辑应用模型」（Edit Apply Models，包括 Devin 早期方案）中，大模型输出 Markdown 修改说明、小模型重写整份文件的双模型链路常因微小歧义出错，如今已回归单模型在单次动作中完成决策与代码编辑。
- 辅助信源对照（Anthropic《Building effective AI agents》）：Anthropic 的 Erik S. 与 Barry Zhang 同样主张保持架构简洁、避免重型框架抽象遮蔽底层提示词，并将系统划分为预定义代码路径的「工作流」（Workflows）与模型自主决策的「智能体」（Agents）；其工作流中的并行化（分段 Sectioning 与投票 Voting）及编排者-工作者（Orchestrator-workers）模式适用于评估或护栏等独立子任务，而 SWE-bench 编码与计算机使用（computer use）等开放式强耦合任务仍采用单智能体工具循环，并通过防呆（Poka-yoke）设计及强制绝对路径优化智能体-计算机接口（ACI）。

## 交叉核查与口径边界
本工作台核查：主信源与 Anthropic 辅助信源对并行机制的适用范围存在口径分工，需按任务耦合度区分：

| 核查项 | Cognition 主信源口径 | Anthropic 辅助信源边界 |
|---|---|---|
| 并行多智能体 | 明确反对在强耦合生成任务中并行分派，动作隐含假设冲突会导致系统脆弱 | 仅在护栏筛查、多维评估等无状态独立子任务中使用并行分段或投票工作流 |
| 编码任务架构 | 主张单线程线性执行配合上下文压缩，并指出双模型编辑应用链路已逐步淘汰 | SWE-bench 编码采用单模型工具循环，把工程重心放在工具文档与绝对路径防呆 |
| 框架抽象态度 | 认为 OpenAI Swarm 与 Microsoft AutoGen 推广了错误的多智能体抽象 | 建议直接基于 LLM API 构建基础模式，警惕框架抽象掩盖底层提示词与响应 |

---

## 原文摘录与一手信源存证

> When agents have to actually be reliable while running for long periods of time and maintain coherent conversations, there are certain things you must do to contain the potential for compounding errors.
> — 原文摘录，文字段落 1；证据 `digest-material-a9d5002900ea060af7ba29d9a9c4c64b0f7a70265ae49dff54c0fef4ba3bbb13-excerpt-1@4`

> The actions subagent 1 took and the actions subagent 2 took were based on conflicting assumptions not prescribed upfront.
> — 原文摘录，文字段落 2；证据 `digest-material-a9d5002900ea060af7ba29d9a9c4c64b0f7a70265ae49dff54c0fef4ba3bbb13-excerpt-2@4`

一手材料：

- Don’t Build Multi-Agents · Cognition · [原站](https://cognition.com/blog/dont-build-multi-agents) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/a9d5002900ea060af7ba29d9a9c4c64b0f7a70265ae49dff54c0fef4ba3bbb13)
  材料版本 `digest-material-a9d5002900ea060af7ba29d9a9c4c64b0f7a70265ae49dff54c0fef4ba3bbb13@2`；获取方式 `http_full_text`。
  > When agents have to actually be reliable while running for long periods of time and maintain coherent conversations, there are certain things you must do to contain the potential for compounding errors. — 原文提取
  > The actions subagent 1 took and the actions subagent 2 took were based on conflicting assumptions not prescribed upfront. — 原文提取
- Building effective AI agents · Anthropic · [原站](https://www.anthropic.com/research/building-effective-agents) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/b7b4af7cdc35812aab72583aea4ae77f1c638e0387a9f428c8e66633213dd387)
  材料版本 `digest-material-b7b4af7cdc35812aab72583aea4ae77f1c638e0387a9f428c8e66633213dd387@1`；获取方式 `http_full_text`。
  > Note: Much of the tooling landscape described in this post has changed since December 2024. For our current approach, see how we built Claude Managed Agents and the Managed Agents documentation. — 原文提取
  > In this post, we share what we’ve learned from working with our customers and building agents ourselves, and give practical advice for developers on building effective agents. — 原文提取

归属与范围：已采集 Cognition 官方工程博客原件（2025-06-12，Walden Yan），并交叉核验 Anthropic《Building effective AI agents》（2024-12-19）、OpenAI Swarm、Microsoft AutoGen 与 MetaGPT 等引用框架背景（2/6 条重点架构文献完成正文核验）；原文未披露内部历史压缩模型的参数规模及单线程对比多代理的定量任务成功率，已登记 not\_disclosed 缺口。

来源缺口：

- `not_disclosed`：Cognition 未披露文中内部微调上下文压缩小模型的参数规模、训练语料配比与压缩延迟，亦未提供并行多代理对比单线程代理在生产任务上的定量失败率统计（文中 Flappy Bird 克隆与 Edit Apply Models 案例均为架构推演说明）。 [线索](https://cognition.com/blog/dont-build-multi-agents)

[返回赛道总览](../赛道总览.md#digest-a9d5002900ea060a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
