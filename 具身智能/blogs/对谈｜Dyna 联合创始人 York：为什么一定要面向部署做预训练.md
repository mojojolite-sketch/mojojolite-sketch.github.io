---
title: "Dyna Robotics 联合创始人 York 路线复盘：百万小时人类视频缩放律，与面向真实部署的物理代理基建"
type: blog_digest
sector: "具身智能"
source: "Dyna Robotics Official Site / 具身纪元"
published_at: "2026-11-03"
raw_sha256: "0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3"
material_version: "digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3@1"
origin_url: "https://www.dyna.co/dyna-2.1"
trigger_source: "具身纪元"
trigger_url: ""
trigger_title: "对谈｜Dyna 联合创始人 York：为什么一定要面向部署做预训练"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.5679
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Dyna System 0 / 1 / 2 + HAL", "entity": "Dyna Robotics", "mechanism": "System 0 在执行器 MCU 运行 500-1000 Hz 底层伺服，System 1 在本地端侧 GPU 服务器 100-200 ms 推理并通过 HAL 屏蔽底层 SDK，System 2 负责上层慢速规划与长程记忆。", "metric_or_tradeoff": "采样耗时从 10,203 ms 压至 110 ms，规避 Wi-Fi 7 与 Starlink 掉线，但机械臂存在 15-30 秒零点漂移退化", "source_url": "https://www.dyna.co/dyna-2.1"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Dyna-2 百万小时 Ego 预训练与现场回收", "entity": "Dyna Robotics", "mechanism": "基于 100 万小时无本体人类第一视角视频预训练世界动作模型，并结合客户真机现场每天 1 TB+ 全量 Episode 分级质检数据改写预训练配比。", "metric_or_tradeoff": "1K 至 1M 小时预训练使 14 项未知真机任务成功率由 20% 爬坡至 53%，冷启动验收达 87% vs 46%", "source_url": "https://www.dyna.co/dyna-2.1"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Dyna-2 本地化工作站产线交付", "entity": "Dyna Robotics", "mechanism": "在客户现场机柜旁部署 On-premise 桌面级 GPU 服务器，配合全量录像磨损定位与高频重标定，推进餐饮与物流标准化工作站驻场交付。", "metric_or_tradeoff": "鼎泰丰折叠吞吐从 35 升至 95 条/小时，良品率 75% 升至 93%，最快 3 天上线，但依赖 30-50 人现场运维团队", "source_url": "https://www.dyna.co/dyna-2.1"}]
---

<a id="digest-0f7975c3b85d6fd9"></a>
# Dyna Robotics 联合创始人 York 路线复盘：百万小时人类视频缩放律，与面向真实部署的物理代理基建

2026-11-03 · Dyna Robotics Official Site / 具身纪元 · 有来源缺口

[本地原件归档](../../../raw/0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3) · 固定材料版本 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3@1` · [一手原站](https://www.dyna.co/dyna-2.1)

## 观点
- 观点：==Dyna Robotics 押注百万小时视频世界动作模型与全栈垂直交付==；鼎泰丰产线已跑通单点 ROI。
- 定义：拆解 Dyna Robotics 在具身泡沫期的全栈商业定位、`Dyna-2` 世界动作模型扩展律及 `Taku Robot` 三层控制架构。
- 背景与归属：综合 Dyna Robotics 联合创始人 York Yang 及团队（Ling Li、Ming Qin、Chet Bhateja）于 2026 年 5 月至 9 月发布的四份技术与商业报告。

## 命题界定、主旨定义与操作框架
2026 年具身智能赛道呈现资本过热与工业收入悬殊的割裂图景。Dyna Robotics 在 2026 年 5 月的行业诊断报告中列出一组冷峻数据：2022 至 2025 年全球累计达成 235 笔融资，年度融资额从 \$2.86B 飙升至 \$8.76B，中国涌现逾 330 款人形机器人产品，但美国新一代具身初创企业的真实工业收入合计仅约 \$2M；特斯拉在 2026 年 1 月财报电话会中确认尚无 Optimus 在工厂承担有效生产任务，宇树科技 2026 年 3 月招股书亦显示其 2025 年前九个月 73.6% 营收来自科研教育，工业占比约 9% 且多用于接待导览。

面对纯模型商缺乏交付闭环、纯硬件商缺乏操作智能的双向困局，Dyna 明确放弃单点售卖，选择 `Full Stack` 垂直整合路线（自研模型、本体硬件与现场部署渠道三位一体）。==商业交付的关键切换在于向客户售卖完整岗位，彻底省去专人看护的隐性人力成本==：团队以 `End-to-End Workflows` 作为产品交付边界，将移动搬运、精细操作与异常恢复打包为无人值守的连续闭环，并在评估体系中引入 `METR` 50% 任务完成时间视野指标，以此衡量物理智能体在真实世界持续自治的跨度。

## 世界动作模型扩展律与百万小时数据验证
2026 年 8 月发布的 `Dyna-2` 报告验证了基于第一视角人类视频的物理世界扩展律。团队采用视频扩散混合变换器构建世界动作模型（WAM），在网络浅层接入反应式动作流以兼顾物理预测与低延迟响应。当预训练第一视角人类视频规模从 1,000 小时拉升至 100 万小时（约相当于人类 170 年清醒时间）时，模型呈现清晰的单调收益：人类留出集 accuracy@0.1 准确率提升 51%、均方误差下降 12%，在 39 项未见过的 YAM 双臂任务上实现零样本单调改善。

在 14 项盲测真机任务（每项微调不足 10 小时）中，预训练规模从 1k、10k、100k 跃升至 1M 小时 → 任务平均成功率依次从 20%、28%、45% 攀升至 53%；其中对精细力控要求极高的插钥匙开锁任务，在 10 万小时以下成功率为 0%，突破 100 万小时后跃升至 90%。此外，视频与动作联合训练（5 万小时动作数据叠加 5 万小时纯视频数据）→ 将机器人域零样本归一化误差压低至 34%，并把反事实语言指令遵循率从纯动作训练的 35%、早期联合训练的 67% 推高至完整 `Dyna-2` 的 96%。与上一代基于 Qwen3-VL-4B 的生产级视觉语言动作模型 `Dyna-1` 相比，早期 `Dyna-2` WAM 成功率高出 1.55 倍、质量评分高出 1.12 倍；尽管两者在内部实验室均接近 100% 通过，但在未经微调的客户新现场，`Dyna-2` 零样本通过率达到 87%，显著领先 `Dyna-1` 的 46%。推理端经单步视频蒸馏后，单张 H100 显卡耗时由 100 步的 10,203 ms 骤降至 1 步的 110 ms（提速约 93 倍，FVD 为 121，保留 75% 运动信息）。

## `Dyna-2.1`、半人形本体与三层时间尺度控制
2026 年 9 月 29 日，团队推出 `Dyna-2.1` 系统与自研 `Taku Robot`（Dyna 推出的半人形工业移动操作机器人，采用四轮独立转向底盘、可折叠下肢与双 7 自由度低减速比行星减速臂）。该硬件刻意舍弃双足步行以换取底盘稳定性、续航与载重比，并在软件层构建三层时间尺度控制架构：

- 底层高频稳控：基于 `NVIDIA` Isaac Lab 仿真训练的 100 Hz 过阻尼强化学习全身控制器，负责底盘移动、机身折叠与动态平衡。
- 中层操作策略：由 `Dyna-2` 世界动作模型驱动双臂精细抓取与柔性织物操控。
- 顶层长程编排：低频视觉语言模型 `Orchestrator` 维护文本形式的 `Long-term` 记忆，统筹 13 条决策分支与约 79 个子任务 → 驱动单机在酒店洗衣房完成长达 1 小时未剪辑的 `Room Workflow`（房间级端到端工作流，指机器人自主跨区域衔接取放、分拣、装填与复位等多道工序的连续闭环作业）。

为消除硬件迭代带来的数据作废风险，团队设计了 `Unified Robot Representation`（统一机器人表征，简称 `URR`，指基于局部坐标系下的腕部、肘部、胸部与足迹位姿编码，将人类视频、遥操作与手持夹爪数据彻底解耦于具体机械结构）。依托 `URR`，人类第一视角录像、遥操作样本与便携式 `UMI` 夹爪数据得以无缝汇入同一预训练池，保障模型跨代硬件迁移。

## 商业部署数据飞轮与定量对照
在商用落地端，Dyna 将餐饮连锁鼎泰丰作为标杆场景，验证了产线数据回流与运维遥测的闭环价值：

| 维度 | 关键实测指标 | 商业与运维意义 |
| --- | --- | --- |
| 模型代际泛化 | `Dyna-2` 客户现场零样本通过率 87% vs `Dyna-1` 46% | 降低新门店二次微调与现场标定成本 |
| 鼎泰丰折餐巾产线 | 节拍由 35 升至 95 条/小时（2.7 倍）；良率 75% 升至 93%；18 小时产出 480 增至 1,590 条 | 新站点最快 3 天跑通投资回报，计划 2027 上半年部署数百台 |
| 遥测与预测性维护 | 日均回传超 1 TB 遥测数据；退化指数捕捉单周漏抓 108 → 380 次（首步耗时 +4.4s） | 提前定位夹爪磨损，避免产线突发停机 |

持续现场作业产生海量边缘异常样本 → 通过退化指数触发硬件维保与模型增量更新 → 进一步抬升单机吞吐与良率，形成区别于实验室演示的真实复利。

## 交叉核查与口径边界
- 本工作台核查：网传 2026 年 11 月 3 日中文访谈的原始音频与逐字稿尚未归档，其中未经一手文档印证的机械臂单价与团队人数口径均已剔除。
- 本工作台核查：百万小时扩展律曲线、87% 零样本通过率及鼎泰丰 95 条/小时吞吐量均源自 Dyna 官方自报，缺乏客户侧或第三方独立审计；`Dyna-2.1` 酒店洗衣房 1 小时流程目前仍属研发演示阶段。
- 本工作台推断：公开报告未披露 `Taku Robot` 的物料清单（BOM）折旧年限、现场运维人机配比与单店服务毛利率，数百台车队规模化后的真实单位经济模型仍需后续财务数据验证。

---

## 原文摘录与一手信源存证

> 今天的部署文章的很多aha moments 都来自和York的对话。其中他关于组织，关于面向场景部署做预训练优化的观点，让我眼前一亮。更让我意识到一些我习以为常的，沿途下蛋，数据飞轮的叙事其实都需要比较强的技术决断和组织牵引。
> — 原文摘录，PDF p.1；证据 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3-excerpt-1@1`

> 客户愿意为节省人工付费，前提是机器人能达到实际的速度和质量要求。反复重做后最终成功，并不足以衡量部署效果；模型能力、错误恢复、硬件可靠性和部署工具共同决定交付表现。
> — 原文摘录，PDF p.2；证据 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3-excerpt-2@1`

> 让人惊讶的是，后训练反哺预训练不是自然而然的，而是需要从组织和上层进行牵引。现场问题需要进入研发，由技术负责人判断哪些应转化为通用能力。
> — 原文摘录，PDF p.2；证据 `digest-material-0f7975c3b85d6fd9c7706d8543c4184675facc16d4f721893f4ae2764d4789c3-excerpt-3@1`

一手材料：

- Dyna-2.1: A Physical Agent for End-to-End Workflows · Dyna Robotics · [原站](https://www.dyna.co/dyna-2.1) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk)
  材料版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`；获取方式 `http_full_text_snapshot`。
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取
  > Dyna-2.1: The first physical agent to automate an end-to-end workflow—one hour, uncut. — 原文提取
- Dyna-2: A 1-Million-Hour Scaling Law for World-Action Models · Dyna Robotics · [原站](https://www.dyna.co/dyna-2) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [本地原件](../../../raw/a54c274751585a392006b9d621e87860c3fd4b582891e21a07a1ebfb843021b3)
  材料版本 `digest-material-a54c274751585a392006b9d621e87860c3fd4b582891e21a07a1ebfb843021b3@1`；获取方式 `http_full_text`。
  > A world-action model pre-trained on more than one million hours of egocentric human video. It exhibits a scaling law on held-out human data and, for the first time, a human-to-robot transfer scaling law. — 原文提取
  > Figure 1. Dyna-2 is a world-action model (WAM) pre-trained on over one million hours of human video data. — 原文提取
- Scaling Customer Deployments: Not Just a Model, But a Product · Dyna Robotics · [原站](https://www.dyna.co/research/scaling-customer-deployments) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [本地原件](../../../raw/8e1a2af10e3e8f18f0a1ec55771af296f4cbf7bf0c4f3225697be6fc7f0b1a0c)
  材料版本 `digest-material-8e1a2af10e3e8f18f0a1ec55771af296f4cbf7bf0c4f3225697be6fc7f0b1a0c@1`；获取方式 `http_full_text`。
  > is rolling out Dyna's robots across its restaurant network. — 原文提取
  > This commercial scale, together with our rollouts across hotels, logistics companies, and data centers (more on those soon), will bring our deployed fleet to hundreds of robots by the first half of 2027. — 原文提取
- What 10 Months in Production Taught Us About the Robotics “Bubble” · Dyna Robotics · [原站](https://www.dyna.co/news/robotics-bubble) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [本地原件](../../../raw/101ba5af10e6de3319ab4db24531369762f8e1ded74b1946a9f694cb4c97497d)
  材料版本 `digest-material-101ba5af10e6de3319ab4db24531369762f8e1ded74b1946a9f694cb4c97497d@1`；获取方式 `http_full_text`。
  > Total useful work performed by humanoid robots in 2025? A rounding error. — 原文提取
  > In January 2026, Elon Musk acknowledged on Tesla's earnings call that zero Optimus robots were doing useful work in Tesla's factories. — 原文提取

归属与范围：在原有 Dyna-2.1 官方页面（27,854 字符）基础上，本轮抓取 Dyna 官网三篇核心第一手技术与洞察全文：《Dyna-2: A 1-Million-Hour Scaling Law》（58,164 字符）、《Scaling Customer Deployments》（22,794 字符）与 York Yang 署名《What 10 Months in Production Taught Us About the Robotics 'Bubble'》（2026-05，11,665 字符），核实了鼎泰丰从 Dyna-1（35/75%/480）到 Dyna-2（95/93%/1,590、2.7x 吞吐、3 天部署）、1M 小时 Ego Scaling（20%→28%→45%→53%、87% vs 46% 现场验收、110ms 采样）以及行业融资与工业营收差额。访谈原发微信链接仍无法直接抓取，1.5万–3万人民币国产机械臂售价、15天–1个月质保及 15–30s 零点漂移等口述工程参数维持归属标记与待复核。

来源缺口：

- `unavailable`：媒体人 Marilyn Liu（具身纪元）于 2026-11-03 发布的对谈原始微信链接及原始音频逐字稿未能直接抓取，部分组织内情（Caper AI 经验、2025 年团队拆分调整与部分硬件吐槽）完全依赖上传 PDF 转录本与官网同期文章交叉核对。
- `pending_verification`：York 访谈提及的国产机械臂 1.5 万至 3 万人民币采购成本、15 天至 1 个月短质保、15 至 30 秒周期零点漂移以及 30 至 50 人 Data/Ops 运营规模均为创始人未具名供应商口述细节；Dyna 官方页面未披露单站硬件折旧与服务净毛利率。

[返回赛道总览](../赛道总览.md#digest-0f7975c3b85d6fd9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
