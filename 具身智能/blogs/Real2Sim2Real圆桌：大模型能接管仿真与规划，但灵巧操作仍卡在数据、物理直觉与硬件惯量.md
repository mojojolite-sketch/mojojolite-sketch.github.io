---
title: "Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量"
type: blog_digest
sector: "具身智能"
source: "Origami Robotics (Dexterity Night in SF)"
published_at: "2026-12-01"
raw_sha256: "8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812"
material_version: "digest-material-8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812@1"
origin_url: "https://www.youtube.com/watch?v=MGs3DC7nwNM"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/cKVX8h_XdvXKuvrYNgw58w"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["模型与策略架构", "仿真与评测基准"]
topic_confidence: 0.3349
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "Origami Flow & S1", "entity": "Origami Robotics", "mechanism": "S1 手套以 20 关节编码器+指尖/掌心压力+腕部全局快门相机采集闭塞可追踪示教，配对 Flow 手的液冷低减速比直驱、可反向驱动与电机电流力反馈，降低人手—机械手本体鸿沟与反射惯量。", "metric_or_tradeoff": "直驱可反向驱动利于 Sim2Real 容错柔顺性，但持续抓取重物时缺乏四连杆/自锁结构，电机发热与持重能耗负担上升。", "source_url": "https://www.origami-robotics.com/flow"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Do as I Do", "entity": "BAIR (Berkeley AI Research)", "mechanism": "从互联网与日常单目 RGB 人类手物交互视频中重建三维手物接触轨迹，再经运动学与接触约束重定向为多指灵巧手可执行动作序列。", "metric_or_tradeoff": "互联网视频含大量剪辑与镜头摇移，连专筛人手交互的 100 Days of Hands 也仅约 4% 片段可用，筛选算力成本常高于策略学习本身。", "source_url": "https://arxiv.org/html/2606.19333v1"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "ManiSkill3", "entity": "Stone Tao", "mechanism": "GPU 并行仿真与渲染基准支持大规模自动化测试控制器与强化学习策略，结合基础模型先验，用物理合理的数字表亲资产取代逐一高精度复刻现实。", "metric_or_tradeoff": "宽泛域随机化与数字表亲适合泛化预训练，但接触密集精密装配及刚柔耦合任务仍受限于物理求解器摩擦精度而需精确系统辨识。", "source_url": "https://arxiv.org/abs/2410.00425"}]
---

<a id="digest-8630ed8d34d50e5d"></a>
# Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量

2026-12-01 · Origami Robotics (Dexterity Night in SF) · 有来源缺口

[本地原件归档](../../../raw/8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812) · 固定材料版本 `digest-material-8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812@1` · [一手原站](https://www.youtube.com/watch?v=MGs3DC7nwNM) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/cKVX8h_XdvXKuvrYNgw58w)

## 深度拆解与复核

- ==Real2Sim2Real圆桌是什么（核心定义）==：本次圆桌围绕通用大模型接管机器人仿真搭建、物理参数调试与高层规划展开，拆解多源手物交互数据筛选、Real2Sim 物理建模粒度与灵巧手硬件等效惯量三道阻碍灵巧操作规模化的工程缺口。
- 背景与归属：本篇微信原文由微信公众号 SourceMind 编译整理（退居线索来源），本工作台核查定位其真实一手出处为灵巧手初创 [Origami Robotics](https://www.origami-robotics.com/) 在旧金山 Dexterity Night 活动发布的官方圆桌视频 [《Robotics Experts Discuss Real2Sim2Real and the Future of Robot Learning》](https://www.youtube.com/watch?v=MGs3DC7nwNM)（合办方 [RLWRLD](https://www.rlwrld.ai/en) 亦发布了现场环节视频 [Dexterity Night in SF](https://www.youtube.com/watch?v=H0HM7K8sxJs)）。利益相关与口径披露：圆桌主办方及主持人 Quanting (Daniel) Xie 为灵巧手与数据手套厂商 Origami Robotics 联合创始人（现场多次引导讨论五指手、低反射惯量及自家产品预告）；Stone Tao、Yunzhu Li 与 Haozhi Qi/Mahi Shafiullah 分别隶属 Physical Intelligence、World Labs 与 Amazon FAR，各自发言立场亦与所在机构技术路线（基础模型预训练/API vs 显式三维重建与系统辨识 vs 物理与数据效率）存在明确利益相关。
- 核心实证与边界：跨团队交叉实证显示，单目人类手物视频重定向筛选中 100 Days of Hands 仅约 4% 片段可直接用于策略学习；硬件物理侧，人类食指触物等效惯量约 6 克，而采用高减速比齿轮传动的多指灵巧手等效惯量高达 90—870 克，可反向驱动设计虽有助于吸收仿真迁移误差，但在持续重载抓持场景会引致电机发热并缺少自锁机制。边界在于内容主体为圆桌嘉宾口述与部分自家产品披露，未提供同台跨任务量化基准对比，路线优劣判断受发言机构既有研发立场制约。

### 一、业务切口与核心机制

本次圆桌由 Origami Robotics 联合创始人 Quanting (Daniel) Xie 主持，同台嘉宾横跨当前具身智能四条代表性路线：Amazon FAR 成员及芝加哥大学候任助理教授 [Haozhi Qi](https://haozhi.io/)、World Labs 机器人负责人及哥伦比亚大学助理教授 [Yunzhu Li](https://yunzhuli.github.io/)、Physical Intelligence（PI）仿真研究者 [Stone Tao](https://stonet2000.github.io/)，以及 UC Berkeley BAIR 博士后兼 Amazon FAR 成员 [Mahi Shafiullah](https://mahis.life/)。全篇围绕一个工程核心展开：==通用大模型（如 GPT-6 Astra、Argon）已经能像操作电脑软件一样接管仿真搭建、URDF/PhysX/MuJoCo 调参与高层规划，但在真实物理世界仍动作迟缓、缺少带力的动态交互与底层物理直觉，灵巧操作距离规模化部署仍卡在高质量交互数据、接触建模与硬件等效惯量三道物理门槛==。

机制拆解上，嘉宾将 Real2Sim2Real 拆成三条并进但存在明显路线分歧的工程链条：

1. 多源数据与筛数经济学：纯靠互联网 YouTube 视频抽取手物交互存在极高清洗成本，长尾技能必须依赖物理遥操作手套（如 Origami S1、Genesis 手套路线）、大规模第一视角视频（如 Dyna、UMI 类管线）与仿真合成互补。
2. Real2Sim 建模粒度分歧：针对是否必须 1:1 复刻现实物理属性（质量、质心、摩擦系数、柔性体/线缆/颗粒物动力学），学界与预训练大厂出现直接分歧——精密接触任务偏向高精度系统辨识与收窄域随机化，而通用基础模型路线倾向使用物理合理的数字表亲资产。
3. 软硬件物理边界：人类食指触碰物体时的等效惯量仅约 6 克，而现有多数多指灵巧手因高减速比齿轮箱传动导致等效惯量高达 90—870 克；同时，可反向驱动性（柔顺性）虽有助于吸收 Sim-to-Real 误差，却会在重物持续抓取场景引发电机过热与自锁结构缺失问题。

### 二、核心数据核查、口径纠偏与合规/工程边界

- ✅ 嘉宾机构与代表工作核验一致（本工作台核查）：经核对三位学者个人主页及 YC Launch 公开档案，[Haozhi Qi](https://haozhi.io/) 确任 Amazon FAR 研究员及芝加哥大学候任助理教授；[Yunzhu Li](https://yunzhuli.github.io/) 确为 World Labs 机器人负责人兼哥伦比亚大学助理教授（此前创立 SceniX 并并入 World Labs）；[Stone Tao](https://arxiv.org/abs/2410.00425) 为 GPU 并行仿真平台 ManiSkill3（arXiv:2410.00425）第一作者并在 PI 负责仿真基建；[Mahi Shafiullah](https://arxiv.org/html/2606.19333v1) 为 BAIR 博士后、Amazon FAR 成员及 Do as I Do（arXiv:2606.19333）核心作者，其与团队确实围绕单目 RGB 人类视频重定向开展了专门的数据筛选实证（圆桌口述 100 Days of Hands 仅约 4% 片段可用）。
- ✅ 主办方硬件叙事与一手产品披露互相印证（本工作台核查）：主持人 Daniel 即 [Origami Robotics](https://www.ycombinator.com/launches/Pcl-origami-robotics-make-ai-to-learn-physical-skills-easier-than-ever) 联合创始人 Quanting Xie（CMU Robotics Institute 博士）。其官方博客 [A Million Hours Of What?](https://www.origami-robotics.com/blog/a-million-hours-of-what) 与 [Flow 产品页](https://www.origami-robotics.com/flow) 证实：Origami S1 手套通过编码器直接记录 20 个手指关节角度、指尖与掌心压力及手腕全局快门相机画面，并实测了蝴蝶刀技巧、魔方还原与工厂环境穿戴尺寸迭代（早期硬壳仅适配少数工人，后改为软壳）；Flow 机械手则明确采用液冷散热、低减速比直驱、可反向驱动及通过电机电流读取接触力反馈的设计，与圆桌中主持人预告的新机械手特性完全对应。
- ⚠️ 圆桌局部口误与夸张修辞纠偏（本工作台核查）：Haozhi Qi 在提及第一视角数据时先口误说出一百万年随后自正为一百万小时（对应业界公开的百万小时级 Egocentric 数据叙事，如本库已核实 Genesis 与 Dyna 的百万小时数据路径）；Mahi Shafiullah 提出高级机械手等效惯量 90—870 克（比人类食指 6 克重至少 15 倍），其背后力学逻辑（反射惯量随减速比平方放大）与业界公认瓶颈吻合，但具体评测手型清单与测试工况未在文字稿列出，且其称早期用两指夹爪也能做到今天灵巧手 90% 的任务、未来遥操作占比从 20% 降至 10%、5% 直至 0% 均属经验判断而非受控统计。
- ⚠️ GPT-6 Astra 的推理延迟与非实时边界（本工作台核查）：Yunzhu Li 观察到 Astra 会先沿 x 轴移动机械臂并对比多视角图像差异以确认坐标系，Stone Tao 称用智能体搭仿真可把博士多年基建压缩至四个月；但圆桌同时确认了其硬伤——移动夹爪 2 厘米需大量推理 token，动作呈 2013—2015 年式的准静态分段执行（移位、抓取、转 45 度、松开），甚至玩 Factorio 比人好却打不过带力动态交互。==大模型智能体在当前阶段是高杠杆的仿真与实验自动化工具及低频高层规划器（类似绿地分发场景下的 Greenfield 逻辑），无法直接替代高频带力底层策略==。
- ⚠️ 商业隐私与持续学习的数据飞轮悖论（本工作台推断）：Stone Tao 指出 PI 已推出 API 并拥有长候补名单，试图让合作伙伴上传自有部署数据微调模型；但 Haozhi Qi 与 Yunzhu Li 同时点出商业现实约束——客户真实场景数据往往因合规与商业保密协议无法外传共享，且客户采购底线是接近 99.9% 可靠性与人类作业速度（如平行夹爪折纸盒熟练遥操作员需 1 分半钟，而理想灵巧手不到 10 秒）。这意味纯靠云端集中式数据汇总并不能自动跑通所有行业，端侧或客户隔离环境下的持续学习与人机照看比才是商业化胜负手。

### 三、赛道横向对比

对照本工作台已归档的一线具身智能主体档案，本次圆桌折射出五家代表性玩家在 Real2Sim2Real 与软硬件路线上的清晰分化：

1. Physical Intelligence（纯软件基础模型 + API 飞轮）：在站内已核实档案中（2026 年 10 月上线 Pi API Beta 并推进 π0.7 多尺度记忆），Stone Tao 代表 PI 表达了典型的规模化预训练立场——只要基础模型见过海量跨本体与第一视角数据，对物理摩擦 0.4 与 0.5 的误差具备容忍度，仿真首要价值是提供数字表亲预训练多样性与自动化测试（如在仿真里模拟单臂故障测试时适应 20 次失败后第 21 次成功），而非绝对精确的物理镜像。
2. World Labs（显式三维空间几何底座）：站内档案已确认 World Labs（2026 年 9—11 月由 AMD 以约 82 亿美元收购）主攻 Atlas、Marble 持久化 3DGS 与 GLB/OpenUSD 碰撞网格导出，不做柔性体接触动力学求解器；而机器人负责人 Yunzhu Li 在圆桌中补齐了其具身拼图——操作任务不能只靠刚体网格，还需对柔性体、线缆、衣物与颗粒物做严谨系统辨识以收窄随机化分布。
3. Genesis AI 与 Dyna Robotics（全栈数据混合 vs 商用交付优先）：站内供应链档案实证 Genesis AI（GENE-26.5 + Eno 双臂 20 DoF 灵巧手 + Genesis World 仿真）与 Dyna Robotics（Dyna-2.1 商用半人形）均采用了 Maxinsights 等外部 20 万—百万小时级第一视角数据并配合自家触觉手套或高频过阻尼 RL。本次圆桌证实行业一线已形成高度共识：单纯互联网视频筛数（如 4% 留存）已难以为继，必须走向第一视角视频、外骨骼触觉手套与可微/GPU 并行仿真的混合引擎。
4. Origami Robotics（硬件反哺可仿真性）：不同于 PI 的纯软件跨本体路径，Origami 选择用液冷直驱、低减速比与人手同构的 S1/Flow 软硬件组合直接压缩物理摩擦非线性与本体差异，把真实手部示范直接拉齐到模型可学习的动力学空间，但在重物持续抓取功耗与量产一致性上仍待工业现场检验。

### 观点与可反驳条件

- ==观点==：具身智能的 Real2Sim2Real 闭环在未来 12—18 个月内将呈现「高层大模型智能体自动化搭仿真与规划 + 底层专用力控/触觉策略执行」的分层格局，而非大模型端到端直接输出高频关节力矩；同时，数据采集将从低可用率的互联网视频挖掘加速转向可测接触力的高一致性数据手套与真实部署持续学习。
- ==推翻条件==：
  ① 若在 2027 年 12 月 31 日前，任意主流通用大模型（如 GPT-6 Astra 后续版本、Anthropic 或 Google DeepMind 端到端模型）在无底层独立力控策略辅助下，直接通过云端或端侧 API 以高于 50 Hz 频率完成非准静态、强接触动态操作基准（如含可变形物与高速工具使用的折纸盒/装配任务），且端到端平均任务耗时达到人类熟练工人的 1.5 倍以内、连续无故障成功率稳定超过 99.0%，则本文关于「通用大模型因延迟与物理直觉缺失无法直接接管高频灵巧执行」的判断将被推翻。
  ② 若在 2027 年 6 月 30 日前，纯视觉单目人类互联网视频管线（如 Do as I Do 后续开源或闭源方案）无需依赖外骨骼触觉手套或大规模遥操作对齐，仅靠纯 RGB 视频重定向即可在真实多指灵巧手上实现跨 5 类以上未知物体的接触密集装配任务零样本成功率突破 85%，且有效视频筛选算力成本降至总训练算力成本的 15% 以下，则本文关于「互联网视频筛选成本过高且缺乏力觉导致必须依赖触觉手套与实体采数」的判断将被推翻。
  ③ 若在 2027 年 6 月 30 日前，采用高减速比绳驱或连杆方案且等效惯量高于 90 克的商用五指灵巧手，通过纯软件域随机化与大模型测试时适应（不依赖低惯量直驱可反向驱动硬件改造），在易碎品盲触碰急停及高频工具使用场景的真实故障率低于 0.5%、单次作业耗时与低惯量直驱手差距缩小至 20% 以内，则本文关于「高反射惯量硬件物理限制构成灵巧操作速度与安全天花板」的判断将被推翻。

---

## 原文摘录与一手信源存证

> 在 Origami Robotics 的 Dexterity Night 圆桌《Robotics Experts Discuss Real2Sim2Real and the Future of Robot Learning》中，来自 Amazon FAR、World Labs、Physical Intelligence（PI）与伯克利 BAIR 的四位研究者指出：GPT-6 Astra 这类通用大模型已经能像操作电脑一样搭仿真、控机器人，大幅压缩研发周期，但在真实世界里依然动作迟缓，缺少带力的动态交互与底层物理直觉。
> — 原文摘录，文字段落 1；证据 `digest-material-8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812-excerpt-1@1`

> 为什么重要：过去一年，遥操作手套、百万小时第一视角视频与 GPT-6 Astra 接连拉高了机器人学习的上限，也把一条核心分歧推到台前：要打通“真实→仿真→真实”（Real2Sim2Real）闭环并走向真实部署，究竟该靠更精确的物理建模和一致的硬件，还是靠更大的预训练模型与测试时适应抹平误差？四位一线研究者沿着数据、仿真、大模型、部署与硬件五条行业主线给出了各自的工程答案。
> — 原文摘录，文字段落 2；证据 `digest-material-8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812-excerpt-2@1`

一手材料：

- Robotics Experts Discuss Real2Sim2Real and the Future of Robot Learning · Origami Robotics · [原站](https://www.youtube.com/watch?v=MGs3DC7nwNM) · [主体档案：Origami Robotics](../entities/companies/Origami%20Robotics.md) / [主体档案：Quanting Xie (Daniel Xie)](../entities/people/Quanting%20Xie%20%28Daniel%20Xie%29.md) · [本地原件](../../../raw/43c4c4d3c849725a91762c45878657cc4dcec1895f8cbf23b324fadbf395528b)
  材料版本 `digest-material-43c4c4d3c849725a91762c45878657cc4dcec1895f8cbf23b324fadbf395528b@1`；获取方式 `http_full_text`。
  > URL: https://www.youtube.com/watch?v=MGs3DC7nwNM \{"title":"Robotics Experts Discuss Real2Sim2Real and the Future of Robot Learning","author\_name":"Origami — 原文提取
  > width=\\u0022200\\u0022 height=\\u0022113\\u0022 src=\\u0022https://www.youtube.com/embed/MGs3DC7nwNM?feature=oembed\\u0022 frameborder=\\u00220\\u0022 allow=\\u0022accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; — 原文提取
- A Million Hours Of What? Collecting high-quality dexterous data at scale with S1 · Origami Robotics · [原站](https://www.origami-robotics.com/blog/a-million-hours-of-what) · [主体档案：Quanting Xie (Daniel Xie)](../entities/people/Quanting%20Xie%20%28Daniel%20Xie%29.md) · [本地原件](../../../raw/ca34c8cae22bd79773f4d39e063e92079c1e1c84348d59cd715d54ac8d78120e)
  材料版本 `digest-material-ca34c8cae22bd79773f4d39e063e92079c1e1c84348d59cd715d54ac8d78120e@1`；获取方式 `http_full_text`。
  > A million hours of what? | Origami Robotics Home S1 Gloves Flow Hand Blog Careers Contact us ↗ ← All posts ORIGAMI Robotics Team A Million Hours Of What? Collecting high-quality dexterous data at scale with S1. — 原文提取
- Flow Robotic Hand for Dexterous Manipulation — Origami Robotics · Origami Robotics · [原站](https://www.origami-robotics.com/flow) · [主体档案：Quanting Xie (Daniel Xie)](../entities/people/Quanting%20Xie%20%28Daniel%20Xie%29.md) · [本地原件](../../../raw/7363ebc3038b70344bdfa4c316c1e730d201b293c99e254b81672769e0abb0ed)
  材料版本 `digest-material-7363ebc3038b70344bdfa4c316c1e730d201b293c99e254b81672769e0abb0ed@1`；获取方式 `http_full_text`。
  > Flow Robotic Hand for Dexterous Manipulation — Origami Robotics Home S1 Gloves Flow Hand Blog Careers Contact us ↗ Flow Robotic Hand I’m Interested ↗ Liquid Cooling Liquid cooling manages heat at the source, supporting sustained motion and repeated experiments without letting heat set the pace. — 原文提取
- Launch YC: Origami Robotics: Make AI to Learn Physical Skills Easier than Ever · Origami Robotics · [原站](https://www.ycombinator.com/launches/Pcl-origami-robotics-make-ai-to-learn-physical-skills-easier-than-ever) · [主体档案：Quanting Xie (Daniel Xie)](../entities/people/Quanting%20Xie%20%28Daniel%20Xie%29.md) · [本地原件](../../../raw/20e747b4070ca8f706ee75a7ac19ac4d75ef39250be1842f53762d478459df46)
  材料版本 `digest-material-20e747b4070ca8f706ee75a7ac19ac4d75ef39250be1842f53762d478459df46@1`；获取方式 `http_full_text`。
  > Launch YC: Origami Robotics: Make AI to Learn Physical Skills Easier than Ever | Y Combinator Open menu About What Happens at YC? — 原文提取
- Do as I Do: Dexterous Manipulation Data from Everyday Human Videos · UC Berkeley BAIR (Mahi Shafiullah et al.) · [原站](https://arxiv.org/html/2606.19333v1) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) / [主体档案：Mahi Shafiullah](../entities/people/Mahi%20Shafiullah.md) · [本地原件](../../../raw/da17473e793ac80f1c81c907ff1a2110729cd80aea05df44c036ae9299359c45)
  材料版本 `digest-material-da17473e793ac80f1c81c907ff1a2110729cd80aea05df44c036ae9299359c45@1`；获取方式 `http_full_text`。
  > Do as I Do: Dexterous Manipulation Datafrom Everyday Human Videos Skip to main content Report GitHub Issue × Title: Content selection saved. Describe the issue below: Description: Submit without GitHub Submit in GitHub Why HTML? — 原文提取
- ManiSkill3: GPU Parallelized Robotics Simulation and Rendering for Generalizable Embodied AI · Stone Tao et al. (arXiv:2410.00425) · [原站](https://arxiv.org/abs/2410.00425) · [主体档案：Stone Tao](../entities/people/Stone%20Tao.md) · [本地原件](../../../raw/5bb4acb9a535740d6000c72421a06dd936abcddfd8290398528bf4b5f826f8ff)
  材料版本 `digest-material-5bb4acb9a535740d6000c72421a06dd936abcddfd8290398528bf4b5f826f8ff@1`；获取方式 `http_full_text`。
  > URL: https://arxiv.org/abs/2410.00425  \[2410.00425\] ManiSkill3: GPU Parallelized Robotics Simulation and Rendering for Generalizable Embodied AI Skip to main content Search Submit Donate Log in Search arXiv Press Enter to search — 原文提取
  > python/pytorch overhead in the system, simulation on the GPU, and the use of the SAPIEN parallel rendering system. Tasks that used to take hours to train can now take minutes. We further provide the most comprehensive range of — 原文提取
- Haozhi Qi's Homepage · Haozhi Qi · [原站](https://haozhi.io/) · [主体档案：Haozhi Qi](../entities/people/Haozhi%20Qi.md) / [主体档案：Amazon FAR](../entities/labs/Amazon%20FAR.md) · [本地原件](../../../raw/6d55e7d762ea4f9ed665e43021ab14f1638bf2d7b86e98e1727af3375801114a)
  材料版本 `digest-material-6d55e7d762ea4f9ed665e43021ab14f1638bf2d7b86e98e1727af3375801114a@1`；获取方式 `http_full_text`。
  > Haozhi Qi's Homepage Haozhi Qi Email: haozhi AT uchicago.edu CV & Google Scholar & GitHub & Twitter I am a Member of Technical Staff at Amazon Frontier AI & Robotics (FAR) and an incoming Assistant Professor in the Computer Science Department at the University of Chicago. — 原文提取
- Yunzhu Li's Homepage (Columbia RoboPIL / World Labs) · Yunzhu Li · [原站](https://yunzhuli.github.io/) · [主体档案：Yunzhu Li](../entities/people/Yunzhu%20Li.md) · [本地原件](../../../raw/0198600d9e701b407663ce33ea0af23922cc99992e66db15a59367e290f0b262)
  材料版本 `digest-material-0198600d9e701b407663ce33ea0af23922cc99992e66db15a59367e290f0b262@1`；获取方式 `http_full_text`。
  > Yunzhu Li Yunzhu Li Home Group Talks Publications Honors Yunzhu Li I lead robotics at World Labs and am an Assistant Professor of Computer Science at Columbia University . — 原文提取

归属与范围：已穿透 SourceMind 二手微信整理稿，定位一手出处为 Origami Robotics 官方 YouTube 频道发布的圆桌录像《Robotics Experts Discuss Real2Sim2Real and the Future of Robot Learning》（https://www.youtube.com/watch?v=MGs3DC7nwNM，同期活动合办方 RLWRLD 亦发布现场环节视频 H0HM7K8sxJs）。同步核验了四位嘉宾及主持人机构一手档案：Haozhi Qi（Amazon FAR / 芝加哥大学候任助理教授）、Yunzhu Li（World Labs 机器人负责人 / 哥伦比亚大学助理教授）、Stone Tao（Physical Intelligence 研究员 / ManiSkill3 第一作者）、Mahi Shafiullah（UC Berkeley BAIR 博士后 / Amazon FAR 成员 / Do as I Do 通讯作者），以及主办方 Origami Robotics 的 S1 数据手套、Flow 机械手与 YC Launch 公开信息。

来源缺口：

- `unavailable`：YouTube 一手圆桌录像（MGs3DC7nwNM）未能直接提取英文字幕逐字稿，本篇中文对谈细节依托 SourceMind 编译整理稿，并与 Origami Robotics 官方博客及嘉宾论文交叉核验；此外主持人 2 在录像片段外未通过公开文字页面独立确认全名。 [线索](https://www.youtube.com/watch?v=MGs3DC7nwNM)
- `not_disclosed`：Origami Robotics 官方页面与圆桌未公开披露 Flow 五指机械手的整手重量、单指反射惯量实测克数、最大持续握持负载及量产单台售价，亦未披露 S1 手套在工厂试点的有效数据良率与客户采购金额。 [线索](https://www.origami-robotics.com/flow)
- `pending_verification`：圆桌口述提及的 100 Days of Hands 仅约 4% 可用比例、市面高端机械手 90—870 克等效惯量区间及 Physical Intelligence API 候补与合作伙伴数据交换条款，具体实验边界与商业条款仍待对照完整英文原声与官方 API 文档进一步核验。 [线索](https://arxiv.org/html/2606.19333v1)
- `unverified_claim`：实体关系入库跳过 (Quanting Xie (Daniel Xie) --founded--\> Origami Robotics)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）
- `unverified_claim`：实体关系入库跳过 (Origami Robotics --produces--\> Origami S1)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (Origami Robotics --produces--\> Origami Flow)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）
- `unverified_claim`：实体关系入库跳过 (Haozhi Qi --affiliated\_with--\> Amazon FAR)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Yunzhu Li --affiliated\_with--\> World Labs)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Stone Tao --affiliated\_with--\> Physical Intelligence)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Mahi Shafiullah --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Mahi Shafiullah --affiliated\_with--\> Amazon FAR)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-8630ed8d34d50e5d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
