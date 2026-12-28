---
title: "HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习"
type: blog_digest
sector: "具身智能"
source: "Horizon Robotics World Model Team (arXiv)"
published_at: "2026-12-15"
raw_sha256: "15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83"
material_version: "digest-material-15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83@1"
origin_url: "https://arxiv.org/abs/2612.24933v1"
trigger_source: "Zhihao Sun"
trigger_url: "https://arxiv.org/abs/2612.24933v1"
trigger_title: "HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9224
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "HWM-0 Unified World-Action Model", "entity": "Horizon Robotics", "mechanism": "冻结 Qwen3.5 2B 理解分支（2.213B）输出语义条件，Video DiT（4.083B）与 Action DiT（0.952B）组成双分支 MoT，经非对称注意力与模态对齐 RoPE 联合预测未来 8 帧（5 Hz）与 48 步动作（30 Hz）", "metric_or_tradeoff": "主干 7.248B（不含 0.705B VAE）；RoboDojo 40.89%、RoboCasa365 64.1%、DexJoCo-10 77.5%、HandsOn 43.0%", "source_url": "https://arxiv.org/abs/2612.24933v1"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "HWM-0 108.2K Hours Corpus", "entity": "Horizon Robotics", "mechanism": "汇集 98,904.64 小时第一视角人类视频（约 91%）、7,029.42 小时真机与 2,221.34 小时仿真，经多 VLM 标注与校验门生成 119.83M QA 与 26.84M 子任务片段", "metric_or_tradeoff": "总规模 108,155.40 小时、568.31 万回合、16,306 任务；扩充人类视频无需增加真机数据即可提升执行表现", "source_url": "https://arxiv.org/abs/2612.24933v1"}]
---

<a id="digest-15d8601ca23f7f6c"></a>
# HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习

2026-12-15 · Horizon Robotics World Model Team (arXiv) · 有来源缺口

[本地原件归档](../../../raw/15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83) · 固定材料版本 `digest-material-15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83@1` · [一手原站](https://arxiv.org/abs/2612.24933v1)

## 观点

- 观点：==HWM-0 把语义理解、视频预测与动作生成合一，扩张第一视角人类视频即可持续抬升机器人执行表现==；在 108,155.40 小时语料上训练出单一 7.248B 权重。
- 定义：地平线团队发布的统一世界动作模型（HWM，即 Horizon World Model 系列首代 HWM-0），以三分支架构打通跨本体学习，缺口在于离线预训练尚未接通交互强化学习。
- 背景与归属：Horizon Robotics World Model Team（arXiv 2026-12-15，代码开源于 GitHub）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: HWM-0 overview. HWM-0 learns from diverse world experience at scale by inte…](assets/auto_pdf_15d8601c_fig1.webp)
![原论文 p.4 · Figure 2: HWM-0 architecture. HWM-0 integrates embodied understanding, world predicti…](assets/auto_pdf_15d8601c_fig2.webp)
![原论文 p.9 · Figure 3: Structured vision-language annotation from manipulation videos. Sampled fra…](assets/auto_pdf_15d8601c_fig3.webp)
![原论文 p.12 · Figure 4: Task composition with HWM-0. HWM-E2E (left) integrates a jointly trained i…](assets/auto_pdf_15d8601c_fig4.webp)
![原论文 p.13 · Figure 5: Robot manipulation across eight simulation benchmarks. Bars show aggregate…](assets/auto_pdf_15d8601c_fig5.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

通用机器人策略的物理瓶颈在于高质量真机演示采集缓慢且昂贵，难以支撑类似语言模型的规模化扩展。报告对比了两类主流技术路径及各自短板：

- 视觉-语言-动作（VLA）基线：依赖大量配对的机器人演示数据；当任务、物体或本体切换时，有限的真机多样性直接限制泛化上限。
- 单纯人类视频或仿真替代：人类视频包含丰富物理交互但缺少可直接执行的机器人控制信号；仿真环境可扩展交互量，但存在外观与物理动力学失真（Sim-to-Real 差距）。
- 传统世界动作模型（WAM）局限：虽然借助视频预测建立了跨本体视觉目标，但若缺乏任务语义接地与统一的任务空间动作表示，模型难以区分意图指令与偶然画面变化。

HWM-0 的切入点在于把三类异构经验统一映射到「任务语义 + 视觉动态 + 共享末端位姿动作」的联合空间，并让视频分支可独立吸收无动作标注的第一视角人类视频：

- 真机数据采集昂贵、仿真存在动力学偏差 → 引入占语料约 91% 的第一视角人类视频并配合非对称世界-动作注意力 → ==无需扩充真机数据即可持续改善下游动作预测与执行==（失效边界：双侧 20 维末端位姿仍难刻画灵巧手关节耦合与精细接触力）。

## 三分支统一架构与联合预测机制

HWM-0 主干联合参数为 7.248B（不含独立 0.705B 视频 VAE 及本体专属投影头），将具身理解、世界预测与控制拆分为职责清晰的三个分支：

- 理解分支（2.213B）：采用 Qwen3.5 2B（24 层视觉编码器 + 24 层语言主干），语言层每四层执行一次全注意力、其余为线性注意力，输出面向当前场景与指令的任务语义隐状态。
- 视频分支（4.083B + 独立 0.705B VAE）：基于 Wan 2.2 TI2V-5B 因果 VAE（48 latent 通道，时间与空间压缩比 4×16×16）；32 层 Video DiT 分 8 组，每组包含 2 次滑窗注意力、1 次空洞滑窗注意力与 1 次 Gated DeltaNet，采用流匹配（Flow Matching）预测未来潜变量速度。
- 动作分支（0.952B）：32 层 Transformer（隐藏宽度 1,024，前馈宽度 4,096），输入 1 个洁净本体状态 token 与 48 个噪声动作 token（30 Hz），在 20 维共享动作空间（双侧 3D 位置、6D 旋转与开合度）输出动作块。
- 异构本体适配：面对不同控制接口的目标机器人，保留共享主干，仅外挂本体专属的输入投影与输出头以映射原生状态和动作通道。
- 非对称世界-动作注意力与模态对齐 RoPE：Video DiT 与 Action DiT 在全部 32 层均交叉注意力读取冻结 VLM 的语义隐状态；在 24 个窗口注意力层中，动作查询还通过 1D/3D 模态对齐旋转位置编码（RoPE）联合读取同深度视频分支的当前与未来特征（历史打包 token 仅经视频分支间接影响，避免冗余键/值传入动作端）。
- 预测时域与训练权重：从时刻 t 出发，以等权重掩码视频与动作流匹配损失联合预测未来 1.6 秒内的 8 帧视频（5 Hz）与 48 步动作（30 Hz），评测时使用最终指数移动平均（EMA，即对训练权重做平滑加权以稳定推理表现的检查点）权重。

## 108.2K 小时交互语料与标注流水线

![HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习：QA 记录（M）对比](assets/auto_15d8601c_bar.svg)

HWM-0 将人类第一视角视频、真机演示与仿真交互汇集为统一物理交互语料库，总规模达 108,155.40 小时、568.31 万条回合、16,306 个任务：

| 数据来源 | 时长（小时） | 回合数（k） | 任务数 | QA 记录（M） | 子任务片段（M） |
| --- | --- | --- | --- | --- | --- |
| 人类第一视角视频 | 98,904.64 | 4,732.9 | 15,034 | 69.69 | 24.98 |
| 真机机器人演示 | 7,029.42 | 578.3 | 614 | 34.68 | 1.46 |
| 仿真交互数据 | 2,221.34 | 371.9 | 658 | 15.45 | 0.40 |
| 合计 | 108,155.40 | 5,683.1 | 16,306 | 119.83 | 26.84 |

在数据清洗与语义监督构建上，团队执行四阶段自动化流程：

- 质量筛查与切分：基于运动幅度、手部可见性与动作轨迹一致性过滤原始片段，采用固定间隔与运动引导双策略切分。
- 多 VLM 并行标注引擎：拼接关键帧与结构化提示词，并行调用 GPT-6、Gemini 与 Qwen 生成全局场景描述、原子动作定义、子任务边界与夹爪开合状态（输出标准 JSON）。
- 规则与强 VLM 校验门：检查时间戳、JSON 模式、空间/时间一致性与物体归因；失败样本进入定向重标，通过后汇入时间对齐的 VQA 与子任务监督集。

## 八项仿真基准评测与能力边界

报告在通用操作、跨环境泛化、扰动鲁棒性与灵巧操作四个维度评估了八项仿真基准（除注明外均报告终端成功率 SR），结果汇总如下：

| 评测基准 | 维度与任务规模 | HWM-0 成绩 | 主要对照基线（SR） | 短板与边界 |
| --- | --- | --- | --- | --- |
| RoboDojo Sim | 42 任务通用操作 | 40.89%（PS 48.20） | Era0 38.58%，GigaBrain-0.8 38.09% | 记忆类 66.78% 领先，泛化与精度仍落后 |
| Mind2Act World | 30 任务推理与执行 | 17.26%（得分 17.92） | InternW0-Δ 8.67%，KinRT 6.98% | 组合子项 Mind2Act 仅 9.73% |
| RoboLab-120 | 120 任务语言泛化 | 52.0%（完成分 66.7） | BiMind v0.5 49.2%，Praxis-1 46.2% | 中等难度 44.1% 低于 BiMind v0.5 的 52.6% |
| RoboCasa365 | 50 厨房任务泛化 | 64.1% | Motubrain 2.0 62.1%，WorldDreamer v5 57.5% | 未见组合任务领先幅度最大 |
| RoboTwin 2.0 | 洁净与随机场景 | 91.35% | Noe-0-Preview 90.87%，CloudRobo-WM 88.98% | 接近饱和区间，边际差值收窄 |
| LIBERO-Plus | 七类扰动均值 | 94.5% | Motubrain 2.0 95.4%，PICA-WAM 93.7% | 略低于 Motubrain 2.0 |
| DexJoCo-10 | 单臂与双臂灵巧 | 77.5% | PointWAM 69.0%，ME-Dex-1.0* 67.0% | 较次优基线领先 8.5 个百分点 |
| HandsOn | 50 接触丰富任务 | 43.0% | OpenWAM 29.1%，FastWAM 26.4% | 接触密集灵巧技能提升显著 |

结合基准表现与第 5 节总结，以下两类权衡决定了 HWM-0 距通用机器人基础模型的工程距离：

- 推理与执行组合仍脆弱 → Mind2Act World 虽整体领先次优基线近一倍 → ==但最考验「边想边做」的 Mind2Act 子项成功率仍仅 9.73%==（失效边界：复杂长程因果推理与即时控制耦合尚未收敛）。
- 生成范式未彻底统一：语言分支沿用自回归建模，视频与动作采用流匹配扩散建模；后续需探索统一生成范式、扩充面向灵巧手与人形全身控制的动作表示，并引入生成式仿真环境支持的大规模并行强化学习闭环。
- 未披露口径：报告未给出预训练与中训练的总算力卡时、训练成本以及 7.248B 模型在端侧/机载硬件上的闭环推理延迟与帧率预算。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Building generalist robots requires learning from diverse world experience beyond robot demonstrations.
> — 原文摘录，文字段落 1；证据 `digest-material-15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83-excerpt-1@1`

一手材料：

- HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling · Horizon Robotics World Model Team · [原站](https://arxiv.org/abs/2612.24933v1) · [主体档案：Horizon Robotics](../entities/companies/Horizon%20Robotics.md) · [本地原件](../../../raw/25c5e3c391ccec4a5079c3539ec9f91b661c63feadf9d2a3e4ab4f17216d004b)
  材料版本 `digest-material-25c5e3c391ccec4a5079c3539ec9f91b661c63feadf9d2a3e4ab4f17216d004b@1`；获取方式 `http_pdf`。
  > HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling Horizon Robotics World Model Team Building generalist robots requires learning from diverse world experience beyond robot demonstra- tions. — PDF p.1
  > Instruction History & Current Frames State Fold the clothes neatly. — PDF p.1

归属与范围：已读取本地 51 页 arXiv PDF 文本快照（164,666 bytes），覆盖第 1 节痛点对比、第 2 节三分支 MoT 架构、Table 1 多源语料表、Table 18 参数配置、Figure 5 八项仿真基准汇总与第 5 节局限性；未披露总训练卡时、硬件成本及端侧推理延迟。

来源缺口：

- `pending_verification`：HWM-0 在 Mind2Act World 的组合推理执行子项（Mind2Act）成功率仅 9.73%，在 RoboDojo 的 Generalization 与 Precision 子类仍落后领先策略，报告未给出针对灵巧手与人形全身控制的实机验证数据。
- `not_disclosed`：报告未披露预训练与中训练总算力卡时、训练成本以及 7.248B 模型在端侧或边缘机器人硬件上的闭环推理延迟与帧率预算。

[返回赛道总览](../赛道总览.md#digest-15d8601ca23f7f6c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
