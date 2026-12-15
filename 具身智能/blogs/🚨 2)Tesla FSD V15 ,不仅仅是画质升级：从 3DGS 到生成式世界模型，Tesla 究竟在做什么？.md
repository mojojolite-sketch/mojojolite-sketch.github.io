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

## 针对性追查与回应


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

## 观点

- 观点：Tesla FSD V15 的 Reality View 属于以 UVE 特征为条件的车端扩散视频生成，与 2025 年公开的生成式高斯泼溅（GGS）及神经世界模拟器分属不同技术管线。
- 定义：Universal Vision Encoder（UVE）面向 FSD、Robotaxi 与 Optimus 共享时空特征，分叉驱动 3B 驾驶决策与 1B 车端可视化，尚缺遮挡区几何物理校验标准。
- 背景与归属：自动驾驶从业者 David Chang（@David_yc607）于 X 撰文拆解，综合 Elon Musk 与 Ashok Elluswamy 一手披露及 SIGGRAPH 2023 论文，场景与利益属第三方技术观察。

## V15 架构分叉：共享 UVE 底座与 1B 扩散可视化

2026 年 11 月（November 2026）推送的 Tesla FSD V15 引入两项结构调整，使车机画面呈现类似 GTA 的实时俯视视角（Novel View Synthesis，新视角合成），覆盖全屏、地图与分屏界面。

- 共享视觉底座 UVE：升级版 Universal Vision Encoder（通用视觉编码器）面向 FSD、Robotaxi 与 Optimus 共用，从连续车载视频中提取物体外观、空间关系、运动变化与场景上下文特征，向下游提供统一表征（三类产品完整网络权重与部署架构仍各自独立）。
- 车端条件扩散路径：早期车机可视化依赖感知输出驱动轻量化图形管线并调用预置三维素材；V15 Reality View 改由端到端生成视频直接呈现。依据 Elon Musk 披露，车端复用输入约 3B 驾驶动作模型的同一段近期 UVE 特征序列，分叉接入约 1B 条件 mean-flow 扩散模型（云端自 2025 年运行近像素级世界模型用于合成数据，车端为其轻量蒸馏版本）。
- 算力与帧率约束：该 1B 扩散模型对上一帧 Reality View 生成结果加噪并去噪，输出 UI 屏幕分辨率的 8 帧、36 fps 视频块；每个 18 Hz UVE 帧占用 1/2 颗 TRIP 引擎并分摊至 4 个周期执行。受车端算力限制当前延迟偏高，沿 diffusion transformer 层交错注入更新的 UVE 特征预计可削减约 35% 延迟。

## 四套世界技术分工：重建、预测、行动与呈现

结合 2025 年 10 月 24 日 Tesla AI 负责人 Ashok Elluswamy 在 ICCV 2025 发布的《Tesla's approach to Autonomy》与 2026 年 11 月 Musk 的最新说明，Tesla 公开的四套物理世界（Physical AI）技术各自承担独立目标，现有公开材料尚未证明其共用同一三维表示或模型权重。

| 技术模块 | 目标定位 | 关键机制与一手量化指标 | 边界与区分 |
| --- | --- | --- | --- |
| Generative 3DGS（GGS） | Reconstruct the World | 神经网络从量产车多相机画面前馈预测三维高斯空间表示，单次生成约 220 ms，可与驾驶模型联合训练 | 面向三维重建与新视角渲染，显式输出 Gaussian Scene |
| Neural World Simulator | Predict the World | 输入当前状态与动作因果推演未来传感器画面；ICCV 2025 实演超 6 分钟、8 相机 24 fps 实时生成，已迁移至 Optimus 工厂导航 | 服务合成数据、对抗评测与闭环 RL，24 fps 与车机显示帧率无关 |
| End-to-End Driving Model | Act in the World | 约 3B 模型消费 7 相机 36 fps 5MP 30 秒历史（5×5 patch）、导航、100 Hz 运动学与 48 kHz 音频共约 20 亿输入 token，输出转向与加减速 2 个动作 token | 依托每日等效 500 年车队数据训练，FSD v14.x 已运行轻量自然语言推理 |
| Reality View | Visualize the World | 基于 18 Hz UVE 特征分叉运行约 1B 扩散模型，生成 8 帧 36 fps 车机俯视画面 | 属条件视频生成路径，缺乏公开证据表明其先构建显式 Gaussian 再执行 Splatting |

## 从传统 3DGS 到 Tesla GGS：220 ms 前馈重建与安全边界

2023 年 Bernhard Kerbl、Georgios Kopanas、Thomas Leimkühler 与 George Drettakis（Inria GraphDeco）在 SIGGRAPH 2023（ACM TOG 42(4)）发表《3D Gaussian Splatting for Real-Time Radiance Field Rendering》，以大量半透明三维椭球体（Position、各向异性 Covariance、视角相关 Color 与 Opacity）替代传统三角形 Mesh 与高开销 NeRF 光线查询，通过 GPU 并行可见性感知泼溅实现无界场景 1080p、30 fps 以上实时渲染。

- 传统 3DGS 的车载瓶颈：3DGS 的实时性针对渲染阶段（Rendering），单场景重建（Reconstruction）仍需多图标定与反复迭代优化，耗时达数分钟至数十分钟。真实驾驶面临四重约束：车辆直线行驶导致远处物体视差极小；行人、自行车与社会车辆持续动态变化；遮挡区域缺乏有效观测；行车过程无法等待离线优化。
- GGS 的前馈范式与算术陷阱：Ashok 在 ICCV 2025 展示的 Tesla GGS 将逐场景迭代求解转为海量多相机时序数据训练后的前向推理，免去每场景初始化并支持动态物体建模，单次生成耗时约 220 ms。简单换算 1 ÷ 0.22 约合每秒 4.5 次，但受流水线、并行度、时间窗与未披露硬件边界影响，该指标等同于完整三维世界 4.5 Hz 实时更新缺乏依据。
- 感知真实感与物理准确性权衡：前馈生成式重建借助道路连续性、建筑立面与车辆形状等空间先验补全弱视差区，但在计算效率、泛化能力与几何精度之间存在取舍。当货车遮挡后方路面时，生成模型可能依据统计先验补全出自然平整的空旷路面而遗漏隐藏行人，Perceptual Realism（感知真实感）与 Geometric / Physical Accuracy（几何与物理准确性）存在安全鸿沟，未来仍需与几何约束、时间一致性及安全评测体系并行。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| Reality View 算力与架构 | 仅称 Musk 披露 UVE 条件生成视频路径，未列具体算力与帧率 | 本工作台核查：Musk 2026-11-22 一手帖确认约 1B mean-flow 扩散模型，占 1/2 TRIP 引擎分 4 周期输出 8 帧 36 fps，交错注入特征可降延迟约 35% |
| 驾驶与可视化耦合关系 | 指出驾驶网络与 Reality View 共享 UVE 特征，未明确参数规模 | 本工作台核查：Musk 披露 UVE 分别馈入约 3B 驾驶模型与约 1B 扩散可视化分支，屏幕生成像素不构成决策链路可审计感知信号 |
| 220 ms 与 24 fps 归属 | 提醒 220 ms 属 GGS、24 fps 属世界模拟器，勿与 V15 显示混淆 | 本工作台核查：Ashok ICCV 2025 原文确认两者分属前馈重建与 8 相机闭环仿真，均未公开与车机 Reality View 共享同一管线 |
| 早期车机渲染引擎基线 | 称 Tesla 早期以类网页轻量化可视化替代 Unity 等商业引擎 | 本工作台核查：工作区既有记录显示早期可视化与 AMD Ryzen MCU3 固件曾涉及 Godot 与 Unreal Engine，历史版本口径存在演进差异 |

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
