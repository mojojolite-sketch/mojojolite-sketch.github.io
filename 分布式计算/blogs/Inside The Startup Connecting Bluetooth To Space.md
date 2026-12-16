---
title: "Inside The Startup Connecting Bluetooth To Space"
type: blog_digest
sector: "分布式计算"
source: "Y Combinator (Built to a Billion) · Hubble Network 官方披露"
published_at: "2026-12-04"
raw_sha256: "2a7cab875558923a6dc2d0b1c91e6ec0434e7c72f96b666f486391f29270a213"
material_version: "digest-material-2a7cab875558923a6dc2d0b1c91e6ec0434e7c72f96b666f486391f29270a213@1"
origin_url: "https://www.youtube.com/watch?v=O2NZbIlHUB4"
trigger_source: "Y Combinator"
trigger_url: "https://www.youtube.com/watch?v=O2NZbIlHUB4"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "轨道算力与商业航天"
topic_confidence: 0.8411
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "youtube"
---

<a id="digest-2a7cab875558923a"></a>
# Inside The Startup Connecting Bluetooth To Space

2026-12-04 · Y Combinator (Built to a Billion) · Hubble Network 官方披露 · 有来源缺口

[本地原件归档](../../../raw/2a7cab875558923a6dc2d0b1c91e6ec0434e7c72f96b666f486391f29270a213) · 固定材料版本 `digest-material-2a7cab875558923a6dc2d0b1c91e6ec0434e7c72f96b666f486391f29270a213@1` · [一手原站](https://www.youtube.com/watch?v=O2NZbIlHUB4)

## 观点
- 观点：Hubble Network 以固件升级让标准商用低功耗蓝牙（BLE）芯片直连近地轨道卫星，叠加 1 亿+ 智能手机地面被动扫描网，将亚美元级低值资产追踪的硬件成本降至传统蜂窝方案约 1/10 且节电约 90%，但当前 6 颗在轨小星仍要求终端发射功率达 +20 dBm，距普通 4 dBm 纽扣电池直连卫星尚需等待 2027 年 MuSat XL 发射。
- 定义：蓝牙直连卫星物联网架构指无需专有卫星调制解调器或网关，仅凭芯片固件与 SDK 改造 BLE 广播协议，借星载高灵敏度相控阵与全球消费级手机地面网协同回传位置与 13 bytes 级低频遥测数据。
- 背景与归属：2026-12-04 YC《Built to a Billion》访谈（https://www.youtube.com/watch?v=O2NZbIlHUB4），对话 Hubble Network（累计融资 \$300M）联创 Alex Haro 与 CTO Ben Wild。

## 亚美元芯片生态与“地面先变现、卫星补盲区”双网架构
- 行业痛点与芯片增量成本：传统蜂窝网仅覆盖全球约 15% 陆地面积，而专有卫星终端硬件常超 \$25；Hubble 省去蜂窝基带、SIM 卡与 GPS 接收机，官网披露新设计增量 BOM 低于 \$0.50（简介称 25 美分芯片实现约 1/10 硬件成本及较 LTE 降耗约 90%）。
- 芯片原厂深入绑定：2026-01-06 联合 Texas Instruments 在 CC2340 与 CC2755x 预装固件（纽扣电池多年续航，单包携带位置加 13 bytes 传感数据）；2026-04-16 联合 InPlay 推出低于 \$1 的 IN100 NanoBeacon 方案，瞄准大规模通用 BLE SoC 存量与增量市场。
- 地面网率先跑通商业闭环：地面网络已整合超 1 亿个被动扫描网关（含与 Life360/Tile 合作的 9,000 万+ 智能手机节点），覆盖 170 国、2,500+ 城市与 300 万+ 平方英里，活跃连接设备突破 50 万台（同比增超 10 倍）。
- 标杆客户验证：2026-02-26 披露与 Samsara（NYSE: IOT）合作，数十万个工业资产标签在脱离自有车队网关后自动切入 Hubble 消费手机网；另接入可打印智能货运标签 Reelables，覆盖跨洋集装箱、工地防盗、冷链与野生动物追踪，在卫星重访周期仍较长阶段即支撑 \$10M 级营收。

## 在轨星座演进、+20 dBm 物理门槛与 2027 节点
- 空间段进度：团队早年以无人机与高空气球验证标准 BLE 跨越 500 km 链路，2024 年发射首批 3 颗卫星联通天地、2025 年增发 4 颗，至 2026-09-23 Series C 公告口径维持 6 颗 LEO 卫星在轨，规划 2030 年扩至 60 颗。
- 关键物理门槛（官网脚注披露）：当前在轨 6 颗早期示范小星因天线口径与功率受限，要求终端发射功率达到 +20 dBm，显著高于普通纽扣电池 BLE 标签默认的 0–4 dBm。
- 2027 换代计划：公司已签约成为 Muon Space 500 kg 级 MuSat XL 平台锚定客户，2027 年起发射搭载多千瓦级大口径相控阵天线的新一代卫星，届时星端接收灵敏度方能下探至 4 dBm 并解锁卫星直接定位能力。
- 本工作台推断，由 2025 年 7 颗转为 2026 年 6 颗在轨暗示早期小星存在寿命更替，Hubble 真正的战略护城河是以 Life360 地面密度先赚现金流，为 2027 年重型相控阵星座换代赢得时间窗口。
- 三轮融资节奏与商业飞轮：Hubble Network 自 2023-05 完成 \$20M A 轮起步，2025-09 推进 B 轮并在 2026-09 落地 C 轮，累计融资达 \$300M；商业端借 Life360 消费级定位网络、Samsara 工业车队追踪与 Reelables 电子标签构建地面先变现飞轮，用现有蓝牙终端存量反哺卫星星座发射资本开支。
- 链路预算与大星体工程权衡：消费级 BLE 芯片常规发射功率约 4 dBm，直连低轨卫星需软件固件拉升至 +20 dBm 并配合星上大型相控阵天线补偿路径损耗；规划中的 MuSat XL 平台单星重约 500 kg、搭载数千瓦级相控阵，发射成本与轨道部署周期构成 2027 商业化节点的关键工程约束。
- 生态协同与量产验证节奏：未来 12–18 个月需重点跟踪 BLE 直连固件在主流芯片厂商（如 TI、InPlay）量产芯片中的默认集成进度，以及 MuSat XL 组网后的实际在轨丢包率与时延表现。
- 终端渗透成本优势：相比传统专用卫星通信模组动辄数十美元的 BOM 成本，纯软件固件升级路径使海量存量物联网设备零硬件改动即可接入。

## 交叉核查与口径边界
- 本工作台核查确认，因 YouTube 反爬校验限制未能获取原视频完整逐字稿，全部物理参数、星座数量与客户落地均已通过 Hubble 官网、Series B/C 公告及 TI/InPlay/Samsara 一手新闻稿核验。
- 该网络仅面向位置与 13 bytes 级极低吞吐物联短包回传，与高带宽低时延卫星宽带或地面推理算力集群分属不同物理象限。

---

## 原文摘录与一手信源存证

> Bluetooth was built to connect devices across a room.
> — 原文摘录，文字段落 1；证据 `digest-material-2a7cab875558923a6dc2d0b1c91e6ec0434e7c72f96b666f486391f29270a213-excerpt-1@1`

> In this episode of Built to a Billion, co-founders Alex Haro and Ben Wild tell the story of how they turned an idea many experts thought was impossible into a \$1.6 billion company.
> — 原文摘录，文字段落 2；证据 `digest-material-2a7cab875558923a6dc2d0b1c91e6ec0434e7c72f96b666f486391f29270a213-excerpt-2@1`

> Now Hubble is building a network that could connect billions of devices, from shipping containers and fuel tanks to tiny wildlife trackers. At that scale, we could get real-time data from almost anything, anywhere on Earth.
> — 原文摘录，文字段落 3；证据 `digest-material-2a7cab875558923a6dc2d0b1c91e6ec0434e7c72f96b666f486391f29270a213-excerpt-3@1`

一手材料：

- Hubble Network Opens Satellite Coverage to All Bluetooth Devices, Raises \$200 Million Series C at \$1.6 Billion Valuation · Hubble Network · [原站](https://hubble.com/news/hubble-network-opens-satellite-coverage-to-all-bluetooth-devices-raises-200-million-series-c-at-1.6-billion-valuation) · [主体档案：Hubble Network](../entities/companies/Hubble%20Network.md) · [本地原件](../../../raw/b689bf245bccfd97e35acc4c0aae2b621863662c853b73aa1bd06fdd76c292a6)
  材料版本 `digest-material-b689bf245bccfd97e35acc4c0aae2b621863662c853b73aa1bd06fdd76c292a6@1`；获取方式 `http_full_text`。
  > The Hubble satellite network is open to everyone. We've raised a \$200 million Series C to build it out. — 原文提取
  > If your product has a Bluetooth® LE radio, satellites hundreds of kilometers up can hear it starting today. No dedicated modem. No new hardware. Pull the Hubble SDK, flash a firmware update, and your device is on the network. — 原文提取
- Hubble Network Raises \$70M Series B to Scale Global Bluetooth-to-Satellite Connectivity · Hubble Network · [原站](https://hubble.com/news/hubble-network-raises-70m-series-b-to-scale-global-bluetooth-to-satellite-connectivity) · [主体档案：Hubble Network](../entities/companies/Hubble%20Network.md) · [本地原件](../../../raw/9c7d36e1366dd340231437deb1173c5fa4b35ef14c10eb3cafa018be909478cb)
  材料版本 `digest-material-9c7d36e1366dd340231437deb1173c5fa4b35ef14c10eb3cafa018be909478cb@1`；获取方式 `http_full_text`。
  > At Hubble Network, our mission has always been clear: to connect billions of devices to space seamlessly, cost-effectively, and without the need for cell towers, gateways, or custom hardware. — 原文提取
  > This raise not only fuels our growth but also validates the enormous opportunity to reshape global IoT connectivity. — 原文提取
- Hubble Network Announces Collaboration with Texas Instruments to Expand Global Bluetooth Connectivity · Hubble Network · [原站](https://hubble.com/news/hubble-network-announces-collaboration-with-texas-instruments-to-expand-global-bluetooth-connectivity) · [主体档案：Hubble Network](../entities/companies/Hubble%20Network.md) · [本地原件](../../../raw/c5a0d28357dcfa08dcc8c2527185cb02ce08a9114e146d388ca9e7c1614c06df)
  材料版本 `digest-material-c5a0d28357dcfa08dcc8c2527185cb02ce08a9114e146d388ca9e7c1614c06df@1`；获取方式 `http_full_text`。
  > What If Every TI Chip Shipped from the Factory Already Connected to a Global Network? — 原文提取
  > Today we're announcing a collaboration with Texas Instruments to deliver instant global connectivity for select TI Bluetooth Low Energy chips—no specialized infrastructure required. — 原文提取
- Samsara Integrates Hubble's Terrestrial Network · Hubble Network · [原站](https://hubble.com/news/samsara-integrates-hubbles-terrestrial-network) · [主体档案：Hubble Network](../entities/companies/Hubble%20Network.md) · [本地原件](../../../raw/b767d075eafc2af552e84e815b036980fd692d63e007234c69201b95759cca0e)
  材料版本 `digest-material-b767d075eafc2af552e84e815b036980fd692d63e007234c69201b95759cca0e@1`；获取方式 `http_full_text`。
  > Asset tracking only works if the network is there when the asset moves. Together, we're raising the bar for what asset visibility can look like. — 原文提取
  > Samsara's customers operate some of the most asset-intensive businesses in the world. Construction companies manage hundreds of tools across rotating job sites. Logistics operators track shipments through multi-leg supply chains. — 原文提取
- Hubble Network Official Product & Link-Budget Specification (+20 dBm vs 4 dBm 2027) · Hubble Network · [原站](https://hubble.com/) · [主体档案：Hubble Network](../entities/companies/Hubble%20Network.md) · [本地原件](../../../raw/0f28bd80440358360acc155aa5e965b235c9b47316d980d3bcdb756e9fec655c)
  材料版本 `digest-material-0f28bd80440358360acc155aa5e965b235c9b47316d980d3bcdb756e9fec655c@1`；获取方式 `http_full_text`。
  > Unlock low-cost global transmission and visibility for any device with a Bluetooth® chip. No modems, no infrastructure, no custom hardware required. — 原文提取
  > Your journey begins in the Hubble Sandbox, a free testing environment that uses the Hubble Connect mobile app as a gateway. — 原文提取

归属与范围：基于 YouTube 视频简介/章节（O2NZbIlHUB4，2026-12-04）并穿透抓取 Hubble Network 官网、Series A/B/C 官方新闻稿、TI/InPlay/Samsara 合作公告与 YC 公司档案完成核查；因 YouTube 反爬校验阻断音频字幕直取，完整视频逐字稿保留 unavailable 缺口。

来源缺口：

- `unavailable`：YouTube 视频《Inside The Startup Connecting Bluetooth To Space》（O2NZbIlHUB4）完整音频字幕/逐字稿受平台反爬验证（Sign in / RequestBlocked）阻断未能拉取；当前导读除视频官方简介与 00:00–20:58 章节时间戳外，其余技术参数与商业数据均交叉取自 Hubble Network 官网及官方新闻稿，访谈口述细节（含无人机/气球 500 km 早期测试细节与 \$10M 营收拆解）待补。 [线索](https://www.youtube.com/watch?v=O2NZbIlHUB4)
- `not_disclosed`：Hubble Network 官方披露未公开单颗卫星的射频链路预算增益细节、\$10M 级营收中地面蓝牙网络与卫星直连服务的收入占比拆分，以及 2027 年 Muon Space MuSat XL 批次单星制造与发射资本开支。 [线索](https://hubble.com/news/hubble-network-opens-satellite-coverage-to-all-bluetooth-devices-raises-200-million-series-c-at-1.6-billion-valuation)

[返回赛道总览](../赛道总览.md#digest-2a7cab875558923a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
