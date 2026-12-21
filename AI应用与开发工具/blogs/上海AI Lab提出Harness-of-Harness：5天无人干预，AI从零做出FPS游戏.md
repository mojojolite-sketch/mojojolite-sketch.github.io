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

## 观点

- 观点：当基础编码模型跨过可用阈值后，长程自主软件开发的决定性杠杆位于外部元编排协议；上海 AI Lab 的 Harness-of-Harness（HoH）不改动底层 Harness 与权重，凭“单写者开发—冻结快照 QA—双状态增量规划”在三项基准取得 52.25% 平均相对提升，但其商业象限严格限定于静态冻结 PRD 与可自动化验收的异步绿地项目。
- 定义：Harness-of-Harness（HoH）是面向多日无干预开发的元层多 Agent 编排框架，在 Codex CLI、OpenCode 或 Pi Coding Agent 之上循环调度 Planner、Developer 与 QA Tester，显式传递软件工件与执行证据双状态。
- 背景与归属：由上海人工智能实验室发布（`arXiv:2609.01481`，2026-09-01，共同一作闫浩扬、Min-Le Su、Hangfan Zhang、Zhanhao Li，资深作者胡舒悦），代码开源于 `github.com/Flesymeb/HarnessOfHarness`，与同团队 Self-Harness 路线互补。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1 | Across successive iterations by Harness-of-Harness, the resulting First-Pe…](assets/auto_pdf_4b5ed331_fig1.webp)
![原论文 p.3 · Figure 2 | Two different modes of software development. In human-in-the-loop developm…](assets/auto_pdf_4b5ed331_fig2.webp)
![原论文 p.5 · Figure 3 | Harness-of-Harness overview. HoH repeatedly invokes a Project Planner, Dev…](assets/auto_pdf_4b5ed331_fig3.webp)
![原论文 p.12 · Figure 4 | Vanilla and HoH@3 scores across the four GameCraft-Bench rubric categorie…](assets/auto_pdf_4b5ed331_fig4.webp)
![原论文 p.12 · Figure 5 | FrontierSWE Dominance over 10 loops. Shading shows ±1 SE; the star marks…](assets/auto_pdf_4b5ed331_fig5.webp)
![原论文 p.13 · Figure 6 | Qualitative comparison of final game artifacts produced by Vanilla and Ho…](assets/auto_pdf_4b5ed331_fig6.webp)
<!-- primary-visual-gallery:end -->

## 元编排协议与权限隔离机制

- 三角色严苛权限边界：确定性 Runtime 顺序调度三角色——Project Planner（只读）读取固定 PRD 与上轮证据规划小增量目标；Developer（唯一写权限，Single-Writer Boundary）从上轮工件热启动（Warm-Start）并借测试左移（Shift-Left Testing）即时复测。
- 补充细项：QA Tester（只读）仅审查冻结快照与构建产物，结合黑盒交互渲染与白盒源码日志生成版本绑定证据包，杜绝边测边改。
- 双状态传递与防膨胀：跨轮仅传递软件工件状态与执行证据状态，通过文件系统持久化与分类索引做渐进披露（Progressive Disclosure），并依托 Git 版本历史在严重回归时回退检查点，据此沉淀五条原则（修补与增量平衡、局部完整小步推进、自测与独立验收分离、仅约束格式保留推理自主权、可回退历史）。

## 三基准评测、消融与 Fusepoint 五日实战

- 跨配置普遍增益与越级反超：在 GameCraft-Bench（45 任务）、FrontierSWE（15 任务）与 ProgramBench 上，HoH@3 相对裸 Harness（Vanilla）平均相对提升 52.25%，峰值达 82.86%（Pi + MiniMax-M3 在 FrontierSWE Dominance 由 35% 升至 64%）。
- 补充细项：Codex + GPT-5.5（high）在 GameCraft-Bench 由 49.58 升至 71.52，FrontierSWE 10 轮扩展中 Dominance 由第 3 轮 39.33% 升至第 10 轮 72.67%（第 9 轮峰值 76.00%，Vanilla 仅 27.33%）
- 补充细项：较弱的 OpenCode + DeepSeek-V4-Pro 经 HoH@3 后在部分子类反超 Codex 裸基线。
- 预算效率与组件消融：受控预算下，HoH@2（5.67M tokens，64.84 分）击败 3 轮 Vanilla Continuation（6.33M tokens，58.24 分）。
- 补充细项：GameCraft-Bench 消融显示，相对 Full HoH@3（71.52 分，8.41M tokens），移除计划更新跌至 63.39 分、移除证据反馈跌至 65.23 分、移除热启动跌至 63.67 分且耗用飙升至 11.12M tokens。
- 5 天 70 轮 FPS 实战（Fusepoint）：以静态 PRD 驱动 Codex CLI + GPT-5.6-Sol 与 Godot 4.7（挂 Godot MCP 与美术/UI 技能）连续跑 70 轮，累计记录 81 个 issue，关闭 65 个、遗留 16 个，其中 17 个已关闭项因回归重开（复发率 20.99%）；团队随后并产出 Mournlight、Focusboard 与轻量实现 HoH-lite。

## 交叉核查与口径边界

- 本工作台核查论文 Table 1 与 Figure 5：9 组主测相对增益均值确为 52.25%，但 FrontierSWE 主表采用跨配置 12 组合池（Codex HoH@3 为 71%），10 轮曲线采用自身 11 检查点池（39.33%），分母不同不可混比。
- 论文未对渐进披露与专用记忆模块做定量消融；Fusepoint 5 日运行仍需人工恢复网络与 API 额度中断，且 70 轮截断时遗留 16 个未闭环 issue。
- 本工作台推断：HoH-lite 适合即刻落地于需求冻结的异步原型与独立模块生产，但 3 轮 8.41M tokens 成本与 21% 回归重开率使其短期难直接接管需求高频变动的企业存量系统。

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
- `pending_verification`：实体关系入库跳过 (Haoyang Yan (闫浩扬) --controls\_account--\> Flesymeb (GitHub))：谓词 'controls\_account' 不允许 to 实体类型 'organization'（仅允许 \['account'\]）

[返回赛道总览](../赛道总览.md#digest-4b5ed331910953c8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
