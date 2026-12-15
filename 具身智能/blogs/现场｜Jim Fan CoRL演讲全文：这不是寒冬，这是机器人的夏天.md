---
title: "现场｜Jim Fan CoRL演讲全文：这不是寒冬，这是机器人的夏天"
type: blog_digest
sector: "具身智能"
source: "NVIDIA GEAR Lab"
published_at: "2026-11-10"
raw_sha256: "dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e"
material_version: "digest-material-dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e@1"
origin_url: "https://research.nvidia.com/labs/gear/gr00t-2"
trigger_source: "具身纪元"
trigger_url: "https://mp.weixin.qq.com/s/vFEQRvXIvkXicYfOvDuEOQ"
user_comments: "有趣有趣，Jim fan的露面频率越来越高了：下来，GR00T 2 不只是一个模型检查点。我们正在模糊 System 1 和 System 2 的边界，我们把这称为“统一认知”。看一个指令的例子：按可回收物、厨余垃圾，以及其他复杂标准，对垃圾进行分类。Astra 理解场景中的语义，并直接在画面上绘制引导信息。我们把这个新接口称为 WAM API。GR00T 原生支持这种视觉引导。这样一来，我们就能把推理部分分离出来。"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8761
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "GR00T 2 + Astra 统一认知", "entity": "NVIDIA GEAR Lab", "mechanism": "采用 2B 参数 WAM 模型 GR00T 2（单次扩散联合解码未来视频帧与动作）作 System 1，由前沿推理模型 Astra 通过像素层涂鸦 WAM API、本体状态监控 WAM Edit 与代码恢复 ASPIRE 稀疏接管。", "metric_or_tradeoff": "避免百亿大模型高频控机瓶颈与纯文本坐标丢失，但在重度视觉遮挡或盲插场景下 2D 像素涂鸦引导可能失效。", "source_url": "https://mp.weixin.qq.com/s/vFEQRvXIvkXicYfOvDuEOQ"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Cross-Adapt (X-Adapt) + Human-1M", "entity": "NVIDIA GEAR Lab", "mechanism": "融合 UMI 无源夹爪、动捕手套、1:1 DexUMI 外骨骼及 SimFoundry 仿真合成四条源域数据管线，利用视频-动作联合预测微调 GR00T 2 实现跨本体新任务迁移。", "metric_or_tradeoff": "所谓零样本仅针对目标新任务，人体动捕与 UMI 仍依赖目标本体在其他任务上的数据以锚定运动学对应。", "source_url": "https://mp.weixin.qq.com/s/vFEQRvXIvkXicYfOvDuEOQ"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Jetson Thor + Jetson Orin 双芯架构", "entity": "NVIDIA", "mechanism": "机载上层 Jetson Thor 运行 GR00T 2 Turbo（空间视频 Token 压缩至 1/4，每次处理 80 个动作 token），下层 Jetson Orin 以 50 Hz 运行全身控制器 SONIC。", "metric_or_tradeoff": "相比 SOTA 取得两位数百分比提升，但像素级视频预测耗费大量算力且未披露 Cross-Adapt 绝对成功率。", "source_url": "https://mp.weixin.qq.com/s/vFEQRvXIvkXicYfOvDuEOQ"}]
---

<a id="digest-dcf1a61cf276bc59"></a>
# 现场｜Jim Fan CoRL演讲全文：这不是寒冬，这是机器人的夏天

2026-11-10 · NVIDIA GEAR Lab · 有来源缺口

[本地原件归档](../../../raw/dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e) · 固定材料版本 `digest-material-dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e@1` · [一手原站](https://research.nvidia.com/labs/gear/gr00t-2) · [触发线索（具身纪元）](https://mp.weixin.qq.com/s/vFEQRvXIvkXicYfOvDuEOQ)

> [!IMPORTANT]
> 用户关注点（TG）：有趣有趣，Jim fan的露面频率越来越高了：下来，GR00T 2 不只是一个模型检查点。我们正在模糊 System 1 和 System 2 的边界，我们把这称为“统一认知”。看一个指令的例子：按可回收物、厨余垃圾，以及其他复杂标准，对垃圾进行分类。Astra 理解场景中的语义，并直接在画面上绘制引导信息。我们把这个新接口称为 WAM API。GR00T 原生支持这种视觉引导。这样一来，我们就能把推理部分分离出来。

## 针对性追查与回应

### 定义、背景归属与实证边界

- ==GR00T 2 与 NVIDIA GEAR 全栈架构是什么（定义）==：面向通用机器人的 20 亿参数世界—动作模型（World-Action Model，简称 WAM）及配套开放技术栈，以单一扩散 Transformer 联合预测未来像素画面与动作序列作为本地高频执行的 System 1，再通过 WAM API、WAM Edit 与 ASPIRE 与前沿大模型 Astra（System 2）解耦协同，补齐推理泛化与实时物理控制之间的工程接口缺口。
- 背景与归属：核心发布方为 NVIDIA GEAR Lab（由联合负责人 Jim Fan 与 Yuke Zhu 领衔，[NVIDIA GEAR Lab 官方发布页](https://research.nvidia.com/labs/gear/gr00t-2)），核心演进内容出自 Jim Fan 于 2026 年 11 月 10 日发表的 CoRL 2026 Keynote 演讲。全栈组件中的全身运控模块 SONIC（42M 参数）系该实验室既往自研基座。
- 实证与边界：实机演示覆盖单小时示范训练的 UPS 剪贴扫描标签、超 3 至 5 分钟且含 20 余步的粗盐过滤长时程操作、基于 UMI/DexUMI/动捕手套与仿真的 Cross-Adapt 零样本新任务迁移，以及 Jetson Thor（GR00T 2 Turbo 每次处理 80 个动作 token）与 Jetson Orin（SONIC 以 50 Hz 运行）的双芯全身协同控制；本地部署数据标注套件 Flora 在同等性能下成本可降至 Astra 的约 1/125。边界在于，GR00T 2 与 Turbo 在 Cross-Adapt 基准中号称取得两位数提升，但具体测试任务集、分项成功率绝对值及 SimFoundry 2.0 粒子物理求解器参数尚未公布，需待 2026 年 12 月权重与完整技术报告开源后核验；此外 UMI 与人类动捕路径的零样本迁移针对目标机器人的未见任务，建立身体对应关系仍需该机器人的其他任务数据。

> 口径与利益披露：本材料基于 NVIDIA GEAR Lab 官方研究站点及 Jim Fan 在 CoRL 2026 学术会议主题演讲的一手发布内容；演讲者在展示商业化与科研生态时带有明确的 NVIDIA 技术栈推广动机，其中将派对爆米花摊收现调侃为约每晚 \$20 营收（ARR）属舞台幽默口径，不构成商业财务披露。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · GR00T 2 联合视频—动作架构（NVIDIA 官方项目页静态图；官方资料补充）](assets/auto_web_dcf1a61c_fig1.webp)
![触发稿配图 · 推理智能体与 GR00T 2 的运行时架构（NVIDIA 白皮书图 6；裁取原图）](assets/auto_web_dcf1a61c_fig3.webp)
![触发稿配图 · Turbo 与 SONIC 的三级控制结构（NVIDIA 白皮书图 9；裁取原图）](assets/auto_web_dcf1a61c_fig2.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

#### 1. 统一认知：System 1 与 System 2 的接口解耦
针对前沿推理模型（如 9 月 3 日发布的 Astra 与随后的 jev）抬高机器人任务理解上限却受限于延迟与云端带宽的矛盾，NVIDIA GEAR Lab 将 [GR00T 2](https://research.nvidia.com/labs/gear/gr00t-2) 定位为可在端侧高速运行的物理技能底座，并通过三类接口模糊 System 1 与 System 2 边界：
- WAM 联合生成底座：GR00T 2 拥有 20 亿参数，接收语言指令、多视角相机画面与机器人本体状态，在一次扩散过程中联合解码动作与未来像素帧（机器人在像素空间预测接下来几帧画面再据此行动）。针对高频动作执行优化的 GR00T 2 Turbo 将空间视频 token 数量缩减至四分之一，在维持动作质量的同时显著降低延迟。
- WAM API（视觉引导分离推理）：针对按可回收物、厨余垃圾等复杂标准分类或汉诺塔递归规划任务，Astra 在上游完成语义与逻辑推理后直接在相机画面绘制视觉引导标记，GR00T 2 原生支持该视觉输入并专注底层物理执行，从而把高阶认知工作彻底从 20 亿参数动作模型中分离出去，同时保留失败恢复与结果校验链路。
- WAM Edit（本体感知与动作增量介入）：Astra 实时观测相机画面并监控本体感知状态，仅在必要节点施加增量修正。化学实验演示中，当 System 1 模型易在重复动作中丢失计数进度时，WAM Edit 在完成指定的两次蘸取后及时介入刹停，并连接显微镜接口指示机械手微调对焦角度。
- ASPIRE（无梯度代码空间协同框架）：将 GR00T 2 原生策略与代码即策略（code-as-policy）结合作为运行时安全护栏与错误恢复引擎。团队先在仿真中让 Astra 于代码空间完成探索与无梯度技能积累，再将 GR00T 2 纳入技能库协同执行真实世界任务；在装配机翼装反或零件被随机打翻的测试中，ASPIRE 触发恢复例程交还控制权，整夜持续运行的组装任务稳健性接近 100%。

#### 2. Cross-Adapt 跨域适配与多路数据 Pipeline
Cross-Adapt（论文中称为 X-Adapt）通过联合预测未来视频与动作序列建立跨本体经验映射，使易采集的外部示范迁移至目标机器人：
- 夹爪与动捕迁移：通过手持 UMI 夹爪采集长时程装配示范并仅用该数据微调 GR00T 2 检查点，即可零样本迁移至外观差异显著的 YAM 夹爪完成端到端装配；人类动作捕捉手套则用于采集粗盐过滤（放置滤纸、润湿、倾倒盐水）及高动态抛掷动作（解决遥操作难以采集的难题）。此类路径的零样本指目标机器人上的新任务，身体运动学与动作空间对齐仍依赖目标机器人的已有任务数据。
- DexUMI 可穿戴外骨骼：专为灵巧手设计，具备与匹配机械手一比一的机械映射结构，可直接记录切香蕉、扭转等精细接触动作，依靠视频训练跨越外骨骼与真实机械手的外观视觉差异；若迁移至其他结构的手型仍需额外转换。
- 仿真强化学习独立路径：遵循人类视频 → 场景与运动重建 → 仿真强化学习（RL）+ 域随机化生成带扰动合成数据 → 微调 GR00T 2 → 真实机器人部署的 Pipeline，支持全身移动与操作向真实世界的零样本迁移。

#### 3. 端侧双芯运控与长时程实机边界
在全自主、一倍速、无剪辑的实机验证中，NVIDIA GEAR Lab 展示了高难度接触与长时程任务能力及硬件部署形态：
- 长时程与高频反应演示：包括数据中心自主更换内存条（Jim Fan 称之为物理世界递归自我改进 RSI 的初步尝试）、仅用 1 小时示范数据训练的 UPS 门店剪裁并剥贴扫描快递标签，以及超过 3 至 5 分钟、涵盖 20 多个步骤的粗盐过滤化学实验与自清理流程（解决每步局部误差向后累积的痛点），并演示了无法依赖遥操作的高频实时动态操作。
- Turbo + SONIC 三级控制架构：在实验室与咖啡馆清洁、派对爆米花售卖等全身移动操作（loco-manipulation）场景中，机器人搭载两枚端侧计算模组协同运行——GR00T 2 Turbo 部署于 Jetson Thor，每次处理 80 个动作 token；全身控制器 SONIC 部署于 Jetson Orin，以 50 Hz 频率执行高频全身运控。

#### 4. 全栈开源计划与生态组件
为推动物理 AGI 开发脱离少数精英团队与封闭网络（免受会议现场 Wi-Fi 波动制约），[NVIDIA GEAR Lab](https://research.nvidia.com/labs/gear/gr00t-2) 宣布开放覆盖模型、仿真、智能体、数据标注、数据集与硬件图纸的完整技术栈：
- 模型与方法：GR00T 2 与 Turbo 权重及 Cross-Adapt 方法计划于 2026 年 12 月开源。
- 仿真与智能体：SimFoundry（带物理验证的 real-to-sim 引擎，支持粒子物理与关节化物体，可由 Astra 辅助搭建环境）1.0 版本发布当日可用，2.0 版本计划于 2027 年初推出；ASPIRE 智能体执行框架同步开源以支持无梯度持续技能积累。
- 标注、数据与硬件：开放数据整理套件 Flora（含描述性标注、auto-evals 自动评估与奖励函数，本地部署在同等性能下成本约为 Astra 的 1/125）；启动 Human-1M 高质量内部训练数据开源计划，首批开放 10 万小时数据；公开 UMI、DexUMI 等采集硬件的全部设计图纸以支持开发者自行制造。

### 横向对比

| 核心组件 | 定位层级 | 关键技术机制 | 关键指标 / 运行参数 | 开放节奏与已知边界 |
| :--- | :--- | :--- | :--- | :--- |
| GR00T 2 | 通用世界—动作模型 (System 1) | 单一扩散 Transformer 联合预测未来像素与动作序列 | 20 亿参数；UPS 标签任务仅需 1 小时示范；长程任务超 3–5 分钟、20+ 步 | 2026 年 12 月开源权重；Cross-Adapt 分项成功率绝对值未披露 |
| GR00T 2 Turbo | 高效端侧动作策略 | 压缩空间视频 token 数量并衔接全身控制器 | 空间视频 token 减至 1/4；运行于 Jetson Thor（每次 80 个动作 token） | 2026 年 12 月开源；需配合 Jetson Orin 上的 50 Hz SONIC 完成全身控制 |
| WAM API / WAM Edit / ASPIRE | 统一认知协同接口 (System 2 ↔ 1) | 画面绘制视觉引导、本体感知增量修正、代码与原生策略切换 | ASPIRE 整夜装配纠错稳健性接近 100%；实现无梯度持续学习 | 依赖上游大模型（如 Astra）提供语义推理，ASPIRE 将开源 |
| Cross-Adapt (X-Adapt) | 跨域经验迁移管线 | UMI / 动捕 / 1:1 DexUMI 外骨骼 / 仿真 RL 域随机化 | 号称相对既往基线取得两位数提升；部分硬件图纸支持车库自制 | 目标机器人新任务零样本仍需同本体其他任务建立对应，跨手型需转换 |
| Flora / SimFoundry / Human-1M | 数据整理、仿真与训练基建 | 自动标注与奖励评估、粒子/关节化物理 real-to-sim、人类轨迹库 | Flora 本地部署成本约为 Astra 的 1/125；Human-1M 首批开放 10 万小时 | SimFoundry 1.0 已可用，2.0 粒子物理求解细节待 2027 年初公布 |

### 观点

- ==观点==：本工作台推断，NVIDIA GEAR Lab 在此次 CoRL 2026 发布中的核心工程动作，是通过 WAM API、WAM Edit 与 ASPIRE 把高昂的云端多模态推理（System 2）与高频本地执行的物理技能模型（System 1）标准化解耦，再用全栈开源（GR00T 2 权重、Human-1M 首批 10 万小时数据、Flora、SimFoundry 及 UMI/DexUMI 硬件图纸）把具身数据采集与策略训练门槛压低至个人开发者可承受范围；在基础模型能力快速商品化的背景下，NVIDIA 正借助开放的软件与数据基础设施加速推进端侧 Jetson Thor/Orin 与数据中心 GPU 算力的双端绑定。

---

## 原文摘录与一手信源存证

> Jim Fan宣布新模型发布，GR00T 2 是面向通用机器人的世界—动作模型（World-Action Model，WAM）。 它接收语言指令、多视角相机画面和机器人状态，通过同一个扩散 Transformer 联合预测未来画面与动作序列，把“世界将如何变化”和“机器人应如何行动”一起学习。
> — 原文摘录，文字段落 1；证据 `digest-material-dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e-excerpt-1@1`

> Jim 用“悲伤的五个阶段”回应 Astra 对机器人研究的冲击，最后转向“庆祝”：前沿推理模型提高了机器人理解任务、编写程序、监督执行和处理失败的能力，也降低了开发门槛。这让 System 1 的要求更明确： 快速、反应敏捷、能够本地运行；通过演示容易教会，通过推理容易引导。 GR00T 2 要成为这样的物理技能模型。Astra 可以通过视觉目标引导它，通过 WAM Edit 介入执行，再借助 ASPIRE 组合技能与恢复错误。
> — 原文摘录，文字段落 2；证据 `digest-material-dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e-excerpt-2@1`

一手材料：

- NVIDIA GEAR Lab Official Site & GR00T / Flora / SimFoundry Research Releases · NVIDIA GEAR Lab / Jim Fan · [原站](https://research.nvidia.com/labs/gear/gr00t-2) · [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：Jim Fan](../entities/people/Jim%20Fan.md) · [本地原件](../../../raw/e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417)
  材料版本 `digest-material-e8b71a3de7c7aa50d6c424f4d6c54b0560e7f6855fd52d651c51aab56435f417@1`；获取方式 `notebooklm_indexed_text`。
  > Jim Fan宣布新模型发布，GR00T 2 是面向通用机器人的世界—动作模型（World-Action Model，WAM）。 它接收语言指令、多视角相机画面和机器人状态，通过同一个扩散 Transformer 联合预测未来画面与动作序列，把“世界将如何变化”和“机器人应如何行动”一起学习。 — 原文提取
  > Cross-Adapt 的重点，是让机器人执行它自己没有示范过的任务。 演讲展示了人体动捕、UMI 夹爪、DexUMI 外骨骼及仿真经验向机器人的迁移。论文将其称为 X-Adapt：联合预测未来视频与动作，为不同身体的经验建立联系。这里的“零样本”针对目标机器人上的新任务；人体动捕和 UMI 路径仍使用目标机器人的其他任务数据来建立身体对应。 — 原文提取

来源缺口：

- `not_disclosed`：GR00T 2 与 Turbo 在 Cross-Adapt 基准测试中“取得两位数提升”的具体测试任务集、分项成功率绝对值，以及 SimFoundry 2.0 粒子物理仿真的具体求解器参数，需待 2026 年 12 月权重与完整技术报告正式开源后核对。

[返回赛道总览](../赛道总览.md#digest-dcf1a61cf276bc59) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
