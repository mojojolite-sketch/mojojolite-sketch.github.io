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

- 观点：蚂蚁灵波 LingBot-Touch 依托 4,983 小时三模态语料与 Tactile-JEPA 隐空间预测，==证明冻结 5.46M 跨传感器编码器可在四类策略上稳定提点 14–26 个百分点并零样本迁移至未见手型==，但触觉规模化的真实卡点仍在手套漂移与硬件一致性。
- 定义：跨传感器即插即用触觉基础模型（arXiv:2611.12806），借指尖球面几何接口与分原理分词器将压阻、霍尔磁与视触觉映射至统一隐空间。
- 背景与归属：蚂蚁灵波（Robbyant，Wei Ning、朱兴、沈宇军等 19 位作者）2026-11-09 发布并 Apache-2.0 开源代码；评测绑定自家 LingBot-VLA 与 Sharpa Wave/XHand1，原始数据未开源。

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

## 旧范式痛点与工程基线对照

触觉传感是精细灵巧操作的刚需，但商用硬件与算法侧长期存在评价错位：硬件厂商偏重极限量程与千赫兹采样，算法侧真正受制于测量稳定性、时间分辨率与信噪比。蚂蚁灵波团队耗时近一年清洗约 5,000 小时触觉数据，拆解出三条旧范式死结：
- 原始触觉直连策略（Raw Tactile）：直接把传感器原始点阵喂给下游策略 → 受跨天/跨手型非线性漂移、手指弯曲拉伸织物产生的伪影与量程饱和干扰 → ==在 104 组真机对照中有 22 组出现负收益==（例如 pi0.5 拉拉链接入原始信号跌至 15.0%，LingBot-VLA 摸麻将暴跌至 5.00%）。
- 原始信号像素/波形重构（以 VAE 为代表）：在低维信号空间做逐点重构 → 迫使模型拟合传感器特有噪声与漂移 → 5K 小时规模下不仅不涨点，反随数据扩张出现性能退化。
- 单一传感模态绑定：市面上压阻阵列（9/16/61 点）、霍尔磁三维力向量与视触觉形变场（240×240 图像）物理量纲割裂，且全集成手套厚重屏蔽人类手感，单一硬件路线难以支撑通用触觉基础模型扩展。

LingBot-Touch 放弃绝对力标定，转而提取力增减趋势、滑移与接触状态转换等动态不变量，由三项机制完成跨传感统一：
- 4,983 小时三模态语料：涵盖 464,431 条轨迹、13.3 亿帧（人手与真机约 2:1），包含压阻 2,197 小时（矩桥/Xspark/他山科技手套）、磁触觉 1,136 小时（帕西尼手套）与视触觉 1,650 小时（Sharpa Wave 遥操）。
- 球面几何规范接口与 HaT-Tiny 骨干：按指尖标准参考球将三维触元（taxel，传感器最小独立测力单元）映射至统一空间，三维磁力归一化至 XY ∈ [-1,1]、Z ∈ [0,1]，标量压阻与视触觉置入 Z 通道；分传感分词器汇入仅 5.46M 参数的共享 Haptic Transformer（HaT-Tiny），兼容磁 24–96 点、压阻 9/16/61 点（拇指 124 点）与视触觉 32/96/200 点，满足高频实时控制。
- Tactile-JEPA 隐空间预测：借鉴联合嵌入预测架构（JEPA），在隐空间预测高比例掩码块（空间掩码 90%、时间掩码 75%），剥离传感器底层噪声；1K 至 5K 规模下物理探针指标单调上升。官方部署要求下游策略采用跨注意力查询（cross-attention）读出全部 token，因为经过自注意力交互后，每个 token 已融合时空上下文，简单均值/最大池化或按地址切片会破坏特征结构。

## 26 项双臂真机实测与跨策略对照

在 26 项双臂真机任务（已见 Sharpa Wave 20 项 + 未见手型 XHand1 6 项，每任务 20 次实测、共 104 组对照）中，冻结 HaT-Tiny 在 89/104 组取得最优、99/104 组不低于基线；12 项仿真强化学习均分达 69%（对照 Tactile CNN 46%、无触觉 21%）：

| 下游策略 | 平台与任务数 | 视觉/本体基线 | 叠加原始触觉 | 叠加冻结 LingBot-Touch | 代表任务变化 |
| --- | --- | --- | --- | --- | --- |
| Diffusion Policy | Sharpa Wave(20) / XHand1(6) | 22.31% / 19.38% | 30.06% / 24.00% | 35.51% / 35.67% | 卡片分发 46.25% 升至 75.00%；拔笔帽三组均 0% |
| pi0.5 | Sharpa Wave(20) / XHand1(6) | 47.56% / 49.71% | 56.70% / 48.00% | 68.58% / 74.17% | 拉拉链原信号 15.0% 升至 59.0%；XHand1 净增 24.46pp |
| LingBot-VLA | Sharpa Wave(20) / XHand1(6) | 45.60% / 57.21% | 56.29% / 57.21% | 72.51% / 75.04% | 摸麻将原信号 5.00% 升至 56.25%；5K 扩展达 82.2% |
| T-Rex | Sharpa Wave(20) / XHand1(6) | 44.06% / 49.96% | 57.99% / 51.92% | 70.05% / 63.79% | 跨未见手型零样本迁移稳定压过未对齐原始点阵 |

- 硬件诉求排序：团队实测得出三项硬优先序——长期一致性优先于极限量程（部分手套两周即明显漂移，高频换件标定吞噬商业空间）；耐用寿命与运维成本远未达产线门槛；全掌覆盖与异构混装（视触觉指尖搭配压阻/磁掌面）将成为灵巧手常态，使跨传感统一底座成为刚需。

## 工程边界与可复现条件

- 交叉核查与口径纠偏：本工作台核查确认，行业访谈口述 T-Rex 含 400 小时触觉数据，核对一手论文 arXiv:2606.17055 摘要实为 100 小时；相较单任务降维投影路线 UVTA，LingBot-Touch 主打通用冻结基模。
- 未覆盖模态与数据壁垒：当前框架尚未纳入电容式触觉传感；开源仓库仅释放推理代码与受控权限权重（Linux / Python 3.12 / PyTorch 2.11），4,983 小时原始语料与去噪清洗管线未公开，且真机部署每任务仍需约 200 条后训练示教。
- 商业化判断：本工作台推断，两周级硬件漂移与清洗门槛决定了触觉 Scaling 难以靠单纯堆时长跑通，该模型现阶段最大工程价值在于为未来多传感混装灵巧手预铺软件统一接口。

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
