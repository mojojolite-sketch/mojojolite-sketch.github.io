---
title: "Skild AI 联创 Abhinav Gupta：机器人模型公司为何必须做全栈垂直整合"
type: blog_digest
sector: "具身智能"
source: "South Park Commons (Abhinav Gupta · Skild AI)"
published_at: "2026-12-17"
raw_sha256: "5f92322ec9bf0ea51226e83c3bcda5eb38f31405bd4ab239fe8d53ba69b41d08"
material_version: "digest-material-5f92322ec9bf0ea51226e83c3bcda5eb38f31405bd4ab239fe8d53ba69b41d08@1"
origin_url: "https://www.youtube.com/watch?v=SjRiS7S41HY"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/rr-cJwIRxHk6bszmQVDD5w"
trigger_title: "Skild AI联创：机器人模型公司必须做全栈，只有亲自跑产线才能拿到长尾数据、压低部署成本"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Skild AI S1 + 全栈部署运营体系", "entity": "Skild AI", "mechanism": "自建呼叫中心、24 小时分级支持/维修与超千名合同工负责现场部署与长尾故障回收，S1 采用人类视频+仿真+真实数据联合训练并以视频提示实现少样本上下文微调", "metric_or_tradeoff": "模型容忍约 2 cm 偏差即可省去刚性传送带，S1 约 3 小时微调数据可在一天内接手人工工序；换任务仍需微调，家用通用机器人仍未到商业可行阶段", "source_url": "https://www.youtube.com/watch?v=SjRiS7S41HY"}]
---

<a id="digest-5f92322ec9bf0ea5"></a>
# Skild AI 联创 Abhinav Gupta：机器人模型公司为何必须做全栈垂直整合

2026-12-17 · South Park Commons (Abhinav Gupta · Skild AI) · 有来源缺口

[本地原件归档](../../../raw/5f92322ec9bf0ea51226e83c3bcda5eb38f31405bd4ab239fe8d53ba69b41d08) · 固定材料版本 `digest-material-5f92322ec9bf0ea51226e83c3bcda5eb38f31405bd4ab239fe8d53ba69b41d08@1` · [一手原站](https://www.youtube.com/watch?v=SjRiS7S41HY) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/rr-cJwIRxHk6bszmQVDD5w)

## 观点

- 观点：Skild AI 放弃纯卖模型转向全栈垂直整合，==本质是用真实产线运维与跨行业长尾数据换取飞轮燃料==，最终再靠更低数据成本的大脑形成护城河。
- 定义：Abhinav Gupta（CMU 教授、Skild AI 联创）在 South Park Commons（主持人 Aditya Agarwal）的炉边对谈，复盘从学术实验室到 24/7 工厂交付的运营账与模型观。
- 背景与归属：South Park Commons 官方访谈（2026-12-17 上线），属创始人一手口述，具公司路线辩护立场。

## 主旨命题、机制定义与操作框架

这场对谈补上了另一位联创 Deepak Pathak“通用大脑”叙事的运营背面。Gupta 起初只想只做模型、让合作伙伴承担部署，但实操证明离开一线现场反馈与长尾故障，模型飞轮无法闭环：

- 学术与创立原点：Gupta 本科由计算机视觉起步，在 CMU 曾用 3,000 万无标注样本做 NEIL（Never Ending Image Learner）、在 Google 参与 3 亿张图像规模定律研究（呼应 ImageNet 之后的数据扩展路径）；2016 年借系主任经费购入 Baxter 切入真机深度学习（与 Lerrel Pinto 获最佳论文），随后组建 Facebook 匹兹堡 30 人机器人实验室。2022 年学术会议出现现场演示成为他判断创业时机的拐点。
- 初期融资与转折：2023 年红杉与 Lightspeed 领投种子轮，2024 年 1 月宇树（Unitree）发货首台人形机器人（Deepak 早期在 Facebook 促成采购）→ 仅微调 7 天即发回抗踢行走视频 → 同周末促成 Coatue 与 Lightspeed 的 A 轮意向。
- 为什么必须自建部署：合作部署创业公司急于拍演示视频融资，而 Skild 需要真部署 → ==从一分钟演示跨越到 24/7 运转，连 USB 摄像头断连（需考虑 GMSL 等工业接口）都能拖垮产线== → 团队最终自建呼叫中心、24 小时二/三线现场维修及 1,000 余名合同工，运营形态趋近特斯拉。

## 模型观、工业 ROI 与商业取舍

Gupta 明确反对外界强行划分“VLA 还是世界模型”，强调联合预测与实用主义数据混合：

| 议题 | Gupta 的一手判断 | 量化/案例锚点 | 能力与商业边界 |
| --- | --- | --- | --- |
| 模型范式 | VLA 与世界模型是人为划线，需要同时预测动作与世界变化 | S1 以视频提示表达人类意图，将提示视频与机器人动作配对训练 | 家用通用机器人经济账与模型能力均未就绪 |
| 数据配方 | 放弃“只用单一数据”洁癖，全用人类视频、仿真与真实数据 | 视频最丰富但缺力控；仿真可做 A/B 对照；真实部署抓长尾 | 具体数据配比与引入时机属未披露诀窍 |
| 工业破局 | 传统自动化率不足 15%，卡在柔性物体与刚性改线成本 | 线束（住友/丰田/特斯拉）难建模；英伟达部分工序因改设计快过自动化而不上设备 | 泛化容忍 2 cm 偏差即可省去传送带；S1 约 3 小时数据微调一天上线 |
| 跨行业策略 | 纯部署公司应在单行业复制上千次同一工序，模型公司必须跨行业 | 同时进入制造与仓储收集多样部署数据 | 若换任务仍需微调；英伟达案例免现场微调仅限相同任务 |
| 硬件与地缘 | 中国正把硬件做成标准品，但地缘政治为美国硬件留出空间 | 像 Astra 等通用模型虽能解题但速度太慢 | 机器人全栈创业同时要抢 AI、基建与硬件三类最难人才 |

- 护城河收束：即便纯部署公司在单一行业先占先机，若对手大脑用一半数据与一半成本就能完成同类任务，客户仍会替换；因此模型公司必须在边做全栈交付的同时持续压低数据与智能成本（“边开飞机边造飞机”）。
- 未披露财务边界：导语提及的 ARR 破 1 亿美元、14 亿美元 C 轮与收购 Zebra 机器人业务未在正文中展开账目细节，千名合同工成本与单工位回收期亦未披露；外部公开口径（待回查官方披露）另提截至 9 月 10 日累计确认收入 5,000 万 USD、付费客户超 60 家、RaaS 收取客户价值增量 60%–70%、移动 10% / 操作 90%。

---

## 原文摘录与一手信源存证

> Skild AI 联合创始人 Abhinav Gupta 在 South Park Commons 访谈中坦言，公司最初只想卖模型、把部署留给合作伙伴，真正走进工厂和仓库后，却不得不扛下模型、硬件稳定性与一线运维整条链路。为支撑机器人全天候运转，团队自建呼叫中心与 24 小时现场维修体系，并配备一千多名合同工负责部署与数据采集。
> — 原文摘录，文字段落 1；证据 `digest-material-5f92322ec9bf0ea51226e83c3bcda5eb38f31405bd4ab239fe8d53ba69b41d08-excerpt-1@1`

> 为什么重要： 此前，另一位联合创始人兼 CEO Deepak Pathak 拆解了 Skild 的跨本体大脑与数据飞轮；这场对谈里，Gupta 补上了硬币的另一面。当行业仍在比拼演示视频、争论模型公司能否只做“通用大脑”时，他摊开了真实产线的运营账：离开现场反馈与长尾故障，飞轮根本转不起来，模型公司也不得不走向类似特斯拉的垂直整合。
> — 原文摘录，文字段落 2；证据 `digest-material-5f92322ec9bf0ea51226e83c3bcda5eb38f31405bd4ab239fe8d53ba69b41d08-excerpt-2@1`

一手材料：

- Building a Robotics Company Is Harder Than You Think | Abhinav Gupta, Skild AI · South Park Commons · [原站](https://www.youtube.com/watch?v=SjRiS7S41HY) · [主体档案：Skild AI](../entities/companies/Skild%20AI.md) / [主体档案：South Park Commons](../entities/funds/South%20Park%20Commons.md) · [本地原件](../../../raw/a472766b05b5bab814f88116d1d7c55f3711ad47951626d3ce643cab170abd47)
  材料版本 `digest-material-a472766b05b5bab814f88116d1d7c55f3711ad47951626d3ce643cab170abd47@1`；获取方式 `local_archive`。
  > Skild AI 联合创始人 Abhinav Gupta 在 South Park Commons 访谈中坦言，公司最初只想卖模型、把部署留给合作伙伴，真正走进工厂和仓库后，却不得不扛下模型、硬件稳定性与一线运维整条链路。为支撑机器人全天候运转，团队自建呼叫中心与 24 小时现场维修体系，并配备一千多名合同工负责部署与数据采集。 — 原文提取
  > 为什么重要： 此前，另一位联合创始人兼 CEO Deepak Pathak 拆解了 Skild 的跨本体大脑与数据飞轮；这场对谈里，Gupta 补上了硬币的另一面。当行业仍在比拼演示视频、争论模型公司能否只做“通用大脑”时，他摊开了真实产线的运营账：离开现场反馈与长尾故障，飞轮根本转不起来，模型公司也不得不走向类似特斯拉的垂直整合。 — 原文提取

归属与范围：本地已归档约 15,026 字的完整中文访谈整理稿（原对谈为 South Park Commons 2026-11-18 炉边对话、2026-12-17 YouTube 上线视频 Building a Robotics Company Is Harder Than You Think，主持人 Aditya Agarwal）。本文完整保留 Abhinav Gupta 的学术背景、融资节点、24/7 产线运营账、S1 混合数据策略及跨行业商业权衡。文中 14 亿美元 C 轮、ARR 破 1 亿美元与收购 Zebra 机器人业务为背景导语援引信息，本次未逐项复核工商/SEC 披露。

来源缺口：

- `pending_verification`：导语提及的 ARR 突破 1 亿美元、收购 Zebra 机器人业务与制造业自动化率不足 15% 均为受访者口述估算或过往披露转引，未附审计报告或行业统计来源。
- `not_disclosed`：访谈未披露 1,000 余名合同工的人均成本、毛利率、单台部署回收周期，以及 S1 训练中人类视频、仿真与真实数据的具体配比。

[返回赛道总览](../赛道总览.md#digest-5f92322ec9bf0ea5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
