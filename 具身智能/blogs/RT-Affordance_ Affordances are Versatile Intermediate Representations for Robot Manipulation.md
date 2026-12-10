---
title: "RT-Affordance: Affordances are Versatile Intermediate Representations for Robot Manipulation"
type: blog_digest
sector: "具身智能"
source: "arXiv / Google DeepMind & UT Austin"
published_at: "2024-11-05"
raw_sha256: "f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a"
material_version: "digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a@1"
origin_url: "https://arxiv.org/abs/2411.02704v1"
trigger_source: "Ted Xiao"
trigger_url: "https://arxiv.org/abs/2411.02704v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9788
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "RT-Affordance (RT-A)", "entity": "Google DeepMind / UT Austin", "mechanism": "双阶段分层 VLA（均基于 1B 参数 PaLM-E 2）：先由可供性生成器预测关键步末端位姿像素投影，再以彩色机械爪轮廓叠加图像与语言指令共同条件化底层策略输出动作。", "metric_or_tradeoff": "真机未见抓取与操作任务综合成功率 69%（对比 RT-2 仅 15%）；依赖相机内外参进行 3D-to-2D 投影，无法泛化至全新运动技能。", "source_url": "https://arxiv.org/abs/2411.02704v1"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "RT-Affordance OOD & Unseen Evaluation", "entity": "Google DeepMind", "mechanism": "在 RT-1 操作臂（单头部相机、笛卡尔末端控制）评测 5 类未见复杂物体抓取与 6 项未见放置/铰接任务，并对视角、背景与实例 OOD 进行离线人工审计。", "metric_or_tradeoff": "抓取 68%（Oracle 76%）、扩展操作 70%（RT-2 为 3%）；OOD 离线成功率较分布内 77% 降幅均在 10 个百分点内，去增强图跌至 24%。", "source_url": "https://arxiv.org/abs/2411.02704v1"}]
---

<a id="digest-f41c842636245810"></a>
# RT-Affordance: Affordances are Versatile Intermediate Representations for Robot Manipulation

2024-11-05 · arXiv / Google DeepMind & UT Austin · 有来源缺口

[本地原件归档](../../../raw/f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a) · 固定材料版本 `digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a@1` · [一手原站](https://arxiv.org/abs/2411.02704v1)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==RT-Affordance（核心定义）==：由 Google DeepMind 与 UT Austin 联合提出的分层视觉-语言-动作（VLA）操作框架（简称 RT-A）。该框架以==末端执行器关键阶段位姿（Affordance Plan）==作为中间表征，先由高层预测器结合语言指令与初始图像生成机械爪关键位姿序列并投影叠加到观测图像上，再由底层策略联合语言与投影图像输出控制动作，从而在语言指令过粗与目标图像过细之间建立兼具几何精度与跨数据源迁移能力的轻量级接口。
- 背景与归属：论文最初于 2024 年 11 月 5 日发布于 arXiv（arXiv:2411.02704v1，DataCite 登记 DOI: 10.48550/arXiv.2411.02704，学科分类涵盖 Robotics (cs.RO)、Artificial Intelligence (cs.AI)、Computation and Language (cs.CL)、Computer Vision and Pattern Recognition (cs.CV) 与 Machine Learning (cs.LG)，官方条目提供 PDF、HTML、TeX Source 与 BibTeX 引文导出），后于 2025 年 5 月正式发表于 IEEE ICRA 2025（DOI: 10.1109/ICRA55743.2025.11127525）。第一作者 Soroush Nasiriany（UT Austin 博士生，研究期间任 Google DeepMind 学生研究员）与 Sean Kirmani、Tianli Ding、Laura Smith、Yuke Zhu（UT Austin 教授）、Danny Driess、Dorsa Sadigh（Stanford 副教授兼 Google DeepMind 研究科学家）及 Ted Xiao（Google DeepMind）共同署名。在场景与利益披露上，该研究依托 Google DeepMind 的 RT-1 机械臂硬件平台、PaLM-E 2 基础模型与 RT-2 网络数据管线完成，延续了 Google DeepMind 从 RT-1、RT-2 到 RT-Trajectory、RT-H 的封闭生态策略架构路线，评测环境与数据混合高度绑定其自有桌面操作设定；经本工作台核查 arXiv 原页 Bibliographic and Citation Tools（Google Scholar、Semantic Scholar、Connected Papers、Litmaps、scite.ai、CORE Recommender、Influence Flower）及 arXivLabs 下的 Links to Code Toggle（CatalyzeX、DagsHub、GotitPub、Hugging Face、Hugging Face Spaces、ScienceCast、Replicate、TXYZ.AI、alphaXiv）等代码与演示索引入口，作者团队尚未开源训练代码、模型权重或交互式演示。
- 核心实证与边界：在 5 类未见复杂物体抓取（各 5 次测试）与 6 项未见放置及铰接操作（各 5 次测试）的真机评测中，全自动分层版本 RT-A 取得 69% 的综合成功率（抓取 68%、扩展操作 70%），较语言条件基线 RT-2（综合 15%，抓取 28%、扩展操作 3%）高出超过 50 个百分点；在分布外（OOD）离线人工审计中，相对分布内 77% 的成功率在视角变化、新背景与新物体实例下退化幅度均控制在 10 个百分点以内。核心边界在于：视觉投影算子依赖已知的相机内外参进行 3D 到 2D 映射；实验均在单目头部相机、固定桌面与单臂笛卡尔末端控制条件下完成，每项真机任务仅评估 5 次 rollout；作者亦明确指出模型无法泛化至训练分布之外的全新运动技能，且存在执行冻结与抬升高度不足等底层跟随失误。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Bridging robot and internet data via affordances. Prior work has shown the ut…](assets/auto_pdf_f41c8426_fig1.webp)
![原论文 p.2 · Fig. 2: Comparison of policy interfaces. Conditioning on language is intuitive, yet l…](assets/auto_pdf_f41c8426_fig2.webp)
![原论文 p.3 · Fig. 3: Model overview. Our hierarchical model first predicts the affordance plan giv…](assets/auto_pdf_f41c8426_fig3.webp)
![原论文 p.5 · Fig. 4: Evaluation of the affordance prediction model on out of distribution scenario…](assets/auto_pdf_f41c8426_fig4.webp)
![原论文 p.6 · Fig. 5: Robustness to out of distribution factors We show examples of successful and…](assets/auto_pdf_f41c8426_fig5.webp)
<!-- primary-visual-gallery:end -->

### 中间表征的设计逻辑与分层架构

机器人操作策略的输入接口长期面临信息密度与泛化成本的两难权衡。纯语言指令虽易于人类指定，但缺乏空间几何约束（例如无法指明抓握簸箕手柄或锅耳的精确抓手朝向）；目标图像（Goal Image）与手绘轨迹草图（Trajectory Sketch）虽包含空间细节，却因维度过高而导致过拟合与测试阶段构造繁琐；关键点（Keypoint）方法虽给出接触位置，但缺失末端执行器的姿态旋转信息。

RT-A 将可供性计划 q = (e_t1, e_t2, ..., e_tn) 定义为任务关键时间步上的机器人末端执行器位姿序列，并通过两项简洁设计实现工程闭环：

- ==自动化关键帧抽取==：直接从本体感知（Proprioception）数据中检测夹爪开合状态 g_i 跨越阈值 alpha 的时刻（从开到合或从合到开）以及轨迹终点时刻，自动对应接触、抓取、推拉与释放等物体交互瓶颈状态，无需人工逐帧切分轨迹。
- ==视觉投影接口与分层推理==：策略分为可供性预测器 phi(q | l, o) 与可供性条件策略 pi(a | l, psi(o, q)) 两部分，二者均采用 10 亿参数（1B）的 PaLM-E 2 作为底层 VLA 主干。推理时，预测器先根据初始图像 o_init 与语言指令 l 生成 2D 像素坐标形式的末端关键点集合（包含机械爪最左指尖、最右指尖、末端顶部与机械臂连接点共 4 个 3D 特征点），经由已知相机内外参投影为 2D 图像上的彩色连线轮廓（不同颜色区分时间先后顺序），随后与语言指令一同输入底层策略输出连续动作。若平台缺失相机标定参数，模型也可退化为直接输入离散化文本 Token 表达的可供性序列。

### 异构数据混合与低成本图像增广机制

RT-Affordance 的核心数据飞轮在于打通网络多模态先验与低成本域内标注，规避昂贵的真机遥操作扩增成本，训练数据由三部分构成：

- 既有机器人轨迹库：沿用 RT-1 基础操作数据集、MOO 多物体抓取数据集以及一组补充的灵巧操作轨迹，采用行为克隆（Behavioral Cloning）监督动作策略并自动提取事后可供性（Hindsight Affordances）训练预测器。
- 大规模网络数据集：复用 RT-2 中的互联网 VQA 与目标检测等空间语义数据集作为占比最大的数据源。由于可供性在图像空间中以像素 xy 坐标表征，其输出格式与目标检测等视觉任务高度同构，因此能够直接承接网络预训练的物体部件定位与空间推理能力。
- ==低成本静态图像增广==：研究团队仅在机器人桌面前摆放新物体拍摄静态快照，收集约 750 张域内图像（耗时约 1 小时）并通过交互界面人工标注末端可供性位姿（耗时约 2 小时），全程总计约 3 小时、零新增遥操作轨迹，即完成对未见物体与新任务的迁移适配。

### 真机评测、OOD 鲁棒性与消融实证

![RT-Affordance: Affordances are…：平均成功率对比](assets/auto_f41c8426_bar.svg)

所有对比模型均采用相同的机器人轨迹与网络数据集混合训练，硬件载体为 RT-1 移动操作臂（单头部相机观测、笛卡尔末端位姿控制）。需要特别指出的是，目标图像基线 GC-RT-2 为容纳额外的目标图像输入，使用了参数量更大的 24B PaLM 2 主干，而 RT-2 与 RT-A 均使用 1B PaLM-E 2 主干。

#### 1. 未见复杂物体抓取评测（Table I，每类 5 次真机测试）

| 任务类别 | RT-2 (1B) | GC-RT-2 (24B) | RT-A (人工 Oracle) | RT-A (模型预测，本文) |
| --- | --- | --- | --- | --- |
| Pick dustpan（抓取簸箕） | 1/5 | 1/5 | 3/5 | 4/5 |
| Pick kettle（抓取水壶） | 1/5 | 1/5 | 4/5 | 4/5 |
| Pick pot（抓取锅具） | 0/5 | 1/5 | 4/5 | 1/5 |
| Pick box（抓取纸盒） | 4/5 | 1/5 | 4/5 | 4/5 |
| Pick headphones（抓取耳机） | 1/5 | 2/5 | 4/5 | 4/5 |
| 平均成功率 | 28% | 24% | 76% | 68% |

定性拆解显示，RT-2 能够定位桌面物体并接近目标，但经常抓取簸箕中部或锅底等非功能部位，即便补充「抓取簸箕手柄」等细化语言提示仍难以执行；GC-RT-2 则常因末端旋转角调整不足而在预抓取姿态上失败。RT-A 在除锅具外的 4 类物体上均达 4/5，与人工标注的 Oracle 基准（76%）非常接近；锅具单项跌至 1/5 的主要原因在于策略虽然对准了锅柄区域，但出现机械臂冻结或抓取后未能充分抬离桌面的底层执行边缘案例。

#### 2. 跨抓取扩展操作评测（Table II，每项 5 次真机测试）

| 未见操作任务 | RT-2 (1B) | RT-A (人工 Oracle) | RT-A (模型预测，本文) |
| --- | --- | --- | --- |
| Place apple into pot（苹果入锅） | 0/5 | 4/5 | 3/5 |
| Place peach onto plate（桃子放盘） | 1/5 | 4/5 | 4/5 |
| Place bell pepper into basket（彩椒入篮） | 0/5 | 3/5 | 4/5 |
| Place eggplant into box（茄子入盒） | 0/5 | 2/5 | 3/5 |
| Close the cubby（关闭储物格门） | 0/5 | 4/5 | 4/5 |
| Turn sink faucet（拧动水槽水龙头） | 0/5 | 4/5 | 3/5 |
| 平均成功率 | 3% | 70% | 70% |

在需要精确空间对准与铰接机构交互的 6 项未见任务中，RT-2 因频繁抓空、抓取后卡死或将物体置于容器旁而几乎失效（仅 1/30，即 3%），而预测版与 Oracle 版 RT-A 均取得 21/30（70%）的成功率。

#### 3. 分布外（OOD）鲁棒性与数据消融（Figure 4 与 Table III）

作者对数百张测试图像进行了离线人工评估（判断预测的可供性轮廓在完美跟随假设下能否构成有效抓取）：
- 分布外迁移表现：分布内测试集成功率为 77%；当引入大幅相机视角偏移时，成功率保持在约 77%；更换桌面与物体表面纹理（新背景）时平均仅下降 3 个百分点（约 74%）；替换为未见物体实例时下降幅度最大（尤其水壶与纸盒），但整体 OOD 表现均未跌出分布内基准 10 个百分点之外。
- 数据来源消融（Table III）：

| 消融配置 | 簸箕 | 水壶 | 锅具 | 纸盒 | 耳机 | 平均成功率 |
| --- | --- | --- | --- | --- | --- | --- |
| 完整数据（轨迹+网络数据+750张增广图） | 74% | 75% | 90% | 89% | 55% | 77% |
| 剔除 750 张增广图（No aug data） | 20% | 30% | 10% | 33% | 28% | 24% |
| 剔除网络协同训练数据（No web data） | 3% | 10% | 14% | 11% | 16% | 11% |

消融结果揭示了一个关键反差：仅依赖既有机器人轨迹而不加网络数据（11%）或域内增广图像（24%），预测器均无法支撑可用精度，证明大规模网络空间语义先验与轻量级域内图像标注具有强互补性。

### 工程对比与研究脉络定位

- ==同系架构演变（本工作台核查）==：RT-Affordance 与该团队此前及同期的 KITE（关键点条件策略）、RT-Sketch（手绘草图条件）、RT-H（语言动作分层）以及 RT-Trajectory（轨迹草图条件）一脉相承，均旨在解决端到端 VLA（如 RT-2、OpenVLA）在真实空间精度与数据扩展性上的瓶颈。与同期需要程序化 3D 仿真场景生成点预测的 RoboPoint 相比，RT-Affordance 直接基于 2D 像素轮廓同时编码位置与夹爪姿态，无需 3D 点云输入或大规模仿真资产构建。
- ==局限性与后续演进（本工作台推断）==：一方面，Table I 与 Table II 每项任务仅 5 次 rollout 样本量偏小（例如锅具单次失误即造成 20 个百分点波动），且 Table III 与 OOD 评测依赖静态图像的人工可行性判定，尚未统计真机动态重规划（Adaptive Re-planning）开启后的闭环延迟与恢复率；另一方面，由于底层策略仍需覆盖对应的基本运动原语，当目标任务涉及训练集中从未出现过的全新动力学技能时，静态关键帧可供性仍不足以零样本驱动底层执行，后续研究正逐步转向结合视频世界模型或高频率触觉/力控闭环策略来补足中段轨迹控制精度。

### 核心观点

- ==观点==：将「末端关键位姿像素投影」作为 VLA 策略的显式中间接口，在真机桌面操作中成功将单臂未见任务综合成功率从 RT-2 的 15% 提升至 69%，并证明仅用 3 小时采集标注 750 张静态图像即可替代昂贵的新任务遥操作示范；但该范式的泛化增益严格受限于「已知相机标定+已有底层运动原语」前提，在无标定移动平台、非刚体动态操作与全新技能习得场景下，仍需引入闭环重规划、力触觉反馈与更大样本真机基准来确立工程边界。

---

## 原文摘录与一手信源存证

> We propose conditioning policies on affordances, which capture the pose of the robot at key stages of the task.
> — 原文摘录，文字段落 1；证据 `digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a-excerpt-1@2`

> Our method, RT-Affordance, is a hierarchical model that first proposes an affordance plan given the task language, and then conditions the policy on this affordance plan to perform manipulation.
> — 原文摘录，文字段落 2；证据 `digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a-excerpt-2@2`

一手材料：

- RT-Affordance: Affordances are Versatile Intermediate Representations for Robot Manipulation · Ted Xiao · [原站](https://arxiv.org/abs/2411.02704v1) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) / [主体档案：UT Austin Robot Perception and Learning Lab](../entities/labs/UT%20Austin%20Robot%20Perception%20and%20Learning%20Lab.md) · [本地原件](../../../raw/f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a)
  材料版本 `digest-material-f41c842636245810b4a9397f82d1d8f9a4dcaa644bc9cc2e01966c63fc56c18a@1`；获取方式 `tg_approved_full_text`。
  > We propose conditioning policies on affordances, which capture the pose of the robot at key stages of the task. — 原文提取
  > Our method, RT-Affordance, is a hierarchical model that first proposes an affordance plan given the task language, and then conditions the policy on this affordance plan to perform manipulation. — 原文提取
- RT-Affordance Project Page · Soroush Nasiriany (Google DeepMind / UT Austin) · [原站](https://snasiriany.me/rt-affordance) · [主体档案：Soroush Nasiriany](../entities/people/Soroush%20Nasiriany.md) · [本地原件](../../../raw/da935efa603f5936dad4b1eaf915c43a96977fb733c7701055eca15028b8b0b5)
  材料版本 `digest-material-da935efa603f5936dad4b1eaf915c43a96977fb733c7701055eca15028b8b0b5@1`；获取方式 `http_full_text`。
  > We explore how intermediate policy representations can facilitate generalization by providing guidance on how to perform manipulation tasks. — 原文提取
  > Conditioning on language is intuitive, yet language typically does not provide enough guidance on how to perform the task. Goal images and trajectory sketches are typically over-specified and present learning challenges. — 原文提取

归属与范围：已穿透核验 arXiv:2411.02704v1（2024 年 11 月 5 日提交，DataCite DOI: 10.48550/arXiv.2411.02704） HTML 全文及作者官方项目页（https://snasiriany.me/rt-affordance），并交叉确认该论文后续于 2025 年 5 月发表于 IEEE ICRA 2025（页码 8249-8257，DOI: 10.1109/ICRA55743.2025.11127525）。同时补充核查通讯与共同作者 Dorsa Sadigh 在 Stanford University 与 Google DeepMind 的履历及研究脉络。

来源缺口：

- `not_disclosed`：论文及项目页未披露 RT-Affordance 训练代码、模型权重及新增约 750 张域内可供性标注图像数据集的开源下载链接。 [线索](https://snasiriany.me/rt-affordance)
- `not_disclosed`：论文未报告真机部署时两阶段分层推理的端到端延迟（ms）或控制频率（Hz），亦未给出开启自适应可供性重规划（Adaptive Re-planning）后的定量消融数据。 [线索](https://arxiv.org/abs/2411.02704v1)
- `not_disclosed`：Figure 4 与 Table III 离线评估仅说明样本规模为「数百张测试图像」，未披露各类别测试集精确样本数量，且新型物体与新型背景 OOD 分项的精确小数位百分比未以表格列出（仅给出 77% 基准、新型背景平均降 3% 及整体降幅不超过 10%）。 [线索](https://arxiv.org/abs/2411.02704v1)
- `unverified_claim`：实体关系入库跳过 (Dorsa Sadigh --affiliated\_with--\> Stanford University)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `unverified_claim`：实体关系入库跳过 (Dorsa Sadigh --affiliated\_with--\> Google DeepMind)：valid\_from 非法日期（需完整 YYYY-MM-DD）
- `unverified_claim`：实体关系入库跳过 (Soroush Nasiriany --affiliated\_with--\> Google DeepMind)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-f41c842636245810) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
