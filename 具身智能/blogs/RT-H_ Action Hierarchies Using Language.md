---
title: "RT-H: Action Hierarchies Using Language"
type: blog_digest
sector: "具身智能"
source: "Google DeepMind · Stanford University (arXiv:2403.01823v2)"
published_at: "2024-03-04"
raw_sha256: "84a5425857072cb7c09545b1a2716d8e3bb67d092b715e8c0132d1e0af551fcc"
material_version: "digest-material-84a5425857072cb7c09545b1a2716d8e3bb67d092b715e8c0132d1e0af551fcc@1"
origin_url: "https://arxiv.org/abs/2403.01823v2"
trigger_source: "Yevgen Chebotar"
trigger_url: "https://arxiv.org/abs/2403.01823v2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9621
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "RT-H", "entity": "Google DeepMind / Stanford University", "mechanism": "基于 55B PaLI-X 双查询分解（π_h 预测细粒度语言动作，π_l 解码 256 桶离散动作），并用 9 维本体增量自动标注 2,500+ 运动短语。", "metric_or_tradeoff": "8 项真机任务均分 40%（vs RT-2 25%），30 条语言纠偏升至 63%；异步双查询存在 1 步滞后且无力控。", "source_url": "https://arxiv.org/abs/2403.01823v2"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "RT-H-Intervene", "entity": "Google DeepMind / Stanford University", "mechanism": "通过键盘/语音在线改写中层语言短语并上采样 50:1 微调 π_h（冻结 π_l），替代传统 VR 遥操作抢夺底层 6-DoF 控制权。", "metric_or_tradeoff": "每任务 30 条纠偏将成功率由 40% 提至 63%，大幅超越遥操作微调 RT-2-IWR（跌至 13%）。", "source_url": "https://arxiv.org/abs/2403.01823v2"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "RT-H D+K 100K Benchmark", "entity": "Google DeepMind / Stanford University", "mechanism": "在 Diverse+Kitchen 100K 异构示范池及 8 项真机任务、未见场景与新物体上做真机消融评测。", "metric_or_tradeoff": "新场景高出 RT-2 8–12 pp，未见物体 65% vs 55%；每任务仅测 10 局，开闭罐原始成功率仍偏低。", "source_url": "https://arxiv.org/abs/2403.01823v2"}]
---

<a id="digest-84a5425857072cb7"></a>
# RT-H: Action Hierarchies Using Language

2024-03-04 · Google DeepMind · Stanford University (arXiv:2403.01823v2) · 有来源缺口

[本地原件归档](../../../raw/84a5425857072cb7c09545b1a2716d8e3bb67d092b715e8c0132d1e0af551fcc) · 固定材料版本 `digest-material-84a5425857072cb7c09545b1a2716d8e3bb67d092b715e8c0132d1e0af551fcc@1` · [一手原站](https://arxiv.org/abs/2403.01823v2)

## 观点
- 观点：==RT-H以语言动作作VLA分层接口，8项高难任务达40%（超RT-2 15 pp），加30条语言纠偏跃至63%==；难传力控与长程记忆。
- 定义：RT-H（Action Hierarchies Using Language）是插入中层原子语言动作与在线语言纠偏的分层VLA架构。
- 背景与归属：Google DeepMind与Stanford（Belkhale、Sadigh等）发arXiv:2403.01823v2，权重未开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Given a task in language like “close the pistachio jar” and an image of the s…](assets/auto_pdf_84a54258_fig1.webp)
![原论文 p.4 · Fig. 2: RT-H Overview. Left: Our method leverages language to create an action hierar…](assets/auto_pdf_84a54258_fig2.webp)
![原论文 p.6 · Fig. 3: Results on Diverse+Kitchen multi-task dataset, consisting of eight challengin…](assets/auto_pdf_84a54258_fig3.webp)
![原论文 p.9 · Fig. 6: Results for Corrections on models trained on the Diverse+Kitchen multi-task d…](assets/auto_pdf_84a54258_fig6.webp)
![原论文 p.11 · Fig. 7: Results when models trained on Kitchen data \[6\] are deployed on the same tas…](assets/auto_pdf_84a54258_fig7.webp)
![原论文 p.12 · Fig. 8: We show the generalization capabilities of RT-H with completely unseen tasks…](assets/auto_pdf_84a54258_fig8.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
在RT-1到RT-2（55B PaLI-X）的扁平视觉-语言模型（VLM，复数VLMs）动作范式中，策略直接把高层任务指令与图像映射为256桶离散6-DoF动作。当训练Dataset（数据集）从语义相近的Kitchen（70K示范、6类任务、542种指令）扩充至含开闭开心果罐、抽纸巾、倒燕麦等24+异构任务的Diverse（30K示范，合计D+K 100K）时，高层任务描述毫无重叠，扁平RT-2出现严重数据共享失效（8项测试仅4项非零，均值25%）。更棘手的是，传统基于VR手柄的在线干预重加权基线（IWR，即Intervention Weighted Regression，对应RT-2-IWR）在少量新示范上微调会剧烈偏移底层动作分布，导致策略崩溃至13%。

- 分层切入点：DeepMind与Stanford在Imitation Learning（模仿学习）框架下提出基于语言的Action Hierarchies（动作层级结构，简称Hierarchies），将异构高层任务先分解为跨任务共享的中层Language Motions（细粒度可执行语言动作，如move arm forward、rotate arm right、close gripper），再解码底层连续动作。
- 代价转换：新架构用语言拓扑结构打通跨任务样本共享与低成本纠偏，但在55B PaLI-X上跑两次前向带来算力墙，被迫采用异步单步缓存妥协。

## 双层查询分解、自动词表与语言纠偏机制
RT-H通过三项简洁设计打通从感知到纠偏的工程闭环：

- 显式双层查询（π_h → π_l）：高层π_h(z|o,g)先预测语言动作z，再送入55B PaLI-X的Encoder（编码器，冻结22B ViT）与图像双向交互，由底层π_l(a|o,g,z)解码256桶动作。
- 离线MSE对照（Table I）：相比单次自回归变体RT-H-Joint（语言与动作同解码器串行输出，Kitchen 28.22 / D+K 25.44）与扁平RT-2（30.2 / 27.7），双查询RT-H将MSE压低约20%至24.9与23.6；喂入真值动作更降至17.8–17.9，暴露π_h预测误差仍是瓶颈。
- 零人工本体自动词表：团队放弃易漂移的人工切片标注，直接读取9维本体动作增量（3D平移+3D旋转+2D底盘+1D夹爪），滤除微动作后按幅值排序组合，零人工生成超2,500种语言短语（高频活跃约256种）。
- 升维语言Corrections（在线纠偏）：操作员无需VR手柄，仅凭键盘或语音给出Intervention（实时语言干预，如move arm up）喂入π_l；微调仅用30条/任务的Correction Data（上采样50:1，50%预训练+23%动作+23%语言+4%纠偏配比）更新π_h并锁死π_l，即RT-H-Intervene变体，防污染解码器。

- 异构任务语义割裂且VR遥操作微调崩盘 → 插入9维自动语言动作中间层并锁死底层仅修高层π_h → ==8项高难任务基础成功率由25%升至40%，加30条语言纠偏跃升至63%==（失效边界：若同步微调底层动作头则降至49%，且受限于π_l在分布外场景的物理精度上限）。

## 真机定量实证与 2026 演进边界
在D+K 100K数据集与55B PaLI-X底座上，论文围绕8项高难任务（每任务10局，共80局/方法）与分布外新场景/新物体开展实测：

| 评测维度与对比基线 | 论文实测定量结果 | 口径与机制核查 |
| --- | --- | --- |
| D+K 8项高难真机基准 | RT-H均值40%胜RT-2(25%)，6/8任务非零（RT-2仅4/8，RT-H-Joint 8/8） | 精密开闭罐初始成功率仍偏低，且每任务10局置信区间较宽 |
| 语言拓扑消融（RT-H-Cluster / OneHot） | 替换为256类K-Means动作聚类（RT-H-Cluster）整体略逊但开闭罐略胜；OneHot大幅滑坡 | 语言保留动作语义邻近性助迁移；聚类在极细轨迹更锐利 |
| 在线Correction微调（30条/任务） | RT-H-Intervene升至63%（开闭罐+60%–70%）；连带微调底层约49%；RT-2-IWR跌至13% | 锁死π_l只修π_h防止分布偏移与零动作退化，是干净的工程杠杆 |
| 分布外泛化（纯Kitchen训，50局） | 新场景高RT-2 8–12个百分点；未见新物体（梨/椰子水/奥利奥）均值65%胜55% | 底层运动描述词跨外观不变，充当抗视觉干扰几何正则 |

- 算力墙与表达天花板：为防55B双查询令控制频率腰斩，RT-H采用异步查询（用上一帧z_t解码a_t并预判z_{t+1}），在速度突变或碰撞边界易生1步滞后；Table III（表III）显示同一条move arm forward在不同任务伴随显著非主轴方差（x轴旋转标准差10.9），说明直角坐标文本动词无法传达夹持力、阻抗与接触刚度。
- 新物体与多步细节：在Table II未见新物体评测（50局）中，RT-H在抓取（70%对比60%）与移动（60%对比50%）两类子任务均稳定领先RT-2，并在7/8高难任务上推进至更深阶段；但纯单步窗口缺乏短期抗遮挡记忆，原论文Section VI亦指出需在顶层叠加长程任务规划器方可支撑跨分钟作业。
- 2026演进定位：RT-H确立了S2→S1分层接口思想，启发了π0.5语义子任务、GR00T 2像素提示与π0.7长程记忆，但纯文本运动词表已成历史过渡态——当代端侧系统已演进至像素空间提示（如GR00T 2 WAM API在YAM将成功率从40%拉至92%，配Jetson Thor 124 ms块控制与VFlash 537M扩散并行草稿）、潜空间视频预测（MAWAM）及多分钟操作日志（π0.7 MEM补齐15分钟记忆）。

## 交叉核查与口径边界
- 本工作台核查确认，Google DeepMind未在开源社区释放RT-H权重或100K私有数据，且Section V-C坦承当底层π_l在分布外冲出碗沿或状态变化微弱时，会陷入close gripper死循环或“语言纠偏慢于遥操作”的退化。
- 本工作台推断，语言层纠偏的最终上限被底层连续动作策略的物理精度硬锁死，无法替代50–1,000 Hz高频力控与闭环视觉重规划。

---

## 原文摘录与一手信源存证

> To bridge tasks and actions, our insight is to teach the robot the language of actions, describing low-level motions with more fine-grained phrases like "move arm forward". Predicting these language motions as an intermediate step between tasks and actions forces the policy to learn the shared structure of low-level motions across seemingly disparate tasks.
> — 原文摘录，文字段落 1；证据 `digest-material-84a5425857072cb7c09545b1a2716d8e3bb67d092b715e8c0132d1e0af551fcc-excerpt-1@2`

> Our method RT-H builds an action hierarchy using language motions: it first learns to predict language motions, and conditioned on this and the high-level task, it predicts actions, using visual context at all stages. We show that RT-H leverages this language-action hierarchy to learn policies that are more robust and flexible by effectively tapping into multi-task datasets.
> — 原文摘录，文字段落 2；证据 `digest-material-84a5425857072cb7c09545b1a2716d8e3bb67d092b715e8c0132d1e0af551fcc-excerpt-2@2`

> We show that these policies not only allow for responding to language interventions, but can also learn from such interventions and outperform methods that learn from teleoperated interventions.
> — 原文摘录，文字段落 3；证据 `digest-material-84a5425857072cb7c09545b1a2716d8e3bb67d092b715e8c0132d1e0af551fcc-excerpt-3@2`

一手材料：

- RT-H: Action Hierarchies Using Language (arXiv:2403.01823v2 Full Paper) · Google DeepMind · Stanford University · [原站](https://arxiv.org/abs/2403.01823v2) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) / [主体档案：Google Research](../entities/labs/Google%20Research.md) / [主体档案：Stanford ILIAD Lab (Dorsa Sadigh)](../entities/labs/Stanford%20ILIAD%20Lab%20%28Dorsa%20Sadigh%29.md) · [本地原件](../../../raw/9036d9d1ef8a1e9c9ccc692e65da0fec5818c832400e5081b4f61f3ae9da1e5a)
  材料版本 `digest-material-9036d9d1ef8a1e9c9ccc692e65da0fec5818c832400e5081b4f61f3ae9da1e5a@1`；获取方式 `http_full_text`。
  > Language provides a way to break down complex concepts into digestible pieces. — 原文提取
  > our insight is to teach the robot the language of actions, describing low-level motions with more fine-grained phrases like “move arm forward” or “close gripper”. — 原文提取
- RT-H: Action Hierarchies Using Language Official Project Page · Google DeepMind Robotics · Stanford University · [原站](https://rt-hierarchy.github.io/) · [主体档案：Google DeepMind](../entities/labs/Google%20DeepMind.md) · [本地原件](../../../raw/d0a7e00ba9f24e71ac588397a89b7bf4156b5a11f40317de20cf8242a2ea38b1)
  材料版本 `digest-material-d0a7e00ba9f24e71ac588397a89b7bf4156b5a11f40317de20cf8242a2ea38b1@1`；获取方式 `http_full_text`。
  > Language provides a way to break down complex concepts into digestible pieces. — 原文提取
  > Recent works in robot imitation learning have proposed learning language-conditioned policies that predict actions given visual observations and the high-level task specified in language. — 原文提取

归属与范围：已通过 ingest.fetch 抓回 arXiv:2403.01823v2 HTML 全文（100,244 字符）及 PDF 首页（23 页）、官方项目主页 rt-hierarchy.github.io（10,616 字符）完成全量穿透核查：确认作者为 Google DeepMind Robotics（Tianli Ding, Ted Xiao, Pierre Sermanet, Quan Vuong, Jonathan Tompson, Yevgen Chebotar, Debidatta Dwibedi）与 Stanford University（Suneel Belkhale, Dorsa Sadigh）；拆解了双查询语言动作层 π\_h/π\_l、9 维本体自动标注（2,500+ 词表）、异步推理缓存、Diverse+Kitchen 100K 真机量化提升（40% vs RT-2 25%）、30 条语言纠偏跃升至 63%（vs RT-2-IWR 13%）及对比 GR00T 2 / π0.7 MEM / MAWAM 的四大当代局限；未开源 55B 权重与 D+K 数据集保留规范缺口。

来源缺口：

- `not_disclosed`：Google DeepMind 与 Stanford University 未在 arXiv:2403.01823v2 或项目主页 rt-hierarchy.github.io 开源 RT-H（PaLI-X 55B）模型权重、30K Diverse 扩充示范数据集及 9 维本体动作自动标签脚本。 [线索](https://rt-hierarchy.github.io/)
- `pending_verification`：RT-H 的 Diverse+Kitchen 真机评测仅在单一移动机械臂本体上对 8 项任务各测 10 局（每方法共 80 局），且动作仍为 256 桶离散末端增量、无触力觉闭环或长程记忆状态；其在高频接触装配与跨本体迁移上的上限相比当代 2026 WAM（GR00T 2）与 MEM（π0.7）已显落伍。 [线索](https://arxiv.org/html/2403.01823v2)

[返回赛道总览](../赛道总览.md#digest-84a5425857072cb7) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
