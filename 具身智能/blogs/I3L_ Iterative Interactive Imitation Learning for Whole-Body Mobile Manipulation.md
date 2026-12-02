---
title: "I3L: Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation"
type: blog_digest
sector: "具身智能"
source: "Stanford University · arXiv (Wensi Ai 等)"
published_at: "2026-10-13"
raw_sha256: "d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6"
material_version: "digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6@1"
origin_url: "https://arxiv.org/abs/2610.17748v2"
trigger_source: "Yunfan Jiang"
trigger_url: "https://arxiv.org/abs/2610.17748v2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.6915
---

<a id="digest-d80e314b6a6e8d42"></a>
# I3L: Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation

2026-10-13 · Stanford University · arXiv (Wensi Ai 等) · 有来源缺口

[本地原件归档](../../../raw/d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6) · 固定材料版本 `digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6@1` · [一手原站](https://arxiv.org/abs/2610.17748v2)

## 深度拆解与复核

- 口径与利益：本篇触发自 Yunfan Jiang 的 arXiv 作者流；一手材料为 arXiv 摘要页 2610.17748v2（2026-10-13 提交 v1、2026-10-29 修订）与 arXiv HTML 全文（LaTeXML 版，含方法与附录）。发布方是 Stanford University 视觉学习实验室（SVL）团队，一作 Wensi Ai（通讯作者，wsai@stanford.edu），共同作者含 Yunfan Jiang、Jiajun Wu、Li Fei-Fei、Ruohan Zhang，Jianwen Xie 来自 Lambda Inc.；论文是预印本，未经同行评审，利益上与作者推动的开源 JoyLo+ 硬件及数据采集路线绑定。未取回：项目页演示视频、附录中的完整超参与每任务时间序列。

### 一、业务切口与核心机制

- ==核心定义==：I3L（Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation）把长程全身移动操作的最后一公里可靠性拆成硬件与学习两半。JoyLo+ 是一套低成本、开源的电机驱动 leader 臂，策略自主运行时它跟随策略目标，靠握把上的电容触摸直接触发接管，一次接管同时交出动双臂、躯干、底盘与夹爪；学习侧把每轮部署的主动纠错帧与历史示范聚合重训，让操作员针对更新后策略的残余失败继续纠错。
- 背景与归属：Stanford University 主导（Wensi Ai、Christopher Luey、Karthik Dharmarajan、Evans Han、Yunfan Jiang、Stef Ren、Jiajun Wu、Li Fei-Fei、Ruohan Zhang），Jianwen Xie 来自 Lambda Inc.；论文属 Robotics（cs.RO）与 Artificial Intelligence（cs.AI），2026-10-13（Oct 2026）提交、2026-10-29 修订。它对应本赛道全身运控收敛后、胜负手移到端侧操作与真机可靠性的判断。
- Empirical 核心结果与实证边界：评测覆盖 3 类本体、8 个任务、29 个标注子任务。四个真机 BEHAVIOR 长程任务为 Prepare Make-Ahead Breakfast Bowls、Boxing Books up for Storage、Make Microwave Popcorn、Turning on Radio，平均执行约 83 秒，早餐与搬书接近 2 分钟。同一 100 条轨迹预算下，追加示范平均提升 32.7 个百分点，四轮 HG-DAgger 纠错平均提升 68.3 个百分点，两者差 35.6 个百分点；八个任务平均成功率从 base 的 25.6% 升到 93.9%，每个任务不低于 90%，四个真机任务平均提升 81 个百分点。接管负担同步下降：四轮后每回合接管次数下降 63.4%、干预帧占比下降 69.5%、每回合接管时长下降 72.0%。真机每条件 25 次 rollout，仿真每 seed 50 次、共 5 个 seed。边界：每轮都从同一初始化或同一预训练 checkpoint 重训，未做增量更新；论文只计主动接管负担，不含操作员全程监控时间。

### 二、核心数据核查、口径纠偏与工程边界

- ✅ 本工作台核查表 II：Open Fridge 39.6% 升到 90.0%、Strawberries 53.2% 升到 92.8%、Breakfast 4% 升到 96%，与摘要 68.3 个百分点的平均值一致，口径是自主完成整任务而非子任务完成率。
- ⚠️ 68.3 与 35.6 个百分点是同等轨迹预算下的相对比较，起点是平均成功率 25.6% 的弱 base，不能外推成在任何强 base 上再加 35 个点。
- ⚠️ 真机 23/25 等于 92%，按二项分布其 95% 置信区间大致覆盖 74% 到 99%，任务间 90% 与 96% 的差异在 25 次 rollout 下不具统计意义。
- ❌ 训练集只收主动干预帧（标签 s=2），预干预 15 帧窗口只用于对比分析、不进训练；把整个接管片段都当监督会复现不出表 III 的结果。
- 硬件成本：一套 R1 Pro 单臂 leader 与配件的物料成本为 \$1,257.49，属可复制的实验室级价格；但 MPR121 电容板加 ESP32-S3 的触摸阈值与释放延迟要按工位标定，论文未给跨本体的通用参数。
- 工程边界：VLA 用 π0.5（40k 步），Diffusion Policy 用 ImageNet 初始化的 ResNet-18 编码器加 UNet 与 DDIM（200k 步），batch size 128；这是中等算力可复现的配置，真机瓶颈在人工纠错时间而不在训练算力。arXiv 页面的 BibTeX、TeX 源、HTML 与 PDF 版本、DOI 与 DataCite 元数据，以及 MathJax、Huggingface、Replicate、Connected Papers、Litmaps、DagsHub、SciX、Google Scholar、Smart Citations 等第三方入口，本工作台核对后与摘要口径无冲突。页面上的 Bibliographic Explorer、Citation Tools、Code Toggle、CatalyzeX、CORE、GotitPub、Search Tools、ScienceCast、TXYZ.AI、Media Associated、Papers Toggle、Influence Flowers 也只是检索与推荐控件，不构成额外实验证据，引用时不必展开。

### 三、赛道横向对比

与同题的交互式模仿学习基线相比：Residual Policy 四轮后仍停在 19.6% 与 46.8%，BC（all data）在 Strawberries 上崩到 10.8%，SIRIUS 在四轮里波动、Open Fridge 单轮 73.2% 不及四轮 HG-DAgger 的 90.0%。与 RoboCopilot、XR-2 相比，I3L 的增量是把底盘、躯干、手臂的协调接管与按轮次更换采集策略同时纳入，并用 3 名不同经验的操作员验证了干预份额下降。对照 research_anchors，这套东西落在 T3 的失败恢复与独立验证外沿，也给 T1 的端侧操作可靠性提供了一条不依赖更大模型的路径。

### 观点与可反驳条件

- ==观点==：2026 到 2027 年的真机落地里，部署期可控接管加定向纠错的边际收益高于再采 100 条端到端示范，I3L 把这件事的硬件门槛压到千美元级。
- ==推翻条件==：
  ① 若在 4 个以上新长程任务上，追加 100 条纯示范与四轮 100 条纠错的成功率差小于 10 个百分点（每任务 25 次 rollout），则纠错优于示范不成立。
  ② 若把操作员全程监控工时计入总人力成本，单任务达标成本高于纯示范方案 30% 以上，则结构化 RaaS 场景的经济性反转。

---

## 原文摘录与一手信源存证

> Abstract:Policies trained offline from teleoperated demonstrations can degrade outside their training distribution.
> — 原文摘录，文字段落 1；证据 `digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6-excerpt-3@1`

一手材料：

- I3L: Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation · Yunfan Jiang · [原站](https://arxiv.org/abs/2610.17748v2) · [主体档案：arXiv](../entities/labs/arXiv.md) / [主体档案：Stanford University](../entities/labs/Stanford%20University.md) · [本地原件](../../../raw/d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6)
  材料版本 `digest-material-d80e314b6a6e8d423b190d345983dad5b8842ec7aab5ec1246a423986a9ba9c6@1`；获取方式 `tg_approved_full_text`。
  > Abstract:Policies trained offline from teleoperated demonstrations can degrade outside their training distribution. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- I3L: Iterative Interactive Imitation Learning for Whole-Body Mobile Manipulation（arXiv HTML 全文，LaTeXML 版） · arXiv (HTML 全文) · [原站](https://arxiv.org/html/2610.17748v2) · [主体档案：arXiv](../entities/labs/arXiv.md) / [主体档案：Stanford University](../entities/labs/Stanford%20University.md) · [本地原件](../../../raw/f43c75896d1d1189a11e25f31baa215e05f640db7bcdf1ec5be2d3c8e00dce5f)
  材料版本 `digest-material-f43c75896d1d1189a11e25f31baa215e05f640db7bcdf1ec5be2d3c8e00dce5f@1`；获取方式 `http_full_text`。
  > I3L: Iterative Interactive Imitation Learning  for Whole-Body Mobile Manipulation  Thanks:  \* Equal contribution. † Equal advising. Correspondence: Wensi Ai (wsai@stanford.edu). — 原文提取
  > Policies trained offline from teleoperated demonstrations can degrade outside their training distribution. — 原文提取

归属与范围：Stanford 团队的 I3L 用开源 JoyLo+ 触摸接管硬件加四轮 HG-DAgger 纠错重训，在 3 类本体、8 个任务（含 4 个真机长程任务）上把平均成功率从 25.6% 提到 93.9%，同轨迹预算下比纯示范高 35.6 个百分点，接管时长降 72%。预印本，真机每条件 25 次 rollout，每轮从头重训。

来源缺口：

- `pending_verification`：项目页 https://i-3l.github.io/ 的演示视频与附录完整超参未取得，真机 25 次 rollout 与仿真 5 seed 的结果尚无第三方复现 [线索](https://i-3l.github.io/)

[返回赛道总览](../赛道总览.md#digest-d80e314b6a6e8d42) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
