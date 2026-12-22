---
title: "NuvaCore 拟完成逾 2 亿美元 A 轮（估值超 22 亿美元）：前苹果 CPU 架构师押注 AI Agent 顺序计算"
type: blog_digest
sector: "分布式计算"
source: "NuvaCore · Sequoia Capital · TechCrunch"
published_at: "2026-12-01"
raw_sha256: "bd0a09c1130e8bc159470931a8c31be9672408addf4fe19a71a23f835f643ed8"
material_version: "digest-material-bd0a09c1130e8bc159470931a8c31be9672408addf4fe19a71a23f835f643ed8@1"
origin_url: "https://nuvacore.ai/news/nuvacore-to-raise-over-200-million-to-redefine-cpu-performance-for-the-ai-era"
trigger_source: "有新Newin"
trigger_url: "https://mp.weixin.qq.com/s/YCSFGyI5zLl0Skg7gbwjJQ"
trigger_title: "前苹果首席CPU架构师获Coatue两亿美元领投，押注AI数据中心CPU"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.8168
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "press"
---

<a id="digest-bd0a09c1130e8bc1"></a>
# NuvaCore 拟完成逾 2 亿美元 A 轮（估值超 22 亿美元）：前苹果 CPU 架构师押注 AI Agent 顺序计算

2026-12-01 · NuvaCore · Sequoia Capital · TechCrunch · 有来源缺口

[本地原件归档](../../../raw/bd0a09c1130e8bc159470931a8c31be9672408addf4fe19a71a23f835f643ed8) · 固定材料版本 `digest-material-bd0a09c1130e8bc159470931a8c31be9672408addf4fe19a71a23f835f643ed8@1` · [一手原站](https://nuvacore.ai/news/nuvacore-to-raise-over-200-million-to-redefine-cpu-performance-for-the-ai-era) · [触发线索（有新Newin）](https://mp.weixin.qq.com/s/YCSFGyI5zLl0Skg7gbwjJQ)

## 观点
- 观点：==NuvaCore 在尚无硅片与流片计划的极早期阶段锁定超 \$2.2B 目标估值，定价锚点在于 AI Agent 触发的顺序计算短缺叙事==与原 Nuvia 创始班底的执行溢价。
- 定义：由前 Apple 首席 CPU 架构师 Gerard Williams III 等人于 2026 年初创立的数据中心通用 CPU 公司，采用 Core First 路径与 WarpCore 微架构，面向 AI Agent 与推理负载提供高能效处理器。
- 背景与归属：依据 NuvaCore 2026-11-30 A 轮公告、种子轮领投方 Sequoia Capital 专栏及 TechCrunch 报道整理，属融资与招聘语境下的第一人称披露，Arm 既拟战略参投又存在生态竞合。

## 旧范式痛点与工程基线对照
大模型训练与基础生成高度依赖 GPU 并行算力，但 Sequoia Capital 专栏指出，登纳德缩放定律终结后，通用处理器的顺序计算演进长期放缓，既有数据中心 CPU 仍围绕人类交互尺度设计。当负载从单次对话转向大规模 AI Agent 持续运行时，数百万至数万亿级 Agent 需要连续执行规划、工具调用、网页检索、代码运行、数据库查询与多 Agent 协同，呈现出强顺序性与高并发控制流特征。传统通用 CPU 难以为这类密集控制流提供足够的能效与吞吐，而 Etched、d-Matrix 等专用 AI 推理芯片押注特定模型或算子路径，难以直接承接通用系统调度与异构工具链的顺序执行需求。

## Core First 与 WarpCore 架构定位
面对 GPU 并行算力与传统 CPU 之间的结构性缺口，NuvaCore 提出 Core First（核心优先）设计路线：从单核微架构起步，优先优化单核性能、每瓦性能与硅片面积效率，并将其下一代核心技术命名为 WarpCore。CEO Gerard Williams 判断，随着更多 AI 推理负载迁回通用处理器，数据中心对 CPU 的需求最终可能超过 GPU。公司计划在数年内推出首款数据中心芯片，直面 Intel 与 Arm 既有通用数据中心阵营竞争。由于 Core First 要求单核微架构、功能验证、物理设计与系统软件在极早期深度耦合，公司成立后迅速围绕这四条主线搭建全栈研发团队。

## 融资班底与赛道横向对比
NuvaCore 在极早期锁定高估值的核心支撑在于创始班底的过往履历。三位核心创始人均为资深芯片架构师：CEO Gerard Williams III 曾主导 Apple A7 与 M1 处理器核心设计，后联合创立 Nuvia 并于 2021 年以 \$1.4B 出售给 Qualcomm；John Bruno 曾任 ATI、AMD、Apple 与 Google 系统架构师；Ram Srinivasan 曾在 Intel、Apple 与 Qualcomm 任职。

资本与团队扩张节奏同样罕见。公司由 Sequoia Capital（合伙人 Konstantine Buhler 署名披露）直接孵化并领投种子轮；2026 年 11 月 30 日，NuvaCore 公告正敲定由 Coatue 领投、Arm 拟战略参投的逾 \$200M A 轮融资，交割后目标估值超 \$2.2B，Coatue 联合创始人 Thomas Laffont 拟出任董事。成立仅 8 个月，公司已在加州 Santa Clara 总部及 Austin 等 4 地组建约 140 人团队，覆盖架构、验证、物理设计与系统软件。

| 对比对象 | 定位与技术路线 | 披露估值与融资 | 阶段与主要边界 |
| --- | --- | --- | --- |
| NuvaCore | AI 数据中心与 Agent 顺序计算通用 CPU（WarpCore） | A 轮逾 \$200M，目标估值超 \$2.2B（Coatue 领投） | 8 个月约 140 人，极早期设计阶段；缺制程、基准与客户承诺 |
| Etched | 专用 AI 推理芯片 | 最近一轮估值 \$21B（TechCrunch 引述） | 尚未量产即获巨额融资，押注特定模型/算子路径 |
| d-Matrix | 专用 AI 推理加速卡与系统 | 传闻按 \$5B 估值融资（TechCrunch 引述） | 面临 GPU 与云厂自研方案竞争 |
| Intel / Arm | 既有通用数据中心 CPU 巨头 | 成熟市场领导者 | 完整量产与软件生态；Arm 同时拟战略参投 NuvaCore |

## 工程边界与可复现条件
目前 NuvaCore 仍处于极早期架构设计阶段，公开披露仅给出数年内推出首款芯片的宽泛窗口，尚未公布流片时间表、代工厂与制程节点、WarpCore 仿真或 SPEC 实测基准、指令集授权条款及具名云厂订单。此外，Arm 既拟战略参投又在数据中心通用 CPU 赛道与 NuvaCore 存在生态竞合，后续授权与协同条款尚不明朗。外部观察者若要独立验证 Core First 与 WarpCore 的实际每瓦性能增益，需待公司公开微架构细节、标准基准对照及量产客户导入进展。

## 交叉核查与口径边界
本工作台核查显示，NuvaCore 2026-11-30 官方公告将逾 \$200M 融资、Arm 参投、Thomas Laffont 任董事及超 \$2.2B 估值表述为正待交割敲定（finalizing / upon closing），TechCrunch 则简写为已完成，两处口径存在时态差异。公司目前缺流片计划、代工厂/制程、WarpCore 仿真或 SPEC 实测基准、指令集授权条款及具名云厂订单，且 Bloomberg 40 分钟专访缺完整逐字稿。本工作台推断，超 \$2.2B 估值主要体现资本对原 Nuvia 班底执行溢价与 AI Agent 顺序计算长期叙事的提前定价，尚缺乏可独立复核的硅片工程实证。

---

## 原文摘录与一手信源存证

> 今年 11 月，Bloomberg 的 Mark Gurman 问 Gerard Williams III，离开苹果后第一次做芯片公司，有哪些事是他过去做工程师时没做过的。Williams 当时列举了几件：找钱、签芯片设计软件协议、招人，再让这些人围绕同一个产品目标工作。
> — 原文摘录，文字段落 1；证据 `digest-material-bd0a09c1130e8bc159470931a8c31be9672408addf4fe19a71a23f835f643ed8-excerpt-1@1`

> 11 月，Gerard Williams III 在 Bloomberg 的访谈里回忆，离开苹果后第一次做芯片公司，他发现工程图纸之外还有一长串事要做：融资、签芯片设计软件协议、招人，再让不同专业的工程师围绕同一款产品工作。2019 年，他离开苹果创办 Nuvia；不到两年后，高通宣布以约 14 亿美元收购这家公司。如今，Williams 又在搭一支芯片团队，这次的目标是为 AI 数据中心做通用 CPU。
> — 原文摘录，文字段落 2；证据 `digest-material-bd0a09c1130e8bc159470931a8c31be9672408addf4fe19a71a23f835f643ed8-excerpt-2@1`

一手材料：

- NUVACORE to Raise Over \$200 Million to Redefine CPU Performance for the AI Era · NuvaCore · [原站](https://nuvacore.ai/news/nuvacore-to-raise-over-200-million-to-redefine-cpu-performance-for-the-ai-era) · [主体档案：NuvaCore](../entities/companies/NuvaCore.md) / [主体档案：Coatue Management](../entities/funds/Coatue%20Management.md) · [本地原件](../../../raw/904b2e5528bbc211d39299101f68a289351c16c66f84074d9e44f04f72f650e8)
  材料版本 `digest-material-904b2e5528bbc211d39299101f68a289351c16c66f84074d9e44f04f72f650e8@1`；获取方式 `http_full_text`。
  > SANTA CLARA, California — November 30, 2026 — NUVACORE today announced it is finalizing a Series A financing round of more than \$200 million to accelerate the development of its next-generation CPU technology for AI data centers. — 原文提取
  > The proposed financing builds on NUVACORE's seed round led by Sequoia Capital and will support the company's Core First approach: prioritizing breakthrough CPU core performance and efficiency. — 原文提取
- Leadership · NUVACORE · NuvaCore · [原站](https://nuvacore.ai/leadership) · [主体档案：NuvaCore](../entities/companies/NuvaCore.md) · [本地原件](../../../raw/74b8a126e430c85a8f59486b7960eaf753ec4689e0cc1e1cd03fe10042e3f212)
  材料版本 `digest-material-74b8a126e430c85a8f59486b7960eaf753ec4689e0cc1e1cd03fe10042e3f212@1`；获取方式 `http_full_text`。
  > NUVACORE brings together exceptional engineers and experienced leaders from across the semiconductor and computing industries. — 原文提取
  > “We know what it takes to build world-class CPUs because this team has done it across generations of products and platforms. — 原文提取
- Partnering With Nuvacore: The CPU for the AI Era · Sequoia Capital · [原站](https://sequoiacap.com/article/partnering-with-nuvacore-the-cpu-for-the-ai-era) · [主体档案：Sequoia Capital](../entities/funds/Sequoia%20Capital.md) · [本地原件](../../../raw/27b074b713c234ea2dd289e41d5cb17dd0b127ef9277a71c142a90984a535532)
  材料版本 `digest-material-27b074b713c234ea2dd289e41d5cb17dd0b127ef9277a71c142a90984a535532@1`；获取方式 `http_full_text`。
  > Gerard, John and Ram are rebuilding sequential compute for the age of AI agents. — 原文提取
  > Electronic computation has been changing the world for 80 years. What's different now is that it has become highly generative. — 原文提取
- Next-gen CPU startup Nuvacore hits \$2.2B valuation · TechCrunch · [原站](https://techcrunch.com/2026/11/30/next-gen-cpu-startup-nuvacore-hits-2-2b-valuation/) · [主体档案：TechCrunch](../entities/labs/TechCrunch.md) · [本地原件](../../../raw/88acbd5d9c39cb83fa43f09251756f7d08e163269de621b27001311e8369acdb)
  材料版本 `digest-material-88acbd5d9c39cb83fa43f09251756f7d08e163269de621b27001311e8369acdb@1`；获取方式 `http_full_text`。
  > Chip startup Nuvacore, co-founded by former Apple engineers, has raised more than \$200 million in a Series A round, led by Coatue, that values the company above \$2.2 billion. — 原文提取
  > The startup was founded just eight months ago by Gerard Williams, John Bruno, and Ram Srinivasan, who sold their previous startup, Nuvia, to Qualcomm for \$1.4 billion in 2021. — 原文提取
- Weekend Listen: Apple’s Former Chief Chip Architect on the AI Chip Race · Bloomberg · [原站](https://podcasts.apple.com/gb/podcast/weekend-listen-apples-former-chief-chip-architect-on/id1611767434?i=1000801895131) · [主体档案：Bloomberg](../entities/labs/Bloomberg.md) · [本地原件](../../../raw/5dbb9d8b8206d3a8d2043144bec608f200b6592bfabd278739f2ccc226820c39)
  材料版本 `digest-material-5dbb9d8b8206d3a8d2043144bec608f200b6592bfabd278739f2ccc226820c39@1`；获取方式 `http_full_text`。
  > In this special episode of Power On, Bloomberg’s Mark Gurman sits down with Gerard Williams III, the former Apple chief CPU architect who helped develop the company’s groundbreaking A7 and M1 processors before founding Nuvia, which was acquired by Qualcomm. — 原文提取
  > See omnystudio.com/listener for privacy information. — 原文提取

归属与范围：已穿透 NuvaCore 官方系列公告与管理层页面、Sequoia Capital 合伙人 Konstantine Buhler 投资专栏、TechCrunch 专访及 Apple Podcasts 平台上的 Bloomberg Tech / Power On 节目元数据（Mark Gurman 专访 Gerard Williams III），并交叉比对本工作台既有 Qualcomm / Nuvia（\$1.4B 收购及 Oryon CPU）实体档案。Bloomberg 音频完整逐字稿与付费全文暂无法直读，NuvaCore 芯片制程、代工方、指令集细节、跑分实测及流片时间表等未披露字段已按 unavailable / not\_disclosed 诚实记录。

来源缺口：

- `unavailable`：Bloomberg Tech / Power On 2026-11-14 专访（40 分钟音频）及 Bloomberg 付费原文尚未提供可抓取的完整逐字稿，Gerard Williams III 关于首次离开苹果后筹资、签 EDA 协议等细节仅核对到节目摘要及触发稿转述。 [线索](https://podcasts.apple.com/gb/podcast/weekend-listen-apples-former-chief-chip-architect-on/id1611767434?i=1000801895131)
- `not_disclosed`：NuvaCore 首款芯片目前处于早期设计阶段（very early in chip design phase），官方未披露具体晶圆代工厂（Foundry）、制程节点、WarpCore 微架构实物/仿真基准测试（SPEC CPU / Geekbench）、最终指令集授权细节、计算芯粒与整颗处理器 SKU 的交付取舍及流片（tape-out）时间表。
- `not_disclosed`：本次逾 2 亿美元 A 轮融资（Coatue 领投、Arm 拟战略参投、目标估值超 22 亿美元）尚处于敲定交割阶段，Arm 的具体出资额、与 NuvaCore 的技术合作条款以及是否存在任何具名云厂商采购承诺均未公开披露。

[返回赛道总览](../赛道总览.md#digest-bd0a09c1130e8bc1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
