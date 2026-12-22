---
title: "@staylucid9 (Lucid)：最近看了一圈 3DGS，4DGS 以及各种把物理塞进点云的工作，越来越觉得这个方向在底层逻辑上就跑偏了"
type: blog_digest
sector: "具身智能"
source: "Lucid (@staylucid9)"
published_at: "2026-12-18"
raw_sha256: "a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37"
material_version: "digest-material-a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37@1"
origin_url: "https://x.com/staylucid9/status/2133694962206408983"
trigger_source: "X (@staylucid9)"
trigger_url: "https://x.com/staylucid9/status/2133694962206408983"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.92
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "x"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "PhysGaussian (3DGS + MPM)", "entity": "Tianyi Xie", "mechanism": "在各向异性 3D 高斯核上施加连续介质力学一阶局部仿射形变与球谐旋转，结合三维不透明度场 6 轴射线体素内部填充与长短轴比正则抑制大形变毛刺", "metric_or_tradeoff": "RTX 3090 简单场景达 25–36 FPS，但材料本构与杨氏模量需人工预设且无内部填充时空壳在重力下直接坍塌", "source_url": "https://arxiv.org/abs/2311.12198"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "VR-GS (3DGS + XPBD 双层四面体笼嵌入)", "entity": "Tianyi Xie", "mechanism": "经内部填充、VDB 体素化、Marching Cubes 与 TetGen 重建四面体笼网格运行 XPBD 弹性与碰撞求解，再以局部加全局双层四面体插值驱动表层高斯核", "metric_or_tradeoff": "RTX 4090 单步仿真降至 17–22 ms（交互达 19.3–161.2 FPS），力学实际算在外部四面体代理网格，高斯仅作贴皮", "source_url": "https://arxiv.org/abs/2401.16663"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "PhysDreamer (3DGS + 可微 MPM 杨氏模量反演)", "entity": "Jiajun Wu", "mechanism": "用视频扩散模型生成 14 帧参考运动视频，在 64^3 网格与 K-Means 降采样 10–50 倍驱动粒子上分两阶段通过可微 MPM 与可微渲染反演空间变化杨氏模量场", "metric_or_tradeoff": "2AFC 动作真实感以 80.8% 胜 PhysGaussian，但须固定密度与泊松比、单帧截断梯度防爆炸，V100 跑 1 秒视频需约 1 分钟", "source_url": "https://arxiv.org/abs/2404.13026"}]
---

<a id="digest-a51d1e023e81513d"></a>
# @staylucid9 (Lucid)：最近看了一圈 3DGS，4DGS 以及各种把物理塞进点云的工作，越来越觉得这个方向在底层逻辑上就跑偏了

2026-12-18 · Lucid (@staylucid9) · 有来源缺口

[本地原件归档](../../../raw/a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37) · 固定材料版本 `digest-material-a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37@1` · [一手原站](https://x.com/staylucid9/status/2133694962206408983)

## 观点
- 观点：==3DGS 与 4DGS 实质是 2D 光度损失驱动的外观缓存，强塞 MPM 与 XPBD 只会沦为几何贴皮与欠约束调参==；难通向泛化物理智能。
- 定义：渲染原语与物理状态表征错配，指将面向像素拟合的无拓扑浮空高斯点云当作连续介质力学载体。
- 背景与归属：X 平台独立评论者 Lucid（@staylucid9，博士、前哈佛研究员）2026-12-18 发布，无商业产品绑定。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1. Our method achieves real-time rendering of radiance fields with quality that…](assets/auto_pdf_a51d1e02_fig1.webp)
![原论文 p.5 · Fig. 2. Optimization starts with the sparse SfM point cloud and creates a set of 3D G…](assets/auto_pdf_a51d1e02_fig2.webp)
![原论文 p.5 · Fig. 3. We visualize the 3D Gaussians after optimization by shrinking them 60% (far r…](assets/auto_pdf_a51d1e02_fig3.webp)
![原论文 p.6 · Fig. 4. Our adaptive Gaussian densification scheme. Top row (under- reconstruction)…](assets/auto_pdf_a51d1e02_fig4.webp)
![原论文 p.7 · Fig. 5. We show comparisons of ours to previous methods and the corresponding ground…](assets/auto_pdf_a51d1e02_fig5.webp)
![原论文 p.8 · Fig. 6. For some scenes (above) we can see that even at 7K iterations (∼5min for this…](assets/auto_pdf_a51d1e02_fig6.webp)
![原论文 p.10 · Fig. 7. Initialization with SfM points helps. Above: initialization with a random po…](assets/auto_pdf_a51d1e02_fig7.webp)
![原论文 p.10 · Fig. 8. Ablation of densification strategy for the two cases "clone" and "split" (Se…](assets/auto_pdf_a51d1e02_fig8.webp)
![原论文 p.10 · Fig. 9. If we limit the number of points that receive gradients, the effect on visua…](assets/auto_pdf_a51d1e02_fig9.webp)
![原论文 p.11 · Fig. 10. We train scenes with Gaussian anisotropy disabled and enabled. The use of a…](assets/auto_pdf_a51d1e02_fig10.webp)
![原论文 p.11 · Fig. 11. Comparison of failure artifacts: Mip-NeRF360 has “floaters” and grainy appe…](assets/auto_pdf_a51d1e02_fig11.webp)
![原论文 p.11 · Fig. 12. In views that have little overlap with those seen during training, our meth…](assets/auto_pdf_a51d1e02_fig12.webp)
<!-- primary-visual-gallery:end -->

## 命题界定、主旨定义与操作框架
社区近期密集将物质点法（MPM，结合拉格朗日粒子与欧拉网格的连续介质求解器）与扩展基于位置的动力学（XPBD，将弹性与碰撞化为位置约束投影的算法）塞入 3DGS/4DGS 点云，寄望充当世界模型底座。Lucid 指出该路线在底层逻辑上已跑偏，并提出三条递进批判框架：

- 3DGS 光度缓存本质：Kerbl 等（SIGGRAPH 2023，arXiv:2308.04079）提出的 3D Gaussian Splatting（三维高斯泼溅，以半透明各向异性浮空 Gaussian 椭球拟合多视角像素）在 Mip-NeRF360 达 134 FPS、27.21 dB（734 MB），但只对齐 2D 光度像素，缺失表面连续性、内部体积与拓扑约束。
- 4DGS 视频光流过拟合：Wu 等（CVPR 2024，arXiv:2310.08528）叠变形场与 HexPlane（多分辨率时空平面分解）在 HyperNeRF 达 25.2 dB、34 FPS（61 MB，800×800 达 82 FPS）。高斯点无稳定粒子身份，遇撕裂破碎或未见外推即失效，实为自由视角视频编码器。
- 视觉表象与状态表征分界：物理规律作用于紧凑、满足守恒律的状态空间，而 3DGS 是强耦合光照视角的像素原语。Lucid 将其类比为拿 Photoshop 图层蒙版写流体引擎，仅能拼出精选演示 GIF。

- 3DGS/4DGS 以 2D 光度损失拟合浮空椭球汤 → 缺失表面拓扑、内部体积与稳定粒子身份 → ==面对撕裂破碎与未见运动外推直接失效==（失效边界：作视角外观缓存与回放时仍具极高渲染效率）。

## 强套物理求解器的三重补丁与代表论文实证
回溯社区三篇代表作，工程实现反复暴露几何剥离、协方差拉丝与逆问题欠约束三道硬伤：

- 表面渲染与体积力学的几何剥离：高斯核密集糊在可见表面甚至浮空，真实力学却发生在体积内部。
  - PhysGaussian（Xie 等，CVPR 2024，arXiv:2311.12198）承认空壳高斯在重力下直接坍塌，被迫在不透明度场沿 6 轴投射射线填充内部球形粒子。
  - VR-GS（Jiang 等，SIGGRAPH 2024，arXiv:2401.16663）面向虚拟现实交互（Interaction），将高斯转 VDB 体素并经 Marching Cubes 与 TetGen 重建四面体笼网格跑 XPBD，高斯退化为视觉贴皮。
- 各向异性锐度与大形变拉丝两难：3DGS 靠薄片与细针高斯保锐度，大形变下经形变梯度更新协方差立刻拉丝穿帮。
  - PhysGaussian 施加轴比阈值 r 正则把椭球按回球形，削弱原生高频表达；VR-GS 则因大扭转尖刺伪影，被迫套用局部四面体加全局网格顶点插值的双层嵌入平滑形变。
- 稀疏 2D 帧反演参数的欠约束陷阱：从几帧像素反推百万无结构点云的杨氏模量（衡量材料抗弹性形变刚度）与密度极易梯度爆炸。
  - PhysDreamer（Zhang 等，ECCV 2024，arXiv:2404.13026）手抠 5 万–30 万前景粒子离散至 64³ 网格，须固定密度泊松比、K-Means 降采样 10–50 倍并截断跨帧梯度仅回传上一帧（帧间 768 子步），V100 跑 1 秒视频需约 1 分钟且无碰撞。

- 细针状各向异性高斯遭遇大形变与剧烈剪切 → 协方差拉伸立刻拉丝穿帮并迫使正则压回球形 → ==削弱 3DGS 原生边缘锐度优势且反演模量仍需单帧截断梯度==（失效边界：小幅纯弹性微振在手抠加固定先验下仍可产出短片）。

| 代表工作 | 物理与动态机制 | 几何补丁与正则约束 | 原文实测性能 | 物理泛化硬边界 |
| --- | --- | --- | --- | --- |
| 3DGS (SIGGRAPH 2023) | 静态 2D 光度损失 | 自适应克隆分裂，无体积拓扑 | Mip-NeRF360 134 FPS / 27.21 dB / 734 MB | 仅视角外观缓存，无碰撞与内部介质 |
| 4D-GS (CVPR 2024) | 静态高斯加 HexPlane | 时空特征平面拟合光流 | HyperNeRF 34 FPS / 25.2 dB / 61 MB | 无稳定粒子身份，撕裂与外推失效 |
| PhysGaussian (CVPR 2024) | 高斯核直连 MPM | 6 轴射线填充加轴比 r 正则 | RTX 3090 25–36 FPS，Stool 31.15 dB | 杨氏模量人工预设，无动态阴影 |
| VR-GS (SIGGRAPH 2024) | 外部四面体笼跑 XPBD | VDB、Marching Cubes、TetGen 双层嵌入 | RTX 4090 单步 17–22 ms，19.3–161.2 FPS | 力学算在外部网格，2K 延迟高且缺流体 |
| PhysDreamer (ECCV 2024) | 视频先验加可微 MPM | 固定密度泊松比、降采样、单帧截断梯度 | 2AFC 80.8% 胜 PhysGaussian，FVD 270.3 | V100 约 1 分钟/秒，仅无碰撞弹性体 |

- 学术复现与文献溯源工具：上述五篇 arXiv Papers 页面除提供 PDF、TeX（学术排版源码）与 BibTeX 引用及 Scholar 检索外，还含 arXivLabs 开关（Toggle）与扩展 Features。
  - 引文图谱含 Explorer（文献引用浏览器）、Connected Papers（相似论文图谱）、Litmaps（引文演进图）、Influence Flower（以 Flower 花瓣展示学术影响力）与 CORE（开放论文推荐）。
  - 代码与演示含 DagsHub（代码数据协作平台）、ScienceCast（论文音视频解读）、Replicate（云端一键推理）与 Huggingface Spaces（开源交互托管），便于沿源码核验假设边界。

## 交叉核查与口径边界
- 本工作台核查确认，回溯 PhysGaussian、VR-GS 与 PhysDreamer 全文，原帖指出的「体素内部填充与四面体代理贴皮」「协方差拉伸毛刺需轴比正则压制」「反演模量需固定密度并单帧截断梯度」均与原论文自述吻合。
- 本工作台推断，对照 World Labs Atlas（导出 3DGS 与 OpenUSD 碰撞网格）及光轮智能 Real2Sim 路线，具身仿真更宜采用「3DGS 负责渲染 + 显式网格或有向距离场求解接触力学」的双轨解耦架构；原帖未附自研消融。

---

## 原文摘录与一手信源存证

> 3DGS 优化的本质是 2D 光度损失。只要训练视角下的像素对得上，它根本不在乎表面、体积和拓扑。拆开来看，它就是几百万个半透明、各向异性的浮空椭球，本质上是一个“视角相关的外观缓存”
> — 原文摘录，文字段落 1；证据 `digest-material-a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37-excerpt-1@2`

> 渲染粒子不等于物理粒子。高斯点全糊在表面甚至飘在空中，而真实物理发生在体积内部。为了能算，大家不得不疯狂写胶水代码做体素填充、绑代理网格，最后物理还是在另一套几何上算的，高斯只是一层贴皮
> — 原文摘录，文字段落 2；证据 `digest-material-a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37-excerpt-2@1`

> 物理规律作用于紧凑、结构化、满足守恒律的状态空间；而 3DGS 是高冗余、无结构、强耦合于光照和视角的像素奴隶。拿渲染原语去承载物理动力学，就像拿 Photoshop 图层蒙版去写流体引擎——靠奇技淫巧确实能拼出几个好看的 GIF，但这条路通不到泛化和真正的物理智能
> — 原文摘录，文字段落 3；证据 `digest-material-a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37-excerpt-3@1`

一手材料：

- 最近看了一圈 3DGS、4DGS 以及把物理塞进点云的工作：视觉表象与物理状态表征错配批判（@staylucid9） · Lucid (@staylucid9) · [原站](https://x.com/staylucid9/status/2133694962206408983) · [主体档案：Lucid (@staylucid9)](../entities/people/Lucid%20%28%40staylucid9%29.md) · [本地原件](../../../raw/95c4fcff853e7cd5254c34906c0950b82a2e1be4c78763d768654fa0662626f6)
  材料版本 `digest-material-95c4fcff853e7cd5254c34906c0950b82a2e1be4c78763d768654fa0662626f6@1`；获取方式 `x_archived_snapshot`。
  > @staylucid9 (Lucid)：最近看了一圈 3DGS，4DGS 以及各种把物理塞进点云的工作，越来越觉得这个方向在底层逻辑上就跑偏了 Author: Lucid (@staylucid9) | PhD, prev. Harvard Researcher | prev. — 原文提取
  > 指望用可微渲染加可微物理，从几帧 2D 像素反推几百万无结构点云的杨氏模量和密度，数学上严重欠约束。换个场景梯度就炸，全靠强先验和人工调参保几个精选 demo。 — 原文提取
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
- VR-GS: A Physical Dynamics-Aware Interactive Gaussian Splatting System in Virtual Reality (SIGGRAPH 2024) · UCLA · HKU · University of Utah · Zhejiang University (Ying Jiang, Tianyi Xie, Chenfanfu Jiang et al.) · [原站](https://arxiv.org/abs/2401.16663) · [主体档案：Tianyi Xie](../entities/people/Tianyi%20Xie.md) · [本地原件](../../../raw/22de4a3143069976697560432ff0371af21b24eeb77fb55863c0d6961440d282)
  材料版本 `digest-material-22de4a3143069976697560432ff0371af21b24eeb77fb55863c0d6961440d282@1`；获取方式 `http_full_text`。
  > Abstract:As consumer Virtual Reality (VR) and Mixed Reality (MR) technologies gain momentum, there's a growing focus on the development of engagements with 3D virtual content. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- PhysDreamer: Physics-Based Interaction with 3D Objects via Video Generation (ECCV 2024) · MIT · Stanford University · Columbia University · Cornell University (Tianyuan Zhang, Jiajun Wu, William T. Freeman et al.) · [原站](https://arxiv.org/abs/2404.13026) · [主体档案：Jiajun Wu](../entities/people/Jiajun%20Wu.md) · [本地原件](../../../raw/f6e91c2f237f262076c8208815da2ff26ca783e36ff4ab418779d4e0d56cd784)
  材料版本 `digest-material-f6e91c2f237f262076c8208815da2ff26ca783e36ff4ab418779d4e0d56cd784@1`；获取方式 `http_full_text`。
  > Abstract:Realistic object interactions are crucial for creating immersive virtual experiences, yet synthesizing realistic 3D object dynamics in response to novel interactions remains a significant challenge. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已完整抓取并归档 @staylucid9 (Lucid) 2026-12-18 原帖全文（1,097 字符），并穿透核查五篇一手 arXiv 论文（3DGS 2308.04079、4D-GS 2310.08528、PhysGaussian 2311.12198、VR-GS 2401.16663、PhysDreamer 2404.13026）的体素内部填充、四面体笼 XPBD 双层嵌入、各向异性正则及可微 MPM 杨氏模量反演约束，同步交叉对照站内 World Labs Atlas 与光轮智能 Real2Sim 物理仿真档案。

来源缺口：

- `not_disclosed`：原帖为独立定性架构批判，未提供自研对照基准或替代物理表征（如隐式有向距离场 SDF、有限元四面体网格或粒子图网络）在同场景下的定量能耗、帧率与泛化误差对比数据。

[返回赛道总览](../赛道总览.md#digest-a51d1e023e81513d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
