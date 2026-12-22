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
- 观点：==HuB经四道视频纠偏与局部本体平衡奖励，将Unitree G1单腿平衡真机成功率推至80%–100%==；属单动作策略。
- 定义：HuB（Humanoid Balance）是弃用全局里程计、仅靠本体IMU实现23自由度人形极限平衡的框架。
- 背景与归属：清华IIIS高阳团队联合UC Berkeley发布于CoRL 2025（Conference，arXiv:2505.07294）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Extreme Balance Tasks. HuB enables humanoids to perform extreme quasi-stati…](assets/auto_pdf_91c9fed0_fig1.webp)
![原论文 p.4 · Figure 2: HuB Overview. To tackle the challenges of extreme balance tasks on humanoid…](assets/auto_pdf_91c9fed0_fig2.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架
Human Data EP05访谈聚焦一个长期被低估的具身难题：为何现有全身运动追踪器（如H2O即早期人机同步遥操基线、OmniH2O即其全向扩展版本，以及ExBody2、HumanPlus、PHC、TWIST）在慢走或挥手上表现尚可，一旦进入高质心单腿Balance Tasks（平衡类高难姿态任务，如武术侧踢与瑜伽燕式）便在真机几乎全军覆没。关键矛盾在于两处：单目互联网视频经WHAM提取的SMPL动作充满浮空、滑步与质心越界伪影；同时过往Reinforcement Learning（强化学习）强锁死全局位置追踪并依赖外部VIO（视觉惯性里程计），一旦真机发生微小打滑便因强拉回全局坐标而失衡倒地。

- 四道参考动作物理纠偏：以SMPL-Initialized Retargeting防深蹲卡死，Grounded Foot Correction锚定支撑脚，COM Filtering依URDF剔除质心（Center of Mass）偏离超0.2米伪影，并用Transition Stabilization拉长首尾稳态过渡。
- 局部无里程计Balance-Aware策略：在教师与学生PPO策略中彻底移除外部VIO与全局位置观测，全部改用局部坐标系目标与纯本体IMU感知，真机仅凭50 Hz机载传感器即可完成10连踢与足球撞击自恢复。
- 平衡感知Shaping Reward（塑形奖励，通过精细化中间激励引导策略学习稳定姿态）：将追踪高斯半径由过紧阈值放宽至sigma=0.6 m，叠加质心投影奖励（COM-reward）、Contact Mismatch（足地接触不一致，即仿真支撑脚与参考动作触地状态错配的Mismatch惩罚）及过近自碰撞惩罚（Close Feet Penalty）。

## 仿真消融、真机实测与赛道象限
为拉满Sim-to-real（仿真到真机）Transfer（迁移）的Stability（抗扰稳定性），仿真训练引入两项关键抗扰机制：将传统每5秒一次的低频推搡加密为每1秒一次高频Perturbation（外力推扰，最高0.5 m/s，复数Perturbations指多向随机冲击），并向IMU姿态注入耦合Ornstein-Uhlenbeck（OU）欧拉角漂移噪声，逼迫策略学会用脚踝微调与上身摆动动态保衡。

- 单目视频伪影加全局强锁死 → 四道纠偏、放宽sigma=0.6 m与高频推扰加OU噪声 → ==仿真Swallow Balance与Bruce Lee侧踢均达100%，对比H2O/OmniH2O的0%–4%==（Swallow即燕式单腿伸展；失效边界：sigma=1.2 m跌至73%，去接触惩罚燕式74%/侧踢62%）。
- 仿真Ablation（消融，Table 1/8/9，100次带推扰测试）：哪吒造型与单腿站立均达97%（对比基线0%）；耦合OU噪声使燕式成功率100%且脚底打滑压至76.44 mm/s（独立均匀噪声98%、打滑162.63 mm/s）；1秒高频推扰（100%）优于5秒低频（97%）与无推扰（90%）。
- Unitree G1真机实测（Table 2，每项5次）：燕式平衡4/5（80%，局部位置误差38.31 mm），侧踢、哪吒造型、单腿站立与深蹲均5/5（100%，误差27.87–30.91 mm）；同期OmniH2O前4项全为0/5。
- 赛道象限对照：相较VideoMimic（手持移动视频+LiDAR高程图攻克上下楼）、GAE（万小时数据852M MoE追踪）与SONIC（611–700小时光学动捕多接口），HuB立足固定机位互联网视频，在无足底力觉与无里程计下把准静态Balance（静态平衡）压榨至物理极限，但5项动作各自独立训练单策略，尚未打通多技能切换与连续移动底座。

## 交叉核查与口径边界
- 本工作台核查确认，访谈中“99%人类做不到”属修辞表达，工程本质是人形机器人刚性平底脚掌缺少人类脚趾主动抓地与足底力觉反馈；此外真机每项仅测5次，统计置信区间偏宽。
- 论文与访谈均承认WHAM仅适用固定机位小位移视频，“叶问蹲”等大幅自遮挡动态动作在源头提取即失败；本工作台推断，若需迈向通用全身移动控制，HuB须从单动作策略扩展至多技能统一底座并补足动态步态切换。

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
