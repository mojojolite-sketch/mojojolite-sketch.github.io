---
title: "Modal-Bench 实测 30 个编程 Agent：头部得分收敛，速度与成本差一个数量级"
type: blog_digest
sector: "AI训练与数据"
source: "Modal"
published_at: "2026-12-22"
raw_sha256: "459bbfdc0779807578fa6611e2c5382f870a8a8afe725c2082aaa6bd4a8cdea1"
material_version: "digest-material-459bbfdc0779807578fa6611e2c5382f870a8a8afe725c2082aaa6bd4a8cdea1@1"
origin_url: "https://modal.com/blog/modal-bench-measuring-coding-agent-performance-on-production-cloud-workloads"
trigger_source: "Modal"
trigger_url: "https://modal.com/blog/modal-bench-measuring-coding-agent-performance-on-production-cloud-workloads"
trigger_title: "Modal-Bench: measuring coding agent performance on production cloud workloads Modal-Bench is an open-source benchmark that measures how well AI coding agents bu"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.9429
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-459bbfdc07798075"></a>
# Modal-Bench 实测 30 个编程 Agent：头部得分收敛，速度与成本差一个数量级

2026-12-22 · Modal · 有来源缺口

[本地原件归档](../../../raw/459bbfdc0779807578fa6611e2c5382f870a8a8afe725c2082aaa6bd4a8cdea1) · 固定材料版本 `digest-material-459bbfdc0779807578fa6611e2c5382f870a8a8afe725c2082aaa6bd4a8cdea1@1` · [一手原站](https://modal.com/blog/modal-bench-measuring-coding-agent-performance-on-production-cloud-workloads)

## 观点

- 观点：==Modal-Bench 用 16 项真实云端生产任务实测 30 个编程 Agent，头部模型得分逼近（83.0–91.7）但耗时与成本差距最高达 26 倍与 11 倍==。
- 定义：评估 AI 编程 Agent 端到端部署 GPU 推理、沙箱与训练服务的开源基准；缺口为任务分布局限于 Modal 平台。
- 背景与归属：Modal（官方工程博客，2026-12-22，发布者同时提供底层云算力与 Model APIs）。

<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_459bbfdc_fig1.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

既有编程基准多停留在静态代码补全或离线单元测试，难以反映开发者体验（DevEx）向代理体验（AgentEx）演进后的真实生产摩擦：

- 静态基准痛点：不考核线上延迟、突发流量、容器崩溃恢复及 GPU（GPUs，图形处理器）常驻成本权衡，高分模型未必能交付经济可用的云服务。
- 生产级验证设计：Modal-Bench 覆盖推理、沙箱（Sandboxes，隔离环境）、训练与批处理 16 项真实任务。以语音客服部署为例，Harbor 在独立 Sandbox 测单次/32 并发延迟、中途强杀容器测恢复，并计入闲置保活 GPU 成本，按 Scott-Knott ESD 分档。

## 30 个编程 Agent 综合成绩、速度与成本权衡

| 模型 / 代理 | 得分（39.6–91.7） | 耗时与成本特征 | 开源/闭源档位 |
| --- | --- | --- | --- |
| Claude Fable 5.2 | 91.7（最高分） | 头部高分基准，耗时与成本显著高于 Neon | 闭源第一梯队 |
| Gemini 4 Neon | 91.3 | 约 Fable 5.2 的 1/3 耗时与 1/3 成本（单次约 \$8.89 / 48 分钟） | 闭源第一梯队 |
| GPT-6.3 Astra（Codex） | 84.0 | 约 Neon 16% 耗时（8 分钟）且不到一半成本（\$3.75） | 闭源第一梯队 |
| GLM-5.4 / MiniMax M4 | GLM-5.4 为 83.0（较 5.3 的 72.1 大升） | 与上述三家闭源旗舰同属统计不可区分的第一梯队 | 开源权重第一梯队 |
| Kimi K3.1 Pro vs K3 | 71.5 vs 71.9 | 速度快近 3 倍（32 vs 85 分钟），成本不到一半（\$6.59 vs \$14.72） | 开源权重第二梯队 |

- 头部质量收敛与效率分化 → 同在顶尖梯队的模型得分集中在 83.0–91.7，但单次运行耗时跨度 8–212 分钟、成本跨度 \$3.75–\$43.69 → ==工程选型需按「人在回路要速度」或「长周期批量要成本」做三维权衡==（失效边界：默认采用各厂商推荐思考强度，未测更高推理预算上限）。
- 开源权重追平第一梯队 → GLM-5.4 与 MiniMax M4（开源权重模型，可经 Modal 的 Model APIs 调用并微调部署）进入与旗舰闭源同档 → ==企业可自持模型权重并做专属微调部署==（失效边界：任务集限于 Modal 云原语，且 Claude Fable 5.1 与 Gemini 4 Argon 每题仅跑 2 次、其余跑 5 次，估计精度存在差异）。

---

## 原文摘录与一手信源存证

> Modal-Bench: measuring coding agent performance on production cloud workloads Modal-Bench is an open-source benchmark that measures how well AI coding agents
> — 原文摘录，文字段落 1；证据 `digest-material-459bbfdc0779807578fa6611e2c5382f870a8a8afe725c2082aaa6bd4a8cdea1-excerpt-1@1`

一手材料：

- Modal-Bench: measuring coding agent performance on production cloud workloads Modal-Bench is an open-source benchmark that measures how well AI coding agents bu · Modal · [原站](https://modal.com/blog/modal-bench-measuring-coding-agent-performance-on-production-cloud-workloads) · [主体档案：Modal](../entities/companies/Modal.md) · [本地原件](../../../raw/19f808b34cb18d842328fdbac9cb80d5c7ff6f91e65eacfb2d8fd67a9773301e)
  材料版本 `digest-material-19f808b34cb18d842328fdbac9cb80d5c7ff6f91e65eacfb2d8fd67a9773301e@1`；获取方式 `http_full_text`。
  > Building with coding agents has become the predominant way developers work, with agents increasingly writing and shipping code to production. — 原文提取
  > We built Modal-Bench to measure how well frontier models can build on Modal. We primarily wanted to test two things: how well can agents use our full platform, and which agents perform best on Modal tasks? — 原文提取

归属与范围：已离线读取本地 Modal 官方博客快照（227,940 bytes / 8,813 字），核对 16 项任务设计、Scott-Knott ESD 统计分档与关键得分/耗时/成本数值；未见第三方独立复现。

来源缺口：

- `not_disclosed`：任务分布局限于 Modal 平台四大产品线（推理、沙箱、训练、批处理），未覆盖探索性研究任务，且全部代理均按默认思考强度运行，未披露更高推理档位下的帕累托前沿。

[返回赛道总览](../赛道总览.md#digest-459bbfdc07798075) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
