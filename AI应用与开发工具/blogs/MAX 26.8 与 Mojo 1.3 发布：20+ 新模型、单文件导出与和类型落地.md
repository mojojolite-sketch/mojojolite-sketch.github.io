---
title: "MAX 26.8 与 Mojo 1.3 发布：20+ 新模型、单文件导出与和类型落地"
type: blog_digest
sector: "AI应用与开发工具"
source: "Modular"
published_at: "2026-12-17"
raw_sha256: "4b4d8e21944d8146a3e5ead2a6764089aca9fa6ea35246433b49acfc63a7252f"
material_version: "digest-material-4b4d8e21944d8146a3e5ead2a6764089aca9fa6ea35246433b49acfc63a7252f@1"
origin_url: "https://www.modular.com/blog/max-26-8-20-new-models-across-13-architectures-and-mojo-1-3-sum-types"
trigger_source: "Qualcomm"
trigger_url: "https://www.modular.com/blog/max-26-8-20-new-models-across-13-architectures-and-mojo-1-3-sum-types"
trigger_title: "Modular: MAX 26.8: 20 new models across 13 architectures and Mojo 1.3: Sum types"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "model_inference_routing", "pattern_id": "custom_rl_low_latency", "system": "Modular MAX 26.8", "entity": "Modular", "mechanism": "以 max export 将编译图、分词器与服务配置打包为单一 .m 产物，配合无模型特化代码的 Rust 模型无关推理引擎统一调度 EAGLE/DFlash/DSpark 投机解码与 NVFP4/MXFP4/MXFP8 量化", "metric_or_tradeoff": "新增 20+ 模型覆盖 13 种架构，GPU 节点启动跳过重编译，旧版图 API 定于 MAX 27.1 移除；端到端吞吐与精度基准未披露", "source_url": "https://www.modular.com/blog/max-26-8-20-new-models-across-13-architectures-and-mojo-1-3-sum-types"}]
---

<a id="digest-4b4d8e21944d8146"></a>
# MAX 26.8 与 Mojo 1.3 发布：20+ 新模型、单文件导出与和类型落地

2026-12-17 · Modular · 有来源缺口

[本地原件归档](../../../raw/4b4d8e21944d8146a3e5ead2a6764089aca9fa6ea35246433b49acfc63a7252f) · 固定材料版本 `digest-material-4b4d8e21944d8146a3e5ead2a6764089aca9fa6ea35246433b49acfc63a7252f@1` · [一手原站](https://www.modular.com/blog/max-26-8-20-new-models-across-13-architectures-and-mojo-1-3-sum-types)

## 观点

- 观点：==Modular 借 MAX 26.8 打通编写、导出与模型无关服务链，并以 Mojo 1.3 和类型推进系统编程自举==，但吞吐基准与 Mojo 重写时间表均未披露。
- 定义：本次发布 MAX 26.8（20+ 新模型/13 架构、稳定版 API、max export、Beta 引擎与量化）及 Mojo 1.3（enum/union 与 guard）。
- 背景与归属：Modular Team（Qualcomm 旗下）2026-12-17 官方博客一手发布，属版本公告。

## 上代基线与关键增量速览

对照上一代基线（MAX 26.7 刚引入 Beta 推理引擎与实验性量化工作流、Mojo 1.2 引入模式匹配，而更早版本依赖实验性 `max.experimental.*` 图 API 与 `LLM` 类、GPU 节点冷启动须现场编译），Modular（Qualcomm 旗下跨硬件 AI 编译器、推理平台 MAX 与系统语言 Mojo 开发商）本次 MAX 26.8 与 Mojo 1.3 更新旨在压缩模型从首行代码到生产部署的链路，并支撑 Mojo 迈入第二阶段系统编程演进；同周还推出单目录 MAX 硬件插件系统以加速新芯片适配。

按真实架构改动与模型目录扩张拆解，本次版本增量分为两层：架构层面，`max.nn`/`max.tensor`/`max.functional` 脱离实验期转正（支持类开源神经网络框架 PyTorch 的即时编写风格），新增 `max export` 单文件编译产物与仿 Hugging Face 的免服务本地高阶接口 `AutoModel`/`AutoPipeline`，无特化 Rust 引擎已全量承接 Modular Cloud 负载，Mojo 1.3 补齐 `enum`/`union` 和类型与 `guard` 早退绑定；目录扩张层面，一次性新增 20+ 模型与 13 种架构，并扩展低精度 4 位浮点格式 NVFP4、MXFP4 与 MXFP8 量化支持。需注意官方公告未披露统一硬件分母下的吞吐、时延及量化精度损失实测。

## 发布实质、量化参数与工程影响

| 模块 | 发布实质与机制 | 量化参数与覆盖 | 弃用与边界 |
| --- | --- | --- | --- |
| 新模型 | 文本、图像、视频、音频多模态与投机解码 | 20+ 模型、13 架构（含 DeepSeek-V4.1-Flash、Mistral-Large-4-1T-A52B、Kimi K3/K3.1-Pro、Muse-Spark-Open-816B-A42B、Hy4、Beam-1.0-501B-A23B、液态模型厂商 LiquidAI 的 LFM3/d1、Laguna-S-2.1、Ripple-65B、Flint） | 吞吐与时延基准未披露 |
| 模型 API | `max.nn`/`max.tensor`/`max.functional` 转正，新增 `AutoModel` 与 `AutoPipeline`（支持 `eager=True` 调试与 FLUX） | 替代旧版图 API 与 `LLM` 类 | `max.nn.legacy` 拟于 MAX 27.1 移除 |
| 编译量化 | `max export` 打包单一 `.m` 产物（支持 `--target` 交叉编译）；`max quantize` 实验性量化与 `--error-report-dir` 逐层误差报告 | 支持 NVFP4、MXFP4、MXFP8 | 精度损失与速度实测未披露 |
| 推理引擎 | 26.7 引入的模型无关 Rust 引擎（Beta，源码可用），统一支持 EAGLE、DFlash 与投机草稿算法 DSpark 及结构化输出 | 已承接 Modular Cloud 全部负载，GPU 节点启动免编译 | 旧引擎拟 2027 年初移除，后续渐进用 Mojo 重写 |
| Mojo 1.3 | 新增 `enum`、`union` 和类型、`guard` 早退绑定、`try` 多类型 `except` 及部分推断 lambda | 衔接 Mojo 1.2 模式匹配 | 重写引擎时间表未披露 |

关键工程演进因果转化如下：

- 传统推理引擎内置模型特化代码且 GPU 节点冷启动须重编译 → `max export` 将编译图、分词器与配置固化为单文件 `.m` 并由无特化引擎加载 → ==投机解码与多模态能力一次实现即可全模型复用，节点启动免编译==。
- 新推理引擎暂以 Rust 实现，Mojo 需从加速器语言迈向通用系统编程 → Mojo 1.3 衔接 1.2 模式匹配补齐 `enum`/`union` 和类型、`guard` 与多类型 `except` → ==为渐进重写推理底座补齐类型与控制流，但重写时间表尚未披露==。

## 交叉核查与口径边界

本工作台核查确认，MAX 26.8 与 Mojo 1.3 的 20+ 模型清单、`max.nn.legacy` 拟于 27.1 移除、旧引擎拟 2027 年初下线及 Modular Cloud 全量切换至新引擎均出自 2026-12-17 官方版本博客；但公告未提供任何硬件型号下的吞吐、首字延迟或 NVFP4/MXFP4 量化掉点实测。本工作台推断，单文件 `.m` 导出与无特化引擎降低了多模态与新模型适配成本，但 Mojo 能否在生产级推理引擎中替代 Rust 仍取决于 2027 年渐进重写阶段的稳定性与生态工具链成熟度。

---

## 原文摘录与一手信源存证

> Modular: MAX 26.8: 20 new models across 13 architectures and Mojo 1.3: Sum
> — 原文摘录，文字段落 1；证据 `digest-material-4b4d8e21944d8146a3e5ead2a6764089aca9fa6ea35246433b49acfc63a7252f-excerpt-1@1`

> 26.8: 20 new models across 13 architectures and Mojo 1.3: Sum types 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Qualcomm, Modular；关联未决问题「Beyond 1M Hours: The
> — 原文摘录，文字段落 2；证据 `digest-material-4b4d8e21944d8146a3e5ead2a6764089aca9fa6ea35246433b49acfc63a7252f-excerpt-2@1`

> across 13 architectures and Mojo 1.3: Sum types 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Qualcomm, Modular；关联未决问题「Beyond 1M Hours: The
> — 原文摘录，文字段落 3；证据 `digest-material-4b4d8e21944d8146a3e5ead2a6764089aca9fa6ea35246433b49acfc63a7252f-excerpt-3@1`

一手材料：

- MAX 26.8: 20 new models across 13 architectures and Mojo 1.3: Sum types · Modular · [原站](https://www.modular.com/blog/max-26-8-20-new-models-across-13-architectures-and-mojo-1-3-sum-types) · [主体档案：Modular](../entities/companies/Modular.md) · [本地原件](../../../raw/f88699378edb28e3a4f78f1e912c38afaeff422600b2fa5d70ca1d9c9cd8d17e)
  材料版本 `digest-material-f88699378edb28e3a4f78f1e912c38afaeff422600b2fa5d70ca1d9c9cd8d17e@2`；获取方式 `http_full_text`。
  > MAX 26.8 and Mojo 1.3 make it easier to build AI software at every layer, from a PyTorch-style model API down to the systems code that runs it. — 原文提取
  > This week, we also launched our new MAX hardware plugin system: all the code you need to bring up a new accelerator is contained in one directory, making it easier than ever to add a new chip to MAX. — 原文提取

归属与范围：Modular 官方博客 2026-12-17 一手全文已完整抓取归档，并纠正原渠道继承标注 Qualcomm 为实际发布主体 Modular（Qualcomm 旗下）。MAX 26.8 新增覆盖 13 种架构的 20+ 模型，转正 PyTorch 风格模型 API 与 AutoModel/AutoPipeline，推出单文件编译导出 max export、无模型特化代码的 Rust 模型无关推理引擎（Beta，已承接 Modular Cloud 全部负载）与 NVFP4/MXFP4/MXFP8 量化工作流，并宣布同周上线单目录硬件插件系统；Mojo 1.3 新增 enum/union 和类型、guard 早退语句、多类型 except 捕获与部分类型推断 lambda，正式推进系统编程语言第二阶段。原文未披露端到端吞吐、时延及量化精度损失实测基准。

来源缺口：

- `not_disclosed`：原文未披露 MAX 26.8 新模型无关推理引擎或 max quantize（NVFP4/MXFP4/MXFP8）在各新增大模型上的端到端吞吐、时延与逐层精度损失实测基准数据。
- `not_disclosed`：原文提及计划在未来若干版本将 MAX 推理引擎由 Rust 渐进重写为 Mojo，但未公布具体迁移时间表或里程碑版本号。

[返回赛道总览](../赛道总览.md#digest-4b4d8e21944d8146) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
