---
title: "Machenta 即时机器人学习 VDA 技术拆解：纯仿真元学习与 1 小时连续压测实证"
type: blog_digest
sector: "具身智能"
source: "Machenta"
published_at: "2026-10-27"
raw_sha256: "92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5"
material_version: "digest-material-92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5@1"
origin_url: "https://machenta.com/blog/instant-robot-learning"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/CPkD7U0MBilKkL6lkKIWpg"
trigger_title: "Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学习真实任务"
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
# Machenta 即时机器人学习 VDA 技术拆解：纯仿真元学习与 1 小时连续压测实证

2026-10-27 · Machenta · 有来源缺口

[本地原件归档](../../../raw/92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5) · 固定材料版本 `digest-material-92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5@1` · [一手原站](https://machenta.com/blog/instant-robot-learning) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/CPkD7U0MBilKkL6lkKIWpg)

> [!IMPORTANT]
> 用户关注点（TG）：这篇mechenta的工程文不错哦

## 观点

- 观点：英国初创 Machenta 发布 Vision-Demo-Action（VDA），纯物理仿真训练「单次示范学新任务」元学习函数，==把瓶颈从遥操人力转向仿真随机度与算力密度，但商业版主干架构、控制频率与高公差力控装配边界未公开，1 小时压测亦属偏易自测==。
- 定义：衍生自帝国理工 Robot Learning Lab，以单次现场示范替代语言指令并闭环输出动作，跳过 VLA 后训练。
- 背景与归属：核自 Machenta 博客（2026-10-27）与 Creandum 笔记；CEO Edward Johns、CTO Vitalis Vosylius 获 Creandum 与 USV 领投 \$40M 种子轮。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · 欢迎来到即时机器人学习时代](assets/auto_pdf_92862c9a_p2.webp)
![原论文 p.9 · 视频 3 | 交换灰色容器与黑色扫描器的位置后，机器人继续执行任务](assets/auto_pdf_92862c9a_p9.webp)
![原论文 p.10 · 视频 4 | 一个人示教三台不同配置的机器人，组成协作装配线](assets/auto_pdf_92862c9a_p10.webp)
![原论文 p.11 · 视频 6 | 机器人学习将笔放入笔架](assets/auto_pdf_92862c9a_p11.webp)
![原论文 p.12 · 视频 9 | 机器人学习将罐子堆放到架子上](assets/auto_pdf_92862c9a_p12.webp)
![原论文 p.13 · 视频 11 | 机器人学习整理工作间](assets/auto_pdf_92862c9a_p13.webp)
![原论文 p.14 · 视频 14 | 机器人学习收纳厨房用具](assets/auto_pdf_92862c9a_p14.webp)
![原论文 p.15 · 可引导性。 面对完全相同的一组物体，你只需向机器人示范，就能引导它的行为。这里展](assets/auto_pdf_92862c9a_p15.webp)
![原论文 p.20 · 视频 25 | 仿人手跟随不同手指示范完成操作，第三组实验](assets/auto_pdf_92862c9a_p20.webp)
![原论文 p.21 · 视频 27 | 螺丝刀来回交接的持续运行测试](assets/auto_pdf_92862c9a_p21.webp)
<!-- primary-visual-gallery:end -->

## 旧范式瓶颈与纯仿真六维元学习机制

主流 VLA 面对现实长尾物体与构型组合受困于预训练稀疏，每次部署新任务仍须重采遥操数据并微调数周；常规单任务仿真训练则容易记忆模拟器隐参数而在真机失效。Machenta 延续 CoRL 2023（Implicit Graph Alignment）、ICLR 2025 最佳论文（Best Paper Award，Instant Policy，arXiv:2411.12633v2）与 Science Robotics 封面论文（MT3，24 小时单次示范学 1,000 项任务）的技术脉络，提出「三重 Bitter Lesson（Triple BitterLesson）」——用算力学习智能、学习如何学习、生成仿真经验——形成与 Rhoda AI、Generalist（GEN-1.5）及 Skild AI（S1）真实数据路线的正面分野：

1. 六维高随机化防过拟合：在物理仿真中同时构造跨任务与任务内六维随机化（物体、任务、构型、环境、示教方式、本体），迫使网络抛弃对特定环境参数的记忆，学会当场从输入示范推断物理操作关系。
2. 同源域即时适配：真机推理时，单次现场示范与实时相机观测均采自同一真实物理环境，现实世界对元学习网络等价于又一个待即时适配的新域，从而绕开传统 Sim-to-Real 视觉与动力学域鸿沟。
3. 语言退居上层检索：团队判断语言仅适合表达「做什么（what）」、难以精确刻画「怎么做（how）」，因此优先攻克视觉-示范到动作的底层闭环，后续再以语言检索示范或语言-示范映射接入高层指令。

## 跨本体实机表现与 Physical Vibe Coding 矩阵

官方全部演示遵循「单次示范—打乱布局—单镜未剪辑执行」口径，同一预训练权重覆盖 6 款机械臂、不同相机机位及 4 种示教方式（主从遥操、VR 手柄、动觉拖动、纯人手 Human Hands）：

| 验证维度 | 实测配置与覆盖任务 | 关键定量或行为结果 |
| --- | --- | --- |
| 快速建线与工业日常 | One-Shot Factory 3 台异构臂串联；换纸卷、插笔、工具箱整理、罐头码垛、封袋机（Bag Sealing）/离心机上下料、人台穿衣、线缆分拣 | 3 台异构机器人 2 分钟完成产线串联；互换容器可即时空间泛化，人为撤销步骤后自动重做 |
| Physical Vibe Coding 五特性 | Steerability、追加示范消歧、属性组合外推、Demo Stitching 与即时试错 | 同桌面换示范切 3 种行为；大白/小棕信封外推至大棕/中蓝信封；平行夹爪双臂收敛出二次换手装鞋盒（Double Handover）；早期实验覆盖人手直教与灵巧手 |
| 周末 1 小时自复位压测 | 木块入碗、螺丝刀交接、立瓶子三项连续运行 | 木块入碗 74/74、螺丝刀交接 78/78、立瓶子 97/99（2 次失败源于碰撞与运动学受限） |

## 工程黑箱与第三方验证边界

- 关键参数与接触公差未披露：商业版 VDA 未公开网络主干、参数量、控制频率（Hz）与动作空间，亦未回应前作 Instant Policy（arXiv:2411.12633）曾暴露的高精度接触公差局限。
- 自测立场与基准缺口：现有实证均来自官方博客及领投方 Creandum（含自带帽子、纸卷、招财猫盲测）单方叙述，1 小时压测官方亦坦承任务偏易，尚缺与真机数据上下文路线的第三方同台基准。
- 商业化试金石：纯仿真元学习大幅压低了单任务部署边际人力，但其能否走出刚体桌面场景并攻克高摩擦力控精密装配，仍待重负载独立评测检验。
- 真实数据路线的竞合关系：相比依赖海量真机遥操堆叠场景覆盖率的团队，Machenta 押注仿真物理随机化与算力扩展，但两者的决胜点同样落在高摩擦力控与柔性物体操纵的真机连续良率。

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
