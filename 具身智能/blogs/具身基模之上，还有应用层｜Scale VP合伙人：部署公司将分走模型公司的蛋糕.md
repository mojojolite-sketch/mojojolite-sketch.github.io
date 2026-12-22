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

- 观点：==具身智能商业瓶颈已由演示视频转向“95% 到五个九”的现场部署鸿沟，新系统集成商与存量自动化厂商将切走更大份额利润==；能逐栋建筑交付并让财务官签字的团队终将胜出。
- 定义：拆解 Scale VP 提出的具身部署层价值分配框架，对照基模实验室、全栈垂直部署方与古典自动化升级方。
- 背景与归属：出自 Scale VP 合伙人 Siddharth Ramakrishnan 2026 年 10 月 23 日文章，已披露 Locus Robotics 为被投企业。

## 命题界定、主旨定义与操作框架

Scale VP 合伙人 Siddharth Ramakrishnan（官网依托 Founders 到 IPO 的 Founder Experience、GTM 市场进入 Library、面向 CFOs 的 Advisory Hands-on 一线咨询、Insights/Connected 专栏、All Press 动态如 Namespace 投资及 Accessibility 规范构建平台）直指现实割裂：演示视频里的机器人无所不能，走进厂房后多数“自主作业”背后仍靠人工兜底。

全美（America）物流总监每天收到大量视频，但只看 5 秒就会翻到成本页，紧盯每件拣选成本、峰谷吞吐与 3 年回本账，沿袭 1970–80 年代汽车厂 \$50,000 机械臂采购铁律。对签字的 CFO（首席财务官，把关资本回报决策者）而言，90% 可靠性仍需盯守异常，半速设备根本过不了初筛。

硬件降本与基模泛化正外扩 Pareto（帕累托前沿，成本与复杂度权衡的可行边界）：

- 硬件算力坍塌：工业机械臂 20 年降超 80%（\$46,000 降至约 \$10,000，约时薪 \$20 工人三月工资），使日上下料 40 次工位首次划算；LiDAR 由 \$75,000 跌至数百美元；Jetson 算力板单位成本降 25 倍（\$99 的 0.5T 至 \$249 的 67T ops/s）。
- 基模缩短集成：Generalist GEN-1.5（GEN-1 迭代）零样本未见任务成功率 60%（补 5 分钟数据超 80%）；Skild S1 单视频连干 10 分钟；Physical Intelligence π0.7 跨本体操作咖啡机，集成从 6 个月缩至半天示教。

## 三大阵营博弈与绿地存量胜负分界

对照 LLM（OpenAI 与 Anthropic 凭 API 直达客户），物理世界即便模型首日满分，仍须逐栋测绘动线、对接 WMS（仓库管理系统，统筹库存与拣选调度）、过安检、买保险并在凌晨两点修夹爪。三大阵营围绕最后 5% 分化：

| 阵营 | 代表主体 | 打法与量化进展 | 优劣与瓶颈 |
| --- | --- | --- | --- |
| 模型与数采 | Physical Intelligence、Skild、Generalist；Mecka、XDOF、Micro1、Mercor、Scale AI | 2023 年起融资超 \$60B；Generalist 数据一年由 27 万扩至超 50 万小时 | 赌缩放抹平误差，缺站点 WMS 联调与夜间维保 |
| 全栈垂直部署 | Watney、Bedrock、Ultra（自主率 70% 至 90%+）、Foundry（自建厂） | 吞下 95% 到 99.999% 现场脏活，用场景数据爬坡 | 早期重运营、人工兜底承压，成则壁垒最厚 |
| 古典自动化 | Locus Robotics（Scale VP 被投） | 切入临时工月租预算、直连 WMS，DHL 由 78 件/时提至约 150 件（10 亿次拣选） | 当下有真实营收，待基模成熟增量加装抓取臂 |

硬件降本叠加基模外扩帕累托前沿 → 集成层跃升为新系统集成商 → ==能否在具体厂房跑通 99.999% 闭环，决定产业利润归属==。

作者援引 1980 年代汽车史划出胜负线：通用砸 \$40B 自动化效率反降，Toyota 围绕流程小额改造完胜并一年盘活 Fremont 工厂。无既有流程的绿地场景（数据中心运维、Kiva 货架）由初创胜出；流程完备的存量现场则由手握客情与维保车队的老牌厂商胜出。

## 交叉核查与口径边界

- 本工作台核查：Locus Robotics 为 Scale VP 被投企业，视角偏重成熟 ROI；原文未披露各厂单小时毛利、1:N 人工兜底比及试点转长约留存率。
- 本工作台推断：高盛 2035 年 650 万台与马斯克十年 10 亿台预测分歧，本质取决于逐栋建筑集成并让 CFO 签字的交付速率。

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
