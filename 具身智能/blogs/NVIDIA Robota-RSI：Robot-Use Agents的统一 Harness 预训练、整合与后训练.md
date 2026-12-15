---
title: "NVIDIA Robota-RSI：面向 Robot-Use Agents 的统一 Harness 预训练、整合与后训练"
type: blog_digest
sector: "具身智能"
source: "NVIDIA (arXiv:2612.13193)"
published_at: "2026-12-09"
raw_sha256: "0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031"
material_version: "digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031@1"
origin_url: "https://arxiv.org/abs/2612.13193"
trigger_source: "human five"
trigger_url: "https://mp.weixin.qq.com/s/x7pVsOKQ9SHEVNSzlMIheQ"
trigger_title: "NVIDIA Robota-RSI：Robot-Use Agents的统一 Harness 预训练、整合与后训练"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.7381
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Robota-RSI / Robota-Harness", "entity": "NVIDIA", "mechanism": "保持基础模型权重固定，由 Coding Agent 经三阶段循环进化共享策略 P 与工具库 L，将反复出现的感知、cuRobo 规划与有界恢复编译为原生工具（carry、stand_up、advance）供模型在线调度。", "metric_or_tradeoff": "34 项 RoboDojo 配置上 Opus 5.5 达 49.4%（GPT-6.2 Astra 65.3%），整合提速 1.49 倍且降成本 45.5%，但 RoboWild 测试原生成功率仅 15.0%。", "source_url": "https://arxiv.org/abs/2612.13193"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Robota-Harness 预执行 Dry Run 与局部恢复机制", "entity": "NVIDIA", "mechanism": "在运动执行层集成 cuRobo 逆运动学与碰撞检测 Dry Run，双端点不可达直接返回 refused；每个封装 Skill k(x) 内置阶段验证 v_i 与上限 R_i 次局部恢复 rho_i，并在接触追踪误差超阈时停止。", "metric_or_tradeoff": "避免模型输出冗长程序并降低每回合输出 Token 67.6%（18,046 降至 5,846），但当前感知仍依赖已知相机位姿与 RoMa/Depth Anything 3 融合。", "source_url": "https://arxiv.org/abs/2612.13193"}]
---

<a id="digest-0f2eb3a6cb8751f6"></a>
# NVIDIA Robota-RSI：面向 Robot-Use Agents 的统一 Harness 预训练、整合与后训练

2026-12-09 · NVIDIA (arXiv:2612.13193) · 有来源缺口

[本地原件归档](../../../raw/0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031) · 固定材料版本 `digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031@1` · [一手原站](https://arxiv.org/abs/2612.13193) · [触发线索（human five）](https://mp.weixin.qq.com/s/x7pVsOKQ9SHEVNSzlMIheQ)

## 观点

- 观点：Robota-RSI 在冻结大模型权重前提下，通过三阶段自动进化共享策略与确定性 Native Tools，以低得多的推理账单放大跨模型与跨平台操作成功率，但固定工具库在复杂接触任务上仍受限。
- 定义：NVIDIA 提出的 Robot-Use Agents 外部运行框架递归自我改进体系，产出跨任务共享接口 Robota-Harness（arXiv:2612.13193）。
- 背景与归属：NVIDIA 14 位作者（Han Cai 通讯，Yuke Zhu、Linxi Fan、Song Han 参与）2026-12-08 发布；利益披露：NVIDIA 同时研发 GR00T 2、Cosmos 与 cuRobo，源码标注两周后开源。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_0f2eb3a6_fig1.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig2.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig3.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig4.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig5.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig6.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig7.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig8.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig9.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig10.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig11.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig12.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig13.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig14.webp)
![触发稿配图](assets/auto_web_0f2eb3a6_fig15.webp)
<!-- primary-visual-gallery:end -->

## 三阶段演化机制与系统分层

论文将机器人 Harness 形式化为二元组 `H = (P, L)`，其中 `P` 为指导决策的文本策略，`L` 为可执行工具代码库；每集重置 `Episode Memory`，而 `P` 与 `L` 跨任务持久演进：

1. Harness Pre-training：由最高推理强度 `Claude Opus 5.5` 充当 `Reviser`，在筛选后的 27 项 `RoboDojo` 源任务上对照历史更优参考轨迹编辑 `P` 与 `L`，策略检查器拦截任务专名硬编码，将 `Opus 5.5` 成功率从 9.1%（31/340）升至 38.5%（131/340）。
2. Harness Consolidation：在不降低成功率前提下最小化推理货币成本，将高频前置检查、原子动作与有界局部恢复编译封装为 JSON 参数 Schema 的确定性 `Native Tools`（覆盖感知几何、规划、操作、验证与局部恢复五类），输出共享 `Robota-Harness`。
3. Harness Post-training：面向新任务派生独立副本，锁定验证过的工具库 `L_RH`，仅做 30 轮轻量策略 `P_i` 迭代，避免任务特化规则污染共享底座。

- 感知、运动与跨平台解耦：感知服务 `S_perc` 融合标定 RGB、`Text-Prompted Segmentation`、`Depth Anything 3` 单目深度与 `RoMa` 多视角三角测量反投影三维点云；运动服务 `S_motion` 基于 `cuRobo` 在抓放双端点执行碰撞 `Dry Run`，不可达直接返回 `refused`；通过 `Platform Adapter` 与配置 `kappa` 迁移至单臂 `LIBERO`、`RoboWild`（`Mobile ALOHA`）与实体双臂 `YAM`。

## 量化实证与跨平台迁移

| 模型 / 配置 | 评测口径 | 成功率 SR | 关键耗时 / 成本 / 步数变化 |
|---|---|---|---|
| Opus 5.5（无 Harness / Pre-train / 整合） | RoboDojo 34 配置（340 局，开发布局） | 9.1% / 38.5% / 49.4% | 101 共同局均时 10.12 缩至 6.81 分（1.49 倍），成本 \$1.266 降至 \$0.690（-45.5%） |
| GPT-6.2 Astra（无 Harness / 整合） | 直接跨模型迁移 | 40.0% / 65.3% | 整合版限 100 次调用、90 分钟与 \$50 预算 |
| PEAR（无 Harness / 整合） | 直接跨模型迁移 | 2.1% / 24.4% | 32 共同局总 Token 降 66.9%、控制步降 30.6% |
| Kimi K3.1 Pro（无 Harness / 整合） | 直接跨模型迁移 | 5.6% / 25.3% | 19/340 升至 86/340 |
| Opus 5.5 + LIBERO Adapter | LIBERO-Long 50 局未见初态 | 56% 升至 80% | 中位调用 33 次降至 5 次，成本 \$1.19 降至 \$0.29 |
| Qwen3.8-27B 基础模型 | LIBERO-Goal + Long 48 局 | 2%（1/48）升至 38%（18/48） | 中位调用 26 次降至 5.5 次 |

- 整合降本机制：在 101 组共同成功布局上，控制器不再手写长控制脚本，整集输出 Token 锐减 67.6%（18,046 降至 5,846），叠加输入缓存计价差压低总费用；`Long-Horizon` 从 24.0% 升至 54.0%，但 `Generalization (random)` 微降至 35.7%。
- RoboWild 后训练：10 项 `Mobile ALOHA` 任务经 30 轮更新后，开发峰值进度 0.682（开发成功率 47.5%），40 局独立测试平均进度 0.488、原生成功率 15.0%（6/40），优于预训练初始化（0.392）与从零开始（0.293）。

## 横向对比

对照库内 Astranomy（NVIDIA SRL）与 PEAR（MIT HAN Lab）：Astranomy 开放通用 Codex 沙盒在 RoboLab-120 达 74.8%，但单集成本高达 \$36.40；PEAR 纯仿真 RL 更新 27B 权重在 RoboDojo 仅 2.1%，叠加 Robota-Harness 后跃至 24.4%。Robota-RSI 证明将高频几何投影与 `cuRobo` 避障编译进 Native Tools 后，可以约五十分之一的费用（\$0.690 vs \$36.40）实现跨模型能力放大。

## 交叉核查与口径边界

- 本工作台核查（物理剔除与预算口径）：RoboDojo 原 42 项任务因摩擦或重力失真剔除 15 项仅留 27 项（其中 17 项仍有次级偏差），不可直接等价于 42 任务榜单；Opus 5.5 的 49.4% 属开发布局且单集限 \$4，与 Astra 的 \$50 预算存在不对称。
- 本工作台核查（测试衰减与真机缺口）：RoboWild 独立测试 10 项任务中有 7 项原生成功率为 0/4（仅 15.0%），反映固定工具库对精细接触仍易过拟合；双臂 YAM 真机仅披露定性演示，未公布测试分母与连续运行 MTBF。

---

## 原文摘录与一手信源存证

> Robota-RSI 实现了 robot-use harness 的递归自我改进自动化。在模型权重保持固定的情况下，Coding Agent 利用执行反馈修订 Harness 指令和可执行工具。
> — 原文摘录，文字段落 1；证据 `digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031-excerpt-1@2`

> 预训练阶段在多个源任务之间学习一套共享策略和可执行工具库。整合阶段将工具组合、检查机制和恢复机制封装为 Skills，并以原生工具的形式提供，从而生成 Robota-Harness。后训练阶段则针对每个目标任务，调整一个独立副本的策略，同时保留继承而来的 Skills。
> — 原文摘录，文字段落 2；证据 `digest-material-0f2eb3a6cb8751f67b038f2eae300fe5aec55df8d1489b04b6fc05ac148c7031-excerpt-2@2`

一手材料：

- Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents (arXiv:2612.13193) · NVIDIA · [原站](https://arxiv.org/abs/2612.13193) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/93d9195b4827143b6d476bcb62a9d1276343e1bcc2b3b4a761e9d2df3e7cd7f0)
  材料版本 `digest-material-93d9195b4827143b6d476bcb62a9d1276343e1bcc2b3b4a761e9d2df3e7cd7f0@1`；获取方式 `http_full_text`。
  > Robota-RSI automates recursive self-improvement of robot-use harnesses. — 原文提取
  > configurations, Robota-Harness raises Opus 5.5 success from 9.1% to 49.4%. — 原文提取
- Robota-RSI Project Page & Research Blog · NVIDIA · [原站](https://robota-ai.github.io/robota-rsi/) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/3bc09945266fa91c3d85dfcee02c9cd45d71547f0c329da3047142e201ab845b)
  材料版本 `digest-material-3bc09945266fa91c3d85dfcee02c9cd45d71547f0c329da3047142e201ab845b@1`；获取方式 `http_full_text`。
  > Robota-RSI learns one shared harness from execution feedback while keeping model weights fixed. Pre-training learns a strategy and executable library across RoboDojo tasks. — 原文提取
  > With Opus 5.5, this raises RoboDojo success from 9.1% to 49.4%. On layouts solved both with and without the harness, runs become 2.44× faster at 62.2% lower estimated model cost. — 原文提取

归属与范围：已穿透核验 NVIDIA 一手技术论文 arXiv:2612.13193v1（2026-12-08 提交）HTML 全文、官方项目页及研究博客（robota-ai.github.io/robota-rsi/）与 GitHub 仓库（github.com/robota-ai/robota），完成 RoboDojo 42 选 27 物理审校明细、Consolidation 成本公式与 Token 账本、跨 Backbone 与 LIBERO 迁移、RoboWild 开发/测试落差及双臂 YAM 真机披露边界核查；触发微信编译稿退居 trigger\_source。

来源缺口：

- `not_disclosed`：GitHub 仓库 github.com/robota-ai/robota 当前仅公开 README 与展示素材，明确标注完整代码将在两周后释放；双臂 YAM 真机任务（Mahjong Kong 与 Logo Assembly）仅展示定性演示，未披露真机试次数、成功率分母及连续运行 MTBF。 [线索](https://github.com/robota-ai/robota)
- `pending_verification`：RoboDojo 评测经物理审查从 42 项剔除 15 项后余 27 项/34 配置，Opus 5.5 49.4% 成功率属开发集布局口径；RoboWild 十项 Mobile ALOHA 任务在最终独立测试集上原生成功率仅 6/40（15.0%），10 项中有 7 项测试原生成功率为 0/4。 [线索](https://arxiv.org/abs/2612.13193)

[返回赛道总览](../赛道总览.md#digest-0f2eb3a6cb8751f6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
