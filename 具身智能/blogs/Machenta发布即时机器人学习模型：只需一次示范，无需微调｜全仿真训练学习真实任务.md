---
title: "Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学习真实任务"
type: blog_digest
sector: "具身智能"
source: "Machenta"
published_at: "2026-10-27"
raw_sha256: "92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5"
material_version: "digest-material-92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5@1"
origin_url: "https://machenta.com/blog/instant-robot-learning"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/CPkD7U0MBilKkL6lkKIWpg"
user_comments: "这篇mechenta的工程文不错哦"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.7955
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Machenta VDA", "entity": "Machenta", "mechanism": "在仿真中构建跨任务与任务内变化的训练分布，将权重优化目标转为元学习，仅在测试时输入单次真实示范，绕开逐任务真机遥操采集。", "metric_or_tradeoff": "宣称零真实像素训练数据，学术前作 700K 伪示范在 RLBench 24 任务平均成功率 71%", "source_url": "https://mp.weixin.qq.com/s/CPkD7U0MBilKkL6lkKIWpg"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Machenta VDA", "entity": "Machenta", "mechanism": "在随机化物体、构型、环境与本体仿真中训练元学习对齐函数，测试时使示范与实时观测同源处于同一物理环境，直接对齐相对变换跨越 Sim-to-Real Gap。", "metric_or_tradeoff": "1 小时自复位测试：积木入碗 74/74、双臂交接 78/78、瓶子直立 97/99；强接触精密插拔仍受限", "source_url": "https://mp.weixin.qq.com/s/CPkD7U0MBilKkL6lkKIWpg"}]
---

<a id="digest-92862c9a2f7a8067"></a>
# Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学习真实任务

2026-10-27 · Machenta · 有来源缺口

[本地原件归档](../../../raw/92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5) · 固定材料版本 `digest-material-92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5@1` · [一手原站](https://machenta.com/blog/instant-robot-learning) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/CPkD7U0MBilKkL6lkKIWpg)

> [!IMPORTANT]
> 用户关注点（TG）：这篇mechenta的工程文不错哦

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==Machenta VDA（Vision-Demo-Action）是什么（核心定义）==：英国具身智能初创公司 Machenta 发布的即时机器人学习（Instant Robot Learning）基础模型，完全在物理仿真中训练（零真实世界像素训练数据），将视觉图像流与单次任务示范（替代传统自然语言指令）共同作为条件输入，以元学习目标训练端到端闭环动作预测能力，使机器人在未见过的物体、构型与本体上仅凭一次示范即可零微调执行新任务。
- 背景与归属：核心一手来源为 [Introducing Instant Robot Learning](https://machenta.com/blog/instant-robot-learning)（Machenta 官方博客，2026年10月27日发布）与共同领投方 Creandum 合伙人 Kathi Wilhelm 撰写的 [Backing Machenta: the era of Instant Robot Learning](https://creandum.com/stories/backing-machenta/)（2026年10月26日发布）。Machenta 衍生自帝国理工学院（Imperial College London）Robot Learning Lab（6 年单次/上下文学习研究积淀），由该实验室创始人、前 Dyson 机器人学习负责人 Edward Johns 担任 Co-Founder & CEO（PhD 毕业后曾于伦敦担任词曲作者，后创立帝国理工实验室），其高年级 PhD 学生、Instant Policy 一作 Vitalis Vosylius 担任 Co-Founder & CTO，原实验室几乎全员加入；公司位于伦敦 King's Cross，完成由 Creandum 与 Union Square Ventures（USV）共同领投的 \$40M 种子轮（Seed）融资。
- 核心实证与边界：官方展示涵盖 6 种不同机器人、不同相机配置及 4 种示教模式（leader-follower 主从遥操作、VR 手柄、拖动示教 kinaesthetic teaching、纯人手 Human Hands）下的单镜未剪辑实机视频，并在 3 机协作装配场景（One-Shot Factory）中实现 2 分钟内完成自动化部署；1 小时连续自复位压力测试中，木块入碗完成 74/74，螺丝刀往返交接完成 78/78，立瓶子完成 97/99（2 次失败发生在 0:46 与 0:52，原因为潜在碰撞与运动学约束）。Creandum 尽调团队（Jakob、Kathi、Fred）自带 Creandum 帽子、纸卷与招财猫等未见物体进行单次示范现场测试亦通过。商业与披露边界方面：商业版 VDA 未公开网络主干架构、参数规模、控制频率（Hz）、动作空间定义，以及是否仍存在前作 Instant Policy（arXiv:2411.12633）中的接触动力学与高精度公差限制；全部演示与 1 小时压力测试均为团队自测（官方明确标注压力测试任务相对简单），尚缺乏与 Rhoda AI、Generalist（GEN-1.5）、Skild AI（S1）等路线的第三方独立同台基准评测。

> 口径与利益披露：本文事实与观点完全依据 Machenta 官方技术发布与领投机构 Creandum 的投资人手记；两者分别处于产品发布与融资官宣立场，实验视频与自复位成功率未经过外部独立审计。

### 一、核心机制与关键数据

#### 1. 范式切换：从 VLA 后训练转向元学习目标（VDA）与纯仿真数据飞轮

Machenta 指出，当前主流视觉-语言-动作（VLA）模型将图像与自然语言描述映射为动作，但由于现实世界的物体、任务、空间构型与环境组合近乎无穷，预训练数据分布高度稀疏，导致 VLA 在真实部署时仍需针对每个任务采集大量示范并执行数天至数周的后训练（Post-Training），在经济性与部署速度上难以大规模替代人工或传统编程。

为跳过逐任务后训练，Machenta 提出 Vision-Demo-Action（VDA）模型，将任务条件由语言替换为单次示范（与持续实时图像流共同输入模型，闭环端到端输出动作）。技术渊源上，VDA 延续团队在帝国理工学院 Robot Learning Lab 连续 6 年的工作，包括 [Implicit Graph Alignment](https://www.robot-learning.uk/implicit-graph-alignment)（CoRL 2023）、[Instant Policy](https://www.robot-learning.uk/instant-policy)（ICLR 2025 Robot Learning Workshop Best Paper Award）以及 [Learning a Thousand Tasks in a Day](https://www.robot-learning.uk/learning-1000-tasks)（Science Robotics 封面论文，单次示范在 24 小时内学习 1,000 项日常任务）。

在训练目标上，传统微调优化权重以记忆单一任务，Machenta 则在仿真中同时构造跨任务（inter-task）与任务内（intra-task）变化，诱导元学习（meta-learning）目标，使模型权重直接优化「如何从单次示范中学习新任务」的能力。针对外部关注的 Sim-to-Real 鸿沟，团队的解释是：常规仿真训练由于记忆了单一模拟器的相机参数与物体物理隐藏属性而在真实场景失效；VDA 在跨越海量随机化物体、任务、构型、环境、示范方式与本体的仿真空间中训练，模型必须学会从当前示范中实时推断关键物理关系，推理阶段由于示范与观测同源来自真实世界，现实对模型而言等价于又一个待适应的新环境。语言接口方面，团队认为自然语言仅能传达做什么（what）且过于稀疏，优先攻克物理动作学习后，仍可通过语言检索匹配示范（如 1,000 任务论文）或学习语言到示范的映射（如 Instant Policy）向语言条件策略扩展。

#### 2. 跨本体零微调泛化与 Physical Vibe Coding 交互机制

Machenta 强调其展示的「Instant Robot Learning」标准流程为：人员走近机器人，针对从未见过的新物体提供 1 次示范，随机打乱物体位置并退后，机器人立即自主完成任务（全程单镜未剪辑、示范后直接执行）。实证层面呈现以下工程特性：

- 即时空间泛化与扰动恢复（Instant Spatial Generalisation）：在示范中未展示扰动或失败恢复的前提下，模型可适应全新空间布局（如灰盒与黑扫描仪互换位置），并对环境变化实时重规划，甚至重做被人为撤销的任务阶段。
- 单模型跨任务、跨本体、跨示教模式（Task-Agnostic, Cross-Embodiment Model）：所有视频共享同一个预训练权重且不做任务微调；已在 6 款不同机器人（含不同相机配置）以及 4 种示教方式上验证。在「One-Shot Factory（一人一镜工厂）」演示中，3 台配备不同夹爪、不同相机与不同示教方式的机器人运行同一模型，在 2 分钟内完成整条装配线自动化（官方对比传统系统集成与手动编程需数周）。在 Real, Industrial Tasks 与日常操作演示中，已展示任务覆盖换纸卷（Paper roll replacement）、笔插笔筒（Pen in holder）、螺丝刀与工具箱整理（Screwdriver tidying / Toolbox tidying）、罐头码垛（Stacking cans in rack）、封袋机上下料（Bag sealer machine tending）、工坊整理（Workshop tidying）、离心机上下料（Centrifugal machine tending）、人台穿衣（Mannequin dressing）、厨具整理（Kitchen utensil tidying）与线缆分拣（Cable sorting）。
- 物理提示工程（Prompt Engineering）与 Physical Vibe Coding：
  1. 可控引导（Steerability）：同一组物体下，仅通过更换示范即可即时切换 3 种不同交互行为，验证模型真正基于示范条件推理，无过拟合预训练任务之嫌。
  2. 消歧补全：当单次示范存在语义歧义（如将物体放入小黑盒时，目标是「小」容器还是「黑」容器），操作者可在观察执行过程中追加澄清示范直接修正。
  3. 组合外推（Object Generalisation）：示范「大白信封」与「小棕信封」抓取后，模型直接泛化至「大棕信封」与「中蓝信封」，实现形状与颜色的组合外推。
  4. 示范拼接（Demo Stitching）：长程任务可拆分为多段子示范依次验证后再拼接执行（如 2 阶段任务拆成 2 次独立示范）。
  5. Double Handover 案例（Physical Vibe Coding）：用平行夹爪将鞋子紧密装盒涉及复杂翻面重定位，操作者通过「示范-观察-修改」即时反馈循环快速试错，最终收敛出双臂二次交接（double handover）翻转鞋体的可行策略。
- 人手直教（Human Hands）与人形灵巧手（Humanoid Learning）早期探索：虽然属于非主攻方向，早期实验已验证 VDA 可直接从无设备的纯人手动作中学习，并可在人形机器人灵巧手上运行（按 2 指、3 指或全手示范复现对应抓握方式）。

#### 3. 连续压力测试与三重 Bitter Lesson 算力缩放

为检验可靠性，团队在周末设计了 3 项自复位任务各连续运行 1 小时：木块放入碗中实现 74/74（100%）；螺丝刀往返交接实现 78/78（100%）；将瓶子立直实现 97/99（失败发生于视频 0:46 与 0:52，归因于潜在碰撞与运动学受限）。

基于初期数月的原型验证，Machenta 提出「三倍押注 [Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html)（Tripling Down on the Bitter Lesson）」的扩展假设，认为正如 LLMs 在交互便捷后释放想象力，具身智能在同行受限于真实世界数据采集规模时，自身路径的瓶颈纯属算力：第一，用算力从数据中学习智能（替代手工编程）；第二，用算力学习「如何学习新任务」（替代单任务训练管线工程）；第三，用算力在仿真中生成海量经验数据（替代真实世界大规模遥操作与家庭拍摄）。团队预测，随着仿真经验密度/多样性、模型容量与训练算力的同步扩展，更复杂任务的即时学习能力将随之涌现。

### 横向对比

![机制横向对比：Machenta VDA vs 传统 VLA vs 真实数据路线上下文学习同行](assets/auto_92862c9a_matrix.svg)

| 维度 | Machenta VDA | 传统 VLA（后训练范式） | 真实数据路线上下文学习同行（Rhoda AI / Generalist GEN-1.5 / Skild AI S1） |
| --- | --- | --- | --- |
| 训练数据来源 | 100% 物理仿真（零真实像素预训练） | 大规模真实遥操作与多模态预训练数据 | 大规模真实世界数据采集（见 Machenta 博客及工作区 GEN-0/Modal 数据管线锚点） |
| 新任务部署方式 | 单次示范即时学习（零微调） | 采集大量单任务示范 + 数天至数周微调 | 上下文学习（in-context learning），同样追求快速适应新任务 |
| 核心扩展瓶颈 | 仿真与模型训练算力（Compute-bound） | 真实遥操作与标注人力规模、单任务集成周期 | 真实世界数据采集与存储管线规模（Data-bound） |
| 已披露边界与验证缺口 | 未披露架构/参数/控制频率/公差能力；缺第三方对比基准 | 跨未知物体与构型零样本泛化弱，高度依赖任务内稠密数据 | 尚无与 VDA 在相同真实任务集上的第三方独立对比实验 |

### 核心观点

- ==观点==：本工作台推断，Machenta 的核心变量在于将「Sim-to-Real」从策略执行的迁移难题转化为元学习任务推断的分布覆盖问题——一旦任务学习函数本身可在纯仿真中学会，具身基座的竞争瓶颈就从真实遥操作人力转向仿真器多样性与算力密度；不过，现阶段 1 小时压力测试仍局限于刚体与低接触复杂度操作，商业版 VDA 能否在力控装配、高公差插入及长程可变形物体任务上维持单次示范可靠性，尚待架构细节披露与跨厂商独立基准测试验证。

---

## 原文摘录与一手信源存证

> 刚刚，美国机器人公司 Machenta 结束隐身研发，公布全新的完全用仿真数据训练的基础模型。团队称，机器人只需接收一次任务示范，就能立即执行新任务，无需进一步微调模型。
> — 原文摘录，PDF p.1；证据 `digest-material-92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5-excerpt-1@1`

> 为什么重要： Machenta 同时宣布完成 4000 万美元种子轮融资，由 Creandum 与 USV联合领投。这家公司瞄准的是机器人部署中反复采集数据、训练模型的时间与成本：如果换任务只需重新示范，频繁调整作业流程的自动化就有望更划算。
> — 原文摘录，PDF p.1；证据 `digest-material-92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5-excerpt-2@1`

一手材料：

- Introducing Instant Robot Learning | Machenta · Machenta · [原站](https://machenta.com/blog/instant-robot-learning) · [主体档案：Machenta](../entities/companies/Machenta.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1b8Q5zc_YQQFAQDmF3FThj4mcv1ZOMWqZ/view?usp=drivesdk)
  材料版本 `digest-material-80508e12068285913bd81f99bd4cc99d50a141517eaf28cd88795c629747ea45@5`；获取方式 `notebooklm_indexed_text`。
  > without a single pixel of real-world training data. — 原文提取
  > Intelligence is not about what you can already do. It's about how quickly you can learn to do something new. — 原文提取
- Backing Machenta: the era of Instant Robot Learning · Creandum · [原站](https://creandum.com/stories/backing-machenta/) · [主体档案：Creandum](../entities/funds/Creandum.md) / [主体档案：Kathi Wilhelm](../entities/people/Kathi%20Wilhelm.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/11yFF-t1QBeLzapsYKNE3SSzxIilxbvVB/view?usp=drivesdk)
  材料版本 `digest-material-4c0f11c1c2453ab272964732b066d516d7d2940c7974fee0461fb998e5ac226f@2`；获取方式 `notebooklm_indexed_text`。
  > We never expected Creandum caps to become a diligence tool. — 原文提取
  > When we visited Machenta's lab earlier this year, we got impressive demos. But the real test was bringing our own tasks to see how the robot would react to items it hadn't seen before. — 原文提取

归属与范围：SourceMind（https://mp.weixin.qq.com/s/CPkD7U0MBilKkL6lkKIWpg）完整编译自 Machenta 首发博客 Introducing Instant Robot Learning（Machenta Blog）。已穿透核验 Machenta 团队页（machenta.com/team）、USV 投资备忘录、Creandum 投资笔记（creandum.com/stories/backing-machenta/），以及直系学术前作 Instant Policy（arXiv:2411.12633v2, ICLR 2025 Oral）与 Learning a Thousand Tasks in a Day（MT3, Science Robotics）原文，纠正转述稿中的地理错误并补全底层技术机制与工程边界核查。

来源缺口：

- `not_disclosed`：商业版 VDA 未公开网络主干架构、参数规模、控制频率（Hz）、动作空间定义，以及是否仍像前作 Instant Policy（arXiv:2411.12633）一样存在接触动力学与高精度公差限制。 [线索](https://machenta.com/blog/instant-robot-learning)
- `pending_verification`：28 段未剪辑演示及 1 小时自复位压力测试均由团队自测发布，尚无第三方独立基准对比（与 Rhoda AI、Generalist GEN-1.5、Skild AI S1 同台评测数据缺失）。 [线索](https://machenta.com/blog/instant-robot-learning)

[返回赛道总览](../赛道总览.md#digest-92862c9a2f7a8067) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
