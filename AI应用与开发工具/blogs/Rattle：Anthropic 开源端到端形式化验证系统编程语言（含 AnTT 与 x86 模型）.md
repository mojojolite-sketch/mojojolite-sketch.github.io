---
title: "Rattle：Anthropic 开源端到端形式化验证系统编程语言（含 AnTT 与 x86 模型）"
type: blog_digest
sector: "AI应用与开发工具"
source: "Anthropic (GitHub · anthropics/rattle)"
published_at: "2026-12-19"
raw_sha256: "913f378a6c4bf17bc7224475501e1e97614f1d0a0068fd040ada54b9557d47cc"
material_version: "digest-material-913f378a6c4bf17bc7224475501e1e97614f1d0a0068fd040ada54b9557d47cc@1"
origin_url: "https://github.com/anthropics/rattle"
trigger_source: "AI寒武纪"
trigger_url: "https://mp.weixin.qq.com/s/qls59Ff0Dir0lYCkhsLomQ"
trigger_title: "刚刚，Anthropic推出全新编程语言Rattle：AI写代码自带数学lean形式化证明"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Rattle / AnTT / x86-model", "entity": "Anthropic", "mechanism": "在类 Rust 语言的 MIR 中间表示上赋予形式化语义，用 AnTT 书写 requires/ensures 合约并生成机器码语义保持证明，终点落在 Lean/AnTT 的 x86 与 Linux 形式化模型", "metric_or_tradeoff": "目标 Debug 编译快于 Rust 10 倍且增量 <100 ms，初步测试 zlib 解压为 libdeflate 的 1.5 倍；当前仅支持无 glibc 的 x86-64 Linux，不作生产使用", "source_url": "https://github.com/anthropics/rattle"}]
---

<a id="digest-913f378a6c4bf17b"></a>
# Rattle：Anthropic 开源端到端形式化验证系统编程语言（含 AnTT 与 x86 模型）

2026-12-19 · Anthropic (GitHub · anthropics/rattle) · 有来源缺口

[本地原件归档](../../../raw/913f378a6c4bf17bc7224475501e1e97614f1d0a0068fd040ada54b9557d47cc) · 固定材料版本 `digest-material-913f378a6c4bf17bc7224475501e1e97614f1d0a0068fd040ada54b9557d47cc@1` · [一手原站](https://github.com/anthropics/rattle) · [触发线索（AI寒武纪）](https://mp.weixin.qq.com/s/qls59Ff0Dir0lYCkhsLomQ)

## 观点

- 观点：==Rattle 把 AI 写代码的审查单位从人工读 diff 转向端到端机器码数学证明==，但目前仅属研究预览，编译器自举与硬件模型仍存在未闭合的信任底座。
- 定义：Anthropic 开源的类 Rust 依赖类型语言，含 Rattle 编译器、AnTT 证明助手与 Lean/AnTT x86-Linux 形式化模型。
- 背景与归属：Anthropic 官方 GitHub（Apache-2.0）一手 README 披露，明确标注不维护、不接受 PR、未过安全审计。

## 旧范式痛点与工程基线对照

随着大模型生成代码占比持续上升，现有系统软件工程基线暴露出两条突出短板：一是人工逐行阅读 diff 审查的吞吐远落后于模型产码速度，难以在高并发与底层系统代码中兜底隐蔽逻辑缺陷；二是主流 Rust 与 LLVM 工具链默认只提供内存安全保障，无法将功能正确性证明一路延伸至最终运行的机器码字节，且 Debug 构建编译偏慢。

Rattle（Anthropic 开源的类 Rust 依赖类型系统编程语言）为此设定三项工程目标：全链路正确性（默认内存安全并可扩展至功能正确性证明）、快速编译（目标 Debug 构建比 Rust 快 10 倍，增量编辑到二进制低于 100 ms）以及高性能二进制（全验证自托管 O3 后端对标 LLVM O3）。其代价转换在于将人工代码审查压力前移为合约编写与证明责任，借由三大组件协同落地：

- `rattle/`：语言编译器、程序逻辑、标准库与示例。沿袭 Rust 语法、类型系统与 Polonius 借用检查，允许用 AnTT（基于笛卡尔立方类型论的依赖类型证明助手）编写 `requires` 与 `ensures` 合约；调用方在数学上证明索引不越界后，编译器即可安全删除 `Vec::at` 的运行时边界检查。
- `antt/`：含高阶归纳类型的依赖类型理论与交互式证明助手，用于表达合约与证明责任；已转译并校验 Lean Mathlib（Lean 生态开源数学定理库）的 23 万余条定理。
- `x86-model/`：在 Lean 与 AnTT 中构建的 x86 处理器及 Linux 进程形式化操作语义（含 x86-TSO 内存模型），构成端到端证明的底层锚点。

- 前端将 Rattle 源码降至 MIR（编译器中间表示）并提取合约证明责任 → 已验证后端校验 x86 Linux 二进制保留原 MIR 语义 → ==调用方证毕越界条件后可安全消除运行时边界检查==（带 `--unproved` 构建则保障立即失效）。
- 工具链自举依赖未验证的 AnTT（Rust 构建）并静态链接 musl → 证明终止于测试对齐的 x86/Linux 仿真模型 → ==编译器定理无法严格传递至最终可执行文件，暂不可用于生产==。

## 实测演示、信任边界与开放问题

官方仓库给出三类主要演示结果：

| 模块 | 演示系统 | 披露性能与验证范围 | 边界与注记 |
| --- | --- | --- | --- |
| Rattle | 小表达式语言编译器 | 单行定理保证 Linux 加载运行结果与解释器一致 | 教学级前端与语义 |
| Rattle | 全验证 zlib 解压库 | 初步基准约 1.5 倍于 libdeflate，含内联 AVX-512 汇编证明 | 3 种实现共用 500 行规约，待独立复现 |
| Rattle | 光线追踪渲染器 | 从实数物理方程证明到浮点、SIMD 与多线程，百万几何体媲美工业引擎 | 初步测试口径 |
| AnTT | Mathlib 与 GRH 证明 | 校验 23 万+ Mathlib 定理；验证 Levent Alpöge 与 Claude 的广义黎曼猜想证明（1.4 GB） | GRH 证明尚未通过同行评审 |
| x86-model | Linux 仿真启动 | 可冷启动真实 4 核 Linux 内核并运行 GCC、Python、Java JIT、nginx、Doom 与 Lean | 模型与物理硬件一致性靠测试验证 |

信任底座（TCB）与开放问题决定当前不可用于生产：

- 已知漏洞与自举风险：AnTT 与 Rattle 编译器均存在已知漏洞且未做安全审计；工具链自举依赖未验证的 AnTT（基于 Rust 工具链）并静态链接 musl 库，因此编译器定理无法严格传递至最终 `rattle` 可执行文件。
- 环境假设：证明终止于模拟的 x86/Linux 模型，默认 CPU 和内核无 bug、无调试器挂载、无通过 `/proc` 改写自身内存的行为，且缓存不防御恶意构建文件或伪造缓存。
- 待解技术债：副作用系统尚未统一、合约可读性门槛高、未排除栈/堆溢出与内存耗尽、无法证明恒定时间安全（抗侧信道）、FFI 调 C 函数只能将外部合约作公理，且当前仅支持无 glibc 的 x86-64 Linux 与单用户态进程，工程构建依赖 Bazel。
- 学术谱系：综合了 Rust/Polonius、RustBelt（Rust 形式化语义与安全证明体系）/RefinedRust/Iris/Nola、MiniRust/Miri、CompCert、Swift 泛型、Zig 数据导向设计与 Mimalloc 分配器。

## 交叉核查与口径边界

- 本工作台核查：官方 GitHub README 明确标注研究预览、Apache-2.0 协议、不维护且未过安全审计；zlib 1.5 倍基准、光线追踪演示与 1.4 GB GRH 证明均属初步披露，未见独立第三方复现或同行评审结论。
- 本工作台推断：Rattle 展示了模型辅助形式化证明的工程上限，但在前端语义补齐、自举闭合与多架构/glibc 生态补足前，短期价值主要在验证范式探索与基准参考。

---

## 原文摘录与一手信源存证

> 这个项目目前还没有任何官方公开发布会，但核心代码和设计文档已经公开。它的核心逻辑非常明确：既然未来的代码主要由AI生成，那么人类审查代码的方式就必须变成数学证明。Rattle允许AI在生成代码的同时附带数学形式化证明，一路证明到最终落盘的二进制机器码字节。
> — 原文摘录，文字段落 1；证据 `digest-material-913f378a6c4bf17bc7224475501e1e97614f1d0a0068fd040ada54b9557d47cc-excerpt-1@1`

> 在性能指标上，Rattle提出Debug构建速度要比Rust快10倍，增量编译耗时必须压到100毫秒以内。其自带一个全验证且自托管的O3优化后端，生成的二进制执行效率可以正面叫板LLVM O3。
> — 原文摘录，文字段落 2；证据 `digest-material-913f378a6c4bf17bc7224475501e1e97614f1d0a0068fd040ada54b9557d47cc-excerpt-2@1`

一手材料：

- anthropics/rattle: End-to-end verified Rust-like dependently-typed language · Anthropic · [原站](https://github.com/anthropics/rattle) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/61596a24d46996fc17ba10efa5f6b038f067bca02e87d85172e8d25eb0a310a3)
  材料版本 `digest-material-61596a24d46996fc17ba10efa5f6b038f067bca02e87d85172e8d25eb0a310a3@1`；获取方式 `http_full_text`。
  > Research preview. Not maintained and not accepting contributions. — 原文提取
  > \> \[!WARNING\] \> Rattle is not security audited, so it should not be used for deployment or verification of untrusted or malicious code. — 原文提取

归属与范围：已完整抓取 anthropics/rattle 官方仓库 README.md 一手全文。项目包含 rattle/（类 Rust 依赖类型语言、编译器与自托管后端）、antt/（笛卡尔立方类型论证明助手）与 x86-model/（Lean 与 AnTT 下的 x86/Linux 形式化模型），采用 Apache-2.0 协议作为研究预览开源。仓库明确披露多项信任边界与已知漏洞，禁止用于生产部署或不可信代码验证；文中提及的广义黎曼猜想 Lean 证明（1.4 GB AnTT 证明项）尚未经过学术同行评审。

来源缺口：

- `pending_verification`：仓库中提及的 zlib 解压 1.5 倍于 libdeflate、ray tracer 媲美工业级引擎及 Debug 构建快于 Rust 10 倍均为官方声明的初步基准，未附第三方独立复现。
- `pending_verification`：广义黎曼猜想 Lean 证明（转译为 1.4 GB AnTT 证明项）官方明确标注尚未通过学术同行评审。
- `not_disclosed`：AnTT 与 Rattle 编译器存在已知漏洞且尚未经过安全审计，自举链路仍依赖未验证的 AnTT 与静态链接的 musl 库。

[返回赛道总览](../赛道总览.md#digest-913f378a6c4bf17b) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
