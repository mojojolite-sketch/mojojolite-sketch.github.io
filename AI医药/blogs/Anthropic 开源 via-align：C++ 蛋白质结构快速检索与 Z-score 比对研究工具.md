---
title: "Anthropic 开源 via-align：C++ 蛋白质结构快速检索与 Z-score 比对研究工具"
type: blog_digest
sector: "AI医药"
source: "Anthropic, PBC（GitHub）"
published_at: "2026-12-16"
raw_sha256: "319e8ebf06de2505a71b7640f9c18e5a76621e418a38e16364bf66e20219ddf9"
material_version: "digest-material-319e8ebf06de2505a71b7640f9c18e5a76621e418a38e16364bf66e20219ddf9@1"
origin_url: "https://github.com/anthropics/via-align"
trigger_source: "Anthropic, PBC"
trigger_url: "https://github.com/anthropics/via-align"
trigger_title: "anthropics/via-align — Fast search and alignment of protein structures."
user_comments: ""
status: "processed_with_gaps"
primary_topic: "从头蛋白与分子设计"
topic_confidence: 0.738
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
---

<a id="digest-319e8ebf06de2505"></a>
# Anthropic 开源 via-align：C++ 蛋白质结构快速检索与 Z-score 比对研究工具

2026-12-16 · Anthropic, PBC（GitHub） · 有来源缺口

[本地原件归档](../../../raw/319e8ebf06de2505a71b7640f9c18e5a76621e418a38e16364bf66e20219ddf9) · 固定材料版本 `digest-material-319e8ebf06de2505a71b7640f9c18e5a76621e418a38e16364bf66e20219ddf9@1` · [一手原站](https://github.com/anthropics/via-align)

## 观点

- 观点：==Anthropic 开源 C++ 蛋白质结构快速检索与比对研究工具 `via-align`（Apache-2.0），同时输出打分与统计显著性 Z-score==。
- 定义：支持 PDB/mmCIF 结构的成对比对与数据库检索工具（71 Stars）；缺口为明确标注「研究产物、不再维护」。
- 背景与归属：Anthropic, PBC（GitHub 开源，最近推送 2026-12-16，Linux x86-64/ARM64）。

## 旧范式痛点与工程基线对照

结构生物学在面对百万级 AlphaFold（蛋白质三维结构预测模型）预测库与实验晶体结构时，常遇到筛选速度与低序列相似度比对的双重瓶颈：

- 低序列一致性漏检：两条蛋白链仅有 15% 氨基酸相同，但三维折叠高度一致；单纯依靠序列比对难以发现此类远缘结构相似性。
- 噪声命中混杂：大规模数据库检索列表尾部存在大量偶然命中，若缺少统一统计显著性度量（Z-score）与灵活过滤阈值，研究者难以快速收敛高置信度结果。

`via-align`（C++ 编写，支持单链指定如 `a.pdb:B`、文件夹检索及全库两两比对）兼容 PDB（蛋白质数据库格式）与 mmCIF（支持 `.gz` 压缩）结构文件，将搜索排序与三维叠合比对合二为一：

## 安装环境、命令接口与判读口径

| 维度 | 仓库披露规范 | 备注与约束 |
| --- | --- | --- |
| 编译与运行（Install） | Linux（glibc，x86-64/ARM64）、g++ >= 11、make、zlib | 明确不兼容 clang；macOS 尚未测试 |
| 检索与叠合 | `via-align query.pdb folder/`（默认屏显前 50，`--superpose` 留前 100） | 支持 `--min-z`、`--min-score`、`--max-hits` 过滤 |
| 比对评估指标 | RMSD（均方根偏差，单位 Angstrom 埃，基于 C-alpha 碳骨架）与 Z-score | 示例中 139 残基（占较长链 91%）RMSD 为 2.0 埃，Z=17 |
| 参考数据集 | 引用 TED（Lau et al., Science 2024，227 万结构域数据库） | 采用 `--adjust off` 在 9/16 子库中对比评估 |

- 高置信度判读机制 → 即使序列一致性仅 15%，三维叠合的 Z-score=17 与 RMSD=2.0 埃仍能清晰确认结构相似 → ==支持用 `hits.tsv` 第 4 列（`Z >= 8`）快速筛出强匹配==（失效边界：列表低分端存在大量偶然命中，需人工复核）。
- 工程交付边界 → 仅针对 Linux CPU 环境编译，且仓库顶部明确标注「研究产物（Research artifact）、不再维护、不接受外部贡献」 → ==适合作为生物信息学离线实验或基准对比组件==（失效边界：本快照未摘录与 Foldseek/TM-align 等主流工具的完整耗时对比表）。

---

## 原文摘录与一手信源存证

> anthropics/via-align — Fast search and alignment of protein structures.
> — 原文摘录，文字段落 1；证据 `digest-material-319e8ebf06de2505a71b7640f9c18e5a76621e418a38e16364bf66e20219ddf9-excerpt-1@1`

一手材料：

- anthropics/via-align — Fast search and alignment of protein structures. · Anthropic, PBC（GitHub） · [原站](https://github.com/anthropics/via-align) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/a465f20b2164943dbefb11d42fbd51fbad92e1f35309253aec0e6045f9aa1150)
  材料版本 `digest-material-a465f20b2164943dbefb11d42fbd51fbad92e1f35309253aec0e6045f9aa1150@1`；获取方式 `http_full_text`。
  > \> Research artifact. Not maintained and not accepting contributions. — 原文提取
  > via-align finds and aligns similar protein structures. A search finds and ranks the hits of each query; an alignment then aligns every hit and gives it a Z-score. — 原文提取

归属与范围：已离线读取本地 GitHub README 快照（26,099 bytes），核对编译要求、命令行过滤参数、RMSD/Z-score 示例与 TED 参考库说明；仓库标注为不再维护的研究产物。

来源缺口：

- `not_disclosed`：仓库明确标注为不再维护的研究产物（Research artifact），未在首页摘录完整的 macOS 适配状态及与 Foldseek/TM-align 等外部基线的全面速度—召回率对比表。
- `unverified_claim`：实体关系入库跳过 (Anthropic --produces--\> via-align)：relationship.status 非法: 'deprecated'

[返回赛道总览](../赛道总览.md#digest-319e8ebf06de2505) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
