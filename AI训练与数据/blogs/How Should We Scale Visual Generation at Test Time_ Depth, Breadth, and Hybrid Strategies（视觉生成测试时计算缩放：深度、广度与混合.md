---
title: "How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies（视觉生成测试时计算缩放：深度、广度与混合策略）"
type: blog_digest
sector: "AI训练与数据"
source: "arXiv:2612.11710 · Carnegie Mellon University & Lambda (Pathak et al.)"
published_at: "2026-12-07"
raw_sha256: "57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794"
material_version: "digest-material-57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794@1"
origin_url: "https://arxiv.org/abs/2612.11710v1"
trigger_source: "Deepak Pathak"
trigger_url: "https://arxiv.org/abs/2612.11710v1"
trigger_title: "How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies"
user_comments: ""
status: "processed"
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "pretraining_arch_scaling", "pattern_id": "discrete_diffusion_lm", "system": "P-SS-IR 开源多模态混合测试时缩放栈", "entity": "Carnegie Mellon University (CMU)", "mechanism": "以 8 步 Qwen-Image-2.1-Turbo 承担生成与编辑，由 3.4B 激活参数 Inkling 2 Mini 担任规划器、验证器与批评器，双流并行交替执行分步构建与 3 轮定向精修", "metric_or_tradeoff": "GenEval2 达 82.5（单题 0.049 美元，较 GPT-Image-2.6 省 35%），T2I-CoReBench 达 87.9（较 Nano Banana Pro 省 71%），多次编辑略损原生画质自然度", "source_url": "https://arxiv.org/abs/2612.11710v1"}, {"layer_id": "evaluation_contamination", "pattern_id": "intuitive_multimodal_eval", "system": "Qwen3.5-2B LoRA 预算感知自适应测试时路由器", "entity": "Deepak Pathak", "mechanism": "基于提示词组合复杂度与算力预算上限在 9 类广度-深度档位间一次前向路由，H200 单次决策仅耗 1.2 TFLOPs 与 23 ms（占图像算力 0.004% 至 0.02%）", "metric_or_tradeoff": "ConceptMix B=16 下保持 70.5% 完全解决率（距固定混合策略仅差 1.0 分），节省 18.4% 图像生成算力且零样本迁移至 FLUX.1-dev 可省 17.6%", "source_url": "https://arxiv.org/abs/2612.11710v1"}]
---

<a id="digest-57137fe3ca6d133a"></a>
# How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies（视觉生成测试时计算缩放：深度、广度与混合策略）

2026-12-07 · arXiv:2612.11710 · Carnegie Mellon University & Lambda (Pathak et al.) · 已整理

[本地原件归档](../../../raw/57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794) · 固定材料版本 `digest-material-57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794@1` · [一手原站](https://arxiv.org/abs/2612.11710v1)

## 观点

- ==观点==：==视觉生成测试时计算不存在单一最优策略，混合广度探索与迭代精修在固定预算下取得最佳组合准确率==，令轻量开源栈以更低成本反超闭源旗舰。
- ==定义==：==将文生图推理算力分配建模为采样步数、并行采样、分步构建与视觉语言模型闭环精修的四轴帕累托优化==，并用轻量路由器按提示词难度动态分配。
- 背景与归属：Carnegie Mellon University 与 Lambda 联合论文（arXiv:2612.11710，Jaiswal、Pathak 等）；利益披露：末位作者兼任算力云厂商 Lambda 职务。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: Different test-time scaling strategies for visual generation under a given…](assets/auto_pdf_57137fe3_fig1.webp)
![原论文 p.6 · Figure 3: Stratified budget × complexity on ConceptMix: each strategy’s full-solve ra…](assets/auto_pdf_57137fe3_fig3.webp)
![原论文 p.7 · Figure 4: Hybrid success cases. Green and red frames mark outputs that do and do not…](assets/auto_pdf_57137fe3_fig4.webp)
![原论文 p.8 · Figure 5: Category-wise breakdown for Qwen-Image on ConceptMix (left) and T2I-CompBen…](assets/auto_pdf_57137fe3_fig5.webp)
![原论文 p.8 · Figure 6: Parallel sampling failure cases. Independent samples share the generator’s…](assets/auto_pdf_57137fe3_fig6.webp)
![原论文 p.9 · Figure 8: Breadth and depth fail in complementary ways. Left: breadth-only sampling r…](assets/auto_pdf_57137fe3_fig8.webp)
![原论文 p.10 · Figure 9: Hybrid designs under matched image-generation budgets on ConceptMix. Left…](assets/auto_pdf_57137fe3_fig9.webp)
![原论文 p.10 · Figure 10: Pareto analysis of depth–breadth allocations on ConceptMix and T2I-CompBe…](assets/auto_pdf_57137fe3_fig10.webp)
![原论文 p.11 · Figure 11: Adaptive routing. Left: full-solve rate of the fixed hybrid and router in…](assets/auto_pdf_57137fe3_fig11.webp)
![原论文 p.12 · Figure 12: Iterative refinement failure cases. (a) The initial sample shows only the…](assets/auto_pdf_57137fe3_fig12.webp)
![原论文 p.13 · Figure 13: A small open-weight setup with our hybrid policy (P-SS-IR) vs. proprietar…](assets/auto_pdf_57137fe3_fig13.webp)
<!-- primary-visual-gallery:end -->

## 四维成本评估框架与五类测试时缩放范式

现有视觉测试时缩放（Test-Time Scaling）工作往往只汇报单一提示词遵循度（Prompt Adherence），忽略了部署瓶颈差异。论文将策略 $\pi$ 在提示词 $x$ 上的运行特征形式化为四元组 $\mathbf{R}(\pi, x) = (B_{\mathrm{comp}}, D_{\mathrm{seq}}, T_{\mathrm{put}}, \kappa(x))$：其中 $B_{\mathrm{comp}}$ 对开源模型计为图像生成器 Transformer 前向算力（512x512 分辨率、50 步采样口径下，单次 Qwen-Image 文生图 T2I 耗费 1131.9 TFLOPs 即 1.13194 PFLOPs，单次 Qwen-Image-Edit 图生图编辑 I2I 耗费 1982.7 TFLOPs 即 1.98272 PFLOPs，I2I 成本为 T2I 的 1.75x；FLUX.1-dev 与 FLUX.1-Kontext-dev 分别为 1.07513 PFLOPs 与 1.88305 PFLOPs，比值同样为 1.75x），对闭源模型计为 API 调用单价；$D_{\mathrm{seq}}$ 为串行关键路径延迟；$T_{\mathrm{put}} = P / D_{\mathrm{seq}}$ 为并发吞吐率；$\kappa(x)$ 为组合约束复杂度。

团队在 Qwen-Image、Flux-Dev 两套开源模型及 NanoBanana（Gemini-2.5-Flash-Image）、GPT-Image-1.5 两套闭源模型上，横跨 ConceptMix 与 T2I-CompBench 系统评测了五类算力投放轴：
- 采样器步数缩放（Sampler-depth scaling）：单条轨迹内增加去噪步数 $T$，对缺失物体、数量错误与空间关系失败几乎无效，最早陷入饱和。
- 广度并行采样（Parallel sampling）：并发生成 $P$ 张独立候选图并由验证器 $V$ 择优，串行延迟最低且完美保留基模原生画质，在色彩、纹理及低复杂度提示词（$k=1$ 至 $4$）低预算档位表现优异；但在高复杂度组合约束下会出现「同错持久化（error persistence）」——例如连续 16 次独立采样均无法画出「棕色胡萝卜」或「矩形蜜蜂」。
- 分步构建（Step-by-step construction）：仿照语言模型思维链，由规划器拆解子目标并逐步编辑生成。实验揭示其未能复刻 LLM 分步推理红利：首帧关于视场角（如圆形舷窗构图）、布局、比例与分辨率的早期视觉锁定会严重束缚后续编辑（甚至在第 11 步把鸭子直接替换成黑色爱心而丢失主体）。
- 迭代精修（Iterative refinement）：先生成完整首图，再由批评器 $C$ 诊断违约项、下发修改指令交由编辑器 $E$ 迭代修复，直接针对观测到的语义错误做定向纠偏。
- 混合广度-策略（Hybrid breadth-depth）：默认无规划器变体 P-IR 并行维护 $P$ 条独立种子流、每流执行 $I$ 步精修（总调用 $B \approx P \times I$）；全机制变体 P-SS-IR 则在两条并行流内交替执行「分步构建 + 3 轮批评精修」。

## 错误修复动力学、混合架构消融与人类评审校验

为厘清分步预防与事后纠错的机理差异，论文追踪了 ConceptMix 每个原子验证问题在相邻步骤间的「修复率（Repair Rate）」与「新错引入率（Introduction Rate）」（表 13，$B=16$ 口径）：
- 分步构建因首步仅渲染局部简单场景，初始错误率较低（24.86%），但缺乏显式纠错闭环，单步修复率仅 23.7%（23.73%），最终残留错误率达 17.2%（17.19%）；在 $B=4$ 下修复率为 28.67%，最终错误率 16.75%。
- 迭代精修首图错误率较高（27.14%），但因每次编辑精准瞄准验证器检出的失败项，$B=16$ 单步修复率高达 34.5%（$B=4$ 下达 42.26%），最终错误率压降至 12.9%（12.85%）；两类策略的新错引入率均稳定在 4.62% 至 6.37% 的低位，证明高预算下决定终局上限的是纠错能力而非初始少犯错。

在 Qwen-Image 预算与复杂度分层测试（表 11）中，$B=16$ 高预算下混合策略在高复杂度提示词（$k=5$ 至 $7$）上取得 82.2% 完全解决率，领先迭代精修（77.8%）与并行采样（65.6%，优势达 +16.7 个百分点，配对 Bootstrap 检验 $p=0.0061$）；在简单提示词（$k=1$ 至 $4$）上亦以 84.6% 领先并行采样的 76.2%。面对经 GPT-5.4 改写的口语化噪声提示词（表 14，$B=16$），并行采样完全停滞（从 $B=4$ 的 33.5% 仅升至 34.5%），而混合策略从 41.0% 跃升至 57.0%（迭代精修 50.0%，分步构建 36.5%）。在 6 种混合拓扑同预算（$B=16$）消融中，融合并行种子、分步构建与分块精修的 P-SS-IR 得分最高，无规划器的 P-IR 落后不到 3 个百分点，而单轨迹内多分支编辑的 DoB（Depth-outside-Breadth）垫底，说明同一底图的局部编辑多样性远不如独立随机种子。

计入环内开源 VLM 验证器与批评器算力后（表 10：Qwen3.6-35B-A3B 单次验证 18.27 TFLOPs、批评 26.58 TFLOPs；Gemma 4 31B 验证 101.77 TFLOPs、批评 123.31 TFLOPs；GLM-4.6V-106B-A12B 分别为 44.60 与 43.37 TFLOPs），单步精修与单次并行采样的总算力比仅从纯图像口径的 1.752x 微升至 1.760x 至 1.790x，原有帕累托前沿完全保持不变；直接用 Qwen3.6-35B-A3B 或 Gemma 4 31B 替换闭源 GPT-4o 担任环内验证与批评，迭代精修相对并行采样的完全解决率增益分别达 +26.9 与 +33.3 个百分点（GPT-4o 为 +22.2 个百分点）。

针对裁判可靠性与画质漂移，团队组织 71 名受试者对 150 道高难度提示词（共 1,712 个问答项）加上 50 组跨模型追加盲测开展人工评估：
- 裁判一致性：问题级人类间一致率为 90.30%（追加实验 89.6%），Gemini-2.5-Pro（91.02%）、GPT-5.6-Sol（90.69%）、Qwen3.6-35B-A3B（90.15%）、Qwen3.6-27B（90.13%）、Gemma 4 31B（89.84%）、GLM-4.6V（89.41%）、GPT-4o（88.64%）与 Qwen3-VL-8B（88.36%）均逼近人类水平；整图级人类间完全一致率为 66.9%（主流 VLM 裁判为 66.1% 至 68.7%，全员一致样本占比并行采样 33.3%、混合策略 37.3%，平均净解决率 91.0%）。
- 遵循度与美学权衡：$B=16$ 成对盲测中，人类在语义遵循度上显著偏好混合策略（Qwen-Image 上混合 vs 迭代精修为 63.6% vs 36.4%，Nano-Banana 上混合 vs 并行采样为 65.0% vs 35.0%），但在纯视觉美学自然度上更偏好保留原生分布的并行采样，揭示多次 I2I 编辑会引入轻微画质伪影，且精修上限受制于验证器漏检（如未识破仅画出长颈鹿头部）与编辑器误伤已满足约束（如删多余寿司时误删心形寿司）。

## 轻量开源栈越级反超闭源旗舰与自适应路由降本

论文最具产业冲击力的实证（第 4.7 节与附录 R）是将 P-SS-IR 挂载于极小开源组合——8 步蒸馏生成/编辑模型 Qwen-Image-2.1-Turbo（1024x1024，RTX A6000 满载单图耗时 9.1 GPU-s，H200 单图 3.8 s）搭配 3.4B 激活参数多模态模型 Inkling 2 Mini（Thinking Machines Lab 开源，包揽检查单生成、规划、验证与批评），按 2026 年 12 月 7 日 Vast.ai（中位 \$0.49）、RunPod（\$0.33/\$0.69）与 Lambda（\$1.09）的 RTX A6000 均价 \$0.65/GPU-hour 核算单题真实成本，在完全盲测（不使用基准自有题库与裁判）下对决闭源旗舰：

| 评测基准与题量 | 模型与测试时策略配置 | 单题成本（USD） | 官方指标得分 | 相对闭源旗舰的成本与精度对比 |
| :--- | :--- | :--- | :--- | :--- |
| GenEval2（800 题，3–10 原子约束，Soft-TIFA GM） | Qwen-Image-2.1-Turbo 单图（$B=1$） | \$0.002 | 9.1 | 基座单次直出几乎无法同时满足多原子约束（40 步非蒸馏版亦同） |
| GenEval2（800 题） | Turbo + Inkling 2 Mini + P-SS-IR（$B=8 / 16 / 24$） | \$0.017 / \$0.033 / \$0.049 | 74.4 / 79.7 / 82.5 | $B=24$ 反超 GPT-Image-2.6 flare（80.2）2.3 分，成本低 35%；超越 GPT Image 2（81.0）、Qwen-Image 3.0（76.0）、Seedream 5.0 Pro（68.0）、Nano Banana Pro（59.0） |
| GenEval2（800 题） | GPT-Image-2.6（flare 自动质量：56% xhigh / 44% high） | \$0.076 | 80.2 | 闭源 API 实测基准线 |
| T2I-CoReBench（1,080 题，4 组合 + 8 推理维） | Qwen-Image-2.1-Turbo 单图（$B=1$） | \$0.002 | 63.8 | 逻辑推理维仅 45.8（非蒸馏 40 步单图子集 61.9 vs Turbo 62.9） |
| T2I-CoReBench（1,080 题） | Turbo + Inkling 2 Mini + P-SS-IR（$B=8 / 16$） | \$0.020 / \$0.039 | 87.2 / 87.9 | $B=16$ 追平 Nano Banana 2（88.2，省 42%）与 Pro（88.2，省 71%），超 GPT-Image-2.6（82.3，\$0.111，省 65%），12 维中 7 维胜出、逻辑推理跃升至 96.8 |

在 240 题平衡子集同预算（$B=16$）组件消融（表 16）中，P-SS-IR 在 GenEval2 取得 83.8 分，大幅抛离纯并行采样 P only（28.4）、纯分步 SS only（43.2）、纯精修 IR only（73.7）、P-IR（75.1）与 SS-IR（75.7），证实世界知识与逻辑推演主要由环内 3.4B MLLM 规划器与批评器注入（A6000 单题 $B=8$ 共耗 92 至 110 GPU-s，其中图像生成占 73 GPU-s，H200 下总耗时降至 37 至 45 GPU-s）。

为消除简单提示词上的算力浪费，团队基于 Qwen3.5-2B 微调了秩 $r=16$ 的 LoRA 自适应路由器（16.8M 可训练参数，融合 0.85 交叉熵与 0.15 成对排序损失，双种子集成在单卡 H200 上单次决策仅需 1.2 TFLOPs 与 23 ms，开销占图像生成算力的 0.004% 至 0.02%），在 9 种广度-深度档位间按题调度：在 200 道未见测试题（$B=16$）上以 70.5% 解决率逼近固定混合策略（71.5%），节省 18.4% 图像算力并带来 2.1x 理论吞吐加速；零样本迁移至未参与训练的 FLUX.1-dev 时（59.0% vs 62.0%）仍节省 17.6% 算力（1.9x 加速），在未见预算 $B=8$ 与 $B=10$ 下分别节省 11.4% 与 5.8% 算力。本工作台核查：对照库内 Deepak Pathak 团队此前关于迭代视觉精修（arXiv:2601.15286）与具身世界模型的研究脉络，本文从算力经济学上证伪了「闭源大模型参数垄断视觉复杂推理」的静态假设——只要编辑器具备局部指令可控性，外挂极小开源 MLLM 的混合测试时搜索即可用更低推理单价抹平基座知识代差。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Test-time scaling is increasingly used to improve visual generation, yet it remains unclear how best to select and combine scaling strategies given their tradeoffs in accuracy, latency, throughput, compute cost, and visual quality.
> — 原文摘录，文字段落 1；证据 `digest-material-57137fe3ca6d133a7be6b1617a86d51b7fb2395bd7263a57a68e26a227f95794-excerpt-1@1`

一手材料：

- How Should We Scale Visual Generation at Test Time? Depth, Breadth, and Hybrid Strategies (arXiv:2612.11710v1 Full HTML Paper) · Carnegie Mellon University & Lambda (arXiv) · [原站](https://arxiv.org/abs/2612.11710v1) · [主体档案：Lambda Inc.](../entities/companies/Lambda%20Inc..md) / [主体档案：TTS-Eval-VisGen](../entities/labs/TTS-Eval-VisGen.md) / [主体档案：Deepak Pathak (arXiv Author Index)](../entities/people/Deepak%20Pathak%20%28arXiv%20Author%20Index%29.md) · [本地原件](../../../raw/e54252fa0417ce61c6c3639338b9ec62cd189a0aa0cf41df852d3196e3697688)
  材料版本 `digest-material-e54252fa0417ce61c6c3639338b9ec62cd189a0aa0cf41df852d3196e3697688@1`；获取方式 `http_full_text`。
  > How Should We Scale Visual Generation at Test Time? — 原文提取
  > Test-time scaling is increasingly used to improve visual generation, yet it remains unclear how best to select and combine scaling strategies given their tradeoffs in accuracy, latency, throughput, compute cost, and visual quality. — 原文提取

归属与范围：已通过 arXiv HTML 原文（https://arxiv.org/html/2612.11710v1，共 94,604 字符含正文第 1–5 节、表 1–16 与附录 A–R）完整穿透取证，核实全部 FLOPs、错误动力学、71 人盲测一致率及 RTX A6000 单题成本核算。

[返回赛道总览](../赛道总览.md#digest-57137fe3ca6d133a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
