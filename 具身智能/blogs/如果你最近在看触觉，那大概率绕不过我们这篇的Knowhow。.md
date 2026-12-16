---
title: "蚂蚁灵波 LingBot-Touch 拆解（arXiv:2611.12806）：4,983 小时三模态 Tactile-JEPA 与触觉手套两周漂移卡点"
type: blog_digest
sector: "具身智能"
source: "蚂蚁灵波 (Robbyant) · LingBot-Touch 技术报告 (arXiv:2611.12806)"
published_at: "2026-11-12"
raw_sha256: "0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9"
material_version: "digest-material-0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9@1"
origin_url: "https://arxiv.org/abs/2611.12806"
trigger_source: "天南（天南具身公园）"
trigger_url: "https://mp.weixin.qq.com/s/h7zWcRKwywqqPlog3DGRCg"
trigger_title: "如果你最近在看触觉，那大概率绕不过我们这篇的Knowhow。"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "本体、灵巧手与触觉硬件"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.557
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "LingBot-Touch 跨传感器触觉基础模型", "entity": "蚂蚁灵波（Robbyant）", "mechanism": "通过球面几何归一化与分传感原理编码器（压阻、磁触觉、视触觉）将异构阵列表征映射到标准指尖空间，由共享 Haptic Transformer 基于 Tactile-JEPA 隐空间预测学习动态接触物理，输出冻结 5.46M HaT-Tiny 特征直插下游策略。", "metric_or_tradeoff": "预训练覆盖 4,983 小时（464,431 条轨迹、13.3 亿帧），在 26 项真机任务上使四类策略成功率均值提升 14 至 26 个百分点并零样本迁移至未见 XHand1；局限在于尚未纳入电容式传感且原始清洗语料未公开。", "source_url": "https://arxiv.org/abs/2611.12806"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "触觉手套与双臂遥操混合数采管线", "entity": "蚂蚁灵波（Robbyant）", "mechanism": "以人类第一视角触觉手套（压阻 2,197 小时 + 磁触觉 1,136 小时）配合 Sharpa Wave 双臂遥操视触觉（1,650 小时）组成约 2:1 混合语料，放弃绝对力值精确标定而聚焦力变化方向、滑移与接触事件。", "metric_or_tradeoff": "用佩戴手套拓展 24 类任务覆盖面，但手套存在手型预压力规律伪影、传感器饱和截断与约两周漂移损耗，团队在数采质检与去噪上耗时近一年。", "source_url": "https://arxiv.org/abs/2611.12806"}]
---

<a id="digest-0833b2b3bceff769"></a>
# 蚂蚁灵波 LingBot-Touch 拆解（arXiv:2611.12806）：4,983 小时三模态 Tactile-JEPA 与触觉手套两周漂移卡点

2026-11-12 · 蚂蚁灵波 (Robbyant) · LingBot-Touch 技术报告 (arXiv:2611.12806) · 有来源缺口

[本地原件归档](../../../raw/0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9) · 固定材料版本 `digest-material-0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9@1` · [一手原站](https://arxiv.org/abs/2611.12806) · [触发线索（天南（天南具身公园））](https://mp.weixin.qq.com/s/h7zWcRKwywqqPlog3DGRCg)

## 观点

- 观点：蚂蚁灵波 LingBot-Touch 用 4,983 小时三模态语料与 Tactile-JEPA 隐空间预测，证明冻结 5.46M 跨传感器编码器可在四类策略上稳定提点 14–26 个百分点并零样本迁移至未见手型，但触觉 Scaling 的真实卡点在手套漂移与硬件一致性。
- 定义：跨传感器即插即用触觉基础模型（arXiv:2611.12806），借标准指尖球面几何接口与分原理分词器将压阻、霍尔磁与视触觉映射至统一隐空间，输出可复用接触表征。
- 背景与归属：蚂蚁灵波 2026-11-09 发布技术报告（Wei Ning、CEO 朱兴、首席科学家沈宇军）并 Apache-2.0 开源代码；评测绑定自家 LingBot-VLA 与 Sharpa Wave/XHand1，原始数据与清洗规则未开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1. Overview of LingBot-Touch. Top: what tactile data look like at scale. Our 5…](assets/auto_pdf_0833b2b3_fig1.webp)
![原论文 p.4 · Figure 2. Composition and diversity of the LingBot-Touch pretraining dataset. Our dat…](assets/auto_pdf_0833b2b3_fig2.webp)
![原论文 p.5 · Figure 3. Overview of LingBot-Touch. LingBot-Touch learns unified tactile representat…](assets/auto_pdf_0833b2b3_fig3.webp)
![原论文 p.7 · Figure 4. Spatial mask-ratio warm-up. The masking ratio increases linearly from 40% t…](assets/auto_pdf_0833b2b3_fig4.webp)
![原论文 p.9 · Figure 5. Contact-physics probing tasks. Five frozen-encoder probing tasks on two dex…](assets/auto_pdf_0833b2b3_fig5.webp)
![原论文 p.10 · Figure 6. Comparison with FTP-1 using frozen pretrained backbones. Results on Sharpa…](assets/auto_pdf_0833b2b3_fig6.webp)
![原论文 p.10 · Figure 7. Scaling with pretraining data and model size. Frozen-encoder probing on Sh…](assets/auto_pdf_0833b2b3_fig7.webp)
![原论文 p.11 · Figure 8. Single-source versus multi-source pretraining. Blue: probed on Sharpa Wave…](assets/auto_pdf_0833b2b3_fig8.webp)
![原论文 p.12 · Figure 9. Latent prediction versus signal reconstruction. VAE, MAE, and LingBot-Touc…](assets/auto_pdf_0833b2b3_fig9.webp)
![原论文 p.14 · Figure 10. Contact separation and continuity in the latent space. Each example pairs…](assets/auto_pdf_0833b2b3_fig10.webp)
<!-- primary-visual-gallery:end -->

## 工程壁垒、Tactile-JEPA 架构与硬件诉求

1. 三大数采工程障碍与硬件错位：上下游存在评价错位，硬件厂偏重极限量程与千赫兹采样，算法侧真正受制于测量稳定性、时间分辨率与信噪比。团队耗时近一年处理约 5,000 小时触觉脏活，卡点集中于三处：其一，手套佩戴一致性与规律性伪影，同一物体跨天、跨手型压力数值呈非线性漂移，手指弯曲拉伸织物产生的假信号易被网络误记，部署至无织物机械手即失效；其二，量程饱和导致持续加力段信息在硬件端丢失，团队遂放弃绝对力标定，转向力增减趋势、滑移与接触状态转换等动态表征；其三，高集成手套厚重屏蔽手感，且各厂商结构割裂（压阻 9/16/61 点、磁触觉三维力向量、视触觉 240x240 形变场），单一模态难直接扩展。
2. 统一表征架构与预训练规模：语料含 4,983 小时、464,431 条轨迹、13.3 亿帧（压阻 2,197 小时来自矩桥/Xspark/他山科技手套，磁触觉 1,136 小时来自帕西尼手套，视触觉 1,650 小时来自 Sharpa Wave 遥操，人手与真机约 2:1）。几何接口按指尖参考球将三维触点映射至规范空间，三维磁力按固定量程归一化（XY 至 [-1,1]、Z 至 [0,1]），标量压阻与视触觉置入 Z 通道；分传感分词器汇入共享 Haptic Transformer（HaT），借 Tactile-JEPA 在隐空间预测高比例掩码块（空间 90%、时间 75%），5K 规模下显著优于原始信号重构（VAE 甚至随扩规模退化）。HaT-Tiny 仅 5.46M 参数支持高频控制，兼容磁 24–96 点、压阻 9/16/61 点（拇指 124 点）与视触觉 32/96/200 点，1K 至 5K 物理探针单调提升。
3. 算法侧对触觉硬件的三项优先序：一是长期一致性优先于极限参数，部分手套两周即明显漂移，高频换件标定将吞噬商业空间；二是耐用寿命与维护成本仍远未达规模化要求；三是全掌覆盖与异构混装趋势，仅指尖会丢失指侧与掌面接触，未来单手大概率混装视触觉指尖与压阻/磁掌面，跨传感器统一表征将成为刚需。

## 26 项真机操作与跨策略对照

在 26 项双臂真机任务（Sharpa Wave 20 项 + 未见 XHand1 6 项，每任务 20 次实测、共 104 组对照）中，直接接原始触觉在 22/104 组出现负收益，冻结 HaT-Tiny 则在 89/104 组最优、99/104 组不低于基线；12 项仿真 RL 均分达 69%（对比 Tactile CNN 46%、无触觉 21%）：

| 下游策略 | 平台与任务数 | 视觉/本体基线 | 叠加原始触觉 | 叠加冻结 LingBot-Touch | 关键单任务表现 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Diffusion Policy | Sharpa Wave（20）/ XHand1（6） | 22.31% / 19.38% | 30.06% / 24.00% | 35.51% / 35.67% | 卡片分发 46.25% 升至 75.00%；拔笔帽三组均 0% |
| pi0.5 | Sharpa Wave（20）/ XHand1（6） | 47.56% / 49.71% | 56.70% / 48.00% | 68.58% / 74.17% | 拉拉链接原信号跌至 15.0%，接基模升至 59.0%；XHand1 净增 24.46 pct |
| LingBot-VLA | Sharpa Wave（20）/ XHand1（6） | 45.60% / 57.21% | 56.29% / 57.21% | 72.51% / 75.04% | 摸麻将接原信号跌至 5.00%，接基模升至 56.25%；5K 扩展均分升至 82.2% |
| T-Rex | Sharpa Wave（20）/ XHand1（6） | 44.06% / 49.96% | 57.99% / 51.92% | 70.05% / 63.79% | 跨手零样本迁移稳定胜过未对齐原始点阵 |

## 交叉核查与口径边界

- 本工作台核查：行业访谈口述 T-Rex 含 400 小时触觉数据，核对一手论文 arXiv:2606.17055 摘要实为 100 小时；对比库内 UVTA（单任务 5,750 条轨迹降维投影），LingBot-Touch 走通用冻结基模路线；当前未纳入电容式传感，且真机每任务仍需约 200 条后训练示教。
- 本工作台推断：硬件两周级漂移与去噪清洗门槛决定了触觉 Scaling 难以靠单纯堆时长跑通，LingBot-Touch 现阶段核心价值在于为未来多传感器混装灵巧手预铺软件统一底座。

---

## 原文摘录与一手信源存证

> 比如供给侧（传感器、手套、灵巧手）在用一套源自工业传感器的指标体系竞争，而需求侧（模型与算法）关心的却是测量稳定性、时间分辨率与数据质量。
> — 原文摘录，文字段落 1；证据 `digest-material-0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9-excerpt-1@3`

> 蚂蚁灵波首席科学家沈宇军最近也强调说：“这些能力的沉淀，最终还是要回到数据上。在一味的扩大数据规模之前，要先弄清楚什么样的数据值得继续积累。”
> — 原文摘录，文字段落 2；证据 `digest-material-0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9-excerpt-2@3`

一手材料：

- Learning Heterogeneous Tactile Representation for General Dexterous Manipulation · Robbyant（蚂蚁灵波） · [原站](https://arxiv.org/abs/2611.12806) · [主体档案：Robbyant](../entities/companies/Robbyant.md) / [主体档案：蚂蚁灵波（Robbyant）](../entities/companies/%E8%9A%82%E8%9A%81%E7%81%B5%E6%B3%A2%EF%BC%88Robbyant%EF%BC%89.md) · [本地原件](../../../raw/f8fec75479089ee52205d238ebfee235514e277da8e339cff87c42e569e93301)
  材料版本 `digest-material-f8fec75479089ee52205d238ebfee235514e277da8e339cff87c42e569e93301@1`；获取方式 `http_full_text`。
  > Abstract:Tactile sensing is an indispensable modality for contact-rich dexterous manipulation, a capability that hints at the ultimate frontiers of embodied intelligence. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- LingBot-Touch Tactile Foundation Model · Robbyant（蚂蚁灵波） · [原站](https://technology.robbyant.com/lingbot-touch) · [主体档案：蚂蚁灵波（Robbyant）](../entities/companies/%E8%9A%82%E8%9A%81%E7%81%B5%E6%B3%A2%EF%BC%88Robbyant%EF%BC%89.md) · [本地原件](../../../raw/4de1613cacb16bab9ab7079f42ae9d80b2f52088dc5d381b66a92387281ec660)
  材料版本 `digest-material-4de1613cacb16bab9ab7079f42ae9d80b2f52088dc5d381b66a92387281ec660@1`；获取方式 `http_full_text`。
  > LingBot-Touch bridges heterogeneous tactile sensor signals and real-world dexterous robotic manipulation, enabling tactile experience to transfer across hardware platforms and tasks. — 原文提取
  > A canonical geometric interface and modality-specific tokenizers feed the shared Haptic Transformer, which learns unified, reusable representations of contact physics across sensors and heterogeneous layouts. — 原文提取
- Robbyant/lingbot-touch: Learning Heterogeneous Tactile Representation for General Dexterous Manipulation · Robbyant（蚂蚁灵波） · [原站](https://github.com/Robbyant/lingbot-touch) · [主体档案：Robbyant](../entities/companies/Robbyant.md) · [本地原件](../../../raw/08cd2da3ab48bb08a88f1e9732da8bc28851ebff8ab6109124c97e9bb2d8cea1)
  材料版本 `digest-material-08cd2da3ab48bb08a88f1e9732da8bc28851ebff8ab6109124c97e9bb2d8cea1@1`；获取方式 `http_full_text`。
  > We aim to bridge heterogeneous tactile sensor signals and real-world dexterous robotic manipulation, enabling tactile experience to transfer across hardware platforms and tasks. — 原文提取
  > Heterogeneous tactile data from multiple sources mutually enhance representation learning within a unified latent space. — 原文提取
- T-Rex: Tactile-Reactive Dexterous Manipulation · UC Berkeley / NVIDIA / Stanford 等 · [原站](https://arxiv.org/abs/2606.17055) · [主体档案：T-Rex Project](../entities/labs/T-Rex%20Project.md) · [本地原件](../../../raw/42efc4636cf0dfd853a4271f464362ec854d2b7b0edc91d5228713786628a4de)
  材料版本 `digest-material-42efc4636cf0dfd853a4271f464362ec854d2b7b0edc91d5228713786628a4de@1`；获取方式 `http_full_text`。
  > Abstract:The ability to react dynamically to tactile signals has long been considered crucial to agile human-level dexterity. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已穿透定位并核验蚂蚁灵波（Robbyant）2026-11-09 发布的 LingBot-Touch 技术报告（arXiv:2611.12806v1）、官方项目主页（technology.robbyant.com/lingbot-touch）、Apache-2.0 开源仓库（github.com/Robbyant/lingbot-touch）及对照论文 T-Rex（arXiv:2606.17055），并结合项目团队技术交流实录与首席科学家沈宇军公开观点完成交叉核查；纠正了访谈口述中关于 T-Rex 触觉数据时长的偏差（实为 100 小时，非 400 小时），并将未开源的 4,983 小时原始语料及手套清洗阈值规则登记为 not\_disclosed 缺口。

来源缺口：

- `not_disclosed`：LingBot-Touch 团队耗时近一年搭建的触觉手套去噪、人体佩戴预压力剥离与数据质检管线具体清洗算法与阈值参数未在论文或开源推理仓库中披露。 [线索](https://github.com/Robbyant/lingbot-touch)
- `not_disclosed`：用于预训练的 4,983 小时多源触觉原始数据集未公开提供下载；电容式（capacitive）触觉传感器尚未纳入模型预训练与公开适配清单。 [线索](https://arxiv.org/abs/2611.12806)
- `not_disclosed`：交流实录中提及的手套约两周产生漂移等硬件寿命与一致性退化，属团队工程实践经验总结，论文及公开主页未披露传感器加速老化测试的定量 MTBF 与漂移曲线。

[返回赛道总览](../赛道总览.md#digest-0833b2b3bceff769) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
