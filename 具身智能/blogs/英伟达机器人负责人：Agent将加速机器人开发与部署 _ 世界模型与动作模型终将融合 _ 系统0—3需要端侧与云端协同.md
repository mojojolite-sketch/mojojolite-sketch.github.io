---
title: "英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型终将融合 / 系统0—3需要端侧与云端协同"
type: blog_digest
sector: "具身智能"
source: "The Information · AI Deep Dive"
published_at: "2026-11-17"
raw_sha256: "18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571"
material_version: "digest-material-18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571@1"
origin_url: "https://www.youtube.com/watch?v=rarKwkLN-Bg"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/fBpcvSwuEr9-rzAO7oSY1w"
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
# 英伟达机器人负责人：Agent将加速机器人开发与部署 / 世界模型与动作模型终将融合 / 系统0—3需要端侧与云端协同

2026-11-17 · The Information · AI Deep Dive · 有来源缺口

[本地原件归档](../../../raw/18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571) · 固定材料版本 `digest-material-18ec3f1264a5699ad42582981f779949281357bb770979557bda3c820a7fc571@1` · [一手原站](https://www.youtube.com/watch?v=rarKwkLN-Bg) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/fBpcvSwuEr9-rzAO7oSY1w)

> [!IMPORTANT]
> 用户关注点（TG）：nv怎么这么多机器人团队这么多负责人，还有啥比较重要的负责人吗

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==NVIDIA 具身智能计算栈与 System 0-3 架构（核心定义）==：由 NVIDIA Robotics 与 Edge AI 负责人 Deepu Talla 在 The Information AI Deep Dive 访谈中提出，以 Three Computers（DGX 训练集群、Omniverse/Isaac/Newton 物理仿真、Jetson 与 RTX Spark PC 端侧推理）为底座，结合代理式仿真工作流（如 OpenAI Astra 生成 CAD/Blender 资产与 PLC/ERP 胶水代码）、世界动作模型（WAM，融合 Cosmos 世界模型与 GR00T 策略）及 System 0-3 端云分层推理，解决物理 AI 在非结构化工业场景中从 90%-95% 消费级容错跨越至 99.99% 以上工业可靠性的部署瓶颈。
- 背景与归属：一手信源为 [The Information AI Deep Dive 专访视频](https://www.youtube.com/watch?v=rarKwkLN-Bg)（频道 [The Information](https://www.youtube.com/@theinformation)），主持人 Rocket Drew（The Information AI 记者），受访者 Deepu Talla（NVIDIA VP of Robotics and Edge AI），发布于 2026 年 11 月（紧接 2026 年 10 月 21 日 Jensen Huang 在 NVIDIA GTC Berlin 演示开源 Microduck 机器人之后），并对应 Rocket Drew 同名报道《OpenAI's Astra Is a Boon to Robotics, Says Nvidia Robotics Chief Deepu Talla》。针对用户关于 NVIDIA 机器人团队与负责人的追问，一手信源及本工作台本体图谱显示：Deepu Talla 统筹 Robotics and Edge AI 产品与平台商业化落地（涵盖 Jetson、Isaac 与工业集成生态），Jensen Huang 担任共同创始人；研究线方面，工作台已核验记录包括 NVIDIA LPR Lab、Research Lead Jinwei Gu、核心研究员 Johan Bjorck 及 Zhiqi Li，以及曾任职 NVIDIA 现已离任的前成员 Kaushil Kundalia（Early Member, GR00T Team）、Nikita Rudin（Research Scientist）与 Yunhao Ge（NVIDIA Research, VLA-Thinker 合著者，至 2026-03-15）；其余内部子团队具体分工未在本次一手访谈中披露。
- 核心实证与边界：已核验的工程演示包括 2026 年 10 月 21 日 GTC Berlin 发布的 4 台开源 Microduck 双足机器人（Pollen Robotics 与 Hugging Face 推出，单机高 25 cm、15 自由度电机，由 RTX Spark PC 控制并经 Isaac Sim / Isaac Lab / Newton 训练，代理式工作流将概念到部署压至 1 周以内）；但实证边界存在两项硬约束——其一，YouTube 原视频英文逐字音轨字幕未在本地沙盒完整抓取，当前细节依托 The Information 官方栏目报道、主持人及 GTC Berlin 公开时间线交叉核验；其二，Deepu Talla 提出的 OpenAI Astra 使仿真资产与 PLC/ERP 胶水代码提速 100 倍、1-3 年实现通用机器人 ChatGPT-moment、以及 6-12 个月内模型蒸馏至 10B 以下等量化断言，均未公布独立基准任务分母与可审计产线对照实验数据。
> 口径与利益披露：Deepu Talla 代表 NVIDIA 机器人与边缘计算商业平台线发声，其核心利益在于扩大 DGX 训练算力、Omniverse/Isaac 仿真许可与 Jetson/RTX 端侧硬件装机量；无论上层基础模型由 OpenAI Astra 还是 Physical Intelligence 提供，NVIDIA 均定位为底层三台计算机基础设施的必选底座。

### 一、核心机制与关键数据

1. 代理式工作流与 OpenAI Astra 对仿真及产线集成的加速（100x 工程提速宣称）
   - [访谈](https://www.youtube.com/watch?v=rarKwkLN-Bg)中 Deepu Talla 指出，OpenAI 于 2026 年 9 月发布的 Astra 模型（GPT-6 家族成员，具备空间理解与 CAD/Blender 计算机使用能力）正在改写机器人部署周期：合成仿真环境与 CAD/Blender 资产构建时间宣称可提速至 100 倍（从数月压缩至数天），面向老旧工厂 PLC/ERP 系统的对接胶水代码开发同样宣称提速约 100 倍。
   - 工程落地案例对应 2026 年 10 月 21 日 NVIDIA GTC Berlin 主题演讲展示的 Microduck 演示：由 Pollen Robotics 与 Hugging Face 推出的 25 cm 高、15 电机开源双足机器人共 4 台，依托 RTX Spark PC 驱动，并在 Isaac Sim、Isaac Lab 与 Newton 物理引擎下训练，整体从概念到上台部署在代理式工作流辅助下不足 1 周完成。
   - ==本工作台推演（PLC/ERP 胶水代码提速 100 倍对 OMRON 收购 OnLogic 的双向影响）==：结合站内 [OMRON 收购 OnLogic 导读](%E6%AC%A7%E5%A7%86%E9%BE%99%E8%8A%B16.75%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E5%B7%A5%E4%B8%9A%E7%94%B5%E8%84%91%EF%BC%9APLC%E5%8E%82%E5%95%86%E4%B8%BA%E4%BB%80%E4%B9%88%E7%AA%81%E7%84%B6%E7%9B%AF%E4%B8%8A%E8%BE%B9%E7%BC%98AI%EF%BC%9F.md) 与 [OMRON (6645.T) 深度 Tearsheet](https://mojojolite-sketch.github.io/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/omron/refs/index.html) 核查，Agent 将老旧工厂 PLC/ERP 对接胶水代码开发提速 100 倍，对 OnLogic 坚固型工业边缘计算机与棕色产线改造装机需求呈净正向放大效应，同时削弱传统 PLC 厂商依赖专有协议与软件集成壁垒收取封闭溢价的能力：
     - 放大 OnLogic 价值的三条机制：
       1. 互补品降价释放棕色工厂改造需求：存量产线导入边缘 AI 的传统成本瓶颈常在数月级异构 PLC/ERP 对接人天费用；胶水代码开发周期压降两个数量级后，直接降低改造成本门槛并扩大边缘计算项目立项规模。
       2. 胶水代码仍须物理边缘宿主机承载：传统 PLC（如 OMRON NX/NJ）运行 500 µs 硬实时周期扫描与安全联锁，不能承载变长深度学习推理与 IT 协议桥接栈；公有云受断网停线、毫秒级延迟与工艺配方保密红线约束。Agent 生成的 OPC UA / MQTT / ERP 对接代码与 System 1/2 视觉模型仍需驻留在严苛工业环境的物理边缘盒（OnLogic Helix HN / Karbon / Factor 200 / Axial AX300）。
       3. 缓解交割初期的跨体系整合摩擦：OnLogic 交割后保持独立品牌与 OS 中立且双方尚未公布 Sysmac/EtherCAT 原生统一产品线；Agent 自动生成 OPC UA / EtherNet/IP 桥接层可降低客户混搭 OnLogic 边缘盒与多品牌存量 PLC（欧姆龙 / 西门子 / 三菱 / 发那科）的接入门槛。
     - 削弱溢价的两条约束边界：
       1. 跨品牌接入平权削弱协议锁定：同一套 Agent 能力也让竞争对手工控机（研华、德承、宸曜及 RTX Spark PC）低成本对接欧姆龙老旧 PLC，削弱原厂凭借协议熟悉度绑售硬件的软性锁定。
       2. 胜负手集中于不可代码化的物理与交付壁垒：胶水代码趋于商品化后，OMRON 该笔 \$675M（约 4.38× OnLogic 2025 年 \$154.2M 营收）并购的回报更直接依赖硬件工程壁垒——无风扇 `-40°C` 至 `+70°C` / `MIL-STD-810H` 抗振结构、5–10 年 BOM 锁定与带外管理（OOB）、数天交付的北美 BTO 直销体验，以及借边缘盒装机反向拉动 OMRON 视觉相机、传感器与安全 PLC 出货（且产线 99.99% 至 6–8 个 9 准入仍需确定性 PLC 安全联锁、计量校准与全链路追溯兜底，代码提速本身不替代现场验证）。

2. 工业可靠性鸿沟与「10-Second Sprint」准入阈值
   - 容错率台阶差异：消费级数字 AI 在 90% 至 95% 准确率即可商用（剩余 5% 至 10% 由人类兜底修正）；Microduck 舞台演示可容忍 98% 至 99% 成功率；而无人值守工厂的 Physical AI 要求达到 99.99%（4 个 9）乃至 6 至 8 个 9 的可靠性。
   - 「10-second Olympic qualifier（10 秒奥运百米资格线）」比喻：Deepu Talla 认为 Waymo 等自动驾驶已跨过该阈值；下一波逼近或跨过门槛的物理形态集中在两类结构化或半结构化场景——从固定导轨 AGVs/UGVs 升级为自主移动的工厂与仓储 AMRs，以及处理刚性物体的 6-DOF 工业臂与协作机械臂（cobots）。
   - 通用化时间表：能够用一个通用模型免逐任务重训地处理数百至数千种任务的机器人 ChatGPT-moment，被评估仍需 1 至 3 年。

3. 模型路线收敛：从 VLA 到 World-Action Model（WAM）
   - 策略范式沿 LLM → VLM → VLA（如开源模型 GR00T 1.7）演进，最终指向将 Cosmos 世界基础模型与动作策略融合的 World-Action Model（WAM），在物理规律推演与关节动作输出之间建立统一表征。

4. System 0-3 端云协同架构与模型压缩约束
   - 四层闭环时延与算力分配：System 0 负责约 1000 Hz、1-2 ms 级执行器反射控制；System 1 运行于 30-100 Hz，承担端侧实时感知与运动控制；System 2 部署于机身端侧或本地工厂工作站，处理多步规划与任务推理；System 3 作为云端或强模型「call a friend」API 兜底（一手访谈点名 Physical Intelligence pi0.5 API 作为代表路径）。
   - 端侧参数上限与前沿模型蒸馏：在 Three Computers（DGX 数据与训练 + Omniverse/Isaac/Newton 仿真 + Jetson 端侧运行时）约束下，人形机器人机载 VLA 实际受限于 2B-4B 参数规模（远低于 20B-30B）；另一方面，1T 级前沿 LLM 智能密度（如 Claude 5、Kimi K2、DeepSeek V4）已压缩约 30 倍至 10B-40B 区间，并正通过蒸馏继续向 10B 以下收敛。

### 横向对比

| 维度 / 层级 | 运行频率 / 响应时延 | 部署位置与算力载体 | 典型任务与精度要求 | 关键约束或一手代表案例 |
| :--- | :--- | :--- | :--- | :--- |
| System 0 | 约 1000 Hz / 1-2 ms | 关节执行器 / 底层控制器 | 高频反射与力矩稳定 | 硬实时周期限制，无法承载大模型前向推理 |
| System 1 | 30-100 Hz | 机身端侧（Jetson / 2B-4B VLA） | 实时视觉感知与动作输出 | 机载功耗与散热约束，参数上限约 2B-4B（如 GR00T 1.7） |
| System 2 | 低频事件触发 | 端侧芯片或本地工厂工作站（RTX Spark PC） | 长程规划、状态纠错与任务拆解 | 依赖本地算力与确定性工业总线（PLC/ERP）对接 |
| System 3 | 非实时按需调用 | 远端强模型 API（云端） | 异常接管与复杂语义推理 | 举例 Physical Intelligence pi0.5 API，受限于网络时延与可靠性要求 |
| 消费数字 AI vs 工业物理 AI | 容错门槛跨度 2-5 个数量级 | 云端/PC vs 无人产线（DGX+Isaac+Jetson） | 数字 AI 90%-95%（人兜 5%-10%）vs 工厂 99.99% 至 6-8 个 9 | Microduck 舞台演示容忍 98%-99%，尚未等同无人产线节拍 |

### 核心观点

- ==观点==：本工作台推断，NVIDIA 机器人业务通过 Deepu Talla（Edge AI 与商用平台）、研究线团队（LPR Lab 等）与底座工具链（Isaac/Cosmos/GR00T/Jetson）形成「算力+仿真卖水人」结构，其宣称 OpenAI Astra 带来 100 倍资产与胶水代码提速的真实工程意义，在于用外部多模态代理填补工业长尾数字孪生建模的人力瓶颈，从而把机器人厂的验证周期拉进 Isaac/DGX 生态；但从 Microduck 98%-99% 演示成功率到无人工厂 99.99% 乃至 6-8 个 9 产线节拍之间仍有 2 个以上数量级的长尾可靠性缺口，该缺口决定未来 1-3 年落地仍将由结构化 AMRs 与 6-DOF 工业臂主导，通用人形尚无法靠单次大模型蒸馏直接跨过工业准入线。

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
