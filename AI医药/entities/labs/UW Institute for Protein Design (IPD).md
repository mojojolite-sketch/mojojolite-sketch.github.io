# UW Institute for Protein Design (IPD)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：华盛顿大学蛋白质设计研究所（UW IPD），由David Baker于2012年创立，全球从头蛋白质与人工酶计算设计核心学术大本营，累计孵化Xaira Therapeutics（\>\$1B）、Icosavax（\$1.1B被阿斯利康并购）等20余家Biotech公司。
- 关联账号与官方入口：
  - 研究所官网（UW Institute for Protein Design (IPD)）：[机构／作者主页](https://www.ipd.uw.edu/) · 登记对象 `digest-publisher-4740336883d3ac24fa7b2043` — 华盛顿大学蛋白质设计研究所（UW IPD），由David Baker于2012年创立，全球从头蛋白质与人工酶计算设计核心学术大本营，累计孵化Xaira Therapeutics（\>\$1B）、Icosavax（\$1.1B被阿斯利康并购）等20余家Biotech公司。

<!-- curated-profile:begin -->
## 0. 核心技术/学术与转化生态画像（Curated Dossier）

- 机构定位与规模：由 David Baker 于 2012 年在华盛顿大学西雅图校区创立，汇聚生物化学、计算机科学、分子工程与药学领域的超 250 名科研人员，累计获得霍华德·休斯医学研究所（HHMI）、The Audacious Project、Open Philanthropy、DARPA、比尔及梅琳达·盖茨基金会与 NVIDIA 数亿美元科研资助。
- 核心开源模型与湿实验验证基础设施：
  - 模型底座：Rosetta、RoseTTAFold、ProteinMPNN、RFdiffusion、RoseTTAFold All-Atom、RFdiffusion2、PLACER 以及与 NVIDIA 联合研发的 RFD4-Proteina（rfd4-proteina.org）。
  - 2025–2026 五大标志性功能蛋白突破：
    1. 可开关细胞因子（*Nature* 2025, Broerman et al.）：通过 10 µM 效应多肽驱动促进解离（Facilitated Dissociation），数分钟内关停 IL-2 受体信号，证明 5 分钟信号脉冲即可使人 T 细胞 3 天存活率翻倍。
    2. 肿瘤蛋白酶条件激活前药（*bioRxiv* 2026.09, Shin et al.）：Prokine 平台在胰腺癌小鼠模型中完全压制肿瘤生长（~0 mm³），同时消除常开型 IL-21 引发的 -20% 体重暴跌毒性。
    3. 病理性翻译后修饰阅读器（*bioRxiv* 2026.10, Kejia Wu et al.）：从头设计的阿尔茨海默病磷酸化 Tau pT231 凹槽结合蛋白，在患者脑裂解液中消除商业抗体的健康对照假阳性。
    4. 人工药物合成酶（2026.10, Gantz, Green & Baker）：用 RFD4-Proteina 设计 CYS-HIS-ASP 催化三联体 + GLN 氧阴离子洞，67 个设计中 4 个显活，52 号设计催化 HIV 新药 Lenacapavir 中间体合成（(S)-构型转化率 79% vs (R)-构型 8.8%）。
    5. 光控分子铰链与可编程核酸酶（Shelley & Demakis 2026）：偶氮苯交联铰链蛋白在 365 nm / 450 nm 光照下可逆切换开合状态。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Xaira Therapeutics](../companies/Xaira%20Therapeutics.md) · 输出 RFdiffusion All-Atom 与抗体从头设计核心团队（human_certified/pending）
- ← [David Baker](../people/David%20Baker.md) · 2024 诺奖得主 / 研究所所长 (Rosetta → RFD4-Proteina)（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [David Baker 2026 克鲁尼讲座与 RFD4-Proteina：从解耦设计到全原子潜空间推理](../../blogs/%E8%AF%BA%E5%A5%96%E5%BE%97%E4%B8%BBBaker%E6%9C%80%E6%96%B0%E6%BC%94%E8%AE%B2%EF%BC%9AAI%E6%AD%A3%E5%9C%A8%E9%A2%A0%E8%A6%86%E7%94%9F%E5%91%BD%E7%A7%91%E5%AD%A6%EF%BC%81.md)

2026-11-06 · 来源：Royal Society · David Baker Croonian Lecture & RFD4-Proteina · 状态：已整理

[单篇导读（blogs/）](../../blogs/%E8%AF%BA%E5%A5%96%E5%BE%97%E4%B8%BBBaker%E6%9C%80%E6%96%B0%E6%BC%94%E8%AE%B2%EF%BC%9AAI%E6%AD%A3%E5%9C%A8%E9%A2%A0%E8%A6%86%E7%94%9F%E5%91%BD%E7%A7%91%E5%AD%A6%EF%BC%81.md) · [微信原件](../../../../raw/cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea) · 固定版本 `digest-material-cd3ffd75100c8bf6427bdf3e8b1856fed7d4f75acdd3bd03a702781d19c29bea@1`

> 在皇家学会最新演讲中，诺奖得主David Baker展示了AI如何帮助研究者按功能设计蛋白质：识别什么目标、遇到什么信号才启动、催化哪一步反应，都可以成为设计要求。新方法让氨基酸序列、空间结构和分子间的相互作用一起优化，再由实验检验功能。演讲中的案例已经有了具体结果：按条件激活的抗癌蛋白在小鼠中兼顾控瘤与减轻体重下降，另一组设计酶则催化了来那卡帕韦潜在合成路线中的一步反应。

> 让免疫蛋白遇到特定信号再启动，让酶把药物原料连接起来。David Baker在最近一场演讲中，把这两类研究放在了同一条线上：按照人们需要的功能，设计新的蛋白质。

关联一手材料：

- David Baker 2026 Royal Society Croonian Lecture (Advances in Computational Protein Design) & RFD4-Proteina / De Novo Enzyme & Switchable Cytokine Primary Verification Dossier（UW Institute for Protein Design (IPD) / The Royal Society / Nature / Science / bioRxiv Primary Verification Dossier）· [原站](https://rfd4-proteina.org/) · [本地原件](../../../../raw/5c1097539bcdf11ce81f6fa5aca0a8375ac81958330a93b502a6f8cf0715e677) · 版本 `digest-material-5c1097539bcdf11ce81f6fa5aca0a8375ac81958330a93b502a6f8cf0715e677@1`
  > - Primary Source Title: Advances in computational protein design (Royal Society Croonian Prize Lecture, Nov 3–4, 2026) & Biomolecular design through latent reasoning with RFD4-Proteina (UW IPD / NVIDIA Preprint, Oct 2026) - Principal Investigator: Prof. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Lenacapavir从头设计酰胺连接酶（Max Gantz、Anthony Green与David Baker团队合作）的完整同行评审正刊论文、动力学常数（kcat/KM）及工业级底物浓度放大数据尚未正式发表。（关联：[《David Baker 2026 克鲁尼讲座与 RFD4-Proteina：从解耦设计到全原子潜空间推理》](../../blogs/%E8%AF%BA%E5%A5%96%E5%BE%97%E4%B8%BBBaker%E6%9C%80%E6%96%B0%E6%BC%94%E8%AE%B2%EF%BC%9AAI%E6%AD%A3%E5%9C%A8%E9%A2%A0%E8%A6%86%E7%94%9F%E5%91%BD%E7%A7%91%E5%AD%A6%EF%BC%81.md)）

- [《David Baker 2026 克鲁尼讲座与 RFD4-Proteina：从解耦设计到全原子潜空间推理》](../../blogs/%E8%AF%BA%E5%A5%96%E5%BE%97%E4%B8%BBBaker%E6%9C%80%E6%96%B0%E6%BC%94%E8%AE%B2%EF%BC%9AAI%E6%AD%A3%E5%9C%A8%E9%A2%A0%E8%A6%86%E7%94%9F%E5%91%BD%E7%A7%91%E5%AD%A6%EF%BC%81.md)：触发线索为微信公众号AlphaDrug对David Baker于2026年11月3日英国皇家学会Croonian Prize Lecture演讲的编译整理；一手核查锚定英国皇家学会官方演讲记录、UW IPD与NVIDIA联合发布的RFD4-Proteina预印本（2026.10）、Nature 2025促进解离可开关IL-2论文（10.1038/s41586-025-09549-z）、bioRxiv 2026肿瘤蛋白酶激活IL-21前药论文（10.64898/2026.09.19.752834）及阿尔茨海默病磷酸化Tau pT231结合蛋白论文（10.64898/2026.10.20.760520）。
