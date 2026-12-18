---
title: "InSpatio（影溯）3D 世界模型与空间仿真栈：WorldFM 实时帧生成、QuerySplat 无位姿重建与 Topos 物理边界"
type: blog_digest
sector: "具身智能"
source: "InSpatio (影溯) & arXiv (cs.CV)"
published_at: "2026-11-02"
raw_sha256: "a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91"
material_version: "digest-material-a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91@1"
origin_url: "https://www.inspatio.com/blog/introducing-topos"
trigger_source: "智东西"
trigger_url: ""
trigger_title: "成本压至1/10！告别人海采数，具身数据Token工厂要如何跑通？"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.9549
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "InSpatio-WorldFM / World 1.5", "entity": "InSpatio", "mechanism": "抛弃自回归视频窗慢生成，采用实时生成式单帧模型加两步 DMD 蒸馏（t_mid=200）实现多视角一致交互空间探索，World 1.0 基座规模 1.3B。", "metric_or_tradeoff": "512x512 分辨率在 H 卡跑出 25 FPS、RTX 4090 跑出 10 FPS，但论文自认存在动态内容弱、运动边界受限与帧间抖动", "source_url": "https://www.inspatio.com/blog/introducing-topos"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "QuerySplat + Topos 实景转仿真管线", "entity": "InSpatio", "mechanism": "通过无位姿前馈 3DGS（QuerySplat，基于 VGGT-Omega 解耦几何先验与外观）重建空间，再由 Topos 拆分为对象级可编辑结构并计划挂载基础碰撞属性。", "metric_or_tradeoff": "DL3DV 提效 +2.30 dB PSNR，H200 4 视角仅 0.949 秒但 300 视角飙至 255.7 秒；缺失真实摩擦与惯量动力学标定", "source_url": "https://www.inspatio.com/blog/introducing-topos"}]
---

<a id="digest-a8da6d726b085704"></a>
# InSpatio（影溯）3D 世界模型与空间仿真栈：WorldFM 实时帧生成、QuerySplat 无位姿重建与 Topos 物理边界

2026-11-02 · InSpatio (影溯) & arXiv (cs.CV) · 有来源缺口

[本地原件归档](../../../raw/a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91) · 固定材料版本 `digest-material-a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91@1` · [一手原站](https://www.inspatio.com/blog/introducing-topos)

## 观点

- 观点：由浙大 CAD&CG 章国锋与前商汤研究总监刘浩敏创立的 InSpatio（影溯），在实时帧生成（WorldFM 10–25 FPS）与无位姿 3DGS 重建（QuerySplat 4 视角 0.949 秒）给出扎实学术验证，但从视觉 3D 资产跨越至可替代真机的具身物理仿真仍隔着动力学标定与大场景算力瓶颈。
- 定义：交叉核查 InSpatio 官网与两篇 arXiv 论文（2603.11911、2608.01186），拆解 WorldFM、InSpatio-World 1.0/1.5、QuerySplat 与 Topos。
- 背景与归属：团队源自浙大 CAD&CG 与商汤 SenseMARS/StarGen；QuerySplat 联合北航虚拟现实全重实验室以 Apache 2.0 开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1: Examples of generated worlds across diverse styles, including photorealisti…](assets/auto_pdf_a8da6d72_fig1.webp)
![原论文 p.3 · Figure 2: Overview. In the offline stage, a multi-view-consistent model generates pla…](assets/auto_pdf_a8da6d72_fig2.webp)
![原论文 p.5 · Figure 3: The pipeline of InSpatio-WorldFM. The left part illustrates the conditional…](assets/auto_pdf_a8da6d72_fig3.webp)
![原论文 p.8 · Figure 4: Qualitative results of teacher model.](assets/auto_pdf_a8da6d72_fig4.webp)
![原论文 p.9 · Figure 5: Qualitative results of InSpatio-WorldFM.](assets/auto_pdf_a8da6d72_fig5.webp)
![原论文 p.10 · Figure 6: Qualitative results of InSpatio-WorldFM.](assets/auto_pdf_a8da6d72_fig6.webp)
![原论文 p.11 · Figure 7: Qualitative results of InSpatio-WorldFM.](assets/auto_pdf_a8da6d72_fig7.webp)
![原论文 p.12 · Figure 8: Qualitative results of InSpatio-WorldFM. Across observations at varying vi…](assets/auto_pdf_a8da6d72_fig8.webp)
<!-- primary-visual-gallery:end -->

## WorldFM 逐帧世界模型与 InSpatio-World 演进

- 逐帧独立推理与三阶段管线：InSpatio-WorldFM 放弃传统双向注意力视频扩散，改用 Frame Model 抑制延迟与长程漂移。
- 逐帧独立推理与三延伸：Stage I 以 PixArt-Sigma 作图像先验，Stage II 将目标噪声、点云投影显式 3D 锚点与最近参考帧隐式记忆拼接，以 PRoPE 注入相机投影矩阵（收敛与视角稳健性优于 Plücker 射线嵌入），Stage III 用 2 步 DMD 蒸馏（t_mid=200）压缩采样步数。
- 合成数据微调与实测吞吐：团队基于 DL3DV 与 RealEstate10K 抽样 16 帧片段（MapAnything 估位姿深度），并借 Unreal Engine 生成带碰撞回避真值轨迹的 Synthetic Data 受限步数微调；在 512×512 分辨率下，单张 H 系列 GPU 达约 25 FPS，RTX 4090 达 10 FPS。
- 论文自述短板与 1.0/1.5 口径区分：WorldFM 第 4.1 节坦承动态场景生成薄弱、依赖离线全景记忆导致在线运动边界，且无时序约束引起帧抖动；商业线 InSpatio-World 1.0（1.3B）在 2026 年 7 月 WorldScore-Dynamic 实时向居首（单 GPU 24 FPS），官网明示该成绩仅归属 1.0，尚未延伸至支持多图/全景输入的 1.5 版本。

## QuerySplat 无位姿 3DGS 重建与 Topos 交互模拟器

- 属性解耦双分支前馈架构：QuerySplat 以冻结 VGGT-Omega 构建自校准统一坐标系，将几何分支（12 层 Transformer、2048 维）与外观分支（6 层 Transformer）彻底解耦，每个查询预测 64 个一阶球谐高斯原语，在 64 张 A800 上渐进扩至 8,192 查询。
- 基准领先与百视角计算瓶颈：在 DL3DV-Evaluation 基准上无需相机位姿即较最优无位姿基线 YoNoSplat 平均高出 +2.30 dB PSNR（2/4/12 视角为 21.39/24.58/23.70 dB）。
- 基准领先与百视角延伸：单张 H200 上 4 视角仅耗 0.949 秒（9.436 GiB 显存），但扩至 100 与 300 视角时耗时飙升至 33.645 秒与 255.725 秒（40.773 GiB，主因 VGGT-Omega 聚合占 246.115 秒），且固定查询数受限超大复杂场景。
- Topos 对象级模拟器与 Sim-to-Real 缺口：2026 年 6 月发布的 Topos 接收单/多图、视频、LiDAR 与无人机数据，自动做对象单体化分割与碰撞/可移动属性规划并支持浏览器交互；但产品尚处 Beta 阶段，未公布摩擦系数、柔性阻尼与关节惯量校准精度。

| 模型系统 | 定位与技术路径 | 公开实测指标 | 已披露边界与限制 |
| :--- | :--- | :--- | :--- |
| WorldFM | 开源帧模型：PixArt-Sigma + PRoPE + 2 步 DMD | 512×512 单 H 卡约 25 FPS、4090 达 10 FPS | 动态生成弱、离线记忆限运动边界、存在帧抖动 |
| World 1.0/1.5 | 下一视角 4D 世界模型（State-Anchored） | 1.0（1.3B）单 GPU 24 FPS、WorldScore 实时第一 | 榜单成绩仅归属 1.0，1.5 尚无独立量化表 |
| QuerySplat | 无位姿前馈 3DGS：VGGT-Omega + 双分支查询 | DL3DV +2.30 dB；H200 4 视角 0.949 秒 | 300 视角耗时 255.7 秒，固定查询预算受限 |
| Topos | 对象级交互 3D 世界模拟器（Beta） | 支持单/多图/LiDAR 重建与浏览器端编辑 | 缺物理动力学参数校准与真机 Sim-to-Real 对照 |

## 移动端空间计算底座与学术竞赛验证

- 跨端空间定位与工业生态：团队骨干脱胎于商汤 SenseMARS 与浙大 CAD&CG，长期深耕视觉定位与空间计算，在对接 Apple ARKit、Google ARCore 等移动端空间追踪框架及 AI 空间重建基准方面具备工程积淀。
- 学术基准与竞赛背书：QuerySplat 与 WorldFM 的底层 3D 重建与位姿估计路线经受了包括 Cambridge 等经典视觉定位与重建 Challenge 场景检验，强调在无标定输入下保持几何一致性，为 Topos 对象级物理仿真提供上游资产。

- 技术渊源与生态定位：由浙大 Computer Graphics 领域专家担任 Chief Scientist 领衔，团队将 Diffusion Models 与 Generative AI 空间生成结合，目前面向 China 及全球具身开发者开放 Early Access 评测通道。

## QuerySplat 解耦消融与训练实现细节（一手论文补充）

- 论文署名与基准对比幅度：QuerySplat（arXiv:2608.01186v1，2026-08-02 发布）由 Yinglong Li、Donghui Shen、Xiaoyu Zhang、Zhichao Ye、Hongyu Wu、Aimin Hao、Guofeng Zhang 与 Haomin Liu 联合署名（北航虚拟现实技术与系统全重实验室、InSpatio Research 与浙大 CAD&CG）。在 DL3DV 基准上，QuerySplat 除较最优无位姿基线领先 +2.30 dB PSNR 外，相较需已知相机位姿的最优基线亦实现 +1.04 dB 的平均 PSNR 提升，并支持开放场景（In-the-Wild）重建、3D 场景修复及文生视频（T2V）生成视角重建。
- 双分支特征聚合消融实证：受限于全量训练算力开销，论文在基础训练阶段（150K 次迭代、4 视角插值在大型/中型/小型切分上的均值）进行了三组架构消融对比。完整双分支解耦架构（Ours）录得 22.8963 dB PSNR、0.7381 SSIM 与 0.2682 LPIPS；退化为单分支特征融合（One-branch Query）后，指标降至 20.9161 dB PSNR、0.6593 SSIM 与 0.3440 LPIPS；若进一步移除外观分支仅保留几何预测（w/o Appearance），则跌至 18.6447 dB PSNR、0.5782 SSIM 与 0.4254 LPIPS，量化验证了外观与几何显式解耦对高频纹理恢复的决定性贡献。
- 分阶段训练与正则化超参：模型以预训练 VGGT-Omega 为编码器，解码端配置 12 层几何层（N_geo=12）与 6 层外观层（N_app=6），仅在 DL3DV 的 512×512 中心裁剪图像上完成基础训练与渐进微调两阶段优化。基础阶段在 4 个随机输入视角上以 1e-4 学习率迭代 300K 步优化 1,024 个查询；Chamfer 距离与不透明度正则在前 20K 步退火归零，LPIPS 感知损失于第 100K 步引入并渐进升至 0.05 权重，以兼顾早期几何收敛与后期高频细节。

## 交叉核查与口径边界

- 具身数采工厂宣称缺实证：本工作台核查确认，全部资料源自 InSpatio 官网与团队预印本，虽视觉重建指标扎实，但并未披露所谓“成本压至 1/10”的具身数据工厂产能、单位小时成本核算及下游机器人真机迁移成功率对照。
- 物理仿真三道关卡推演：本工作台推断，从视觉漫游跨越到可替代遥操的具身仿真基建，仍须攻克接触摩擦与柔性形变标定、长程动态无抖动生成及百视角显存聚合瓶颈。

---

## 原文摘录与一手信源存证

> 大语言模型可以直接利用互联网上积累多年的网页和代码数据，通过持续训练提升模型能力；自动驾驶企业则可以依靠量产车辆的影子模式（Shadow Mode），从真实道路中持续收集行驶数据和人工接管记录。
> — 原文摘录，PDF p.1；证据 `digest-material-a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91-excerpt-1@1`

> 以特斯拉为例，其通过全球数百万辆量产车，将数据采集融入日常驾驶过程，不需要额外组织大规模人工采集。
> — 原文摘录，PDF p.1；证据 `digest-material-a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91-excerpt-2@1`

> 过去两年，行业主要依靠真机遥操作和第一视角（EGO）可穿戴设备采集数据，累计获得的真机有效数据和EGO数据也只有数百万小时。对于已经投入大量资金的机器人公司和大模型企业来说，想要获得足够规模的高质量训练数据，依然不容易。
> — 原文摘录，PDF p.1；证据 `digest-material-a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91-excerpt-3@1`

一手材料：

- InSpatio · InSpatio · [原站](https://www.inspatio.com/) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1z3ZXkMVdRzlsjkyy1GfjwZW6S0kH5gT7/view?usp=drivesdk)
  材料版本 `digest-material-ba1b4dfd51ba94af254094afa912cd69d1b21db2faf449fb656993169d547a32@2`；获取方式 `http_full_text`。
  > 一种开源实时生成帧模型，在消费级GPU上提供多视角一致的空间推理能力，将高性能世界模型从数据中心带到边缘设备。 — 原文提取
- Topos: Turning Every Space into an Interactive, Simulatable 3D World · InSpatio · [原站](https://www.inspatio.com/blog/introducing-topos) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) · [本地原件](../../../raw/d9dc9ace06a5cad6550bb6cb368a299b866a9458f00d2ff0d9d78e0f704fbc6e)
  材料版本 `digest-material-d9dc9ace06a5cad6550bb6cb368a299b866a9458f00d2ff0d9d78e0f704fbc6e@1`；获取方式 `http_full_text`。
  > 我们认为，下一代世界生成模型不应该只生成视觉上好看的空间。真正有用的 3D 世界需要具备更完整的结构理解： 它应当知道场景里有哪些物体，物体如何与空间对齐，它们可以如何被编辑、交互，并最终如何在仿真环境中运行。 — 原文提取
  > Topos 正是围绕这一目标构建。它能够基于多种参考输入生成大规模 3D 环境，并进一步将场景拆解为可理解、 可编辑、支持物理属性赋予的对象级结构。 — 原文提取
- About InSpatio | Spatial Intelligence Team · InSpatio · [原站](https://www.inspatio.com/about) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) · [本地原件](../../../raw/2973565d0f0447d89e39ec1a6f872c60eeac1ec721435ea1c7f623832018e35c)
  材料版本 `digest-material-2973565d0f0447d89e39ec1a6f872c60eeac1ec721435ea1c7f623832018e35c@1`；获取方式 `http_full_text`。
  > Why are 3D world models so rare while 2D models proliferate? — 原文提取
  > Building 3D world models requires a convergence of Generative AI, Infrastructure, Diffusion Models, Computer Graphics, and 3D Vision. Finding world-class talent across all these orthogonal disciplines is incredibly difficult. — 原文提取
- InSpatio-WorldFM: An Open-Source Real-Time Generative Frame Model (arXiv:2603.11911v3) · InSpatio Research (arXiv) · [原站](https://arxiv.org/abs/2603.11911) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) · [本地原件](../../../raw/074aea9945376a48b765cad89bf950ce2c2c750b4ad77872df51037ed265ef4c)
  材料版本 `digest-material-074aea9945376a48b765cad89bf950ce2c2c750b4ad77872df51037ed265ef4c@1`；获取方式 `http_full_text`。
  > We present InSpatio-WorldFM, an open-source real-time frame model for spatial intelligence. — 原文提取
  > Examples of generated worlds across diverse styles, including photorealistic, science-fiction, game-like, and artistic environments. The joystick interface enables real-time interactive exploration with negligible latency. — 原文提取
- QuerySplat: Decoupling Geometry and Appearance Representations in 3DGS Prediction (arXiv:2608.01186v1) · InSpatio Research & Beihang / ZJU (arXiv) · [原站](https://arxiv.org/abs/2608.01186) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) · [本地原件](../../../raw/ee06ff5600d77ae51c1aaa64522a914d790a73619d8c8261a958a175616cb362)
  材料版本 `digest-material-ee06ff5600d77ae51c1aaa64522a914d790a73619d8c8261a958a175616cb362@1`；获取方式 `http_full_text`。
  > In-the-wild comparison with a pose-required query model. — 原文提取
  > While feed-forward 3D Gaussian Splatting (3DGS) enables efficient 3D reconstruction, achieving high-fidelity rendering remains challenging. — 原文提取
- InSpatio-World 1.5: From Next-View Prediction to Spatial Intelligence · InSpatio · [原站](https://www.inspatio.com/models/world) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) · [本地原件](../../../raw/89fa97d9644b254aabb92de83d45fb91ee2ec48eea8ef83e45289469203f3b81)
  材料版本 `digest-material-89fa97d9644b254aabb92de83d45fb91ee2ec48eea8ef83e45289469203f3b81@1`；获取方式 `http_full_text`。
  > Predict the next novel view from a single image, image set, panorama, or video, and explore wider, more consistent scenes across space and time. — 原文提取
  > InSpatio-World 1.5 accepts a single image, an image set, a panorama, or a video, opening more ways to explore scenes across space and time. — 原文提取
- InSpatio Topos-Lite & Open Research Portal · InSpatio · [原站](https://topos-lite.inspatio.com/opensource.html) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) · [本地原件](../../../raw/cc628cf2d290d294cc5e3f4ce7a69a2abeb2c42488020f0c3770d09941c066a5)
  材料版本 `digest-material-cc628cf2d290d294cc5e3f4ce7a69a2abeb2c42488020f0c3770d09941c066a5@1`；获取方式 `http_full_text`。
  > QuerySplat 是由几何先验驱动、显式解耦外观的前馈式 3D Gaussian Splatting 框架，从少量未标定照片直接预测清晰、稳定的三维表示。 — 原文提取
  > 共享输入理解，分别预测几何属性与外观细节，再组合成可实时渲染的 3D Gaussian 表示。模型减少结构冗余，也缓解早期 query-based 方法常见的模糊与视角依赖问题。 — 原文提取

归属与范围：保留原有官网主页，并补充抓取 6 份 InSpatio 官方与 arXiv 一手全文：《Topos 公告》（2026-06-18）、《关于团队》（核实章国锋及刘浩敏履历）、《InSpatio-WorldFM》（官网及 arXiv:2603.11911v3 全文，提取 25 FPS / 10 FPS 及 §4.1 三项自认局限）、《QuerySplat》（官网及 arXiv:2608.01186v1 全文，提取 +2.30 dB PSNR 与 0.949 s→255.725 s 算力扩张曲线）、《InSpatio-World 1.5》与《Topos 开源页》。明确标记未核验/未披露项：10 月 30 日杭州数采中心月产 100 万小时仿真数据、成本压至 1/10、15 分钟扫描建模与 L1/L2/L3 交付分级在 InSpatio 官网及学术论文中均无一手技术文档与下游真机成功率对比。

来源缺口：

- `not_disclosed`：InSpatio 官网及公开 arXiv 论文均未披露 10 月 30 日杭州具身仿真数采中心的建设实况、“单月产 100 万小时、综合成本 1/10”、“15 分钟完成扫描/数小时建模”及 L1/L2/L3 分级验收细则，亦无下游本体厂商采购与真机迁移成功率对比实验。
- `pending_verification`：Topos 官网目前仅停留在对象分割与基本碰撞属性规划阶段，缺乏物体材质摩擦系数、可变形阻尼与关节惯量校准的公开物理验证报告，且 WorldFM §4.1 明确承认存在动态弱、运动边界与帧抖动限制，与“高保真可交互具身 Token 工厂”叙事尚有明显代差。

[返回赛道总览](../赛道总览.md#digest-a8da6d726b085704) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
