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
- 观点：==GAE以8.52亿MoE结合万小时动作语料与RoPE延迟预判，高难成功率93.9%并跑通1,300公里遥操==；无视觉感知待补。
- 定义：GAE（General Action Expert）是面向多本体人形机器人的全身体感追踪与遥操策略。
- 背景与归属：西湖大学MiLAB与西湖机器人发布arXiv:2609.34233（2026-09-28）及播客访谈。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Real-time whole-body humanoid teleoperation with GAE. GAE enables humanoid ro…](assets/auto_pdf_dbf0c743_fig1.webp)
![原论文 p.3 · Fig. 2: Overview of GAE framework. GAE consists of three stages: 1) curating a large…](assets/auto_pdf_dbf0c743_fig2.webp)
![原论文 p.5 · Fig. 3: Ablation studies on data composition and training strategy. (a) Effect of dat…](assets/auto_pdf_dbf0c743_fig3.webp)
![原论文 p.6 · Fig. 4: Synchronization evaluation in real world.](assets/auto_pdf_dbf0c743_fig4.webp)
![原论文 p.7 · Fig. 5: ”free-style” produced by self-referential control. (a) Cradling sway; (b) Wid…](assets/auto_pdf_dbf0c743_fig5.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架
Human Data EP06访谈与论文直指人形机器人Teleoperation（全身遥操作）的两大工程卡点：传统管线强依赖高延迟在线逆运动学（IK）求解，面对跨城网络抖动极易失稳；且不同体型与自由度（DOF）本体难以共享同一控制策略。团队在Problem Formulation（问题形式化定义，即将全身遥操建模为目标条件强化学习控制问题）中，取消在线IK环节，让策略直接消费存在传输延迟的原始人体动捕流。

- 万小时级Motion Dataset（混合动作数据集，指汇集超10,000小时动捕、互联网视频与动画的百万级轨迹语料）：团队用人形比例SMPL几何代理统一跨体型骨架，并叠加左右镜像、时间拼接与上下肢重组三种增强，补齐格斗与极端姿态等长尾动作。
- 两阶段生成器—执行器Design（系统设计）：特权生成器先在仿真中用PPO（近端策略优化）产出物理可行参考轨迹，再蒸馏至8.52亿参数MoE Transformer执行器（含MLP多层感知机投影与专家路由、100帧历史窗口、5头多评论家Multi-Critic与Domain Randomization域随机化）。
- 跨本体实机验证：策略一次覆盖Unitree G1、Westlake O1（西湖机器人自研人形本体）与众擎ENGINEAI PM01三款机型，兼容强脑Revo2与宇树Dex3灵巧手以支持Manipulation（操作扩展），在Noitom惯性动捕服驱动下完成格斗、5千克外力抗扰及北京至杭州1,300公里跨城实时遥操。

## 延迟预判机制、消融拆解与 SONIC 对标
为对冲远程链路丢包与抖动，GAE在旋转位置编码（RoPE）中注入0至5帧随机时间偏置tau（50 Hz下每帧20毫秒，最高提供100毫秒超前预判），真实格斗演示实测启用tau=4（80毫秒前瞻）。论文以四项根相对Mean Keypoint（平均关键点）误差评估追踪精度：MKPE（平均关键点位置误差）、MKRE（平均关键点旋转误差）、MKLVE（平均关键点线速度误差）与MKAVE（平均关键点角速度误差）。

- 远程遥操链路抖动与在线IK高延迟 → 在RoPE中注入最高100毫秒随机时间偏置并直吃原始动捕流 → ==Hard Set（高难测试集）成功率达93.9%，100毫秒延迟下仍稳守92.1%==（失效边界：高动态演示仍强依赖Noitom动捕服输入）。
- 规模与管线消融Effect（模块贡献效应）：在Hard Set上，全量数据加增强Success（成功率）达93.9%，去掉增强降至91.6%，减半数据且去增强跌至85.3%（落差8.6个百分点）；两阶段管线（93.9%）较端到端单阶段训练（90.6%）高出3.3个百分点。访谈估算MoE本身贡献约1%–2%，而数据清洗、重定向与延迟预判合计贡献10%–20%。
- SONIC仿真对标Details（表I每档50条轨迹）：GAE在Easy Set（简单集）、Medium（中等集）与Hard Set成功率达97.3%、96.9%与93.9%（Easy Set下MKPE 0.033、MKLVE 0.244），高于4,200万参数SONIC的95.4%、85.2%与77.7%（MKPE 0.036、MKLVE 0.271、MKAVE 0.923、MKRE 0.224）。

## 交叉核查与口径边界
- 本工作台核查确认，GAE与SONIC对比采用较宽松的50厘米关键点阈值（SONIC原论文口径为0.25米高度阈值），且双方训练语料规模并不对等；论文正文亦未给出关闭MoE的独立消融表以佐证访谈中1%–2%的估算。
- 论文未披露8.52亿参数Expert（动作专家，体量为SONIC 4,200万参数的20.3倍）在Jetson机载平台上的实测推理延迟、显存占用、总训练卡时，以及10,000小时语料的模态占比与版权明细；本工作台推断，系统完全缺失视觉与激光雷达感知，遇台阶与障碍物仍需人类操作员视觉兜底，边缘性价比待真机机载数据验证。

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
