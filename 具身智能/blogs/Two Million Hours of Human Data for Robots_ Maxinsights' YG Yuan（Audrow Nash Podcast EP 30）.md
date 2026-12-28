---
title: "Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（Audrow Nash Podcast EP 30）"
type: blog_digest
sector: "具身智能"
source: "Audrow Nash Podcast"
published_at: "2026-12-10"
raw_sha256: "868751b5bb0a4b0ad39cc82c285b25c6aefe497268347e2274b05d444968c0a4"
material_version: "digest-material-868751b5bb0a4b0ad39cc82c285b25c6aefe497268347e2274b05d444968c0a4@1"
origin_url: "https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap"
trigger_source: "高工人形机器人"
trigger_url: "https://mp.weixin.qq.com/s/v0wpk8c3xECybYyBTZcojw"
trigger_title: "Maxinsights创始人万字对谈：机器人数据需求涨了30%？是30倍！"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.909
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "podcast"
---

<a id="digest-868751b5bb0a4b0a"></a>
# Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan（Audrow Nash Podcast EP 30）

2026-12-10 · Audrow Nash Podcast · 有来源缺口

[本地原件归档](../../../raw/868751b5bb0a4b0ad39cc82c285b25c6aefe497268347e2274b05d444968c0a4) · 固定材料版本 `digest-material-868751b5bb0a4b0ad39cc82c285b25c6aefe497268347e2274b05d444968c0a4@1` · [一手原站](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap) · [触发线索（高工人形机器人）](https://mp.weixin.qq.com/s/v0wpk8c3xECybYyBTZcojw)

## 观点

- 观点：Maxinsights CEO 袁宇光称 2026 年机器人高质量训练数据需求较上年至少达 ==30 倍==，自研直管采集网已交付超 ==200 万小时==人类操作视频。
- 定义：本文系前 Open Robotics 工程师 Audrow Nash 播客 EP 30（2026-12-10）访谈，拆解 Maxinsights 从 200 小时到 200 万小时的硬件、运营与触觉管线。
- 背景与归属：Audrow Nash Podcast 一手访谈，受访者为 Maxinsights 联创兼 CEO 袁宇光；规模、营收与需求增速属公司自报口径。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_868751b5_fig1.webp)
![触发稿配图](assets/auto_web_868751b5_fig2.webp)
![触发稿配图](assets/auto_web_868751b5_fig3.webp)
![触发稿配图](assets/auto_web_868751b5_fig4.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

具身智能模型在 2026 年跨过简单抓取门槛，仍受制于真实世界长尾操作数据供给。Maxinsights 定位物理 AI 基础设施商，将人类日常双手活动转化为模仿学习与基础模型训练数据，并向评估、部署阶段延伸。

- EgoCapture（自研头戴数采硬件）：四颗鱼眼 RGB 相机配电池后置平衡结构（前二拍手部、侧二拍全身姿态），配惯性测量单元（IMU），放弃主动结构光以双目测深。
- Data Pipeline（多级数据处理管线）：自研模型提取单手 21 个关键点骨架、头部与全身姿态、4D 三维时空环境重建，同时输出任务与子任务级语言描述（方向、左右手、物体颜色、场景区分）并内置隐私过滤。
- MaxLoop（自研采集运营与质检平台）：直管全球采集员、回传当日质量评分与线索提报，避免外部供应商不可控与事后抽检滞后。
- MaxGlove（自研触觉手套）：手背集成传感器与电池，掌面与手指内置力敏电阻传感器（Force Resistive Sensor，FSR），补齐纯视觉缺失的接触力信息。

## 扩产路径、需求结构与质量约束

### 1. 从 200 小时到 200 万小时的运营与硬件迭代

袁宇光曾任伊顿（Eaton）1.5 亿美元业务线负责人（5 万名员工规模），2014 年联创工业机器人公司并部署超 1,000 台（采 100 万张图像训练小模型，后被收购）；2023 年受叠衣服视频启发后访谈 200 多位 UC Berkeley 博士生，2024 年排除故障率高的遥操作与时机未到的合成数据，锁定第一视角人类数据。

- 早期硬件淘汰：外骨骼过重难单人穿戴、早期手套需频繁校准（每 1–2 小时重校） → 转向视觉头戴方案（GoPro 视野窄、广角畸变裁边丢手） → 定型四鱼眼 EgoCapture（太暗或强光场景跳过以保双目深度）。
- 规模跳变：2025 年首批 200 小时耗时 2 个月、第二批 2 万小时再耗时 2 个月 → 2026 年在墨西哥、美国、土耳其、越南、泰国、印尼、中国、南非 8 国直管近 4,000 人（正拓展巴西与东欧），覆盖家庭、工厂与酒店 5 万个场景，累计 200 万小时（约 228 年），接近 PB 级。
- 报酬与回传：参照当地生活水平上浮 30%–40% 支付采集员，采用类似 DoorDash 的直管模式；低带宽地区线下汇集或邮寄，不走实时串流以防断网与耗电。
- 多样性与隐私：不同国家叠衬衫与洗碗习惯差异直接拓展预训练任务分布；设备端提示叠加中心侧隐私保护模型，剔除未成年人等私人画面。

### 2. 买方演化、30 倍需求与质量退化规律

- 买方扩圈：由早期机器人基础模型与跨本体厂商（覆盖 ABB、库卡、优傲双臂操作，曾合作 Dyna-2 与 Genesis AI 的 GENE-26.5 等）及人形本体厂 → 拓展至通用大模型厂商（提及 OpenAI 的 Astra 6 在简单拾放任务已稳定可用），湾区绝大多数前沿实验室已建立合作。
- 需求与模型壁垒：袁宇光明确将 30 倍定义为客户高质量需求增速（按合同收入自称领域最大数据伙伴）；早期标注停留「喝水」级别 → 现需区分左右手、抓握方式、移动方向与场景，处理数据的自研模型成为新壁垒。
- 遮挡、切片与格式策略：手部离画与物体遮挡分情况建模（出框无法直测、遮挡状态由模型推定姿态） → 按场景与任务自动时间切片；不拘泥单一输入接口，保留原始录像以便新特征出现时回溯再提取，让数据与下游模型匹配。
- 丰田生产体系（TPS）约束：开一家咖啡馆与经营星巴克属两类难度 → 满负荷压榨人员会导致质量下滑 30%–40%，必须在每道上游工序守门并预留缓冲余量；解决当前瓶颈后该能力成为壁垒，下一阶段又演变为新瓶颈。

### 3. 触觉补位与 2027 落地节奏

- 触觉短板：纯视觉无法记录伸入口袋摸钥匙等非视觉接触力 → MaxGlove 以力敏电阻传感器切入，优先攻克可规模化与跨场景免频繁重校；同时明确客户并非「来多少买多少」，质量、多样性与规模化缺一不可。
- 行业节奏判断：原预期三年发生的变化已在 2026 年集中兑现，预计 2027 年成为通用机器人实际应用起点（工业机器人留守原产线，通用机器人先入仓储物流、酒店与办公室，再入家庭）。
- 基础设施延伸：数据商后续竞争覆盖预训练、后训练、部署前排错平台与现场部署周期压缩；若按两年后 2,000 万小时量级推演，每新增一种传感模态都需重建处理与质检管线。

## 交叉核查与口径边界

本工作台核查（对比库内 2026-10 至 2026-11 记录）：

| 核查项 | 本次播客（12-10） | 库内记录 | 边界 |
| :--- | :--- | :--- | :--- |
| 人数/国别 | 近 4,000 人 / 8 国 | Dealroom：5,000+ 人 / 6 国；BW/PB：8 国 | 活跃与在册口径未拆分 |
| 小时状态 | 已处理交付超 200 万 h | Dealroom：采 200 万+ / 就绪 150 万 | 未拆分原始与就绪折算 |
| MaxGlove | 首度披露力敏电阻 FSR | 此前仅披露与 Genesis AI 共测 | 排布、采样率与漂移未公开 |
| 需求/收入 | 需求 30 倍；收入最大 | PitchBook：2026 预计 \$250M ARR | 公司自报，缺审计与毛利 |

---

## 原文摘录与一手信源存证

> 最早开始为具身智能企业采集数据时，袁宇光给团队提的要求相当简单。 “只要是用到双手的事情，我们都要。” 彼时，团队甚至没有一套明确的数据采集标准。他们花了两个月，完成了最初200小时的人类第一视角（Ego）数据采集。 随后的两个月，他们采集了2万小时的Ego数据。 一年多后的今天，袁宇光创办的Maxinsights已经拥有一支分布在全球8个国家、近4000人的数据采集团队，累计采集超过200万小时的人类操作数据，相当于228年。
> — 原文摘录，文字段落 1；证据 `digest-material-868751b5bb0a4b0ad39cc82c285b25c6aefe497268347e2274b05d444968c0a4-excerpt-1@1`

> 2014年，我联合创办了第一家机器人公司。后来，我们在实际生产环境中部署了超过1000台机器人。
> — 原文摘录，文字段落 2；证据 `digest-material-868751b5bb0a4b0ad39cc82c285b25c6aefe497268347e2274b05d444968c0a4-excerpt-2@1`

一手材料：

- Two Million Hours of Human Data for Robots: Maxinsights' YG Yuan · Audrow Nash Podcast · [原站](https://audrownashpodcast.com/episodes/maxinsights-yg-yuan-2q8qap) · [主体档案：Audrow Nash Podcast](../entities/companies/Audrow%20Nash%20Podcast.md) / [主体档案：Audrow Nash](../entities/people/Audrow%20Nash.md) · [本地原件](../../../raw/6b352f7b713bcacd30c5532ac7ae690528eadb41e9be49dd2975e5247471606e)
  材料版本 `digest-material-6b352f7b713bcacd30c5532ac7ae690528eadb41e9be49dd2975e5247471606e@1`；获取方式 `http_full_text`。
  > YG Yuan told me Maxinsights went from 200 hours of human hand video in 2025 to 2 million hours in 2026, coordinating nearly 4,000 operators across eight countries. — 原文提取
  > I sat down with YG Yuan, co-founder and CEO of Maxinsights, to hear how his team turns everyday human tasks into robotics training data for imitation learning. — 原文提取

归属与范围：已穿透微信触发稿定位并核验 Audrow Nash Podcast EP 30 原站（2026-12-10）及 YouTube 视频源，按 secondary\_wrapper 直接基于一手访谈整理 V5 导读；已与库内 2026-10 至 2026-11 Maxinsights 档案完成交叉核查（4,000 vs 5,000+ 人、8 vs 6 国、200 万交付 vs 150 万就绪、新增 FSR 传感器披露）。

来源缺口：

- `not_disclosed`：需求增长 30 倍、累计交付超 200 万小时、按合同收入为领域最大数据伙伴等指标均为 CEO 袁宇光访谈自报口径，未披露单小时定价、毛利率、续费留存率或第三方审计基准。
- `not_disclosed`：MaxGlove 力敏电阻传感器（FSR）空间排布、采样率、漂移重校周期及与市售手套的量化对比未公开。

[返回赛道总览](../赛道总览.md#digest-868751b5bb0a4b0a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
