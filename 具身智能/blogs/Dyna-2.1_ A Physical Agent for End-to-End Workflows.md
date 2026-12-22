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

- 观点：==Dyna-2.1 以半人形轮式 Taku、URR 任务空间解耦与仿真 RL 底层控制，构筑比全双足端到端 VLA 更务实的室内岗位闭环==；硬件改款免重采才是真实壁垒，但 1 小时洗衣演示仍缺多轮分母。
- 定义：面向多工位小时级非线性岗位的四层解耦物理智能体，以统一接口承接百万小时人类视频预训练。
- 背景与归属：Dyna Robotics 官方研究博客（2026-09-29），主推酒店洗衣与服务器维护商业落地。

## 旧范式痛点与工程基线对照

商业客户采购的是能异步交接整班次的岗位，不会只为单个动作买单。前代静态模型 Dyna-1（指 Dyna Robotics 2025 年发布、可连续 24 小时叠餐巾但依赖人工补料清堆的定点操作模型）暴露出“机器人保姆”瓶颈：一旦缺料或成堆，流水线即刻停摆。

- 79 步串联复利悬崖：完整酒店洗衣循环串联约 79 步，若无自主恢复，即便单步成功率达 95.0%，整轮完工率也仅 1.74%（0.95^79；单步 99.0% 仅 45.2%，99.9% 才达 92.4%）。此外作业呈非线性，洗烘机异步到期包含 13 个条件决策点，构成完整的洗衣房工作流 Room Workflow（指跨越洗衣机、烘干机、叠衣台与高低货架多工位的非线性小时级作业流）。
- 双足关节重定向失真：OmniH2O、SONIC 等主流双足路线在追踪前先把人体动作拟合到机器人关节空间，易将指尖拉离接触物体，导致视频画面与动作标签冲突；且硬件一旦改款，旧遥操数据即刻折旧。

多工位长程岗位叠加 79 步复利衰减与硬件高频迭代 → 单一端到端动作模型与双足关节重定向陷入数据重采与失稳陷阱 → ==Dyna-2.1 以全栈分层切入，定点新站部署周期由数周压至 3 天==（失效边界：3 天达标仅在定点叠衣部署验证，多工位移动洗衣尚未披露现场达标周期）。

## 全栈架构：Taku 硬件、URR 接口与三层时钟

团队（出镜成员 Ling Li、负责推理架构的 Ming Qin，即秦明，及语言跟随负责人 Chet Bhateja，即切特·巴特贾）按全栈协同思路推进 Full Stack（指从本体机电、底层控制到高层编排联合设计的全栈机器人工程路径），关键载体为半人形机器 Taku Robot（指 Dyna 自研的四轮可折叠半人形本体，命名取自日语 Japanese，即日本语词汇 Takumi“匠”，意为工匠）。

- 舍双足保上肢同构：Taku 保留成人比例上半身、可折叠升降下身与四轮独立转向底盘，双臂采用 7 自由度低减速比行星执行器替代传统谐波减速器以换取近人速度与耐冲击裕度，兼顾服务器插拔（server servicing）与取饮料等灵巧移动作业。
- 统一任务空间接口：遵循“用最便宜的数据教技能”原则 Cheapest Data That Teaches（指优先用廉价人类视频与仿真替代昂贵真机遥操的数据经济学原则），提出统一接口 Unified Robot Representation（指仅在局部一致坐标系编码腕、肘、胸与底盘投影位姿、与本体无关的统一机器人表征 URR）。
- 仿真重训实现改款免重采：遥操作、UMI 夹爪与 Egocentric-100K 百万小时人类视频均转入 URR 预训练 Dyna-2 世界动作模型；底层 100 Hz 全身控制器则在 NVIDIA Isaac Lab 仿真中用强化学习重训，本体改款只需仿真重训控制器并辅以元数据提示词与异步前瞻指令，上层策略免重采。
- 过阻尼无超调控制：参照《Tune to Learn》（arXiv:2604.02523），15 cm 阶跃响应严禁欠阻尼超调震荡以防自回归误差放大，配合自主重抓应对人工拨乱旋钮或拉脱夹爪等干扰。
- 慢时钟文本记忆账本：高层低频视觉语言编排器 Orchestrator（指慢时钟运行、负责全局状态追踪与分支决策的高层 VLM 调度模块）将持续视觉巡检压缩为纯文本长程账本（各机开关、已叠毛巾数），像 Physical Intelligence π0.7 + MEM 一样避开视频上下文平方膨胀。

URR 任务空间隔离本体动力学，过阻尼仿真 RL 吸收改款与误差，慢时钟文本账本追踪 13 个隐状态 → 历史数据跨代复用且误差可逐段恢复 → ==实现业界首段 1 小时无剪辑酒店洗衣全流程自主运行==（失效边界：目前仅展示单段 1 小时录像，未公布批量班次稼动率）。

## 交叉核查与口径边界

- 本工作台核查前作 Dyna-2（Fig. 14）：博客所述 Dyna-2 相对 Dyna-1 跨站验收 87% 对 46%，实为消耗相同真机后训练预算后的定点叠衣成绩，属定点迁移口径，不可直接等同于 Taku 移动洗衣零样本 87% 落地。
- 评测分母缺失：文末虽引 METR 50% 任务时间视界指标，但未公开 1 小时洗衣测试总轮次、50% 视界实测值及重试对每小时产出的稀释比；公司 2026-08 鼎泰丰公告指引 2027H1 部署数百台，仍需第三方现场稼动率验证。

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
