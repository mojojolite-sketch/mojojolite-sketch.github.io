---
title: "NVIDIA Deepu Talla 访谈拆解：OpenAI Astra 仿真提速、WAM 融合与 System 0-3 端云分层边界"
type: blog_digest
sector: "具身智能"
source: "The Information · AI Deep Dive"
published_at: "2026-11-17"
raw_sha256: "18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571"
material_version: "digest-material-18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571@1"
origin_url: "https://www.youtube.com/watch?v=rarKwkLN-Bg"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/fBpcvSwuEr9-rzAO7oSY1w"
trigger_title: "英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型终将融合 / 系统0—3需要端侧与云端协同"
user_comments: "nv怎么这么多机器人团队这么多负责人，还有啥比较重要的负责人吗"
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["工业落地与商业模式", "模型与策略架构"]
topic_confidence: 0.3676
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "NVIDIA System 0-3 / GR00T 2", "entity": "NVIDIA", "mechanism": "将机器人智能分为系统 0 (1000 Hz 关节反射)、系统 1 (30-100 Hz 本体感知反应)、系统 2 (本地任务推理) 与系统 3 (云端 API 向 Astra 或 π0.5 求助) 协同架构", "metric_or_tradeoff": "本体算力受散热功耗限制卡在 2B-4B 参数，GR00T 2 2B Turbo 在 Jetson Thor 实测闭环延迟 124 ms", "source_url": "https://mp.weixin.qq.com/s/fBpcvSwuEr9-rzAO7oSY1w"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Isaac Sim / Isaac Lab / Newton / Astra", "entity": "NVIDIA", "mechanism": "用具备时空物理理解的智能体 Astra 自动构建数字孪生与 PLC 胶水代码，配合基于 MuJoCo 的开源 GPU 物理引擎 Newton 与 Cosmos 生成上千种失败仿真变体", "metric_or_tradeoff": "前端建库与胶水代码宣称提速 100 倍，但仅将单次可靠度推至 99.99%，距工业产线 6-8 个 9 仍差 2-4 个数量级", "source_url": "https://mp.weixin.qq.com/s/fBpcvSwuEr9-rzAO7oSY1w"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Jetson 端侧 30 倍蒸馏压缩部署", "entity": "NVIDIA", "mechanism": "通过教师-学生蒸馏与任务范围聚焦实现约 30 倍参数智力密度压缩，将百亿级大模型能力下沉至端侧 Jetson 本体以保障低延迟、无网可用与隐私", "metric_or_tradeoff": "未来 6-12 个月百亿以下小模型下沉属预期判断，缺乏独立基准任务分母与可审计产线对照实验数据", "source_url": "https://mp.weixin.qq.com/s/fBpcvSwuEr9-rzAO7oSY1w"}]
---

<a id="digest-18ec3f1264a5699a"></a>
# NVIDIA Deepu Talla 访谈拆解：OpenAI Astra 仿真提速、WAM 融合与 System 0-3 端云分层边界

2026-11-17 · The Information · AI Deep Dive · 有来源缺口

[本地原件归档](../../../raw/18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571) · 固定材料版本 `digest-material-18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571@1` · [一手原站](https://www.youtube.com/watch?v=rarKwkLN-Bg) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/fBpcvSwuEr9-rzAO7oSY1w)

> [!IMPORTANT]
> 用户关注点（TG）：nv怎么这么多机器人团队这么多负责人，还有啥比较重要的负责人吗

## 观点
- 观点：==Deepu Talla 借 Astra 仿真提速扩充底座，但工业 99.99% 准入门槛仍由 AMRs 主导==
- 定义：以 Three Computers 为底座、Cosmos 世界模型与 GR00T 策略融合为世界动作模型（WAM）并按 System 0–3 分层的 NVIDIA 物理 AI 计算栈。
- 背景与归属：基于 2026 年 11 月 The Information《AI Deep Dive》栏目记者 Rocket Drew（科技垂直媒体 AI 记者）对 NVIDIA 副总裁 Deepu Talla（英伟达机器人与边缘计算业务负责人）的专访核验；属底层算力平台卖水人立场。

## 命题界定、主旨定义与操作框架
物理 AI 领域长期面临一对尖锐矛盾：一方面，大语言模型与空间多模态能力突飞猛进，令市场期待通用人形机器人迎来“ChatGPT 时刻”；另一方面，真实工厂与棕色产线的数字孪生建模、旧设备总线对接耗时数月，且无人产线对可靠性的严苛要求远超消费级软件。在这场聚焦 Robotics and Edge AI（机器人与边缘端人工智能部署）的访谈中，Deepu Talla 给出的操作框架是以“Three Computers”（DGX 训练与数据中心、Omniverse/Isaac/Newton 仿真引擎、Jetson 端侧运行时）为硬件底座，借助外部代理式编程模型打通仿真与工业总线，再按实时频率拆分 System 0 至 System 3 端云推理层级。

- 老旧工厂数字孪生建模与 PLC/ERP 对接动辄耗时数月 → 接入具备 CAD/Blender（工业三维辅助设计与建模软件）操作能力的 OpenAI Astra → ==宣称将合成仿真构建与工业胶水代码开发提速 100 倍（数月压至数天）==
- 消费数字 AI 达 90%–95% 即可人工兜底、舞台演示容忍 98%–99% → 无人产线要求 99.99% 至 6–8 个 9 → ==尚存 2 个数量级可靠性鸿沟，未来 1–3 年商业主力仍为 AMRs 与 6-DOF 工业臂==

## 代理式仿真提速、工业 99.99% 门槛与 System 0–3 分层
代理式落地与团队架构：Deepu Talla 以 2026 年 10 月 21 日 NVIDIA GTC Berlin（英伟达柏林开发者大会，简称 GTC Berlin）主题演讲为案例，现场登台的 4 台 Microduck 开源双足机器人（Pollen Robotics 与 Hugging Face 推出，高 25 cm、15 电机）经 Isaac Sim、Isaac Lab 与 Newton 训练并由 RTX Spark PC 驱动，依托代理式工作流从概念到登台耗时不足 1 周。组织分工上，Deepu Talla 统筹商业平台（Jensen Huang 任联合创始人），研究侧涵盖 NVIDIA LPR Lab、Jinwei Gu、Johan Bjorck 与 Zhiqi Li 等团队。

“10 秒百米”准入线与模型收敛：Deepu Talla 借奥运百米 10 秒资格线判断，Waymo 已率先跨线，下一波逼近商用临界点的是由固定轨道 AGVs（传统自动导引运输车）升级而来的自主移动工厂/仓储 AMRs，以及处理刚性物体的 6-DOF 工业臂与协作臂（cobots），通用机器人跨数百上千任务的拐点仍需 1–3 年。算法侧正由视觉—语言—动作模型 VLA（如开源 GR00T 1.7）向融合 Cosmos 世界模型与动作策略的 WAM 收敛，同时 1T 级前沿大模型智能密度已压缩约 30 倍至 10B–40B，并继续向 10B 以下蒸馏以适配端侧 2B–4B 算力上限。

| 分层 / 维度 | 频率与时延 | 算力载体与参数上限 | 典型职责与一手代表案例 |
| --- | --- | --- | --- |
| System 0 | 约 1000 Hz / 1–2 ms | 关节执行器 / 底层控制器 | 硬实时反射与力矩稳定，无法跑大模型前向 |
| System 1 | 30–100 Hz | 机身端侧 Jetson（2B–4B VLA） | 实时视觉感知与运动控制（如 GR00T 1.7） |
| System 2 | 低频事件触发 | 端侧或本地 RTX Spark PC | 多步规划、纠错与 PLC/ERP 工业总线对接 |
| System 3 | 非实时按需调用 | 云端强模型 API（call a friend） | 异常接管与语义推理（如 Physical Intelligence pi0.5 API） |

## PLC/ERP 胶水代码提速对 OMRON 收购 OnLogic 的双向推演
结合站内对 OMRON（6645.T）以 \$675M 收购 OnLogic（约 4.38× 2025 年 \$154.2M 营收）的产业链核查，代理式编程将 PLC/ERP 胶水代码提速 100 倍对工业边缘计算机构成净正向放大：异构设备对接人天费用骤降，直接释放棕色工厂自动化改造立项；传统 PLC（500 µs 硬实时扫描）无法承载视觉模型与 IT 桥接栈，OPC UA 与 MQTT 胶水代码仍须驻留在无风扇耐宽温物理边缘盒（OnLogic Helix HN、Karbon、Factor 200、Axial AX300）上运行，同时缓解跨品牌 PLC 整合摩擦。

但另一面，跨品牌协议接入平权也会削弱传统 PLC 厂商的封闭锁定溢价，OMRON 并购的长期回报最终取决于不可代码化的物理工程壁垒（-40°C 至 +70°C 宽温、MIL-STD-810H 军规抗振、5–10 年 BOM 锁定、带外管理 OOB 与北美 BTO 按单直销）以及能否反向拉动视觉传感器与安全 PLC 出货。

## 交叉核查与口径边界
- 本工作台核查：原 YouTube 视频逐字音轨未在本地完整抓取，正文事实依托 The Information 专题报道与 GTC Berlin 2026 公开时间线互证；Deepu Talla 所提 Astra 100 倍提速、1–3 年通用拐点及 6–12 个月蒸馏至 10B 以下均缺少独立基准分母与产线对照实验。
- 本工作台推断：单靠模型参数蒸馏与代理式仿真提速，短期内仍难以直接填平通用人形机器人通往工业 99.99% 无人工厂的 2 个数量级可靠性鸿沟。

---

## 原文摘录与一手信源存证

> 而现在，像 Astra 这样的智能体 AI，经过针对物理世界的训练，对世界的物理规律有了不错的理解，也能很好地理解空间与时间的关系，也就是时空关系。因此，它能够研究物体的属性，上网找到可能已有的 CAD 模型，或者利用图片和视频。你并不一定要做一次完整、精确的三维扫描，只要拍一些照片和视频，它就能构建这些环境。 也就是说，过去要耗费几个月才能生成的合成素材和环境，现在一下子提速了 100 倍。
> — 原文摘录，文字段落 1；证据 `digest-material-18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571-excerpt-1@2`

> Microduck 这种情况，我觉得 99%，甚至 98%，可能就可以接受。你让它翻个跟头，它大致做出来了，毕竟它很可爱嘛。 但你说得完全对。如果是工业机器人，要执行极其重要的任务，准确率就必须非常高，比如 99.99% 这样的水平。
> — 原文摘录，文字段落 2；证据 `digest-material-18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571-excerpt-2@2`

一手材料：

- The Information AI Deep Dive: Deepu Talla (NVIDIA VP of Robotics & Edge AI) on OpenAI Astra, WAMs & System 0-3 · The Information · AI Deep Dive · [原站](https://www.youtube.com/watch?v=rarKwkLN-Bg) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) / [主体档案：The Information](../entities/labs/The%20Information.md) / [主体档案：Deepu Talla](../entities/people/Deepu%20Talla.md) · [本地原件](../../../raw/0d4741483831eaeaaaa7524e17079bfde7652a2e2fa6b67a7f8de55711e0bd38)
  材料版本 `digest-material-0d4741483831eaeaaaa7524e17079bfde7652a2e2fa6b67a7f8de55711e0bd38@1`；获取方式 `web_search_verified_primary`。
  > The Information · AI Deep Dive — Interview with Deepu Talla (VP of Robotics & Edge AI, NVIDIA) Primary Source Video URL: https://www.youtube.com/watch?v=rarKwkLN-Bg Channel: The Information (TITV / AI Deep Dive) — — 原文提取
  > Berlin 2026 Microduck demo (four 25 cm, 15-motor bipedal robots controlled via RTX Spark PC, trained with Isaac Sim / Isaac Lab / Newton): built from concept to deployment in under one week via agentic workflows. 2. Industrial — 原文提取

归属与范围：已穿透至 The Information AI Deep Dive 原视频（YouTube watch?v=rarKwkLN-Bg，主持人 Rocket Drew，受访人 Deepu Talla，2026-10-21 GTC Berlin 主题演讲后于 2026 年 11 月发布），并结合网络取证核实 2025-2026 年英伟达机器人与物理 AI 商业线、仿真底座及 Research 各实验室最新负责人与离任动态；中文转述公号 SourceMind 降级为 trigger\_source。

来源缺口：

- `unavailable`：YouTube 原视频（https://www.youtube.com/watch?v=rarKwkLN-Bg）未在本地提取英文逐字音轨字幕，仅完成 The Information 官方栏目报道、主持人 Rocket Drew 及 GTC Berlin 2026（2026-10-21）公开事实交叉核验；详细对话以触发稿件全本留存。 [线索](https://www.youtube.com/watch?v=rarKwkLN-Bg)
- `not_disclosed`：Deepu Talla 所称的 Astra 资产与胶水代码提速 100 倍、未来一至三年到达通用机器人 ChatGPT 时刻，以及 6–12 个月百亿参数以下端侧蒸馏预期，均缺乏独立基准任务分母与可审计产线对照实验数据。 [线索](https://www.youtube.com/watch?v=rarKwkLN-Bg)

[返回赛道总览](../赛道总览.md#digest-18ec3f1264a5699a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
