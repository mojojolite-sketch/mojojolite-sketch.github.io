---
title: "Targeted Adaptation of World-Action Models via Interaction and Motion Heads"
type: blog_digest
sector: "具身智能"
source: "UC Berkeley BAIR · U of T · USC · MIT (arXiv:2611.33963v1)"
published_at: "2026-11-25"
raw_sha256: "ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42"
material_version: "digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42@1"
origin_url: "https://arxiv.org/pdf/2611.33963v1"
trigger_source: "Roei Herzig"
trigger_url: "https://arxiv.org/abs/2611.33963v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9896
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "HeadLight", "entity": "BAIR (Berkeley AI Research)", "mechanism": "因果筛选 24 个 Next-Interaction Heads 接收视频损失、冻结 48 个 Motion Heads 并路由动作损失更新其对应动作头，实现功能隔离微调", "metric_or_tradeoff": "仅更新 1.1% 参数（113.3M/10.0B），RoboTwin 未见任务 62.28% vs Full FT 57.89%；Franka 未见任务 68.75%–72.50%", "source_url": "https://arxiv.org/pdf/2611.33963v1"}]
---

<a id="digest-ff7d622f4791bab5"></a>
# Targeted Adaptation of World-Action Models via Interaction and Motion Heads

2026-11-25 · UC Berkeley BAIR · U of T · USC · MIT (arXiv:2611.33963v1) · 有来源缺口

[本地原件归档](../../../raw/ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42) · 固定材料版本 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42@1` · [一手原站](https://arxiv.org/pdf/2611.33963v1) · [触发线索（Roei Herzig）](https://arxiv.org/abs/2611.33963v1)

## 观点

- 观点：==预训练世界动作模型（WAM）在注意力头层面已分化出可分离的「交互定位（Next-Interaction Heads）」与「运动追踪（Mo==tion Heads）」子空间；HeadLight 仅路由微调 1.1% 参数（113.3M / 10.0B），在未见仿真与真机任务上均跑赢全量微调与同预算 LoRA，有效抑制视觉背景过拟合。
- 定义：HeadLight 是面向世界动作模型（WAMs）的功能导向稀疏参数适配方法，通过因果发现并定向更新交互头与配对动作运动头提升跨任务泛化。
- 背景与归属：arXiv:2611.33963v1（2026-11-25），UC Berkeley BAIR 联合多伦多大学、USC 与 MIT 完成，纯高校研究，复用 Zero-WAM 与 LingBot-VA。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. HeadLight: Targeted adaptation of WAMs via specialized attention heads. (a)…](assets/auto_pdf_ff7d622f_fig1.webp)
![原论文 p.3 · Figure 2. Overview of HeadLight. (1) We identify Next-Interaction Heads by their sele…](assets/auto_pdf_ff7d622f_fig2.webp)
![原论文 p.4 · Figure 3. Selectivity of Next-Interaction Heads. Log-ratio mar- gin (Eq. (2)) between…](assets/auto_pdf_ff7d622f_fig3.webp)
![原论文 p.5 · Figure 4. Target-selective attention of a Next-Interaction Head. Spatial attention ma…](assets/auto_pdf_ff7d622f_fig4.webp)
![原论文 p.5 · Figure 5. Cross-frame motion alignment of Motion Heads. Ref- erence optical flow uf (…](assets/auto_pdf_ff7d622f_fig5.webp)
![原论文 p.7 · Figure 6. Inference-time causal head ablation on unseen RoboTwin tasks (Zero-WAM afte…](assets/auto_pdf_ff7d622f_fig6.webp)
![原论文 p.7 · Figure 7. Head-budget analysis via loss sensitivity. Action- and video-loss increases…](assets/auto_pdf_ff7d622f_fig7.webp)
![原论文 p.8 · Figure 8. Real-robot workspace, tasks, and results. Left: Franka Panda workspace with…](assets/auto_pdf_ff7d622f_fig8.webp)
<!-- primary-visual-gallery:end -->

## 因果功能头发现协议与路由式双损失微调

世界动作模型（World-Action Models, WAMs）联合预测未来视频与机器人动作，但全量微调（Full FT）与无差异全层 LoRA 容易过拟合外观纹理，在未见任务上出现交互落点偏移或动作脱离预测视频。HeadLight 在冻结的预训练 WAM（Zero-WAM 含 30 层×24 头共计 720 个视频注意力头）中通过正交筛选协议识别出两类完全互不重叠的功能头：

1. Next-Interaction Heads（Top K_N = 24，单头 1.57M 参数，共 37.8M）：在帧 f 中掩码即将交互目标 token T 计算输出相对变化 D_{l,h}(T)，相对四类同帧对照块（Random 随机 token、Equidistant 距夹爪等距 token、Previous 上一交互目标、After-next 再下一个交互目标）取最小对数比 S_N(l,h)，逐一排除视觉显著性、夹爪近邻偏置与历史混杂。
2. Motion Heads（Top K_M = 48，对应 48 个动作头，共 75.5M）：由跨帧注意力权重 A^{f→f-1} 聚合空间坐标偏移构造注意力诱导位移场，与参考光流求期望余弦相似度 S_M(l,h)。
3. 路由式稀疏适配：适配期冻结其余全部层与权重，仅以视频预测损失微调 24 个视频 Next-Interaction Heads，同时冻结 48 个视频 Motion Heads、将动作预测梯度定向更新其配对的 48 个动作注意力头，合计仅更新 1.1% 参数（113.3M / 10.0B）。

推理期因果消融（Zero-WAM Full FT 基线 57.89%）直接证实了两类头的不可替代性：置零 48 个 Motion Heads 导致成功率暴跌至 0.94%（预测视频出现物体重影并停滞），置零 24 个 Next-Interaction Heads 降至 40.61%（机械臂抓空），跌幅远大于置零等量随机头。路径消融（Table 2）进一步显示：未适配基线为 44.95%，单改 Next-Interaction Heads 达 56.17%（随机对照 52.22%），单改 Motion Heads 达 56.11%（随机对照 54.33%），双通路合并推升至 62.28% ± 2.30%（同参数量 72 个随机头控制仅 57.33% ± 1.89%）。

## 跨架构 RoboTwin 与 Franka 真机全量实测

实验由 UC Berkeley BAIR（Yuze Zhu、Ken Jiankun Zheng、Trevor Darrell、Roei Herzig）联合多伦多大学（Jacky Li）、USC（Yusen Luo）与 MIT（Chancharik Mitra）在 8× NVIDIA A100/H100 上完成训练，涵盖分离双流联合注意力架构 Zero-WAM（10.0B）与共享权重统一 Transformer 架构 LingBot-VA。RoboTwin 基准在 43 项已见任务微调后评测 6 项未见双手任务（每任务 100 次×3 随机种子；作者在 Appendix E 核查出 Open Microwave 存在无阻尼门铰链仿真漏洞，机械臂轻触门轴即单步弹开 0°→50° 触发误判成功，遂主动剔除，将 Zero-WAM 未适配均值口径从 46.95% 修正为 44.95%）。真机在 7-DoF Franka Panda 桌面环境进行（4 项已见任务各 100 条示教、4 项物体—目标重组未见任务各 20 次物理 rollout；配第三人称 ZED 2i 与腕部 ZED Mini 相机，Zero-WAM 分辨率 192×352、13.5 Hz 控制、每块 16 动作 + 8 帧 = 1.2 s）：

| 评测环境与底座 | Unadapted | Full FT | LoRA（同预算） | HeadLight（1.1% 参数） | 核心增量与短板 |
| --- | --- | --- | --- | --- | --- |
| RoboTwin 6 未见 · Zero-WAM | 44.95% ± 0.79% | 57.89% ± 0.77% | 58.66% ± 1.87%（113.5M） | 62.28% ± 2.30%（113.3M） | Place object on scale 24.67% → 54.00%，Move stapler to pad 89.00%，Place empty cup 97.00%；Stack blocks three 仅 7.67% |
| RoboTwin 6 未见 · LingBot-VA | 15.47% ± 1.30% | 32.61% ± 3.04% | 34.11% ± 1.31% | 38.17% ± 1.11% | Place bread in basket 49.33%（Full FT 34.67%）；Stack blocks three 全法均 0.00% |
| Franka 真机已见 4 任务 · Zero-WAM / LingBot-VA | — | 80.00% / 73.75% | 77.50% / 71.25% | 87.50% / 83.75% | Red cube on plate 与 Strawberry plate 均达 20/20 |
| Franka 真机未见 4 重组 · Zero-WAM / LingBot-VA | — | 48.75% / 50.00% | 60.00% / 61.25% | 68.75% / 72.50% | 较 Full FT +20.00pp 至 +22.50pp，较 LoRA +8.75pp / +11.25pp |

在方法演进脉络中，前期工作如 DiTFlow 与 HALO 在视频扩散模型挖掘运动头，EWAM 揭示具身层级语义，Sparse Attention Vectors、SteerAct 与 Robotic Steering 逐任务挑选激活特征或微调头；HeadLight 一次发现跨任务通用的交互头与运动头并在多下游任务与异构 WAM 底座间固定复用。

## 交叉核查与口径边界

本工作台核查确认论文对 Open Microwave 漏洞剔除口径严谨，并如实披露使用 Claude Code、ChatGPT/Claude 与 GPT Image 2.6 辅助编码与作图；但初始发现阶段仍依赖带「下一交互目标」标注的数据集与参考光流对齐，且长程多步堆叠任务 Stack blocks three 在两底座仅录得 7.67% 与 0.00%。本工作台推断，该方法验证了单臂桌面场景的稀疏功能头解耦，但双臂强协调、移动底盘与触觉/力反馈条件下的头稳定性仍待真机实证。

---

## 原文摘录与一手信源存证

> Abstract:World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions.
> — 原文摘录，文字段落 1；证据 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42-excerpt-2@1`

一手材料：

- Targeted Adaptation of World-Action Models via Interaction and Motion Heads (arXiv PDF Full Text) · UC Berkeley BAIR · U of T · USC · MIT · [原站](https://arxiv.org/pdf/2611.33963v1) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：MIT CSAIL](../entities/labs/MIT%20CSAIL.md) / [主体档案：University of Southern California](../entities/labs/University%20of%20Southern%20California.md) · [本地原件](../../../raw/73c4efcc1b2fa25bb4bbe9363d4f0a6f4d5425bc16aa18d8e19400882171e208)
  材料版本 `digest-material-73c4efcc1b2fa25bb4bbe9363d4f0a6f4d5425bc16aa18d8e19400882171e208@1`；获取方式 `notebooklm_indexed_text`。
  > World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions. — 原文提取
  > Successful manipulation requires both identifying where to interact and modeling how the robot and objects move. — 原文提取

归属与范围：已抓全 arXiv:2611.33963v1 HTML 全文（83,207 字符），核对 Next-Interaction Heads（K\_N=24）与 Motion Heads（K\_M=48）因果发现协议、推理消融（57.89% 暴跌至 0.94%/40.61%）、Zero-WAM/LingBot-VA RoboTwin（Table 1/2）及 7-DoF Franka 真机（Table 7/8，ZED 2i+ZED Mini）全部数据，并补齐全部 7 位作者及机构实体背景。

来源缺口：

- `not_disclosed`：初始筛选 Next-Interaction Heads 需依赖标注了下一交互目标的数据集，而 Motion Heads 的光流相似度评分依赖当前帧指向前一帧的显式跨帧注意力矩阵，在无显式跨帧像素预测的新型 WAM 架构上的适用性尚未验证；此外真机测试仅限单臂 Franka 桌面短程重组，尚未覆盖移动操作与多手接触。 [线索](https://arxiv.org/pdf/2611.33963v1)
- `pending_verification`：实体关系入库跳过 (Ken Jiankun Zheng --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Jacky Li --affiliated\_with--\> University of Toronto)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Yusen Luo --affiliated\_with--\> University of Southern California)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Chancharik Mitra --affiliated\_with--\> MIT CSAIL)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-ff7d622f4791bab5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
