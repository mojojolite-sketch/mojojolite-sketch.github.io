---
title: "T2-z: Test-Time Optimization of Environment Latents for Robotic World Models"
type: blog_digest
sector: "具身智能"
source: "arXiv"
published_at: "2026-10-15"
raw_sha256: "c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3"
material_version: "digest-material-c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3@1"
origin_url: "https://arxiv.org/abs/2610.22364v1"
trigger_source: "Yunfan Jiang"
trigger_url: "https://arxiv.org/abs/2610.22364v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8677
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "T2-z", "entity": "Stanford University / CMU / TRI / USC", "mechanism": "基于 Wan2.2-TI2V-5B 与 BWM 动作条件世界模型，以 32 维无监督环境潜变量通过 Cross-Attention 与 DiT Modulation 双路注入，并采用慢-快交替流匹配优化", "metric_or_tradeoff": "11 项仿真与真机任务平均预测误差由 15.20 降至 7.00，动作成功率由 33.73% 升至 72.96%；H200 单轨迹自适应耗时 18.09 秒", "source_url": "https://arxiv.org/abs/2610.22364v1"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "T2-z Test-Time Latent Optimizer", "entity": "Stanford University / CMU / TRI / USC", "mechanism": "测试时冻结世界模型权重，仅利用 1 至 2 条交互轨迹通过 40 步由粗到细梯度下降优化新初始化的 32 维环境潜变量，作为物理仿真器评估候选动作", "metric_or_tradeoff": "真机 4 项任务平均跟踪状态误差由 19.30 像素降至 10.85 像素，动作成功率由 26.47% 升至 70.80%；需前置探测动作且暂不适于高频实时控制", "source_url": "https://arxiv.org/abs/2610.22364v1"}]
---

<a id="digest-c747f26053ff694f"></a>
# T2-z: Test-Time Optimization of Environment Latents for Robotic World Models

2026-10-15 · arXiv · 有来源缺口

[本地原件归档](../../../raw/c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3) · 固定材料版本 `digest-material-c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3@1` · [一手原站](https://arxiv.org/abs/2610.22364v1)

## 观点
- 观点：跨 7 项仿真设置与 4 项真机机器人任务（共 11 项任务），T2-z 将目标物理预测误差均值由 15.20 降至 7.00，动作选择成功率由 33.73% 提升至 72.96%（仿真均值误差由 12.86 降至 4.80、成功率由 37.9% 升至 74.2%；
- 续前：真机均值误差由 19.30 降至 10.85 像素、最终帧误差由 38.24 降至 16.66 像素、成功率由 26.47% 升至 70.80%）。
- 续前：实证边界体现在三方面：其一，测试时需先执行 1 至 2 条随机动作探测轨迹并耗时约 18.09 秒（单张 NVIDIA H200 GPU）完成潜变量优化，难以直接用于毫秒级高频实时力控；其二，全部分支实验均基于 Franka Panda 固定单视角 RGB（仿真 224x224、真机 Intel RealSense D435i 640x480）与 14 通道动作空间，未验证跨本体迁移与安全探测约束；
- 续前：其三，在真机 Soft Pull 等形变任务上，T2-z 的视觉感知距离（LPIPS 0.07580）与平均像素误差（18.71）略逊于部分基线，仅终态误差与动作成功率（81.82%）占优。
- 定义：由 Stanford University、CMU。
- 续前：Toyota Research Institute（TRI）与 University of Southern California（USC）联合提出的一种面向机器人动作条件世界模型（Robotic World Models）的测试时环境潜变量优化（Test-Time Optimization of Environment Latents）框架（论文摘要亦写作 T2-Z）。
- 续前：该框架在基于 Wan2.2-TI2V-5B 与 Boundless World Model（BWM）的视频扩散世界模型中引入无监督 32 维可学习环境潜变量 z_e，通过「固定潜变量训练共享动力学」与「冻结世界模型反向优化潜变量」的慢-快交替流匹配训练，使模型在测试时冻结主干权重，仅借助 1 至 2 条交互轨迹进行 40 步梯度优化即可自适应未知物理属性（摩擦、质量、重力、弹簧锁刚度）及人工交互规则。
- 背景与归属：本论文发布于 arXiv（Robotics cs.RO、Artificial Intelligence cs.AI、Computer Vision and Pattern Recognition cs.CV，DOI:10.48550/arXiv.2610.22364，v1 提交于 2026-10-15）。
- 续前：共同一作为 Chenyuan Zhou（上海交通大学 ACM 班、Stanford CS 实习生）与 Yining Hong（Stanford CS 博士后），共同二作为 Huang Huang、Yunfan Jiang 与 Wenlong Huang。
- 续前：指导作者包括 David Held、Vitor Campagnolo Guizilini（TRI）、Yue Wang（USC）、Li Fei-Fei、Jiajun Wu、Leonidas Guibas 与 Yejin Choi，代码（GitHub，Apache-2.0）与数据集（Hugging Face）均已开源。
- 续前：场景与利益披露：本研究属于学术机构与企业研究院（TRI）联合产出的基础算法预印本（CC BY 4.0），研究团队本身也是方法提出方与评测数据集构建方；实验任务以自定义单臂桌面操作为主，尚未经过独立第三方闭环产线或双臂长程基准的复核，存在任务设计偏向展示隐藏物理参数辨识增益的固有视角局限。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: T2-Z for Test-Time Environment Latent Optimization. (a) Given the same obse…](assets/auto_pdf_c747f260_fig1.webp)
![原论文 p.3 · Figure 2: Comparison with existing approaches. (a) Vanilla world models do not explic…](assets/auto_pdf_c747f260_fig2.webp)
![原论文 p.4 · Figure 3: T2-Z framework. During training, T2-Z alternates between two stages: (1) wo…](assets/auto_pdf_c747f260_fig3.webp)
![原论文 p.8 · Figure 4: PCA of learned environment latents. We visualize learned environment latent…](assets/auto_pdf_c747f260_fig4.webp)
![原论文 p.9 · Figure 5: Ablation studies. (a) Test-Time Optimization Learning-rate strategy. Consta…](assets/auto_pdf_c747f260_fig5.webp)
![原论文 p.10 · Figure 6: Qualitative results in simulation and the real world. Within each task, we…](assets/auto_pdf_c747f260_fig6.webp)
<!-- primary-visual-gallery:end -->

### 技术动机与架构设计：慢-快交替优化与双路潜变量注入
常规视觉动作世界模型仅依赖初始图像观测与机器人动作序列预测未来帧，难以区分外观相同但底层物理特性或交互规则迥异的环境（例如相同桌面下不同摩擦系数、隐藏配重分布或弹簧门锁刚度）。传统系统辨识（System Identification）方案如 Rapid Motor Adaptation（RMA）需预先定义物理因子集合（如 RMA 预设 5 个特权参数）并依赖真值标签训练历史编码器，一旦遭遇未预设因子、复合因子或测试轨迹长度变化便容易失效。

T2-z 将环境辨识转化为「生成即推断（Analysis by Synthesis）」的直接潜变量优化问题，核心工程实现如下：
- 主干继承与动作编码：基于 50 亿参数的视频扩散基座 Wan2.2-TI2V-5B 及同济大学开源的 BWM（Boundless World Model）动作条件主干构建，输入首帧观测、14 通道机器人动作向量及环境潜变量 z_e。
- 双分支潜变量条件注入：32 维环境潜变量 z_e 在训练前按均匀分布 U(0, 1) 随机初始化，经由两个独立的两层 MLP 投影器（隐藏层维度 128）映射至 D 维空间：一路进入 Cross-Attention 分支，与动作编码 token A_tok(a) 拼接作为额外条件 token；
- 续前：另一路进入 Modulation 分支，叠加至时间步嵌入以协同调控 DiT（Diffusion Transformer）网络层（对应 BWM 将 4 组对齐的 14 维动作映射为调制向量 a_mod 的结构）。
- 慢-快双阶段交替训练（Flow Matching 目标）：两阶段共用同一流匹配损失函数 L_FM。
- 续前：训练以 300 步 Stage I 预热起步，随后以 200 步为周期交替执行：Stage I（世界模型优化）冻结各训练环境的 z_e，以 1e-5 较低学习率（AdamW）跨环境更新主干参数 theta，提取通用视觉动力学；Stage II（环境潜变量优化）冻结 theta，以 0.03 较高学习率快速更新各环境对应的 z_e，迫使共享模型无法解释的环境特异性差异沉淀进潜变量。
- 测试时无梯度编码器直接优化：面对未见过的新环境，冻结主干权重 theta*，重新初始化 z_test，收集 1 至 2 条随机动作交互轨迹，采用由粗到细的学习率退火策略（3.0 -> 1.5 -> 0.5 -> 0.15，每段 10 步，共 40 步梯度更新）最小化已观测轨迹的流匹配预测误差；优化后的 z_test* 作为环境上下文，为未执行的候选动作推演未来视频后果并辅助最优动作选择。

### 仿真与真机定量实测：物理误差、动作成功率与画质指标分化
仿真实验在基于 LIBERO 搭建的 Franka Panda 单臂环境中录制（20 fps、224x224 分辨率），覆盖 7 类环境变化：Friction（表面摩擦）、Gravity（重力加速度）、Mass Collision（碰撞质量）、Light Switch（人工设定的隐藏开关规则）、Mass Balance（天平两端配重分布）、Mass x Friction（质量与摩擦复合变化）及 Diverse Backgrounds（30 种不同视觉背景下的摩擦变化）。真机实验使用 Franka Panda 机械臂与固定 Intel RealSense D435i 相机（20 fps 主 RGB 视角，640x480 采集并按任务裁剪缩放），覆盖 Ball Friction（8 环境/240 回合）、Door Close（10 环境/438 回合）、Stick Balance（9 环境/421 回合）与 Soft Pull（9 环境/146 回合），每项真机任务投入约 2x24 H200 GPU 小时训练预算。

| 评测维度 / 任务 | Standard World Model | LoRA TTA | DINOv2 Context | TTT-KQV | T2-z (Ours) |
| --- | --- | --- | --- | --- | --- |
| 仿真 7 项均值：物理误差 (Mean ↓) | 12.8575 | 9.3496 | 8.1546 | 12.9233 | 4.7971 |
| 仿真 7 项均值：物理误差 (Final ↓) | 21.9759 | 17.5336 | 14.8014 | 22.5528 | 7.6682 |
| 仿真 7 项均值：LPIPS ↓ / PSNR ↑ | 0.0574 / 31.185 | 0.0584 / 30.182 | 0.0492 / 31.648 | 0.0585 / 30.815 | 0.0430 / 31.760 |
| 仿真 7 项均值：动作成功率 ↑ | 37.9% | 44.8% | 51.8% | 42.1% | 74.2% |
| 仿真复合因子 Mass x Friction 成功率 ↑ | 35.0% | 26.7% | 60.8% | 33.3% | 69.7% |
| 仿真跨背景 Diverse Backgrounds 成功率 ↑ | 45.8% | 58.3% | 58.3% | 58.3% | 66.7% |
| 真机 4 项均值：物理误差 (Mean / Final ↓) | 19.30 / 38.24 px | 未单列全局分项 | 17.50 px (Mean) | 未单列全局分项 | 10.85 / 16.66 px |
| 真机 4 项均值：动作成功率 ↑ | 26.47% | 43.97% | 未单列全局分项 | 未单列全局分项 | 70.80% |

关键分项表现与例外情况显示：
- 单因子与离散规则：仿真 5 项单因子任务平均动作成功率由标准世界模型的 36.9% 升至 76.6%，平均 LPIPS 由 0.0469 降至 0.0325；
- 续前：其中 Friction 物理误差由 11.06 像素降至 3.85 像素，Mass Collision 由 21.93 像素降至 6.45 像素，Light Switch 成功率由 50.0% 升至 87.5%，Mass Balance 角度误差由 1.18 度降至 0.64 度、成功率由 40.0% 升至 80.0%。在真机 Stick Balance 任务上，动作成功率由 20.0% 大幅跃升至 83.3%。
- 画质与物理控制的分叉：在真机 Soft Pull（柔性体旋转拉扯形变）中，T2-z 的平均跟踪误差（18.71 像素）略高于 LoRA TTA（18.63 像素）和 TTT-KQV（18.23 像素），且 LPIPS（0.07580）弱于全部对比基线；
- 续前：但 T2-z 的终态误差降至 23.59 像素（优于 LoRA TTA 26.20、DINOv2 Context 29.17 与 TTT-KQV 29.69），且动作成功率仍达到最高值 81.82%（对比基线 63.64% 至 72.73%）。
- 续前：真机四项平均 LPIPS 上 T2-z（0.04341）优于 TTT-KQV（0.04694），但像素级指标 PSNR 为 33.24，低于 TTT-KQV 的 33.66。

### 涌现潜空间结构、消融实验与推理算力开销
- 无监督涌现的几何结构：对训练态与测试态优化得到的 32 维潜变量执行主成分分析（PCA），在无任何物理属性名或数值监督的前提下，单因子摩擦任务自发形成一维连续排序；Mass x Friction 复合任务自发呈现出二维流形分布（第一主成分主要对应摩擦系数，第二主成分主要对应物体质量）；在 30 种差异显著的视觉背景下，不同场景的潜变量沿同一底层摩擦轴对齐，未与背景外观像素发生纠缠。
- 优化机制与维度消融：在 Friction 任务上取消慢-快交替阶段而采用联合优化，平均物理误差由 3.85 升至 7.03，动作成功率由 72% 降至 68%。潜变量维度方面，32 维（误差 3.85、成功率 72%）明显优于 64 维（误差 6.86、成功率 64%）、128 维（误差 7.08、成功率 64%）以及 3072 维直接 token 注入（误差 94.50、成功率 24%）。
- 交互效率与计算耗时：仅需单条测试时轨迹（K = 1）即可在 Friction、Gravity、Mass Collision、Mass x Friction、Ball Friction 与 Soft Pull 等 6 项任务上完成有效自适应（其余 4 项使用 2 条轨迹）。
- 续前：在单张 NVIDIA H200 GPU 上对 Friction 设置进行纯计算耗时评测（25 步去噪、含 1 条探测轨迹处理与 5 条候选查询视频生成，不含模型加载与视频写入），T2-z 完成 40 步潜变量优化与推演总耗时 18.09 秒，显著快于 LoRA TTA（50 步适配器更新，32.73 秒）与缓存版 TTT-KQV（37.57 秒）。

### 本工作台核查与工程启示
- 本工作台核查：第一，论文摘要披露的跨 11 项任务总均分（物体预测误差 15.20 -> 7.00，动作成功率 33.73% -> 72.96%）与表 1 仿真 7 项均值（12.8575 -> 4.7971；37.9% -> 74.2%）及真机 4 项均值（19.30 -> 10.85；26.47% -> 70.80%）按任务数加权完全吻合，无样本量或分母选择偏差。
- 续前：第二，Soft Pull 任务证明感知相似度（LPIPS/PSNR）与物理决策有效性（动作成功率）存在背离，评价具身世界模型时需将下游闭环动作成功率置于纯像素画质指标之前。第三，尽管 18.09 秒的单卡推理已明显压缩了适配器微调开销，但仍属先试探再规划的慢速外环开销，尚未解决危险环境下的无损伤探测问题。
- 续前：第四，核查 arXiv:2610.22364v1 原始发布页元数据与开放基础设施状态：该预印本由 DataCite 签发 DOI，支持 PDF、实验性 HTML、TeX Source、Audio Summary 与 BibTeX 引用导出，页面公式渲染依赖 MathJax；
- 续前：其页面集成的 Bibliographic and Citation Tools 及 arXivLabs 生态连接器（含 Bibliographic Explorer、Connected Papers、Litmaps、scite.ai、SciX、Google Scholar、Semantic Scholar、alphaXiv、Links to Code Toggle 对应的 CatalyzeX。
- 续前：DagsHub、GotitPub、Hugging Face Spaces、ScienceCast、Replicate、TXYZ.AI、Influence Flower 与 CORE Recommender）已提供标准文献与代码发现入口，而官方完整训练推理代码及数据权重主要托管于 GitHub 仓库与 Hugging Face 页面，第三方在线演示平台暂未见独立托管实例。
- 本工作台推断：结合论文二作 Yunfan Jiang（Stanford SVL / NVIDIA GEAR Lab）团队近期在仿真数采与策略泛化方向的技术布局，T2-z 的核心行业价值在于验证了「无需预定义物理参数表、仅靠 32 维低维上下文向量的测试时梯度对齐」即可让通用视频世界模型充当自适应物理仿真器；
- 续前：未来若将该测试时环境潜变量作为快慢分层策略（VLA + WAM）的上下文输入，有望在不重训大模型权重的前提下显著提升机器人跨材质、跨刚度工位的首日部署泛化效率。

### 观点
- 观点：T2-z 通过 32 维无监督环境潜变量的慢-快交替流匹配训练与测试时冻结主干优化，在不依赖预设物理标签或历史编码器的前提下将 11 项仿真与真机任务平均动作成功率从 33.73% 提升至 72.96%，证明「轻量环境上下文梯度对齐」比参数级 LoRA/TTT 微调更具交互效率与物理表征保真度，但其 18.09 秒单轨迹适应延迟与随机动作探测前置条件决定了该路径目前更适合低频高层规划推演。
- 续前：距离工业高频闭环控制仍有工程距离。

---

## 原文摘录与一手信源存证

> We introduce T2-Z for test-time optimization of environment latents, which augments a robotic world model with a learnable environment latent to condition world predictions.
> — 原文摘录，文字段落 1；证据 `digest-material-c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3-excerpt-1@2`

> Across 7 simulated settings and 4 real-world robotic tasks, T2-Z reduces object prediction error metric from 15.20 to 7.00 and raises action success from 33.73% to 72.96%.
> — 原文摘录，文字段落 2；证据 `digest-material-c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3-excerpt-2@2`

一手材料：

- T2-z: Test-Time Optimization of Environment Latents for Robotic World Models · Yunfan Jiang · [原站](https://arxiv.org/abs/2610.22364v1) · [主体档案：T2-z Project Page](../entities/companies/T2-z%20Project%20Page.md) · [本地原件](../../../raw/c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3)
  材料版本 `digest-material-c747f26053ff694fcd3d53d78a77edd189da0310b7d52ccf7c0de9daac0fc6e3@1`；获取方式 `tg_approved_full_text`。
  > We introduce T2-Z for test-time optimization of environment latents, which augments a robotic world model with a learnable environment latent to condition world predictions. — 原文提取
  > Across 7 simulated settings and 4 real-world robotic tasks, T2-Z reduces object prediction error metric from 15.20 to 7.00 and raises action success from 33.73% to 72.96%. — 原文提取
- T2-z: Test-Time Optimization of Environment Latents for Robotic World Models (Official Code) · T2-z-latent-optimization (GitHub) · [原站](https://github.com/T2-z-latent-optimization/T2-z) · [主体档案：T2-z-latent-optimization](../entities/companies/T2-z-latent-optimization.md) · [本地原件](../../../raw/acd3817d3203eaf03857a083c75d929c7d1b46d48a8024676285f6f8c5753a18)
  材料版本 `digest-material-acd3817d3203eaf03857a083c75d929c7d1b46d48a8024676285f6f8c5753a18@1`；获取方式 `http_full_text`。
  > videos, qualitative comparisons, and experimental results. — 原文提取
  > install the CUDA 12.8 PyTorch build from the official PyTorch index. — 原文提取

归属与范围：已穿透定位并核查 arXiv:2610.22364v1 摘要页与 HTML 全文、官方 GitHub 仓库（T2-z-latent-optimization/T2-z）及关联基座模型 BWM（arXiv:2607.29302）技术细节，同时核验了 arXiv 页面元数据与 arXivLabs 生态索引状态。另核查到待收录上下文中未覆盖实体「TIME」系论文标题词汇「Test-Time」触发的词面误匹配，已于 entity\_profiles 依规补充 TIME 客观背景档案，并在正文导读中保持聚焦机器人世界模型主线，未引入无关媒体业务叙述。

来源缺口：

- `not_disclosed`：真机四项任务（Ball Friction、Door Close、Stick Balance、Soft Pull）逐任务全基线的完整 LPIPS 与 PSNR 分项表未在检索获取的 HTML 片段中逐行完整展开，部分细节依赖正文与摘要披露的汇总均值及 Soft Pull / Stick Balance 分项报道。 [线索](https://arxiv.org/abs/2610.22364v1)
- `pending_verification`：arXiv:2610.22364v1 为 2026 年 10 月发布的预印本（CC BY 4.0），尚无同行评审录用信息及独立第三方团队的真机复现基准；其在双臂协同、移动操作及高动态接触安全探测下的表现待验证。 [线索](https://arxiv.org/abs/2610.22364v1)
- `pending_verification`：实体关系入库跳过 (Chenyuan Zhou --affiliated\_with--\> Stanford University)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-c747f26053ff694f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
