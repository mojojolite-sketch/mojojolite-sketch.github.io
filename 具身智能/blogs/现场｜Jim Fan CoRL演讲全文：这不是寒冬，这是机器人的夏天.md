---
title: "Jim Fan CoRL 2026 主题演讲：System 1/2 解耦与 NVIDIA 具身全栈开源"
type: blog_digest
sector: "具身智能"
source: "NVIDIA GEAR Lab"
published_at: "2026-11-10"
raw_sha256: "dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e"
material_version: "digest-material-dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e@1"
origin_url: "https://research.nvidia.com/labs/gear/gr00t-2"
trigger_source: "具身纪元"
trigger_url: "https://mp.weixin.qq.com/s/vFEQRvXIvkXicYfOvDuEOQ"
trigger_title: "现场｜Jim Fan CoRL演讲全文：这不是寒冬，这是机器人的夏天"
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
# Jim Fan CoRL 2026 主题演讲：System 1/2 解耦与 NVIDIA 具身全栈开源

2026-11-10 · NVIDIA GEAR Lab · 有来源缺口

[本地原件归档](../../../raw/dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e) · 固定材料版本 `digest-material-dcf1a61cf276bc59592930e8e352624dce835424bae4b997eaf1bba2f31a463e@1` · [一手原站](https://research.nvidia.com/labs/gear/gr00t-2) · [触发线索（具身纪元）](https://mp.weixin.qq.com/s/vFEQRvXIvkXicYfOvDuEOQ)

> [!IMPORTANT]
> 用户关注点（TG）：有趣有趣，Jim fan的露面频率越来越高了：下来，GR00T 2 不只是一个模型检查点。我们正在模糊 System 1 和 System 2 的边界，我们把这称为“统一认知”。看一个指令的例子：按可回收物、厨余垃圾，以及其他复杂标准，对垃圾进行分类。Astra 理解场景中的语义，并直接在画面上绘制引导信息。我们把这个新接口称为 WAM API。GR00T 原生支持这种视觉引导。这样一来，我们就能把推理部分分离出来。

## 观点

- 观点：Jim Fan 在 CoRL 2026 将具身智能拆解为 GR00T 2 世界动作模型（System 1）与 Astra 规划器（System 2）的 API 级解耦架构，并以全栈开源与硬件图纸下放锚定 NVIDIA 机器人事实标准。
- 定义：NVIDIA GEAR 实验室负责人 Jim Fan 的大会主题演讲，系统阐述 System 1/2 交互接口、Cross-Adapt 跨形态迁移、双芯片端侧部署及 2026 年底至 2027 年初的开源交付排期。
- 背景与归属：2026-11-10 CoRL 2026 主题演讲；Jim Fan 代表 NVIDIA 机器人生态布道，公开免费模型、仿真器与采集图纸旨在扩大开发者装机并拉动 Jetson 与数据中心算力消耗。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · GR00T 2 联合视频—动作架构（NVIDIA 官方项目页静态图；官方资料补充）](assets/auto_web_dcf1a61c_fig1.webp)
![触发稿配图 · 推理智能体与 GR00T 2 的运行时架构（NVIDIA 白皮书图 6；裁取原图）](assets/auto_web_dcf1a61c_fig3.webp)
![触发稿配图 · Turbo 与 SONIC 的三级控制结构（NVIDIA 白皮书图 9；裁取原图）](assets/auto_web_dcf1a61c_fig2.webp)
<!-- primary-visual-gallery:end -->

## System 1/2 解耦接口与端侧双芯片协同

1. 三类解耦控制协议：System 1 由 2B 参数 GR00T 2 WAM 及空间 token 压缩至 1/4 的 Turbo 承担；System 2（Astra）经三套标准化接口介入——WAM API 负责视觉目标引导（visual steering），WAM Edit 支持本体感知级增量覆写与计数纠偏，ASPIRE 则通过无梯度 Code-as-Policy 恢复机制实现过夜装配接近 100% 的连续稳定性。
2. Cross-Adapt 与端侧真机演示：Cross-Adapt 涵盖四条低成本迁移路径（UMI 迁至 YAM、动捕手套用于盐水过滤与抛掷、1:1 DexUMI 外骨骼及单段人类视频经 RL 迁至真机）。现场演示覆盖数据中心内存条插拔（早期物理自我改进雏形）、1 小时示范学习的 UPS 面单粘贴及 3–5 分钟 20 余步盐水过滤；Unitree G1 采用双芯片端侧架构，由 Jetson Thor 运行 Turbo 输出 80 个动作 token，联动 Jetson Orin 以 50 Hz 运行 42M 参数 SONIC 全身控制。

## 2026–2027 全栈开源与商业边界

| 开源组件 | 角色与关键规格 | 交付时间窗口 |
| :--- | :--- | :--- |
| GR00T 2 / Turbo | 2B WAM 权重与 1/4 空间 token 加速版 | 2026 年 12 月 |
| SimFoundry 1.0 / 2.0 | 仿真数据生成与粒子/流体物理升级版 | 1.0 现已上线 / 2.0 2027 年初 |
| ASPIRE & Flora | 无梯度恢复框架；本地标注评测（成本约 Astra 1/125） | 随全栈同步开放 |
| Human-1M & 硬件图纸 | 首批 100,000 小时人类视频 + UMI / DexUMI 图纸 | 首批已上线 / 图纸随生态开放 |

## 交叉核查与口径边界

- 本工作台核查：演讲中提及的派对爆米花机每晚 \$20 ARR 系舞台调侃，不可作为商业化单价引用；Cross-Adapt 各子任务完整量化成功率及 SimFoundry 2.0 粒子求解器参数尚未披露，须待 2026 年 12 月权重与完整报告上线核验。
- 本工作台推断：借 Flora 将本地标注评测成本压低两个数量级并开放采集硬件图纸，意在把开发者数据飞轮锁定在 NVIDIA 仿真与端侧芯片栈内。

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
