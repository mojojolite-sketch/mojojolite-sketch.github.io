---
title: "行动的意志｜Natura-1 物理通用基础模型"
type: blog_digest
sector: "具身智能"
source: "Nature Will (自然意志) · NW-TR-2026-001"
published_at: "2026-10-13"
raw_sha256: "83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1"
material_version: "digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1@1"
origin_url: "https://www.naturewill.com/blog/natura-1"
trigger_source: "自然意志 Nature Will"
trigger_url: "https://mp.weixin.qq.com/s/aedMTLomdr9MuVb1sU5y5A"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8577
doc_kind: "paper"
research_lens: "company_deal"
origin_domain: "journal"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Natura-1 (50B MoE Transformer)", "entity": "Nature Will (自然意志)", "mechanism": "将语言、图像、视频与动作编码进单个 50B MoE 自回归全轨迹序列，以过去视频作记忆、未来帧作世界建模目标，经流匹配与联合去噪学习 20-DoF 控制。", "metric_or_tradeoff": "12 维度未见真机任务综合得分 59.1%（Agentic）/ 53.4%（Base）；但仍需少量真机数据后训练适配具体灵巧手硬件。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Nature Will 1M-Hour Egocentric Data Pipeline", "entity": "Nature Will (自然意志)", "mechanism": "整合定向采集与互联网第一视角视频形成 100 万小时语料（61,702,471 片段/317,842 任务），经 20+ 算子去重、单双目 3D 手部重建与分层语言标注。", "metric_or_tradeoff": "MPJPE 降 41%，数十 PB 湖仓周吞吐 35 万小时；44K 至 1M 小时预训练使真机验证 Action MSE 降 67.7%（MAE 降 49.3%）。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Nature Will Co-designed Training & Rust Stack", "entity": "Nature Will (自然意志)", "mechanism": "远端对象存储直接流式采样免共享文件系统，自研融合 Attention 算子（1,200 TFLOP/s，超调优 FlexAttention 6 倍）与 Rust 推理控制面共用核心实现。", "metric_or_tradeoff": "集群训练 MFU 超 50%、GPU 利用率 98%、训练提速 1.7 倍；推理提速 2 倍且控制回路压入 100 ms 内，但未披端侧/云端硬件拓扑。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Natura-1 12-Dim Dexterous Real-World Benchmark", "entity": "Nature Will (自然意志)", "mechanism": "在 ROKAE AR5 双臂配 20-DoF Wuji 灵巧手上评测灵巧控制、指令遵循与长程执行 12 维度，并在 ARX AC One 夹爪平台重测微调 π0.5 与 GPT-6-Astra。", "metric_or_tradeoff": "Natura-1 Agentic 59.1%（139.31 s），手内操作仅 16.7%；基线在灵巧手无得分、夹爪仅 13.5% 与 16.7%，跨本体非同构对比有局限。", "source_url": "https://www.naturewill.com/blog/natura-1"}]
---

<a id="digest-83023a87934009d2"></a>
# 行动的意志｜Natura-1 物理通用基础模型

2026-10-13 · Nature Will (自然意志) · NW-TR-2026-001 · 有来源缺口

[本地原件归档](../../../raw/83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1) · 固定材料版本 `digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1@1` · [一手原站](https://www.naturewill.com/blog/natura-1) · [触发线索（自然意志 Nature Will）](https://mp.weixin.qq.com/s/aedMTLomdr9MuVb1sU5y5A)

## 观点

- 观点：==Natura-1 打通百万小时人类视频、50B MoE 联合去噪与 100 ms 闭环，灵巧手零样本达 59.1 分==；权重、激活参数与评测细则未公开，跨平台领先归因待独立复现。
- 定义：Natura-1 是 50B 参数 MoE 物理通用基础模型，经百万小时第一人称人类操作预训练与少量真机后训练，在 100 ms 内直驱 20-DoF 灵巧手。
- 背景与归属：Nature Will（自然意志，京ICP备2026055952号-2）2026-10-13 发布报告 NW-TR-2026-001，并同步于微信与 Xiaohongshu（小红书，官方对外发布社区入口）披露。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_83023a87_fig1.webp)
![触发稿配图](assets/auto_web_83023a87_fig2.webp)
![触发稿配图](assets/auto_web_83023a87_fig3.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

高自由度灵巧手的通用控制长期卡在两类基线短板：其一，通用具身策略（如 π0.5）大多局限于二指夹爪，迁往 20-DoF 灵巧手时因接触容错极低、动作空间指数膨胀而难以收敛；其二，传统灵巧手系统依赖专任务真机示教或编码式策略（如 GPT-6-Astra 生成控制代码），陷入「机器人只能在已有数据的场景工作、又只能在已能工作的场景采数据」的冷启动死循环。

针对上述瓶颈，Nature Will 转向从第一人称人类操作中汲取物理先验，并全栈自研数据、模型与推理基建：

- 百万小时人类语料与分布调控：清洗构建 61,702,471 条 episodes、317,842 类任务与 14,286 个场景（受控任务分类采集加互联网视频），持续监测 Experience Distribution（经验分布，衡量数据在任务与场景维度覆盖均匀度的分布指标），动态调节过采样与欠采样配额。
- 湖仓吞吐与三维姿态重建：底层依托 Kubernetes 与数十 PB 的 Lakehouse（湖仓一体架构，统一管理原始视频、传感数据与中间标注产物），周处理吞吐达 350,000 小时；自研单/双目 3D 手部与人体姿态重建在内部动捕基准将 MPJPE 压低 41%。
- 统一序列 50B MoE 与语言负载：将语言、图像、视频与动作 token 拼成整条轨迹自回归序列，以历史视频作记忆并通过 flow matching 联合去噪（分模态独立损失）让视频弥补动作监督稀缺；分层语言标注使不同指令对应差异化轨迹，避免忽视口头约束。
- 自研共享算子与百毫秒运行时：自研融合 CUDA kernel 消除训推漂移，定制注意力前反向均吞吐约 1,200 TFLOP/s，超调优 FlexAttention（PyTorch 官方灵活注意力编译基线）6 倍以上，训练提速超 1.7 倍、推理提速 2 倍；百卡级 MFU（模型算力利用率，衡量有效算力占比）超 50%、GPU 利用率 98%。Rust 重写控制面与张量运行时，稳守 100 ms 闭环。

真机采集受限于冷启动死循环、通用框架延迟难进百毫秒 → 百万小时人类视频联合去噪叠加 Rust/CUDA 共享算子 → ==语料由 4.4 万扩至 100 万小时，留出真机 MSE/MAE 直降 67.7%/49.3%==（失效边界：人手与机械手构型不同，仍需少量真机后训练对齐）。

## 真机 12 维基准、长程微调与涌现行为实证

评测基于 ROKAE AR5 双臂配 20-DoF Wuji 灵巧手，并以 ARX AC One 双臂夹爪作跨平台对照。在 12 维零样本基准中，报告将每段实拍标为 FILM（演示短片记录，标明各零样本任务实拍时长），并旁列经 RETRIEVED（训练集检索回溯，匹配最相似历史片段的对照流程）找出的 RELATIVES（近邻训练样本，证明测试组合未在训练集出现），覆盖托盘装运（0:33）、抽纸擦水丢弃（0:18）、舀糖换吸管搅拌（0:45）与备锅揭膜倒料（0:51）：

| 评测维度 / 平台 | 对比基线（π0.5 / GPT-6-Astra） | Natura-1 实测表现 | 工程含义 |
| --- | --- | --- | --- |
| 12 维基准（Wuji 20-DoF） | π0.5 微调后 0 分；GPT-6-Astra 60 分钟限时 0 分 | Base 53.4 分；Agentic 59.1 分 | 单一权重在未见组合与工具迁移上打通灵巧手零样本执行 |
| 12 维基准（ARX AC One 夹爪） | π0.5 13.5 分；GPT-6-Astra 16.7 分 | 未在夹爪端重测 | 跨平台参照显示现有基线在开放组合泛化上仍处低位 |
| 经验缩放（44k 至 1M 小时） | 44k 小时起点基线（免微调） | 人类集 MSE -47.7% / MAE -37.3%；真机 MSE -67.7% / MAE -49.3% | 第一人称视频规模直接转化为真机动作预测精度增益 |
| 长程微调与涌现恢复 | 固定示教难应对倒杯或受阻 | 6 项柔性长程单镜 0:50–3:01；30 分钟无脚本涌现 6 类恢复 | 展现拉杆够篮、食指按空格亮屏、倒杯空中转腕 180° |

扑克牌 PICKUP（抓取方式对照，比较示教捏边拾取与涌现滑边托举两类取牌策略）中，模型自主将牌滑出盒沿制造空隙再从下方托起；在末节 Work Ahead（后续路线展望章节，概括执行器、传感与更大规模数据方向）中，团队指出持续突破仍取决于更稳健的硬件与数据覆盖。

高自由度接触易受摆放与滑脱干扰 → 统一视频-动作世界模型内化人类物理常识并受语言约束 → ==无脚本交互下涌现滑牌托举、跟手势重抓与反方向折衣等 6 类恢复==（失效边界：6 项长程柔性工作流仍需针对性微调，未披露多次试验成功率分布）。

## 交叉核查与口径边界

| 核查项 | 报告原口径 | 一手核查与口径边界（本工作台核查） |
| --- | --- | --- |
| 模型与数据开放度 | 公布 50B MoE 与百万小时语料 | 本工作台核查 NW-TR-2026-001：权重、代码与语料均未开源，未披露激活参数、GPU 型号、总卡时及机载/远端部署。 |
| 12 维基准可比性 | Wuji 53.4/59.1 对比夹爪 13.5/16.7 | 本工作台推断：跨本体对比难剥离预训练与真机后训练各自贡献，未公开题量、细则与 Base/Agentic 差异。 |

---

## 原文摘录与一手信源存证

> Natura-1 是自然意志发布的首个物理世界的通用基础模型。它可以零样本遵循语言指令，并执行灵巧操作，在开放场景泛化。
> — 原文摘录，文字段落 1；证据 `digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1-excerpt-1@1`

> 自然意志的目标是通用物理智能，我们致力于构建直接从人类经验中学习、掌握通用灵巧操作，并能在物理世界中泛化的基础模型。物理世界由人手塑造，供人手取用。
> — 原文摘录，文字段落 2；证据 `digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1-excerpt-2@1`

一手材料：

- Natura-1: The Will to Act (Technical Report NW-TR-2026-001) · Nature Will (自然意志) · [原站](https://www.naturewill.com/blog/natura-1) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) · [本地原件](../../../raw/ae36973d32cfb1597e40b73b6713c69ba81ec00c7f7b11aa3a026538858b7400)
  材料版本 `digest-material-ae36973d32cfb1597e40b73b6713c69ba81ec00c7f7b11aa3a026538858b7400@1`；获取方式 `http_full_text`。
  > We introduce Natura-1, our first general foundation model for the physical world. Natura-1 is a 50-billion-parameter mixture-of-experts (MoE) model pretrained on more than one million hours of egocentric human experience. — 原文提取
  > Together, these results offer early evidence that a single foundation model can learn dexterous skills from human experience and apply them to unfamiliar tasks and environments. — 原文提取
- About Us — Nature Will · Nature Will (自然意志) · [原站](https://www.naturewill.com/about) · [主体档案：Nature Will (自然意志)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md) · [本地原件](../../../raw/5cbd5e7753f7b163d4533b842e3ba2809d8a71bc3c1a30df61e023fda9e1ff89)
  材料版本 `digest-material-5cbd5e7753f7b163d4533b842e3ba2809d8a71bc3c1a30df61e023fda9e1ff89@1`；获取方式 `http_full_text`。
  > Nature Will is a research-driven organization dedicated to building the physical artificial general intelligence. — 原文提取
  > We focus on training general-purpose foundation models capable of closing the loop across perception, prediction, reasoning, and action in the real world, while exploring how embodied agents can achieve self-awareness and continuous learning within physically native environments. — 原文提取

归属与范围：已由微信「阅读原文」穿透至 Nature Will 官方英文技术报告 Natura-1: The Will to Act (NW-TR-2026-001, 2026-10-13) 及官方 About 页面，完整提取嵌入式 12 维度灵巧操作基准数据（含执行耗时）与 44K-1M 小时 Action MSE/MAE 缩放曲线，并交叉核查创始人丁宁学术履历、硬件测试平台（ROKAE AR5 + Wuji 20-DoF Hand vs ARX AC One）及融资报道口径边界。

来源缺口：

- `not_disclosed`：NW-TR-2026-001 未开源模型权重、训练代码或 100 万小时语料子集，亦未披露 50B MoE 每次前向激活参数量、训练所用具体 GPU 型号与总卡时、推理端部署在机载还是远端 GPU 服务器，以及后训练阶段所消耗真机机器人数据的精确小时数与条目数。
- `not_disclosed`：12 维度灵巧操作基准的各维度具体测试题目数、每次试验成功判定 rubric、Natura-1 Agentic 与 Natura-1 Base 的架构/提示或外部规划器差异，以及 6 项长程灵巧演示（包馄饨、打包封箱、泡茶、书法、贴膜、做酸奶碗）在独立额外微调下的成功率与失败重试分布均未披露。
- `unavailable`：自然意志官网与技术报告未附带官方工商股权明细或经审计的融资交割公告，公开检索到的天使轮 40 亿元人民币估值及后续红杉、宁德时代等投资信息源自国内财经与科技媒体转述，尚未获得公司官方正式公告直接核验。

[返回赛道总览](../赛道总览.md#digest-83023a87934009d2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
