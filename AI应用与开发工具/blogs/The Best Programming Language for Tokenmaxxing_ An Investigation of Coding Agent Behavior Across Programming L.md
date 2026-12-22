---
title: "The Best Programming Language for Tokenmaxxing: An Investigation of Coding Agent Behavior Across Programming Languages (arXiv:2607.22807)"
type: blog_digest
sector: "AI应用与开发工具"
source: "arXiv:2607.22807 · Northeastern University & Wellesley College (Wu, Anderson, Guha)"
published_at: "2026-11-27"
raw_sha256: "c0731531fed378322a6a2aed89b0594ec29d6cbf834bb0468b3904ca2e37bd65"
material_version: "digest-material-c0731531fed378322a6a2aed89b0594ec29d6cbf834bb0468b3904ca2e37bd65@1"
origin_url: "https://arxiv.org/abs/2607.22807"
trigger_source: "arXiv (Zixuan Wu, Carolyn Jane Anderson, Arjun Guha)"
trigger_url: "https://arxiv.org/abs/2607.22807"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.6655
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "MiniLCB / mini-swe-agent", "entity": "Northeastern University", "mechanism": "在容器化单测门禁内重放 Agent 中间快照状态机，揭示强静态语言编译拉锯与过测后冗余重构（cosmetic refactor）需靠早期止停门禁阻断", "metric_or_tradeoff": "OCaml 输出 Token 为 Python 的 1.28x-1.69x；GPT-5.5 过测后仅 42-44 tokens vs Gemma 3628-7312 tokens", "source_url": "https://arxiv.org/abs/2607.22807"}]
---

<a id="digest-c0731531fed37832"></a>
# The Best Programming Language for Tokenmaxxing: An Investigation of Coding Agent Behavior Across Programming Languages (arXiv:2607.22807)

2026-11-27 · arXiv:2607.22807 · Northeastern University & Wellesley College (Wu, Anderson, Guha) · 有来源缺口

[本地原件归档](../../../raw/c0731531fed378322a6a2aed89b0594ec29d6cbf834bb0468b3904ca2e37bd65) · 固定材料版本 `digest-material-c0731531fed378322a6a2aed89b0594ec29d6cbf834bb0468b3904ca2e37bd65@1` · [一手原站](https://arxiv.org/abs/2607.22807)

## 观点

- 观点：==Coding Agent 跨语言 Token 成本差异主要由编译报错拉锯、工具链脚手架困惑（infra confusion）与过测后冗余==重构驱动，最终代码长度影响有限；评估低资源语言真实账单须计入长 Primer 重读与多轮 Cache Input 膨胀。
- 定义：东北大学与韦尔斯利学院实证研究（arXiv:2607.22807），在 MiniLCB 100 题量化 5 模型跨 Python、Java、Rust 与 OCaml 的 Output Token 成本。
- 背景与归属：学术实证论文，无商业利益；采用单一脚手架 `mini-swe-agent` 与竞赛单文件题，主表仅计 Output Tokens。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 1: Accuracy versus median output token usage for each model and programming la…](assets/auto_pdf_c0731531_fig1.webp)
![原论文 p.6 · Figure 2: We test every solution that the agent writes to the solution file, which al…](assets/auto_pdf_c0731531_fig2.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与实验设计基线

随着推理模型大规模接入研发流程，业界一度流行将 Token 消耗量直接等同于工程产出的叙事。论文引言特意引述了黄仁勋 2026 年在 All-In Podcast 中的代表性言论——称年薪 \$500,000 的工程师若一年未消耗至少 \$250,000 的 Token 令人警觉，若仅消耗 \$5,000 则会令人暴怒。这种「高 Token 消耗等于高杠杆」的直觉，掩盖了编程语言生态差异带来的隐性过程损耗：同样的算法需求，交给 Coding Agent 用不同语言编写，最终产物代码行数相差无几，但中途产生的思考与试错账单却可能拉开逾五成差距。

为剥离猜测、量化跨语言真实成本，研究团队（论文最早挂网时间为 2026-07-24 v1，2026-10-21 更新 v2）构建了 MiniLCB 基准：先从 LiveCodeBench v6 的 880 道题中筛出 499 道标准 I/O 题，再随机抽样 100 题作为测试集（每题配备 2–45 个测例，中位数 22 个，单测例超时上限 10 秒）。实验在统一隔离的 Ubuntu 24.04 容器中运行（内存上限 256MB、最多交互 40 轮、单题总时限 600 秒），依托轻量脚手架 `mini-swe-agent` 评测 5 个开启推理模式的模型 × 4 种代表性语言，累计产出 2,000 条完整执行轨迹。按 2026-07 公开 API 费率估算，单模型跑完 400 题（100 题 × 4 语言）的复现成本约为 GPT-5.5 \$100、Claude-Sonnet-4.6 \$150、GLM-5.2 \$25；本地 H100 算力运行 Gemma-4-26B-A4B 约需 28 GPU 小时，运行 Qwen3.6-35B-A3B 约需 19 GPU 小时。

四种测试语言覆盖了从超高语料密度动态语言到低资源函数式静态语言的光谱，具体运行环境与 The Stack v2（开源代码预训练语料库）去重体量参考如下：

| 语言 | 版本 | 预装扩展包 | 编译命令 | 运行命令 | The Stack v2 去重语料参考 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Python | 3.12.3 | numpy, pandas, scipy, sympy | — | `python3 solution.py` | 约 200 GB |
| Java (OpenJDK) | 21.0.11 | — | `javac Solution.java` | `java Solution` | 约 200 GB |
| Rust | 1.96 | — | `cargo build --release` | `./target/release/solution` | 约 12 GB |
| OCaml | 5.4.1 | core, base, zarith | `dune build ./solution.exe` | `dune exec ./solution.exe` | 远低于 12 GB |

## 跨语言 Output Token 惩罚实测全表

由于不同算法题本身难度悬殊，直接比较均值容易被极难题拉偏。作者以 Python 为基准（1.00x）拟合了混合效应模型（Mixed-Effects Model，一种将题目自身难度的随机波动与编程语言系统性影响剥离开来的统计方法）。结果显示，各模型的 ICC（组内相关系数，衡量总方差中由题目难度个体差异解释的比例）高达 0.73–0.97，证明题目难度本身解释了绝大多数绝对 Token 波动；但即便在严格控制题目效应之后，静态编译语言与低资源语言引发的 Output Token 惩罚依然高度显著：

| 模型（推理配置与来源） | Java vs Python (95% CI / p) | Rust vs Python (95% CI / p) | OCaml vs Python (95% CI / p) | ICC | Python 过测前/后 Tokens (Turns) | OCaml 过测前/后 Tokens (Turns) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Gemma-4-26B-A4B（本地 vLLM / 6K 推理预算） | 0.85x [0.70, 1.04], p=0.114 | 1.07x [0.88, 1.31], p=0.480 | 1.44x [1.18, 1.75], p<0.001 | 0.80 | 1,820 (1) / 3,628 (3) | 2,495 (2) / 3,356 (3) |
| Qwen3.6-35B-A3B（本地 vLLM FP8 / 6K 预算） | 1.21x [1.03, 1.42], p<0.05 | 1.20x [1.02, 1.41], p<0.05 | 1.69x [1.44, 1.98], p<0.001 | 0.89 | 1,756 (1) / 294 (3) | 3,330 (6) / 405 (5) |
| GLM-5.2（HF API / high-effort, 11K 上限） | 1.34x [1.09, 1.65], p<0.01 | 1.57x [1.28, 1.93], p<0.001 | 1.54x [1.25, 1.88], p<0.001 | 0.73 | 758 (1) / 117 (2) | 1,374 (3) / 109 (2) |
| GPT-5.5（medium reasoning） | 1.30x, p<0.001 | 1.36x, p<0.001 | 1.30x, p<0.001 | 0.94 | 601 (2) / 42 (1) | 910 (2) / 44 (1) |
| Claude-Sonnet-4.6（10K 推理预算） | 1.18x, p<0.001 | 1.16x, p<0.001 | 1.28x, p<0.001 | 0.97 | 878 (2) / 103 (1) | 1,484 (2) / 136 (1) |

横向读表可见三项清晰规律：第一，语料最稀缺的 OCaml 在全部 5 个模型上均产生 1.28x–1.69x 的显著溢价（全部 p<0.001），其中本地部署的 Qwen3.6-35B-A3B 惩罚最高，达到 1.69x；第二，即便语料规模达到 12 GB 的 Rust，在 GLM-5.2（1.57x）、GPT-5.5（1.36x）、Qwen3.6-35B-A3B（1.20x）与 Claude-Sonnet-4.6（1.16x）上仍显著贵于 Python；第三，模型尺寸与收尾纪律差异极大，GPT-5.5 与 Claude-Sonnet-4.6 在代码过测后仅消耗 42–44 及 103–136 tokens 便迅速结束任务，而 Gemma-4-26B-A4B 在 Python 与 OCaml 过测后竟额外多消耗了 3,628 与 3,356 tokens。

## 五项 Token 耗散机制拆解

为定位额外消耗的 Token 究竟流向何处，作者离线重跑了每条轨迹的中间代码快照，构建出 7 状态测试状态机（包括 `breakthrough` 突破过测、`stay` 保持原状、`improved` 进步、`regressed` 退步、`churn` 震荡、`broke` 破坏与 `stuck` 停滞），并调用 GPT-5-Mini 按 12 类语义动作对每一步改写进行细粒度标注，最终归因出五项核心耗散机制：

1. 编译语法拉锯与字节级原地回退（Table 4/5）：低资源强类型语言触发了高频编译期摩擦，其中 Gemma 在 OCaml 中出现 1,196 次 `stuck` 自循环，92% 的失败快照源自编译报错，仅有 8% 源自算法逻辑错误。在 `stuck` 状态下，高达 31% 的动作属于 `revert`（在 2–3 个报错版本间做字节级来回重写），而真正跳出停滞实现 `breakthrough` 的动作有 60% 属于 `fix bug`。各模型在 OCaml 与 Python 间的动作分布同样悬殊：Qwen 在 OCaml 中 `fix bug` 占 37%、`debug failure` 占 8%、`infra confusion`（工具链脚手架困惑，指模型误判构建命令、目录布局或依赖配置）占 12%，而在 Python 下这三项仅为 14%、4% 与 0%；Gemma 在 OCaml 中 `fix bug` 占 16%、`debug failure` 占 15%、`infra confusion` 占 5%、`revert` 占 23%；头部闭源模型 GPT-5.5 在 OCaml 中也有 11% `infra confusion` 与 7% `fix bug`，明显高于 Python 下的 1% 与 2%。
2. 过测后过度打磨与装饰性重构（Table 3/6/8）：部分模型在解已通过全部测试后缺乏及时止损机制。Gemma 在 Python 上以 1,820 tokens（1 轮）过测后，又额外消耗 3,628 tokens（3 轮）继续修改；在 Rust 上差距更剧烈，2,026 tokens 过测后竟额外消耗 7,312 tokens（3 轮）。拆解 Gemma 在 Python 下 205 次 `stay` 改写，高达 56% 属于无实质收益的 `cosmetic refactor`（装饰性代码重构，占 34%）与 `optimize perf`（性能微调，占 22%）。与之形成对照，GPT-5.5 与 Claude-Sonnet-4.6 过测后分别仅消耗 42–44 与 95–136 tokens。
3. 借道 Python 充当演算草稿纸（Appendix D）：面对不熟悉的静态类型语言时，推理模型倾向于先调用 Python 验证思路与边界不变量。GPT-5.5 在 27% 的 OCaml 题、19% 的 Rust 题与 18% 的 Java 题中，通过 `python3 -c` 或 heredoc 运行暴力脚本验证规律；Claude-Sonnet-4.6 在 `arc194_e` 题先用 Python 迭代了 23 轮，随后一次性写出全过的 OCaml 代码；GLM-5.2 在 `arc194_e` Rust 任务中也先借 Python 试算了 11 轮。
4. 注释内长篇推演与跳过测试验证：部分模型把代码文件当成草稿本，Qwen 在 `arc194_a` 题仅写出 35 行 Java 代码，却在文件内附带了 3,439 行注释推演；同时，Gemma 与 Qwen 超过 70% 的 `stay` 改写根本未执行 `./test.sh` 验证效果，陷入盲目改写。
5. 思维链高频自我打断：统计显示，Gemma 与 Qwen 每轮推理平均出现 7.70 次与 7.72 次 `wait`/`actually` 式犹豫转折，显著高于 GLM-5.2 的 4.27 次，进一步拉长了无效推理链路。

## 赛道横向对照与工程编排启示

将 arXiv:2607.22807 与库内两项长程软件工程基准横向对照，可以发现更完整的成本真相。arXiv:2607.22807 在 Appendix E 中明确仅计量 Output Tokens，未将 Prefix Caching（前缀缓存，服务端对多轮对话中重复出现的上下文前缀按折扣计费的机制）下的 Input Tokens 纳入总账。但在对照 MoonBit vs Rust 的 `minisql` 基准（9 个里程碑、约 1.3 万行代码、489 个测例、基于 Claude Opus 5.5）时，这一口径差异暴露出低资源语言的另一重隐性税负：MoonBit 虽然在 Output Tokens 上较 Rust 节省 12%（762k vs 868k），但因为伴随 13.0% 的编译失败重试率，且必须外挂长达 11.7k Token 的语法与标准库 Primer（速查引导提示词，而 Rust 仅需 2.9k），导致多轮构建中单轮重读 Cached Input Tokens 高出 9%（2,359 万 vs 2,172 万），直接抹平了 Output 端优势，最终总账单与 Rust 几乎打平（\$41.09 vs \$43.86，均值 0.94x、中位数 1.12x），且过测后的 fuzzing（模糊测试）阶段占到总输入消耗的 47%–82%。再结合 SWE-AGI（arXiv:2602.09447，22 项 1,000–10,000 行从零构建规范任务）的结论，当工程体量跨过上万行门槛后，核心瓶颈会从写代码本身转向长上下文架构阅读与跨模块契约对齐。

| 对比维度 | arXiv:2607.22807 (MiniLCB) | MoonBit vs Rust (`minisql` 基准) | SWE-AGI (arXiv:2602.09447) |
| :--- | :--- | :--- | :--- |
| 任务尺度与体裁 | 100 道算法竞赛题，单文件标准 I/O，40 轮 / 600 秒上限 | 9 里程碑 SQLite 兼容数据库引擎（约 1.3 万行代码，489 测例） | 22 项 1,000–10,000 行从零构建软件规范任务 |
| 被测模型与语言 | 5 模型 × Python / Java / Rust / OCaml | Claude Opus 5.5 × MoonBit / Rust | GPT-5.3 Codex / Claude Opus 4.6 × MoonBit |
| 计量口径与关键结论 | 混合效应 Output Tokens：OCaml 1.28x–1.69x Python；Rust 在 GLM/GPT-5.5/Sonnet 显著高 1.16x–1.57x | Output 省 12%（762k vs 868k），加 Primer 与编译重试后总账单与 Rust 打平（\$41.09 vs \$43.86） | 上万行级工程首要瓶颈从写代码转向阅读与理解既有架构 |
| 主要浪费源 | 编译报错字节级 `revert`（Gemma OCaml 1,196 次 `stuck`）、过测后装饰性重构、用 Python 先行试算 | 11.7k Primer 重读税、13.0% 构建失败率、标准库缺口、过测后 fuzzing 占输入 47%–82% | 长上下文结构浏览与跨模块契约对齐开销 |

对工程团队的 Agent 编排而言，上述实证指向三项可落地的降本杠杆：一是在脚手架层强制加入「全测通过即停」或单次静态检查护栏，直接砍掉中小模型的 `cosmetic refactor` 尾部浪费；二是为 Rust、OCaml、MoonBit 等中低资源语言预置标准化的构建命令模板与精简 Primer，压降 `infra confusion` 与多轮缓存重读膨胀；三是允许复杂算法任务在沙盒内先用 Python 快速验证逻辑不变量，再转译目标语言，以可控的前置试算换取更低的编译报错拉锯成本。

## 交叉核查与口径边界

本工作台核查确认四项口径边界：其一，arXiv:2607.22807 最早挂网日期为 2026-07-24（v1），2026-10-21 更新 v2，主表仅统计 Output Tokens，未计入 Prefix Caching 场景下的 Input Tokens；其二，实验依托单一轻量脚手架 `mini-swe-agent` 与单文件竞赛算法题，不含跨文件重构与大型依赖管理；其三，语义动作标注由 GPT-5-Mini 自动完成，存在分类器自身误差边界；其四，`minisql` 互证来自另一套模型（Claude Opus 5.5）与多里程碑工程架构，两者指标不宜直接等价换算。本工作台推断，在真实多文件生产仓库中，若叠加更重的构建工具链与长上下文 Primer，低资源语言的综合账单溢价可能高于单文件竞赛题所显示的 Output 比例。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 2026 年 7 月发表的一手实证论文（arXiv:2607.22807）系统拆解不同编程语言导致 Coding Agent Token 消耗差异的原因：控制题目难度后，OCaml 比 Python 多消耗 1.28x–1.69x Token，Rust 与 Java 亦因模型不同产生额外开销；关键发现是高耗原因并非最终代码长度（OCaml 中位解长度排第二短），而是过程轨迹损耗——模型在不熟悉或强约束静态类型语言中更易陷入编译失败重试循环、先用 Python 原型再转译、在注释中反复规划及在通过单测后继续自我修改。
> — 原文摘录，文字段落 1；证据 `digest-material-c0731531fed378322a6a2aed89b0594ec29d6cbf834bb0468b3904ca2e37bd65-excerpt-1@1`

一手材料：

- The Best Programming Language for Tokenmaxxing: An Investigation of Coding Agent Behavior Across Programming Languages (arXiv:2607.22807) · Northeastern University & Wellesley College (Zixuan Wu, Carolyn Jane Anderson, Arjun Guha) · [原站](https://arxiv.org/abs/2607.22807) · [主体档案：Northeastern University Khoury College](../entities/labs/Northeastern%20University%20Khoury%20College.md) / [主体档案：Arjun Guha](../entities/people/Arjun%20Guha.md) / [主体档案：Carolyn Jane Anderson](../entities/people/Carolyn%20Jane%20Anderson.md) · [本地原件](../../../raw/189bb11841893deb9cdd30fc1e19870d8cdc5c9424bd2310c5c986212fb39f34)
  材料版本 `digest-material-189bb11841893deb9cdd30fc1e19870d8cdc5c9424bd2310c5c986212fb39f34@1`；获取方式 `http_pdf`。
  > Let’s say you have a software engineer or AI researcher and you pay them \$500,000 a year. We do that all the time. That \$500,000 engineer, at the end of the year, I’m going to ask them, how much did you spend in tokens? — PDF p.1
  > for AI adoption. There are even reports of orga- nizations running internal leaderboards for token consumption. — PDF p.1

归属与范围：已抓取 arXiv:2607.22807 完整 PDF 全文（18 页，2026-07-24 v1 提交，2026-10-21 v2 修订）及全部 9 张实验表，替换原 670 字符 RSS 摘要。论文在 MiniLCB（LiveCodeBench v6 中 499 道语言无关题随机抽样 100 题，单题 2–45 个可见单测、中位数 22 个）上用 mini-swe-agent 评估 5 个推理模型（Gemma-4-26B-A4B、Qwen3.6-35B-A3B、GLM-5.2、GPT-5.5、Claude-Sonnet-4.6）与 4 种语言（Python/Java/Rust/OCaml），共 2,000 条轨迹。混合效应模型（ICC 0.73–0.97）显示控制题难度后 OCaml 输出 Token 较 Python 多 1.28x–1.69x（p\<0.001），Rust 与 Java 的额外成本呈模型依赖性（Gemma 不显著，Qwen/GLM/GPT-5.5/Sonnet 显著高于 Python 1.16x–1.57x）；高耗主因在过程轨迹损耗（编译失败重试循环、通过单测后继续自我修改、注释内规划以及先用 Python 原型再转译），与最终代码长度无关（OCaml 中位解长度排第二短）。

来源缺口：

- `not_disclosed`：论文正文 Figure 1（五模型四语言中位 Output Tokens 与成功率散点对数图）及 Figure 3 仅以矢量图呈现，未在正文或附录列出逐语言 Accuracy 精确百分数对照表；全部代码与 2,000 条轨迹数据集声明将于正式发表时公开，当前尚未释放仓库链接。 [线索](https://arxiv.org/abs/2607.22807)

[返回赛道总览](../赛道总览.md#digest-c0731531fed37832) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
