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
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9733
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "kernel_inference_serving", "pattern_id": "custom_low_precision_kernel", "system": "deepseek-ai/TileKernels", "entity": "DeepSeek（深度求索）", "mechanism": "用 TileLang 实现 MoE 路由、Engram 门控、FP8/FP4 融合量化与 mHC 算子，运行时自动切换 CUDA（SM90/SM100）与华为 Ascend 950 NPU 后端并保持同一 Python API", "metric_or_tradeoff": "MIT 开源，2.1k Stars / 255 Forks；需 Python>=3.12、CUDA>=13.1 或 CANN>=9.3.0，README 未披露具体基准数据表", "source_url": "https://github.com/deepseek-ai/TileKernels"}]
---

<a id="digest-98aec8c0df2d9b88"></a>
# DeepSeek 开源 TileKernels：基于 TileLang 统一适配 NVIDIA 与昇腾的高性能算子库

2026-11-27 · DeepSeek（深度求索） · 有来源缺口

[本地原件归档](../../../raw/98aec8c0df2d9b8899fc0b2436b9836c543862ef23de639dfbc6b35ae19a9db4) · 固定材料版本 `digest-material-98aec8c0df2d9b8899fc0b2436b9836c543862ef23de639dfbc6b35ae19a9db4@1` · [一手原站](https://github.com/deepseek-ai/TileKernels)

## 观点

- 观点：==DeepSeek 用 TileLang 统一底层算子栈（TileKernels），在同一套 Python API 下实现 NVIDIA 与华为昇腾双后端自动路由==。
- 定义：MIT 开源的多后端 LLM 训练/推理算子库，覆盖 MoE 路由、Engram、量化与 mHC，缺口为未公开实测性能对比表。
- 背景与归属：DeepSeek（深度求索，GitHub 2026-11-27 归档，致谢华为技术支持）。

## 旧范式痛点与工程基线对照

大模型基础设施团队长期面临「多硬件并行维护」的工程痛点：

- 纯 CUDA/CUTLASS 手写算子基线：可逼近 NVIDIA GPU 硬件极限，但代码高度绑定特定代际指令集，难以直接迁移到国产算力平台，导致双线维护成本陡增。
- 通用 PyTorch 算子基线：跨平台接口统一，但缺少针对新模型结构（如融合量化、门控与超连接）的算子融合优化，显存读写瓶颈明显。

TileKernels（DeepSeek 内部训练与推理使用的开源算子库，快照时 2.1k Stars、255 Forks、9 次提交）的切入点在于选用 TileLang（支持多硬件后端的领域专用语言 DSL）：

- 异构硬件双线维护高成本 → 用 TileLang 编写统一算子并在运行时自动选择后端 → ==2026-09-30 合入 Huawei Ascend（华为昇腾）支持，同一份 Python API 可跑通 NVIDIA GPU 与 NPU（神经网络处理器）==（失效边界：仍依赖上游编译器与驱动版本对齐）。

## 双后端环境依赖与算子模块

| 维度 | NVIDIA CUDA 后端 | 华为昇腾后端 | 通用依赖 / 备注 |
| --- | --- | --- | --- |
| 目标硬件 | SM90 / SM100 架构 GPU | Ascend 950 NPU | 运行时自动探测并路由硬件后端 |
| 驱动工具链 | CUDA Toolkit >= 13.1 | CANN（华为异构计算架构）>= 9.3.0 | Python >= 3.12、PyTorch >= 2.13、TileLang >= 0.1.15 |
| 测试与基准 | `pytest`（`TK_TEST_LEVEL=0/2`） | 同一测试套件（`--run-benchmark`） | 支持 `pip install tile-kernels` 或开发模式安装 |

仓库含九个子目录，沉淀以下算子：

- `moe/`（Mixture of Experts 混合专家路由）：Top-k 专家选择与打分算子。
- `quant/`（低精度量化）：per-token / per-block / per-channel 的 FP8/FP4 量化与反量化，以及融合 SwiGLU（门控线性单元激活函数）+ 量化的算子。
- `engram/` 与 `modeling/`（Engram 门控，DeepSeek 内部使用的记忆/门控模块）：含融合 RMSNorm、前向/反向通道、权重梯度归约及 `torch.autograd.Function` 高层封装。
- `mhc/`（Manifold HyperConnection，流形超连接机制）：包含用于约束权重矩阵分布的 Sinkhorn（矩阵双随机归一化算法）及混合权重拆分/应用算子。
- 辅助模块：`transform/`（RoPE 旋转位置编码）、`rand/`（随机数生成）、`testing/`（基准工具）与 `torch/`（参考实现）。

## 工程信号与口径边界

- 新结构生产化信号 → Engram 与 mHC 已作为标准优化算子进入开源生产库 → ==后续跨平台推理与训练框架可直接复用同一套算子接口==（失效边界：README 未披露具体 TFLOPS、Roofline 比例或横向实测数据）。

---

## 原文摘录与一手信源存证

一手材料：

- deepseek-ai/TileKernels — A kernel library written in tilelang · DeepSeek（深度求索） · [原站](https://github.com/deepseek-ai/TileKernels) · [主体档案：DeepSeek（深度求索）](../entities/companies/DeepSeek%EF%BC%88%E6%B7%B1%E5%BA%A6%E6%B1%82%E7%B4%A2%EF%BC%89.md) · [本地原件](../../../raw/1e21bf272dac753d2f0c2448ed2ecbb607b95b23619487ce604e6e1cf604209d)
  材料版本 `digest-material-1e21bf272dac753d2f0c2448ed2ecbb607b95b23619487ce604e6e1cf604209d@1`；获取方式 `http_full_text`。
  > TileKernels is a library of dozens of highly optimized kernels implemented in TileLang, a domain-specific language supporting multiple hardware backends. — 原文提取
  > TileKernels 是一个包含数十个深度优化算子的高性能算子库，基于支持多种硬件后端的领域专用语言 TileLang 实现。它为大语言模型训练与推理中的几项常见操作提供算子，包括混合专家路由、Engram、量化和流形超连接（mHC）。大多数算子的性能接近硬件的计算吞吐或内存带宽上限。全部算子已用于我们的内部训练与推理任务。 — 原文提取

归属与范围：已读取本地 GitHub 仓库与 README 快照（14,399 bytes），核对双后端环境依赖、2026-09-30 昇腾支持更新、九大模块目录及 MIT 协议；首页未附带具体算子 TFLOPS 或横向基准测试数据表。

来源缺口：

- `not_disclosed`：仓库 README 声称大多数算子接近硬件计算吞吐或内存带宽上限，但未在首页公开具体的 Roofline 利用率、TFLOPS 或 NVIDIA vs Ascend 950 横向实测数据表。

[返回赛道总览](../赛道总览.md#digest-98aec8c0df2d9b88) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
