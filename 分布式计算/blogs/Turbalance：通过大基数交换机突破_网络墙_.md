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

- 观点：Turbalance 与劳伦斯伯克利国家实验室在 HotI 2026 仿真设想以单颗 1 Pbps 大基数交换芯片替代多层 CLOS 胖树，声称削减 80% 交换机并将 MoE 训练 GPU 利用率由 64% 提至 88%，但受限于 90 GHz 信道插损与封装密度，单片 1 Pbps 在 2028–2029 年前难以量产，且仿真加速比存在带宽与拓扑归因混淆。
- 定义：面向万亿级混合专家（MoE）训练 All-to-All 通信瓶颈的前瞻网络仿真研究，评估单颗 5,120×200G（1 Pbps）假想交换 ASIC 构建单跳全二分扁平域的理论收益。
- 背景与归属：IEEE Hot Interconnects 33（2026-08）论文，作者来自集群仿真优化软件商 Turbalance（Turba Labs）与 LBNL；前者主营数字孪生与路由优化（不造交换芯片），具备突出网络墙瓶颈的商业叙事动机。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_b7fc26f5_fig1.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig2.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig3.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig4.webp)
![触发稿配图](assets/auto_web_b7fc26f5_fig5.webp)
<!-- primary-visual-gallery:end -->

## 网络墙仿真与双路径物理极限

1. 单跳扁平域收益与量产芯片断层：前沿 20T 参数、数千专家 MoE 训练触发高并发跨机架 All-to-All 通信，而现役 102.4 Tbps 交换 ASIC（512×200G 通道）将单跳域锁死在数百颗 GPU，迫使大集群退化为 2–3 层 CLOS 引发长尾延迟。论文假设将单芯片基数扩大 10 倍至 1 Pbps（5,120×200G），在摘要口径下省去约 80% 交换机、将 GPU 利用率由 64% 推至 88%。
2. 提速与扩基数双线物理墙：单通道由 200G（IEEE P802.3dj）向 400G（P802.3dv / OIF CEI-448G）演进撞上约 90 GHz 信道带宽上限、PAM4（224 GBd 剧烈衰减）与 PAM6/8（SNR 惩罚）两难及高昂 DSP/FEC 功耗；若强行将单颗 ASIC 扩至 5,120 通道，则触及硅面周长、3 nm 供电完整性与面板光密度极限，必须转向多芯片 CPO 与整机液冷。

| 交换芯片 / 系统 | 厂商 | 总带宽与通道规格 | 光互连形态与工程状态 |
| :--- | :--- | :--- | :--- |
| Tomahawk 6 / TH6-Davisson | Broadcom | 单芯 102.4 Tbps（512×200G PAM4） | 可插拔与 CPO 并行，已量产；OFC 2026 发 3 nm 400G 光 DSP |
| Silicon One G300 | Cisco | 单芯 102.4 Tbps（64×1.6T，全共享缓存） | 3 nm；支持 1.6T OSFP 与 800G LPO，已发布系统 |
| Spectrum-X Photonics SN6800 | NVIDIA | 409.6 Tbps（4×Spectrum-6 ASICs） | 4 芯片协同 CPO + 整机液冷，已发布 |
| 1 Pbps Petabit-Class Switch | Turbalance × LBNL | 单芯 1 Pbps（5,120×200G 设想） | 假想单跳全二分域，无物理封装验证（仿真概念） |

## 交叉核查与口径边界

- 本工作台核查：因 hoti.org 与 PDF 返回 HTTP 403，细项参数（2,304 卡、纯 EP 64%->88%、混合并行 56%->67%）待核；且存在两处冲突——Colossus 1 误按 20,000 卡算年省 \$1.3B（实际 200,000 卡），单跳跨机架 28.8 Tbps 恰为基线 6.4 Tbps 的 4.50 倍，与 4.50× 加速完全重合。
- 本工作台推断：2028–2029 年前行业现实路径是 4 芯片级 CPO 加液冷系统封装（SN6800 模式）配合多轨道路由优化，，而不是单片 1 Pbps ASIC。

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
