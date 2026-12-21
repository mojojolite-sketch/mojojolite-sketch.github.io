---
title: "Dyna-2.1: A Physical Agent for End-to-End Workflows"
type: blog_digest
sector: "具身智能"
source: "Dyna Robotics"
published_at: "2026-09-29"
raw_sha256: "a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376"
material_version: "digest-material-a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376@1"
origin_url: "https://www.dyna.co/dyna-2.1"
trigger_source: "Dyna Robotics"
trigger_url: "https://www.dyna.co/dyna-2.1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.7623
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Dyna-2.1", "entity": "Dyna Robotics", "mechanism": "拆分为慢时钟 VLM 文本记忆编排器、Dyna-2 世界动作模型、统一任务空间接口 URR 与 100 Hz 过阻尼 RL 全身控制器四层独立时钟架构", "metric_or_tradeoff": "一镜到底完成约 79 步、1 小时酒店洗衣非线性工作流（含 13 个决策点），但未公开重复测试分母与 METR 50% 时长指标", "source_url": "https://www.dyna.co/dyna-2.1"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Taku 半人形本体", "entity": "Dyna Robotics", "mechanism": "采用成年人体尺度上半身、可折叠升降下身、四轮独立转向底盘与双 7-DoF 低减速比行星执行器手臂，砍掉双足腿部以降低平衡耦合代价", "metric_or_tradeoff": "降低硬件 BOM 与跌倒失效面并保留人类尺度遥操映射，但纯视觉 URR 缺乏指尖触觉与力反馈", "source_url": "https://www.dyna.co/dyna-2.1"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "URR + 100 Hz 过阻尼 RL 控制器", "entity": "Dyna Robotics", "mechanism": "基于统一任务空间位姿接口 URR，在 NVIDIA Isaac Lab 对连杆质量、摩擦、阻尼与延时进行域随机化并行训练无超调过阻尼全身控制器", "metric_or_tradeoff": "硬件机械改款仅需仿真重训控制器而零消耗真机采集，过阻尼约束避免自回归帧抖动放大", "source_url": "https://www.dyna.co/dyna-2.1"}]
---

<a id="digest-a912e3f5d3256c4f"></a>
# Dyna-2.1: A Physical Agent for End-to-End Workflows

2026-09-29 · Dyna Robotics · 有来源缺口

[本地原件归档](../../../raw/a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376) · 固定材料版本 `digest-material-a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376@1` · [一手原站](https://www.dyna.co/dyna-2.1)

## 观点
- 观点：面对 2026–2028 年商业室内岗位替代，Dyna Robotics 的 Dyna-2.1 用「四轮可折叠半人形 Taku + URR 任务空间解耦 + 过阻尼 100 Hz RL 底层控制 + 慢时钟 VLM 文本记忆」给出比全双足端到端 VLA 更务实的工程解，硬件改款免重采闭环是真护城河；但 1 小时洗衣演示仍缺大样本通过率分母与 50% 时间视界实测。
- 定义：面向多工位小时级非线性岗位的四层解耦物理智能体架构，配套轮式半人形 Taku，借统一任务空间 URR 连接 Dyna-2（WAM）与仿真重训全身控制器。
- 背景与归属：Dyna Robotics 官方博客（2026-09-29，Ling Li、Ming Qin、Chet Bhateja），紧随 2026-08 鼎泰丰部署公告（指引 2027H1 部署数百台），论证酒店洗衣与服务器维护 ROI。

## 商业岗位切换与 79 步复利悬崖

前代 Dyna-1 虽能连续 24 小时叠餐巾，仍需人工「保姆」补料与清堆。商业客户采购的是连续数小时异步交接的完整岗位，须跨越串联复利悬崖：完整酒店洗衣循环串联约 79 步，即便单步成功率达 95.0%，无恢复机制下整轮成功率仅 1.74%（0.95^79；单步 99.0% 仅 45.2%，99.9% 方达 92.4%）。决定无人值守门槛的是误差恢复技能（被拨乱旋钮或拉脱夹爪后自主重抓）及在 13 个条件决策节点追踪洗烘机异步到期等隐状态。

## Taku 硬件、URR 接口与三层时钟解耦

| 架构层级 | 工程方案 | 解决的旧范式痛点 |
| --- | --- | --- |
| 本体硬件（Taku） | 成人等身比例上半身、可折叠升降下身、四轮独立转向底盘、双 7-DoF 低减速比行星执行器臂 | 规避双足平衡失稳面，行星减速器换取近人速度与耐冲击力控裕度，同时保留人手视频同构尺度 |
| 中间接口（URR） | 仅在局部一致坐标系编码腕、肘、胸与底盘投影位姿，统一吞吐遥操、UMI 与 Egocentric-100K | 避开 OmniH2O、SONIC 等关节空间重定向把指尖拉离接触物体的误差 |
| 底层控制（100 Hz RL） | 在 NVIDIA Isaac Lab 仿真中重训全身控制器，辅以控制器提示词适配动力学差异 | 硬件改款只需重训仿真控制器，上层策略免重采；引用《Tune to Learn》（arXiv:2604.02523），15 cm 阶跃坚持过阻尼无超调防误差放大 |
| 高层编排（慢时钟 VLM） | Orchestrator 将持续视觉巡检压缩为纯文本长程记忆（各机开关状态、已叠计数） | 与 Physical Intelligence π0.7 + MEM 同构，用百 Token 级文本账本避开视频上下文平方膨胀 |

## 交叉核查与口径边界

- 本工作台核查前作 Dyna-2 原文（Fig. 14）：博客引用的 87% 对 46% 跨站验收对比，实为消耗相同室内真机后训练预算后的固定桌面叠巾成绩，不代表 Taku 全身移动洗衣无需真机即可 87% 零样本落地。
- 指标缺口：全文提及 METR 50% 任务时间视界指标，但未公开 1 小时洗衣录像的测试轮次分母、实测 50% 视界数值及重试对每小时产能的稀释比。
- 本工作台推断：半人形轮式加仿真底层 RL 与文本记忆账本是 2026–2027 年商业交付性价比极高的切分方式，放量仍待第三方多轮次现场稼动率验证。

---

## 原文摘录与一手信源存证

> To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention.
> — 原文摘录，文字段落 1；证据 `digest-material-a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376-excerpt-1@2`

> Dyna-2.1: The first physical agent to automate an end-to-end workflow—one hour, uncut.
> — 原文摘录，文字段落 2；证据 `digest-material-a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376-excerpt-2@2`

> A whole-body controller, trained with reinforcement learning in simulation, turns task-space target trajectories for the wrists, elbows, chest and footprint (the Unified Robot Representation, URR; Section 3.1.1) into joint targets and wheel velocities at 100 Hz.
> — 原文摘录，文字段落 3；证据 `digest-material-a912e3f5d3256c4fea89b39f9ea55b4bd985ce888d4f43a76eed7ca140453376-excerpt-3@2`

一手材料：

- Dyna-2.1: A Physical Agent for End-to-End Workflows · Dyna Robotics · [原站](https://www.dyna.co/dyna-2.1) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk)
  材料版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`；获取方式 `http_full_text_snapshot`。
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取
  > Dyna-2.1: The first physical agent to automate an end-to-end workflow—one hour, uncut. — 原文提取

归属与范围：完成 Dyna-2.1 官方一手技术文章与 Dyna-2/部署博客交叉取证；拆解 Taku 去双足半人形取舍、URR 任务空间界面、100 Hz 过阻尼 RL 控制（对比 SONIC 与 Tune to Learn）及 VLM 文本记忆三时钟架构（对比 Physical Intelligence π0.7+MEM），并明确标出 87% 口径边界与一小时演示分母缺失缺口。

来源缺口：

- `not_disclosed`：全文展示 Taku 完成约 79 步、耗时 1 小时的一镜到底酒店洗衣闭环及服务器维护、冰箱取饮演示，但未公开重复试跑总轮次、成功分母、METR 50% 任务完成时间视界实测值、故障恢复耗时占比及平均无故障间隔（MTBF）。
- `not_disclosed`：Taku 半人形本体与低减速比行星执行器（双 7-DoF 手臂、折叠下身、四轮可转向底盘）的单机 BOM 成本、有效载荷、峰值关节扭矩、连续作业续航及跨硬件代次微调耗时尚未公开披露。
- `pending_verification`：正文引用 87% 对 46% 客户验收零样本对比实测源自 Dyna-2 固定桌面双臂工位（等量室内真机后训练后在未见站点评测），并非 Taku 全身移动洗衣场景零样本通过率；Taku 在真实商用洗衣房跨店复制的一次交付通过率仍待独立验证。

[返回赛道总览](../赛道总览.md#digest-a912e3f5d3256c4f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
