---
title: "Machenta 完成 4000 万美元种子轮融资，押注纯仿真训练与机器人即时学习"
type: blog_digest
sector: "具身智能"
source: "Creandum · Union Square Ventures (USV) · Machenta"
published_at: "2026-10-28"
raw_sha256: "cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40"
material_version: "digest-material-cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40@1"
origin_url: "https://creandum.com/stories/backing-machenta/"
trigger_source: "Robot Frontline"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
secondary_topics: ["仿真与评测基准"]
topic_confidence: 0.4925
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Machenta VDA 元学习管线", "entity": "Machenta", "mechanism": "在海量随机化仿真环境（同时随机化物体、相机视角、本体形态与示范轨迹）训练元学习策略，将真机遥操人力置换成GPU仿真算力", "metric_or_tradeoff": "获4000万美元种子轮扩展仿真算力，但纯视觉仿真难以无损覆盖接触摩擦、柔性形变与紧公差插拔", "source_url": "https://creandum.com/stories/backing-machenta/"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Machenta Physical Vibe Coding", "entity": "Machenta", "mechanism": "部署新任务不更新权重，依靠单次真实示范在推理上下文对齐物理环境并通过失败重做提示快速调试", "metric_or_tradeoff": "Creandum现场盲测帽子/纸卷/招财猫单次成功，但属小样本定性抽检且尚无付费客户或商业交付时间表", "source_url": "https://creandum.com/stories/backing-machenta/"}]
---

<a id="digest-cae76cc4a9e6c8ea"></a>
# Machenta 完成 4000 万美元种子轮融资，押注纯仿真训练与机器人即时学习

2026-10-28 · Creandum · Union Square Ventures (USV) · Machenta · 有来源缺口

[本地原件归档](../../../raw/cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40) · 固定材料版本 `digest-material-cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40@1` · [一手原站](https://creandum.com/stories/backing-machenta/)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Machenta（Instant Robot Learning / VDA）是什么（核心定义）==：一家衍生自帝国理工学院（Imperial College London）Robot Learning Lab 的具身智能初创公司，其构建的 Vision-Demo-Action（VDA）基础模型完全在仿真环境中进行元学习训练（零真实世界训练像素），使未见过目标物体的机械臂或灵巧手在人类提供单次现场示范后即可即时执行并适应空间变化，旨在消除传统视觉-语言-动作（Vision-Language-Action，VLA / VLAs）模型在每项新任务上耗时数天至数周的数据采集与后训练（post-training）瓶颈。
- 背景与归属：核心一手信源包含三份原始发布——联合领投方 [Creandum 合伙人 Kathi Wilhelm 投资笔记](https://creandum.com/stories/backing-machenta/)（2026-10-26）、联合领投方 [Union Square Ventures（USV）合伙人 Rebecca Kaden 投资笔记](https://www.usv.com/writing/physical-vibe-coding-our-investment-in-machenta)（2026-10-27）以及 [Machenta 官方发布博客《Introducing Instant Robot Learning》](https://machenta.com/blog/instant-robot-learning)（2026-10-27）。公司由联合创始人兼 CEO Edward Johns（帝国理工学院 Robot Learning Lab 创始人兼 Director，前 Dyson 机器人学习负责人 Head of Robot Learning）与联合创始人兼 CTO Vitalis Vosylius（Johns 最资深博士生 PhD，Instant Policy 一作，来自 Lithuania）在伦敦 King's Cross 创立，原实验室大部分成员整建制加入，已获 Creandum 与 USV 联合领投的 \$40M Seed 轮融资。
- 核心实证与边界：前期学术原型曾在 Science Robotics 封面论文实现不到 24 小时从单次示范学习 1,000 项日常任务（Learning a Thousand Tasks in a Day），并在 ICLR 2025 Robot Learning Workshop 获 Best Paper Award（Instant Policy）。在 Machenta 成立数月后的实机演示中，同一预训练 VDA 模型在无任务微调下覆盖 6 款不同机械臂与相机配置、4 种示教方式，并在 2 分钟内完成 3 台异构机器人的装配线协同；周末连续 1 小时自复位压力测试录得 74/74 次积木入碗、78/78 次螺丝刀往复交接、97/99 次竖立瓶子（2 次失败分别发生在视频 0:46 与 0:52，原因为潜在碰撞与运动学约束）。实证边界方面，Creandum 团队携带自有道具（Creandum 帽子、纸卷与 Chinese 招财猫）进行的现场盲测属于小样本定性尽调，公司尚无独立第三方定量基准评测结果；本轮 \$40M 种子轮投后估值未披露，公司处于早期研发阶段（至今仅投入有限规模算力与仿真数据），尚无公开的商业交付时间表，且当前长时压测任务仍属相对简单的基础操作。

> 口径与利益披露：本文全部事实与数据取自 Machenta 官方技术博客及联合领投机构 Creandum、Union Square Ventures（USV）的种子轮官宣文章（USV 页面视频署名为 Lukas Koelling）；三份材料均代表公司及投资方立场，用于阐述技术路线与融资叙事，缺乏外部独立审计与第三方标准化跑分。

### 一、核心机制与关键数据

#### 1. 从逐任务 VLA 后训练到 VDA 元学习架构

- 传统 VLA 模型的稀疏预训练瓶颈：Machenta 在[官方博客](https://machenta.com/blog/instant-robot-learning)指出，当前主流机器人基础模型大多是条件化于图像与语言指令的 Vision-Language-Action（VLA）模型。由于现实世界物体、任务、空间构型与环境的组合空间近乎无限，预训练数据只能稀疏覆盖该空间，导致模型在随机新任务上难以直接零样本（zero-shot）可用，部署时通常需要针对单一任务采集大量真实示范并训练数天甚至数周（post-training）。
- Vision-Demo-Action（VDA）机制与闭环控制：基于帝国理工学院 Robot Learning Lab 过去 6 年单样本学习研究——包括 CoRL 2023 的 [Implicit Graph Alignment](https://www.robot-learning.uk/implicit-graph-alignment) 与 ICLR 2025 的 [Instant Policy](https://www.robot-learning.uk/instant-policy)——Machenta 采用示范（demonstration）取代语言来描述任务，构建端到端 VDA 模型。部署新任务时，操作者向机器人示范 1 次，模型将这段示范与实时连续图像流一同输入网络，闭环直接预测动作序列，跳过传统重训阶段。
- 元学习目标函数与外部对照：普通 VLA 后训练把模型权重优化为「记住某一项具体任务」，而 Machenta 通过生成涵盖跨任务（inter-task）与任务内（intra-task）变化的仿真数据，对模型施加元学习目标，使权重优化为「学会如何从单次示范中即时习得任意新任务」。文中同时点出外部采用上下文学习（in-context learning）但依赖大规模真实世界数采的同赛道工作，包括 [Rhoda AI（Direct Video Action）](https://www.rhoda.ai/research/direct-video-action)、[Generalist（Gen-1.5）](https://generalistai.com/blog/gen-1.5) 与 [Skild AI（S1）](https://www.skild.ai/blogs/s1)。

#### 2. 纯仿真数据飞轮、Sim-to-Real 逻辑与语言定位

- 零真实像素的仿真空间随机化：VDA 基础模型在训练阶段不使用任何真实世界图像像素，完全依靠仿真合成数据驱动。其生成配方强调在物体、任务、构型、环境、示范形态与本体（embodiment）六个维度制造极高随机多样性，从而逼近稠密覆盖「示范—视觉」空间，而非针对测试集里的某几个具体真机任务做定向仿真复刻。
- Sim-to-Real 鸿沟的消解机理：传统仿真训练单一任务策略时，网络会过拟合模拟器内部隐参数（如相机内参或物体物理参数），进入真实物理世界后性能骤降。Machenta 的核心设计在于让模型在高度随机化的仿真环境群中学会「从当场示范推断关键物理与任务约束的函数」；推理阶段，示范与实时观测同时采自同一真实世界环境，真实物理条件在模型视角下等价于「又一个待实时适配的环境」。
- 语言指令的次级位置：Machenta 认为语言属于比动作示范稀疏得多的任务描述，适合传达「做什么（what）」，却难以精确传达「物理上如何执行（how）」。在语言推理能力已快速成熟后，物理行为执行才是核心难点。未来在 VDA 学会物理动作后，可通过两种已验证方式接入语言条件：用语言检索匹配的历史示范作为提示（如 [Learning a Thousand Tasks in a Day](https://www.robot-learning.uk/learning-1000-tasks)），或学习语言与示范之间的映射（如 Instant Policy）。

#### 3. 跨本体实证、Physical Vibe Coding 与压测指标

- 泛化性、跨本体与跨示教方式（Generalist, Task-Agnostic, Cross-Embodiment Model）：博客所有公开演示均为「单次示范—随机打乱物体位置—自主运行」的连续无剪辑单镜拍摄（single uncut take）。单个预训练模型在不微调条件下同时支持：
  - 即时空间泛化与实时扰动恢复（Instant Spatial Generalisation）：如示教与执行之间互换灰色容器与黑色扫描仪位置，以及在执行途中被人为干扰或撤销步骤时自动重做并恢复。
  - 多本体与多机协同：横跨 6 种不同机器人与不同相机机位（涵盖低成本爱好级机械臂与工业机械臂），覆盖 4 种示教模式（leader-follower 主从遥操、VR controller、kinaesthetic teaching 动觉拖动示教、以及直接用 Human Hands 徒手示教）。
  - 2 分钟一键建线（One-Person, One-Shot Factory）：3 台拥有不同夹爪类型、不同相机配置与不同示教方式的机器人运行同一个 VDA 模型，在 2 分钟内完成整条微型装配线串联。官网同时展示了 Paper roll replacement、Pen in holder、Screwdriver tidying、Toolbox tidying、Stacking cans in rack、Bag sealer machine tending、Workshop tidying、Centrifugal machine tending、Mannequin dressing、Kitchen utensil tidying、Cable sorting 等多场景单样本任务。
- 交互式物理提示工程（Physical Vibe Coding）：Machenta 与 USV 将这种以秒级反馈替代数周重训的交互方式称为 Physical Vibe Coding。具体衍生出五种用法：
  - Steerability：面对完全相同的桌面物体，仅凭更换示范即可引导出 3 种截然不同的交互行为，验证模型确实条件化于输入示范而非记忆预训练任务。
  - Clarifying through Prompt Engineering：当单次示范存在语义歧义时（如将物体放入「小黑盒」，不确定目标是「小」还是「黑」），通过追加示范实时消歧。
  - Object Generalisation：在示范「big white envelope」与「small brown envelope」后，模型可组合泛化抓取未示范过的「big brown envelope」与「medium blue」信封。
  - Demo Stitching：针对长程双阶段任务，分步给出子示范并逐段验证后再拼接执行。
  - Double Handover Case Study：平行夹爪将鞋子紧凑装盒时受限于自由度难以直接塞入，研发团队通过几次快速尝试不同示范提示，收敛出「双臂二次换手翻转鞋子」的提示方案，完整闭环耗时极短。
- 人手直教与人形灵巧手初步验证（Humans and Humanoids）：早期实验显示同一 VDA 模型支持无外设徒手示教（Learning from Human Hands），并可迁移至人形机器人灵巧手（Instant Humanoid Learning），根据示教时使用两指、三指或全手抓握而即时改变执行指法。
- 1 小时连续压测与 Bitter Lesson 算力路线：团队在周末对自复位任务进行每项 1 小时的连续可靠性压测，分别取得 74/74 次积木放入碗中、78/78 次螺丝刀往返递送、97/99 次将瓶子竖直扶正的成绩（2 次失败由碰撞风险与运动学限位导致）。团队提出「三倍加注 Bitter Lesson」作为下一步扩张路径：用算力从数据中学习智能（scales the model）、用算力学习如何学习（scales the learner）、用算力生成更高密度的仿真世界（scales the world it learns from）。

#### 4. 团队背景与投资方尽调

- 创始团队与学术传承：CEO Edward Johns 早期在伦敦有艺术家庭背景，博士毕业后曾做过一年伦敦唱作人并与当时尚未成名的 Ed Sheeran 同台演出，随后创立帝国理工学院 Robot Learning Lab 并担任 Dyson 机器人学习负责人；CTO Vitalis Vosylius 为其资深博士生与 Instant Policy 一作，团队创立时几乎整组实验室研究员随同加入。
- 投资方验证：Creandum 合伙人 Kathi Wilhelm（文章亦提及同行者 Jakob 与 Fred）在尽调时携 Creandum 帽子、纸卷与招财猫赴伦敦实验室进行现场单次示教测试，模型在移动物品位置后一次通过；USV 合伙人 Rebecca Kaden 则从「边缘数据（data at the edge）」与交互范式变革视角协同领投本轮 \$40M 种子轮。

### 横向对比

| 路线代表 | 训练数据来源 | 新任务适应机制 | 算力/人工瓶颈 | 一手材料反映的当前边界 |
| :--- | :--- | :--- | :--- | :--- |
| 传统 VLA 后训练（工作区锚点参考如 π0.5 + FAST） | 大规模真实遥操作与多模态预训练数据 | 针对目标任务采集稠密真实示范并微调权重 | 逐任务真机数采人力与数天至数周后训练周期 | 需反复经历「数采—重训」循环，部署边际时间与经济成本高 |
| 真机数据上下文学习（Machenta 原文引用 Rhoda AI Direct Video Action、Generalist Gen-1.5、Skild AI S1） | 大规模真实世界视频/动作数采扩展 | 上下文示范推理 | 真实世界数据收集规模与管线运维 | 同样追求上下文快速泛化，但依然绑定真机/真实视频采集成本 |
| 纯仿真元学习上下文（Machenta VDA / Instant Policy 延伸） | 100% 仿真合成六维随机化数据（零真机训练像素） | 运行时单次真机示范 + 闭环图像流即时推理，免重训 | 仿真环境生成与元学习训练算力（Compute-bound） | 目前公开验证为有限算力下的短程与自复位桌面/轻量任务，复杂长程与高节拍工业可靠性尚待规模化算力检验 |

### 核心观点

- ==观点==：本工作台推断，Machenta 提出了一条绕开「真机遥操作数据军备竞赛」的工程路径——将算力从「记忆千万个具体任务」转向「在纯仿真中训练单一任务学习函数（VDA）」，使测试期真机只承担 1 次示范提示词的角色；6 机种跨本体、2 分钟 3 机协同与 1 小时压测（74/74、78/78、97/99）验证了该范式在刚体抓取、简单交接与实时空间纠偏上的零微调可用性。但当前演示仍局限于短视距桌面与轻工业自复位任务，真正决定该路线能否替代真机数采范式的核心变量，在于继续放大仿真随机度与模型容量时，「纯仿真元学习」对高摩擦接触、形变物体操控与极端遮挡长程任务的泛化上限是否会出现边际收敛甚至瓶颈。

---

## 原文摘录与一手信源存证

> 当地时间 10 月 27 日，英国伦敦机器人初创公司 Machenta宣布完成 4000 万美元种子轮融资，由 Creandum 和 Union Square Ventures 共同领投。本轮融资将主要用于扩大研发团队、提升算力投入，并利用更多仿真数据训练机器人基础模型。公司尚未披露本轮融资估值。
> — 原文摘录，PDF p.1；证据 `digest-material-cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40-excerpt-1@1`

> Machenta 脱胎于伦敦帝国理工学院的机器人学习研究，由帝国理工学院机器人学习领域教授 Edward Johns 与其博士生 Vitalis Vosylius 等人共同创立。公司希望解决通用机器人发展中的一个关键问题：机器人能否像人类一样，通过一次示范就掌握新的物理任务，而不必针对每项任务重新收集大量数据、训练模型。
> — 原文摘录，PDF p.1；证据 `digest-material-cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40-excerpt-2@1`

> 当前，机器人学习普遍依赖真实世界数据、人工遥操作或重复任务示范。尽管相关技术持续进步，但数据采集成本、训练周期以及不同场景之间的泛化能力，仍然制约着机器人向更多任务拓展。
> — 原文摘录，PDF p.2；证据 `digest-material-cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40-excerpt-3@1`

一手材料：

- Backing Machenta: the era of Instant Robot Learning · Creandum · [原站](https://creandum.com/stories/backing-machenta/) · [主体档案：Creandum](../entities/funds/Creandum.md) / [主体档案：Kathi Wilhelm](../entities/people/Kathi%20Wilhelm.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/11yFF-t1QBeLzapsYKNE3SSzxIilxbvVB/view?usp=drivesdk)
  材料版本 `digest-material-4c0f11c1c2453ab272964732b066d516d7d2940c7974fee0461fb998e5ac226f@2`；获取方式 `notebooklm_indexed_text`。
  > We never expected Creandum caps to become a diligence tool. — 原文提取
  > When we visited Machenta's lab earlier this year, we got impressive demos. But the real test was bringing our own tasks to see how the robot would react to items it hadn't seen before. — 原文提取
- Physical Vibe Coding: Our Investment in Machenta · Union Square Ventures (USV) · [原站](https://www.usv.com/writing/physical-vibe-coding-our-investment-in-machenta) · [主体档案：Union Square Ventures (@usv)](../entities/funds/Union%20Square%20Ventures%20%28%40usv%29.md) / [主体档案：Union Square Ventures (USV)](../entities/funds/Union%20Square%20Ventures%20%28USV%29.md) · [本地原件](../../../raw/f704254f72029a2a25f9ef1e873d08eee0526ea7fec5f5a7222e420a55233848)
  材料版本 `digest-material-f704254f72029a2a25f9ef1e873d08eee0526ea7fec5f5a7222e420a55233848@1`；获取方式 `http_full_text`。
  > A humanoid robot holding a yellow ball above a pink cup beside a person at a workbench. — 原文提取
  > team, Ed said something that now sounds obvious but has shifted my thinking: intelligence isn't about existing scale of knowledge and capability. It's how quickly you can learn to do something new. — 原文提取
- Introducing Instant Robot Learning | Machenta · Machenta · [原站](https://machenta.com/blog/instant-robot-learning) · [主体档案：Machenta](../entities/companies/Machenta.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1b8Q5zc_YQQFAQDmF3FThj4mcv1ZOMWqZ/view?usp=drivesdk)
  材料版本 `digest-material-80508e12068285913bd81f99bd4cc99d50a141517eaf28cd88795c629747ea45@5`；获取方式 `notebooklm_indexed_text`。
  > without a single pixel of real-world training data. — 原文提取
  > Intelligence is not about what you can already do. It's about how quickly you can learn to do something new. — 原文提取

归属与范围：Robot Frontline（Chiris，2026-10-28）转述 Machenta 融资与技术路线；已穿透核验 Creandum（Kathi Wilhelm）、USV（Rebecca Kaden）及 Machenta 官博三份一手原文，补齐投资人现场盲测边界、纯仿真算力杠杆与商业化缺口。

来源缺口：

- `pending_verification`：公司未披露本轮 \$40M 种子轮投后估值，保持未公开；Creandum 自带道具（帽子、纸卷、招财猫）现场盲测属于小样本定性验证，不等同于第三方独立定量基准测评；公司仍处纯研发期，尚无商业交付时间表。

[返回赛道总览](../赛道总览.md#digest-cae76cc4a9e6c8ea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
