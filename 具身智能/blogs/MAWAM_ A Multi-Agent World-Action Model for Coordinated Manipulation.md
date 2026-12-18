---
title: "MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation"
type: blog_digest
sector: "具身智能"
source: "NVIDIA LPR Lab · NVIDIA GEAR Lab · HKU · MIT (arXiv:2611.25105v2)"
published_at: "2026-11-18"
raw_sha256: "8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af"
material_version: "digest-material-8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af@1"
origin_url: "https://arxiv.org/abs/2611.25105v2"
trigger_source: "Linxi Fan"
trigger_url: "https://arxiv.org/abs/2611.25105v2"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9589
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "MAWAM", "entity": "NVIDIA LPR Lab", "mechanism": "将各机私有相机流与动作块编组为独立流，重分配11对低频RoPE为4顶点正单形Agent身份轴，并引入Action-to-Video偏置与角色嵌入，两阶段联合流匹配去噪", "metric_or_tradeoff": "2x Galaxea R1 Pro双机平均成功率67.8%（高出MA-VLA 18.9pp），RoboFactory 8任务90.3%；删去未来token时四臂接力归零", "source_url": "https://arxiv.org/abs/2611.25105v2"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "MAWAM 集中式推理部署", "entity": "NVIDIA LPR Lab", "mechanism": "2.76B可训练参数（2.06B DiT + 0.70B状态动作编解码器）在单卡H100集中执行2步流匹配联合采样，输出24步并锁步执行前8步后重规划", "metric_or_tradeoff": "单卡H100耗时0.32s（比MA-VLA 0.065s慢4.9倍）且未计网络往返，尚不支持<=4台以上动态编队或机载Jetson Thor", "source_url": "https://arxiv.org/abs/2611.25105v2"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "MAWAM 真机与 RoboFactory 压测", "entity": "NVIDIA LPR Lab", "mechanism": "在无共享全局相机的6路私有D405相机双机平台上验证洗衣袋/浴巾/传伞柔性任务，并在RoboFactory四臂接力施加16步持停延迟压力测试", "metric_or_tradeoff": "队友持停16步下仍保持99%成功率（无互注意跌至44%），但真机锁死底盘躯干且无触力觉使洗衣袋任务仅53.3%", "source_url": "https://arxiv.org/abs/2611.25105v2"}]
---

<a id="digest-8f1cb39900b03eb9"></a>
# MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation

2026-11-18 · NVIDIA LPR Lab · NVIDIA GEAR Lab · HKU · MIT (arXiv:2611.25105v2) · 有来源缺口

[本地原件归档](../../../raw/8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af) · 固定材料版本 `digest-material-8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af@1` · [一手原站](https://arxiv.org/abs/2611.25105v2)

## 观点

- 观点：MAWAM 以极低侵入改造（11 对低频 RoPE 改配 + Action-to-Video 偏置 + 角色嵌入）将单机世界动作模型 GR00T 2 升维为多臂协同策略；消融证实其增益核心在于训练期队级未来视频监督塑成的共享隐空间，但 0.32 s H100 集中推理与锁步约束使其仍属实验室原型。
- 定义：NVIDIA 主导的多智能体协同操作世界动作模型（arXiv:2611.25105v2），复用冻结 GR00T 2 / Cosmos-Reason1 与 Wan 2.1 VAE 联合去噪多机私有视角与动作块。
- 背景与归属：13 位作者中 11 位署名 NVIDIA（LPR Lab 与 GEAR Lab，含 Xianzhe Fan、Yecheng Wu、Linxi "Jim" Fan 等），2026-11-18 提交；代码与权重尚未开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: One sample, the whole team’s future. Mawam generates every robot’s future c…](assets/auto_pdf_8f1cb399_fig1.webp)
![原论文 p.5 · Figure 2: Joint actions, shared consequences. Each robot’s actions change the scene f…](assets/auto_pdf_8f1cb399_fig2.webp)
![原论文 p.8 · Figure 3: Predicted and executed observations. Camera Alignment in simulation: for ea…](assets/auto_pdf_8f1cb399_fig3.webp)
![原论文 p.9 · Figure 4: Response to a delayed teammate. In Long Pipeline Delivery, we hold the give…](assets/auto_pdf_8f1cb399_fig4.webp)
<!-- primary-visual-gallery:end -->

## 架构机理：低侵入改造与两阶段流匹配训练

多机协同操作的核心难点在于非对称视角耦合：双台 Galaxea R1 Pro 协同撑开洗衣袋或折叠浴巾时，任一机械臂抬升都会即时改变另一台的织物观测，而两机仅有独立私有相机（每机 1 个头部左目 + 2 个腕部 RealSense D405）与独立底层控制器。直接拼接单机大向量（Centralized team）会破坏预训练底座结构并在四臂接力上跌至 0.0%，因此 MAWAM 设计了四项保留组件与两阶段训练：

1. 分机数据流与路由守卫：以显式视角—智能体映射 q(v)=i 与相机类型标签 c(v) 将每机私有视频流、本体状态与动作 token 编组为独立流，解码时由互不重叠的选择矩阵回写各机控制器（Galaxea R1 Pro 单机 44D 状态 / 37D 指令，逻辑激活空间为每机 16D：双臂各 7D 相对末端位姿含四元数 + 双 1D 夹爪）。
2. 正单形 RoPE 智能体轴：将 GR00T 2 128D 注意力头中时间维 11 个最低频旋转对（10^-2 至 1.5×10^-4 rad/帧）划拨给 agent 轴，形成 (d_t, d_a, d_h, d_w) = (22, 22, 42, 42) 分配；用 P=4 中心化正则单形顶点赋相位，使不同机器人间恒保持 ±2/√3 ≈ 1.15 rad 对称夹角，共享全局只读相机置零相位，并随机重抽映射与打乱序列实现近似置换等变。
3. Action-to-Video Bias 与任务角色解耦：将第 i 台机器人的噪声动作编码均值加至其名下私有视角未来帧 token 绑定物理意图，再叠加可学习任务角色嵌入（Camera Alignment 任务中两支架共享角色标签 [0,0,1] 仍达 100.0% 成功率）。
4. 两阶段联合流匹配（Warm-up → Team Training）：先关闭跨机注意力单机预热（仿真默认 6,000 步），再开启双向稠密 Cross-Agent Attention 联合去噪过去 5 帧观测对应的未来 8 帧私有视角（步距 3 步，覆盖 24 步）与 24 步动作块，每次锁步执行前 8 步后重规划。

## 真机与仿真实证、消融因果与延迟代价

| 评估维度 | 定量结果与基线对比 | 口径与工程核查 |
| --- | --- | --- |
| 真机 3 任务（2× Galaxea R1 Pro，6 路私有视角） | MAWAM 均分 67.8% ± 4.7%（洗衣袋 53.3% / 浴巾 63.3% / 雨伞 86.7%），高于 MA-VLA（π0.5）48.9%（+18.9 pp）、CLS-DP 37.8% 与 GauDP 28.9% | 同示范集与 0 全局相机评测；洗衣袋张紧协同领先 MA-VLA +23.3 pp |
| 仿真 RoboFactory（8 任务，2–4 臂） | MAWAM 均分 90.3% ± 0.9%，高于 MA-VLA 83.4%（+6.9 pp）与 LTLDiff 35.8%；Take Photo 97.0%、Long Pipeline 95.0%、Place Food 78.0% | Three Robots Stack Cube 仅 59.0%；去掉默认共享全局相机后 Place Food 降至 62.0% |
| 队友 16 步持停压力测试 | 接收臂中位启动延迟 +12 步（抓取 +9 步），维持 99% 成功率；无跨机注意力基线跌至 44%（p = 3.2×10^-16） | 证实跨机注意力支撑动态时序退让与因果协同 |
| Table 8 未来帧 token 消融 | 推理期冻结未来帧为初始噪声（Frozen future）成功率未显着下降；彻底删去未来帧 token（No future tokens）则四臂接力从 95.0% 归零至 0.0% | 揭示训练期队级未来视频监督把跨机因果耦合写入共享隐空间槽位，部署未必需要生成高保真像素 |
| 计算规模与硬件局限 | 可训练参数 2.76B；单次推理 H100 耗时 0.32 s，对比 MA-VLA 0.065 s 慢 4.9 倍；真机锁死底盘与躯干且无触力觉反馈 | 集中式推理与锁步通信约束决定其距 Jetson Thor 端侧去中心化高频力控尚有两步跃迁 |

在部署架构与演进路线上，MAWAM 的消融结论（Table 8）具有直接的工程启发：既然多智能体世界模型的核心红利来自训练期队级未来视频监督在中间隐空间写入的跨机因果结构，那么部署期就不必为生成高分辨率未来像素耗费全部算力，而可以通过单步流匹配蒸馏与未来帧 token 剪枝压缩单次前向计算量。与此同时，真机评测当前仍将双台 Galaxea R1 Pro 的移动底盘与躯干自由度锁定，且缺乏腕部六维力/触觉反馈，因此在高接触柔性装配与大范围协同搬运任务上，仍需结合底层高频力控与去中心化异步通信协议完成下一阶段工程补盲。

## 交叉核查与口径边界

本工作台核查确认论文为 NVIDIA 主导成果（11/13 作者署名 NVIDIA，依赖自研 GR00T 2 与 Cosmos-Reason1），目前无开源代码、权重及第三方独立复现，主要对比基线 MA-VLA（π0.5）属作者内部重训口径，且仿真默认包含共享全局相机。本工作台推断，未来工程转化取决于将未来帧槽位蒸馏减半计算以压低推理延迟，并补齐底盘移动与触力觉闭环。

---

## 原文摘录与一手信源存证

> Every move in a robot team changes the world in which its teammates must act. Coordinated manipulation therefore calls for predicting the team's actions together with the physical future they jointly create.
> — 原文摘录，文字段落 1；证据 `digest-material-8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af-excerpt-1@2`

> We introduce MAWAM, a multi-agent world-action model that jointly generates each robot's future views and executable action chunks in a single sample. Built from a pretrained single-robot world-action backbone, MAWAM jointly denoises all robots' action and future-view tokens through cross-agent attention, while preserving a separate control interface for each robot.
> — 原文摘录，文字段落 2；证据 `digest-material-8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af-excerpt-2@2`

> MAWAM achieves the highest success on all three real-robot tasks (laundry-bag collection, bath-towel folding, and umbrella handover), with 67.8% mean success, 18.9 percentage points above MA-VLA trained on the same demonstrations and cameras. In simulation, MAWAM reaches 90.3% mean success on eight tasks with teams of up to four arms. Ablations show that cross-agent attention and team-stage future-video supervision both improve coordinated control: without attention, a four-arm relay falls from 95.0% to 39.0%, and without this supervision, Place Food falls from 78.0% to 47.0%.
> — 原文摘录，文字段落 3；证据 `digest-material-8f1cb39900b03eb9c40d6b280d45b04215ada8fa19eb4759d907fc176ee5b4af-excerpt-3@2`

一手材料：

- MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation (arXiv:2611.25105v2 Full Paper) · NVIDIA LPR Lab · NVIDIA GEAR Lab · HKU · MIT · [原站](https://arxiv.org/abs/2611.25105v2) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) / [主体档案：MIT CSAIL](../entities/labs/MIT%20CSAIL.md) / [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) · [本地原件](../../../raw/385309e9c3c241bde580b041e37a9e84963f13a5ada1b77ea36563a156151813)
  材料版本 `digest-material-385309e9c3c241bde580b041e37a9e84963f13a5ada1b77ea36563a156151813@1`；获取方式 `http_full_text`。
  > Every move in a robot team changes the world in which its teammates must act. Coordinated manipulation therefore calls for predicting the team’s actions together with the physical future they jointly create. — 原文提取
  > generates every robot’s future camera views and action chunk together; training it to predict the whole team’s future teaches each robot to coordinate with its teammates. — 原文提取
- MAWAM Project Page — NVIDIA Learning and Perception Research · NVIDIA LPR Lab · [原站](https://research.nvidia.com/labs/lpr/mawam/) · [主体档案：NVIDIA LPR Lab](../entities/labs/NVIDIA%20LPR%20Lab.md) · [本地原件](../../../raw/7cffee416e66b435eb2aa788483d9b423cdfd05c0e4c37c9fac5d751b9e7bbd5)
  材料版本 `digest-material-7cffee416e66b435eb2aa788483d9b423cdfd05c0e4c37c9fac5d751b9e7bbd5@1`；获取方式 `http_full_text`。
  > From a pair of robots in the lab to teams in factories and homes. — 原文提取
  > Every move in a robot team changes the world in which its teammates must act. Coordinated manipulation therefore calls for predicting the team's actions together with the physical future they jointly create. — 原文提取

归属与范围：已通过 ingest.fetch 抓回 arXiv:2611.25105v2 HTML 全文（83,418 字符）及 PDF 首页（23 页）、NVIDIA LPR Lab 官方项目页（research.nvidia.com/labs/lpr/mawam/，10,340 字符）完成全量穿透核查：13 位作者中 11 位署名 NVIDIA（横跨 Jan Kautz / Zhiding Yu 的 LPR Lab 与 Jim Fan / Johan Bjorck 的 GEAR Lab），仅 Xianzhe Fan / Hengshuang Zhao 兼署或署名香港大学（HKU）、Yecheng Wu 兼署 MIT，确认为 NVIDIA 主导的工业实验室联合成果而非纯高校学术论文；拆解了 4D RoPE 正单形身份编码、Action-to-Video Bias、两阶段训练、Table 1/2/3/7/8/9/11 全量定量消融，并定位出「推理期冻结未来帧几乎不损性能但删去未来 token 即归零」的共享工作区机理与 0.32 s H100 集中式推理边界；训练/部署代码与团队权重尚未开源及异构/触觉局限保留规范缺口。

来源缺口：

- `not_disclosed`：NVIDIA LPR Lab 项目页与 arXiv:2611.25105v2 均未开放 MAWAM 的训练/推理代码仓、2.76B 团队微调权重及 Galaxea R1 Pro 双机同步遥操作数据集，且其底座 GR00T 2 权重在官方页亦标示预计 2026 年 12 月开源，外部团队暂无法独立复现真机 67.8% 与仿真 90.3% 指标。 [线索](https://research.nvidia.com/labs/lpr/mawam/)
- `pending_verification`：MAWAM 真机实验仅在两台锁死底盘与躯干的同构 Galaxea R1 Pro 上各测 30 次、无指尖触觉或腕部力矩传感，且依赖单卡 H100 集中式推理（0.32 s 模型耗时未含网络往返）与固定 \<= 4 台智能体的正则单形池；端侧 Jetson Thor 部署、异构多机及动态编队尚未经真机验证。 [线索](https://arxiv.org/html/2611.25105v2)

[返回赛道总览](../赛道总览.md#digest-8f1cb39900b03eb9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
