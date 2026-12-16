---
title: "英伟达 VFlash 拆解：闪速原语解码如何把具身与智驾 VLM 推理压缩 5 倍以上"
type: blog_digest
sector: "具身智能"
source: "NVIDIA LPR Lab · VFlash (Jim Fan)"
published_at: "2026-11-06"
raw_sha256: "eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0"
material_version: "digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0@1"
origin_url: "https://research.nvidia.com/labs/lpr/vflash/"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA"
trigger_title: "英伟达 VFlash：Jim Fan宣告“System-1视觉新时代”｜模型提速12倍"
user_comments: "这个蛮有趣的，实现约 12 倍的视觉规划解码加速，我感觉是不是比VFA和VLM快了，怎么做到进步这么快的"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9567
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "VFlash (FPD + Cosmos-Predict2.5)", "entity": "NVIDIA", "mechanism": "以冻结 MoonViT-SO-400M 与 Qwen3-4B 为底座，先由工具调用声明图元长度，再用 537M 双向草稿器单步并行生成 1 cm 网格轨迹驱动 Cosmos-Predict2.5 WAM", "metric_or_tradeoff": "Jetson Thor 解码提速 12 倍至 258.2 ms、MolmoSpaces 成功率达 70.2%，但密集框高精召回仍需 AR 回退", "source_url": "https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "VFlash (MolmoSpaces / NAVSIM / Waymo)", "entity": "NVIDIA", "mechanism": "在 MolmoSpaces、PointMotionBench、NAVSIM 与 Waymo 评测轨迹误差与端到端规划延迟，并用地面真值几何标注直接训练草稿器避免自回归误差漂移", "metric_or_tradeoff": "3D 轨迹平均位移误差比 4B AR 底座降 42.6%、NAVSIM PDMS 90.7，但下游控制实验均在仿真或离线数据集完成", "source_url": "https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "VFlash on Jetson Thor (TensorRT-Edge-LLM)", "entity": "NVIDIA", "mechanism": "在 Jetson Thor 部署带零开销词表掩码与结构边界对齐的并行几何解码流水线，将 O(B) 次串行解码压成单次前向并交由 WAM 执行动作", "metric_or_tradeoff": "Thor 全流水线耗时由 3552.7 ms 降至 703.3 ms（5.1 倍），但定制 TensorRT-Edge-LLM 插件未开源且未计入相机 I/O 耗时", "source_url": "https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA"}]
---

<a id="digest-eb02a2476c3b0673"></a>
# 英伟达 VFlash 拆解：闪速原语解码如何把具身与智驾 VLM 推理压缩 5 倍以上

2026-11-06 · NVIDIA LPR Lab · VFlash (Jim Fan) · 有来源缺口

[本地原件归档](../../../raw/eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0) · 固定材料版本 `digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0@1` · [一手原站](https://research.nvidia.com/labs/lpr/vflash/) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/a_j25nEgDcX-MTTjG9ELkA)

> [!IMPORTANT]
> 用户关注点（TG）：这个蛮有趣的，实现约 12 倍的视觉规划解码加速，我感觉是不是比VFA和VLM快了，怎么做到进步这么快的

## 观点
- 观点：英伟达 LPR 与 GEAR 实验室推出 VFlash（闪速原语解码 FPD），在冻结 4B 视觉语言模型主干的前提下外挂 537M 双向扩散草稿器，针对机器人 3D 轨迹、检测框、点运动与智驾路径等几何原语跳过逐 Token 校验、改为单次前向并行生成加确定性几何校验，在 Jetson Thor 上实现 5.1 倍端到端提速（解码提速 12–41.6 倍）的同时，将 3D 机器人轨迹误差压降 18%–61%。
- 定义：Flash Primitive Decoding（FPD）指在常规文本段沿用 16-token DFlash 投机解码（均速 5.5 tok/轮），一旦触发 Tool Call 即切换至双向扩散单步并行输出整块几何原语，并仅用一次主干 Prefill 回填上下文的混合解码机制。
- 背景与归属：本文基于英伟达 LPR 与 GEAR Lab（Jim Fan、Zhiding Yu、Yu-Cheng Chou 等）发布的 VFlash 技术论文及 TensorRT-Edge-LLM 实测基准梳理，归属具身智能与边缘端推理优化赛道。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: VFlash is a generalist decoding framework for fast, accurate visual plannin…](assets/auto_pdf_eb02a247_fig1.webp)
![原论文 p.4 · Figure 2: FPD design. A primitive-start token triggers a prediction block layout dete…](assets/auto_pdf_eb02a247_fig2.webp)
![原论文 p.8 · Figure 3: LIBERO family. Average success (%) of the same PIv3 head conditioned on a f…](assets/auto_pdf_eb02a247_fig3.webp)
![原论文 p.10 · Figure 4: VFlash latency across different downstream tasks on Jetson Thor, DGX Spark…](assets/auto_pdf_eb02a247_fig4.webp)
<!-- primary-visual-gallery:end -->

## 架构拆解与原语并行机制
- 轻量化外挂草稿器：主干采用冻结的 4B VLM（MoonViT-SO-400M 视觉编码器加 Qwen3-4B），外挂仅 537M 参数的 5 层双向扩散草稿模型，提取主干第 1、9、17、25、33 层隐藏特征完成条件生成，无需重新微调主干权重，显著降低训练与部署成本。
- 投机解码瓶颈诊断：常规 DFlash 在自然语言段落每轮可稳定接受 5.5 个 Token，但面对连续数值化的空间轨迹与坐标序列时，因数值 Token 分布高度发散且前后强耦合，每轮仅能接受 2.2 个轨迹 Token，导致加速比崩塌。
- 单步并行原语输出：VFlash 在检测到 Tool Call 后按预设长度单次前向并行产出整块几何原语，覆盖目标检测框（6 tok）、单臂 3D 轨迹（3P+2）、2D+3D 联合轨迹（5P+4）、双臂协同轨迹（10P+8）、自动驾驶路径（36 或 84 tok）及点运动追踪（19P+3）。
- 确定性几何校验回填：生成整块原语后，系统跳过逐 Token 目标模型概率比对，直接执行确定性几何合法性与格式校验，随后仅调用主干网络执行一次 Prefill 即可同步 KV Cache 并继续后续语言或动作推理，避免逐词自回归的串行阻塞。

## 多任务精度与边界短板
- 机器人 3D 轨迹大幅减错：在 InternA1、AgiBot 与 MolmoBot 三大机器人操作基准上，VFlash 较自回归基线将平均位移误差（ADE）降低 18%–61%，而同期 2D+3D 自回归方案误差反升 15%–51%；其中 AgiBot 单视角达 0.041 m、SR@5 达 74%，多视角输入下进一步优化至 0.036 m 与 79.4%。
- 2D 轨迹与检测框权衡：2D 轨迹基准 VABench-V 上，VFlash 误差较 LoHo-Manip 下降 40%；目标检测任务结合 LocateAnything 置信度门控后提速 2.6–2.8 倍，Dense200 F1 达 61.78%（略高于基线 60.10%）。
- 精细定位退化风险：目标检测在高门槛 IoU 0.95 指标上仍落后基线（12.11% 对 16.95%）；若彻底取消置信度门控改为全盘直接接受草稿输出，Dense200 F1 将暴跌 20 个百分点至 39.09%，说明离散紧致框仍需门控兜底。
- 点运动加速与误差分化：PointMotionBench 实现约 25 倍加速（单次耗时从 79.8–99.6 秒压至 3.21–3.86 秒），DAVIS 数据集 ADE 下降 27%，但在长程追踪的 WorldTrack 基准上终点误差（FDE）反升 15%。
- 闭环仿真与自动驾驶：在 MolmoSpaces WAM（3,915 回合）仿真评测中，任务成功率达 70.2%（对比原生模型 62.6%、AR 基线 61.0%、PrimeR0 60.3%），LIBERO-PRO 达 47.0%（较 40.2% 提升 6.8 个百分点）；自动驾驶基准 NAVSIM 录得 90.7 PDMS、Waymo 录得 7.86 RFS。

- 评测指标综合权衡：对比传统自回归方案，VFlash 在连续空间坐标与长程轨迹原语上的精度增益远高于离散紧致目标框，印证双向扩散草稿器更契合具备强几何连续性与结构约束的具身动作输出。

## TensorRT-Edge-LLM 边缘硬件实测
- 具身仿真边缘端延迟（batch=1）：在 MolmoSpaces 场景下，Jetson Thor 端到端耗时由 3,552.7 ms 降至 703.3 ms（提速 5.1 倍），纯解码阶段由 3,107.6 ms 压至 258.2 ms（提速 12.0 倍），使大模型首次逼近实时高频控制门槛。
- 桌面工作站与数据中心对比：同一 MolmoSpaces 负载下，DGX Spark 端到端由 3,356.5 ms 降至 649.9 ms（提速 5.2 倍、解码提速 12.1 倍）；H100 端到端由 516.1 ms 降至 142.3 ms（提速 3.6 倍、解码提速 10.8 倍）。
- 自动驾驶长原语加速：在 Waymo 84-token 长路径输出场景下，Jetson Thor 端到端耗时由 3,949.7 ms 降至 774.0 ms（提速 5.1 倍、纯解码暴提 41.6 倍）；DGX Spark 由 4,020.8 ms 降至 700.3 ms（提速 5.7 倍、解码提速 48.8 倍），原语越长则并行红利越显著。

## 交叉核查与口径边界
- 评测前提与开源现状：本工作台核查确认，VFlash 实验依赖预先给定的 Tool-Call 长度 JSON 模板，延迟统计不含 CPU 图像前处理与 I/O，且全部结论止步于仿真与离线回放，尚未在真机或实车闭环验证；目前 Eagle 仓库仅放出 LocateAnything-3B，VFlash 权重与 TRT-Edge-LLM 插件均未开源。
- 落地瓶颈判断：本工作台推断，双向扩散一次出块缓解了具身大模型控制频率痛点，但像素级定位退化与真机延迟抖动仍是量产前短板。

---

## 原文摘录与一手信源存证

> 为什么重要 ： 机器人抓取物体、汽车规划行驶路线，都需要随着环境变化不断更新计划。视觉语言模型逐个生成坐标，会让更细致的规划伴随更长的等待。VFlash 压缩了感知与行动之间的这段计算时间，也回应了 Jim Fan 强调的方向：自主机器需要在自己的芯片上完成思考，让视觉能力跟上行动的节奏。
> — 原文摘录，文字段落 1；证据 `digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0-excerpt-1@1`

> 快速跟上 ： VFlash 利用的是几何输出已有的结构。Jim Fan 举例，在相应编码方式下，一个边界框占 6 个 token，一条包含 10 个路径点的机械臂轨迹占 54 个，输出格式可以提前确定。VFlash 先按任务指定长度和坐标布局，再让一个轻量模型一次并行预测完整结构。轨迹需要多少个点可以变化，确定结构后就能整体生成。
> — 原文摘录，文字段落 2；证据 `digest-material-eb02a2476c3b0673ddb832d42bce73edafc6a2f38e22b56235a8412a06f461e0-excerpt-2@1`

一手材料：

- VFlash: Fast, Accurate Visual Planning via Flash Primitive Decoding · Yu-Cheng Chou, Shihao Wang, Jin Huang, Linxi "Jim" Fan, Jan Kautz, Zhiding Yu et al. / NVIDIA, Johns Hopkins University, HKPolyU, Purdue, HKU · [原站](https://research.nvidia.com/labs/lpr/vflash/) · [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：NVIDIA LPR Lab](../entities/labs/NVIDIA%20LPR%20Lab.md) / [主体档案：NVlabs](../entities/labs/NVlabs.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1E-b3yha4VNic3TjQprqkAr_OKWb7Rzdu/view?usp=drivesdk)
  材料版本 `digest-material-4850e501621a8d3c5d234dacad88a714335f51f887decb795af7616286387b95@1`；获取方式 `http_pdf_download`。
  > Figure 1: VFlash is a generalist decoding framework for fast, accurate visual planning across Physical AI tasks such as robotics and autonomous driving. — PDF p.1
  > Models for physical AI tasks, such as robotics and autonomous driving, need not reason solely in language. They can use visual plans—points, bounding boxes, and trajectories—to represent spatial goals and anticipate motion. — PDF p.1

归属与范围：完成一手信源追溯与深度分诊：获取 NVIDIA LPR / GEAR 实验室发布的《VFlash: Fast, Accurate Visual Planning via Flash Primitive Decoding》28页完整技术报告 PDF 与官方项目页，核查 NVlabs/Eagle GitHub 仓库开源状态；围绕用户关于“12倍视觉规划解码加速机制及与 VLA/VLM 对比”的提问完成逐页逐表拆解（明确 12x 解码加速 vs 5.1x 全流水线加速口径、对比 Qwen-Drive-1.0 与 Fast-dDrive 的端到端优势、以及免逐 token 验证整块接受+边界/位置对齐+537M 双向草稿器直接拟合真实几何标注超越 AR 底座 42.6% 的四大机制）；登记 NVIDIA GEAR Lab、NVIDIA LPR Lab、NVlabs、Jim Fan、Yu-Cheng Chou、Zhiding Yu 6 个发布主体入口并完成向上分组。

来源缺口：

- `unavailable`：论文与项目页指向的 GitHub 代码入口（https://github.com/NVlabs/Eagle/tree/main/Embodied）经核查目前仅包含前序工作 LocateAnything（ECCV 2026）及 nvidia/LocateAnything-3B 权重，VFlash 的 4B 具身底座权重、537M 扩散草稿器（Drafter）权重、训练配方脚本以及定制修改的 TensorRT-Edge-LLM 0.9.0/0.10.1 C++ 运行时插件尚未正式上传开源。 [线索](https://github.com/NVlabs/Eagle/tree/main/Embodied)
- `pending_verification`：VFlash 报告的 12–49 倍加速仅针对 VLM 解码子阶段（计入 ViT、Prefill 与下游动作头后模型流水线整体提速为 2.6–5.7 倍，且评测中声明长度的 Tool-Call JSON 为预置提供、不含相机 I/O 与反 token 化耗时）；同时其 1 cm 空间量化网格（\[-5,5\]×\[-5,5\]×\[0,10\] m 内 1,001 个 bin）下的下游控制实验（MolmoSpaces、LIBERO-PRO、NAVSIM、Waymo）均在仿真器或离线数据集上完成，在真实物理机器人接触密集型任务与实车闭环控制中的鲁棒性有待跨本体真机独立验证。

[返回赛道总览](../赛道总览.md#digest-eb02a2476c3b0673) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
