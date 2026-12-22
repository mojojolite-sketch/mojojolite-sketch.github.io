---
title: "Robotic Offline RL from Internet Videos via Value-Function Pre-Training"
type: blog_digest
sector: "具身智能"
source: "arXiv:2309.13041 · Robotic Offline RL from Internet"
published_at: "2023-09-22"
raw_sha256: "c3edece6e7eb7d2c3dd3ea915c11aa500ac7f0a9105ac1ef5cb33563f569c837"
material_version: "digest-material-c3edece6e7eb7d2c3dd3ea915c11aa500ac7f0a9105ac1ef5cb33563f569c837@1"
origin_url: "https://arxiv.org/abs/2309.13041v1"
trigger_source: "UC Berkeley BAIR & Google DeepMind"
trigger_url: "https://arxiv.org/abs/2309.13041v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
secondary_topics: ["数据采集与数据基建"]
topic_confidence: 0.6904
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "V-PTR", "entity": "UC Berkeley BAIR / Google DeepMind", "mechanism": "在 400 万条 Ego4D 人类第一人称无动作视频上用 TD-Learning 预训练意图条件价值函数（ICVF，BatchNorm 换 GroupNorm），再以 15 万条 Bridge 机器人数据用 CQL 桥接。", "metric_or_tradeoff": "干扰物测试成功率 41.7%（vs 无视频 PTR 2.1%），语言条件任务 61.1%；对相机视角与工作台高度偏移高度敏感。", "source_url": "https://arxiv.org/abs/2309.13041v1"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "V-PTR WidowX 250 Eval", "entity": "UC Berkeley BAIR / Google DeepMind", "mechanism": "在 6-DoF WidowX 250 玩具厨房桌面评估初始位姿变化、未见干扰物、未见物体泛化及 10–44 条低样本微调，并用 SARSA 误差校验特征基平滑度。", "metric_or_tradeoff": "初始位姿变化 50.0%（24/48）、新物体泛化 33.3%（3/9），每条件仅测 9–12 次试验且样本局限于低自由度桌面抓取。", "source_url": "https://arxiv.org/abs/2309.13041v1"}]
---

<a id="digest-c3edece6e7eb7d2c"></a>
# Robotic Offline RL from Internet Videos via Value-Function Pre-Training

2023-09-22 · arXiv:2309.13041 · Robotic Offline RL from Internet · 有来源缺口

[本地原件归档](../../../raw/c3edece6e7eb7d2c3dd3ea915c11aa500ac7f0a9105ac1ef5cb33563f569c837) · 固定材料版本 `digest-material-c3edece6e7eb7d2c3dd3ea915c11aa500ac7f0a9105ac1ef5cb33563f569c837@1` · [一手原站](https://arxiv.org/abs/2309.13041v1)

## 观点
- 观点：==V-PTR以无动作视频TD价值预训练对齐Offline RL，WidowX抗干扰成功率达41.7%（为PTR的20倍）==；但仍对视角与高度偏移敏感。
- 定义：UC Berkeley与DeepMind提出的三阶段机器人离线RL预训练框架，以意图条件价值函数桥接人类视频与真机控制。
- 背景与归属：Bhateja、Levine、Kumar等发arXiv:2309.13041v1，学术方法论研究无商业售卖。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Video pre-training for robots (V-PTR) pre-trains by learning value function…](assets/auto_pdf_c3edece6_fig1.webp)
![原论文 p.4 · Figure 2: Network architecture. V-PTR first pre-trains image representations by train…](assets/auto_pdf_c3edece6_fig2.webp)
![原论文 p.6 · Figure 3: Examples of setup and successful rollouts for complex tasks. We utilize the…](assets/auto_pdf_c3edece6_fig3.webp)
![原论文 p.7 · Figure 4: Visualizing qualitative performance of V-PTR and VIP. Here we show rollouts…](assets/auto_pdf_c3edece6_fig4.webp)
![原论文 p.8 · Figure 5: Examples of areas swept by VIP (Ma et al., 2022) (top) and V-PTR (bottom) m…](assets/auto_pdf_c3edece6_fig5.webp)
![原论文 p.9 · Figure 6: Visualizing the learned values 𝑉(𝐬𝑡) w.r.t. time-step 𝑡on rollouts from tra…](assets/auto_pdf_c3edece6_fig6.webp)
![原论文 p.10 · Figure 7: Grad-CAM visuals superimposed on frames from robot data. Regions highlight…](assets/auto_pdf_c3edece6_fig7.webp)
![原论文 p.10 · Figure 8: Simulation results. Percentage improvement in success rates of V-PTR over…](assets/auto_pdf_c3edece6_fig8.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
大规模Internet（互联网）第一人称人类视频（如Ego4D）富含操作意图与物理动态，却缺乏动作与奖励标注，与依赖状态-动作-奖励四元组的Robotic Offline RL（机器人离线强化学习，简称Offline RL，指不与环境在线交互而仅凭历史轨迹优化策略的方法）存在类型错配。主流基线各有短板：

- 视觉自监督与重构基线（R3M / MVP + BC）：先做Video Pre-Training（视频预训练，指从无动作视频提取通用视觉表征的Pre-training阶段）再冻结特征接行为克隆，仅学像素外观而缺长期功能语义，遇干扰物即塌陷。
- 对比价值基线（VIP，Value-Implicit Pre-Training）：采用时间对比目标服务下游奖励塑形，与下游时序差分（TD）价值迭代失配，且标准ResNet-50的BatchNorm在离线Q更新中极易发散。
- 纯机器人基线（PTR，Pre-Training for Robots，指仅用多任务真机轨迹做离线RL预训练的方法）：动作空间对齐良好，但真机场景覆盖窄，遇未见干扰物迅速失灵。
- 新方案切入点与代价转换：V-PTR放弃重构与对比目标，阶段一改用TD学习训练ICVF（Intent-Conditioned Value Function，意图条件价值函数，评估代理追求意图z时抵达目标g的期望回报）；代价是须将ResNetv2-50全部BatchNorm改为GroupNorm防发散，且阶段二仍绑定同构型真机数据。

## 三阶段价值预训练与保守 Q 桥接架构
V-PTR按“学长期功能结果 → 对齐真机动作 → 适应新任务”分三阶段（Details见Section 4与Appendix A/B）：

- 阶段一（Ego4D无动作ICVF）：在400万条Ego4D视频转移（10–150帧、224×224）上，用GroupNorm版ResNetv2-50接三路MLP头拟合V(s,g,z)=φ(f(s))^T T(f(z)) ψ(f(g))，借Google Cloud TPU跑200万步（batch 64，lr 1e-4余弦退火，加随机裁剪与色彩抖动）。
- 阶段二（Multi-task Robot Pre-Training桥接）：针对Ego4D第一人称与Bridge（15万条WidowX肩部视角玩具厨房轨迹）视角鸿沟，用阶段一编码器初始化CQL（Conservative Q-Learning，惩罚分布外动作防高估的保守Q学习）策略Network与双Q-function（Q价值函数，评估状态-动作对长期折现回报），在排除测试场景的数据上训练20万步。
- 阶段三（分层微调与语言扩展）：新任务仅采10–44条Oculus Quest遥操作示范（4主任务共218条），以分层混合采样（目标占比τ=0.1、多任务0.9；仿真τ=0.7，α=5）联合CQL微调，并用GRIF语言编码器替换one-hot任务编号以响应自然语言指令。

- 人类视频无动作标注且自监督特征易受背景干扰 → 改用无动作TD训练ICVF并将ResNetv2-50全换GroupNorm后接Bridge CQL桥接 → ==WidowX抗未见干扰物成功率达41.7%（为PTR的20倍），Grad-CAM聚焦夹爪与目标物==（失效边界：相机视角或桌面高度偏离Bridge肩部设定时，阶段二桥接收益快速衰减）。

## WidowX 真机定量实证与诊断边界
在Real-world（真实世界）6-DoF WidowX 250机械臂（128×128固定侧视相机，每条件12局、新物体9局）与PyBullet仿真中，论文围绕三类Scenario（测试场景）开展Comparisons（对照评测）：

| 评测基准与Scenario | V-PTR (Ours) | 主要对照基线表现 | 机理诊断与边界复核 |
| --- | --- | --- | --- |
| 表1 Scenario 1：初始位姿变化（4任务48局） | 24/48 (50.0%) | 无阶段二 7/48；MVP+BC 6/48；PTR 5/48；VIP+CQL 2/48 | R3M+BC与冻结VIP+CQL均0/48；放刀入锅仅V-PTR成功（6/12），展露抓前重调朝向能力 |
| 表1 Scenario 2：未见干扰物（4任务48局） | 20/48 (41.7%) | 无阶段二 6/48；MVP+BC 5/48；VIP+CQL 4/48；PTR 1/48 | 全员掉点下仍为PTR的20倍；Grad-CAM证实PTR与VIP注意力分散至背景桌面 |
| 表1 Scenario 3：未见新物体（9局） | 3/9 (33.3%) | 无阶段二 3/9；VIP+CQL 3/9；PTR 1/9；R3M/MVP均0/9 | 陌生几何物体整体偏低（冰淇淋0/3），但封闭形式SARSA价值拟合误差最小 |
| 表2复杂技能与表3语言指令（6任务72局） | 语言版 44/72 (61.1%)；One-hot 35/72 | PTR语言版 21/72 (29.2%)；BC语言版 8/72 (11.1%) | 开微波炉（5/12胜0/12）与扫豆子（6/12胜2/12）领先；极低样本10条仍25/72胜PTR 9/72 |

- 诊断实验印证价值平滑性：含干扰物轨迹中，PTR与VIP学出的价值曲线剧烈震荡且非单调，而V-PTR特征基从t=0至t=30保持单调上升；PyBullet仿真（1,500条轨迹，scripted成功率30%）亦显示除单一未见容器外，V-PTR在未见物体与干扰物轴上均稳定领先PTR。
- 历史演进与样本局限：本工作台核查显示，全论文获NSF（美国国家科学基金会）与ONR N00014-21-1-2838资助，真机测试每条件仅9–12局且局限于玩具厨房单臂桌面；本工作台推断，V-PTR确立了2023年“用TD价值预训练榨干人类视频”的方法论标杆，但41%–61%绝对成功率与强视角依赖决定其仅适合作表征初始化底座。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Pre-training on Internet data has proven to be a key ingredient for broad generalization in many modern ML systems. What would it take to enable such capabilities in robotic reinforcement learning (RL)?
> — 原文摘录，文字段落 1；证据 `digest-material-c3edece6e7eb7d2c3dd3ea915c11aa500ac7f0a9105ac1ef5cb33563f569c837-excerpt-1@1`

一手材料：

- Robotic Offline RL from Internet Videos via Value-Function Pre-Training · UC Berkeley BAIR & Google DeepMind · [原站](https://arxiv.org/abs/2309.13041v1) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d19340d17e8bc18d49956e8df8b449a6b8aabb3be106ec9a8a01947295d5f027)
  材料版本 `digest-material-d19340d17e8bc18d49956e8df8b449a6b8aabb3be106ec9a8a01947295d5f027@1`；获取方式 `arxiv_html_full_text`。
  > \[div\] Abstract Pre-training on Internet data has proven to be a key ingredient for broad generalization in many modern ML systems. What would it take to enable such capabilities in robotic reinforcement learning (RL)? — 原文提取
  > \[p\] Pre-training on Internet data has proven to be a key ingredient for broad generalization in many modern ML systems. What would it take to enable such capabilities in robotic reinforcement learning (RL)? — 原文提取

归属与范围：V-PTR（arXiv:2309.13041v1）先在 Ego4D 400 万条人类第一人称视频上通过 TD-Learning 训练意图条件价值函数（ICVF），再于 Bridge 15 万条多任务机器人数据上以 CQL 桥接并微调 WidowX 250 真机任务，在含干扰物场景取得 20/48 成功率及语言条件 44/72 成功率，显著优于 R3M、MVP、VIP 与无视频 PTR。

来源缺口：

- `not_disclosed`：论文第 6 节明确提示当前架构对工作台高度、相机视角与机器人构型变化仍高度敏感；原文评估集中在 WidowX 250 单臂玩具厨房桌面，未提供跨更高自由度双臂平台或工业柔性操作场景的实测基准。 [线索](https://arxiv.org/abs/2309.13041v1)

[返回赛道总览](../赛道总览.md#digest-c3edece6e7eb7d2c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
