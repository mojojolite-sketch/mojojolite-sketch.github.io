---
title: "claude-code-action v1.0.290：会话结束恢复 GITHUB_OUTPUT"
type: blog_digest
sector: "AI应用与开发工具"
source: "Anthropic（GitHub Releases）"
published_at: "2026-11-25"
raw_sha256: "35cb89fa8e48f0db9e517f0097bf8bb292bf68e9cbd0b988b30b2a692068a00f"
material_version: "digest-material-35cb89fa8e48f0db9e517f0097bf8bb292bf68e9cbd0b988b30b2a692068a00f@1"
origin_url: "https://github.com/anthropics/claude-code-action/releases/tag/v1.0.290"
trigger_source: "OnePWR Solutions"
trigger_url: "https://github.com/anthropics/claude-code-action/releases/tag/v1.0.290"
trigger_title: "v1.0.290"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.8619
doc_kind: "engineering"
research_lens: "tech_arch"
---

<a id="digest-35cb89fa8e48f0db"></a>
# claude-code-action v1.0.290：会话结束恢复 GITHUB\_OUTPUT

2026-11-25 · Anthropic（GitHub Releases） · 有来源缺口

[本地原件归档](../../../raw/35cb89fa8e48f0db9e517f0097bf8bb292bf68e9cbd0b988b30b2a692068a00f) · 固定材料版本 `digest-material-35cb89fa8e48f0db9e517f0097bf8bb292bf68e9cbd0b988b30b2a692068a00f@1` · [一手原站](https://github.com/anthropics/claude-code-action/releases/tag/v1.0.290)

## 观点

- 观点：==`claude-code-action` v1.0.290 仅含 1 项修复：会话结束时恢复 `GITHUB_OUTPUT`==。
- 定义：GitHub Actions 环境变量输出文件（`GITHUB_OUTPUT`）清理修复版；缺口为未附详述。
- 背景与归属：Anthropic（`github-actions` 发布，2026-11-25）。

## 旧范式痛点与工程基线对照

- 状态污染约束 → PR #2121 在会话结束时还原 `GITHUB_OUTPUT` → ==避免后续 CI 步骤读到被改写的输出路径==（失效边界：仅含单条变更说明）。

---

## 原文摘录与一手信源存证

> v1.0.290 一手发布主体：OnePWR Solutions 原始链接：https://github.com/anthropics/claude-code-action/releases/tag/v1.0.290 发布日期：2026-11-25 归属赛道：AI应用与开发工具 【信源巡检核心摘要】 What's Changed Other changes Restore GITHUB\_OUTPUT when the session ends by
> — 原文摘录，文字段落 1；证据 `digest-material-35cb89fa8e48f0db9e517f0097bf8bb292bf68e9cbd0b988b30b2a692068a00f-excerpt-1@1`

> Changed Other changes Restore GITHUB\_OUTPUT when the session ends by @mhegazy in 2121 Full Changelog : v1.0.289...v1.0.290 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 GitHub；关联未决问题「Robotics startup
> — 原文摘录，文字段落 2；证据 `digest-material-35cb89fa8e48f0db9e517f0097bf8bb292bf68e9cbd0b988b30b2a692068a00f-excerpt-2@1`

> in 2121 Full Changelog : v1.0.289...v1.0.290 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 GitHub；关联未决问题「Robotics startup
> — 原文摘录，文字段落 3；证据 `digest-material-35cb89fa8e48f0db9e517f0097bf8bb292bf68e9cbd0b988b30b2a692068a00f-excerpt-3@1`

一手材料：

- v1.0.290 · Anthropic（GitHub Releases） · [原站](https://github.com/anthropics/claude-code-action/releases/tag/v1.0.290) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/6db6c65800b42bdd641d56724c15cb5c0c58891bde3fd67988ef93eb08149451)
  材料版本 `digest-material-6db6c65800b42bdd641d56724c15cb5c0c58891bde3fd67988ef93eb08149451@1`；获取方式 `http_full_text`。
  > There was an error while loading. Please reload this page. — 原文提取

归属与范围：已离线读取本地 GitHub Release 快照（576 字），核对单条修复 PR #2121。

来源缺口：

- `not_disclosed`：Release 页面仅一行更新摘要，未披露具体缺陷复现细节。

[返回赛道总览](../赛道总览.md#digest-35cb89fa8e48f0db) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
