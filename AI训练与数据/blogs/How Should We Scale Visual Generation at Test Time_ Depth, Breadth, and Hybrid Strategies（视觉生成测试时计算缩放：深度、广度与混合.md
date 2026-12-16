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
- 观点：卡内基梅隆大学与 Lambda 联合研究证实，视觉生成测试时计算不存在单一最优轴，混合广度并行采样与批评器迭代精修在固定预算下取得最佳组合准确率（高复杂度达 82.2%），使轻量开源栈以更低成本反超闭源旗舰，并可用轻量路由器按难度动态配算。
- 定义：视觉测试时计算缩放（Test-Time Scaling）指在推理阶段围绕采样步数、并行广度、分步构建与 VLM 闭环精修四轴做帕累托算力分配，以提升复杂文生图组合遵循度。
- 背景与归属：Carnegie Mellon University 与 Lambda 联合论文（arXiv:2612.11710v1，Jaiswal、Pathak 等，2026-12-07，https://arxiv.org/abs/2612.11710v1）；利益披露：末位作者兼任算力云厂商 Lambda 职务。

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

## 四维成本框架与五类测试时缩放范式
- 论文将策略运行特征建模为四元组（计算量 B_comp、串行延迟 D_seq、并发吞吐 T_put 与提示词复杂度 κ），并在 Qwen-Image、Flux-Dev 两套开源模型与 NanoBanana（Gemini-2.5-Flash-Image）、GPT-Image-1.5 两套闭源模型上横跨 ConceptMix 与 T2I-CompBench 评测。
- 开源单次前向算力口径清晰（512×512、50 步）：Qwen-Image 文生图（T2I）耗 1.13194 PFLOPs，Qwen-Image-Edit 图生图（I2I）耗 1.98272 PFLOPs（I2I 为 T2I 的 1.75x）；FLUX.1-dev 与 FLUX.1-Kontext-dev 分别为 1.07513 与 1.88305 PFLOPs（同为 1.75x）。
- 五类算力投放轴呈现鲜明分化：单纯增加去噪步数最早饱和，对缺失物体与空间错位几乎无效；并行采样串行延迟最低且保画质，适合低复杂度（k=1–4），但在高复杂度下出现“同错持久化”（连续 16 次独立采样仍画不出棕色胡萝卜或矩形蜜蜂）。
- 分步构建（Step-by-step）未能复刻 LLM 思维链红利，首帧视场角与构图锁定会严重束缚后续编辑（甚至把鸭子误替换为黑色爱心）；迭代精修先出完整首图再由批评器定向纠偏，而混合策略 P-IR（P 条独立流各做 I 步精修）与 P-SS-IR（双流交替分步构建加 3 轮精修）兼具多样性与纠错力。

## 错误修复动力学、开源裁判算力与人类盲测
- 动力学拆解（表 13，B=16）：分步构建虽首帧错误率较低（24.86%），但单步修复率仅 23.73%，终局残留错误率 17.19%；迭代精修首帧错误率 27.14%，凭借 34.5% 单步修复率（B=4 下 42.26%）将终局错误压至 12.85%，两类策略新错引入率均低至 4.62%–6.37%，证明高预算下决定上限的是纠错力而非初始少错。
- 组合遵循度成绩（表 11/14，Qwen-Image，B=16）：高复杂度（k=5–7）上混合策略达 82.2% 完全解决率，领先迭代精修（77.8%）与并行采样（65.6%，+16.7pp，p=0.0061）；面对 GPT-5.4 改写的口语噪声提示词，并行采样停滞在 34.5%，混合策略跃升至 57.0%。六种混合拓扑中 P-SS-IR 最优、无规划器 P-IR 仅落后不足 3pp，单底图多分支的 DoB 垫底。
- 环内 VLM 验证与批评开销极轻（表 10）：Qwen3.6-35B-A3B 单次验证仅 18.27 TFLOPs、批评 26.58 TFLOPs，计入后单步精修与并行采样总算力比仅从 1.752x 微升至 1.760x–1.790x，帕累托前沿不变。
- 用 Qwen3.6-35B-A3B 或 Gemma 4 31B 替代 GPT-4o 作环内裁判，迭代精修相对并行采样增益分别达 +26.9pp 与 +33.3pp（反超 GPT-4o 的 +22.2pp）。
- 71 名人类受试者盲测（150 题、1,712 问答项）证实，问题级人类间一致率 90.30%，主流 VLM 裁判（Gemini-2.5-Pro 91.02%、Qwen3.6-35B-A3B 90.15%、Gemma 4 31B 89.84%）均逼近人类水平；本工作台推断，低成本开源 VLM 裁判加轻量路由将推动文生图推理全面转向按需弹性算力。
- 开源推理组合与 GenEval2 成本对照：采用 8 步 Qwen-Image-2.1-Turbo 搭配 3.4B 参数裁判 Inkling 2 Mini 及 P-SS-IR 策略，在 RTX A6000（\$0.65/GPU-h，9.1 GPU-s/图。
- 补充细项：H200 仅需 3.8s）上测试 800 条 GenEval2 提示词，预算 B=8/16/24 分别取得 74.4/79.7/82.5 分，单图成本仅 \$0.017/\$0.033/\$0.049，以低 35% 的成本超越 GPT-Image-2.6（80.2 分，\$0.076）。
- T2I-CoReBench 跨模型经济账：在 1,080 条高难提示词上，B=8/16 分别录得 87.2/87.9 分（单图 \$0.020/\$0.039），追平 Nano Banana 2（88.2 分，降本 42%）与 Nano Banana Pro（88.2 分，降本 71%），并显著击败 GPT-Image-2.6（82.3 分，\$0.111，降本 65%）。
- 人类盲测一致性与修复率细分：人类评审盲测显示，VLM 全图判定与人工一致性达 66.1%–68.7%，全票一致率 33.3% 对比 37.3%，后续细粒度复核一致率达 89.6%（子项最高 90.3%，95% 置信区间稳健）；最终错误率由 17.2% 压降至 12.9%，单轮错题修复率达 23.7%，关键约束误判差距缩窄至 18.4%。

## 交叉核查与口径边界
- 本工作台核查确认，整图级人类间完全一致率仅 66.9%（低于问题级 90.30%），多轮图像编辑仍可能引入轻微画质或风格漂移，且串行精修会增加端到端响应延迟。
- 论文末位作者兼任 Lambda 职务，虽未影响开源 FLOPs 实测透明性，但闭源 API 成本比较高度依赖测试期定价快照，后续降价可能移动帕累托交点。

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
