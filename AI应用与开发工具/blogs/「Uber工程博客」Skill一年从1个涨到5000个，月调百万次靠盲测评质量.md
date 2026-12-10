---
title: "「Uber工程博客」Skill一年从1个涨到5000个，月调百万次靠盲测评质量"
type: blog_digest
sector: "AI应用与开发工具"
source: "Uber Engineering Blog"
published_at: "2026-11-30"
raw_sha256: "3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5"
material_version: "digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5@1"
origin_url: "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"
trigger_source: "无尽前沿 Endless Frontier"
trigger_url: "https://mp.weixin.qq.com/s/QEk-mVyAdUq_uYo1wLz9KA"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["企业交付、评测与FDE治理"]
topic_confidence: 0.5102
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "code_as_rules_lineage", "system": "Uber Skill Workshop & Git 三层市场", "entity": "Uber", "mechanism": "用单一 Git 仓库与 Domain/Core/Always-on 三层审查收拢 5300 余个技能；以 spec.md 记录意图与工具约束并随模型重编译 SKILL.md，规则沉淀进 Linter 与 OTel 12 项遥测。", "metric_or_tradeoff": "2025-10 至 2026-11 从 1 个增至 5300+ 个技能，2026-10 月调用破百万次；高阶准入降低发布速度。", "source_url": "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"}, {"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "aifx Code Mode 与三段式渐进加载", "entity": "Uber", "mechanism": "SKILL.md 按 100 token 摘要、500 行正文、按需脚本三段加载；禁用 .mcp.json 预灌工具定义，改为脚本经 aifx 网关调工具并将结果落盘文件，或由廉价 Worker 返回有界摘要。", "metric_or_tradeoff": "消除 100+ 工具 5 万至 7 万 token 预载，50 行宽表自估从 140 万降至 900 token；追踪技能成本降 46%，搜索降 32%，部署技能首周无降。", "source_url": "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"}, {"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Uber Skill 5/80/15 轨迹评测与 log-papercut 闭环", "entity": "Uber", "mechanism": "在 Minion/AES/devpods 洁净室跑 5% mock golden、80% 真实轨迹评测与 15% 作者案例，以盲判消融淘汰负收益技能，并用常驻 log-papercut 与 Fawkes 退回 PR 自动收集故障。", "metric_or_tradeoff": "70%–90% 通过率较 100% 绿灯更具信号；数仓技能盲判胜率 87%，缺席时多 13% 调用、6 倍错误、慢 31%；3 个月报数千条修数百个。", "source_url": "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"}]
---

<a id="digest-3242c33cc58f4461"></a>
# 「Uber工程博客」Skill一年从1个涨到5000个，月调百万次靠盲测评质量

2026-11-30 · Uber Engineering Blog · 有来源缺口

[本地原件归档](../../../raw/3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5) · 固定材料版本 `digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5@1` · [一手原站](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) · [触发线索（无尽前沿 Endless Frontier）](https://mp.weixin.qq.com/s/QEk-mVyAdUq_uYo1wLz9KA)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇解析企业级编码代理生态下的 Agent Skills 工程化治理架构——即以声明式 `SKILL.md` 目录与 Git 分层市场统一多代理技能分发，并以自动化轨迹盲测及脚本化网关控制质量退化与上下文成本。
- 背景与归属（口径与利益相关方披露）：一手出处为 Uber Engineering Blog 于 2026 年 11 月 23 日发布的技术长文（作者 Andrew Mager、Jason Varbedian、Uday Kiran Medisetty，汇总 AIFX 等内部团队实践）。该文属企业内部工程平台复盘，带有推广自研工具链的立场，全部数值出自内部遥测与自建评测，未附第三方独立审计。
- 核心实证与边界：实证层面，Uber 技能市场一年间由 1 个增至逾 5,300 个、单月调用破 100 万次；数仓技能缺失时多发 13% 调用与 6 倍错误、挂载后盲判胜率达 87%，Worker 路由与预跑脚本分别降本 46% 与 32%。边界在于：默认 MCP 5–7 万及宽表 140 万→900 token 属内部估算，部署技能首周降本无效，全公司总 Token 账单与低频高危工作流评测精度未披露。

<!-- primary-visual-gallery:begin -->
![原站图表 · Diagram explaining parts of a skill: always loaded, loaded when the skill runs, and load…](assets/auto_web_3242c33c_fig1.webp)
![原站图表 · Agent marketplace skills grew from 200+ in March to 5,300+ by November, showing rapid up…](assets/auto_web_3242c33c_fig2.webp)
![原站图表 · Bar chart showing steady monthly growth in recorded skill invocations from March to Octo…](assets/auto_web_3242c33c_fig3.webp)
![原站图表 · Three-tier marketplace repository structure with plugin layout and four-step pull reques…](assets/auto_web_3242c33c_fig4.webp)
![原站图表 · AIFX command-line tool manages agents, skills, tools, and telemetry with unified sign-in…](assets/auto_web_3242c33c_fig5.webp)
![原站图表 · Configuration layers merge into aifx agent run, generating configs for Claude Code, Code…](assets/auto_web_3242c33c_fig6.webp)
![原站图表 · Workflow diagram showing a skill repository feeding into CLI, sync, and catalog, powerin…](assets/auto_web_3242c33c_fig7.webp)
![原站图表 · Flowchart showing agent hook, usage event, and pipeline leading to usage dashboard, cata…](assets/auto_web_3242c33c_fig8.webp)
![原站图表 · Twelve skill measures: usage, retention, reach, co-use, cost, context, latency, errors…](assets/auto_web_3242c33c_fig9.webp)
![原站图表 · Workflow diagram for skill development: Discover, Review, Improve, and ship through the…](assets/auto_web_3242c33c_fig10.webp)
![原站图表 · Eval suite prompts: 5% golden cases, 80% real prompts, 15% author judged; tested via cle…](assets/auto_web_3242c33c_fig11.webp)
![原站图表 · Bar chart ranking skills by how much they improve answers; document download helps most…](assets/auto_web_3242c33c_fig12.webp)
![原站图表 · Comparison of installed tool server and code mode, showing token usage: 1.4M vs 900 for…](assets/auto_web_3242c33c_fig13.webp)
![原站图表 · Bug report template showing a failed search.py command with expected, actual, and sugges…](assets/auto_web_3242c33c_fig14.webp)
![原站图表 · Workflow diagram showing six steps from reporting a papercut to closing a fix, with arro…](assets/auto_web_3242c33c_fig15.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 三段式按需加载、Git 三层治理与 `aifx` 跨宿主分发

- 开放格式与三段式上下文加载：Uber 将单个 Skill 定义为封装企业原子工作流（如提 PR、查指标库、撰写销售周报、编辑 Linear 工单或全链路根因分析）的磁盘目录，遵循 Agent Skills 开放规范，核心文件 `SKILL.md` 包含名称、描述与指令正文，按三阶段注入代理上下文以控制千级技能库的基础开销：
  1. 始终加载（Always loaded）：仅加载名称与描述（约 100 tokens），供代理判定是否触发该技能；
  2. 运行时加载（Loaded when the skill runs）：技能命中后才读入指令正文（约束在 500 行以内）；
  3. 按需加载（Loaded on demand）：目录内的脚本与参考文档仅在执行到对应步骤时读取。
- 单一 Git 仓库与三层准入阶梯：2025 年 10 月 Uber 内部技能市场仅有 1 个技能，2026 年 3 月增至 200 余个，2026 年 11 月突破 5,300 个（数千名员工参与编写），2026 年 10 月跨 Claude Code、OpenCode、Codex 与自研代理的单月调用量突破 100 万次。为避免多团队碎片化失控，Uber 将全部技能收拢至单一 Git 仓库，依托版本控制天然提供归属人、评审流与变更历史，并按质量门槛划分为三层：
  1. Domain 层：任意业务团队可自主开设分区并指定评审人，经 1 次同伴批准与 1 次 CI 检查即可发布，无需等待中央团队排期；
  2. Core 层：高频通用技能晋升至该层，须通过评测系统与质量/效用检查，由固定团队维护，且平台团队逐条审核所有改动；
  3. Always-on 层：约 100 个基础技能默认向全员开启，覆盖提 PR、代码审查、工具访问、数据分析与对话，确保新入职员工首次启动代理即具备可用能力。层级越高，质量要求越严而发布速度相应放慢。
- `aifx` CLI 与六层配置合并：不同代理客户端对技能的安装路径与配置格式互不兼容。Uber 开发统一命令行工具 `aifx`（如 `aifx plugin add data-analyst` 安装技能包、`aifx skill add analyze` 安装单技能），将统一登录、技能分发、MCP 工具网关连接与可观测性收拢至同一入口。`aifx` 按「公司默认 → 团队/项目组 → 代码仓库 → 工作目录 → 用户个人 → 本地覆盖」六层顺序合并配置（后层只增不删），随后写入各代理原生配置，保证开发者在笔记本端的 Claude Code、OpenAI Codex、OpenCode、Cursor（原文记作 SpaceXSI Cursor）及服务端托管代理间切换时保留一致的技能与权限，并按工程师、数据科学家等角色（personas）预设默认技能集。

#### 2. `OpenTelemetry` 遥测、`Skill Workshop` 规格编译与盲判消融评测

- 无正文采集的 12 项遥测与 `find-skills` 发现：Uber 在代理的 hook 挂载 `OpenTelemetry` 上报机制（会话启动或工具调用时触发，仅记录技能名称、版本及由代理自动触发还是用户手输命令触发，不携带 prompt 原文或文件内容）。基于事件流计算 12 项技能指标：用户数、留存率、覆盖范围、共同使用、成本、上下文占用、延迟、错误、关联工具、版本分布、代理类型与安装量。内部还构建了 `find-skills` 技能，结合评测得分、运行次数形成质量评分，并对接内部上下文图谱（context graph）支持员工查询同事常用但自己未安装的技能。
- `Skill Workshop` 规格编译与 Linter 代码化：面对模型与代理宿主快速迭代导致的提示词漂移，Uber 构建了由插件与 Web 应用组成的 `Skill Workshop`。作者先编写记录稳定意图的 `spec.md`（声明目标产出、必需或禁止的工具动作、适配的模型与代理清单），由 `Skill Workshop` 将其编译为面向特定宿主/模型的 `SKILL.md` 与测试集，并在模型升级时重新编译；同时将研究论文、模型提示指南与翻车经验蒸馏为硬性 Linter 检查项，要求步骤编号且每步单一目标并具备软验证手段、给出具体命令并在进入下一步前校验结果、强制附带「失败现象-对应修法」错误恢复表（明确拒收空泛的「再试一次」）。
- 5/80/15 评测结构、洁净室与非确定性阈值：Uber 建议评测集按 5% golden cases（固定输入输出配合工具 mock）、80% 真实 prompt 轨迹打分（trajectory grading，检验代理是否按正确顺序调用技能/MCP/查表/读 Google Doc/查上下文图谱与翻阅错误恢复表，区别于只看最终文本）、15% 作者人工判定病例配比。全部评测在三类隔离环境并行执行：后台代理平台 Minion、托管代理沙盒 AES 与远程开发机 devpods，专门暴露作者本地笔记本路径、缓存文档或特定 OS 工具依赖。Uber 指出，面向非确定性 LLM，70%–90% 通过率的评测比 100% 全绿更有诊断价值（100% 通过往往意味着评测未能捕捉答案中的实质语义差异）；同时，LLM-as-judge 必须锚定人工标注集，否则裁判易拘泥无关措辞而漏掉格式正确下的严重幻觉。
- 盲判消融（Ablation）：同一批真实 prompt 分别在挂载与剥离目标技能的隔离环境下运行，由盲判对答案优劣二选一（附 95% 置信区间与两次同配置运行差异形成的噪声带）。多数技能提升了成功率并降低耗费，增效最大的是向代理提供其难以自行定位或理解的内部知识（如内部文档下载与数仓查询）技能；相反，随基础模型能力增强，冗长指令反而会拉低表现，因此 Uber 对词句删减同样执行消融以决定技能是否需要精简或退休。以数据仓库查询技能为例，剥离该技能后会话多产生 13% 工具调用、工具错误激增至 6 倍、耗时延长 31%，而保留该技能的答案在盲判对比中胜出率达 87%。

#### 3. 成本核算口径、Code Mode 与四条降本杠杆

- 单次调用成本归因：技能指令与工具返回结果会驻留在上下文窗口并被后续每轮对话重复计费。Uber 通过比较代理周期上报的会话累计花费快照（取技能调用后首次快照减去调用前末次快照）估算单次技能调用成本（含阅读技能、后续轮次及窗口内工具调用），按日汇总后除以其调用次数形成平台效率 KPI。
- Code Mode 与禁用 `.mcp.json`：Uber 借鉴 Cloudflare 提出的 Code Mode 范式，将高频固定步骤从 LLM 上下文中剥离。默认 MCP 配置会在每次请求中灌入全部工具完整描述（超过 100 个工具时，用户在输入首字前即被预载 50,000 至 70,000 tokens 吞噬）；改用 Code Mode 后，脚本经 `aifx` 与内部工具网关发起调用并将原始大结果落盘为文件，代理仅读取所需切片。Uber 自估，同一份 50 行宽表查询的上下文占用由此从约 140 万 tokens 降至约 900 tokens。为防回退，Uber 在所有技能与插件中明文禁止携带 `.mcp.json` 文件。
- 另外三条降本杠杆（逐项实测复核）：
  1. 下沉廉价 Worker 子代理：由主代理派发 Worker 并按任务复杂度指定小模型执行检索，大体积工具结果留在 Worker 上下文内，仅回传有界摘要；某追踪类技能单次成本因此下降 46%（但某部署技能改造首周成本毫无变化，说明降本须逐技能实测验证，不能套用统一假设）；
  2. 加载时预执行脚本：对于结果体积小且每次必用的查询，在技能加载瞬间即运行脚本并将输出直接拼入提示词，省去一轮模型往返；某搜索技能由 4 轮降至 3 轮，平均成本下降 32%；
  3. 剥离主会话轮询：在 Uber 花费最高的 20 个会话中，通知等待轮次一度占总花费约三分之一；9 月 Uber 将 PR 状态轮询迁入运行廉价模型的后台代理，削减主对话重复上下文计费。

#### 4. `log-papercut` 代理自报障飞轮与 `Fawkes` 人类信号闭环

- 常驻技能 `log-papercut`：当模型升级改变指令遵循方式、工具修改参数或宿主改变执行路径时，代理在尝试绕过故障时往往空耗 100 轮上下文。Uber 将 `log-papercut` 设为 Always-on 技能，代理遇到帮助文档与参数校验冲突、失败却返回退出码 0、或应命中却返回空结果等摩擦（papercut）时主动提交结构化报告（记录尝试动作、预期、实际现象与修复建议），并在当次会话同步检索其他代理留下的绕行方案。
- 六步处置流与真实修复案例：所有报告汇总至看板按技能分组，走完「分组 → 分诊 → 根因分析 → 修复 → 评测 → 批准」六步闭环（上线后复测回归方可结单，人工仅在两处关键节点介入）。三个月内代理累计提交数千份报告、修复数百个故障，典型案例包括：并发会话写共享临时文件导致互相篡改 PR commit message、部署技能传秒级时间戳而 API 要求毫秒、配置查询键缺失时静默返回另一属性、PR 技能在无 CI 仓库死等检查并循环 404 直至超时。
- `Fawkes` 人工反馈反哺：在 Uber 自动软件维护工厂 Fawkes 中，代码维护技能自动发起的 PR 若遭遇人工评审反复修改或最终未合入，这些被拦截的 PR 会直接沉淀为技能评测集的负样本用例。

### 横向对比

本工作台核查库内同期收录的多套企业/开源代理工程化方案，Uber 的设计差异体现在平台级跨宿主分发、轨迹消融与单次调用财务归因上：

| 维度 | Uber Agent Skills（aifx / Skill Workshop） | Cursor pstack（/poteto-mode） | Google EGM（elephant-goldfish-model） | tracepress（Noah Ziems） | 
|---|---|---|---|---| 
| 核心定位 | 全公司多宿主技能市场、生命周期编译与成本评测平台 | 单开发者高并发内环编码规范与验证插件 | 规格驱动开发（SDD）与零对话历史隔离评审插件 | 吉字节级 Agent 轨迹/OTLP 语义归因批流分析工具 | 
| 分发与宿主适配 | 单一 Git 仓库 + `aifx` CLI 6 层配置合并，通吃 Claude Code/Codex/OpenCode/Cursor | 经脚本映射至 Cursor 与 Claude Code 双宿主 | 单真源 `skills/` 适配 Claude Code/Codex/Antigravity 等，依赖子代理隔离 | Python 库与 `npx skills` 技能包，读取 Harbor/OTel/Claude/Codex 轨迹 | 
| 质量验证与评测 | 5% golden + 80% 轨迹 + 15% 作者集 + Minion/AES/devpods 洁净室 + 盲判消融 | `/interrogate` 多模型对抗审校 + `/correct` 固化进类型/Lint/CI | 5 阶段 Goldfish 隔离评审与 10 条反谄媚规则（缺定量消融基准） | 层级 `lm_map`/`lm_reduce`/`lm_fold` + GEPA 提示词优化 + Jev 分类门控 | 
| 上下文与成本治理 | 三段式加载 + Code Mode 禁 `.mcp.json` + 廉价 Worker + 加载预跑脚本 | 外环隔离脏上下文，主力绑定高配推理模型（`opus 5.5` `xhigh`） | Elephant/Goldfish 角色隔离上下文，高上下文起草配零历史评审 | 步级压缩 + 磁盘逐调用缓存（仅重算变更上层） | 
| 自愈与闭环机制 | `log-papercut` 代理自动提单 + `Fawkes` 被拒 PR 反哺评测集 | 人工通过 `/correct` 将历史纠偏写入仓库硬规则 | `egm-drift-report` 比对设计规格与源码漂移 | 事后或实时流检测 reward hacking 与死循环并输出预警事件 | 

### 核心观点

- ==观点==：本工作台推断，当企业内部 Agent Skills 跨过千级数量与百万级月调用门槛后，瓶颈已从「能否写出有效提示词」迁移为「跨宿主分发一致性、上下文重复计费与非确定性质量退化」；Uber 的工程解法表明，Agent Skills 不能停留在纯文本文件夹阶段，而必须被当作受版本控制、单次调用成本可归因、且接受消融淘汰的软件资产来运营。具体表现为三条可复用架构规律：其一，用 `spec.md` 编译与 Linter 固化稳定意图，接受旧技能随基础模型升级而「退休」；其二，通过网关脚本（Code Mode）替代默认 `.mcp.json` 预载并剥离主会话轮询，把确定性数据读写移出上下文重算环路；其三，用真实 prompt 轨迹盲判消融（警惕 100% 绿灯幻觉）叠加 `log-papercut` 运行时自报障，使代理集群的试错摩擦直接转化为平台资产。对外部观察者而言，后续验证这套软件工厂经济性的关键锚点在于 Uber 能否公开披露代理工作流全口径 Token 账单占研发总预算比例，以及罕见高风险长尾工作流的轨迹评测准确率。

---

## 原文摘录与一手信源存证

> 2025 年 10 月，Uber 的内部技能市场里躺着 1 个 skill。一年之后，这个数字变成了 5000 多个，写过 skill 的有几千人，agent 在一个月里调用它们超过 100 万次。
> — 原文摘录，文字段落 1；证据 `digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5-excerpt-1@2`

> 分层随之而来。任何团队都能开一个 Domain 区域，自己指定审查人，一次同伴批准加一次 CI 检查就能发布，不必等中央小组。用得广的 skill 升到 Core，被推荐、被测试、由固定团队维护，平台团队审查每一处改动。再往上是 Always-on，约 100 个通用技能默认对所有人开启，新员工第一次打开 agent 就带着能用的工具，覆盖提 PR、代码审查、工具访问、数据分析和对话。质量标准随层级升高，发布速度随之下降。
> — 原文摘录，文字段落 2；证据 `digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5-excerpt-2@2`

一手材料：

- How Uber Evals 1 Million Agent Skill Invocations a Month · Uber · [原站](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) · [主体档案：Uber](../entities/companies/Uber.md) · [本地原件](../../../raw/8f968f423412bfbde7390905f4513e877ea25523e2178b5eb0c9fa9af768c942)
  材料版本 `digest-material-8f968f423412bfbde7390905f4513e877ea25523e2178b5eb0c9fa9af768c942@1`；获取方式 `http_full_text`。
  > The same skill runs in Claude Code™, OpenAI Codex™, OpenCode™, and SpaceXSI Cursor® on a laptop, and in all of our hosted agents. — 原文提取
  > Engineers use them for everything, like root-cause analysis and experiment readouts. Other teams use them to retrieve metrics, prepare draft documentation for review, and help account managers answer merchant support questions. — 原文提取

归属与范围：已穿透抓取 Uber Engineering Blog 一手原文《How Uber Evals 1 Million Agent Skill Invocations a Month》（2026-11-23，Andrew Mager、Jason Varbedian、Uday Kiran Medisetty 联合署名），完整提取三段式加载、Git 三层治理（Domain/Core/Always-on）、aifx 六层配置合并、OpenTelemetry 12 项指标、Skill Workshop 规格编译与 Linter、5/80/15 评测集与 Minion/AES/devpods 洁净室环境、盲判消融、Code Mode 与四条降本杠杆、log-papercut 及 Fawkes 人机闭环；同步补充 Uber、Uber Engineering、三位作者及核心系统（aifx、Skill Workshop、Minion、Fawkes）的本体关系与架构声明（stack\_claims）。文中图表内逐月分柱读数、各技能盲判胜率逐项柱值及企业级总 Token 支出占比等未在正文文本披露项已如实登记为来源缺口。

来源缺口：

- `not_disclosed`：Uber 官方博客正文未披露全公司月度 100 万次以上技能调用对应的绝对 Token 支出总额、各模型与代理宿主（Claude Code / Codex / OpenCode / 自研代理）分拆调用份额，以及罕见高风险工作流评测的量化精度指标。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)
- `unavailable`：原文 Figure 3（2026 年 3–10 月分代理月度调用堆叠柱状图）与 Figure 13（各技能盲判消融胜率排名图）的逐项精确数值嵌于静态栅格图片内，纯文本抓取仅获得图注与正文提及的 87% 数据仓库查询胜率等核心锚点，未获取其余技能逐项百分比读数。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)
- `pending_verification`：原文披露的默认 MCP 预载 50,000–70,000 tokens 及 50 行宽表查询从约 140 万降至约 900 tokens 的对比数据为 Uber 内部估算量级（原文注明 Token counts are our estimates），尚缺受控基准与外部独立复现数据。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)

[返回赛道总览](../赛道总览.md#digest-3242c33cc58f4461) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
