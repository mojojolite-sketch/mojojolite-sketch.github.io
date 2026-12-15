---
title: "Discovery Loop 获 12 亿美元种子轮：Jeff Dean 团队自研四件套基建与自动实验循环复盘（附 SEC Form D 核查）"
type: blog_digest
sector: "AI训练与数据"
source: "Discovery Loop · Radical Ventures · SEC Form D"
published_at: "2026-12-03"
raw_sha256: "fe6841543059ad2f4f2cce738fcb2b998703a92ac1446b03911fc2b49dcd63b6"
material_version: "digest-material-fe6841543059ad2f4f2cce738fcb2b998703a92ac1446b03911fc2b49dcd63b6@1"
origin_url: "https://www.discoveryloop.com/blog/our-seed-round/"
trigger_source: "AI How"
trigger_url: "https://mp.weixin.qq.com/s/ok46fhKDCrYhFwvSiFeWyQ"
trigger_title: "Open AI早期支持者投了一个新项目，领投方称：这将是未来全球估值最高的公司"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "自进化、对齐与研判"
topic_confidence: 0.8414
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "sec"
stack_claims: [{"layer_id": "alignment_self_improvement", "pattern_id": "recursive_self_improvement", "system": "Discovery Loop 自研环内基础设施与自动实验循环", "entity": "Discovery Loop", "mechanism": "从零自建可扩展版本控制、分布式文件系统、集群调度器与协作编码执行框架，使 AI 智能体得以直接修改基础设施、模型与实验代码并自动闭环迭代", "metric_or_tradeoff": "43 人团队已运行超 5,000 轮自动改进循环，官方口径人均产出至少为外部观察水平的 10 倍；尚未公开商业产品或独立基准验证", "source_url": "https://www.discoveryloop.com/blog/our-seed-round/"}]
---

<a id="digest-fe6841543059ad2f"></a>
# Discovery Loop 获 12 亿美元种子轮：Jeff Dean 团队自研四件套基建与自动实验循环复盘（附 SEC Form D 核查）

2026-12-03 · Discovery Loop · Radical Ventures · SEC Form D · 有来源缺口

[本地原件归档](../../../raw/fe6841543059ad2f4f2cce738fcb2b998703a92ac1446b03911fc2b49dcd63b6) · 固定材料版本 `digest-material-fe6841543059ad2f4f2cce738fcb2b998703a92ac1446b03911fc2b49dcd63b6@1` · [一手原站](https://www.discoveryloop.com/blog/our-seed-round/) · [触发线索（AI How）](https://mp.weixin.qq.com/s/ok46fhKDCrYhFwvSiFeWyQ)

## 观点

- 观点：Discovery Loop 的 12 亿美元种子轮押注「将版本控制、文件系统与调度器全部纳入 AI 可改写闭环」，但 10 倍产出与 5,000 轮循环仍缺第三方基准验证。
- 定义：由前 Google 首席科学家 Jeff Dean 等四人创立的美国公共利益公司（加州山景城），以自研分布式基建与前沿模型自动化假设、编码、评估与迭代的完整实验循环。
- 背景与归属：依据 Discovery Loop 创立与融资公告、领投方 Radical Ventures 备忘录及 SEC EDGAR Form D 备案整理；技术效率数据属创始与领投方自述，未经过独立评测。

<!-- primary-visual-gallery:begin -->
![原站图表 · Pitch deck slide, “Common Cycle in many Disciplines”: the universal loop of science and…](assets/auto_web_fe684154_fig1.webp)
![原站图表 · Pitch deck slide, “Mission: Automate ML, science, and engineering for impactful problems…](assets/auto_web_fe684154_fig2.webp)
![原站图表 · Pitch deck slide, “Strong Expertise in AI and Systems”: Google Scholar lists of the most…](assets/auto_web_fe684154_fig3.webp)
![原站图表 · Pitch deck slide, “Co-Founders: Jeff Dean, Sanjay Ghemawat, Quoc Le, and Oriol Vinyals”…](assets/auto_web_fe684154_fig4.webp)
![原站图表 · Pitch deck slide on the co-founders' management and team-building experience, including…](assets/auto_web_fe684154_fig5.webp)
<!-- primary-visual-gallery:end -->

## 自研四件套基建与「环内递归改进」路线

Discovery Loop 确立了三段递进路线：第一步聚焦自动化机器学习研究与工程本身（Start with Machine Learning）；第二步以自己为首位客户（Act as Our Own First Customer），用自动 ML 能力持续优化自身技术栈；第三步才向外扩展至医药、材料、清洁能源等美国国家工程院（NAE）14 项大挑战。

创立最初几天，团队绕开 GitHub、云对象存储与 Kubernetes 等现成开源/商业组件，从零自建四套底层基建：可扩展版本控制系统、分布式文件系统、集群调度器与围绕协作组织的编码执行框架（coding harness）。Jeff Dean 的工程逻辑在于闭环控制权——只有掌握实验与代码变更的编写、调度与执行全链路，智能体才能依据实验观测直接改写模型组件、底层基建与子问题，避免外部工具接口黑盒卡断递归自我改进（RSI）反馈环。截至 2026-12-02，这套系统已运行超 5,000 轮自动改进循环，官方称多项指标下人均产出至少为外部观察水平的 10 倍，并已向少数企业分享早期结果。

## 全栈创始班底与 43 人高密度漏斗

四位联合创始人 Jeff Dean（CEO）、Sanjay Ghemawat、Quoc Le 与 Oriol Vinyals 于 2026-08-05 离开 Google 与 Google DeepMind 后联手创立公司，共事跨度达 14 至 30 年，覆盖计算机科学被引最高的 3 位 AI 研究者与 2 位分布式系统研究者。其历史主导体系横跨 GFS、MapReduce、BigTable、Spanner、TPU 与 seq2seq、AutoML、神经架构搜索、思维链推理、MoE 及 Gemini；2014 年 seq2seq 论文三位作者中，Quoc Le 与 Oriol Vinyals 创办 Discovery Loop，Ilya Sutskever 创办 Safe Superintelligence（SSI）。

创立后 24 小时内公司收到数千份申请，在未租定正式办公室前完成 400 余场线下咖啡馆面试，最终组建 43 人创始团队（含 3 位 ACM Prize in Computing 得主与多位 IOI 奖牌得主）。按 12 亿美元种子轮折算，账面人均融资约 \$2,791 万美元，试图以无历史包袱的小团队配齐算力，跑出匹配大型实验室的实验吞吐。

## 12 亿美元资本结构与 SEC Form D 实证穿透

2026-12-02 公告的 \$1.2B 超额认购种子轮由 Radical Ventures 与 Khosla Ventures 联合领投，Lightspeed、Kleiner Perkins、Doerr Capital 与老东家 Alphabet 参投，另有超 200 位个人天使（含 Geoffrey Hinton、Yann LeCun、John Hennessy、Vint Cerf、Jennifer Doudna、Fei-Fei Li、Raquel Urtasun）。

本工作台穿透 SEC EDGAR 核实，虽暂未见主轮机构融资独立 Form D，但定位到两支与 Discovery Loop Inc.（加州山景城 625 Ellis Street，Jeff Dean 任 Manager 签署）直接关联的 2026-11-13 Form D 个人合投 SPV：DLFF 26A（CIK 0002158961，139 名合格购买人）募满 \$22,964,980；DLFF 26B（CIK 0002158964，79 名合格投资者）募满 \$5,516,000。两支 SPV 合计募资 \$28,480,980、覆盖 218 名个人投资者，与官方超 200 位个人天使口径精准吻合。

| 对比维度 | Discovery Loop | Safe Superintelligence (SSI) | 前沿商业实验室内部实测（Anthropic / OpenAI） |
| --- | --- | --- | --- |
| 种子轮/资本底座 | \$1.2B 种子轮（估值未披露，43 人） | \$1.0B 种子轮（2024 年） | 千亿美元级估值与商业营收支撑 |
| 技术路线 | 自研四件套基建 + 超 5,000 轮自动循环 | 直通安全超级智能，不设近期产品 | 编码代理嵌入既有研发流水线（Claude / Codex） |
| 公开实证与瓶颈 | 自述人均产出 >=10x；零公开模型基准 | 极低透明度，零公开基准 | Anthropic AL5 全自主为 0%；OpenAI Token 增 124x 仅换实验 1.6x |

## 交叉核查与口径边界

本工作台核查显示，公司未公开本轮估值、算力协议规模、商业形态及单轮循环收敛率，FT 报道中关于董事会席位与「全球最高估值」表述受付费墙限制未予采信。对照站内实测，前沿实验室在底层栈写入成功率仅约 25% 且存在 Token 收益递减，Discovery Loop 在 ML 数字化闭环外迁移至医药与材料等物理科学域时，还将面临湿实验墙钟时间与仿真保真度硬约束。

---

## 原文摘录与一手信源存证

> 12月2日（美东时间，周三），前谷歌首席科学家、Google Brain 联合创始人 Jeff Dean 宣布：其创办仅四个月的 AI 公司 Discovery Loop 完成 12 亿美元种子轮融资。
> — 原文摘录，文字段落 1；证据 `digest-material-fe6841543059ad2f4f2cce738fcb2b998703a92ac1446b03911fc2b49dcd63b6-excerpt-1@2`

> 由 Radical Ventures 与 Khosla Ventures 领投，Lightspeed、Kleiner Perkins、Doerr Capital 跟投，老东家 Alphabet 亦参投；Geoffrey Hinton、Yann LeCun、李飞飞、Jennifer Doudna、John Hennessy、Vint Cerf 等 200 余位个人投资者以天使身份参与。
> — 原文摘录，文字段落 2；证据 `digest-material-fe6841543059ad2f4f2cce738fcb2b998703a92ac1446b03911fc2b49dcd63b6-excerpt-2@2`

一手材料：

- Our Seed Round — Discovery Loop · Discovery Loop (Jeff Dean) · [原站](https://www.discoveryloop.com/blog/our-seed-round/) · [主体档案：Discovery Loop](../entities/companies/Discovery%20Loop.md) · [本地原件](../../../raw/1154809016508c58f7539bf74475600856431e63c094b167d4c44ea775fd708a)
  材料版本 `digest-material-1154809016508c58f7539bf74475600856431e63c094b167d4c44ea775fd708a@1`；获取方式 `http_full_text`。
  > In August, Sanjay, Oriol, Quoc and I founded Discovery Loop (discoveryloop.com). We started the company with one goal in mind: to build AI that can solve important problems in machine learning, science and engineering. — 原文提取
  > A lot has happened in the three months since we launched the company and we have some important updates to share. — 原文提取
- Announcing Discovery Loop — Discovery Loop · Discovery Loop (Jeff Dean) · [原站](https://www.discoveryloop.com/blog/announcing-discovery-loop/) · [主体档案：Discovery Loop](../entities/companies/Discovery%20Loop.md) · [本地原件](../../../raw/9ca23e158921a75909365d46a1a1f37f540ee4645dbf2718233f4287153a0ea9)
  材料版本 `digest-material-9ca23e158921a75909365d46a1a1f37f540ee4645dbf2718233f4287153a0ea9@1`；获取方式 `http_full_text`。
  > I am very excited to announce that, along with my longtime friends and collaborators Sanjay Ghemawat, Quoc Le, and Oriol Vinyals, we are founding Discovery Loop, a Public Benefit Corporation whose mission is to automate machine learning, science, and engineering to accelerate discoveries and progress. — 原文提取
  > Our general approach is to automate the experimental loop. We think this approach is broadly applicable across many different fields of science and engineering. — 原文提取
- Discovery Loop — Continuous Exploration · Discovery Loop · [原站](https://www.discoveryloop.com/) · [主体档案：Discovery Loop](../entities/companies/Discovery%20Loop.md) · [本地原件](../../../raw/b1e77572d8d31a103a4ac0e497f1d89720f453201f8d4ffcfdc62cace704b2a9)
  材料版本 `digest-material-b1e77572d8d31a103a4ac0e497f1d89720f453201f8d4ffcfdc62cace704b2a9@1`；获取方式 `http_full_text`。
  > Automating discovery to accelerate science and engineering for the world. — 原文提取
  > The scientific method is one of the greatest tools humanity has ever devised, yet execution entails repetitive experimental loops that are hard to scale with today's manual efforts: you propose an experiment, implement and run it, examine the results, then iterate to refine your approach. — 原文提取
- Our Investment in Discovery Loop · Radical Ventures (Jordan Jacobs · Aaron Rosenberg) · [原站](https://radical.vc/articles/our-investment-in-discovery-loop/) · [主体档案：Radical Ventures](../entities/funds/Radical%20Ventures.md) · [本地原件](../../../raw/e0e1460763f86e64d4946421f899578e0df164a6cbfe56fe993794ebf5d9e4ee)
  材料版本 `digest-material-e0e1460763f86e64d4946421f899578e0df164a6cbfe56fe993794ebf5d9e4ee@1`；获取方式 `http_full_text`。
  > Radical Ventures is co-leading an investment in Discovery Loop, a public benefit company founded by AI research pioneers Jeff Dean, Sanjay Ghemawat, Quoc Le, and Oriol Vinyals. — 原文提取
  > Our founding thesis has long held that AI will not only replace conventional software but also unlock breakthroughs across science and engineering. — 原文提取
- Jeff Dean's new startup Discovery Loop raises whopping \$1.2B seed · TechCrunch (Julie Bort) · [原站](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [本地原件](../../../raw/673967255caafb9ed89600b0fce92e1b05482a2c0cbca444f841d02a0ca18a3e)
  材料版本 `digest-material-673967255caafb9ed89600b0fce92e1b05482a2c0cbca444f841d02a0ca18a3e@1`；获取方式 `http_full_text`。
  > Google’s famed former chief scientist Jeff Dean shocked Silicon Valley in August when he left the search giant and launched a startup with a handful of other top researchers. — 原文提取
  > The round was led by Radical Ventures and Khosla Ventures. — 原文提取
- SEC Form D: DLFF 26A a Series of CGF2026 LLC (CIK 0002158961) · Discovery Loop Inc. (SEC Form D) · [原站](https://www.sec.gov/Archives/edgar/data/2158961/000215896126000001/primary_doc.xml) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/eec1223c799eeb5947247d97be16c4ba9ac20499143a68145151509826d4b7e2)
  材料版本 `digest-material-eec1223c799eeb5947247d97be16c4ba9ac20499143a68145151509826d4b7e2@1`；获取方式 `sec_edgar_form_d`。
  > Use of Proceeds Clarification: This amount represents a cost to cover fund organizational and operating expenses. — 原文提取
- SEC Form D: DLFF 26B a Series of CGF2026 LLC (CIK 0002158964) · Discovery Loop Inc. (SEC Form D) · [原站](https://www.sec.gov/Archives/edgar/data/2158964/000215896426000001/primary_doc.xml) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/0839631e844e6a55d499cc9a1695c1799aa913f9cd66adfd45f2e8efa733261a)
  材料版本 `digest-material-0839631e844e6a55d499cc9a1695c1799aa913f9cd66adfd45f2e8efa733261a@1`；获取方式 `sec_edgar_form_d`。
  > Use of Proceeds Clarification: This amount represents a cost to cover fund organizational and operating expenses. — 原文提取

归属与范围：核心事实源自 Discovery Loop 官网博客（2026-12-02 种子轮公告与 2026-08-05 创立公告）、官网方法页、领投方 Radical Ventures 投资备忘录、TechCrunch 报道及 SEC EDGAR 两份关联 SPV Form D 备案文件（DLFF 26A 与 DLFF 26B）；FT 原报道受付费墙阻断且官方未披露估值与主轮机构 Form D，均已计入缺口。

来源缺口：

- `not_disclosed`：Discovery Loop 2026-12-02 官方种子轮公告未披露本轮投后估值、资金使用明细、算力合作额度、早期共享结果的合作企业名单、商业化收费形态以及任何自研模型或自动化实验循环的公开基准测试分数；SEC EDGAR 亦未检索到 Discovery Loop Inc. 主轮机构融资的独立 Form D 备案（当前仅见两支关联个人投资者 SPV DLFF 26A/26B 合计 2,848.10 万美元备案） [线索](https://www.discoveryloop.com/blog/our-seed-round/)
- `unavailable`：Financial Times 首发报道及部分外部转载提及 Jordan Jacobs 入驻董事会、Vinod Khosla 担任董事会观察员、知情人士否认 500 亿美元估值传闻，以及某位投资人预测其有望成为「全球估值最高的公司」，受 FT 严格付费墙限制且 Khosla Ventures 官网未发布对应公告，该引语的原始受访上下文与具体归属未获直接原文校验 [线索](https://www.discoveryloop.com/blog/our-seed-round/)

[返回赛道总览](../赛道总览.md#digest-fe6841543059ad2f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
