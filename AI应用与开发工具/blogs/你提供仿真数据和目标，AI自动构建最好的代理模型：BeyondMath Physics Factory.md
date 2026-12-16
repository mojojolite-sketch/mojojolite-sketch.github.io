---
title: "BeyondMath Physics Factory 拆解：Cadgen2 参数化几何、五组自主 Agent 与 DrivAerML 气动基准实测"
type: blog_digest
sector: "AI应用与开发工具"
source: "BeyondMath (Physics Factory / Developer Blog)"
published_at: "2026-11-27"
raw_sha256: "acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c"
material_version: "digest-material-acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c@1"
origin_url: "https://blog.beyondmath.com/posts/20260803-built-autonomously-1st-drivaerml/"
trigger_source: "AIE 加速工业进化"
trigger_url: "https://mp.weixin.qq.com/s/ERlooNORkNTtXoDkFr-_4g"
trigger_title: "你提供仿真数据和目标，AI自动构建最好的代理模型：BeyondMath Physics Factory"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.9331
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-acdbc955250c4bdd"></a>
# BeyondMath Physics Factory 拆解：Cadgen2 参数化几何、五组自主 Agent 与 DrivAerML 气动基准实测

2026-11-27 · BeyondMath (Physics Factory / Developer Blog) · 有来源缺口

[本地原件归档](../../../raw/acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c) · 固定材料版本 `digest-material-acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c@1` · [一手原站](https://blog.beyondmath.com/posts/20260803-built-autonomously-1st-drivaerml/) · [触发线索（AIE 加速工业进化）](https://mp.weixin.qq.com/s/ERlooNORkNTtXoDkFr-_4g)

## 观点

- 观点：BeyondMath 将物理代理模型瓶颈前移至「约束驱动几何批量生成（Cadgen2）+ 五组自主 Agent 搜索调优（Forge）+ 秒级推理（Studio）」整条管线，在 DrivAerML 表面压力与阻力预测上跑出公开低误差，但速度场与升力落后 Transolver-3 且商业付费与非线性多物理场验收尚缺实证。
- 定义：英国工业物理 AI 公司 BeyondMath 推出的多 Agent 代理模型构建与仿真平台，2026-10-21 面向公众开放 Credits 自助模式。
- 背景与归属：2022 年由 Alan Patterson 与 Darren Garvey 创立于伦敦，2026-02-25 完成 CIC 领投的 \$10M 种子扩（累计 \$18.5M），与 Honeywell 推进 \$19M 三年 STRATA 项目并服务未具名 F1 车队；主要基于官方博客、融资稿与 arXiv:2408.11969 整理。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 1: Ford OCDA DrivAer model with closed cooling inserts \[33\].](assets/auto_pdf_acdbc955_fig1.webp)
![原论文 p.5 · Figure 2: Generation of geometry variants based on the baseline DrivAer model. Visual…](assets/auto_pdf_acdbc955_fig2.webp)
![原论文 p.6 · Figure 3: Mesh visualisations for the DrivAer baseline geometry.](assets/auto_pdf_acdbc955_fig3.webp)
![原论文 p.7 · Figure 4: Overview of automated simulation workflow.](assets/auto_pdf_acdbc955_fig4.webp)
![原论文 p.8 · Figure 5: Comparison of local flow quantities for cases 2a and 2b with Ford experimen…](assets/auto_pdf_acdbc955_fig5.webp)
![原论文 p.9 · Figure 6: Variation of total pressure coefficient and force coefficients across the d…](assets/auto_pdf_acdbc955_fig6.webp)
<!-- primary-visual-gallery:end -->

## 三模块管线与 Forge 五组 Agent 自动搜索

传统工业 CFD 与有限元分析（FEA）受限于网格划分与单次求解耗时，而多数物理神经网络（Physics AI）又高度依赖稀缺 AI 博士手工调参。Physics Factory 将整条研发链路拆解为三个首尾衔接的模块：上游 Cadgen2 负责从纯文本或无特征树实体批量生成并校验 STEP/BREP 参数化几何；中游 Forge 负责自动数据审计与多模型架构搜索；下游 Generative Physics Studio 在数秒内对未见几何返回三维流场与标量力系数。

工程师只需以纯英文写明目标物理量、误差约束与算力预算，Forge 即调度五组自主 Agent 闭环推进：

- Organise Agent：自动盘点、清洗并建立版本化算例库，校验几何拓扑与求解输出完整性。
- Analyse Agent：扫描各物理场量级跨越（如压力、速度分量与切应力），自动执行逐场归一化与异常样本过滤。
- Train 与 Optimise Agents：基于 BeyondMath 自有基础 Physics AI 组件库自动组合编码器、解码器与超参数，全程以透明可读英文日志记录假设与实验淘汰理由，实测可将测试损失较初始基线压降三分之二。
- 胜出双模型组合：无网格逐点编码器-解码器直接读取原始 STL 表面与体积点云，流式推理超 1.5 亿节点复杂网格而无需重划网格；同步挂载独立轻量标量预测模型直接输出阻力与升力系数，规避从三维场积分换算带来的累积截断误差。全流程产出的代理模型与误差审计报告可直接交付给气动或结构工程师复用，显著压低企业组建专职物理 AI 算法团队的组织门槛，使传统 CAE 部门可在既有求解器与预算框架内渐进式引入代理模型加速迭代。

## DrivAerML 气动基准与 Cadgen2 几何实测

![BeyondMath Physics Factory 拆解：C…：表面压力 L2 ↓对比](assets/auto_acdbc955_bar.svg)

在开源 DrivAerML 汽车外气动基准（arXiv:2408.11969，含 500 个几何变体、约 1.6 亿体网格、生成成本耗费约 \$1M CFD 算力）上，团队仅投入 <30 分钟人工介入、零外聘 AI 博士，Forge 在 5 次 400 训练 / 50 测试随机划分中位数上以 3.53% 表面压力误差、3.83% 体积压力误差与 0.985 阻力 Cd R²（MAE 0.0032，约 3 drag counts）夺得多项第一，并借助 Studio 在数秒内对比流场定位某变体减阻 11.6% 的尾流分离成因。

| 模型 / 机构 | 表面压力 L2 ↓ | 体积压力 L2 ↓ | 速度场 L2 ↓ | 阻力 Cd R² ↑ | 升力 Cl R² ↑ |
| --- | --- | --- | --- | --- | --- |
| Physics Factory（BeyondMath） | 3.53% | 3.83% | 4.98% | 0.985 | 0.975 |
| Transolver-3（清华大学） | 3.71% | 5.72% | 4.14% | 0.972 | 0.985 |
| AB-UPT（Emmi AI） | 3.82% | 6.08% | 5.93% | 0.963 | 0.975 |
| Transolver（清华大学） | 4.81% | 7.74% | 6.78% | 未披露 | 未披露 |

几何端，Cadgen2 展示两类工业验证任务：一是平板 50 变体跌落研究，1 小时内从纯文本建成 20 实体基线（总重 257.0 g）并借 Latin-square 去共线采样派生 50 个变体（合计 1,000 实体、1,050 个 STEP 文件、950 处精确 0.050 mm 绑定间隙），全部通过无干涉与 USB-C 接口包络硬校验；接入开源求解器 OpenRadioss 执行 1.0 m 角跌落仿真（4.9 万节点粗网格三路并发耗时 11 小时 07 分，基线 13.7 万节点能量误差仅 0.1%），显示模组峰值 von Mises 应力跨越 130–1,781 MPa（达 13.7×），清晰揭示多结构参数强交互；若仅凭传统单变量经验微调壁厚或加强筋，极易在跌落角碰撞工况下触发局部应力集中失效，验证了参数化批量探索对消费电子结构设计的直接工程价值。二是面向无特征树 F1 赛车（46 零件）自动提取 28 个 DOE 参数化变形手柄（锁定 |y| <= 170 mm 安装带防止悬架干涉），对 90,497 三角面片执行单手柄形变仅需 465–547 ms、0 网格折叠且顶点误差 <0.009 mm。

## 交叉核查与口径边界

本工作台核查提示四项边界：其一，DrivAerML 中 Physics Factory 速度场误差（4.98%）与升力 Cl R²（0.975）均弱于 Transolver-3（4.14% / 0.985），且表内基线直接引用原论文各自划分未同划分重跑，5 次划分标准差与 GPU 耗时未披露；其二，平板跌落仅用线性弹性本构（不含塑性屈服），仅宜作相对排序；其三，F1 形变不增减原始拓扑；其四，商业付费客户数、ARR 与 Credits 定价表均未公开。

---

## 原文摘录与一手信源存证

> 在仿真领域，使用AI代理模型提升求解速度，从而在早期探索更多的方案，已经是很重要的一个发展方向。但是对大多数企业来说，构建AI代理模型这事技术门槛还是有点高（养不起AI算法专家），一些通用构建工具效果又可能不稳定。
> — 原文摘录，文字段落 1；证据 `digest-material-acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c-excerpt-1@1`

> 为此，AI CAE创企BeyondMath给出了一个方案：你只要把数据和目标扔给Physics Factory平台，多Agent系统自己帮你找出最好的AI代理模型。
> — 原文摘录，文字段落 2；证据 `digest-material-acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c-excerpt-2@1`

一手材料：

- Built Autonomously, Achieves 1st Place on DrivAerML · BeyondMath · [原站](https://blog.beyondmath.com/posts/20260803-built-autonomously-1st-drivaerml/) · [主体档案：BeyondMath](../entities/companies/BeyondMath.md) · [本地原件](../../../raw/a370327f58a050e6f945bb98b19a9fde281183e225b4515eef98f6e0742a6b5c)
  材料版本 `digest-material-a370327f58a050e6f945bb98b19a9fde281183e225b4515eef98f6e0742a6b5c@1`；获取方式 `http_full_text`。
  > The Physics AI model built autonomously in Physics Factory takes 1st place on the DrivAerML benchmark, ahead of models hand-built by world-class AI research teams. — 原文提取
  > Physics Factory took the DrivAerML benchmark from raw dataset to a deployed model with a single plain English goal and under 30 minutes of our hands-on time. — 原文提取
- Cadgen2: Generating and Solving a 50-Variant Tablet Study · BeyondMath · [原站](https://blog.beyondmath.com/posts/20260919-cadgen2-tablet-variant-study/) · [主体档案：BeyondMath](../entities/companies/BeyondMath.md) · [本地原件](../../../raw/3784f38970431723a0b20b86bd4d61cb8813062b6781b6ad87f6a40820e80324)
  材料版本 `digest-material-3784f38970431723a0b20b86bd4d61cb8813062b6781b6ad87f6a40820e80324@1`；获取方式 `http_full_text`。
  > Cadgen2 is the AI-based CAD generation module within BeyondMath’s Physics Factory. — 原文提取
  > A dimensional change must propagate to mating parts, clearances, fastener positions and specification documents. Each propagation path is a potential source of divergence between model and drawing. — 原文提取
- Cadgen2: Real-Time Modification of F1 Aerodynamic Surfaces · BeyondMath · [原站](https://blog.beyondmath.com/posts/20260919-cadgen2-f1-aero-doe/) · [主体档案：BeyondMath](../entities/companies/BeyondMath.md) · [本地原件](../../../raw/150c15c9ab2ff5479b599c66f892595a8affcc043990636d9be3c599406e98e0)
  材料版本 `digest-material-150c15c9ab2ff5479b599c66f892595a8affcc043990636d9be3c599406e98e0@1`；获取方式 `http_full_text`。
  > Cadgen2 generates engineering-grade CAD assemblies from specifications, produces controlled design variants with defeatured geometry and extracts DOE parameterisations from imported CAD models. — 原文提取
  > Flap angle on elements 3 and 4, swept within its −4 … 4° DOE range. Colour indicates displacement as a fraction of that part's maximum displacement; the rest of the car is ghosted. — 原文提取
- BeyondMath completes \$18.5 million Seed Round to scale world's largest foundational physics AI model · BeyondMath · [原站](https://beyondmath.com/news/seed-round-announcement) · [主体档案：BeyondMath](../entities/companies/BeyondMath.md) · [本地原件](../../../raw/e8de109ba2158c4dda622473bc00049a08c3c526236448ebe54f69af82457b59)
  材料版本 `digest-material-e8de109ba2158c4dda622473bc00049a08c3c526236448ebe54f69af82457b59@1`；获取方式 `http_full_text`。
  > Oops! Something went wrong while submitting the form. — 原文提取
  > BeyondMath, a deeptech company that has developed a first-of-its-kind generative physics model, has closed a \$10 million Seed extension led by Cambridge Innovation Capital, alongside existing investors including UP.Partners, Insight Partners, and InMotion Ventures. — 原文提取
- BeyondMath opens Physics Factory to everyone · Surrogate Models · [原站](https://surrogatemodels.com/news/beyondmath-physics-factory) · [主体档案：Surrogate Models](../entities/companies/Surrogate%20Models.md) · [本地原件](../../../raw/0739251a2670d55cdc6bc40caae858f10d3dd07343cdda9871779e6f72941efe)
  材料版本 `digest-material-0739251a2670d55cdc6bc40caae858f10d3dd07343cdda9871779e6f72941efe@1`；获取方式 `http_full_text`。
  > BeyondMath says its Physics Factory platform is now open to everyone. — 原文提取
  > Physics Factory is open to everyone. Three tools in one platform: Cadgen2 â¦ Forge â¦ Studio. — 原文提取
- DrivAerML: High-Fidelity Computational Fluid Dynamics Dataset for Road-Car External Aerodynamics · Neil Ashton et al. (arXiv:2408.11969) · [原站](https://arxiv.org/abs/2408.11969) · [主体档案：Neil Ashton](../entities/people/Neil%20Ashton.md) · [本地原件](../../../raw/d3b8703fd7d025b23b5836159aeddb51c9be2f4d9de22dfdb8ba170b65debe20)
  材料版本 `digest-material-d3b8703fd7d025b23b5836159aeddb51c9be2f4d9de22dfdb8ba170b65debe20@1`；获取方式 `http_full_text`。
  > Machine Learning (ML) has the potential to revolutionise the field of automotive aerodynamics, enabling split-second flow predictions early in the design process. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已穿透上游一手信源并核查主体背景：(1) BeyondMath 官方开发者博客 2026-08-03《Built Autonomously, Achieves 1st Place on DrivAerML》（确认 5 个 Agent 团队架构、500 车型 / ~1.6 亿单元混合 RANS-LES、1.5 亿+ 点推理、以及被触发稿忽略的指标拆分：Physics Factory 在表面压力 3.53%、体积压力 3.83% 与阻力 Cd R2 0.985 领先，但在体积速度场 4.98% vs 4.14% 与升力 Cl R2 0.975 vs 0.985 两项仍落后于清华 Transolver-3）；(2) BeyondMath 官方技术博客 2026-09-19 两篇 Cadgen2 案例研究（平板 20 实体 / 50 变体 / 1,050 STEP 实测依赖 OpenRadioss 耗时 11h07m 求解，F1 几何 28 个 DOE 手柄 465-547 ms 实时形变）；(3) BeyondMath 2026-02-25 种子轮公告（\$18.5M 融资、CIC 领投及 Honeywell £14.1M / \$19M STRATA 项目）；(4) Surrogate Models 2026-10-21 编目确认开放注册与 Credits 收费；(5) DrivAerML 原始论文 arXiv:2408.11969。微信公众号《AIE风向标》退居触发线索，并纠正其『超过 1 亿点』缩水、『Cadgen2 无需代理模型靠世界模型直接高速出真值』误读及『尚无客户侧验证』的时间线偏差。

来源缺口：

- `not_disclosed`：BeyondMath 未公开 Physics Factory（Forge 模块）基础物理 AI 组件库的具体网络结构、预训练权重规模、5 个 Agent 间的协同编排实现细节，亦未公开 DrivAerML 5 次随机划分标准差、训练 GPU 耗时与平台 Credits 收费单价表。 [线索](https://blog.beyondmath.com/posts/20260803-built-autonomously-1st-drivaerml/)
- `not_disclosed`：虽已披露 \$18.5M 种子轮融资及 Honeywell 主导的三年期 STRATA 项目（英国 ATI 联合项目 £14.1M / BeyondMath 稿称 \$19M）与未具名 F1 车队合作，但公司未披露商业付费客户数、ARR 收入以及 Physics Factory 自助平台或 Cadgen2 的独立第三方工程验收 ROI 数据。 [线索](https://beyondmath.com/news/seed-round-announcement)
- `unavailable`：CEO Alan Patterson 个人 Substack 长文（alpatters.substack.com/p/building-a-foundational-ai-model）与 2026-10-21 LinkedIn 全面开放公告原贴在直连 HTTP 请求下遭遇 Cloudflare 403 或登录墙拦截未取回全文；开放机制已通过 surrogatemodels.com 编目交叉核实。 [线索](https://surrogatemodels.com/news/beyondmath-physics-factory)

[返回赛道总览](../赛道总览.md#digest-acdbc955250c4bdd) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
