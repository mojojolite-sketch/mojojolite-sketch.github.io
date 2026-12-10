---
title: "诺奖得主Baker最新演讲：AI正在颠覆生命科学！"
type: blog_digest
sector: "AI医药"
source: "Royal Society · David Baker Croonian Lecture & RFD4-Proteina"
published_at: "2026-11-06"
raw_sha256: "cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea"
material_version: "digest-material-cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea@1"
origin_url: "https://rfd4-proteina.org/"
trigger_source: "AlphaDrug"
trigger_url: "https://mp.weixin.qq.com/s/lgXt_5g2syTczS5xMHypCg"
user_comments: "因为我没有background knowledge，所以先不给comment了哈"
status: "completed"
primary_topic: "从头蛋白与分子设计"
topic_confidence: 0.9661
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-cd3ffd75100c8bf6"></a>
# 诺奖得主Baker最新演讲：AI正在颠覆生命科学！

2026-11-06 · Royal Society · David Baker Croonian Lecture & RFD4-Proteina · 已整理

[本地原件归档](../../../raw/cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea) · 固定材料版本 `digest-material-cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea@1` · [一手原站](https://rfd4-proteina.org/) · [触发线索（AlphaDrug）](https://mp.weixin.qq.com/s/lgXt_5g2syTczS5xMHypCg)

> [!IMPORTANT]
> 用户关注点（TG）：因为我没有background knowledge，所以先不给comment了哈

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==David Baker 2026 Croonian 演讲与 RFD4-Proteina 从头蛋白设计体系是什么（核心定义）==：以生成式扩散模型与测试时隐空间推理（test-time latent reasoning）为核心的第三代从头蛋白设计平台（[UW IPD](https://www.ipd.uw.edu/) / [RFD4-Proteina](https://rfd4-proteina.org/)），能够在统一表征内联合生成氨基酸序列、全原子三维结构及非蛋白配体，直接跨过传统物理能量最小化命中率不足 0.1%–1% 且依赖多轮定向进化的瓶颈，将人工从头设计拓展至可逆分子开关、蛋白酶条件激活前药、病理修饰读码器及高立体选择性人工酶催化。
- 背景与归属：核心材料源自 2024 年诺贝尔化学奖得主、华盛顿大学蛋白质设计研究所（UW Institute for Protein Design, IPD）所长及霍华德·休斯医学研究所（HHMI）研究员 David Baker 于 2026 年 11 月 3–4 日在英国皇家学会发表的 [Croonian 荣誉演讲](https://royalsociety.org/science-events-and-lectures/2026/11/croonian-lecture/)（Advances in computational protein design），以及 UW IPD 与 NVIDIA 研究团队于 2026 年 10 月联合发布的 [RFD4-Proteina 预印本](https://rfd4-proteina.org/)、已发表的 Nature / Science 正刊论文与 bioRxiv 预印本档案。
- 核心实证与边界：
  - 量化实证：`RFD4-Proteina` 引入测试时推理算力扩展后，在单体折叠、结合剂设计与多态酶催化上的计算速度与零样本实验成功率提升 5x–10x；可开关细胞因子 `sIL-2` 在 10 µM 效应肽触发下数分钟内解离，5 分钟脉冲即可使人类原代 T 细胞 3 天存活率翻倍（约 2.0x）；胰腺癌蛋白酶激活前药 `Prokine`（IL-21）将小鼠肿瘤体积压至 0–30 mm³（对照组约 650 mm³，p < 0.0001），同时维持 0% 至 +3% 正常体重增长（未屏蔽对照组体重下降 18%–20%）；阿尔茨海默病 `pT231` 磷酸化 Tau 读码器实现低于 100 nM 的亲和力与超 100 倍选择性；Lenacapavir 酰胺连接酶在零样本筛选 67 个设计中获得 4 个活性酶（#10、#19、#44、#52），最优设计 #52 在 16 小时内实现 (S)-对映体 79% 转化率（(R)-对映体仅 8.8%）。
  - 实验与披露边界：除已刊出的 Nature / Science 正刊外，`Prokine` 蛋白酶激活 IL-21 前药、`Tau pT231` 读码器与 `RFD4-Proteina` 目前处于 bioRxiv 预印本阶段，尚待完整同行评审；与曼彻斯特生物技术研究所 Anthony Green、Max Gantz 合作的 Lenacapavir 酰胺连接酶尚未正式发表同行评审正刊论文，其稳态动力学常数（kcat/KM）及工业级高底物浓度放大数据亦未公开；商业管线层面，多数生成式从头蛋白候选分子仍处于临床前至 I 期（仅少数进入 III 期），尚待大规模临床终点验证。

> 口径与利益披露：演讲与技术报告主讲人为 UW IPD 所长 David Baker，同时其为 Xaira Therapeutics（种子/启动轮超 \$1.0B）、Icosavax（已被 AstraZeneca 以最高 \$1.1B 收购）、Outpace Bio 与 Monod Bio 等多家衍生生物技术公司的联合创始人；`RFD4-Proteina` 预印本由 UW IPD 与提供底层算力及模型基础设施的 NVIDIA 联合署名。

<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_cd3ffd75_fig1.webp)
![原站原图](assets/auto_web_cd3ffd75_fig2.webp)
![原站原图](assets/auto_web_cd3ffd75_fig3.webp)
![原站图表 · The paper's chemical latent-space projection, with highlighted locations connected to mo…](assets/auto_web_cd3ffd75_fig4.webp)
![原站图表 · An enzyme-design trajectory progresses from noise to a protein–substrate complex. Recurr…](assets/auto_web_cd3ffd75_fig5.webp)
![原站图表 · Clustered pass rate against generation throughput for protein binding, small-molecule bi…](assets/auto_web_cd3ffd75_fig6.webp)
![原站图表 · Designed calmodulin binder: concept, K\_D histogram, design model, and BLI traces](assets/auto_web_cd3ffd75_fig7.webp)
![原站图表 · Peptide-MHC binders: design models, titrations, and specificity matrices](assets/auto_web_cd3ffd75_fig8.webp)
![原站图表 · Disordered-peptide binders: design models, SPR fits, and specificity matrix](assets/auto_web_cd3ffd75_fig9.webp)
![原站图表 · TrkA binders: design models, BLI traces, and hit-rate comparison](assets/auto_web_cd3ffd75_fig10.webp)
![原站图表 · Glycan shielding: concept, design B10, and underprocessing across campaigns](assets/auto_web_cd3ffd75_fig11.webp)
![原站图表 · Phosphopeptide binders: design models, titrations, and selectivity](assets/auto_web_cd3ffd75_fig12.webp)
![原站图表 · Phosphotriesterase design: reaction, active site, success rates, active designs, kinetic…](assets/auto_web_cd3ffd75_fig13.webp)
![原站图表 · Ligase design: reaction, theozyme, success rates, designs, and conversion](assets/auto_web_cd3ffd75_fig14.webp)
<!-- primary-visual-gallery:end -->

---

### 一、核心机制与关键数据

#### 1. 三代范式演进：从能量最小化到全原子隐空间推理

1. 第一代（1998–2020，物理能量最小化 `Rosetta`）：基于 Anfinsen 热力学假说（天然蛋白质折叠至全局自由能最低态），通过拼接蛋白数据库（PDB）短肽片段与蒙特卡洛侧链旋转异构体堆积（`RosettaDesign`、2003 年 `Top7`）进行设计。实验筛选的功能命中率通常只有 0.1%–1% 以下，需要数万级酵母展示文库筛选与多轮定向进化。
2. 第二代（2021–2024，结构预测 + 分离式扩散生成）：DeepMind 的 `AlphaFold2` 与 Baker 团队的 `RoseTTAFold` 解决了「序列 → 三维结构」的正向预测；逆向设计（「预设功能/几何 → 骨架 → 序列」）则由在 SE(3) 刚体空间生成骨架的 `RFdiffusion`（Nature 2023）、不足 1 秒分配可溶高表达序列的图神经网络 `ProteinMPNN`（Science 2022），以及扩展至小分子、金属离子、血红素与核酸的 `RoseTTAFold All-Atom (RFAA)`（Science 2024）及 `RFdiffusion All-Atom` 接力完成。瓶颈在于骨架生成与序列设计分步解耦，复杂多态催化构象难以一次性对齐。
3. 第三代（2025–2026，原子级活性位点支架与隐空间协同推理）：
   - `RFdiffusion2`（[Nature 2025/2026](https://doi.org/10.1038/s41586-025-09746-w)）与构象系综解析器 `PLACER`（Protein-Ligand Atomic Conformational Ensemble Resolver）：无需预先指定氨基酸序列索引或主链旋转异构体，直接在原子尺度支架催化侧链基团，并沿「底物结合 → 四面体过渡态 → 酰基-酶中间体 → 产物释放」多步反应坐标评估构象系综（配合 [Science Feb 2025 丝氨酸水解酶工作](https://doi.org/10.1126/science.adu2454)）。
   - `RFD4-Proteina`（[2026 年 10 月预印本](https://rfd4-proteina.org/)，Corley、Didi、Kazman、Brent、Bauer、Biswas、Baker 与 NVIDIA 合作）：在单一隐空间内协同生成氨基酸序列、全原子三维结构与非蛋白配体，消除骨架与序列解耦断层；同时引入测试时隐空间推理（inference-time compute scaling），在解码前利用物理与几何引导势能迭代优化轨迹，在单体折叠、结合剂设计与多态催化上的计算速度与零样本成功率提高 5x–10x。

#### 2. 演讲五大实验案例拆解

1. 促进解离型可开关细胞因子（Adam Broerman 等，[Nature 647, 528–535, 2025](https://doi.org/10.1038/s41586-025-09549-z)）：
   - 机制缺口：传统高亲和力蛋白复合物（K_D < 1 nM）解离半衰期长达数小时至数天，给药后无法实现分钟级时间窗调控。团队将从头设计的变构铰链蛋白（`cs201` / `cs221`）整合入 IL-2 受体激动剂模拟物（`Neo-2/15`）。
   - 实证结果：开启态（`cs201B` + `cs221B` 异源二聚体）下，`sIL-2` 桥接 IL-2Rβ 与 γc 激活完整 STAT5 磷酸化；加入 10 µM 效应肽（`cs201A`）结合暴露边缘后，触发协同构象动力冲程，在数分钟内将信号亚基置换解离。原代人类 T 细胞实验证实，仅 5 分钟 IL-2 信号脉冲即可使 3 天细胞存活率翻倍（约 2.0x 于未刺激组），且不触发需要持续多小时 STAT5 信号才会诱导的 T 细胞增殖。
2. 肿瘤微环境蛋白酶激活型 IL-21 前药 `Prokine`（Hojeong Shin 等，[bioRxiv 2026 年 9 月](https://doi.org/10.64898/2026.09.19.752834)）：
   - 机制缺口：天然 IL-21 具备强效激活抗肿瘤 CD8+ T 细胞的能力，但全身毒性大且清除过快。团队通过肿瘤相关蛋白酶（MMP-2/9/14 或 uPA）可切割连接肽，将高稳定性 IL-21 模拟物（`21h10`）与空间/变构屏蔽结构域融合。
   - 小鼠胰腺导管腺癌（PDAC）体内实证：至第 21 天，PBS 对照组肿瘤增至约 650 mm³，不可切割屏蔽对照组增至约 600 mm³（验证屏蔽结构域可完全阻断外周活性）；常开型未屏蔽 IL-21 与可切割条件激活型 `Prokine` 均实现近乎完全的肿瘤消退（约 0–30 mm³，p < 0.0001）。安全性差异集中在第 10–12 天：常开型导致 18%–20% 体重骤降（p < 0.0001），而条件激活型 `Prokine` 维持 0% 至 +3% 正常体重增长（与 PBS 无统计学差异），将肿瘤局部疗效与系统性毒性解耦。
3. 阿尔茨海默病病理性磷酸化 Tau（`pT231`）读码器（Kejia Wu 等，[bioRxiv 2026 年 10 月](https://doi.org/10.64898/2026.10.20.760520)）：
   - 机制缺口：固有无序区（IDR）上的翻译后修饰（PTM）如磷酸化 Tau（`pT231`、`pT217`、`pS202/pT205/pS208`）是阿尔茨海默病（AD）核心病理标志与驱动因子，免疫法制备的传统抗体常与未磷酸化 Tau 或非目标基序发生交叉反应。团队利用 `RFdiffusion All-Atom` / `RFD4-Proteina` 设计槽状迷你结合蛋白，一方面通过氢键网络精准配位带负电的磷酸基团（PO4^2-），另一方面以伸展 β-折叠/聚脯氨酸 II 构象读取侧翼氨基酸序列。
   - 实证结果：SPR / ITC / X 射线晶体学验证对磷酸化 Tau 肽段亲和力达低于 100 nM 至低纳摩尔级，较未磷酸化对照（`Tau224-239 WT`）选择性超过 100 倍。在人脑裂解液斑点杂交（Brain Lysate Dot-Blot，6 例 AD 患者 vs 6 例健康对照）中，从头设计的 `Tau pT231` 结合蛋白仅在 AD 患者样本中产生强信号而对照组接近零背景；对照市售 `Tau pT231` 抗体与 `Pan-Tau` 抗体则在健康人脑裂解液中均出现明显非特异染色。将其改造为胞内降解剂（Trim-Away / 类 PROTAC 招募 E3 连接酶）或分子伴侣解聚酶后，可在神经元模型中选择性清除高磷酸化 Tau 聚集体而保留生理功能 Tau。
4. 抗艾滋病长效药物 Lenacapavir 从头设计酰胺连接酶（Max Gantz、Saman Salike、Nate Corley、Henry Jones、Anthony Green 与 David Baker 合作，见于演讲与 [RFD4-Proteina 预印本](https://rfd4-proteina.org/)）：
   - 反应与物理瓶颈：目标反应为大位阻三氟乙酯（1 mM）与手性伯胺（0.5 mM）在水相中发生立体选择性氨解生成酰胺键，合成 Gilead 半年一针 HIV-1 衣壳抑制剂 Lenacapavir（Sunlenca / Yeztugo）的关键手性中间体。其难点在于水相缓冲液中水分子浓度高达 55 M，酰基-酶中间体极易被水快速水解，压过 0.5 mM 胺亲核试剂的氨解路径。
   - 活性位点设计与零样本催化结果：采用 `CYS-HIS-ASP` 催化三联体（Cys 亲核进攻形成硫酯中间体，His-Asp 传递质子）配合 `GLN` 氧阴离子洞稳定四面体过渡态，并借助 `RFD4-Proteina` 隐空间推理构建疏水口袋以排斥自由水并预定向手性胺。在未经过任何定向进化的零样本实验筛选中，67 个计算设计里有 4 个（#10、#19、#44、#52）呈现显著高于阴性对照的催化活性；最优设计 #52 在 16 小时内对目标 (S)-对映体转化率达 79%，对 (R)-对映体转化率仅 8.8%（零样本对映选择性约 9:1），同时有效抑制副反应酯水解。
5. 光驱动可编程分子机器与非 CRISPR 序列特异性 DNA 切割酶（Kathryn Shelley、Cullen Demakis 等，2026）：
   - 光控蛋白铰链马达：在从头设计的铰链蛋白上共价交联光开关偶氮苯（azobenzene）发色团，365 nm 紫外光照诱导顺式（cis）构象推动蛋白打开至 Open 状态，450 nm 蓝光照射回复反式（trans）Closed 状态，直接将光子吸收转化为纳米级机械做功。
   - 非 CRISPR 基因编辑工具：将模块化的从头设计 DNA 识别阵列与催化核酸酶结构域偶联，在无需向导 RNA（CRISPR gRNA）的条件下实现序列特异性单链或双链 DNA 切割。

---

### 横向对比

| 机构 / 实体 | 核心创始人与技术谱系 | 核心模型与技术栈 | 融资、并购与估值（截至 2026 年 11 月） | 代表管线与商业 / 临床进展 |
| :--- | :--- | :--- | :--- | :--- |
| Xaira Therapeutics | Marc Tessier-Lavigne（CEO，前 Genentech CSO）、David Baker（UW IPD）、Hetu Kamisetty | `RFdiffusion` / `RFAA` + `X-Atlas/Orion`（Perturb-seq）+ `X-Cell` 虚拟细胞 | 2024 年 4 月启动超 \$1.0B（ARCH Venture Partners、Foresite Capital、Sequoia、NEA、Lux） | 2026 年中披露免疫与肿瘤领域从头设计抗体/功能蛋白临床前管线；开源 800 万细胞 Perturb-seq 图谱 |
| Generate:Biomedicines（NASDAQ: GENB） | Flagship Pioneering（Gevorg Grigoryan、Molly Gibson） | `Chroma` 蛋白扩散模型 + 高通量冷冻电镜/湿实验闭环 | 2026 年 2 月纳斯达克 IPO 募资 \$400M；Amgen \$1.9B 合作 + Novartis 超 \$1.0B 合作（首付 \$65M） | 超长效抗 TSLP 单抗 `GB-0895`（golukibart，半年给药一次）进入全球 III 期临床（SOLAIRIA-1/2，1,600 例重度哮喘） |
| Icosavax（已被 AstraZeneca 收购） | Neil King、David Baker（UW IPD 衍生） | 双组分二十面体病毒样颗粒（VLP）疫苗从头计算设计 | 2024 年 2 月被 AstraZeneca 以最高 \$1.1B 收购（\$800M 首付）；商业化疫苗 `SKYCovione` 已获批 | 双价 RSV / hMPV VLP 疫苗 `IVX-A12` 在 AstraZeneca 主导下推进至 III 期临床 |
| Chai Discovery | Joshua Meier（前 Meta ESM / OpenAI）、Jack Dent | `Chai-1` / `Chai-2` / `Chai-3` 全原子生物分子基础模型（零样本从头抗体设计） | 2026 年 7 月完成 \$400M C 轮融资，估值 \$3.8B（累计融资超 \$600M；General Catalyst、Thrive、OpenAI） | 与 Eli Lilly（2026 年 1 月）、Pfizer、Novartis 建立商业合作，零样本抗体筛选命中率约 20% |
| Cradle | Stef van Grieken（前 Google）、Elise de Reus | 序列生成蛋白优化大模型 + 湿实验主动学习 SaaS | 2024 年 11 月 \$73M B 轮（IVP），累计超 \$100M | 企业级 SaaS 部署于 Novo Nordisk、Johnson & Johnson、Grifols、Novonesis，先导优化提速 2x–10x |
| Boltz（`Boltz-1` / `Boltz-2` / `BoltzGen`） | Regina Barzilay、Tommi Jaakkola、Gabriele Corso、Jeremy Wohlwend（MIT Jameel Clinic） | MIT 开源协议生物分子结构与结合亲和力（ΔG / IC50）基础模型 | 学术开源联盟（2025 年 6 月联合 Recursion 发布 `Boltz-2`；2026 年发布 `BoltzGen`） | 首个完全可商用开源的 `AlphaFold3` 替代方案，结合亲和力预测速度较自由能微扰（FEP）快 1,000x |
| Outpace Bio / Monod Bio | Marc Lajoie（Outpace）、Alfredo Quijano-Rubio（Monod）、David Baker（UW IPD 衍生） | Outpace：`Co-LOCKR` 智能 CAR-T 逻辑开关；Monod：`LuxSit` 从头设计荧光素酶与生物传感器 | Outpace 累计融资 \$144M（B 轮）；Monod 种子及资助超 \$25M | Outpace 核心管线间皮素靶向逻辑开关 CAR-T（`OPB-101`）处于 I 期临床试验 |

---

### 核心观点

- ==观点==：本工作台推断，以 `RFD4-Proteina` 为代表的第三代计算蛋白设计正在把蛋白质工程从「静态结构拟合与高通量盲筛（0.1%–1% 命中率）」推向「带逻辑门、可逆开关与原子级过渡态约束的零样本功能编程」。在商业化价值分配上，短期更早兑现现金流的路径集中在三类高壁垒切口：一是绕开外周毒性的条件激活细胞因子前药与 CAR-T 逻辑开关（解决传统生物药治疗窗窄的痛点）；二是针对现有高价小分子合成瓶颈的绿色生物催化酶（如 Lenacapavir 手性酰胺连接酶，直接切入原料药工艺降本）；三是克服免疫法交叉反应的修饰特异性诊断与降解分子（如 `Tau pT231` 读码器）。上述新模态从零样本实验室验证走向成药性（免疫原性、体内半衰期、CMC 放大与工业级底物耐受）仍需跨过临床与工艺放大关口，因此平台型算力与湿实验闭环公司的估值兑现将继续高度分化于具体适应症的治疗窗改善幅度与商业合作首付/里程碑落地进度。

---

## 原文摘录与一手信源存证

> 在皇家学会最新演讲中，诺奖得主David Baker展示了AI如何帮助研究者按功能设计蛋白质：识别什么目标、遇到什么信号才启动、催化哪一步反应，都可以成为设计要求。新方法让氨基酸序列、空间结构和分子间的相互作用一起优化，再由实验检验功能。演讲中的案例已经有了具体结果：按条件激活的抗癌蛋白在小鼠中兼顾控瘤与减轻体重下降，另一组设计酶则催化了来那卡帕韦潜在合成路线中的一步反应。
> — 原文摘录，文字段落 1；证据 `digest-material-cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea-excerpt-1@1`

> 让免疫蛋白遇到特定信号再启动，让酶把药物原料连接起来。David Baker在最近一场演讲中，把这两类研究放在了同一条线上：按照人们需要的功能，设计新的蛋白质。
> — 原文摘录，文字段落 2；证据 `digest-material-cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea-excerpt-2@1`

一手材料：

- David Baker 2026 Royal Society Croonian Lecture (Advances in Computational Protein Design) & RFD4-Proteina / De Novo Enzyme & Switchable Cytokine Primary Verification Dossier · UW Institute for Protein Design (IPD) / The Royal Society / Nature / Science / bioRxiv Primary Verification Dossier · [原站](https://rfd4-proteina.org/) · [主体档案：Chai Discovery](../entities/companies/Chai%20Discovery.md) / [主体档案：Cradle](../entities/companies/Cradle.md) / [主体档案：Generate Biomedicines](../entities/companies/Generate%20Biomedicines.md) · [本地原件](../../../raw/5c1097539bcdf11ce81f6fa5aca0a8375ac81958330a93b502a6f8cf0715e677)
  材料版本 `digest-material-5c1097539bcdf11ce81f6fa5aca0a8375ac81958330a93b502a6f8cf0715e677@1`；获取方式 `notebooklm_indexed_text`。
  > - \*\*Primary Source Title\*\*: \*Advances in computational protein design\* (Royal Society Croonian Prize Lecture, Nov 3–4, 2026) & \*Biomolecular design through latent reasoning with RFD4-Proteina\* (UW IPD / NVIDIA Preprint, Oct 2026) - \*\*Principal Investigator\*\*: Prof. — 原文提取
  > 1. \*\*Generation 1 — Physics-Based Energy Minimization (\`Rosetta\`, 1998–2020)\*\*:    - Built on Anfinsen's thermodynamic hypothesis (native proteins fold into their global free-energy minimum). — 原文提取

归属与范围：触发线索为微信公众号AlphaDrug对David Baker于2026年11月3日英国皇家学会Croonian Prize Lecture演讲的编译整理；一手核查锚定英国皇家学会官方演讲记录、UW IPD与NVIDIA联合发布的RFD4-Proteina预印本（2026.10）、Nature 2025促进解离可开关IL-2论文（10.1038/s41586-025-09549-z）、bioRxiv 2026肿瘤蛋白酶激活IL-21前药论文（10.64898/2026.09.19.752834）及阿尔茨海默病磷酸化Tau pT231结合蛋白论文（10.64898/2026.10.20.760520）。

来源缺口：

- `not_disclosed`：Lenacapavir从头设计酰胺连接酶（Max Gantz、Anthony Green与David Baker团队合作）的完整同行评审正刊论文、动力学常数（kcat/KM）及工业级底物浓度放大数据尚未正式发表。

[返回赛道总览](../赛道总览.md#digest-cd3ffd75100c8bf6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
