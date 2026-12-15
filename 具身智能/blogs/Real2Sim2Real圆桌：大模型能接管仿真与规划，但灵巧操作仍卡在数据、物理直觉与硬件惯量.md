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

- 观点：灵巧操作 Real2Sim2Real 的主要瓶颈已从仿真吞吐转移至物理接触力保真度与硬件本体惯量匹配，单靠纯视觉互联网视频无法抹平接触差距。
- 定义：围绕多指灵巧手构建「人类技能采集—4D 物理重建与动力学重定向—GPU 并行仿真—低惯量力控真机」的技术闭环，解决接触力缺失与高减速比本体鸿沟。
- 背景与归属：对应 Origami Robotics 旧金山 Dexterity Night 圆桌录像，综合 Origami 官网、UC Berkeley BAIR《Do as I Do》、ManiSkill3 论文及嘉宾 Haozhi Qi（Amazon FAR）、Yunzhu Li（World Labs）主页核验；Origami 属商业化硬件与数采厂商。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: We introduce DO AS I DO, an algorithm that takes in-the-wild monocular RGB…](assets/auto_pdf_8630ed8d_fig1.webp)
![原论文 p.4 · Figure 2: Method Overview. Our method leverages vision foundation models to reconstru…](assets/auto_pdf_8630ed8d_fig2.webp)
![原论文 p.5 · Figure 3: Verbs and Objects. We visualize 20 distinct actions from our pipeline: plac…](assets/auto_pdf_8630ed8d_fig3.webp)
![原论文 p.6 · Figure 4: Retargeting. Our method succeeds in common failure modes (top) and excels a…](assets/auto_pdf_8630ed8d_fig4.webp)
![原论文 p.7 · Figure 5: Object Tracking Comparison. We compare Ours and FoundationPose \[17\] for obj…](assets/auto_pdf_8630ed8d_fig5.webp)
![原论文 p.8 · Figure 6: Real-World Deployment. We showcase trajectories for 10 tasks: whisking, pou…](assets/auto_pdf_8630ed8d_fig6.webp)
<!-- primary-visual-gallery:end -->

## 硬件同构数采与低惯量灵巧手：Origami S1 与 Flow

Origami Robotics 由 CMU 机器人博士 Daniel Xie 与 Ryan Xie 联合创立（YC 孵化，已向 Amazon 等机构出售机械手并提供千小时级实采数据）。其 S1 技能捕捉手套内置 20 个关节编码器、指尖与掌心压力传感器及腕部全局快门相机，完成小提琴、钢琴、魔方复原、洗牌与蝴蝶刀等 30 项高动态示范。在容器完全遮挡与部分遮挡对照中，MediaPipe 与 WiLoR+HaMeR 等纯视觉基线会出现丢锁或姿态跳变，S1 则保持连续平滑轨迹；经前向运动学与 OptiTrack 动捕比对，食指、中指、无名指达到毫米级指尖定位精度，并同步追踪铰接物体白模位姿与按弦压力曲线。工厂试点 7 个月后，初代硬壳因手型适配率低已迭代为可校准软壳并进入量产。

控制映射上，S1 与 Origami 机械手采用同构关节排布，直接按编码器角度独立控制 MCP、PIP、DIP 关节，绕过逆运动学求解并保留书写过伸等细节；但不同操作员手掌与指尖外形差异仍会造成接触差距（contact gap），团队正研发学习式接触对齐模型与第二代高速灵巧手。执行端 Flow 机械手针对传统大减速比传动难建模的死结，集成四项机制：热源液冷（Liquid Cooling）、低减速比关节内微型直驱（Direct Drive）、可反向驱动机械柔顺（Backdrivability）及电机电流力传感（Force Sensing）。

## 单目 RGB 视频 4D 重建与动力学重定向：Do as I Do

针对遥操作受限于操作员熟练度与 rig 透明度，UC Berkeley BAIR 论文《Do as I Do》（`arXiv:2606.19333v1`，2026-06）提出直接从日常单目 RGB 人类视频生成可真机回放的灵巧轨迹，同时打通自采、生成视频、第一视角与互联网野外视频，不预设抓取先验或封闭物体类别，覆盖擦拭、倾倒、书写、钻孔、锤击、切割等 20 类刚体动词。

管线分两阶段：4D 重建阶段依次由 SAM 3 分割手物、MoGe 估深与内参、HaWoR 追手、SAM 3D 生成网格；为解决逐帧独立推理的时序抖动，团队提出引导扩散（Guided Diffusion）视频追踪，固定锚点规范形状隐变量，在流匹配 ODE 中按 2D 点追踪旋转速度自适应调节姿态引导强度，再经加权 SE(3) 聚类与 mask-IoU 选优、按手部质心深度比缩放并用 GeoCalib 重力对齐。动力学重定向阶段在 MuJoCo Warp / Isaac 中用 MPPI 采样优化替代纯运动学映射以消除穿模打滑，并在轨迹前插入 H 步 Warmup Steps（短暂空中锁定物体让机械手平滑贴近接触后再解锁仿真），摆脱手工抓取启发式规则。

## GPU 仿真底座与多模态学者技术谱系

仿真算力侧，ManiSkill3（`arXiv:2410.00425`，Stone Tao 等 23 人）基于全 GPU 物理仿真与 SAPIEN 并行渲染，实现 10–1000× 加速、2–3× 显存节省与 30,000+ FPS 吞吐，覆盖移动操作、人形与灵巧操作 12 类领域并提供数百万示范帧，将小时级训练压至分钟级。

圆桌两位嘉宾的研究脉络互为印证：Haozhi Qi（Amazon FAR、芝加哥大学候任助理教授，主页公布项目开源率 28/35 即 80.0%，曾以 2.1%–4.3% Oral 录用率发表 DCN 与 3D 线框重建、8.0% Spotlight 发表 FCIS）深耕多感官灵巧操作，2026 年密集推进力响应全身控制、开源触觉手套 OSMO、肌电套环 ForceBand、物理引导重定向 SPIDER 与手持数采接口 DexPort；Yunzhu Li（World Labs 机器人负责人、哥伦比亚大学助理教授、原 SceniX 联合创始人）则领衔 RoboPIL 聚焦面向可变形物体的结构化世界模型、长程具身基础模型与视触音多模态感知，二者均指向「触觉接触信号 + 物理先验」对真机泛化的不可替代性。

| 路径/系统 | 感知与输入 | 重定向与物理机制 | 实证与局限 |
| --- | --- | --- | --- |
| Origami S1 + Flow | 20 关节编码器 + 指尖掌心压力 + 腕部相机 | 同构关节直映 + 直驱/液冷/电流力传感 | OptiTrack 毫米级精度；软壳仍有指形接触差，Flow 实机重量单价未披露 |
| Do as I Do | 单目 RGB（SAM 3 + MoGe + HaWoR + SAM 3D） | MuJoCo Warp/Isaac MPPI 采样 + H 步预热 | 覆盖 20 类刚体动词；归档原文截至 3.2 节，第 4 节量化对比待补 |
| ManiSkill3 | 状态与点云/体素/图像并行渲染 | 全 GPU 物理仿真与异构批处理 | 10–1000× 加速、30,000+ FPS；侧重仿真吞吐基建 |
| 视觉手部基线 | 外部单目 RGB（MediaPipe / WiLoR+HaMeR） | 仅视觉关键点/网格，无力约束 | 全遮挡丢锁、部分遮挡跳变，缺失接触力信号 |

## 交叉核查与口径边界

本工作台核查提示三处一手缺口：其一，YouTube 圆桌原片仅归档 oEmbed 元数据，缺少英文原声逐字稿，口述细节待补核；其二，Flow 官方页指端受力（1.0–3.4 N）标注为仿真数据，整手重量、反射惯量、负载、单价及 S1 工厂良率均未公开；其三，《Do as I Do》归档正文止于 3.2 节，第 4 节真机部署率与数据过滤比例未入档，Stone Tao 任职信息亦未见于归档原件。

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
