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
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Natura-1 (50B MoE Transformer)", "entity": "Nature Will (自然意志)", "mechanism": "将语言、图像、视频与动作编码进单个 50B MoE 自回归全轨迹序列，以过去视频作记忆、未来帧作世界建模目标，经流匹配与联合去噪学习 20-DoF 控制。", "metric_or_tradeoff": "12 维度未见真机任务综合得分 59.1%（Agentic）/ 53.4%（Base）；但仍需少量真机数据后训练适配具体灵巧手硬件。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Nature Will 1M-Hour Egocentric Data Pipeline", "entity": "Nature Will (自然意志)", "mechanism": "整合定向采集与互联网第一视角视频形成 100 万小时语料（61,702,471 片段/317,842 任务），经 20+ 算子去重、单双目 3D 手部重建与分层语言标注。", "metric_or_tradeoff": "MPJPE 降 41%，数十 PB 湖仓周吞吐 35 万小时；44K 至 1M 小时预训练使真机验证 Action MSE 降 67.7%（MAE 降 49.3%）。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Nature Will Co-designed Training & Rust Stack", "entity": "Nature Will (自然意志)", "mechanism": "远端对象存储直接流式采样免共享文件系统，自研融合 Attention 算子（1,200 TFLOP/s，超调优 FlexAttention 6 倍）与 Rust 推理控制面共用核心实现。", "metric_or_tradeoff": "集群训练 MFU 超 50%、GPU 利用率 98%、训练提速 1.7 倍；推理提速 2 倍且控制回路压入 100 ms 内，但未披端侧/云端硬件拓扑。", "source_url": "https://www.naturewill.com/blog/natura-1"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "Natura-1 12-Dim Dexterous Real-World Benchmark", "entity": "Nature Will (自然意志)", "mechanism": "在 ROKAE AR5 双臂配 20-DoF Wuji 灵巧手上评测灵巧控制、指令遵循与长程执行 12 维度，并在 ARX AC One 夹爪平台重测微调 π0.5 与 GPT-6-Astra。", "metric_or_tradeoff": "Natura-1 Agentic 59.1%（139.31 s），手内操作仅 16.7%；基线在灵巧手无得分、夹爪仅 13.5% 与 16.7%，跨本体非同构对比有局限。", "source_url": "https://www.naturewill.com/blog/natura-1"}]
---

<a id="digest-83023a87934009d2"></a>
# 行动的意志｜Natura-1 物理通用基础模型

2026-10-13 · Nature Will (自然意志) · NW-TR-2026-001 · 有来源缺口

[本地原件归档](../../../raw/83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1) · 固定材料版本 `digest-material-83023a87934009d2f2507762c00db07f161133beeb1ca4e31039096b8d7e79a1@1` · [一手原站](https://www.naturewill.com/blog/natura-1) · [触发线索（自然意志 Nature Will）](https://mp.weixin.qq.com/s/aedMTLomdr9MuVb1sU5y5A)

## 深度拆解与复核

- ==Natura-1 是什么（核心定义）==：Natura-1 是北京自然意志科技有限公司（Nature Will）推出的 500 亿总参数（50B）MoE Transformer 物理通用基础模型，面向 20 自由度灵巧手复杂操作，解决传统「VLM + 动作头」双系统拼装在时序动态与意图对齐上的割裂问题。模型将历史与未来视频帧、精细语言指令和动作轨迹编排进同一自回归序列，结合流匹配（Flow Matching）联合去噪完成世界建模与控制生成，并以自研 Rust 运行时与定制算子压缩推理延迟。
- 背景与归属：素材源于清华大学电子工程系助理教授丁宁于 2026 年 1 月创立的 Nature Will 官方中文公众号推送，并直连其 2026-10-13 英文技术报告 [Natura-1: The Will to Act (NW-TR-2026-001)](https://www.naturewill.com/blog/natura-1)。作为初创早期纯软件具身大脑厂商，公司具备通过百万小时人类数据叙事支撑融资的商业激励，目前尚未开源模型权重、训练语料或评测脚本。
- Empirical 核心结果与实证边界：该模型在 100 万小时第一人称视频（含 61,702,471 个片段、317,842 项任务与 14,286 个场景）完成预训练，据称 K8s 数据湖每周可处理 35 万小时视频；算力栈实测百卡集群 MFU 超 50%（融合 Attention 算子达约 1,200 TFLOP/s，较调优后 FlexAttention 提速超 6 倍），Rust 控制面将端到端推理响应控制在 100 ms 以内。真机评测采用 ROKAE AR5 双臂搭配 20 自由度 Wuji 灵巧手（对照 π0.5 与 GPT-6-Astra 代码策略），因尚未开放第三方复现且基线存在跨本体平台非同构偏差，自建基准得分须审慎采信。

### 一、业务切口与核心机制

1. 架构与表征机制（World + Action 单序列联合训练）：
   - 同构标准 MoE 骨架：NW-TR-2026-001 披露 Natura-1 拥有 500 亿总参数（MoE Transformer），刻意将模态归纳偏置限制在序列组织方式与因果注意力掩码上，以便直接复用大语言模型与视频生成模型的分布式扩展效率。
   - 视频即状态、语言必承重：模型把同一时刻的相机画面与手部动作视为同一物理状态的两种投影，用海量无动作标签视频的未来帧预测补充稀疏动作标签监督；同时通过数据管线生成的细粒度意图描述，强制不同语言目标对应不同的预测未来视频与动作分布，避免模型退化为忽略指令的纯视觉惯性预测。
2. 数据工程与 100 万小时规模飞轮：
   - 语料盘子与来源配比：预训练语料共计 100 万小时第一人称人类数据，包含 61,702,471 个片段（episodes）、317,842 项任务与 14,286 个场景，以任务分类树驱动的定向受控采集为主（覆盖单目、双目、多机位与腕部视角），叠加互联网第一视角长尾视频。
   - 20 余种处理算子与湖仓吞吐：流水线执行跨源去重与 VLM 质检，自研单/双目 3D 手部与全身姿态重建（内部动捕基准 MPJPE 降 41%），并由共享上下文的 Agentic 标注架构输出目标-子任务-原子步骤层级描述；Kubernetes 与数十 PB 数据湖仓目前每周处理 35 万小时第一视角视频，随算力线性扩展。
3. 训推一体全栈基建：
   - 训练端直接从远端对象存储流式读取样本，绕开共享文件系统瓶颈，实测百卡以上生产配置 MFU 超 50%，GPU 利用率达 98%；自研融合 Attention CUDA Kernel 前反向均值吞吐约 1,200 TFLOP/s，超过调优后 FlexAttention 基线的 6 倍，端到端训练提速超 1.7 倍。
   - 推理端用 Rust 重写控制面编排与张量运行时，隔离请求调度与 GPU 载荷并复用常驻 GPU 状态缓存与执行图，端到端推理提速 2 倍，将多机器人并发下的单次响应严格锁在 100 毫秒内。

---

### 二、核心数据核查、口径纠偏与合规/工程边界

- 场景与利益标注：本文源于 Nature Will（北京自然意志科技有限公司）官方产品发布与技术报告（NW-TR-2026-001），公司处于初创早期（2026 年 1 月成立），以纯软件通用具身大脑与百万小时人类数据栈为核心融资叙事；报告尚未开源权重、数据或测试脚本，自建基准得分存在品牌宣传激励，须结合硬件对照边界审慎解读。

本工作台核查官网 [NW-TR-2026-001](https://www.naturewill.com/blog/natura-1) 原文及内嵌交互图表源码（score-embed 与 scaling-embed），对微信摘要省略的关键硬件、分维度成绩与口径约束作逐项纠偏：

1. 评测硬件平台与对照口径纠偏：
   - ✅ 微信稿仅笼统提及「20 自由度灵巧手」，一手技术报告 3.1 节明确披露真机评测平台为 ROKAE AR5 双臂搭配 20 自由度 Wuji 灵巧手（不涉及自然意志自研硬件）；对照基线选用 VLA 模型 π0.5 与作为代码策略（coding-based policy）调用的前沿多模态模型 GPT-6-Astra。
   - ⚠️ 跨本体对比存在平台非同构偏差：在 ROKAE AR5 + Wuji 灵巧手上，即便用同批灵巧手真机数据微调 π0.5，或给 GPT-6-Astra 设定单任务 60 分钟限时，两者均无任何可计分结果（No result）。团队随后在 ARX AC One 双臂夹爪平台上重测两者（π0.5 另行使用同任务的夹爪版本真机数据微调），得出 π0.5 综合得分 13.5%、GPT-6-Astra 16.7%，而 Natura-1 在灵巧手平台上取得 53.4%（Base）与 59.1%（Agentic）。虽然这印证了纯靠夹爪基线和离线代码推理难以迁移至 20 自由度灵巧手，但夹爪与灵巧手在操作自由度与接触几何上并非同一控制对象，且自建 12 维度评测集的样本量与评分细则尚未开源，不能等价视作第三方公开榜单上的同条件碾压。
2. 12 维度实测分数与平均耗时全量核对（源于官网内嵌评测数据集）：

| 能力大类 | 具体评测维度 | Natura-1 Agentic (灵巧手) | Natura-1 Base (灵巧手) | GPT-6-Astra (ARX AC One 夹爪) | π0.5 (ARX AC One 夹爪) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 灵巧控制 | 位姿控制与接触 (Pose & Contact) | 63.2% | 56.9% | 14.4% | 8.6% |
| 灵巧控制 | 双臂协同 (Bimanual) | 61.5% | 50.0% | 0.0% | 0.0% |
| 灵巧控制 | 手内操作 (In-hand) | 16.7% | 16.7% | 未计分 | 未计分 |
| 灵巧控制 | 工具使用 (Tool use) | 66.7% | 57.3% | 10.8% | 0.0% |
| 指令遵循 | 目标导向推理 (Goal reasoning) | 35.4% | 32.8% | 15.5% | 10.4% |
| 指令遵循 | 空间与场景泛化 | 100.0% | 90.9% | 39.3% | 20.6% |
| 指令遵循 | 工具与物体泛化 | 100.0% | 100.0% | 40.8% | 10.6% |
| 指令遵循 | 新动作泛化 (New-action) | 64.3% | 29.4% | 13.8% | 7.8% |
| 指令遵循 | 组合泛化 (Compositional) | 77.8% | 73.7% | 65.1% | 36.2% |
| 长程执行 | 规划能力 (Planning) | 55.6% | 38.5% | 20.6% | 25.0% |
| 长程执行 | 记忆能力 (Memory) | 70.0% | 57.7% | 37.5% | 10.9% |
| 长程执行 | 失败恢复 (Recovery) | 83.3% | 68.6% | 75.0% | 44.6% |
| 汇总口径 | 12 维度综合得分 / 平均耗时 | 59.1% / 139.31 s | 53.4% / 63.16 s | 16.7% / 2,734.56 s | 13.5% / 289.11 s |

3. ⚠️ 工程薄弱环节与 Demo 边界核查：
   - 手内操作（In-hand manipulation）仅 16.7%：即便在自建基准上，Natura-1 的 Agentic 与 Base 版本在手内微调与重抓握维度也停留在 16.7%，目标导向推理仅 35.4%（Base 32.8%），说明脱离单一场景映射后的复杂接触内操作与抽象物理目标推理仍是首要瓶颈。
   - ⚠️ 6 项长程高难度演示非零样本单模型直出：技术报告明确用 † 标注 3.2 节的 6 项数分钟一镜到底工作流（包馄饨 1:12、打包封箱贴单扫码 2:21、冲泡端茶 1:42、毛笔书法 0:50、手机贴膜 3:01、切片制作酸奶碗 2:20）均在 Natura-1 基座上经过「针对性任务微调（task-specific tuning）」，其中毛笔书法仍存在笔画控制吃力的公开自承，且报告未披露 6 项任务在多轮复测下的成功率分布。
   - ✅ 1M 小时扩展曲线实测（Scaling Curve）：随着第一视角预训练从约 4.5 万小时（正文约数称 4.4 万小时）增至 100 万小时，未见人类验证集 Action MSE 由 0.032041 降至 0.016766（降幅 47.7%）、MAE 由 0.091569 降至 0.057439（降 37.3%）；同一批未微调权重在未见真机验证集上 Action MSE 由 0.027169 降至 0.008764（降 67.7%）、MAE 由 0.103448 降至 0.052470（降 49.3%）。需注意两项曲线均在 Teacher Forcing 条件下测得（以真实历史观测预测单步），闭环长程累积误差缩放尚未单列曲线。
   - ❌ 未披露的工程与商业关键参数：50B MoE 的激活参数量、训练卡数与推理端究竟运行于机载算力还是局域网 GPU 集群（100 ms 回路未说明是否包含网络往返与图像编解码耗时）、后训练真机数据具体小时数、以及 Agentic 版本在 Base 之上增加的规划模块与额外 76 秒均摊耗时来源均未公开。

---

### 三、赛道横向对比（百万小时人类视频 vs 跨本体真机路线）

将 Natura-1 放入本工作台已跟踪的五条具身基础模型工程路线中对比，可以清晰定位其差异化押注与潜在风险：

| 对比维度 | Nature Will · Natura-1 (本文) | [NVIDIA · GR00T 2](GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md) | [Physical Intelligence · π0.5 / π0.7](Physical%20Intelligence%20Releases%20Pi%20API%20Beta%20%26%20%CF%800.7%20with%20Multi-Scale%20Embodied%20Memory%20%28MEM%29%20for%2010%2B%20Min%20Long-Hori.md) | [Generalist AI · GEN-1.5](Generalist%EF%BC%9A%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%E6%95%B0%E6%8D%AE%E7%9A%84infra.md) | [HKU & Kinetix · EgoWild2Dex](EgoWild2Dex_%20Learning%20Dexterous%20Robotic%20Manipulation%20from%20In-the-Wild%20Human%20Experience%20%28arXiv_2609.23755%29.md) / [复旦 & 地平线 · Ego4WAM](Ego4WAM%EF%BC%9A%E5%BD%93%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E8%BF%88%E5%90%91%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%8C%E6%8E%A2%E7%B4%A2%E6%95%B0%E6%8D%AE%E6%97%B6%E9%95%BF%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%AD%A3%E5%80%BC%E5%BE%97%20scaling%20%E7%9A%84%E5%85%B3%E9%94%AE%E7%BB%B4%E5%BA%A6.md) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 参数规模与架构 | 50B 参数标准 MoE Transformer（视觉-视频-语言-动作单序列联合流匹配） | 2B 参数 Cosmos-Predict2.5 统一序列 WAM + 冻结 Reason1 + Wan 2.2 VAE | 2.3B 至多尺度记忆 MEM (π0.7) + 知识绝缘 VLA | 7B 起步自回归动作模型（GEN-0 至 GEN-1.5，8 个月持续预训练） | 双分支 WAM / GeoFormer 几何对齐 + 动作策略 |
| 百万小时数据主载体 | 100 万小时人类第一视角视频（6,170 万片段）+ 单双目 3D 手部重建动作 | 40.27 万小时无标签人类视频（动作损失条件屏蔽）+ 2.35 万小时真机 + 1.02 万小时 UMI | 以超 1 万小时跨本体真机遥操 + Web VQA 为主，极少依赖无标签人手视频 | 近 100 万小时（100 PB AV1 压至 10 PB）自采注塑单自由度无源 UMI 夹爪 | 538.9 小时高杂乱野外第一视角视频 / 1.5 万小时视频 + 1.2 万小时 3D 手部轨迹 |
| 目标末端执行器 | 20 自由度高拟人灵巧手（ROKAE AR5 + Wuji Hand） | 夹爪、Sharpa / 星动纪元五指手及双足人形 Unitree G1 | 跨本体移动双臂与平行夹爪为主（π API Beta 对外开放云端微调） | 刚性二指平行夹爪（依赖全球寄送 SD 卡与标准 UMI 拓扑） | 6 自由度 BrainCo Revo2 灵巧手 / Piper 双臂（明确指出 22-DoF 手寿命与成本痛点） |
| 推理延迟与部署栈 | Rust 控制面 + 自研融合 CUDA Kernel，宣称闭环 100 ms 内（未披端侧/云端拓扑） | 机载双芯片 Jetson Thor 124 ms 中位延迟（RTX 5090 为 38 ms）驱动 50 Hz SONIC | 云端托管 Pi API Beta 微调与边缘推理（细节未全公开） | 云端按需 GPU 微调与高并发训练专线（俄亥俄至悉尼） | GeoFormer 视角对齐压至 7.43 ms（P95 12.97 ms） |
| 开源与验证可复现性 | 全栈闭源（无权重、无代码、无基准脚本与数据公开） | 承诺 2026-12 放权重，已开源 Human-1M 10 万小时子集与 FLORA 标注栈 | 开源 π0 / π0.5 (openpi)，π0.7 接受 Penn PAL Lab 300+ 次独立野测（均值 42.3%） | 闭源，依赖硬件与工程路演披露 | 论文、代码与数据均承诺或已开源 |

本工作台推断：Natura-1 与 NVIDIA GR00T 2 代表了「第一视角人类视频替代昂贵真机遥操」两条极其接近的路径，但工程切入点刚好互补又构成对照——Nature Will 选择 50B 大参数 MoE + 自研 3D 手部重建动作标签直接对攻 20 自由度灵巧手，把核心赌注押在 100 万小时人类数据湖仓与全栈 CUDA/Rust 算力利用率（50% MFU / 1,200 TFLOP/s）上；然而正如 Ego4WAM 与 EgoWild2Dex 已在受控消融中指出的物理约束，手部与机械灵巧手之间存在不可忽视的视角差、动力学顺应性与 30 万次抓握寿命瓶颈，且目前 Natura-1 尚无开源权重或独立第三方实验室（如 Penn PAL Lab 式）的野测数据支撑。

### 观点与可反驳条件

- ==观点==：Natura-1 是国内首个在百万小时第一人称人类视频、数十 PB 湖仓基础设施、自研 1,200 TFLOP/s 融合算子与 50B MoE 联合世界—动作模型上实现全栈工程对齐的 20 自由度灵巧手基座工作，其「用标准 MoE 统一视频世界建模与动作流匹配」在可扩展性上比拼装小参数 VLM+动作头更具长期上限；但截至 2026-10 首版发布（NW-TR-2026-001），59.1% 综合得分建立在自建闭源基准与非同构夹爪基线对照之上，且手内操作仅 16.7%、6 项长程高难度演示仍依赖任务专属微调，现阶段只能确认其「强数据—算力工程闭环与早期零样本涌现信号」，尚不足以证明商业化通用灵巧手控制已跨过可靠性拐点。
- ==推翻条件==：① 若截至 2027 年 6 月 30 日，Nature Will 公开释放 Natura-1 模型权重或第三方独立评测基准（如 RoboArena / LIBERO 真实灵巧手扩展集 / 外部学术实验室盲测）复现成绩达到与同类真机微调基线相同硬件平台（同为 20-DoF Wuji 或同类五指手）下零样本任务平均成功率超过 60%，且手内操作维度提升至 45% 以上，则「仅具早期工程闭环信号、灵巧手内精细控制尚未跨过拐点」的审慎保留判断将被推翻。
- ==推翻条件==：② 若在 2027 年 12 月 31 日前，Natura-1 在完全不依赖任务专属微调（取消 † 标记的 task-specific tuning）的单权重状态下，在包馄饨、贴膜、封箱等跨材质变形长程工作流上公开披露连续 100 次以上独立测试成功率达到 85% 以上，同时公布工业或商业客户付费部署工位数据，则「长程精密工作流仍高度依赖定向后训练且距商业落地尚远」的判断将被推翻。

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
