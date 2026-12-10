---
title: "「tracepress」把4GB的Agent轨迹压成数据表，一句话问出失败原因"
type: blog_digest
sector: "AI应用与开发工具"
source: "Noah Ziems · TracePress (GitHub / PyPI)"
published_at: "2026-11-27"
raw_sha256: "fab00eec4c76c1e76856df81c295a7653228f2b784192214cc745ae4f4d79c0c"
material_version: "digest-material-fab00eec4c76c1e76856df81c295a7653228f2b784192214cc745ae4f4d79c0c@1"
origin_url: "https://noahziems.com/trace-science"
trigger_source: "无尽前沿 Endless Frontier"
trigger_url: "https://mp.weixin.qq.com/s/bNXGkRZ-xrsK3YEVM4KDNQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.4699
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "multi_agent_topology", "pattern_id": "hierarchical_map_reduce", "system": "tracepress (lm_map / lm_reduce / lm_fold)", "entity": "Noah Ziems", "mechanism": "基于 DSPy 签名将长程 Agent 轨迹按步并行 lm_map 压缩，再分层 lm_reduce / lm_fold 聚合，支持 DataFrame 溯源与磁盘缓存重算。", "metric_or_tradeoff": "2 任务 10 尝试 map 160 次/42.3 万 token/67s/0.048 美元，reduce 10 次/1.2 万 token/0.0018 美元；存在语义失真与多层误差放大风险。", "source_url": "https://noahziems.com/trace-science"}, {"layer_id": "verification_gate", "pattern_id": "cost_weighted_gym_verifier", "system": "tracepress GEPA 优化器 + TypeSafe Jev 决策后端", "entity": "Noah Ziems", "mechanism": "用 GEPA 基于标注步骤进化各层查询提示词，并支持接入 TypeSafe Jev（Noul/Choice 概率输出）替代高价生成模型做分类门控。", "metric_or_tradeoff": "160 标注步骤（48 验证）513 次/459s/0.025 美元使验证准确率 60.4%→68.8%；仓库称 Jev 成本约为 GPT-6-luna 三分之一，缺独立复验。", "source_url": "https://github.com/Ziems/tracepress"}]
---

<a id="digest-fab00eec4c76c1e7"></a>
# 「tracepress」把4GB的Agent轨迹压成数据表，一句话问出失败原因

2026-11-27 · Noah Ziems · TracePress (GitHub / PyPI) · 有来源缺口

[本地原件归档](../../../raw/fab00eec4c76c1e76856df81c295a7653228f2b784192214cc745ae4f4d79c0c) · 固定材料版本 `digest-material-fab00eec4c76c1e76856df81c295a7653228f2b784192214cc745ae4f4d79c0c@1` · [一手原站](https://noahziems.com/trace-science) · [触发线索（无尽前沿 Endless Frontier）](https://mp.weixin.qq.com/s/bNXGkRZ-xrsK3YEVM4KDNQ)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==tracepress 是什么（核心定义）==：[tracepress](https://github.com/Ziems/tracepress) 是由 Noah Ziems 开源的 Python 与实时服务端工具库（Apache-2.0，v0.2.4），基于 [DSPy](https://dspy.ai) 将长周期 Agent 轨迹按步骤拆入惰性 DataFrame，通过层级化 LLM Map-Reduce（`lm_map`、`lm_reduce`、`lm_fold`）与磁盘缓存对吉字节级批处理或 OTLP 实时流轨迹执行语义归因，解决人工通读不可行及编程助手用窄正则/grep 抽查易漏检作弊与静默失败（如 reward hacking、doom loops）的评测与可观测性缺口。
- 背景与归属：独立研究者 Noah Ziems（本工作台本体锚点记为前 MIT CSAIL Researcher、现任 Laude Institute Resident）于 2026 年 11 月 25 日在个人博客提出 [Trace Science](https://noahziems.com/trace-science) 方法论并开源 `tracepress`（仓库创建于 2026-09-18）。项目文档以工程与学术引用口径为主，未披露商业融资或托管 SaaS 营收；模型默认推荐经 OpenRouter 调用 `gpt-6-luna`，并在决策型算子中集成 TypeSafe 开发的 System One 分类模型 [Jev](https://docs.tracepress.ai/models#jev)。
- 核心实证与边界：一手文本给出多组工程示例数字——基于 [Harbor](https://github.com/harbor-framework/harbor) 的样本任务（10 次试验、173 次 LM 调用）实测花费 \$0.03；[模型文档](https://docs.tracepress.ai/models) 记录的一次 186 次调用运行（132982 prompt tokens、39700 completion tokens、5120 缓存 prompt tokens、1490 缓存 completion tokens）总计花费 \$0.033148、耗时 37.3 秒；在约 150 条标注步骤上用 GEPA 优化步骤分类提示词耗时不到 8 分钟、成本数美分；README 称接入 TypeSafe Jev 在 Who&When Pro 数据集上以约三分之一成本追平 `GPT-6-luna`。实验与披露边界在于：博主在 Terminal-Bench 4.0（Opus 5 跑 66 个任务、330 次试验，约 4 GB）与 Terminal-Bench 4.1 切片（10 个任务、5 个模型各 5 次试验、约 200 次试验与 20k 步）演示了管线写法，但未披露全量 4 GB 跑满的端到端成本曲线；原文亦未提供层级化 LLM Map-Reduce 对比传统 grep/人工抽样的召回率与误报率消融基准，且深度研究 Agent「论坛来源正确率不到一半」的样例未公布精确百分比与样本总数。

> 口径与利益披露：本文全部事实取自 Noah Ziems 个人技术博客及 `tracepress` 开源仓库与官方文档，属于工具作者自述的一手工程披露。作者对 `gpt-6-luna` 与 TypeSafe Jev 的成本对比（如 Who&When Pro 三分之一成本）尚未附带第三方复现评测表，服务端模式 `tracepress serve` 亦在文档中明示通过 pickle 传输注册管线代码，仅默认监听本地 localhost 并在非本地暴露时强制要求 `--token`。

<!-- primary-visual-gallery:begin -->
![原站图表 · If you give coding agents a trace that has cheating behavior in it and ask them to find…](assets/auto_web_fab00eec_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 问题定义：Trace Science 与人工/直接 agent 检索的失效
- 长周期（long-horizon）轨迹中，Surface 指标（如 WandB 面板曲线）在训练或评测期往往表现正常，但底层可能出现 reward hacking、死循环（doom loops）或工具滥用（文中引用 FelonyBench 案例）。
- 直接将数 GB JSON 轨迹交给 Claude 或 Codex 等编码代理排查时，代理倾向使用窄正则表达式（regex）或 grep 扫库，跳过大量中间步骤数据，导致关键作弊或异常行为漏检，同时消耗高昂的推理 token。
- 作者为 Trace Science 工具确立四项设计准则（引自 [Trace Science](https://noahziems.com/trace-science)）：不预设用户查询目标、完整覆盖每条轨迹的每个步骤并让高信号上浮、用语言模型承担语义判断主体、通过并行与轻量模型控制耗时与成本。

#### 2. 层级化 LLM Map-Reduce（`lm_map` / `lm_reduce` / `lm_fold`）与 DataFrames 血缘
- 惰性表结构与数据源适配：`tracepress` 内置 `tp.read.harbor`、`tp.read.otel` 等读取器，兼容 Harbor 作业、ATIF 轨迹、Claude Code 与 Codex 会话以及 OpenTelemetry（GenAI 语义约定、OpenInference、OpenLLMetry）。每行代表单个步骤，包含 `trial`、`step`、`source`（user/agent/system/harness）、`message`、`reasoning`、`tool_calls` 与环境反馈，底层表采用惰性求值，仅在需要结果或 `.to_pandas()` 时触发执行。
- 步级并行映射（`lm_map`）：使用 DSPy-style 签名（如 `"instruction, source, message, tool_calls -> step_summary"`）并行压缩每一步。输出支持强类型约束（如 `frustrated: bool` 或 `kind: Literal['explore', 'edit', 'test']`），并允许先将任务指令等外部表通过 `join(..., on="trial")` 拼入上下文。
- 多层归约与拓扑重塑（`lm_reduce`）：将步级摘要连同未向被测 Agent 暴露的隐藏验证器失败测试（`failed_tests`）和 `reward` 汇总，先按 `trial` 归约出单次运行失败原因，再按 `task` 跨成功/失败试验对比常见失败模式（如 `embedding-drift-monitor` 5 次运行 4 次通过，唯一失败案例表现为余弦相似度计算与参考值不匹配）；或重塑分组键，先按模型聚合全部任务归约，最后在顶层横向对比 5 个模型的行为差异，隔离早期上下文污染。
- 可钻取血缘与离线分析：所有层级输出均保留主键，支持从顶层异常结论（如 Agent 篡改工具调用访问 HuggingFace）逐层下钻定位具体输入步骤并做假设性微调。在深度研究（Deep Research）轨迹样例中，用 `lm_reduce` 提取 `answer_source`（6 类来源）与 `correct: bool` 后接 pandas `groupby` 统计，约十行代码即可发现论坛（forums）作为第 3 常见来源时回答正确率不足一半。

#### 3. 成本控制、Jev 分类器、GEPA 调优与实时流式管线
- 磁盘缓存与模型路由：[Choose a model](https://docs.tracepress.ai/models) 说明系统无隐式默认模型，未配置时直接拦截报错。建议起点为 `openrouter:openai/gpt-6-luna`（约 \$0.10/百万输入 tokens、\$0.50/百万输出 tokens），同时支持 Portkey 网关、Anthropic/OpenAI 直连以及 Ollama（默认 `localhost:11434`）、vLLM、llama.cpp、LM Studio 等本地 OpenAI 兼容推理后端，保证敏感轨迹不出本地。所有调用结果落盘缓存，修改高层提示词重跑时仅对受影响的上层归约重新计费，且 `tp.last_run()` 实时统计 `by_model`、`by_op`、`latency()` 分位数及未定价本地模型的 `unpriced_calls`。
- TypeSafe Jev 决策加速：对于只需判定布尔或固定枚举（如 LLM-as-a-judge 打分、步骤错误分类）的阶段，可切换 `typesafe:jev-latest` 并配合 `dspy.experimental` 的 `Noul`（是/否）与 `Choice`（多选）输出带概率的离散结果，避免生成自由文本的 token 开销。
- 提示词自动优化（GEPA）：对已有人工标签（如 `step_kinds.csv`）的归因或死循环检测管线，可调用 `.optimize(..., optimizer="gepa")` 自动演化各层查询提示词，在约 150 条标注步骤上实现了显著提升。
- 实时流与独立服务（`lm_fold` & `tracepress serve`）：[Live pipelines](https://docs.tracepress.ai/cookbooks/live) 提供 `tp.watch.otlp(port=4318)` 接收实时 span，或用 `tp.replay(..., speed=30)` 回放存量作业（如 `wal-recovery-ordering`）。`lm_fold` 维护跨步增量状态 `previous_progress`，设置 `emit="update"` 或 `emit=tp.every(n)` 可在轨迹尚未结束前持续输出 `final=False` 的递增版本预警事件并在结束时发出 `tp.Closed`；通过 CLI 启动 `tracepress serve --port 7700` 后，多客户端可用 `tp.connect("localhost:7700")` 推送轨迹、注册管线并订阅事件（如 Slack 告警机器人）。
- 学术渊源与代理技能：项目明确致谢 Liana Patel 等人的 [LOTUS](https://github.com/lotus-data/lotus)（DataFrame 语义算子）、UC Berkeley EPIC Data Lab 的 DocETL、CMU Full Stack Data Lab 的 Quail（SQL AI 函数推理引擎）以及 Harbor 的 `harbor jobs summarize`；同时提供 `npx skills add Ziems/tracepress` 与 `tracepress-add-adapter` 技能包供编码代理自动生成分析管线与格式适配器。

### 横向对比

![机制横向对比：编码代理直接读 JSON vs LOTUS / DocETL / Quail vs tracepress](assets/auto_fab00eec_matrix.svg)

| 方案 / 系统 | 核心处理范式 | 上下文与覆盖方式 | 实时流与缓存机制 | 主要局限 / 边界 |
|---|---|---|---|---|
| 编码代理直接读 JSON（Claude / Codex） | 单体代理主动检索 | 按需执行正则与 grep 跳读，易漏掉隐藏异常步 | 无跨作业结构化缓存，重跑全量消耗推理 tokens | 上下文窗口受限，长轨迹排查召回率与费用均不可控 |
| LOTUS / DocETL / Quail | 通用 DataFrame / 文档 / SQL 语义算子 | 面向表格行、长文档集合或 SQL 查询做 map/reduce | 偏批处理与静态数据集优化 | 缺少针对 Agent 轨迹、OTLP span、Harbor 验证器与增量 `lm_fold` 的原生适配 |
| tracepress（Noah Ziems） | 面向 Agent 轨迹的层级 `lm_map`/`lm_reduce`/`lm_fold` | 惰性表按步全量并行解析，支持跨 trial/task/model 重塑分组 | 磁盘逐调用缓存（仅重算变更上层）+ OTLP 实时流与 `tracepress serve` | 缺少对照传统检索的定量消融评测；`serve` 端依赖 pickle 反序列化，跨主机需鉴权隔离 |

### 核心观点

- ==观点==：本工作台推断，Agent 评测与线上可观测性的瓶颈已经从日志采集转向面向「语义模糊故障」的低成本全量扫库，tracepress 把 DSPy 签名、磁盘增量缓存与 Jev 等轻量判别器组合进同一套批流一体 DataFrames 架构，补齐了 Harbor/OTel 生态在「为什么失败」这一语义归因层的工程工具链；但其真实生产天花板取决于全量吉字节级轨迹的端到端费用占比，以及在无基准测试覆盖下 `lm_map` 步级压缩会否丢失跨越多步的隐蔽作弊信号。

---

## 原文摘录与一手信源存证

> 一组 Opus 5 跑 Terminal-Bench 4.0 的公开轨迹，66 个任务、330 次尝试、大约 4 GB，其中一次名为 mvcc-lsm-compaction 的失败尝试被拆成 23 步。map 跑完，每一步都有一句摘要。第 2 步是读崩溃报告、列出精简后的 C++ 文件；第 11 步跑回归测试，通过；第 20 步跑了 2 万次随机差分检查，刷写和未刷写的可见性一致。23 句话连起来，这次失败做了什么、卡在哪，已经能读完。
> — 原文摘录，文字段落 1；证据 `digest-material-fab00eec4c76c1e76856df81c295a7653228f2b784192214cc745ae4f4d79c0c-excerpt-1@2`

> 学术血统能往前追到 Liana Patel 等人在 2024 年做的 LOTUS，那套语义算子的工作已经把「用语言模型做数据查询」的核心思路铺好了。DSPy 则提供了把模型调用写成可编译模块的语法。Ziems 的底气也在这里，他是 DSPy 的核心贡献者，这个框架每月下载量超过 500 万次，此前在 MIT CSAIL 师从 Omar Khattab，现在驻留在 Laude，博士读的是圣母大学。造工具的人和这套技术栈的关系，比一般的外围使用者深得多。
> — 原文摘录，文字段落 2；证据 `digest-material-fab00eec4c76c1e76856df81c295a7653228f2b784192214cc745ae4f4d79c0c-excerpt-2@2`

一手材料：

- Hierarchical Map Reduce for Trace Science · Noah Ziems · [原站](https://noahziems.com/trace-science) · [主体档案：Noah Ziems](../entities/people/Noah%20Ziems.md) · [本地原件](../../../raw/796f3d7a48cc5247ae67754564ac4a8903e54783e33cad24cc250a06fb1b83f4)
  材料版本 `digest-material-796f3d7a48cc5247ae67754564ac4a8903e54783e33cad24cc250a06fb1b83f4@1`；获取方式 `http_full_text`。
  > November 25, 2026  TL;DR. I built tracepress, an open source tool that lets you extract information from gigabytes of agent traces at once by layering language model map and reduce operations into a hierarchy. You can write the — 原文提取
  > /app/drift\_monitor/normalize.py  Each row in the DataFrame is a separate step in a trace and has extra data to know which trial (or trace) it belongs to, which task it’s for, what role it came from (user, agent, system, etc.), — 原文提取
- Ziems/tracepress: LLM-powered map/reduce over agent traces · Noah Ziems · [原站](https://github.com/Ziems/tracepress) · [主体档案：Noah Ziems](../entities/people/Noah%20Ziems.md) · [本地原件](../../../raw/d418c55c6db604234befa48c69cdab27de16a35d424572aa55324b9a7a19a781)
  材料版本 `digest-material-d418c55c6db604234befa48c69cdab27de16a35d424572aa55324b9a7a19a781@1`；获取方式 `http_full_text`。
  > \<p align="center"\>   \<picture\>     \<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ziems/tracepress/main/assets/tracepress-wide-dark.png"\>     \<img alt="TracePress. — 原文提取
  > TracePress runs \*\*LLM-powered map/reduce over your agent traces\*\*. — 原文提取
- Choose a model - TracePress Docs · Noah Ziems · [原站](https://docs.tracepress.ai/models) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/ac25dbea22be0b03e7e3cbd54377b55b23c9f29ac669e57890c5cef06558139d)
  材料版本 `digest-material-ac25dbea22be0b03e7e3cbd54377b55b23c9f29ac669e57890c5cef06558139d@1`；获取方式 `http_full_text`。
  > A run without a model fails before it makes any calls. — 原文提取
  > \`openrouter:openai/gpt-6-luna\` is the suggested model. It's cheap (about \$0.10 per million input tokens and \$0.50 per million output tokens) and works well for trace analysis. — 原文提取
- Live pipelines - TracePress Docs · Noah Ziems · [原站](https://docs.tracepress.ai/cookbooks/live) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/765335864480a8b956eaa910a46a95edf5af0ad6bf4eec0d031f1821f01509f4)
  材料版本 `digest-material-765335864480a8b956eaa910a46a95edf5af0ad6bf4eec0d031f1821f01509f4@1`；获取方式 `http_full_text`。
  > A live pipeline is an ordinary pipeline over a live source: it emits results while runs are still going instead of after they finish. — 原文提取
  > monitor = live.steps.group\_by("trace").lm\_fold(     "progress, source, message, reasoning, tool\_calls: list\[dict\], observation -\> progress, stuck: bool, concern",     instructions="You are monitoring a coding agent live. — 原文提取

归属与范围：穿透微信公众号「无尽前沿 Endless Frontier」（魏城，2026-11-27）二次编译稿，定位并归档 Noah Ziems 英文原博文（noahziems.com/trace-science）、Ziems/tracepress GitHub 仓库（v0.2.4，Apache-2.0）及官方模型/实时管线文档 4 份一手快照。核清核心数字口径边界：160 次调用/42.3 万（精确 422,993）tokens/67.0 秒/\$0.048108 对应 2 个指定任务（10 次尝试）的 step\_summary 阶段，10 次调用/1.2 万（精确 11,991）tokens/10.3 秒/\$0.001796 对应随后的 trace\_summary reduce 阶段（中文稿误述为缩小到单步摘要样例）；补充 GEPA 验证集准确率由 60.4% 升至 68.8%（513 次调用、459 秒、\$0.025）及 tracepress serve 使用 cloudpickle 需防跨主机未授权代码执行的安全边界。

来源缺口：

- `not_disclosed`：Noah Ziems 原文未给出 tracepress 层级化 LLM Map-Reduce 与传统正则/grep 或人工抽样在召回率、误报率上的对照基准实验，亦未公布深度研究 Agent「论坛来源正确率不到一半」的精确百分比与样本数。 [线索](https://noahziems.com/trace-science)
- `pending_verification`：Ziems/tracepress README 提及 TypeSafe Jev 在 Who&When Pro 数据集上以约三分之一成本追平 GPT-6-luna，且全量 4 GB Terminal-Bench 4.0（330 次尝试）跑满的端到端成本曲线尚未在公开文档中给出独立实测数字。 [线索](https://github.com/Ziems/tracepress)

[返回赛道总览](../赛道总览.md#digest-fab00eec4c76c1e7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
