---
title: "Audio-Visual Rearrangement"
type: blog_digest
sector: "具身智能"
source: "中国农业大学 / MBZUAI / UC Berkeley · arXiv:2611.30171v1 (Ruohao Guo, Dantong Niu 等)"
published_at: "2026-11-23"
raw_sha256: "c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a"
material_version: "digest-material-c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a@1"
origin_url: "https://arxiv.org/abs/2611.30171v1"
trigger_source: "Dantong Niu"
trigger_url: "https://arxiv.org/abs/2611.30171v1"
user_comments: ""
status: "processed"
primary_topic: "模型与策略架构"
secondary_topics: ["仿真与评测基准"]
topic_confidence: 0.617
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "MAS Audio-Visual Rearrangement Agent", "entity": "China Agricultural University", "mechanism": "以 Qwen2.5-Omni-7B 为底座旁路新增 32 层 MAS Audio Encoder 与 Motion Adapter，通过相对位姿残差将单次双耳空间语音投影为空间 token 并自回归输出六类导航操作技能", "metric_or_tradeoff": "Unseen OSR 17.0%、CDSR 49.3%（高于单声道 3.5%/15.9%），但单干扰声下 OSR 跌至 6.5%", "source_url": "https://arxiv.org/abs/2611.30171v1"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "AVR 仿真多模态数据集", "entity": "China Agricultural University", "mechanism": "基于 Habitat 3.0、HSSD 场景与 SoundSpaces 2.0 声学渲染合成空间语音交互轨迹，由规则专家生成 10 项指令微调混合数据", "metric_or_tradeoff": "含 2,000 条基础轨迹（150k 训练 / 13k 验证样本）与 400 条评测轨迹，但依赖仿真深度图与真值 navmesh", "source_url": "https://arxiv.org/abs/2611.30171v1"}]
---

<a id="digest-c8e48e375759284e"></a>
# Audio-Visual Rearrangement

2026-11-23 · 中国农业大学 / MBZUAI / UC Berkeley · arXiv:2611.30171v1 (Ruohao Guo, Dantong Niu 等) · 已整理

[本地原件归档](../../../raw/c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a) · 固定材料版本 `digest-material-c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a@1` · [一手原站](https://arxiv.org/abs/2611.30171v1)

## 观点

- 观点：==arXiv:2611.30171v1 通过低维相对位姿适配器将「单次口令空间记忆」嵌入 Qwen2.5-Omni，在 S2 高层技能规划==上跑赢带真值场景图的 LLM Planner（Unseen OSR 17.0% vs 11.5%）；但底层依赖仿真特权位姿且单个等功率干扰声即令 OSR 暴跌 61.8% 至 6.5%，现阶段仅属 S2 多模态感知扩展。
- 定义：将双耳声源定位导航与室内物体重排合并为单轮语音驱动任务（AVR），并在 Qwen2.5-Omni-7B 旁路引入 Motion-Aware Spatial（MAS）Audio Encoder。
- 背景与归属：高校联合预印本（2026-11-25），中国农业大学 5 人（Ruohao Guo 等）联合 MBZUAI 与 UC Berkeley；原线索误标 Intel 属子串误匹配，代码与权重尚未释放。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. Overview of Audio-Visual Rearrangement. Given a spoken request, an agent mu…](assets/auto_pdf_c8e48e37_fig1.webp)
![原论文 p.4 · Figure 2. Overview of our baseline framework. Details of the Motion-Aware Spatial (MA…](assets/auto_pdf_c8e48e37_fig2.webp)
![原论文 p.5 · Figure 3. Distributions of initial speaker azimuths and source- agent Euclidean dista…](assets/auto_pdf_c8e48e37_fig3.webp)
![原论文 p.8 · Figure 4. AVR trajectories in unseen environments. The top and bottom examples corres…](assets/auto_pdf_c8e48e37_fig4.webp)
![原论文 p.8 · Figure 5. Cumulative success across initial Geodesic distances. (a) Complete AVR task…](assets/auto_pdf_c8e48e37_fig5.webp)
<!-- primary-visual-gallery:end -->

## AVR 基准设定与 MAS Audio Encoder 三阶段架构

Audio-Visual Rearrangement（AVR）要求移动机械臂（Fetch）在多人物室内环境中，仅凭回合起点说话人发出的一次语音指令，在 5,000 步预算内同时解出「要什么」与「谁在哪」，抓取目标并交付至说话人或指定支撑面。仿真基于 Habitat 3.0 与 HSSD 场景，以 Qwen3-TTS 合成语音挂载发声人头部，经 SoundSpaces 2.0 计算双耳冲激响应；初始测地距离跨度 2–25 m（欧氏距离集中于 5–9 m、峰值 6–8 m）。开发集 2,000 条基础轨迹分布在 38 个场景（34 训 1,790 / 4 验 210），由规则专家扩增出 10 项指令微调数据计 150k 训练样本与 13k 验证样本；评测集 400 条（200 seen / 200 unseen，含 11 个未见场景），按 Explicit Target（Category / Instance）、Spatial Reference（Object / Destination）与 Implicit Intent（Food & Drink / Home / Work / Leisure）八子类 4:3:3 采样。

架构上保留 Qwen2.5-Omni-7B 的视觉编码器、单声道语音分支与 Thinker 主干，旁路新增 MAS Audio Encoder：

1. 双耳特征编码：对 16 kHz 双耳音频提取左右耳对数梅尔谱与幅值加权耳间相位差余弦/正弦，经时间卷积与 32 层 Transformer（hidden 1280、输出 2048 维）自适应池化为 16 个初始空间向量 H0。
2. 位姿自适应残差更新：假设说话人全程静止，Motion Adapter（bottleneck 128）将当前位姿 Tt 相对初始收听位姿 T0 的旋转平移编码为 motion embedding m，经 GELU(c+m)-GELU(c) 残差直接由 H0 推演 Ht，再经 MLP spatial projector 映射为 16 个 3584 维空间 token。
3. 三阶段课程训练：Stage 1 在 33/2 场景训 10 epochs 学习方位/距离预测（Stage 2 验证集折叠方位角 MAE 19.41°、水平距离 MAE 1.058 m）；Stage 2 在 34/4 场景冻结声学编码器训 Motion Adapter 40 epochs；Stage 3 在 6 张 A100 上以 BF16 联合微调 projector 与 LoRA（rank=16、alpha=32、dropout=0.05、lr=1e-5、warmup 3%、batch 48），对动作名与坐标参数施 2.0 交叉熵加权，输出 Explore/Navigate/Turn/Pick/Place/Done 六类高层技能。

## 全量仿真对比与具身 T1–T4 约束映射

| 模型 / 条件 | Seen OSR | Unseen OSR | Unseen TSA | Unseen CDSR | 平均步数 (Unseen) |
| --- | --- | --- | --- | --- | --- |
| Random / Omni-VLM（Qwen2.5-Omni 零样本） | 0.0% / 0.0% | 0.0% / 0.0% | — | — | 5000.0 / 4921.3 |
| Modular Language Agent（Whisper+GroundingDINO+SAM） | 6.0% | 7.0% | — | — | 3851.2 |
| LLM Planner（含真值场景图） | 12.5% | 11.5% | — | — | 2867.8 |
| 本文全模型（Clean） | 20.5% | 17.0% | 47.6% | 49.3% | 2685.5 |
| 消融：Monaural / + Spatial Audio / + Motion Adapter | — | 3.5% / 7.5% / 11.0% | 34.4% / 46.5% / 43.5% | 15.9% / 25.0% / 34.4% | 2621.9 / 2926.4 / 2752.4 |
| 干扰测试：+ Spatial Distractor | — | 6.5% | 37.2% | 27.1% | 2738.1 |

消融曲线证实单次语音位姿重参数化在 S2 规划层具真实增益：Unseen OSR 由单声道 3.5% 阶梯升至 7.5%、11.0% 与 17.0%，条件交付率 CDSR 由 15.9% 跃至 49.3%，并优于带真值场景图的 LLM Planner（RSR 15.0% vs 1.7%），说明相对说话人坐标跟踪比静态房间拓扑更能解开「找对物却送错人」断链。但底层物理与抗噪短板同样显著：模型输出归一化像素坐标 `[0,100]` 技能，执行层直接消费仿真器深度图、精确位姿与 navmesh，跳过 T1 1,000 Hz 运控频率墙、轮式里程计漂移与 1 ms 视触力反馈（对照 UC Berkeley BAIR ARM4R 与 Physical Intelligence 真机路线）；Table 4 在距说话人 ≥2 m、距智能体 ≥1 m 处加入单个等功率环境干扰声后，Unseen OSR 跌 61.8% 至 6.5%、CDSR 跌至 27.1%；Table 2 中 Spatial Reference Destination 仅 3.3%，初始距离超 10–12 m 成功率停滞。

## 交叉核查与口径边界

本工作台核查确认 7 位作者中 5 位隶属中国农业大学、不含 Intel，全部 150k 训练样本与 400 条评测均基于 Qwen3-TTS 合成语音及「说话人全程静止」假设，代码与权重截至 2026-11-25 尚未开源。本工作台推断，声学空间感知价值在于 S2 意图路由与被动触发，实际落地须将前端麦克风阵列与声源分离解耦于主干 VLM 并引入多轮声学重锚定与底层视觉-力觉 Verifier。

---

## 原文摘录与一手信源存证

> We introduce Audio-Visual Rearrangement (AVR), a novel task in which an agent hears a spoken request, retrieves a suitable object, and delivers it to the requesting user or an instruction-specified destination.
> — 原文摘录，文字段落 1；证据 `digest-material-c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a-excerpt-1@1`

一手材料：

- Audio-Visual Rearrangement · Dantong Niu · [原站](https://arxiv.org/abs/2611.30171v1) · [主体档案：Chenwei Dong](../entities/people/Chenwei%20Dong.md) / [主体档案：Dantong Niu](../entities/people/Dantong%20Niu.md) / [主体档案：Jiatong Ye](../entities/people/Jiatong%20Ye.md) · [本地原件](../../../raw/c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a)
  材料版本 `digest-material-c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a@1`；获取方式 `tg_approved_rss_full_text`。
  > We introduce Audio-Visual Rearrangement (AVR), a novel task in which an agent hears a spoken request, retrieves a suitable object, and delivers it to the requesting user or an instruction-specified destination. — 原文提取
- Audio-Visual Rearrangement (Full HTML Paper) · 中国农业大学 / MBZUAI / UC Berkeley · arXiv:2611.30171v1 (Ruohao Guo, Dantong Niu 等) · [原站](https://arxiv.org/html/2611.30171v1) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/45366b7171d8f81519ffd6f143803701fa5a2dc529a9a42ed2fd7d2266df1a43)
  材料版本 `digest-material-45366b7171d8f81519ffd6f143803701fa5a2dc529a9a42ed2fd7d2266df1a43@1`；获取方式 `http_full_text`。
  > We introduce Audio-Visual Rearrangement (AVR), a novel task in which an agent hears a spoken request, retrieves a suitable object, and delivers it to the requesting user or an instruction-specified destination. — 原文提取
  > Figure 1 : Overview of Audio-Visual Rearrangement. Given a spoken request, an agent must (1) search for and pick up a suitable object and (2) navigate to the requesting speaker and hand it over. — 原文提取

归属与范围：基于 arXiv:2611.30171v1 HTML 全文核验 Audio-Visual Rearrangement (AVR)：在 Habitat 3.0 + HSSD + SoundSpaces 2.0 仿真环境中结合 Qwen3-TTS 生成 2,000 条训练验证轨迹与 400 条评测轨迹（200 seen / 200 unseen，三类八子类 4:3:3 分布）。框架基于 Qwen2.5-Omni-7B 接入 32 层 MAS Audio Encoder 与 bottleneck=128 的 Motion Adapter，经三阶段课程训练与 6 张 A100 LoRA 微调后，seen OSR 达 20.5%、unseen OSR 达 17.0%（较带真值场景图的 LLM Planner 高 8.0 / 5.5 个百分点）；但并发干扰声源下 unseen OSR 降至 6.5%，说话人相对放置子类仅 3.3%，且底层仍依赖仿真器深度图、精确位姿与 navmesh，代码尚未开源。

[返回赛道总览](../赛道总览.md#digest-c8e48e375759284e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
