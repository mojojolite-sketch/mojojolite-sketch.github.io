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
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "HWM-0 Unified World-Action Model", "entity": "Horizon Robotics", "mechanism": "采用三分支统一架构：冻结的 Qwen3.5 2B 理解分支（2.213B）提供任务语义条件，Video DiT（4.083B，Wan 2.2 TI2V-5B 因果 VAE 0.705B）与 Action DiT（0.952B，32 层宽度 1,024）组成双分支 MoT，通过非对称世界-动作注意力与模态对齐 RoPE。", "metric_or_tradeoff": "主干联合参数 7.248B（不含独立 0.705B VAE 与本体专属投影头）；在 RoboDojo 取得 40.89% SR、RoboCasa365 取得 64.1% SR、DexJoCo-10 取得 77.5% SR、HandsOn 取得 43.0% SR", "source_url": "https://arxiv.org/abs/2612.24933v1"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "HWM-0 108.2K Hours Interaction Corpus", "entity": "Horizon Robotics", "mechanism": "汇集 98,904.64 小时第一视角人类操作视频（约占 91%）、7,029.42 小时真机演示与 2,221.34 小时仿真交互，经动作轨迹一致性筛查与多 VLM 并行标注生成 119.83M QA 记录与 26.84M 子任务片段", "metric_or_tradeoff": "总规模 108,155.40 小时、568.31 万条回合、16,306 个任务；增加人类第一视角数据可在不扩充机器人数据的前提下改善动作预测与执行表现", "source_url": "https://arxiv.org/abs/2612.24933v1"}]
---

<a id="digest-15d8601ca23f7f6c"></a>
# HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习

2026-12-15 · Horizon Robotics World Model Team (arXiv) · 有来源缺口

[本地原件归档](../../../raw/15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83) · 固定材料版本 `digest-material-15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83@1` · [一手原站](https://arxiv.org/abs/2612.24933v1)

## 观点

- ==观点==：HWM-0 把语义理解、未来视频预测与共享动作预测放进同一三分支模型，证实扩张人类第一视角视频（占语料约 91%）能持续改善下游机器人动作执行。
- ==定义==：地平线世界模型团队发布的 7.248B 统一世界动作模型（VLM + Video DiT + Action DiT 双分支 MoT），在 108,155.40 小时多源交互语料上联合训练。
- 背景与归属：arXiv 原始技术报告《HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling》（2026-12-15，51 页，Zhihao Sun 等署名），项目代码与主页已在 GitHub 公开。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: HWM-0 overview. HWM-0 learns from diverse world experience at scale by inte…](assets/auto_pdf_15d8601c_fig1.webp)
![原论文 p.4 · Figure 2: HWM-0 architecture. HWM-0 integrates embodied understanding, world predicti…](assets/auto_pdf_15d8601c_fig2.webp)
![原论文 p.9 · Figure 3: Structured vision-language annotation from manipulation videos. Sampled fra…](assets/auto_pdf_15d8601c_fig3.webp)
![原论文 p.12 · Figure 4: Task composition with HWM-0. HWM-E2E (left) integrates a jointly trained i…](assets/auto_pdf_15d8601c_fig4.webp)
![原论文 p.13 · Figure 5: Robot manipulation across eight simulation benchmarks. Bars show aggregate…](assets/auto_pdf_15d8601c_fig5.webp)
<!-- primary-visual-gallery:end -->

## 主旨命题、机制定义与操作框架

报告针对通用机器人学习面临的数据稀缺与跨本体迁移瓶颈，提出以统一世界建模整合异构物理经验，并在单次联合框架内打通语义接地、动态预测与动作生成：

- 理解分支（2.213B）：采用 Qwen3.5 2B（24 层视觉编码器 + 24 层语言主干），语言层每四层使用一次全注意力、其余为线性注意力，输出面向场景的任务语义隐状态。
- 视频分支（4.083B + 独立 0.705B VAE）：基于 Wan 2.2 TI2V-5B 因果 VAE（48 通道，4×16×16 压缩），32 层 Video DiT 分 8 组（每组 2 次滑窗注意力、1 次空洞滑窗注意力、1 次 Gated DeltaNet），用流匹配预测未来潜变量。
- 动作分支（0.952B）：32 层 Transformer（宽度 1,024，前馈 4,096），输入 1 个洁净本体状态 token 与 48 个噪声动作 token（30 Hz），在 20 维共享动作空间（双侧 3D 位置、6D 旋转与开合度）预测动作块。
- 非对称世界-动作注意力：Video DiT 与 Action DiT 在全部 32 层交叉注意力读取冻结 VLM 的语义表征；在 24 个窗口注意力层中，动作查询还通过 1D/3D 模态对齐 RoPE 读取同深度视频分支的当前与未来特征（排除历史打包 token）。该设计允许视频分支在无动作标注视频上独立训练。
- 预测时域与目标：从时刻 t 出发，以等权重掩码视频与动作流匹配损失联合预测未来 1.6 秒内的 8 帧视频（5 Hz）与 48 步动作（30 Hz）。

## 语料构成与量化评测表现

![HWM-0 技术报告：以统一世界动作建模扩展机器人通用学习：QA 记录（M）对比](assets/auto_15d8601c_bar.svg)

HWM-0 的交互语料共 108,155.40 小时（5,683.1k 回合、16,306 个任务），并通过多 VLM 并行标注引擎与规则/强 VLM 校验门生成结构化时间对齐语义监督：

| 数据来源 | 时长（小时） | 回合数（k） | 任务数 | QA 记录（M） | 子任务片段（M） |
| --- | --- | --- | --- | --- | --- |
| 人类第一视角视频 | 98,904.64 | 4,732.9 | 15,034 | 69.69 | 24.98 |
| 真机机器人演示 | 7,029.42 | 578.3 | 614 | 34.68 | 1.46 |
| 仿真交互数据 | 2,221.34 | 371.9 | 658 | 15.45 | 0.40 |
| 合计 | 108,155.40 | 5,683.1 | 16,306 | 119.83 | 26.84 |

在八项仿真基准汇总（涵盖通用操作、跨环境泛化、扰动鲁棒性与灵巧操作）中，HWM-0 报告的关键终端成功率（SR）对比如下：

| 评测基准 | 维度与任务规模 | HWM-0 成绩 | 主要对照基线（SR） | 边界与短板 |
| --- | --- | --- | --- | --- |
| RoboDojo Sim | 42 任务通用操作 | 40.89%（PS 48.20） | Era0 38.58%，GigaBrain-0.8 38.09% | 记忆类 66.78% 领先，泛化与精度仍落后 |
| Mind2Act World | 30 任务推理与执行 | 17.26%（得分 17.92） | InternW0-Δ 8.67%，KinRT 6.98% | 组合子项 Mind2Act 仅 9.73% |
| RoboLab-120 | 120 任务语言泛化 | 52.0%（完成分 66.7） | BiMind v0.5 49.2%，Praxis-1 46.2% | 中等难度 44.1% 低于 BiMind v0.5 的 52.6% |
| RoboCasa365 | 50 厨房任务泛化 | 64.1% | Motubrain 2.0 62.1%，WorldDreamer v5 57.5% | 未见组合任务领先幅度最大 |
| RoboTwin 2.0 | 洁净与随机场景 | 91.35% | Noe-0-Preview 90.87%，CloudRobo-WM 88.98% | 接近饱和区间，边际差值收窄 |
| LIBERO-Plus | 七类扰动均值 | 94.5% | Motubrain 2.0 95.4%，PICA-WAM 93.7% | 略低于 Motubrain 2.0 |
| DexJoCo-10 | 单臂与双臂灵巧 | 77.5% | PointWAM 69.0%，ME-Dex-1.0* 67.0% | 较次优基线领先 8.5 个百分点 |
| HandsOn | 50 接触丰富任务 | 43.0% | OpenWAM 29.1%，FastWAM 26.4% | 接触密集灵巧技能提升显著 |

## 工程局限与后续演进方向

报告第 5 节明确列出三项未解挑战，提示当前架构距离通用机器人基础模型仍有工程距离：

- 生成范式尚未彻底统一：语言分支仍为自回归建模，视频与动作采用流匹配扩散建模，跨模态表征共享与推理效率仍受异构范式制约。
- 共享动作空间表达力有限：双侧末端位姿与夹爪开合（20 维）难以完整刻画灵巧手关节耦合、精细接触力与人形全身协调。
- 缺乏大规模交互强化学习闭环：当前能力主要来自离线多模态预训练，下一步需借助生成式仿真环境进行大规模并行交互与策略闭环进化。

本工作台核查：以上参数（Table 18）、数据规模（Table 1）及八项基准数值均直接核对自本地归档的 arXiv PDF 原件（51 页）；未见总训练卡时、硬件成本及端侧闭环推理延迟披露。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Building generalist robots requires learning from diverse world experience beyond robot demonstrations.
> — 原文摘录，文字段落 1；证据 `digest-material-15d8601ca23f7f6cbb7d3b019f1f89a4821071dd7099ad97201dc00210a30c83-excerpt-1@1`

一手材料：

- HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling · Horizon Robotics World Model Team · [原站](https://arxiv.org/abs/2612.24933v1) · [主体档案：Horizon Robotics](../entities/companies/Horizon%20Robotics.md) · [本地原件](../../../raw/25c5e3c391ccec4a5079c3539ec9f91b661c63feadf9d2a3e4ab4f17216d004b)
  材料版本 `digest-material-25c5e3c391ccec4a5079c3539ec9f91b661c63feadf9d2a3e4ab4f17216d004b@1`；获取方式 `http_pdf`。
  > HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling Horizon Robotics World Model Team Building generalist robots requires learning from diverse world experience beyond robot demonstra- tions. — PDF p.1
  > Instruction History & Current Frames State Fold the clothes neatly. — PDF p.1

归属与范围：已读取本地 51 页 arXiv PDF 快照全文（13,370,555 bytes，164,917 字符），覆盖模型架构（Table 18）、108,155.40 小时多源语料（Table 1）、八项仿真基准汇总（Figure 5 / Tables 2–11）与第 5 节局限性讨论。部分子任务明细与真实世界长程失败分布仍在报告附录与后续评估中持续披露。

来源缺口：

- `pending_verification`：HWM-0 在 Mind2Act World 的组合推理执行子项（Mind2Act）成功率仅 9.73%，在 RoboDojo 的 Generalization 与 Precision 子类仍落后领先策略，报告未给出针对灵巧手与人形全身控制的实机验证数据。
- `not_disclosed`：报告未披露预训练与中训练总算力卡时、训练成本以及 7.248B 模型在端侧或边缘机器人硬件上的闭环推理延迟与帧率预算。

[返回赛道总览](../赛道总览.md#digest-15d8601ca23f7f6c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
