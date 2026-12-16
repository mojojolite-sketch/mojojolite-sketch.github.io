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

- 观点：NVIDIA 机器人负责人 Deepu Talla 借 OpenAI Astra「100 倍资产与 PLC/ERP 胶水代码提速」把长尾工业数字孪生纳入 Three Computers（DGX/Isaac/Jetson）底座，但从舞台演示 98%–99% 到无人工厂 99.99% 乃至 6–8 个 9 仍有 2 个以上数量级可靠性鸿沟，决定未来 1–3 年仍由结构化 AMRs 与 6-DOF 工业臂主导。
- 定义：以 Three Computers 为算力底座、代理式仿真工作流加速部署、Cosmos 与 GR00T 融合为世界动作模型（WAM），并按 System 0–3 实现端云分层推理的 NVIDIA 物理 AI 计算栈。
- 背景与归属：The Information AI Deep Dive 专访（主持人 Rocket Drew，受访者 Deepu Talla，NVIDIA VP of Robotics and Edge AI，2026-11）；属平台商业化卖水人立场，核心目标在于扩大 DGX、Isaac 与 Jetson/RTX 装机。

## 代理式仿真提速、工业 99.99% 门槛与 System 0–3 分层

Deepu Talla 指出 OpenAI 2026-09 发布的 Astra 模型（具备空间理解与 CAD/Blender 操作能力）可将合成仿真环境构建与老旧工厂 PLC/ERP 对接胶水代码开发宣称提速 100 倍（数月压至数天）。落地案例对应 2026-10-21 GTC Berlin 展示的 4 台 Microduck 开源双足机器人（Pollen Robotics 与 Hugging Face 推出，高 25 cm、15 电机），经 Isaac Sim / Isaac Lab / Newton 训练并由 RTX Spark PC 驱动，从概念到登台不足 1 周。团队分工方面，Deepu Talla 统筹 Robotics and Edge AI 商业平台（Jensen Huang 任联创），研究线涵盖 NVIDIA LPR Lab、Jinwei Gu、Johan Bjorck 与 Zhiqi Li 等。

工业准入上，消费数字 AI 达 90%–95% 即可靠人工兜底商用，Microduck 演示容忍 98%–99%，但无人产线要求 99.99% 至 6–8 个 9。Deepu Talla 借「10 秒奥运百米资格线」判断 Waymo 已过线，下一波逼近者为自主移动工厂/仓储 AMRs 与刚性物体 6-DOF 工业臂/协作臂（cobots），通用机器人 ChatGPT-moment 仍需 1–3 年。策略范式正由 VLA（如 GR00T 1.7）向融合 Cosmos 世界模型与动作策略的 WAM 收敛，同时 1T 级前沿 LLM 智能密度正压缩约 30 倍至 10B–40B 并向 10B 以下蒸馏。

| 分层 / 维度 | 频率与时延 | 算力载体与参数上限 | 典型职责与一手代表案例 |
| --- | --- | --- | --- |
| System 0 | 约 1000 Hz / 1–2 ms | 关节执行器 / 底层控制器 | 硬实时反射与力矩稳定，无法跑大模型前向 |
| System 1 | 30–100 Hz | 机身端侧 Jetson（2B–4B VLA） | 实时视觉感知与运动控制（如 GR00T 1.7） |
| System 2 | 低频事件触发 | 端侧或本地 RTX Spark PC | 多步规划、纠错与 PLC/ERP 工业总线对接 |
| System 3 | 非实时按需调用 | 云端强模型 API（call a friend） | 异常接管与语义推理（如 Physical Intelligence pi0.5 API） |

## PLC/ERP 胶水代码提速对 OMRON 收购 OnLogic 的双向推演

本工作台结合站内 OMRON（6645.T）与 OnLogic（\$675M 收购，约 4.38× 2025 年 \$154.2M 营收）研究核查：Agent 将 PLC/ERP 胶水代码提速 100 倍对 OnLogic 工业边缘计算机呈净正向放大——异构对接人天费用骤降释放棕色工厂改造立项，且传统 PLC（500 µs 硬实时扫描）不能承载视觉模型与 IT 桥接栈，OPC UA/MQTT 胶水代码仍须驻留无风扇耐宽温物理边缘盒（OnLogic Helix HN/Karbon/Factor 200/Axial AX300），同时缓解跨品牌 PLC 整合摩擦。但另一面，跨品牌接入平权削弱传统 PLC 协议锁定溢价，OMRON 并购回报最终取决于不可代码化的物理工程壁垒（-40°C 至 +70°C、MIL-STD-810H、5–10 年 BOM 锁定、OOB 与北美 BTO 直销）及反向拉动视觉传感器与安全 PLC 出货。

## 交叉核查与口径边界

本工作台核查确认两项硬边界：YouTube 原视频逐字音轨未在本地完整抓取，细节依托 The Information 栏目报道与 GTC Berlin 公开时间线互证；Deepu Talla 关于 Astra 100 倍提速、1–3 年通用拐点及 6–12 个月蒸馏至 10B 以下均缺独立基准分母与产线对照实验。本工作台推断，通用人形尚无法靠模型蒸馏直接跨越工业 99.99% 准入线。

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
