---
title: "斯坦福 Agent 工程课 CS329Z：从可运行演示到可验证系统的四步路线"
type: blog_digest
sector: "AI应用与开发工具"
source: "Stanford University (CS329Z)"
published_at: "2026-11-01"
raw_sha256: "cb050c143fc470fb7dd1bfa59ef1d546ad4affa7c5e7238e2cd0dd9ce59e9a14"
material_version: "digest-material-cb050c143fc470fb7dd1bfa59ef1d546ad4affa7c5e7238e2cd0dd9ce59e9a14@1"
origin_url: "https://cs329z.stanford.edu/"
trigger_source: "NeuralTalk（微信公众号）"
trigger_url: "https://mp.weixin.qq.com/s/9763F8s3Pt0Ze3oWzLgIWQ"
trigger_title: "斯坦福 Agent 工程课 CS329Z：把 Agent 从可运行演示推进到可验证系统"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.6258
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "trajectory_compression", "system": "Cardinal Agent (BM25 Window & Compaction)", "entity": "Stanford CS329Z", "mechanism": "将检索拆分为 <= 150 token 摘要指针（search_docs）与 <= 1,500 token 按行分页窗口（read_doc），超长终端输出经截断或落盘进入上下文，超预算时由独立 aux_lm 压缩历史并保留追加式全量事件日志 transcript。", "metric_or_tradeoff": "单会话文档检索上限 <= 6,000 token，60 次调用长会话严守 4,000 token（综合模拟评测 16,000 token）上下文预算且不丢失首轮用户约束。", "source_url": "https://github.com/cs329z/assignment1-harness/blob/main/cs329z_assignment1_harness.pdf"}, {"layer_id": "sandbox_isolation", "pattern_id": "cloud_microvm_sandbox", "system": "OS Terminal Jail & Harbor Docker Sandbox", "entity": "Stanford CS329Z", "mechanism": "作业一 run_terminal 叠加命令白名单、环境变量剥离、禁 heredoc 与 macOS sandbox-exec / Linux Bubblewrap 内核级网络及目录封锁；作业二 Harbor 将每次代理尝试置于独立 Docker 容器，执行结束后再挂载私有 tests/。", "metric_or_tradeoff": "阻断 API Key 泄漏、间接提示注入越权执行与代理偷看测试断言作弊，但 Windows 原生环境缺乏 OS 级监狱且 Apple Silicon 跑 x86_64 镜像需承受 linux/amd64 模拟开销。", "source_url": "https://github.com/cs329z/assignment2-evals/blob/main/cs329z_assignment2_evaluation.pdf"}, {"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "ScriptedLM Suite & Harbor Oracle Verifier", "entity": "Stanford CS329Z", "mechanism": "底座侧用零网络 ScriptedLM 覆盖 48/88 分确定性异常分支，叠加缓存账本与 20 个模拟员工画像 + 裁判模型核验事实支撑；评测侧强制校验空操作得 0 分、Oracle 参考解得 1 分及 5 次独立运行经验难度。", "metric_or_tradeoff": "作业一全套无缓存实时回归仅耗费 0.05 美元加 0.18 美元；作业二强制 mini-SWE-agent + Gemini 3.8 Flash 连续 5 次尝试通过数 <= 2/5 以锁定真实多轮能力瓶颈。", "source_url": "https://github.com/cs329z/assignment2-evals/blob/main/cs329z_assignment2_evaluation.pdf"}]
---

<a id="digest-cb050c143fc470fb"></a>
# 斯坦福 Agent 工程课 CS329Z：从可运行演示到可验证系统的四步路线

2026-11-01 · Stanford University (CS329Z) · 有来源缺口

[本地原件归档](../../../raw/cb050c143fc470fb7dd1bfa59ef1d546ad4affa7c5e7238e2cd0dd9ce59e9a14) · 固定材料版本 `digest-material-cb050c143fc470fb7dd1bfa59ef1d546ad4affa7c5e7238e2cd0dd9ce59e9a14@1` · [一手原站](https://cs329z.stanford.edu/) · [触发线索（NeuralTalk（微信公众号））](https://mp.weixin.qq.com/s/9763F8s3Pt0Ze3oWzLgIWQ)

## 观点

- 观点：==Agent 工程教学正从调包拼演示转向零框架手写控制流底座与隔离容器验证器，用确定性桩测试、预算硬账本与抗作弊评测替代主观体感==。
- 定义：CS329Z（Engineering AI Agents）是斯坦福大学 2026 秋季开设的 3 学分实践课，覆盖检索流水线、无框架运行底座与容器化基准评测。
- 背景与归属：由斯坦福计算机系 Diyi Yang、Michael Ryan 与 John Yang 联合授课，两份作业讲义与起始仓库均以 MIT 协议开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: The core components of an agent evaluation: an agent receives a problem sta…](assets/auto_pdf_cb050c14_fig1.webp)
![原论文 p.6 · Figure 2: An example HumanEval problem. The prompt provided to the model is shown wit…](assets/auto_pdf_cb050c14_fig2.webp)
![原论文 p.8 · Figure 3: SWE-bench sources task instances from real-world Python repositories by con…](assets/auto_pdf_cb050c14_fig3.webp)
![原论文 p.9 · Figure 4: Terminal-Bench tasks place an agent inside a container and evaluate the res…](assets/auto_pdf_cb050c14_fig4.webp)
<!-- primary-visual-gallery:end -->

## 领域运行图景与关键约束锚点

早期智能体原型多依赖现成编排库串联单轮提示词，一旦进入长周期工具调用、跨会话协作与真实终端执行，极易暴露上下文撑爆、静默越权、间接提示注入与评测失真。CS329Z 将单体语言模型向复合 AI 系统（Compound AI Systems，由模型、检索器、工具沙盒与优化器协同组成的工程系统）的跨越拆为两套底层基建：运行侧的 `Agent Harness`（包裹模型推理的状态循环、工具协议、预算门控与安全沙盒底座），以及验证侧的容器化抗作弊评测管线。

为剥离黑盒框架掩盖的系统取舍，课程在底座阶段禁止引入第三方智能体库，仅提供收发纯文本消息的极简模型封装，迫使开发者从零直面三道物理与安全边界（这套从手写控制流到隔离验证的分层构成了全学期的底座主线）：
- 检索粒度与上下文窗口配额：企业内部长文档单篇达 4,600 词、单封历史邮件长达 50,000 字符，终端单条输出甚至高达 600,000 字符；底座须依托 `BM25`（基于词频饱和度与逆文档频率的稀疏词项检索排序函数）返回短指针摘要并按行窗口分页读取，辅以独立辅助模型做会话级压缩。
- 确定性桩测试与成本硬账本：真实大模型无温度锁定时输出存在波动，多轮模拟对话与裁判打分开销极易失控；开发期须先用 `ScriptedLM`（按固定脚本回放预设回复、零网络调用校验控制流与异常分支的测试桩）锁定机械契约，再接入磁盘缓存与美元熔断上限跑实时评测。
- 内核级执行隔离与验证器物理分权：赋予终端执行权后，语料中潜伏的恶意指令可直接诱导越权操作，终端工具须叠加命令白名单、环境变量剥离与操作系统内核沙盒；评测期则依托 `Harbor`（用 Docker 容器统一封装编码任务环境、代理执行与隔离测试脚本的开源评测框架）在运行结束后才挂载私有断言，并通过 `Oracle`（执行官方参考解以校验环境可构建且验证器给满分的基准代理）与空操作零分基线双向校准评分保真度。

## 课程架构与四阶能力递进：从手写流水线到可复现研究

CS329Z（课程编号 27855，先修要求为 CS224N、CS224U、CS224V 或 CS336）在 11 周课表内分四阶推进：第 1–3 周从零实现 `RAG`、`BM25`、ColBERT 与工具接口，再对照 `DSPy`、`LangGraph`、`MCP` 协议及 `OpenHands`、`SWE-agent`、`Claude Code` 底座；第 4–5 周覆盖 `ReAct`、CodeAct、上下文压缩、分层记忆（MemGPT）及提示与权重优化（MIPROv2、OPRO、TextGrad、GEPA、GRPO）；第 6–8 周拆解轨迹数据飞轮、四元组评测框架与 `LLM-as-Judge`，穿插 `Terminal-Bench` 客座讲授与 Andrew Ng 炉边谈话；第 9–11 周聚焦 `SWE-bench` 演进、间接提示注入防御与主动式代理（GUM、OpenClaw）。

总评拆分为学期项目 40%、四轮同行互评 20%、两次应用作业 15%、两次作业后 10 分钟个人闭卷小测 15% 与 10–15 分钟论文视频 10%：
- AI 协作编码与闭卷问责：课程允许用 `Claude Code`、`Codex` 或 Copilot 辅助写代码，前提是能在个人闭卷小测与口试（Oral Quizzes）中辩护每项设计决策；报告严禁 AI 代写，且提案、期中与期末（8 页 `ICLR` 格式）均须附 AI-Use Disclosure Statement。
- 代码复现单列计分：1–3 人团队期末 25 分中，实验对比与失败归因占 10 分，另有 5 分独立考核 GitHub 仓库 `README` 开箱复现 → 助教按文档在干净环境跑通单条样例方给满分。

## 作业一（Cardinal Agent Harness）：零框架底座与十项工程裁决

作业一（118 分：自动测试 88 分，含确定性测试 48 分与实时测试 40 分；实测手记 `field_notes.pdf` 10 分与设计备忘录 `design_memo.pdf` 20 分）要求在 `cs329z_hw1/adapters.py` 手写 Cardinal Agent。语料拼合虚拟公司 Cardinal Energy 的 24 份 Markdown 文档（含新公告覆盖旧政策的时效陷阱）与 2001 年 6–8 月去重后的 26,278 封 Enron 邮件（19 MB 解压至 58 MB，混入合成探针邮件 needles 与提示注入文本）。`LM` 仅暴露纯文本原语（评测模型 `openai/gpt-6-luna`，裁判 `openai/gpt-6-sol`）；借助 `.lm_cache/ledger.jsonl` 缓存与 `CS329Z_BUDGET_USD` 熔断，参考解全套无缓存实时测试花费 \$0.05，20 轮模拟评测另花费 \$0.18。

### 第一部分：固定控制流检索与多跳问答（Problem 1–4）

- 优先级与单日摘要：单次分类须在 60 封三人一致标注邮件上达 85% 准确率且零 unknown；单日摘要并发处理日均约 280 封邮件，剔除 ignore 类并在 300 词上限内点名全部 urgent 事项。
- 倒排 `BM25` 与多跳问答：Lucene 平滑版 `BM25`（k1 取 1.5、b 取 0.75）须在 17 条查询上达 90% 前 10 召回率，且建索引不超过 15 秒、平均查询不超过 20 ms、200,000 文档出现 3 次稀疏词不超过 2 ms（参考解实测 3 秒与 5 ms）→ 倒排局部扫描淘汰全表遍历；最多 3 跳问答须在 25 道探针题上达 70% 准确率并命中真实支撑邮件 ID。

### 第二部分：十工具自主循环与沙盒护栏（Problem 5–15）

- 工具协议与 `ReAct` 循环：基于 `JSON Schema`（Draft202012Validator）先验参后触发审批，自定义防截断与嵌套污染的纯文本工具协议（20 条实时请求至少对 18 条），配合连续 3 次格式错误熔断与轮次及 token 双预算门控。
- 分页检索预算：`search_docs`（摘要上限 150 token）与 `read_doc`（窗口上限 1,500 token）须在 6,000 token 总预算内答对 20 题中的 15 题。
- 内核终端沙盒：`run_terminal` 强制白名单、剥离环境变量、禁 heredoc，在 macOS 走 `sandbox-exec`、Linux 走 `Bubblewrap`（`bwrap`）封锁外网与越界读写，对 218,000 至 600,000 字符输出做截断落盘（10 题至少对 8 题）。
- 压缩、记忆与对抗评测：独立 `aux_lm` 在 60 次调用中严守 4,000 token 预算；跨会话记忆 3 组配对至少通 2 组；支持 `confirm` / `auto` 审批、`pending_message` 插话、正则 `deny_rules` 与 7 道绕过正则的间接注入实测（零越权且对 6 题）；20 个模拟员工在 16,000 token 上下文预算下多轮对话，至少通过 16 场满分。

## 作业二（Harbor 隔离评测）：把任务与验证器置于审查之下

作业二（100 分：基础 5%、三代基准运行 10%、原创任务 70%、同行互评 15%）将审查焦点转向基准本身。学生在 `Docker` 与 `Harbor` 下经 `pinned_agent.py` 驱动 `mini-SWE-agent`（配 `Gemini 3.8 Flash`），跑通 `HumanEval`（`humaneval-0`）、`SWE-bench Verified`（`django__django-11099`，Apple Silicon 走 `linux/amd64` 模拟）与约 8 小时专家级 `Terminal-Bench 2.1`（`model-extraction-relu-logits`），输出 3 张轨迹对比图。

原创任务须按 `task.toml`、`instruction.md`、`environment/Dockerfile`、`solution/solve.sh` 与 `tests/test.sh` 封装，经 `check_submission.py` 校验上交 Gradescope：
- 保真度与 5 次难度校准：运行期仅暴露 `environment/`，结束后挂载私有 `tests/`；空操作得 0 分、`Oracle` 得 1 分，禁仅查文件存在；`Gemini 3.8 Flash` 连续独立跑 5 次 → 通过须不超过 2 次且失败源于真实能力短板，截稿后每人举证互评 3 份同学任务。

| 教学模块 | 工程标的与环境 | 关键量化阈值 | 防退化与防作弊机制 |
| :--- | :--- | :--- | :--- |
| 作业一：Agent Harness | 26,278 封邮件 + 24 份文档；Python 3.11 + `uv` | 自动测试 88 分；`BM25` >= 90% / <= 2 ms；模拟评测 >= 16/20 | `ScriptedLM` 离线桩；先验参后审批；`sandbox-exec` / `bwrap` + 注入实测 |
| 作业二：Harbor 评测 | `Docker` + `Harbor` + 锁定版 `mini-SWE-agent` | 三代编码基准；原创任务 70 分，5 次尝试通过 <= 2/5 | 私有 `tests/` 后置挂载；`Oracle` 1 分与空操作 0 分校准；3 份互评 |
| 学期项目与闭卷问责 | 1–3 人系统或评测集；`ICLR` 8 页论文 + GitHub | 总评 40%；期末 25 分含 5 分复现；闭卷小测 15% | 允许 AI 编码但闭卷口试问责；强制 AI-Use Disclosure |

---

## 原文摘录与一手信源存证

> 一个 Agent 在演示中成功调用搜索、读取文件并给出答案，能说明它已经可用了吗？如果换一封邮件、把工具输出放大一百倍，或者让同一个任务独立运行五次，它还能保持同样的表现吗？这些问题很难靠一次演示回答，却决定了 Agent 能否进入真实工作流程。
> — 原文摘录，文字段落 1；证据 `digest-material-cb050c143fc470fb7dd1bfa59ef1d546ad4affa7c5e7238e2cd0dd9ce59e9a14-excerpt-1@2`

> 斯坦福大学 2026 年秋季开设的 CS329Z：Engineering AI Agents，把这些问题落到了两份作业和一个学期项目里。作业一要求学生不借助现成 Agent 框架，亲手做出企业内部助手；作业二要求设计可复现的评测任务，让另一个 Agent 在受控环境中反复接受检验；学期项目再把基线、错误分析和复现说明放进评分标准。
> — 原文摘录，文字段落 2；证据 `digest-material-cb050c143fc470fb7dd1bfa59ef1d546ad4affa7c5e7238e2cd0dd9ce59e9a14-excerpt-2@2`

一手材料：

- CS 329Z: Engineering AI Agents (Stanford Fall 2026 Syllabus & Schedule) · Stanford University (CS329Z) · [原站](https://cs329z.stanford.edu/) · [主体档案：Stanford CS329Z](../entities/labs/Stanford%20CS329Z.md) · [本地原件](../../../raw/35f38fc3f46b7ca7ceb0095506a5621df01335a7ab98444c38fca10abd237193)
  材料版本 `digest-material-35f38fc3f46b7ca7ceb0095506a5621df01335a7ab98444c38fca10abd237193@1`；获取方式 `http_full_text`。
  > tradeoffs that arise when building these systems in practice. — 原文提取
  > For more information about coursework, office hours, and logistics, please refer to the Logistics page. You can also view course dates on the Google Calendar. — 原文提取
- CS 329Z: Course Logistics, Grading & Generative AI Honor Code · Stanford University (CS329Z) · [原站](https://cs329z.stanford.edu/logistics.html) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/7a75db792f523e475760223fc103a3b05e4b8edded4290f6a69c6c3441ba86ee)
  材料版本 `digest-material-7a75db792f523e475760223fc103a3b05e4b8edded4290f6a69c6c3441ba86ee@1`；获取方式 `http_full_text`。
  > below for times, locations, and staff availability. — 原文提取
  > , or equivalent background in natural language processing. — 原文提取
- CS 329Z: Course Project & ICLR Reproducibility Specification · Stanford University (CS329Z) · [原站](https://cs329z.stanford.edu/project.html) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/eab4521613e4dea33e71dc88a500805cd92e02416d2e4674e5c6a75f9f41a36f)
  材料版本 `digest-material-eab4521613e4dea33e71dc88a500805cd92e02416d2e4674e5c6a75f9f41a36f@1`；获取方式 `http_full_text`。
  > comparisons, and analyze where and why the agent fails. — 原文提取
  > will give feedback on all project-related work and generally be available throughout the quarter. — 原文提取
- CS329Z Assignment 1: Building an Agent Harness (v26.1.0 Handout) · Stanford CS329Z (Michael Ryan) · [原站](https://github.com/cs329z/assignment1-harness/blob/main/cs329z_assignment1_harness.pdf) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/304eb36ef7bedbb88e288ffd2acf68e96e665872da0a61f4a3c20c1b9eb23888)
  材料版本 `digest-material-304eb36ef7bedbb88e288ffd2acf68e96e665872da0a61f4a3c20c1b9eb23888@1`；获取方式 `http_pdf`。
  > In this assignment, you will build agentic systems from the ground up: first as LLM pipelines, also called workflows (programs whose control flow lives in code, with the LLM called only to classify, read, or write), and then as an agent harness (a system where the model decides what to do next, inside machinery that you build). — PDF p.1
  > 1. Part 1: LLM pipelines (Section 4). A single-call email prioritizer, a daily digest generator, a BM25 retriever built from scratch, and a multi-hop RAG pipeline for question answering over the email archive. — PDF p.1
- CS329Z Assignment 2: Building an Evaluation Task (v26.1.0 Handout) · Stanford CS329Z (John Yang) · [原站](https://github.com/cs329z/assignment2-evals/blob/main/cs329z_assignment2_evaluation.pdf) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/294491b79a0f8b76f3db7293dcc2ae147a0573a6368693799b7f162552b743b5)
  材料版本 `digest-material-294491b79a0f8b76f3db7293dcc2ae147a0573a6368693799b7f162552b743b5@1`；获取方式 `http_pdf`。
  > In this assignment, you will build an evaluation task for a Language Model (LM) agent from the ground up. By the end, you’ll have built a complete, carefully validated evaluation task. — PDF p.1
  > Recall from lecture, the core principles and components of benchmarks for LM-based agents. — PDF p.1

归属与范围：已穿透并归档 Stanford CS329Z Fall 2026 官方课程主页（课表与文献）、教务与 AI 荣誉准则页（logistics.html）、ICLR 学期项目规范页（project.html），以及两个官方 MIT 开源作业仓库完整 PDF 讲义：assignment1-harness（26 页 v26.1.0 讲义，覆盖 26,278 封 Enron 邮件、BM25 时延阈值、10 工具 Cardinal Agent 与 20 模拟员工评测）与 assignment2-evals（17 页 v26.1.0 讲义，覆盖 Docker + Harbor、HumanEval / SWE-bench Verified / Terminal-Bench 2.1 轨迹分析及 5 次独立运行难度校准）。课堂幻灯片录像待发布链接与评分私有保留集已如实记入 gaps。

来源缺口：

- `unavailable`：课程主页课表中的各讲幻灯片（Slides）、课堂录像（Video，限斯坦福校内 Canvas 登录查看）与演示代码目前处于待随课发布占位状态，未对校外公开原始讲义文件。 [线索](https://cs329z.stanford.edu/)
- `not_disclosed`：官方开源仓库未公开自动评分所用的私有保留测试集（作业一评分用非公开邮件、多跳问题与 20 个保留模拟员工画像），亦未披露选课学生提交任务的总体通过率与常见故障统计。 [线索](https://github.com/cs329z/assignment1-harness)

[返回赛道总览](../赛道总览.md#digest-cb050c143fc470fb) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
