---
title: "Anthropic 开源 claude-for-legal：单源双部署法律工作流插件与 MCP 套件"
type: blog_digest
sector: "AI应用与开发工具"
source: "Anthropic（GitHub）"
published_at: "2026-12-16"
raw_sha256: "b263c0d4b49ca45c077cbdc49bfcb30103a978661fbceaf5d2182dfb46a02ce9"
material_version: "digest-material-b263c0d4b49ca45c077cbdc49bfcb30103a978661fbceaf5d2182dfb46a02ce9@1"
origin_url: "https://github.com/anthropics/claude-for-legal"
trigger_source: "OnePWR Solutions"
trigger_url: "https://github.com/anthropics/claude-for-legal"
trigger_title: "anthropics/claude-for-legal — A suite of plugins for legal workflows"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.5303
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
---

<a id="digest-b263c0d4b49ca45c"></a>
# Anthropic 开源 claude-for-legal：单源双部署法律工作流插件与 MCP 套件

2026-12-16 · Anthropic（GitHub） · 有来源缺口

[本地原件归档](../../../raw/b263c0d4b49ca45c077cbdc49bfcb30103a978661fbceaf5d2182dfb46a02ce9) · 固定材料版本 `digest-material-b263c0d4b49ca45c077cbdc49bfcb30103a978661fbceaf5d2182dfb46a02ce9@1` · [一手原站](https://github.com/anthropics/claude-for-legal)

## 观点

- 观点：==Anthropic 开源 Claude for Legal，单源覆盖桌面插件与托管代理 API==，内置保守特权默认值与律师复核闸门，不构成法律意见。
- 定义：Apache-2.0 协议的法律代理、技能与 MCP 连接器参考仓库（10,297 Stars）；缺口为不构成法律意见且须执业律师复核。
- 背景与归属：Anthropic（GitHub 开源，最近推送 2026-12-16，含律师责任免责声明）。

## 领域运行图景与关键约束锚点

法律实务（涵盖企业内部商务、隐私、产品、公司法、劳动、诉讼、监管、AI 治理、知识产权与法学院诊所）运行在「强责任归属、高频文档流转、多系统割裂」的严苛约束下：任何对外提交的合同红线、合规评估或诉讼文书都涉及执业特权（Privilege）与未决法理判断，必须由执业律师亲自复核签字并承担职业责任；同时，真实工作流横跨通用协作系统（Slack、Google Drive、Box）与专业法务系统（Ironclad、DocuSign、iManage、Everlaw、CourtListener）。

在此坐标系下，法务团队此前引入 AI 面临两类基线摩擦：通用聊天窗口缺乏业务手册（Playbook）沉淀、引用出处归因与保守特权默认值，每次审合同均需重复灌注背景；单点垂直 SaaS 虽有专用界面，却难以跨多套协作与法务库按统一协议编排。

`claude-for-legal` 从「单一真源双模式部署」切入：既可装为 Claude Cowork（Anthropic 面向知识工作者的协作桌面入口）或 Claude Code 插件，也可经 Claude Managed Agents API 挂载到团队自有工作流引擎背后，复用同一套系统提示词与 `CLAUDE.md` 执业档案：

- 执业领域插件：覆盖公司内部法务、律所与法学院诊所；每套插件先经冷启动访谈写入 `CLAUDE.md` 执业档案，供分诊（Triage）、受理（Intake，案件与需求初筛建档）、起草（Drafter，文书初稿生成）与审阅（Reviewer，条款与风险核对）技能统一读取。
- 定时盯盘配方：内置面向续约提醒（Renewal Watcher，定时扫描合同台账的监控代理）、案件卷宗追踪（Docket Watcher）、监管动态监控（Regulatory Feed Monitor）与期限进度追踪（Tracker）的托管代理范例。
- 命名工作流代理：以岗位方式封装端到端单命令代理（如供应商协议审阅器、DSAR 响应器、终止协议审阅器、权利要求比对表生成器及交接工具 Handoff 等），并明确与 CoCounsel（汤森路透旗下法律 AI 工具）等既有工具协同时的职责边界——全部输出仅为供律师审阅的草稿。

## 安全护栏与适用边界

| 维度 | 仓内设计机制 | 对应约束或边界 |
| --- | --- | --- |
| 部署形态 | Cowork / Claude Code 插件 vs Managed Agents API | 单一提示词源，按团队基础设施选型 |
| 数据连接器 | 通用协作（Slack/Drive/Box）+ 法律库（Ironclad/DocuSign/CourtListener） | 基于 MCP 协议打通文档与判例检索 |
| 责任护栏 | 强制引用出处、显式标明法域假设、提交前设人工闸门 | 明确免责，不代表 Anthropic 法律立场 |
| 外部贡献 | 仓内协议与贡献者许可（CLA，Contributor License Agreement） | Apache-2.0 开源（10,297 Stars / 2,023 Forks） |

- 执业合规约束 → 法律结论涉及未决法理与律师执业特权 → ==插件内置保守默认策略与引用溯源，外发归档前强制律师复核==（失效边界：工具仅加速审阅，法律责任完全归属执业律师）。
- 生态定位约束 → 涵盖法务全职能但无实测准确率榜单 → ==定位为可定制参考套件，区别于开箱即用的自动律师==（失效边界：跨法域规则与内部红线仍须团队在冷启动访谈中自行补齐）。

## 交叉核查与口径边界

- 本工作台核查：核自 `anthropics/claude-for-legal` 官方 GitHub README 与仓库目录树（Apache-2.0、10,297 Stars、2,023 Forks，最近推送 2026-12-16）；仓库未披露任何合同审阅准确率或法律基准跑分。
- 本工作台推断：该套件实质是 Anthropic 将法律场景拆解为可复用 Skill 与 MCP 模板的生态样板，真正决定落地成败的在于企业内部 Playbook 沉淀质量与法务系统的权限审计接入。

---

## 原文摘录与一手信源存证

> anthropics/claude-for-legal — A suite of plugins for legal workflows 一手发布主体：OnePWR Solutions 原始链接：https://github.com/anthropics/claude-for-legal 发布日期：2026-12-16 归属赛道：AI应用与开发工具 【信源巡检核心摘要】 GitHub 仓库更新：A suite of plugins for legal
> — 原文摘录，文字段落 1；证据 `digest-material-b263c0d4b49ca45c077cbdc49bfcb30103a978661fbceaf5d2182dfb46a02ce9-excerpt-1@1`

> 仓库更新：A suite of plugins for legal workflows (Stars: 10297, Language: Python) 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Anthropic, GitHub；关联未决问题「The Best Programming
> — 原文摘录，文字段落 2；证据 `digest-material-b263c0d4b49ca45c077cbdc49bfcb30103a978661fbceaf5d2182dfb46a02ce9-excerpt-2@1`

> (Stars: 10297, Language: Python) 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Anthropic, GitHub；关联未决问题「The Best Programming
> — 原文摘录，文字段落 3；证据 `digest-material-b263c0d4b49ca45c077cbdc49bfcb30103a978661fbceaf5d2182dfb46a02ce9-excerpt-3@1`

一手材料：

- anthropics/claude-for-legal — A suite of plugins for legal workflows · Anthropic（GitHub） · [原站](https://github.com/anthropics/claude-for-legal) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/2f8b01c8823f46aacd336069c59248d3d820cea58c7f0529259b31e748d27e99)
  材料版本 `digest-material-2f8b01c8823f46aacd336069c59248d3d820cea58c7f0529259b31e748d27e99@1`；获取方式 `http_full_text`。
  > Reference agents, skills, and data connectors for the legal workflows we see most — in-house commercial, privacy, product, corporate, employment, litigation, regulatory, AI governance, IP, and the learning side of the practice (law school clinics and students). — 原文提取
  > \> New here? Start with QUICKSTART.md — install in 60 seconds. This README is the full reference. — 原文提取

归属与范围：已离线读取本地 GitHub README 快照（28,916 bytes / 28,827 字），核对双部署模式、MCP 连接器清单、命名代理及律师复核免责声明；未包含定量准确率评测。

来源缺口：

- `not_disclosed`：仓库 README 未提供各法律领域代理在真实合同审查或判例检索任务上的召回率、误报率或耗时基准测试数据。

[返回赛道总览](../赛道总览.md#digest-b263c0d4b49ca45c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
