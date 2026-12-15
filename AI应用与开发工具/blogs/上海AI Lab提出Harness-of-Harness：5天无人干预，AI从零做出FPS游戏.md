---
title: "上海AI Lab提出Harness-of-Harness：5天无人干预，AI从零做出FPS游戏"
type: blog_digest
sector: "AI应用与开发工具"
source: "Shanghai Artificial Intelligence Laboratory (arXiv)"
published_at: "2026-10-12"
raw_sha256: "4b5ed331910953c87142a936ddf6ce2e1b9a54579812c92bc2268546262153ed"
material_version: "digest-material-4b5ed331910953c87142a936ddf6ce2e1b9a54579812c92bc2268546262153ed@1"
origin_url: "https://arxiv.org/abs/2609.01481"
trigger_source: "PaperWeekly"
trigger_url: "https://mp.weixin.qq.com/s/wsLcCvkGFISGQA-owigZYQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.9562
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "multi_agent_topology", "pattern_id": "single_thread_write_review", "system": "Harness-of-Harness (HoH)", "entity": "Shanghai AI Lab", "mechanism": "在固定编码底座之上编排 Project Planner、Developer、QA Tester 三角色闭环，单写者边界仅授权 Developer 修改代码，其余两角色保持只读隔离", "metric_or_tradeoff": "三基准三配置 3 轮平均相对提升 52.25%，单项最高 82.86%，但多角色串行调用使单轮耗用增至 2.88M tokens", "source_url": "https://arxiv.org/abs/2609.01481"}, {"layer_id": "verification_gate", "pattern_id": "independent_review_loop", "system": "HoH Independent QA & Shift-Left Loop", "entity": "Shanghai AI Lab", "mechanism": "Developer 编码期运行测试左移边车自检，交付冻结只读快照后由独立 QA Tester 结合黑盒交互渲染与白盒日志检查生成绑定版本的证据包", "metric_or_tradeoff": "移除证据反馈掉 6.28 分、移除计划更新掉 8.13 分；HoH 2 轮(5.67M tokens)得 64.84 分高于 Vanilla 3 轮(6.33M tokens)的 58.24 分", "source_url": "https://arxiv.org/abs/2609.01481"}, {"layer_id": "context_retrieval", "pattern_id": "isolated_clean_context", "system": "HoH Cross-Loop State & Progressive Disclosure", "entity": "Shanghai AI Lab", "mechanism": "跨轮不透传冗长原始轨迹，将工件状态与执行证据持久化至文件系统并建立分类索引，按需渐进披露并支持版本回退恢复", "metric_or_tradeoff": "FrontierSWE 10 轮 Dominance 从第 3 轮 39.33% 升至 72.67%(Vanilla 仅 27.33%)；移除热启动掉 7.85 分且耗时耗量升至 11.12M tokens", "source_url": "https://arxiv.org/abs/2609.01481"}]
---

<a id="digest-4b5ed331910953c8"></a>
# 上海AI Lab提出Harness-of-Harness：5天无人干预，AI从零做出FPS游戏

2026-10-12 · Shanghai Artificial Intelligence Laboratory (arXiv) · 有来源缺口

[本地原件归档](../../../raw/4b5ed331910953c87142a936ddf6ce2e1b9a54579812c92bc2268546262153ed) · 固定材料版本 `digest-material-4b5ed331910953c87142a936ddf6ce2e1b9a54579812c92bc2268546262153ed@1` · [一手原站](https://arxiv.org/abs/2609.01481) · [触发线索（PaperWeekly）](https://mp.weixin.qq.com/s/wsLcCvkGFISGQA-owigZYQ)

### 定义、背景归属与实证边界

- ==Harness-of-Harness（HoH）是什么（定义）==：一种面向长程自主软件开发的元层多 Agent 编排框架，在不修改底层编码 Agent Harness（Codex CLI、OpenCode、Pi Coding Agent）与模型权重的前提下，将开发流程组织为持续迭代的「规划-编码-测试（Project Planner — Developer — QA Tester）」闭环，并在轮次边界显式传递软件工件状态与执行证据状态，以解决多日无人类干预开发中的需求遗忘、功能回归、停滞与过早宣告完成问题。

- 背景与归属：该研究工作由上海人工智能实验室（Shanghai Artificial Intelligence Laboratory）完成，论文《Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement》于 2026 年 9 月 1 日提交至 arXiv（2609.01481），全部 9 位作者署名上海人工智能实验室，闫浩扬（Haoyang Yan，上海人工智能实验室博士生）、Min-Le Su、Hangfan Zhang、Zhanhao Li 为共同第一作者，胡舒悦（Shuyue Hu）等为资深署名作者；官方代码、开发轨迹与演示制品托管于 GitHub（github.com/Flesymeb/HarnessOfHarness）及项目主页（flesymeb.github.io/HarnessOfHarness）。场景与利益相关说明：该成果属于科研机构围绕 Agent Harness 工程协议的基础研究，与同团队此前聚焦修改 Harness 自身规则的 Self-Harness（arXiv:2606.09498）形成路线互补；框架本身保持底座中立，但评测与案例运行依赖外部模型（GPT-5.5、GPT-5.6-Sol、DeepSeek-V4-Pro、MiniMax-M3），Fusepoint 实战额外挂载了 Godot MCP 与美术/UI 技能。

- 实证与边界：在 GameCraft-Bench（分层抽样 45 任务）、FrontierSWE（15 任务：4 Implementation、9 Performance、2 Research）与 ProgramBench 三项基准上，HoH@3 相对各自裸 Harness（Vanilla）取得平均 52.25% 的相对提升，单项最高提升 82.86%（Pi + MiniMax-M3 在 FrontierSWE Dominance 上由 35% 升至 64%）；FrontierSWE 10 轮扩展中，Codex + GPT-5.5（high）的 Dominance 从第 3 轮 39.33% 升至第 10 轮 72.67%（第 9 轮峰值 76.00%，Vanilla 基线 27.33%）；受控预算下，HoH@2（5.67M tokens，64.84 分）优于 3 轮 Vanilla Continuation（6.33M tokens，58.24 分）。实证边界方面，基准实验限于 3–10 轮中等周期，论文未对文件系统渐进披露与专用记忆模块做定量对照消融；5 天 70 轮构建 FPS 游戏 Fusepoint 的多日实测以静态冻结的 PRD 为前提，运行期间人工需介入恢复网络与 API 额度中断，截断至第 70 轮时仍有 16 个遗留 issue 未关闭。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_4b5ed331_fig1.webp)
![触发稿配图](assets/auto_web_4b5ed331_fig2.webp)
![触发稿配图](assets/auto_web_4b5ed331_fig3.webp)
![触发稿配图](assets/auto_web_4b5ed331_fig4.webp)
<!-- primary-visual-gallery:end -->

### 架构机制与五条工程原则
针对长程开发中的需求遗忘、功能回归、开发停滞与提前宣告完成四类失效，HoH 固定模型与底层 Harness，以确定性 Runtime 在共享工作区上顺序调度三角色并严格隔离权限：
- Project Planner（只读）：读取固定 PRD、上一轮执行证据与工件上下文，输出本轮开发文档，明确待修回归、小增量目标及可观测验收条件。
- Developer（唯一写权限）：遵循单写者边界（Single-Writer Boundary）从上一轮工件热启动（Warm-Start）增量编码，并配合测试左移（Shift-Left Testing）边车在改写前后即时复测局部路径。
- QA Tester（只读）：仅评估由 Runtime 冻结的只读快照及基础构建结果，结合黑盒（输入交互、渲染画面）与白盒（源码、配置、日志）检查生成绑定候选版本的证据包，杜绝边测边改。

跨轮仅显式传递两类状态：软件工件状态（Artifact State）保证增量连续，执行证据状态（Execution Evidence State）固化已验证约束与未闭环缺口。为防上下文膨胀，HoH 采用文件系统持久化加分类索引的渐进披露（Progressive Disclosure），并基于 Git 版本历史在严重回归时回退检查点。论文据此总结五条原则：平衡缺陷修复与能力增长、划定小而局部完整的增量、开发自测与独立验收分离、仅约束产出格式而保留模型推理自主权、维护可回退版本历史。

### 基准评测、长程曲线与消融拆解
团队评测了 Codex CLI 0.142.5 + GPT-5.5（high）、OpenCode 1.14.30 + DeepSeek-V4-Pro 与 Pi Coding Agent 0.80.10 + MiniMax-M3 三组配置：

| Harness + 模型配置 | 设定 | GameCraft-Bench Overall | FrontierSWE Dominance | FrontierSWE Reward | ProgramBench Pass Rate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Codex + GPT-5.5 (high) | Vanilla | 49.58 | 44% | 0.31 | 60.41 |
| Codex + GPT-5.5 (high) | HoH@3 | 71.52 (+21.93) | 71% (+27pp) | 0.54 (+0.23) | 66.50 (+6.09) |
| OpenCode + DeepSeek-V4-Pro | Vanilla | 26.90 | 25% | 0.23 | 45.27 |
| OpenCode + DeepSeek-V4-Pro | HoH@3 | 48.98 (+22.08) | 44% (+19pp) | 0.31 (+0.08) | 57.56 (+12.29) |
| Pi + MiniMax-M3 | Vanilla | 42.16 | 35% | 0.26 | 35.83 |
| Pi + MiniMax-M3 | HoH@3 | 58.78 (+16.62) | 64% (+29pp) | 0.55 (+0.29) | 52.68 (+16.85) |

- 跨基线普遍增益与越级反超：最强基线 Codex + GPT-5.5 在 GameCraft-Bench 仍提升 21.93 分至 71.52；较弱的 OpenCode + DeepSeek-V4-Pro 经 3 轮 HoH 后，在 GameCraft-Bench Action/Simulation 子类与 FrontierSWE Performance 上反超 Codex 裸 Harness。GameCraft-Bench 四个子维度全面提升 11.32–34.63 分，定性案例如 Momentum Lab（34.05→70.61）、Kitchen Rush（42.63→73.38）与 Ant Empire（65.52→87.88）。
- 预算对照与消融（GameCraft-Bench 45 任务，Codex + GPT-5.5）：HoH@1/2/3（59.71 / 64.84 / 71.52 分）全面领先 Vanilla Continuation 1/2/3（49.58 / 54.99 / 58.24 分）；相对 Full HoH@3（71.52 分，8.41M tokens），移除计划更新降至 63.39 分（-8.13，7.56M tokens），移除证据反馈降至 65.23 分（-6.28，7.46M tokens），移除热启动降至 63.67 分（-7.85）且耗用升至 11.12M tokens。

本工作台核查：Table 1 中 9 组主测（3 基准 × 3 配置）相对增益算术均值确为 52.25%，峰值 82.86% 来自 Pi + MiniMax-M3 在 FrontierSWE Dominance 的 35%→64%（+29/35）。需注意 FrontierSWE 主表采用跨配置 12 组合对比池（Codex HoH@3 为 71%），而 Figure 5 的 10 轮曲线采用 Codex 自身 11 检查点对比池（HoH@3 为 39.33%），两者分母不同。

### 多日实战 Fusepoint 与工程部署判断
为验证 10 轮之外的稳定性，团队以空工作区和一份静态 PRD（5 分钟单人拆弹任务、依次占领两控制点并拆弹、三战区 3/5/10 共 18 名敌人、成功/引爆双结局）为起点，使用 Codex CLI + GPT-5.6-Sol（high）与 Godot 4.7（挂载 Godot MCP、资产与 UI Skill）连续运行超 5 天至 70 轮。全轨迹累计记录 81 个 issue，关闭 65 个，遗留 16 个未解决，其中 17 个已关闭 issue 因后续修改触发回归被重新打开（前 27 轮搭骨架集中暴雷，28–49 轮扩展与修复并行，49 轮后以收尾修复为主）。仓库随后陆续产出 Roguelite 游戏 Mournlight（2026-09-06）、Focusboard（09-23）、HoH-lite 轻量化实现（09-24）与 Aelor's Adventure（10-19）。

本工作台判断：当底座编码模型跨过基本可用阈值后，长程自主软件开发的最高投入产出比杠杆位于外部组织协议层。HoH@2 以 5.67M tokens 击败 6.33M tokens 的 3 轮 Vanilla 续跑，且 OpenCode 组经编排反超 Codex 裸基线，表明单纯拉长上下文与无约束续跑已触及效率瓶颈，HoH-lite 所代表的「单写者 + 冻结快照 QA + 双状态索引」是工程团队可立即落地的低门槛升级路径。其商业适用边界同样清晰：直接适配具备静态冻结 PRD 与自动化渲染/测试契约的异步绿地项目（游戏原型、独立工具、有完整隐藏测试套的后端模块重建）；对于需求高频变动、依赖跨团队隐性契约且缺乏低误报黑盒探针的企业级存量核心系统，3 轮均耗 8.41M tokens 的成本与多日级周期叠加 21%（17/81）的回归复发率会放大验证失真风险，因此该架构应部署为异步原型与独立子系统生产线。

### 观点
- ==观点==：在基础编码模型跨过可用阈值后，长程自主开发的决定性增量来自外部元编排协议。上海人工智能实验室的 Harness-of-Harness（HoH）在不更改底层 Harness 与模型权重的前提下，通过「单写者开发—冻结快照独立验收—双状态增量规划」在三基准取得 52.25% 平均相对提升，并以更低 Token 消耗击败多轮续跑，确立了元编排协议优先于单纯上下文拉长的工程路线。
- ==观点==：HoH 的商业落地象限严格限定于「需求静态冻结 + 验收信号自动化可观测」的异步绿地构建（游戏原型、独立应用与有完备测试契约的模块重建），定位为异步原型生产线；在企业级存量研发中，黑盒验收探针构建成本与多轮算力开销（3 轮均耗 8.41M tokens）构成硬约束。
- 可观测推翻条件：① 若在 FrontierSWE 15 项任务或同类长程工程基准上，下一代单线程模型在同等 <=6M tokens 预算下的无外挂续跑（Vanilla Continuation）10 轮 Dominance 与 GameCraft-Bench 总分追平或反超 HoH@3（分差收窄至 3 个百分点以内），则外部元编排协议的架构杠杆判断被证伪；② 若公开后续实测表明 HoH 在动态变更 PRD 的企业级存量代码库中，无需人工定制新验收探针即可将回归重开率从 Fusepoint 的 20.99%（17/81）压低至 5% 以下且单任务总耗用降至 3M tokens 以内，则其仅限静态绿地场景的商业边界判断须修正。

---

## 原文摘录与一手信源存证

> Harness-of-Harness（HoH）是上海人工智能实验室提出的一种自主软件开发框架：不更改 harness 底座，而是把整个开发过程组织成反复执行的「规划-编码-测试」循环。
> — 原文摘录，文字段落 1；证据 `digest-material-4b5ed331910953c87142a936ddf6ce2e1b9a54579812c92bc2268546262153ed-excerpt-1@2`

> 权限切分严格：只有 Developer 具有项目写权限，Planner 与 QA Tester 全程只读；QA Tester 的评估对象是一份冻结的只读快照，从机制上排除了边测试边修改的可能。
> — 原文摘录，文字段落 2；证据 `digest-material-4b5ed331910953c87142a936ddf6ce2e1b9a54579812c92bc2268546262153ed-excerpt-2@2`

一手材料：

- Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement · Shanghai Artificial Intelligence Laboratory (arXiv) · [原站](https://arxiv.org/abs/2609.01481) · [主体档案：Shanghai AI Lab (上海人工智能实验室)](../entities/labs/Shanghai%20AI%20Lab%20%28%E4%B8%8A%E6%B5%B7%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E5%AE%9E%E9%AA%8C%E5%AE%A4%29.md) · [本地原件](../../../raw/ee34a4344e04101f08118c6ea09bac9f1adfa15ceb6edca327bff98ad1a04f4f)
  材料版本 `digest-material-ee34a4344e04101f08118c6ea09bac9f1adfa15ceb6edca327bff98ad1a04f4f@1`；获取方式 `http_full_text`。
  > Abstract:This paper studies autonomous software development, in which LLM-based coding agents transform high-level requirements into complete, functional, and usable software systems without human intervention. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- GitHub - Flesymeb/HarnessOfHarness: Multi-Day Autonomous Software Development with Continual Improvement · Haoyang Yan / Shanghai Artificial Intelligence Laboratory (GitHub) · [原站](https://github.com/Flesymeb/HarnessOfHarness) · [主体档案：Flesymeb (Haoyang Yan)](../entities/people/Flesymeb%20%28Haoyang%20Yan%29.md) · [本地原件](../../../raw/499fbd7e1a21f658595f87bae01cb2e3079c3c42a6fbb7eec1f9001760436b92)
  材料版本 `digest-material-499fbd7e1a21f658595f87bae01cb2e3079c3c42a6fbb7eec1f9001760436b92@1`；获取方式 `http_full_text`。
  > , a lightweight, extensible implementation of HoH's core workflow, is available. — 原文提取
  > , a Todo-list software, has reached a usable state. — 原文提取
- Harness-of-Harness Project Page · Shanghai Artificial Intelligence Laboratory (Project Page) · [原站](https://flesymeb.github.io/HarnessOfHarness) · [主体档案：Flesymeb (Haoyang Yan)](../entities/people/Flesymeb%20%28Haoyang%20Yan%29.md) · [本地原件](../../../raw/722a20ffcddaae6dc8174754b48b762ad913f63ea20cbf45b65c18c404cc8641)
  材料版本 `digest-material-722a20ffcddaae6dc8174754b48b762ad913f63ea20cbf45b65c18c404cc8641@1`；获取方式 `http_full_text`。
  > Harness-of-Harness Harness-of-Harness: Multi-Day Autonomous Software Development with Continual Improvement Haoyang Yan † , Min-Le Su † , Hangfan Zhang † , Zhanhao Li † , Chen Zhang, Shao Zhang, Yang Chen, Lei Bai, and Shuyue Hu † Equal contribution. — 原文提取

归属与范围：已穿透定位一手学术论文 arXiv:2609.01481（2026-09-01 提交）、GitHub 官方仓库 Flesymeb/HarnessOfHarness（含 HoH-lite 与游戏轨迹记录）及项目主页 flesymeb.github.io/HarnessOfHarness。已完成三基准主表、FrontierSWE 10 轮曲线、预算对照与消融实验核查，复算 Table 1 与 Figure 5 间 Dominance 对比池口径差异，并给出明确工程裁决与可检验推翻条件。

来源缺口：

- `not_disclosed`：论文与开源仓库未披露多日案例 Fusepoint（70 轮、Godot 4.7、Codex CLI + GPT-5.6-Sol high）的累计 Token 消耗总量、美元 API 成本及人工恢复网络/额度中断的具体次数。
- `not_applicable`：HoH 采用的文件系统渐进披露（Progressive Disclosure）索引机制未在消融实验中与独立记忆模块做定量对照，其相较常规外部记忆的净增益尚无直接拆解数据；且实验与实战均假设产品需求文档（PRD）全程静态不变。
- `unverified_claim`：实体关系入库跳过 (Haoyang Yan (闫浩扬) --controls\_account--\> Flesymeb (GitHub))：谓词 'controls\_account' 不允许 to 实体类型 'organization'（仅允许 \['account'\]）

[返回赛道总览](../赛道总览.md#digest-4b5ed331910953c8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
