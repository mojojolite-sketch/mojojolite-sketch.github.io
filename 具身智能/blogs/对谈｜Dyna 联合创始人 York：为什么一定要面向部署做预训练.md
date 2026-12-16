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

- 观点：Dyna Robotics 押注模型、硬件与部署渠道垂直整合，依托 100 万小时人类第一视角视频预训练世界动作模型（WAM），在未见客户现场将零样本验收率从 46% 提至 87%，但移动半人形本体的经济性仍有待成本披露验证。
- 定义：本篇交叉梳理 Dyna Robotics 官网发布的 Dyna-2、Dyna-2.1、客户部署复盘及行业泡沫观察四份一手报告，拆解其跨本体缩放律、URR 任务空间解耦与生产数据飞轮机制。
- 背景与归属：素材源自 Dyna Robotics 官网及联合创始人 York Yang 于 2026 年 5 月至 9 月发布的四篇技术与商业报告，涵盖 Ling Li、Ming Qin 与 Chet Bhateja 等研发成员披露及 Maxinsights 数据合作，经本工作台交叉核查。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · 对谈｜Dyna 联合创始人 York：为什么一定要面向部署做预训练](assets/auto_pdf_0f7975c3_p1.webp)
<!-- primary-visual-gallery:end -->

## 行业泡沫界定与全栈垂直整合选择

- 融资过热与真实工业营收倒挂：York Yang 援引数据称，2022 至 2025 年机器人领域完成 235 笔融资，年融资额从 \$2.86B 增至 \$8.76B，中国厂商推出超 330 款人形产品，但美国新一代机器人公司合计真实工业营收仅约 \$2M。
- 头部同业落地现状参照：文章同时引述特斯拉 2026 年 1 月财报会确认工厂内尚无 Optimus 从事有效生产作业，以及宇树 2026 年 3 月招股书显示 2025 年前九个月人形收入中科研教育占 73.6%、工业部署仅占 9%。
- 为何拒绝纯模型或纯硬件路线：Dyna 指出机器人缺乏浏览器的全球分发层或汽车的存量装机基数，实验室高分无法映射到客户半年留存率，因此必须打通模型、硬件与现场渠道，以完整岗位角色替代仍需人工频繁补料的单点任务。

## Dyna-2 世界动作模型与百万小时跨本体缩放律

- 反应式混合架构降低延迟：Dyna-2 基于视频扩散主干构建混合 Transformer 世界动作模型，通过流匹配联合预测未来视频潜变量与动作序列，推理时仅运行接入早期层的轻量动作流，兼顾世界建模能力与端侧响应速度。
- 百万小时第一视角视频单调缩放：团队将人类第一视角操作视频从 1,000 小时扩展至 100 万小时（约合 170 年人类清醒经验），人类保留集 accuracy@0.1 提升 51%、均方误差降 12%；在零机器人预训练条件下，39 项未见 YAM 双臂任务零样本误差同步单调改善。
- 真机后训练涌现高阶操作能力：在 14 项真机盲测中（每项微调数据不超 10 小时），随预训练规模跨越 1k、10k、100k 至 1M 小时，平均归一化得分由 20% 攀升至 28%、45% 与 53%；其中精密开锁扭钥匙任务在 100k 小时以下均为 0%，至 1M 小时跃升至 90%。
- 纯视频协同训练驱动跨本体迁移：消融实验显示，在 5 万小时手部标注数据上叠加无动作标签的纯视频未来预测，可将零样本机器人域归一化误差压降至 34%；同条件盲测下早期 Dyna-2 成功率为生产级 VLA 模型 Dyna-1（Qwen3-VL-4B）的 1.55 倍。
- 一步视频蒸馏加速 93 倍：通过动态目标追踪蒸馏，团队在单卡 H100 上将 3 秒三视角视频采样从 100 步 10,203 毫秒压缩至 1 步 110 毫秒，FVD 为 121、动作幅度保留 75%，大幅优于 DMD2 单步方案。

## Dyna-2.1、Taku 本体与生产现场数据飞轮

- 三层时间尺度解耦长程工作流：针对酒店洗衣房 79 步串联、13 个长程记忆分支的复合衰减难题，Dyna-2.1 推出四全向轮加折叠下肢与双 7 自由度低减速比行星臂半人形 Taku，结合 100 赫兹过阻尼强化学习控制器、Dyna-2 中层技能与低频视觉语言编排器，完成 1 小时未剪辑洗衣房全流程演示。
- 统一表征 URR 实现跨硬件数据复用：URR 仅在局部坐标系描述腕、肘、胸与底盘足印位姿，使人类视频、遥操与 UMI 数据跨本体通用，硬件迭代时仅需在 Isaac Lab 仿真重训底层控制器，保留全部历史策略资产。
- 鼎泰丰实测跨过商业回报阈值：在鼎泰丰门店，Dyna-2 将餐巾折叠节拍从 Dyna-1 的 35 条每小时（75% 良率、18 小时约 480 条）提至 95 条每小时（2.7 倍提速、93% 良率、18 小时 1,590 条），新站点部署周期压缩至最短 3 天，公司预计 2027 年上半年部署车队达数百台。
- 每日 TB 级遥测剥离机械磨损与模型退化：上线车队日均回传超 1 TB 原始数据，后端混合自动标注将作业切片为标准工序阶梯图，曾借周度漏抓次数由 108 次激增至 380 次提前锁定夹爪磨损，通过退化指数主动派单维护。

- 从固定工位到移动长程的商业跨越：鼎泰丰餐巾折叠验证了单工位高频重复作业的回报模型，但酒店洗衣房与数据中心运维涉及多房间移动、门体开闭与跨小时状态追踪，Taku 能否在真实客户现场复现 3 天快速交付周期，是检验其全栈整合含金量的下一关键节点。
- 硬件迭代与数据资产解耦的长期复利：通过 URR 将历史百万小时人类视频、遥操及 UMI 数据与具体电机和连杆参数隔离，Dyna 在每次迭代机械臂或更换减速器方案时免去了推倒重采的高昂沉没成本，这在硬件尚未收敛的具身早期阶段构成实质性竞争优势。

- 数据经济学与长程评估标尺：在 Full Stack 架构下，Dyna 坚持“Cheapest Data That Teaches”原则，优先用海量低成本人类第一视角视频补齐视觉物理先验，再以少量真机遥操完成精调；面向 End-to-End Workflows，高层编排器维护文本形态 Long-term 记忆，并引入 METR 提出的 50% 任务完成时间视界作为物理 AI 代理长程自主能力的量化标尺。

## 交叉核查与口径边界

- 信源缺口与自测口径限制：本工作台核查发现，2026 年 11 月 3 日中文对谈原始音频与逐字稿未能直接归档，所涉国产臂报价与内部组织编制等口述细节因缺乏原件未予采信；同时官网全部验收率与产能数据均为公司自报，包含品牌宣发与招聘意图。
- 商业经济性未解边界：本工作台推断，URR 解耦与每日 TB 级生产飞轮已构成 Dyna 显著的工程壁垒，但 Dyna-2.1 洗衣房流程仍处研发演示阶段，且官方尚未披露 Taku 整机物料成本折旧、单站运维人力配比与服务净毛利率。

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
