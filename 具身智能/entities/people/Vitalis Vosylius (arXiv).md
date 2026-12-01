# Vitalis Vosylius (arXiv)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：Machenta Co-Founder & CTO
- 关联账号与官方入口：
  - arXiv（Vitalis Vosylius (arXiv)）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Vosylius%2C+V) · 登记对象 `digest-publisher-89a180cd2b8c322368f66351` — Machenta Co-Founder & CTO

<!-- curated-profile:begin -->
## 背景与核心定位
- 现任职务与创业背景：英国机器人即时学习初创公司 Machenta（帝国理工学院分拆企业，完成 Creandum 与 USV 领投的 \$40M 种子轮融资）联合创始人兼首席技术官（CTO）。
- 学术研究履历：前英国帝国理工学院机器人学习实验室（Imperial Robot Learning Lab，师从 Machenta CEO Edward Johns）研究员，曾作为第一作者发表基于局部点云异构图对齐的少样本模仿学习论文《Implicit Graph Alignment》（CoRL 2023）及《Instant Policy》（arXiv:2411.12633，ICLR 2025 Oral）。
- 核心技术路线：将学术界图扩散元学习工作转化为 Machenta 商业版 VDA（Vision-Demo-Action）模型——宣称在预训练期 100% 依赖仿真器生成（零真实像素），部署时仅凭单次真实示范作为上下文 Prompt 实现跨 6 种本体的免微调动作生成，并在刚体自复位压测中取得 98%–100% 成功率。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Machenta](../companies/Machenta.md) · 创立 · Co-Founder & CTO（decision1_verified/verified）
- → [Imperial Robot Learning Lab](../labs/Imperial%20Robot%20Learning%20Lab.md) · 任职 / 隶属 · 一作研究员（曾任） [已离任/曾任]（rule_verified/verified）
- → [Machenta](../companies/Machenta.md) · 任职 / 隶属 · CTO（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Machenta 即时机器人学习 VDA 架构与实测基准复核：0 真实像素预训练，单次示范成功率 98%–100%](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)

2026-10-27 · 来源：Machenta · ImChong/Robotics\_Notebooks · arXiv:2411.12633 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md) · [微信原件](../../../../raw/db6f49d006b2d317378db6c4a86aaed83803d1899839d13b3e51b5f9f32b135d) · 固定版本 `digest-material-db6f49d006b2d317378db6c4a86aaed83803d1899839d13b3e51b5f9f32b135d@1`

> 【信源巡检核心摘要】 复核 Machenta Vision-Demo-Action（VDA）工程细节与跨本体压测指标：模型在预训练阶段 100% 依赖计算机仿真环境生成（0 真实世界图像像素），部署新任务时仅需人类提供 1 次真实示范，通过上下文学习直接输出闭环动作而无需微调或权重更新；在跨 6 种不同机器人的 1 小时连续压测中，通用基础任务达成积木放置 74/74（100%）、螺丝刀递交 78/78（100%）与瓶体直立放置 97/99（98.0%）的成绩，同时高精密操作与复杂长程多步动作仍存工程局限。

关联一手材料：

- Instant Policy: In-Context Imitation Learning via Graph Diffusion（Imperial College London (Vitalis Vosylius & Edward Johns)）· [原站](https://arxiv.org/abs/2411.12633) · [本地原件](../../../../raw/80b7d4d6da9d768773d4e250d3c53ec00efb0dcdf10a1a8985a016116b17597d) · 版本 `digest-material-80b7d4d6da9d768773d4e250d3c53ec00efb0dcdf10a1a8985a016116b17597d@1`
  > Following the impressive capabilities of in-context learning with large transformers, In-Context Imitation Learning (ICIL) is a promising opportunity for robotics. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：截至 2026-11-17，Machenta 官方未公开 VDA 商业版模型权重、训练数据集、可运行推理代码、网络主干参数规模、控制频率（Hz）、动作空间定义与底层控制器接口。（关联：[《Machenta 即时机器人学习 VDA 架构与实测基准复核：0 真实像素预训练，单次示范成功率 98%–100%》](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)）
- `pending_verification`：1 小时连续自复位测试（积木 74/74、螺丝刀 78/78、瓶体 97/99）及 6 种本体演示均系 Machenta 团队内部自报的简单刚体任务，尚无第三方实验室独立复现与精密接触长程基准数据。（关联：[《Machenta 即时机器人学习 VDA 架构与实测基准复核：0 真实像素预训练，单次示范成功率 98%–100%》](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)）

- [《Machenta 即时机器人学习 VDA 架构与实测基准复核：0 真实像素预训练，单次示范成功率 98%–100%》](../../blogs/Machenta%20%E5%8D%B3%E6%97%B6%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%AD%A6%E4%B9%A0%20VDA%20%E6%9E%B6%E6%9E%84%E4%B8%8E%E5%AE%9E%E6%B5%8B%E5%9F%BA%E5%87%86%E5%A4%8D%E6%A0%B8%EF%BC%9A0%20%E7%9C%9F%E5%AE%9E%E5%83%8F%E7%B4%A0%E9%A2%84%E8%AE%AD%E7%BB%83%EF%BC%8C%E5%8D%95%E6%AC%A1%E7%A4%BA%E8%8C%83%E6%88%90%E5%8A%9F%E7%8E%87%2098%25%E2%80%93100%25.md)：已抓取 GitHub ImChong/Robotics\_Notebooks 工程审计全文，并交叉联调 Machenta 官方博客与前作 Instant Policy（arXiv:2411.12633）；明确区分 98%–100% 简单刚体压测与未解决的避障、精密接触及零代码复现缺口。
