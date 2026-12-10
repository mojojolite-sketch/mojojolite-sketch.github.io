---
title: "专访Danfei Xu：人类数据是伪装成另一种形式的机器人数据"
type: blog_digest
sector: "具身智能"
source: "NVIDIA & Georgia Tech · EgoScale (arXiv:2602.16710)"
published_at: "2026-03-23"
raw_sha256: "6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937"
material_version: "digest-material-6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937@1"
origin_url: "https://arxiv.org/abs/2602.16710"
trigger_source: "石麻笔记"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.6845
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "EgoScale", "entity": "NVIDIA / Georgia Institute of Technology", "mechanism": "Stage I 在 20,854 小时人类第一视角视频与 829 小时 EgoDex 上预训练，通过 CasADi/IPOPT 逆运动学将 21 个人手关键点重映射到 22 自由度 Sharpa Wave 灵巧手，Stage II 用 50 小时对齐人手 + 4 小时真机遥操中训。", "metric_or_tradeoff": "R1 Pro + Sharpa 五项真机任务成功率由 2% 升至 56%（叠衣 88% One-shot）；但若剥离 Stage II 对齐中训则跌回 38%。", "source_url": "https://arxiv.org/abs/2602.16710"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "EgoScale Pretraining Cluster", "entity": "NVIDIA / Georgia Institute of Technology", "mechanism": "使用 256 张 NVIDIA GB200 GPU 在全球批大小 8,192 下执行 100K 步大规模行为预测预训练，Stage II 冻结 VLM 执行 50K 步对齐中训与 10K 步微调。", "metric_or_tradeoff": "1k 到 20k 小时呈现 R^2=0.9983 对数线性缩放律；但需 256 GB200 极重算力栈且仍缺 1–2 牛顿触觉与逆动力学补偿。", "source_url": "https://arxiv.org/abs/2602.16710"}]
---

<a id="digest-6b994c422a6b5ed6"></a>
# 专访Danfei Xu：人类数据是伪装成另一种形式的机器人数据

2026-03-23 · NVIDIA & Georgia Tech · EgoScale (arXiv:2602.16710) · 有来源缺口

[本地原件归档](../../../raw/6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937) · 固定材料版本 `digest-material-6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937@1` · [一手原站](https://arxiv.org/abs/2602.16710)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==EgoScale 是什么（核心定义）==：由 NVIDIA GEAR 团队联合 University of California, Berkeley 与 University of Maryland 提出的跨具身灵巧操作（Dexterous Manipulation）迁移框架，将 20,854 小时第一视角人类操作视频（Diverse Egocentric Human Data）统一映射至相对腕部 SE(3) 运动与 22-DoF Sharpa 灵巧手关节动作空间，通过「大规模人类视频预训练 + 轻量人机对齐中训（Human-Robot Mid-Training Data）」把人类日常行为转化为可预测缩放的机器人运动先验，以此突破高自由度灵巧手遥操作样本匮乏的瓶颈。
- 背景与归属：已归档一手原文为研究论文 [EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data](https://arxiv.org/abs/2602.16710)（[NVIDIA 项目主页](https://research.nvidia.com/labs/gear/egoscale/)，2026 年 2 月 18 日提交 arXiv）；共同第一作者为 Ruijie Zheng、Dantong Niu（NVIDIA、UC Berkeley）与 Yuqi Xie（NVIDIA），项目负责人（Project Lead）为 Yuke Zhu、Danfei Xu 与 Linxi Fan（均隶属 NVIDIA），合作作者包含 Trevor Darrell、Letian Fu（UC Berkeley）、Jing Wang、Mengda Xu、Yunfan Jiang、Fernando Castañeda、Fengyuan Hu、You Liang Tan 及 Furong Huang（University of Maryland）。
- 核心实证与边界：在 Galaxea R1Pro 双 7-DoF 机械臂配 22-DoF Sharpa Wave 灵巧手的五项高灵巧任务（Highly Dexterous Tasks）上，Human Pretrain + Midtrain 取得 0.83 平均任务完成分（Task Completion Score）与 56% 平均绝对成功率，较无预训练基线（0.24 / 2%）分别绝对提升 59 个百分点（论文正文中表述为超 55%）与 54 个百分点；在仅 1 条真机示教（辅以每物体 100 条对齐人类示教）的 1-shot 泛化（One-Shot Generalization）设定下，折衬衫（Fold Shirt）与拧瓶盖分别实现 88% 与 55% 成功率；跨构型迁移至配备 7-DoF 三指手的 Unitree G1 两项任务时，绝对成功率均比无人类预训练基线高出超 30%。实证边界包括：① Scaling 曲线仅观测至 20k 小时且依赖 256 块 GB200 GPUs 预训练与 50 小时对齐人机中训（单独人类预训练在五项任务上的平均成功率为 38%，低于叠加中训后的 56%）；② 1-shot 适应仍额外使用每物体 100 条对齐人类轨迹，尚非纯无额外示教的零样本迁移；③ R1Pro 真机评测固定了底盘与躯干并采用图像叠加（image-overlay）辅助初始摆位，每个方法训练 2 个随机种子、多数任务每检查点测 10 次（拧瓶盖按 4 种瓶型测试，第 3.1 节记为每瓶 4 次共 16 次、附录 B 记为 12 次），暂未验证移动全身长程及强接触工业装配场景；④ Danfei Xu 于 2026 年 2 月 26 日在 X 平台发布的长文受登录墙阻断未归档开放全文，工作区亦未收录独立专访逐字原件，本拆解严格依据已归档论文原文展开。

> 口径与利益披露：该研究署名与版权归属 NVIDIA，架构沿用团队自研的 GR00T N1 路线并在 NVIDIA GB200 集群完成大规模训练，发布方具有验证自家硬件算力需求与基础模型技术路线的第一方激励；文中全部量化结果均出自作者自建真机评测集，尚未经第三方独立实验室在低算力条件下的复现审计。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: EgoScale: Two-stage human-to-robot learning framework. A flow-based Vision…](assets/auto_pdf_6b994c42_fig1.webp)
![原论文 p.4 · Figure 2: Human Data Collection and Model Architecture. (Left) Aligned human-robot mi…](assets/auto_pdf_6b994c42_fig2.webp)
![原论文 p.6 · Figure 3: Post-Training Evaluation Tasks. Five dexterous manipulation tasks used to e…](assets/auto_pdf_6b994c42_fig3.webp)
![原论文 p.7 · Figure 4: Main Experimental Results. Comparison of Human Pre-train + Mid-Training, Hu…](assets/auto_pdf_6b994c42_fig4.webp)
![原论文 p.8 · Figure 5: Scaling behavior of human pretraining. Left: Human validation loss versus t…](assets/auto_pdf_6b994c42_fig5.webp)
![原论文 p.9 · Figure 6: Aligned mid-training enables emergent one-shot transfer. During post-traini…](assets/auto_pdf_6b994c42_fig6.webp)
![原论文 p.10 · Figure 7: Mid-training enables cross-embodiment generalization to G1 Tasks. Integrat…](assets/auto_pdf_6b994c42_fig7.webp)
![原论文 p.10 · Figure 8: Task completion score across tasks for different human pretraining action…](assets/auto_pdf_6b994c42_fig8.webp)
![原论文 p.13 · Figure 9: Visualization of the robot system setups on the Galaxea R1 Pro and Unitree…](assets/auto_pdf_6b994c42_fig9.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 两阶段数据解耦：20,854 小时在野覆盖与 54 小时物理对齐

- Stage I 大规模第一视角人类预训练数据（Egocentric Human Pretraining Data）：汇总 20,854 小时（20,854 Hours Human Videos）30 FPS 第一视角 RGB 人类操作视频（规模超此前人机迁移研究 20 倍以上），主体为覆盖家庭、工业、零售与教育等场景的在野（in-the-wild）录像，累计涵盖 9,869 个场景、6,015 项任务与 43,237 类物体。附录 C.2 对超 50 小时类别的分布统计显示，零售与消费品（Retail and Consumer Goods）占比 20.1%、时尚（Fashion）11.8%、维修服务（Repair Services）11.5%、食品与饮料（Food and Beverage）11.5%、家居（Home）9.5%、建筑与五金（Construction and Hardware）7.7%、食品加工 6.7%、印刷与设计 4.4%，高频动作包括叠衣、擦鞋、种植物、熨烫、装盒与插花。视频经现成 SLAM 与手部姿态估计流水线提取相机位姿与手部轨迹；为对冲在野感知噪声，额外混入 829 小时使用 Apple Vision Pro 采集的高精度 [EgoDex](https://arxiv.org/abs/2505.11709) 数据（含 194 项桌面日常操作任务）。
- Stage II 轻量人机对齐中训数据（Aligned Play Data）：针对预训练数据与机器人传感器/运动学失配问题，构建包含 344 项桌面操作任务的对齐数据集——每项任务约 30 条人类轨迹与 5 条遥操作机器人轨迹，合计仅约 50 小时人类数据与 4 小时机器人数据。人类示教与 Galaxea R1Pro 机器人采用同构数据采集栈（Egocentric Human Data Collection）：1 颗头戴 OAK-D-Wide 相机提供第一视角、2 颗安装于双腕内侧面向掌心的 OAK-1-Wide 相机捕捉近距手物交互，并同步使用遥操作同款 Vive 腕部追踪器与 Manus 手套（记录 25 个手部关节变换）以实现感知与动作空间直接对齐。

#### 2. 动作空间设计、GR00T N1 架构与三阶段训练配方

- 统一相对腕部运动（Wrist-level Arm Motion）与 22-DoF 关节重定向（Hand Articulation / Action Representation）：为消除头戴相机全局位移的影响，团队将相机至世界坐标系变换 T^t_{w←c} ∈ SE(3) 与腕部关键点变换 H^t_{c,1} 合成世界系腕部轨迹 W^t_w，并定义为动作块内的相对末端执行器（EEF）增量 ΔW_t = (W^0_w)^(-1) W^t_w。手指控制层面，通过基于 URDF 正向运动学与关节限位的非线性规划（CasADi + IPOPT 求解，前一帧热启动并辅以一阶指数滤波降抖）将 21 个人手关键点（表示成 25 个带三维位置与四元数姿态的关键点）重定向至 Sharpa 22-DoF 灵巧手关节空间。
- 手部动作空间设计消融（Hand Action Space Design，第 3.6 节图 8）：对比 Wrist Only（仅腕部运动）、Fingertip（预测腕部与指尖 SE(3) 轨迹后经 MLP 映射至机器人关节）与 Full（Retargeted Joints，22-DoF 重定向关节空间），在 Card Sorting、Tong Fruit Transfer 与 Bottle Cap Unscrewing 三项任务的 Completion Score 上，Full 分别达到 0.74、0.79、0.76，全面领先 Wrist Only（0.24、0.56、0.26）与 Fingertip（0.17、0.55、0.61）。论文指出，丢失手指动作会导致过早闭合或抓取力不足，而指尖 SE(3) 的微小位姿误差经映射后会放大为非物理关节构型，导致高接触敏感任务丢手。
- Flow-based VLA 架构与三阶段训练配方（EgoScale Model Architecture / Effective Human-to-Robot Transfer Recipe）：模型遵循 [GR00T N1](https://arxiv.org/abs/2503.14734) 架构，以预训练 VLM 编码图文观测，由 DiT Action Expert 通过 Flow Matching 目标预测未来动作块；人类数据缺失本体状态 q_t 时以可学习占位符 Token 填充，跨构型手部动作适配（Hand Action Adaptation）则在输入/输出接口挂载轻量 MLP 适配器。训练全程分三步：Stage I 在 20K 小时数据上用 256 块 GB200 GPUs 训练 100K 步（全局 Batch Size 8,192、学习率 5×10^-5，全参数解冻）；Stage II 在对齐数据集训练 50K 步（Batch Size 2,048、学习率 3×10^-5，冻结 VLM 骨干、仅更新视觉编码器与 DiT 动作专家）；Stage III 针对下游任务微调 10K 步（Batch Size 512、学习率 3×10^-5，若前置已执行中训则继续冻结视觉编码器）。

#### 3. 实验结果（Experimental Results）：对数线性 Scaling Law、One-Shot 适应与 Unitree G1 迁移

- 人类数据规模对数线性律（Data Pretraining Scaling Laws）：隔离 Stage II 中训、将 Data Amount 为 1k、2k、4k、10k、20k 小时的预训练检查点直接微调后，2,000 条留出人类视频验证集的动作 MSE 损失（Human Validation Loss）与数据小时数 D 呈近乎完美的对数线性关系：L = 0.024 - 0.003 · ln(D)（R² = 0.9983）；1k–2k 小时在训练后期出现早期过拟合，而 10k–20k 小时单调收敛。该离线损失直接映射真机表现——五项灵巧任务平均 Completion Score 从 1k 小时的 0.30 单调升至 2k 的 0.45、4k 的 0.48、10k 的 0.57 与 20k 的 0.71，在已测区间内未见饱和。
- One-Shot 泛化与跨构型（Cross-Embodiment）迁移：在未出现于中训数据的 Fold Shirt 与 Unscrewing Water Bottles（3 种不同几何规格水瓶）任务上，仅提供 1 条真机示教及每物体 100 条对齐人类示教，Pretrain + Midtrain 分别取得 88% 与 55% 成功率，而省略预训练或中训的对照模型均无法完成该 1-shot 迁移。在运动学差异巨大的 Unitree G1（臂展更短、配 7-DoF 三指手，下肢由 [Homie](https://arxiv.org/abs/2502.13013) 策略控制平衡）上评估 Pen in Bin 与 Dish Handover in Rack 两项任务，混入少量 G1 对齐玩耍数据中训后，人类预训练模型在两项任务上均比仅使用同批 G1 数据从头训练的模型取得超 30% 的绝对成功率提升。

### 横向对比

下表汇总 Galaxea R1Pro（7-DoF 双臂 + 22-DoF Sharpa Wave 灵巧手）在五项高精度操作任务上的对比数据（数据源自论文 Figure 4；其中 Shirt Rolling 用 20 条真机示教，其余四项各用 100 条真机示教；括号外为 Task Completion Score，括号内为任务绝对成功率）：

| 评估任务 / 指标 | No Pretrain（从头训练） | Midtrain Only（仅 50h 人+4h 机中训） | Human Pretrain（20,854h 裸人类预训练） | Human Pretrain + Midtrain（完整 EgoScale） |
| :--- | :--- | :--- | :--- | :--- |
| Task I: Shirt Rolling（折叠卷衣入篮） | 0.40（5%） | 0.55（20%） | 0.83（40%） | 0.90（50%） |
| Task II: Card Sorting（单张搓牌分色插槽） | 0.14（0%） | 0.54（50%） | 0.74（70%） | 0.87（65%） |
| Task III: Tong Fruit Transfer（取夹子夹水果入篮） | 0.35（5%） | 0.85（60%） | 0.79（45%） | 0.87（65%） |
| Task IV: Bottle Cap Unscrewing（多尺寸瓶盖连续拧开） | 0.18（0%） | 0.51（10%） | 0.63（21%） | 0.82（59%） |
| Task V: Syringe Liquid Transfer（注射器抽液注入丢弃） | 0.16（0%） | 0.23（0%） | 0.53（17%） | 0.70（42%） |
| 五项任务平均值（Average） | 0.24（2%） | 0.53（28%） | 0.71（38%） | 0.83（56%） |

### 核心观点

- ==观点==：本工作台推断，EgoScale 用实测曲线确立了「大规模第一视角人类视频 + 轻量对齐中训」在灵巧操作上的工程可行性——人类数据作为可扩展的运动先验（20,854 小时确立手物交互结构）与 54 小时对齐数据（完成传感与执行器锚定）形成强互补，使 7-DoF 三指手等异构平台也能共享同源表征；但当前 56% 的平均真机成功率、256 块 GB200 GPUs 的预训练门槛以及 1-shot 任务对百条对齐人类视频的依赖，说明该范式距离无需特定任务数据即可稳定交付高节拍工业产线仍有明显间隙，后续突破点在于降低对齐数据依赖并将触觉/力控信号纳入统一表征。

---

## 原文摘录与一手信源存证

> 关于Human Data，我们在2025年用了大半年的时间去展现以及科普一些最前沿的学术工作，集锦可以参考总结篇：Human Data—The “Key” to Robot Data。去年的工作汇总更多的是在全身运动控制，在进入2026年，随着EgoScale等工作发布，我们看到了人类数据在机器人操作上的可能性。
> — 原文摘录，PDF p.1；证据 `digest-material-6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937-excerpt-1@1`

> Danfei Xu是Georgia Tech的助理教授，同时也参与NVIDIA Research的部分研究工作。他于 2021 年在斯坦福大学获得计算机科学博士学位，师从李飞飞（Fei-Fei Li）和 Silvio Savarese，本科毕业于哥伦比亚大学工程与应用科学学院。
> — 原文摘录，PDF p.1；证据 `digest-material-6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937-excerpt-2@1`

> 9. 真正可以scale机器人的human data的收集方式10. 机器人数据的收集需要等穿戴设备先普及吗？
> — 原文摘录，PDF p.2；证据 `digest-material-6b994c422a6b5ed6332abda16ec1d5b63ec609df2cc1b637063d998161f90937-excerpt-3@1`

一手材料：

- EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data · 论文作者 · [原站](https://arxiv.org/abs/2602.16710) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) / [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：Danfei Xu](../entities/people/Danfei%20Xu.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1CUTnSUejWUAe8aHEIJZunMgoxTmzCkL1/view?usp=drivesdk)
  材料版本 `digest-material-39c691baf374a154e26ffc0098b97037875909495013d4017d97761716ff2735@1`；获取方式 `http_pdf`。
  > Human behavior is among the most scalable sources of data for learning physical intelligence, yet how to effectively leverage it for dexterous manipulation remains unclear. — PDF p.1
  > Human behavior is one of the most scalable sources of data for learning physical intelligence. — PDF p.1

归属与范围：完成专访（2026-03-23）与一手论文EgoScale（arXiv:2602.16710v1，官网发布2026-02-19，修正原有通用publisher字段）的全量实证比对：实测20,854h商业第一视角（零售20.1%为主导分布）+50h/4h对齐中训在Sharpa 22-DoF手拉动5项任务均值至56%（vs 2%，One-shot叠衣88%、拧瓶55%）且对数损失R^2=0.9983扎实；同步核对Aria Gen 2（96% SLAM精度）与对50–60家数采初创过剩的判断，保留X长文原生抓取及第三方低算力复现缺口。

来源缺口：

- `unavailable`：Danfei Xu于2026-02-26发表在X平台的长文《To Summon a Sensorimotor Ghost》受平台登录墙限制未形成开放HTTP全文存档，关键框架（Sensorimotor Ghost与makeshift System 2）系经专访引述交叉转述。
- `pending_verification`：EgoScale（arXiv:2602.16710v1）所示对数线性Scaling规律依赖Stage II 50h对齐人手+4h真机中训（裸预训练成功率即由56%降至38%）及256 GB200高算力投入，该效应在低预算团队或纯无接触长尾工厂装配场景下的独立复现尚待验证。

[返回赛道总览](../赛道总览.md#digest-6b994c422a6b5ed6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
