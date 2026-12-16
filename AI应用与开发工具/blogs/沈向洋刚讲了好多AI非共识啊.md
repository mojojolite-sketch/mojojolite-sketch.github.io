---
title: "沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准"
type: blog_digest
sector: "AI应用与开发工具"
source: "MoonBit 官方技术博客与基准仓库 · IDEA 研究院 (SWE-AGI / BioKinema) · 视启未来 (EgoTwin)"
published_at: "2026-11-25"
raw_sha256: "36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64"
material_version: "digest-material-36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64@1"
origin_url: "https://github.com/bobzhang/minisql-moonbit-vs-rust"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/Kae9g_3roMY1jKILdbBepA"
trigger_title: "沈向洋刚讲了好多AI非共识啊"
user_comments: "- 为什么编程语言的不同会降低token的消耗呢？"
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.7035
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "MoonBit 0.9 / 1.0 Toolchain", "entity": "MoonBit", "mechanism": "将0.21至0.23秒全量类型检查moon check、快照与QuickCheck测试及基于Why3与Z3/CVC5的形式化证明moon prove内建于同一命令行作为Agent确定性校验闸门", "metric_or_tradeoff": "类型检查较Rust cargo check快4至5倍，但预训练语料仅为Rust的1%导致构建失败率13.0%（Rust为5.8%）", "source_url": "https://mp.weixin.qq.com/s/Kae9g_3roMY1jKILdbBepA"}]
---

<a id="digest-36ff1fc5773a8c6c"></a>
# 沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准

2026-11-25 · MoonBit 官方技术博客与基准仓库 · IDEA 研究院 (SWE-AGI / BioKinema) · 视启未来 (EgoTwin) · 有来源缺口

[本地原件归档](../../../raw/36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64) · 固定材料版本 `digest-material-36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64@1` · [一手原站](https://github.com/bobzhang/minisql-moonbit-vs-rust) · [触发线索（量子位）](https://mp.weixin.qq.com/s/Kae9g_3roMY1jKILdbBepA)

> [!IMPORTANT]
> 用户关注点（TG）：- 为什么编程语言的不同会降低token的消耗呢？

## 观点

- 观点：MoonBit 借 GC 免借用注解、效应错误 `raise` 与包级命名空间在 `minisql` 上将最终源码与输出 tokens 较 Rust 压低 12%，但训练先验不足迫使每次调用重读 11.7k Primer 所增输入税（+\$1.39）几乎抵消输出节约（-\$2.10），净成本优势取决于生态与语料补齐。
- 定义：粤港澳大湾区数字经济研究院（IDEA 研究院，沈向洋任创院理事长）围绕 MoonBit（张宏波主导）、SeekMoon ADE、形式化验证 `moon prove`、`SWE-AGI` 与物理/生物计算（`EgoTwin`/`BioKinema`）构建的智能体研发底座。
- 背景与归属：综合 `minisql` 开源基准仓库、MoonBit 官方技术博客、`SWE-AGI`（arXiv:2602.09447）、`BioKinema` 及视启未来 `EgoTwin` 官方页整理；`minisql` 评估方同时是语言创建方，已公开全部 6 次试验日志供复现。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_36ff1fc5_fig1.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig2.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig3.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig4.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig5.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig6.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig7.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig8.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig9.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig10.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig11.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig12.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig13.webp)
![触发稿配图](assets/auto_web_36ff1fc5_fig14.webp)
<!-- primary-visual-gallery:end -->

## 编程语言为何改写智能体 Token 账本：正向节约 vs 三项对冲税

区别于单函数评测 `HumanEval` 或旧仓修复 `SWE-bench`，`minisql` 基准要求 Claude Opus 5.5 + Claude Code 从零完成 9 个里程碑（489 项 SQLite 3.53 一致性测试，含 242 项隐藏测试，每语言 3 次独立构建、禁用第三方库与外网），写出约 13k 行引擎（MoonBit 13,842 ± 383 行 vs Rust 13,298 ± 1,217 行）。因跨里程碑须重开无历史会话，既有源码被反复重读，代码令牌密度直接决定后续输入开销。

正向压缩（输出 762k vs 868k、最终源码 172k vs 194k，均为 Rust 的 0.88×，约省 105k 输出 tokens / -\$2.10）源自三项设计：其一，GC 替代所有权与生命周期注解（Rust 组发生 4 次借用报错、耗 8 次调用）；其二，效应类型 `raise SqlError` 替代层层 `Result`/`?` 拆包（SQLite 文件读取器体积较 Rust 缩减 39%：1,808 vs 2,964 tokens）；其三，包级共享命名空间与显式顶层签名减少文件导入样板，局部/全局推测重采样以约 3% 推理开销换取更高编译通过率。

但三项对冲税令总账单与 Rust 打平（均值 \$41.09 ± 3.97 vs \$43.86 ± 13.25，中位数挂钟同为 2.19 h，93% 耗在模型生成）：

- Primer 重读税：新语言语料覆盖有限，须在 `CLAUDE.md` 注入 11.7k tokens Primer（Rust 仅 2.9k），约 420 轮调用重读消耗 4.9M tokens（Rust 1.1M），净增 3.8M 缓存读（+\$1.39/次，占总输入 5.6%）。
- 陌生语法报错代价：总构建失败率 13.0%（48/376）高于 Rust 的 5.8%（16/274）；近半（23/48）因 `moon check` 仅 0.21–0.23 s（对比 `cargo check` 0.76–1.14 s）促成 198 次半成品试错，真因语法陌生失败 25 次（净多 11 次调用、1.9M 输入，+\$0.43/次），高频踩坑含 `using` 关键字冲突与闭包效应顺序。

缺失标准库重写与性能回吐同样明显：因 `@sorted_map` 缺反向遍历与范围查询，3 次试验均手写 252–316 行 AVL 树，叠加双精度数位提取与 UTF-16 ASCII 判定多写 460–525 行（+\$0.26/次）；十项同算法微基准几何均值慢于 Rust 1.25×（`CREATE INDEX` 达 1.92×–3.4×，内存管理占 35%），但编译产物更小（1.27–1.51 MB vs 1.64–1.92 MB）、峰值 RSS 仅 Rust 的 28%（170 MB vs 601 MB）。另测试全绿后的自发模糊测试消耗 47%–82% 输入 tokens，构成最大方差源。

| 评估维度 | Rust（minisql 3 次均值） | MoonBit（minisql 3 次均值） | 机制与对冲边界 |
| --- | --- | --- | --- |
| 隐藏测试通过率（242 项） | 96.3%（233.0 ± 2.6） | 95.6%（231.3 ± 0.6） | 质量打平，差异处于 n=3 随机波动内 |
| API 成本 / 输出与源码 | \$43.86 ± 13.25；868k / 194k | \$41.09 ± 3.97；762k / 172k | 输出省 12%（-\$2.10）被 Primer/报错/缺库（+\$2.08）对冲 |
| 静态检查 / 峰值内存 RSS | 0.76–1.14 s / 601 MB | 0.21–0.23 s / 170 MB | 快 4× 检查催生高频试错；无借用模型压低内存 3.5× |

## ADE 审查、形式化验证、SWE-AGI 与物理科学延伸

工具链与一等形式化验证方面，MoonBit 内建快照测试、`moon cram test`、`quickcheck`、结构化并发 `@async.with_task_group` 与 `MoonX`（含 9 模块 `office.mbt` 及 `.mbtx` Wasm 单文件沙箱）；MoonBit 0.9 将 `proof_requires`/`proof_ensures`/`.mbtp` 纳入一等语法，`moon prove` 经 Why3 调 Z3 已证二分查找与 AVL 树。

SeekMoon ADE（`moonbitlang/openseek`）提供 Token Diff、Syntax Tree Diff 与 AST 占位符跨文件批量重构；`SWE-AGI` 依据 RFC 从零建 22 个 1k–10k 行系统，`gpt-5.3-codex` 过 19/22（86.4%）、`claude-opus-4.6` 过 15/22（68.2%），代码膨胀后「读已有代码」取代「写新代码」成第一瓶颈。物理与生物延伸层面，视启未来联合百度智能云发布 `EgoTwin`（第一视角裸手 3D 重建跨本体对齐）；IDEA-XL 基于 Protenix 开源 `BioKinema`，以拉伸指数时间偏置（`β=0.5`/`0.25`）和粗细两阶段生成模拟蛋白—配体全原子动力学轨迹。

## 交叉核查与口径边界

本工作台核查确认 `minisql` 仅测单模型单框架（n=3，禁第三方库与 FFI）且单线程引擎天然利好 GC 语言，扣减 Primer 后的 0.85×–0.9× 成本系组件推算非直接观测；2026-11-24 第六届 IDEA 大会主旨演讲全文因站点超时未取回，MoonBit 1.0 下载量、具身规划量化延迟、三芯片安全硬件、低空经济白皮书 6.0 与药研对照数据均缺公开一手文献。

---

## 原文摘录与一手信源存证

> 世界是重叠的。全球约10亿人用过大模型，约2000万人在数学、编程等领域使用过大模型，而真正了解前沿AI有多强大的人，可能只有5000人。
> — 原文摘录，文字段落 1；证据 `digest-material-36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64-excerpt-1@2`

> 张宏波团队让Opus 5.5分别使用MoonBit和Rust开发数据库引擎，进行了三轮包含约500项测试的对照实验。 在测试通过率几乎相同的情况下，MoonBit消耗的Token比Rust少了12%。而据团队介绍，模型中MoonBit的相关语料规模仅为Rust的1%。
> — 原文摘录，文字段落 2；证据 `digest-material-36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64-excerpt-2@2`

一手材料：

- MoonBit vs Rust: AI Agent Token Efficiency on a SQLite-Compatible Engine (minisql) · MoonBit (Hongbo Zhang / IDEA 研究院) · [原站](https://github.com/bobzhang/minisql-moonbit-vs-rust) · [主体档案：MoonBit](../entities/companies/MoonBit.md) / [主体档案：Hongbo Zhang (bobzhang)](../entities/people/Hongbo%20Zhang%20%28bobzhang%29.md) · [本地原件](../../../raw/d631a618a74a02cd382cab908dd007cd6b0b4d493e0e6bd3c52e5e6f3890b493)
  材料版本 `digest-material-d631a618a74a02cd382cab908dd007cd6b0b4d493e0e6bd3c52e5e6f3890b493@1`；获取方式 `http_full_text`。
  > This experiment measures how many tokens an AI coding agent (Claude Opus 5.5, effort \`high\`, driven by headless Claude Code) spends to build the \*\*same SQLite-compatible SQL engine\*\* in Rust and in MoonBit, and how large the resulting code is. — 原文提取
  > 1. \*\*Agent cost:\*\* tokens (output, input, cache reads/writes), turns, estimated    cost and wall time to implement each milestone. 2. \*\*Code size:\*\* tokens (in the model's own tokenizer), lines and bytes of the    finished source. — 原文提取
- Agent-Friendly by Design: An Empirical Comparison of MoonBit and Rust in AI-Driven Software Construction (Preprint) · MoonBit (Hongbo Zhang / IDEA 研究院) · [原站](https://github.com/bobzhang/minisql-moonbit-vs-rust/blob/main/paper/paper.html) · [主体档案：Hongbo Zhang (bobzhang)](../entities/people/Hongbo%20Zhang%20%28bobzhang%29.md) · [本地原件](../../../raw/5712a75f46b86c3c6a2166c7ec3efcccd50cb35fe5bf6248fb73f178495ab51d)
  材料版本 `digest-material-5712a75f46b86c3c6a2166c7ec3efcccd50cb35fe5bf6248fb73f178495ab51d@1`；获取方式 `http_full_text`。
  > AI coding agents now write substantial amounts of production code, which makes the choice of implementation language an engineering variable with a measurable cost: every token the agent reads or writes is paid for, and every compiler round trip adds latency. — 原文提取
  > Large language models have moved from completing single functions to carrying out multi-hour software projects as autonomous agents. — 原文提取
- Where MoonBit Cost the Agent Extra: Findings from the minisql Benchmark · MoonBit (Hongbo Zhang / IDEA 研究院) · [原站](https://github.com/bobzhang/minisql-moonbit-vs-rust/blob/main/analysis/moonbit_findings.md) · [主体档案：Hongbo Zhang (bobzhang)](../entities/people/Hongbo%20Zhang%20%28bobzhang%29.md) · [本地原件](../../../raw/2c2069ea35ddb99a6acd6e311360b7afcbb885823b9af6acc837befa4afe1df6)
  材料版本 `digest-material-2c2069ea35ddb99a6acd6e311360b7afcbb885823b9af6acc837befa4afe1df6@1`；获取方式 `http_full_text`。
  > This covers 6 trials: \`rust-t\{1,2,3\}\` and \`moonbit-t\{1,2,3\}\`. Each trial ran 9 milestones with Claude Opus 5.5 (effort high), using \`moon 0.1.20260920\` (native target) and cargo 1.89 on an Apple M2 Ultra. — 原文提取
  > | | Rust (mean of 3) | MoonBit (mean of 3) | MoonBit/Rust | |---|---|---|---| | Output tokens | 867,780 | 762,261 | 0.88 | | Est. — 原文提取
- Building Agents, MoonBit is all you need · MoonBit · [原站](https://www.moonbitlang.com/blog/building-agents-moonbit) · [主体档案：MoonBit](../entities/companies/MoonBit.md) · [本地原件](../../../raw/a267df7ddb7289c5291ff348b2414e02e129de8b035d4f4dc31b17884e64b4de)
  材料版本 `digest-material-a267df7ddb7289c5291ff348b2414e02e129de8b035d4f4dc31b17884e64b4de@1`；获取方式 `http_full_text`。
  > An agent is only as trustworthy as the substrate it operates on. — 原文提取
  > MoonBit is a programming language and an end-to-end toolchain built with AI in mind. It compiles to backends including wasm , js , and native . — 原文提取
- MoonBit 0.9: Introducing First-Class Formal Verification · MoonBit · [原站](https://www.moonbitlang.com/blog/moonbit-0-9-release) · [主体档案：MoonBit](../entities/companies/MoonBit.md) · [本地原件](../../../raw/c66496c2b1565aa7f9e236e5f8bcd4fe15494a2a995bbba6c8427c09fcd17492)
  材料版本 `digest-material-c66496c2b1565aa7f9e236e5f8bcd4fe15494a2a995bbba6c8427c09fcd17492@1`；获取方式 `http_full_text`。
  > As code generation accelerates, the central problem in software engineering becomes harder to ignore: how do we ensure that AI can generate large amounts of code while still keeping that code reliable and constrained by the properties it is supposed to satisfy? — 原文提取
  > Recently, the tech press reported on an AI-generated hosted application that looked complete on the surface, but contained serious flaws in authentication, access control, and database permissions. — 原文提取
- MoonBit: Exploring the Design of an AI-Native Language Toolchain · MoonBit · [原站](https://www.moonbitlang.com/blog/moonbit-ai) · [主体档案：MoonBit](../entities/companies/MoonBit.md) · [本地原件](../../../raw/3c951c33c3e5466ccc58daa401b22dc350fe8cdd9247def29816a3b038151a2b)
  材料版本 `digest-material-3c951c33c3e5466ccc58daa401b22dc350fe8cdd9247def29816a3b038151a2b@1`；获取方式 `http_full_text`。
  > Our team's paper,  MoonBit: Explore the Design of an AI-Friendly Programming Language , has been accepted for the  LLM4Code  2024! — 原文提取
  > MoonBit was launched in Oct/2022, coinciding with the announcement of ChatGPT. — 原文提取
- SeekMoon: From IDE to ADE · MoonBit · [原站](https://www.moonbitlang.com/blog/seekmoon-from-ide-to-ade) · [主体档案：MoonBit](../entities/companies/MoonBit.md) · [本地原件](../../../raw/a003f0424f559f2bbaff7e0ba7edc89482f0b6471af4a1797332588477e3dead)
  材料版本 `digest-material-a003f0424f559f2bbaff7e0ba7edc89482f0b6471af4a1797332588477e3dead@1`；获取方式 `http_full_text`。
  > Today, coding agents can independently complete complex development tasks, ushering software development into a new era in which agents generate code at scale. — 原文提取
  > In response to this shift, the MoonBit team built SeekMoon, a development environment whose core is implemented in MoonBit. In SeekMoon, the developer defines a goal and an agent makes the concrete code changes. — 原文提取
- Office for MoonBit (office.mbt): DOCX/XLSX/PPTX/PDF Engines & CLI · MoonBit · [原站](https://github.com/moonbitlang/office.mbt) · [主体档案：MoonBit](../entities/companies/MoonBit.md) / [主体档案：moonbitlang](../entities/companies/moonbitlang.md) · [本地原件](../../../raw/75b96bc15ea32f70992ddf7944cd97cd3e6b91c2f84a736930823588fce78ab2)
  材料版本 `digest-material-75b96bc15ea32f70992ddf7944cd97cd3e6b91c2f84a736930823588fce78ab2@1`；获取方式 `http_full_text`。
  > This repository contains the Office CLI, its integration library, and the document engines they use. Modules have independent package identities; \`moon.work\` connects the nine modules for local development. — 原文提取
  > The CLI implementation lives in \`office-cli\`, which integrates the document engines and layout packages. \`office-lib\` is the reusable library; \`office-cli\` is the executable entry point. — 原文提取
- SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents · IDEA研究院 (International Digital Economy Academy) · [原站](https://arxiv.org/abs/2602.09447) · [主体档案：moonbitlang](../entities/companies/moonbitlang.md) / [主体档案：IDEA研究院 (International Digital Economy Academy)](../entities/people/IDEA%E7%A0%94%E7%A9%B6%E9%99%A2%20%28International%20Digital%20Economy%20Academy%29.md) · [本地原件](../../../raw/c619c2cea3b8527ae5591c15d7978fd951eeda064f4cadc6e5218aefe55bc6d1)
  材料版本 `digest-material-c619c2cea3b8527ae5591c15d7978fd951eeda064f4cadc6e5218aefe55bc6d1@1`；获取方式 `http_full_text`。
  > \[2602.09447\] SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents Skip to main content Search Submit Donate Log in Search arXiv Press Enter to search · Advanced search --\> — 原文提取
  > frontier models, gpt-5.3-codex achieves the best overall performance (solving 19/22 tasks, 86.4%), outperforming claude-opus-4.6 (15/22, 68.2%), and kimi-2.5 exhibits the strongest performance among open-source models. — 原文提取
- EgoTwin: High-Quality Ego 3D Hand Alignment Engine · 视启未来 (Visincept) · [原站](https://visincept.com/en/engine/egotwin) · [主体档案：视启未来 (Visincept)](../entities/companies/%E8%A7%86%E5%90%AF%E6%9C%AA%E6%9D%A5%20%28Visincept%29.md) · [本地原件](../../../raw/60af47abd4284bf054c911d128fc19258676d4f68fc0923a0da23ead1388047e)
  材料版本 `digest-material-60af47abd4284bf054c911d128fc19258676d4f68fc0923a0da23ead1388047e@1`；获取方式 `http_full_text`。
  > Based on first-person (Ego) video, EgoTwin accurately reconstructs 3D hand keypoints and hand mesh models, recovering the motion details and spatial relationships of real interactions. — 原文提取
  > The large-scale development of embodied intelligence currently faces significant data bottlenecks: scarce real hand interaction data, difficult cross-embodiment action alignment, high real-robot debugging costs, and low iteration efficiency. — 原文提取
- BioKinema: Physically Grounded Generative Modeling of All-Atom Biomolecular Dynamics · IDEA研究院 (International Digital Economy Academy) · [原站](https://github.com/IDEA-XL/BioKinema) · [主体档案：IDEA-XL](../entities/labs/IDEA-XL.md) · [本地原件](../../../raw/a78f662ffdc9e34f9f05ec53c6314e5836171360e75726f51702abbac7f6a4bf)
  材料版本 `digest-material-a78f662ffdc9e34f9f05ec53c6314e5836171360e75726f51702abbac7f6a4bf@1`；获取方式 `http_full_text`。
  > \*\*BioKinema\*\* is a physically grounded generative model that predicts continuous-time, all-atom biomolecular trajectories at a fraction of the cost of traditional molecular dynamics (MD) simulations. — 原文提取
  > Predicting the kinetic pathways of biomolecular systems at all-atom resolution is crucial for understanding protein function and drug efficacy, yet this task is hindered by the immense computational cost of conventional MD simulations. — 原文提取

归属与范围：已穿透 MoonBit 官方博客（moonbit-ai 2024、ai-coding 2024、moonbit-0-9-release 2026-04、seekmoon-from-ide-to-ade 2026-09、building-agents-moonbit 2026-10）、张宏波公开基准仓库 bobzhang/minisql-moonbit-vs-rust（含论文预印本与结果分析）、moonbitlang/office.mbt、SWE-AGI 论文 arXiv:2602.09447、视启未来 EgoTwin 官网及 IDEA-XL/BioKinema 仓库。触发稿「量子位 (QbitAI)」仅作 trigger\_source。核心口径核查纠偏：MoonBit vs Rust「少 12% Token」严格对应 Output Tokens（762k vs 868k）与最终源码体积（172k vs 194k），因 11.7k-token Primer 重读与 13.0% 编译失败率抵消了输出节约，首次全过测试前 Input Tokens 反而高 9%（23.6M vs 21.7M），总 API 成本均值 0.94x（中位数 1.12x）实为噪音区间平手；并纠正触发稿将 EgoTwin 误拼为 GeoTwin 的笔误。

来源缺口：

- `unavailable`：2026-11-24 第六届 IDEA 大会沈向洋「Rethink Computer Science」主旨演讲完整官方实录及 idea.edu.cn 官方新闻稿因站点连接超时未取回全文；大会舞台披露的 MoonBit 1.0「近半年包下载近 1000 万次、近一月 300 万次、生态库 2500 增至 3.6 万个、88 万行 Office 工具 17MB / 增量编译 1-2 秒、底层汇编级形式化验证」及「2027 底至 2028 初追平 Rust 生态」预判尚待 MoonBit 1.0 正式发版说明与第三方统计核验。 [线索](https://www.moonbitlang.com/blog/)
- `not_disclosed`：姚颂披露「底层 π0.5 + GPT-6 Astra 规划监督将复杂任务成功率从 11% 提至 92.63%、每帧 32 秒、单次测试 14 万美元」的完整评测数据集与实验条件，王嘉平三芯片 Agent 安全硬件原型（BOM \< 1000 元、SPU 延伸至 Harness 层）的芯片架构细节，低空经济白皮书 6.0 完整文本，以及 Mozi Auto Research 与恩华药业/清华大学合作项目的对照实验数据均未见公开论文或白皮书全文披露。 [线索](https://visincept.com/en/engine/egotwin)

[返回赛道总览](../赛道总览.md#digest-36ff1fc5773a8c6c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
