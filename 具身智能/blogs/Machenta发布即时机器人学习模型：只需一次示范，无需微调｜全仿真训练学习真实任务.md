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

- 观点：英国具身初创 Machenta 发布的 Vision-Demo-Action（VDA）模型将 Sim-to-Real 从传统策略迁移转为元学习任务推断的分布覆盖问题——全程仅用物理仿真（零真实像素）训练“如何从单次示范学习新任务”的函数，使竞争瓶颈从遥操作人力转向仿真随机度与算力密度，但在高公差力控装配与复杂形变物体上的能力边界仍待架构披露与第三方同台评测检验。
- 定义：VDA 是衍生自帝国理工学院 Robot Learning Lab 的即时机器人学习（Instant Robot Learning）基础模型，以单次现场动作示范替代稀疏自然语言指令，与实时图像流共同闭环预测动作，跳过传统 VLA 数天至数周的后训练。
- 背景与归属：综合 Machenta 官方技术博客（2026-10-27）与共同领投方 Creandum 合伙人 Kathi Wilhelm 投资手记（2026-10-26）；CEO Edward Johns（前 Dyson 机器人学习负责人）与 CTO Vitalis Vosylius（Instant Policy 一作）创立于伦敦 King's Cross，获 Creandum 与 USV 领投 \$40M 种子轮。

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

## 元学习范式切换与纯仿真数据飞轮

- 跳过逐任务后训练：主流 VLA 面对现实无限的物体与构型组合存在预训练稀疏问题，每次部署新任务仍须重采数据并微调数周。Machenta 延续 CoRL 2023（Implicit Graph Alignment）、ICLR 2025 最佳论文（Instant Policy）与 Science Robotics 封面论文（24 小时单次示范学 1,000 项任务）脉络，直接以单次示范作为任务条件。
- 消解 Sim-to-Real 过拟合：常规仿真单任务训练易记忆模拟器隐参数而迁移失败；VDA 在仿真中同时构造跨任务与任务内六维高随机化（物体、任务、构型、环境、示教方式、本体），迫使网络学会当场从示范推断物理关系。推理时示范与实时观测同源采自真实世界，现实对模型等价于又一个待即时适配的新域。
- 语言接口定位：团队认为语言仅适合描述“做什么（what）”而难以精确表达“怎么做（how）”，优先攻克物理动作学习后，再通过语言检索匹配示范或学习语言—示范映射接入上层指令。

## 跨本体实机验证、Physical Vibe Coding 与 1 小时压测

- 单权重跨 6 机与 2 分钟建线：全部视频均采用“单次示范—打乱布局—单镜未剪辑执行”流程，同一预训练权重覆盖 6 款机械臂及不同相机机位、4 种示教方式（主从遥操、VR 手柄、动觉拖动、纯人手 Human Hands）；在 One-Shot Factory 演示中，3 台异构机器人 2 分钟内完成装配线串联。
- 工业与日常覆盖：演示涵盖换纸卷、笔插笔筒、工具箱整理、罐头码垛、封袋机与离心机上下料、人台穿衣及线缆分拣，具备互换容器位置即时空间泛化与人为撤销步骤后自动重做的扰动恢复能力。
- Physical Vibe Coding 五大特性：支持同一桌面换示范切换 3 种行为（Steerability）、追加示范实时消歧、颜色与尺寸组合外推（大白/小棕信封泛化至大棕/中蓝信封）、多段示范拼接（Demo Stitching）以及通过即时试错收敛出平行夹爪双臂二次换手装鞋盒策略（Double Handover）；早期实验亦验证纯人手直教与人形灵巧手多指法复现。
- 连续压测与三重 Bitter Lesson：周末三项自复位 1 小时连续压测取得木块入碗 74/74、螺丝刀交接 78/78、立瓶子 97/99（2 次失败源于碰撞与运动学受限）。团队押注“三重 Bitter Lesson”——用算力学习智能、用算力学习如何学习、用算力生成仿真经验，与 Rhoda AI、Generalist（GEN-1.5）及 Skild AI（S1）等真实数据路线形成对照。

## 交叉核查与口径边界

- 架构黑箱与测试范围：本工作台核查确认，商业版 VDA 未公开网络主干、参数规模、控制频率（Hz）、动作空间及前作 Instant Policy（arXiv:2411.12633）曾暴露的高精度接触公差边界；1 小时压测属团队自测且官方坦承任务相对简单。
- 立场与基准缺口：信源均为官方发布与领投机构 Creandum（含自带帽子、纸卷、招财猫尽调盲测）单方叙述，缺乏第三方审计及与真机数据上下文路线的同台定量对照。
- 本工作台推断：纯仿真元学习显著降低了单任务部署边际人力，但其能否突破刚体桌面演示并攻克高摩擦力控装配，仍待架构透明化与重负载独立基准验证。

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
