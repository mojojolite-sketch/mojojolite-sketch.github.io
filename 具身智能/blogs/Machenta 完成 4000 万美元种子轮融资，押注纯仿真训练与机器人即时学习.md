---
title: "Machenta 4,000 万美元种子轮：纯仿真元学习 VDA 与单次示范即时机器人学习实测"
type: blog_digest
sector: "具身智能"
source: "Creandum · Union Square Ventures (USV) · Machenta"
published_at: "2026-10-28"
raw_sha256: "cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40"
material_version: "digest-material-cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40@1"
origin_url: "https://creandum.com/stories/backing-machenta/"
trigger_source: "Robot Frontline"
trigger_url: ""
trigger_title: "Machenta 完成 4000 万美元种子轮融资，押注纯仿真训练与机器人即时学习"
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
# Machenta 4,000 万美元种子轮：纯仿真元学习 VDA 与单次示范即时机器人学习实测

2026-10-28 · Creandum · Union Square Ventures (USV) · Machenta · 有来源缺口

[本地原件归档](../../../raw/cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40) · 固定材料版本 `digest-material-cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40@1` · [一手原站](https://creandum.com/stories/backing-machenta/)

## 观点

- 观点：帝国理工 Robot Learning Lab 衍生的 Machenta 获 Creandum 与 USV 领投 \$40M 种子轮，其 VDA 模型绕开真机遥操作军备竞赛，靠六维随机化仿真训练“单次示范即时学习”元学习函数，在刚体抓取与轻工业复位跑通零微调跨本体执行，但高摩擦接触、形变与长程遮挡泛化仍待验证。
- 定义：Vision-Demo-Action（VDA）是 Machenta 提出的端到端即时机器人学习模型，以人类单次真机示范替代语言提示并结合连续图像流闭环控臂，跳过传统 VLA 数天至数周后训练。
- 背景与归属：综合 Creandum、USV 投资笔记与 Machenta 官网（2026-10-27）；CEO Edward Johns 与 CTO Vitalis Vosylius 创立于伦敦 King's Cross。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Machenta 完成 4000 万美元种子轮融资，押注纯仿真训练与机器](assets/auto_pdf_cae76cc4_p1.webp)
![原论文 p.3 · 本轮融资将为 Machenta 提供进一步推进模型研发的资金支持，包括扩充团队、增加算力和扩大仿真训练](assets/auto_pdf_cae76cc4_p3.webp)
<!-- primary-visual-gallery:end -->

## VDA 元学习机制与零真实像素仿真飞轮

- 破解 VLA 稀疏预训练与重训瓶颈：传统 VLA 依赖图像与语言指令，由于现实物体与环境组合近乎无限，新任务落地通常需要大量真机采集与数周后训练。
- 补充细项：Machenta 沿袭实验室 CoRL 2023（Implicit Graph Alignment）与 ICLR 2025 最佳论文（Instant Policy）脉络，用单次动作示范取代稀疏语言描述任务“如何执行”，将权重优化目标从“记住具体任务”转为“学会从单次示范实时推断约束的元学习函数”。
- 纯仿真六维随机化消解 Sim-to-Real：训练全程不使用任何真实世界图像像素，完全依靠仿真引擎在物体、任务、构型、环境、示范形态与本体六大维度制造高密度随机化。推理时示范与观测均采自同一真实物理场景，真实环境在模型视角下等价于又一个待即时适配的随机域，从而绕过传统单任务仿真对隐参数过拟合的死穴。
- 语言指令的次级协同：团队认为语言适合表达“做什么（what）”，物理执行依赖示范表达“怎么做（how）”；未来可借语言检索历史示范（如其 Science Robotics 封面论文 24 小时学 1,000 项任务）或学习语言—示范映射进行衔接。

## 跨本体演示、Physical Vibe Coding 与连续压测表现

- 跨本体与 2 分钟建线：同一预训练 VDA 模型在无微调、单镜无剪辑演示下横跨 6 款机械臂与相机配置，兼容主从遥操、VR 手柄、动觉拖动与徒手示教（Human Hands）4 种模式，并在 2 分钟内串联 3 台异构机器人建成微型装配线（One-Person, One-Shot Factory）；亦初步验证迁移至人形灵巧手并按两指/三指/全手示范即时切换指法。
- 交互式物理提示工程（Physical Vibe Coding）：以秒级重示范替代数周重训，展示五类衍生能力——Steerability（同桌面物体换示范即切换 3 种行为）、追加示范消歧、属性组合泛化（由大白/小棕信封泛化至大棕/中蓝信封）、分步示范拼接（Demo Stitching）及双臂二次换手装鞋盒闭环。
- 1 小时自复位压测与算力路线：周末连续 1 小时压测录得 74/74 次积木入碗、78/78 次螺丝刀往返交接与 97/99 次竖立瓶子（2 次失败源于碰撞与运动学限位）。团队提出“三倍加注 Bitter Lesson”扩张路径，用算力同步放大模型容量、元学习器与仿真世界密度，与 Rhoda AI、Generalist（Gen-1.5）及 Skild AI（S1）等依赖真机上下文数据的路线形成鲜明分叉。

- 投资方尽调与算力投入视角：领投方 Creandum 与 Union Square Ventures 均将 Machenta 视为用纯仿真元学习替代重人力真机遥操的范式押注，认为当任务示范在推理侧变成轻量化提示输入后，边际部署周期可从数周微调压低至分钟级现场示教，但仍高度依赖后续算力投入拉高复杂接触、强遮挡长程工序与柔性形变物体的泛化上限，并补齐工业级标准化定量基准验证。

- 团队渊源与技术定位补充：Machenta 由帝国理工学院 Robot Learning Lab 核心成员 Edward Johns 与 Vitalis Vosylius 在伦敦 King's Cross 创立，获得 Creandum 与 Union Square Ventures 联合领投，试图以纯仿真元学习重塑传统 VLA 耗时数周的后训练（post-training）交付周期。

## 交叉核查与口径边界

- 信源立场与尽调样本：本工作台核查确认，全部资料出自公司博客及两位联合领投方官宣，Creandum 团队携帽子、纸卷与招财猫赴伦敦的现场盲测属小样本定性尽调，缺乏独立第三方标准化定量基准。
- 商业与技术边界：本轮 \$40M 种子轮投后估值与商业交付时间表均未公开；目前 1 小时压测仅覆盖相对简单的刚体自复位基础操作，投入算力规模尚有限。
- 本工作台推断：纯仿真元学习为具身智能提供了高算力杠杆的轻资产破局思路，但能否真正替代大规模真机数采，关键取决于算力放大后对柔性形变、复杂接触摩擦及强遮挡长程任务的真实上限。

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
