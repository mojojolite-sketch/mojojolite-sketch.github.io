---
title: "Weave: Learning Whole-Body Dexterous Loco-Manipulation from Human-Object Interactions (arXiv:2609.16683)"
type: blog_digest
sector: "具身智能"
source: "arXiv:2609.16683 · Weave"
published_at: "2026-09-21"
raw_sha256: "6d8e3213f0c29c3435aee94d028174b9f3f2919ea1c0d3fef9f93e514c23371c"
material_version: "digest-material-6d8e3213f0c29c3435aee94d028174b9f3f2919ea1c0d3fef9f93e514c23371c@1"
origin_url: "https://arxiv.org/abs/2609.16683"
trigger_source: "arXiv · Tsinghua / CUHK"
trigger_url: "https://arxiv.org/abs/2609.16683"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8825
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "Weave (Unitree G1 + Inspire 双手) 全身策略", "entity": "清华大学 IIIS / 香港中文大学 / CocoMatrix", "mechanism": "采用SimBaV2网络(2D权重用Muon优化器)以单一统一策略联合控制Unitree G1 29全身关节+双Inspire手12主动指关节，不硬解耦上下肢，实现50 Hz控制与200 Hz仿真", "metric_or_tradeoff": "9类物体已见序列成功率92.5%、未见65.0%；Inspire手仅近端主动驱动，复杂手内重抓复杂度受限", "source_url": "https://arxiv.org/abs/2609.16683"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Weave HOI 接触感知重定向与物理合成管线", "entity": "清华大学 IIIS / 香港中文大学 / CocoMatrix", "mechanism": "对人类-物体交互(HOI)动捕演示执行接触感知重定向与趋近动作补全，在物理仿真中运行RL生成附带逐帧接触标注的可执行轨迹集", "metric_or_tradeoff": "开源约9,000条(23小时)物理执行HOI接触轨迹，解决动捕直接重定向穿模与脚底打滑问题", "source_url": "https://arxiv.org/abs/2609.16683"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Weave 仿真全身跟踪与真值状态验证", "entity": "清华大学 IIIS / 香港中文大学 / CocoMatrix", "mechanism": "在互不重叠的D_train(7,869条)与D_test(1,605条)评估统一策略跨序列泛化，当前推理直接消费仿真真值里程计与物体6-DoF位姿", "metric_or_tradeoff": "未见序列进展率84.5%、成功率65.0%；尚未蒸馏至纯视觉学生模型并在实体Unitree G1测试sim2real鸿沟", "source_url": "https://arxiv.org/abs/2609.16683"}]
---

<a id="digest-6d8e3213f0c29c34"></a>
# Weave: Learning Whole-Body Dexterous Loco-Manipulation from Human-Object Interactions (arXiv:2609.16683)

2026-09-21 · arXiv:2609.16683 · Weave · 有来源缺口

[本地原件归档](../../../raw/6d8e3213f0c29c3435aee94d028174b9f3f2919ea1c0d3fef9f93e514c23371c) · 固定材料版本 `digest-material-6d8e3213f0c29c3435aee94d028174b9f3f2919ea1c0d3fef9f93e514c23371c@1` · [一手原站](https://arxiv.org/abs/2609.16683)

## 观点
- 观点：Weave 开源约 9,000 条（23 小时）带接触标签的物理执行轨迹，化解人类动捕直接按 Cartesian 关键点重定向带来的穿模、脚底打滑与失衡难题，填补纯运动学 HOI 视频与机器人动力学轨迹之间的断裂带；多物体统一策略汇总成功率 95.3% 反超单物体专家 91.5%，但推理依赖仿真真值位姿且未完成 Unitree G1 真机 Sim2Real 部署。
- 定义：面向人形全身灵巧移动操作（Loco-Manipulation）的统一强化学习跟踪策略框架，在 41 自由度（29 全身 + 12 灵巧手主动关节）联合控制行走与抓握。
- 背景与归属：清华 IIIS（Liu Cao1、Botian Xu4 等）、大连理工与香港中文大学（The Chinese University of Hong Kong，CUHK）联合预印本 `arXiv:2609.16683`，脚注注明部分工作完成于商业团队 CocoMatrix。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Policy rollout examples with WEAVE. We learn a unified policy for whole-bod…](assets/auto_pdf_6d8e3213_fig1.webp)
![原论文 p.3 · Figure 2. Overview of WEAVE. (a) Captured human–object interactions provide paired SM…](assets/auto_pdf_6d8e3213_fig2.webp)
![原论文 p.5 · Figure 3. Reference-motion dataset distribution. Per-object composition of the traini…](assets/auto_pdf_6d8e3213_fig3.webp)
![原论文 p.6 · Figure 4. Evaluation against training iterations. Success rate (top) and tracking err…](assets/auto_pdf_6d8e3213_fig4.webp)
![原论文 p.7 · Figure 6. Sample-efficiency ablation on the small-table task. We compare four combina…](assets/auto_pdf_6d8e3213_fig6.webp)
<!-- primary-visual-gallery:end -->

## 管线规格与实验指标全景

| 模块 / 维度 | Weave 工程规格 | 实测指标（9 种日常物体） | 分层架构定位 |
| --- | --- | --- | --- |
| 本体与驱动空间 | Unitree G1（29 全身驱动 DoF）+ 双 Inspire 五指灵巧手（12 主动手指 DoF） | 统一策略协同下肢平衡、负载补偿与双手多指抓握，未硬解耦 | 底层高频执行与接触追踪（200 Hz 物理仿真 / 50 Hz 策略控制） |
| 数据切分与参考补全 | 接触感知重定向（优于传统 Cartesian 关键点匹配）与 Kimodo 趋近动作补全（对比流式自回归扩散基线 ARDY）；D_train 7,869 条（19.56 h）、D_test 1,605 条（3.67 h） | 额外开源 ~9,000 条由人类交互（Captured HOI）转化的物理执行成功轨迹（约 23 h，带逐帧接触标注） | 向上游 VLA / WAM 提供自带动力学可行性的中继语料 |
| 观测、网络与优化器 | 观测含相对位姿、指尖到物体表面向量、二值接触标志与编码物体几何的 BPS-SDF 描述符 -> SimBaV2；2D 权重用 Muon，偏置用 AdamW | 10k 到 100k 迭代：D_train 成功率 78.0% 升至 92.5%，进度率 89.5% 升至 96.3%；未见 D_test 成功率 65.0%（进度率 84.5%） | 维持多物体统一策略下的连续全身 RL 收敛稳定性 |
| 多物体统一 vs 单物体专家 | 9 类日常物体（落地灯、大小桌、衣架、大小箱、白/木椅、三脚架）联合训练对比单物体专用策略 | Figure 5 汇总：多物体统一策略成功率 95.3%，高于单物体专家 91.5%（本工作台核查自论文第 7 页） | 验证共享表征在全身接触技能上的正迁移 |

## 既有分层脉络的增量及边界核查

- 分层增量：既有 VLA/WAM 偏重高层语义规划而缺全身动力学重心与指尖反作用力控制，传统 WBC 又忽略双五指多物体交互；Weave 借 Muon 正交化动量更新与 SimBaV2 超球归一化约束梯度分布与单步更新幅度，打通单策略跨物体 HOI 跟踪并输出 23 小时可执行接触轨迹。
- 无真机验证局限（本工作台核查）：论文限制段明言推理直接消费仿真器真值里程计与物体 6-DoF 位姿（ground-truth odometry & object pose），未蒸馏为纯机载视觉学生策略，亦未上实体 G1 验证碰撞摩擦、传动背隙与抗跌落鲁棒性。
- 自由度约束（本工作台推断）：Inspire 灵巧手每指仅近端主动驱动、远端联动，相较全驱动 22-DoF 手部在复杂手内重抓上的复杂度更低；但 D_train 与 D_test 严格无重合，仿真跟踪指标（10k 78.0% 到 100k 92.5%、汇总 95.3% 对比 91.5%）真实可信。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 arXiv:2609.16683（清华大学 / 大连理工 / CUHK，Liu Cao、Mengdi Xu、Ruoqu Chen 等）：提出统一全身灵巧移动操作框架 Weave，从人-物交互演示中端到端协同控制人形机器人 29 个全身关节与 12 个主动灵巧手手指关节，打通双足动态平衡与精细多指抓取。
> — 原文摘录，文字段落 1；证据 `digest-material-6d8e3213f0c29c3435aee94d028174b9f3f2919ea1c0d3fef9f93e514c23371c-excerpt-1@1`

一手材料：

- Weave: Learning Whole-Body Dexterous Loco-Manipulation from Human-Object Interactions (arXiv:2609.16683) · arXiv · Tsinghua / CUHK · [原站](https://arxiv.org/abs/2609.16683) · [主体档案：Liu Cao](../entities/people/Liu%20Cao.md) / [主体档案：Mengdi Xu](../entities/people/Mengdi%20Xu.md) / [主体档案：Ruoqu Chen](../entities/people/Ruoqu%20Chen.md) · [本地原件](../../../raw/593052d04a83591d6136563f86cfc50b1249e3dfc50f04de56b962655b4a5cc4)
  材料版本 `digest-material-593052d04a83591d6136563f86cfc50b1249e3dfc50f04de56b962655b4a5cc4@1`；获取方式 `arxiv_pdf`。
  > Abstract—Learning humanoid–object interaction requires co- ordinating whole-body balance, locomotion, and dexterous hand contact to control both robot and object motion. — PDF p.1
  > robot to manipulate objects—approaching, grasping, and trans- porting them while maintaining balance. Such contact-rich loco-manipulation is a core capability for general-purpose humanoids. — PDF p.1

归属与范围：已用 arXiv:2609.16683v1 完整 PDF 替换占位摘要：核实 Weave 在 Unitree G1 (29+12 DoF) 仿真环境中以 SimBaV2+Muon 取得 92.5%/65.0% 成功率及约 9,000 条开源接触轨迹，同时明确标注该版本尚未脱离真值位姿进入实体真机测试。

来源缺口：

- `pending_verification`：策略仅在物理仿真器中验证，且直接依赖真值里程计（ground-truth odometry）与真值物体位姿（object pose），尚未蒸馏为纯视觉感知学生策略在实体 Unitree G1 上开展 sim2real 真机评测 [线索](https://arxiv.org/abs/2609.16683)

[返回赛道总览](../赛道总览.md#digest-6d8e3213f0c29c34) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
