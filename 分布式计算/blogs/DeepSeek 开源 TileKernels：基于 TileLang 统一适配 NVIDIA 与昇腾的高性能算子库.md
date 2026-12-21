---
title: "DeepSeek 开源 TileKernels：基于 TileLang 统一适配 NVIDIA 与昇腾的高性能算子库"
type: blog_digest
sector: "分布式计算"
source: "DeepSeek（深度求索）"
published_at: "2026-11-27"
raw_sha256: "98aec8c0df2d9b8899fc0b2436b9836c543862ef23de639dfbc6b35ae19a9db4"
material_version: "digest-material-98aec8c0df2d9b8899fc0b2436b9836c543862ef23de639dfbc6b35ae19a9db4@1"
origin_url: "https://github.com/deepseek-ai/TileKernels"
trigger_source: "DeepSeek（深度求索）"
trigger_url: "https://github.com/deepseek-ai/TileKernels"
trigger_title: "deepseek-ai/TileKernels — A kernel library written in tilelang"
user_comments: ""
status: "needs_research"
doc_kind: "engineering"
research_lens: "tech_arch"
stack_claims: [{"layer_id": "kernel_inference_serving", "pattern_id": "custom_low_precision_kernel", "system": "deepseek-ai/TileKernels (TileLang)", "entity": "DeepSeek（深度求索）", "mechanism": "使用领域专用语言 TileLang（>=0.1.15）实现 MoE 路由、Engram 门控（含融合 RMSNorm 与反向梯度归约）、FP8/FP4 量化（含融合 SwiGLU+量化）与流形超连接 mHC 算子，运行时自动切换 CUDA（SM90/SM100）与华为 Ascend 950 NPU 后端并保持同一 Python API", "metric_or_tradeoff": "MIT 开源，已用于 DeepSeek 内部训练与推理工作负载（快照时 2.1k Stars、255 Forks）；需 Python >=3.12、PyTorch >=2.13、CUDA >=13.1 或 CANN >=9.3.0，README 未披露具体基准数据表", "source_url": "https://github.com/deepseek-ai/TileKernels"}]
---

<a id="digest-98aec8c0df2d9b88"></a>
# DeepSeek 开源 TileKernels：基于 TileLang 统一适配 NVIDIA 与昇腾的高性能算子库

2026-11-27 · DeepSeek（深度求索） · 待补一手材料

[本地原件归档](../../../raw/98aec8c0df2d9b8899fc0b2436b9836c543862ef23de639dfbc6b35ae19a9db4) · 固定材料版本 `digest-material-98aec8c0df2d9b8899fc0b2436b9836c543862ef23de639dfbc6b35ae19a9db4@1` · [一手原站](https://github.com/deepseek-ai/TileKernels)

## 观点

- ==观点==：DeepSeek 将内部训练与推理使用的高性能算子统一迁移到 TileLang（deepseek-ai/TileKernels），并在同一套 Python API 下实现 NVIDIA SM90/SM100 与华为 Ascend 950 双后端运行时自动路由。
- ==定义==：DeepSeek（深度求索）以 MIT 协议开源的多后端 LLM 算子库（快照时 2.1k Stars、255 Forks、9 次提交），覆盖 MoE 路由、Engram、FP8/FP4 量化与流形超连接（mHC）。
- 背景与归属：GitHub 官方仓库 README 快照（2026-11-27，致谢 TileLang 社区与华为工程团队）。

## 工程定位与双后端环境

TileKernels 旨在摆脱单一 CUDA 生态绑定，让同一套算子源码通过领域专用语言 TileLang 跑通异构算力平台。2026-09-30 更新正式合入 Huawei Ascend 支持，运行时自动选择硬件后端，上层调用无需改写接口：

- 通用依赖：Python >= 3.12、PyTorch >= 2.13、TileLang >= 0.1.15。
- NVIDIA CUDA 后端：SM90 或 SM100 架构 GPU，CUDA Toolkit >= 13.1。
- 华为 Ascend 后端：Ascend 950 NPU，CANN >= 9.3.0。
- 安装与测试：支持 `pip install tile-kernels` 或本地开发安装；测试套件采用 pytest，提供 `TK_TEST_LEVEL=0`（核心测试）、`TK_TEST_LEVEL=2 --count 2`（全量测试）及 `--run-benchmark` 开关。

## 算子模块与目录结构

仓库按算子功能划分为九个子目录，完整覆盖 DeepSeek 近期模型架构（如 MoE、Engram 与 mHC）的关键计算热路径：

| 模块目录 | 功能定位 | 具体算子 / 能力 |
| --- | --- | --- |
| `moe/` | MoE Routing | 混合专家路由的 Top-k 专家选择与打分 |
| `quant/` | 低精度量化 | 按 token / block / channel 的 FP8 与 FP4 量化/反量化，融合 SwiGLU+量化 |
| `engram/` | Engram 门控 | 融合 RMSNorm 的前向/反向通道与权重梯度归约 |
| `mhc/` | 流形超连接（mHC） | Sinkhorn 归一化及混合权重拆分/应用 |
| `modeling/` | 高层封装 | Engram 门控的 `torch.autograd.Function` 封装 |
| `transform/` | 位置编码 | RoPE 旋转位置编码算子 |
| `rand/` | 随机数生成 | 高性能 Rand 算子 |
| `testing/` & `torch/` | 校验与基线 | 测试/基准工具集与 PyTorch 参考实现 |

## 工程意义与局限

从社区与产业视角看，TileKernels 释放了两个清晰信号：一是国产大模型实验室正将底层算子栈标准化为跨硬件 DSL（TileLang），降低同时维护 CUDA 与 CANN 双线代码的工程成本；二是 Engram 与 Manifold HyperConnection（mHC）已作为生产级一等公民算子沉淀在内部训练/推理库中。

局限方面，尽管 README 称大多数算子接近硬件计算吞吐或内存带宽上限，但快照内尚未公开具体的性能对比表（如与手写 CUDA/CUTLASS 或 Triton 的实测加速比及 Ascend 950 绝对吞吐）。

本工作台核查：以上依赖版本、双后端环境要求、2026-09-30 昇腾支持动态与模块目录均核对自本地归档的 GitHub 仓库快照（6,616 字符）。

---

## 原文摘录与一手信源存证

归属与范围：已完整读取 GitHub 仓库首页与 README 快照全文（6,616 字符），核对 TileLang 依赖版本、NVIDIA SM90/SM100 与华为 Ascend 950 双后端环境要求、七大算子模块目录与 MIT 开源协议。仓库 README 未附带具体算子 TFLOPS 或内存带宽实测基准表格。

来源缺口：

- `not_disclosed`：仓库 README 声称大多数算子接近硬件计算吞吐或内存带宽上限，但未在首页公开具体的 Roofline 利用率、TFLOPS 或 NVIDIA vs Ascend 950 横向实测数据表。
- `unavailable`：一手获取失败：deepseek-ai/TileKernels — A kernel library written in tilelang (ValueError) [线索](https://github.com/deepseek-ai/TileKernels)

[返回赛道总览](../赛道总览.md#digest-98aec8c0df2d9b88) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
