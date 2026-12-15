---
title: "融资数千万元，MIT归国科学家要让AI从「设计药」变成「造出药」"
type: blog_digest
sector: "AI医药"
source: "JACS & Nat. Commun. · 浙大李承喜团队论文与肽为生物披露"
published_at: "2026-11-09"
raw_sha256: "88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02"
material_version: "digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02@1"
origin_url: "https://doi.org/10.1021/jacs.5c16902"
trigger_source: "36氪Pro"
trigger_url: "https://mp.weixin.qq.com/s/CSlbMDj_z7Baj6_dp8Ugyg"
user_comments: "我们也开一个AI医药的专题，还蛮有趣的：穿透核查这家MIT归国科学家创立的AI医药/自动化合成公司（肽为生物/李承喜）的MIT导师与实验室背景、JACS/Nat. Commun.核心论文DOI与专利、工商股权与融资真实口径、多肽序列流合成与通用小分子逆合成（ASKCOS/Chemify）的技术边界，以及晶泰科技、英硅智能、Recursion、Lila Sciences、Emerald Cloud Lab等全球同赛道竞对的商业化进展与技术瓶颈。"
status: "completed"
primary_topic: "自动化合成与湿实验闭环"
topic_confidence: 0.8794
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "journal"
---

<a id="digest-88479e97d1b29fe8"></a>
# 融资数千万元，MIT归国科学家要让AI从「设计药」变成「造出药」

2026-11-09 · JACS & Nat. Commun. · 浙大李承喜团队论文与肽为生物披露 · 已整理

[本地原件归档](../../../raw/88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02) · 固定材料版本 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02@1` · [一手原站](https://doi.org/10.1021/jacs.5c16902) · [触发线索（36氪Pro）](https://mp.weixin.qq.com/s/CSlbMDj_z7Baj6_dp8Ugyg)

> [!IMPORTANT]
> 用户关注点（TG）：我们也开一个AI医药的专题，还蛮有趣的：穿透核查这家MIT归国科学家创立的AI医药/自动化合成公司（肽为生物/李承喜）的MIT导师与实验室背景、JACS/Nat. Commun.核心论文DOI与专利、工商股权与融资真实口径、多肽序列流合成与通用小分子逆合成（ASKCOS/Chemify）的技术边界，以及晶泰科技、英硅智能、Recursion、Lila Sciences、Emerald Cloud Lab等全球同赛道竞对的商业化进展与技术瓶颈。

## 针对性追查与回应

### 定义、背景归属与实证边界

- ==肽为生物（Peptway）与李承喜自动化合成体系是什么（定义）==：杭州肽为生物科技有限公司（Hangzhou Peptway Biotechnology Co., Ltd.）围绕创始人李承喜（Chengxi Li）团队的固载环化裂解连接子（DAN/PMDA）、SuFEx 高浓度大环化化学、70 通道自动化合成平台 CycloBot 与机器学习引擎 CycloPepper 构建的序列定义生物大分子（环肽、订书肽及反义寡核苷酸 PMO）闭环合成系统，旨在解决传统固相多肽合成与极度稀释溶液环化耗时长、粗品纯度偏低及 AI 分子设计与可合成性脱节的工程瓶颈。
- 背景与归属：杭州肽为生物成立于 2024-11-25（统一社会信用代码 91330110MAE630E97P，注册资本 133.1060 万元人民币，有限责任公司/外商投资非独资，注册于浙江省杭州市余杭区仓前街道文一西路 1378 号 1 幢 F908 室，员工持股平台为杭州晟肽企业管理合伙企业（有限合伙），官方域名 peptway.com），法定代表人兼联合创始人吕淼（浙江大学与纽约市立大学校友，具备约 12 年医药/化妆品原料法规准入与产业化经验）。创始人兼首席科学家李承喜博士毕业于中国科学院上海有机化学研究所（SIOC，师从汤文军研究员，曾获中国科学院院长奖），2018–2022 年在 MIT 化学系由 Bradley L. Pentelute（Automated Fast-Flow Peptide and Protein Synthesis，AFPS 快速流合成）与 Stephen L. Buchwald（美国国家科学院院士，Buchwald-Hartwig 交叉偶联催化）联合指导从事博士后研究，现任浙江大学化学工程与生物工程学院百人计划研究员、博士生导师、药学工程研究所副所长，兼任浙江大学杭州国际科创中心生物与分子智造研究院双聘 PI（[浙江大学主页](https://person.zju.edu.cn/chengxili)）。在 MIT Pentelute Lab 期间，李承喜主导过面向 Sarepta Therapeutics（PMO 疗法 Eteplirsen、Vyondys 53、Amondys 45 商业化主体）与 Novo Nordisk 的多肽及反义寡核苷酸自动化流合成科研合作。公司 2024–2025 年获道生资本（Daocin Capital / 杭州道昇投资，唯品会联合创始人吴彬于 2015 年创立）数百万元人民币种子轮独家投资；2026-11 宣布数千万元人民币天使轮融资，由风物资本（FineWill Capital，合伙人李巍任董事）领投，上海天使会与上海添宥投资联合投资，资金投向 AI 自驱动实验室（Discovery Loop）、70 通道环肽及寡核苷酸自动化合成平台优化与研发扩编。
- 实证与边界：同行评审实证表明，CycloBot 配合 DAN 连接子将传统 4–7 天、超过 10 步手工操作、高稀释度（<1–5 mM）的头尾环肽合成压缩至 2 步自动化流程、耗时 20–27 分钟，分离收率最高达 93%，粗品纯度超过 95%（对比传统流程约 65% 粗品纯度），并在 24 小时内合成 20 个抗菌环肽，筛选出对 *S. aureus* 和 *B. subtilis* 活性较青霉素高 100 倍的先导化合物（[J. Am. Chem. Soc. 2026](https://doi.org/10.1021/jacs.5c16902)）；CycloPepper 基于 306 个统一条件下合成的 2 至 14 残基环肽数据集，交叉验证平均准确率达 84%，74 个前瞻性随机与治疗性环肽实验一致率达 86%（[Nature Communications 2026](https://doi.org/10.1038/s41467-026-69441-w)）；SuFEx 酰氟化学将溶液相大环化浓度从传统 0.1–1 mM 提升至最高 100 mM，实现 20 至 100 倍浓缩（[J. Am. Chem. Soc. 2026](https://doi.org/10.1021/jacs.6c12217)）。工程与信息边界在于：（1）上述化学体系限定于酰胺/亚磷酰胺迭代偶联及位点特异性大环化，不覆盖通用小分子千余种异相有机合成反应；（2）种子轮与天使轮精确到万元的融资金额、投后估值、已签约药企/高校客户名单及 70 通道 CycloBot 商业化单台售价尚未公开披露。

> 口径与利益披露：本导读基于同行评审学术论文（JACS / Nature Communications / ACS Central Science）、中国发明专利公开信息、工商登记与资本市场财报汇编整理；杭州肽为生物及投资方存在推进自有平台融资与商业化推广的立场倾向，相关硬件吞吐量与化学收率表现须结合具体序列类型与未公开商业合同条款独立审视。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_88479e97_fig1.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

#### 1. 化学硬件协同底座：DAN/PMDA 连接子、SuFEx 浓缩与 CycloBot 自动化流合成

- ==自纯化固载环化裂解（CycloBot + DAN Linker）==：在《Automated Rapid Synthesis of High-Purity Head-to-Tail Cyclic Peptides via a Diaminonicotinic Acid Scaffold》（[*J. Am. Chem. Soc.*, 2026](https://doi.org/10.1021/jacs.5c16902)）及浙江大学/肽为生物核心中国发明专利 CN202410573195.2（一种芳基二胺固载连接子、其前体以及制备方法和应用）中，研究团队设计了二氨基烟酸（diaminonicotinic acid, DAN）固相安全捕获/环化裂解连接子与 CycloBot 机器人合成平台。在线性 Fmoc-SPPS 链延长完成后，选择性活化将 DAN 连接子转化为活性酰基供体，触发分子内头尾大环化与树脂同步裂解；未成功环化的线性副产物继续共价滞留于固相载体，仅目标环肽释放进入溶液，从而省去常规溶液相环化所需的侧链全保护、高稀释条件（<1–5 mM）及繁琐制备型 HPLC 纯化步骤，在极低 C 端差向异构化（C-terminal epimerization）条件下将全流程缩短至 2 步、20–27 分钟，实现最高 93% 分离收率与超 95% 粗品纯度（传统工艺约 65%）。
- ==打破高稀释溶剂瓶颈（SuFEx Acyl Fluoride Chemistry）==：在《SuFEx-Enabled Acyl Fluoride Chemistry for High-Concentration Minimal-Oligomerization Peptide Macrocyclization》（[*J. Am. Chem. Soc.*, 2026](https://doi.org/10.1021/jacs.6c12217)）中，针对传统液相环化必须在 0.1–1 mM 下运行以避免分子间二聚/寡聚、导致每公斤 API 消耗超 1,000 L 有毒 DMF/NMP 溶剂的问题，团队利用六价硫氟交换（SuFEx）生成瞬态酰氟中间体（acyl fluoride intermediates），优先驱动分子内闭环而抑制分子间聚合，使环化反应浓度提升至最高 100 mM，较 HATU/PyBOP 等常规偶联试剂提高 20 至 100 倍。
- ==无保护基模块化大环组装（PMDA Linker）==：在《A Modular PMDA Linker Enables Lysine-Selective Cyclization of Unprotected Peptides and Automated Macrocycle Assembly》（[*J. Am. Chem. Soc.*, 2026](https://doi.org/10.1021/jacs.6c09909)）中，团队开发了均苯四甲酸二酐（PMDA）模块化连接子，可在原生未保护肽链上实现赖氨酸（lysine）位点选择性装订与大环化，直接兼容自动化平行合成仪。
- ==反义寡核苷酸与肽-核酸偶联物快速流合成基础==：李承喜在 MIT 期间作为第一作者发表于 [*Nature Communications* (2021, 12, 4396)](https://doi.org/10.1038/s41467-021-24598-4) 与 [*ACS Central Science* (2021, 7(11), 1866–1875)](https://doi.org/10.1021/acscentsci.1c01019) 的两项工作验证了加热连续流（90°C Tiny Tides 合成仪）在反义磷酰二胺吗啉代寡聚体（PMO）与 Peptide–PNA 偶联物上的加速能力：无电荷 PMO 单体偶联循环压缩至每步约 7 分钟（较批量固相法提速约 10 倍），18–22 聚体治疗性 PMO 组装时间由约 1 周降至 3–3.5 小时。该工程路径已延伸至肽为生物当前推进的 70 通道自动化环肽及寡核苷酸合成平台。

#### 2. 湿实验闭环数据驱动：CycloPepper 环化位点与收率预测

- ==标准化数据与物理有机建模==：同一环肽序列在不同断键关环位点下的环化纯度与收率差异显著。在《CycloPepper: a machine learning platform for predicting cyclization outcomes and optimizing synthesis of therapeutic cyclopeptides》（[*Nature Communications*, 2026-02-14](https://doi.org/10.1038/s41467-026-69441-w)，Yourong Pan、Chengrui Hu、Jiaqi Li、Feng Wan、Xin Hong、Chengxi Li 等）中，作者基于 CycloBot 在统一自动化条件下生成的 306 个环肽（覆盖 2 至 14 个氨基酸残基环大小）标准化湿实验数据集，融合序列特征、拓扑描述符与物理有机描述符，结合机器学习与贝叶斯优化（Bayesian optimization）预测闭环可行性、最优断键位点及反应参数。
- ==前瞻性实验验证==：模型在交叉验证中达到 84% 的平均预测准确率，并在 74 个前瞻性随机与治疗性环肽分子上取得 86% 的实验预测一致性，形成湿实验合成数据反哺算法、算法反选可合成环化路径的闭环机制。

### 横向对比

| 平台 / 公司 | 技术路径与化学边界 | 2025–2026 商业与临床进展 | 核心工程与商业化瓶颈 |
| :--- | :--- | :--- | :--- |
| 杭州肽为生物（Peptway） | 序列定义生物大分子（环肽、订书肽、PMO）；DAN/PMDA 连接子 + SuFEx（100 mM）+ CycloBot + CycloPepper | 种子轮数百万元（道生资本）、2026-11 天使轮数千万元（风物资本领投，上海天使会/添宥投资跟投）；推进 70 通道平台 | 尚未公开客户名单、设备定价与量产交付量；化学域聚焦多肽/寡核苷酸，未覆盖通用小分子有机合成 |
| MIT 通用小分子流化学（ASKCOS / Klavs F. Jensen & Connor W. Coley） | 通用小分子逆合成规划与模块化流化学反应；覆盖 >1,000 种异相有机反应、C–C 交叉偶联、空气敏感金属有机试剂及多步液液萃取 | 开源套件 ASKCOS 持续迭代（arXiv:2501.01835, 2025；Annual Review of Analytical Chemistry, 2026） | 通用有机反应条件空间高度异质，单台流化学硬件难以通过单一固载连接子完成标准化纯化与自动释放 |
| 晶泰科技（XtalPi, 2228.HK） | 量子物理 + AI + 200+ 台自动化湿实验工作站，覆盖固态晶型预测、小分子合成、抗体发现与材料 R&DaaS | FY2025 营收 RMB 802.6 million（约 \$112 million，同比 +201.2%），首次实现全年净利润 RMB 134.6 million；2026 年发行约 RMB 2.5B 可转债 | 高度依赖规模化 CRO 实验室重资产交付与大药企项目外包需求 |
| 英硅智能（Insilico Medicine, 3696.HK） | PandaOmics 靶点发现 + Chemistry42 分子生成，推进 AI-discovered TNIK 抑制剂 Rentosertib（ISM001-055） | 2025 年底港股 IPO；H1 2026 营收同比增长约 280% 至 \$106.3 million，首次半年度盈利 \$35.5 million（受益于对外授权首付款及里程碑） | 管线变现高度依赖对外授权节奏；下游化学实体合成仍部分依托外部合作方与传统 CRO |
| Recursion Pharmaceuticals（NASDAQ: RXRX） | 高通量表型组学 + AI 设计（2025 年初完成 \$688M 全股票并购 Exscientia） | Q3 2026 营收约 \$18.6M（主要为 Sanofi/Roche 合作里程碑，Sanofi 累计里程碑超 \$134M），每年成本协同 >\$100M，现金跑道延至 2028 年初 | 2025-05 大幅修剪管线，终止 II 期 REC-994（脑海绵状血管畸形未达疗效）及 REC-2282（NF2）、暂停 REC-3964，显示高通量表型与 AI 设计尚无法规避人体临床转化失败 |
| Chemify（Glasgow, UK / Lee Cronin） | 通用小分子“Chemputation”编译器与 χDL 化学描述语言，约束 AI 设计分子在自动间歇/流动反应器上默认可合成 | 2025-10 完成超额认购 \$50 million B 轮（Wing VC 与 Insight Partners 联合领投）；2026-09 获 £22 million（\$29.7M）英国政府/苏格兰企业局资助，支撑 £89.9 million（\$120M+）Chemifarm 扩建 | 通用小分子 χDL 编译覆盖复杂多步后处理与纯化的规模化边际成本仍待工业订单验证 |
| Lila Sciences（Flagship Pioneering / Geoffrey von Maltzahn & George Church） | 跨生物、化学与材料科学的通用“Autonomous Science Units”自主科学单元 | 2025-03 结束隐身获 \$200M 种子轮，2025 年底完成 \$350 million A 轮，累计融资 \$550 million，估值超 \$1.3B（NVIDIA NVentures 等参投） | 重资本通才平台需在多学科同时跑通商业化单位经济性，短期壁垒与专精合成工艺存在节奏差异 |
| Emerald Cloud Lab（ECL） | 200+ 台商业仪器远程云实验室，由人类编写 Symbolic Lab Language（SLL）脚本驱动 | 累计融资超 \$150M，服务 CMU、Stanford 等高校测试床及生物技术研发 | 依赖人工编写符号协议，缺乏底层化学反应与专用流化学硬件的原生协同设计 |

### 观点

- ==观点==：本工作台推断，肽为生物的工程可信度建立在“窄化学边界内的化学—硬件—算法协同设计”之上——通过 DAN/PMDA 固载自纯化连接子、SuFEx 100 mM 高浓度环化与 CycloPepper 断键位点预测，把环肽与 PMO 的合成与纯化从多步溶液试错收敛为标准化连续流工艺；相较于通才型云实验室（ECL）与尚待跨学科商业闭环的平台（Lila Sciences），该路径在多肽与寡核苷酸细分赛道更容易率先跑通单位经济性，但其长期估值上限受制于两项可验证约束：一是其 70 通道平台能否在不显著增加定制试剂成本的前提下实现商业化设备或 CRDMO 订单交付，二是 AI 药企的最终临床瓶颈仍在人体生物学验证（如 Recursion 2025 年多条 II 期管线终止所示），合成提速仅解决“造得出”，无法替代靶点与临床转化验证。

---

## 原文摘录与一手信源存证

> 近日，杭州肽为生物科技有限公司（简称“肽为生物”）完成数千万元天使轮融资，由风物资本领投，上海天使会联合投资与添宥投资跟投。此前，肽为生物获得道生资本数百万元种子轮投资。此次融资将用于AI自驱动实验室建设、技术平台完善及团队扩充。
> — 原文摘录，文字段落 1；证据 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02-excerpt-1@1`

> 肽为生物依托浙江大学李承喜团队在多肽、环肽及核酸等领域的科研积累，以复杂生物大分子的AI智能设计与自动化合成为核心， 定位于第四代AI制药研发平台。
> — 原文摘录，文字段落 2；证据 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02-excerpt-2@1`

一手材料：

- Peptway (杭州肽为生物) & Prof. Chengxi Li Primary Verification Dossier: JACS CycloBot/DAN Linker (10.1021/jacs.5c16902), Nat. Commun. CycloPepper (10.1038/s41467-026-69441-w), SuFEx 100mM Macrocyclization & Global AI Pharma Synthesis Benchmark · Journal of the American Chemical Society / Nature Communications / 浙江大学李承喜团队与肽为生物工商专利一手核查档案 · [原站](https://doi.org/10.1021/jacs.5c16902) · [主体档案：Chemify](../entities/companies/Chemify.md) / [主体档案：Emerald Cloud Lab](../entities/companies/Emerald%20Cloud%20Lab.md) / [主体档案：Lila Sciences](../entities/companies/Lila%20Sciences.md) · [本地原件](../../../raw/189025d00869c39a404ddcabb4adeff89ff4ded466085235e77c6f31b82fa2aa)
  材料版本 `digest-material-189025d00869c39a404ddcabb4adeff89ff4ded466085235e77c6f31b82fa2aa@1`；获取方式 `notebooklm_indexed_text`。
  > ### 1.1 Industrial and Commercial Registration (工商登记核验) - \*\*Full Legal Name\*\*: 杭州肽为生物科技有限公司 (Hangzhou Peptway Biotechnology Co., Ltd. — 原文提取
  > ### 1.2 Financing History & Investors (融资口径核验) - \*\*Seed Round (2024–2025)\*\*: Multi-million RMB (数百万元人民币) invested by \*\*Daocin Capital (道生资本 / 杭州道昇投资)\*\*, founded in 2015 by Vipshop co-founder Wu Bin (吴彬). — 原文提取

归属与范围：触发线索为36氪Pro旗下「暗涌Waves」融资专访（作者：刘旌），一手核查锚定浙江大学李承喜教授主页、JACS（10.1021/jacs.5c16902、10.1021/jacs.6c12217、10.1021/jacs.6c09909）与Nature Communications（10.1038/s41467-026-69441-w、10.1038/s41467-021-24598-4）同行评审论文、中国发明专利CN202410573195.2及国家企业信用信息公示系统工商登记。

来源缺口：

- `not_disclosed`：肽为生物（Peptway）数千万元天使轮与数百万元种子轮的精确到万元融资金额、投后估值，以及已签约药企/高校客户名单与70通道CycloBot商业化单台售价尚未公开披露。

[返回赛道总览](../赛道总览.md#digest-88479e97d1b29fe8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
