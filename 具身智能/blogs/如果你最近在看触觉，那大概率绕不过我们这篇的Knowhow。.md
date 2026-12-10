---
title: "如果你最近在看触觉，那大概率绕不过我们这篇的Knowhow。"
type: blog_digest
sector: "具身智能"
source: "蚂蚁灵波 (Robbyant) · LingBot-Touch 技术报告 (arXiv:2611.12806)"
published_at: "2026-11-12"
raw_sha256: "0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9"
material_version: "digest-material-0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9@1"
origin_url: "https://arxiv.org/abs/2611.12806"
trigger_source: "天南（天南具身公园）"
trigger_url: "https://mp.weixin.qq.com/s/h7zWcRKwywqqPlog3DGRCg"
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
# 如果你最近在看触觉，那大概率绕不过我们这篇的Knowhow。

2026-11-12 · 蚂蚁灵波 (Robbyant) · LingBot-Touch 技术报告 (arXiv:2611.12806) · 有来源缺口

[本地原件归档](../../../raw/0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9) · 固定材料版本 `digest-material-0833b2b3bceff769aa1045388cde59de16d88e32af23f04e2e88b46f55dfc1d9@1` · [一手原站](https://arxiv.org/abs/2611.12806) · [触发线索（天南（天南具身公园））](https://mp.weixin.qq.com/s/h7zWcRKwywqqPlog3DGRCg)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==LingBot-Touch 是什么（核心定义）==：LingBot-Touch 是蚂蚁灵波（Robbyant）推出的跨传感器即插即用触觉基础模型（[arXiv:2611.12806](https://arxiv.org/abs/2611.12806)），通过标准指尖球面几何接口与分传感原理分词器，将压阻、霍尔磁与视触觉三类异构传感器信号映射到同一隐空间，基于 Tactile-JEPA 时空掩码潜变量预测提取可复用接触表征，使冻结的 5.46M 参数编码器可直接作为视觉-触觉表征模块接入 Diffusion Policy、pi0.5、LingBot-VLA 与 T-Rex 等下游策略。
- 背景与归属（口径与利益披露）：核心技术事实源自蚂蚁灵波于 2026-11-09 发布的技术报告（通讯项目负责人 Wei Ning，合著者含 CEO 朱兴与首席科学家沈宇军）、官方项目主页（[technology.robbyant.com/lingbot-touch](https://technology.robbyant.com/lingbot-touch)）及 Apache-2.0 开源仓库（[github.com/Robbyant/lingbot-touch](https://github.com/Robbyant/lingbot-touch)）；工程数采细节与硬件痛点补充源自项目团队技术交流实录与沈宇军公开观点。利益相关与激励立场上，技术报告与真机评测均由模型研发方蚂蚁灵波主导，部分真机评测绑定 LingBot-VLA 与 Sharpa Wave / XHand1 平台，且 4,983 小时原始训练数据与手套去噪清洗规则未开源。
- 核心实证与边界：预训练语料共计 4,983 小时、464,431 条交互轨迹、约 13.3 亿帧，涵盖压阻（2,197 小时，86,906 条，来自矩桥/Xspark AI/他山科技手套）、磁触觉（1,136 小时，294,871 条，来自帕西尼手套）与视触觉（1,650 小时，82,654 条，来自 Sharpa Wave 双臂遥操），人类手套与真机遥操比例约 2:1。在 26 项双臂真机任务（Sharpa Wave 20 项 + 预训练未见的 XHand1 6 项，每任务 20 次测试、总计 104 组任务-策略对照）上，接入 4K 小时预训练冻结 HaT-Tiny 特征使四类策略平均成功率提升 14 至 26 个百分点，其中在 89/104 组对照中取得三组配置最优、99/104 组不低于原策略；在 12 项仿真 RL 任务（每任务 3 个随机种子）上平均训练成功率达 69%（对比任务专用 Tactile CNN 46%、无触觉 21%）。实证边界在于：（1）电容式（capacitive）传感尚未纳入训练；（2）26 项真机任务每任务仍需约 200 条后训练示教，部分高难度任务绝对成功率仍低（如 Diffusion Policy 拔笔帽 0%）；（3）手套去噪阈值与硬件长期磨损漂移曲线未量化披露。

> 口径与利益披露：论文指标与实测结论均源自蚂蚁灵波（Robbyant）公开发布的 arXiv:2611.12806v1 预印本及官方开源生态；蚂蚁灵波为自研大模型 LingBot-VLA 及 LingBot 系列生态推动方，存在强化其「触觉基础模型 + 自家 VLA」协同收益的利益相关激励，外部实验室独立复现尚待跟进。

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

### 一、核心机制、数采工程壁垒与关键数据

#### 1. 供需指标错位与三大数采工程难点

行业交流与研发复盘显示，触觉产业链上下游存在评价体系错位：传感器与灵巧手厂商惯用工业传感器的量程上限、空间点数与千赫兹采样率竞争，而下游算法侧真正受制于测量稳定性、时间分辨率与信号信噪比。LingBot-Touch 团队围绕约 5,000 小时触觉数据耗时近一年处理脏活累活，核心工程障碍集中在三点：

- 手套佩戴一致性与规律性伪影：同一物体在不同天数、不同采集员性别或手型、不同手套个体间得到的绝对压力数值均存在非线性漂移（偏移随接触加载过程变化）。手型偏大者佩戴手套本身就会引入预压力噪声，且手指弯曲时的织物拉伸会产生高度规律的假信号，极易被神经网络当成有效特征记忆，但部署到无织物包覆的机械灵巧手上时完全失效。团队为此在采集约束、去噪清洗与质检上投入了主要研发时间（具体规则未公开）。
- 传感器量程饱和与学习目标转向：当手指持续加力超过传感器量程上限时，输出信号被压成平坦饱和段，原始接触过程在硬件端即已丢失，软件去噪补偿空间有限。团队因此放弃追求绝对力值精确标定，将表征学习重点转向力的增减趋势、滑移检测与接触状态转换等动态事件。
- 佩戴厚重度与异构表达割裂：高集成度触觉手套会反过来屏蔽采集员自身手感，影响捏取 SD 卡等精细动作的自然度；同时各厂商触觉输出结构差异悬殊（如压阻呈 9 点/16 点/61 点稀疏点阵、磁触觉输出三维力向量、视触觉输出 240x240 高维形变场），导致单一传感器数据难以直接 Scaling。

#### 2. Tactile-JEPA 统一表征架构与推理规格

- 球面规范几何接口：开源代码（`data_interfaces/geometry.py`）先按各手指标定旋转矩阵与参考球半径将三维触点坐标映射至规范指尖空间，再对三维磁力做固定量程归一化（XY 映射至 [-1, 1]、Z 映射至 [0, 1]），标量压阻与视触觉则将归一化压力置入 Z 通道（XY 置零），剥离硬件私有坐标系差异。
- 分传感原理分词器与共享主干：模型为压阻、磁触觉与视触觉分别配置独立分词器，随后汇入共享 Haptic Transformer（HaT），通过 Tactile-JEPA 目标在隐空间预测被高比例时空掩码（默认空间掩码 90%、时间掩码 75%）遮蔽的触觉块表征。对比消融显示，在 5K 小时规模上，隐空间预测显著优于直接重构原始信号，而 VAE 重构目标甚至随数据扩大出现性能退化。
- 轻量化高配速推理：最小规格 HaT-Tiny 编码器仅 5.46M 参数，可支持高频率下游控制；多分辨率采样明确兼容磁触觉 24 至 96 点、压阻 9/16/61 点（61 点构型拇指 124 点）以及视触觉 32/96/200 点，且 1K 至 5K 小时预训练扩展在力恢复 MAE、接触中心误差、接触面积与视频检索等物理探针任务上呈单调提升。

#### 3. 算法侧对触觉硬件的三项核心诉求

基于一年数采与真机实操体感，LingBot-Touch 算法团队提出传感器硬件演进的三个优先序：

- 长期一致性优先于极限参数：算法要求同一传感器跨天、跨次输出可信且可描述的稳定响应（据团队实际使用体感，部分触觉手套使用两周即出现明显漂移）。若传感器成为高频耗材，换件后的标定校验与数据作废成本将严重挤压商业空间，即便作为易损件也需提供清晰的局部替换重标定边界。
- 使用寿命与工程维护成本：手套漂移与损坏直接抬高数采运营成本，目前耐用性距离规模化数采期待仍有较大差距。
- 全掌覆盖与异构混装趋势：仅靠指尖触觉在握持与翻滚中会丢失指侧和掌面接触信息（现有压阻阵常见 3x3 或 5x5 分辨率亦偏粗糙）；未来灵巧手大概率在同一只手上按部位混装传感路线（例如指尖采用高分辨率视触觉、掌面与指腹采用低厚度压阻或磁传感器），这将使跨传感器统一表征成为单手刚需。如沈宇军所述，物理世界不存在 100% 零误差传感器，模型必须学会从带误差的真实输入中理解交互，同时在盲目扩规模前先厘清清洁有效的积累标准。

### 二、事实核查与跨文对照

- T-Rex 触觉数据规模核实（纠偏）：行业访谈中曾口述 T-Rex 在 EgoScale 2 万小时基础上加入了 400 小时触觉数据。经核查 T-Rex 一手论文（[arXiv:2606.17055](https://arxiv.org/abs/2606.17055)）摘要原文，其自建高频触觉数据集实际规模为 100 小时（而非 400 小时），同时整合人类第一视角视频数据以验证可变速率 Mixture-of-Transformers 架构。
- 跨文路线对照（对比库内 UVTA [arXiv:2609.34182](触觉灵巧操作杀出一匹黑马：人类触觉数据终于被规模化地用起来了？.md)）：Sharpa 与 BIGAI 联合发布的 UVTA 聚焦单任务场景（每任务 1,000 条 20 通道 FSR 手套演示 + 150 条机器人遥操，共 5,750 条轨迹），通过显式降维投影（VTPM）将高维视触觉压缩为 20 维标量并与未来触觉回归头协同训练；LingBot-Touch 则走全平台通用基础模型路线，用 4,983 小时三模态语料预训练冻结编码器，无需针对特定任务重训触觉主干，并验证了向未见传感器 XHand1 的零样本迁移能力。

### 横向对比

下表汇总 [arXiv:2611.12806](https://arxiv.org/abs/2611.12806) Table 2 的 26 项真机操作均值（每项任务 20 次实机测试，使用 4K 小时预训练的冻结 HaT-Tiny 特征，并在单指勾取 SD 卡插拔、摸麻将盲分等高触觉依赖任务中展现显著差距）：

| 下游策略家族 | 真机平台与任务数 | 原生视觉/本体基线均值 | 叠加原始触觉信号均值 | 叠加冻结 LingBot-Touch 均值 | 关键单任务与工程特征（Table 2 实测） |
| :--- | :--- | :--- | :--- | :--- | :--- | 
| Diffusion Policy | Sharpa Wave（20 项） | 22.31% | 30.06%（+7.75 pct） | 35.51%（+13.20 pct） | 卡片分发 46.25% 升至 75.00%；拔笔帽三组均 0.00% |
| Diffusion Policy | XHand1（6 项，未见手型） | 19.38% | 24.00%（+4.62 pct） | 35.67%（+16.29 pct） | 原始触觉对硬度分拣由 30.0% 降至 22.5%，LingBot-Touch 升至 47.5% |
| pi0.5 | Sharpa Wave（20 项） | 47.56% | 56.70%（+9.14 pct） | 68.58%（+21.02 pct） | 摸麻将分类 35.00% 升至 70.00%；拉拉链直接接原始信号跌至 15.0%，接基模升至 59.0% |
| pi0.5 | XHand1（6 项，未见手型） | 49.71% | 48.00%（-1.71 pct） | 74.17%（+24.46 pct） | 原始触觉在未经预训练的手型上产生负迁移，LingBot-Touch 净增 24.46 个百分点 |
| LingBot-VLA | Sharpa Wave（20 项） | 45.60% | 56.29%（+10.69 pct） | 72.51%（+26.91 pct） | 摸麻将直接接原始信号从 28.75% 暴跌至 5.00%，接基模升至 56.25%；喷雾按压 42.50% 升至 87.50% |
| LingBot-VLA | XHand1（6 项，未见手型） | 57.21% | 57.21%（0.00 pct） | 75.04%（+17.83 pct） | 鸡蛋转移接原始信号从 65.00% 跌至 28.75%，接基模恢复至 66.25% |
| T-Rex | Sharpa Wave（20 项） | 44.06% | 57.99%（+13.93 pct） | 70.05%（+25.99 pct） | 5K 小时规模实验中 LingBot-VLA 均分随语料 1K 至 5K 呈 69.8% 至 82.2% 单调上升 |
| T-Rex | XHand1（6 项，未见手型） | 49.96% | 51.92%（+1.96 pct） | 63.79%（+13.83 pct） | 跨手零样本迁移稳定优于直接输入未对齐原始点阵 |

### 核心观点

- ==观点==：本工作台推断，LingBot-Touch 的核心价值在于用约 5,000 小时三模态语料与 Tactile-JEPA 隐空间目标证实了「直接喂原始触觉信号会因分布漂移与异构布局干扰 VLA（22/104 组对照负收益），而冻结的跨传感器表征能稳定带来 14 至 26 个百分点的操作增益并跨手型零样本泛化」；但受制于手套两周级漂移、预压力伪影以及尚待打通的电容式路线，触觉大规模 Scaling 的真实卡点在硬件一致性与清洗管线本身，这使 LingBot-Touch 现阶段更像为后续多传感器混装灵巧手铺设软件底座。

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
