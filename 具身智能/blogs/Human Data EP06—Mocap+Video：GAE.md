---
title: "Human Data EP06—Mocap+Video：GAE"
type: blog_digest
sector: "具身智能"
source: "西湖大学 MiLAB & 西湖机器人 · GAE (arXiv:2609.34233)"
published_at: "2025-11-07"
raw_sha256: "dbf0c7438df818560638b6daabc82ecce09d4f5ad21649f8f28a70df74da92b6"
material_version: "digest-material-dbf0c7438df818560638b6daabc82ecce09d4f5ad21649f8f28a70df74da92b6@1"
origin_url: "https://arxiv.org/abs/2609.34233"
trigger_source: "石麻笔记"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.5157
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "GAE", "entity": "西湖大学 MiLAB", "mechanism": "构建超10000小时MoCap与视频混合库，定制目标连杆比例SMPL代理模型并施以镜像、时序拼接及上下半身重组增强", "metric_or_tradeoff": "Hard集成功率由50%数据无增强的85.3%升至93.9%，但重型动态仍依赖诺亦腾动捕衣且未拆解模态占比", "source_url": "https://arxiv.org/abs/2609.34233"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "GAE", "entity": "西湖大学 MiLAB", "mechanism": "两阶段Generator-Executor解耦：特权Generator产出物理可行轨迹，852M MoE Executor在域随机化下直连延迟原始信号", "metric_or_tradeoff": "两阶段对比端到端93.9% vs 90.6%，但852M参数为SONIC(42M)的20.3倍且未披露机载Jetson推理耗时", "source_url": "https://arxiv.org/abs/2609.34233"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "GAE", "entity": "西湖大学 MiLAB", "mechanism": "在RoPE位置编码注入tau=0-5随机时延偏置（50Hz下覆盖最高100ms前瞻），跨本体适配G1/Westlake O1/PM01并协同灵巧手", "metric_or_tradeoff": "tau=5时Hard集保持92.1%并支持1300km跨城遥操与5kg抗摔，但无外置视觉/LiDAR无法爬楼避障", "source_url": "https://arxiv.org/abs/2609.34233"}]
---

<a id="digest-dbf0c7438df81856"></a>
# Human Data EP06—Mocap+Video：GAE

2025-11-07 · 西湖大学 MiLAB & 西湖机器人 · GAE (arXiv:2609.34233) · 有来源缺口

[本地原件归档](../../../raw/dbf0c7438df818560638b6daabc82ecce09d4f5ad21649f8f28a70df74da92b6) · 固定材料版本 `digest-material-dbf0c7438df818560638b6daabc82ecce09d4f5ad21649f8f28a70df74da92b6@1` · [一手原站](https://arxiv.org/abs/2609.34233)

## 观点
- 观点：西湖大学 MiLAB 与西湖机器人推出 8.52 亿参数 MoE 通用动作专家模型 GAE，依托超 1 万小时人机混合动作语料、两阶段生成器—执行器管线及延迟条件预判机制，将高难动作仿真成功率推至 93.9% 并实现 1,300 公里跨城遥操，但 20.3 倍参数开销、无视觉感知及评测口径宽松构成落地约束。
- 定义：GAE（General Action Expert，arXiv:2609.34233，2026-09-28）是面向多本体人形机器人的全身体感动作追踪与遥操作基础策略模型，可直接消费存在传输延迟的原始人体动捕流。
- 背景与归属：团队为西湖大学机器智能实验室（MiLAB，王东林教授课题组）与王跃帆及西湖机器人团队，整合 arXiv 论文（https://arxiv.org/abs/2609.34233）与 2025-11-07 发布的 Human Data 第 06 期播客访谈。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Real-time whole-body humanoid teleoperation with GAE. GAE enables humanoid ro…](assets/auto_pdf_dbf0c743_fig1.webp)
![原论文 p.3 · Fig. 2: Overview of GAE framework. GAE consists of three stages: 1) curating a large…](assets/auto_pdf_dbf0c743_fig2.webp)
![原论文 p.5 · Fig. 3: Ablation studies on data composition and training strategy. (a) Effect of dat…](assets/auto_pdf_dbf0c743_fig3.webp)
![原论文 p.6 · Fig. 4: Synchronization evaluation in real world.](assets/auto_pdf_dbf0c743_fig4.webp)
![原论文 p.7 · Fig. 5: ”free-style” produced by self-referential control. (a) Cradling sway; (b) Wid…](assets/auto_pdf_dbf0c743_fig5.webp)
<!-- primary-visual-gallery:end -->

## 万人级动作语料、两阶段架构与延迟预判机制
- 训练语料汇总超 10,000 小时混合动捕、视频与动画数据（号称百万级轨迹），借助人形比例 SMPL 几何代理统一跨体型骨架，并叠加左右镜像、时间拼接与上下肢重组三种数据增强。
- 系统采用两阶段生成器—执行器架构：特权生成器先在仿真中产出物理可行的参考轨迹，再由可部署的 8.52 亿参数 MoE Transformer 执行器学习，后者引入 100 帧历史窗口、5 头多评论家（Multi-Critic）与域随机化，部署时跳过高延迟在线逆运动学（IK）求解直接吃入原始人体运动流。
- 为对冲远程遥操网络抖动，执行器在旋转位置编码（RoPE）中注入随机时间偏置 tau（取值 0 至 5，50 Hz 控制频率下每帧 20 毫秒，最高支持 100 毫秒前瞻预判），真实格斗演示中实测启用 tau=4（即 80 毫秒超前预测）。
- 硬件泛化覆盖宇树 G1、西湖 O1 与众擎 ENGINEAI PM01 三款人形本体，兼容强脑 Revo2 与宇树 Dex3 灵巧手，实机验证了 5 千克外力抗扰恢复以及北京至杭州 1,300 公里跨城实时遥操。

## 消融拆解、SONIC 对标与算力边界
- 论文图 3 高难动作集消融量化了各模块贡献：完整数据叠加增强成功率达 93.9%，去除数据增强降至 91.6%，仅用一半数据且无增强跌至 85.3%（相差 8.6 个百分点）；两阶段管线（93.9%）较端到端单阶段训练（90.6%）高出 3.3 个百分点。
- 访谈中团队估算 MoE 架构本身仅贡献 1% 至 2% 增益，而数据清洗、重定向与延迟预判合计贡献 10% 至 20%，但论文正文并未提供关闭 MoE 的独立消融表予以印证。
- 表 I 仿真对标（每难度各 50 条轨迹）显示，GAE 在简单、中等、困难三档成功率分别为 97.3%、96.9% 与 93.9%（100 毫秒延迟下仍维持 92.1%），高于 SONIC 开源权重的 95.4%、85.2% 与 77.7%；不过该对比采用较宽松的 50 厘米关键点阈值（SONIC 原口径为 0.25 米高度阈值），且双方训练数据量级并不对等。
- 本工作台推断，GAE 验证了大规模动作数据与延迟建模对全身控制的高上限，但 8.52 亿参数体量（为 SONIC 4,200 万参数的 20.3 倍）在无视觉感知前提下的边缘端性价比，仍需真实机载部署数据验证。
- 语料管线与几何代理架构（Architecture & Aug）：GAE（General Action Expert）在超 10,000 小时混合 MoCap、视频与动画语料上构建 Humanoid-Proportioned SMPL 代理骨架，通过左右镜像、时间拼接与上下肢重组等 Aug 策略补齐长尾动作。
- 模型采用 852M 参数 MoE Transformer 配合 100 帧历史、5 头 Multi-Critic 与 Domain Randomization，形成 Generator 到 Executor 的两阶段训练流。
- 延迟条件控制与多本体实机验证：为抑制跨城遥操抖动，策略在 RoPE 位置编码中注入 0 至 5 帧随机时间偏置（50 Hz 下单帧 20 ms，最高 100 ms 前瞻），省去高耗时在线 IK 求解。
- 实机部署横跨 Unitree G1、Westlake O1 与 ENGINEAI PM01 本体，并适配 BrainCo Revo2 与 Unitree Dex3 灵巧手，配合 Noitom 动捕服完成格斗、5 kg 抗扰与北京至杭州 1,300 km 遥操。
- 边缘算力与感知短板对照：尽管在仿真 Easy/Medium/Hard 三档上高于 SONIC（42M 参数），GAE 852M 参数体量已达前者 20.3 倍，论文未给出 Jetson 机载推理耗时与显存数据；同时系统缺少视觉与 LiDAR 外部感知，面对台阶、障碍物及复杂地形时仍依赖人类操作员视觉兜底，距离完全自主移动操作尚有距离。
- 跨平台自由度与横评说明：GAE 通过统一全身 DOF 映射实现 Cross-platform 控制，但在与 SONIC 的横向 Comparison 中，双方评测阈值与训练语料规模仍存在明显口径差异。

## 交叉核查与口径边界
- 本工作台核查确认，论文未披露 8.52 亿参数模型在 Jetson 等机载计算平台上的实测推理延迟、显存占用及总训练 GPU 卡时，且未公开 10,000 小时混合语料的模态占比与版权授权明细。
- 当前策略完全不接入视觉或激光雷达，无法自主上下楼梯或避障，高动态演示亦强依赖诺亦腾（Noitom）惯性动捕服输入。

---

## 原文摘录与一手信源存证

> 国庆前，具身社区都被一段真人穿戴诺亦腾惯性动捕设备来遥操人形机器人的视频惊艳到，遥操延迟很低，动作多样性丰富，完成度很高。
> — 原文摘录，PDF p.1；证据 `digest-material-dbf0c7438df818560638b6daabc82ecce09d4f5ad21649f8f28a70df74da92b6-excerpt-1@1`

> GAE这篇工作的主要参与者是西湖大学博士生王悦凡博士，他目前在西湖大学王东林老师组里读博，本科毕业于哈工大。一起来来了解下他在做GAE这个工作过程中的一些心得。
> — 原文摘录，PDF p.1；证据 `digest-material-dbf0c7438df818560638b6daabc82ecce09d4f5ad21649f8f28a70df74da92b6-excerpt-2@1`

> 我们一开始的目标，就是希望在人形机器人的运动控制上实现通用化。这个项目从去年启动时，就希望构建一个类似于“机器人的小脑”的系统——用单一模型去控制机器人，实现对多样化运动的统一学习与生成。
> — 原文摘录，PDF p.2；证据 `digest-material-dbf0c7438df818560638b6daabc82ecce09d4f5ad21649f8f28a70df74da92b6-excerpt-3@1`

一手材料：

- GAE: General Action Expert for Real-Time Humanoid Teleoperation · Yuefan Wang et al. / arXiv · [原站](https://arxiv.org/abs/2609.34233) · [主体档案：Yuefan Wang](../entities/people/Yuefan%20Wang.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1QExSXvrnpQ0BcXJO5FSGMXHGM4Hpzcyb/view?usp=drivesdk)
  材料版本 `digest-material-d6a0b0605bb196aab7ec539afa9f83e1d49f5494027903fd0c96df1079431064@1`；获取方式 `http_pdf`。
  > Fig. 1: Real-time whole-body humanoid teleoperation with GAE. GAE enables humanoid robots to act as responsive physical avatars of human users across diverse motions, tasks, and hardware. — PDF p.1
  > Abstract— Humanoid avatars extend human physical pres- ence beyond the body, enabling people to participate in so- cial, service, and labor activities through remotely operated robots. — PDF p.1

归属与范围：完成EP06访谈（2025-11-07）与后续正式技术论文（arXiv:2609.34233v1，2026-09-28公开，项目页确认时间跨度）的跨期对齐核对：确认GAE在超万小时异构重配（Humanoid-Proportioned SMPL）与RoPE 0–100 ms延迟预测上具备工程新意，Fig 3数据扩增与G-E两阶段消融扎实（93.9% vs 85.3%）；但同时核出852M参数比SONIC大20倍却隐去机载推理耗时、测试成功率采用50 cm较宽判据以及完全缺失外置地形视觉（Sec V.A）等关键约束；口述不摔口径按受控演示边界处理。

来源缺口：

- `not_disclosed`：GAE虽在论文公开852M MoE参数体量与100帧历史窗，但全文未披露机载Jetson端到端推理延迟（ms）、总GPU训练消耗及10,000+小时混合库中商业动捕与视频估算的具体比例拆账。
- `pending_verification`：访谈中“上机调试从头到尾没摔过”“百万级轨迹绝对规模”及MoE对比稠密模型仅差1%–2%的说法属于团队工程口述，论文未附无MoE对照组表格及独立外部百次故障统计。
- `pending_verification`：GAE在Hard集（93.9% vs SONIC 77.7%）对比采用了50 cm宽松关键点判据且未在对齐数据下重训基线，在真机无外置视觉（Sec V.A）下的开放环境长期抗摔率待第三方实测。

[返回赛道总览](../赛道总览.md#digest-dbf0c7438df81856) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
