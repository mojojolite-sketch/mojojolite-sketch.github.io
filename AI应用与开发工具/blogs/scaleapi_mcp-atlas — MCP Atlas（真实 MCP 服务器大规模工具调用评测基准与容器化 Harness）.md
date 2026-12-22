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

## 观点
- 观点：==MCP Atlas 以 36 个真实 MCP 服务器与 220 个工具检验跨服务编排，20 模型实证显示失败主因集中在认知综合（63.3==%）与拒用工具策略失配。
- 定义：Scale AI Labs 开源的容器化 MCP 工具调用基准与 Harness，覆盖 1,000 项多步任务与声明拆解裁判，聚焦工具发现、参数合规与错误恢复。
- 背景与归属：Scale AI Labs 团队出品（GitHub MIT 协议、Hugging Face CC-BY-4.0）；利益披露：商业评测机构，开源半数任务并保留 500 私有集。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1. Overall performance across 20 frontier models on the full 1,000-task set wi…](assets/auto_pdf_e7c76588_fig1.webp)
![原论文 p.9 · Figure 2. Efficiency Pareto frontier. Each point is a model, positioned by mean wall…](assets/auto_pdf_e7c76588_fig2.webp)
![原论文 p.10 · Figure 3. Public versus private split performance for all 20 models, ordered by over…](assets/auto_pdf_e7c76588_fig3.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

早期大模型工具评测多依赖合成接口与单一参考轨迹强匹配，存在两大盲区：模拟工具缺少真实外部服务的延迟与多源耦合，难以检验容错能力；强匹配轨迹则会误罚采用合理替代路径的模型。为此，Scale AI Labs 构建了面向生产级 MCP（Model Context Protocol，模型上下文协议，让大模型按统一标准连接外部工具与数据源的开放接口）工作流的开源基准 MCP Atlas。项目托管于 GitHub（Scale AI 组织下，巡检快照 167 Stars，MIT 协议），论文于 2026-01-31 首投 arXiv 并在 2026-05-19 更新至 v3。

基线规模上，全集包含 1,000 项单轮自然语言任务，跨越 36 个版本锁定的开源真实 MCP 服务器与 220 个工具（覆盖搜索、代码执行、文件系统、MongoDB、Airtable、Git/GitHub、金融 API 等）；公开集在 Hugging Face 以 CC-BY-4.0 释放 500 项任务，另保留 500 项私有集防止过拟合与数据泄露。任务提示词刻意隐去工具名与显式参数提示，单任务需 3–6 次工具调用，98.6% 要求跨服务器编排，约三分之一含条件分支；每次仅暴露 10–25 个工具（含 3–7 个目标工具与 5–10 个同类干扰项，如 Exa Search、DuckDuckGo Search 与 Brave Search 并列），以此测试工具发现精度。

## 机制：容器化沙盒、声明拆解评分与 11 类失败诊断

36 个服务器按配置门槛分为 20 个免配置默认启用、11 个需 API 密钥与 5 个需密钥加业务数据导入三类。仓库在 v2.0.0 将多轮 Agent Harness（负责驱动模型循环、解析调用与回填结果的评测框架）由 Python 改写为 TypeScript，运行于 3001 端口并暴露 `/v2/mcp_eval/run_agent` 接口；底层沙盒仍基于 Python Uvicorn（轻量异步 Web 服务容器）运行于 1984 端口。

评分机制上，MCP Atlas 将参考轨迹仅用于诊断分析，最终得分采用基于专家声明拆解的 LLM 裁判（由强模型按标准事实清单逐条核验答案的自动评分机制）。每项任务的标准答案拆分为独立可核查声明，裁判逐条给 0（错误）、0.5（部分正确）或 1（正确）分；各声明均值记为覆盖率（Coverage，衡量回答命中关键事实的比例），达到 75% 及以上计为通过（Pass）。仓库 v2 默认裁判模型设为 `gemini/gemini-3.1-pro-preview`（早期榜单使用温度 0.0 的 `Gemini-2.5-Pro`），单任务工具调用预算上限 100 次。

arXiv v3 对 20 个前沿模型的 11 类自动诊断显示，认知类失败占 63.3%（含任务误解、合成错误、响应解析失误、提前终止与幻觉），工具调用类失败占 36.7%。工具类失败细分为：完全未调用工具 10.5%、错误恢复失败 10.3%、选错工具 9.0%、参数格式错误 6.9%。部分强推理模型呈现显著「拒用工具策略失配」（过度依赖参数记忆直接作答而跳过工具检索）：o3 Pro 在 40.1% 的失败任务中未发起任何工具调用，Claude Haiku 4.5 与 GPT-5.1 分别达 25.7% 与 22.9%。

## 前沿模型演进与生态接入

自 2025-09 发布私有榜单至 2026 年底，前沿模型通过率跨越超 45 个百分点：

| 阶段与协议 | 代表领先模型 | 通过率 | 备注与口径 |
|---|---|---|---|
| 2025-09 首发私有集（11 模型） | GPT-5 | 44.5% | 中位模型 Kimi-K2 为 23.9% |
| 2026-05 论文 v3（20 模型全集） | Muse Spark / Claude Opus 4.7 / Gemini 3.1 Pro Preview | 82.2% / 79.1% / 78.2% | 开源最高为 GLM-5.1（75.6%） |
| 2026-04 重评协议最新榜单（22 模型） | Gemini 4 Argon / Muse Spark 1.1 / Claude Fable 5.1 | 90.7% / 88.1% / 87.2% | 全集 1,000 任务，上限 100 次调用 |

生态侧，NVIDIA NeMo Gym 与 EvalScope 均已内置原生适配教程，直接对接 1984 端口的 `/enabled-servers`、`/list-tools` 与 `/call-tool` 接口开展离线或分布式评测。本工作台推断，当头部模型在当前 1,000 任务集突破 90% 通过率后，MCP 评测区分度将从静态只读查询转向带状态回滚、长程写操作与权限边界控制的下一代环境。

## 工程边界与可复现条件

1. 资源与鉴权门禁：预构建镜像 `ghcr.io/scaleapi/mcp-atlas:1.2.8` 要求至少 8 GB（建议 10 GB 以上）Docker 内存，且首次在 1984 端口强制校验 `SANDBOX_AUTH_TOKEN` 令牌。
2. 密钥与数据门槛：36 个服务器中仅 20 个免密钥默认启用，其余 11 个需外部 API 密钥、5 个需密钥加业务数据导入；开源公开集仅覆盖 500 项任务，跨期对比还需留意 2026-04 重评协议 100 次调用上限与裁判模型版本更替。

## 交叉核查与口径边界

- 本工作台核查（规模与语言纠偏）：2025-09 博客曾称 40+ 服务器与 300+ 工具，arXiv v3 与仓库实装为 36 个服务器、220 个工具；仓库元信息标 Python，实装 v2.0.0 已将 Harness 改写为 TypeScript，沙盒仍用 Python Uvicorn。
- 本工作台核查（榜单与复现边界）：GPT-5 44.5% 升至 Gemini 4 Argon 90.7% 跨越了 2026-04 重评协议与裁判版本更新；外部复现仅能直接运行 500 公开任务与 20 个免密钥服务器。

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
