# Xaira Therapeutics

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：由David Baker与前基因泰克CSO Marc Tessier-Lavigne于2024年4月联合创立的AI制药旗舰公司，首轮融资超10亿美元（ARCH、Foresite、Sequoia等），整合UW IPD从头分子生成（RFdiffusion/RFAA）、X-Atlas千万级单细胞Perturb-seq图谱与临床转化管线。
- 关联账号与官方入口：
  - 公司官网（Xaira Therapeutics）：[机构／作者主页](https://www.xaira.com/) · 登记对象 `digest-publisher-aae80e87beba124a134fa1a6` — 由David Baker与前基因泰克CSO Marc Tessier-Lavigne于2024年4月联合创立的AI制药旗舰公司，首轮融资超10亿美元（ARCH、Foresite、Sequoia等），整合UW IPD从头分子生成（RFdiffusion/RFAA）、X-Atlas千万级单细胞Perturb-seq图谱与临床转化管线。

<!-- curated-profile:begin -->
## 0. 核心技术/管线与资本画像（Curated Dossier）

- 公司定位與创立背景：Xaira Therapeutics 于 2024 年 4 月在旧金山湾区与西雅图正式亮相，由 ARCH Venture Partners 与 Foresite Capital 联合孵化，前基因泰克（Genentech）首席科学官、前斯坦福大学校长 Marc Tessier-Lavigne 出任 CEO，2024 诺贝尔化学奖得主 David Baker 与前 IPD/Illumina 高管 Hetu Kamisetty 任联合创始人，整并了 UW IPD 的多名核心生成式蛋白算法骨干与原 Illumina 功能基因组学团队。
- 融资规模与顶级投资方：首轮承诺融资额超 10 亿美元（\$1.0B+），创下 AI 制药初创企业历史最大单笔首发融资纪录；投资方包括 ARCH Venture Partners、Foresite Labs、Sequoia Capital（红杉资本）、NEA、Lux Capital、F-Prime Capital、Lightspeed Venture Partners 及 SV Angel。
- 三大技术支柱（「分子生成 × 虚拟细胞 × 临床转化」闭环）：
  1. 全原子从头大分子生成（UW IPD 血统）：基于 RFdiffusion All-Atom、RFdiffusion2 与内部闭源抗体 CDR 从头设计模型，针对传统「不可成药」GPCR、离子通道及多亚基免疫受体从头设计功能性单抗与双特异/多特异大分子。
  2. 千万级单细胞扰动图谱与虚拟细胞（X-Atlas/Orion & X-Cell）：2025 年发布包含 800 万个全基因组 CRISPR 扰动单细胞转录组数据的开源基准 X-Atlas/Orion（基于自研高通量 FiCS Perturb-seq 技术），并构建用于预测靶点干预后全细胞表型响应的虚拟细胞基础模型 X-Cell。
  3. 内部临床前管线矩阵（2026 年中首次披露）：聚焦自身免疫性疾病（炎症性肠病、重度免疫炎症）与肿瘤免疫治疗，推进多条从头设计阻断型/激动型单抗与条件激活细胞因子进入 IND 申报准备阶段。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [UW Institute for Protein Design (IPD)](../labs/UW%20Institute%20for%20Protein%20Design%20%28IPD%29.md) · 输出 RFdiffusion All-Atom 与抗体从头设计核心团队（human_certified/pending）
- ← [David Baker](../people/David%20Baker.md) · 联合创立 AI 蛋白质与虚拟细胞旗舰 (\>\$1B 种子轮)（human_certified/pending）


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
