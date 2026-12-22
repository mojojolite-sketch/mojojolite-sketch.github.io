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
- 观点：==Weave 以统一 41 自由度强化学习产出约 9,000 条（23 小时）物理轨迹，在 9 类物体上达 92.5% 已见与 65.0% 未见成功率==。
- 定义：人形全身灵巧移动操作跟踪框架，填补动捕与高层 VLA 间动力学断层，尚无真机部署实测。
- 背景与归属：清华 IIIS、大连理工与港中文（部分完成于 CocoMatrix）2026-09 发布的 arXiv 论文，开源轨迹语料。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Policy rollout examples with WEAVE. We learn a unified policy for whole-bod…](assets/auto_pdf_6d8e3213_fig1.webp)
![原论文 p.3 · Figure 2. Overview of WEAVE. (a) Captured human–object interactions provide paired SM…](assets/auto_pdf_6d8e3213_fig2.webp)
![原论文 p.5 · Figure 3. Reference-motion dataset distribution. Per-object composition of the traini…](assets/auto_pdf_6d8e3213_fig3.webp)
![原论文 p.6 · Figure 4. Evaluation against training iterations. Success rate (top) and tracking err…](assets/auto_pdf_6d8e3213_fig4.webp)
![原论文 p.7 · Figure 6. Sample-efficiency ablation on the small-table task. We compare four combina…](assets/auto_pdf_6d8e3213_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
要让人形机器人实现 Whole-Body Dexterous（全身灵巧协同，下肢动态平衡与双五指毫米级接触同步求解）与 Dexterous Loco-Manipulation（灵巧移动操作，兼顾行走趋近、双臂承重与多指搬运），既有路线存在三类短板：
- 身体级运动跟踪基线（如 OmniRetarget、HDMI、ResMimic）：仅在躯干与手臂层对齐参考位姿，未建模手指级接触反作用力，重定向后极易出现穿模、脚底打滑或物体脱手。
- 固定底座或单物体专精基线（如 InterMimic 按单物体/单片段训练）：剥离双足平衡且泛化成本线性膨胀；视频生成路线（如 GRAIL 合成 4D 交互）仍缺真实动力学接触闭环。
- 跨形态与尺度异构：全身关节按步态节奏控平衡，手指关节却需毫米级接触精度；仅靠位姿模仿无法保证机器人施力足以托举重物。

## 参考轨迹构建、统一策略与优化机制
WEAVE 将采集自人类—物体交互（HOI）的 SMPL-X（参数化三维人体与手部网格模型，统一表达全身姿态与手指弯曲）序列分两阶段转化为动力学可执行策略：

### 接触保留重定向与趋近补全
- 全身逆运动学加力闭合精修：先对 Unitree G1（29 全身自由度）与两只 Inspire（因时欠驱动五指灵巧手，每指近端主动驱动、远端联动，共 12 主动手指自由度）做 Whole-body IK，再固定下肢，以接触吸引、防穿透惩罚与可微 QFC（力闭合抓握质量指标，度量抓握能抵抗的最弱外力扰动，大于 0 为力闭合稳态）精修双臂与手指。
- 趋近前缀生成：原始动捕片段始于物体近旁，论文用 Kimodo（可控人体与人形动作生成模型）做 Motion Generation（运动生成，按路径与末端约束自动合成行走趋近前缀），按方位角对训练集采 K=3、测试集采 K=5 条前缀。
- 接触标注与数据切分：表格中以 DENOTE 标示带帽参考量与三态接触符号约定，划出互不重叠的 Dtrain（训练集，7,869 条轨迹 / 19.56 小时）与 Dtest（测试集，1,605 条轨迹 / 3.67 小时）。

### 统一接触几何感知策略与 Muon 优化
- 物理与观测设置：在 200 Hz 物理仿真与 50 Hz 控制频率下，以 PPO 非对称 Actor-Critic 联合控制 41 自由度；Actor 接收本体感知、相对物体位姿、指尖表面向量、接触标志、BPS-SDF 几何编码与短视界参考指令，奖励融合跟踪、拇指对握、接触力匹配与防脚滑惩罚。
- 躯干跟踪与手指接触梯度悬殊易陷“摆姿不合指”局部最优 → 用 SimBaV2（引入超球面归一化的强化学习骨干网，约束单步特征偏移）并将二维权重交由 Muon 正交化动量优化（偏置用 AdamW） → ==3,000 步消融显著提早收敛，10 万步吸收 7,869 条轨迹达 92.5%==（失效边界：欠驱动 Inspire 手仅控近端关节，手内重抓受限）。

## 实测表现与多物体联合训练证据
| 评测维度 | Weave 统一策略实测 | 对照基线 / 切分细节 | 关键发现 |
| --- | --- | --- | --- |
| 9 类物体跨序列泛化 | Dtrain 成功率 92.5%（PR 96.3%）；Dtest 零样本 65.0%（PR 84.5%） | 10k 至 100k 步物体旋转误差 11.17° 降至 7.18°，位置 5.17 cm 降至 4.27 cm | Dtest 采 K=5 方位角分布更宽，造成 27.5 个百分点泛化落差 |
| 联合训练 vs 单物体专精（等总步数 27k） | 统一策略加权成功率 95.3% | 9 个单物体专精（各 3k 步）均值 91.5% | 3 类持平、6 类反超、无回退；纯跟踪误差低不等同交互完成率高 |
| 开源中继语料 | 释放约 9,000 条物理执行 Rollout（约 23 小时，逐帧接触标签） | 覆盖椅子、桌、箱、衣架、落地灯、三脚架等 9 类日常物体 | 可直接充当高层 VLA 与世界动作模型（WAM）的动力学中继语料 |

- 单物体专精仅死记单一几何且缺乏恢复裕度 → 多物体联合训练共享趋近、托举与相似几何抓握模式 → ==同等 27k 总步数下以 95.3% 反超单物体专精 91.5%==（失效边界：高重负载与强铰接物体超出当前域随机化范围）。

## 交叉核查与口径边界
| 核查项 | 原文口径 | 本工作台核查与边界 |
| --- | --- | --- |
| Sim2Real 与感知假设 | 强调物理可执行与 92.5%/65.0% 成功率 | 本工作台核查：仅在仿真器评测，推理直接消费真值里程计与物体 6-DoF 位姿，未蒸馏纯视觉模型，也未上实体 G1 测碰撞与背隙。 |
| 灵巧手物理上限 | 41 自由度含 12 主动手指自由度 | 本工作台推断：Inspire 为欠驱动连杆手，较 22 主动自由度灵巧手在复杂手内重定位上的控制难度明显更低。 |
| 高层自主规划缺失 | 定位为 VLA/WAM 底层技能桥梁 | 本工作台核查：策略属参考轨迹条件执行，须上游规划器供给参考序列，暂不具备自然语言自主交互能力。 |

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
