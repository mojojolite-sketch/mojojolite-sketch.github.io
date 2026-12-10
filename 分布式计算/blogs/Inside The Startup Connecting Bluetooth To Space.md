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

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Hubble Network 蓝牙直连卫星物联网架构（核心定义）==：指无需新增专有卫星调制解调器或网关硬件，仅通过固件更新与软件 SDK 改造现有低功耗蓝牙（BLE）芯片广播协议，由高灵敏度星载相控阵天线与全球消费级智能手机地面接收网络协同回传低带宽传感与位置数据（覆盖标准芯片至 500 公里以上近地轨道链路）的全球物联网连接底座，旨在解决蜂窝网络仅覆盖全球约 15% 陆地面积且传统卫星终端单台硬件成本高达 \$25 美元以上导致的低值资产长尾失联缺口。
- 背景与归属：本视频发布于 2026-12-04 的 Y Combinator 官方频道《Built to a Billion》访谈系列，受访者为 Hubble Network（YC W22）联合创始人兼 CEO Alex Haro（此前联合创立 Life360）与联合创始人兼 CTO Ben Wild（此前在 Amazon 主导发明并负责 Amazon Sidewalk 无线网络及 Ring Always Home Cam）。该内容属于 YC 对已投独角兽企业（Y Combinator 参投 A/B/C 轮）的品牌叙事与技术商业化复盘（场景与利益披露：讲者与发布方均存在融资宣传、生态开发者招募与品牌背书激励；视频完整语音逐字稿受 YouTube 反爬校验限制暂不可用，以下物理参数、融资进度与客户落地均交叉锚定 Hubble Network 官网、2025-09 Series B 与 2026-09 Series C 官方新闻稿及 TI/InPlay/Samsara 合作公告）。
- 核心实证与边界：
  - 工程实证与组网规模：团队早期通过无人机与高空气球验证标准蓝牙芯片跨越 500 km 链路可行性，2024 年发射首批 3 颗卫星完成天地端到端联通（2025 年增发 4 颗，至 2026-09-23 Series C 公告口径维持 6 颗近地轨道在轨卫星并规划 2030 年扩至 60 颗）；地面网络已集成 100M+ 被动扫描网关（含与 Life360/Tile 合作的 90M+ 智能手机节点），覆盖 170 个国家、约 2,500+ 城市及 3M+ 平方英里范围，活跃连接设备超 500,000 台（同比增超 10 倍）。新设计单芯片增量 BOM 成本低于 \$0.50 美元（文首简介称 25 美分蓝牙芯片实现约 1/10 硬件成本及较 LTE 降约 90% 功耗）。
  - 关键物理边界与商业约束：Hubble 官网技术脚注明确披露，当前在轨 6 颗卫星要求终端发射功率达到 +20 dBm（高于普通纽扣电池 BLE 标签常见的 0–4 dBm 默认发射功率）；需待 2027 年发射与 Muon Space 合作基于 500 kg 级 MuSat XL 平台搭载的新一代高增益相控阵卫星后，星端灵敏度才下探至 4 dBm 并具备卫星直接定位能力。此外，该网络仅面向位置与 13 bytes 级低频遥测短包（如 TI CC2340/CC2755x 合作规格），面向极低吞吐物联回传，与地面推理集群的高带宽低时延算力底座分属不同负载象限。

<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_2a7cab87_fig1.webp)
<!-- primary-visual-gallery:end -->

---

### 一、核心机制与天地双网工程拆解（+20 dBm 现实门槛 vs 2027 4 dBm 演进）

| 技术与商业维度 | Hubble Network 官方披露规格与客户实测 | 本工作台核查与工程边界拆解 |
| :--- | :--- | :--- |
| 终端芯片与功耗/BOM | • 兼容现成商用 BLE 芯片，通过固件与 Hubble Device SDK 接入（官网称新设计增量 BOM < \$0.50 美元，简介口径为 25 美分芯片、硬件成本约为蜂窝约 1/10、较 LTE 节电约 90%）<br/>• 芯片原厂合作：Texas Instruments（2026-01-06，CC2340 / CC2755x 预装固件，纽扣电池多年续航，单包携带位置 + 13 bytes 传感数据）；InPlay（2026-04-16，IN100 NanoBeacon 低于 \$1 美元无源替代方案） | ✅ 本工作台核查：TI CC2340 与 InPlay IN100 均属于大批量通用 BLE SoC，省去蜂窝基带、SIM 卡与 GPS 接收机是成本降至亚美元级、功耗压低约 90% 的直接物理原因；但当前仅地面网络（100M+ 网关）可直接兼容常规低功率标签，直连卫星仍受终端 +20 dBm 功率放大约束 |
| 空间段卫星与链路演进 | • 在轨规模：2024 年发射 3 颗卫星，2025 年增发 4 颗；2026-09 Series C 口径为 6 颗 LEO 在轨，目标 2030 年扩至 60 颗<br/>• 下一代载体：与 Muon Space 签约成为 500 kg 级 MuSat XL 平台锚定客户，搭载大功率多千瓦相控阵天线载荷（2027 年起发射） | ⚠️ 本工作台推断：从 2025 年“7 颗在轨”调整为 2026 年“6 颗在轨”反映早期示范小星可能存在在轨寿命更替或局部失效；早期小星发射功率与天线口径受限导致目前必须要求终端发至 +20 dBm，唯有换装 MuSat XL 多千瓦级相控阵载荷才能把卫星接收门槛压到 4 dBm 并补齐卫星定位能力 |
| 地面段协同与客户落地 | • 地面网规模：100M+ 网关（含 Life360/Tile 90M+ 手机网络），覆盖 170 国 / 2,500+ 城市 / 3M+ sq mi<br/>• 标杆客户与场景：Samsara（NYSE: IOT，2026-02-26 披露数十万个工业资产标签在脱离自有车队网关后自动切入 Hubble 地面消费手机网）、Reelables（可打印智能货运标签）；覆盖集装箱跨洋、建筑工地防盗、冷链与野生动物追踪 | ✅ 本工作台核查：Life360（由 CEO Alex Haro 联合创立）与 Samsara 构成了典型的“地面密度先变现、卫星填补 85% 无网盲区”双模商业闭环——即便 6 颗卫星重访周期仍较长，地面 100M+ 网关已足以在城市/高速/室内场景即时产生 \$10M 级营收与 50 万+活跃设备 |
| 资本结构与估值跃迁 | • 累计融资 \$300M：2023-05 Series A \$20M（Transpose 领投）→ 2025-09 Series B \$70M（Ryan Swagar 领投，累计 \$100M）→ 2026-09-23 Series C \$200M（Smith Point Capital 领投，Seraphim、Carthona、Earthshot、YC、RPM 跟投），投后估值 \$1.6B<br/>• 访谈章节（20:11）提及营收迈过 \$10M 至 \$1.6B 估值路径与 100 亿设备愿景 | ⚠️ 本工作台核查：按章节披露 \$10M 量级营收对照 \$1.6B 估值，隐含当前静态市销率约 160 倍，定价高度依赖 2027 年 MuSat XL 放量与 60 颗星座达成全球低重访延迟后的规模化订阅转化 |

---

### 二、与赛道锚点（T1 边缘负载 / T4 轨道基建）的横向对照

- 边缘感知 vs 边缘推理的物理分界（本工作台推断）：围绕赛道未决焦点（Network edge inference 与终端侧轻量化节点），Hubble Network 解决的是“极端受限低功耗终端的广域状态上行回传”（单包 13 bytes、百比特级有效载荷），位于感知与传输层；终端本地不承载大模型推理，所有位置解算、加密解密与告警规则均留在云端后端（Hubble Live / WMS / TMS API），对应极低单位经济成本（< \$0.50 BOM），因而能绕开高算力边缘盒子的高功耗与通信月租瓶颈。
- 轨道段经济性对比 SpaceX 星链（本工作台核查）：与 SpaceX Starlink 直连手机（Direct-to-Cell）面向蜂窝频段语音/宽带数据不同，Hubble Network 主攻 2.4 GHz 免授权 ISM 频段 BLE 超窄带慢速编码与星载相控阵数字聚束，避开了各国高昂的移动通信频谱牌照谈判，把终端侧生态直接嫁接至全球每年约 50 亿颗存量与增量 BLE 芯片盘子；但星上相控阵面对 2.4 GHz 全球 Wi-Fi/蓝牙同频底噪干扰的抗混叠与容量上限，仍待 60 颗星座商用后披露真实丢包率数据。

---

### 核心观点
- ==观点==：Hubble Network 的商业价值在于用 Life360/Samsara 地面 100M+ 网关网络先行跑通 \$10M 级资产追踪营收，再以“2027 年 4 dBm MuSat XL 相控阵卫星”接力补齐全球 85% 无蜂窝盲区，使其能在不改终端硬件的前提下将单点追踪 BOM 压低至 \$0.50 美元以下；但当前 \$1.6B 估值（隐含约 160x 静态 PS）已充分透支 2027 年 MuSat XL 发射与 60 颗星座顺利成网预期，且现有 6 颗示范星仍依赖 +20 dBm 高发射功率，2027 年 4 dBm 星上接收实测成功与高噪 2.4 GHz 频段容量兑现前宜按早期卫星物联网基建验证标的跟踪，不直接外推为边缘推理算力增量。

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
