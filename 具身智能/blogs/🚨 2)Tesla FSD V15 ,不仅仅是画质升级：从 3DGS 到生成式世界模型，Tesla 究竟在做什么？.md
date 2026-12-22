---
title: "Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解"
type: blog_digest
sector: "具身智能"
source: "David Chang (@David_yc607)"
published_at: "2026-11-23"
raw_sha256: "a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879"
material_version: "digest-material-a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879@1"
origin_url: "https://x.com/David_yc607/status/2124806306762563629"
trigger_source: "X (@David_yc607)"
trigger_url: "https://x.com/David_yc607/status/2124806306762563629"
trigger_title: "🚨 2)Tesla FSD V15 ,不仅仅是画质升级：从 3DGS 到生成式世界模型，Tesla 究竟在做什么？"
user_comments: "这篇文章好好"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8826
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "x"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Tesla FSD v15 Reality View", "entity": "Tesla", "mechanism": "复用共享 Universal Vision Encoder 近期特征序列，分叉接入约 1B 条件 mean-flow 扩散模型，对上一帧加噪去噪生成虚拟俯视视频", "metric_or_tradeoff": "每 18 Hz UVE 帧占 1/2 TRIP 引擎分 4 周期输出 8 帧 36 fps 画面；交错注入特征预计降延迟 35%，不具几何审计保证", "source_url": "https://x.com/elonmusk/status/2124458557525397780"}, {"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "Tesla End-to-End Driving + UVE", "entity": "Tesla", "mechanism": "通用视觉编码器面向 FSD、Robotaxi 与 Optimus 共享提取时空特征，馈入约 3B 驾驶模型将约 20 亿输入 token 端到端映射为转向与加减速动作", "metric_or_tradeoff": "处理 7 相机 36 fps 5MP 30 秒历史及 100 Hz 运动学与 48 kHz 音频；FSD v14.x 已运行轻量自然语言推理", "source_url": "https://x.com/aelluswamy/article/1981644831790379245"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Tesla Neural World Simulator", "entity": "Tesla", "mechanism": "基于车队精选数据训练因果神经世界模拟器，输入当前状态与策略动作合成未来多视角传感器画面，支持对抗场景构造与闭环强化学习", "metric_or_tradeoff": "可连续推演超 6 分钟并同步生成 8 相机 24 fps 画面，已迁移至 Optimus 工厂导航；依赖动作响应与交通物理保真度", "source_url": "https://x.com/aelluswamy/article/1981644831790379245"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Tesla Generative Gaussian Splatting (GGS)", "entity": "Tesla", "mechanism": "以量产车多相机视频为输入，通过神经网络前馈直接预测动态三维高斯表征并与端到端驾驶模型联合训练，绕过传统逐场景初始化与迭代优化", "metric_or_tradeoff": "单次场景生成耗时约 220 ms（传统 3DGS 需数十分钟），存在感知真实感与遮挡区几何物理准确性的安全权衡", "source_url": "https://x.com/aelluswamy/article/1981644831790379245"}]
---

<a id="digest-a6b129b09caef4ae"></a>
# Tesla FSD V15：从 3DGS 到生成式世界模型的技术路径拆解

2026-11-23 · David Chang (@David\_yc607) · 有来源缺口

[本地原件归档](../../../raw/a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879) · 固定材料版本 `digest-material-a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879@1` · [一手原站](https://x.com/David_yc607/status/2124806306762563629)

> [!IMPORTANT]
> 用户关注点（TG）：这篇文章好好

## 观点

- 观点：==Tesla FSD V15 的 Reality View 属以 UVE 特征为条件的车端 1B 扩散视频生成，与 GGS 及神经世界模拟器分属独立管线==。
- 定义：Universal Vision Encoder（UVE）面向 FSD、Robotaxi 与 Optimus 共享特征，分叉驱动 3B 驾驶与 1B 渲染。
- 背景与归属：据 Elon Musk、Ashok Elluswamy 披露、SIGGRAPH 2023 论文及观察者 David Chang 拆解；第三方分析。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1. Our method achieves real-time rendering of radiance fields with quality that…](assets/auto_pdf_a6b129b0_fig1.webp)
![原论文 p.5 · Fig. 2. Optimization starts with the sparse SfM point cloud and creates a set of 3D G…](assets/auto_pdf_a6b129b0_fig2.webp)
![原论文 p.5 · Fig. 3. We visualize the 3D Gaussians after optimization by shrinking them 60% (far r…](assets/auto_pdf_a6b129b0_fig3.webp)
![原论文 p.6 · Fig. 4. Our adaptive Gaussian densification scheme. Top row (under- reconstruction)…](assets/auto_pdf_a6b129b0_fig4.webp)
![原论文 p.7 · Fig. 5. We show comparisons of ours to previous methods and the corresponding ground…](assets/auto_pdf_a6b129b0_fig5.webp)
![原论文 p.8 · Fig. 6. For some scenes (above) we can see that even at 7K iterations (∼5min for this…](assets/auto_pdf_a6b129b0_fig6.webp)
![原论文 p.10 · Fig. 7. Initialization with SfM points helps. Above: initialization with a random po…](assets/auto_pdf_a6b129b0_fig7.webp)
![原论文 p.10 · Fig. 8. Ablation of densification strategy for the two cases "clone" and "split" (Se…](assets/auto_pdf_a6b129b0_fig8.webp)
![原论文 p.10 · Fig. 9. If we limit the number of points that receive gradients, the effect on visua…](assets/auto_pdf_a6b129b0_fig9.webp)
![原论文 p.11 · Fig. 10. We train scenes with Gaussian anisotropy disabled and enabled. The use of a…](assets/auto_pdf_a6b129b0_fig10.webp)
![原论文 p.11 · Fig. 11. Comparison of failure artifacts: Mip-NeRF360 has “floaters” and grainy appe…](assets/auto_pdf_a6b129b0_fig11.webp)
![原论文 p.11 · Fig. 12. In views that have little overlap with those seen during training, our meth…](assets/auto_pdf_a6b129b0_fig12.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架

2026 年 11 月推送的 Tesla FSD V15 上线类 GTA 俯视界面 Reality View，引发对其是否采用 3DGS 实时渲染的猜测。拆解这一真问题需回到 Tesla 端到端 Physical AI 的三项约束：维度诅咒、中间可解释性与闭环评测。

结合 Elon Musk 2026-11-22 披露与 Ashok Elluswamy 在 ICCV 2025（国际 Computer Vision 即计算机视觉顶会）的演讲，Tesla 以共享视觉底座加四条独立管线运作：

- 共享视觉底座 UVE：升级版 UVE 从车载视频提取外观、空间关系与上下文特征，供 FSD、Robotaxi 与 Optimus 共用（各自完整权重与部署独立）。
- 车端条件扩散分叉：输入约 3B 驾驶模型的近期 UVE 特征在车端分叉，接入约 1B 条件 mean-flow 扩散模型（云端像素世界模型的轻量蒸馏版）；对上一帧 Reality View 加噪去噪，输出 8 帧、36 fps 视频块。
- 算力调度与延迟优化：每个 18 Hz UVE 帧占 1/2 颗 TRIP 引擎并分摊 4 周期；沿 diffusion transformer 层交错注入更新 UVE 特征预计可降延迟约 35%。

## 四套世界技术分工与 220 ms 前馈重建边界

| 技术模块 | 目标 | 关键机制与量化指标 | 管线边界 |
| :--- | :--- | :--- | :--- |
| Generative Gaussian Splatting（GGS） | 重建 | 从量产车相机前馈预测三维高斯，单次约 220 ms，可与驾驶模型联训 | 显式输出 Gaussian Splats，免初始化 |
| Neural World Simulator | 预测 | 按状态与动作推演未来；ICCV 实演 >6 分钟、8 相机 24 fps，已迁 Optimus | 服务合成数据、对抗评测与闭环 RL |
| End-to-End Driving Model | 行动 | 3B 模型消费 7 相机 36 fps 5MP 30s、100 Hz 运动学与 48 kHz 音频约 20 亿 token | 日均 500 年车队数据，输出 2 动作 token |
| Reality View | 呈现 | 基于 18 Hz UVE 分叉运行约 1B 扩散模型，生成 8 帧 36 fps 俯视画面 | 条件视频生成，无证据先建显式高斯 |

追溯三维重建基线，Bernhard Kerbl 与 George Drettakis（简称 Drettakis，Inria 图形学学者）在 SIGGRAPH 2023（《ACM Transactions on Graphics》，Graphics 即计算机图形学顶刊，arXiv:2308.04079；页面集成代码工具 CatalyzeX、社区 GotitPub 与公式引擎 MathJax）提出传统 3DGS，以三维椭球 Gaussian Splats（高斯泼溅基元）实现 1080p、>=30 fps 渲染，但单场景需多图标定与十余分钟优化，在直行弱视差与动态交通中受限。

- 传统 3DGS 逐场景分钟级优化且弱视差失效 → Tesla 推出 Generative Gaussian Splatting（生成式高斯泼溅，由网络前向直接预测动态三维高斯） → ==单次重建压至约 220 ms 且支持动态目标与联合训练==（失效边界：1/0.22≈4.5 Hz 忽略流水线开销，货车遮挡处可能按统计先验漏掉隐藏行人）。
- 传统显式线框难以传达端到端意图 → 车端 UVE 分叉 1B 条件均值流扩散生成 Reality View → ==每帧占半颗 TRIP 引擎分 4 周期，交错注入预计再降 35% 延迟==（失效边界：生成像素追求视觉真实感，不构成可审计感知信号）。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| :--- | :--- | :--- |
| 管线解耦 | 市场猜 Reality View 用 3DGS | 本工作台核查：Musk 确认系 1B 扩散分支，与 220 ms GGS 及 24 fps 世界模拟器解耦 |
| 历史演进 | 旧版为轻量图形管线 | 本工作台推断：工作区另录早期 MCU3 曾涉 Godot/Unreal，现已转条件视频生成 |

---

## 原文摘录与一手信源存证

> 视觉编码器先从真实摄像头画面中提取特征，再由生成模型利用这些特征，直接合成连续的可视化视频。
> — 原文摘录，文字段落 1；证据 `digest-material-a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879-excerpt-1@3`

> 生成式模型可以补全一个看起来合理的世界，但它补全的内容未必是真实世界。
> — 原文摘录，文字段落 2；证据 `digest-material-a6b129b09caef4aebedcfbcde8c1a924bb8f040bac1dcc7bdba8bb8bb3879879-excerpt-2@3`

一手材料：

- Elon Musk on FSD v15 Reality View, Universal Vision Encoder & Conditional Mean-Flow Diffusion Architecture · Elon Musk (@elonmusk) / Tesla · [原站](https://x.com/elonmusk/status/2124458557525397780) · [主体档案：Tesla](../entities/companies/Tesla.md) / [主体档案：Tesla AI](../entities/companies/Tesla%20AI.md) / [主体档案：Elon Musk](../entities/people/Elon%20Musk.md) · [本地原件](../../../raw/36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec)
  材料版本 `digest-material-36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec@1`；获取方式 `fxtwitter_api`。
  > We’ve had a ~pixel-perfect world model since last year, which is critical for synthetic data generation. — 原文提取
  > The (much) smaller version of that in the car is a conditional mean-flow model, based on the recent sequence of Tesla Universal Vision Encoder features, which are the same ones that are plugged into the 3B encoder model that produces the driving actions. — 原文提取
- Tesla's approach to Autonomy (ICCV 2025 WDFM-AD Keynote Companion Article) · Ashok Elluswamy (@aelluswamy) / Tesla AI · [原站](https://x.com/aelluswamy/article/1981644831790379245) · [主体档案：Tesla](../entities/companies/Tesla.md) / [主体档案：Tesla AI](../entities/companies/Tesla%20AI.md) / [主体档案：Ashok Elluswamy](../entities/people/Ashok%20Elluswamy.md) · [本地原件](../../../raw/2a63360ad2b6d15608ba74d1241527e4b7a739002ce6534ee7cf8ecb2fd1c443)
  材料版本 `digest-material-2a63360ad2b6d15608ba74d1241527e4b7a739002ce6534ee7cf8ecb2fd1c443@1`；获取方式 `http_micromessenger`。
  > I had the pleasure of presenting some of the recent work on behalf of the @Tesla\_AI team at the International Conference of Computer Vision this week. — 原文提取
  > Such simulation can be used to validate newer driving models against historical d. — 原文提取
- 3D Gaussian Splatting for Real-Time Radiance Field Rendering (SIGGRAPH 2023) · Inria (GraphDeco) · Bernhard Kerbl et al. · [原站](https://arxiv.org/abs/2308.04079) · [主体档案：Inria](../entities/labs/Inria.md) / [主体档案：Bernhard Kerbl](../entities/people/Bernhard%20Kerbl.md) · [本地原件](../../../raw/48882a8a2030ded10937b2aea534536f461829d6518b281d3afb2adb9787b611)
  材料版本 `digest-material-48882a8a2030ded10937b2aea534536f461829d6518b281d3afb2adb9787b611@1`；获取方式 `http_full_text`。
  > Abstract:Radiance Field methods have recently revolutionized novel-view synthesis of scenes captured with multiple photos or videos. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已读取入库原文及三份上游一手材料（Elon Musk 2026-11-22 Reality View 架构说明、Ashok Elluswamy ICCV 2025 配套长文、Bernhard Kerbl 等人 SIGGRAPH 2023 3DGS 论文），补齐 1B/3B 分叉、18 Hz UVE、1/2 TRIP 引擎、36 fps/8 帧视频块、35% 延迟优化、20 亿输入 token 与 500 年/日车队数据等关键量化口径，并完成跨口径边界核查。

来源缺口：

- `not_disclosed`：Tesla 未公开 FSD v15 Reality View 约 1B 扩散模型的端到端实测延迟毫秒数、35% 延迟优化方案的落地时间，以及其内部是否包含显式三维几何约束。 [线索](https://x.com/elonmusk/status/2124458557525397780)
- `not_disclosed`：ICCV 2025 披露的 Generative Gaussian Splatting 约 220 ms 单次生成耗时未说明对应硬件配置、流水线并行度与车端部署边界。 [线索](https://x.com/aelluswamy/article/1981644831790379245)
- `unavailable`：一手获取失败：2)Tesla FSD V15 ,不仅仅是画质升级：从 3DGS 到生成式世界模型，Tesla 究竟在做什么？ (ValueError) [线索](https://x.com/David_yc607/status/2124806306762563629)

[返回赛道总览](../赛道总览.md#digest-a6b129b09caef4ae) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
