---
title: "google-deepmind/torax — TORAX: Tokamak transport simulation in JAX"
type: blog_digest
sector: "AI应用与开发工具"
source: "Google DeepMind"
published_at: "2026-12-24"
raw_sha256: "a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde"
material_version: "digest-material-a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde@1"
origin_url: "https://github.com/google-deepmind/torax"
trigger_source: "Google DeepMind"
trigger_url: "https://github.com/google-deepmind/torax"
user_comments: ""
status: "processed"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.914
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
---

<a id="digest-a133b4673f6f8183"></a>
# google-deepmind/torax — TORAX: Tokamak transport simulation in JAX

2026-12-24 · Google DeepMind · 已整理

[本地原件归档](../../../raw/a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde) · 固定材料版本 `digest-material-a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde@1` · [一手原站](https://github.com/google-deepmind/torax)

## 观点

- 观点：TORAX 用 JAX 重写一维托卡马克输运仿真，==端到端自动微分把 PDE 求解、灵敏度分析与控制优化合入同一执行图==，消除手工推导 Jacobian 的工程瓶颈。
- 定义：开源 Python/JAX 可微 1D 等离子体输运仿真器，面向前向建模、脉冲设计与控制器研发。
- 背景与归属：Google DeepMind 开源仓库（README 明示非官方支持产品），关联论文 arXiv:2406.06718。

## 命题界定、主旨定义与操作框架

- 传统聚变输运仿真与梯度优化割裂 → TORAX 确立三大设计原则：模块化扩展（注册自定义输运/源项/新经典模型）、端到端 jax.jit 编译与自动微分、原生耦合 ML-surrogate（神经网络物理代理模型）→ ==支持 CPU/GPU 加速、jax.grad 与 jax.vmap 灵敏度及参数优化，免手工推导 Jacobians==。
- 仓库定位与活跃度：GitHub 主分支累计 3,020 Commits、775 stars、155 forks、18 watching；文档位于 torax.readthedocs.io，含 v1-to-v2 Migration Guide。

## 物理模块、数值求解与工程接口

| 模块分层 | 覆盖物理过程与组件 | 支持模型与耦合接口 |
| --- | --- | --- |
| 耦合 1D 输运 PDEs | 离子热、电子热、电子粒子输运与极向磁通扩散 | 有限体积离散，支持均匀/非均匀网格；求解器含 predictor-corrector、Newton-Raphson 与 JAX 优化器 |
| 湍流与新经典输运 | 芯部与台基多组分输运、自举电流、电导率与极向速度 | ML 代理 QLKNN、TGLFNN、fusion_surrogates；经验模型 Bohm/gyro-Bohm；准线性 QuaLiKiz、TGLF |
| 台基、边界与 MHD | L-H 功率阈值标度触发台基（边界条件或输运演化） | 内置耦合 Extended Lengyel 1D SOL/divertor 偏滤器模型与简化锯齿崩溃（sawtooth crash）模型 |
| 源项、执行器与平衡 | 聚变功率、杂质辐射、轫致辐射（Bremsstrahlung）与弹丸/ICRH/ECRH 反馈 | 静态/时变平衡接入 CHEASE、MEQ、EQDSK、IMAS 与 TokaMaker |

- 运行环境与安装边界：要求 Python 3.12+，PyPI 直接 pip install torax，源码开发模式装 .[dev] 并按 Installation Guide 选配 GPU 与 QLKNN10D、tglf2py 扩展。
- 工作流接口与可视化：命令行 run_torax（示例 iterhybrid_rampup.py）输出 NetCDF，plot_torax 调 Plotly 交互绘图；Python API 通过 build_torax_config_from_file 或 ToraxConfig.from_dict 构建配置并经 run_simulation 运行。
- 缓存与调试控制：设 JAX_COMPILATION_CACHE_DIR 开启持久化编译缓存（配合 JAX_PERSISTENT_CACHE_MIN_ENTRY_SIZE_BYTES=-1 与 JAX_PERSISTENT_CACHE_MIN_COMPILE_TIME_SECS=0.0）；设 JAX_DISABLE_JIT=True 或 TORAX_ERRORS_ENABLED=True 调试，单元测试启用 TORAX_JAXTYPING=True pytest -n auto。

---

## 原文摘录与一手信源存证

> diffusion with a variety of boundary conditions.
> — 原文摘录，文字段落 1；证据 `digest-material-a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde-excerpt-1@1`

> Built-in coupling to the Extended Lengyel 1D SOL/divertor model.
> — 原文摘录，文字段落 2；证据 `digest-material-a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde-excerpt-2@1`

> Interested in contributing? See the Contributing docs.
> — 原文摘录，文字段落 3；证据 `digest-material-a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde-excerpt-3@1`

一手材料：

- google-deepmind/torax — TORAX: Tokamak transport simulation in JAX · Google DeepMind · [原站](https://github.com/google-deepmind/torax) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) · [本地原件](../../../raw/a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde)
  材料版本 `digest-material-a133b4673f6f8183b8f4c7a3773290e0715bae2b2976273139d7cc78fd90edde@1`；获取方式 `tg_approved_full_text`。
  > diffusion with a variety of boundary conditions. — 原文提取
  > Built-in coupling to the Extended Lengyel 1D SOL/divertor model. — 原文提取

归属与范围：基于 GitHub 仓库 README 全文完成入库（5,499 字符），涵盖物理模块、JAX 可微求解架构、安装运行接口及引用论文信息。仓库注记为非 Google 官方支持产品。

[返回赛道总览](../赛道总览.md#digest-a133b4673f6f8183) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
