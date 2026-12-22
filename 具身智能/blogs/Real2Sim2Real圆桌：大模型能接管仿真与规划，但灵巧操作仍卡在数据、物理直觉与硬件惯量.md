---
title: "Real2Sim2Real 灵巧操作圆桌与技术链拆解：Origami S1/Flow、Do as I Do 与 ManiSkill3"
type: blog_digest
sector: "具身智能"
source: "Origami Robotics (Dexterity Night in SF)"
published_at: "2026-12-01"
raw_sha256: "8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812"
material_version: "digest-material-8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812@1"
origin_url: "https://www.youtube.com/watch?v=MGs3DC7nwNM"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/cKVX8h_XdvXKuvrYNgw58w"
trigger_title: "Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["模型与策略架构", "仿真与评测基准"]
topic_confidence: 0.3349
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "Origami Flow & S1", "entity": "Origami Robotics", "mechanism": "S1 手套以 20 关节编码器+指尖/掌心压力+腕部全局快门相机采集闭塞可追踪示教，配对 Flow 手的液冷低减速比直驱、可反向驱动与电机电流力反馈，降低人手—机械手本体鸿沟与反射惯量。", "metric_or_tradeoff": "直驱可反向驱动利于 Sim2Real 容错柔顺性，但持续抓取重物时缺乏四连杆/自锁结构，电机发热与持重能耗负担上升。", "source_url": "https://www.origami-robotics.com/flow"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Do as I Do", "entity": "BAIR (Berkeley AI Research)", "mechanism": "从互联网与日常单目 RGB 人类手物交互视频中重建三维手物接触轨迹，再经运动学与接触约束重定向为多指灵巧手可执行动作序列。", "metric_or_tradeoff": "互联网视频含大量剪辑与镜头摇移，连专筛人手交互的 100 Days of Hands 也仅约 4% 片段可用，筛选算力成本常高于策略学习本身。", "source_url": "https://arxiv.org/html/2606.19333v1"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "ManiSkill3", "entity": "Stone Tao", "mechanism": "GPU 并行仿真与渲染基准支持大规模自动化测试控制器与强化学习策略，结合基础模型先验，用物理合理的数字表亲资产取代逐一高精度复刻现实。", "metric_or_tradeoff": "宽泛域随机化与数字表亲适合泛化预训练，但接触密集精密装配及刚柔耦合任务仍受限于物理求解器摩擦精度而需精确系统辨识。", "source_url": "https://arxiv.org/abs/2410.00425"}]
---

<a id="digest-8630ed8d34d50e5d"></a>
# Real2Sim2Real 灵巧操作圆桌与技术链拆解：Origami S1/Flow、Do as I Do 与 ManiSkill3

2026-12-01 · Origami Robotics (Dexterity Night in SF) · 有来源缺口

[本地原件归档](../../../raw/8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812) · 固定材料版本 `digest-material-8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812@1` · [一手原站](https://www.youtube.com/watch?v=MGs3DC7nwNM) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/cKVX8h_XdvXKuvrYNgw58w)

## 观点
- 观点：==灵巧操作正从孤立硬件与稀疏遥操作转向可穿戴传感、单目人类视频 4D 重建与 GPU 并行仿真协同的数据闭环==；硬件仿真参数与真实量产良率仍存在验证缺口。
- 定义：本文聚焦机器人灵巧操作（Dexterous Manipulation）中的数据采集、人手到机械手重定向与并行仿真三条技术主线。
- 背景与归属：梳理自对谈节目及 Origami Robotics、UC Berkeley BAIR、ManiSkill3 与嘉宾公开学术主页，归属具身智能赛道。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: We introduce DO AS I DO, an algorithm that takes in-the-wild monocular RGB…](assets/auto_pdf_8630ed8d_fig1.webp)
![原论文 p.4 · Figure 2: Method Overview. Our method leverages vision foundation models to reconstru…](assets/auto_pdf_8630ed8d_fig2.webp)
![原论文 p.5 · Figure 3: Verbs and Objects. We visualize 20 distinct actions from our pipeline: plac…](assets/auto_pdf_8630ed8d_fig3.webp)
![原论文 p.6 · Figure 4: Retargeting. Our method succeeds in common failure modes (top) and excels a…](assets/auto_pdf_8630ed8d_fig4.webp)
![原论文 p.7 · Figure 5: Object Tracking Comparison. We compare Ours and FoundationPose \[17\] for obj…](assets/auto_pdf_8630ed8d_fig5.webp)
![原论文 p.8 · Figure 6: Real-World Deployment. We showcase trajectories for 10 tasks: whisking, pou…](assets/auto_pdf_8630ed8d_fig6.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

灵巧手规模化落地的真正瓶颈在于高质量动作与接触数据的获取成本。节目与关联一手文献呈现了一条清晰的工程收敛路径：多源感知硬件与人类日常视频负责扩充演示规模 → 动力学约束重定向与 GPU 物理引擎完成形态对齐与策略加速 → 真实工厂与家庭场景反哺硬件迭代。

从数据入口看，业界分化出两种互补范式。第一条路线以 Origami Robotics（全称常用大写 ORIGAMI，由卡内基梅隆大学机器人背景的 Daniel Xie 与 Ryan Xie 创立、获 Y Combinator 孵化并驻扎旧金山 450 Bryant St）为代表，通过贴合人手的穿戴式手套与同构灵巧手直接采集关节角与指尖力；其在 YC Launch 发布帖中设置了 ASK（创业社区公开求助与合作征集栏），面向早期机器人团队征集手套与灵巧手测试伙伴。第二条路线以 UC Berkeley BAIR 的 Do as I Do 为代表，试图仅凭普通单目 RGB 人类视频，借助计算机视觉与物理仿真直接生成机器人可执行的控制轨迹。

## 穿戴式采集与同构灵巧手：Origami S1 与 Flow

Origami 将软硬件拆分为采集端 S1 手套与执行端 Flow 灵巧手，强调人手与机械手在运动学结构上的一致性：

- S1 采集手套内置 20 个关节编码器、指尖与手掌压力传感器及手腕全局快门相机，官方展示了 30 项高难度灵巧任务，涵盖拉小提琴、弹钢琴、拧魔方、洗牌与甩蝴蝶刀。
- 在严重遮挡与部分遮挡条件下，S1 的姿态追踪稳定性明显优于纯视觉方案 MediaPipe 及 WiLoR+HaMeR，与 OptiTrack 光学动捕系统对标达到毫米级指尖精度。
- 历经 7 个月工厂实测后，团队将初期硬质外壳迭代为可校准的软质结构并进入量产阶段；同构关节映射使其可直接驱动掌指关节（MCP）、近端指间关节（PIP）与远端指间关节（DIP）而无需逆运动学解算，但不同佩戴者手型差异仍会留下接触间隙，团队正开发基于学习的接触对齐模型与第二代灵巧手。
- Flow 灵巧手采用液冷散热（Liquid Cooling）、低减速比关节直驱（Direct Drive）、高反向可驱动性（Backdrivability）以及基于电机电流的力感知（Force Sensing）。
- 需特别留意参数口径：官网列出的各指尖输出力（拇指 1.0 N、食指 2.9 N、中指 3.4 N、无名指 2.5 N、小指 1.4 N）均明确标注为 ==SIMULATED（仿真推算值）==，且整手自重、转动惯量、额定负载与终端售价均未公开。

## 单目人类视频到物理仿真：Do as I Do 与 ManiSkill3

如果穿戴手套受限于采集人数，直接消费互联网人类视频则是另一条放大杠杆。UC Berkeley BAIR 于 2026 年 6 月 17 日发布的 Do as I Do（arXiv:2606.19333v1，作者包括 Bhawna Paliwal、Haritheja Etukuru、William Liang、Pieter Abbeel、Nur Muhammad Shafiullah 与 Jitendra Malik）构建了从单目视频到真实物理轨迹的完整流水线。

该框架先利用 SAM 3、MoGe、HaWoR 与 SAM 3D 完成 4D 重建：在 SAM 3D 引导扩散模型中，通过流匹配 ODE（常微分方程，用于连续描述噪声到 3D 几何状态的平滑演化路径）固定物体规范形状，再结合 2D 点轨迹旋转速度的自适应姿态引导、加权 SE(3) 聚类与掩码交并比（mask-IoU）筛选、手部质心尺度对齐以及 GeoCalib 重力方向校准，恢复出物理一致的人手与刚体交互轨迹。

随后，系统在 MuJoCo Warp 与 Isaac 仿真器中执行基于 MPPI 的动力学感知重定向，并引入 H Warmup Steps 机制：先将目标物体在空中固定若干步让机械手建立稳定抓握，再解除固定进入自由物理演化，当前已覆盖 20 类刚体操作动词。

在底层仿真吞吐环节，ManiSkill3（arXiv:2410.00425，Stone Tao 等 23 位作者）通过全 GPU 物理计算与 SAPIEN 并行渲染，实现 10 倍至 1000 倍的吞吐加速与 2 至 3 倍显存节省，单机帧率突破 30,000 FPS，覆盖 12 大任务领域与数百万帧演示数据，显著压缩了策略训练与重定向搜索的时间成本。

## 嘉宾学术脉络与技术路线对照

对谈主要嘉宾之一 Haozhi Qi（齐昊智，现任 Amazon FAR 研究团队 MTS 成员并即将出任芝加哥大学计算机系助理教授）长期深耕灵巧手与具身感知。其公开履历显示，35 篇代表作中开源 28 篇，开源比例达 80.0%；早期在视觉领域多次入选顶会高光报告，包括 ICCV 2017 可变形卷积网络 DCN 口头报告（Oral，录用率 2.1%）、ICCV 2019 3D Wireframes 口头报告（4.3%）以及 CVPR 2017 FCIS 聚光报告（Spotlight，8.0%）。2026 年以来，其团队密集推出 OSMO 触觉手套、ForceBand 表面肌电手环、SPIDER 物理引导重定向以及 DexPort，试图打通低成本多模态穿戴与物理仿真之间的壁垒。

另一位代表学者李云竹（Yunzhu Li，现任 World Labs 机器人负责人、哥伦比亚大学计算机系助理教授，前 SceniX 联合创始人）则从世界模型切入，领导 RoboPIL 实验室推进面向柔性变形体的结构化世界模型、具身基础模型以及视触听多模态融合。其公开主页密集记录了多场 Invited Talk（受邀学术特邀报告），覆盖 TRI（丰田研究院，Toyota Research Institute）、ACC（美国控制会议，American Control Conference）以及悉尼大学 ECE（电子与计算机工程系）专题研讨会，并担任计算机图形学顶刊 ACM TOG（简称 TOG，Transactions on Graphics）审稿人，体现出控制论、物理仿真与图形学渲染在具身智能中的加速合流。

从系统演进视角看，穿戴手套与单目视频重建正形成互补分工：高精度穿戴硬件负责提供毫米级真值与真实接触力标定 → 大规模单目视频重建与 GPU 仿真负责扩充动作多样性与长尾泛化，但两类路线最终都必须跨过真实机械手动力学摩擦、磨损与跨本体迁移的工程门槛。

## 交叉核查与口径边界

本工作台核查确认三处信息边界：其一，原对谈 YouTube 页面仅返回 oEmbed 元数据，缺少完整音视频逐字稿，对谈中的具体观点均依据关联论文与官方主页交叉印证，未做主观补写；其二，Origami Flow 灵巧手的 1.0–3.4 N 指尖力系官网明确标注的仿真值，且整手重量、负载与报价缺失，量产实测性能仍待外部独立评测；其三，Do as I Do 公开文档存档截止于第 3.2 节，缺失第 4 节真机部署成功率数据，本工作台推断其目前仍处于刚体实验室验证向复杂柔性任务过渡阶段。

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
- Haozhi Qi's Homepage · Haozhi Qi · [原站](https://haozhi.io/) · [主体档案：Amazon FAR](../entities/labs/Amazon%20FAR.md) / [主体档案：Haozhi Qi](../entities/people/Haozhi%20Qi.md) · [本地原件](../../../raw/6d55e7d762ea4f9ed665e43021ab14f1638bf2d7b86e98e1727af3375801114a)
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

[返回赛道总览](../赛道总览.md#digest-8630ed8d34d50e5d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
