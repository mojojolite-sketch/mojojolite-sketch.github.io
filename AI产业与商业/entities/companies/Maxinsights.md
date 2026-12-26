# Maxinsights

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：Maxinsights 公司官方网站。 Maxinsights 官方 LinkedIn 主页。
- 关联账号与官方入口：
  - linkedin（Maxinsights）：[账号主页](https://www.linkedin.com/company/maxinsights-ai/) · 登记对象 `digest-publisher-539fbfafe05d60808873f77e` — Maxinsights 官方 LinkedIn 主页。
  - web（Maxinsights）：[机构／作者主页](https://www.maxinsights.ai/) · 登记对象 `digest-publisher-0119e3c0582045cad3b4a0e1` — Maxinsights 公司官方网站。

<!-- curated-profile:begin -->
## 0. 核心商业模式、经营账本与官方文献目录（Curated Dossier）

> [!IMPORTANT]
> - ==商业模式与爆发杠杆==：把具身数据采集从作坊式众包改造为丰田生产方式（TPS）工业流水线，以「第一视角人手操作视频 + 自研硬件位姿/触觉真值」绕开昂贵慢速的真机遥操作瓶颈；仅融 \$30M 种子轮（Peak XV 领投）即跑出 2026 预计 \$250M ARR（服务 30+ 客户、前三大占 30%，具名供应 Dyna-2 与 Genesis AI `GENE-26.5` 20 万小时，曾 1.5 周闪付 30 万+ 小时现货）。
> - ==三层自研壁垒与制造良率定律==：确立「可用训练工时单价」与「单位新增物理信息成本」双标尺——`MaxSLAM` 硬同步双目+IMU 将空间轨迹误差压至 4.24 mm / 99.90% 完整率；`MaxLoop` 当日质检砍掉 90% 审校人力与 80% QC 成本，将四道门连乘良率从 $(95\%)^4=81\%$ 拉升至 $(99\%)^4=96\%$（月吞吐 45 万小时）；`MaxGlove` 触觉手套切入接触力模态（目标 2027 采 100 万小时力数据）。
> - ==核心多空分水岭==：\$250M 预计运行率中「现货库集中脉冲交付 vs 8 份长期经常性合同续约留存」的真实成色，以及下游基模向自建真机闭环演进（对照 Eidon AI 停摆复盘）时，公司向 `Train → Evaluate → Deploy` 评测部署层转型的兑现度。

### 📚 官方工程研究与核心披露目录

| # | 发布日期 | 栏目与编号 | 官方标题与核心干货 | 一手原站 | 深度导读 |
| :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | 2026-09-09 | MI-RSCH-001<br/>Official Research | 《Beyond 1M Hours: The Data Scaling Laws of Physical AI》<br/>确立百万小时后 Scale (Breadth) × Density (Depth) 正交双轴、五元物理状态转移 $S_t=(H_t,B_t,O_t,C_t,E_t)$、四道门连乘制造良率（$(95\%)^4=81\% \to (99\%)^4=96\%$）与千万小时主动状态引擎；实锤供应 Dyna-2 与 GENE-26.5。 | [beyond-1m-hours.html](https://www.maxinsights.ai/beyond-1m-hours.html)<br/>[field-notes.html](https://www.maxinsights.ai/field-notes.html) | 阅读导读 → |
| 2 | 2026-08-20 | Tech Blog<br/>Spatial Engine | 《MaxSLAM: Millimeter-Level Spatial Trajectories for Egocentric Embodied AI Data》<br/>五级软硬协同双目+IMU 空间轨迹引擎；20 序列 58.37 min 光学动捕对账实现 ATE RMSE = 4.24 mm、P95 = 8.63 mm、0.57°、99.90% 帧完整率，较 Basalt (80.12 mm) 降错 94.7% 并消除 ORB-SLAM3 (74.3%) 丢帧碎裂。 | [maxslam.html](https://www.maxinsights.ai/maxslam.html) | 阅读导读 → |
| 3 | 2026-05-18 | Collaboration<br/>Research Hub #3 | 《Maxinsights Egocentric Data Now Embedded in the Training of Leading Robotic Foundation Models》<br/>隐身期首篇官方合作宣言：披露 Tola Capital 早期支持、六大洲工程化采集网嵌入硅谷主流基模与 Genesis AI (GENE-26.5)；本篇同步全量拆解官网 09 大结构化物理模态 与 Easy/Medium/Hard 三级复杂度规范。 | [LinkedIn Pulse 原文](https://www.linkedin.com/pulse/maxinsights-egocentric-data-now-embedded-training-leading-myp4c) | 阅读导读 → |
| 4 | 2026-10-29<br>2026-11-09 | Product Launch<br/>& Newsroom | 《\$30M 种子轮暨 MaxLoop / MaxGlove 首发 + PitchBook \$250M ARR 专访全账本》<br/>拆解丰田生产方式（TPS）五步闭环、MaxLoop 当日质检（审校团队 -90%、成本 -80%、月吞吐 45 万h）、MaxGlove（破除市售手套 10–20 min/天瓶颈，目标 2027 采 100 万h 力数据），以及 \$250M 预计年化运行率、1.5 周闪付 30 万+h、Top-3 占 30% 与 Train→Evaluate→Deploy 17 岗位转型验真。 | [Business Wire 更正稿](https://www.businesswire.com/news/home/20261022672609/en/)<br/>[PitchBook 专访](https://pitchbook.com/news/articles/physical-ais-data-boom-is-a-race-to-get-out-of-the-data-business) | 阅读导读 → |

### 📊 核心经营、产能与自研软硬件参数总表

| 维度 | 核心指标与核验口径 | 一手出处锚点 |
| :--- | :--- | :--- |
| 创始团队 | CEO 袁宇光（YG Yuan）：上海交大 / UC Berkeley MBA，前 Mega Gear Robotics 联创（并购退出）、前 Eaton 最年轻高管团队负责人（管 \$150M 业务线 / 1,500+ 人）；CTO 汪堃（Kun Wang）：北大，前 Google X / Waymo 早期工程师、轻舟智航 QCraft 联创（1,000+ 人 / 量产超 100 万辆） | Business Wire (2026-10-29) |
| 融资与估值坐标 | \$30M 种子轮（Peak XV Partners 领投，Tola Capital、South Park Commons、INCE Capital 渶策资本、Alumni Ventures 参投） | Business Wire (2026-10-29) |
| 营收与客户结构 | 2026 预计年化运行率 \$250M ARR（2025 几近 \$0）；服务 30+ 家客户（含 8 份经常性年框），前三大客户占总营收 30%；具名标杆含 Dyna Robotics (Dyna-2)、Genesis AI (GENE-26.5, 20万h) | PitchBook (2026-11-09) & BW |
| 全球采集与库存 | 横跨 8 国（美/墨/土/中/泰/越/印尼/南非）直管 4,000–5,000+ 名采集员、覆盖 50,000+ 真实场景；累计实采 >200 万小时，模型就绪现货 150 万小时，月吞吐 45 万小时/月（曾 1.5 周交付 30 万+h） | BW (2026-10-29) & PitchBook |
| 三件套与战略延伸 | ① MaxSLAM（4.24 mm ATE / 0.57° / 99.90% 完整率）；② MaxLoop（当日反馈，审校人力 -90% / 质检成本 -80%）；③ MaxGlove（Genesis AI 共测，目标 2027 采 100 万h 力数据）；向 Train → Evaluate → Deploy 延伸（Ashby 在招 17 岗含仿真评测与 FDE） | `maxslam.html` / maxinsights.ai / Ashby |
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← Kun Wang（汪堃） · 创立 · co-founder [2025-01-01..至今]（human_certified/verified）
- → [Eidon AI](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Eidon%20AI.md) · 竞争 / 对标 [2026-04-02..至今]（human_certified/verified）
- → [Dyna Robotics](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Dyna%20Robotics.md) · 供应百万小时级第一视角数据 (Dyna-2 WAM)（human_certified/verified）
- → [Genesis AI](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Genesis%20AI.md) · 供应 200,000h 数据 & 共测 MaxGlove (GENE-26.5)（human_certified/verified）
- ← [Yuguang (YG) Yuan（袁宇光）](../people/Yuguang%20%28YG%29%20Yuan.md) · 任职 / 隶属 · CEO（decision1_verified/verified）
- ← [柏川数据（ByteTree.AI）](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/%E6%9F%8F%E5%B7%9D%E6%95%B0%E6%8D%AE%EF%BC%88ByteTree.AI%EF%BC%89.md) · S1 对照：国内实训场外协 vs 全球硬件同步真值（decision1_verified/verified）
- ← [Peak XV Partners](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/funds/Peak%20XV%20Partners.md) · 领投 \$30M 种子轮 (具身良率数采管线)（human_certified/verified）
- ← [Yuguang (YG) Yuan（袁宇光）](../people/Yuguang%20%28YG%29%20Yuan.md) · 创立 · co-founder [2025-01-01..至今]（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）](../../blogs/Two%20Million%20Hours%20of%20Human%20Data%20for%20Robots_%20Maxinsights%27%20YG%20Yuan%EF%BC%88%E4%BB%8E%20200%20%E5%B0%8F%E6%97%B6%E5%88%B0%20200%20%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%9AMaxinsights%20%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E7%A1%AC%E4%BB%B6%E3%80%81%E8%BD%A6%E9%98%9F%E4%B8%8E%E7%AE%A1%E7%BA%BF%E5%A4%8D%E7%9B%98%EF%BC%89.md)

2026-12-10 · 来源：Audrow Nash Podcast · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Two%20Million%20Hours%20of%20Human%20Data%20for%20Robots_%20Maxinsights%27%20YG%20Yuan%EF%BC%88%E4%BB%8E%20200%20%E5%B0%8F%E6%97%B6%E5%88%B0%20200%20%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%9AMaxinsights%20%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E7%A1%AC%E4%BB%B6%E3%80%81%E8%BD%A6%E9%98%9F%E4%B8%8E%E7%AE%A1%E7%BA%BF%E5%A4%8D%E7%9B%98%EF%BC%89.md) · [微信原件](../../../../raw/13be6b4501803a74e1745ce802a8eab46aea60327e34007dd69dafeb965b20d1) · 固定版本 `digest-material-13be6b4501803a74e1745ce802a8eab46aea60327e34007dd69dafeb965b20d1@1`

> Maxinsights Ai Maxinsights Has Grown From 200 Hours To 2 Activity 7537236147001896961 Ml

> Maxinsights, Link；含指标 200 Hours；关联未决问题「Open Source AI with

关联一手材料：

- Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（Audrow Nash Podcast）· [原站](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap) · [本地原件](../../../../raw/6b352f7b713bcacd30c5532ac7ae690528eadb41e9be49dd2975e5247471606e) · 版本 `digest-material-6b352f7b713bcacd30c5532ac7ae690528eadb41e9be49dd2975e5247471606e@1`
  > YG Yuan told me Maxinsights went from 200 hours of human hand video in 2025 to 2 million hours in 2026, coordinating nearly 4,000 operators across eight countries. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：LinkedIn 原始帖子页面（activity-7537236147001896961-ML-6）受平台登录墙限制未能直接抓取完整逐字文本，已穿透至其对应的 2026-12-10 Audrow Nash Podcast 第 30 期一手访谈与官方公告补齐事实。 [线索](https://www.linkedin.com/posts/maxinsights-ai_maxinsights-has-grown-from-200-hours-to-2-activity-7537236147001896961-ML-6)（关联：[《Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）》](../../blogs/Two%20Million%20Hours%20of%20Human%20Data%20for%20Robots_%20Maxinsights%27%20YG%20Yuan%EF%BC%88%E4%BB%8E%20200%20%E5%B0%8F%E6%97%B6%E5%88%B0%20200%20%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%9AMaxinsights%20%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E7%A1%AC%E4%BB%B6%E3%80%81%E8%BD%A6%E9%98%9F%E4%B8%8E%E7%AE%A1%E7%BA%BF%E5%A4%8D%E7%9B%98%EF%BC%89.md)）
- `not_disclosed`：200 万小时视频语料的精确原始存储规模（TB/PB）、客户单小时分级报价以及数据采集毛利率未在公开访谈摘录与种子轮公告中披露。 [线索](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap)（关联：[《Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）》](../../blogs/Two%20Million%20Hours%20of%20Human%20Data%20for%20Robots_%20Maxinsights%27%20YG%20Yuan%EF%BC%88%E4%BB%8E%20200%20%E5%B0%8F%E6%97%B6%E5%88%B0%20200%20%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%9AMaxinsights%20%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E7%A1%AC%E4%BB%B6%E3%80%81%E8%BD%A6%E9%98%9F%E4%B8%8E%E7%AE%A1%E7%BA%BF%E5%A4%8D%E7%9B%98%EF%BC%89.md)）
- `unavailable`：一手获取失败：Waymo, Google and Microsoft Alums Raise \$30M to Build the Data Layer for Physical AI (ReadTimeout) [线索](https://www.businesswire.com/news/home/20261022672609/en/CORRECTING-and-REPLACING-Waymo-Google-and-Microsoft-Alums-Raise-%2430M-to-Build-the-Data-Layer-for-Physical-AI)（关联：[《Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）》](../../blogs/Two%20Million%20Hours%20of%20Human%20Data%20for%20Robots_%20Maxinsights%27%20YG%20Yuan%EF%BC%88%E4%BB%8E%20200%20%E5%B0%8F%E6%97%B6%E5%88%B0%20200%20%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%9AMaxinsights%20%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E7%A1%AC%E4%BB%B6%E3%80%81%E8%BD%A6%E9%98%9F%E4%B8%8E%E7%AE%A1%E7%BA%BF%E5%A4%8D%E7%9B%98%EF%BC%89.md)）
- `pending_verification`：实体关系入库跳过 (Maxinsights --produces--\> MaxGlove)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）》](../../blogs/Two%20Million%20Hours%20of%20Human%20Data%20for%20Robots_%20Maxinsights%27%20YG%20Yuan%EF%BC%88%E4%BB%8E%20200%20%E5%B0%8F%E6%97%B6%E5%88%B0%20200%20%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%9AMaxinsights%20%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E7%A1%AC%E4%BB%B6%E3%80%81%E8%BD%A6%E9%98%9F%E4%B8%8E%E7%AE%A1%E7%BA%BF%E5%A4%8D%E7%9B%98%EF%BC%89.md)）
- `pending_verification`：实体关系入库跳过 (Maxinsights --supplies--\> Dyna Robotics)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）》](../../blogs/Two%20Million%20Hours%20of%20Human%20Data%20for%20Robots_%20Maxinsights%27%20YG%20Yuan%EF%BC%88%E4%BB%8E%20200%20%E5%B0%8F%E6%97%B6%E5%88%B0%20200%20%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%9AMaxinsights%20%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E7%A1%AC%E4%BB%B6%E3%80%81%E8%BD%A6%E9%98%9F%E4%B8%8E%E7%AE%A1%E7%BA%BF%E5%A4%8D%E7%9B%98%EF%BC%89.md)）

- [《Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（从 200 小时到 200 万小时：Maxinsights 具身数据硬件、车队与管线复盘）》](../../blogs/Two%20Million%20Hours%20of%20Human%20Data%20for%20Robots_%20Maxinsights%27%20YG%20Yuan%EF%BC%88%E4%BB%8E%20200%20%E5%B0%8F%E6%97%B6%E5%88%B0%20200%20%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%9AMaxinsights%20%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E7%A1%AC%E4%BB%B6%E3%80%81%E8%BD%A6%E9%98%9F%E4%B8%8E%E7%AE%A1%E7%BA%BF%E5%A4%8D%E7%9B%98%EF%BC%89.md)：已由 LinkedIn 增量链接（2026-12-12）穿透至上游一手访谈 Audrow Nash Podcast 第 30 期（2026-12-10，1 小时 36 分，嘉宾 Maxinsights 联合创始人兼 CEO YG Yuan），并交叉核验 Maxinsights 2026-10-26 Business Wire 3,000 万美元种子轮公告与官方 X 账号披露数据。LinkedIn 原帖需登录访问，已记入 gaps；其余硬件、管线与产能指标均锚定一手访谈与官方公告。
