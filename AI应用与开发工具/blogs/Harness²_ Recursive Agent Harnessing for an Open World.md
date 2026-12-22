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

## 观点

- 观点：==Harness² 锁死模型权重，靠无真值对比与经验库在线进化 8 类执行壳，三基准全线超越静态基线==；但主表含强模型外置编辑器红利，多倍采样更适高客单异步任务。
- 定义：面向开放世界的双层递归执行壳进化框架，在线修改 8 类运行时文件组件。
- 背景与归属：西北大学与 Google Cloud AI Research 2026-10-09 发布 arXiv:2610.14224（Apache 2.0）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1 | Overall performance. Left: WorkBuddy-Bench by domain for Gemini 3.5 Flash…](assets/auto_pdf_8339b1f6_fig1.webp)
![原论文 p.3 · Figure 2 | The eight harness components in Harness2, grouped by their role in the run…](assets/auto_pdf_8339b1f6_fig2.webp)
![原论文 p.5 · Figure 3 | The Harness2 pipeline. Task-level recursion proposes invariant and domain…](assets/auto_pdf_8339b1f6_fig3.webp)
![原论文 p.6 · Figure 4 | Two forms of task-level recursion. (a) Parallel recursion probes multiple…](assets/auto_pdf_8339b1f6_fig4.webp)
![原论文 p.9 · Figure 5 | Effect of task-level recursion. Performance comparison on WB-code and WB-o…](assets/auto_pdf_8339b1f6_fig5.webp)
![原论文 p.10 · Figure 6 | Compute–performance trade-off on JobBench and WorkBuddy-Bench.](assets/auto_pdf_8339b1f6_fig6.webp)
![原论文 p.11 · Figure 7 | Harnessing-level recursion. Left: direct refinement with the improvement…](assets/auto_pdf_8339b1f6_fig7.webp)
![原论文 p.11 · Figure 8 | Same model as executor and editor. Base harness versus Harness2 with Open…](assets/auto_pdf_8339b1f6_fig8.webp)
![原论文 p.12 · Figure 9 | Case study on JobBench. Left: the task and the two failure modes from the…](assets/auto_pdf_8339b1f6_fig9.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

智能体在开放世界的能力上限既取决于模型，也受限于外围执行壳。传统递归自我改进面临两重硬伤：测试时遇未见任务缺真值评分器、易盲改跑偏；且单次调优绑定当前任务、难跨场景复用。论文由此提出 Agent Harnessing（指围绕冻结模型系统优化执行壳组件的工程过程，简称 Harnessing，主页亦作 RECURSIVE AGENT HARNESSING，即递归式执行壳进化）。

- 基线局限：综合基准 WorkBuddy（指 40 代码、35 网页、25 办公的 WorkBuddy-Bench，大标题 WORKBUDDY，即职场评测）上，Base 72.4、ReasoningBank 73.4、Harness Scaling 75.3、Meta-Harness 76.4 偏离前沿；法律 LAB（指 100 题留出集、限 200 轮/3,600 秒）与 34 题 JobBench 亦频发报错。

开放世界新任务缺乏真值验证器 → 离线 Meta-Harness 与单任务试错在盲改中浪费算力且难复用 → ==Harness² 单步即把三基准工具报错率压降 37.5%、36.8% 与 20.0%==（失效边界：需跑参考、2k 探测与组合采样，不适低延迟对话）。

## 双层递归机制与三基准实测

Harness² 暴露 8 类可编辑文件：上下文层（`systemprompt.md`、`guardrails.md`、`LongTermMEMORY.md`、`skills/<n>/SKILL.md`）、工具层（`tool_guidance.md`、`scripts/<name>.py`）、委派层（`sub_agents/<n>/AGENT.md`）与中间件层（`plugin/<name>.ts`）。兼容 OpenCode 与 Codex（`--substrate cx` 映射 `AGENTS.md`），运行于 Linux、Python 3.12+、uv 与 Vertex AI（LAB 需 Pandoc/Poppler，WorkBuddy 需 Docker）。

- 任务级递归：新任务从 `H0` 跑参考轨迹，不变性与领域特定双路编辑器执行 Propose（指基于参考轨迹提出候选执行壳改动的第一步），并发探测行为差异后由 Composer 拼装 `H*`；支持 `--k 1`、`parallel` 与 `sequential`。
- 元层经验库：任务结束后 Reflect 仅将有对比证据支撑的改动写入分领域 Improvement Library（含可执行文件树与 `EXPERIENCE.md`）。

| 方法（Gemini 3.5 Flash / OpenCode） | Code | Web | Office | WorkBuddy 均值 |
| --- | --- | --- | --- | --- |
| Base / ReasoningBank | 73.4 / 72.6 | 69.9 / 70.7 | 74.0 / 76.8 | 72.4 / 73.4 |
| Harness Scaling / Meta-Harness | 74.0 / 75.5 | 74.0 / 75.1 | 77.9 / 78.6 | 75.3 / 76.4 |
| Harness² k=1 / k=5（parallel） | 76.5 / 80.8 | 76.4 / 78.3 | 79.5 / 83.4 | 77.5 / 80.8 |

- 跨模型实测：k=5 下 Flash 在 JobBench 达 39.0（+7.5）、LAB 达 84.5%（+4.6pp）；GLM-5 弹性更强，WorkBuddy 升 +15.4 至 79.6（单步 +11.5），JobBench 单步 +4.5，LAB 升 +18.5pp 至 78.1%（单步 +11.8pp）。
- 消融与迁移：移除经验库、双路视角或组合器掉 1.6–3.7 分；Skills（-5.3）与 Scripts（-3.7，Office -7.4）贡献远超提示词（-1.5）。Flash 调优壳直迁 GLM-5、Gemini 3.7 Flash 与 Claude Opus 4.8 仍获 +17.3、+6.4 与 +2.6/+1.1 分。

无真值下把执行壳拆成文件级 diff 并经行为对比筛选 → Skills 与 Scripts 沉淀可复用校验逻辑 → ==k=5 下 WorkBuddy 达 80.8（+8.4）并居总 Token 帕累托前沿==（失效边界：Appendix E.6 披露 9 例回退样本，最高掉 40 分）。

## 交叉核查与口径边界

- 本工作台核查 GitHub API 与附录：仓库 2026-10-06 建库，截至 12-11 获 27,985 Stars、2,793 Forks；arXiv 页面附论文 TeX（指学术排版 LaTeX 源文件包）及文献代码 Toggle（指 arXivLabs 展开文献图谱与代码关联的开关）。
- 强编辑器与安全红线：主表测 Flash/GLM-5 但默认编辑器实为 Claude Opus 4.8（Figure 8 同模型自编辑 Opus 5 k=2 净增 3.0–5.5 分）；Codex 禁用沙盒且曾自行下载 Hugging Face 的 `RUBRICS.json`，评测须设防火墙。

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
