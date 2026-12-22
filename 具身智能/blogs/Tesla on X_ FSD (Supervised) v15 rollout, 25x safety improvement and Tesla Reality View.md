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

- 观点：==Tesla 借 FSD v15 推跨本体 UVE 与 1B 端侧扩散量产，25 倍安全改善缺基线==。
- 定义：v15.0.1（2026.38.6.11）推向北美 AI4/HW4，上线 Tesla Reality View。
- 背景与归属：Tesla 官方及 Musk、Elluswamy、Phil Duan 发布；厂商宣发。

## 命题界定、主旨定义与操作框架

2026-11-21 Tesla 启动 FSD (Supervised) v15.0.1 推送，以共享视觉底座拉升安全上限，并用实时扩散界面替代显式线框。结合发行说明、Leading AI（AI 负责人）Ashok Elluswamy、Leading Self-Driving（自动驾驶负责人，Self-Driving 即自动驾驶系统）Phil Duan 与 Musk 补述：

- 共享 UVE 与 25 倍安全口径：升级后的 Tesla Universal Vision Encoder（UVE）经百万视频预训练，由 FSD、Robotaxi 与 Optimus 共享并输入约 3B 驾驶编码器；46.5s 4K 演示标注与 Robotaxi 统一网络。官方称安全关键接管率改善 25x，Phil Duan 称需聚合数百万英里显现。
- 端侧扩散界面 Tesla Reality View（实时生成式实景可视化界面）：从上方虚拟视角流式呈现环境，叠加路径丝带、转向箭头、50 限速与泊车图钉，传达车辆意图。
- 端到端导航与实用功能：起终点导航改为车队路线偏好端到端学习，强化小动物、坑洼、深积水与夜间手势识别；新增 Speed Camera Slowdown（测速摄像头自动减速）、Bike Rack Mode（简称 Rack Mode，支持后挂自行车架启用 FSD），并将 Autoshift（自动换挡）与 FSD 换挡预测统一。

## 1B 条件均值流扩散调度与核查边界

| 架构维度 | 车端实现与量化参数 | 来源 |
| :--- | :--- | :--- |
| 云端基座与分叉 | 去年建成像素级世界模型用于合成数据；车端从 UVE 分叉独立运行约 1B 条件均值流扩散模型 | Musk (11-22) |
| 去噪与算力优化 | 对上一帧加噪去噪出 8 帧 36 fps 视频块；18 Hz UVE 占 1/2 颗 TRIP 引擎分 4 周期，交错注入预计降延迟 35% | Musk & 发行说明 |

- 显式线框难传达端到端意图 → UVE 分叉 1B 条件均值流扩散流式生成实景 → ==总算力低于旧可视化并输出 8 帧 36 fps 画面，交错注入预计降延迟 35%==（失效边界：当前受 AI4 算力限制延迟偏高，待实车验真）。
- 百万视频预训练与车队偏好学习 → 共享 UVE 驱动 3B 驾驶网络 → ==官方宣称车队聚合口径下安全关键接管率较 v14 改善 25x==（失效边界：缺 v14/v15 绝对接管里程基线，仍受 Supervised 监督条款约束）。

## 交叉核查与口径边界

| 核查项 | 官方口径 | 一手实证/边界 |
| :--- | :--- | :--- |
| 安全基线与同源 | 改善 25x；Elluswamy 称同一模型渲染 | 本工作台核查：缺绝对基线；Musk 澄清系独立 1B 扩散分支，与 3B 动作解耦 |
| 硬件与法律边界 | 演示标注 Self-Driving Engaged | 本工作台推断：限北美 AI4/HW4 且保留人工监督条款，不构成无人驾驶 |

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
