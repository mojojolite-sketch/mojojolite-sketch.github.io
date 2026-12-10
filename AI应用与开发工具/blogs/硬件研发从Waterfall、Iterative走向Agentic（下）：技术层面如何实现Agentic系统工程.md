---
title: "硬件研发从Waterfall、Iterative走向Agentic（下）：技术层面如何实现Agentic系统工程"
type: blog_digest
sector: "AI应用与开发工具"
source: "Flow Engineering 官方文档与产品架构（flowengineering.com）"
published_at: "2026-12-10"
raw_sha256: "1ccff8163f832299d353a768390f0c1f717f6ccaf6c5689e492836db787b5f18"
material_version: "digest-material-1ccff8163f832299d353a768390f0c1f717f6ccaf6c5689e492836db787b5f18@1"
origin_url: "https://www.flowengineering.com/product/agents"
trigger_source: "AIE 加速工业进化"
trigger_url: "https://mp.weixin.qq.com/s/7z5xDM2t6YsF1fvU8FP7Gw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.908
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "code_as_rules_lineage", "system": "Flow Systems Graph & FLOW.md Skills 分层编码", "entity": "Flow Engineering", "mechanism": "以有向系统图谱作单一事实源，并用 Markdown 编码组织规范（FLOW.md 对全项目及 Automations 生效，My FLOW.md 严格隔离至个人对话）", "metric_or_tradeoff": "消除隐性经验依赖并支持 Loaded skill 追溯；但图谱缺失边会直接遮蔽依赖，且需人工维护跨工具同步", "source_url": "https://docs.flowengineering.com/ai-automations/skills.md"}, {"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Flow Branch Automations & Script Gate", "entity": "Flow Engineering", "mechanism": "经外部 Git/Onshape/Slack 事件及 5 分钟轮询触发，AI 仅在独立分支提案，合并硬阻断权（Required to merge）仅开放给确定性 Python Script", "metric_or_tradeoff": "防止未经审批的 AI 改动污染基线；但 Connected tools 外部写动作一旦发出便不可通过分支回滚", "source_url": "https://docs.flowengineering.com/ai-automations/automations.md"}]
---

<a id="digest-1ccff8163f832299"></a>
# 硬件研发从Waterfall、Iterative走向Agentic（下）：技术层面如何实现Agentic系统工程

2026-12-10 · Flow Engineering 官方文档与产品架构（flowengineering.com） · 有来源缺口

[本地原件归档](../../../raw/1ccff8163f832299d353a768390f0c1f717f6ccaf6c5689e492836db787b5f18) · 固定材料版本 `digest-material-1ccff8163f832299d353a768390f0c1f717f6ccaf6c5689e492836db787b5f18@1` · [一手原站](https://www.flowengineering.com/product/agents) · [触发线索（AIE 加速工业进化）](https://mp.weixin.qq.com/s/7z5xDM2t6YsF1fvU8FP7Gw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Agentic 系统工程技术栈（Skills / Automations / Agents / Harness）是什么（核心定义）==：由 [Flow Engineering](../entities/companies/Flow%20Engineering.md) 在 Flow v3 平台及《Agentic Systems Engineering Handbook》中提出的复杂硬件研发工程架构，以连接需求、接口、CAD 几何、代码、测试与合规证据的统一系统图谱（Systems Graph）为单一事实源，把组织规范与行业标准编码为可复用 Markdown Skills，经由外部工具事件与分支状态触发的后台 Automations 调度专业化 Agents（辅以沙盒计算与只读检索子代理），并将所有改动严格隔离在独立分支与人工审批护栏之内，解决现代软件定义硬件跨子系统变更频繁、人工审查带宽不足引发的集成冲突与合规追溯缺口。
- 背景与归属：主线架构、功能细节与安全护栏核自 Flow Engineering 官方技术文档中心（[How Flow uses AI](https://docs.flowengineering.com/core-concepts/ai-automations.md)、[Skills](https://docs.flowengineering.com/ai-automations/skills.md)、[Automations](https://docs.flowengineering.com/ai-automations/automations.md)、[AI, automations, and trust](https://docs.flowengineering.com/ai-automations/ai-automations-and-trust.md)、[Impact analysis](https://docs.flowengineering.com/ai-automations/impact-analysis.md)、[Activity](https://docs.flowengineering.com/ai-automations/activity.md) 与 [The systems graph](https://docs.flowengineering.com/core-concepts/the-systems-graph.md)）、[Flow v3 Agents 产品页](https://www.flowengineering.com/product/agents) 及 CEO [Pari Singh](../entities/people/Pari%20Singh.md) 于 2026 年发布的 [手册官宣文](https://www.flowengineering.com/blog/ai-handbook) 与 [B 轮备忘录](https://www.flowengineering.com/blog/series-b-memo)；部分属于《The Agentic Systems Engineering Handbook》完整版 PDF 内置的方法论细节（如 5 类核心 Agent 分工、测试用例初稿可用率及 Harness 四层与七问成熟度模型），因原版英文 PDF 置于官网工作邮箱表单门禁之后尚未取回（已在文末 `来源缺口` 登记 `unavailable`），正文将官方文档已实证的产品机制与门禁手册尚待复核的概念边界分开标明。口径与利益披露：上述材料均来自商业平台供应商 Flow Engineering 的产品手册与官方文档，核心论述客观上论证「以单一系统图谱和版本化分支为底座」相比外挂聊天助手的不可替代性。
- 核心实证与边界：官方文档与产品页已直接核实的工程参数包括：Skills 采用纯文本 Markdown 分层作用域（`FLOW.md` 与 `Organizational Skills` 对全项目和后台自动化生效，个人 `My FLOW.md` 严格排除在自动化之外）；Automations 支持 7 类触发器且单个自动化最多挂载 20 个触发器，内部项目变更轮询周期为 5 分钟，合并阻断门禁（Required to merge）仅限确定性 Python Script；对话问答在遭遇人工确认挂起超过 2 分钟后会自动跳过阻塞分支并续跑非依赖任务；客户侧已披露 Rivian 在 7 个月内扩展至 1,500 名工程师且每周产生数百万次 API 调用（另有 Anduril、Joby Aviation、RV Tech、Stoke Space 等采用）。实证缺口在于：（1）英文版手册 PDF 受表单门禁限制（`unavailable`），手册节选提及的测试用例初稿 70% 可用率、30 页以上规范文档及 12 步错误累积经验值尚缺原版 PDF 逐字对照；（2）官方未公开真实产线中的 Agent 误报率、平均检测时间（MTTD）及对照实验周期缩减实测数据（`not_disclosed`）。

### 一、核心机制与关键数据

#### 1. Systems Graph：以所有权与跨层关联取代文件树

- 跨子系统依赖显式化：据官方 [The systems graph 文档](https://docs.flowengineering.com/core-concepts/the-systems-graph.md)，物理系统的研发产物涵盖产品拆解、接口、需求、分析、测试、零件、风险与设计决策。Flow 将全部对象抽象为带所有权（Owner）的条目（items）及有向关系（relationships），在层级分解之外显式表达跨子系统横向耦合（例如电动自行车的续航目标同时依赖电池包容量与中置电机效率，分属不同系统与负责人）。
- 单一事实源的多视图投影：系统分析师、子系统负责人与项目主管分别通过 Table（批量编辑与跨分支对比）、Tree（层级拆解）、Reader（文档阅读批注）与 Diagram（架构连线图）查看同一底层图谱，任意视图的改动直接作用于同一实体；这一结构决定了 AI Agent 读取的是结构化依赖关系与最新验证证据（若图谱中缺失连线，Agent 与工程师同样无法推导影响边界）。

#### 2. Skills：把组织标准与合规知识编码为可组合函数

- 作用域隔离与免代码编排：据官方 [Skills 文档](https://docs.flowengineering.com/ai-automations/skills.md) 与 [Agents 产品页](https://www.flowengineering.com/product/agents)，Skills 是以纯文本 Markdown 编写的可复用指令库，用来固化团队的命名约定、审查清单元与行业监管要求（如汽车功能安全 ISO 26262、航空软件 DO-178C、欧洲空间系统 ECSS 及军用标准 MIL-STD）。Flow 将规则拆分为两层作用域：

| 规则作用域 | 适用对象 | 典型用途与边界约束 |
| :--- | :--- | :--- |
| 组织级（`Organizational Skills` 与 `FLOW.md`） | 项目内所有成员的对话及后台 `Automations` | 仅项目管理员可建可改；涵盖接口参数一致性核查、验证覆盖率审计、`The system shall…` 标准句式改写；新建衍生项目时自动继承组织级 Skills |
| 个人级（`Personal Skills` 与 `My FLOW.md`） | 仅限创建者本人对话及其委派的子代理 | 严格排除在后台 `Automations` 之外，不随账号跨项目迁移，变更记入个人日志（Personal Log）；即便与组织级同名也不会相互覆盖 |

- 可审计执行与防错误累积原则：在对话面板中，每次调用技能都会显示 `Loaded skill` 折叠步骤以确认实际加载版本；将标准沉淀在单一 `Organizational Skill` 中更新，即可让所有下游 Agents 与 Automations 同步生效（避免在多个独立提示词中散落规则导致漂移）。由于多步 Agent 在长链路中存在前序微偏差向后放大的风险（门禁手册框架亦提出先打磨单点可测的 Skills、观察失败归因并校准，再串联为多步 Agent 的递进原则），`Skill` 本身只附加指令、不额外授予数据修改权限（权限始终受限于执行人或自动化运行身份）。

#### 3. Agents 与沙盒工具链：专业化分工、子代理检索与代码级算术

- 官方产品化核心代理矩阵：在 [Flow v3 Agents 产品页](https://www.flowengineering.com/product/agents) 中，官方展示了三大核心代理及自定义扩展能力（对照门禁手册中归纳的五大工程环节——需求质量检查、测试用例生成、安全与合规差距核查、变更影响分析、需求对齐设计——完整手册中“初稿测试用例约 70% 可用率”及“12 步错误累积”经验口径尚待取回英文 PDF 原件核对）：
  1. Impact Analysis Agent（影响分析代理）：在分支合并前沿 Systems Graph 追踪变更对下游需求、接口、测试与预算的波及树（如将电机峰值扭矩需求由 380 Nm 调升至 420 Nm 时，自动标出子需求与电机壳体冷却水道/定子孔径变更需求），输出 `Severe impact`（需更新）与 `Moderate impact`（知情评估）分级列表；该功能当前处于 Beta 状态，默认关闭需组织管理员显式启用。
  2. Mass, Cost and Power Budget Agent（质量/成本/功耗预算代理）：在电源或部件修订提交后自动核算全系统克数、瓦特与美元余量（例如捕获 180 g 增重导致系统余量跌破预警阈值）。
  3. Safety + Regulatory Compliance Agent（安全与法规合规代理）：加载合规 Skills 逐条核查需求、验证方法与证据缺口，并按安全完整性等级（如最高 ASIL 级别）排出风险优先级，供合规专家优先处理可能导致认证失败的关键缺口（避免淹没在全量人工抽检中）。
  4. 跨工具双向对齐（Meet engineers in their tools）：官方 [How Flow uses AI 文档](https://docs.flowengineering.com/core-concepts/ai-automations.md) 披露了具体工程闭环——当 BMS 固件工程师在 GitHub 提交 PR 修改电池充电温度上限时，Flow 代理直接在 PR 内比对需求项 `Battery Thermal Limits` 并标出冲突与缺失追溯链，同时自动指派固件负责人与电池系统工程师双方协审。
- 沙盒计算与上下文防膨胀机制：官网披露 Flow 为 Agents 配备了多项工程基础设施以克服通用大模型短板：
  - Pyodide 浏览器沙盒 Python 执行：代理把质量汇总（mass roll-ups）、公差叠加（tolerance stack-ups）与单位换算交给沙盒内的确定性 Python 运行，再将计算结果回注推理轨迹。
  - Finder 只读检索子代理：在大型项目中负责划定子树范围的只读检索，返回有界定位结果而不污染主代理上下文；大任务拆分的子代理各自保留独立 Transcript。
  - 模型按会话路由：对话顶部支持直接切换 Claude、GPT 或 Grok（或预设 `Auto` / `Fast` / `Fastest`），适应不同推理深度与延迟要求。
  - 默认只读与写入 Opt-in：写入、建实体与开单等工具默认关闭，须由管理员显式勾选启用。

#### 4. Automations：7 类实时触发器与确定性 Script 合并门禁

- 从按需聊天转向事件驱动背景巡检：据官方 [Automations 文档](https://docs.flowengineering.com/ai-automations/automations.md) 与 [Automations API 概览](https://docs.flowengineering.com/api/automations/overview.md)，后台自动化用于消除工程师在阶段关口（如 PDR、CDR）集中补作业的滞后性，支持 7 类触发器（单个自动化最多配置 20 个顺序触发器）：
  1. 外部工具事件：实时订阅 Slack 提及、GitHub/GitLab/Bitbucket PR 开启或合并、Onshape CAD 模型变更事件（B 轮备忘录进一步指出整体监听范围涵盖 CAD、Git、Simulations 与 Docs）。
  2. 分支进入审查（`Branch is reviewed` / 变更请求审查）：分支开启 Review 时自动触发，默认以 `Plan before executing` 模式运行，所提变更须在 Review 页人工批复后才落盘。
  3. 项目变更轮询（`When the project changes`）：Flow 每 5 分钟扫描一次存在新增编辑或评论的分支并启动单次运行（自动化自身写入的变更不会触发死循环）。
  4. 定时计划（`On a schedule`）、菜单手动触发（分支或条目右键菜单）、文档导入完成（`Document import finishes`）以及自定义 Webhook / API Endpoint。
- Agent 与确定性 Script 的权力边界：在 Automations 编辑器中，每条规则可切换 `Agent`（自然语言指令）或 `Script`（严格按代码执行的 Python 脚本）模式。官方明确规定，唯有在分支审查中以只读检查运行的确定性 `Script` 允许勾选 `Required to merge` 并硬性阻断分支合并，AI Agent 本身不得直接充当不可绕过的合并阻断器，以防止模型波动锁死研发流水线。同时自动化支持 `Suggest only`（零修改，仅在目标条目挂建议评论与 Findings）以及指定写入专用分支（`Runs write to`）。

#### 5. Harness 架构、权限护栏与可审计运维闭环

- 分支隔离与三级授权体系：据官方 [AI, automations, and trust 文档](https://docs.flowengineering.com/ai-automations/ai-automations-and-trust.md)，AI 对项目数据的一切修改均在独立分支（如 `auto/spec-v5`、`auto/arp-rev-b`、`auto/cooling-loop`）中完成，主干基线在人类审查批准合并前保持锁定。对话端提供三档授权模式：`Ask first`（默认，先展示执行计划再确认）、`Auto-accept`（跳过计划确认但涉及管理员操作仍需确认，管理员可全局关闭）与 `Super user`（仅限项目管理员，单轮授权生效，保护/解保护分支仍须逐项弹窗确认）。
- 可观测性与外部动作不可逆警告：Flow 在 `Settings → AI → Activity Log` 统一追踪所有后台运行状态（`Queued` / `Running` / `Completed` / `Crashed` / `Cancelled`）与外部事件状态（`Received` / `Matched` / `Ignored` / `Rejected` / `Failed` / `Sent`），Slack 消息与 GitHub PR 评论末尾均附带直达对应运行会话的溯源链接；针对 `Suggest only` 或巡检发现的异常，系统在 `Findings` 面板按 `Open` / `Dismissed` / `Resolved` 三态去重跟踪。官方文档同时给出重要安全提醒：`Branches do not reverse` 外部工具已经发生的写动作（例如已向 Slack 发送的通知或向 GitHub 提交的评论），因此连接外部工具的自动化须严控写入权限。
- 手册门禁待核验框架（Harness 四层与三阶段演进）：结合前篇已定位的 [《Agentic系统工程手册》导论](https://www.flowengineering.com/blog/ai-handbook) 主线框架，Flow 将上述「以系统记录为中枢、Skills 为共享指令库、Agents 执行推理、Automations 接入外部事件」的整体外围环境定义为 Harness，并将其拆解为上下文层、指令层、连接层与护栏层四层架构及 7 项诊断自检（例如不提示所属项目能否识别上下文、AI 写入是否与人工修改在版本历史中可区分、低置信度是否拦截输出、6 个月前结果能否确定性回放、报错能否定位到具体的 Skill/标准/触发器及具体层级），同时提出「单技能最小端到端 Harness → 深化四层权限与可观测性 → 事件驱动全面展开」三阶段演进路径（该部分详细条款与度量定义待取回门禁英文手册 PDF 后二次核验）。

### 二、同赛道工程实现横向对比

- 对比软件工程领域的 Skill 规模化治理（[Uber Engineering Agent Skills](%E3%80%8CUber%E5%B7%A5%E7%A8%8B%E5%8D%9A%E5%AE%A2%E3%80%8DSkill%E4%B8%80%E5%B9%B4%E4%BB%8E1%E4%B8%AA%E6%B6%A8%E5%88%B05000%E4%B8%AA%EF%BC%8C%E6%9C%88%E8%B0%83%E7%99%BE%E4%B8%87%E6%AC%A1%E9%9D%A0%E7%9B%B2%E6%B5%8B%E8%AF%84%E8%B4%A8%E9%87%8F.md)）：Uber 在软件研发场景一年内将 `SKILL.md` 扩至 5,300 余个、月调用破百万次，依靠 100 token 摘要 / 500 行正文 / 按需脚本的三段加载、aifx Code Mode 脚本封装工具调用及 5%/80%/15% 盲判轨迹评测（锁定 70%–90% 通过率窗口）防退化；而 Flow Engineering 面对的物理研发场景容错率极低且合规受强监管（ISO 26262 / DO-178C），选择以强类型 Systems Graph 替代扁平文件目录作上下文底座，在 `FLOW.md` 与 `My FLOW.md` 间切断个人规则向后台自动化的污染路径，并通过分支隔离与确定性 Python Script 合并门禁替代纯盲判抽检。
- 对比仿真软件单点嵌入与物理 AI 求解器（[Siemens Simcenter STAR-CCM+ 2612](%E8%A5%BF%E9%97%A8%E5%AD%90%E6%9C%80%E6%96%B0%E5%8F%91%E5%B8%83%EF%BC%9A%E5%B7%A5%E4%B8%9A%E8%BD%AF%E4%BB%B6%E8%B7%91%E6%AD%A5%E8%BF%9B%E5%85%A5Agent%E6%97%B6%E4%BB%A3.md) 与 [NVIDIA CANTO](NVIDIA%E6%96%B0%E6%A8%A1%E5%9E%8B%E6%9E%B6%E6%9E%84CANTO%EF%BC%9A%E8%B7%B3%E8%BF%87%E6%A0%BC%E5%BC%8F%E8%BD%AC%E6%8D%A2%EF%BC%8C%E7%9B%B4%E6%8E%A5%E5%9F%BA%E4%BA%8E%E5%8F%AF%E7%BC%96%E8%BE%91CAD%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C.md)）：Siemens STAR-CCM+ 2612 在 CFD 求解器内部原生暴露 MCP Server 以供外部 SaaS 读写单算例物理配置，NVIDIA CANTO 直接读取 NURBS 参数化曲面跳过网格划分加速气动仿真；两者均聚焦单物理域/单工具内部加速，而 Flow Engineering 承接 [5 级成熟度模型前篇](%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%AD%EF%BC%89%EF%BC%9AAgentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B5%E7%BA%A7%E6%88%90%E7%86%9F%E5%BA%A6%E6%A8%A1%E5%9E%8B.md) 的上位协调栈，横跨 GitHub/Onshape/需求/测试/法规文档订阅变更事件，承接跨部门「设计变更→影响面判定→分支审批」的 ALM/MBSE 协调工作。

### 核心观点

- ==观点==：本工作台核查 Flow Engineering 官方文档（`docs.flowengineering.com`）与 Flow v3 产品架构认为，工业级 Agentic 系统工程落地的关键在于「确定性图谱底座 + 受限作用域 Markdown Skills + 分支隔离与脚本硬门禁」的协同约束，尤其将合并阻断权（`Required to merge`）严格限定给确定性 Python Script 而把 AI Agent 限制在分支提案、Findings 告警与沙盒数值校核之内，给出了一套兼具可审计性与工程安全性的落地解法；但该架构的有效性高度依赖 Systems Graph 中人工或自动维护的关联边完整性（缺失连线即形成检测盲区），且官方目前尚未披露生产环境的真实误报率、MTTD 与全流程交付周期对照指标，其大规模替换传统 ALM/PLM 工具链的 ROI 仍待更多产线实证。

---

## 原文摘录与一手信源存证

> Skills是一个可复用的上下文库，将组织的工作方式编码成AI 可以在每一次交互中一致应用的形式。软件工程中的类比很有用：将Skills视为代码库中的函数。它们小巧、可组合且可测试。
> — 原文摘录，文字段落 1；证据 `digest-material-1ccff8163f832299d353a768390f0c1f717f6ccaf6c5689e492836db787b5f18-excerpt-1@2`

> Harness是以系统记录（System of Record）为中心的生态系统。从架构角度看：系统记录位于中心，围绕它的是5个Agents（需求质量检查器、测试用例生成器、合规检查器、影响分析、设计到需求对齐），在这些Agents外围的是Automation（由 Git、CAD、里程碑、需求变更触发）。Skills作为任何Agents或Automation均可调用的共享库存在
> — 原文摘录，文字段落 2；证据 `digest-material-1ccff8163f832299d353a768390f0c1f717f6ccaf6c5689e492836db787b5f18-excerpt-2@2`

一手材料：

- Agents — Your team, scaled by a fleet of agents · Flow Engineering · [原站](https://www.flowengineering.com/product/agents) · [主体档案：Flow Engineering](../entities/companies/Flow%20Engineering.md) · [本地原件](../../../raw/b3e3eed1931f0acd2ed8c0e407f2725e9ee8fbdfa522ee7e8f6b5cb0e8c55060)
  材料版本 `digest-material-b3e3eed1931f0acd2ed8c0e407f2725e9ee8fbdfa522ee7e8f6b5cb0e8c55060@1`；获取方式 `http_full_text`。
  > Agents monitor changes, trace impact, catch conflicts, and execute analysis continuously across your program. Your team spends its time solving engineering problems instead of maintaining engineering data. — 原文提取
  > The Flow systems graph with the Agent panel executing a torque-requirement change, updating downstream requirements and regenerating the motor housing CAD. — 原文提取
- How Flow uses AI · Flow Engineering · [原站](https://docs.flowengineering.com/core-concepts/ai-automations.md) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/c65c35a46244247133604de6d7fb8f5d8af7964064d96ada60204134dbe96aa5)
  材料版本 `digest-material-c65c35a46244247133604de6d7fb8f5d8af7964064d96ada60204134dbe96aa5@1`；获取方式 `http_full_text`。
  > \> Agents use the systems graph as context, meet engineers in their own tools, and leave decisions with the owners. — 原文提取
  > Engineering work mixes judgment with legwork. Before an engineer can answer whether a change is safe, they collect the related items, check who owns them, and find the latest evidence. — 原文提取
- Skills · Flow Engineering · [原站](https://docs.flowengineering.com/ai-automations/skills.md) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/9934d74a06889a90044b6c0085d45ca951699891645fbbc47f697ce395232870)
  材料版本 `digest-material-9934d74a06889a90044b6c0085d45ca951699891645fbbc47f697ce395232870@1`；获取方式 `http_full_text`。
  > \> Instructions the agent loads on request, shared with your project or kept to yourself. — 原文提取
  > A skill saves how your team does a recurring task, so the agent applies the same method every time, in chat and in automations. Use \*\*FLOW\\.md\*\* for broad project rules and skills for specific methods. — 原文提取
- Automations · Flow Engineering · [原站](https://docs.flowengineering.com/ai-automations/automations.md) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/5a9b1c9cf68b152ce3aac30b2f7ee53aaf559c16fc75acf31a483f3acab7a081)
  材料版本 `digest-material-5a9b1c9cf68b152ce3aac30b2f7ee53aaf559c16fc75acf31a483f3acab7a081@1`；获取方式 `http_full_text`。
  > \> Run saved instructions or scripts in the background, on a schedule, or when something happens. — 原文提取
  > Automations are agents that work in the background. — 原文提取
- AI, automations, and trust · Flow Engineering · [原站](https://docs.flowengineering.com/ai-automations/ai-automations-and-trust.md) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/783bca3c93f94489064693473d57c5e50e20ff564db528585b6633cd020f0cd9)
  材料版本 `digest-material-783bca3c93f94489064693473d57c5e50e20ff564db528585b6633cd020f0cd9@1`；获取方式 `http_full_text`。
  > \> Choose how much the agent may do on its own, approve what it proposes, and trace what it read, did, and changed. — 原文提取
  > Flow's agent reads the same source of truth your team does: the items in the project, how they connect, who owns them, and their history. — 原文提取
- Impact analysis · Flow Engineering · [原站](https://docs.flowengineering.com/ai-automations/impact-analysis.md) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/ebfc41f437de157d43f86ef2be99601a52e03847d2300f1e6f7bbf99115af450)
  材料版本 `digest-material-ebfc41f437de157d43f86ef2be99601a52e03847d2300f1e6f7bbf99115af450@1`；获取方式 `http_full_text`。
  > \> Find the connected items a branch's changes affect before you merge. — 原文提取
  > Impact analysis follows a branch's changes through the systems graph and flags connected items that may need to change too, so a proposal shows its consequences before anyone merges it. — 原文提取
- Activity · Flow Engineering · [原站](https://docs.flowengineering.com/ai-automations/activity.md) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/04ae552d6d5540bac2350411e4f5197b6d94592bbd488079b02f20335fde1519)
  材料版本 `digest-material-04ae552d6d5540bac2350411e4f5197b6d94592bbd488079b02f20335fde1519@1`；获取方式 `http_full_text`。
  > \> Trace automation runs and connected-tool events from trigger to result, and review the findings they raise. — 原文提取
  > The Activity Log shows the work automations do in the background and the events exchanged with connected tools: what came in, what ran, and what the agent did back in those tools. — 原文提取
- Letter from Pari: Hardware's AI Moment Has Arrived · Flow Engineering · [原站](https://www.flowengineering.com/blog/series-b-memo) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d40fe4e2f3e994cacd266ab2235f85c574aaf55e66ad7da565d2f593d125db7d)
  材料版本 `digest-material-d40fe4e2f3e994cacd266ab2235f85c574aaf55e66ad7da565d2f593d125db7d@1`；获取方式 `http_full_text`。
  > Today we're announcing that Flow has raised a \$50M Series B at a \$750M valuation, co-led by Antonio Gracias (Valor Equity Partners) and Gavin Baker (Atreides Management). — 原文提取
  > Sequoia Capital, who led our Series A, is doubling down in this round, along with Roelof Botha personally. — 原文提取
- Waterfall → Iterative → Agentic: Our new handbook on Agentic Systems Engineering · Flow Engineering · [原站](https://www.flowengineering.com/blog/ai-handbook) · [主体档案：Flow Engineering](../entities/companies/Flow%20Engineering.md) · [本地原件](../../../raw/746f41dbc59f30d9d78cfd33c7445d209e90b9db41a0d1feb48b755f1a83f21f)
  材料版本 `digest-material-746f41dbc59f30d9d78cfd33c7445d209e90b9db41a0d1feb48b755f1a83f21f@1`；获取方式 `http_full_text`。
  > Every generation of hardware has broken the methodology that worked for the last one. — 原文提取
  > Every generation of hardware has demanded a new way of working. — 原文提取

归属与范围：已穿透至 Flow Engineering 官方产品页（flowengineering.com/product/agents）、官方文档中心（docs.flowengineering.com：ai-automations、skills、automations、ai-automations-and-trust、impact-analysis、activity、the-systems-graph）及官方博文（blog/ai-handbook、blog/series-b-memo），核实 Skills（FLOW.md / My FLOW.md）、Automations 7 类触发器与 Script 合并门禁、分支隔离审批、Pyodide 沙盒 Python 执行、Finder 只读检索子代理、Activity Log 追踪与 Findings 机制；与工作区既有前篇（中）交叉链接。完整版《The Agentic Systems Engineering Handbook》PDF 仍处于官网邮箱表单门禁后（unavailable），手册中涉及 5 类核心 Agent 枚举、70% 测试用例初稿可用率、12 步错误累积与 Harness 4 层/7 问成熟度测试及 3 阶段推进路线已在 gaps 显式登记待原件核验；生产环境误报率、平均检测时间（MTTD）与端到端周期缩短实测对照数据未公开（not\_disclosed）。

来源缺口：

- `unavailable`：Flow Engineering 官网 blog/ai-handbook 页面将《The Agentic Systems Engineering Handbook》完整版 PDF 置于工作邮箱表单门禁之后，尚未公开无门禁直链；文中涉及的 5 类核心 Agent 完整枚举、测试用例约 70% 初稿可用率、12 步错误累积示例、Harness 四层抽象与七问成熟度诊断清单及三阶段实施路线尚待取回原版英文 PDF 后逐字复核。 [线索](https://www.flowengineering.com/blog/ai-handbook)
- `not_disclosed`：Flow Engineering 官方文档、产品页与 B 轮公告均未披露生产客户（Rivian、Anduril、Joby Aviation、RV Tech、Stoke Space 等）在真实产线上的 Agent 误报率、平均检测时间（MTTD）、AI 变更采纳率或对比传统 ALM/PLM 流程的端到端交付周期量化对照实验数据。 [线索](https://www.flowengineering.com/product/agents)

[返回赛道总览](../赛道总览.md#digest-1ccff8163f832299) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
