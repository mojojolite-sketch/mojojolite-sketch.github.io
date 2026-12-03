---
title: "成本压至1/10！告别人海采数，具身数据Token工厂要如何跑通？"
type: blog_digest
sector: "具身智能"
source: "InSpatio (影溯) & arXiv (cs.CV)"
published_at: "2026-11-02"
raw_sha256: "a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91"
material_version: "digest-material-a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91@1"
origin_url: "https://www.inspatio.com/blog/introducing-topos"
trigger_source: "智东西"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.9549
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "world_action_model", "system": "InSpatio-WorldFM / World 1.5", "entity": "InSpatio", "mechanism": "抛弃自回归视频窗慢生成，采用实时生成式单帧模型加两步 DMD 蒸馏（t_mid=200）实现多视角一致交互空间探索，World 1.0 基座规模 1.3B。", "metric_or_tradeoff": "512x512 分辨率在 H 卡跑出 25 FPS、RTX 4090 跑出 10 FPS，但论文自认存在动态内容弱、运动边界受限与帧间抖动", "source_url": "https://www.inspatio.com/blog/introducing-topos"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "QuerySplat + Topos 实景转仿真管线", "entity": "InSpatio", "mechanism": "通过无位姿前馈 3DGS（QuerySplat，基于 VGGT-Omega 解耦几何先验与外观）重建空间，再由 Topos 拆分为对象级可编辑结构并计划挂载基础碰撞属性。", "metric_or_tradeoff": "DL3DV 提效 +2.30 dB PSNR，H200 4 视角仅 0.949 秒但 300 视角飙至 255.7 秒；缺失真实摩擦与惯量动力学标定", "source_url": "https://www.inspatio.com/blog/introducing-topos"}]
---

<a id="digest-a8da6d726b085704"></a>
# 成本压至1/10！告别人海采数，具身数据Token工厂要如何跑通？

2026-11-02 · InSpatio (影溯) & arXiv (cs.CV) · 有来源缺口

[本地原件归档](../../../raw/a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91) · 固定材料版本 `digest-material-a8da6d726b085704925d10e26163961ac81e961fe062be0ba5972ea9281dfb91@1` · [一手原站](https://www.inspatio.com/blog/introducing-topos)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==InSpatio（影溯）3D 世界模型与空间仿真技术栈是什么（核心定义）==：InSpatio 是一套面向空间智能（Spatial Intelligence）与具身 AI 仿真的三维基础设施（Infrastructure），通过逐帧条件扩散模型（Diffusion Models）与蒸馏框架（InSpatio-WorldFM）、几何与外观双分支解耦的无位姿前馈 3D Gaussian Splatting 框架（QuerySplat）以及可交互与可仿真（Interactive & Simulatable）的对象级世界模拟器（Topos），将单目/多目图像、视频、LiDAR 与无人机航拍数据转化为低延迟、可编辑的三维空间环境，旨在缓解 3D 训练数据稀缺及视频扩散世界模型交互延迟高、长程几何漂移的瓶颈。
- 背景与归属：主体为 InSpatio（影溯），官网强调研发融合 Generative AI、Diffusion Models、Computer Graphics 与 3D 视觉跨学科人才（Interdisciplinary Talent）；创始人章国锋（Guofeng Zhang）为浙江大学（ZJU）CAD&CG 国家重点实验室（State Key Laboratory）教授（Professor）、国家杰青（National Outstanding Youth Scholar）、ISMAR 最佳论文奖（ISMAR Best Paper Award）及全国百篇优博（National Excellent Doctoral Dissertation）获得者，并曾任商汤科技（SenseTime）首席科学家（Chief Scientist），主导 SenseMARS Mixed Reality Platform 研发与百余商业场景部署；联合创始人刘浩敏（Haomin Liu）获 ZJU 博士学位，曾任 SenseTime 研究总监（Research Director），在 Apple ARKit 与 Google ARCore 推出前数年研发出全球首个商用移动 SLAM 方案，并主导商汤 3D 生成基座模型 StarGen。核心研发团队汇集 ZJU CAD&CG、SenseTime 3D 视觉与混合现实团队及来自清华大学（Tsinghua University）、北京大学（Peking University）、牛津大学（Oxford）与剑桥大学（Cambridge）等海内外高校成员，其中 QuerySplat 论文由 InSpatio Research 与北京航空航天大学虚拟现实技术与系统全国重点实验室、ZJU CAD&CG 联合署名。
- 核心实证与边界：现有实证集中在渲染帧率与新视角合成指标——[InSpatio-WorldFM](https://arxiv.org/abs/2603.11911) 在 512×512 分辨率下经 2 步 DMD 蒸馏后在单张 H 系列 GPU 达约 25 FPS、在消费级 RTX 4090 达 10 FPS；[InSpatio-World 1.0](https://www.inspatio.com/models/world)（1.3B 参数）在 2026 年 7 月 9 日口径的 WorldScore-Dynamic 实时向榜单居首并在单 GPU 达 24 FPS（官网明确说明该分数仅属 1.0，不代表 1.5）；[QuerySplat](https://arxiv.org/abs/2608.01186) 在 DL3DV-Evaluation 基准上无需相机位姿即实现较最优无位姿基线平均 +2.30 dB PSNR 提升，在单张 NVIDIA H200 上 4 视角推理耗时 0.949 秒（峰值显存 9.436 GiB）。技术与商业边界同样明确：InSpatio-WorldFM §4.1 自述存在动态内容薄弱、依赖离线多视角/全景模型导致的在线运动边界、以及无帧间时序约束造成的交互帧抖动；QuerySplat 扩至 300 视角时单次前向推理增至 255.725 秒（40.773 GiB）且受固定查询数量预算限制；[Topos](https://www.inspatio.com/blog/introducing-topos) 仍处 Beta / Early Access 阶段，官网仅展示对象分割与基础碰撞属性规划，公开资料均未披露摩擦系数、可变形阻尼与关节惯量校准验证报告，亦未披露具身数采工厂产能、单位小时成本核算、分级验收标准及真机策略迁移（Sim-to-Real）成功率对比实验。

> 口径与利益披露：本导读全部事实与数据均核自 [InSpatio 官网](https://www.inspatio.com/)（含 [关于页](https://www.inspatio.com/about)、[Topos 博客](https://www.inspatio.com/blog/introducing-topos)、[InSpatio-World 1.5 说明页](https://www.inspatio.com/models/world)、[Topos-Lite 开源研究页](https://topos-lite.inspatio.com/opensource.html)）及机构团队署名的 arXiv 预印本（[arXiv:2603.11911v3](https://arxiv.org/abs/2603.11911)、[arXiv:2608.01186v1](https://arxiv.org/abs/2608.01186)），属研发主体自披露的技术白皮书、开源代码说明与自测基准结果，尚缺乏独立第三方物理仿真审计与下游机器人本体真机评测对照。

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

### 一、核心机制与关键数据

1. 逐帧生成世界模型架构：[InSpatio-WorldFM](https://arxiv.org/abs/2603.11911)（2026-03-04 发布、2026-05-06 更新 v3）采用逐帧独立推理的 Frame Model 范式替代依赖时间窗口双向注意力的视频扩散模型，以降低交互延迟并抑制长程结构漂移。
   - 三阶段训练管线：Stage I 选用兼顾生成质量与吞吐效率的 PixArt-Sigma（Diffusion Transformer）作图像先验基座；Stage II 中间训练在宽度维度将目标噪声潜变量、目标视角点云投影渲染（显式 3D 锚点）与最近参考帧（隐式神经记忆）直接拼接，全部通过自注意力层交互，并采用 Projected Relative Positional Encoding（PRoPE）将相机投影矩阵直接注入注意力 Query 与 Key/Value 的线性变换（结合 2D 旋转位置编码），论文比较表明其收敛速度与视角控制稳定性优于加性 Plücker 射线嵌入与纯 MLP 参数注入；Stage III 后训练采用 Distribution Matching Distillation（DMD）压缩采样步数。
   - 合成数据（Synthetic Data）与 2 步蒸馏关键参数：真实视频训练样本（DL3DV、RealEstate10K 与自采视频）按 16 帧片段抽样，由 MapAnything 估计相机位姿与深度，以 4 帧构建全局点云锚点、12 帧作目标监督，并叠加噪声调度偏置（提升高噪步采样权重）、渐进式条件注入与随机锚点遮蔽以防模型退化为纯点云依赖；针对前馈深度与位姿估计误差，团队通过 Unreal Engine（UE）生成带碰撞回避与精确真值轨迹的 Synthetic Data 进行受限步数微调（控制暴露步数以避免损伤自然图像纹理先验）。DMD 蒸馏实测 2 步去噪锐度与纹理显著优于 1 步，在 1000 步调度下取中间时间步 t_mid = 200 平衡粗几何恢复与细节精修。
   - 实测吞吐与论文自述缺陷：结合 KV-cache 管理与 VAE latent 缓存，512×512 分辨率下在单张 H 系列 GPU 达约 25 FPS，在 RTX 4090 上以低显存占用运行达 10 FPS。论文 §4.1 明确列举三项当前约束：（a）训练数据与帧模型动态内容有限，动态场景生成稳定性不足；（b）历史记忆依赖计算开销较大的离线多视角或全景图模型，限制在线推理扩展范围并形成运动边界；（c）逐帧独立推理缺乏相邻帧时序约束，交互漫游时存在可见帧抖动。

2. 多模态时空演进：[InSpatio-World 1.0 至 1.5](https://www.inspatio.com/models/world) 围绕「下一视角预测（Next-View Prediction）」扩展输入形态与探索空间。
   - 版本差异与基准口径：1.0 版本（1.3B 参数）通过 State-Anchored World Modeling 从参考视频生成可探索的动态 4D 世界，在 2026 年 7 月 9 日更新的 WorldScore-Dynamic 排行榜中位列实时方法第一、单 GPU 24 FPS（官网专门注明该指标仅适用于 1.0，不作 1.5 的性能声明）。
   - 1.5 版本扩展：支持单图、图像集、全景图与视频四种输入，面向更大幅度视角变化下的场景漫游与同步图像子弹时间（bullet-time）轨迹生成，代码权重已发布于 HuggingFace（inspatio/world-1.5）。

3. 无位姿前馈 3DGS 重建：[QuerySplat](https://arxiv.org/abs/2608.01186)（2026-08-02 发布，原创实现以 Apache 2.0 协议开源于 [Topos-Lite 开源研究页](https://topos-lite.inspatio.com/opensource.html)）针对像素对齐范式绑定相机射线导致的重影冗余，以及早期查询方案（如 TokenGS）将几何与外观纠缠在同一查询中造成的模糊与依赖精确位姿问题，提出属性解耦的双分支解码器。
   - 双分支解耦与早阶段正则：输入裁剪至 512×512 的无标定图像后，采用冻结的预训练视觉几何模型 VGGT-Omega（融合第 4、11、17、23 层特征）构建自校准统一坐标系；几何分支（12 层 Transformer、2048 维、16 注意力头）专注聚合全局跨视角结构并预测空间属性，外观分支（6 层 Transformer）独立读取 RGB 与 Plücker 射线记忆以恢复高频纹理，各查询预测 64 个一阶球谐函数高斯原语（尺度上限 0.075）。训练仅在 DL3DV 数据集上进行（64 张 NVIDIA A800、BF16 混合精度、全局 batch 64），前 20K 步启用退火的 Chamfer 距离与不透明度下限正则，100K 步后引入 LPIPS 感知损失，并在 300K 步基础训练（1,024 查询、4 视角）后按每次 30K 步渐进倍增至 8,192 查询（2–12 视角）。
   - 量化基准与视角扩展开销：在独立于 DL3DV-10K 的 DL3DV-Evaluation 基准上（2、4、12 视角各有大/中/小三个采样间距子集、每子集 300 例，无测试时优化 TTO），QuerySplat 插值平均 PSNR 在 2/4/12 视角分别为 21.3888 dB、24.5765 dB 与 23.7005 dB，较最优无位姿基线 YoNoSplat（19.1675 / 21.9644 / 21.6323 dB）平均高出 2.30 dB，较各视角最优有位姿基线平均高出 1.04 dB；消融显示改为单分支查询融合时 4 视角基础阶段 PSNR 由 22.8963 dB 降至 20.9161 dB。在单张 NVIDIA H200（8,192 查询、5 次前向平均）基准中，4 视角总推理耗时 0.949 秒、峰值显存 9.436 GiB；12 视角耗时 1.890 秒、显存 10.064 GiB；当输入扩至 100 视角与 300 视角时，总耗时分别增至 33.645 秒（22.588 GiB）与 255.725 秒（40.773 GiB），其中 VGGT-Omega 特征聚合耗时由 0.242 秒跃升至 246.115 秒，成为大视角重建的主要计算瓶颈；同时论文附录 A 指出固定查询预算会限制超大或高度复杂场景的表征充分度，需后续探索分块融合方案。

4. 对象级交互仿真产品形态：[Topos](https://www.inspatio.com/blog/introducing-topos)（2026-06-18 发布博客）定位为面向 3D 世界生成、实景重建与具身仿真的世界模拟器。模型接收单图、多图、视频、LiDAR 与无人机航拍数据，生成室内、仓库、园区及户外街区等三维环境，并自动执行对象级单体化分割与空间对齐，使桌椅、墙面、地面、设备与障碍物可独立编辑、替换，并规划赋予碰撞、可移动与可接触属性以服务导航、避障、VR 沉浸体验与操作训练，支持浏览器端轻量化运行。当前产品处于 Early Access / BETA 测试申请阶段，尚未公布物理引擎底层参数精度与硬件接口细节。

### 横向对比

| 系统/模型 | 定位与输入形态 | 核心技术路径 | 已公开实测指标 | 已披露限制与边界 |
| :--- | :--- | :--- | :--- | :--- |
| [InSpatio-WorldFM](https://arxiv.org/abs/2603.11911) | 开源实时生成帧模型；参考图与目标相机位姿 | PixArt-Sigma + PRoPE + 显隐混合空间记忆 + UE 合成微调 + 2 步 DMD（t_mid=200） | 512×512 下单张 H 卡约 25 FPS，RTX 4090 达 10 FPS | 动态生成弱、依赖离线记忆存在运动边界、缺时序约束有帧抖动 |
| [InSpatio-World 1.0 / 1.5](https://www.inspatio.com/models/world) | 空间智能下一视角世界模型；1.5 支持单图/图集/全景/视频 | 1.0 采用 State-Anchored World Modeling 构建动态 4D 世界；1.5 扩展输入与视角跨度 | 1.0（1.3B 参数）单 GPU 24 FPS，WorldScore-Dynamic 实时向第一（2026-07-09） | 24 FPS 与榜单第一仅归属 1.0，1.5 尚未披露独立量化评测表 |
| [QuerySplat](https://arxiv.org/abs/2608.01186) | 无位姿前馈 3DGS 重建；任意视角未标定图像 | 冻结 VGGT-Omega 先验 + 几何/外观双分支查询解码 + 渐进扩至 8,192 查询 | DL3DV 均值超最优无位姿基线 +2.30 dB；H200 上 4 视角 0.949 秒 / 9.436 GiB | 300 视角聚合耗时 246.115 秒（总 255.725 秒），固定查询数受限超大场景 |
| [Topos](https://www.inspatio.com/blog/introducing-topos) | 对象级交互 3D 世界模拟器；单/多图、视频、LiDAR、无人机 | 场景重建生成 + 对象单体化分割对齐 + 碰撞/可移动/可接触属性 | 官网提供 Wood/Garden/Plantroom/Cyberpunk 等浏览器端交互演示 | 处 Beta 阶段，缺摩擦系数、柔性形变与关节惯量校准及 Sim-to-Real 实验 |

### 核心观点

- ==观点==：本工作台推断，InSpatio 在「低延迟实时帧渲染（WorldFM 10–25 FPS）」与「无位姿稀疏视角快速 3DGS 重建（QuerySplat 4 视角 0.949 秒）」两项底层视觉能力上已给出清晰且可复现的学术验证，但其当前技术栈的直接产出重心仍是高保真三维场景资产与视觉漫游底座；从视觉级 3D 重建跨越到可替代真机遥操作数采的具身仿真基础设施，中间仍横亘着物理动力学参数校准（接触摩擦、柔性形变与关节惯量）、长程动态交互稳定性（克服 WorldFM 帧抖动与离线记忆边界）以及大场景扩展开销（QuerySplat 百视角聚合瓶颈）三道尚未公开实证的工程关卡，后续判断应锚定 Topos Beta 测试中的物理引擎校验数据与第三方本体厂商的真机迁移对比实验。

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
- InSpatio-WorldFM: An Open-Source Real-Time Generative Frame Model (arXiv:2603.11911v3) · InSpatio Research (arXiv) · [原站](https://arxiv.org/abs/2603.11911) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) / [主体档案：arXiv](../entities/labs/arXiv.md) · [本地原件](../../../raw/074aea9945376a48b765cad89bf950ce2c2c750b4ad77872df51037ed265ef4c)
  材料版本 `digest-material-074aea9945376a48b765cad89bf950ce2c2c750b4ad77872df51037ed265ef4c@1`；获取方式 `http_full_text`。
  > We present InSpatio-WorldFM, an open-source real-time frame model for spatial intelligence. — 原文提取
  > Examples of generated worlds across diverse styles, including photorealistic, science-fiction, game-like, and artistic environments. The joystick interface enables real-time interactive exploration with negligible latency. — 原文提取
- QuerySplat: Decoupling Geometry and Appearance Representations in 3DGS Prediction (arXiv:2608.01186v1) · InSpatio Research & Beihang / ZJU (arXiv) · [原站](https://arxiv.org/abs/2608.01186) · [主体档案：InSpatio (影溯)](../entities/companies/InSpatio%20%28%E5%BD%B1%E6%BA%AF%29.md) / [主体档案：arXiv](../entities/labs/arXiv.md) · [本地原件](../../../raw/ee06ff5600d77ae51c1aaa64522a914d790a73619d8c8261a958a175616cb362)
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
