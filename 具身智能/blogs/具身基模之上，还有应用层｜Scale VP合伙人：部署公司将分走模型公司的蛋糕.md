---
title: "Scale VP 合伙人观点：具身基模之上，新系统集成商与存量自动化厂商将切走核心利润"
type: blog_digest
sector: "具身智能"
source: "Scale Venture Partners (Siddharth Ramakrishnan)"
published_at: "2026-10-28"
raw_sha256: "a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b"
material_version: "digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b@1"
origin_url: "https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics"
trigger_source: "SourceMind"
trigger_url: ""
trigger_title: "具身基模之上，还有应用层｜Scale VP合伙人：部署公司将分走模型公司的蛋糕"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.8866
doc_kind: "research"
research_lens: "sector_macro"
origin_domain: "other"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Locus Robotics AMR仓储系统", "entity": "Locus Robotics", "mechanism": "用LiDAR导航AMR直接接入客户既有WMS系统，免改货架并通过按月订阅替代临时工预算，在存量仓储流程中叠加安全论证与现场维保实现放量。", "metric_or_tradeoff": "在DHL站点将拣选效率从78件/小时提至约150件/小时，累计完成10亿次拣选；非标柔性拆零抓取能力受限。", "source_url": "https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics"}]
---

<a id="digest-a910bfc982e0d464"></a>
# Scale VP 合伙人观点：具身基模之上，新系统集成商与存量自动化厂商将切走核心利润

2026-10-28 · Scale Venture Partners (Siddharth Ramakrishnan) · 有来源缺口

[本地原件归档](../../../raw/a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b) · 固定材料版本 `digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b@1` · [一手原站](https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics)

## 观点

- 观点：Scale Venture Partners 合伙人 Siddharth Ramakrishnan 指出，具身智能的商业瓶颈已从演示视频转向“95% 到五个九（99.999%）”的现场部署鸿沟；在物理世界逐栋建筑完成动线测绘、WMS 集成、安全认证与凌晨故障抢修的新系统集成商（Neo Systems Integrators）及存量自动化厂商，将比脱离工艺流程单独售卖通用大脑的模型公司切走更大份额的产业利润。
- 定义：本文拆解 Scale VP（2026-10-23）《What it will take to win in robotics》提出的具身部署层价值分配框架，对比模型实验室、全栈垂直部署方与古典自动化升级方三大阵营。
- 背景与归属：作者为长期投资企业软件与自动化的 VC 合伙人，文中明确披露 Locus Robotics 为 Scale VP 被投企业，立场偏向现场部署与确定性 ROI 逻辑。

## 采购铁律与帕累托前沿外扩双曲线

- 客户按确定性产出买单：仓库与工厂 CFO 采购紧盯每件拣选成本（cost per pick）、峰谷吞吐韧性与 3 年内回本周期，而非“2 分钟学会新任务”的短期演示（对照 1970–80 年代汽车厂引入 \$50,000 机械臂的标准）。仅达 90% 可靠性的机器人因仍需专人盯守异常无法算平账，速度只有人工一半的设备在 5 秒演示筛选中即被淘汰。
- 硬件与端侧算力坍塌：工业机械臂均价 20 年降超 80%（2010 年 \$46,000 降至当前约 \$10,000，仅约时薪 \$20 工人 3 个月工资），使每日仅上下料 40 次的低频工位首次具备自动化经济性；LiDAR 由 \$75,000 降至数百美元，Jetson 端侧板卡单位算力成本下降 25 倍（\$99 的 0.5T ops/s 演进至 \$249 的 67T ops/s）。
- 基础模型缩短集成周期：Generalist GEN-1.5 零样本未见任务成功率约 60%（补 5 分钟数据超 80%），Skild S1 支持单段视频驱动 10 分钟长程作业，PI π0.7 可跨本体操作未见咖啡机；非标退货与微偏差装配正从 6 个月传统集成向半天级在岗示教收敛。

## 三大阵营博弈与新老势力胜负分界

- 阵营一（模型与数采方）：Physical Intelligence、Skild、Generalist 及 Mecka、XDOF、Micro1、Mercor、Scale AI 等自 2023 年起累计融资超 \$60B（Generalist 数据一年内由 27 万扩至超 50 万小时），押注数据与算力缩放解决可靠性，但缺乏单站点 WMS 联调、保险与夜间维保能力。
- 阵营二（全栈垂直部署方）：Watney（数据中心换盘插线配远程遥操作在环）、Bedrock（挖掘机随车人类运营一年后无人化）、Ultra（装箱现场自主率从 70% 爬坡至 90%+）与 Foundry（自建机器人专属工厂），主动承接 95% 到 99.999% 的脏活累活，但早期重运营与人工兜底账面承压。
- 阵营三（古典自动化渐进升级方）：以 Locus Robotics 为代表，先用成熟方案切入客户临时工预算、直连 WMS 免改造地面并按月租赁；在 DHL 站点将分拣由每小时 78 件提至约 150 件（累计 10 亿次拣选），待模型成熟再增量加载抓取能力。
- 绿地 vs 存量胜负分界：援引 1980 年代 GM 砸 \$40B 自动化反致效率下滑、Toyota 围绕流程小额改造即胜出的历史教训，文章划出分界——无既有稳定流程、须彻底重构的绿地场景（如数据中心运维、Kiva 货架找人）由初创胜出；流程完备且已盈利的存量现场则由手握客情与维保车队的老牌自动化厂商胜出。

## 交叉核查与口径边界

- 利益关联与财务缺口：本工作台核查确认，Locus Robotics 为 Scale VP 被投组合，原文未披露 Watney、Bedrock、Ultra、Foundry 与 Locus 经审计的单小时贡献毛利率、远程人工兜底配比（1:N）及试点转多年全额合同的留存分母。
- 预测分歧本质：Goldman 预测 2035 年人形 650 万台与 Elon 预测十年 10 亿台的鸿沟，本质反映“逐栋建筑交付并让 CFO 签字”的物理部署速率瓶颈。
- 本工作台推断：具身智能的超额利润正从单一基模参数竞赛迁移至端到端现场部署密度，能用既有渠道与运维网络消化最后 5% 异常的团队商业确定性最高。

---

## 原文摘录与一手信源存证

> 风投机构 Scale Venture Partners 合伙人 Siddharth Ramakrishnan 在 10 月 23 日的文章中判断，随着机器人基础模型变强，掌握客户、工作流程和现场数据的部署公司，有望在产业中分到更大的收益份额。
> — 原文摘录，PDF p.1；证据 `digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b-excerpt-1@1`

> 为什么重要： 模型能力提升正在扩大机器人能做的任务范围，但客户签下长期合同，还要看每次作业的总成本、速度，以及出错时需要多少人工接手。谁能持续满足这些要求，关系到技术进步最终变成谁的生意。
> — 原文摘录，PDF p.1；证据 `digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b-excerpt-2@1`

> 快速跟上： 和处在上游的纯大脑公司不同，下游的部署公司负责把机器人接进客户的实际业务：选择任务、适配现场、接入系统，并承担持续运营和维护。它们也可能自研模型。
> — 原文摘录，PDF p.1；证据 `digest-material-a910bfc982e0d464b5a9e05ffc6c21d8eb05030441d6c34564ebe20cc3c5269b-excerpt-3@1`

一手材料：

- What it will take to win in robotics | Insights | Scale · Scale Venture Partners · [原站](https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics) · [主体档案：Scale Venture Partners](../entities/funds/Scale%20Venture%20Partners.md) · [NotebookLM](https://notebook.google.com/notebook/cac99041-d3b9-449e-a192-12bb4b1ad391) · [Drive](https://drive.google.com/file/d/1NGK2HKLSt6Bx_C_HtBkgwT1zu4A536om/view?usp=drivesdk)
  材料版本 `digest-material-9e1a661eae9a38ec5b30bda40e3f26d5894e5b84f2e3d1abc238937ccbd0e18b@5`；获取方式 `notebooklm_indexed_text`。
  > We've never seen anything like this before, and so when robotics companies are raising at \$5B, \$15B, \$30B+ valuations, it's hard to argue the money is wrong. — 原文提取
  > But talk to anyone actually putting robots into a customer's building and the picture changes fast. Businesses buy outcomes, not robots. — 原文提取

归属与范围：已穿透核验 Scale Venture Partners 合伙人 Siddharth Ramakrishnan 2026-10-23 一手英文原文（19,518 字符，scalevp.com）及旗下组合公司披露（Locus Robotics 公开披露于原文、Generalist 列示于官网组合页并与 SourceMind 译稿互证）；同步交叉核查 Watney（\$80M A 轮）、Bedrock Robotics（2026-08 无驾驶员施工部署 / \$600M C 轮）、Ultra（\$50M A 轮 / PI 合作）、Foundry Robotics（13 万平方英尺自建工厂 / \$100M A 轮）、Mecka（\$60M B 轮）与 XDOF，并纠正 Jetson FLOP/TOPS 算力精度量纲混淆；各部署商经审计单店贡献毛利与人工接管比保留未披露缺口。

来源缺口：

- `not_disclosed`：Scale VP 原文与代表案例（Watney、Bedrock、Ultra、Foundry、Locus Robotics）未披露各部署站点经审计的单小时贡献毛利率、远程人工兜底与机器人托管配比（1:N），以及从试点（pilot）爬升至多年期全额合同的周期与留存分母。 [线索](https://www.scalevp.com/blog/what-it-will-take-to-win-in-robotics)
- `not_disclosed`：Scale VP 英文原博客仅在正文中显式标注 Locus Robotics 为其投资组合，未在文中同步标注同为官网组合页成员的 Generalist AI（系中文触发稿 SourceMind 补充披露）。 [线索](https://www.scalevp.com/portfolio)

[返回赛道总览](../赛道总览.md#digest-a910bfc982e0d464) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
