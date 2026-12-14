---
title: "scaleapi/mcp-atlas — MCP Atlas（真实 MCP 服务器大规模工具调用评测基准与容器化 Harness）"
type: blog_digest
sector: "AI应用与开发工具"
source: "Scale AI Labs"
published_at: "2026-12-09"
raw_sha256: "e7c76588a295d11a2c52a35020db7e918e1b4b7aae3d41e7c1d7dd56221926f9"
material_version: "digest-material-e7c76588a295d11a2c52a35020db7e918e1b4b7aae3d41e7c1d7dd56221926f9@1"
origin_url: "https://github.com/scaleapi/mcp-atlas"
trigger_source: "Scale AI Labs"
trigger_url: "https://github.com/scaleapi/mcp-atlas"
trigger_title: "scaleapi/mcp-atlas — MCP Atlas"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "企业交付、评测与FDE治理"
topic_confidence: 0.8128
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "cost_weighted_gym_verifier", "system": "MCP-Atlas", "entity": "Scale AI Labs", "mechanism": "通过 Docker 托管 36 个版本锁定真实 MCP 服务器与可控干扰工具集，结合基于专家声明拆解的 0/0.5/1 分级 LLM 裁判与 11 类失败归因诊断。", "metric_or_tradeoff": "1000 任务覆盖 220 工具且 98.6% 跨服务器，覆盖率 75% 计通过；复现全集需 10GB 以上内存及 16 个外部密钥与数据配置。", "source_url": "https://github.com/scaleapi/mcp-atlas"}]
---

<a id="digest-e7c76588a295d11a"></a>
# scaleapi/mcp-atlas — MCP Atlas（真实 MCP 服务器大规模工具调用评测基准与容器化 Harness）

2026-12-09 · Scale AI Labs · 有来源缺口

[本地原件归档](../../../raw/e7c76588a295d11a2c52a35020db7e918e1b4b7aae3d41e7c1d7dd56221926f9) · 固定材料版本 `digest-material-e7c76588a295d11a2c52a35020db7e918e1b4b7aae3d41e7c1d7dd56221926f9@1` · [一手原站](https://github.com/scaleapi/mcp-atlas)


<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1. Overall performance across 20 frontier models on the full 1,000-task set wi…](assets/auto_pdf_e7c76588_fig1.webp)
![原论文 p.9 · Figure 2. Efficiency Pareto frontier. Each point is a model, positioned by mean wall…](assets/auto_pdf_e7c76588_fig2.webp)
![原论文 p.10 · Figure 3. Public versus private split performance for all 20 models, ordered by over…](assets/auto_pdf_e7c76588_fig3.webp)
<!-- primary-visual-gallery:end -->

## 观点

- 观点：MCP Atlas 以 36 个真实 MCP 服务器与 220 个工具 检验跨服务编排，20 模型实证显示失败主因集中在认知综合（63.3%）与拒用工具策略失配。
- 定义：Scale AI Labs 开源的 容器化 MCP 工具调用基准与 Harness，覆盖 1,000 项多步任务与声明拆解裁判，聚焦工具发现、参数合规与错误恢复。
- 背景与归属：Scale AI Labs 团队出品；利益披露：商业评测机构，开源半数任务并保留 500 私有集。

## 基准规模与真实 MCP 沙盒架构

MCP Atlas 面向生产级 Model Context Protocol（MCP）工作流构建，托管于 GitHub（Scale AI 组织下，巡检快照 167 Stars，代码采用 MIT 协议），对应论文于 2026-01-31 首投 arXiv 并在 2026-05-19 更新至 v3。

- 任务与工具构成：全集包含 1,000 项单轮自然语言任务，跨越 36 个版本锁定的开源真实 MCP 服务器与 220 个工具（覆盖搜索、代码执行、文件系统、MongoDB、Airtable、Git/GitHub、金融 API 等）；公开集在 Hugging Face 以 CC-BY-4.0 释放 500 项任务，另保留 500 项私有集防止过拟合与数据泄露。
- 复杂度与干扰设计：任务提示词刻意隐去工具名与显式参数提示，单任务需 3–6 次工具调用，98.6% 要求跨服务器编排，约三分之一含条件分支；每次仅向模型暴露 10–25 个工具（含 3–7 个目标工具与 5–10 个同类干扰项，如 Exa Search、DuckDuckGo Search 与 Brave Search 并列），以此测试工具发现精度。
- 容器化沙盒与 v2.0.0 架构：36 个服务器分为 20 个免配置默认启用、11 个需 API 密钥与 5 个需密钥加业务数据导入三类。预构建镜像 ghcr.io/scaleapi/mcp-atlas:1.2.8 要求至少 8 GB（建议 10 GB 以上）Docker 内存，首次在 Uvicorn 1984 端口强制校验 SANDBOX_AUTH_TOKEN 令牌；仓库在 v2.0.0 将多轮 Agent Harness 由 Python 改写为 TypeScript，运行于 3001 端口并暴露 /v2/mcp_eval/run_agent 接口。

## 声明拆解评分与 11 类失败诊断

为规避轨迹强匹配对合理替代路径的误罚，MCP Atlas 将参考轨迹仅用于诊断分析，最终得分采用 基于专家声明拆解的 LLM 裁判。

- 覆盖率与通过阈值：每项任务的标准答案被拆分为独立可核查声明，裁判逐条给出 0（错误）、0.5（部分正确）或 1（正确）分；任务覆盖率（Coverage）为各声明均值，达到 75% 及以上计为通过（Pass）。仓库 v2 评测脚手架默认裁判模型设为 gemini/gemini-3.1-pro-preview（早期榜单说明使用温度 0.0 的 Gemini-2.5-Pro），单任务工具调用预算上限 100 次。
- 认知失败高于工具调用失败：arXiv v3 对 20 个前沿模型的 11 类自动诊断显示，认知类失败占 63.3%（含任务误解、合成错误、响应解析失误、提前终止与幻觉等），工具调用类失败占 36.7%。
- 工具调用失败细分与策略失配：工具类失败中，完全未调用工具占 10.5%、错误恢复失败占 10.3%、选错工具占 9.0%、参数格式错误占 6.9%。部分强推理模型呈现显著拒用工具倾向，例如 o3 Pro 在 40.1% 的失败任务中未发起任何工具调用，Claude Haiku 4.5 与 GPT-5.1 分别达 25.7% 与 22.9%。

## 前沿模型演进与生态接入

自 2025-09 发布私有榜单至 2026 年底，前沿模型在 MCP Atlas 上的通过率跨越了超过 45 个百分点：

| 阶段与协议 | 代表领先模型 | 通过率 | 备注与口径 |
|---|---|---|---|
| 2025-09 首发私有集（11 模型） | GPT-5 | 44.5% | 中位模型 Kimi-K2 为 23.9% |
| 2026-05 论文 v3（20 模型全集） | Muse Spark / Claude Opus 4.7 / Gemini 3.1 Pro Preview | 82.2% / 79.1% / 78.2% | 开源最高为 GLM-5.1（75.6%） |
| 2026-04 重评协议最新榜单（22 模型） | Gemini 4 Argon / Muse Spark 1.1 / Claude Fable 5.1 | 90.7% / 88.1% / 87.2% | 全集 1,000 任务，上限 100 次调用 |

在工程生态侧，NVIDIA NeMo Gym 与 EvalScope 均已内置 MCP Atlas 原生适配教程，直接对接 1984 端口的 /enabled-servers、/list-tools 与 /call-tool 接口进行离线或分布式评测。本工作台推断，当头部模型在当前 1,000 任务集上突破 90% 通过率后，MCP 评测区分度将从静态只读查询转向带状态回滚、长程写操作与权限边界控制的下一代环境。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 服务器规模 | 2025-09 博客称 40+ 服务器、300+ 工具 | 本工作台核查：arXiv v3 与仓库实装为 36 个服务器、220 个工具。 |
| 仓库语言 | 元信息标 Python（Stars 167） | 本工作台核查：v2.0.0 将 Harness 改写为 TypeScript，沙盒仍用 Python Uvicorn。 |
| 榜单跨期对比 | GPT-5 44.5% 升至 Gemini 4 Argon 90.7% | 本工作台核查：2026-04 重评协议设 100 次调用上限，裁判模型版本亦有更替。 |
| 复现门槛 | MIT Harness 与 500 公开任务 | 本工作台核查：仅 20 服务器免密钥，余 16 个需外部 API 密钥或业务数据导入。 |

---

## 原文摘录与一手信源存证

> GitHub 仓库更新：MCP Atlas (Stars: 167, Language: Python)
> — 原文摘录，文字段落 1；证据 `digest-material-e7c76588a295d11a2c52a35020db7e918e1b4b7aae3d41e7c1d7dd56221926f9-excerpt-1@1`

一手材料：

- scaleapi/mcp-atlas — MCP Atlas · Scale AI Labs · [原站](https://github.com/scaleapi/mcp-atlas) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/3797fe93eff7b264a69480400c66a18c2899e1163c4d8bfc64af0d0aea0992cd)
  材料版本 `digest-material-3797fe93eff7b264a69480400c66a18c2899e1163c4d8bfc64af0d0aea0992cd@1`；获取方式 `http_full_text`。
  > MCP-Atlas evaluates how well AI agents use tools to complete real-world tasks, across 36 Model Context Protocol (MCP) servers in a reproducible Docker sandbox, scored with an LLM-as-judge. — 原文提取
  > ). All are open-source and version-pinned for reproducibility. — 原文提取
- MCP-Atlas: A Large-Scale Benchmark for Tool-Use Competency with Real MCP Servers · Scale AI Labs (Chaithanya Bandi, Razvan-Gabriel Dumitru et al.) · [原站](https://arxiv.org/abs/2602.00933) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/f828a95384089456c3e609ca3dcb4a47b11c6b8cf7cff0ad6c6a0cf347481147)
  材料版本 `digest-material-f828a95384089456c3e609ca3dcb4a47b11c6b8cf7cff0ad6c6a0cf347481147@1`；获取方式 `http_full_text`。
  > Abstract:The Model Context Protocol (MCP) is emerging as a standard interface through which large language model (LLM) agents discover and invoke external tools. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- MCP Atlas - Scale Labs Leaderboard · Scale AI Labs · [原站](https://labs.scale.com/leaderboard/mcp_atlas) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/69ec0e9453586226ee3fc556353cf2671662f1f36f2d1265e9f155bfcbc39389)
  材料版本 `digest-material-69ec0e9453586226ee3fc556353cf2671662f1f36f2d1265e9f155bfcbc39389@1`；获取方式 `http_full_text`。
  > In April 2026, Scale updated the MCP-Atlas evaluation, upgrading the scoring judge and adding retry handling for transient tool errors. — 原文提取
  > MCP-Atlas evaluates how well language models handle real-world tool use through the Model Context Protocol (MCP). — 原文提取
- ScaleAI/MCP-Atlas Dataset · Scale AI · [原站](https://huggingface.co/datasets/ScaleAI/MCP-Atlas) · [主体档案：Scale AI Labs](../entities/companies/Scale%20AI%20Labs.md) · [本地原件](../../../raw/0234f4ed9d4659f44acee5bebd86bdb97da383b70b386754c210e8022870cf4f)
  材料版本 `digest-material-0234f4ed9d4659f44acee5bebd86bdb97da383b70b386754c210e8022870cf4f@1`；获取方式 `http_full_text`。
  > \["fetch\_fetch","whois\_whois\_domain","github\_search\_repositories","github\_search\_code","github\_search\_users","github\_get\_issue","github\_list\_issues","github\_search\_issues","github\_get\_issue\_comments","github\_get\_repository","github\_get\_commit","github\_list\_commits","github\_get\_file\_contents","github\_list\_branches","mcp-... — 原文提取
  > I've been looking into contributions in open source videogames and I'm curious about the longevity of this one open source project. — 原文提取

归属与范围：已穿透核验 scaleapi/mcp-atlas GitHub 仓库（MIT 协议、v2.0.0 TypeScript Harness、Docker 镜像 1.2.8）、arXiv 论文 2602.00933v3（2026-05-19 修订，Chaithanya Bandi 与 Razvan-Gabriel Dumitru 等 23 位作者）、Scale Labs 官方榜单（2026 年底更新至 April 2026 重评协议）及 Hugging Face 公开数据集（ScaleAI/MCP-Atlas，CC-BY-4.0）。

来源缺口：

- `not_disclosed`：基准全集 1,000 项任务中保留 500 项私有集用于防泄露与榜单完整性校验，未对外公开任务内容。 [线索](https://arxiv.org/abs/2602.00933)
- `unavailable`：36 个 MCP 服务器中有 11 个需自备第三方 API 密钥、5 个需额外业务数据导入，无密钥环境仅默认启用 20 个服务器。 [线索](https://github.com/scaleapi/mcp-atlas)

[返回赛道总览](../赛道总览.md#digest-e7c76588a295d11a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
