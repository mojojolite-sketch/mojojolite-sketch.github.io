---
title: "@bfl_ai (Black Forest Labs)：Black Forest Labs has acquired @mimicrobotics, the full-stack roboti"
type: blog_digest
sector: "具身智能"
source: "Black Forest Labs"
published_at: "2026-12-10"
raw_sha256: "0e0d7f1d1dceadbaacd0b19b914b71098d664037355e15b944c8612aef13a2c2"
material_version: "digest-material-0e0d7f1d1dceadbaacd0b19b914b71098d664037355e15b944c8612aef13a2c2@1"
origin_url: "https://www.globenewswire.com/news-release/2026/12/10/3418852/0/en/black-forest-labs-acquires-mimic-robotics-to-unite-frontier-ai-research-and-real-world-robot-deployment.html"
trigger_source: "X (@bfl_ai)"
trigger_url: "https://x.com/bfl_ai/status/2130936846410518746"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.7057
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "press"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "FLUX-mimic / FLUX 3 Action", "entity": "Black Forest Labs Robotics", "mechanism": "以联合训练图像、视频、音频的 FLUX 3 为动态物理预测主干，轻量级动作解码器直接读取未来场景潜空间表征并单步前向去噪生成动作块，免除推理期像素视频滚动生成", "metric_or_tradeoff": "FLUX 3 在 Physics-IQ 排名第 1；FLUX-mimic-x 7B 在 NVIDIA RoboLab 实时榜单居首，换取跨夹爪与灵巧手泛化能力", "source_url": "https://www.globenewswire.com/news-release/2026/12/10/3418852/0/en/black-forest-labs-acquires-mimic-robotics-to-unite-frontier-ai-research-and-real-world-robot-deployment.html"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "mimic wearable U1 (umimic)", "entity": "mimic robotics", "mechanism": "与 M1 灵巧手保持 1:1 运动学与指尖触觉及腕部全局快门相机几何映射的被动穿戴外骨骼，支持操作员无真机在场下采集工厂示教轨迹", "metric_or_tradeoff": "联合宝马集团采集 31 项任务共 295.8 小时数据（含近 77 小时穿戴相机录制），在柔性件分拣中 8 小时真机微调达 95% 成功率", "source_url": "https://www.mimicrobotics.com/blog/introducing-flux-mimic"}, {"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "mimic hand M1", "entity": "mimic robotics", "mechanism": "前臂后置执行器配合滑轮导向腱驱动的 21 自由度（15 主动+6 耦合）工业灵巧手，结合双编码器力估计与多维指尖触觉传感", "metric_or_tradeoff": "兼顾低于 0.05 Nm 反驱扭矩与超过 25 kg 稳态抓握力，闭环指尖定位精度达正负 0.18 mm，硬件复杂度与成本高于传统二指夹爪", "source_url": "https://www.mimicrobotics.com/"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "FLUX-mimic 端侧控制栈", "entity": "Black Forest Labs Robotics", "mechanism": "通过动作解码器精简、零拷贝进程间通信（mimic-ipc）与实时动作分块重叠执行（Real-time Chunking），在机器人本地单张商用 GPU 上闭环运行", "metric_or_tradeoff": "单卡 NVIDIA RTX 5090 端侧反应延迟降至 101 ms，消除云端往返网络抖动，但受限于端侧算力而压低策略参数量级至 7B 以内", "source_url": "https://www.globenewswire.com/news-release/2026/12/10/3418852/0/en/black-forest-labs-acquires-mimic-robotics-to-unite-frontier-ai-research-and-real-world-robot-deployment.html"}]
---

<a id="digest-0e0d7f1d1dceadba"></a>
# @bfl\_ai (Black Forest Labs)：Black Forest Labs has acquired @mimicrobotics, the full-stack roboti

2026-12-10 · Black Forest Labs · 有来源缺口

[本地原件归档](../../../raw/0e0d7f1d1dceadbaacd0b19b914b71098d664037355e15b944c8612aef13a2c2) · 固定材料版本 `digest-material-0e0d7f1d1dceadbaacd0b19b914b71098d664037355e15b944c8612aef13a2c2@1` · [一手原站](https://www.globenewswire.com/news-release/2026/12/10/3418852/0/en/black-forest-labs-acquires-mimic-robotics-to-unite-frontier-ai-research-and-real-world-robot-deployment.html) · [触发线索（X (@bfl\_ai)）](https://x.com/bfl_ai/status/2130936846410518746)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Black Forest Labs 收购 mimic robotics（核心定义）==：德国前沿视觉生成实验室 Black Forest Labs 于 2026 年 12 月 10 日宣布以 9 位数美元交易额收购苏黎世全栈具身智能企业 mimic robotics，将其团队整体并入新成立的 ==Black Forest Labs Robotics== 事业部，把 FLUX 3 多模态世界模型与肌腱驱动灵巧手硬件、可穿戴示教数据管线及工厂端系统交付合并为同一研发与商业闭环。
- 背景与归属：本文核心事实依据来自 Black Forest Labs（由 Robin Rombach、Andreas Blattmann、Patrick Esser、Dominik Lorenz 创立，总部位于德国弗赖堡与美国旧金山）与 mimic robotics（ETH Zurich 衍生公司，由 Elvis Nava、Stefan Weirich 等创立）在 2026 年 12 月 10 日同步发布的官方 X 公告与 GlobeNewswire 正式新闻稿，并结合双方 2026 年 7 月至 11 月公开的模型博客与宝马集团联合论文进行核查。场景与利益披露方面，公告属于并购双方在商业拓展与人才招募（附带 bfl.ai/careers 招聘入口）语境下的主动信息披露，服务于吸引工业客户订单、具身开发者生态与后续融资叙事，具体交易对价（现金与股权比例）及交割日期均未公开。
- 核心实证与边界：交易层面，本次 9 位数美元收购被官方称为欧洲规模最大的机器人初创企业并购案，60 余名 mimic 员工加入后使 Black Forest Labs 总人数突破 175 人，苏黎世成为继弗赖堡与旧金山之后的第三个研发中心；技术与产线实证方面，FLUX 3 在 Google DeepMind Physics-IQ 物理预测基准排名第 1，开源权重 7B 模型 FLUX 3 Action 在 RoboLab-120 取得 42.92% 成功率并在 PAW-GEN-10 真机评测 2700 次测试中取得 30% 成功率，7B 闭源预览模型 FLUX-mimic-x 在 NVIDIA RoboLab 实时模型榜单排名第 1，且联合宝马集团采录了涵盖 31 项任务、总计 295.8 小时的汽车制造数据集（官方新闻稿称工业任务成功率超过 99%，而对应 arXiv 论文显示柔性零件分拣任务在 2 小时与 8 小时微调下分别为 77.5% 与 95%）。边界条件在于，目前公开验证主要集中在汽车产线试点与特定柔性件/线束作业，尚无第三方审计的长期产线综合设备效率（OEE）与单位经济账披露。

### 交易结构与战略并合：从 FLUX 3 世界模型到全栈具身实体

- ==九位数并购与团队整合==：Black Forest Labs 在 2025 年 12 月完成 3 亿美元 B 轮融资（投后估值 32.5 亿美元，累计融资超 4.5 亿美元）后，于 2026 年 12 月 10 日正式将长期合作伙伴 mimic robotics 纳入麾下。mimic 此前累计融资超 2000 万美元（含 2024 年 Founderful 领投的 250 万美元 Pre-Seed 轮以及 2025 年 11 月 Elaia 与 Speedinvest 领投的 1600 万美元种子轮），团队包括来自 Google DeepMind、Tesla Optimus、ETH Zurich、MIT 与 Stanford 的研发人员。并购完成后，原有 FLUX 视觉内容生成业务保持独立推进，同时与新设的 Black Forest Labs Robotics 共用同一底层基座。
- ==双轨商业模式设计==：新成立的机器人事业部采取两类并行路径：
  1. 面向制造业与物流终端客户：直接交付包含硬件、控制模型与现场微调的全栈机器人系统，并由自身对产线生产表现承担端到端责任，主攻非结构化作业（部件装配、包装分拣、线束布线等）。
  2. 面向外部机器人厂商与开发者：继续通过开源权重（Open Weights）、API 接口与企业级集成方案输出 FLUX 系列具身控制模型，扩大物理 AI 生态覆盖面。

### 技术架构与数据闭环：Video-Action Model 与 M1/U1 全栈协同

- ==统一多模态世界模型基座==：Black Forest Labs 的核心技术论点是视频生成与机器人控制共享物理规律表征。2026 年 7 月发布的 ==FLUX 3== 在统一流式扩散架构下联合训练图像、视频、音频与动作预测，其中视频预测占总训练算力的 95% 以上，迫使模型内化接触、运动、重力与因果关系（音频仅占 720p 带音轨视频 token 量的不足 0.5%）。
- ==Video-Action Model（VAM）路线差异==：与依赖静态图文大模型微调动作头的传统 VLA 路线不同，FLUX-mimic 与 FLUX 3 Action 直接以大型视频预训练主干编码物理动态。在架构实现上，模型将视觉主干对未来场景演化的潜空间预测与轻量级动作解码器耦合，在推理阶段仅需视频主干单次前向传播即可直接去噪生成动作块（Action Chunk），无需在真机部署时进行高延迟的像素级视频滚动推演。配合底层传感器-模型-执行器零拷贝进程间通信及异步动作分块重叠加权，系统在单张本地 GPU（如 NVIDIA RTX 5090）上实现 101 ms 的端到端反应延迟。
- ==M1 灵巧手与 U1 外骨骼数据金字塔==：硬件层面上，mimic 于 2026 年 7 月推出针对工业耐久度设计的 ==mimic hand M1==（21 自由度，含 15 个主动自由度与 6 个耦合自由度，采用前臂执行器后置与滑轮导向腱驱动，实现低于 0.05 Nm 的反驱扭矩与超过 25 kg 的稳态抓握力，闭环指尖定位精度达正负 0.18 mm）以及 ==mimic wearable U1（umimic）== 被动外骨骼采集设备。U1 在运动学、接触几何与全局快门腕相机视角上与 M1 保持 1:1 映射，使产线工人可在无真机在场的情况下直接采集高质量动作空间示教数据，打通「互联网人类视频预训练—U1 人类示教中层—M1 真机少量遥操微调」的数据金字塔。

### 实证表现、基准对齐与工程约束

![机制横向对比：FLUX-mimic vs FLUX 3 Action vs FLUX-mimic-x](assets/auto_0e0d7f1d_matrix.svg)

| 模型名称 | 发布时间 | 参数量与开放状态 | 核心架构与功能定位 | 公开关键实证指标 |
| :--- | :--- | :--- | :--- | :--- |
| FLUX-mimic | 2026-07 / 2026-11 论文 | 闭源合作模型（基于 FLUX 3） | 面向工业灵巧操作的视频-动作模型 | 宝马 31 任务 295.8 小时数据集；柔性件分拣 2 小时微调 77.5%、8 小时达 95%；新闻稿称工业任务最高超 99% 成功率 |
| FLUX 3 Action | 2026-09 | 7B 参数，FLUX Kommunity License 开源权重 | 联合去噪未来约 2 秒动作与预测帧的开源世界动作模型（14 种本体训练） | RoboLab-120 成功率 42.92%；PAW-GEN-10 真机 2700 次评测成功率 30%（领先同期 Rho 的 24% 与 MolmoAct 2 的 21%） |
| FLUX-mimic-x | 2026-11 预览 | 7B 参数，暂未公开权重与论文 | 基于 FLUX 3 的跨本体通用实时视频-动作模型 | NVIDIA RoboLab 实时模型榜单第 1（自报 51.4% 得分），无需重训即可泛化至夹爪与灵巧手 |

- ==本工作台核查（指标口径差异与披露缺口）==：官方新闻稿援引宝马集团合作项目称 FLUX-mimic 取得「超过 99% 的成功率」，但核查 mimic 与宝马集团 2026 年 11 月联合提交的 arXiv 论文（arXiv:2611.15974）及评测报道可见，该研究共采集 295.8 小时工业数据（含近 77 小时穿戴相机数据），在具挑战性的柔性泡沫支柱盖分拣（kitting）任务上，2 小时机器人微调后的成功率为 77.5%（40 次试验成功 31 次），8 小时微调后升至 95%；此外，关于 mimic 管理层职务，2026 年 7 月与 9 月公开资料中 Stefan Weirich 任 CEO、Elvis Nava 任 CTO，而 2026 年 12 月 10 日并购新闻稿中 Elvis Nava 以联合创始人兼 CEO 身份发言，提示期间内部治理角色已发生调整；同时 FLUX-mimic-x 目前尚无独立技术报告或开源权重供第三方复现。
- ==本工作台推断（全栈垂直整合的商业权衡）==：Black Forest Labs 选择从纯基础模型供应商向下游重资产系统集成延伸，核心动机在于当前工业现场缺乏公开的高质量灵巧操作与柔性物体（车门密封、线束布线）回流数据，单纯依赖 API 授权难以获取真实物理反馈飞轮。不过，将高毛利的软件模型研发与重交付、长周期、需对产线停机承担责任的工业集成业务绑定，意味着公司组织重心必须在弗赖堡/旧金山的前沿算法团队与苏黎世现场工程及硬件供应链之间建立严格隔离，否则现场定制化交付容易摊薄基础模型研发的资本效率。

### 核心观点

- ==观点==：Black Forest Labs 收购 mimic robotics 标志着多模态生成模型实验室正式跨入「世界模型 + 专用灵巧手硬件 + 现场集成交付」的全栈物理 AI 竞争，验证了以大规模视频预测替代静态图文 VLA 作为机器人控制基座的数据效率优势，但商业规模化的真正试金石在于其非结构化工业系统能否在脱离专家驻场调优的条件下维持长期班次级可靠性与正向单工位毛利。

---

## 原文摘录与一手信源存证

> Black Forest Labs has acquired @mimicrobotics, the full-stack robotics company, to unite frontier AI research and robot deployments in factories. mimic is now Black Forest Labs Robotics.
> — 原文摘录，文字段落 1；证据 `digest-material-0e0d7f1d1dceadbaacd0b19b914b71098d664037355e15b944c8612aef13a2c2-excerpt-1@2`

> Our work on FLUX continues, and robotics builds on the same foundation.
> — 原文摘录，文字段落 2；证据 `digest-material-0e0d7f1d1dceadbaacd0b19b914b71098d664037355e15b944c8612aef13a2c2-excerpt-2@2`

一手材料：

- Black Forest Labs acquires @mimicrobotics to launch Black Forest Labs Robotics · Black Forest Labs · [原站](https://x.com/bfl_ai/status/2130936846410518746) · [主体档案：@bfl\_ai](../entities/companies/%40bfl_ai.md) / [主体档案：Black Forest Labs](../entities/companies/Black%20Forest%20Labs.md) · [本地原件](../../../raw/5bfbcdad1d4b121fc4c95e2d24ca43b242246e1c698226b536712e476d528c5d)
  材料版本 `digest-material-5bfbcdad1d4b121fc4c95e2d24ca43b242246e1c698226b536712e476d528c5d@1`；获取方式 `http_full_text`。
  > Black Forest Labs on X: "Black Forest Labs has acquired @mimicrobotics, the full-stack robotics company, to unite frontier AI research and robot deployments in factories. mimic is now Black Forest Labs Robotics. — 原文提取
  > Our work on FLUX continues, and robotics builds on the same foundation." — 原文提取

归属与范围：已定位并核验 Black Forest Labs 于 2026 年 12 月 10 日发布的官方 X 声明与 GlobeNewswire 完整新闻稿，并交叉核验了 mimic robotics 官网技术博客、FLUX 3 技术发布页以及 2026 年 11 月 mimic 与宝马集团（BMW Group）联合发表的 arXiv 预印本（arXiv:2611.15974）。

来源缺口：

- `not_disclosed`：官方仅披露交易金额为「九位数（nine-figure deal）」，未公开具体收购金额、现金与股权支付比例、对赌条款及正式交割日期。 [线索](https://www.globenewswire.com/news-release/2026/12/10/3418852/0/en/black-forest-labs-acquires-mimic-robotics-to-unite-frontier-ai-research-and-real-world-robot-deployment.html)
- `not_disclosed`：Audi、BMW Group 与 Arvato 等工业客户的实际部署工位数量、商业合同金额、单台设备节拍及班次级长期故障率（MTBF）均未披露。 [线索](https://www.globenewswire.com/news-release/2026/12/10/3418852/0/en/black-forest-labs-acquires-mimic-robotics-to-unite-frontier-ai-research-and-real-world-robot-deployment.html)
- `pending_verification`：新闻稿宣称宝马产线任务成功率超 99%，而联合发表的 arXiv:2611.15974 论文报告特定柔性件任务在 2 小时与 8 小时微调下分别为 77.5% 与 95%；同时 FLUX-mimic-x 尚未发布独立论文或开源权重，其 RoboLab 榜首成绩有待独立复现。 [线索](https://arxiv.org/abs/2611.15974)
- `unavailable`：一手获取失败：Black Forest Labs Acquires mimic robotics To Unite Frontier AI Research And Real-World Robot Deployment (HTTPError) [线索](https://www.globenewswire.com/news-release/2026/12/10/3418852/0/en/black-forest-labs-acquires-mimic-robotics-to-unite-frontier-ai-research-and-real-world-robot-deployment.html)
- `unverified_claim`：实体关系入库跳过 (Black Forest Labs Robotics --affiliated\_with--\> Black Forest Labs)：谓词 'affiliated\_with' 不允许 from 实体类型 'business'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-0e0d7f1d1dceadba) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
