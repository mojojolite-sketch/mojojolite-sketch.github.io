# Ben Mildenhall

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：First author of NeRF (ECCV 2020) and later co-founder of World Labs
- 关联账号与官方入口：
  - arXiv Author Index（Ben Mildenhall）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Mildenhall%2C+Ben) · 登记对象 `digest-publisher-a2f052df463c324dff20fecd` — First author of NeRF (ECCV 2020) and later co-founder of World Labs

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [@staylucid9 (Lucid)：回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E5%9B%9E%E7%9C%8B%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%203D%20%E8%A7%86%E8%A7%89%E7%9A%84%E6%BC%94%E8%BF%9B%EF%BC%8C%E4%BB%8E%20NeRF%20%E5%88%B0%203DGS%20%E5%86%8D%E5%88%B0%204DGS%EF%BC%8C%E8%A1%A8%E9%9D%A2%E7%9C%8B%E6%98%AF%E4%B8%80%E8%B7%AF%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%E7%9A%84%E6%B8%B2%E6%9F%93%E9%9D%A9%E5%91%BD%EF%BC%8C%E6%92%95%E5%BC%80%E6%9D%A5%E7%9C%8B%EF%BC%8C%E5%8D%B4%E6%98%AF%E4%B8%80%E5%9C%BA%E4%B8%8D%E6%96%AD%E4%B8%8E%E7%BB%8F%E5%85%B8.md)

2026-12-11 · 来源：Lucid (@staylucid9) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E5%9B%9E%E7%9C%8B%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%203D%20%E8%A7%86%E8%A7%89%E7%9A%84%E6%BC%94%E8%BF%9B%EF%BC%8C%E4%BB%8E%20NeRF%20%E5%88%B0%203DGS%20%E5%86%8D%E5%88%B0%204DGS%EF%BC%8C%E8%A1%A8%E9%9D%A2%E7%9C%8B%E6%98%AF%E4%B8%80%E8%B7%AF%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%E7%9A%84%E6%B8%B2%E6%9F%93%E9%9D%A9%E5%91%BD%EF%BC%8C%E6%92%95%E5%BC%80%E6%9D%A5%E7%9C%8B%EF%BC%8C%E5%8D%B4%E6%98%AF%E4%B8%80%E5%9C%BA%E4%B8%8D%E6%96%AD%E4%B8%8E%E7%BB%8F%E5%85%B8.md) · [微信原件](../../../../raw/2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903) · 固定版本 `digest-material-2439d0adc3139ea5a6fb6cb97562ad442686c996c5a31c9908d4851fafd6a903@1`

> 3DGS 看起来像是向图形学的回归——请回了显式图元和光栅化，帧率飙升，学术界和工业界一片狂欢。但冷静下来看，这其实是一次很鸡贼的“伪显式”倒退。几百万个毫无拓扑关系的漂浮椭球，把几何结构、表面反照率和环境光照全糊死在球谐函数（SH）里。你以为拿到了显式表征的自由度，实际上它没有表面连续性，也没有语义边界，一做编辑就满屏 floaters，想做重光照或物理碰撞更是噩梦。它完美继承了显式表征的显存开销，却丢掉了经典图形学最值钱的结构抽象

> 到了 4DGS，这种拿锤子找钉子的味道就更重了。在静态高斯上强行外挂一个时间维度或形变场（Deformation Field），本质上是拿画静物的笔法去硬凑动态世界。对于固定场景里拍下来的一段小幅度运动，它靠死记硬背轨迹确实能把 PSNR 刷得很好看。但只要涉及拓扑变化、大尺度遮挡、流体，或者最简单的反事实交互（“如果我推倒桌上的杯子会怎样？”），整套幻觉会马上崩塌。它不懂动量守恒，也没有碰撞边界——说得难听点，4DGS 根本不是什么动态世界表征，只是一个体积庞大、能换角度看的 4D 交互式 GIF 播放器

关联一手材料：

- NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis (ECCV 2020 Oral)（UC Berkeley · Google Research · UC San Diego (Ben Mildenhall et al.)）· [原站](https://arxiv.org/abs/2003.08934) · [本地原件](../../../../raw/7ef65975e39fb68a9b9ed86a80375ecc18eb117b184e76a4df6392a6553421ef) · 版本 `digest-material-7ef65975e39fb68a9b9ed86a80375ecc18eb117b184e76a4df6392a6553421ef@1`
  > Abstract:We present a method that achieves state-of-the-art results for synthesizing novel views of complex scenes by optimizing an underlying continuous volumetric scene function using a sparse set of input views. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：原帖为独立观点短评，未附带自研实验数据集、消融对比数据或工程基准评测指标，亦未展开讨论 2023–2024 年后兴起的物理引擎融合（如 PhysGaussian）与 BRDF 重光照（如 Relightable 3DGS）混合路线。（关联：[《@staylucid9 (Lucid)：回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典》](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E5%9B%9E%E7%9C%8B%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%203D%20%E8%A7%86%E8%A7%89%E7%9A%84%E6%BC%94%E8%BF%9B%EF%BC%8C%E4%BB%8E%20NeRF%20%E5%88%B0%203DGS%20%E5%86%8D%E5%88%B0%204DGS%EF%BC%8C%E8%A1%A8%E9%9D%A2%E7%9C%8B%E6%98%AF%E4%B8%80%E8%B7%AF%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%E7%9A%84%E6%B8%B2%E6%9F%93%E9%9D%A9%E5%91%BD%EF%BC%8C%E6%92%95%E5%BC%80%E6%9D%A5%E7%9C%8B%EF%BC%8C%E5%8D%B4%E6%98%AF%E4%B8%80%E5%9C%BA%E4%B8%8D%E6%96%AD%E4%B8%8E%E7%BB%8F%E5%85%B8.md)）

- [《@staylucid9 (Lucid)：回看过去几年 3D 视觉的演进，从 NeRF 到 3DGS 再到 4DGS，表面看是一路高歌猛进的渲染革命，撕开来看，却是一场不断与经典》](../../blogs/%40staylucid9%20%28Lucid%29%EF%BC%9A%E5%9B%9E%E7%9C%8B%E8%BF%87%E5%8E%BB%E5%87%A0%E5%B9%B4%203D%20%E8%A7%86%E8%A7%89%E7%9A%84%E6%BC%94%E8%BF%9B%EF%BC%8C%E4%BB%8E%20NeRF%20%E5%88%B0%203DGS%20%E5%86%8D%E5%88%B0%204DGS%EF%BC%8C%E8%A1%A8%E9%9D%A2%E7%9C%8B%E6%98%AF%E4%B8%80%E8%B7%AF%E9%AB%98%E6%AD%8C%E7%8C%9B%E8%BF%9B%E7%9A%84%E6%B8%B2%E6%9F%93%E9%9D%A9%E5%91%BD%EF%BC%8C%E6%92%95%E5%BC%80%E6%9D%A5%E7%9C%8B%EF%BC%8C%E5%8D%B4%E6%98%AF%E4%B8%80%E5%9C%BA%E4%B8%8D%E6%96%AD%E4%B8%8E%E7%BB%8F%E5%85%B8.md)：已完整读取 @staylucid9 (Lucid) 原帖全文（1,422 字符）并本地归档快照，同时穿透核查五篇一手 arXiv 论文（NeRF 2003.08934、3DGS 2308.04079、4D-GS 2310.08528、PhysGaussian 2311.12198、Relightable 3DGS 2311.16043）的训练耗时、帧率、显存与作者自述局限，并交叉对照站内 Yoni Rechtman、亮源新创、World Labs 与 Tesla FSD V15 实证档案。
