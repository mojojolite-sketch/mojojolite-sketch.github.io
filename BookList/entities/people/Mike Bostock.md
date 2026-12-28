# Mike Bostock

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：D3.js 作者，曾任 Square 数据可视化工程师。 D3.js 代码与文档归属入口。
- 关联账号与官方入口：
  - GitHub（Mike Bostock (GitHub)）：[账号主页](https://github.com/mbostock) · 登记对象 `digest-publisher-41a1b107f6a3a52252b0fc07` — D3.js 代码与文档归属入口。
  - 个人技术站（Mike Bostock）：[机构／作者主页](https://bost.ocks.org/mike/) · 登记对象 `digest-publisher-d65a3495720c1f2c0145b7a8` — D3.js 作者，曾任 Square 数据可视化工程师。

<!-- curated-profile:begin -->
Mike Bostock 为数据可视化工具 D3.js 的作者，撰有《Object Constancy》《Thinking with Joins》等工程说明文档。撰写 2012 年 5 月《Object Constancy》时，其文中披露曾在 Square 参与商户分析（merchant analytics）前端开发，利用键函数（key function）减少大规模表格筛选时的 DOM 重建开销。其个人技术站点 bost.ocks.org 长期发表交互式可视化与数据驱动 DOM 工程方法论。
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

关联一手材料：

- Object Constancy（Mike Bostock (bost.ocks.org)）· [原站](https://bost.ocks.org/mike/constancy/) · [本地原件](../../../../raw/ef468e98015b653a96a310e9d3b39d986623d25efdac822cd2197e20ae677cd6) · 版本 `digest-material-ef468e98015b653a96a310e9d3b39d986623d25efdac822cd2197e20ae677cd6@1`
  > -axis to preserve sorted order. Graphical elements enter and exit: Hawaii enters the top ten for the 65 and older age brackets, but fades out in younger ones. The axis ticks change suitably, from whole percentages to fifths. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- [《Object Constancy（对象恒常性：D3.js 数据绑定与视觉追踪机制）》](../../blogs/Object%20Constancy%EF%BC%88%E5%AF%B9%E8%B1%A1%E6%81%92%E5%B8%B8%E6%80%A7%EF%BC%9AD3.js%20%E6%95%B0%E6%8D%AE%E7%BB%91%E5%AE%9A%E4%B8%8E%E8%A7%86%E8%A7%89%E8%BF%BD%E8%B8%AA%E6%9C%BA%E5%88%B6%EF%BC%89.md)：已抓取并核对 bost.ocks.org/mike/constancy/ 完整原文（4,496 字符，发布日期 2012-05-16，数据源自美国人口普查局 2008 年各州年龄结构估算），全部 3 项关键百分比与 D3.js 代码片段均来自一手页面。原文所引外部文档（d3js.org、Square 博客、NIST FIPS 5-2、Thinking with Joins）仅作上下文引用，未额外抓取，无阻断缺口。
