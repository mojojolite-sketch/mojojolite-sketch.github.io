---
title: "Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View（特斯拉启动 FSD v15 推送、宣称 25 倍安全改善并上线 Reality View）"
type: blog_digest
sector: "具身智能"
source: "Tesla"
published_at: "2026-11-21"
raw_sha256: "6be4a7b323bbf96f602060a0721bcad901d0b3ffcfca09a0308225d912bb06f6"
material_version: "digest-material-6be4a7b323bbf96f602060a0721bcad901d0b3ffcfca09a0308225d912bb06f6@1"
origin_url: "https://x.com/Tesla/status/2124222447855743019"
trigger_source: "Tesla"
trigger_url: "https://x.com/Tesla/status/2124222447855743019"
trigger_title: "Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.8646
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "x"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "Tesla Reality View / FSD v15", "entity": "Tesla", "mechanism": "车端从 Universal Vision Encoder (UVE) 特征序列分叉，以约 1B 条件均值流扩散模型对上一帧加噪去噪生成实景，与 3B 驾驶动作模型共享视觉底座。", "metric_or_tradeoff": "输出 8 帧 36 fps 屏幕分辨率视频块，总算力低于旧可视化，但当前渲染延迟偏高，需交错注入 UVE 特征降约 35% 延迟。", "source_url": "https://x.com/elonmusk/status/2124458557525397780"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Universal Vision Encoder (UVE)", "entity": "Tesla", "mechanism": "在数百万条互联网视频上预训练通用视觉编码器，并在 FSD、Robotaxi 与 Optimus 间共享特征表征以提升泛化与数据效率。", "metric_or_tradeoff": "官方宣称 FSD v15 相对 v14 安全关键接管率改善 25 倍，但未披露绝对接管里程基线与样本统计口径。", "source_url": "https://x.com/Tesla/status/2124222447855743019"}, {"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "FSD v15 AI4 / HW4 端侧推理管线", "entity": "Tesla", "mechanism": "在北美 AI4/HW4 车端部署 3B 驾驶动作编码器与 1B Reality View 扩散分支，后者以半个 TRIP 引擎按 18 Hz UVE 帧率分摊 4 周期运行。", "metric_or_tradeoff": "仅占 1/2 TRIP 引擎实现 36 fps 实时生成且总算力低于旧方案，但算力约束导致当前端到端画面延迟偏高。", "source_url": "https://x.com/elonmusk/status/2124458557525397780"}]
---

<a id="digest-6be4a7b323bbf96f"></a>
# Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View（特斯拉启动 FSD v15 推送、宣称 25 倍安全改善并上线 Reality View）

2026-11-21 · Tesla · 有来源缺口

[本地原件归档](../../../raw/6be4a7b323bbf96f602060a0721bcad901d0b3ffcfca09a0308225d912bb06f6) · 固定材料版本 `digest-material-6be4a7b323bbf96f602060a0721bcad901d0b3ffcfca09a0308225d912bb06f6@1` · [一手原站](https://x.com/Tesla/status/2124222447855743019)

## 观点
- 观点：Tesla 借 FSD (Supervised) v15 将 跨本体通用视觉编码器 与 端侧扩散渲染 推向实车量产，25 倍安全改善宣称仍缺绝对基线。
- 定义：v15.0.1（2026.38.6.11）面向北美 AI4/HW4 推送，共享视觉底座并上线 1B 扩散界面 Tesla Reality View，延迟与基线待验证。
- 背景与归属：Tesla 官方账号及 CEO Elon Musk 等高管发布，利益披露为厂商产品宣发与技术架构自述。

## 共享视觉底座与 25 倍安全改善宣称

Tesla 于 2026 年 11 月 21 日在 X 宣布启动 FSD (Supervised) v15 首批推送（车端发行版本号 v15.0.1 / 软件版本 2026.38.6.11，面向北美 AI4 / HW4 车辆），对端到端驾驶网络的各个环节进行整体升级。

- 跨本体共享视觉编码器：发行说明明确升级后的视觉编码器（Elon Musk 次日命名为 Universal Vision Encoder，简称 UVE）在 FSD、Robotaxi 与 Optimus 三条产品线间共享。该编码器在数百万条互联网视频上完成预训练，用于提升跨场景泛化能力与数据效率。
- 端到端驾驶动作网络：Elon Musk 披露，UVE 输出的近期特征序列直接输入至一个 3B 参数编码器模型，由其生成车辆驾驶动作；官方 46.5s（3840x2160）演示视频中同时标注 Neural Network unified with Robotaxi。
- 25 倍安全改善与聚合口径：Tesla 官方帖文称安全关键场景处理能力提升 25 倍（25x），发行说明进一步界定为安全关键接管率（critical intervention rate）改善 25 倍。Tesla 自动驾驶负责人 Phil Duan 同日补充称，v15 在整个车队层面较 v14 安全 25 倍，由于单次行程本身安全性已较高，个体驾驶难以直观感知，差异需在聚合数百万英里里程后显现。

## Tesla Reality View 的条件均值流扩散架构与车端算力调度

本次更新最具可见度的产品变化是上线实时生成式可视化界面 Tesla Reality View，以单一端到端实景画面替代传统基于显式感知信号的几何线框渲染，并从车辆上方的任意虚拟视角持续流式输出环境画面。

| 架构维度 | 工程实现与量化参数 | 来源口径 |
|---|---|---|
| 云端上游基座 | 去年起已建成近乎像素级世界模型，主要用于生成合成训练数据 | Elon Musk (2026-11-22) |
| 车端生成模型 | 轻量化 条件均值流扩散模型（约 1B 参数），从 UVE 特征序列分叉独立运行 | Elon Musk (2026-11-22) |
| 生成与去噪机制 | 输入上一帧 Reality View 生成画面并叠加噪声，去噪还原当前帧实景 | Elon Musk (2026-11-22) |
| 输出规格 | 每次生成 8 帧、36 fps、匹配中控 UI 屏幕分辨率的小型视频块 | Elon Musk (2026-11-22) |
| 车端算力预算 | 每帧 18 Hz UVE 由 1/2 个 TRIP 引擎处理并分摊至 4 个周期；总算力低于旧显式可视化 | Elon Musk & 发行说明 |
| 延迟现状与优化 | 受车端算力约束当前延迟偏高；计划在扩散 Transformer 层间交错注入新 UVE 特征，预计降低约 35% 延迟 | Elon Musk (2026-11-22) |

在交互定位上，Tesla AI 负责人 Ashok Elluswamy 表示，Reality View 承担向驾驶员传达车辆意图的功能，画面叠加蓝色规划路径丝带、转向箭头、50 限速标识与泊车目标图钉，使用户能够直观查看并控制 FSD 的下一步规划（官方视频展示了金门大桥、隧道及夜间多车道路的实景渲染效果）。

## 端到端导航学习与细分场景能力扩展

除底层视觉与可视化重构外，FSD v15.0.1 同步扩大了端到端数据驱动在导航与长尾障碍物处理中的覆盖面：

- 车队偏好学习导航：行程起终点导航改为基于车队路线偏好数据进行端到端学习，后续 v15 迭代计划将该机制扩展至全程路线；泊车选位同步引入个性化历史泊车记录。
- 长尾目标与手势识别：增强对道路标识、小动物、道路碎屑、防滑链、坑洼、路面细节及深积水的检测；官方演示视频同时展示夜间路口交警或现场人员手势识别（Human gesture recognition）。
- 车速与实用功能补齐：优化学区（school zones）与恶劣天气下的自然车速控制；新增测速摄像头自动减速（Speed Camera Slowdown）；新增自行车架模式（Bike Rack Mode），允许车辆加装后挂式自行车架或类似拖钩配件时启用 FSD。
- 座舱监测与换挡协同：改进驾驶员佩戴帽子与墨镜时的注意力监测；Autoshift 自动换挡与 FSD 换挡预测完成统一。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 25 倍安全改善 | 相对 v14 安全关键接管率改善 25 倍，需百万英里聚合体现 | 本工作台核查：未披露 v14 与 v15 绝对接管里程基线及统计定义，单凭倍数无法换算事故间隔 |
| Reality View 同源性 | Ashok Elluswamy 称由同一端到端驾驶模型直接渲染实景 | 本工作台核查：Elon Musk 次日明确其为从 UVE 分叉的独立约 1B 扩散分支，与 3B 动作模型解耦 |
| 车端算力与延迟 | 总算力低于旧显式可视化，占半个 TRIP 引擎 | 本工作台推断：受限于 AI4 车端算力，当前渲染延迟偏高，优化后降约 35% 仍需实车验证 |
| 硬件与法律边界 | 官方视频标注 Self-Driving Engaged 且与 Robotaxi 统一 | 本工作台核查：发行说明限北美 AI4/HW4，仍保留 Supervised 人工监督条款，不构成无人驾驶 |

---

## 原文摘录与一手信源存证

> Tesla 官方在 X 宣布 FSD v15 启动首批推送，升级端到端驾驶网络与共享视觉编码器（宣称安全关键接管场景改善 25 倍），并上线实时生成式可视化界面 Tesla Reality View 替代传统几何线框渲染。
> — 原文摘录，文字段落 1；证据 `digest-material-6be4a7b323bbf96f602060a0721bcad901d0b3ffcfca09a0308225d912bb06f6-excerpt-1@2`

一手材料：

- Tesla on X: FSD (Supervised) v15 rollout, 25x safety improvement and Tesla Reality View · Tesla (@Tesla) · [原站](https://x.com/Tesla/status/2124222447855743019) · [主体档案：Tesla](../entities/companies/Tesla.md) · [本地原件](../../../raw/8d24db6d1900f62477218318796761cb0851f032f02baebb21825f660f387dda)
  材料版本 `digest-material-8d24db6d1900f62477218318796761cb0851f032f02baebb21825f660f387dda@1`；获取方式 `tg_approved_full_text`。
  > Navigation for start & end of the trip now learns end-to-end from fleet route preferences. Later v15 releases will expand this to the entire route. — 原文提取
  > You also should notice better detection of signs, animals, debris, potholes and standing water, plus more natural speed handling in school zones and inclement weather. — 原文提取
- Elon Musk on FSD v15 Reality View, Universal Vision Encoder & Conditional Mean-Flow Diffusion Architecture · Elon Musk (@elonmusk) / Tesla · [原站](https://x.com/elonmusk/status/2124458557525397780) · [主体档案：Tesla](../entities/companies/Tesla.md) / [主体档案：Tesla AI](../entities/companies/Tesla%20AI.md) / [主体档案：Elon Musk](../entities/people/Elon%20Musk.md) · [本地原件](../../../raw/36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec)
  材料版本 `digest-material-36e2e2e676a9a17426de0627c6f341ce52ca197d499c786161828af061d11fec@1`；获取方式 `fxtwitter_api`。
  > We’ve had a ~pixel-perfect world model since last year, which is critical for synthetic data generation. — 原文提取
  > The (much) smaller version of that in the car is a conditional mean-flow model, based on the recent sequence of Tesla Universal Vision Encoder features, which are the same ones that are plugged into the 3B encoder model that produces the driving actions. — 原文提取

归属与范围：已核验 Tesla 官方 X 原帖与 46.5s 4K 演示视频、FSD (Supervised) v15.0.1（2026.38.6.11）车端发行说明、Ashok Elluswamy 与 Phil Duan 同日补述，以及 Elon Musk 2026-11-22 披露的 Universal Vision Encoder 与 1B 条件均值流扩散模型工程细节；已完成 25 倍安全宣称缺少绝对基线及渲染与动作分支解耦口径的交叉核查。

来源缺口：

- `not_disclosed`：Tesla 宣称 FSD v15 较 v14 在安全关键接管率（critical intervention rate）改善 25 倍，但未披露 v14 与 v15 的绝对接管里程基线、聚合样本总里程及安全关键接管的统计界定标准。 [线索](https://x.com/Tesla/status/2124222447855743019)
- `not_disclosed`：Tesla 未公开 Universal Vision Encoder（UVE）的具体参数量与数百万条互联网视频预训练集的构建口径，亦未说明 3B 驾驶动作模型与此前大参数模型路线之间的对应关系。 [线索](https://x.com/elonmusk/status/2124458557525397780)
- `not_disclosed`：Elon Musk 承认 Reality View 当前端侧渲染延迟偏高并提出可降约 35% 延迟的优化方向，但未披露当前毫秒级延迟实测值以及 AI4/HW4 之外旧款硬件（如 HW3）的适配安排。 [线索](https://x.com/elonmusk/status/2124458557525397780)

[返回赛道总览](../赛道总览.md#digest-6be4a7b323bbf96f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
