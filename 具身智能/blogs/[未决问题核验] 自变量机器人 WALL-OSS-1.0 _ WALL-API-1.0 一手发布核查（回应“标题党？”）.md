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
- 观点：本工作台推断，自变量机器人此次发布的实质进展在于用系统工程串联起“不破坏多模态基座的原生 VLA 预训练（79.2% 对 79.4%）—Agent 接管纠错数据飞轮—2B Nano 级 XInfer/RTC 高并发推理（20.1 ms 延迟、10 小时物流分拣微调与跨场地 90%+ 保留）”全栈方案。
- 续前：体现出较强的产线部署与异构算力（RTX 5090 / Ascend 950DT / Huixi）工程落地能力；但名称中的 OSS 与对外可复现性当前存在明显落差——旗舰、2B Nano、Gen 与 AR 权重均未释放，唯一开源的 4B Lite 权重仅限仿真 arx_x5 且明示未做真机验证，WALL-API-1.0 仍停留在邮件审核制的受限测试阶段（且量子一号 Pro 全身移动/头部功能未就绪）。
- 续前：现阶段该发布实质上属于“闭源商业化预览与部分工具链开源”（尚非全面开源的通用物理世界基座）；后续验证锚点应聚焦旗舰与 Nano 权重是否实际释出、Jetson AGX Thor / NVFP4 实测补全，以及第三方在非自研本体上的零样本复现表现。
- 定义：自变量机器人（X Square Robot）发布的原生视觉—语言—动作（VLA）基础模型家族及配套推理、智能体与云端接入栈，以 Qwen3.5 为基座将语言、视觉语言与改进型 X-Tokenizer 离散动作纳入统一自回归下一 token 预测预训练，再扩展为流匹配 MoT Action Expert 与实时分块（RTC）连续控制架构。
- 续前：旨在打通开放语义理解与高频物理执行并缓解传统 VLM 后训练接入动作导致的通用能力退化缺口。
- 背景与归属：研发与发布主体为总部位于深圳的自变量机器人（X Square Robot / GitHub 组织 X-Square-Robot），发布日期为 2026-11-23；工作区知识图谱与技术博客核实创始人兼 CEO 王潜（Qian Wang）担任 Project Lead、CTO 王昊（Hao Wang）担任 Corresponding Author（arXiv:2611.14969 通讯作者）。
- 续前：基准与生态关联方面，RoboDojo 评测通过 XPolicyLab 提交，XR Brain 基于 MIT 协议的 DeepSeek Harness 构建，XInfer 推理栈面向 NVIDIA RTX 5090 / Jetson AGX Thor、华为昇腾 Ascend 950DT 与辉羲 Huixi Rhino RPU（R1）做异构适配。

### 定义、背景归属与实证边界

- 关键实证与边界：
- 通用能力保持（Stage 1）：在 VLA–VLM 八项基准套件等权平均上，完成第一阶段统一预训练的 WALL-OSS-1.0 取得 79.2%，与其 Qwen3.5 基座模型的 79.4% 基本持平。
- 真机零样本基准（ManipArena 15 项桌面任务，每项 10 次试验）：未做任务微调的 WALL-OSS-1.0 获得 1,101 / 1,500 分，较未微调 WALL-OSS-0.5（722 分）高 52.5%，较多任务微调基线 π0.5（644.5 分）高 70.8%；
- 续前：整体成功率 50.67%（对比 WALL-OSS-0.5 的 19.33% 与 π0.5 的 24.0%），语义任务成功率 78%（对比 20% 与 44%），在 15 项任务中 14 项取得或并列最高分（耳机分类、物体配对与水果挑选入篮三项均达 100%）。
- 开放式零样本真机评测（312 个独立任务）：由评测者自由选择任务，将 377 次评测按相同指令归并后得到 312 个任务（覆盖 8 个任务族、9 个能力维度、47 个标准任务簇），未微调直接部署均分 6.45 / 10（64.5 / 100），零样本成功率 55.1%（多步骤顺序执行 66.5%、拾放 62.2%、双臂协同 57.7%）。
- 仿真与公开榜单（X2Real 与 RoboDojo）：X2Real（40 余项任务，除 GPT-6-Astra 外均微调 1 epoch）总分 67.55 / 100，领先最强开源基线 Lingbot-VLA-2.0（40.94 分）65.0%，纯操作分 32.87 / 50 领先 GPT-6-Astra（21.48 分）53.1%。
- 续前：3 项移动操作 OOD 任务均值 44.17 领先 π0.5（24.83）77.9%；在 RoboDojo 42 项仿真任务公开排行榜（截至 2026-11-05，非智能体策略赛道）中，WALL-OSS-1.0-Lite 以 42.59 分居第一（领先第二名 VPP2 的 39.26 分 3.33 分）。
- 推理加速与物流分拣（2B Nano / XInfer）：通过 XInfer 调度与算子量化实现超过 4x 推理加速，WALL-OSS-1.0-Nano（2B）在生产部署评测中单张 Blackwell 消费级 GPU 可支持 18 台机器人；
- 续前：在三视角标准基准下，RTX 5090 BF16 单请求 P50 为 20.1 ms（14 台并发 P50/P95 为 85 / 107 ms，峰值 81.3 req/s），MXFP8 视觉与预填充量化后降至 15.1 ms（25 台并发 67 / 88 ms，141.0 req/s），Ascend 950DT BF16 为 20.6 ms（15 台并发 129 / 163 ms，83.9 req/s）。
- 续前：在未具名头部物流客户包裹分拣场景中，预训练微调仅需约 10 小时任务数据（无预训练需超过 1,000 小时），跨 4 个不同环境场地保留 90% 以上原场地分拣速度与成功率（无预训练基线下降超 90%），XInfer 实测吞吐为 2,231 parcels/h（RTX 5090）与 2,190 parcels/h（Huixi）。
- 一手缺口与实证边界：原发新闻源 StreetInsider 与 GlobeNewswire（2026-11-23）触发 Cloudflare 403 验证未能直抓正文，核心事实已由自变量官方技术博客、开发者文档、GitHub 仓库、Hugging Face 模型卡及 GlobeNewswire 第三方摘要补齐；
- 续前：截至 2026-11-26，官方未披露旗舰模型参数量、预训练与人工接管数据绝对小时数及 API 定价 SLA，Hugging Face 仅释出用于仿真评测的 wall-oss-1.0-lite-robodojo（限定 arx_x5 EE-pose、明确标注未在真机验证、需配合未合并分支运行且 10 并发环境约占 19 GB 显存），旗舰、2B Nano、Gen 与 AR 权重均未开源；
- 续前：WALL-API-1.0 需邮件人工审批（wallxapi@x2robot.com），且 quanta_x1_pro 头部、升降与底盘动作尚未充分测试。

> 口径与利益披露：本组资料全部源自 X Square Robot 官方技术发布博客、开发者文档、开源代码库与 Hugging Face 模型卡（辅以 GlobeNewswire 发布摘要交叉核验），属于模型研发方及商业服务提供方的自述口径；ManipArena、312 项开放式真机评测、X2Real 及匿名物流客户分拣均属自测结果，商用稳定性与全量权重开放度仍待第三方独立复现。

### 1. 原生 VLA 统一预训练与 Action Modeling 缩放律

- 统一序列架构：依据[官方技术博客](https://x2robot.com/en/blog/wall-oss-1)，WALL-OSS-1.0 以 Qwen3.5 为基座，将视觉编码器、多模态投影接口与离散动作词表接入共享骨干网络。
- 续前：连续机器人轨迹通过改进版 X-Tokenizer 编码为紧凑离散动作 token 序列，以适配单臂、双臂与带移动底盘等异构控制维度；Stage 1 统一预训练期间，视觉编码器、投影接口与骨干网络联合优化，而预训练动作 tokenizer 保持冻结，使语言、视觉语言与动作任务共享同一自回归下一 token 预测目标。
- 动作缩放实证：团队在剥离视觉与语言输入的受控条件下，训练了参数量跨度 10M 至 1B、训练计算量（按 6NT 估算）跨越四个数量级以上 FLOPs 的自回归 Transformer 家族，观测到平均验证交叉熵（CE）经验下包络线随算力增长呈幂律下降，且更大模型容量才能持续吸收新增算力。
- 超越行为克隆的三类数据配方：Stage 1 联合混合 VL Pretraining（图像视频理解、视觉定位、空间推理、文档理解、数学、代码与工具使用）、Action（离散动作预测）与 Action VL（从视觉示范进行上下文学习、视频动作识别、运动描述、物理量预测、候选动作排序与人类接管纠错轨迹），从而在保持 79.2% 对 79.4% 基座通用得分的同时建立跨模态对齐。

### 2. MoT Action Expert、数据体系与 Agent-Driven Takeover Loop

- 混合 Transformer 连续控制（MoT）：在统一预训练之上引入基于流匹配（flow matching）的 Action Expert，将轨迹拆分为耦合的运动状态流与控制指令流，并以参考位姿、控制频率等硬件上下文为条件。
- 续前：状态与指令解耦使纯手持采集的 UMI 轨迹可通过运动状态预测参与训练，而真机轨迹额外提供控制指令监督；共享上下文训练机制仅编码一次视觉语言上下文，即可通过注意力掩码在多个隔离轨迹块间并行采样正向/逆向动力学与状态/指令联合预测。
- 实时分块（Real-Time Chunking, RTC）：训练阶段将长度可变的未来指令前缀保持无噪声作为条件；部署推理时，机器人继续执行已提交动作前缀，同时模型并行对后续动作块进行流匹配去噪，保持跨块轨迹连续。
- UMI 采集与四层级语言标注：数据集覆盖 15 类任务、32 类场景与 110 类物体（含铰接机构、可变形物体、绳索与颗粒材料），借助自研 XRZero-G0 手持夹爪系统大规模采集无本体人类示范，并施加超过 20 项自动质检（逆运动学可行性、运动平滑度、高频抖动与位姿不连续、视觉退化及 6-DoF 位姿精度）。
- 续前：轨迹通过 RL 优化的分割模型、多视角描述、视频校验器与全局一致性检查，切分为任务（L3）、子任务（L2）、动作（L1）与片段（L0）四层时间对齐语言监督。
- 智能体驱动接管闭环（Agent-Driven Takeover Loop）：策略自主执行直至停滞或失败，由人类操作者接管完成当前子任务后交还控制权，并利用可恢复错误回退机制从同一出错前状态采集“错误执行—专家纠正”成对轨迹；调度智能体按技能覆盖与失败诊断派发任务，经筛选后以任务均衡采样回流预训练语料。

### 3. 模型家族分化（Lite / Nano / Gen / AR）与 XInfer 异构部署

- 轻量化与仿真评测切片（4B Lite / 2B Nano）：
- WALL-OSS-1.0-Lite（4B）面向下游持续微调。
- 续前：目前唯一公开权重的 [wall-oss-1.0-lite-robodojo 模型卡](https://huggingface.co/x-square-robot/wall-oss-1.0-lite-robodojo)（Apache-2.0）显示，该权重基于 Qwen3.5 4B（Qwen3_5ForConditionalGeneration + vla_config）并在 RoboDojo 演示上微调。
- 续前：针对双臂 arx_x5 输出 32 步 EE-pose 与夹爪状态，内置 4 步串联残差精修器与滑动窗口关键帧记忆机制；10 环境并发服务约占用 19 GB 显存，当前需拉取 StarrickLiu/wall-x 的 starrick/robodojo-serving 分支（待 X-Square-Robot/wall-x#128 合并），且模型卡明确提示仅用于仿真基准评测、尚未经过真机验证。
- WALL-OSS-1.0-Nano（2B）面向端侧与高并发低延迟服务，配套推理框架 [XInfer](https://github.com/X-Square-Robot/xinfer)（论文 arXiv:2611.14969。
- 续前：Apache-2.0）采用跨请求 CUDA 多流阶段调度、周期级 GPU 仿真、DSL 算子融合、可选 CUDA FlashAttention 及 MXFP8 / NVFP4 混合精度量化（视觉与预填充量化、动作分支保留 BF16）。
- 续前：后端覆盖 RTX 5090、Jetson AGX Thor（目前基准表中为 TBD）、华为 Ascend 950DT（PyTorch + torch_npu + CANN）、辉羲 Huixi Rhino RPU（R1 实验性 Launch SDK AOT 路径）及 CPU。
- 生成分支与自回归探索（Gen / AR）：
- WALL-OSS-1.0-Gen 在共享 VLM 与 Action Expert 之外新增连接外部世界动作模型（WAM，仅训练期启用、推理期移除）的 Generation Expert，按数据质量路由监督信号：精确机器人与 UMI 轨迹训练策略，动作标签含噪的第一视角（ego）视频及无动作标签文本描述视频则通过未来视觉状态与动作生成预测反向更新表征，用于工具使用、部件操作与双手拆包等高自由度灵巧手任务。
- WALL-OSS-1.0-AR 基于 Stage 1 权重直接做自回归动作生成，取消独立流匹配或扩散动作专家，利用时间压缩与分层残差编码（MaT 接口）按时间优先顺序生成残差码，配合因果解码器增量重建与独立 KV 缓存实现边生成边执行。

### 4. XR Harness 智能体框架与 WALL-API-1.0 接口规范

- [XR Harness](https://github.com/X-Square-Robot/xr-harness)（Developer Preview，依赖 Python 3.12+、Node.js 24.9+ 与 pnpm，Web 工作区默认端口 5006 与 5008）将长程任务拆解为三层闭环：
- System 2（XR Brain）：基于 DeepSeek Harness 构建，解析场景与任务约束并根据执行反馈修正规划；
- System 1（XR Cerebellum）：对接 WALL-OSS-1.0 与 WALL-X MaaS API（参考 VLA_BACKENDS 与 PLATFORM_MCP / RUN_API），内置 Watcher（子步完成校验）与 Monitor（场景异常告警）；
- System 0（RAP Runtime）：通过 Robot Agent Protocol 连接物理本体与 RoboDojo 仿真器，提供 Describe / Read 状态核验与控制执行。
- [WALL-API-1.0 官方开发文档](https://x2robot.com/docs/quantax1pro/v1/model-development/wallx-api/api-usage-instruction)披露当前服务端口为 wss://maas-api.x2robot.com/v1/vla/wallx。
- 续前：采用 WebSocket + MessagePack（msgpack-numpy）二进制通信与 WALLX_API_KEY Bearer 鉴权，握手元数据返回 model == "wall-x"。开发者须发送含姓名、机构、学历、Google Scholar 与 GitHub 主页等信息的邮件至 wallxapi@x2robot.com 人工申请 Key。
- 接口协议与本体覆盖：支持 quanta_x1_pro（G 夹爪 [0, 1.526]、H 夹爪 [0, 4.6]）、teletwin_desktop、yam、agilex（夹爪 [0, 1.0]，output_source 为 master，valid_rows 为 31）及 franka（单右臂双相机，output_source 为 follow，valid_rows 为 32。
- 续前：15 Hz / 66.7 ms 每帧且不支持 RTC 与 history）。
- 续前：双臂模式下 action_horizon 为 32、row_dt_s 为 0.0337 s，位置与姿态使用绝对米制与 rotation_rpy（Rz(yaw) * Ry(pitch) * Rx(roll) 弧度）；
- 续前：开启 RTC 异步模式时每轮下发 EXECUTED=6 帧（约 0.2 s），inference_delay 仅允许 1 至 4（填 5 或 6 会触发 rtc_delay_exceeds_training），prev_action_chunk 须保留第 0 帧并拼接未执行切片。
- 续前：量子一号 Pro 的 head_pose、lift 与 car_pose（响应字段 velocity_decomposed_odom）当前未充分测试，文档建议通过 return_body 关闭并仅使用双臂操作。

### 横向对比

| 模型 / 家族成员与基线 | 参数 / 架构特征 | 评测基准与条件 | 关键量化结果 | 开源与商业交付状态 |
| :--- | :--- | :--- | :--- | :--- |
| WALL-OSS-1.0（旗舰） | Qwen3.5 基座 + X-Tokenizer + MoT 流匹配 Action Expert + RTC | VLA-VLM 8 项；ManipArena（未微调）；312 开放任务；X2Real（微调 1 epoch） | 79.2%（基座 79.4%）；ManipArena 1,101 / 1,500（成功率 50.67%，语义 78%）；312 任务 55.1%（64.5 / 100）；X2Real 67.55 / 100，OOD 移动操作 44.17；分拣微调约 10 小时且跨场保留 90%+ | 权重未释出；通过 WALL-API-1.0（model="wall-x"）邮件审批提供部分本体接入 |
| WALL-OSS-1.0-Lite | 4B，Qwen3.5 + 4 步残差精修器 + 滑动窗口关键帧记忆 | RoboDojo 42 项仿真任务（截至 2026-11-05，非智能体赛道，RoboDojo 微调） | 总分 42.59 排名第一（泛化 53.44、精度 39.88、长程 38.16、记忆 49.94、开放 20.76） | 已释出 wall-oss-1.0-lite-robodojo（Apache-2.0），限 arx_x5 EE-pose，未在真机验证 |
| WALL-OSS-1.0-Nano | 2B 轻量架构 + XInfer 多流调度 + MXFP8 / NVFP4 量化 | XInfer 三视角标准基准与物流分拣生产吞吐 | RTX 5090 BF16 20.1 ms（14 机 85 / 107 ms）；MXFP8 15.1 ms（25 机 67 / 88 ms）；Ascend 950DT BF16 20.6 ms（15 机 129 / 163 ms）；Blackwell 生产支持 18 机；分拣 2,231 / 2,190 parcels/h | XInfer 推理框架代码已开源（Apache-2.0）；2B Nano 模型权重未释出 |
| WALL-OSS-1.0-Gen / AR | Gen 增加训练期 WAM + Generation Expert；AR 为纯自回归残差解码 + RTC | 灵巧手 ego 视频工具使用/双手拆包演示；架构级推理优化 | 未披露独立量化榜单对比得分 | 处于研发家族成员介绍阶段，代码与权重未释出 |
| 外部与前代基线（π0.5 / Lingbot-VLA-2.0 / GPT-6-Astra / VPP2 / Awomo-0.5） | π0.5（ManipArena 多任务微调）；GPT-6-Astra（X2Real 未微调）；VPP2（RoboDojo 非智能体） | ManipArena / X2Real / RoboDojo 同口径比较 | WALL-OSS-0.5 ManipArena 722 分（19.33%）；π0.5 ManipArena 644.5 分（24.0%）、X2Real OOD 24.83；Lingbot-VLA-2.0 X2Real 40.94；GPT-6-Astra 纯操作 21.48；RoboDojo VPP2 39.26、Awomo-0.5 35.34、Simate-beta 33.95、Rex-M1 Preview 33.79 | 用于内部与公开基准横向参照（不同基准的微调/零样本协议存在差异） |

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
