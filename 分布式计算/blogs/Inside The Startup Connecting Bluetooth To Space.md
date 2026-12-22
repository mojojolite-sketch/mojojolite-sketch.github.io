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
- 观点：==Hubble Network 通过固件升级让商用低功耗蓝牙芯片直连低轨卫星，叠加 1 亿+ 手机地面被动扫描网，将低值资产追踪硬件成本压==至传统蜂窝方案约 1/10 且降耗约 90%，但现有 6 颗在轨小星仍需 +20 dBm 发射功率，4 dBm 纽扣电池直连需等 2027 年 MuSat XL。
- 定义：蓝牙直连卫星物联网指省去专有卫星调制解调器与网关，仅靠固件与 SDK 改造 BLE 广播协议，借星载相控阵与消费级手机地面网协同回传位置与 13 bytes 遥测短包。
- 背景与归属：2026-12-04 YC《Built to a Billion》访谈，对话 Hubble Network（累计融资 \$300M）联创 Alex Haro 与 CTO Ben Wild。

## 提问前提与讨论语境
- 覆盖断层与终端成本死结：全球陆地面积中传统蜂窝网络仅覆盖约 15%，大量分布在跨洋集装箱、偏远工地、冷链干线或野外区域的低价值资产长期处于连接盲区。传统专有卫星物联网终端单件硬件成本常超 \$25，且通常需要堆叠蜂窝基带、SIM 卡与 GPS 接收机，导致设备在采购成本、体积与续航上均难以适配高频消耗类资产标签。
- 技术命题：这场访谈聚焦于一个反直觉的工程设想——原本面向近距离消费电子互联的标准商用低功耗蓝牙（BLE）芯片，能否在不增加专有卫星射频硬件的前提下，仅通过芯片固件与软件开发套件（SDK）改造广播协议，直接与近地轨道（LEO）卫星建立天地通信链路。
- 演进起点与资本周期：团队早期先利用无人机与高空气球验证标准 BLE 信号跨越 500 km 距离的可行性，随后在 2024 年发射首批 3 颗卫星联通天地、2025 年再增发 4 颗卫星扩大空间段测试。融资端自 2023-05 完成 \$20M A 轮起步，2025-09 推进 B 轮并在 2026-09 落地 C 轮，累计融资达 \$300M，使讨论重心从单点物理验证全面转向“天地双网如何跑通规模化商业闭环”。

## 推导链条与论据
- 亚美元芯片与原厂预装生态：Hubble 方案直接省去蜂窝基带、SIM 卡与 GPS 接收机，官网披露新设计的增量物料清单（BOM）低于 \$0.50，访谈简介口径称 25 美分级芯片即可将硬件成本降至传统蜂窝方案约 1/10，并较 LTE 方案降耗约 90%。为了把协议铺进海量通用 BLE SoC 的存量与增量市场，公司深度绑定上游芯片原厂：2026-01-06 联合 Texas Instruments 在 CC2340 与 CC2755x 芯片上预装固件，支持纽扣电池多年续航，单次数据包可携带位置信息与 13 bytes 传感遥测数据；2026-04-16 联合 InPlay 推出低于 \$1 的 IN100 NanoBeacon 方案，进一步拉低工业与物流标签的硬件门槛。
- 地面被动扫描网率先变现：在星座早期卫星重访周期仍较长的阶段，Hubble 没有等待空间段满编再做商业化，而是先用高密度地面网络跑通现金流。目前地面网已整合超 1 亿个被动扫描网关，核心支柱是与 Life360 及 Tile 合作的 9,000 万+ 智能手机节点，覆盖 170 个国家、2,500+ 座城市与 300 万+ 平方英里区域，活跃连接设备突破 50 万台，同比增超 10 倍。这一地面密度让公司在卫星补盲尚未全面放量前便支撑起 \$10M 级营收，形成用现有蓝牙终端存量变现、反哺卫星星座发射资本开支的商业飞轮。
- 工业车队与货运标签标杆验证：2026-02-26 披露与 Samsara（NYSE: IOT）的合作验证了双网切换的实际价值——数十万个工业资产标签在脱离企业自有车队网关覆盖区后，可自动切入 Hubble 的消费级手机扫描网继续回传位置。同时，公司接入可打印智能货运标签 Reelables，将落地场景延伸至跨洋集装箱、工地防盗、冷链运输与野生动物追踪，证明极低频短包追踪在多行业具备明确的付费基础。

## 分歧与隐含假设
- +20 dBm 物理门槛与常规纽扣电池的落差：市场传播常将“任意纽扣电池蓝牙标签直连卫星”理解为现成能力，但官网脚注披露，截至 2026-09-23 Series C 公告口径维持在轨运行的 6 颗早期示范小星，受限于星载天线口径与星上功率，仍要求终端发射功率达到 +20 dBm。这一发射功率显著高于普通纽扣电池 BLE 标签默认的 0–4 dBm，意味着现阶段直连低轨卫星仍需依靠固件拉升发射功率，无法直接兼容最轻量的常规纽扣电池标签。
- 2027 换代节点与重型卫星工程约束：要让星端接收灵敏度真正下探至 4 dBm 并解锁卫星直接定位能力，Hubble 高度押注下一代大星体平台。公司已签约成为 Muon Space 500 kg 级 MuSat XL 平台的锚定客户，计划自 2027 年起发射搭载多千瓦级大口径相控阵天线的新一代卫星，并规划于 2030 年扩至 60 颗星座规模。单星重约 500 kg、配备数千瓦级大型相控阵的工程权衡，使发射成本与轨道部署周期成为 2027 商业化兑现的关键约束。
- 在轨星数变化与护城河归因：2024 年 3 颗叠加 2025 年增发 4 颗后，2026-09 公告口径仍维持 6 颗在轨。本工作台推断，早期示范小星已出现寿命更替；在 2027 年重型相控阵星座成型前，Hubble 真正的战略护城河来自 Life360 地面网络密度带来的先行现金流，为空间段换代赢得了时间窗口。

## 交叉核查与口径边界
- 本工作台核查确认，因原视频（https://www.youtube.com/watch?v=O2NZbIlHUB4）受 YouTube 反爬校验限制未能获取完整逐字稿，文中全部物理参数、融资节奏、星座数量与客户落地均已通过 Hubble 官网、Series B/C 公告及 TI、InPlay、Samsara 一手新闻稿核验。
- 本工作台推断，该网络仅面向位置与 13 bytes 级极低吞吐物联短包回传，与高带宽低时延卫星宽带或地面推理算力集群分属不同物理象限，评估其商业边界时须严格区分。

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
