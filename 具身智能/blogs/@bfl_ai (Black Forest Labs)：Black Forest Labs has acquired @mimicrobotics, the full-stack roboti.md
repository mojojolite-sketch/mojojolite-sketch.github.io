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

## 观点
- 观点：Black Forest Labs 以九位数美元收购苏黎世 mimic robotics，成立 Black Forest Labs Robotics，打通 FLUX 3 世界模型与 M1 灵巧手全栈交付。
- 定义：本次并购将视频动作模型（VAM）与 21 自由度肌腱灵巧手及工厂系统集成合一。
- 背景与归属：Black Forest Labs 与 mimic robotics 2026-12-10 官方公告与 GlobeNewswire 新闻稿，具商业与招聘属性。

## 交叉核查与口径边界
- 本工作台核查：并购后团队超 175 人，FLUX 3 Action 与宝马 295.8h 数据集已有试点，但具体交易对价、交割日及产线长期 OEE 均未披露。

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
- `pending_verification`：实体关系入库跳过 (Black Forest Labs Robotics --affiliated\_with--\> Black Forest Labs)：谓词 'affiliated\_with' 不允许 from 实体类型 'business'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-0e0d7f1d1dceadba) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
