---
title: "google-deepmind/formal-conjectures — A collection of formalized statements of conjectures in Lean."
type: blog_digest
sector: "AI训练与数据"
source: "Google DeepMind · GitHub"
published_at: "2026-12-24"
raw_sha256: "60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d"
material_version: "digest-material-60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d@1"
origin_url: "https://github.com/google-deepmind/formal-conjectures"
trigger_source: "Google DeepMind"
trigger_url: "https://github.com/google-deepmind/formal-conjectures"
user_comments: ""
status: "processed"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.8127
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "occupational_real_bench", "system": "Formal Conjectures", "entity": "Google DeepMind", "mechanism": "在 Lean 4 与 mathlib 生态中仅形式化开放猜想陈述（不含证明），并通过 bench-v{N}-lean4.{X}.{Y} 不可变快照与 AlphaProof 周期性排查错误形式化（misformalization）", "metric_or_tradeoff": "仅覆盖陈述使基准贴近真实数学发现，但缺乏证明检验容易混入细微表述偏差，需人工评审与版本递增（修正进入 v{N+1}）兜底", "source_url": "https://github.com/google-deepmind/formal-conjectures"}]
---

<a id="digest-60d90c51ce431dc0"></a>
# google-deepmind/formal-conjectures — A collection of formalized statements of conjectures in Lean.

2026-12-24 · Google DeepMind · GitHub · 已整理

[本地原件归档](../../../raw/60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d) · 固定材料版本 `digest-material-60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d@1` · [一手原站](https://github.com/google-deepmind/formal-conjectures)

## 观点

- 观点：==Formal Conjectures 通过只形式化开放猜想陈述、分离前沿依赖与锁定不可变基准快照，补齐自动定理证明与自动形式化工具的评测空白==
- 定义：基于 Lean 4 与 mathlib 的开放数学猜想陈述集合，由 Google DeepMind 等作者维护，用于评测自动定理证明器（ATP）与自动形式化工具
- 背景与归属：google-deepmind/formal-conjectures GitHub 仓库与 README，关联 2026 年论文 Formal Conjectures: An Open and Evolving Benchmark for Verified Discovery in Mathematics（arXiv:2605.13171v1），声明非 Google 官方商业产品

## 项目目标、准确度防线与目录解耦

仓库针对现有形式化语料多为已证定理、缺乏开放猜想陈述的缺口，设定三个目标：作为自动定理证明器与自动形式化工具的基准；借形式化消除自然语言猜想的语义歧义；通过暴露缺失定义推动 mathlib 扩展。

无证明陈述容易引入细微的形式化偏差（misformalization）。仓库采用双重防线：社区贡献须经人工评审，同时计划周期性引入 AlphaProof 辅助识别潜在错误形式化。

项目由 lake 管理并依赖 mathlib，按猜想来源组织目录，另设三个特殊目录控制依赖耦合：

- FormalConjecturesUtil：存放 category、question 属性与各类代码检查器（linters）
- FormalConjecturesForMathlib：按 mathlib 目录规范存放尚未合入上游的临时定义，使新增题目脱离 mathlib 月度发版节奏制约
- FormalConjecturesFrontier：允许引入超出 mathlib 范围的外部依赖（包括 Tau Ceti），新增依赖须通过 GitHub Issue 或 leanprover Zulip 讨论确认

## 快照版本规则与许可来源边界

仓库累计 4,632 次提交、约 1.6k 星标与 980 个分支，跟随 mathlib 月度标签发版，lean-toolchain 更新时由 GitHub Actions 自动生成 `v4.{X}.{Y}` 标签。

- 不可变基准快照：采用 `bench-v{N}-lean4.{X}.{Y}` 命名，题目增删或修正错误形式化时递增 benchmark 版本号 N；既有标签永不回改，勘误统一进入 v{N+1}
- 分层开源许可：软件代码遵循 Apache-2.0，其余文档材料遵循 CC-BY 4.0；第三方来源逐条在源文件注明原始 URL，包括 Wikipedia、MathOverflow、OEIS（CC BY-SA 4.0），bbchallenge.org（CC BY 4.0），Equational Theories Project（Apache-2.0）及各 arXiv 论文原始许可

---

## 原文摘录与一手信源存证

> Help clarify the precise meaning of conjectures through formalisation.
> — 原文摘录，文字段落 1；证据 `digest-material-60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d-excerpt-1@1`

> Formalizing mathematical statements without proofs is inherently challenging.
> — 原文摘录，文字段落 2；证据 `digest-material-60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d-excerpt-2@1`

> AlphaProof to help identify potential misformalisations.
> — 原文摘录，文字段落 3；证据 `digest-material-60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d-excerpt-3@1`

一手材料：

- google-deepmind/formal-conjectures — A collection of formalized statements of conjectures in Lean. · Google DeepMind · [原站](https://github.com/google-deepmind/formal-conjectures) · [主体档案：Formal Conjectures](../entities/companies/Formal%20Conjectures.md) / [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) · [本地原件](../../../raw/60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d)
  材料版本 `digest-material-60d90c51ce431dc04c089a0ecd5aaf8154fb9bf8ebb400716d738cef06348f1d@1`；获取方式 `tg_approved_full_text`。
  > Help clarify the precise meaning of conjectures through formalisation. — 原文提取
  > Formalizing mathematical statements without proofs is inherently challenging. — 原文提取

归属与范围：抓取 google-deepmind/formal-conjectures 仓库主页与 README 全文（7,501 字符），梳理目录设计、不可变基准快照版本规则、AlphaProof 辅助勘误机制与许可边界。

[返回赛道总览](../赛道总览.md#digest-60d90c51ce431dc0) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
