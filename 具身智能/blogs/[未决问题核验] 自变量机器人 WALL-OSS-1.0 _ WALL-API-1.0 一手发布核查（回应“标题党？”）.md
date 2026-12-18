---
title: "[未决问题核验] 自变量机器人 WALL-OSS-1.0 / WALL-API-1.0 一手发布核查（回应“标题党？”）"
type: blog_digest
sector: "具身智能"
source: "X Square Robot (自变量机器人) · WALL-OSS-1.0 / WALL-API-1.0"
published_at: "2026-11-23"
raw_sha256: "19b2c53e3576aef87c59e54c4e5c73c35763caa93fd543f930a561ad0094e84e"
material_version: "digest-material-19b2c53e3576aef87c59e54c4e5c73c35763caa93fd543f930a561ad0094e84e@1"
origin_url: "https://x2robot.com/en/blog/wall-oss-1"
trigger_source: "X Square Robot (自变量机器人)"
trigger_url: "https://www.streetinsider.com/Globe+Newswire/X+Square+Robot+Introduces+WALL-OSS-1.0%3A+Understand+More%2C+Act+Better+%E2%80%94+A+Native+Foundation+Model+for+the+Physical+World/27383297.html"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.7281
doc_kind: "filing"
research_lens: "tech_arch"
origin_domain: "sec"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "WALL-OSS-1.0 + XR Harness 三层监督框架", "entity": "X Square Robot (自变量机器人)", "mechanism": "基于Qwen3.5原生联合预训练(Stage 1冻结X-Tokenizer保留VLM能力，Stage 2接MoT流匹配动作专家+RTC)，外挂XR Harness(S2 XR Brain+S1 XR Cerebellum+Watcher/Monitor+RAP)", "metric_or_tradeoff": "ManipArena零样本完整成功率50.67%、开放312任务55.1%；旗舰参数与预训练时长未披露且权重未开源", "source_url": "https://www.streetinsider.com/Globe+Newswire/X+Square+Robot+Introduces+WALL-OSS-1.0%3A+Understand+More%2C+Act+Better+%E2%80%94+A+Native+Foundation+Model+for+the+Physical+World/27383297.html"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "XInfer 并发推理引擎与 WALL-API-1.0 服务栈", "entity": "X Square Robot (自变量机器人)", "mechanism": "XInfer引擎以2B WALL-OSS-1.0-Nano配合Real-Time Chunking(RTC)及DSL内核优化在RTX 5090与Ascend 950DT并发推理，WALL-API-1.0以WebSocket+MessagePack提供29.7 Hz控制", "metric_or_tradeoff": "RTX 5090 BF16单请求20.1ms P50、14台并发81.3 req/s(MXFP8达25台141 req/s)；WALL-API-1.0尚需邮件人工审批", "source_url": "https://www.streetinsider.com/Globe+Newswire/X+Square+Robot+Introduces+WALL-OSS-1.0%3A+Understand+More%2C+Act+Better+%E2%80%94+A+Native+Foundation+Model+for+the+Physical+World/27383297.html"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "XRZero-G0 UMI + 回退接管数据管线", "entity": "X Square Robot (自变量机器人)", "mechanism": "自研XRZero-G0 UMI采集(超20项逆运动学/抖动/6-DoF质检)结合遥操作、开源集及智能体回退接管闭环，搭配L3-L0四层RL优化分割标注", "metric_or_tradeoff": "物流包裹分拣微调需求从超1,000小时降至约10小时，跨场地迁移保留超90%速度与成功率，单卡超2,190件/h", "source_url": "https://www.streetinsider.com/Globe+Newswire/X+Square+Robot+Introduces+WALL-OSS-1.0%3A+Understand+More%2C+Act+Better+%E2%80%94+A+Native+Foundation+Model+for+the+Physical+World/27383297.html"}]
---

<a id="digest-19b2c53e3576aef8"></a>
# \[未决问题核验\] 自变量机器人 WALL-OSS-1.0 / WALL-API-1.0 一手发布核查（回应“标题党？”）

2026-11-23 · X Square Robot (自变量机器人) · WALL-OSS-1.0 / WALL-API-1.0 · 有来源缺口

[本地原件归档](../../../raw/19b2c53e3576aef87c59e54c4e5c73c35763caa93fd543f930a561ad0094e84e) · 固定材料版本 `digest-material-19b2c53e3576aef87c59e54c4e5c73c35763caa93fd543f930a561ad0094e84e@1` · [一手原站](https://x2robot.com/en/blog/wall-oss-1) · [触发线索（X Square Robot (自变量机器人)）](https://www.streetinsider.com/Globe+Newswire/X+Square+Robot+Introduces+WALL-OSS-1.0%3A+Understand+More%2C+Act+Better+%E2%80%94+A+Native+Foundation+Model+for+the+Physical+World/27383297.html)

## 观点

- 观点：自变量机器人 WALL-OSS-1.0 的实质进展在于串联「不损多模态基座的原生 VLA 预训练（79.2% vs 79.4%）—Agent 接管纠错飞轮—2B Nano 级 XInfer/RTC 高并发推理（20.1 ms）」，但旗舰、Nano、Gen 与 AR 权重均未开源，唯一公开的 4B Lite 仅限仿真，现阶段实属闭源商业预览。
- 定义：自变量机器人（X Square Robot）以 Qwen3.5 为基座构建的原生 VLA 模型家族（WALL-OSS-1.0）、流匹配 MoT Action Expert、RTC 实时控制及 XInfer/WALL-API-1.0 交付栈。
- 背景与归属：总部深圳，2026-11-23 发布，CEO 王潜（Project Lead）、CTO 王昊（arXiv:2611.14969 通讯作者）；核心评测源自官方博客、文档与 GitHub，属研发方自测口径。

## 原生 VLA 统一预训练、MoT 控制与接管数据飞轮

依据官方技术博客，WALL-OSS-1.0 以 Qwen3.5 为骨干，通过改进型 X-Tokenizer 将单臂、双臂与移动底盘等异构连续轨迹编码为紧凑离散动作 token。Stage 1 统一预训练期间，视觉编码器、投影接口与骨干联合优化，冻结动作 tokenizer，令语言、视觉语言与动作共享同一自回归下一 token 预测目标；团队同时在 10M–1B 参数、跨越四个数量级 FLOPs（6NT）的受控实验中验证了动作交叉熵（CE）的幂律缩放。Stage 1 混合三类语料——VL Pretraining、Action 离散预测与 Action VL（上下文示范、运动描述、物理量预测、候选排序与人类接管纠错）——在 VLA–VLM 八项基准等权平均取得 79.2%，与 Qwen3.5 基座 79.4% 基本持平，缓解了传统 VLM 后训练接入动作导致的通用能力退化。

连续控制层引入流匹配（flow matching）MoT Action Expert，将轨迹解耦为耦合的运动状态流与控制指令流，使纯手持 UMI 轨迹可通过状态预测参与训练、真机轨迹补充控制指令监督；共享上下文机制仅编码一次视觉语言上下文即可并行采样多轨迹块。实时分块（Real-Time Chunking, RTC）在训练期保留可变长无噪声未来前缀，推理期边执行已提交前缀边并行去噪后续块，保证跨块连续。数据体系依托自研 XRZero-G0 手持夹爪覆盖 15 类任务、32 类场景与 110 类物体（含铰接、可变形、绳索与颗粒物），施加 20+ 项自动质检并切分为任务（L3）、子任务（L2）、动作（L1）与片段（L0）四层语言监督；Agent-Driven Takeover Loop 在策略停滞或出错时由人类接管并从出错前状态采集「错误—纠正」成对轨迹回流预训练，使策略在真实长尾工况中持续收敛，逐步减少人工干预频次并提升跨物体与跨场景鲁棒性。

## 全量基准实测、模型分化与 XInfer 异构部署

官方披露的仿真、真机与异构推理指标汇总如下：

| 评测维度 / 切片 | 核心自测指标与基线对照 | 工程落地与开源边界 |
| --- | --- | --- |
| ManipArena 15 项真机零样本（每项 10 试） | 1,101 / 1,500（+52.5% vs WALL-OSS-0.5 的 722；+70.8% vs π0.5 的 644.5）；成功率 50.67%（vs 19.33%/24.0%），语义 78%，14/15 项居首 | 属研发方自测；旗舰模型参数量与预训练小时数未公开 |
| 312 项开放式零样本真机（377 次归并） | 覆盖 8 任务族/9 能力维/47 任务簇；均分 6.45/10，零样本成功率 55.1%（多步 66.5%、拾放 62.2%、双臂 57.7%） | 自由选题自测，缺独立第三方在非自研本体上的复现 |
| X2Real（40+ 任务）与 RoboDojo 42 仿真 | X2Real 67.55/100（+65.0% vs Lingbot-VLA-2.0 的 40.94），操作 32.87（+53.1% vs GPT-6-Astra 21.48），OOD 44.17（+77.9% vs π0.5 24.83）；RoboDojo 42.59 居第一（vs VPP2 39.26） | 唯一公开权重为 `wall-oss-1.0-lite-robodojo`（4B，Apache-2.0，arx_x5 仿真 10 环境占 19 GB，需未合并分支且明示未做真机验证） |
| 2B Nano + XInfer（arXiv:2611.14969） | 超 4× 加速，单张 Blackwell 撑 18 台；RTX 5090 BF16 20.1 ms / MXFP8 15.1 ms（25 机 P95 88 ms，141.0 req/s）；Ascend 950DT BF16 20.6 ms（15 机 P95 163 ms）；物流分拣 10 h 微调（vs 无预训练 >1,000 h），跨 4 场地保 >90%，2,231（5090）/ 2,190（Huixi）parcels/h | 2B Nano、旗舰、Gen 与 AR 权重均未开源；Jetson AGX Thor 与 NVFP4 标 TBD；WALL-API-1.0 须邮件审批且量子一号 Pro 全身未就绪 |

## 交叉核查与口径边界

本工作台核查确认原发通稿源 StreetInsider 与 GlobeNewswire（2026-11-23）因 Cloudflare 403 未能直抓，全部技术细节已穿透官方博客、开发者文档、GitHub 与 Hugging Face 核实；但截至 2026-11-26，旗舰模型规模、预训练与接管绝对小时数及 API 商业定价 SLA 均未公开，且全部真机与匿名物流分拣结果均属研发方自测。本工作台推断，其系统工程与异构推理能力扎实，但「OSS 全面开源」与实际权重释放存在显著落差，后续应紧盯旗舰/Nano 开源兑现与第三方跨本体复现。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 一手核验结论（半标题党）：量子位2026-11-24推文《具身行业，终于等来了自己的通用智能时刻》对应自变量机器人2026-11-23 GlobeNewswire一手公告——发布基于Qwen3.5原生联合预训练的VLA模型WALL-OSS-1.0、XR Harness智能体框架及WALL-API-1.0。
> — 原文摘录，文字段落 1；证据 `digest-material-19b2c53e3576aef87c59e54c4e5c73c35763caa93fd543f930a561ad0094e84e-excerpt-1@1`

一手材料：

- WALL-OSS-1.0: Understand More, Act Better — A Native Foundation for the Physical World · X Square Robot (自变量机器人) · [原站](https://x2robot.com/en/blog/wall-oss-1) · [主体档案：X Square Robot (自变量机器人)](../entities/companies/X%20Square%20Robot%20%28%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%29.md) · [本地原件](../../../raw/f2005381f8ef083d0eb5e2be33c0f02573141c04761a3c33fca1bbe7c585c1a7)
  材料版本 `digest-material-f2005381f8ef083d0eb5e2be33c0f02573141c04761a3c33fca1bbe7c585c1a7@1`；获取方式 `http_full_text`。
  > === Official Blog Tail (Chinese Edition x2robot.com/blog/wall-oss-1: Parcel Sorting, XR Harness, Roadmap & References) === 从基准评测走向真实世界应用 迈向更强 VLA 的可扩展路径 引用本文 迈向通用具身智能 我们正在见证具身智能指数增长曲线的起点。 — 原文提取
- WALL-X API 接口使用说明 — 量子一号Pro 1.0 (X Square Robot Developer Docs) · X Square Robot (自变量机器人) · [原站](https://x2robot.com/docs/quantax1pro/v1/model-development/wallx-api/api-usage-instruction) · [主体档案：X Square Robot (自变量机器人)](../entities/companies/X%20Square%20Robot%20%28%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%29.md) · [本地原件](../../../raw/88da69fab5787b9ed63adfc8a1fdeaed4baaa6138d41d80c37f57669a0ef82c0)
  材料版本 `digest-material-88da69fab5787b9ed63adfc8a1fdeaed4baaa6138d41d80c37f57669a0ef82c0@1`；获取方式 `http_full_text`。
  > quanta\_x1\_pro 与 quanta\_x1\_pro/gripper-g 相同。夹爪后缀和实机一致。用 normalization: "provided"，三路相机都要。不传 dof\_mask、normalizer、robot\_id。 — 原文提取
  > 位置和姿态写绝对量，单位是米和弧度。相对量由服务内部计算。rotation\_rpy 是 \[roll, pitch, yaw\]，旋转矩阵是 Rz(yaw) · Ry(pitch) · Rx(roll)。画面左侧是机器人的右臂。 — 原文提取
- X-Square-Robot/xr-harness: An Open-Source Agent Harness for Robotics · X-Square-Robot · [原站](https://github.com/X-Square-Robot/xr-harness) · [主体档案：X Square Robot (自变量机器人)](../entities/companies/X%20Square%20Robot%20%28%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%29.md) · [本地原件](../../../raw/f88c928409389367669ccc776527d999712157dd456bf4d32121e84e20ee0754)
  材料版本 `digest-material-f88c928409389367669ccc776527d999712157dd456bf4d32121e84e20ee0754@2`；获取方式 `http_full_text`。
  > \*\*XR Harness is an open-source agent harness for robotics.\*\* It provides model integration, task context, robot tools, and execution feedback to connect reasoning and planning with action execution. — 原文提取
  > \*\*Developer Preview.\*\* XR Harness is currently available as an open-source developer preview. We will continue to improve its capabilities, performance, and reliability through ongoing updates. — 原文提取
- X-Square-Robot/xinfer & Scaling VLA Serving Under Robotic Execution Constraints (arXiv:2611.14969) · X-Square-Robot (GitHub) · [原站](https://github.com/X-Square-Robot/xinfer) · [主体档案：X Square Robot (自变量机器人)](../entities/companies/X%20Square%20Robot%20%28%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%29.md) · [本地原件](../../../raw/b7c45d2abdf91e416da61ecd3219582c462a5ba4204243e42b86eca41c483197)
  材料版本 `digest-material-b7c45d2abdf91e416da61ecd3219582c462a5ba4204243e42b86eca41c483197@1`；获取方式 `http_full_text`。
  > \*\*XInfer\*\* is an inference and serving framework for vision-language-action (VLA) models. — 原文提取
  > - \*\*Real-time chunking (RTC).\*\* Predict the next action chunk from a new observation while the robot executes the current one. — 原文提取
- x-square-robot/wall-oss-1.0-lite-robodojo Official Model Card · x-square-robot (Hugging Face) · [原站](https://huggingface.co/x-square-robot/wall-oss-1.0-lite-robodojo) · [主体档案：X Square Robot (自变量机器人)](../entities/companies/X%20Square%20Robot%20%28%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%29.md) · [本地原件](../../../raw/d7ed4c9dc936614059f4f218f49aa804231165228a958a932bcc7db93590c707)
  材料版本 `digest-material-d7ed4c9dc936614059f4f218f49aa804231165228a958a932bcc7db93590c707@1`；获取方式 `http_full_text`。
  > A Qwen3.5-based vision-language-action (VLA) policy from the \[WALL-OSS\](https://github.com/X-Square-Robot/wall-x) family, fine-tuned on RoboDojo demonstrations and released for evaluation on the \[RoboDojo benchmark\](https://robodojo-benchmark.com/LeaderBoard) through \[XPolicyLab\](https://github.com/XPolicyLab/XPolicyLab). — 原文提取
  > - Predicts a 32-step native end-effector-pose action chunk for the dual-arm   \`arx\_x5\` robot (EE poses + gripper states), refined by a residual refiner   (four chained passes). — 原文提取

归属与范围：已穿透 GlobeNewswire 2026-11-23 发布摘要（StreetInsider 与 GlobeNewswire 原链均遇 Cloudflare 403 反爬拦截，经 syndicated 新闻摘要 robotico.market 交叉验证）、自变量官方技术博客中英文全量正文与全部核心贡献者/参考文献（x2robot.com/en/blog/wall-oss-1 与 /blog/wall-oss-1）、WALL-API-1.0 开发者文档（wss://maas-api.x2robot.com/v1/vla/wallx）、GitHub 全部关联仓（wall-x、xr-harness、xinfer、x2real、policy-space）以及 Hugging Face 模型卡与 config.json 权重结构（wall-oss-1.0-lite-robodojo、wall-oss-1.0-lite-robodojo-base、wall-wm-2.0-robodojo），截至 2026-11-26 完成对「标题党？」的实时一手复核。

来源缺口：

- `unavailable`：原卡片链接 StreetInsider 与规范新闻稿来源 GlobeNewswire（2026-11-23）均触发 Cloudflare 403 反机器人验证未能直抓 HTML 原文；已穿透至自变量官方技术博客 x2robot.com/en/blog/wall-oss-1 与 /blog/wall-oss-1 全量原文、第三方新闻摘要 robotico.market 及全部官方 GitHub/Hugging Face/API 文档完成交叉补齐。 [线索](https://www.globenewswire.com/news-release/2026/11/23/3408046/0/en/x-square-robot-introduces-wall-oss-1-0-understand-more-act-better-a-native-foundation-model-for-the-physical-world.html)
- `not_disclosed`：官方博客与新闻通稿均未披露 WALL-OSS-1.0 旗舰模型的具体参数量（仅公开 Lite 为 4B、Nano 为 2B、WM-2.0 为 9B+Wan2.2）、总预训练与接管数据绝对小时数、WALL-API-1.0 商业化定价/配额 SLA，且截至 2026-11-26 旗舰、2B Nano、Gen 与 AR 模型权重尚未在 Hugging Face 或 wall-x 主分支开源释放。 [线索](https://huggingface.co/x-square-robot)

[返回赛道总览](../赛道总览.md#digest-19b2c53e3576aef8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
