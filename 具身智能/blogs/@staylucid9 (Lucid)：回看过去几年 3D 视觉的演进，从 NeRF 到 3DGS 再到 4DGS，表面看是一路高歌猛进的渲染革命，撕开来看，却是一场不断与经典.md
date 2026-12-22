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

## 观点
- 观点：==技术评论者 Lucid（@staylucid9）指出，NeRF、3DGS 与 4DGS 沿 2D 光度损失一路加速渲染，却将几何、材质、==光照与动力学焊死在隐式权重或离散椭球中，缺乏表面连续性与物理碰撞边界，难以充当具身智能与通用世界模型所需的反事实物理引擎。
- 定义：3D 视觉光度过拟合与世界表征鸿沟，指辐射场路线仅面向新视角像素插值优化，虽降低资产建制门槛，但牺牲了经典图形学解耦带来的编辑与仿真可控性。
- 背景与归属：X 平台独立评论者 Lucid（@staylucid9，收录时 1,034 粉丝）于 2026-12-11 发布，无商业产品或募资绑定；本工作台核查五篇一手 arXiv 论文（Mildenhall 2020、Kerbl 2023、Wu 2024、Xie 2024、Gao 2024）。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Fig. 1: We present a method that optimizes a continuous 5D neural radiance ﬁeld repre…](assets/auto_pdf_2439d0ad_fig1.webp)
![原论文 p.5 · Fig. 2: An overview of our neural radiance ﬁeld scene representation and diﬀer- entia…](assets/auto_pdf_2439d0ad_fig2.webp)
![原论文 p.6 · Fig. 3: A visualization of view-dependent emitted radiance. Our neural radiance ﬁeld…](assets/auto_pdf_2439d0ad_fig3.webp)
<!-- primary-visual-gallery:end -->

## 提问前提：从视觉渲染走向反事实物理仿真
- 提问前提：神经辐射场与高斯泼溅路线大幅降低了三维资产建制门槛，Lucid 追问的核心问题是，这套以视觉插值为目标的架构能否直接升级为具身智能与通用世界模型所需的反事实物理引擎。
- 术语界定：2D 光度损失指以多视角二维像素误差反向拟合三维场景外观的训练目标；经典图形学解耦管线指将几何网格（Mesh）、基于物理的材质（PBR）、光照与动力学求解器分模块管理的传统仿真架构（如传统引擎、Isaac Sim、MuJoCo）；反事实物理仿真指对场景施加原观测中未出现的外力或交互动作（如推倒水杯或撕裂物体）并预测其真实力学后果；PSNR 与 MS-SSIM 分别为衡量渲染图与真实参考图像素保真度及结构相似度的常用画质指标。
- 经典与神经范式对照：经典图形学以网格、骨骼和材质解耦几何与外观，手工建制成本极高，但原生支持碰撞、摩擦、局部编辑与动态重光照；NeRF 与 3DGS 通过 2D 光度损失反演 3D 场景实现大幅降本，却天然缺失显式力学与碰撞先验。

## 推导链条：从 NeRF 到 4DGS 的三段演化与结构剪刀差
- 推导链条：Lucid 沿渲染速度与表征显式化的演化轴线拆解三代方案，论证每一代提速都停留在像素拟合层，未能修补物理结构缺口。
- NeRF 隐式耦合与算力瓶颈：Mildenhall 等（arXiv:2003.08934，ECCV 2020）以单个 5D MLP 权重（仅 5 MB，远小于 LLFF 标准多视角数据单场景超 15 GB 的体素网格原始体量）在 Realistic Synthetic 360 取得 31.01 dB PSNR（Real Forward-Facing 26.50 dB、Diffuse Synthetic 360 40.15 dB）。单场景在 V100 需 100k–300k 迭代（约 1–2 天），每帧执行 1.5 亿–2 亿次查询耗时约 30 秒；后续 Mip-NeRF360 仍需约 48 小时单卡 A100 训练与 10 秒/帧（0.06–0.14 FPS）渲染。
- 3DGS“伪显式”与显存—结构剪刀差：Kerbl 等（arXiv:2308.04079，SIGGRAPH 2023）以各向异性 3D 高斯椭球加球谐函数（SH，用于在三维椭球上近似不同观察方向颜色与光照变化的数学基函数）和分块可微光栅化取代 MLP，在 Mip-NeRF360 取得 27.21 dB PSNR、训练缩至 41 分 33 秒、渲染升至 134 FPS（Tanks&Temples 23.14 dB / 26 分 54 秒 / 154 FPS / 411 MB；Deep Blending 29.41 dB / 36 分 02 秒 / 137 FPS / 676 MB），但显存较 Mip-NeRF360（8.6 MB）飙升至 734 MB。数百万离散椭球缺乏表面连续性与拓扑边界，几何、反照率与环境光混焊于 SH 系数中，编辑易产生 floaters（漂浮伪影）、重光照失真且无法原生支撑碰撞检测，原论文亦承认观测不足区域易出现伪影与细长高斯瑕疵。
- 4DGS 形变场外挂与反事实崩塌：Wu 等（arXiv:2310.08528，CVPR 2024）以规范 3D 高斯叠加 HexPlane 时空编码 MLP 形变场，在 RTX 3090 上达成 800×800 合成场景 82 FPS、1352×1014 真实场景 30 FPS；在 HyperNeRF 达 25.2 dB PSNR 与 0.845 MS-SSIM（训练 30 分钟、34 FPS、61 MB，高于静态 3DGS 的 19.7 dB）。Lucid 将其定性为面向固定轨迹的“4D 交互式 GIF 播放器”；原论文 Sec. 5.5 与 A.3 亦承认单目稀疏视角存在强过拟合、大尺度剧烈运动难收敛与形变场易陷局部极小值，面对拓扑撕裂、流体或推倒水杯等反事实动作即刻失效。

## 分歧与隐含假设：混合物理路线能否补齐鸿沟
- 分歧与隐含假设：社区乐观派认为给高斯核外挂物理求解器即可弥合表征鸿沟，但该路径隐含三项强前提，即空壳内部均匀填充假设、手工设定材料物理参数与静态背景约束。
- 混合物理前沿核查：PhysGaussian（Xie 等，arXiv:2311.12198，CVPR 2024）将物质点法（MPM，结合网格与粒子优势模拟连续介质力学形变的物理求解方法）绑定至 3D 高斯核，统一粒子渲染与力学形变，在 Wolf/Stool 弯曲扭转中取得 26.96 / 31.15 dB PSNR（25–36 FPS）；Relightable 3DGS（Gao 等，2024）引入 BRDF（双向反射分布函数，描述表面材质光学反射特性的模型）光追解耦光照（单物体约 0.90 小时）；PAC-NeRF 在流体与弹塑性系统识别上可输出约 26.91 dB 至 21 dB 区间视图质量，验证了可微物理与神经表征融合的可行路径。
- 本工作台推断：受限于上述内部填充与材料参数预设，辐射场路线短期内更适合作为低成本视觉重建前端或合成视角增强器，难以单独取代显式网格加物理引擎的具身仿真内核。

## 交叉核查与口径边界
- 原帖地址为 https://x.com/staylucid9/status/2131142461624082595。本工作台核查确认，Lucid 原帖本身为定性架构批判，未附消融实验或系统基准，上述训练耗时、显存与 PSNR/FPS 指标均由本工作台直接回溯五篇 arXiv 原文补齐核验。
- 辐射场与物理引擎融合仍在快速迭代，上述边界结论主要针对纯光度 3DGS/4DGS 及早期 MPM/BRDF 混合原型，未来神经显式网格重建有望继续缩小结构鸿沟。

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
