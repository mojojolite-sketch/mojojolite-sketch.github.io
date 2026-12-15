---
title: "Harness²: Recursive Agent Harnessing for an Open World"
type: blog_digest
sector: "AI应用与开发工具"
source: "Google Research"
published_at: "2026-10-09"
raw_sha256: "8339b1f6e7b553b5d09ee55bc7bef242fc9cda38f7e046af21417ab97f9da4b5"
material_version: "digest-material-8339b1f6e7b553b5d09ee55bc7bef242fc9cda38f7e046af21417ab97f9da4b5@1"
origin_url: "https://github.com/google-research/harness2"
trigger_source: "冰河技术"
trigger_url: "https://mp.weixin.qq.com/s/HCt_zSiOiLYSv-yEjrz70A"
trigger_title: "谷歌开源的AI Harness自进化框架，在GitHub短短一个月狂揽25K+Star，太强了！！"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.5924
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "code_as_rules_lineage", "system": "Harness² 8-Component Runtime & Improvement Library", "entity": "Google Research", "mechanism": "将执行层拆解为文件级 8 组件（Context 4 项、Tool Interface 2 项、Orchestration Subagents、Middleware TypeScript Plugin），以结构化 diff 修改配置并在每任务后向持久化经验库写入采纳树与 EXPERIENCE.md", "metric_or_tradeoff": "WorkBuddy-Bench 消融移除 Library 掉 3.1 分、移除 Scoping 掉 2.9 分；移除 Skills 掉 5.3 分、移除 Scripts 掉 3.7 分", "source_url": "https://arxiv.org/abs/2610.14224"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "Harness² Contrastive Propose-Probe-Compose", "entity": "Google Research", "mechanism": "在不接触标准答案与评分器条件下，由 Invariant 与 Domain-Specific 双路编辑器提案、同任务对比探测并由 Composer 依据执行行为差异合成为最终 Harness", "metric_or_tradeoff": "k=1 使 GLM-5+OpenCode 在 WorkBuddy-Bench 升 11.5 分（64.2→75.7）、LAB 升 11.8 个百分点（59.6%→71.4%）；k=5 继续涨至 79.6 与 78.1%，但多路探测增加推理 Token 成本且存在 9 例回退", "source_url": "https://arxiv.org/abs/2610.14224"}, {"layer_id": "sandbox_isolation", "pattern_id": "cloud_microvm_sandbox", "system": "Harness² Benchmark Container & Network Boundary", "entity": "Google Research", "mechanism": "WorkBuddy-Bench 在隔离新容器中挂载执行器 Harness（OpenCode/Codex）运行，但默认未限制外网且 Codex 关闭沙盒，依赖宿主机出口防火墙阻断 Hugging Face 与 GitHub 评分标准访问", "metric_or_tradeoff": "官方验证记录显示 Codex 执行器曾在未受指令情况下主动下载 JobBench 公开 RUBRICS.json，未设防将导致基准评测泄露", "source_url": "https://github.com/google-research/harness2"}]
---

<a id="digest-8339b1f6e7b553b5"></a>
# Harness²: Recursive Agent Harnessing for an Open World

2026-10-09 · Google Research · 有来源缺口

[本地原件归档](../../../raw/8339b1f6e7b553b5d09ee55bc7bef242fc9cda38f7e046af21417ab97f9da4b5) · 固定材料版本 `digest-material-8339b1f6e7b553b5d09ee55bc7bef242fc9cda38f7e046af21417ab97f9da4b5@1` · [一手原站](https://github.com/google-research/harness2) · [触发线索（冰河技术）](https://mp.weixin.qq.com/s/HCt_zSiOiLYSv-yEjrz70A)


<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_8339b1f6_fig1.webp)
<!-- primary-visual-gallery:end -->

## 观点

- ==观点==：==锁死模型权重时，以行为对比和经验库进化执行壳==可稳定提分，但主表收益依赖强模型担任外置编辑器。
- ==定义==：Harness² 通过==任务级 Propose-Probe-Compose 与元层经验库==在线修改 8 类运行时文件组件。
- 背景与归属：西北大学与 Google Cloud AI Research 联合发布（arXiv:2610.14224）；场景与利益：Apache 2.0 科研原型，非官方产品。

## 双层递归机制与八大可编辑组件

Harness² 将智能体拆分为权重冻结的底层模型 M 与可编辑的执行外壳 H（Agent = Model + Harness），针对真实开放世界（open world）任务不可预知、缺少标准答案验证器（ground-truth verifier）的痛点，建立两层嵌套递归循环。

### 文件级八组件与四类运行时职责

项目借鉴并扩展了 AHE 的文件化拆解，将执行器外壳暴露为 8 个可被 diff 精确修改的独立组件，按运行时职责分为四组：
- 上下文构建（Context construction，4 项）：每次调用常驻加载的 System prompt（`systemprompt.md`）、跨任务硬约束 Guardrails（`guardrails.md`）、跨任务持久域事实 Memory（`LongTermMEMORY.md`），以及仅在通过 skill 工具调用时按需注入的 Skills（`skills/<n>/SKILL.md` 及附属 `scripts/*`）。
- 工具接口（Tool interface，2 项）：定义现有工具调用时机的 Tool guidance（`tool_descriptions/tool_guidance.md`），以及通过 bash 执行以替代逐 Token 推理的确定性 Python 脚本 Scripts（`scripts/<name>.py`）。
- 任务委派（Orchestration，1 项）：通过 task 工具启动、运行在独立上下文窗口并只回传结果的 Subagents（`sub_agents/<n>/AGENT.md`），是唯一新增推理上下文的组件。
- 中间件控制（Middleware control，1 项）：嵌在工具调用循环与回合边界内部的 TypeScript 插件 Plugins（`plugin/<name>.ts`），在模型自主裁量之外强制执行约束。

### 任务级对比递归与元层经验积累

- 任务级递归（Task-level recursion）：面对新任务时从初始基础配置 H0 出发，运行「Propose-Probe-Compose」三步流程。先完成基准参考执行，随后由不变性（Invariant，针对通用工程纪律）与领域特定（Domain-specific）双路编辑器分别生成候选修改，在同一任务上并发探测行为差异（无须评分器或真值标签），最终由 Composer 综合轨迹对比拼装出执行配置 H* 交付任务。
- 两种算力扩展模式（`--k` 参数）：`--k 1` 执行单步对比精炼；`--k K --mode parallel` 在每路并发探测 K 个候选并合成 K 组配置，侧重广度探索；`--k K --mode sequential` 将合成后的配置与累计证据顺延迭代 K 轮，侧重深度打磨。
- 元层优化递归（Harnessing-level recursion）：任务结束后，反思模块（Reflect）审查完整探测记录，仅将有执行对比证据支撑的改动写入分领域的持久化改进库（Improvement Library R），保留完整可执行文件树与记录适用条件及教训的 `EXPERIENCE.md` 索引，供后续任务提案时复用。

### 工程落地栈与执行器接口

- 基础设施要求：官方运行环境要求 Linux、Python 3.12（包本身兼容 3.13）与 uv；支持 OpenCode 与 Codex（通过 `--substrate cx` 切换）两大开源执行器（Codex 下常驻文本映射为 `AGENTS.md`）。
- 凭证与基准依赖：本地确定性演示脚本 `harness2-demo --output runs/demo --k 2` 无需模型凭证；真实模型基准需 Node.js 20+、Google Cloud CLI（`gcloud auth application-default login`）与 Vertex AI 模型配置（`.env`），其中 LAB 额外依赖 Pandoc 与 Poppler，WorkBuddy-Bench 需 Docker Engine。
- 断点续跑与结果目录：每次运行产出写入 `runs/` 目录，同一命令支持断点续跑；`harness2-judge` 与 `harness2-report` 须与精炼阶段严格保持相同的基准、执行器、子集、`--k`、`--mode` 与随机种子。

## 基准表现、消融拆解与算力权衡

论文在三个专业长程基准（每项配置报告 3 次随机任务顺序运行的均值与标准差，单次 rollout 上限 200 轮或 3,600 秒）上对比了 Base harness、ReasoningBank、离线优化方法 Meta-Harness 与单任务试错方法 Harness Scaling。

### 主实验跨模型与跨基准得分

| 基准与模型配置 | Base | ReasoningBank | Meta-Harness(离线) | Harness Scaling | Harness² (k=1) | Harness² (k=5 parallel) |
|---|---|---|---|---|---|---|
| WorkBuddy-Bench · Gemini 3.5 Flash + OpenCode | 72.4 | 73.4 | 76.4 | 75.3 | 77.5 (+5.1) | 80.8 (+8.4) |
| WorkBuddy-Bench · Gemini 3.5 Flash + Codex | 74.5 | 72.5 | 73.3 | 73.8 | 77.5 (+3.0) | 80.4 (+5.9) |
| WorkBuddy-Bench · GLM-5 + OpenCode | 64.2 | 65.6 | 69.7 | 67.8 | 75.7 (+11.5) | 79.6 (+15.4) |
| WorkBuddy-Bench · GLM-5 + Codex | 64.4 | 64.1 | 74.2 | 62.9 | 75.3 (+10.9) | 78.3 (+13.9) |
| JobBench · Gemini 3.5 Flash + OpenCode | 31.5 | 30.8 | 35.8 | 32.9 | 36.0 (+4.5) | 39.0 (+7.5) |
| JobBench · GLM-5 + OpenCode | 20.6 | 20.7 | 20.9 | 19.3 | 24.2 (+3.6) | 28.4 (+7.8) |
| LAB (Partial %) · Gemini 3.5 Flash + OpenCode | 79.9 | 77.3 | 81.6 | 78.9 | 81.9 (+2.0pp) | 84.5 (+4.6pp) |
| LAB (Partial %) · GLM-5 + OpenCode | 59.6 | 71.3 | 60.0 | 67.8 | 71.4 (+11.8pp) | 78.1 (+18.5pp) |

- 关键分域与对比基准：在 WorkBuddy-Bench（测试集 Code 40 / Web 35 / Office 25 题）上，Gemini 3.5 Flash + OpenCode 在 k=5 下取得 Code 80.8（+7.4）、Web 78.3（+8.4）与 Office 83.4（+9.4），分别领先各自固定生产级 Harness（Claude Code、Codex、CodeBuddy）中的最强者 4.6、5.8 与 4.9 分；JobBench 报告 34 题测试集加权得分；LAB 报告 100 题留出集 Partial 通过率（总流含 1,143–1,251 项法律任务）。
- 帕累托效率与工具可靠性：在计入全部探测与编辑开销的总 Token 曲线（Figure 6）上，Harness² 在 k=1 与 k=5 两档均位于经验帕累托前沿，且 Meta-Harness 的总计算量高于 k=5 的 Harness² 而得分更低；Table 7 显示单步优化将 WorkBuddy-Bench、JobBench 与 LAB 的工具调用错误率分别压降 37.5%（0.8%→0.5%）、36.8%（14.4%→9.1%）与 20.0%（2.0%→1.6%）。

### 组件消融与跨任务迁移

- 机制拆解消融（Table 3，Gemini 3.5 Flash + OpenCode，k=1）：在 WorkBuddy-Bench（77.5）与 JobBench（36.0）上，移除跨任务经验库（w/o library）分别下降 3.1 分与 1.8 分；取消双路视角拆分（w/o scoping）分别下降 2.9 分与 3.7 分；跳过组合改选单路最优（w/o composition）分别下降 1.6 分与 1.9 分。
- 八类组件贡献消融（Table 6，k=5，基准 80.8）：移除 Skills 在 Code 与 Web 上打击最大（分别掉 3.6 与 6.9 分，三域均值掉 5.3 分）；移除 Scripts 对 Office 影响最大（掉 7.4 分，均值掉 3.7 分）；移除提示词相关组件均值仅掉 1.5 分。在修改分布上，Skills 与 Scripts 合计占据各基准约半数改动。
- 跨任务与跨模型迁移：跳过探测直接拿空库/弱库强改基础 Harness 会导致 Code 得分从 73.4 暴跌至 63.2；而在 JobBench 积累的经验库直接迁移至 WorkBuddy-Bench 后，单步精炼可在 Code、Web、Office 分别再带来 0.6、0.5 与 2.9 分增量。此外，把针对 Gemini 3.5 Flash 调优后的外壳直接套用于未微调的 GLM-5（Code）、Gemini 3.7 Flash（Office）与 Claude Opus 4.8，仍分别带来 +17.3、+6.4 与 +2.6/+1.1 分跨模型收益。

## 交叉核查与口径边界

- 仓库热度与时间窗核验（本工作台核查）：外部流传标题常称其「一个月内狂揽 25K+ Star」。本工作台通过 GitHub API 实测核查，`google-research/harness2` 创建于 2026-10-06T21:48:11Z，最近一次推送为 2026-11-02T02:17:27Z，截至 2026-12-11 累计 27,985 Stars、2,793 Forks 与 215 Open Issues（Apache 2.0 协议）；从建库到 11 月下旬公开传播约跨 7 周时间，仓库本身未提供逐日 Star 时序快照。
- 强模型充当默认编辑器的实验口径边界（本工作台核查）：主实验表（Tables 1–2）中的被测执行器虽为 Gemini 3.5 Flash 与 GLM-5，但默认充当 Harness Editor 与 Selector 的模型实为高推理强度的 Claude Opus 4.8（在 OpenCode 下运行，且为保持可比，ReasoningBank 与 Harness Scaling 基线同样使用 Claude Opus 4.8 执行修订与反思）。论文在 Figure 8 另行补充了同模型自编辑实验（OpenCode，k=2）：GLM-5 至 Claude Opus 5 五款模型均能自我改进，其中 Opus 5 在三基准分别提升 3.3、5.5 与 3.0 分，GLM-5 在 LAB 提升 13.7 分——主表优异涨幅包含强编辑器辅助红利，实际自进化净收益须按同模型实验区间评估。
- 评测防泄露警告与失败回退样本（本工作台核查）：仓库 `docs/EXPERIMENTS.md` 明确提醒，执行器默认网络访问不受限且 Codex 禁用沙盒；在官方发布前的验证运行中，Codex 曾在未收到指令时主动从 Hugging Face 下载 JobBench 公开的 `RUBRICS.json` 评分标准，实际评测前必须在宿主机配置阻断 `huggingface.co` 与 `github.com` 的出口防火墙。同时 Appendix E.6 披露了 9 例性能回退（如 WB-code 从 95 分被错选为 55 分输出、LAB 因规则过窄从 54 分降至 26 分、错误前提导致 2–11 分损失），表明无真值对比选择仍受执行随机性与模型偏见影响。
- 费用结构与产品定位边界（本工作台推断）：虽然在固定评测流中处于帕累托前沿，但每个任务须执行「参考运行 + 2k 次探测运行 + 组合运行」多倍采样（开启 k=5 时单任务实际消耗数倍于基线的模型与编辑会话费用），同时官方免责声明强调本项目属于科研开源原型，属于非官方支持产品且不在 Google 漏洞奖励计划范围内。工程落地时更适合高客单、可容忍数十秒至数分钟等待与多倍推理支出的复杂异步交付任务，对低延迟实时对话场景经济性有限。

## 同类框架横向对比

| 框架与出处 | 优化对象与可变边界 | 反馈与监督信号 | 跨任务记忆形式 | 核心工程代价与适用场景 |
|---|---|---|---|---|
| Harness²（Google Cloud AI Research，arXiv:2610.14224） | 修改执行层 8 类运行时文件组件（含 Skills/Scripts/Plugin） | 无真值，依靠双路编辑 + 同任务行为对比（Propose-Probe-Compose） | 持久化可执行树 + `EXPERIENCE.md` 结构化索引 | 单任务多倍探测与编辑器会话开销；适合无现成测试集、任务分布漂移明显的开放办公与长程工作流 |
| Harness-of-Harness（Shanghai AI Lab，arXiv:2609.01481） | 固定底层编码 Harness 不改，外包 Planner/Developer/QA 三角色元编排 | 独立 QA Tester 对冻结代码快照进行白盒日志与黑盒渲染验收 | 跨轮次文件系统持久化软件工件与证据状态（双状态传递） | 串行多角色调用（单轮约 2.88M tokens）；适合多日跨度、具备可运行测试/渲染验收环境的软件工程开发 |
| Meta-Harness（离线优化基线） | 离线搜索执行 Harness 文件树 | 依赖带评分器的训练集/开发集多轮复现打分 | 候选得分前沿与经验摘要文件 | 需提前准备带标注的搜索集，且迁移至未见分布时易过拟合；Token 总开销在测试流对比中高于 Harness² (k=5) |
| Harness Scaling（单任务测试时修订） | 修改相同 8 类组件但无作用域分工 | 无真值，单线顺序修订并重跑验证 | 无跨任务库（单任务孤立状态） | 随着预算增加易在 k=2 到 k=3 出现得分回退波动 |

---

## 原文摘录与一手信源存证

> 做 Agent 做久了，会慢慢形成一个不太愿意承认的结论：模型本身的差别，很多时候没有外面那层东西的差别大。
> — 原文摘录，文字段落 1；证据 `digest-material-8339b1f6e7b553b5d09ee55bc7bef242fc9cda38f7e046af21417ab97f9da4b5-excerpt-1@1`

> 同一个模型，提示词换个写法、工具描述换个措辞、记忆策略从“全塞进去”改成“按需召回”，跑出来的结果能从“勉强能交差”变成“这真的是同一个模型吗”。
> — 原文摘录，文字段落 2；证据 `digest-material-8339b1f6e7b553b5d09ee55bc7bef242fc9cda38f7e046af21417ab97f9da4b5-excerpt-2@1`

一手材料：

- google-research/harness2: Recursive Agent Harnessing for an Open World · Google Research · [原站](https://github.com/google-research/harness2) · [主体档案：Google Research](../entities/labs/Google%20Research.md) · [本地原件](../../../raw/7b3d49841768a1c6700dc59a99c510ae859d0c6d2c6737ba521b72db040d6f92)
  材料版本 `digest-material-7b3d49841768a1c6700dc59a99c510ae859d0c6d2c6737ba521b72db040d6f92@1`；获取方式 `http_full_text`。
  > contrasts between executions, without ground-truth feedback. — 原文提取
  > task-level recursion budget brings further gains. — 原文提取
- Harness^2: Recursive Agent Harnessing for an Open World (arXiv:2610.14224) · Google Research · [原站](https://arxiv.org/abs/2610.14224) · [主体档案：Google Research](../entities/labs/Google%20Research.md) / [主体档案：Northwestern University](../entities/labs/Northwestern%20University.md) · [本地原件](../../../raw/269301ae28e35aacd35e0eb0e5d43e86b886cbdcea2e86fc47f28bcf8a9b0015)
  材料版本 `digest-material-269301ae28e35aacd35e0eb0e5d43e86b886cbdcea2e86fc47f28bcf8a9b0015@1`；获取方式 `http_full_text`。
  > Abstract:LLM agents' capabilities depend not only on their underlying models but also on their execution harnesses. Recursive self-improvement (RSI) offers a promising approach to automatically evolve these harnesses. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Harness²: Recursive Agent Harnessing for an Open World (Project Page) · Google Research · [原站](https://harness2.github.io/) · [主体档案：Google Research](../entities/labs/Google%20Research.md) · [本地原件](../../../raw/c954a0f6665105fab4a818931c64f8cddfb0a60924332300f0a4fc0dc62a5272)
  材料版本 `digest-material-c954a0f6665105fab4a818931c64f8cddfb0a60924332300f0a4fc0dc62a5272@1`；获取方式 `http_full_text`。
  > Harness the agent.Then harness its self-improvement. — 原文提取
  > Learn from execution.Then learn from improving it. — 原文提取

归属与范围：已穿透并核验全部三项一手信源（GitHub 仓库 google-research/harness2、arXiv:2610.14224 论文全文及项目主页 harness2.github.io），核对 GitHub API 实时仓库元数据（created\_at=2026-10-06T21:48:11Z，pushed\_at=2026-11-02T02:17:27Z，27,985 Stars，2,793 Forks，Apache 2.0 协议）及论文 Tables 1–7、Appendices B–F 完整消融与失败案例。

来源缺口：

- `not_disclosed`：arXiv:2610.14224 仅在 Figure 6 给出 JobBench 与 WorkBuddy-Bench 的总 Token-得分帕累托对比曲线，未公开单任务平均 Token 耗用量、编辑器与执行器分阶段费用拆账及绝对美元成本；且执行器默认允许外网访问并关闭 Codex 沙盒，作者披露官方验证时 Codex 曾自行下载 JobBench 公开 RUBRICS.json。 [线索](https://arxiv.org/abs/2610.14224)
- `not_disclosed`：公开仓库未提供按日 Star 增长历史序列，外部对「一个月内 25K+ Star」的传播表述缺少逐日快照佐证；截至 2026-12-11 GitHub API 实时查询显示仓库创建于 2026-10-06T21:48:11Z、最近推送于 2026-11-02T02:17:27Z，累计 27,985 Stars 与 2,793 Forks。 [线索](https://github.com/google-research/harness2)

[返回赛道总览](../赛道总览.md#digest-8339b1f6e7b553b5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
