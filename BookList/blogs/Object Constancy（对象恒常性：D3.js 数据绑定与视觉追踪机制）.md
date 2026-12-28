---
title: "Object Constancy（对象恒常性：D3.js 数据绑定与视觉追踪机制）"
type: blog_digest
sector: "BookList"
source: "Mike Bostock · bost.ocks.org"
published_at: "2012-05-16"
raw_sha256: "2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17"
material_version: "digest-material-2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17@1"
origin_url: "https://bost.ocks.org/mike/constancy/"
trigger_source: "微信公众号"
trigger_url: "https://bost.ocks.org/mike/constancy/"
trigger_title: "Object Constancy"
user_comments: "对应工作台交互设计里「反感弹窗打断与点开赛道页面晃动」的空间稳定性（Zero CLS / Object Constancy / Fluid Interfaces）"
status: "processed"
primary_topic: "思维模型与方法论"
topic_confidence: 0.8753
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-2375da7debe15189"></a>
# Object Constancy（对象恒常性：D3.js 数据绑定与视觉追踪机制）

2012-05-16 · Mike Bostock · bost.ocks.org · 已整理

[本地原件归档](../../../raw/2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17) · 固定材料版本 `digest-material-2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17@1` · [一手原站](https://bost.ocks.org/mike/constancy/)

> [!IMPORTANT]
> 用户关注点（TG）：对应工作台交互设计里「反感弹窗打断与点开赛道页面晃动」的空间稳定性（Zero CLS / Object Constancy / Fluid Interfaces）

## 观点

- 观点：==过渡动画的工程价值在于利用运动前注意加工降低认知负荷==；数据视图切换须显式传入键函数，缺省索引绑定会破坏空间语义。
- 定义：对象恒常性（Object Constancy）指代表同一记录的图形元素在状态切换中保持稳定身份，支持肉眼连续追踪。
- 背景与归属：Mike Bostock（D3.js 作者、前 Square 工程师），2012 年 5 月发于个人站。

## 图表切换重绘打断视觉追踪，运动加工替代逐条扫标签

多维数据集执行切片、筛选或排序切换时，图形元素若突兀跳变或整批重建，读者被迫逐条重扫标签（sequential scanning of labels）。Mike Bostock 用「Top States by Age Bracket, 2008」横向条形图（数据源美国人口普查局 Census Bureau 2008 年各州年龄结构）展示各年龄段人口占比前十的州。Utah 在 5 to 13 岁（15.1%）与 under 5 岁（9.8%）均居首；Florida 在高龄退休档居首（17.4%）。

一次年龄档位切换同时协调四层变更：

- x 轴动态重缩放（rescale）：按当前最大值调整比例，刻度线在整数百分比与五分之一刻度间切换。
- y 轴条形重排：维持降序排列。Alaska 从 18-24 岁档第 5 名滑移至 14-17 岁档第 1 名。
- 元素进场与退场：Hawaii 仅在 65 岁及以上高龄档进入前十，切至年轻档时淡出。
- 数值淡入淡出：旧数值淡出、新数值淡入，同时平移位置保住过渡期可读性。

连续运动触发==预注意运动加工（preattentive processing of motion）==，替代耗时的顺序标签扫描。而这种平滑追踪的前提，在于代码层面能否精确认出「哪一根条形代表哪个州」。

## 缺省按索引绑定改写身份，键函数靠 DOM 复用保住语义

未指定键函数（key function）时，D3 默认按数组索引绑定（join-by-index）。切换会把原第 1 名图形直接改写成新第 1 名数据，==制造视觉误导并打断跨状态连续性==。

D3.js 在 `selection.data` 第二个参数传入 `function key(d) { return d.State; }`，以州代码（FIPS code，如 ND）唯一锁定数据对象。ND 单条示例记录如下：Total 641481，Under 5 Years 0.065，5 to 13 Years 0.105，14 to 17 Years 0.053，18 to 24 Years 0.129，16 Years and Over 0.804，18 Years and Over 0.777。其余区间为 15 to 44 Years 0.410，45 to 64 Years 0.260，65 Years and Over 0.147，85 Years and Over 0.028。

按 Thinking with Joins 模型，键函数把元素拆成三类选择集：

- `update` 选择集（`bar`）：切换前后均在前十的州，如 18-24 岁切至 14-17 岁时的 Alaska。过渡期插值 `transform` 属性平滑移往新 y 坐标，同步执行子过渡调整 `rect` 宽度与 `text` 的 x 坐标和格式化数值。
- `enter` 选择集（`bar.enter()`）：新晋前十的记录，执行淡入进入。
- `exit` 选择集（`bar.exit()`）：跌出前十的记录，执行淡出移除。

即使完全省去动画，键函数仍带来直接性能收益。==大表格筛选时用键函数重排既有 DOM 节点，免去整表销毁与重建==。Bostock 明确提到，Square 商户分析（merchant analytics）借此压低 DOM 修改次数 → D3 渲染速度领先多数模板框架。有了稳定的绑定机制，仍须划清「何时该动、何时该停」的交互边界。

## 跨无关维度硬做动画徒增干扰，锚位稳定才支撑零偏移

对象恒常性只在动画切实帮助理解时启用。若跨无关数据集或无关维度切换（如温度切至股价），飞散动画毫无意义，应当改用简单交叉淡入淡出（cross-fade）或硬切（cut）。动画真正生效的场景集中在三类围绕同一对象集合的操作：

- 筛选（filtering）：增删元素。
- 重排（reordering）：排序结果变动。
- 多维切换（multivariate switching）：同一对象集合跨指标切片。

本工作台推断，这一机制与工作台反感弹窗打断和切页晃动（Zero CLS、Fluid Interfaces）同构。DOM 身份与容器锚位稳定（类比 `key function` 配 `update` 复用）才能守住用户的空间记忆 → 无关视图跳转宜执行零位移硬切或轻淡入并禁整页重排，筛选排序表格与图谱应复用既有节点标识以压低布局偏移（CLS）。

---

## 原文摘录与一手信源存证

> -axis to preserve sorted order. Graphical elements enter and exit: Hawaii enters the top ten for the 65 and older age brackets, but fades out in younger ones. The axis ticks change suitably, from whole percentages to fifths.
> — 原文摘录，文字段落 1；证据 `digest-material-2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17-excerpt-1@1`

> : a graphical element that represents a particular data point (such as Ohio) can be tracked visually through the transition.
> — 原文摘录，文字段落 2；证据 `digest-material-2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17-excerpt-2@1`

> For example, when changing from the 18-24 bracket to 14-17, Alaska moves from spot #5 to #1. Since it is in the top ten in both age brackets, it is in the update selection.
> — 原文摘录，文字段落 3；证据 `digest-material-2375da7debe15189cc1b960c132d086ab334eefa225c9f5aa8818a3f704a0a17-excerpt-3@1`

一手材料：

- Object Constancy · Mike Bostock (bost.ocks.org) · [原站](https://bost.ocks.org/mike/constancy/) · [主体档案：Mike Bostock](../entities/people/Mike%20Bostock.md) · [本地原件](../../../raw/ef468e98015b653a96a310e9d3b39d986623d25efdac822cd2197e20ae677cd6)
  材料版本 `digest-material-ef468e98015b653a96a310e9d3b39d986623d25efdac822cd2197e20ae677cd6@1`；获取方式 `http_full_text`。
  > -axis to preserve sorted order. Graphical elements enter and exit: Hawaii enters the top ten for the 65 and older age brackets, but fades out in younger ones. The axis ticks change suitably, from whole percentages to fifths. — 原文提取
  > : a graphical element that represents a particular data point (such as Ohio) can be tracked visually through the transition. — 原文提取

归属与范围：已抓取并核对 bost.ocks.org/mike/constancy/ 完整原文（4,496 字符，发布日期 2012-05-16，数据源自美国人口普查局 2008 年各州年龄结构估算），全部 3 项关键百分比与 D3.js 代码片段均来自一手页面。原文所引外部文档（d3js.org、Square 博客、NIST FIPS 5-2、Thinking with Joins）仅作上下文引用，未额外抓取，无阻断缺口。

[返回赛道总览](../赛道总览.md#digest-2375da7debe15189) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
