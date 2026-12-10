# Vivien Cheng (@viviencheng\_\_)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：第一作者公开社交账号
- 关联账号与官方入口：
  - X（Vivien Cheng (@viviencheng\_\_)）：[账号主页](https://x.com/viviencheng__) · 登记对象 `digest-publisher-80cabb328c99150504bdb724` — 第一作者公开社交账号

## 1. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《@viviencheng\_\_ (Vivien Cheng)：🗝️ Intro…》（1 条）

关联文章：[《@viviencheng\_\_ (Vivien Cheng)：🗝️ Introducing Plato's Key. A single rotation lets independently tra》](../../blogs/%40viviencheng__%20%28Vivien%20Cheng%29%EF%BC%9A%F0%9F%97%9D%EF%B8%8F%20Introducing%20Plato%27s%20Key.%20A%20single%20rotation%20lets%20independently%20tra.md)

- 这是啥

> 导读核心结论：Plato's Key（核心定义）：斯坦福大学 Hazy Research 实验室提出的一项免训练跨模型表征对齐与事实记忆迁移实证研究（面向用户在推文中询问的「这是啥」：该方法通过闭式求解的正交普罗克鲁斯旋转矩阵（Orthogonal Procrustes）配合单一全局缩放系数，在无需梯度下降、无需微调权重的前提下，将供体（donor）大语言模型在中间层的实体隐藏状态（hidden state）直接映射到受体（recipient）模型的表征空间，使受体模型能够直接读取并执行供…


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [@viviencheng\_\_ (Vivien Cheng)：🗝️ Introducing Plato's Key. A single rotation lets independently tra](../../blogs/%40viviencheng__%20%28Vivien%20Cheng%29%EF%BC%9A%F0%9F%97%9D%EF%B8%8F%20Introducing%20Plato%27s%20Key.%20A%20single%20rotation%20lets%20independently%20tra.md)

2026-11-26 · 来源：Hazy Research · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%40viviencheng__%20%28Vivien%20Cheng%29%EF%BC%9A%F0%9F%97%9D%EF%B8%8F%20Introducing%20Plato%27s%20Key.%20A%20single%20rotation%20lets%20independently%20tra.md) · [微信原件](../../../../raw/39cac0d928bcb42fbc05a7d90e597e1a0d7326424609bb3756c141fdb7d790e6) · 固定版本 `digest-material-39cac0d928bcb42fbc05a7d90e597e1a0d7326424609bb3756c141fdb7d790e6@1`

> A single rotation lets independently trained LLMs use each other’s representations as their own.

关联一手材料：

- Plato's Key（Hazy Research）· [原站](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) · [本地原件](../../../../raw/ae0c1a36f43c03d6d1d541c9c38034d5b5ba7bc173ec70e032f202cbe41bcb3c) · 版本 `digest-material-ae0c1a36f43c03d6d1d541c9c38034d5b5ba7bc173ec70e032f202cbe41bcb3c@1`
  > toward a shared representation of reality. Prior work shows that separately trained models learn geometrically similar representations, but similar does not mean interchangeable. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：截至 2026 年 11 月底研究发布时，Hazy Research 仅以官方技术博客形式公开成果，未同步发布配套的 arXiv 完整技术报告、开源复现代码仓库以及 20 个模型对逐对的原始评测数据明细。 [线索](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key)（关联：[《@viviencheng\_\_ (Vivien Cheng)：🗝️ Introducing Plato's Key. A single rotation lets independently tra》](../../blogs/%40viviencheng__%20%28Vivien%20Cheng%29%EF%BC%9A%F0%9F%97%9D%EF%B8%8F%20Introducing%20Plato%27s%20Key.%20A%20single%20rotation%20lets%20independently%20tra.md)）
- `not_disclosed`：当前实验仅涵盖 1.5B–27B 参数规模的基础预训练模型（base LLMs）与单跳事实回忆任务；经过指令微调或强化学习后训练（post-trained）的模型、更大规模前沿模型、多跳推理任务及多模态表征迁移效果尚未在该文中披露实测数据。 [线索](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key)（关联：[《@viviencheng\_\_ (Vivien Cheng)：🗝️ Introducing Plato's Key. A single rotation lets independently tra》](../../blogs/%40viviencheng__%20%28Vivien%20Cheng%29%EF%BC%9A%F0%9F%97%9D%EF%B8%8F%20Introducing%20Plato%27s%20Key.%20A%20single%20rotation%20lets%20independently%20tra.md)）

- [《@viviencheng\_\_ (Vivien Cheng)：🗝️ Introducing Plato's Key. A single rotation lets independently tra》](../../blogs/%40viviencheng__%20%28Vivien%20Cheng%29%EF%BC%9A%F0%9F%97%9D%EF%B8%8F%20Introducing%20Plato%27s%20Key.%20A%20single%20rotation%20lets%20independently%20tra.md)：已穿透定位到上游一手原文（Stanford Hazy Research 实验室于 2026-11-25 发布的博客《Plato's Key》，作者 Vivien Cheng、Jerry Liu、Morris Yau、Chris Ré），完整提取公式、模型清单、20 个模型对的消融数据、链式旋转、PCA 压缩及暗记忆唤醒结果；并通过外部检索补充核查了同期第三方复现边界（如探针迁移与私有信息传递局限）及未开源代码/论文的披露缺口。
