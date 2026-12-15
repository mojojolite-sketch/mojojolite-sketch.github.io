---
title: "@staylucid9 (Lucid)：回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典"
type: blog_digest
sector: "具身智能"
source: "Lucid (@staylucid9)"
published_at: "2026-12-11"
raw_sha256: "2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903"
material_version: "digest-material-2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903@1"
origin_url: "https://x.com/staylucid9/status/2131142461624082595"
trigger_source: "X (@staylucid9)"
trigger_url: "https://x.com/staylucid9/status/2131142461624082595"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.6879
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "x"
---

<a id="digest-2439d0adc3139ea5"></a>
# @staylucid9 (Lucid)：回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典

2026-12-11 · Lucid (@staylucid9) · 有来源缺口

[本地原件归档](../../../raw/2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903) · 固定材料版本 `digest-material-2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903@1` · [一手原站](https://x.com/staylucid9/status/2131142461624082595)

### 定义、背景归属与实证边界

- ==3D 视觉光度过拟合与世界表征鸿沟（定义）==：指以 NeRF、3DGS 与 4DGS 为代表的辐射场路线，将几何（Mesh）、材质（PBR）、光照与动力学耦合压缩进隐式 MLP 权重或无拓扑关系的球谐函数（SH）漂浮椭球中，仅围绕 2D 光度损失（Photometric Loss）优化新视角像素插值；其工程代价在于缺失表面连续性、材质解耦与物理碰撞边界，难以直接充当具身智能与通用世界模型所需的反事实物理引擎。

- 背景与归属：本文由 X 平台技术评论者 ==Lucid（@staylucid9）== 于 2026 年 12 月 11 日发布（前序账号 @noahatwhere，收录时粉丝数 1,034，简介为 Insights & thoughts. Signal over noise.）。场景与利益披露：原文属于独立技术评论与行业方法论批判，未绑定特定商业产品、募资路演或论文发布；本工作台同步调取五篇一手 arXiv 论文（Mildenhall et al. 2020、Kerbl et al. 2023、Wu et al. 2024、Xie et al. 2024、Gao et al. 2024）及站内具身仿真档案执行交叉核验。

- 实证与边界：Lucid 原帖本身为定性架构批判，未附带消融实验数据或系统级对比基准。==本工作台核查==一手论文实测显示：NeRF（arXiv:2003.08934）单场景在单张 NVIDIA V100 上需 100k–300k 迭代（约 1–2 天），每帧执行 1.5 亿至 2 亿次网络查询耗时约 30 秒（权重仅 5 MB）；3DGS（arXiv:2308.04079）在 Mip-NeRF360 上将训练压缩至 41 分 33 秒、渲染推高至 134 FPS（PSNR 27.21 dB），代价是显存占用由 Mip-NeRF360 的 8.6 MB 飙升至 734 MB；4D-GS（arXiv:2310.08528）在 RTX 3090 上达成 800×800 合成场景 82 FPS 与 1352×1014 真实场景 30 FPS，但作者在 Sec. 5.5 与 A.3 明确承认单目稀疏视角下存在强过拟合、大尺度剧烈运动难收敛及形变场（Deformation Field）易陷局部极小值的硬伤。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Fig. 1: We present a method that optimizes a continuous 5D neural radiance ﬁeld repre…](assets/auto_pdf_2439d0ad_fig1.webp)
![原论文 p.5 · Fig. 2: An overview of our neural radiance ﬁeld scene representation and diﬀer- entia…](assets/auto_pdf_2439d0ad_fig2.webp)
![原论文 p.6 · Fig. 3: A visualization of view-dependent emitted radiance. Our neural radiance ﬁeld…](assets/auto_pdf_2439d0ad_fig3.webp)
<!-- primary-visual-gallery:end -->

### 一、从经典图形学解耦到 2D 光度损失的演化机制

经典计算机图形学将虚拟世界拆分为几何（Mesh）、材质（PBR）、光照与动力学四条彼此独立的因果管线，虽然资产手工构建成本高昂，却换取了局部编辑、动态重光照与刚体/柔性体碰撞求值的确定性。Lucid 将近年的神经渲染与显式泼溅演进拆解为三段耦合加深的过程：

1. ==NeRF 的隐式耦合与算力瓶颈==：Mildenhall et al.（arXiv:2003.08934，ECCV 2020）用单个全连接 MLP 将 5D 空间坐标与视角映射为体密度和辐射度，借助可微体渲染直接对齐输入图像。相对于存储超 15 GB 体素网格的 LLFF，NeRF 仅占 5 MB 权重并在 Realistic Synthetic 360 取得 31.01 dB PSNR（Real Forward-Facing 26.50 dB、Diffuse Synthetic 360 40.15 dB），但工程层面受限于逐光线密集采样，即使后续 Mip-NeRF360 仍需约 48 小时单卡 A100 等效训练与约 10 秒/帧（0.06–0.14 FPS）渲染延迟。

2. ==3DGS 的“伪显式”与显存-结构剪刀差==：Kerbl et al.（arXiv:2308.04079，SIGGRAPH 2023）用各向异性三维高斯椭球取代隐式 MLP，通过球谐函数（SH）编码视角相关颜色并接入分块可微光栅化器，在 Tanks&Temples 达到 23.14 dB（训练 26 分 54 秒、154 FPS、411 MB）、Deep Blending 达到 29.41 dB（训练 36 分 02 秒、137 FPS、676 MB）。Lucid 指出该表征属于“伪显式”：数百万离散椭球缺乏表面连续性与拓扑边界，几何、反照率与环境光同时混焊在 SH 系数中，直接导致编辑易生 floaters、重光照失真且无法原生支撑碰撞检测（Kerbl 原文亦明确存在观测不足区域伪影及细长条状高斯瑕疵）。

3. ==4DGS 的形变场外挂与反事实崩塌==：Wu et al.（arXiv:2310.08528，CVPR 2024）保留一组规范 3D 高斯并外挂基于 HexPlane 时空编码的轻量 MLP 形变场，在 HyperNeRF 单目真实数据集达到 25.2 dB PSNR 与 0.845 MS-SSIM（训练 30 分钟、34 FPS、存储 61 MB，显著高于静态 3D-GS 的 19.7 dB）。Lucid 将其定性为面向固定轨迹的“4D 交互式 GIF 播放器”：只要面对拓扑撕裂、大尺度遮挡、流体或“推倒桌上的杯子”等反事实动作，缺少动量守恒与碰撞边界的形变场即刻失效。

| 技术路线 | 核心场景表征 | 典型代表与一手论文 | 训练与存储开销 | 实测渲染帧率 / 质量 | 物理交互与编辑边界 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 经典图形学管线 | Mesh + PBR + 独立物理求解器 | 传统引擎 / Isaac Sim / MuJoCo | 资产手工建制成本极高 | 实时光栅化 / 光追 | 原生支持碰撞、摩擦与重光照 |
| 隐式神经辐射场 | 5D MLP 权重 + 体渲染采样 | NeRF (arXiv:2003.08934) | 单场景 1–2 天 (V100) / 5 MB | 约 30 秒/帧 (31.01 dB Syn.) | 黑盒权重，难以局部编辑与动力学解耦 |
| 显式高斯泼溅 | 离散 3D 高斯 + SH + 光栅化 | 3DGS (arXiv:2308.04079) | 26m54s–41m33s / 411–734 MB | 134–154 FPS (27.21 dB Mip360) | 无表面连续性与语义边界，编辑易现 floaters |
| 动态形变高斯 | 规范 3D 高斯 + HexPlane 形变场 | 4D-GS (arXiv:2310.08528) | 约 30 分钟 / 61 MB (HyperNeRF) | 30–82 FPS (25.2 dB HyperNeRF) | 单目易过拟合，难解大运动、拓扑变化与反事实交互 |
| 混合高斯扩展 | 高斯核 + MPM / BRDF 光追 | PhysGaussian / Relightable 3DGS | R3DG 单物体 0.90 小时 | PhysGaussian 25–36 FPS | 仍受限于空壳填充、手工设物理参数与静态假设 |

### 二、本工作台核查：混合演化边界与具身仿真档案交叉印证

Lucid 认为该技术栈正卡在既缺乏图形引擎可控性、又困于 per-scene 过拟合的“中间态”，这一判断对纯光度 3DGS/4DGS 成立，但对其后演进出的两类混合工作需划清边界：

- ==对物理耦合型 3DGS 的核查（PhysGaussian，arXiv:2311.12198）==：Xie et al.（CVPR 2024）将物质点法（MPM）连续介质力学直接绑定到 3D 高斯核，以统一离散粒子同时承担力学形变与渲染，在 Wolf/Stool 弯曲与扭转测试中取得 26.96 / 31.15 dB PSNR（高于 PAC-NeRF 的 26.91 / 21.83 dB），简单场景达到 25–36 FPS（toast 25 FPS、plane 30 FPS、jam 36 FPS）。然而，作者在 Limitations 中坦承两项致命约束直接印证了 Lucid 的底层质疑：原始 3DGS 仅重建物体表面“空壳（hollow shell）”，必须先借不透明度场离散网格执行内部粒子填充；同时系统不建模阴影演化，弹性模量与屈服等材料参数仍需人工逐一设定，无法从 2D 观测中自动反演。

- ==对可重光照 3DGS 的核查（Relightable 3D Gaussians，arXiv:2311.16043）==：Gao et al. 为每个 3D 高斯附加法向量、BRDF 反照率/粗糙度属性及基于 BVH 的点云光线追踪可见性，在 0.90 小时内将新视角合成推至 36.80 dB PSNR、重光照达到 31.00 dB PSNR（优于耗时 3.24 小时的 TensorIR 29.69 dB 与超 48 小时的 NerFactor 21.54 dB）。但其 Limitations 明确限缩在静态孤立物体，大尺度场景一旦对密集高斯逐点采样光线并执行 PBR 计算，渲染与优化速度便会显著下滑。

- ==站内具身智能 Real-to-Sim 实证对照==：Lucid 的结论与工作台既有四条一线观察高度一致。其一，[Yoni Rechtman 行业调研](聊完%2050%20位一线从业者，他发现机器人数据公司更像早期%20Uber.md) 指出当前 Real-to-Sim 正处在类似早期生成视频的“视觉逼真但物理失准”阶段，缺少质量、摩擦与材料形变的底层标定，导致策略难以 Sim-to-Real；其二，[亮源新创（Light Origins）工程访谈](解读｜对话亮源，当代码驱动仿真成为通用导航的新变量.md) 披露 3DGS 扫描重建 1,000 平方米空间需耗费 7–8 小时且光照与布局死锁，难以突破约 2,000 个场景的扩展上限，迫使团队转向 Three.js/WebGL 程序化代码世界；其三，[World Labs（Marble 与 Atlas）](../entities/companies/World%20Labs.md) 虽然支持导出 3DGS 视觉表征，但接入 Isaac Sim 或 MuJoCo 时必须同步导出可转 OpenUSD 的低面数 GLB 三角碰撞网格，把接触力学留给专用物理引擎；其四，[Tesla FSD V15 架构拆解](🚨%202%29Tesla%20FSD%20V15%20,不仅仅是画质升级：从%203DGS%20到生成式世界模型，Tesla%20究竟在做什么？.md) 已明确点出“3DGS 渲染实时（Rendering）不等于重建实时（Reconstruction）”，且感知逼真度不自动等价于物理几何精确度。

### 三、行业分工分水岭：数字标本工具与物理世界模拟器的解耦

综合 Lucid 的架构批判与上述工程实证，3D 视觉与具身世界模型正在加速分化为两条定位清晰的技术栈：

1. ==高保真摄影测量与静态数字资产回放==：围绕静态场景重建、电商展示、影视数字孪生或车机视效（如 Reality View）场景，3DGS 与 Relightable 3DGS 凭借 134–154 FPS 实时渲染速率与分钟级训练耗时已形成明确替代优势。

2. ==具身控制仿真与可微物理世界引擎==：面向需要高频接触、反事实操作推演与长程 RL 训练的机器人系统，纯光度重建难以跨过“空壳碰撞”与“参数未标定”门槛，工程落地正在收敛至“前馈视觉/扩散世界模型生成宏观布局 + 显式 Mesh/SDF 碰撞代理 + 专用物理引擎（MuJoCo / Isaac Lab / MPM）求解动力学”的双层耦合架构。

### 观点

- ==观点==：本工作台核查认为，Lucid 对 NeRF、3DGS 与 4DGS“受困于 2D 光度损失过拟合”的诊断击中了当前具身世界模型叙事的根本误区，纯辐射场或形变高斯只适合作为摄影测量与视觉回放层，无法独立承载碰撞、摩擦与反事实动力学推演；即便 PhysGaussian 与 Relightable 3DGS 已尝试把 MPM 力学和 BRDF 光追挂回高斯核，工业级具身仿真仍须依托显式碰撞网格（Mesh/OpenUSD）与专用物理求解器的分层协同，单纯堆叠 2D 像素拟合密度无法衍生出可靠的物理世界模型。

---

## 原文摘录与一手信源存证

> 3DGS 看起来像是向图形学的回归——请回了显式图元和光栅化，帧率飙升，学术界和工业界一片狂欢。但冷静下来看，这其实是一次很鸡贼的“伪显式”倒退。几百万个毫无拓扑关系的漂浮椭球，把几何结构、表面反照率和环境光照全糊死在球谐函数（SH）里。你以为拿到了显式表征的自由度，实际上它没有表面连续性，也没有语义边界，一做编辑就满屏 floaters，想做重光照或物理碰撞更是噩梦。它完美继承了显式表征的显存开销，却丢掉了经典图形学最值钱的结构抽象
> — 原文摘录，文字段落 1；证据 `digest-material-2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903-excerpt-1@2`

> 到了 4DGS，这种拿锤子找钉子的味道就更重了。在静态高斯上强行外挂一个时间维度或形变场（Deformation Field），本质上是拿画静物的笔法去硬凑动态世界。对于固定场景里拍下来的一段小幅度运动，它靠死记硬背轨迹确实能把 PSNR 刷得很好看。但只要涉及拓扑变化、大尺度遮挡、流体，或者最简单的反事实交互（“如果我推倒桌上的杯子会怎样？”），整套幻觉会马上崩塌。它不懂动量守恒，也没有碰撞边界——说得难听点，4DGS 根本不是什么动态世界表征，只是一个体积庞大、能换角度看的 4D 交互式 GIF 播放器
> — 原文摘录，文字段落 2；证据 `digest-material-2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903-excerpt-2@2`

> 但如果还有人拿这套东西去吹“通往通用世界模型与具身智能的基石”，听听就好——把二维像素的投影拟合到极致，也长不出半克真实的物理世界
> — 原文摘录，文字段落 3；证据 `digest-material-2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903-excerpt-3@2`

一手材料：

- 回看过去几年 3D 视觉的演进：从 NeRF 到 3DGS 再到 4DGS 与经典图形学脱耦（@staylucid9） · Lucid (@staylucid9) · [原站](https://x.com/staylucid9/status/2131142461624082595) · [主体档案：Lucid (@staylucid9)](../entities/people/Lucid%20%28%40staylucid9%29.md) · [本地原件](../../../raw/59f6a700dcd1193a30403ea9361756569b6cf58184c2a5ef024f2cbdd3a6cdb1)
  材料版本 `digest-material-59f6a700dcd1193a30403ea9361756569b6cf58184c2a5ef024f2cbdd3a6cdb1@1`；获取方式 `x_archived_snapshot`。
  > 回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典图形学脱耦，最终把自己锁死在“观测过拟合”死胡同里的过程。 — 原文提取
  > 3DGS 看起来像是向图形学的回归——请回了显式图元和光栅化，帧率飙升，学术界和工业界一片狂欢。但冷静下来看，这其实是一次很鸡贼的“伪显式”倒退。几百万个毫无拓扑关系的漂浮椭球，把几何结构、表面反照率和环境光照全糊死在球谐函数（SH）里。你以为拿到了显式表征的自由度，实际上它没有表面连续性，也没有语义边界，一做编辑就满屏 floaters，想做重光照或物理碰撞更是噩梦。 — 原文提取
- NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis (ECCV 2020 Oral) · UC Berkeley · Google Research · UC San Diego (Ben Mildenhall et al.) · [原站](https://arxiv.org/abs/2003.08934) · [主体档案：Ben Mildenhall](../entities/people/Ben%20Mildenhall.md) · [本地原件](../../../raw/7ef65975e39fb68a9b9ed86a80375ecc18eb117b184e76a4df6392a6553421ef)
  材料版本 `digest-material-7ef65975e39fb68a9b9ed86a80375ecc18eb117b184e76a4df6392a6553421ef@1`；获取方式 `http_full_text`。
  > Abstract:We present a method that achieves state-of-the-art results for synthesizing novel views of complex scenes by optimizing an underlying continuous volumetric scene function using a sparse set of input views. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- 3D Gaussian Splatting for Real-Time Radiance Field Rendering (SIGGRAPH 2023) · Inria (GraphDeco) · Bernhard Kerbl et al. · [原站](https://arxiv.org/abs/2308.04079) · [主体档案：Inria](../entities/labs/Inria.md) / [主体档案：Bernhard Kerbl](../entities/people/Bernhard%20Kerbl.md) · [本地原件](../../../raw/48882a8a2030ded10937b2aea534536f461829d6518b281d3afb2adb9787b611)
  材料版本 `digest-material-48882a8a2030ded10937b2aea534536f461829d6518b281d3afb2adb9787b611@1`；获取方式 `http_full_text`。
  > Abstract:Radiance Field methods have recently revolutionized novel-view synthesis of scenes captured with multiple photos or videos. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- 4D Gaussian Splatting for Real-Time Dynamic Scene Rendering (CVPR 2024) · HUST · Huawei Inc. (Guanjun Wu et al.) · [原站](https://arxiv.org/abs/2310.08528) · [主体档案：Guanjun Wu](../entities/people/Guanjun%20Wu.md) · [本地原件](../../../raw/fe67dbb75c6adf2e803151058ebd722b561a15d6a114a36a2c788e2318f47b22)
  材料版本 `digest-material-fe67dbb75c6adf2e803151058ebd722b561a15d6a114a36a2c788e2318f47b22@1`；获取方式 `http_full_text`。
  > Abstract:Representing and rendering dynamic scenes has been an important but challenging task. Especially, to accurately model complex motions, high efficiency is usually hard to guarantee. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- PhysGaussian: Physics-Integrated 3D Gaussians for Generative Dynamics (CVPR 2024) · Zhejiang University · University of Utah · UCLA (Tianyi Xie et al.) · [原站](https://arxiv.org/abs/2311.12198) · [主体档案：Tianyi Xie](../entities/people/Tianyi%20Xie.md) · [本地原件](../../../raw/c40bd5af35705d253397480b6c14237dc775f55e0cc494f6aa3605dc1715abaf)
  材料版本 `digest-material-c40bd5af35705d253397480b6c14237dc775f55e0cc494f6aa3605dc1715abaf@1`；获取方式 `http_full_text`。
  > Abstract:We introduce PhysGaussian, a new method that seamlessly integrates physically grounded Newtonian dynamics within 3D Gaussians to achieve high-quality novel motion synthesis. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- Relightable 3D Gaussians: Realistic Point Cloud Relighting with BRDF Decomposition and Ray Tracing · Nanjing University · Fudan University · Huawei Noah's Ark Lab (Jian Gao et al.) · [原站](https://arxiv.org/abs/2311.16043) · [主体档案：Jian Gao](../entities/people/Jian%20Gao.md) · [本地原件](../../../raw/1e54d07c0e4485e90b148a7b9f1d4f75733e9d90459b2b1887525918ef97cbdc)
  材料版本 `digest-material-1e54d07c0e4485e90b148a7b9f1d4f75733e9d90459b2b1887525918ef97cbdc@1`；获取方式 `http_full_text`。
  > Abstract:In this paper, we present a novel differentiable point-based rendering framework to achieve photo-realistic relighting. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已完整读取 @staylucid9 (Lucid) 原帖全文（1,422 字符）并本地归档快照，同时穿透核查五篇一手 arXiv 论文（NeRF 2003.08934、3DGS 2308.04079、4D-GS 2310.08528、PhysGaussian 2311.12198、Relightable 3DGS 2311.16043）的训练耗时、帧率、显存与作者自述局限，并交叉对照站内 Yoni Rechtman、亮源新创、World Labs 与 Tesla FSD V15 实证档案。

来源缺口：

- `not_disclosed`：原帖为独立观点短评，未附带自研实验数据集、消融对比数据或工程基准评测指标，亦未展开讨论 2023–2024 年后兴起的物理引擎融合（如 PhysGaussian）与 BRDF 重光照（如 Relightable 3DGS）混合路线。

[返回赛道总览](../赛道总览.md#digest-2439d0adc3139ea5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
