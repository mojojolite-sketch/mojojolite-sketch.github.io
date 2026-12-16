# MoonBit

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：由 IDEA 研究院基础软件中心打造并孵化的 AI 原生编程语言与工具链。
- 关联账号与官方入口：
  - Official Site（MoonBit）：[机构／作者主页](https://www.moonbitlang.com/) · 登记对象 `digest-publisher-a0eed806fad4007332091d66` — 由 IDEA 研究院基础软件中心打造并孵化的 AI 原生编程语言与工具链。

<!-- curated-profile:begin -->
## 公司/主体概况
- 基本信息：MoonBit（中文名「月兔」）是由沈向洋创立的粤港澳大湾区数字经济研究院（IDEA 研究院，位于中国深圳）基础软件中心孵化的 AI 原生编程语言平台，2022 年 9 月立项、2023 年 8 月发布，已孵化商业主体「深圳月比特科技有限公司」，官网 [moonbitlang.com](https://www.moonbitlang.com/)，由首席科学家张宏波（前 OCaml 核心开发者、ReScript 作者）领衔。
- 核心产品：提供高语义密度语法、亚秒级类型检查 moon check、Wasm 微秒沙箱 moonx、内建形式化验证 moon prove 及开发环境 SeekMoon，发布 [minisql 基准](https://github.com/bobzhang/minisql-moonbit-vs-rust) 与 office.mbt。
- 融资与商业化：早期依托 IDEA 研究院科研体系支持，独立 VC 融资、估值及商业营收公开资料未披露。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)

2026-11-25 · 来源：MoonBit 官方技术博客与基准仓库 · IDEA 研究院 (SWE-AGI / BioKinema) · 视启未来 (EgoTwin) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md) · [微信原件](../../../../raw/36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64) · 固定版本 `digest-material-36ff1fc5773a8c6cc2bbb43a831174f1334daf002f08194bfb705444c0c67f64@1`

> 世界是重叠的。全球约10亿人用过大模型，约2000万人在数学、编程等领域使用过大模型，而真正了解前沿AI有多强大的人，可能只有5000人。

> 张宏波团队让Opus 5.5分别使用MoonBit和Rust开发数据库引擎，进行了三轮包含约500项测试的对照实验。 在测试通过率几乎相同的情况下，MoonBit消耗的Token比Rust少了12%。而据团队介绍，模型中MoonBit的相关语料规模仅为Rust的1%。

关联一手材料：

- MoonBit vs Rust: AI Agent Token Efficiency on a SQLite-Compatible Engine (minisql)（MoonBit (Hongbo Zhang / IDEA 研究院)）· [原站](https://github.com/bobzhang/minisql-moonbit-vs-rust) · [本地原件](../../../../raw/d631a618a74a02cd382cab908dd007cd6b0b4d493e0e6bd3c52e5e6f3890b493) · 版本 `digest-material-d631a618a74a02cd382cab908dd007cd6b0b4d493e0e6bd3c52e5e6f3890b493@1`
  > This experiment measures how many tokens an AI coding agent (Claude Opus 5.5, effort high, driven by headless Claude Code) spends to build the same SQLite-compatible SQL engine in Rust and in MoonBit, and how large the resulting code is. — 原文提取
- Building Agents, MoonBit is all you need（MoonBit）· [原站](https://www.moonbitlang.com/blog/building-agents-moonbit) · [本地原件](../../../../raw/a267df7ddb7289c5291ff348b2414e02e129de8b035d4f4dc31b17884e64b4de) · 版本 `digest-material-a267df7ddb7289c5291ff348b2414e02e129de8b035d4f4dc31b17884e64b4de@1`
  > An agent is only as trustworthy as the substrate it operates on. — 原文提取
- MoonBit 0.9: Introducing First-Class Formal Verification（MoonBit）· [原站](https://www.moonbitlang.com/blog/moonbit-0-9-release) · [本地原件](../../../../raw/c66496c2b1565aa7f9e236e5f8bcd4fe15494a2a995bbba6c8427c09fcd17492) · 版本 `digest-material-c66496c2b1565aa7f9e236e5f8bcd4fe15494a2a995bbba6c8427c09fcd17492@1`
  > As code generation accelerates, the central problem in software engineering becomes harder to ignore: how do we ensure that AI can generate large amounts of code while still keeping that code reliable and constrained by the properties it is supposed to satisfy? — 原文提取
- MoonBit: Exploring the Design of an AI-Native Language Toolchain（MoonBit）· [原站](https://www.moonbitlang.com/blog/moonbit-ai) · [本地原件](../../../../raw/3c951c33c3e5466ccc58daa401b22dc350fe8cdd9247def29816a3b038151a2b) · 版本 `digest-material-3c951c33c3e5466ccc58daa401b22dc350fe8cdd9247def29816a3b038151a2b@1`
  > Our team's paper, MoonBit: Explore the Design of an AI-Friendly Programming Language , has been accepted for the LLM4Code 2024! — 原文提取
- SeekMoon: From IDE to ADE（MoonBit）· [原站](https://www.moonbitlang.com/blog/seekmoon-from-ide-to-ade) · [本地原件](../../../../raw/a003f0424f559f2bbaff7e0ba7edc89482f0b6471af4a1797332588477e3dead) · 版本 `digest-material-a003f0424f559f2bbaff7e0ba7edc89482f0b6471af4a1797332588477e3dead@1`
  > Today, coding agents can independently complete complex development tasks, ushering software development into a new era in which agents generate code at scale. — 原文提取
- Office for MoonBit (office.mbt): DOCX/XLSX/PPTX/PDF Engines & CLI（MoonBit）· [原站](https://github.com/moonbitlang/office.mbt) · [本地原件](../../../../raw/75b96bc15ea32f70992ddf7944cd97cd3e6b91c2f84a736930823588fce78ab2) · 版本 `digest-material-75b96bc15ea32f70992ddf7944cd97cd3e6b91c2f84a736930823588fce78ab2@1`
  > This repository contains the Office CLI, its integration library, and the document engines they use. Modules have independent package identities; moon.work connects the nine modules for local development. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Toke…》

- - 为什么编程语言的不同会降低token的消耗呢？

关联文章：[《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准》](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)

> 追查结论摘要：观点：MoonBit 借 GC 免借用注解、效应错误 raise 与包级命名空间在 minisql 上将最终源码与输出 tokens 较 Rust 压低 12%，但训练先验不足迫使每次调用重读 11.7k Primer 所增输入税（+\$1.39）几乎抵消输出节约（-\$2.10），净成本优势取决于生态与语料补齐。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：2026-11-24 第六届 IDEA 大会沈向洋「Rethink Computer Science」主旨演讲完整官方实录及 idea.edu.cn 官方新闻稿因站点连接超时未取回全文；大会舞台披露的 MoonBit 1.0「近半年包下载近 1000 万次、近一月 300 万次、生态库 2500 增至 3.6 万个、88 万行 Office 工具 17MB / 增量编译 1-2 秒、底层汇编级形式化验证」及「2027 底至 2028 初追平 Rust 生态」预判尚待 MoonBit 1.0 正式发版说明与第三方统计核验。 [线索](https://www.moonbitlang.com/blog/)（关联：[《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准》](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)）
- `not_disclosed`：姚颂披露「底层 π0.5 + GPT-6 Astra 规划监督将复杂任务成功率从 11% 提至 92.63%、每帧 32 秒、单次测试 14 万美元」的完整评测数据集与实验条件，王嘉平三芯片 Agent 安全硬件原型（BOM \< 1000 元、SPU 延伸至 Harness 层）的芯片架构细节，低空经济白皮书 6.0 完整文本，以及 Mozi Auto Research 与恩华药业/清华大学合作项目的对照实验数据均未见公开论文或白皮书全文披露。 [线索](https://visincept.com/en/engine/egotwin)（关联：[《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准》](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)）

- [《沈向洋 IDEA 矩阵与 MoonBit 实证拆解：AI 原生语言 Token 账本、ADE 接管与 SWE-AGI 基准》](../../blogs/%E6%B2%88%E5%90%91%E6%B4%8B%E5%88%9A%E8%AE%B2%E4%BA%86%E5%A5%BD%E5%A4%9AAI%E9%9D%9E%E5%85%B1%E8%AF%86%E5%95%8A.md)：已穿透 MoonBit 官方博客（moonbit-ai 2024、ai-coding 2024、moonbit-0-9-release 2026-04、seekmoon-from-ide-to-ade 2026-09、building-agents-moonbit 2026-10）、张宏波公开基准仓库 bobzhang/minisql-moonbit-vs-rust（含论文预印本与结果分析）、moonbitlang/office.mbt、SWE-AGI 论文 arXiv:2602.09447、视启未来 EgoTwin 官网及 IDEA-XL/BioKinema 仓库。触发稿「量子位 (QbitAI)」仅作 trigger\_source。核心口径核查纠偏：MoonBit vs Rust「少 12% Token」严格对应 Output Tokens（762k vs 868k）与最终源码体积（172k vs 194k），因 11.7k-token Primer 重读与 13.0% 编译失败率抵消了输出节约，首次全过测试前 Input Tokens 反而高 9%（23.6M vs 21.7M），总 API 成本均值 0.94x（中位数 1.12x）实为噪音区间平手；并纠正触发稿将 EgoTwin 误拼为 GeoTwin 的笔误。
