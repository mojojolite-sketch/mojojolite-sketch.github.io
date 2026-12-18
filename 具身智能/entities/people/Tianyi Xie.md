# Tianyi Xie

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：Co-first author of PhysGaussian (CVPR 2024) and VR-GS (SIGGRAPH 2024)
- 关联账号与官方入口：
  - arXiv Author Index（Tianyi Xie）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Xie%2C+Tianyi) · 登记对象 `digest-publisher-cf787ef975b92255e7f6c3c3` — Co-first author of PhysGaussian (CVPR 2024) and VR-GS (SIGGRAPH 2024)

<!-- curated-profile:begin -->
## 背景与定位
- 身份与所属机构：UCLA 计算机科学系博士研究者（师从陈凡夫 Chenfanfu Jiang 教授，本科毕业于浙江大学），长期从事连续介质力学仿真、物质点法（MPM）与三维神经辐射场及高斯溅射物理交互研究。
- 代表工作：担任 PhysGaussian（CVPR 2024，arXiv:2311.12198）第一作者与 VR-GS（SIGGRAPH 2024，arXiv:2401.16663）共同第一作者，系统探索了在 3DGS 上引入三维不透明度场体素内部填充、各向异性轴比正则与 XPBD 双层四面体代理笼网格实时物理交互管线。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [@staylucid9 (Lucid)：最近看了一圈 3DGS，4DGS 以及各种把物理塞进点云的工作，越来越觉得这个方向在底层逻辑上就跑偏了](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E6%9C%80%E8%BF%91%E7%9C%8B%E4%BA%86%E4%B8%80%E5%9C%88%203DGS%EF%BC%8C4DGS%20%E4%BB%A5%E5%8F%8A%E5%90%84%E7%A7%8D%E6%8A%8A%E7%89%A9%E7%90%86%E5%A1%9E%E8%BF%9B%E7%82%B9%E4%BA%91%E7%9A%84%E5%B7%A5%E4%BD%9C%EF%BC%8C%E8%B6%8A%E6%9D%A5%E8%B6%8A%E8%A7%89%E5%BE%97%E8%BF%99%E4%B8%AA%E6%96%B9%E5%90%91%E5%9C%A8%E5%BA%95%E5%B1%82%E9%80%BB%E8%BE%91%E4%B8%8A%E5%B0%B1%E8%B7%91%E5%81%8F%E4%BA%86.md)

2026-12-18 · 来源：Lucid (@staylucid9) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E6%9C%80%E8%BF%91%E7%9C%8B%E4%BA%86%E4%B8%80%E5%9C%88%203DGS%EF%BC%8C4DGS%20%E4%BB%A5%E5%8F%8A%E5%90%84%E7%A7%8D%E6%8A%8A%E7%89%A9%E7%90%86%E5%A1%9E%E8%BF%9B%E7%82%B9%E4%BA%91%E7%9A%84%E5%B7%A5%E4%BD%9C%EF%BC%8C%E8%B6%8A%E6%9D%A5%E8%B6%8A%E8%A7%89%E5%BE%97%E8%BF%99%E4%B8%AA%E6%96%B9%E5%90%91%E5%9C%A8%E5%BA%95%E5%B1%82%E9%80%BB%E8%BE%91%E4%B8%8A%E5%B0%B1%E8%B7%91%E5%81%8F%E4%BA%86.md) · [微信原件](../../../../raw/a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37) · 固定版本 `digest-material-a51d1e023e81513d13f1cd7225ecbbde1aa23f405c7e55c4ed83869d8c804b37@1`

> 3DGS 优化的本质是 2D 光度损失。只要训练视角下的像素对得上，它根本不在乎表面、体积和拓扑。拆开来看，它就是几百万个半透明、各向异性的浮空椭球，本质上是一个“视角相关的外观缓存”

> 渲染粒子不等于物理粒子。高斯点全糊在表面甚至飘在空中，而真实物理发生在体积内部。为了能算，大家不得不疯狂写胶水代码做体素填充、绑代理网格，最后物理还是在另一套几何上算的，高斯只是一层贴皮

关联一手材料：

- PhysGaussian: Physics-Integrated 3D Gaussians for Generative Dynamics (CVPR 2024)（Zhejiang University · University of Utah · UCLA (Tianyi Xie et al.)）· [原站](https://arxiv.org/abs/2311.12198) · [本地原件](../../../../raw/c40bd5af35705d253397480b6c14237dc775f55e0cc494f6aa3605dc1715abaf) · 版本 `digest-material-c40bd5af35705d253397480b6c14237dc775f55e0cc494f6aa3605dc1715abaf@1`
  > Abstract:We introduce PhysGaussian, a new method that seamlessly integrates physically grounded Newtonian dynamics within 3D Gaussians to achieve high-quality novel motion synthesis. — 原文提取
- VR-GS: A Physical Dynamics-Aware Interactive Gaussian Splatting System in Virtual Reality (SIGGRAPH 2024)（UCLA · HKU · University of Utah · Zhejiang University (Ying Jiang, Tianyi Xie, Chenfanfu Jiang et al.)）· [原站](https://arxiv.org/abs/2401.16663) · [本地原件](../../../../raw/22de4a3143069976697560432ff0371af21b24eeb77fb55863c0d6961440d282) · 版本 `digest-material-22de4a3143069976697560432ff0371af21b24eeb77fb55863c0d6961440d282@1`
  > Abstract:As consumer Virtual Reality (VR) and Mixed Reality (MR) technologies gain momentum, there's a growing focus on the development of engagements with 3D virtual content. — 原文提取

### [@staylucid9 (Lucid)：回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E5%9B%9E%E7%9C%8B%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%203D%20%E8%A7%86%E8%A7%89%E7%9A%84%E6%BC%94%E8%BF%9B%EF%BC%8C%E4%BB%8E%20NeRF%20%E5%88%B0%203DGS%20%E5%86%8D%E5%88%B0%204DGS%EF%BC%8C%E8%A1%A8%E9%9D%A2%E7%9C%8B%E6%98%AF%E4%B8%80%E8%B7%AF%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%E7%9A%84%E6%B8%B2%E6%9F%93%E9%9D%A9%E5%91%BD%EF%BC%8C%E6%92%95%E5%BC%80%E6%9D%A5%E7%9C%8B%EF%BC%8C%E5%8D%B4%E6%98%AF%E4%B8%80%E5%9C%BA%E4%B8%8D%E6%96%AD%E4%B8%8E%E7%BB%8F%E5%85%B8.md)

2026-12-11 · 来源：Lucid (@staylucid9) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E5%9B%9E%E7%9C%8B%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%203D%20%E8%A7%86%E8%A7%89%E7%9A%84%E6%BC%94%E8%BF%9B%EF%BC%8C%E4%BB%8E%20NeRF%20%E5%88%B0%203DGS%20%E5%86%8D%E5%88%B0%204DGS%EF%BC%8C%E8%A1%A8%E9%9D%A2%E7%9C%8B%E6%98%AF%E4%B8%80%E8%B7%AF%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%E7%9A%84%E6%B8%B2%E6%9F%93%E9%9D%A9%E5%91%BD%EF%BC%8C%E6%92%95%E5%BC%80%E6%9D%A5%E7%9C%8B%EF%BC%8C%E5%8D%B4%E6%98%AF%E4%B8%80%E5%9C%BA%E4%B8%8D%E6%96%AD%E4%B8%8E%E7%BB%8F%E5%85%B8.md) · [微信原件](../../../../raw/2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903) · 固定版本 `digest-material-2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903@1`

> 3DGS 看起来像是向图形学的回归——请回了显式图元和光栅化，帧率飙升，学术界和工业界一片狂欢。但冷静下来看，这其实是一次很鸡贼的“伪显式”倒退。几百万个毫无拓扑关系的漂浮椭球，把几何结构、表面反照率和环境光照全糊死在球谐函数（SH）里。你以为拿到了显式表征的自由度，实际上它没有表面连续性，也没有语义边界，一做编辑就满屏 floaters，想做重光照或物理碰撞更是噩梦。它完美继承了显式表征的显存开销，却丢掉了经典图形学最值钱的结构抽象

> 到了 4DGS，这种拿锤子找钉子的味道就更重了。在静态高斯上强行外挂一个时间维度或形变场（Deformation Field），本质上是拿画静物的笔法去硬凑动态世界。对于固定场景里拍下来的一段小幅度运动，它靠死记硬背轨迹确实能把 PSNR 刷得很好看。但只要涉及拓扑变化、大尺度遮挡、流体，或者最简单的反事实交互（“如果我推倒桌上的杯子会怎样？”），整套幻觉会马上崩塌。它不懂动量守恒，也没有碰撞边界——说得难听点，4DGS 根本不是什么动态世界表征，只是一个体积庞大、能换角度看的 4D 交互式 GIF 播放器

关联一手材料：

- PhysGaussian: Physics-Integrated 3D Gaussians for Generative Dynamics (CVPR 2024)（Zhejiang University · University of Utah · UCLA (Tianyi Xie et al.)）· [原站](https://arxiv.org/abs/2311.12198) · [本地原件](../../../../raw/c40bd5af35705d253397480b6c14237dc775f55e0cc494f6aa3605dc1715abaf) · 版本 `digest-material-c40bd5af35705d253397480b6c14237dc775f55e0cc494f6aa3605dc1715abaf@1`
  > Abstract:We introduce PhysGaussian, a new method that seamlessly integrates physically grounded Newtonian dynamics within 3D Gaussians to achieve high-quality novel motion synthesis. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：原帖为独立定性架构批判，未提供自研对照基准或替代物理表征（如隐式有向距离场 SDF、有限元四面体网格或粒子图网络）在同场景下的定量能耗、帧率与泛化误差对比数据。（关联：[《@staylucid9 (Lucid)：最近看了一圈 3DGS，4DGS 以及各种把物理塞进点云的工作，越来越觉得这个方向在底层逻辑上就跑偏了》](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E6%9C%80%E8%BF%91%E7%9C%8B%E4%BA%86%E4%B8%80%E5%9C%88%203DGS%EF%BC%8C4DGS%20%E4%BB%A5%E5%8F%8A%E5%90%84%E7%A7%8D%E6%8A%8A%E7%89%A9%E7%90%86%E5%A1%9E%E8%BF%9B%E7%82%B9%E4%BA%91%E7%9A%84%E5%B7%A5%E4%BD%9C%EF%BC%8C%E8%B6%8A%E6%9D%A5%E8%B6%8A%E8%A7%89%E5%BE%97%E8%BF%99%E4%B8%AA%E6%96%B9%E5%90%91%E5%9C%A8%E5%BA%95%E5%B1%82%E9%80%BB%E8%BE%91%E4%B8%8A%E5%B0%B1%E8%B7%91%E5%81%8F%E4%BA%86.md)）
- `not_disclosed`：原帖为独立观点短评，未附带自研实验数据集、消融对比数据或工程基准评测指标，亦未展开讨论 2023–2024 年后兴起的物理引擎融合（如 PhysGaussian）与 BRDF 重光照（如 Relightable 3DGS）混合路线。（关联：[《@staylucid9 (Lucid)：回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典》](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E5%9B%9E%E7%9C%8B%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%203D%20%E8%A7%86%E8%A7%89%E7%9A%84%E6%BC%94%E8%BF%9B%EF%BC%8C%E4%BB%8E%20NeRF%20%E5%88%B0%203DGS%20%E5%86%8D%E5%88%B0%204DGS%EF%BC%8C%E8%A1%A8%E9%9D%A2%E7%9C%8B%E6%98%AF%E4%B8%80%E8%B7%AF%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%E7%9A%84%E6%B8%B2%E6%9F%93%E9%9D%A9%E5%91%BD%EF%BC%8C%E6%92%95%E5%BC%80%E6%9D%A5%E7%9C%8B%EF%BC%8C%E5%8D%B4%E6%98%AF%E4%B8%80%E5%9C%BA%E4%B8%8D%E6%96%AD%E4%B8%8E%E7%BB%8F%E5%85%B8.md)）

- [《@staylucid9 (Lucid)：最近看了一圈 3DGS，4DGS 以及各种把物理塞进点云的工作，越来越觉得这个方向在底层逻辑上就跑偏了》](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E6%9C%80%E8%BF%91%E7%9C%8B%E4%BA%86%E4%B8%80%E5%9C%88%203DGS%EF%BC%8C4DGS%20%E4%BB%A5%E5%8F%8A%E5%90%84%E7%A7%8D%E6%8A%8A%E7%89%A9%E7%90%86%E5%A1%9E%E8%BF%9B%E7%82%B9%E4%BA%91%E7%9A%84%E5%B7%A5%E4%BD%9C%EF%BC%8C%E8%B6%8A%E6%9D%A5%E8%B6%8A%E8%A7%89%E5%BE%97%E8%BF%99%E4%B8%AA%E6%96%B9%E5%90%91%E5%9C%A8%E5%BA%95%E5%B1%82%E9%80%BB%E8%BE%91%E4%B8%8A%E5%B0%B1%E8%B7%91%E5%81%8F%E4%BA%86.md)：已完整抓取并归档 @staylucid9 (Lucid) 2026-12-18 原帖全文（1,097 字符），并穿透核查五篇一手 arXiv 论文（3DGS 2308.04079、4D-GS 2310.08528、PhysGaussian 2311.12198、VR-GS 2401.16663、PhysDreamer 2404.13026）的体素内部填充、四面体笼 XPBD 双层嵌入、各向异性正则及可微 MPM 杨氏模量反演约束，同步交叉对照站内 World Labs Atlas 与光轮智能 Real2Sim 物理仿真档案。
- [《@staylucid9 (Lucid)：回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典》](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E5%9B%9E%E7%9C%8B%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%203D%20%E8%A7%86%E8%A7%89%E7%9A%84%E6%BC%94%E8%BF%9B%EF%BC%8C%E4%BB%8E%20NeRF%20%E5%88%B0%203DGS%20%E5%86%8D%E5%88%B0%204DGS%EF%BC%8C%E8%A1%A8%E9%9D%A2%E7%9C%8B%E6%98%AF%E4%B8%80%E8%B7%AF%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%E7%9A%84%E6%B8%B2%E6%9F%93%E9%9D%A9%E5%91%BD%EF%BC%8C%E6%92%95%E5%BC%80%E6%9D%A5%E7%9C%8B%EF%BC%8C%E5%8D%B4%E6%98%AF%E4%B8%80%E5%9C%BA%E4%B8%8D%E6%96%AD%E4%B8%8E%E7%BB%8F%E5%85%B8.md)：已完整读取 @staylucid9 (Lucid) 原帖全文（1,422 字符）并本地归档快照，同时穿透核查五篇一手 arXiv 论文（NeRF 2003.08934、3DGS 2308.04079、4D-GS 2310.08528、PhysGaussian 2311.12198、Relightable 3DGS 2311.16043）的训练耗时、帧率、显存与作者自述局限，并交叉对照站内 Yoni Rechtman、亮源新创、World Labs 与 Tesla FSD V15 实证档案。
