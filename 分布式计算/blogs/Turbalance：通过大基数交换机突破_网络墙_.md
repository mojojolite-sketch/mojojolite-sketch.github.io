---
title: "Turbalance × LBNL HotI 2026：1 Pbps 单跳大基数交换机仿真与物理边界"
type: blog_digest
sector: "分布式计算"
source: "IEEE HotI 2026 · Turbalance × LBNL"
published_at: "2026-11-09"
raw_sha256: "b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999"
material_version: "digest-material-b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999@1"
origin_url: "https://hoti.org/"
trigger_source: "光芯纪"
trigger_url: "https://mp.weixin.qq.com/s/_GfTg0tcixNFBofGPwCZhQ"
trigger_title: "Turbalance：通过大基数交换机突破\"网络墙\""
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
# Turbalance × LBNL HotI 2026：1 Pbps 单跳大基数交换机仿真与物理边界

2026-11-09 · IEEE HotI 2026 · Turbalance × LBNL · 有来源缺口

[本地原件归档](../../../raw/b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999) · 固定材料版本 `digest-material-b7fc26f540dd2d257cd92a5e0dcf41d861232510403437d685e70fe87d460999@1` · [一手原站](https://hoti.org/) · [触发线索（光芯纪）](https://mp.weixin.qq.com/s/_GfTg0tcixNFBofGPwCZhQ)

> [!IMPORTANT]
> 用户关注点（TG）：有趣有趣，意思是说交换机的代际升级可以有两个方向：单接口速率和更多的接口，这两个方向的技术瓶颈分别在哪里呢？有哪些供应商在比较领先的位置？

## 观点
- 观点：==Turbalance与LBNL在HotI 2026仿真设想以单颗1 Pbps大基数交换芯片替代多层CLOS胖树==，声称省去80%交换机并将MoE训练GPU利用率由64%提至88%，但受限于90 GHz信道插损与封装密度，单片1 Pbps在2028至2029年前难以量产。
- 定义：面向万亿级混合专家（MoE）训练全对全（All-to-All）通信瓶颈的前瞻网络仿真研究，评估单颗集成5,120条200G通道（总带宽1 Pbps）的假想交换ASIC构建单跳全二分扁平域的理论收益。
- 背景与归属：论文发表于美国电气电子工程师学会（IEEE）第33届高速互连研讨会（HotI，即Hot Interconnects 33，2026年8月），作者来自集群仿真优化软件商Turbalance（Turba Labs）与劳伦斯伯克利国家实验室（LBNL）；Turbalance主营数字孪生与路由优化（不生产交换芯片），具备突出网络瓶颈的商业叙事动机。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_b7fc26f5_fig1.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig2.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig3.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig4.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig5.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
前沿大模型迈向20万亿（20T）参数、数千专家的混合专家（MoE）架构后，每个训练步都会触发高并发跨机架全对全（All-to-All）专家路由通信，使数据中心遭遇严峻的网络墙（Network Wall，指GPU算力增速远超集群网络织体带宽，导致互连取代计算芯片成为训练吞吐首要限制因子的现象）。现役主流商用基线存在两条难以回避的物理与拓扑短板：第一，单颗商用交换ASIC（如博通Tomahawk 6或思科Silicon One G300）总带宽封顶于102.4 Tbps（512条200G通道），将单跳无阻塞互联域锁死在数百颗GPU以内；第二，当集群扩展至数千至数万卡时，架构师被迫搭建2至3层克洛斯胖树网络（CLOS，一种通过叶交换机与脊交换机多级互联实现大规模扩展的经典数据中心拓扑），多级转发引入的跳数增加、队列拥塞、长尾延迟以及庞大光模块功耗，严重拉长了作业完成时间（JCT，Job Completion Time，衡量分布式训练端到端耗时的关键效率指标）。

Turbalance（Philipp Berdesinski、Laurent Montigny）联合LBNL（John Shalf、George Michelogiannakis）在仿真中提出一条激进切入路径：将单颗交换芯片的端口基数扩大约10倍至1 Pbps（5,120×200G），用72颗假想拍比特（Petabit）交换机直接替代基线中256台叶交换机加96台脊交换机（共352台）的两层CLOS网络，把数千颗GPU封装压入单一扁平全二分域，实现任意卡对单跳直达与一致延迟。但这一拓扑理想背后潜藏着剧烈的物理代价转换——单通道提速与芯片扩基数双双撞上电子封装与信道物理极限。

网络墙仿真收益与硅基物理墙的冲突可提炼为三条因果链：
- 现役102.4 Tbps交换ASIC将单跳域锁死在数百卡 → 2,304卡MoE集群被迫退化为352台两层CLOS（3跳、跨机架6.4 Tbps） → ==纯专家并行下集合通信吞噬36%迭代耗时，GPU利用率跌至64%==
- 仿真将跨机架织体替换为72颗1 Pbps单跳交换机 → 消除多级拥塞并将跨机架带宽拉齐至28.8 Tbps → ==纯EP场景JCT下降27.5%、GPU利用率升至88%，混合并行场景由56%升至67%==
- 单通道由200G迈向400G撞上约90 GHz信道上限且5,120通道突破硅面周长与3 nm供电极限 → 调制面临PAM4衰减与PAM6/8信噪比两难 → ==2028–2029年前工程现实路径将收敛于4芯片级CPO加液冷系统（SN6800模式）==

## 仿真收益拆分与双路径物理极限
在仿真设定中，团队构建了源自Llama 4 Maverick、面向2028至2029年的20T总参数（约165B激活参数、2,304个专家、每次激活16个）MoE模型，运行于2,304颗GPU（16个机架×144 GPU）之上。基线网络采用机架内28.8 Tbps NVLink纵向扩展（16台NVL144机架、每架36颗NVSwitch）叠加机架间6.4 Tbps两层CLOS横向扩展（256叶+96脊、共352台230.4T交换机、4轨道16平面、直径3跳）。

在场景A（纯专家并行EP=2304，极限网络压测）下，拍比特扁平域使JCT缩短27.5%（单步耗时由32.66秒降至23.66秒），GPU利用率由64%跃升至88%，All-to-All加速4.50倍，集合通信占单步迭代比例由36%骤降至12%。在更贴近工程实际的场景B（混合并行EP64、TP4、PP3、DP3，共36组64卡专家组）下，JCT缩短17.3%（耗时由48.04秒降至39.72秒），GPU利用率由56%温和提升至67%。

然而，实现单颗1 Pbps芯片面临「单通道提速」与「芯片扩基数」双重物理墙。提速路径上，单通道由200G（IEEE P802.3dj标准）迈向400G（IEEE P802.3dv工作组与OIF CEI-448G）时，连接器与背板物理信道带宽撞上约90 GHz硬天花板；若沿用四电平脉冲幅度调制（PAM4，每符号传输2比特的现役高速电信号调制技术）需飙升至224 GBd波特率引发剧烈插损，若切换至PAM6或PAM8则遭受严苛信噪比（SNR）惩罚，导致数字信号处理器（DSP，负责高速电光信号均衡、时钟恢复与纠错的专用处理芯片）与前向纠错（FEC）功耗和延迟失控。扩基数路径上，将5,120条200G高速通道硬塞进单颗ASIC会直接击穿光刻掩模周长、3 nm节点供电完整性以及面板光端口密度极限，迫使系统转向多芯片协同光电共封装（CPO）与整机液冷。英伟达最新发布的第六代以太网交换芯片（Spectrum-6，单机4芯片协同构成409.6 Tbps SN6800系统）正是这一现实妥协的缩影。

| 交换芯片 / 系统 | 厂商 | 总带宽与通道规格 | 光互连形态与工程状态 |
| :--- | :--- | :--- | :--- |
| Tomahawk 6 / TH6-Davisson | Broadcom | 单芯 102.4 Tbps（512×200G PAM4） | 可插拔与CPO并行，已量产；OFC 2026发布3 nm 400G光DSP（Taurus BCM83640） |
| Silicon One G300 | Cisco | 单芯 102.4 Tbps（64×1.6T，全共享缓存） | 3 nm工艺；支持1.6T OSFP与800G LPO，已发布Nexus 9000 / Cisco 8000系统 |
| Spectrum-X Photonics SN6800 | NVIDIA | 409.6 Tbps（4×Spectrum-6 ASICs，512×800G） | 4芯片协同CPO加整机液冷，已发布系统 |
| 1 Pbps Petabit-Class Switch | Turbalance × LBNL | 单芯 1 Pbps（5,120×200G 设想） | 假想单跳全二分域，无物理封装验证（纯仿真概念） |

## 交叉核查与口径边界
本工作台核查确认，因hoti.org与论文PDF受网络策略拦截返回HTTP 403，论文标题、作者归属与摘要级关键参数（10倍基数、1 Pbps、省80%交换机、64%至88%）已获多源检索交叉印证，但细项仿真读数（2,304卡、纯EP与混合并行具体耗时）暂列待全文复核状态。同时核查发现两处明显逻辑冲突：其一，论文在测算xAI Colossus 1集群年省\$1.3B经济收益时误按约20,000卡口径估算，而公开报道证实Colossus 1首发即100,000张H100并已扩至约200,000卡；其二，仿真中拍比特域的跨机架带宽28.8 Tbps恰为基线CLOS 6.4 Tbps的4.50倍，与所宣称的All-to-All 4.50倍加速完全重合，存在将「单纯扩带宽收益」与「单跳扁平拓扑收益」混为一谈的归因偏差。本工作台推断，2028至2029年前超大规模MoE集群的现实落地路径将是4芯片级CPO叠加液冷封装（SN6800范式）配合多轨道路由软件调优，单片1 Pbps交换ASIC短期内仍停留在架构探索阶段。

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
