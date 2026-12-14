---
title: "Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）"
type: blog_digest
sector: "AI产业与商业"
source: "Audrow Nash Podcast"
published_at: "2026-12-10"
raw_sha256: "13be6b4501803a74e1745ce802a8eab46aea60327e34007dd69dafeb965b20d1"
material_version: "digest-material-13be6b4501803a74e1745ce802a8eab46aea60327e34007dd69dafeb965b20d1@1"
origin_url: "https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap"
trigger_source: "Maxinsights"
trigger_url: "https://www.linkedin.com/posts/maxinsights-ai_maxinsights-has-grown-from-200-hours-to-2-activity-7537236147001896961-ML-6"
trigger_title: "Maxinsights Ai Maxinsights Has Grown From 200 Hours To 2 Activity 7537236147001896961 Ml 6"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
topic_confidence: 0.9184
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-13be6b4501803a74"></a>
# Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）

2026-12-10 · Audrow Nash Podcast · 有来源缺口

[本地原件归档](../../../raw/13be6b4501803a74e1745ce802a8eab46aea60327e34007dd69dafeb965b20d1) · 固定材料版本 `digest-material-13be6b4501803a74e1745ce802a8eab46aea60327e34007dd69dafeb965b20d1@1` · [一手原站](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap) · [触发线索（Maxinsights）](https://www.linkedin.com/posts/maxinsights-ai_maxinsights-has-grown-from-200-hours-to-2-activity-7537236147001896961-ML-6)

## 观点

- 观点：Maxinsights 将具身数据从作坊采集推向工业流水线，硬件自研、AI 质检闭环与 8 国近 4,000 人车队构成供给壁垒。
- 定义：Maxinsights CEO YG Yuan 复盘 2025 至 2026 年从 200 小时扩张至 200 万小时第一视角人类手部数据的工程与运营体系。
- 背景与归属：Audrow Nash Podcast 访谈，利益披露为 Maxinsights CEO 自述业务进展。

## 供给曲线：从 200 小时到 200 万小时的跃迁

Maxinsights 在 2025 年初接下首笔 200 小时订单（来自美国头部大模型公司），随后在不到两年内完成四级跳：2025 年中后期累计达 20,000 小时，2026 年初突破 200,000 小时，截至 2026 年 12 月已累计交付 200 万小时第一视角人类手部操作视频（折合约 228 个日历年）。

当前满负荷月产能可达 450,000 小时，按此节奏新增下一个 100 万小时仅需约 10 周。公司已签约 30 余家物理 AI 与机器人团队，并在 2026 年 10 月完成由 Peak XV Partners 领投的 3,000 万美元种子轮融资（Tola Capital、South Park Commons、INCE Capital 与 Alumni Ventures 跟投）。

## 采集硬件栈：EgoCapture 与 MaxGlove

Maxinsights 早期从 GoPro 头盔与外骨骼原型起步，发现传统手部手套与外骨骼校准耗时过长、难以规模化，因而转向以视觉为主、多模态传感为辅的自研硬件路线：

- EgoCapture 头戴设备：采用双目鱼眼（stereo fisheye）多摄布局，顶部配置摄像头俯拍双手动作，电池后置以平衡佩戴重心，外观与佩戴感接近普通鸭舌帽，支持日常高频作业；算法端直接追踪单手 21 个关节点（3D 手部姿态误差小于 4 毫米）、头部姿态及上半身与全身骨骼（身体关节点误差小于 2 厘米），并结合空间定位重建作业 3D 环境。
- MaxGlove 触觉力传感手套：针对纯视觉无法观测握力、物体重量、接触压力、阻力与滑动的盲区，研发柔性触觉手套并可与第一视角系统集成部署，减少传统方案的反复校准成本；该设备正与 Genesis AI 联合测试，访谈中亦将其与 UMI 等数据采集范式进行对照。

## 数据管线与 8 国车队运营：MaxLoop 闭环

真实家庭、餐厅与酒店场景存在手部遮挡、多人入镜、佩戴戒指或手套及运动模糊等干扰，通用标注工具失效率高。Maxinsights 将采集、质检、标注、筛选与交付全部收归自研，形成五步流水线：

- 全球车队与场景多样性：在 8 个国家协调近 4,000 名采集员（总部位于加州圣克拉拉，在中国、印度尼西亚设有办公室，并计划拓展土耳其与墨西哥），由现场团队配合在真实居住与商业环境按自然速度录制，避免棚拍摆拍导致的数据分布偏差。
- MaxLoop 实时质检与自动标注：基于自有数据训练的 MaxEgo（手部与身体姿态）与 MaxVLM（视频动作切分）完成四层语言标注（环境、任务、子任务、双手指令，例如左手扶瓶、右手拧盖的起止时刻）与接触热图提取。视频上传后由 MaxLoop Monitor 即时打分，一旦出现手部出画等问题，采集员当日即可收到反馈并重拍（此前反馈周期为 1 至 2 周）。
- 效率与质量指标：自动标注占比已从 2025 年初的 0% 提升至 2025 年底的 40%，再升至当前的 90%；数据质量评分由 8.5 提升至 8.9（2026 年 Q4 目标为 99% 自动化与 9.2 分），98% 交付数据通过四阶段自动质检，人工审核团队规模缩减 90%，审核成本下降约 80%。

## 客户验证与规模化约束

头部客户验证方面，Maxinsights 为 Genesis AI 的 GENE-26.5 模型贡献了 200,000 小时第一视角数据（最大单一贡献方），同时也是 Dyna Robotics 世界动作模型 Dyna-2 的最大数据供应商（Dyna 约 100 万小时第一视角数据中多数采购自 Maxinsights）。

本工作台推断，对照行业关于 Open Source AI with Base（开源 AI 与基础数据底座）的演进路径，Maxinsights 以专有硬件与闭环数据构建商业护城河；当行业需求从 200 万小时迈向 1,000 万小时量级时，瓶颈将集中于跨国上传带宽与存储基础设施、采集员规模扩张（需扩展至 15,000 至 20,000 人）后的质量衰减控制，以及第一视角纯视频边际收益递减后向触觉力数据（MaxGlove）切换的硬件成本与良率爬坡。

## 交叉核查与口径边界

本工作台核查显示，Maxinsights 在 2026 年 10 月种子轮公告与 12 月播客访谈（LinkedIn 同步动态「Maxinsights Has Grown From 200 Hours To 2」，Activity 编号 7537236147001896961-ML，附播客 Link）之间存在局部口径差异与披露边界：

| 核查项 | 近期口径 | 一手实证与边界 |
| --- | --- | --- |
| 车队规模与国家数 | 2026-12 访谈称 8 国近 4,000 名采集员 | 2026-10 种子轮报道曾称 6 国超 5,000 名承包商，本工作台核查属活跃在岗与累计注册口径差异 |
| 审核降本幅度 | Business Wire 称人工审核团队缩减 90%、成本降约 80% | 为 Maxinsights 单方自述，未披露单小时采集成本与毛利率明细 |
| 数据体量与定价 | 披露累计 200 万小时、月产能 450,000 小时 | 原始存储规模（TB/PB）及分级定价标准未在公开访谈摘录中披露 |

---

## 原文摘录与一手信源存证

> Maxinsights Ai Maxinsights Has Grown From 200 Hours To 2 Activity 7537236147001896961 Ml
> — 原文摘录，文字段落 1；证据 `digest-material-13be6b4501803a74e1745ce802a8eab46aea60327e34007dd69dafeb965b20d1-excerpt-1@1`

> Maxinsights, Link；含指标 200 Hours；关联未决问题「Open Source AI with
> — 原文摘录，文字段落 2；证据 `digest-material-13be6b4501803a74e1745ce802a8eab46aea60327e34007dd69dafeb965b20d1-excerpt-2@1`

一手材料：

- Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan · Audrow Nash Podcast · [原站](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap) · [主体档案：Audrow Nash Podcast](../entities/companies/Audrow%20Nash%20Podcast.md) / [主体档案：Maxinsights](../entities/companies/Maxinsights.md) · [本地原件](../../../raw/6b352f7b713bcacd30c5532ac7ae690528eadb41e9be49dd2975e5247471606e)
  材料版本 `digest-material-6b352f7b713bcacd30c5532ac7ae690528eadb41e9be49dd2975e5247471606e@1`；获取方式 `http_full_text`。
  > YG Yuan told me Maxinsights went from 200 hours of human hand video in 2025 to 2 million hours in 2026, coordinating nearly 4,000 operators across eight countries. — 原文提取
  > I sat down with YG Yuan, co-founder and CEO of Maxinsights, to hear how his team turns everyday human tasks into robotics training data for imitation learning. — 原文提取

归属与范围：已由 LinkedIn 增量链接（2026-12-12）穿透至上游一手访谈 Audrow Nash Podcast 第 30 期（2026-12-10，1 小时 36 分，嘉宾 Maxinsights 联合创始人兼 CEO YG Yuan），并交叉核验 Maxinsights 2026-10-26 Business Wire 3,000 万美元种子轮公告与官方 X 账号披露数据。LinkedIn 原帖需登录访问，已记入 gaps；其余硬件、管线与产能指标均锚定一手访谈与官方公告。

来源缺口：

- `unavailable`：LinkedIn 原始帖子页面（activity-7537236147001896961-ML-6）受平台登录墙限制未能直接抓取完整逐字文本，已穿透至其对应的 2026-12-10 Audrow Nash Podcast 第 30 期一手访谈与官方公告补齐事实。 [线索](https://www.linkedin.com/posts/maxinsights-ai_maxinsights-has-grown-from-200-hours-to-2-activity-7537236147001896961-ML-6)
- `not_disclosed`：200 万小时视频语料的精确原始存储规模（TB/PB）、客户单小时分级报价以及数据采集毛利率未在公开访谈摘录与种子轮公告中披露。 [线索](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap)
- `unavailable`：一手获取失败：Waymo, Google and Microsoft Alums Raise \$30M to Build the Data Layer for Physical AI (ReadTimeout) [线索](https://www.businesswire.com/news/home/20261022672609/en/CORRECTING-and-REPLACING-Waymo-Google-and-Microsoft-Alums-Raise-%2430M-to-Build-the-Data-Layer-for-Physical-AI)
- `unverified_claim`：实体关系入库跳过 (Maxinsights --produces--\> MaxGlove)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `unverified_claim`：实体关系入库跳过 (Maxinsights --supplies--\> Dyna Robotics)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖

[返回赛道总览](../赛道总览.md#digest-13be6b4501803a74) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
