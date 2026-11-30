# Machenta

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：Vision-Demo-Action (VDA) 模型发布方 Machenta 官方发布账号
- 关联账号与官方入口：
  - Official Website（Machenta）：[机构／作者主页](https://machenta.com/) · 登记对象 `digest-publisher-2e5fbc5eebbb62645c3e507e` — Vision-Demo-Action (VDA) 模型发布方
  - X（Machenta (@Machenta\_)）：[账号主页](https://x.com/Machenta_) · 登记对象 `digest-publisher-03ba3e07635afddfa4d90068` — Machenta 官方发布账号

<!-- curated-profile:begin -->
## 背景与核心定位
- 公司概况：Machenta 脱胎于英国伦敦帝国理工学院（Imperial College London）Robot Learning Lab，由教授 Edward Johns（CEO，前 Dyson 机器人学习负责人）与博士生 Vitalis Vosylius（CTO，Instant Policy 一作）联合创立，驻伦敦 King's Cross。
- 融资动态：2026 年 10 月宣布完成 \$40M 种子轮融资，由 Creandum 与 Union Square Ventures (USV) 联合领投。
- 核心技术路径：主打 Vision-Demo-Action（VDA）即时机器人学习基础模型，通过大规模随机化纯仿真元学习，使机器人在部署新任务时无需微调权重，仅凭单次真实示范即可完成泛化操作。
<!-- curated-profile:end -->

## 1. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：公司未披露本轮 \$40M 种子轮投后估值，保持未公开；Creandum 自带道具（帽子、纸卷、招财猫）现场盲测属于小样本定性验证，不等同于第三方独立定量基准测评；公司仍处纯研发期，尚无商业交付时间表。（关联：[《Machenta 完成 4000 万美元种子轮融资，押注纯仿真训练与机器人即时学习》](../../blogs/Machenta%20%E5%AE%8C%E6%88%90%204000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E6%8A%BC%E6%B3%A8%E7%BA%AF%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8D%B3%E6%97%B6%E5%AD%A6%E4%B9%A0.md)）
- `unavailable`：原巡检卡片登记的旧链接 https://www.imperial.ac.uk/news/263223/imperial-spinout-machenta-raises-40-million-make/ 返回 HTTP 404（newsarchive\_article\_263223），已定位并抓取帝国理工学院 2026 年有效官方新闻页全文；校方新闻稿未公布 11 人研发团队名单全集，团队履历补充自 machenta.com/team。（关联：[《帝国理工学院分拆公司 Machenta 宣布 4,000 万美元种子轮融资，研发即时机器人学习 VDA 基础模型》](../../blogs/%E5%B8%9D%E5%9B%BD%E7%90%86%E5%B7%A5%E5%AD%A6%E9%99%A2%E5%88%86%E6%8B%86%E5%85%AC%E5%8F%B8%20Machenta%20%E5%AE%A3%E5%B8%83%204%2C000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E7%A0%94%E5%8F%91%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B.md)）
- `not_disclosed`：帝国理工学院在 Machenta 的知识产权（IP）授权股权比例、\$40M 种子轮投后估值及算力采购合同详情均未公开披露。（关联：[《帝国理工学院分拆公司 Machenta 宣布 4,000 万美元种子轮融资，研发即时机器人学习 VDA 基础模型》](../../blogs/%E5%B8%9D%E5%9B%BD%E7%90%86%E5%B7%A5%E5%AD%A6%E9%99%A2%E5%88%86%E6%8B%86%E5%85%AC%E5%8F%B8%20Machenta%20%E5%AE%A3%E5%B8%83%204%2C000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E7%A0%94%E5%8F%91%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B.md)）
- `not_disclosed`：商业版 VDA 未公开网络主干架构、参数规模、控制频率（Hz）、动作空间定义，以及是否仍像前作 Instant Policy（arXiv:2411.12633）一样存在接触动力学与高精度公差限制。 [线索](https://machenta.com/blog/instant-robot-learning)（关联：[《Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学习真实任务》](../../blogs/Machenta%E5%8F%91%E5%B8%83%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%E6%A8%A1%E5%9E%8B%EF%BC%9A%E5%8F%AA%E9%9C%80%E4%B8%80%E6%AC%A1%E7%A4%BA%E8%8C%83%EF%BC%8C%E6%97%A0%E9%9C%80%E5%BE%AE%E8%B0%83%EF%BD%9C%E5%85%A8%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E5%AD%A6%E4%B9%A0%E7%9C%9F%E5%AE%9E%E4%BB%BB%E5%8A%A1.md)）
- `pending_verification`：28 段未剪辑演示及 1 小时自复位压力测试均由团队自测发布，尚无第三方独立基准对比（与 Rhoda AI、Generalist GEN-1.5、Skild AI S1 同台评测数据缺失）。 [线索](https://machenta.com/blog/instant-robot-learning)（关联：[《Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学习真实任务》](../../blogs/Machenta%E5%8F%91%E5%B8%83%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%E6%A8%A1%E5%9E%8B%EF%BC%9A%E5%8F%AA%E9%9C%80%E4%B8%80%E6%AC%A1%E7%A4%BA%E8%8C%83%EF%BC%8C%E6%97%A0%E9%9C%80%E5%BE%AE%E8%B0%83%EF%BD%9C%E5%85%A8%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E5%AD%A6%E4%B9%A0%E7%9C%9F%E5%AE%9E%E4%BB%BB%E5%8A%A1.md)）
- `not_disclosed`：截至 2026-11-17，Machenta 官方未公开 VDA 商业版模型权重、训练数据集、可运行推理代码、网络主干参数规模、控制频率（Hz）、动作空间定义与底层控制器接口。（关联：[《Machenta 即时机器人学习 VDA 架构与实测基准复核：0 真实像素预训练，单次示范成功率 98%–100%》](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)）
- `pending_verification`：1 小时连续自复位测试（积木 74/74、螺丝刀 78/78、瓶体 97/99）及 6 种本体演示均系 Machenta 团队内部自报的简单刚体任务，尚无第三方实验室独立复现与精密接触长程基准数据。（关联：[《Machenta 即时机器人学习 VDA 架构与实测基准复核：0 真实像素预训练，单次示范成功率 98%–100%》](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)）

- [《Machenta 完成 4000 万美元种子轮融资，押注纯仿真训练与机器人即时学习》](../../blogs/Machenta%20%E5%AE%8C%E6%88%90%204000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E6%8A%BC%E6%B3%A8%E7%BA%AF%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8D%B3%E6%97%B6%E5%AD%A6%E4%B9%A0.md)：Robot Frontline（Chiris，2026-10-28）转述 Machenta 融资与技术路线；已穿透核验 Creandum（Kathi Wilhelm）、USV（Rebecca Kaden）及 Machenta 官博三份一手原文，补齐投资人现场盲测边界、纯仿真算力杠杆与商业化缺口。
- [《帝国理工学院分拆公司 Machenta 宣布 4,000 万美元种子轮融资，研发即时机器人学习 VDA 基础模型》](../../blogs/%E5%B8%9D%E5%9B%BD%E7%90%86%E5%B7%A5%E5%AD%A6%E9%99%A2%E5%88%86%E6%8B%86%E5%85%AC%E5%8F%B8%20Machenta%20%E5%AE%A3%E5%B8%83%204%2C000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E7%A0%94%E5%8F%91%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B.md)：已修复原巡检卡 404 旧链接并抓取帝国理工学院 2026-10-27 官方分拆新闻稿、machenta.com/team 与官博全文；系统核查了高校整建制转化、\$40M 英国种子轮纪录与轻资产仿真路线的算力边界。
- [《Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学习真实任务》](../../blogs/Machenta%E5%8F%91%E5%B8%83%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%E6%A8%A1%E5%9E%8B%EF%BC%9A%E5%8F%AA%E9%9C%80%E4%B8%80%E6%AC%A1%E7%A4%BA%E8%8C%83%EF%BC%8C%E6%97%A0%E9%9C%80%E5%BE%AE%E8%B0%83%EF%BD%9C%E5%85%A8%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E5%AD%A6%E4%B9%A0%E7%9C%9F%E5%AE%9E%E4%BB%BB%E5%8A%A1.md)：SourceMind（https://mp.weixin.qq.com/s/CPkD7U0MBilKkL6lkKIWpg）完整编译自 Machenta 首发博客 Introducing Instant Robot Learning（Machenta Blog）。已穿透核验 Machenta 团队页（machenta.com/team）、USV 投资备忘录、Creandum 投资笔记（creandum.com/stories/backing-machenta/），以及直系学术前作 Instant Policy（arXiv:2411.12633v2, ICLR 2025 Oral）与 Learning a Thousand Tasks in a Day（MT3, Science Robotics）原文，纠正转述稿中的地理错误并补全底层技术机制与工程边界核查。
- [《Machenta 即时机器人学习 VDA 架构与实测基准复核：0 真实像素预训练，单次示范成功率 98%–100%》](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)：已抓取 GitHub ImChong/Robotics\_Notebooks 工程审计全文，并交叉联调 Machenta 官方博客与前作 Instant Policy（arXiv:2411.12633）；明确区分 98%–100% 简单刚体压测与未解决的避障、精密接触及零代码复现缺口。

## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学…》（1 条）

关联文章：[《Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学习真实任务》](../../blogs/Machenta%E5%8F%91%E5%B8%83%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%E6%A8%A1%E5%9E%8B%EF%BC%9A%E5%8F%AA%E9%9C%80%E4%B8%80%E6%AC%A1%E7%A4%BA%E8%8C%83%EF%BC%8C%E6%97%A0%E9%9C%80%E5%BE%AE%E8%B0%83%EF%BD%9C%E5%85%A8%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E5%AD%A6%E4%B9%A0%E7%9C%9F%E5%AE%9E%E4%BB%BB%E5%8A%A1.md)

- 这篇mechenta的工程文不错哦

> 导读核心结论：本工作台核查一手来源（Machenta Blog 原文 Introducing Instant Robot Learning、Team 页面、Creandum 投资笔记及 USV 投资备忘录）：这篇由 SourceMind 转述的发布文属于 Machenta 结束隐身期配合 \$40M 种子轮官宣的技术公关稿，立场核心是为「全仿真元学习」路线确立差异化并吸引算力/人才与客户关注（Creandum 与 USV 为本轮联合领投方，存在直接利益绑定）。


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Machenta 完成 4000 万美元种子轮融资，押注纯仿真训练与机器人即时学习](../../blogs/Machenta%20%E5%AE%8C%E6%88%90%204000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E6%8A%BC%E6%B3%A8%E7%BA%AF%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8D%B3%E6%97%B6%E5%AD%A6%E4%B9%A0.md)

2026-10-28 · 来源：Creandum · Union Square Ventures (USV) · Machenta · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Machenta%20%E5%AE%8C%E6%88%90%204000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E6%8A%BC%E6%B3%A8%E7%BA%AF%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8D%B3%E6%97%B6%E5%AD%A6%E4%B9%A0.md) · [微信原件](../../../../raw/cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40) · 固定版本 `digest-material-cae76cc4a9e6c8eae5da5733edb1dfce0f0781c3fc56738bf58673d8f65e5a40@1`

> 当地时间 10 月 27 日，英国伦敦机器人初创公司 Machenta宣布完成 4000 万美元种子轮融资，由 Creandum 和 Union Square Ventures 共同领投。本轮融资将主要用于扩大研发团队、提升算力投入，并利用更多仿真数据训练机器人基础模型。公司尚未披露本轮融资估值。

> Machenta 脱胎于伦敦帝国理工学院的机器人学习研究，由帝国理工学院机器人学习领域教授 Edward Johns 与其博士生 Vitalis Vosylius 等人共同创立。公司希望解决通用机器人发展中的一个关键问题：机器人能否像人类一样，通过一次示范就掌握新的物理任务，而不必针对每项任务重新收集大量数据、训练模型。

关联一手材料：

- Introducing Instant Robot Learning | Machenta（Machenta）· [原站](https://machenta.com/blog/instant-robot-learning) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1b8Q5zc_YQQFAQDmF3FThj4mcv1ZOMWqZ/view?usp=drivesdk) · 版本 `digest-material-80508e12068285913bd81f99bd4cc99d50a141517eaf28cd88795c629747ea45@5`
  > without a single pixel of real-world training data. — 原文提取

### [帝国理工学院分拆公司 Machenta 宣布 4,000 万美元种子轮融资，研发即时机器人学习 VDA 基础模型](../../blogs/%E5%B8%9D%E5%9B%BD%E7%90%86%E5%B7%A5%E5%AD%A6%E9%99%A2%E5%88%86%E6%8B%86%E5%85%AC%E5%8F%B8%20Machenta%20%E5%AE%A3%E5%B8%83%204%2C000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E7%A0%94%E5%8F%91%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B.md)

2026-10-27 · 来源：Imperial College London · Machenta · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%B8%9D%E5%9B%BD%E7%90%86%E5%B7%A5%E5%AD%A6%E9%99%A2%E5%88%86%E6%8B%86%E5%85%AC%E5%8F%B8%20Machenta%20%E5%AE%A3%E5%B8%83%204%2C000%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE%E8%9E%8D%E8%B5%84%EF%BC%8C%E7%A0%94%E5%8F%91%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B.md) · [微信原件](../../../../raw/cf5d66e2d5abedbaf6cb574917a0f47d86e5262f593698b3ada7f218ea9c2590) · 固定版本 `digest-material-cf5d66e2d5abedbaf6cb574917a0f47d86e5262f593698b3ada7f218ea9c2590@1`

> 【信源巡检核心摘要】 2026 年 10 月 27 日，由帝国理工学院机器人学习实验室主任 Edward Johns 教授（CEO）与博士研究员 Vitalis Vosylius（CTO）联合创立的 Machenta 走出隐身，宣布完成由 Creandum 与 Union Square Ventures 联合领投的 4,000 万美元（\$40M）种子轮融资，刷新英国机器人初创公司种子轮融资历史纪录。

关联一手材料：

- Team | Machenta（Machenta）· [原站](https://machenta.com/team) · [本地原件](../../../../raw/0c647feec9b1136b8f9c66afffb5cc4449c30b823db7b585ef786e8e9e01abb3) · 版本 `digest-material-0c647feec9b1136b8f9c66afffb5cc4449c30b823db7b585ef786e8e9e01abb3@1`
  > Professor of Robot Learning at Imperial College London. In 2020, started building a research group focussing on one-shot robot learning, and developed many of the early methods in this space. — 原文提取
- Introducing Instant Robot Learning | Machenta（Machenta）· [原站](https://machenta.com/blog/instant-robot-learning) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1b8Q5zc_YQQFAQDmF3FThj4mcv1ZOMWqZ/view?usp=drivesdk) · 版本 `digest-material-80508e12068285913bd81f99bd4cc99d50a141517eaf28cd88795c629747ea45@5`
  > without a single pixel of real-world training data. — 原文提取

### [Machenta发布即时机器人学习模型：只需一次示范，无需微调｜全仿真训练学习真实任务](../../blogs/Machenta%E5%8F%91%E5%B8%83%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%E6%A8%A1%E5%9E%8B%EF%BC%9A%E5%8F%AA%E9%9C%80%E4%B8%80%E6%AC%A1%E7%A4%BA%E8%8C%83%EF%BC%8C%E6%97%A0%E9%9C%80%E5%BE%AE%E8%B0%83%EF%BD%9C%E5%85%A8%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E5%AD%A6%E4%B9%A0%E7%9C%9F%E5%AE%9E%E4%BB%BB%E5%8A%A1.md)

2026-10-27 · 来源：Machenta · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Machenta%E5%8F%91%E5%B8%83%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%E6%A8%A1%E5%9E%8B%EF%BC%9A%E5%8F%AA%E9%9C%80%E4%B8%80%E6%AC%A1%E7%A4%BA%E8%8C%83%EF%BC%8C%E6%97%A0%E9%9C%80%E5%BE%AE%E8%B0%83%EF%BD%9C%E5%85%A8%E4%BB%BF%E7%9C%9F%E8%AE%AD%E7%BB%83%E5%AD%A6%E4%B9%A0%E7%9C%9F%E5%AE%9E%E4%BB%BB%E5%8A%A1.md) · [微信原件](../../../../raw/92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5) · 固定版本 `digest-material-92862c9a2f7a80672429208c4878de5a06c72ef76e794e61901f0a05f840f9d5@1`

> 刚刚，美国机器人公司 Machenta 结束隐身研发，公布全新的完全用仿真数据训练的基础模型。团队称，机器人只需接收一次任务示范，就能立即执行新任务，无需进一步微调模型。

> 为什么重要： Machenta 同时宣布完成 4000 万美元种子轮融资，由 Creandum 与 USV联合领投。这家公司瞄准的是机器人部署中反复采集数据、训练模型的时间与成本：如果换任务只需重新示范，频繁调整作业流程的自动化就有望更划算。

关联一手材料：

- Introducing Instant Robot Learning | Machenta（Machenta）· [原站](https://machenta.com/blog/instant-robot-learning) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1b8Q5zc_YQQFAQDmF3FThj4mcv1ZOMWqZ/view?usp=drivesdk) · 版本 `digest-material-80508e12068285913bd81f99bd4cc99d50a141517eaf28cd88795c629747ea45@5`
  > without a single pixel of real-world training data. — 原文提取

### [Machenta 即时机器人学习 VDA 架构与实测基准复核：0 真实像素预训练，单次示范成功率 98%–100%](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)

2026-10-27 · 来源：Machenta · ImChong/Robotics\_Notebooks · arXiv:2411.12633 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md) · [微信原件](../../../../raw/db6f49d006b2d317378db6c4a86aaed83803d1899839d13b3e51b5f9f32b135d) · 固定版本 `digest-material-db6f49d006b2d317378db6c4a86aaed83803d1899839d13b3e51b5f9f32b135d@1`

> 【信源巡检核心摘要】 复核 Machenta Vision-Demo-Action（VDA）工程细节与跨本体压测指标：模型在预训练阶段 100% 依赖计算机仿真环境生成（0 真实世界图像像素），部署新任务时仅需人类提供 1 次真实示范，通过上下文学习直接输出闭环动作而无需微调或权重更新；在跨 6 种不同机器人的 1 小时连续压测中，通用基础任务达成积木放置 74/74（100%）、螺丝刀递交 78/78（100%）与瓶体直立放置 97/99（98.0%）的成绩，同时高精密操作与复杂长程多步动作仍存工程局限。

关联一手材料：

- Introducing Instant Robot Learning | Machenta（Machenta）· [原站](https://machenta.com/blog/instant-robot-learning) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1b8Q5zc_YQQFAQDmF3FThj4mcv1ZOMWqZ/view?usp=drivesdk) · 版本 `digest-material-80508e12068285913bd81f99bd4cc99d50a141517eaf28cd88795c629747ea45@5`
  > without a single pixel of real-world training data. — 原文提取


## 4. 关联实体网络（Verified Entity Ontology）

- ← [Vitalis Vosylius](../people/Vitalis%20Vosylius%20%28arXiv%29.md) · 创立 · Co-Founder & CTO（decision1_verified/verified）
- → [Imperial College London](../labs/Imperial%20College%20London.md) · 衍生自帝国理工学院 Robot Learning Lab（rule_verified/verified）
- ← [Union Square Ventures (USV)](../funds/Union%20Square%20Ventures%20%28USV%29.md) · 投资 / 领投 · Co-lead · \$40M · Seed [2026-10-27..至今]（rule_verified/verified）
- ← [Vitalis Vosylius](../people/Vitalis%20Vosylius%20%28arXiv%29.md) · 任职 / 隶属 · CTO（rule_verified/verified）
- ← Edward Johns · 创立 · Co-Founder & CEO（decision1_verified/verified）
- ← [Creandum](../funds/Creandum.md) · 投资 / 领投 · Co-lead · \$40M · Seed [2026-10-27..至今]（rule_verified/verified）
- ← Edward Johns · 任职 / 隶属 · CEO（rule_verified/verified）
