# Hongbo Zhang (bobzhang)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：IDEA 研究院基础软件中心首席科学家、MoonBit 项目负责人。
- 关联账号与官方入口：
  - GitHub（Hongbo Zhang (bobzhang)）：[账号主页](https://github.com/bobzhang) · 登记对象 `digest-publisher-8a1ee4e1cf3e0d912c7abb51` — IDEA 研究院基础软件中心首席科学家、MoonBit 项目负责人。

<!-- curated-profile:begin -->
## 背景与核心定位
- 履历与早期成果：张宏波（Hongbo Zhang，GitHub 账号 bobzhang），编程语言架构师，曾在宾夕法尼亚大学攻读计算机博士，后赴彭博（Bloomberg）任软件工程师并主导创建 OCaml 至 JS 编译器 BuckleScript（后演进为 ReScript），并参与 OCaml 与 Flow 相关开发。
- 现任职务与项目：现任深圳 IDEA 研究院基础软件中心首席科学家、MoonBit 编程语言项目负责人（2022 年立项，兼任月比特负责人），主导面向 AI 编程代理的 Wasm 优先语言与工具链（含 SeekMoon ADE、office.mbt、moon prove 与 minisql 基准实验）。
- 研究关注：AI 原生语言语义密度、KV-Cache 局部性、亚秒级类型检查与 Wasm 沙箱（[GitHub 主页](https://github.com/bobzhang) · [MoonBit 博客](https://www.moonbitlang.com/blog/) · [minisql 仓库](https://github.com/bobzhang/minisql-moonbit-vs-rust)）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [IDEA研究院 (International Digital Economy Academy)](../people/IDEA%E7%A0%94%E7%A9%B6%E9%99%A2%20%28International%20Digital%20Economy%20Academy%29.md) · 任职 / 隶属 · Chief Scientist, Fundamental Software Center（rule_verified/verified）
- → [Bloomberg](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/labs/Bloomberg.md) · 任职 / 隶属 · Software Engineer（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)

2026-11-25 · 来源：MoonBit 官方技术博客与基准仓库 · IDEA 研究院 (SWE-AGI / BioKinema) · 视启未来 (EgoTwin) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md) · [微信原件](../../../../raw/36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64) · 固定版本 `digest-material-36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64@1`

> 世界是重叠的。全球约10亿人用过大模型，约2000万人在数学、编程等领域使用过大模型，而真正了解前沿AI有多强大的人，可能只有5000人。

> 张宏波团队让Opus 5.5分别使用MoonBit和Rust开发数据库引擎，进行了三轮包含约500项测试的对照实验。 在测试通过率几乎相同的情况下，MoonBit消耗的Token比Rust少了12%。而据团队介绍，模型中MoonBit的相关语料规模仅为Rust的1%。

关联一手材料：

- MoonBit vs Rust: AI Agent Token Efficiency on a SQLite-Compatible Engine (minisql)（MoonBit (Hongbo Zhang / IDEA 研究院)）· [原站](https://github.com/bobzhang/minisql-moonbit-vs-rust) · [本地原件](../../../../raw/d631a618a74a02cd382cab908dd007cd6b0b4d493e0e6bd3c52e5e6f3890b493) · 版本 `digest-material-d631a618a74a02cd382cab908dd007cd6b0b4d493e0e6bd3c52e5e6f3890b493@1`
  > This experiment measures how many tokens an AI coding agent (Claude Opus 5.5, effort high, driven by headless Claude Code) spends to build the same SQLite-compatible SQL engine in Rust and in MoonBit, and how large the resulting code is. — 原文提取
- Agent-Friendly by Design: An Empirical Comparison of MoonBit and Rust in AI-Driven Software Construction (Preprint)（MoonBit (Hongbo Zhang / IDEA 研究院)）· [原站](https://github.com/bobzhang/minisql-moonbit-vs-rust/blob/main/paper/paper.html) · [本地原件](../../../../raw/5712a75f46b86c3c6a2166c7ec3efcccd50cb35fe5bf6248fb73f178495ab51d) · 版本 `digest-material-5712a75f46b86c3c6a2166c7ec3efcccd50cb35fe5bf6248fb73f178495ab51d@1`
  > AI coding agents now write substantial amounts of production code, which makes the choice of implementation language an engineering variable with a measurable cost: every token the agent reads or writes is paid for, and every compiler round trip adds latency. — 原文提取
- Where MoonBit Cost the Agent Extra: Findings from the minisql Benchmark（MoonBit (Hongbo Zhang / IDEA 研究院)）· [原站](https://github.com/bobzhang/minisql-moonbit-vs-rust/blob/main/analysis/moonbit_findings.md) · [本地原件](../../../../raw/2c2069ea35ddb99a6acd6e311360b7afcbb885823b9af6acc837befa4afe1df6) · 版本 `digest-material-2c2069ea35ddb99a6acd6e311360b7afcbb885823b9af6acc837befa4afe1df6@1`
  > This covers 6 trials: rust-t\{1,2,3\} and moonbit-t\{1,2,3\}. Each trial ran 9 milestones with Claude Opus 5.5 (effort high), using moon 0.1.20260920 (native target) and cargo 1.89 on an Apple M2 Ultra. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Toke…》

- - 为什么编程语言的不同会降低token的消耗呢？

关联文章：[《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准》](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)

> 追查结论摘要：观点：MoonBit 借 GC 免借用注解、效应错误 raise 与包级命名空间在 minisql 上将最终源码与输出 tokens 较 Rust 压低 12%，但训练先验不足迫使每次调用重读 11.7k Primer 所增输入税（+\$1.39）几乎抵消输出节约（-\$2.10），净成本优势取决于生态与语料补齐。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：2026-11-24 第六届 IDEA 大会沈向洋「Rethink Computer Science」主旨演讲完整官方实录及 idea.edu.cn 官方新闻稿因站点连接超时未取回全文；大会舞台披露的 MoonBit 1.0「近半年包下载近 1000 万次、近一月 300 万次、生态库 2500 增至 3.6 万个、88 万行 Office 工具 17MB / 增量编译 1-2 秒、底层汇编级形式化验证」及「2027 底至 2028 初追平 Rust 生态」预判尚待 MoonBit 1.0 正式发版说明与第三方统计核验。 [线索](https://www.moonbitlang.com/blog/)（关联：[《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准》](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)）
- `not_disclosed`：姚颂披露「底层 π0.5 + GPT-6 Astra 规划监督将复杂任务成功率从 11% 提至 92.63%、每帧 32 秒、单次测试 14 万美元」的完整评测数据集与实验条件，王嘉平三芯片 Agent 安全硬件原型（BOM \< 1000 元、SPU 延伸至 Harness 层）的芯片架构细节，低空经济白皮书 6.0 完整文本，以及 Mozi Auto Research 与恩华药业/清华大学合作项目的对照实验数据均未见公开论文或白皮书全文披露。 [线索](https://visincept.com/en/engine/egotwin)（关联：[《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准》](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)）

- [《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准》](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)：已穿透 MoonBit 官方博客（moonbit-ai 2024、ai-coding 2024、moonbit-0-9-release 2026-04、seekmoon-from-ide-to-ade 2026-09、building-agents-moonbit 2026-10）、张宏波公开基准仓库 bobzhang/minisql-moonbit-vs-rust（含论文预印本与结果分析）、moonbitlang/office.mbt、SWE-AGI 论文 arXiv:2602.09447、视启未来 EgoTwin 官网及 IDEA-XL/BioKinema 仓库。触发稿「量子位 (QbitAI)」仅作 trigger\_source。核心口径核查纠偏：MoonBit vs Rust「少 12% Token」严格对应 Output Tokens（762k vs 868k）与最终源码体积（172k vs 194k），因 11.7k-token Primer 重读与 13.0% 编译失败率抵消了输出节约，首次全过测试前 Input Tokens 反而高 9%（23.6M vs 21.7M），总 API 成本均值 0.94x（中位数 1.12x）实为噪音区间平手；并纠正触发稿将 EgoTwin 误拼为 GeoTwin 的笔误。
