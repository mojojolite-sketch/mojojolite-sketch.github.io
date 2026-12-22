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

- 观点：==从头蛋白设计已跨入全原子潜在推理时代，湿实验转向动态开关与手性催化==；预印本成药仍受毒性与放大制约。
- 定义：All-Atom（全原子）设计指同步生成序列、重原子三维坐标与配体构象，直接面向特定生化 Function（功能）。
- 背景与归属：David Baker（华盛顿大学 IPD 主任）2026 年 11 月皇家学会 Croonian Lecture（克鲁尼恩讲座）及 RFD4-Proteina 预印本。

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

## 命题界定、主旨定义与操作框架

David Baker 将从头蛋白设计分为三代：第一代 Rosetta（1998–2020）基于物理能量函数采样，湿实验命中率仅 <0.1%–1%；第二代进入解耦神经网络学习，借助 AlphaFold2 预测结构、以 SE(3) 刚体帧 Diffusion（扩散模型，逐步去噪生成三维构象）工具 RFdiffusion 生成骨架 Backbone（蛋白质主链骨架），再由 ProteinMPNN 在 1 秒内反推序列，并以 RoseTTAFold All-Atom（RFAA）纳入小分子与核酸。

2026 年第三代（RFdiffusion2、PLACER 与 RFD4-Proteina）打破“先骨架后序列”割裂，在潜在空间引入测试时推理，使全原子生成速度与零样本成功率提升 5–10 倍：

骨架与序列解耦设计 → 统一全原子潜在推理（RFD4-Proteina） → 直接生成含配体与催化几何的功能蛋白

## 五组湿实验验证与突破

- 可切换 IL-2（白细胞介素-2，调控 T 细胞增殖的免疫细胞因子）sIL-2（Nature 2025，DOI: 10.1038/s41586-025-09549-z）：10 µM 触发肽 cs201A 数分钟促解离，5 分钟脉冲使人 T 细胞 3 天存活率升 2.0 倍且不失控增殖。
- 蛋白酶激活 IL-21（白细胞介素-21，强抗肿瘤但全身毒性高的细胞因子）前药 Prokine（bioRxiv 2026-09）：PDAC 小鼠肿瘤压至 0–30 mm³（对照 650 mm³，p<0.0001），体重 0% 至 +3%（未掩蔽组掉重 18%–20%）。
- 病理 Tau pT231 Readers（阅读器蛋白，识别翻译后修饰位点的分子探针，bioRxiv 2026-10）：SPR 与 ITC（等温滴定量热法，测定结合热与亲和力的金标准技术）亲和力 <100 nM、选择性 >100 倍，在 6 例 AD 与 6 例健康人脑斑点杂交零背景区分。
- Lenacapavir 手性酰胺连接酶：CYS-HIS-ASP 与 GLN 口袋 4/67 零样本命中，变体 #52 在 55 M 水中 16 小时获 79% (S) 对 8.8% (R)（9:1）。
- 分子机器：365/450 nm 偶氮苯光驱铰链，及非 CRISPR 从头 DNA 切割核酸酶。

## 商业化转化与临床矩阵

| 机构 / 企业 | 融资或估值口径 | 代表技术与进展 |
| --- | --- | --- |
| Generate:Biomedicines（GENB） | \$400M IPO | GB-0895 进三期临床 |
| Icosavax（阿斯利康收购） | \$1.1B 收购价 | 疫苗 IVX-A12 进三期 |
| Xaira / Chai / Cradle | >\$1.0B / \$400M C轮(\$3.8B) / \$73M B轮 | Chai 零样本命中约 20% |
| Outpace / Monod / Boltz | \$144M / \$25M+ / MIT Jameel Clinic 开源 | OPB-101 一期；Boltz 较 FEP 快 1,000 倍 |

MIT Jameel Clinic（麻省理工学院人工智能健康诊所）开源的 Boltz 正拉平早期筛选门槛，==行业护城河已后移至临床安全窗与商业化 CMC 放大能力==。

## 交叉核查与口径边界

- 本工作台核查：sIL-2 已发 Nature（2025），但 Prokine、Tau pT231 Readers 与 RFD4-Proteina 均属预印本，尚未同行评审。
- 本工作台核查：Lenacapavir 连接酶未披露催化效率 kcat/KM 及克级收率，距工业替代尚远。
- 本工作台推断：全原子模型压缩了临床前发现周期，但人体免疫原性与量产一致性仍待三期临床验证。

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
