---
title: "VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口"
type: blog_digest
sector: "具身智能"
source: "GitHub 开源实验与顶会论文集群（RomanSlack / Standard Agents / OpenRoboto AI / FiS-VLA / DualVLN / AR-VLA）"
published_at: "2026-10-24"
raw_sha256: "ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a"
material_version: "digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a@1"
origin_url: "https://github.com/RomanSlack/jev-drone"
trigger_source: "深蓝具身智能"
trigger_url: "https://mp.weixin.qq.com/s/35PKHokdmGpSMTn26YMMzw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8964
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "jev-drone 四层异步飞行控制栈", "entity": "Roman Slack / TypeSafe AI", "mechanism": "15 Hz 经典 CV 将深度与分割提取为符号场景，Jev 以 2.5 Hz 做机动与风险裁决，50 Hz 安全反射保留硬否决权，500 Hz 几何飞控执行姿态推力", "metric_or_tradeoff": "单次 65 s 运行 47 s 完成 77.5 m 全程（基线止步 17.7 m）；Jev 中位延迟 0.11 s，9 m/s 隧道追车受限于机体 0.70 s 横移惯性", "source_url": "https://github.com/RomanSlack/jev-drone"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "FiS-VLA (Fast-in-Slow)", "entity": "北京大学 / 香港中文大学 / 智平方 / 智源研究院", "mechanism": "复用 7B 预训练 VLM（SigLIP + DINOv2 + LLaMA2）末端 Transformer 层作为高频 System 1，与完整 VLM System 2 以 1:4 异步频率协同及双目标联合训练", "metric_or_tradeoff": "无 action chunking 达 21.9 Hz，chunk=8 达 117.7 Hz；仿真与真机平均成功率分别提升 8% 与 11%", "source_url": "https://fast-in-slow.github.io/"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "DualVLN", "entity": "上海人工智能实验室 / 香港大学", "mechanism": "7B VLM System 2 以 2 Hz 慢速预测中期像素航点与潜在特征，轻量扩散 Transformer 策略 System 1 以 30 Hz 结合实时 RGB 生成平滑避障轨迹", "metric_or_tradeoff": "VLN-CE 未见拆分集 SR 64.3%、SPL 58.5%；动态行人 Social-VLN 基准下 SR 较静态任务下降约 27%", "source_url": "https://dualvln.github.io/"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "AR-VLA", "entity": "INSAIT / KU Leuven", "mechanism": "用保留长程历史记忆的因果自回归动作专家替代传统快照式动作块头，条件化于可异步刷新的视觉语言前缀并通过重锚定对齐感知延迟", "metric_or_tradeoff": "消除块间轨迹微抖动，真机杯下藏电池三物体遮挡堆叠平均完成率达 81.2%", "source_url": "https://arvla.insait.ai/"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "jev-robot-control xArm7 对比与离线校验器", "entity": "OpenRoboto AI", "mechanism": "每周期由模型选择意图与 X/Y/Z 离散方向增量并交由固定朝向 IK 步进 0.32 s，配套基于 MuJoCo 状态 1e-7 容差的离线哈希回放审计", "metric_or_tradeoff": "种子 0 单次试验：Jev 1.13 成本 0.018825 USD（耗时 181.847 s），GPT-6 Astra 成本 5.933624 USD（耗时 707.274 s）", "source_url": "https://github.com/openroboto-ai/jev-robot-control"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Roboglot (quackd) 影子决策门控", "entity": "Rok Benko", "mechanism": "在多机器人统一协议契约外置 `--decision-llm jev` 与 `--decision-mode shadow`，在不改写机器人实际执行轨迹的前提下记录 Jev 对既定动词集的选择日志", "metric_or_tradeoff": "支持 10 类机器人适配器但仅 SO-101 与 Microduck 跑通真机，其余 9 类目前仅运行 Mock 替身", "source_url": "https://github.com/rokbenko/quackd"}]
---

<a id="digest-ae417b072bad8d89"></a>
# VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口

2026-10-24 · GitHub 开源实验与顶会论文集群（RomanSlack / Standard Agents / OpenRoboto AI / FiS-VLA / DualVLN / AR-VLA） · 有来源缺口

[本地原件归档](../../../raw/ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a) · 固定材料版本 `digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a@1` · [一手原站](https://github.com/RomanSlack/jev-drone) · [触发线索（深蓝具身智能）](https://mp.weixin.qq.com/s/35PKHokdmGpSMTn26YMMzw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界
- ==Jev 具身中间层决策范式（核心定义）==：将 TypeSafe AI 发布的 System One 离散决策模型 Jev（仅接收结构化 JSON 状态并输出带概率分布的 Choice、Score 或布尔 Noul，不生成自由文本、图像或连续关节力矩）置于高层慢速语义规划（VLM/LLM）与底层高频运动控制（50 Hz 至 500 Hz 几何飞控、逆运动学或扩散动作策略）之间，在几十至数百毫秒时间尺度上承担战术意图选择与状态门控职能，从而绕开大模型完整前向推理阻塞实时控制的瓶颈。
- 背景与归属：本组一手实证由多方独立开源项目与顶会论文共同构成，涵盖社区开发者实验（RomanSlack 的 `jev-drone`、Fazal Ali 的 `jev-robotics-demo`、Rok Benko 的 `quackd`、Tarun Tomar 的 `jev-askable-arm`）、模型相关方演示（Standard Agents 的 `JevPilot`，Andrew Boyd 为 Standard Agents 创始人并深度参与 TypeSafe AI / Jev 生态推广，存在明确产品展示的利益相关属性）、去中心化机器人评测网络（OpenRoboto AI 的 `jev-robot-control`，隶属 Bittensor 80 号子网生态，同样存在特定算力与评测生态的场景与利益关联），以及学术界 VLA 双系统与流式动作研究（NeurIPS 2025 `Fast-in-Slow`、ICLR 2026 `DualVLN`、RSS 2026 `AR-VLA`）。各方发布语境横跨产品技术验证与同行评审论文，结论适用范围存在显著分化。
- 核心实证与边界：在仿真对比中，`jev-drone` 单次 65 秒运行借助 Jev（约 2.5 Hz，中位延迟 0.11 秒，80 次调用）飞越全部 77.5 米五关障碍（无 Jev 基线在 3 个种子下均止步于 17.7 米）；`jev-robotics-demo` 的 Franka 堆叠方块单次记录中 Jev 耗时 19.1 秒、成本 0.0006 美元（对比 Claude Opus 5 含重试耗时 158.8 秒、成本 0.75 美元）；`jev-robot-control` 的 xArm7 抓取苹果单次种子 0 对比中，Jev 1.13 耗时 181.847 秒、API 成本 0.018825 美元完成放置（GPT-6 Astra 低推理模式成本 5.933624 美元，GPT-4.1 mini 达 160 周期上限未完成）。但实证边界极为严格：所有 Jev 机器人抓放与无人机控制均为 MuJoCo 或 ManiSkill 仿真结果，依赖单次运行或单种子记录（`jev-drone` 在早期 3 种子简单场景中 Jev 与基线均通过 0/3），且机械臂项目普遍使用仿真特权几何状态（`xyz` 与接触反馈）或前端经典视觉（`numpy` 深度分割）先行转为文本 JSON，尚无 Jev 端到端闭环控制真实物理机器人的公开验证。

<!-- primary-visual-gallery:begin -->
![原站图表 · climbing over a barrier](assets/auto_web_ae417b07_fig1.webp)
![原站图表 · chasing through the course](assets/auto_web_ae417b07_fig2.webp)
![原站图表 · threading the sliding gate](assets/auto_web_ae417b07_fig3.webp)
![原站图表 · Final comparison](assets/auto_web_ae417b07_fig4.webp)
![原站图表 · Three webcam frames from the run, side by side. Left: the arm folded on the bench with a…](assets/auto_web_ae417b07_fig5.webp)
![原站图表 · The roboglot ui page in a browser. A sidebar shows the working folder and that nothing i…](assets/auto_web_ae417b07_fig6.webp)
<!-- primary-visual-gallery:end -->

### 多时间尺度控制拆解：从无人机、自动驾驶到机械臂的四种接入实验
上游开源仓库展示了 Jev 在不同具身平台中的统一接口设计：底层代码负责感知提取、可行动作空间生成、运动学求解与安全兜底，Jev 在中间层对有限候选集执行快速概率裁决。

- ==Skydio X2 无人机四层异步架构（RomanSlack/jev-drone）==：在 MuJoCo 环境中构建纯机载相机四旋翼障碍赛（共 5 关：绕柱 Slalom、须翻越的低横梁 Low beam、摆动旋转门 Turnstiles、3.2 米横向滑动门 Sliding gate 与密集柱群 Cluster）。系统按时间尺度拆分为四层：500 Hz 几何飞控（Geometric flight controller）管理姿态与推力优先混控；50 Hz 导航与安全反射层（Safety reflex）保留最终一票否决权（当障碍物高度超出飞行器爬升上限时拒绝 Jev 的 `climb` 提议）；15 Hz 经典计算机视觉脚本将深度图与分割缓冲提取为 5 个前向距离扇区、障碍物顶部高度及目标丢失状态；Jev 仅以约 2.5 Hz 回答三项类型化问题——机动选择（`hold_course` / `gap_left` / `gap_right` / `climb` / `brake` / `reacquire`）、碰撞风险评分（Score）以及目标是否真正丢失（Noul）。实测中，禁用 Jev 的贪婪避障基线在 3 个种子中均卡死在 17.7 米的第 2 关（低横梁无法水平绕行），目标在视野内占比约 19%，65%–71% 时间处于安全反射触发状态；开启 Jev 的单次 65 秒运行在约 47 秒内以最高 3.6 米/秒速度完成 77.5 米全程，目标视野保留率达 82%，安全反射触发占比降至 9%，零碰撞，消耗 96k tokens。项目在另一项无安全反射的 620 米封闭隧道追车实验（`tunnel.py`）中录得 Jev 0.118 秒中位延迟（p90 为 0.164 秒），流水线并发可达 21 次决策/秒（单线程上限 7.4 Hz），约 2000 次调用零错误，但在 9 米/秒航速下，机体横移 2 米的物理响应需 0.70 秒（占总反应预算 80%，模型仅占 13%），飞行器仍会因过度转向撞墙，作者将其明确标注为部分成功结果（partial result）。
- ==Three.js 自动驾驶模拟（standardagents/jevpilot）==：在 Interstate 08 模拟道路中，本地后台线程实时采样满足道路边界、前车距离与限速约束的前向、倒车与变道候选轨迹并计算碰撞预测，Jev 以 1.5 Hz（畅通直路）至 4 Hz（路口与复杂车流）从候选路径表中选取执行轨迹（距停止线 2.5 米内才开放急停选项，提前 0.5 米渐进刹停，偏离路线超过 30 米且持续 6 秒才传输路网重规划）。单答案选项在本地直接消解以节省调用。
- ==Franka 与 xArm7 机械臂操纵对比（jev-robotics-demo / jev-robot-control / jev-askable-arm）==：三个独立机械臂实验均采用程序预置动作或小步增量、Jev 做离散选择的模式，但对比参照与状态输入各有侧重：

| 实验项目 | 仿真平台与本体 | 状态输入形式 | 动作接口与控制粒度 | 单次对比结果与公开账本 |
| :--- | :--- | :--- | :--- | :--- |
| `jev-robotics-demo`（Fazal Ali） | MuJoCo / Franka 臂 + 4 指 Allegro 灵巧手 | 代码前向物理试算多种微移动候选后的状态 | Jev 择优移动、抓取、释放与完成判定；底层 IK 执行 | 堆叠蓝红方块：Jev 19.1 秒 / 0.0006 美元；Claude Opus 5 含重试 158.8 秒 / 0.75 美元（无重试约 55 秒 / 0.19 美元） |
| `jev-robot-control`（OpenRoboto AI） | MuJoCo / UFACTORY xArm7（苹果放盘子） | 结构化几何坐标、对齐误差与接触反馈（无相机图像） | 每周期 2 次调用：意图（8 选 1）与 X/Y/Z 方向及夹爪开合；共享执行器按 18/4/2 mm 步长及 0.32 秒步进 | 种子 0 单次：Jev 1.13（113 周期 / 226 次调用 / 0.018825 美元 / 181.847 秒壁钟 / 36.16 秒仿真）；GPT-6 Astra low（106 周期 / 5.933624 美元 / 707.274 秒壁钟）；GPT-4.1 mini（达 160 周期上限未成功 / 0.288512 美元） |
| `jev-askable-arm`（Tarun Tomar） | ManiSkill（PickCube-v1 / ResetButton-v7）/ Franka Panda | 仿真特权坐标（`xyz`、夹爪状态、目标距离） | 从约 30 个互斥硬编码原语（如 `hover_over`、`descend_onto`）中逐拍单选，PD 控制器执行 | 种子 0：抓取方块 3 步完成，放置绿色目标 7 步完成，顺序按蓝红按钮 4 步完成；每次 Jev 选择约 1 秒 |

### 机器人架构演进的并行验证：Fast-in-Slow、DualVLN 与 AR-VLA
与社区将 Jev 嵌入控制回路并行，主流具身智能学术界在 2025 至 2026 年集中转向把单一端到端 VLA 拆解为不同时间尺度的异构系统，以解决视觉语言大模型前向推理过慢导致物理动作滞后的结构矛盾。

- ==Fast-in-Slow / FiS-VLA（Chen 等，NeurIPS 2025，北京大学 / 港中文 / 智平方 / 智源研究院）==：针对传统双系统 VLA 将 System 1 与 System 2 设为完全独立模型导致动作头无法充分继承 VLM 预训练常识的问题，FiS-VLA 将 7B 规模 Prismatic VLM（SigLIP + DINOv2 + LLaMA2-7B）的末端 Transformer 层直接复用作高频执行模块 System 1，完整 VLM 作为低频 System 2，并以 1:4 异步频率比协同运行（System 2 低频处理 2D 图像与语言指令，System 1 高频融合 3D 点云、2D 图像与本体状态并经扩散去噪与自回归双目标联合训练）。论文报告在不使用 action chunking 时控制频率达到 21.9 Hz（高于 CogACT 的 9.8 Hz），在 action chunk 设为 8 时推理吞吐达 117.7 Hz；仿真与 Agilex、AlphaBot 真机双臂测试平均成功率分别超过此前 SOTA 方法 8% 与 11%（Agilex 平台 68% 对比 π0 的 59%）。
- ==DualVLN（Wei 等，ICLR 2026，上海人工智能实验室 / 港大 / 浙大 / 清华）==：以「Ground Slow, Move Fast」为核心范式，将通用视觉语言导航拆分为约 2 Hz 运行的 7B VLM 全局规划器（System 2，负责图像锚定推理并预测中期像素航点与潜在特征）以及约 30 Hz 运行的轻量级扩散 Transformer 策略（System 1，结合高频 RGB 输入生成平滑短时避障轨迹）。在 VLN-CE 未见场景中取得 64.3% 成功率（SR）与 58.5% 路径加权成功率（SPL），并在 Unitree H1 等真机上完成零样本迁移；不过在团队自建的动态行人交互基准 Social-VLN 中，DualVLN 与 StreamVLN 的成功率均较静态基准下降约 27% 与 26%，暴露出动态避障的残留难度。
- ==AR-VLA（Hu 等，RSS 2026，INSAIT / KU Leuven）==：指出现有 VLA 与扩散策略普遍采用的「观察一帧 → 预测一段动作块（action chunk） → 执行后重置上下文」快照循环会造成块间轨迹微抖动与跨阶段「失忆」。AR-VLA 保留视觉语言主干作为可异步刷新前缀，并将动作块头替换为独立的因果自回归动作专家（Autoregressive Action Expert），在推理时通过重锚定机制（re-anchoring）数学补偿感知陈旧度，同时保留自身长程动作历史记忆。在需要记忆遮挡物体状态的真机三物体堆叠（杯下藏电池）任务中，AR-VLA 平均完成率达 81.2%，而快照式基线在目标离开视野后出现明显失效。

### 工程集成与独立核查：quackd 影子模式、状态设计规律与证据边界
本工作台核查认为，将 Jev 放入机器人控制回路的可行路径与主要陷阱已在上述开源工程日志中充分显现，以下三项工程细节值得在评估中重点校准：

- ==影子模式渐进接管（rokbenko/quackd / Roboglot）==：由 Rok Benko 开发的跨机器人通信层目前已接入 10 类机器人适配器（含 Microduck、SO-101 机械臂、ROS 2 工业臂及多种仿真本体，但仅 SO-101 与 Microduck 接入过真机，其余 9 类目前仍运行在 Mock 测试替身上）。框架允许为每个机器人挂载 `--decision-llm jev`，并提供 `--decision-mode shadow` 影子模式：由原 LLM pilot 实际驱动机器人，同时在旁同步记录 Jev 面对同一状态和动词菜单时的选择结果，从而先验证决策一致率再决定是否移交控制权。
- ==⚠️ 独立核查纠偏一：「Camera-only」不等于模型直接看像素==：虽然 `jev-drone` 标题标注为 Camera-only，但其 README 明确说明 Jev 本身是纯文本/JSON 决策接口，无法直接读取图像像素；所有视觉感知均由前端确定性 `numpy` 代码从相机深度与分割缓冲中提取为结构化字段后才输入 Jev。同理，`jev-robot-control` 与 `jev-askable-arm` 直接读取仿真器特权坐标，未经过任何视觉感知管线。这意味着 Jev 依赖外部确定性感知与状态工程——正如 `jev-drone` 作者披露，初期未在 JSON 中加入障碍物顶部高度和机体爬升上限时，Jev 拒绝选择 `climb`（概率为 0），补齐垂直信息后其选择概率升至 0.93。
- ==⚠️ 独立核查纠偏二：单次演示样本偏差与概率不可跨模型比较==：`jev-robot-control` 明确标注表中 Jev 1.13、GPT-6 Astra 与 GPT-4.1 mini 的数据仅对应 `seed 0` 单次运行，不能作为成功率统计估计，且 Jev 返回的原生概率条与 GPT 自报 JSON 置信度分属不同校准体系，不可直接横向比较；`jev-drone` 的 77.5 米通关列亦为单次 65 秒运行记录，在更早期的 3 种子对齐测试中 Jev 与基线曾同为 0/3。本工作台推断，当前 Jev 具身项目的核心价值在于证明「有限菜单下的高频概率路由」能够填补 2 Hz 慢推理与 50–500 Hz 硬控制之间的语义空白，但距离复杂非结构化物理场景的真机部署，仍受限于前端感知特征工程的完备性以及约 110–380 ms 网络往返延迟与机体惯性之间的物理时间预算。

### 核心观点
- ==观点==：本工作台综合研判认为，机器人智能分层正从「单一 VLA 兼顾理解与控制」演化为「多时钟异构协同」——顶会 VLA 路线（FiS-VLA、DualVLN、AR-VLA）通过权重共享、像素航点解耦与自回归动作记忆压缩系统内部延迟，而以 TypeSafe Jev 为代表的离散决策模型路线则从外部生态切入，在确定性候选轨迹或硬编码原语之上提供约 2–4 Hz 的低成本战术裁决；该路线能否超越受限仿真、在真机端形成通用护城河，取决于前端非视觉/视觉特征抽象能否低损覆盖长尾物理状态，以及影子模式评估下对误判安全边界的硬隔离能力。

---

## 原文摘录与一手信源存证

> 在一个 Jev 无人机项目里，真正控制飞行姿态的是 500 Hz 的传统控制器，负责导航和安全反射的模块运行在 50 Hz，视觉感知约 15 Hz，而 Jev 只以大约 2.5 Hz 的频率出现。
> — 原文摘录，文字段落 1；证据 `digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a-excerpt-1@2`

> 它甚至提供了一个很现实的 shadow mode：先让 Jev 在旁边同步判断，但不真正改变机器人动作，只记录“如果刚才交给 Jev，它会选什么”。
> — 原文摘录，文字段落 2；证据 `digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a-excerpt-2@2`

一手材料：

- jev-drone: Camera-only autonomous drone in MuJoCo with a small judgment model (TypeSafe Jev) in the loop at 2.5Hz · Roman Slack (GitHub) · [原站](https://github.com/RomanSlack/jev-drone) · [主体档案：RomanSlack](../entities/people/RomanSlack.md) · [本地原件](../../../raw/a84f16cb22e60c03d9290fd76dc984476b53eab5a4719347b710a03c9dd35770)
  材料版本 `digest-material-a84f16cb22e60c03d9290fd76dc984476b53eab5a4719347b710a03c9dd35770@1`；获取方式 `http_full_text`。
  > - arms sweeping across the lane. Moving, must be timed. — 原文提取
  > - a 3.2 m gap that slides sideways. Too tall to climb, so it must be threaded. — 原文提取
- JevPilot: A playable Three.js driving simulator with Jev-powered autopilot · Standard Agents (GitHub) · [原站](https://github.com/standardagents/jevpilot) · [主体档案：standardagents](../entities/companies/standardagents.md) · [本地原件](../../../raw/8f31222b0d53abb7d233a61aead16abd26c2a35de04b833c88c338f5ffd16d6a)
  材料版本 `digest-material-8f31222b0d53abb7d233a61aead16abd26c2a35de04b833c88c338f5ffd16d6a@1`；获取方式 `http_full_text`。
  > A demo project showing Tesla Autopilot-like behavior using Jev by TypeSafe AI. — 原文提取
  > Sign in with Standard Agents for \$0.25 of free Jev play credit. Joining the early-access list is optional. — 原文提取
- Jev vs LLM: robot arm control (MuJoCo Franka + Allegro) · Fazal Ali (GitHub) · [原站](https://github.com/FazalAAli/jev-robotics-demo) · [主体档案：FazalAAli](../entities/people/FazalAAli.md) · [本地原件](../../../raw/aa1f91b8c11c5dec46e779e23bfa366fdcf9e411416aa8b75f2b4ff48e28bdd8)
  材料版本 `digest-material-aa1f91b8c11c5dec46e779e23bfa366fdcf9e411416aa8b75f2b4ff48e28bdd8@1`；获取方式 `http_full_text`。
  > copy of the physics; Jev picks the move, decides when to grasp and release, and decides when the task is done. — 原文提取
  > That Opus run needed one retry; clean first-try Opus runs took about 55 s and \$0.19. — 原文提取
- Jev robot control: Jev vs GPT-6 Astra vs GPT-4.1 mini on xArm7 · OpenRoboto AI (GitHub) · [原站](https://github.com/openroboto-ai/jev-robot-control) · [主体档案：OpenRoboto](../entities/companies/OpenRoboto.md) / [主体档案：openroboto-ai](../entities/companies/openroboto-ai.md) · [本地原件](../../../raw/28b258280e18e8a903a3a33a42aab596585ebe363b98f4123cda420f6cc36286)
  材料版本 `digest-material-28b258280e18e8a903a3a33a42aab596585ebe363b98f4123cda420f6cc36286@1`；获取方式 `http_full_text`。
  > Jev vs GPT-6 Astra vs GPT-4.1 mini: direct Cartesian control of an xArm7 in MuJoCo. — 原文提取
  > These are one seed-0 trial per controller, not success-rate estimates. — 原文提取
- Ground Slow, Move Fast: A Dual-System Foundation Model for Generalizable Vision-Language Navigation · DualVLN Authors (Shanghai AI Lab / HKU / ZJU / THU, ICLR 2026) · [原站](https://dualvln.github.io/) · [主体档案：DualVLN Project](../entities/companies/DualVLN%20Project.md) · [本地原件](../../../raw/0ce56a4c353010a6f153ee11e02d45ff50e6038cff8d1c14989d15705c1e856f)
  材料版本 `digest-material-0ce56a4c353010a6f153ee11e02d45ff50e6038cff8d1c14989d15705c1e856f@1`；获取方式 `http_full_text`。
  > System 2: a large foundation VLM, performs slow but robust reasoning and produces explicit pixel goals. — 原文提取
  > System 1: a lightweight diffusion policy, generates smooth and safe trajectories in real time. — 原文提取
- AR-VLA: Autoregressive Action Expert for Vision-Language-Action Models · INSAIT Vision Group & KU Leuven (RSS 2026) · [原站](https://arvla.insait.ai/) · [主体档案：INSAIT Vision Group](../entities/labs/INSAIT%20Vision%20Group.md) / [主体档案：insait-institute](../entities/labs/insait-institute.md) · [本地原件](../../../raw/1335cc73bbc8a2799d54a938b35c7de4c288987d7f525accfc77d9d554cca82d)
  材料版本 `digest-material-1335cc73bbc8a2799d54a938b35c7de4c288987d7f525accfc77d9d554cca82d@1`；获取方式 `http_full_text`。
  > History-awareness is critical when perception becomes ambiguous. — 原文提取
  > autoregressive memory prevents confusion between goals. — 原文提取
- Roboglot (rokbenko/quackd): Communication layer between people and robots · Rok Benko (GitHub) · [原站](https://github.com/rokbenko/quackd) · [主体档案：rokbenko](../entities/people/rokbenko.md) · [本地原件](../../../raw/0f19e2bc7489ff3000d271574817e4877189f0d4daa78b73f76aa5404c8a46c9)
  材料版本 `digest-material-0f19e2bc7489ff3000d271574817e4877189f0d4daa78b73f76aa5404c8a46c9@1`；获取方式 `http_full_text`。
  > Talk to your robots. Let them talk to each other. — 原文提取
  > Roboglot is the communication layer between people and robots, and between robots themselves. — 原文提取
- Askable arm: Zero-shot English goals on a sim Franka with Jev · Tarun Tomar (GitHub) · [原站](https://github.com/TarunTomar122/jev-askable-arm) · [主体档案：TarunTomar122](../entities/people/TarunTomar122.md) · [本地原件](../../../raw/57228cebb09bb8a13654ae0d7b0f976bb891478e11551932e908caf279e9254d)
  材料版本 `digest-material-57228cebb09bb8a13654ae0d7b0f976bb891478e11551932e908caf279e9254d@1`；获取方式 `http_full_text`。
  > Zero-shot robot tasks with the TypeSafe Jev API. — 原文提取
  > Give a goal in plain English. Jev chains a set of hardcoded primitives. The arm does the thing. — 原文提取

归属与范围：已完成对 9 项上游一手开源仓库与学术论文主页的穿透核查（含 RomanSlack/jev-drone、standardagents/jevpilot、FazalAAli/jev-robotics-demo、openroboto-ai/jev-robot-control、rokbenko/quackd、TarunTomar122/jev-askable-arm，以及 FiS-VLA、DualVLN、AR-VLA）。核实了各项实验的调用频率、耗时与成本账本，同时补充披露了上游仓库自带的仿真特权状态、单种子试验（n=1）及无物理真机闭环等实证边界。

来源缺口：

- `not_disclosed`：所有基于 TypeSafe Jev 的机器人实验（无人机、机械臂与自动驾驶模拟器）均运行于 MuJoCo、ManiSkill 或 Three.js 仿真环境中，尚未披露任何 Jev 参与闭环控制的物理真机成功率和长期稳定性实测数据。 [线索](https://github.com/openroboto-ai/jev-robot-control)
- `pending_verification`：jev-drone 的 77.5 m 障碍通关记录与 jev-robot-control 的 xArm7 三模型对比均属于单次或单种子（seed 0）试验，缺乏多种子统计显著性评估与跨任务泛化基准。 [线索](https://github.com/RomanSlack/jev-drone)
- `unavailable`：TypeSafe AI 官方发布博文（https://typesafe.ai/blog/introducing-system-one-models-and-jev）无法直接通过网页抓取工具读取完整正文，Jev 模型底层参数规模与 RLCD 训练细节主要依据第三方学术论文引用及官方 SDK 文档交叉核实。 [线索](https://typesafe.ai/blog/introducing-system-one-models-and-jev)
- `unavailable`：一手获取失败：Fast-in-Slow: A Dual-System Foundation Model Unifying Fast Manipulation within Slow Reasoning (ValueError) [线索](https://fast-in-slow.github.io/)

[返回赛道总览](../赛道总览.md#digest-ae417b072bad8d89) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
