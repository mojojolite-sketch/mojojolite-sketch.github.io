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

## 观点
- 观点：==生产级智能体可靠性取决于上下文工程，强耦合任务中并行多代理易因决策割裂引发级联错误，单线程加压缩模型更稳妥==。
- 定义：Context Engineering（上下文工程）双原则，界定动作隐含决策与完整轨迹共享边界。
- 背景与归属：Cognition联合创始人Walden Yan发表《Don't Build Multi-Agents》，对照Anthropic指南。

<!-- primary-visual-gallery:begin -->
![原站图表 · Don’t Build Multi-Agents](assets/auto_web_a9d50029_fig1.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
Walden Yan将2025年的大语言模型（LLM，复数LLMs）智能体开发类比1993年HTML诞生至2013年React确立前的Web拼装期：提示词工程正演进为动态系统的Context Engineering（上下文工程）。当前主流的两类基线架构在长程生产任务中暴露严重短板。其一是以OpenAI Swarm、Microsoft AutoGen及部分托管编排框架（如云端Managed Agents思路）为代表的并行多智能体范式，将复杂任务切分为并行Subtask（子任务，即拆解后独立委派给子代理的局部工作）交由多个子代理同步生成，最终汇总时极易因隐性假设冲突而溃败。其二是2024年流行的双模型“编辑应用”链路（Edit Apply Models，含Devin早期版本），由主模型输出Markdown修改指令、小模型重写整文件，微小语境歧义便导致代码破坏。

- 新方案切入点：回归单线程线性执行架构，由单一主模型在完整连续上下文中直接决策并调用编辑工具，面对窗口溢出时引入专用压缩LLM（乃至微调小模型）把历史提炼为关键事件与决策。
- 代价转换：该方案放弃了表面上的多代理并发吞吐，换取了长时运行下的轨迹一致性与调试可控性；同时将工程重心从框架编排转移至工具与接口打磨。

## 上下文工程两项原则与单线程实践
Cognition在长期工程Practice（一线实战）中沉淀出两条关键架构Principles（设计原则），直指多代理协作的底层失灵机制：

- 原则一（共享完整轨迹）：必须共享完整智能体轨迹（traces），仅传递单条指令消息远远不够。以开发Flappy Bird（经典像素躲避管道小游戏）克隆为例，主控若把背景与小鸟拆给两个并行子代理，二者可能分别产出Super Mario Bros风格背景与写实非游戏素材小鸟；多轮对话与工具调用积累的隐性语境无法靠复制原始提示词还原。
- 原则二（Actions携带隐含决策）：Actions（智能体执行的每一步操作与工具调用）都包含未在需求里写明的隐含假设。并行子代理彼此看不见执行过程，且2025年模型尚不具备人类Engineer（工程师）在Git合并冲突中主动协商对齐的能力，强行并发必然导致系统脆弱。

- 强耦合任务盲目拆分并行多代理 → 轨迹割裂叠加隐含决策冲突引发级联错误 → ==改用单线程线性主线加专用上下文压缩模型，显著提升长时生产可靠性==（失效边界：无状态独立评估与护栏任务仍适合并行工作流）。
- 行业Engineering（工程）实证：截至2025年6月，Anthropic的Claude Code虽会派生子任务，但坚持串行执行且仅让子代理回答只读调研问题、禁止直接改代码，既避开并行冲突又防止调研日志挤占主上下文；在现代IDEs（集成开发环境）与底层APIs（应用程序编程接口）集成中，双模型编辑链路也已逐步退场，回归单模型单步直接落盘。
- Anthropic框架克制立场：Erik S.与Barry Zhang在《Building effective AI agents》中同样主张直连底层API，警惕重型框架或Agent SDK（智能体开发套件，封装编排与工具调用）遮蔽提示词。
- ACI与GUI防呆设计：在SWE-bench编码与GUI（图形用户界面，即computer use屏幕操作）等强耦合场景，Anthropic坚持单智能体工具循环，聚焦优化ACI（智能体-计算机接口，含工具文档、Poka-yoke防呆与绝对路径，兼容AWS Bedrock部署）。

## 交叉核查与口径边界
- 本工作台核查确认，Cognition主信源与Anthropic辅助信源在并行机制上存在清晰的任务耦合度分工，需按场景区分：

| 核查项 | Cognition 主信源口径 | Anthropic 辅助信源边界 |
| --- | --- | --- |
| 并行多智能体 | 反对在强耦合生成任务中并行分派，隐含决策冲突致系统脆弱 | 仅在护栏筛查、多维评估等无状态独立子任务用并行分段/投票工作流 |
| 编码与执行架构 | 单线程线性执行配专用上下文压缩，淘汰双模型编辑应用链路 | SWE-bench与Claude单模型工具循环，聚焦ACI文档与绝对路径防呆 |
| 框架与抽象态度 | 批判OpenAI Swarm与Microsoft AutoGen推广了错误多代理抽象 | 建议直连LLM API搭基础模式，警惕框架抽象掩盖底层提示词与响应 |

- 本工作台推断，当未来模型在超长上下文多方协商与共享状态总线成熟前，“Build Multi-Agents”仅应在只读调研、异步评测或天然解耦的流水线环节谨慎启用。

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
