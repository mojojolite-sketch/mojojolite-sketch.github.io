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

- 观点：对于 2026–2028 年商业室内岗位替代，Dyna Robotics 的 Dyna-2.1 以“四轮可折叠半人形 Taku + URR 任务空间解耦 + 过阻尼 100 Hz RL 底层控制 + 慢时钟 VLM 文本记忆”构筑了比全双足端到端 VLA 更务实的工程解，其真正护城河在于硬件改款免重采的数据复用闭环，但 1 小时洗衣演示仍缺少大样本现场通过率分母与 50% 时间视界实测。
- 定义：Dyna-2.1 是面向多工位小时级非线性岗位的四层解耦物理智能体架构，配套半人形轮式机器人 Taku，通过统一任务空间接口 URR 承接百万小时人类视频预训练模型 Dyna-2（WAM）与仿真重训全身控制器。
- 背景与归属：出自 Dyna Robotics 官方研究博客（2026-09-29，出镜成员 Ling Li、Ming Qin、Chet Bhateja），紧随其 2026 年 5 月质疑双足工业收入文与 8 月鼎泰丰部署公告（指引 2027H1 部署数百台），意在论证酒店洗衣与数据中心服务器维护（server servicing）的商业 ROI。

## 从单任务保姆瓶颈到 79 步复利悬崖

- 客户采购岗位而非动作：前代 Dyna-1 虽能连续 24 小时叠餐巾，但现场仍需人工“机器人保姆”补料与清堆。商业客户买单的是连续数小时异步交接的完整岗位，须同时打通多米工作空间覆盖、低成本可教性与非线性条件推理。
- 串联复利与自主恢复决定无人值守：完整酒店洗衣循环串联约 79 步，即使单步成功率达 95.0%，无恢复前提下整轮成功率仅 1.74%（0.95^79；单步 99.0% 才达 45.2%，99.9% 达 92.4%）。因此决定商用门槛的是误差恢复技能（如被人为拨乱旋钮或拉脱夹爪后自主重抓）及在 13 个条件决策节点追踪洗烘机异步到期等不可见隐状态。

## Taku 硬件、URR 接口与三层时钟解耦

- 保留人体上肢同构、砍掉双足代价：Taku 采用成人等身比例上半身、可折叠升降下身、四轮独立转向底盘与双 7-DoF 低减速比行星执行器臂（替代谐波减速器以换取近人速度与耐冲击力控裕度），既免去双足平衡失稳面，又使第一视角人类视频与动捕轨迹无需剧烈尺度缩放。
- URR 任务空间与硬件改款解耦：不同于 OmniH2O、SONIC 等面向双足关节空间的运动重定向（易将指尖拉离接触物体），URR 仅在局部一致坐标系编码腕、肘、胸与底盘投影位姿，统一吞吐遥操作、UMI 手持夹爪及 Egocentric-100K 人类视频。
- 底层 100 Hz 控制器完全在 NVIDIA Isaac Lab 仿真中用 RL 重训，Taku 机械改款时仅重训仿真控制器而上层策略免重采，并辅以控制器提示词适配动力学差异。
- 过阻尼无超调与慢时钟文本账本：引用《Tune to Learn》（arXiv:2604.02523），15 cm 阶跃响应严禁欠阻尼超调震荡以防自回归误差放大。高层低频 VLM 编排器（Orchestrator）则将持续视觉巡检压缩为纯文本长程记忆（各机开关状态、已叠毛巾计数），与 Physical Intelligence π0.7 + MEM 殊途同归地用百 Token 级文本账本避开视频上下文平方膨胀。

## 交叉核查与口径边界

- 本工作台核查前作 Dyna-2 原文（Fig. 14）：博客中 Dyna-2 相对 Dyna-1 的 87% vs 46% 跨站验收对比，实为消耗相同室内真机后训练预算后的固定桌面叠巾成绩，并非 Taku 全身移动洗衣无需真机即可 87% 零样本落地。
- 全文虽引用 METR 50% 任务时间视界指标，却未公布 1 小时洗衣录像的测试总轮次分母、50% 视界实测值及恢复重试对每小时产出效率的稀释比。
- 本工作台推断：半人形轮式 + 仿真底层 RL + 文本记忆账本是 2026–2027 年商业交付性价比最高的切分方式，但商业放量仍需第三方多轮次现场稼动率背书。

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
