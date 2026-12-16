---
title: "Human Data EP05—Video：HUB"
type: blog_digest
sector: "具身智能"
source: "清华大学 IIIS · HuB (arXiv:2505.07294)"
published_at: "2025-11-06"
raw_sha256: "91c9fed04a1c282cd0c8c7d536c109d5bac40519ef36678008dec7b98fdb5109"
material_version: "digest-material-91c9fed04a1c282cd0c8c7d536c109d5bac40519ef36678008dec7b98fdb5109@1"
origin_url: "https://arxiv.org/abs/2505.07294"
trigger_source: "石麻笔记"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
secondary_topics: ["数据采集与数据基建"]
topic_confidence: 0.6903
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "HuB", "entity": "清华大学 IIIS", "mechanism": "从固定机位互联网视频用WHAM提取SMPL，串联SMPL欧拉角重定位、足地锚定、质心偏移0.2m过滤与稳态过渡四道物理纠偏管线", "metric_or_tradeoff": "无动捕条件下可用于极限静态平衡训练，但大位移与强遮挡动作（如叶问蹲）提取失真无法入训", "source_url": "https://arxiv.org/abs/2505.07294"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "HuB", "entity": "清华大学 IIIS", "mechanism": "将追踪高斯半径放宽至sigma=0.6m并叠加COM质心投影、足地接触一致与双脚防碰撞三项平衡塑形奖励，允许微调关节救回平衡", "metric_or_tradeoff": "Unitree G1真机5次测试燕式平衡80%、侧踢/哪吒/单腿/深蹲100%，但为单动作单策略无法通用切换", "source_url": "https://arxiv.org/abs/2505.07294"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "HuB", "entity": "清华大学 IIIS", "mechanism": "移除全局位置与里程计观测改用局部坐标与纯本体IMU，仿真施加1s高频推扰与耦合OU姿态噪声注入角速度及重力投影", "metric_or_tradeoff": "50Hz机载传感器可抗10连踢与足球撞击，仿真燕式100%且打滑降至76.44mm/s（均匀噪声162.63mm/s）", "source_url": "https://arxiv.org/abs/2505.07294"}]
---

<a id="digest-91c9fed04a1c282c"></a>
# Human Data EP05—Video：HUB

2025-11-06 · 清华大学 IIIS · HuB (arXiv:2505.07294) · 有来源缺口

[本地原件归档](../../../raw/91c9fed04a1c282cd0c8c7d536c109d5bac40519ef36678008dec7b98fdb5109) · 固定材料版本 `digest-material-91c9fed04a1c282cd0c8c7d536c109d5bac40519ef36678008dec7b98fdb5109@1` · [一手原站](https://arxiv.org/abs/2505.07294)

## 观点
- 观点：清华大学交叉信息研究院（IIIS）高阳团队提出 HuB 框架，通过四道物理纠偏提纯单目视频 SMPL 动作并改用局部本体感知与平衡塑形奖励，将 Unitree G1 极端单腿静态平衡真机成功率推升至 80%–100%，但仍属单动作特化策略且受限于单目视频遮挡提取瓶颈。
- 定义：HuB（Humanoid Balance，CoRL 2025 Oral，arXiv:2505.07294）是面向 23 自由度人形机器人的极端静态平衡强化学习控制框架，放弃全局里程计而依托纯本体 IMU 与平衡奖励实现高质心单腿稳控。
- 背景与归属：Human Data EP05 访谈围绕一作张彤（Tong Zhang）、郑博远、高阳及 UC Berkeley Koushil Sreenath 等人的论文展开，出处为 arXiv（https://arxiv.org/abs/2505.07294）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Extreme Balance Tasks. HuB enables humanoids to perform extreme quasi-stati…](assets/auto_pdf_91c9fed0_fig1.webp)
![原论文 p.4 · Figure 2: HuB Overview. To tackle the challenges of extreme balance tasks on humanoid…](assets/auto_pdf_91c9fed0_fig2.webp)
<!-- primary-visual-gallery:end -->

## 参考动作物理纠偏与平衡感知策略
- Reference Motion Refinement 针对固定机位健身、武术与体操互联网视频（用 WHAM 提取 SMPL）串联四道修正：SMPL-Initialized Retargeting 以欧拉角初始化梯度优化，避免零位姿在 Deep Squat 深蹲中卡死；Grounded Foot Correction 平移根部高度与平面偏移锚定支撑脚。
- 后两道纠偏为 COM Filtering（依据机器人 URDF 刚体参数剔除质心投影偏离支撑脚中心超 0.2 m 的非物理帧）与 Transition Stabilization（拉长双足与单足首尾稳态过渡时长以匹配真实保持期）。
- Balance-Aware Policy Learning 打破 H2O、OmniH2O、ExBody2、HumanPlus、PHC 与 TWIST 对全局轨迹的强锁死惩罚。
- 将追踪高斯半径放宽至 sigma = 0.6 m（消融涵盖 0.15 m、0.3 m、1.2 m），叠加质心投影奖励（COM-reward）、足地接触不一致惩罚（Contact Mismatch Penalty）与过近自碰撞惩罚（Close Feet Penalty）。
- 无里程计 Sim2Real 设计在教师与学生策略中全面移除外部 VIO 视觉里程计与全局位置观测，全部改用局部坐标系目标与纯本体感知；仿真以每 1 s 高频推搡（最高 0.5 m/s）替代 5 s 低频冲击，并注入以 IMU 为核心的耦合 Ornstein-Uhlenbeck（OU）欧拉角姿态噪声，真机仅凭 50 Hz 机载传感器即可完成 10 连踢与足球撞击自恢复。

## 仿真与真机实证及赛道定位
- 仿真基准（Table 1/8，100 次试验带推扰与 OU 噪声）显示：Swallow Balance（燕式平衡）HuB 达 100%（Epos 83.15 mm），而 H2O 与 OmniH2O 均 0%。
- Bruce Lee's Kick（李小龙侧踢）100% 对比 4%/3%；Ne Zha Pose（哪吒造型）与单腿站立均 97% 对比 0%。消融表明删除接触惩罚后燕式跌至 74%、侧踢跌至 62%，sigma 放宽至 1.2 m 则跌回 73%。
- 噪声与推扰消融（Table 9）证实：耦合 OU 噪声令燕式成功率 100% 且脚底打滑压至 76.44 mm/s（独立均匀噪声 98%、打滑 162.63 mm/s）；1 s 高频推扰 100% 优于 5 s 低频推扰 97% 与无推扰 90%。
- Unitree G1 真机实测（Table 2，每项 5 次）录得燕式平衡 4/5（80%，Epos-l 38.31 mm），侧踢、哪吒造型、单腿站立与深蹲均 5/5（100%，Epos-l 27.87–30.91 mm），同期 OmniH2O 前 4 项均 0/5。
- 本工作台推断，HuB 与 VideoMimic、GAE 及 SONIC 形成明确象限分工：其以重度参考纠偏换取准静态极限平衡上限，但 5 个招牌动作各自独立训练单策略（Single-Motion Policy），尚未打通多技能无感切换与通用移动底座。
- 赛道横向对照（对比 VideoMimic、GAE 与 SONIC）：VideoMimic 依托手持移动视频（MonST3R + 10% LAFAN）与 LiDAR Fast-lio2 高程图攻克上下楼与坐椅交互；GAE 融合万小时级动捕与视频构建 852M MoE 实时追踪器；SONIC 依托 611–700 小时高精度光学动捕打通 VR/VLA 多接口。
- 工程演进定位：相较上述路线，HuB 立足固定机位互联网视频与 Max Planck Institute 提出的 SMPL 参数模型，完全抛弃外部里程计与地形感知，在有限执行器与无足底力觉传感器条件下将准静态单腿平衡榨取至接近物理上限，但在连续奔跑、跨障与多动作无缝切换上尚不具备通用底座能力。

## 交叉核查与口径边界
- 本工作台核查确认，访谈中“99% 人类做不到”属修辞比喻，实则反映刚性平底脚掌缺少人类脚趾主动抓地与足底力觉反馈；真机每项仅测 5 次样本偏小。
- 论文与访谈均承认 WHAM 仅适用固定机位小位移视频，“叶问蹲”等大幅自遮挡动态动作在源头提取即失败，无法进入训练阶段。

---

## 原文摘录与一手信源存证

> Human Data系列围绕人体数据展开，我们前四期分别采访了基于人体动捕和人体视频数据做人形机器人全身运控相关的四篇论文，人体动捕遥操Human Data EP01-MoCap：TWIST，全身运控系统Human Data EP02— MoCap：GMT和Human Data EP03—MoCap：Exbody2，基于视频的全身运控系统Human Data EP04— Video：VideoMimic。
> — 原文摘录，PDF p.1；证据 `digest-material-91c9fed04a1c282cd0c8c7d536c109d5bac40519ef36678008dec7b98fdb5109-excerpt-1@1`

> Human Data第五期，我们采访了一篇非常有意思的工作——HuB: Learning Extreme Humanoid Balance，这篇工作探索了现有的人形机器人可以展示什么程度的极致平衡能力。与前面四期工作不同，HUB完全依托互联网人类视频数据来获取人体SMPL数据，以此来作为人形机器人运动控制训练的起点。
> — 原文摘录，PDF p.1；证据 `digest-material-91c9fed04a1c282cd0c8c7d536c109d5bac40519ef36678008dec7b98fdb5109-excerpt-2@1`

> HUB的两位一作分别是张彤和郑博远。张彤目前在清华叉院读博，导师是高阳，本科毕业于清华大学电子系。
> — 原文摘录，PDF p.1；证据 `digest-material-91c9fed04a1c282cd0c8c7d536c109d5bac40519ef36678008dec7b98fdb5109-excerpt-3@1`

一手材料：

- HuB: Learning Extreme Humanoid Balance · Tong Zhang et al. / arXiv · [原站](https://arxiv.org/abs/2505.07294) · [主体档案：Tong Zhang](../entities/people/Tong%20Zhang.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1lQ1T3fZEhukU-5ePWuaaVLsKZB96hkw0/view?usp=drivesdk)
  材料版本 `digest-material-1215f3047c36c850c33d8e4da1bf28225a0799a1a494cfa0237f9f2285611486@1`；获取方式 `http_pdf`。
  > Figure 1: Extreme Balance Tasks. HuB enables humanoids to perform extreme quasi-static balance tasks with high stability. — PDF p.1
  > Abstract: The human body demonstrates exceptional motor capabilities—such as standing steadily on one foot or performing a high kick with the leg raised over 1.5 meters—both requiring precise balance control. — PDF p.1

归属与范围：完成论文一手核对（arXiv:2505.07294v2，项目页 hub-robot.github.io 确认CoRL 2025 Oral）：仿真与Unitree G1真机Table 1/2实证支持HuB在燕式平衡（80%，4/5）、李小龙侧踢（100%，5/5）等准静态高质心任务上对H2O/OmniH2O的显著突破，耦合OU噪声与高频推扰消融扎实；同时核出单动作单策略分化、固定机位偏置及高遮挡动作WHAM提取失败等硬限制，“超越99%人类”按未验证修辞处理。

来源缺口：

- `pending_verification`：访谈中“单腿平衡能力超过99%人类”的口头表述属于研究者主观类比修辞，论文未设置人类受试者生理对比基准。
- `pending_verification`：HuB真机评估每项动作仅汇报5次实验（Table 2）且5个展示技能分别对应独立训练的单任务策略，同一套权重统合几十种日常移动平衡动作以及高动态遮挡动作（如叶问蹲）的能力尚未得到验证。

[返回赛道总览](../赛道总览.md#digest-91c9fed04a1c282c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
