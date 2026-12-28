---
title: "Anthropic 开源 defending-code-reference-harness：Claude 漏洞挖掘与检测响应参考管线"
type: blog_digest
sector: "AI应用与开发工具"
source: "Anthropic（GitHub）"
published_at: "2026-08-06"
raw_sha256: "06d7ac59395943b9089951b2443254ec679b7bd88c46edbdc26f4dc924893c22"
material_version: "digest-material-06d7ac59395943b9089951b2443254ec679b7bd88c46edbdc26f4dc924893c22@1"
origin_url: "https://github.com/anthropics/defending-code-reference-harness"
trigger_source: "OnePWR Solutions"
trigger_url: "https://github.com/anthropics/defending-code-reference-harness"
trigger_title: "anthropics/defending-code-reference-harness — Skills for threat modeling, scanning, triage, patching, plus an autonomous scanning harness you can /customize"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["沙盒、推理与状态基建"]
topic_confidence: 0.4738
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
---

<a id="digest-06d7ac59395943b9"></a>
# Anthropic 开源 defending-code-reference-harness：Claude 漏洞挖掘与检测响应参考管线

2026-08-06 · Anthropic（GitHub） · 有来源缺口

[本地原件归档](../../../raw/06d7ac59395943b9089951b2443254ec679b7bd88c46edbdc26f4dc924893c22) · 固定材料版本 `digest-material-06d7ac59395943b9089951b2443254ec679b7bd88c46edbdc26f4dc924893c22@1` · [一手原站](https://github.com/anthropics/defending-code-reference-harness)

## 观点

- 观点：==Anthropic 开源 Claude 代码防御参考管线，将漏洞发现固化为侦察—扫描—分诊—报告—修复闭环并强制 gVisor 沙箱隔离==。
- 定义：包含 Claude Code 交互技能与 Python 自主扫描管线的参考实现（8,099 Stars）；缺口为已停止维护且不直接开箱适配所有语言。
- 背景与归属：Anthropic（GitHub 开源仓库，最近推送 2026-08-06，无标准许可证标识）。

## 旧范式痛点与工程基线对照

安全团队将 LLM 用于源代码漏洞挖掘时，常受制于两类旧基线痛点：

- 纯静态规则扫描基线：误报率高、缺少上下文语义推理，且难以构造可复现的验证用例（PoC）与可直接合入的修复补丁。
- 裸跑自主 Agent 基线：直接让大模型执行目标代码或测试脚本存在高危逃逸风险，且不同语言、检测器与漏洞类别的工程边界难以统一复用。

本仓库基于 Anthropic 与多家安全团队合作（结合 Claude Mythos Preview 实践经验）提炼的最佳实践（Practices，可复用的工程范式），提供了双轨架构与多云接入能力（支持 Claude 原生 API 及 AWS Bedrock 托管模型平台、Google Vertex AI 机器学习平台或 Azure）：

- 交互式安全技能（低风险读写）：`/quickstart`、`/threat-model`、`/vuln-scan`、`/triage`（漏洞分诊与优先级核定）、`/patch`（补丁生成，基于静态 `TRIAGE.json` 或 `VULN-FINDINGS.json` 报告时仅读写文件）、`/customize`（辅助移植到其他语言与检测器）。
- 自主防御管线（需强隔离）：`harness/` 目录下的 `vuln-pipeline` 默认针对 C/C++ 内存漏洞配置，借助 Docker 与 ASAN（AddressSanitizer，内存越界与释放后使用检测器）完成验证；`dnr_harness/` 目录的 `dnr-pipeline` 则面向检测与响应场景，假设攻击者已进入日志并配合 `targets/dnrcanary/` 演示靶场（DEMO）运行验证。

## 管线阶段、沙箱安全边界与适用性

| 模块 / 轨道 | 入口与产物 | 执行权限与安全要求 | 适用场景与局限 |
| --- | --- | --- | --- |
| 预防性交互技能 | `/threat-model`、`/vuln-scan`、`/triage`、`/patch` | 仅读写文件，审批后可非沙箱运行 | 适合人工复核与探索性排查 |
| 自主漏洞管线 | `vuln-pipeline`（侦察、发现、验证、报告、修复） | 执行目标代码，默认强制 gVisor 沙箱 | C/C++ 内存漏洞参考，需 `/customize` 移植 |
| 检测与响应轨道 | `/dnr-hunt`、`/dnr-respond`、`dnr-pipeline` | 需在 `127.0.0.1` 运行演示应用验证 PoC | 日志威胁狩猎、影响定界与响应建议 |
| 托管替代产品 | Claude Security（官方托管服务） | 多项目统一扫描与多阶段验证 | 面向不愿自建维护管线的团队 |

- 执行风险约束 → 自主管线及针对管线结果的 `/patch` 会真实编译或运行目标代码 → ==默认拒绝在 gVisor 沙箱之外运行（须先运行 `scripts/setup_sandbox.sh` 并经 `bin/vp-sandboxed` 启动）==（失效边界：用户可显式覆盖跳过限制，但会失去容器级内核隔离）。
- 参考实现定位 → 仓库已明确标注不再维护、不接受外部 PR，且默认不直接输出生产级漏洞定级（如 CVSS 通用漏洞评分系统）或云端临时凭证（STS）自动化编排 → ==工程团队仅应复用其管线形态、提示词与沙箱框架==（失效边界：需自行按目标语言、检测器与合规要求二次开发）。

---

## 原文摘录与一手信源存证

> anthropics/defending-code-reference-harness — Skills for threat modeling, scanning, triage, patching, plus an autonomous scanning harness you can /customize 一手发布主体：OnePWR
> — 原文摘录，文字段落 1；证据 `digest-material-06d7ac59395943b9089951b2443254ec679b7bd88c46edbdc26f4dc924893c22-excerpt-1@1`

> 仓库更新：Skills for threat modeling, scanning, triage, patching, plus an autonomous scanning harness you can /customize (Stars: 8099, Language: Python) 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Anthropic, GitHub；关联未决问题「We Built An AI Coworker
> — 原文摘录，文字段落 2；证据 `digest-material-06d7ac59395943b9089951b2443254ec679b7bd88c46edbdc26f4dc924893c22-excerpt-2@1`

> patching, plus an autonomous scanning harness you can /customize (Stars: 8099, Language: Python) 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Anthropic, GitHub；关联未决问题「We Built An AI Coworker
> — 原文摘录，文字段落 3；证据 `digest-material-06d7ac59395943b9089951b2443254ec679b7bd88c46edbdc26f4dc924893c22-excerpt-3@1`

一手材料：

- anthropics/defending-code-reference-harness — Skills for threat modeling, scanning, triage, patching, plus an autonomous scanning harness you can /customize · Anthropic（GitHub） · [原站](https://github.com/anthropics/defending-code-reference-harness) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/4a93219fb3de84d0f30cf51fef538f3a6d697838985bc03b82e76730147bf37a)
  材料版本 `digest-material-4a93219fb3de84d0f30cf51fef538f3a6d697838985bc03b82e76730147bf37a@1`；获取方式 `http_full_text`。
  > A reference implementation for autonomous vulnerability discovery and remediation with Claude, based on our learnings from partnering with security teams at several organizations since launching Claude Mythos Preview. — 原文提取
  > This repo is not maintained and is not accepting contributions. — 原文提取

归属与范围：已离线读取本地 GitHub 仓库 README 快照（39,994 bytes / 39,862 字），核对双轨技能清单、gVisor 强制隔离条件及维护状态；仓库未指定标准开源许可证（NOASSERTION）。

来源缺口：

- `not_disclosed`：仓库明确标注不再维护（not maintained）且许可证字段为 NOASSERTION，未提供跨语言基准召回率、误报率及 CVSS 自动定级实测对比数据。
- `unverified_claim`：实体关系入库跳过 (Anthropic --produces--\> defending-code-reference-harness)：relationship.status 非法: 'deprecated'

[返回赛道总览](../赛道总览.md#digest-06d7ac59395943b9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
