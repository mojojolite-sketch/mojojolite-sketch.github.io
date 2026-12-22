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

- 观点：==BeyondMath 以三模块自动管线在 DrivAerML 压力与阻力上跑出低误差==，但速度场与升力落后 Transolver-3，商业付费与非线性多物理场验收尚缺实证。
- 定义：英国工业物理 AI 公司 BeyondMath 推出的多 Agent 代理模型仿真平台，2026-10-21 开放 Credits 自助模式。
- 背景与归属：2022 年创立于伦敦（累计融资 \$18.5M），与 Honeywell 推进 \$19M 三年 STRATA 项目；基于官方博客与 arXiv:2408.11969 整理。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 1: Ford OCDA DrivAer model with closed cooling inserts \[33\].](assets/auto_pdf_acdbc955_fig1.webp)
![原论文 p.5 · Figure 2: Generation of geometry variants based on the baseline DrivAer model. Visual…](assets/auto_pdf_acdbc955_fig2.webp)
![原论文 p.6 · Figure 3: Mesh visualisations for the DrivAer baseline geometry.](assets/auto_pdf_acdbc955_fig3.webp)
![原论文 p.7 · Figure 4: Overview of automated simulation workflow.](assets/auto_pdf_acdbc955_fig4.webp)
![原论文 p.8 · Figure 5: Comparison of local flow quantities for cases 2a and 2b with Ford experimen…](assets/auto_pdf_acdbc955_fig5.webp)
![原论文 p.9 · Figure 6: Variation of total pressure coefficient and force coefficients across the d…](assets/auto_pdf_acdbc955_fig6.webp)
<!-- primary-visual-gallery:end -->

## 领域运行图景与关键约束锚点

在航空航天、汽车气动与消费电子结构设计中，传统工业仿真运行在极高成本与漫长周期的物理坐标系下：单次高精度整车外部气动仿真需消耗数千美元算力与数天墙钟时间（例如构建涵盖 500 个 DrivAer 通用汽车变体、约 1.6 亿体网格的开源基准 DrivAerML，完整 CFD 算力耗费约 \$1M）。工程团队长期受困于三道硬约束：其一是多零件装配体的人工同步负担重，工程师调整单一壳体或结构件尺寸后往往需逐件手工校对相邻配合面；其二是几何与装配约束合规性暴露滞后，干涉冲突、净高不足或接口包络超限常在下游建模甚至试模阶段才被发现；其三是依托传统 CFD（计算流体力学，通过数值求解流体运动方程预测气动载荷）与 FEA（有限元分析，将复杂结构离散为微小单元以求解应力与形变）完成网格划分与求解耗时过长，难以支撑早期方案阶段的大规模设计空间探索。

为压缩仿真等待时间，工业界近年引入 Physics AI（物理神经网络代理模型，用神经网络拟合偏微分方程以实现秒级三维物理场预测）。但多数代理模型方案高度依赖稀缺的 AI 博士团队手工清洗算例、调节特征尺度并反复试错网络架构，研发门槛高、迁移周期长，团队往往卡在数据准备与超参数调优阶段。BeyondMath 推出的 Physics Factory 瞄准从上游几何参数化到下游秒级推理的断层，试图以自动化管线打通设计、训练与验证闭环。

## 三模块管线与 Forge 五组 Agent 自动搜索

Physics Factory 将整条研发链路拆解为三个首尾衔接的模块：上游 Cadgen2 负责从纯文本规格描述或无特征树实体批量生成并校验 STEP/BREP（工业界通用的三维实体边界表达与数据交换标准格式）参数化几何；中游 Forge 负责自动化数据审计、特征归一化与多模型架构搜索；下游 Generative Physics Studio 则在数秒内对未见过的三维几何返回完整流场分布与标量力系数，使气动与结构工程师能够即时对比不同构型的物理表现。

在 Forge 环节，工程师只需用纯英文写明目标物理量、误差约束与算力预算，系统便调度五组自主 Agent 闭环推进：

- Organise Agent：自动盘点、清洗并建立版本化算例库，逐一校验几何拓扑结构与历史求解器输出的完整性，避免脏数据进入训练流。
- Analyse Agent：扫描压力、速度分量与切应力等不同物理场的量级跨越，自动执行逐场归一化处理并剔除异常离群样本，防止高量级物理场主导梯度更新。
- Train 与 Optimise Agents：基于 BeyondMath 自有基础 Physics AI 组件库自动组合编码器、解码器与超参数，全程以透明可读的英文日志记录实验假设与淘汰理由，实测可将测试损失较初始基线压降三分之二。
- 胜出双模型架构组合：无网格逐点编码器-解码器直接读取原始 STL（由三角面片构成的表面网格格式）表面与体积点云，流式推理超 1.5 亿节点的复杂网格，省去高耗时的重划网格步骤；同时挂载独立的轻量标量预测模型，直接输出阻力系数（Cd）与升力系数（Cl），有效规避先预测三维场再做面积分换算所带来的累积截断误差。

## DrivAerML 气动基准与 Cadgen2 几何实测

![BeyondMath Physics Factory 拆解：C…：表面压力 L2 ↓对比](assets/auto_acdbc955_bar.svg)

在开源汽车外气动基准 DrivAerML（arXiv:2408.11969，涵盖 500 个 DrivAer 汽车几何变体、约 1.6 亿体网格，完整数据集生成耗费约 \$1M CFD 算力）上，BeyondMath 团队仅投入不足 30 分钟人工介入、零外聘 AI 博士，由 Forge 在 5 次 400 训练 / 50 测试随机划分中位数上取得多项领先指标：表面压力 L2 误差 3.53%、体积压力 L2 误差 3.83%，阻力系数 Cd R² 达到 0.985（平均绝对误差 MAE 为 0.0032，约合 3 drag counts，即千分之三阻力系数单位）。借助 Generative Physics Studio，工程师在数秒内即可并排比对不同车身构型的三维流场，精准定位某一变体实现 11.6% 减阻背后的尾流分离区收窄成因。

- 传统 500 变体高精度 CFD 耗资约 \$1M 且人工调模门槛高 → Forge 五组 Agent 经不足 30 分钟人工介入自动搜索双模型 → ==表面压力 L2 降至 3.53%、阻力 Cd R² 达 0.985（约 3 drag counts）==。

| 模型 / 机构 | 表面压力 L2 ↓ | 体积压力 L2 ↓ | 速度场 L2 ↓ | 阻力 Cd R² ↑ | 升力 Cl R² ↑ |
| --- | --- | --- | --- | --- | --- |
| Physics Factory（BeyondMath） | 3.53% | 3.83% | 4.98% | 0.985 | 0.975 |
| Transolver-3（清华大学） | 3.71% | 5.72% | 4.14% | 0.972 | 0.985 |
| AB-UPT（Emmi AI） | 3.82% | 6.08% | 5.93% | 0.963 | 0.975 |
| Transolver（清华大学） | 4.81% | 7.74% | 6.78% | 未披露 | 未披露 |

在几何端，Cadgen2 展示了两类贴近工业现场的验证任务。第一类是平板电脑 50 变体跌落研究：系统在 1 小时内仅凭纯文本规格建成基线平板装配体，外轮廓尺寸 124.6 × 174.2 × 8.10 mm，总重 257.0 g，完整包含 20 个实体部件（外壳 enclosure、中框 chassis midframe、盖板玻璃 cover lens、边框垫圈 bezel gasket、光学胶 optical adhesive、显示模组 display module、导光板 lightguide、软包电芯 pouch cell、电芯缓冲垫 cell pad、搭载 7 颗封装芯片的 PCB 主板、USB-C 接口座 receptacle、2 条柔性排线 flat-flex cables 及电源键 power key）。装配体内置严格的工程硬约束闭环：内部层叠厚度之和精确等于腔体净高；电芯容量按 550 Wh/L 体积能量密度与 3.7 V 标称电压公式自动核算；盖板玻璃留有 0.15 mm 侧间隙，坐落于 0.60 mm 边框内侧的 1.20 mm 台阶上；USB-C 接口包络锁定为 8.94 × 7.25 × 3.16 mm，一旦内部净高引发干涉即自动报错；PCB 上 7 颗封装芯片保持至少 1.0 mm 的两两最小间距。

在此基线之上，Cadgen2 借助 Latin-square（拉丁方去共线采样，用于在多维参数空间均匀布点并消除变量间共线性）从 5 类平面尺寸（108.6 × 157.8 mm 至 196 × 230 mm）、5 档机身厚度（6.40 mm 至 9.20 mm）与 2 套外壳材料系统中派生出 50 个设计变体，累计生成 1,000 个实体、1,050 个 STEP 文件与 950 处精确 0.050 mm 绑定间隙。50 个变体的整机重量跨越 96–540 g，电池容量跨越 749–4,736 mAh，全部自动通过无干涉与 USB-C 接口包络硬校验。随后，模型接入开源显式动力学求解器 OpenRadioss 执行 1.0 m 角跌落仿真，4.9 万节点粗网格三路并发耗时 11 小时 07 分（13.7 万节点基线算例的能量误差仅 0.1%），结果显示模组峰值 von Mises 应力（等效应力，以 MPa 兆帕衡量三维受力下材料趋近屈服的程度）跨越 130–1,781 MPa，极差高达 13.7 倍，直观暴露出机身尺寸、壁厚与材料刚度之间的强交互效应。

- 消费电子多零件跌落改模手工同步耗时且易漏干涉 → Cadgen2 1 小时建成 20 件基线并派生 50 变体接入 OpenRadioss → ==11 小时 07 分扫出 130–1,781 MPa（13.7 倍极差）交互敏感度==。

第二类验证任务面向无特征树的 F1 赛车装配体（共 46 个零件）。Cadgen2 自动提取出 28 个 DOE（试验设计，用于系统探索气动或结构参数敏感度）参数化变形手柄，并锁定 |y| <= 170 mm 的安装带以防止形变波及悬架引发干涉。在包含 90,497 个三角面片的复杂车体网格上，单手柄形变仅耗时 465–547 ms，保持 0 网格折叠且顶点几何误差低于 0.009 mm，为高频气动寻优提供了稳定的几何变形底座。

## 落地边界与选型约束

面向实际工程导入，Physics Factory 当前的能力边界主要体现在三个层面。首先，在三维流场精度结构上，该平台在表面压力、体积压力与阻力预测上具备优势，但速度场误差（4.98%）与升力系数 Cl R²（0.975）均落后于清华大学的 Transolver-3（4.14% 与 0.985）；对于高度依赖精细尾流速度剖面或下压力极限优化的航空与赛车终审阶段，代理模型仍需配合高保真 CFD 复核。其次，在结构仿真与几何形变边界上，平板跌落演示采用线性弹性本构（未计入材料塑性屈服与大变形断裂），适合作为前期构型排序与敏感度筛选工具，难以直接替代合规跌落测试；F1 赛车参数化形变也在既有面片拓扑框架内平滑变形，无法自动增减零件拓扑结构。最后，商业化透明度仍有待补齐，平台虽于 2026-10-21 开放 Credits 自助模式，但公开材料尚未披露 Credits 定价阶梯、商业付费客户数量与 ARR，制造企业选型前宜先以自有历史算例开展小规模 PoC 验证单次训练成本与数据安全边界。

## 交叉核查与口径边界

本工作台核查确认四项硬口径边界：其一，DrivAerML 对比表中 Transolver-3、AB-UPT 与 Transolver 均直接引用原论文各自划分结果，未与 Physics Factory 在同一随机划分下重跑，且 BeyondMath 未披露 5 次划分的标准差与训练 GPU 耗时；其二，平板跌落仿真仅用线性弹性本构，应力绝对值仅宜作变体间相对排序；其三，F1 赛车 28 个 DOE 手柄形变不增减原始拓扑；其四，商业付费客户数、ARR 与 Credits 定价表均未公开。本工作台推断，在公开数据与商业定价补齐之前，BeyondMath 短期内更易在气动外流场初筛与多变体结构概念排序中切入 PoC，尚难全面替代高精度非线性多物理场终审求解器。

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
