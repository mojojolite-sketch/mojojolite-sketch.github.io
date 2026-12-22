---
title: "NVIDIA GR00T 2 与 Turbo：43.6 万小时世界动作模型与 Jetson Thor 端侧闭环"
type: blog_digest
sector: "具身智能"
source: "NVIDIA GEAR Lab · GR00T 2 Technical Release"
published_at: "2026-11-04"
raw_sha256: "c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654"
material_version: "digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654@1"
origin_url: "https://research.nvidia.com/labs/gear/gr00t-2/"
trigger_source: "NVIDIA GEAR Lab"
trigger_url: "https://research.nvidia.com/labs/gear/gr00t-2/"
trigger_title: "GR00T 2 Official Technical Release: Scaling World-Action Models on 402,000 Hours of Human Video with X-Adapt & Jetson Thor 2B Turbo"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8995
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "GR00T 2", "entity": "NVIDIA GEAR Lab", "mechanism": "基于Cosmos-Predict2.5-2B与冻结Cosmos-Reason1构建统一序列WAM，动作Token定向读取预测未来视频帧，对无动作标签人类视频条件屏蔽动作流匹配损失以替代离线IDM伪标签。", "metric_or_tradeoff": "72项真机任务平均完成度从50%升至70%(+20 pct); 预筛选50项未见任务Zero-Shot 40%、5-Shot达95%, 但像素空间预测缺乏接触力闭环。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2/"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Human-1M & FLORA Data Pipeline", "entity": "NVIDIA GEAR Lab", "mechanism": "融合402,730h第一视角无标签人类视频(占92.3%)、23,500h跨本体遥操与10,184h UMI/DexUMI，并用自研FLORA套件(含Flora-Rewarder-27B)本地完成时序分割与过程奖励打标。", "metric_or_tradeoff": "FLORA本地标注算力成本压降至前沿推理模型Astra的1/125(0.8%); 开源首批10万h Human-1M子集, 但跨全新未入库本体仍需基础遥操对齐。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2/"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "GR00T 2 Turbo Dual-Chip Stack", "entity": "NVIDIA GEAR Lab", "mechanism": "换装4x16x16高压缩Wan 2.2 VAE将空间视频Token砍至1/4并配合2-4步流去噪，在机载Jetson Thor输出80步动作块，异步驱动Jetson Orin上的50 Hz SONIC全身控制。", "metric_or_tradeoff": "Jetson Thor中位延迟124 ms(RTX 5090为38 ms), 覆盖1.6s滚动窗口; 但双芯满载功耗达100W-180W, 占人形电池续航15%-20%。", "source_url": "https://research.nvidia.com/labs/gear/gr00t-2/"}]
---

<a id="digest-c6f1bcb6d99d80a1"></a>
# NVIDIA GR00T 2 与 Turbo：43.6 万小时世界动作模型与 Jetson Thor 端侧闭环

2026-11-04 · NVIDIA GEAR Lab · GR00T 2 Technical Release · 有来源缺口

[本地原件归档](../../../raw/c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654) · 固定材料版本 `digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654@1` · [一手原站](https://research.nvidia.com/labs/gear/gr00t-2/)

## 观点
- 观点：==NVIDIA GEAR Lab 发布的 GR00T 2 通过单一扩散 Transformer 联合预测未来视频与机器人动作，把 40.2==7 万小时人类第一视角视频转化为可跨本体迁移的物理先验，在未见任务的零样本（40%）与 5-Shot 少样本微调（95%）上形成跃迁；轻量版 GR00T 2 Turbo 进一步在 Unitree G1 机载 Jetson Thor 上跑出 124 ms 实时全身闭环。
- 定义：GR00T 2 是基于视频基模构建的世界动作模型（WAM，即同时预测环境未来画面与动作序列的具身模型），配套轻量端侧版 GR00T 2 Turbo。
- 背景与归属：NVIDIA Research GEAR Lab 2026-11 官方技术页与白皮书，代码与权重计划 2026 年 12 月开源。

## 旧范式痛点与 WAM 架构机制

![NVIDIA GR00T 2 与 GR00T 2 Turbo：436,414 小时三源异构数据金字塔、Cosmos-2B 掩码流匹配架构与 Jetson Thor 端侧闭环基准复核](assets/gr00t_2_wam_xadapt_thor_benchmark.svg)
- 传统 VLA 瓶颈与破局：既往视觉-语言-动作（VLA）模型直接将视觉映射至动作 Token，高度依赖昂贵的同本体遥操作数据，难以吸收海量无动作标注的人类视频。GR00T 2 改用单一扩散 Transformer，基于过去 0.8 秒历史视频（头戴+双腕 320×224 三视角）、指令与本体状态，联合去噪生成未来视频与动作块（action chunk），再经各本体专属轻量解码头输出电机指令。
- 43.64 万小时三源预训练配比：含 402,730 小时人类第一视角工作视频（Human-1M，其中 100,000 小时作为 Human-1M-100K 在 Hugging Face 开源）、10,184 小时手持夹爪 UMI 跨 2,897 任务演示，以及 23,500 小时机器人遥操（覆盖 YAM/Franka 夹爪臂、Sharpa/Wuji 灵巧手与 Unitree G1 人形）。人类视频比例从 0% 增至 100% 时，72 项 Dexter 下游任务的真机进度由 50% 稳步升至 70%（视频推演由 64% 升至 77%）。

## 跨本体迁移、智能体编排与端侧实证
- 跨本体迁移（X-Adapt，仅看人类或异构手持设备示范、目标机器人零遥操即学会技能）：在化学实验任务中，Dexter 双五指手仅看人类示范即完成滤纸铺设并润湿（65% 成功率）；YAM 臂仅看 UMI 夹爪示范即完成长达 4 分钟的玩具卡车端到端装配（60%）；DexUMI（镜像机器人手指的可穿戴手套）迁移至双灵巧手可完成划火柴点灯与准备早餐。
- 少样本微调与真实世界 RL：50 项未见任务零样本成功率 40%，每任务 5 条演示（<3 分钟数据）在单卡 RTX 5090 做 30 分钟 LoRA 微调即可升至 95%（37/50 项全胜）；在双 22-DoF Sharpa 灵巧手上完成 GB300 内存条插装（85%）与卡车装配（65%）；引入基于任务级成功信号的真实世界强化学习（GRPO 诱导自模仿）后，三项高接触插装任务成功率从 40–76% 提至 88–96%。
- 智能体控制与视觉引导（Visual Steering，规划器直接在相机画面标出抓取点与释放点并按左右臂着色）：配合推理模型通过 WAM API 调度与纠错，YAM 连续完成三类玩具装配 292/300 次（飞机 98/100，纯 SFT 仅 69）；叠加 RL 技能后，连续插 5 根网线达 19/20（无 RL 仅 12/20），插 5 个充电器达 20/20（无 RL 仅 2/20）。视觉引导使 YAM 短程指代跟随从 40% 跃至 92%，长程垃圾分类从 0 升至 17/20。
- GR00T 2 Turbo 端侧全身控制：压缩为 2B 联合 Transformer 与高压缩视频编码器，在 Unitree G1 机载 Jetson Thor 单次预测仅 124 ms，通过潜在全身指令驱动 SONIC 全身控制器，爆米花舀取递送 48/48 全胜，桌面多物清理达 93%。

## 工程边界与可复现条件
- 模型与系统短板：视觉引导标注无法表达物体最终朝向与中间轨迹（如倾倒、擦拭），仍须依赖语言指令；在更高自由度的 Dexter 灵巧手上，视觉引导虽能放对部分物品，但完整跑通长程垃圾分类仍很少成功。仿真评估与真机在 25 项 YAM 基准上相关性高（Pearson 0.92、Spearman 0.89），但 Elo 尺度仍与真机存在差异。
- 本工作台核查：当前公开页面未释出 GR00T 2 完整权重与训练集群算力账本（代码标注 2026 年 12 月开源），5-Shot 95% 与 124 ms 机载延迟均为 NVIDIA 内部实验环境口径，第三方硬件与非预设场景下的泛化衰减需待开源后独立复现。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 NVIDIA GEAR Lab 在 CoRL 2026 正式上线下一代机器人基础模型 GR00T 2 官方技术页与白皮书（https://research.nvidia.com/labs/gear/gr00t-2/ ，代码栈关联 https://github.com/NVIDIA/Isaac-GR00T ）。
> — 原文摘录，文字段落 1；证据 `digest-material-c6f1bcb6d99d80a10ee03de0b047c533b6a55b761aecc635d5dd8bdad433f654-excerpt-1@1`

一手材料：

- GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation · NVIDIA GEAR Lab · [原站](https://research.nvidia.com/labs/gear/gr00t-2/) · [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) · [本地原件](../../../raw/d59b15e263c9421ef17d0ed5a93ac42c2f6785eca4713cce122a6c04561b83a0)
  材料版本 `digest-material-d59b15e263c9421ef17d0ed5a93ac42c2f6785eca4713cce122a6c04561b83a0@1`；获取方式 `http_full_text`。
  > Scaling robot foundation models for generalization, dexterity, and adaptation. — 原文提取
  > . GR00T 2 predicts future video and robot actions together, learning how physical interactions unfold along with the actions that produce them. The models run on parallel grippers, dexterous hands, and humanoids. — 原文提取

归属与范围：完成 NVIDIA GEAR Lab（Jim Fan / Yuke Zhu 团队）GR00T 2 与 GR00T 2 Turbo 官方项目页及技术白皮书穿透核查：拆解 436,414 小时三源异构数据（402,730h 第一视角人类无标签视频 + 23,500h 真机遥操作 + 10,184h/2,897 任务手持 UMI，含 Hugging Face 开源 100,000h Human-1M 子集与 1/125 标注成本 FLORA 套件）、Cosmos-Predict2.5-2B 统一序列掩码流匹配机制（与 GR00T N1/N1.5、DreamZero 14B、VFlash、Ego4WAM、π0.5 横向对账）、Wan 2.2 VAE 1/4 视觉压缩在机载 Jetson Thor 上的 124 ms 实时闭环（驱动 Jetson Orin 50Hz SONIC 全身控制及 Astra WAM API/Edit/ASPIRE 协同），并复核 5-Shot 95% 成功率背后的 ≥80% 可学任务预筛选口径偏差与接触力控盲区。

来源缺口：

- `not_disclosed`：GR00T 2 白皮书披露 50 项评测任务系从「5 条演示微调可达 ≥80% 成功率」的可学池中预筛选得出，未披露未筛选全量工业长尾任务分母得分、DexBench/VABAR 分项绝对分值及连续 8 小时无剪辑运行 MTBF；核心模型权重与 X-Adapt 代码需待 2026 年 12 月正式开源后独立复现。 [线索](https://research.nvidia.com/labs/gear/gr00t-2/)

[返回赛道总览](../赛道总览.md#digest-c6f1bcb6d99d80a1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
