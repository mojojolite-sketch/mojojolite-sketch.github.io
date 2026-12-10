---
title: "NVIDIA新模型架构CANTO：跳过格式转换，直接基于可编辑CAD预测仿真结果"
type: blog_digest
sector: "AI应用与开发工具"
source: "NVIDIA Research AI-Aided Engineering (arXiv:2609.36806)"
published_at: "2026-12-09"
raw_sha256: "fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b"
material_version: "digest-material-fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b@1"
origin_url: "https://research.nvidia.com/labs/aie/canto/"
trigger_source: "AIE 加速工业进化"
trigger_url: "https://mp.weixin.qq.com/s/0ln15BvQiEc-zn_8vY0Rig"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.9655
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
---

<a id="digest-fa89134c15065c42"></a>
# NVIDIA新模型架构CANTO：跳过格式转换，直接基于可编辑CAD预测仿真结果

2026-12-09 · NVIDIA Research AI-Aided Engineering (arXiv:2609.36806) · 有来源缺口

[本地原件归档](../../../raw/fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b) · 固定材料版本 `digest-material-fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b@1` · [一手原站](https://research.nvidia.com/labs/aie/canto/) · [触发线索（AIE 加速工业进化）](https://mp.weixin.qq.com/s/0ln15BvQiEc-zn_8vY0Rig)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==CANTO 是什么（核心定义）==：NVIDIA Research 提出的 CAD 原生 Transformer 神经算子（CAD-Native Transformer Operator），直接读取可编辑参数化 CAD 几何中的非均匀有理 B 样条（NURBS）曲面控制点、有理权重与节点向量并编码为几何 Token，跳过网格划分、点云采样或体素化前处理，在连续空间任意查询点预测表面与体积物理场，并保留对原始 CAD 参数的可微梯度以支持直接逆向外形优化。
- 背景与归属：论文《CANTO: CAD-Native Transformer Operators for AI-Aided Engineering》（[arXiv:2609.36806](https://arxiv.org/abs/2609.36806)，2026-09-29 提交 v1、2026-10-01 修订 v2，共 25 页、11 图、15 表）与 [NVIDIA Research 项目页](https://research.nvidia.com/labs/aie/canto/) 均由 [NVIDIA](../entities/companies/NVIDIA.md) 下属 [NVIDIA LPR Lab](../entities/labs/NVIDIA%20LPR%20Lab.md)（Learning and Perception Research）的 AI-Aided Engineering 研究组发布，作者团队包括 Daniel Leibovici、Nikola Borislavov Kovachki、Dawon Ahn、Ruben Ohana、Ira J. S. Shokar、Abouzar Ghasemi、Semih Akkurt、Rishikesh Ranade、[Neil Ashton](../entities/people/Neil%20Ashton.md)（原 NVIDIA 杰出工程师，曾主导 DrivAerML/AhmedML/WindsorML 构建，现任职 Mistral AI 计算工程副总裁）、Jan Kautz（LPR Lab 副总裁）与 Jean Kossaifi。口径与利益披露：核心对比指标、逆向设计 CFD 验证与推理延迟测试均由 NVIDIA 研究团队在公开空气动力学基准上完成与披露，暂未附带公开权重仓库或第三方在相同实验配置下的独立复现审计，且工程选型背景天然强化 GPU 加速神经算子（H100/GB200）替代传统 CPU 网格前处理的硬件生态叙事。
- 核心实证与边界：在 AhmedML（500 例）、WindsorML（350/355 例）、DrivAerML（500 例）与 HiLiftAeroML（1,800 例 NASA CRM-HL 飞机高升力构型）四大工业空气动力学基准上，CANTO 在 HiLiftAeroML 将表面压力相对 L2 误差降至 4.53%（较 [Emmi AI](../entities/companies/Emmi%20AI.md) 的 AB-UPT 基线 5.65% 下降 19.8%）、速度场误差降至 5.87%（降 16.9%）、壁面切应力降至 8.52%（降 2.3%），阻力系数 Cd R² 达 0.99（高于 AB-UPT 的 0.96）；在 AhmedML 六参数家族上经可微梯度逆向设计发现的新构型，在满足相同体积下限与升力约束 Cl <= 0.05 条件下，经原数据集 OpenFOAM 协议复算验证实现 4.4% 至 20.4% 阻力下降。关键边界在于：其一，CANTO 仅在静态定常/时均外流场 CFD（汽车与飞机气动）上验证，未覆盖碰撞接触、非定常流固耦合或非线性结构弹塑性力学；其二，面对带裁剪边界的真实工业 STEP/BREP CAD（如 DrivAerML），仍需先执行单核 CPU 串行 NURBS 去裁剪（untrimming）预处理（耗时约 2,800 s，即约 46.7 分钟），将端到端相对传统 40 小时 CFD 流程的墙钟总加速比从纯推理阶段的 900x 压缩至约 50x；其三，在 DrivAerML 表面压力预测指标上，CANTO（3.97%）仍略逊于 AB-UPT（3.82%）及同赛道已归档的 [BeyondMath Physics Factory](%E4%BD%A0%E6%8F%90%E4%BE%9B%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%E5%92%8C%E7%9B%AE%E6%A0%87%EF%BC%8CAI%E8%87%AA%E5%8A%A8%E6%9E%84%E5%BB%BA%E6%9C%80%E5%A5%BD%E7%9A%84%E4%BB%A3%E7%90%86%E6%A8%A1%E5%9E%8B%EF%BC%9ABeyondMath%20Physics%20Factory.md)（3.53%，各自数据集划分口径）。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: Overview of our approach. CANTO obviates the need for meshing step used by…](assets/auto_pdf_fa89134c_fig1.webp)
![原论文 p.9 · Figure 3: Optimized Pareto front via inverse design. Grey and blue markers show the g…](assets/auto_pdf_fa89134c_fig3.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

![NVIDIA新模型架构CANTO：跳过格式转换，直接基于可编辑…：AhmedML p\_s (%)对比](assets/auto_fa89134c_bar.svg)

#### 1. 解决「表示断层」：三阶段无网格 NURBS 算子管线

- 传统代理模型的表示断层（Representation Gap）：工业研发以精确连续的参数化 CAD（NURBS 曲面）为起点，但传统数值求解器（OpenFOAM、Volcano ScaLES、Fidelity CHARLES）及多数神经代理模型（PointNet、GINO、Transolver、DoMINO、AB-UPT）均须先将 CAD 离散化为体网格、表面点云或体素。这一前处理过程耗时长（AhmedML 单例网格划分约 30 min）、易碎且常需人工修面，同时切断了物理场预测结果与原始可编辑 CAD 设计参数之间的梯度链路。
- 阶段一 · 原生读取（Represent）：CANTO 直接读取非均匀有理 B 样条（Non-Uniform Rational B-Spline, NURBS）曲面片的数学定义，包括控制点坐标 P、有理权重 w 以及双方向节点向量 U 与 V，无需先对曲面采样成点云。针对工程软件导出的裁剪 NURBS 曲面（trimmed CAD），论文在附录 D 给出边界优先的去裁剪重构管线（boundary-first untrimming），在保持水密性的前提下将 Windsor 曲面逐片最大几何保真误差控制在亚毫米级（中位数低数个数量级）；而原数据集未随附 CAD 文件的 AhmedML，则由显式几何参数直接解析重构为每例 13 张无裁剪 NURBS 曲面（9 张平面与 4 张前部曲面）。
- 阶段二 · 几何编码（Encode）：为避免将长度不一、数量庞大的控制点直接充当序列导致算力爆炸，CANTO 设计了基于注意力的几何编码器（集成 FlashAttention 核函数），对每张曲面片的控制点加权重（P, w）与双节点向量（U, V）分别池化后拼接并通过 MLP，将每张曲面片压缩为单一紧凑 Token，最终汇聚成一套可跨查询复用的完整几何上下文表示。
- 阶段三 · 连续场预测（Predict）：编码完成后无需重复处理 CAD，解码阶段沿用与 AB-UPT 同类的锚定神经场解码器（anchored neural field decoder），将几何 Token 上下文与任意指定的表面或体积查询坐标关联，分块（chunk）输出表面压力 p_s、表面壁面切应力 tau、空间速度场 u 与空间涡量场 omega。由于几何上下文来自连续曲面片自身（未依赖表面采样点云），Figure 2 实测在 HiLiftAeroML 上将体积锚点稀疏至 256 个（2^8）时，CANTO 在 uniform-on-mesh 与 uniform-on-NURBS 两种采样策略下保持误差稳定，而 AB-UPT 会随采样分布与锚点预算变化收敛至不同误差水平。

#### 2. 四大工业气动基准精度对比（Table 1，相对 L2 误差 %，越低越优）

| 模型与方法 | AhmedML p_s (%) | AhmedML u (%) | AhmedML omega (%) | AhmedML tau (%) | DrivAerML p_s (%) | DrivAerML u (%) | DrivAerML tau (%) | WindsorML p_s (%) | WindsorML u (%) | WindsorML tau (%) | HiLiftAeroML p_s (%) | HiLiftAeroML u (%) | HiLiftAeroML tau (%) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| PointNet | 8.02 | 5.44 | 66.04 | 10.09 | 23.63 | 28.13 | 41.85 | 未测 | 未测 | 未测 | 未测 | 未测 | 未测 |
| GINO | 7.90 | 6.23 | 71.81 | 8.18 | 13.03 | 40.58 | 21.71 | 未测 | 未测 | 未测 | 未测 | 未测 | 未测 |
| UPT | 4.25 | 2.73 | 15.03 | 5.80 | 7.44 | 8.74 | 12.93 | 未测 | 未测 | 未测 | 未测 | 未测 | 未测 |
| Transolver | 3.45 | 2.05 | 8.22 | 4.00 | 4.81 | 6.78 | 8.95 | 未测 | 未测 | 未测 | 未测 | 未测 | 未测 |
| AB-UPT（Emmi AI） | 3.01 | 1.90 | 6.52 | 3.88 | 3.82 | 5.93 | 7.29 | 7.21 | 7.04 | 5.65 | 5.65 | 7.06 | 8.72 |
| CANTO（NVIDIA） | 2.66 | 2.04 | 4.83 | 3.53 | 3.97 | 5.14 | 7.15 | 6.81 | 6.69 | 5.46 | 4.53 | 5.87 | 8.52 |

#### 3. 训练资源、推理显存分块权衡与端到端管线耗时（Table 8–11）

| 基准数据集 | 数据集规模与原求解器 | 训练硬件与时长 | 单卡推理硬件与峰值显存 | 查询点规模（表面 / 体积） | CANTO 推理耗时 | 去裁剪（Untrimming）耗时 | 传统 CFD（网格 + 求解） | 纯推理 / 端到端加速比 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| AhmedML | 500 例（400/50/50 划分），OpenFOAM | 8x H100 (FP32), 17 h | H100, 13 GB | 约 1M / 22M | 约 75 s（约 0.3M queries/s） | 0 s（参数直接生成） | 30 min + 48 h | 约 2,300x / 约 2,300x |
| WindsorML | 350/355 例，Volcano ScaLES | 8x H100 (FP32), 13 h | H100, 55 GB | 约 5M / 290M | 330 s（约 0.9M queries/s） | 约 5 s | 2 min + 28 h | 约 300x / 约 300x |
| DrivAerML | 500 例，OpenFOAM | 4x GB200 (FP16 混合), 11 h | GB200, 40 GB | 约 9M / 150M | 约 160 s（约 1.0M queries/s） | 约 2,800 s（CPU 串行） | 网格耗时未披露 + 40 h | 约 900x / 约 50x |
| HiLiftAeroML | 1,800 例 CRM-HL，Fidelity CHARLES | 4x GB200 (FP16 混合), 69 h | GB200, 42 GB | 约 30M / 200M | 约 155 s（约 1.5M queries/s） | 约 1,000 s | 网格与求解耗时未披露 | 未披露 |

- 显存分块自适应实测（Table 10，AhmedML 单卡 H100 查询 22M 体积点 + 1M 表面点）：查询分块大小（chunk size）从 1M 调低至 50k 时，峰值显存由 22.7 GB 降至 3.6 GB，评测耗时仅从 131 s 增至 209 s，使大模型推理可在低显存工作站卡片内完成。
- ==本工作台核查（被单看推理指标掩盖的两项工程折损）==：其一，论文 Table 11 明确指出 DrivAerML 的 NURBS 去裁剪目前在 CPU 上单几何串行运行需约 2,800 s（46.7 分钟），在工业单次交互式 CAD 改型场景下，若无法把去裁剪增量加速或直接挂接参数化特征树，前处理等待时间仍近 1 小时；其二，AhmedML 逆向设计能跑通 4.4%–20.4% 减阻，得益于该数据集具备 6 个干净有界的参数化设计变量（可直接解析求导生成无裁剪 NURBS），在无显式参数树的工业旧图纸上尚不具备同等级的端到端梯度闭环条件。

### 二、横向对比（AI 物理仿真与工业工作流三条演进路径）

结合同批收录的 [PhysicsX PLAID 逆向重构实验](AI%E6%A8%A1%E5%9E%8B%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C0%E8%AF%AF%E5%B7%AE%EF%BC%8C%E9%9A%90%E5%90%AB%E7%9A%84%E6%98%AF%E4%B8%8B%E4%B8%80%E4%BB%A3AI%E4%BB%BF%E7%9C%9F%E6%96%B9%E5%90%91.md)、[Siemens Simcenter STAR-CCM+ 2612](%E8%A5%BF%E9%97%A8%E5%AD%90%E6%9C%80%E6%96%B0%E5%8F%91%E5%B8%83%EF%BC%9A%E5%B7%A5%E4%B8%9A%E8%BD%AF%E4%BB%B6%E8%B7%91%E6%AD%A5%E8%BF%9B%E5%85%A5Agent%E6%97%B6%E4%BB%A3.md) 以及已归档的 [BeyondMath Physics Factory](%E4%BD%A0%E6%8F%90%E4%BE%9B%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%E5%92%8C%E7%9B%AE%E6%A0%87%EF%BC%8CAI%E8%87%AA%E5%8A%A8%E6%9E%84%E5%BB%BA%E6%9C%80%E5%A5%BD%E7%9A%84%E4%BB%A3%E7%90%86%E6%A8%A1%E5%9E%8B%EF%BC%9ABeyondMath%20Physics%20Factory.md) 与 [OpenAI 物理世界工程发布](%E5%8A%A0%E9%80%9F%E6%8E%A8%E5%8A%A8%E7%89%A9%E7%90%86%E4%B8%96%E7%95%8C%E5%B7%A5%E7%A8%8B%E5%8F%91%E5%B1%95%281%29.md)，物理工程 AI 正沿着三条互补的技术与商业轴线推进：

| 维度 | NVIDIA CANTO（[arXiv:2609.36806](https://arxiv.org/abs/2609.36806)） | BeyondMath Physics Factory（[物理代理平台](%E4%BD%A0%E6%8F%90%E4%BE%9B%E4%BB%BF%E7%9C%9F%E6%95%B0%E6%8D%AE%E5%92%8C%E7%9B%AE%E6%A0%87%EF%BC%8CAI%E8%87%AA%E5%8A%A8%E6%9E%84%E5%BB%BA%E6%9C%80%E5%A5%BD%E7%9A%84%E4%BB%A3%E7%90%86%E6%A8%A1%E5%9E%8B%EF%BC%9ABeyondMath%20Physics%20Factory.md)） | PhysicsX（[PLAID 逆向重构](AI%E6%A8%A1%E5%9E%8B%E9%A2%84%E6%B5%8B%E4%BB%BF%E7%9C%9F%E7%BB%93%E6%9E%9C0%E8%AF%AF%E5%B7%AE%EF%BC%8C%E9%9A%90%E5%90%AB%E7%9A%84%E6%98%AF%E4%B8%8B%E4%B8%80%E4%BB%A3AI%E4%BB%BF%E7%9C%9F%E6%96%B9%E5%90%91.md)） | Siemens Simcenter STAR-CCM+ 2612（[工业软件内置 Agent](%E8%A5%BF%E9%97%A8%E5%AD%90%E6%9C%80%E6%96%B0%E5%8F%91%E5%B8%83%EF%BC%9A%E5%B7%A5%E4%B8%9A%E8%BD%AF%E4%BB%B6%E8%B7%91%E6%AD%A5%E8%BF%9B%E5%85%A5Agent%E6%97%B6%E4%BB%A3.md)） |
| :--- | :--- | :--- | :--- | :--- |
| 核心切入点 | 几何表示革新：直接以 NURBS 数学参数取代网格/点云输入 | 多 Agent 架构搜索：Forge 五组 Agent 自动组合代理模型 + Cadgen2 变形 | 物理规律与方程发现：Agent 从观测反推闭源求解器本构方程 | 工作流与工具层 Agent 化：软件内建 MCP Server + AI 零件分类 + 并行网格 |
| 对传统网格的依赖 | 推理与逆向优化阶段免网格（复杂 STEP 仍需约 5–2,800 s 去裁剪） | 推理免网格（逐点 STL 编码），但 Cadgen2 平板跌落仍交 OpenRadioss 网格求解 | 在 PLAID Tensile2D 直接基于网格与载荷观测重构 Python 本构求解器（0.437 s） | 保留高保真有限体积/有限元网格与物理求解器，靠并行提速 6.4 倍 |
| 关键量化实证 | HiLiftAeroML p_s 误差降 19.8%；AhmedML 逆向减阻 4.4%–20.4% | DrivAerML 表面压力 p_s 3.53%、Cd R² 0.985（人工介入 < 30 min） | Tensile2D 8 项指标精度 10^-8（公共榜 0 误差），但仅验证单一 2D 准静态算例 | 表面网格最高 6.4x 加速；Agent 通过 MCP 自动审查并修改边界与报告 |
| 与上游 CAD 联动能力 | 对 NURBS 控制点与设计参数原生可微，支持约束下梯度优化 | Cadgen2 支持 28 手柄 465–547 ms 实时形变，但无参曲面依赖近似极点拟合 | 聚焦物理本构与 LPM 推理加速，不主攻 CAD 特征树生成 | 依托原生几何树与 NX / Designcenter 生态，新增 AI 零件自动分组复用 |

- 本工作台推断：把 CANTO 与 PhysicsX 的 PLAID 实验对照阅读可以看出两代仿真 AI 的分水岭——CANTO 解决的是「几何到物理场映射阶段免去离散近似损耗与采样依赖」，把神经算子变成可对 CAD 参数直接求导的连续函数；而 PhysicsX 在 Tensile2D 证明当多模态推理 Agent 拥有反复实验与代码执行能力时，系统已开始尝试越过黑盒数据拟合、直接显式重构底层物理本构方程。但两者在真正取代高风险工业验收前，都仍需依赖传统商业求解器（如 Z-set、OpenFOAM、STAR-CCM+）作为真值裁判。

### 核心观点

- ==观点==：本工作台推断，CANTO 的核心工程突破是打通了「NURBS 参数化几何 -> 连续物理场 -> CAD 参数梯度反传」的全可微链路，在 HiLiftAeroML 等高复杂度航空气动上以 19.8% 的表面压力误差降幅证明原生 CAD 表征在抗采样漂移与精度上的实质优势；但工业级落地仍受制于真实复杂装配体的 NURBS 去裁剪耗时（DrivAerML 单例达 2,800 s，将全流程加速比压回 50x）以及尚未验证非线性多物理与结构力学边界，短期内最先受益的将是参数化程度高、外形迭代密集的早期气动寻优环节。

---

## 原文摘录与一手信源存证

> 当前基于AI代理模型在求解时，已经可以将数天的计算压缩到很短，但在几何模型输入AI模型前，还是免不了将模型转为网格、点云、体素等格式的预处理工作，耗费不少的时间，还可能对仿真结果造成影响。
> — 原文摘录，文字段落 1；证据 `digest-material-fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b-excerpt-1@1`

> 为加速这一过程，NVIDIA公布了他们近期的研究成果：CANTO架构的模型，直接读取可编辑的CAD文件，跳过格式转换过程，预测仿真结果。
> — 原文摘录，文字段落 2；证据 `digest-material-fa89134c15065c4220d6285fe02c35dd2a6b4df3c9c849392eae87e166a2a87b-excerpt-2@1`

一手材料：

- CANTO: CAD-Native Transformer Operators for AI-Aided Engineering (Project Page) · NVIDIA Research (AI-Aided Engineering) · [原站](https://research.nvidia.com/labs/aie/canto/) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) / [主体档案：NVIDIA LPR Lab](../entities/labs/NVIDIA%20LPR%20Lab.md) · [本地原件](../../../raw/146381655085265e2f93828e3e5fae36bce753b22e20c1def67936824b5e8c0c)
  材料版本 `digest-material-146381655085265e2f93828e3e5fae36bce753b22e20c1def67936824b5e8c0c@1`；获取方式 `http_full_text`。
  > Predict aerodynamic fields directly from parametric CAD, then use gradients to improve the design. — 原文提取
  > Use exact CAD, without meshing or sampling the input. — 原文提取
- CANTO: CAD-Native Transformer Operators for AI-Aided Engineering (arXiv:2609.36806) · NVIDIA Research (Daniel Leibovici, Jean Kossaifi et al.) · [原站](https://arxiv.org/abs/2609.36806) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/94e30f77fa8c52e6a6aafdd8dee920a6f4e97b23237c0e7156520cb61798ed4b)
  材料版本 `digest-material-94e30f77fa8c52e6a6aafdd8dee920a6f4e97b23237c0e7156520cb61798ed4b@1`；获取方式 `http_full_text`。
  > Modern engineering systems, from automobiles to aircraft, are designed by using precise, continuous parametric computer-aided design (CAD) models. — 原文提取
  > Evaluating design changes through numerical simulation requires meshing the continuous geometry, a computationally expensive and often brittle process that can require manual intervention and replaces the continuous representation with a discrete approximation. — 原文提取

归属与范围：已穿透 NVIDIA Research CANTO 官方项目页与 arXiv:2609.36806 全文（HTML 25 页 15 表），核对四数据集相对 L2 误差表、推理显存分块与 NURBS 去裁剪端到端管线耗时权衡，显式标注与同批 PhysicsX/Siemens 导读及库内 BeyondMath/OpenAI 导读的交叉引用；微信触发稿退居 trigger\_source。

来源缺口：

- `not_disclosed`：arXiv:2609.36806 与 NVIDIA Research CANTO 项目页尚未开源模型推理代码、预训练权重及 NURBS boundary-first untrimming 脚本，外部暂无法直接复现 Table 1 与 Table 11 耗时。 [线索](https://arxiv.org/abs/2609.36806)
- `pending_verification`：CANTO 仅在汽车与飞机外气动定常 CFD 基准完成评测，尚未在三维结构力学、流固耦合及无参数树旧工业装配体上验证去裁剪与梯度逆向设计的工程可用性。 [线索](https://research.nvidia.com/labs/aie/canto/)

[返回赛道总览](../赛道总览.md#digest-fa89134c15065c42) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
