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

- 观点：==Maxinsights 在不到两年内将具身人类操作数据从 200 小时扩至 200 万小时，靠自研头戴与触觉硬件、8 国车队及 AI 质检闭环建立供给壁垒==；单位成本与毛利未披露。
- 定义：Maxinsights 通过定制多摄头戴 EgoCapture、柔性触觉手套 MaxGlove 与自动标注闭环 MaxLoop，将真实人类日常动作转化为物理 AI 训练数据。
- 背景与归属：Audrow Nash Podcast 第 30 期对 Maxinsights 联创兼 CEO YG Yuan 的专访，属创始人自述业务进展。

## 命题界定、主旨定义与操作框架

传统工业机械臂（如 ABB、KUKA）依赖确定性编程完成刚性重复任务，难以处理叠衣服、折纸盒等柔性物体操作。新一代物理 AI 转向 Imitation（模仿学习，即让机器人观察并复现人类操作轨迹，像孩童成长为熟练工人一样习得泛化技能）及跨本体基础模型。Maxinsights 联创兼 CEO YG Yuan（UC Berkeley 校友、前伊顿自动化 1.5 亿美元业务负责人、2014 年首创视觉机器人公司并于疫情期间被收购）在 2023 年调研 200 余位 UC Berkeley 博士生后，将真问题锁定为：如何以工业级规模与稳定质控持续供给真实人类操作数据。

- 三类数据路径取舍：公司在 2024 年初先后实测遥操作（硬件故障频发、难以全天扩量）、合成数据（类比自动驾驶，需在已有强基座模型后才适合放大）与第一视角人类数据，最终选定以人类日常作业为源头、经自研模型加工成训练就绪数据的基础设施路线。
- 标志性操作框架：硬件、全球车队与模型后处理全部自研，依次经由 EgoCapture/MaxGlove 本地录制、低带宽区依托集中网络点（如咖啡馆）离线 Upload（集中上传，避开耗电不稳的实时推流）、Middle（中间层隐私脱敏与 MaxLoop 自动标注）及四阶段当日返工质检交付客户。
- 需求爆发因果流：具身团队与通用大模型厂商同步入局物理 AI，YG Yuan 估算 2026 年数据需求同比增至少 30 倍（3000%） → 公司弃用笨重外骨骼并自研轻量视觉与质检流水线 → ==交付规模从 2025 年初 200 小时跃至 2026 年 12 月超 200 万小时，满负荷月产能 45 万小时==（失效边界：高负荷冲量易触发丰田体系揭示的质量滑坡，满载单人质量可降 30%–40%）。

## 硬件栈演进：从外骨骼、GoPro 到 EgoCapture 与 MaxGlove

访谈复盘了 Maxinsights 为支撑千人级日更采集而完成的四代硬件迭代。早期外骨骼穿戴过重、单人难穿脱，传统数据手套每换房间或隔 1–2 小时即需重校准，均无法规模化运营。

- 消费级原型教训：团队早期把 GoPro（消费级运动相机，最初绑在自行车头盔上拍手部）作原型，实测普通镜头视场角（FOV）窄易出画，改鱼眼去畸变又裁切边缘；主持人核对离线录制与无结构光时，YG Yuan 多次以 Correct（确认口径：全系纯 RGB 相机加离线存储，未用红外结构光）明确了取舍。
- EgoCapture 多目双鱼眼头戴：自研量产头戴前方配两颗鱼眼拍双手、两侧配两颗鱼眼追人体姿态，仅凭双目视差测算 3D 空间距离并内置 IMU，电池后置平衡重心、佩戴近鸭舌帽；算法输出单手 21 关节点（3D 误差 <4mm）、头姿与全身骨骼（误差 <2cm），弱光或强反光场景主动拒采。
- MaxGlove 触觉手套：针对纯视觉无法观测掏钥匙时的握力、重量与滑动盲区，自研柔性织物手套在手掌、拇指与手指分区嵌入力敏电阻传感器与手背 IMU，省去高频重校准损耗。
- 多模态延伸：团队同步布局腕部相机（虽易碰撞物体、增加运营难度）及 UMI（通用操作接口，人类手持夹爪录制并迁移至机器人夹爪），预计多模态将成为 2027 年训练主流。

| 硬件方案 | 传感配置与输出 | 规模化优劣与适用定位 |
| --- | --- | --- |
| 早期外骨骼与传统手套 | 机械连杆或高频校准传感 | 可获真值，但穿戴重、每 1–2 小时重校准，无法千人级扩量 |
| GoPro 头盔原型 | 单目普通镜头或鱼眼 RGB | 采购快，但 FOV 窄或去畸变裁边，手部易出画导致废片率高 |
| EgoCapture 头戴 | 4 颗 RGB 鱼眼双目测距 + IMU | 电池后置轻便耐用，输出 21 手部关节点（<4mm）与全身骨骼（<2cm） |
| MaxGlove 与腕摄 / UMI | 力敏电阻矩阵 + IMU / 腕摄 / 夹爪 | 补齐握力与接触触觉盲区，联合 Genesis AI 测试应对 2027 需求 |

## 8 国车队运营、MaxLoop 管线与客户验证

完成 Million Hours（百万小时级第一视角数据，200 万小时折合约 228 个日历年，新增下一个 100 万小时仅需约 10 周）交付背后，是类星巴克品控标准的跨国车队与自动质检体系。

- 全球车队与地理多样性：总部位于加州圣克拉拉，在美、墨、土、越、泰、印尼、中、南非 8 国协调近 4,000 名采集员并拓展巴西，报酬高于当地生活标准 30%–40%；YG Yuan 强调 Diversity（跨地域生活与任务分布多样性，如欧美用洗碗机而亚洲多手洗、东南亚叠衣各异）可拓宽预训练覆盖面，避免棚拍偏差。
- 隐私脱敏与自动标注：端侧提示叠加中间层隐私模型自动剔除未成年人、敏感画面与无关人员，只留操作者双手；自有数据训练的 MaxEgo（姿态）与 MaxVLM（切分）输出四层语言标注（环境、任务、子任务、左右手起止指令）与接触热图。
- 质检效率因果流：传统人工审核滞后 1–2 周致返工损耗高 → MaxLoop Monitor 上传当日即时打分并触发出画/模糊重拍 → ==自动标注升至 90%、质量分提至 8.9，人工审核缩减 90%、成本降约 80%==（失效边界：98% 过四阶段质检，2026 Q4 目标 99% 与 9.2 分未兑现，降本系单方自述）。
- 客户验证与融资：受 NDA（保密协议，限制公开湾区头部大模型与机器人全名单）约束，公司透露覆盖湾区绝大多数 Top 10/20 实验室及 30 余家物理 AI 团队，系 Genesis AI（GENE-26.5 贡献 20 万小时）与 Dyna Robotics（Dyna-2 约 100 万小时最大供应商）最大单源；2026 年 10 月获 Peak XV Partners 领投 \$3,000 万种子轮。
- 2027 落地节奏展望：谈及 Imagine（对两年后跃至 2,000 万小时与机器人进厂入户的设想），YG Yuan 称 2026 年一年走完原预计三年进展，2027 年将是仓储、酒店与家庭演示起点，并以 Probably（审慎估计口径）判断节奏仍可能更快，前提是补齐后训练与部署纠错工具链。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| 车队规模差异 | 2026-12 访谈称 8 国近 4,000 名采集员 | 本工作台核查 2026-10 种子轮报道称 6 国超 5,000 名承包商，属活跃在岗与累计注册差异。 |
| 成本与毛利留白 | 自述审核团队缩减 90%、成本降约 80% | 本工作台核查全篇未披露单小时成本、分级定价、存储 TB/PB 规模及毛利率，无法独立验真。 |
| 1,000 万小时瓶颈 | 强调质量一致性与多模态迭代是壁垒 | 本工作台推断冲刺千万小时级时，跨国带宽、万人级质控衰减与 MaxGlove 良率成本将是关键约束。 |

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
- `pending_verification`：实体关系入库跳过 (Maxinsights --produces--\> MaxGlove)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `pending_verification`：实体关系入库跳过 (Maxinsights --supplies--\> Dyna Robotics)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖

[返回赛道总览](../赛道总览.md#digest-13be6b4501803a74) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
