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

- 观点：==上海 AI Lab 的 Harness-of-Harness（HoH）不改模型与外壳，凭三角色权限隔离在三项基准取得 52.25% 平均相对提升==；适用象限限于静态 PRD 绿地项目。
- 定义：Harness-of-Harness（HoH，元外壳编排框架）面向自主软件开发（Autonomous Software Development，大模型无干预产出可用软件），以循环规划—开发—测试驱动持续迭代改进（Continual Improvement，同步修补缺陷与扩展功能）。
- 背景与归属：上海人工智能实验室 2026-09-01 发布 arXiv:2609.01481（共一闫浩扬等，胡舒悦指导），论文演示 MIT、HoH-lite 采用 Apache-2.0 开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1 | Across successive iterations by Harness-of-Harness, the resulting First-Pe…](assets/auto_pdf_4b5ed331_fig1.webp)
![原论文 p.3 · Figure 2 | Two different modes of software development. In human-in-the-loop developm…](assets/auto_pdf_4b5ed331_fig2.webp)
![原论文 p.5 · Figure 3 | Harness-of-Harness overview. HoH repeatedly invokes a Project Planner, Dev…](assets/auto_pdf_4b5ed331_fig3.webp)
![原论文 p.12 · Figure 4 | Vanilla and HoH@3 scores across the four GameCraft-Bench rubric categorie…](assets/auto_pdf_4b5ed331_fig4.webp)
![原论文 p.12 · Figure 5 | FrontierSWE Dominance over 10 loops. Shading shows ±1 SE; the star marks…](assets/auto_pdf_4b5ed331_fig5.webp)
![原论文 p.13 · Figure 6 | Qualitative comparison of final game artifacts produced by Vanilla and Ho…](assets/auto_pdf_4b5ed331_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

底层编码模型跨过单文件门槛后，多日开发暴露两项短板：单轮裸 Harness（Vanilla，如 Codex CLI、OpenCode、Pi）长轮次易上下文腐化且续跑收益钝化；传统多 Agent 允许自测或并发写代码，易掩盖回归并重复造轮子。

团队提出元层协议 Harness-of-Harness（HoH，不改底层权重与外壳）与轻量开源实现 HoH-lite（Apache-2.0 可插拔内核；论文页经 Toggle 开关组件联动 CORE 学术推荐引擎与代码仓）：

- 三角色权限边界：确定性 Runtime 顺序调度 Project Planner（只读，依固定 PRD 与上轮证据规划小增量）、Developer（唯一写权限，热启动上轮工件并测试左移）与 QA Tester（只读，仅验冻结快照与日志生成版本绑定证据包，杜绝边测边改）。
- 双状态与渐进披露：跨轮仅传软件工件与执行证据双状态，借文件系统索引渐进披露，并用 Git 历史在严重回归时回退检查点。

单轮裸 Harness 上下文腐化、自测掩盖回归 → 单写者热启动叠加只读 QA 冻结快照证据闭环 → ==受控预算下 HoH@2（5.67M tokens，64.84 分）击败 3 轮裸续跑（58.24 分）==（失效边界：需求高频变更或缺乏自动化黑盒验证接口时证据闭环失效）。

## 三基准实测、消融与 Fusepoint 五日实战

在 GameCraft-Bench（45 任务）、FrontierSWE（面向前沿软件工程的评测基准，以 Dominance 跨配置胜率计分，15 任务）与 ProgramBench（综合程序构建基准，以平均测试 Pass Rate 计分）上测试三组配置：

| 外壳 + 模型配置 | GameCraft-Bench（裸 / HoH@3） | FrontierSWE（裸 / HoH@3） | ProgramBench（裸 / HoH@3） |
| --- | --- | --- | --- |
| Codex + GPT-5.5 (high) | 49.58 / 71.52（+21.93） | 44% / 71%（+27 pp） | 60.41 / 66.50（+6.09） |
| OpenCode + DeepSeek-V4-Pro | 26.90 / 48.98（+22.08） | 25% / 44%（+19 pp） | 45.27 / 57.56（+12.29） |
| Pi + MiniMax-M3 | 42.16 / 58.78（+16.62） | 35% / 64%（+29 pp，相对 +82.86%） | 35.83 / 52.68（+16.85） |

九组主测平均相对提升 52.25%、峰值 82.86%；FrontierSWE 10 轮扩展中 Codex 组合由第 3 轮 39.33% 升至第 10 轮 72.67%（第 9 轮峰值 76.00%，裸基线 27.33%）。GameCraft-Bench 消融显示，相对 Full HoH@3（71.52 分，8.41M tokens），去计划更新跌至 63.39、去证据反馈跌至 65.23、去热启动跌至 63.67 且耗用飙升至 11.12M tokens。

实战中，HoH 以静态 PRD 驱动 Codex + GPT-5.6-Sol 联动 Godot 4.7，5 天跑 70+ 轮从零构建单人 FPS 游戏 Fusepoint（含完整剧情、机制、美术与音频），记 81 个 issue、闭 65 个、留 16 个，17 项回归重开（20.99%）；并产出 Aelor's Adventure、Mournlight、Focusboard 与 Beaker。

多日迭代易引发历史模块回退 → 引入只读 QA 证据包与热启动状态继承 → ==Fusepoint 70 轮闭 65/81 issue，仍有 20.99% 回归重开率==（边界：8.41M tokens 成本与两成复发率难接管高变动存量系统）。

## 交叉核查与口径边界

| 核查项 | 论文口径 | 一手核查与边界（本工作台核查） |
| --- | --- | --- |
| FrontierSWE 分母 | 主表 Codex 71%，10 轮第 3 轮 39.33% | 本工作台核查 Table 1 与 Fig. 5：前者跨 12 配置池、后者仅比自身 11 检查点池，分母不可混比。 |
| 无人干预与消融 | 宣称 5 天无人干预并含渐进披露 | 本工作台核查：运行中仍需人工恢复网络与 API 中断，遗留 16 个 issue，渐进披露未作定量消融。 |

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
