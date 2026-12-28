---
title: "google-deepmind/mujoco — Multi-Joint dynamics with Contact. A general purpose physics simulator."
type: blog_digest
sector: "具身智能"
source: "Google DeepMind · GitHub"
published_at: "2026-12-23"
raw_sha256: "07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e"
material_version: "digest-material-07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e@1"
origin_url: "https://github.com/google-deepmind/mujoco"
trigger_source: "Google DeepMind"
trigger_url: "https://github.com/google-deepmind/mujoco"
user_comments: ""
status: "processed"
primary_topic: "仿真与评测基准"
topic_confidence: 0.9545
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "MuJoCo / MJX / MuJoCo Playground", "entity": "Google DeepMind", "mechanism": "内置 XML 编译器在加载阶段预分配底层 C 数据结构，配合 MJX (JAX/XLA)、MuJoCo Warp 与 reaf-sim (PyTorch) 将硬件 I/O 与任务逻辑解耦，支撑 GPU 加速强化学习与 sim-to-real 迁移", "metric_or_tradeoff": "原生 C 性能优先；WebAssembly 版 MuJoCo Studio 免安装预览但运行速度低于原生 C；自 3.5.0 起改为每月第一周发版并采用改进型语义版本", "source_url": "https://github.com/google-deepmind/mujoco"}]
---

<a id="digest-07b9652736864888"></a>
# google-deepmind/mujoco — Multi-Joint dynamics with Contact. A general purpose physics simulator.

2026-12-23 · Google DeepMind · GitHub · 已整理

[本地原件归档](../../../raw/07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e) · 固定材料版本 `digest-material-07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e@1` · [一手原站](https://github.com/google-deepmind/mujoco)

## 观点

- 观点：==MuJoCo 以预分配 C 运行时保持动力学吞吐，并借 MJX、Warp 与 reaf-sim 打通 GPU 强化学习管线==
- 定义：MuJoCo（Multi-Joint dynamics with Contact）是 Google DeepMind 维护的通用多关节接触物理引擎，面向机器人、生物力学、图形动画与机器学习仿真
- 背景与归属：google-deepmind/mujoco GitHub 官方仓库与 README，Apache-2.0 源码协议（文档 CC BY 4.0），声明非 Google 官方商业支持产品

## 引擎架构与部署矩阵

物理仿真运行在 C API 上，运行时模块直接操作内置 XML 编译器预分配的底层数据结构，降低动态内存开销。

- 交互与教学入口：桌面端提供 MuJoCo Studio 与经典 simulate 查看器，浏览器端通过 mujoco.org 与 live.mujoco.org 提供 WebAssembly 版 MuJoCo Studio（免安装拖拽模型，速度低于原生 C）；Google Colab 笔记本覆盖基础入门、程序化建模、多线程 rollout、单腿人形机器人 LQR 平衡控制与非线性最小二乘求解
- 预编译与 Python 分发：官方 GitHub Releases 预编译覆盖 Linux（x86-64、AArch64）、Windows（仅 x86-64）、macOS（仅 arm64）；Python（>=3.11）经 PyPI 安装 `pip install mujoco`，Linux 预编译 wheel 面向 manylinux2014
- 版本节奏与仓库规模：仓库累计 7,470 次提交、约 19.3k 星标与 2.3k 分支；计划每月第一周发布新版本，自 3.5.0 版本起启用改进型语义版本规范（Semantic Versioning）

## 一方工具链、语言绑定与资产转换

围绕 MuJoCo 物理内核，仓库列出了面向 sim-to-real 的第一方生态与社区转换工具：

| 层级 | 组件 | 定位与技术路径 |
| :--- | :--- | :--- |
| 机器人与 RL | MuJoCo Playground / MuJoCo Warp / reaf-sim | 面向 PyTorch 的 GPU 加速 RL 训练、遥操作、系统辨识与 VLM-guided 操作流程，reaf-sim 将硬件与传感器 I/O 与任务逻辑解耦；JAX 工作流使用 MJX 及 rss2025 环境 |
| 资产库 | MuJoCo Menagerie | 高质量 MuJoCo 机器人模型集合 |
| 一方绑定 | Python / dm_control / JS+Wasm / C#+Unity | dm_control 内含程序化操作 MJCF 的 PyMJCF；mjswan 扩展浏览器实时策略控制与交互施力 |
| 第三方绑定 | MATLAB Simulink / Swift / Java / Julia / Rust | 包括 Manoj Velmurugan 的 Simulink Blockset 与 MuJoCo-rs 等 |
| 模型转换器 | MyoConverter / gz-mujoco / obj2mjcf / Onshape to Robot | 分别完成 OpenSim、SDFormat 双向、OBJ 复合网格与 Onshape CAD 装配体到 MJCF 的转换 |

仓库代码遵循 Apache-2.0 协议，其中碰撞模块 engine_collision_box.c 保留 2016 年 Svetoslav Kolev 版权；学术引用基准为 Todorov 等人在 2012 年 IROS 发表的原始论文。

---

## 原文摘录与一手信源存证

> This repository is maintained by Google DeepMind.
> — 原文摘录，文字段落 1；证据 `digest-material-07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e-excerpt-1@1`

> includes interactive visualization in native desktop windows and web browsers.
> — 原文摘录，文字段落 2；证据 `digest-material-07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e-excerpt-2@1`

> We also provide Python bindings and a plug-in for the Unity game engine.
> — 原文摘录，文字段落 3；证据 `digest-material-07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e-excerpt-3@1`

一手材料：

- google-deepmind/mujoco — Multi-Joint dynamics with Contact. A general purpose physics simulator. · Google DeepMind · [原站](https://github.com/google-deepmind/mujoco) · [主体档案：MuJoCo](../entities/companies/MuJoCo.md) / [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) · [本地原件](../../../raw/07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e)
  材料版本 `digest-material-07b96527368648889f74eab73015c9d18d2a3dd16487f56093e97d9de8eac07e@1`；获取方式 `tg_approved_full_text`。
  > This repository is maintained by Google DeepMind. — 原文提取
  > includes interactive visualization in native desktop windows and web browsers. — 原文提取

归属与范围：抓取 google-deepmind/mujoco 仓库主页与 README 全文（8,217 字符），整理 C 运行时架构、MJX/Playground/reaf-sim GPU 强化学习工具链、多语言绑定及发版协议。

[返回赛道总览](../赛道总览.md#digest-07b9652736864888) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
