---
title: "你提供仿真数据和目标，AI自动构建最好的代理模型：BeyondMath Physics Factory"
type: blog_digest
sector: "AI应用与开发工具"
source: "BeyondMath (Physics Factory / Developer Blog)"
published_at: "2026-11-27"
raw_sha256: "acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c"
material_version: "digest-material-acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c@1"
origin_url: "https://blog.beyondmath.com/posts/20260803-built-autonomously-1st-drivaerml/"
trigger_source: "AIE 加速工业进化"
trigger_url: "https://mp.weixin.qq.com/s/ERlooNORkNTtXoDkFr-_4g"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.9331
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-acdbc955250c4bdd"></a>
# 你提供仿真数据和目标，AI自动构建最好的代理模型：BeyondMath Physics Factory

2026-11-27 · BeyondMath (Physics Factory / Developer Blog) · 有来源缺口

[本地原件归档](../../../raw/acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c) · 固定材料版本 `digest-material-acdbc955250c4bddcc2c088c19b0d93f7c857966191908ccb2728086bd2d6a4c@1` · [一手原站](https://blog.beyondmath.com/posts/20260803-built-autonomously-1st-drivaerml/) · [触发线索（AIE 加速工业进化）](https://mp.weixin.qq.com/s/ERlooNORkNTtXoDkFr-_4g)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==BeyondMath Physics Factory 是什么（核心定义）==：英国工业物理 AI 公司 BeyondMath 推出的多 Agent 物理代理模型（Physics AI）构建与仿真平台，整合了自动生成及参数化修改工程 CAD 的 AI-based CAD / AI-driven CAD 模块 Cadgen2、以五组自主 Agent（Organise / Analyse / Train / Optimise / Predict）从基础 Physics AI 组件库自动组合训练模型的 Forge，以及秒级交互推理界面 Generative Physics Studio，旨在降低企业从高保真 CFD/FEA 仿真数据到可部署代理模型的研发门槛与周期成本。
- 背景与归属：BeyondMath 于 2022 年在伦敦由 Alan Patterson（co-founder & CEO）与 Darren Garvey（co-founder & CTO）创立。据 2026 年 2 月 25 日[官方融资新闻稿](https://beyondmath.com/news/seed-round-announcement)，公司完成由 Cambridge Innovation Capital（CIC）领投的 \$10M 种子轮扩展融资，既存投资方 UP.Partners、Insight Partners 与 InMotion Ventures 参投，种子轮累计融资 \$18.5M。商业与生态合作方面，公司与 Honeywell 合作推进总额 \$19M、为期 3 年的 STRATA 航空航天热流体优化项目，服务未具名 Formula 1（F1）车队进行气动与热管理探索，并与 NVIDIA、AWS 建立合作。2026 年 10 月 21 日，[Surrogate Models 编目摘要（BeyondMath opens Physics Factory to everyone）](https://surrogatemodels.com/news/beyondmath-physics-factory)确认 BeyondMath 面向公众开放 Physics Factory（含 Cadgen2、Forge、Studio 三模块，采用注册购买 Credits 模式）。
- 核心实证与边界：
  - DrivAerML 汽车外气动基准（[Built Autonomously, Achieves 1st Place on DrivAerML](https://blog.beyondmath.com/posts/20260803-built-autonomously-1st-drivaerml/)）：在 [DrivAerML: High-Fidelity Computational Fluid Dynamics Dataset for Road-Car External Aerodynamics（arXiv:2408.11969）](https://arxiv.org/abs/2408.11969)（500 个 DrivAer notchback 参数化变体、约 1.6 亿网格单元混合 RANS-LES 仿真）数据集上，工程师人工介入低于 30 分钟、零外聘 AI 研究员或顾问（0 AI PhDs or consultants），Forge 五组 Agent 自动搜索构建的组合模型在 5 次随机划分（400 训练 / 50 测试）中位数上取得表面压力相对 L2 误差 3.53%、体积压力相对 L2 误差 3.83%（较次优公开模型 Transolver-3 的 5.72% 低约三分之一）以及阻力系数 Cd R² 0.985（50 个未见几何上 MAE 为 0.0032，约 3 个 drag counts）。边界在于：该模型在速度场相对 L2 误差（4.98% vs Transolver-3 的 4.14%）与升力系数 Cl R²（0.975 vs Transolver-3 的 0.985）上仍落后于 Transolver-3；表内基线直接引用原论文各自数据划分的公开数值（未在相同划分下重跑），且 5 次划分标准差、训练 GPU 耗时与 Forge 基础组件库具体网络结构未披露。
  - Cadgen2 消费电子跌落与 F1 气动实证（[Cadgen2: Generating and Solving a 50-Variant Tablet Study](https://blog.beyondmath.com/posts/20260919-cadgen2-tablet-variant-study/)、[Cadgen2: Real-Time Modification of F1 Aerodynamic Surfaces](https://blog.beyondmath.com/posts/20260919-cadgen2-f1-aero-doe/)）：在 1 小时内从纯文本生成 20 实体平板基线装配体（124.6 × 174.2 × 8.10 mm，257.0 g）并派生 50 个变体（含每件规范、GD&T 记录、BOM 与 STEP 文件），在 OpenRadioss 中完成 1.0 m 角跌落求解（4.9 万节点粗网格、三路并发总计 11 小时 07 分钟，显示模组峰值 von Mises 应力跨越 130 至 1,781 MPa）；在无特征树 Formula 1（F1）赛车表面提取 28 个 DOE 手柄，90,497 三角面片单手柄形变耗时 465–547 ms。边界在于：平板跌落仅采用线性弹性材料本构（不含屈服与载荷重分布），峰值受角部网格应力集中影响，适用于一致网格下的相对排序（不适用于绝对失效强度判定）；F1 形变不增减原始拓扑（B-rep 输入通过拟合 NURBS 极点近似实现）。
  - 商业化与资料缺口：公司未披露商业付费客户数、ARR 收入、Credits 单价表及自助平台独立第三方工程验收 ROI 数据；此外，CEO Alan Patterson 个人 Substack 长文与 2026-10-21 LinkedIn 原贴因访问拦截未能取回全文，开放模式经 Surrogate Models 编目交叉核实。

> 口径与利益披露：核心架构、基准成绩与工程案例均源自 BeyondMath 官方开发者博客及融资新闻稿（存在厂商商业推广与聚焦优势指标的激励）；DrivAerML 数据集由 Neil Ashton 等人以 CC-BY-SA 协议开源发布于 arXiv，Physics Factory 全面开放与三模块机制经独立索引站 Surrogate Models 编目核实。

<!-- primary-visual-gallery:begin -->
![原论文 p.4 · Figure 1: Ford OCDA DrivAer model with closed cooling inserts \[33\].](assets/auto_pdf_acdbc955_fig1.webp)
![原论文 p.5 · Figure 2: Generation of geometry variants based on the baseline DrivAer model. Visual…](assets/auto_pdf_acdbc955_fig2.webp)
![原论文 p.6 · Figure 3: Mesh visualisations for the DrivAer baseline geometry.](assets/auto_pdf_acdbc955_fig3.webp)
![原论文 p.7 · Figure 4: Overview of automated simulation workflow.](assets/auto_pdf_acdbc955_fig4.webp)
![原论文 p.8 · Figure 5: Comparison of local flow quantities for cases 2a and 2b with Ford experimen…](assets/auto_pdf_acdbc955_fig5.webp)
![原论文 p.9 · Figure 6: Variation of total pressure coefficient and force coefficients across the d…](assets/auto_pdf_acdbc955_fig6.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. 平台三模块与 Forge 五组 Agent 自动化构建

- 模块分工：据 [Surrogate Models 编目摘要](https://surrogatemodels.com/news/beyondmath-physics-factory)与 [BeyondMath 博客](https://blog.beyondmath.com/posts/20260803-built-autonomously-1st-drivaerml/)，Physics Factory 由 Cadgen2（按需求生成并校验工程 CAD，输出 STEP 与 BREP）、Forge（多 Agent 团队在用户仿真数据上训练、测试并交付物理代理模型）与 Generative Physics Studio（对未见几何在数秒内返回流场与力系数预测）三部分构成。
- 五组 Agent 协同流水线：领域工程师用纯英文（plain English）定义工程目标（如优先保证表面压力与阻力预测精度）并设置预算上限后，五组 Agent 按序推进：Organise 团队盘点并版本化仿真算例；Analyse 团队分析数据分布并识别压力场与速度场量级差异，在训练前实施逐场归一化；Train 与 Optimise 团队依托 BeyondMath 基础 Physics AI 组件库（涵盖专用编码器、注意力机制、解码器及气动、热、结构、电磁物理约束），连续执行 Architecture Composition 与 Automated Experimentation。
- 透明日志与胜出架构（Complete Transparency）：每次实验以参数调整内容命名（如「lower-lr-nodropout-deeper-decoder」、「more-latents-deeper-decoder」、「higher-lr-2e4-longer-warmup」），所有决策以英文日志记录（例如 Optimise Agent 在 04:19 自动判定冠军模型收敛停滞后增加一层解码器块以锐化表面场重构）。整个实验周期内测试损失较起点下降三分之二，最终胜出方案采用「逐点无网格编码器-解码器（直接读取原始 STL 几何、任意点查询并流式推理超过 1.5 亿节点网格）」与「独立轻量化标量模型（直接预测力系数，避免从预测场积分引入累积误差）」的双模型组合。

#### 2. DrivAerML 汽车外气动基准实测

- 基准背景：据 [DrivAerML 原始论文（arXiv:2408.11969，2025 年 4 月修订版 v2）](https://arxiv.org/abs/2408.11969)，该数据集基于 DrivAer notchback 通用汽车几何生成 500 个参数化变形样本，通过 OpenFOAM 工业级尺度解析混合 RANS-LES 工作流生成高精度气动数据；BeyondMath 指出单个算例约 1.6 亿网格单元，全套数据累计耗费约 100 万美元 CFD 算力。
- 实测与可视化探索：在 5 组 400 训练 / 50 测试随机划分的中位数评估中，Physics Factory 模型表面压力相对 L2 误差 3.53%、体积压力 3.83%、速度场 4.98%，阻力系数 Cd R² 达 0.985、升力系数 Cl R² 达 0.975。在 50 个未见测试几何上阻力预测 MAE 为 0.0032（约 3 个 drag counts），排序与改型方向与真值高度一致；导入 Generative Physics Studio 后可在数秒内重建总压（CpT）尾流场，并直观定位某变体预测阻力较基线降低 11.6 % 的气动成因。

#### 3. Cadgen2 消费电子跌落 50 变体研究

- 自然语言装配生成与硬约束校验（[平板 50 变体博客](https://blog.beyondmath.com/posts/20260919-cadgen2-tablet-variant-study/)）：从单段文本提示在 1 小时内建成包含 20 个实体（各自绑定材料卡）、BOM、零件规范及 STEP 文件的平板基线装配体（124.6 × 174.2 × 8.10 mm，257.0 g）。单一布局模型自动维持装配耦合：整机总厚缩减 1 mm 时自动从内部叠层扣除；电芯容量按 550 Wh/L 体积能量密度与 3.7 V 标称电压计算；盖板玻璃嵌入带 0.15 mm 侧隙、1.20 mm 台阶与 0.60 mm 外框的凹槽；USB-C 接口包络锁定为 8.94 × 7.25 × 3.16 mm（内部净高不足即触发干涉报错）；PCB 板载 7 颗封装器件满足最小 1.0 mm 两两间距。
- 50 变体参数矩阵与去共线采样：按 5 种机身尺寸（108.6 × 157.8 至 196 × 230 mm）× 5 档厚度（6.40 至 9.20 mm）× 2 种外壳材料生成 50 套装配体（1,000 个实体、1,050 个 STEP 文件），参数覆盖外壳壁厚 0.70–1.50 mm、底板厚 0.72–1.15 mm、中框板厚 0.35–1.20 mm、盖板玻璃厚 0.50–0.70 mm、电池容量 749–4,736 mAh、整机质量 96–540 g。次级参数通过独立 Latin-square 偏移分布，使非物理绑定特征间最大绝对相关系数不超过 0.46，全部 50 个变体通过实体有效性、无干涉与接口间隙校验。
- 去特征化、接触设置与 OpenRadioss 求解：自动剔除螺纹、纹理、焊盘圆角、BGA 焊球与连接器内部等非承载特征，保留 6 处螺柱、加强筋与防跌落结构。为避免共面接触歧义，每套变体设置 19 处 0.05 mm 绑定间隙（950 处导出 STEP 间隙均精确至 0.050 mm），并以 0.02 mm 最小自接触间隙覆盖电芯与中框 0.25 mm 及盖板凹槽 0.15 mm 自由间隙。四面体网格尺寸 0.80 mm（屏蔽罩）至 3.00 mm（电芯）。基线精密网格（136,905 节点 / 407,692 单元）1.0 m 角跌落求解 80,000 步至 1.491 ms 正常终止，能量平衡误差 0.1 %（零质量缩放），0.806 ms 时峰值应变能达 1.45 J（总跌落能量 2.52 J），单次 1.5 ms 事件张量输出 3.8 GB。50 变体采用约 4.9 万节点粗网格三路并发求解耗时 11 小时 07 分钟（能量误差中位数 0.3 %、最大值 1.9 %），显示模组峰值 von Mises 应力分布 130 至 1,781 MPa（相差 13.7 倍）；最优四分位内仅整机厚度区间收敛至采样范围的 57 %，电芯容量跨度 79 %、中框板厚 82 %、其余参数均跨全区间，说明显示模组应力由多参数交互决定。

#### 4. Cadgen2 无特征树 F1 气动曲面实时 DOE 形变

- 无参曲面自动提取 DOE 手柄（[F1 气动博客](https://blog.beyondmath.com/posts/20260919-cadgen2-f1-aero-doe/)）：针对不含构建历史与特征树的 2022 世代 F1 赛车导入模型（46 个零件），Cadgen2 自动提取 28 个控制手柄：前翼 8 个、轮拱 8 个、后扩散器 7 个、扩散器导流片 5 个。位移场定义在三维空间坐标上（抬升扩散器顶壁时同步带动导流片），前翼安装带（|y| ≤ 170 mm）权重归零以锁定安装界面，右半车身自动镜像左半车身。
- 网格有效性实测与交互延迟：极限 DOE 扫描实测表明，E3+E4 襟翼角（-4° 至 4°）位移 20.45 mm 时第 99 百分位折痕角为 2.6°、折叠 0 处、法向翻转 0 %；轮拱上缝隙（-4 至 8 mm）位移 8 mm 时折痕角 15.2°、折痕面积 4.02 %、折叠 0 处、翻转面积 0.0009 %；扩散器喉部顶高（-15 至 15 mm）位移 15 mm 时折痕角 6.2°、折痕面积 0.62 %、折叠 0 处、翻转 0 %，顶点顺序保留在 0.009 mm 以内，无需修面即可直接划分网格。在 90,497 三角面片表面上，单手柄形变耗时 465–547 ms，且每个 DOE 变体仅以数百字节参数状态存储即可精确复现。

### 横向对比

![你提供仿真数据和目标，AI自动构建最好的代理模型：Beyond…：表面压力 Relative L2 (%) ↓对比](assets/auto_acdbc955_bar.svg)

| 模型与研发机构 | 表面压力 Relative L2 (%) ↓ | 体积压力 Relative L2 (%) ↓ | 速度场 Relative L2 (%) ↓ | 阻力 Cd R² ↑ | 升力 Cl R² ↑ | 构建方式与对比口径 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Physics Factory 模型（BeyondMath） | 3.53 | 3.83 | 4.98 | 0.985 | 0.975 | 五组 Agent 自动搜索组合；5 次 400/50 随机划分中位数 |
| Transolver-3（清华大学 / Tsinghua University） | 3.71 | 5.72 | 4.14 | 0.972 | 0.985 | 人工设计神经算子；原论文自有划分公开数值 |
| AB-UPT（Emmi AI） | 3.82 | 6.08 | 5.93 | 0.963 | 0.975 | 人工设计架构；原论文自有划分公开数值 |
| Transolver（清华大学 / Tsinghua University） | 4.81 | 7.74 | 6.78 | 未披露 | 未披露 | 人工设计神经算子；原论文自有划分公开数值 |

### 核心观点

- ==观点==：本工作台推断，BeyondMath Physics Factory 的差异化价值在于把工程物理代理模型的瓶颈从单纯拟合求解器结果前移到「约束驱动的参数化/无特征树几何批量生成（Cadgen2）+ 自动化架构搜索与超参调优（Forge）+ 秒级流场推理（Studio）」整条管线，并在 DrivAerML 基准上将精度预算优先分配给直接决定整车气动排序的表面压力与阻力系数（MAE 达 3 个 drag counts）；但鉴于基准对比沿用基线各自划分且商业付费客户数、Credits 定价标准与非线性多物理场真机验证尚属空白，该平台在实际工程研发流程中对传统 CAE 专家审核的替代深度仍有待后续独立第三方验收。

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
