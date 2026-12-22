---
title: "肽为生物（Peptway）天使轮拆解：固载自纯化化学与环肽闭环合成边界"
type: blog_digest
sector: "AI医药"
source: "JACS & Nat. Commun. · 浙大李承喜团队论文与肽为生物披露"
published_at: "2026-11-09"
raw_sha256: "88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02"
material_version: "digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02@1"
origin_url: "https://doi.org/10.1021/jacs.5c16902"
trigger_source: "36氪Pro"
trigger_url: "https://mp.weixin.qq.com/s/CSlbMDj_z7Baj6_dp8Ugyg"
trigger_title: "融资数千万元，MIT归国科学家要让AI从「设计药」变成「造出药」"
user_comments: "我们也开一个AI医药的专题，还蛮有趣的：穿透核查这家MIT归国科学家创立的AI医药/自动化合成公司（肽为生物/李承喜）的MIT导师与实验室背景、JACS/Nat. Commun.核心论文DOI与专利、工商股权与融资真实口径、多肽序列流合成与通用小分子逆合成（ASKCOS/Chemify）的技术边界，以及晶泰科技、英硅智能、Recursion、Lila Sciences、Emerald Cloud Lab等全球同赛道竞对的商业化进展与技术瓶颈。"
status: "completed"
primary_topic: "自动化合成与湿实验闭环"
topic_confidence: 0.8794
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "journal"
---

<a id="digest-88479e97d1b29fe8"></a>
# 肽为生物（Peptway）天使轮拆解：固载自纯化化学与环肽闭环合成边界

2026-11-09 · JACS & Nat. Commun. · 浙大李承喜团队论文与肽为生物披露 · 已整理

[本地原件归档](../../../raw/88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02) · 固定材料版本 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02@1` · [一手原站](https://doi.org/10.1021/jacs.5c16902) · [触发线索（36氪Pro）](https://mp.weixin.qq.com/s/CSlbMDj_z7Baj6_dp8Ugyg)

> [!IMPORTANT]
> 用户关注点（TG）：我们也开一个AI医药的专题，还蛮有趣的：穿透核查这家MIT归国科学家创立的AI医药/自动化合成公司（肽为生物/李承喜）的MIT导师与实验室背景、JACS/Nat. Commun.核心论文DOI与专利、工商股权与融资真实口径、多肽序列流合成与通用小分子逆合成（ASKCOS/Chemify）的技术边界，以及晶泰科技、英硅智能、Recursion、Lila Sciences、Emerald Cloud Lab等全球同赛道竞对的商业化进展与技术瓶颈。

## 观点
- 观点：肽为生物用 DAN 自纯化与 100 mM SuFEx 化学压降环肽制造时间、纯度与溶剂成本，再用 70 通道流式硬件反哺 CycloPepper 算法，==但化学边界限于酰胺/亚磷酰胺及大环化，合成加速不等同于临床疗效==。
- 定义：杭州肽为生物科技有限公司（MIT 归国学者浙大李承喜创立）的自动化环肽合成与 AI 膜渗透预测平台及全球同行对标。
- 背景与归属：综合工商披露、2026-11 天使轮融资、美国化学会志（JACS）与 Nature Communications 2026 三篇论文及晶泰/英硅/Recursion/Chemify/Lila/ECL 公开数据。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_88479e97_fig1.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
大环多肽兼具小分子的膜渗透潜力与抗体的高亲和力，但工业界长期受困于溶液相成环的「高稀释悖论」与湿实验数据口径割裂，主流基线存在两条明确短板：
- 基线短板一（传统液相高稀释大环化）：传统头尾大环化需 4–7 天、超过 10 步操作；为抑制分子间聚合，反应浓度必须压低至 <1–5 mM，导致每生产 1 kg 原料药（API，药物中起治疗作用的活性化学成分）消耗超过 1,000 L 的 DMF/NMP 有机溶剂，且粗品纯度仅约 65%，高度依赖后续制备型 HPLC 纯化。
- 基线短板二（批量固相寡核苷酸合成与非同源算法数据）：传统批量固相合成 18–22mer PMO 寡核苷酸周期长达 1 周，且公开文献中的环肽实验条件五花八门，难以支撑高一致率的成环与膜渗透 AI 预测模型训练。

针对上述物理与工程瓶颈，杭州肽为生物科技有限公司（统一社会信用代码 `91330110MAE630E97P`，成立于 2024-11-25，注册资本 133.106 万元人民币，法定代表人吕淼，由 MIT 归国学者、浙江大学李承喜创立）选择「固载自纯化化学 + 高浓度 SuFEx 酰氟 + 90°C 70 通道流式硬件 + 同源数据闭环」的切入路线，并于 2026 年 11 月完成数千万元天使轮融资（风物资本领投，上海天使会、上海添宥跟投；此前获道生资本数百万元种子轮）。该路线的代价转换在于主动放弃广谱小分子全合成反应库，将化学边界聚焦于序列定义的酰胺键、亚磷酰胺与大环化反应，换取制造端数量级的通量与纯度跃升。

- 传统液相大环化受困高稀释（<1–5 mM）致 4–7 天耗时与 65% 粗纯 → DAN 固载自纯化连接子与 CycloBot 同步成环切落 → ==环肽合成压至 2 步、20–27 分钟，收率达 93%、粗品纯度超 95%==

## 三项顶刊新机制与同源数据闭环
肽为团队及其学术源头在 2026 年通过三项发表于 JACS 与 Nature Communications 的工作逐点拆解了环肽制造与预测瓶颈：

1. DAN 连接子与 CycloBot 自纯化释放：发表于 JACS 2026（DOI: `10.1021/jacs.5c16902`）的方案将反应精简至 2 步、耗时压缩到 20–27 分钟，利用树脂键合实现环化与自纯化同步完成，分离收率最高达 93%、粗品纯度超过 95%。团队在 24 小时内合成 20 个抗菌环肽，其中先导化合物活性达到青霉素的 100 倍。
2. SuFEx 酰氟高浓度成环与选择性订书机化：JACS 2026（DOI: `10.1021/jacs.6c12217`）利用 SuFEx（六价硫氟交换）酰氟化学将环化反应浓度拉高至 100 mM，较传统工艺浓缩 20–100 倍，大幅压减溶剂消耗；配合 PMDA（均苯四甲酸二酐）实现赖氨酸（Lys）选择性订书机化（Stapling），拓展结构多样性。
3. 90°C 快速流式合成与 CycloPepper 渗透预测：在硬件端承接 MIT Pentelute 实验室 90°C 快速流式合成范式（将 18–22mer PMO 寡核苷酸合成周期从 1 周缩短至 3–3.5 小时），扩展为 70 通道自动化平台；在算法端，Nature Communications 2026（DOI: `10.1038/s41467-026-69441-w`）发布的 CycloPepper 模型基于 306 个同源统一口径的 2–14 残基环肽数据集训练，交叉验证准确率达 84%，并在 74 个前瞻性新环肽测试中取得 86% 的实验一致性。

- 高稀释溶剂消耗（>1,000 L/kg API）与非同源文献噪声 → 100 mM SuFEx 浓缩成环叠加 306 个统一口径环肽训练 CycloPepper → ==反应浓度提升 20–100 倍，74 个前瞻性新环肽取得 86% 实验一致性==

## 全球 AI+自动化化学同行对标
将肽为放入全球干湿闭环与自动化化学赛道观察，头部公司已分化出 CRO 服务盈利与重资产自主实验工厂两条商业路径：

| 对标机构 | 商业定位 | 披露财务、融资与产能基线 |
| --- | --- | --- |
| 晶泰控股（2228.HK） | AI+机器人药物发现与材料 CRO | FY2025 营收 8.03 亿元（+201%），首次盈利 1.35 亿元；2026 年发行 25 亿元可转债 |
| 英硅智能（3696.HK） | AI 制药与管线授权 | H1 2026 营收 \$1.063 亿（+280%），净利润 \$3,550 万 |
| Recursion（RXRX） | 自动化湿实验+表型组学制药 | Q3 2026 营收 \$1,860 万，现金储备支撑至 2028 年初；2025 年 5 月终止 REC-994 与 REC-2282 管线 |
| Chemify | χDL 化学编程语言+自动化工厂 | 完成 \$50M B 轮并获 £22M 资助，在格拉斯哥建设 £89.9M 的 Chemifarm |
| Lila Sciences | AI 自主科学实验室 | 累计融资 \$550M，估值超 \$1.3B |
| Emerald Cloud Lab（ECL） | 远程自动化云实验室 | 累计融资超 \$150M，部署 200+ 台仪器与 SLL 控制语言 |

## 交叉核查与口径边界
本工作台核查确认：肽为生物工商登记、2026-11 天使轮投资方与三篇 JACS/Nature Communications 论文 DOI 均已核实，当前技术体系适用范围集中在酰胺键、亚磷酰胺及大环化反应，尚无法覆盖广谱小分子全合成反应库，且公司确切融资额、估值、付费药企客户名单与单分子合成定价均未公开。本工作台推断，Recursion 终止多条早期管线的教训表明，合成通量提升与分子筛查加速只能压缩临床前试错成本，无法直接等同于临床终点疗效与成药成功率。

---

## 原文摘录与一手信源存证

> 近日，杭州肽为生物科技有限公司（简称“肽为生物”）完成数千万元天使轮融资，由风物资本领投，上海天使会联合投资与添宥投资跟投。此前，肽为生物获得道生资本数百万元种子轮投资。此次融资将用于AI自驱动实验室建设、技术平台完善及团队扩充。
> — 原文摘录，文字段落 1；证据 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02-excerpt-1@1`

> 肽为生物依托浙江大学李承喜团队在多肽、环肽及核酸等领域的科研积累，以复杂生物大分子的AI智能设计与自动化合成为核心， 定位于第四代AI制药研发平台。
> — 原文摘录，文字段落 2；证据 `digest-material-88479e97d1b29fe883a9f45621b0f78defe14f305692c92afca2f05a05570f02-excerpt-2@1`

一手材料：

- Peptway (杭州肽为生物) & Prof. Chengxi Li Primary Verification Dossier: JACS CycloBot/DAN Linker (10.1021/jacs.5c16902), Nat. Commun. CycloPepper (10.1038/s41467-026-69441-w), SuFEx 100mM Macrocyclization & Global AI Pharma Synthesis Benchmark · Journal of the American Chemical Society / Nature Communications / 浙江大学李承喜团队与肽为生物工商专利一手核查档案 · [原站](https://doi.org/10.1021/jacs.5c16902) · [主体档案：Chemify](../entities/companies/Chemify.md) / [主体档案：Emerald Cloud Lab](../entities/companies/Emerald%20Cloud%20Lab.md) / [主体档案：Lila Sciences](../entities/companies/Lila%20Sciences.md) · [本地原件](../../../raw/189025d00869c39a404ddcabb4adeff89ff4ded466085235e77c6f31b82fa2aa)
  材料版本 `digest-material-189025d00869c39a404ddcabb4adeff89ff4ded466085235e77c6f31b82fa2aa@1`；获取方式 `notebooklm_indexed_text`。
  > ### 1.1 Industrial and Commercial Registration (工商登记核验) - Full Legal Name: 杭州肽为生物科技有限公司 (Hangzhou Peptway Biotechnology Co., Ltd. — 原文提取
  > ### 1.2 Financing History & Investors (融资口径核验) - Seed Round (2024–2025): Multi-million RMB (数百万元人民币) invested by Daocin Capital (道生资本 / 杭州道昇投资), founded in 2015 by Vipshop co-founder Wu Bin (吴彬). — 原文提取

归属与范围：触发线索为36氪Pro旗下「暗涌Waves」融资专访（作者：刘旌），一手核查锚定浙江大学李承喜教授主页、JACS（10.1021/jacs.5c16902、10.1021/jacs.6c12217、10.1021/jacs.6c09909）与Nature Communications（10.1038/s41467-026-69441-w、10.1038/s41467-021-24598-4）同行评审论文、中国发明专利CN202410573195.2及国家企业信用信息公示系统工商登记。

来源缺口：

- `not_disclosed`：肽为生物（Peptway）数千万元天使轮与数百万元种子轮的精确到万元融资金额、投后估值，以及已签约药企/高校客户名单与70通道CycloBot商业化单台售价尚未公开披露。

[返回赛道总览](../赛道总览.md#digest-88479e97d1b29fe8) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
