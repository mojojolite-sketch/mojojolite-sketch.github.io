---
title: "Turbalance：通过大基数交换机突破\"网络墙\""
type: blog_digest
sector: "分布式计算"
source: "IEEE HotI 2026 · Turbalance × LBNL"
published_at: "2026-11-09"
raw_sha256: "b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999"
material_version: "digest-material-b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999@1"
origin_url: "https://hoti.org/"
trigger_source: "光芯纪"
trigger_url: "https://mp.weixin.qq.com/s/_GfTg0tcixNFBofGPwCZhQ"
user_comments: "有趣有趣，意思是说交换机的代际升级可以有两个方向：单接口速率和更多的接口，这两个方向的技术瓶颈分别在哪里呢？有哪些供应商在比较领先的位置？"
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9554
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "interconnect_networking", "pattern_id": "high_radix_ethernet_ib", "system": "102.4T/204.8T 大基数交换机与单跳网络", "entity": "Broadcom", "mechanism": "交换容量=单lane速率×radix；现役102.4T采用512×200G，下代204.8T靠单lane提速至400G/448G而非10倍radix，大基数受限于die边缘SerDes密度与光罩上限。", "metric_or_tradeoff": "仿真72台1 Pbps(5120×200G)单跳替代352台CLOS可降交换机79.5%、GPU利用率64%升至88%，但All-to-All 4.5倍加速源于带宽放大。", "source_url": "https://mp.weixin.qq.com/s/_GfTg0tcixNFBofGPwCZhQ"}, {"layer_id": "thermal_cooling_facility", "pattern_id": "direct_to_chip_liquid", "system": "102.4T 及四芯片 409.6T 交换机整机液冷", "entity": "NVIDIA", "mechanism": "400G/448G高速SerDes的DSP、FEC功耗与多芯片CPO热密度陡增，102.4T/409.6T交换机整机(如SN6800、Cisco G300系统)普遍转向CPO+液冷方案。", "metric_or_tradeoff": "SN6800集成4颗Spectrum-6实现512×800G端口，需液冷配合压低CPO热串扰与面板走线寄生损耗。", "source_url": "https://mp.weixin.qq.com/s/_GfTg0tcixNFBofGPwCZhQ"}]
---

<a id="digest-b7fc26f540dd2d25"></a>
# Turbalance：通过大基数交换机突破"网络墙"

2026-11-09 · IEEE HotI 2026 · Turbalance × LBNL · 有来源缺口

[本地原件归档](../../../raw/b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999) · 固定材料版本 `digest-material-b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999@1` · [一手原站](https://hoti.org/) · [触发线索（光芯纪）](https://mp.weixin.qq.com/s/_GfTg0tcixNFBofGPwCZhQ)

> [!IMPORTANT]
> 用户关注点（TG）：有趣有趣，意思是说交换机的代际升级可以有两个方向：单接口速率和更多的接口，这两个方向的技术瓶颈分别在哪里呢？有哪些供应商在比较领先的位置？

## 针对性追查与回应

### 定义、背景归属与实证边界

- ==Turbalance HotI 2026 大基数交换机研究是什么（核心定义）==：这是 Turbalance（运营品牌 Turba Labs）与劳伦斯伯克利国家实验室（LBNL）在 IEEE Hot Interconnects 33（[HotI 2026](https://hoti.org/)，2026 年 8 月）发表的仿真研究，评估以单颗约 1 Pbps（5,120 条 200G SerDes 通道、约 10 倍于现有交换芯片基数）的假想大基数交换 ASIC 构建全对等单跳扁平网络，用于突破前沿万亿级 MoE 训练在跨机架 All-to-All 通信中遭遇的“网络墙（Network Wall）”与多跳 CLOS 拓扑的“基数墙（Radix Wall）”。
- 背景与归属：论文标题为 Breaking Through the Network Wall: Petabit-Class Switching for Single-Hop MoE Training at Scale，作者为 Philipp Berdesinski、Laurent Montigny（Turbalance，位于加州 Palo Alto 与德国 Heidelberg）以及 John Shalf、George Michelogiannakis（Lawrence Berkeley National Laboratory / Berkeley National Laboratory）。Turbalance 定位为 AI-infrastructure 性能仿真与路由优化平台（校准数字孪生、GPU 吞吐与通信路由优化），属于软件与系统性能分析机构（未涉足交换机芯片制造），论文中的 1 Pbps 单芯片仅作为前瞻架构仿真设想。
- 实证与边界：受工作区网络策略限制，[hoti.org](https://hoti.org/)、turbalance.com 与论文 PDF/slides 直连请求均返回 HTTP 403 拒绝访问，当前一手信源档案由指向 hoti.org 议程摘要的公开检索交叉印证与行业公开标准/厂商规格汇编而成，论文全文及演示幻灯片尚未取得。已获会议摘要交叉证实的结果为：在面向约 20T 参数、数千专家规模的 MoE 训练对比（多层 CLOS 对比单跳扁平网络，涵盖纯网络压力与混合并行两类情景）中，1 Pbps 单跳方案（5,120 × 200G 通道、单跳全二分带宽与一致延迟）可减少约 80 % 的交换机数量，并将 GPU 利用率从 64 % 提升至 88 %。档案另收录一组待原件核验的精细仿真参数与分项数值（见下文待核实清单），在用户补齐 HotI 2026 论文 PDF 原件前均维持待核实状态；同时 1 Pbps 单颗 ASIC 属于远超当前量产芯片（Broadcom Tomahawk 6 为 102.4 Tbps、Cisco Silicon One G300 为 102.4 Tbps）10 倍规模的假想设计点，其硅片封装、供电与散热可行性未在摘要级信息中给出物理验证。

> 口径与利益披露：Turbalance（Turba Labs）主营业务为校准数字孪生与 AI 集群通信/路由优化平台，把“现有交换机基数受限导致 GPU 利用率停留在 64 %”论证为前沿 MoE 训练的刚性瓶颈，与自身优化大规模互联与集群调度的商业叙事高度一致；LBNL 合作方侧重超算与科学计算系统互联前沿评估。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_b7fc26f5_fig1.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig2.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig3.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig4.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig5.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

#### 1. 问题机制：Network Wall、Radix Wall 与 MoE All-to-All 通信

- 网络墙（Network Wall）：在前沿大规模混合专家（MoE）模型训练中，GPU 计算算力的代际增速持续高于数据中心网络互联带宽增速，使互联网络成为比单卡算力更早触及的瓶颈。由于专家路由（Expert Routing）机制，每个训练迭代步都会触发高并发、全节点对全节点的 All-to-All 集合通信。
- 基数墙（Radix Wall）：现有量产交换 ASIC（如 Broadcom Tomahawk 6 与 Cisco Silicon One G300 均在 102.4 Tbps 级别，约 512 条 200G 通道）将单跳全连接域限制在数百颗设备以内。一旦集群规模扩至数千颗以上 GPU，网络架构被迫退化为 2 层或 3 层 CLOS 胖树结构，带来跳数增加、多级队列排队、长尾延迟放大、布线复杂度上升与光模块功耗攀升。
- 单跳扁平域设想：HotI 2026 论文假设一颗单芯片总带宽达 1 Pbps、集成 5,120 条 200G SerDes 通道的大基数交换 ASIC（约 10 倍当前芯片基数），将数千个 GPU 封装直接收容进同一层级交换域，实现任意 GPU 节点间严格 1 跳直达、全二分带宽（full bisection）与均匀低延迟，从而在摘要级评估中省去约 80 % 交换机，使 GPU 利用率由 64 % 升至 88 %。

#### 2. 交换机代际升级双路径的技术瓶颈与领先厂商（回应架构演进方向）

交换芯片总带宽等于“单通道速率 × 通道数量（基数）”，两条升级路径面临截然不同的物理与工程约束：

- 路径 A（单通道 SerDes 提速：200 Gb/s 迈向 400 Gb/s）：
  - 当前主流前沿正在落地基于 IEEE P802.3dj 标准的单通道 200 Gb/s 电/光互联，采用 PAM4 调制支撑 800GbE（4 × 200G）与 1.6TbE（8 × 200G）端口形态。
  - 向下一代单通道 400 Gb/s（IEEE 802.3 研究组转向 P802.3dv，以及 OIF CEI-448G 规范）演进时，核心物理瓶颈集中在三处：① 物理信道带宽上限约 90 GHz，主要受限于连接器、封装基板与 PCB 高频插损；② 调制阶数两难，若继续沿用 PAM4 需把符号率推高至约 224 GBd，信道衰减剧烈，若改用 PAM6 或 PAM8 则面临急剧放大的信噪比（SNR）惩罚；③ DSP/FEC 功耗与前向纠错延迟开销大幅上升，迫使业界在传统可插拔 OSFP、线性直驱光模块（LPO）与共封装光学（CPO）之间做功耗与链路预算取舍。
- 路径 B（扩大端口基数：从 512 通道推向 5,120 通道 / 1 Pbps 级）：
  - 单颗 ASIC 若要在单通道 200G 条件下把总带宽从 102.4 Tbps 扩展 10 倍至 1 Pbps，需要 5,120 条高速 SerDes。这直接撞上三大物理极限：① 芯片硅面周长（beachfront）与 BGA 封装引脚密度上限；② 3 nm 先进制程下的高密 SerDes 面积占比与片上供电完整性；③ 整机面板光学密度与散热极限，传统可插拔光模块无法在单机箱面板容纳上千条高速通道，必须依赖共封装光学（CPO）与整机液冷（如 NVIDIA SN6800 采用四颗 Spectrum-6 ASICs 联合封装 CPO 并配合液冷才能实现 409.6 Tbps）。
- 领先供应商格局（基于已披露量产/发布进展）：
  - Broadcom：在单芯片商用以太网交换与高速光学 DSP 双线领先，Tomahawk 6 单芯片实现 102.4 Tbps（支持 512 × 200G PAM4 或 1,024 × 100G PAM4 SerDes）且已进入量产交付，同步推出 CPO 衍生版 TH6-Davisson；在单通道 400G 环节，Broadcom 于 OFC 2026 发布了基于 3 nm 工艺的 Taurus BCM83640 400G-per-lane 光学 PAM4 DSP。
  - NVIDIA：通过双栈路径分别应对机内与机间互联，机柜内依托 NVLink / NVSwitch 构建高带宽 Scale-Up 域（如 NVL144 机架方案），机间 Scale-Out 则推出 Spectrum-6 芯片与 Spectrum-X Photonics SN6800 交换系统（由 4 颗 Spectrum-6 ASICs 协同构成 409.6 Tbps、512 × 800G 端口、采用液冷与 CPO）。
  - Cisco：Silicon One G300 采用 3 nm 工艺实现单芯片 102.4 Tbps（64 × 1.6T），强调全共享数据包缓存（fully shared packet buffer）以吸收 AI 训练突发微拥塞，并已在 Nexus 9000 与 Cisco 8000 系列系统支持 1.6T OSFP 与 800G LPO。

#### 3. 归档中待 HotI 2026 论文 PDF 原件复核的仿真参数与分项数据（待原件核实）

以下细致仿真配置与分项数值源于当前档案收录但尚未经 HotI 2026 原文 PDF/slides 核对（由于原件网站 HTTP 403 不可直连，请后续补入原件 PDF 进行逐项复核）：

- 假定模型与集群基线：基于 Llama 4 Maverick 衍生设定（面向 2028–2029 年），约 20T 总参数 / 约 165B 激活参数，共 2,304 个专家、每次激活 16 个；硬件设定为 2,304 颗 GPU（16 个机架 × 每机架 144 颗 GPU）。基线网络设定为 16 个 NVL144 机架内采用 28.8 Tbps NVLink（每机架 36 颗 NVSwitch），跨机架采用 6.4 Tbps 两层 CLOS（256 台 leaf + 96 台 spine，共 352 台 230.4T 交换机，4 rails / 16 planes，直径 3 跳）；单跳假想方案则采用 72 台 1 Pbps 交换机（替代 352 台）。
- 情景 A（纯专家并行 EP=2304，TP/PP/DP=1）：待复核数值显示单卡运行时间由 32.66 s 降至 23.66 s（JCT 降低 27.5 %），GPU 利用率由 64 % 升至 88 %，All-to-All 加速 4.50×，集合通信耗时占单步迭代比例由 36 % 降至 12 %。
- 情景 B（混合并行 EP64、TP4、PP3、DP3，划分 36 个 64-GPU EP 组）：待复核数值显示运行时间由 48.04 s 降至 39.72 s（JCT 降低 17.3 %），GPU 利用率由 56 % 升至 67 %。

### 二、事实纠偏与跨文冲突

在对比一手档案内部记录与公开硬件事实后，工作台核查发现以下三项明确口径冲突与归因漏洞，必须等待 HotI 2026 原件 PDF 到位后裁决：

- 1. Colossus 1 集群卡数与年化经济收益分母矛盾：档案记录的经济性测算声称按“Colossus 1 规模（约 20,000 颗 GPU）”计算，GPU 利用率从 64 % 升至 88 % 每年可节省约 \$1.3B（US\$1.3B/yr）。但公开披露的 xAI Colossus 1 实际首发规模为 100,000 颗 H100，随后扩展至约 200,000 颗 H100/H200。若按 20,000 颗 GPU 对应年省 \$1.3B 反推，等效单卡每小时闲置损失高达约 \$30.9/GPU·h，远超合理算力租金区间；若按 200,000 颗 GPU 核算则约为 \$3.1/GPU·h。此处 20,000 与 200,000 存在 10 倍量级冲突，疑为记录或原稿少写一个 0。
- 2. All-to-All 4.50× 加速比的“带宽增量 vs 拓扑减跳”归因混淆：待核实参数中，单跳方案提供的跨机架带宽（28.8 Tbps）与基线 CLOS 跨机架带宽（6.4 Tbps）之比恰好等于 28.8 / 6.4 = 4.50，与情景 A 给出的 All-to-All 加速比 4.50× 完全重合。在未取得论文 PDF 核实其是否设置“同等 28.8 Tbps 跨机架带宽的多层 CLOS 对照组”之前，无法判断 4.50× 加速究竟有多少源自“单跳扁平拓扑消除队列与尾延迟”，又有多少单纯来自“跨机架带宽堆高 4.5 倍”。
- 3. 跨代增速倍数缺少芯片基准口径：关于 2017 至 2026 年间交换机带宽与 GPU FP16 算力增长倍数的表述未列明具体起点芯片（若以 Tomahawk 3 的 12.8 Tbps 为起点对应 8×，若以 Tomahawk 2 的 6.4 Tbps 为起点对应 16×），需待论文原件补全基准引用。

### 横向对比

| 系统 / 方案 | 归属厂商 / 机构 | 总交换带宽 | 单芯片通道规格与调制 | 制程与光互联形态 | 当前工程状态 |
| --- | --- | --- | --- | --- | --- |
| Tomahawk 6 (TH6 / TH6-Davisson) | Broadcom | 102.4 Tbps（单芯片） | 512 × 200G PAM4 或 1,024 × 100G PAM4 | 提供可插拔与 CPO 变体（TH6-Davisson） | 已量产交付 |
| Silicon One G300 | Cisco | 102.4 Tbps（单芯片） | 64 × 1.6T（全共享包缓存） | 3 nm；Nexus 9000 / Cisco 8000 支持 1.6T OSFP 与 800G LPO | 已发布系统方案 |
| Spectrum-X Photonics SN6800 | NVIDIA | 409.6 Tbps（4 × Spectrum-6 ASICs） | 512 × 800G 端口 | 4 芯片协同 CPO，整机液冷 | 已发布光互连系统 |
| 1 Pbps Petabit-Class Switch | Turbalance × LBNL（HotI 2026） | 约 1 Pbps（单 ASIC 设想） | 5,120 × 200G lanes（约 10× 现有基数） | 假想单跳全二分域，尚未披露物理封装/散热设计 | 仿真概念设计（待 PDF 复核） |

### 观点

- ==观点==：本工作台推断，在 IEEE P802.3dj（200G/lane）刚刚步入量产、OIF CEI-448G（400G/lane）受限于 90 GHz 信道插损与 DSP/FEC 功耗的现实周期内，单颗 ASIC 集成 5,120 条 200G 通道的 1 Pbps 交换机在 2028–2029 年前难以单片落地，行业更现实的演进路径是“4 芯片级 CPO + 液冷系统封装（如 SN6800 409.6 Tbps 模式）”配合多轨道拓扑调优；Turbalance 与 LBNL 的仿真价值在于量化高基数扁平域对超大规模 MoE 通信尾延迟的理论收益上限，同时凸显其真实商业诉求聚焦于数字孪生与集群路由优化软件（未涉足自研交换硅片）——当务之急是在补入 HotI 2026 PDF 原文后，先核验 4.50× All-to-All 加速是否剥离了 28.8 Tbps 带宽扩容的纯物理贡献。

---

## 原文摘录与一手信源存证

> 训练一个 20T 参数、2304 个专家的混合专家模型，卡脖子的究竟是 GPU 还是网络？Turbalance 与劳伦斯伯克利国家实验室的团队用仿真给出答案：把传统多层网络换成 72 台 1Pbps 交换机构成的扁平单跳网络，作业完成时间快27.5%，GPU利用率从 64% 升到 88%。同样的模型、同样的GPU，唯一的变量是网络。
> — 原文摘录，文字段落 1；证据 `digest-material-b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999-excerpt-1@1`

> 以 2017 年为基准，到 2026 年，GPU算力（FP16）增长约 80 倍，交换机带宽只增长约 14 倍。今天限制大模型训练的不再是 GPU，而是互连网络。而混合专家（MoE）让问题更尖锐：专家路由把每一步训练都变成一次 All-to-All 通信。
> — 原文摘录，文字段落 2；证据 `digest-material-b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999-excerpt-2@1`

一手材料：

- Breaking Through the Network Wall: Petabit-Class Switching for Single-Hop MoE Training at Scale (IEEE Hot Interconnects 2026) · IEEE HotI 2026 · Turbalance × LBNL · [原站](https://hoti.org/) · [主体档案：Turbalance](../entities/companies/Turbalance.md) / [主体档案：Lawrence Berkeley National Laboratory](../entities/labs/Lawrence%20Berkeley%20National%20Laboratory.md) · [本地原件](../../../raw/3882b0119199a37a7d67e44417364f9c846a68340fc1d785b0e6d7324407fbc3)
  材料版本 `digest-material-3882b0119199a37a7d67e44417364f9c846a68340fc1d785b0e6d7324407fbc3@1`；获取方式 `web_search_grounded_dossier`。
  > Venue: IEEE Hot Interconnects 33 (HotI 2026), symposium held August 2026 (virtual). — 原文提取
  > Capture method and limits (read first): - Compiled 2026-11-10 from web-search grounding results that cite hoti.org program/abstract pages. — 原文提取

归属与范围：穿透光芯纪编译稿，定位上游一手为 IEEE Hot Interconnects 2026 论文（Turbalance × LBNL，Berdesinski/Montigny/Shalf/Michelogiannakis）；纠正 Turbalance 为 AI 基础设施仿真软件公司而非交换芯片商；对照 Broadcom TH6、NVIDIA SN6800、Cisco G300、IEEE P802.3dj/400G-per-lane、OIF CEI-448G 复核文中芯片数字，指出 Colossus 规模疑似漏 0、交换机减少为 79.5%、4.5× All-to-All 加速等于带宽比；回答单 lane 速率与 radix 两条路线的瓶颈与领先供应商。论文 PDF 因网络策略未取得。

来源缺口：

- `unavailable`：HotI 2026 论文 PDF 与演讲幻灯片未能直连获取（工作区网络策略拒绝 hoti.org，HTTP 403）；场景 A/B 具体数字与仿真器设定仍以微信编译稿为准，待读原文复核。
- `pending_verification`：文中“Colossus 1 规模（约 20,000 GPU）年省约 13 亿美元”与公开报道约 200,000 颗 GPU 不符；按 20 万卡反推约 \$3.1/GPU·h 才合理，疑为漏写一个 0，待论文原文核对。
- `pending_verification`：All-to-All 加速 4.50× 恰等于每 GPU 跨机架带宽之比 28.8T/6.4T；论文是否提供同带宽多层 CLOS 对照以拆分“带宽增加”与“单跳拓扑”的贡献，尚未确认。
- `pending_verification`：“2017→2026 交换机带宽增长约 14×、GPU FP16 增长约 80×”的基准芯片与口径未披露（TH3 12.8T 基准为 8×，TH2 6.4T 基准为 16×）。

[返回赛道总览](../赛道总览.md#digest-b7fc26f540dd2d25) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
