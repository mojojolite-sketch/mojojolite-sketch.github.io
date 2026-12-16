---
title: "a16z 领投 Manifest 种子轮：周处理 600 万亿 Token 的 Harbor 框架与 Harbor Hub 评测基建"
type: blog_digest
sector: "AI训练与数据"
source: "Andreessen Horowitz (a16z)"
published_at: "2026-12-15"
raw_sha256: "53a203c5f6e72a0de71f84a033f1a4ec6414f94ae510854cd785bb5298891c3f"
material_version: "digest-material-53a203c5f6e72a0de71f84a033f1a4ec6414f94ae510854cd785bb5298891c3f@1"
origin_url: "https://www.a16z.news/p/investing-in-manifest"
trigger_source: "a16z · YouTube频道"
trigger_url: "https://www.a16z.news/p/investing-in-manifest"
trigger_title: "Investing in Manifest"
user_comments: ""
status: "needs_research"
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "exchange"
---

<a id="digest-53a203c5f6e72a0d"></a>
# a16z 领投 Manifest 种子轮：周处理 600 万亿 Token 的 Harbor 框架与 Harbor Hub 评测基建

2026-12-15 · Andreessen Horowitz (a16z) · 待补一手材料

[本地原件归档](../../../raw/53a203c5f6e72a0de71f84a033f1a4ec6414f94ae510854cd785bb5298891c3f) · 固定材料版本 `digest-material-53a203c5f6e72a0de71f84a033f1a4ec6414f94ae510854cd785bb5298891c3f@1` · [一手原站](https://www.a16z.news/p/investing-in-manifest)

## 观点

- 观点：AI 评测与 RL 环境正告别碎片化工程，==Manifest 借周处理 600 万亿 Token 的 Harbor 生态卡位评测驱动开发基建==。
- 定义：研究对象为 Andreessen Horowitz（a16z）四位合伙人（Martin Casado、Yoko Li、Peter Levine、Sean Cai）于 2026-12-15 联合发布的投资公告，宣布共同领投 Manifest 种子轮并加入董事会。
- 背景与归属：投资机构官方投资宣言，核心规模指标由投资方与被投团队披露，立场偏向放大行业标准确立后的平台价值。

## 机制与实证展开

在强化学习（RL）后训练与 Agent 软件工程并行演进的当下，评测（evaluation）承担着双重职能：对模型训练而言，评测结果直接转化为奖励信号（reward），指导模型下一轮决策优化；对 Agent 应用团队而言，随着 Agent 生成的代码占比不断攀升，评测成为验证 harness 改动是否带来真实提升或引入回归缺陷的核心门禁。

然而长期以来，AI 行业缺乏统一的评测表达格式。每家模型实验室、数据供应商与工程团队都在用各自私有方式定义和运行相同任务，且大规模并发执行这些沙箱任务需要庞大的工程运维团队，导致行业陷入典型的 M×N 复杂度陷阱——每新增一个测试任务，都必须为每一个评测 harness 重新适配一遍。

Manifest 的切入点正是将基准测试工具沉淀为通用基础设施。其前身来自编程模型事实评测标准 Terminal-Bench 背后的开源框架 Harbor：团队为了跑通 Terminal-Bench 构建了底层执行框架，并顺势将其开放为行业通用格式。a16z 在公告中披露，目前 Harbor 每周处理的评测流量已超过 600 万亿（600T）Token，对应的周度 Token 支出规模超过 4 亿美元。

三位联合创始人兼具学术评测品味与底层基础设施工程背景：Alex Shaw 在 Laude Institute 研究期间联合创建了 Terminal-Bench 与 Harbor；Ryan Marten 主导了 Terminal-Bench 3 与 4 并联合主导 OpenThoughts；Andy Konwinski 则是 Databricks 联合创始人，长期深度指导 Harbor 与 Terminal-Bench 项目。随种子轮融资同步发布的商业产品 Harbor Hub，定位为构建在 Harbor 标准格式之上的协作与托管中枢，用于统一管理评测环境、rollout 轨迹与评测结果，目前已有多家企业与前沿 AI 实验室成为深度用户。

## 产业含义与边界

Manifest 的崛起标志着评测与 RL 环境层开始出现类似 GitHub 或容器镜像仓库的标准化收口机会。当周度 4 亿美元级别的评测推理消耗流经同一套开源格式时，围绕环境版本管理、大规模并行调度与轨迹复现的托管平台具备天然的商业化抓手，也与 Scale AI 等厂商在 RL 沙箱环境方向的布局形成生态交汇。

需要保持审慎的边界有二：第一，公告未披露种子轮融资金额、估值及共同领投方，亦未说明 Harbor Hub 的收费模式与当前付费转化率；第二，600 万亿 Token 与 4 亿美元周消耗系开源框架侧承载的广义算力规模，不能直接等同于 Manifest 自身的商业收入，开源标准向闭源托管平台的价值捕获效率仍需后续观察。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 a16z announcement co-leading Manifest's seed round, built by the Terminal-Bench / Harbor team to standardize agent evaluation harnesses; Harbor processes over 600T tokens and \$400M in token spend per week across coding model evaluations.
> — 原文摘录，文字段落 1；证据 `digest-material-53a203c5f6e72a0de71f84a033f1a4ec6414f94ae510854cd785bb5298891c3f-excerpt-1@1`

归属与范围：已完整抓取 a16z 官方通讯 Investing in Manifest（2026-12-15，作者 Martin Casado、Yoko Li、Peter Levine、Sean Cai）全文，核实创始团队背景、Harbor 每周 600T Token 与 4 亿美元消耗口径及 Harbor Hub 产品定位。

来源缺口：

- `not_disclosed`：a16z 官宣文章未披露 Manifest 种子轮具体融资金额、投后估值、共同领投方名单，以及 Harbor Hub 的商业化定价模式。
- `unavailable`：一手获取失败：Investing in Manifest (Andreessen Horowitz) (ValueError) [线索](https://www.a16z.news/p/investing-in-manifest)

[返回赛道总览](../赛道总览.md#digest-53a203c5f6e72a0d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
