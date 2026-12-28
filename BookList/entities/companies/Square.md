# Square

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
Square（后更名 Block, Inc.）为面向中小商户与个人用户的支付及商业分析软件公司。2012 年 4 月其工程团队曾公开分享商户分析界面构建经验（corner.squareup.com/2012/04/building-analytics.html）；Mike Bostock 在《Object Constancy》中披露曾在 Square 采用 D3.js key function 复用 DOM 节点以加速大表格筛选与重排。
<!-- curated-profile:end -->

## 1. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Object Constancy（对象恒常性：D3.js 数据绑定与视觉追踪…》（1 条）

关联文章：[《Object Constancy（对象恒常性：D3.js 数据绑定与视觉追踪机制）》](../../blogs/Object%20Constancy%EF%BC%88%E5%AF%B9%E8%B1%A1%E6%81%92%E5%B8%B8%E6%80%A7%EF%BC%9AD3.js%20%E6%95%B0%E6%8D%AE%E7%BB%91%E5%AE%9A%E4%B8%8E%E8%A7%86%E8%A7%89%E8%BF%BD%E8%B8%AA%E6%9C%BA%E5%88%B6%EF%BC%89.md)

- 对应工作台交互设计里「反感弹窗打断与点开赛道页面晃动」的空间稳定性（Zero CLS / Object Constancy / Fluid Interfaces）

> 导读要点：观点：过渡动画的工程价值在于利用运动前注意加工降低认知负荷；数据视图切换必须显式传入键函数（key function），缺省按索引绑定会破坏空间语义。


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Object Constancy（对象恒常性：D3.js 数据绑定与视觉追踪机制）](../../blogs/Object%20Constancy%EF%BC%88%E5%AF%B9%E8%B1%A1%E6%81%92%E5%B8%B8%E6%80%A7%EF%BC%9AD3.js%20%E6%95%B0%E6%8D%AE%E7%BB%91%E5%AE%9A%E4%B8%8E%E8%A7%86%E8%A7%89%E8%BF%BD%E8%B8%AA%E6%9C%BA%E5%88%B6%EF%BC%89.md)

2012-05-16 · 来源：Mike Bostock · bost.ocks.org · 状态：已整理

[单篇导读（blogs/）](../../blogs/Object%20Constancy%EF%BC%88%E5%AF%B9%E8%B1%A1%E6%81%92%E5%B8%B8%E6%80%A7%EF%BC%9AD3.js%20%E6%95%B0%E6%8D%AE%E7%BB%91%E5%AE%9A%E4%B8%8E%E8%A7%86%E8%A7%89%E8%BF%BD%E8%B8%AA%E6%9C%BA%E5%88%B6%EF%BC%89.md) · [微信原件](../../../../raw/2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17) · 固定版本 `digest-material-2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17@1`

> -axis to preserve sorted order. Graphical elements enter and exit: Hawaii enters the top ten for the 65 and older age brackets, but fades out in younger ones. The axis ticks change suitably, from whole percentages to fifths.

> : a graphical element that represents a particular data point (such as Ohio) can be tracked visually through the transition.


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- [《Object Constancy（对象恒常性：D3.js 数据绑定与视觉追踪机制）》](../../blogs/Object%20Constancy%EF%BC%88%E5%AF%B9%E8%B1%A1%E6%81%92%E5%B8%B8%E6%80%A7%EF%BC%9AD3.js%20%E6%95%B0%E6%8D%AE%E7%BB%91%E5%AE%9A%E4%B8%8E%E8%A7%86%E8%A7%89%E8%BF%BD%E8%B8%AA%E6%9C%BA%E5%88%B6%EF%BC%89.md)：已抓取并核对 bost.ocks.org/mike/constancy/ 完整原文（4,496 字符，发布日期 2012-05-16，数据源自美国人口普查局 2008 年各州年龄结构估算），全部 3 项关键百分比与 D3.js 代码片段均来自一手页面。原文所引外部文档（d3js.org、Square 博客、NIST FIPS 5-2、Thinking with Joins）仅作上下文引用，未额外抓取，无阻断缺口。
