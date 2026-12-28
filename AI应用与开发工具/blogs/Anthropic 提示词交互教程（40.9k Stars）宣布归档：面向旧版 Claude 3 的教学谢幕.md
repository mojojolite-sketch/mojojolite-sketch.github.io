---
title: "Anthropic 提示词交互教程（40.9k Stars）宣布归档：面向旧版 Claude 3 的教学谢幕"
type: blog_digest
sector: "AI应用与开发工具"
source: "Anthropic（GitHub）"
published_at: "2026-12-21"
raw_sha256: "3ce4847a88b2a5417e60c0b1ac82acf333f01131ff53fdea01971ad2aff24725"
material_version: "digest-material-3ce4847a88b2a5417e60c0b1ac82acf333f01131ff53fdea01971ad2aff24725@1"
origin_url: "https://github.com/anthropics/prompt-eng-interactive-tutorial"
trigger_source: "OnePWR Solutions"
trigger_url: "https://github.com/anthropics/prompt-eng-interactive-tutorial"
trigger_title: "anthropics/prompt-eng-interactive-tutorial — Anthropic's Interactive Prompt Engineering Tutorial"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["企业交付、评测与FDE治理"]
topic_confidence: 0.5063
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
---

<a id="digest-3ce4847a88b2a541"></a>
# Anthropic 提示词交互教程（40.9k Stars）宣布归档：面向旧版 Claude 3 的教学谢幕

2026-12-21 · Anthropic（GitHub） · 有来源缺口

[本地原件归档](../../../raw/3ce4847a88b2a5417e60c0b1ac82acf333f01131ff53fdea01971ad2aff24725) · 固定材料版本 `digest-material-3ce4847a88b2a5417e60c0b1ac82acf333f01131ff53fdea01971ad2aff24725@1` · [一手原站](https://github.com/anthropics/prompt-eng-interactive-tutorial)

## 观点

- 观点：==Anthropic 经典交互式提示词教程（40.9k Stars）已宣布停止维护并计划自 2026-12-21 起归档，因面向已退役 Claude 3 模型编写==。
- 定义：共 9 章加进阶附录的 Jupyter Notebook 提示词工程课程；缺口为未随新版模型更新最佳实践。
- 背景与归属：Anthropic（GitHub 官方教学仓库，最近推送 2026-12-21，引导迁至官方文档与 Claude Academy）。

## 旧范式痛点与工程基线对照

在早期 Claude 3（Haiku / Sonnet / Opus）时代，开发者普遍面对两类入门痛点：

- 零散试错痛点：缺少系统的提示词结构（Prompt Structure）认知，面对幻觉（Hallucinations）、格式偏移与复杂指令（Complex Prompts）时依赖经验拼凑。
- 教学环境割裂痛点：静态文档难以边改边跑，故该仓库以 Jupyter Notebook（附 Example Playground 演练区）和 Google Sheets 插件版（Sheets，官方称交互更友好）降低动手门槛，同时支持通过 AmazonBedrock（AWS 托管模型服务）调用相关用例（Use Cases，包括金融服务 Financial Services 等场景）。

然而，随着底层模型迭代与旧模型退役，继续沿用旧版提示词模板会带来明显的范式错位：

- 退役模型假设失效 → 本教程默认基于 Claude 3 Haiku 编写（含 9 章练习与外部表格答案集） → ==仓库顶部已明示不再维护并将在 2026-12-21 或之后正式归档==（失效边界：原教程内针对旧模型的特定技巧未必仍是当前旗舰模型的最佳默认）。
- 新学习入口切换 → Anthropic 将读者导流至官方最新提示词最佳实践文档与 Claude Academy（官方课程平台） → ==新项目应直接以现行官方文档为准，仅将本仓作为历史教学结构参考==（失效边界：本仓 License 字段为空，且外部 Google Sheets 链接在离线环境下未核验可用性）。

---

## 原文摘录与一手信源存证

> anthropics/prompt-eng-interactive-tutorial — Anthropic's Interactive Prompt Engineering Tutorial 一手发布主体：OnePWR
> — 原文摘录，文字段落 1；证据 `digest-material-3ce4847a88b2a5417e60c0b1ac82acf333f01131ff53fdea01971ad2aff24725-excerpt-1@1`

> 仓库更新：Anthropic's Interactive Prompt Engineering Tutorial (Stars: 40912, Language: Jupyter Notebook) 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Anthropic,
> — 原文摘录，文字段落 2；证据 `digest-material-3ce4847a88b2a5417e60c0b1ac82acf333f01131ff53fdea01971ad2aff24725-excerpt-2@1`

> Interactive Prompt Engineering Tutorial (Stars: 40912, Language: Jupyter Notebook) 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Anthropic,
> — 原文摘录，文字段落 3；证据 `digest-material-3ce4847a88b2a5417e60c0b1ac82acf333f01131ff53fdea01971ad2aff24725-excerpt-3@1`

一手材料：

- anthropics/prompt-eng-interactive-tutorial — Anthropic's Interactive Prompt Engineering Tutorial · Anthropic（GitHub） · [原站](https://github.com/anthropics/prompt-eng-interactive-tutorial) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/4fda25e2eb653da6e0df27ef5b4d39200e7686f4949162a6dec519dd793c5612)
  材料版本 `digest-material-4fda25e2eb653da6e0df27ef5b4d39200e7686f4949162a6dec519dd793c5612@1`；获取方式 `http_full_text`。
  > = README = \> ⚠ No longer maintained. This tutorial was written for models that have been retired, and this repository will be archived on or after December 21, 2026. — 原文提取
  > This course is intended to provide you with a comprehensive step-by-step understanding of how to engineer optimal prompts within Claude. — 原文提取

归属与范围：已离线读取本地 GitHub README 快照（5,961 bytes / 5,959 字），核对停维归档声明（2026-12-21）、40,912 Stars 与 9 章课程结构。

来源缺口：

- `not_disclosed`：仓库 License 字段为空，且原 README 引用的外部 Google Sheets 答案表与 Claude for Sheets 链接在离线环境中未独立验证可用性。
- `unverified_claim`：实体关系入库跳过 (Anthropic --produces--\> prompt-eng-interactive-tutorial)：relationship.status 非法: 'deprecated'

[返回赛道总览](../赛道总览.md#digest-3ce4847a88b2a541) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
