---
title: "认知成本降低74%，长程任务成功率达95%！腾讯具身智能最新成果Apexio-1.0发布"
type: blog_digest
sector: "具身智能"
source: "Tencent Robotics X · 福田实验室 · 腾讯混元团队（Hy-Embodied-Apexio-1.0 技术报告与开源仓库）"
published_at: "2026-12-03"
raw_sha256: "10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5"
material_version: "digest-material-10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5@1"
origin_url: "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/9IRi4DBDjbGExeH_OBVJZw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.957
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Hy-Embodied-Apexio-1.0", "entity": "Tencent Robotics X", "mechanism": "On-Demand 认知层（Trigger Router + Sys2 + Sys1 32 个 register tokens 缓存目标表征）与常驻 ≥15 Hz PerAction MoT 核心异步解耦", "metric_or_tradeoff": "动作延迟 7.8–28.1 ms（RTX 5090 D v2），Sys2 输入 token 较 5 s 轮询降低 74%，1.0 版未实现原生 100 Hz 反射执行层", "source_url": "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Hy-Embodied-Apexio-1.0 Prediction Expert", "entity": "Tencent Robotics X", "mechanism": "block-attention mask 强制目标隔离的 Prediction Expert 复用感知 KV cache，以 1 步流匹配预测 1.0 s 末端视觉与本体轨迹并由 Event Trigger 上报异常", "metric_or_tradeoff": "95% 待机唤醒准确率与 100% 事件召回率，预测分支仅增 2.3–7.4 ms 非阻塞开销，缺失触力觉预训练致擦拭接触易误触发", "source_url": "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Hy-Embodied-Apexio-1.0 跨本体预训练语料", "entity": "Tencent Robotics X", "mechanism": "17 源 2,934,783 轨迹经 29 条 Data Doctor 规则清洗为 30,585 有效小时（69.1% 人类 UMI + 21.2% 真机 + 9.7% 仿真），映射至 15 Hz pose100 槽位", "metric_or_tradeoff": "√小时采样重平衡为 44.0% UMI / 35.7% 真机 / 20.3% 仿真，RoboTwin C2R 随 3k→20k 小时单调提升至 27.0%", "source_url": "https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf"}]
---

<a id="digest-10a84df15ea4e551"></a>
# 认知成本降低74%，长程任务成功率达95%！腾讯具身智能最新成果Apexio-1.0发布

2026-12-03 · Tencent Robotics X · 福田实验室 · 腾讯混元团队（Hy-Embodied-Apexio-1.0 技术报告与开源仓库） · 有来源缺口

[本地原件归档](../../../raw/10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5) · 固定材料版本 `digest-material-10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5@1` · [一手原站](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0) · [触发线索（量子位）](https://mp.weixin.qq.com/s/9IRi4DBDjbGExeH_OBVJZw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Hy-Embodied-Apexio-1.0 是什么（核心定义）==：面向开放环境连续交互运行的分层具身智能体架构与开源模型族（Always-on Perceptual Embodied X-agent for Interactive Operations，简称 Apexio）。核心工程设计是将按需介入（On-Demand）的快慢认知层（Cognition-Sys2 与 Cognition-Sys1）解耦置于 15 Hz 控制环之外，使常驻感知行动核心（PerAction）在同一隐空间混合 Transformer（MoT）主干内同步完成目标盲感知、基于 64 个确定性意图查询的动作生成，以及目标隔离的 1 步物理后果预测，仅在预测偏差超阈值或子目标接近完成时经 Event Trigger 按需唤醒高层认知。
- 背景与归属：由腾讯旗下 Tencent Robotics X、福田实验室（Futian Laboratory）与腾讯混元团队（Tencent Hy Team）于 2026 年 12 月 3 日联合开源发布，项目总监督为张正友（Zhengyou Zhang），项目负责人为 Weijie Zhou 与 He Zhang，核心贡献者包括 Yuyang Zhang、Zibo Zhang、Chengwei Zhu、Yufei Huang 与 Zeyu Huang。真机参考验证平台采用智元机器人 AgiBot G2 轮式双臂人形本体，代码与 PerAction 权重采用 Apache-2.0 许可，派生自 HY-Embodied-0.5 的 Sys1 权重同时受 Tencent HY Community License 约束。
- 核心实证与边界：在茶水间真机长程评测 Tea-room-Dynamic 中，标准 4 轮（n = 20）达到 95%（19/20）任务成功率，较每 5 秒轮询基线将 Cognition-Sys2 每分钟输入 token 降低 74%（18,294 vs 71,585）、调用频率降低 74%（2.96 vs 11.32 次/分），待机唤醒准确率达 95%、事件召回率 100%（轮询基线最高 57%）；在 3 次 30 分钟 12 轮不清空记忆连续运行中取得 100%（3/3）全通过（固定轮询 2/3、Harness VLA 1/3）。在 RTX 5090 D v2（bf16、batch 1、4 步去噪）上，nano / s / m 三档纯前向动作延迟分别为 7.8 ms / 17.5 ms / 28.1 ms（含 1 步后果预测闭环为 9.7 ms / 20.6 ms / 34.9 ms）。在 RoboTwin 2.0（50 项双臂任务 clean-only 协议）上，m 档不配 Sys2 即取得 87.4% C2C 与 57.8% C2R（均值 72.6%），叠加开局生成式图像去干扰 Sys2（gemini-nano-banana-2.1）后 C2R 升至 71.3%、均值达 79.4%。边界方面：1) Tea-room-Dynamic 的两条基线采用微调 π0.5 执行底层技能而 Apexio 使用自研 PerAction，任务成功率混杂了执行器差异，且长程导航在进入距目标 0.3 m / 0.5 m 容差后交由脚本对齐接管；2) 独立真机单技能测试中，Apexio 双臂三项操作均值为 83.3%（领先 π0.5 的 66.7% 达 16.6 个百分点），但严格终端公差（平面误差 <= 20 cm、航向 <= 10 度）下的独立导航均值仅 42.5%（Move to home 仅 5.0%），落后于 π0.5（60.0%）与 LaWAM（46.7%）；3) 蓝图中的原生 100 Hz 反射执行层（Execution）与 Reflex Trigger、学习型 Trigger Router、以及预训练阶段的触觉/力觉模态在 1.0 版均未实现。

> 口径与利益披露：本文全部架构细节、消融对照与实验指标直接核验自官方 34 页技术报告 PDF、GitHub 开源仓库中英文 README 与 Hugging Face 官方模型卡（arXiv 编号与 Tairos 独立技术正文尚待上线）。项目由腾讯研发团队自主发布并开源，连续运行场景仅覆盖单一茶水间且依赖自然异常发生，尚无第三方独立复现报告。

<!-- primary-visual-gallery:begin -->
![原站图表 · Hy-Embodied-Apexio-1.0 architecture: On-Demand Cognition (Sys2 & Sys1) above the Always…](assets/auto_web_10a84df1_fig1.webp)
![原站图表 · Task success rates on the RoboTwin 2.0 Co-train benchmark: Hy-Embodied-Apexio-1.0 agains…](assets/auto_web_10a84df1_fig2.webp)
<!-- primary-visual-gallery:end -->

### 核心机制与关键数据

![认知成本降低74%，长程任务成功率达95%！腾讯具身智能最新成…：任务成功率 (%)对比](assets/auto_10a84df1_bar.svg)

#### 1. 分层三时标解耦与按需认知接口（Cognition-Sys2 / Trigger Router / Cognition-Sys1）

Apexio 在架构蓝图上划分为按需认知层（Cognition）、常驻感知行动层（PerAction，>= 15 Hz）与反射执行层（Execution，>= 100 Hz），遵循心理学双系统理论 [1] 与有限算力下的资源理性原则 [2] 组织自上而下的目标委派（Extrinsic Goals 外部任务与 Intrinsic Goals 待机节能等内在需求）与自下而上的异常升级：

- Trigger Router 前端分流：在 Hy-Embodied-Apexio-1.0 中实例化为轻量状态机（学习型路由留待后续版本），将常规单步技能指令直达 Cognition-Sys1，将长程任务与运行期 Event Trigger 异常连同多视角关键帧与触发原因打包为 Event Context 路由至 Cognition-Sys2。
- Cognition-Sys2 慢思考网关：真机试验接入低推理挡位的 GPT-6 Astra，仅在任务初始与异常/阶段完成唤醒时运行，结合共享记忆与技能库决定继续、暂停、恢复、下发新语言子目标或切回待机（Standby）。网关兼容任意 OpenAI 接口 VLM 或 Agent 框架（仓库提供 DeepSeek Harness 集成示例）。
- Cognition-Sys1 环外缓存表征：默认采用可联合训练的具身视觉语言模型 HY-Embodied-0.5（32 层 MoT-2B 变体，总参数 4B、激活 2.2B），在序列末端附加 32 个可学习 register tokens 对多视角图像与语言子目标联合注意，并将 6 个均匀分布层（0-based 索引 6、11、16、21、26、31）隐藏状态线性融合为缓存目标表征 Gt。Gt 仅在子目标切换时在控制环外计算一次并全程缓存复用，训练时仅取片段前 2 s 内早期帧编码，从而把高频视觉跟踪完全交给 PerAction，使语义模型扩容对控制环延迟零影响。

| Cognition-Sys1 编码器 | 类型与参数量 | 联合训练 | 读取方式 | 指令交换 L1 比 | 颜色属性敏感度 Δa_color | RoboTwin C2C (%) | RoboTwin C2R (%) | 较锚点 ΔC2R (pp) |
|---|---|---|---|---|---|---|---|---|
| UMT5-small-trim32k | 纯文本 35M | 否 | Query Pool | 1.11x | 0.086 | 83.7 | 25.8 | — |
| UMT5-small-trim32k | 纯文本 35M | 是 | Query Pool | 1.07x | 0.086 | 83.0 | 28.2 | +2.4 |
| Qwen3.5-0.8B | VLM 0.85B | 否 | Query Pool | 1.08x | 0.076 | 81.4 | 23.2 | -2.6 |
| Qwen3.5-0.8B | VLM 0.85B | 是 | Query Pool | 1.19x | 0.144 | 85.2 | 29.0 | +3.2 |
| Qwen3.5-0.8B | VLM 0.85B | 是 | 32 Register | 1.29x | 0.293 | 85.3 | 42.0 | +16.2 |
| HY-Embodied-0.5 | 具身 VLM 4B | 是 | 32 Register | 1.39x | 0.249 | 79.9 | 46.2 | +20.4 |

*注：上表来自技术报告 Table 5（s 档 10k 小时预训练 PerAction，50 任务 × 25 集，全部变体控制在相同的 17.5 ms 动作延迟与 20.6 ms 完整闭环延迟）。*

#### 2. 目标隔离的 PerAction MoT 核心与意图查询瓶颈

PerAction 核心在单一隐空间 MoT 主干内按 6 段序列块（Ot, Gt, Q, Aτ_t, At, Oτ_{t+H}）组织三个专家（各专家保留独立的 rank-128 adaLN、QKV/输出投影与 SwiGLU FFN，共享多头自注意力；FFN 倍率固定为 4 / 6 / 2 以将算力倾向动作生成）：

- Perception Expert（目标盲共享感知）：使用冻结 DINOv3（nano 用 ViT-B/16，s/m 用 ViT-L/16）编码 192 × 256 三路 RGB（头部 192 token，左右腕部经非对称 2 × 2 压缩各占 48 token，合计 288 视觉 token）与当前本体状态（Exteroception 与 Proprioception），经多层校准后生成不依赖任何目标的每层 KV cache。
- Action Expert（目标条件化动作与 64 个意图查询）：读取共享感知 KV cache、缓存目标 Gt 与 64 个确定性可学习 intent queries（Q），通过 4 步条件流匹配生成 H = 15 步（1.0 s 时域）动作块，并输出 21-bin 子目标进度估计 ρ̂_t。技术报告 Table 7 消融验证：若直接用双向 patch 流协同去噪未来图像，策略会重度依赖推理期失真想象画面，测试时置零未来 patch 会令 C2C 暴跌 40.0 个百分点（83.8% → 43.8%）；改用仅在训练期由空间交叉注意力 Query Decoder 监督视觉残差 v_{t+H} - v_t、推理期直接丢弃解码器的 64 个确定性意图查询后，彻底消除曝光偏差，将 C2R 从 33.5% 拉升 12.0 个百分点至 45.5%（z = +6.9）。
- Prediction Expert（目标隔离的后果预测）：注意力掩码严格禁止预测分支（块 4–5）回看目标与动作分支（块 1–3），在 533 个真机窗口的反事实检测中修改 Gt 带来的输出差异严格为 0.0（而真实动作 a_real 在 94.6% 窗口的视觉余弦误差与 99.6% 窗口的运动学 MSE 均低于 SE(3) 反转动作 a_rev，导航状态 MSE 相差最高达 99 倍）。推理时采用两阶段非阻塞执行：Stage 1 优先完成感知与动作下发（待机时由控制层覆盖为静止保持动作 a = 0），Stage 2 在关键路径之外复用感知 KV cache 以 1 步流去噪预测未来 15 步本体轨迹与末端视觉特征，经实证 co-training 预测损失对动作准确率无统计显著惩罚（C2C/C2R 变动 -1.8 pp，落在随机种子波动内）。

| 模型 / 档位 | MoT 规格 (D × L) | 视觉编码器 | PerAction 参数量 | 4 步动作延迟 (ms) | 完整闭环 +1 步预测 (ms) | 编译模式 (RTX 5090 D v2, bf16) |
|---|---|---|---|---|---|---|
| Hy-Embodied-Apexio-1.0 (nano) | 768 × 16 (12 头) | DINOv3 ViT-B/16 | 0.47B | 7.8 | 9.7 | 分阶段 CUDA 图 |
| Hy-Embodied-Apexio-1.0 (s) | 1024 × 28 (16 头) | DINOv3 ViT-L/16 | 1.46B | 17.5 | 20.6 | 分阶段 CUDA 图 |
| Hy-Embodied-Apexio-1.0 (m) | 1664 × 28 (26 头) | DINOv3 ViT-L/16 | 3.26B | 28.1 | 34.9 | 分阶段 CUDA 图 |
| LaWAM (WAM 基线) | — | — | — | 39.5 | — | 局部编译 |
| π0.5 (VLA 基线) | — | — | — | 44.0 | — | 全图编译 |
| LingBot-VLA 2.0 (VLA 基线) | — | — | — | 63.4 | — | 全图编译 |
| GR00T N1.7 (VLA 基线) | — | — | — | 67.2 | — | 全图编译 |
| Fast-WAM (WAM 基线) | — | — | — | 398.6 | — | 去噪图 |
| System-2-as-Policy (GPT-6 Astra + π0.5) | — | — | — | 3,268–5,917 | — | 全图 + API |

#### 3. 30.6k 有效小时跨本体预训练与 100 维统一槽位

从零初始化的 PerAction 核心依托 17 个数据源、2,934,783 条轨迹从头预训练，统一重采样至 15 Hz 并映射至 100 维全身状态-动作槽位（pose100，含双臂、末端位姿相对增量、夹爪、灵巧手、躯干、头部与移动底盘，配合每维 ±5σ 软尾 z-score 归一化与活跃 DoF 掩码）。全部原始 40,448 小时数据经 29 条 Data Doctor 规则过滤与非静止片段裁切（任意 1.0 s 窗口静止帧不超 50%），清洗 12.1M 条指令后保留 30,585 有效小时：

- 人类第一视角 UMI 数据（21,132 有效小时，占比 69.1%）：包括 DAS Ego-Finger（8,176 h）、自采 UMI（8,249 h）与 RealOmni-Open（4,707 h）。
- 真实机器人轨迹（6,486 有效小时，占比 21.2%）：包括 ABC-130K（2,976 h）、AgiBot World Beta（1,869 h）、MolmoAct2-BimanualYAM（542 h）、自采 X-Trainer v1（486 h）、Galaxea Open-World（308 h）、GM-100（158 h）、RoboCOIN（76 h）与 X-Trainer v0（71 h）。
- 物理仿真合成数据（2,968 有效小时，占比 9.7%）：包括 InternData-A1 四个构型（合计 2,941 h）、RoboDojo（19 h）与 RoboTwin 2.0 clean 训练集（8 h，仅含 50 任务各 50 条干净演示）。
- 按 √小时 重平衡后的实际采样比例为 44.0% 人类 UMI、35.7% 真机与 20.3% 仿真。在 s 档固定 UMT5 消融中，机器人数据从 3k → 5k → 10k 小时单调推升 RoboTwin C2C（75.8% → 79.6% → 83.7%）与 C2R（11.8% → 20.6% → 25.8%），叠加 10k 小时 UMI 达 85.0% C2C / 27.0% C2R；而跳过 Stage 1 预训练会令 VLM 条件下的 C2R 暴跌 36.7 个百分点至 10.5%。

#### 4. 长程连续运行、仿真与真机实验结果

在 Tea-room-Dynamic 真机连续运行（2 次路过负样本 + 1 次倒水放杯擦拭清洁 + 1 次巡检，共享 GPT-6 Astra 低推理档与 6 选 2 干扰技能库）中，Event Trigger 凭借自适应滑动分位数待机阈值与执行期固定偏差阈值，驱动了全部 580 次 Sys2 唤醒中的 76%（其中后果偏差占 91%、子目标进度占 9%，其余为导航到达 14%、跟进复查 6% 与初始下发 3%），全场景 122 次人员进出实现 100% 召回（中位延迟 0.1 s）与 95% 存在准确率，并促成 4 次旁观者靠近安全暂停决策：

| 长程评测设置与架构 | 任务成功率 (%) | 平均通过轮数 | 决策 F1 (%) | Sys2 调用 (/min) | 待机调用 (/min) | Sys2 输入 Token (/min) |
|---|---|---|---|---|---|---|
| 标准 4 轮：Hy-Embodied-Apexio-1.0 | 95 (19/20) | 3.95 / 4 | 100 | 2.96 | 3.20 | 18,294 |
| 标准 4 轮：Fixed-period agent (5 s · π0.5) | 95 (19/20) | 3.95 / 4 | 100 | 11.32 | 11.93 | 71,585 |
| 标准 4 轮：Harness VLA (技能边界+5 s · π0.5) | 80 (16/20) | 3.60 / 4 | 97 | 6.94 | 11.24 | 44,595 |
| 30 分钟 12 轮：Hy-Embodied-Apexio-1.0 | 100 (3/3) | 12.00 / 12 | 100 | 2.50 | 3.60 | 15,325 |
| 30 分钟 12 轮：Fixed-period agent (5 s · π0.5) | 67 (2/3) | 9.00 / 12 | 100 | 11.39 | 11.98 | 72,565 |
| 30 分钟 12 轮：Harness VLA (技能边界+5 s · π0.5) | 33 (1/3) | 11.00 / 12 | 100 | 6.96 | 11.15 | 44,796 |

在 RoboTwin 2.0 50 项双臂任务（clean-only 协议，Table 6）与 AgiBot G2 真机单技能（每技能 40 次含昼夜各 20 次及位姿扰动）评测中：

- RoboTwin 2.0 仿真基准对比：Apexio (m) 无 Sys2 达 87.4% C2C / 57.8% C2R / 72.6% 均值，超过 OpenWAM-α（89.4% / 48.7% / 69.0%）、UniWAM（75.1% / 67.6% / 71.4%）、Qwen-RobotManip（73.2% / 62.6% / 67.9%）、GigaBrain-0.7（66.8% / 67.9% / 67.4%）、π0.5（70.7% / 46.0% / 58.4%）、ABot-M0（57.4% / 30.4% / 43.9%）、Xiaomi-Robotics-0（62.9% / 18.2% / 40.6%）与 GR00T N1.7（43.6% / 20.7% / 32.2%）；引入生成式 Cognition-Sys2（gemini-nano-banana-2.1 在开局单次去除画面干扰物）后，C2R 跃升 13.5 个百分点至 71.3%，总均值达 79.4%。
- AgiBot G2 真机单技能表现：微调基于 1,183 条轨迹（6.95 h 昼夜数据集），双臂操作三项平均 83.3%（Put cup right 95.0%、Wipe stain 100.0%、Tidy box 55.0%），明显领先 π0.5（66.7%）、LingBot-VLA 2.0（65.8%）与 LaWAM（54.2%）；但独立移动导航三项仅 42.5%（Move left 85.0%、Move to sink 37.5%、Move to home 5.0%），主要失败集中在超过 2.4 m 的长距离回程穿越。

### 横向对比

| 范式代表 | 高层-低层接口 | 唤醒机制 | 动作前向延迟 | 后果预测目标隔离 | 主要长板与短板边界 |
|---|---|---|---|---|---|
| Hy-Embodied-Apexio-1.0 (分层架构) | Sys1 环外缓存 32 个目标 token Gt（可选开局生图去干扰） | Event Trigger 按预测偏差与进度自适应唤醒 | 7.8–28.1 ms（完整闭环 9.7–34.9 ms） | 是（掩码阻断，支持待机 a=0 预测） | 74% 认知降本与极低控制延迟，但 1.0 版缺触力觉预训练与原生反射层，长距独立导航偏弱 |
| π0.5 / GR00T N1.7 (环内 VLM VLA) | VLM 常驻控制回路内联读取图像与文本 | 固定时钟或技能边界轮询 | 44.0 ms / 67.2 ms | 无内置物理预测分支 | 语义随在环 VLM 走高但延迟绑定模型规模，待机与平顺期持续空转推理成本 |
| OpenWAM-α / UniWAM (联合世界动作模型) | 共享前缀或双向关注未来视频/潜变量 | 无内部异常触发（多靠外部评估器） | 取决于视频/骨干规模（>6B–7B） | 否（目标条件化预测易向成功偏置） | 干净场景操纵精度强（OpenWAM-α 达 89.4% C2C），但推理重且待机期无定义预测目标 |
| Harness VLA (技能边界混合基线) | 纯文本子目标驱动底层策略 | 执行期按技能完成触发，待机退回 5 s 轮询 | 取决于底层 VLA（44.0 ms） | 无 | 省去执行期中间轮询，但执行期异常失明且待机期仍保留高额固定轮询开销 |

### 核心观点

- ==观点==：本工作台推断，Hy-Embodied-Apexio-1.0 最核心的工程价值在于用目标隔离的隐空间 1 步后果预测充当常驻传感运动循环与慢思考大模型之间的异步中断总线，在 20.6–34.9 ms 的控制周期内实现 95% 准确率的事件过滤并削减 74% 的高层 token 消耗；但从 1.0 原型走向开放物理世界长期部署，当前仍受制于触力觉预训练缺失导致的擦拭接触频繁误唤醒（63/91 次执行期触发）、静态状态机路由以及偏弱的长距独立导航（Move to home 5.0%），后续能否把原生 100 Hz 反射层、触力觉通道与端到端认知协同补齐，将是该分层路线能否取代重型在环 VLA 的关键。

---

## 原文摘录与一手信源存证

> 让具身智能体（智能机器人）在开放环境中围绕外部任务与内在需求连续自主运行，需要兼顾持续感知、认知能力、响应速度与计算成本。
> — 原文摘录，文字段落 1；证据 `digest-material-10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5-excerpt-1@1`

> 为此，腾讯Robotics X、福田实验室与混元团队联合发布Hy-Embodied-Apexio-1.0（简称Apexio，即Always-on Perceptual Embodied X-agent for Interactive Operations）。
> — 原文摘录，文字段落 2；证据 `digest-material-10a84df15ea4e551254d3d12f91a120ada2565dfba5ce8149d4a18ebae4672c5-excerpt-2@1`

一手材料：

- Hy-Embodied-Apexio-1.0: Always-On Perceptual Embodied X-agent for Interactive Operations (Technical Report) · Tencent Robotics X · 福田实验室 · 腾讯混元团队 · [原站](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) · [主体档案：Tencent Robotics X](../entities/companies/Tencent%20Robotics%20X.md) / [主体档案：腾讯](../entities/companies/%E8%85%BE%E8%AE%AF.md) · [本地原件](../../../raw/29132c0cdc479d693dc143051bd440999c30cd1b070428e5e1672a1b02d83844)
  材料版本 `digest-material-29132c0cdc479d693dc143051bd440999c30cd1b070428e5e1672a1b02d83844@1`；获取方式 `notebooklm_indexed_text`。
  > --- PAGE 2 --- Event Trigger Perception-Action  Always-On ≥ 15 Hz Perception Action Prediction Execution Reflex Trigger  ≥ 100 Hz Human / Agent Collaboration Locomotion, Manipulation & Dialogue Extrinsic / Intrinsic Goals Cognition ● On-Demand Cognition-Sys2 Cognition-Sys1 Low-level Control Router User Input Multimodal Observations Fig. — 原文提取
  > --- PAGE 3 --- We pre-train the Hy-Apexio family (0.47B–3.26B PerAction parameters) from scratch on up to 30.6k effective hours of cross-embodiment robot and human data, and evaluate it across continuous real-world operation, real-robot subtasks, and RoboTwin 2.0 simulation \[27\] (§5). — 原文提取
- Hy-Embodied-Apexio-1.0 官方开源仓库与中英文文档 · Tencent Robotics X · 福田实验室 · 腾讯混元团队 · [原站](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0) · [主体档案：Tencent Robotics X](../entities/companies/Tencent%20Robotics%20X.md) · [本地原件](../../../raw/2722da001a460518d6805a09cc7ab9bebc78235aee096c0d1020ce87fe0da6a0)
  材料版本 `digest-material-2722da001a460518d6805a09cc7ab9bebc78235aee096c0d1020ce87fe0da6a0@1`；获取方式 `notebooklm_indexed_text`。
  > \<!-- TODO(release): the arXiv and project page badges once they are published. — 原文提取
  > 让具身智能体（智能机器人）在开放环境中围绕外部任务与内在需求连续自主运行，需要兼顾持续感知、认知能力、响应速度与计算成本。为此，腾讯 Robotics X、福田实验室与混元团队联合发布 Hy-Embodied-Apexio-1.0（简称 Apexio）。 — 原文提取
- Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin 官方模型卡 · Tencent Robotics X · 福田实验室 · 腾讯混元团队 · [原站](https://huggingface.co/tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin) · [主体档案：腾讯](../entities/companies/%E8%85%BE%E8%AE%AF.md) · [本地原件](../../../raw/4a2e55e2c4a704f86c7bc31eefb4ea1036764c22ad28b7e46d3a7fdba980bb7e)
  材料版本 `digest-material-4a2e55e2c4a704f86c7bc31eefb4ea1036764c22ad28b7e46d3a7fdba980bb7e@1`；获取方式 `notebooklm_indexed_text`。
  > \`Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin\` is the PerAction core of Hy-Embodied-Apexio-1.0 \*\*post-trained on RoboTwin 2.0\*\* (aloha-agilex, 50 tasks): the \`m\` tier with HY-Embodied-0.5 as Cognition-Sys1, in bimanual joint space. — 原文提取
  > \`\`\` tencent/Hy-Embodied-Apexio-1.0-m-hy05-RoboTwin/ ├── checkpoint\_step\_20000.safetensors  # PerAction weights incl. — 原文提取

归属与范围：已穿透获取 GitHub 官方仓库中文/英文 README、34 页官方技术报告 PDF（docs/Hy-Embodied-Apexio-1.0.pdf）及 Hugging Face 官方模型卡快照；arXiv 预印本与 Tairos 独立正文尚未挂号发布，以及真机对比执行器混杂与端到端 GPT-6 Astra 推理成本口径已显式登记在 gaps。

来源缺口：

- `unavailable`：arXiv 论文编号与独立项目展示页正文尚未发布（GitHub README 仍标注 TODO(release)；Tairos 模型页 https://tairos.tencent.com/openSourceModels/hy-embodied-apexio-1.0 为前端渲染壳），当前全部核心公式与实验数据已由仓库内 34 页技术报告 PDF 与中英文 README 完整覆盖。 [线索](https://tairos.tencent.com/openSourceModels/hy-embodied-apexio-1.0)
- `not_disclosed`：Tea-room-Dynamic 连续运行试验中，基线 Fixed-period agent 与 Harness VLA 采用微调 π0.5 执行底层技能，而 Hy-Embodied-Apexio-1.0 使用自研 s 档 PerAction 核心与 2B 具身 VLM，报告未给出同底层执行器条件下的调度器纯对照实验，且真机连续运行仅在单一茶水间场景测试、未做可控异常注入。 [线索](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf)
- `not_disclosed`：技术报告未披露真机端 Cognition-Sys2（GPT-6 Astra）实际 API 账单成本、自采 X-Trainer v0/v1 真机数据与自采 UMI 数据的采集本体细节及算力训练总成本。 [线索](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf)

[返回赛道总览](../赛道总览.md#digest-10a84df15ea4e551) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
