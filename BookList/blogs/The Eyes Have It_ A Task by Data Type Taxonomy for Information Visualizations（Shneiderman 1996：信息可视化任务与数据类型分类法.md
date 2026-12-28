---
title: "The Eyes Have It: A Task by Data Type Taxonomy for Information Visualizations（Shneiderman 1996：信息可视化任务与数据类型分类法）"
type: blog_digest
sector: "BookList"
source: "University of Maryland HCIL · IEEE VL 1996"
published_at: "1996-07-01"
raw_sha256: "d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5"
material_version: "digest-material-d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5@1"
origin_url: "https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf"
trigger_source: "University of Maryland HCIL (IEEE Symposium on Visual Languages 1996)"
trigger_url: "https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf"
trigger_title: "The Eyes Have It: A Task by Data Type Taxonomy for Information Visualizations"
user_comments: "Overview first, zoom and filter, then details-on-demand —— 对应工作台首页气泡图与赛道详情的交互分层设计"
status: "processed_with_gaps"
primary_topic: "其他/独立书目"
secondary_topics: ["思维模型与方法论"]
topic_confidence: 0.4008
doc_kind: "research"
research_lens: "framework_bio"
origin_domain: "other"
---

<a id="digest-d350c260afde4f0a"></a>
# The Eyes Have It: A Task by Data Type Taxonomy for Information Visualizations（Shneiderman 1996：信息可视化任务与数据类型分类法）

1996-07-01 · University of Maryland HCIL · IEEE VL 1996 · 有来源缺口

[本地原件归档](../../../raw/d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5) · 固定材料版本 `digest-material-d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5@1` · [一手原站](https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf)

> [!IMPORTANT]
> 用户关注点（TG）：Overview first, zoom and filter, then details-on-demand —— 对应工作台首页气泡图与赛道详情的交互分层设计

## 观点

- 观点：==「先总览、再缩放与过滤、按需展开细节」构成交互可视化起点==，须配合 7 类数据与 7 类任务矩阵方能覆盖探索需求。
- 定义：==面向大规模属性集合的任务—数据类型分类法（TTT）==，把静态图形原则延伸至毫秒级动态交互与直接操纵查询。
- 背景与归属：Ben Shneiderman，马里兰大学计算机科学系、HCIL 与 ISR 技术报告（CS-TR-3665，1996 年 7 月，IEEE VL 96）；无商业披露。

## 动态屏幕冲破静态规范，总览优先仍败给已知名称查找

数据规模从单页膨胀至书籍乃至图书馆体量后，传统检索（information retrieval）与关系数据库在信息过载与焦虑（Wurman 1989）面前吃力。Shneiderman 借 Marchionini（1995）把用户目标划为两端。一端是已知条目查找（known-item search），另一端是发现意外模式的浏览（browse）。既有感知心理学、统计学与平面设计规范（Bertin 1983、Cleveland 1993、Tufte 1983 与 1990）针对静态呈现，高分辨率彩色显示器催生的动态交互已超出旧经验边界。

作者提出 Visual Information Seeking Mantra：Overview first, zoom and filter, then details-on-demand。原文刻意连印 10 行，对应十个独立研究项目各自重新验证该准则。视觉通道带宽领先其他感官，人眼可高速扫描尺寸、颜色、形状、运动与纹理变化，并在百万像素屏幕上精准点选单像素。

准则同样带有硬边界。当用户已知精确名称却不知位置时，例如外国游客在美国地图上找 New Orleans，按字母排序的滚动列表反而快于地理地图。要将这套总览准则落进产品，须先按数据结构理清各自视觉瓶颈。

## 七类数据形态各卡视觉瓶颈，重叠与遮挡决定原型取舍

分类法纵轴抽象出 7 类问题域信息对象。现实系统多围绕带多属性的条目集合运转，例如找出部门结构中预算超过 \$500,000 的分部。

| 数据类型 | 结构特征与典型任务 | 主要视觉瓶颈与学习成本 | 原文代表原型与文献 |
| :--- | :--- | :--- | :--- |
| 1D 线性数据 | 文本、源码、字母名单；统计、属性筛选、定位条目 | 超长序列压缩与上下文保持 | Bifocal display（Spence & Apperley 1982）、Value bars（Chimera 1992）、SeeSoft（Eick 等 1992）、Document Lens（1993）、Information mural（1995） |
| 2D 平面/地图 | 地理图、平面图、版面；邻接、包含、路径与多层叠加 | 图层组织与局部密度 | GIS（Laurini & Thompson 1992；Egenhofer & Richards 1993）、词共现空间文档图（Wise 等 1995） |
| 3D 三维数据 | 分子、人体、建筑；上下/内外与体积关系 | 位置迷失（disorientation）与遮挡（occlusion） | Visible Human（North 等 1996）、WebBook/WebForager（Card 等 1996）、SemNet（Fairchild 等 1988） |
| Temporal 时间序列 | 病历、项目、历史；起止区间可重叠，查某时刻前后/期间事件 | 与普通 1D 序列区分的关键在时间重叠 | Perspective wall（Robertson 等 1993）、LifeLines（Plaisant 等 1996） |
| Multi-dimensional 多维 | 关系库与统计表，n 属性映射 n 维点；寻聚类、相关、空洞与离群值 | 3D 散点易迷失遮挡；平行坐标需练习适应 | HomeFinder（1992）、FilmFinder（1994）、Spotfire（1995）、Parallel coordinates（Inselberg 1985）、VisDB（1994）、Table Lens（1994）、Influence Explorer（1996）、Movable filters（1995）、SDM（1995） |
| Tree 树形层级 | 单父节点层级（宽浅 vs 窄深）；查层数与子节点数 | 空间填充图需用户花费 10–20 分钟适应 | 缩进大纲（Egan 等 1989）、Cone/Cam trees（1993/1995）、TreeBrowser（1995）、Hyperbolic trees（Lamping 等 1995）、Treemap（Johnson & Shneiderman 1991；Shneiderman 1992；Asahi 等 1995） |
| Network 网络图 | 任意多对多关联（有向/无向/有根）；最短或最低代价路径 | 节点连线随复杂度急剧拥挤杂乱 | Netmap 圆环布局、Harmony 3D/网络浏览器（Andrews 1995）、Narcissus（Hendley 等 1995） |

单靠选定数据类型仍不足以完成交互分层，还要沿着 7 类抽象用户任务逐项检查成熟度缺口。

## 七类任务只有前四项成熟，历史与导出普遍缺位

分类法顶轴定义 7 类抽象动作，原文逐项给出量级锚点并暴露了原型生态的明显短板。

- Overview（总览）：看清全集分布。「总览 + 细节（context plus focus）」配可移动视口框，支持 3x–30x 缩放系数，叠中间层可扩展更高。鱼眼畸变（fisheye，Furnas 1986）原型通常局限在约 5x。
- Zoom（缩放）：聚焦兴趣子集。单维缩放条或指点持续放大配平滑过渡，可保住空间定位感。原文引述 Bederson & Hollan 的 Pad++ 指点缩放（参考文献标 UIST 94，正文简引 1993）；一维缩放亦在星图显示中验证有效（Jog & Shneiderman 1995）。
- Filter（过滤）：动态查询滑块与按钮剔除无关项。设计目标是在数万条记录规模下压低刷新延迟至 100 ms 以内。
- Details-on-demand（按需详情）：集合收敛至数十条后点击弹出属性窗。Spotfire 支持在详情窗内嵌含外链的 HTML 文本。
- Relate（关联）：从单条属性跳查关联集合。FilmFinder 点导演自动重置字母滑块，LifeLines 点药物高亮对应就诊、处方与化验，SDM 高亮相似属性项。
- History（历史）：记录操作序列支持撤销、重放与渐进精炼。信息探索天然多步推进 → 多数可视化原型缺失该项，表现落后传统检索系统。
- Extract（导出）：保存子集合或查询参数供邮件、打印或统计复用。极少数原型提供此能力，例外是 Roth 的 Visage 允许跨窗口拖拽集合。

在这七项任务里，决定探索吞吐量与防错体验的核心瓶颈集中在高速过滤与布尔表达。

## 动态查询把刷新压到 100 ms 内，管道流化解布尔歧义

动态查询（dynamic queries）将直接操纵引入检索构造。界面可视化呈现数值区间滑块、字母滑块 AlphaSlider、小基数类别按钮与查询对象，要求快速、增量、可逆且反馈低于 100 ms，同时消除报错信息。

- 实证对照（Ahlberg 等 1991）：化学元素周期表任务招募 18 名化学系学生做组内平衡顺序实验。动态查询在检索速度与错误率两项指标上均压过传统表单查询。
- 布尔语义冲突：常规动态查询隐含「属性内 OR、跨属性 AND」合取范式。商业检索（DIALOG、Lexis/Nexis）虽支援嵌套括号与 NOT，日常英语极易诱发误解。说「住在纽约和波士顿的员工」本意是并集，布尔 AND 却求交集得出空表；说「要俄式或意式沙拉酱」是互斥或，布尔 OR 却执行包容并集。
- Filter-Flow 管道流模型（Young & Shneiderman 1993）：Venn 图、决策表与 InfoCrystal 在高复杂度下失读，管道流改用「水流自左向右穿过过滤器」隐喻。串联过滤器表征 AND，水流逐级变窄；单过滤器多选或并联汇合表征 OR，汇合水宽映出并集规模；NOT 按钮反转选集，过滤器簇可折叠成带标签复用单元。
- 可用性结果：20 名缺乏布尔代数经验的受试者实验中，Filter-Flow 在理解与构造任务上显著优于文本接口 → 20/20 名受试者一致偏好该界面。

Shneiderman 结语点破产业分水岭：学术原型多只攻克单一数据类型，成功商业产品须融合多类数据并完整跑通 7 项任务。关于原文第 1 节及参考文献提及的 Edward Tufte《The Visual Display of Quantitative Information》（1983，Graphics Press，含数据墨水比概念），该书属版权纸质专著且线上无合法全文，此处仅记录引用脉络，不扩写未核实细节。

- 工作台交互分层映射（本工作台推断）：首页气泡图承担 Overview first（全局主题密度与跨赛道位置一览）；赛道页分类与搜索承担 zoom and filter（按体裁、视角与实体收缩范围）；抽屉式正文与一手存证展开承担 details-on-demand，避免把全库文本一次性堆上首屏。

---

## 原文摘录与一手信源存证

> Abstract A useful starting point for designing advanced graphical user interfaces is the Visual InformationSeeking Mantra: Overview first, zoom and filter, then details-on-demand.
> — 原文摘录，文字段落 1；证据 `digest-material-d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5-excerpt-1@2`

> Everything points to the conclusion that the phrase 'the language of art' is more than a loose metaphor, that even to describe the visible world in images we need a developed system of schemata.
> — 原文摘录，文字段落 2；证据 `digest-material-d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5-excerpt-2@2`

> 1. Introduction Information exploration should be a joyous experience, but many commentators talk of information overload and anxiety (Wurman, 1989).
> — 原文摘录，文字段落 3；证据 `digest-material-d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5-excerpt-3@2`

一手材料：

- The Eyes Have It: A Task by Data Type Taxonomy for Information Visualizations (CS-TR-3665 / ISR-TR-96-66) · University of Maryland HCIL (IEEE Symposium on Visual Languages 1996) · [原站](https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf) · [主体档案：University of Maryland](../entities/labs/University%20of%20Maryland.md) / [主体档案：Ben Shneiderman](../entities/people/Ben%20Shneiderman.md) · [本地原件](../../../raw/d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5)
  材料版本 `digest-material-d350c260afde4f0ab854f53ed467912b59375594e7a2e9291195ddda16fdb8c5@2`；获取方式 `pdf_text_extract`。
  > Abstract A useful starting point for designing advanced graphical user interfaces is the Visual InformationSeeking Mantra: Overview first, zoom and filter, then details-on-demand. — 原文提取
  > Everything points to the conclusion that the phrase 'the language of art' is more than a loose metaphor, that even to describe the visible world in images we need a developed system of schemata. — 原文提取

归属与范围：已获取 Stanford HCI 课程存档的 UMD 技术报告原文 PDF（CS-TR-3665 / ISR-TR-96-66，1996 年 7 月，9 页，42,073 字符提取文本）。文中引用的 Edward Tufte（1983）纸质专著线上无合法全文，已在 gaps 显式登记为 unavailable。

来源缺口：

- `unavailable`：Edward Tufte, The Visual Display of Quantitative Information (1983, Graphics Press): 受版权保护的纸质专著（含 Data-Ink Ratio 经典概念），线上无合法开放全文；本文仅依据 Shneiderman 1996 正文第 1 节与参考文献条目（Tufte 1983, 1990）标注其静态图形设计脉络，未直接阅读或伪造 Tufte 原书段落。
- `unavailable`：IEEE VL '96 proceedings paginated PDF (pp. 336-343): 本次收录版本为作者所在机构马里兰大学技术报告 CS-TR-3665 / ISR-TR-96-66（1996 年 7 月，9 页，含封面页）；与 IEEE Xplore DOI 10.1109/VL.1996.545307 会议正式排版页码略有差异，未核对会议终版插图差异。
- `unverified_claim`：实体关系入库跳过 (Ben Shneiderman --affiliated\_with--\> University of Maryland)：valid\_from 非法日期（需完整 YYYY-MM-DD）

[返回赛道总览](../赛道总览.md#digest-d350c260afde4f0a) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
