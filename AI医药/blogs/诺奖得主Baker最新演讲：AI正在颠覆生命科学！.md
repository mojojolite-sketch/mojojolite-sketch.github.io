---
title: "David Baker 2026 克鲁尼讲座与 RFD4-Proteina：从解耦设计到全原子潜空间推理"
type: blog_digest
sector: "AI医药"
source: "Royal Society · David Baker Croonian Lecture & RFD4-Proteina"
published_at: "2026-11-06"
raw_sha256: "cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea"
material_version: "digest-material-cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea@1"
origin_url: "https://rfd4-proteina.org/"
trigger_source: "AlphaDrug"
trigger_url: "https://mp.weixin.qq.com/s/lgXt_5g2syTczS5xMHypCg"
trigger_title: "诺奖得主Baker最新演讲：AI正在颠覆生命科学！"
user_comments: "因为我没有background knowledge，所以先不给comment了哈"
status: "completed"
primary_topic: "从头蛋白与分子设计"
topic_confidence: 0.9661
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-cd3ffd75100c8bf6"></a>
# David Baker 2026 克鲁尼讲座与 RFD4-Proteina：从解耦设计到全原子潜空间推理

2026-11-06 · Royal Society · David Baker Croonian Lecture & RFD4-Proteina · 已整理

[本地原件归档](../../../raw/cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea) · 固定材料版本 `digest-material-cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea@1` · [一手原站](https://rfd4-proteina.org/) · [触发线索（AlphaDrug）](https://mp.weixin.qq.com/s/lgXt_5g2syTczS5xMHypCg)

> [!IMPORTANT]
> 用户关注点（TG）：因为我没有background knowledge，所以先不给comment了哈

## 观点
- 观点：2024 年诺贝尔化学奖得主 David Baker 在英国皇家学会克鲁尼讲座与 RFD4-Proteina 预印本中展示了蛋白质设计的第三代范式跃迁：从解耦式骨架与序列拼装，迈向统一潜空间全原子建模与测试时推理，使零样本命中率与设计速度同步提升 5 至 10 倍，并在开关细胞因子、肿瘤前药、阿尔茨海默病诊断及人工手性酶五大场景拿出实验级验证。
- 定义：RFD4-Proteina 是华盛顿大学 IPD 与英伟达联合推出的第三代生成框架，在统一潜空间内联合建模序列、全原子坐标与小分子配体，并引入测试时潜空间推理以降低湿实验试错成本。
- 背景与归属：本文整理自 David Baker（UW IPD / HHMI）2026 年 11 月 3–4 日的皇家学会克鲁尼讲座、2026 年 10 月 RFD4-Proteina 预印本及 AI 制药同业融资与临床进展，归属 AI 医药赛道。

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

## 三代范式跃迁
- 第一代（物理能量函数）：以 Rosetta 为代表，依赖物理力场采样与搜索，实验命中率普遍低于 0.1%–1%，高度依赖海量筛选。
- 第二代（解耦神经网络）：以 AlphaFold2、RFdiffusion、ProteinMPNN 与 RFAA 为主干，分别解决结构预测、骨架生成与序列反折叠，各模块解耦导致小分子配体与复杂催化位点协同受限。
- 第三代（统一全原子推理）：RFdiffusion2、PLACER 与 RFD4-Proteina 将序列、侧链全原子与配体塞入同一潜空间，并叠加测试时计算（test-time latent reasoning），在复杂结合与催化任务上实现 5–10 倍提速与零样本活性突破。

## 五大前沿湿实验案例
- 开关细胞因子 sIL-2（Nature 2025）：加入 10 µM 触发肽可在数分钟内解离激活信号，5 分钟脉冲刺激即可让 T 细胞 3 天存活率提升 2.0 倍。
- 蛋白酶激活 IL-21 前药 Prokine（bioRxiv 2026-09）：在胰腺导管腺癌（PDAC）模型中将肿瘤体积压至 0–30 mm³（对照组 650 mm³，p<0.0001），且小鼠体重维持 0% 至 +3%（未屏蔽组骤降 18%–20%）。
- AD Tau pT231 识别蛋白（bioRxiv 2026-10）：亲和力低于 100 nM、选择性超 100 倍，在 6 例阿尔茨海默病与 6 例健康人脑样本点杂交中实现零背景区分。
- 来那卡帕韦手性酰胺连接酶：与 Anthony Green 团队合作，以 `CYS-HIS-ASP` 加 `GLN` 催化口袋实现 67 个零样本设计中 4 个具活性，52 号变体在 55 M 水相中 16 小时达成 79% (S) 对 8.8% (R)（9:1 手性选择比）。
- 分子机器延伸：同步披露偶氮苯光控铰链（365/450 nm 波长切换）及非 CRISPR 体系的从头设计 DNA 核酸酶。

## 商业化竞品坐标
- 头部药企与上市新锐：Xaira 融资超 \$1.0B；Generate:Biomedicines（GENB）完成 \$400M IPO 且 GB-0895 推进至 III 期；Icosavax 被阿斯利康 \$1.1B 收购（IVX-A12 进入 III 期）。
- 新兴平台与开源生态：Chai Discovery 完成 \$400M C 轮、估值 \$3.8B（湿实验命中率约 20%）；此外 Cradle（\$73M B 轮）、开源 Boltz（较传统 FEP 快 1,000 倍）、Outpace（\$144M，OPB-101 进入 I 期）与 Monod 同步卡位细分管线。

## 交叉核查与口径边界
- 论文与催化参数缺口：本工作台核查确认，Prokine、Tau pT231 与 RFD4-Proteina 截至当前均为预印本状态，尚未经同行评审期刊正式刊出；来那卡帕韦人工酶的 kcat/KM 动力学常数及克级放大收率尚未公开。
- 转化周期提示：本工作台推断，第三代模型显著压缩了分子发现前端耗时，但临床安全窗与 CMC 工艺放大仍是决定商业估值的最终门槛。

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
