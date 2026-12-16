---
title: "Scale AI CEO Jason Droege 访谈：超 10 亿美元年化营收、前沿专家数据与企业级 Agent 最后一公里"
type: blog_digest
sector: "AI应用与开发工具"
source: "Sources (Alex Heath)"
published_at: "2026-02-07"
raw_sha256: "353b279525afbba982117913a5d79642680de21ca540791cd6afb976c35ea9f1"
material_version: "digest-material-353b279525afbba982117913a5d79642680de21ca540791cd6afb976c35ea9f1@1"
origin_url: "https://www.youtube.com/watch?v=CWBCiBqCdZU"
trigger_source: "Sources (Alex Heath)"
trigger_url: "https://www.youtube.com/watch?v=CWBCiBqCdZU"
trigger_title: "Scale CEO on what it takes to build good AI agents"
user_comments: ""
status: "needs_research"
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "youtube"
---

<a id="digest-353b279525afbba9"></a>
# Scale AI CEO Jason Droege 访谈：超 10 亿美元年化营收、前沿专家数据与企业级 Agent 最后一公里

2026-02-07 · Sources (Alex Heath) · 待补一手材料

[本地原件归档](../../../raw/353b279525afbba982117913a5d79642680de21ca540791cd6afb976c35ea9f1) · 固定材料版本 `digest-material-353b279525afbba982117913a5d79642680de21ca540791cd6afb976c35ea9f1@1` · [一手原站](https://www.youtube.com/watch?v=CWBCiBqCdZU)

## 观点

- 观点：Scale AI 在 Meta 145 亿美元入股后保持独立高增长，==护城河转向高门槛前沿 Rubric、RL 沙箱环境与企业隐性判断数字化==。
- 定义：研究对象为科技记者 Alex Heath 在达沃斯对 Scale AI 新任 CEO Jason Droege 的专访实录（2026-02-07 发布），覆盖公司治理过渡、营收动量、数据供应链壁垒与企业级 Agent 落地模式。
- 背景与归属：受访人 Jason Droege 系 Scale AI 现任 CEO，陈述立场偏向维护公司独立性与客户信任，所述财务与运营指标均属管理层口头披露，未经审计报表核验。

## 机制与实证展开

围绕外界将其比作反向收购的争议，Droege 澄清 Meta 支付 145 亿美元系收购 Scale AI 49% 股权，Meta 为被动财务投资者且无数据优先访问权（00:00:30、00:05:40）；交易中仅约 10 至 20 名员工随 Alexandr Wang 转入 Meta，而 Scale 保留了超过 1,000 名员工、完整管理层与既有客户（00:03:00）。业绩层面，Droege 披露公司在最近一个第四季度创下历史最高营收，年化运行率（run rate）突破 10 亿美元；全年新签合同额达 10 亿美元，其中超过一半集中在第四季度落地（00:03:55 至 00:04:15）。针对部分前沿实验室因 Meta 关系削减支出的传闻，他表示 Scale 仍与绝大多数前沿模型实验室保持合作（00:06:10）。

Scale 当前由两大支柱构成：面向基础模型实验室的前沿人类数据业务，以及面向企业与政府的应用部署业务（私企与政府约各占一半，包含近期接连落地的两份五角大楼 1 亿美元级合同，00:11:10 至 00:11:25）。Droege 指出，市场上存在约上千家数据初创公司，但过去数年头部份额变化极小，核心壁垒在于大规模交付前沿数据的运营能力（00:12:30 至 00:14:10）。三四年前简单的偏好对比标注早已过时，如今实验室采购的是高度专业化的评分细则（Rubric）及可验证复杂任务，单条任务报酬可达数百美元。Scale 拥有数十万人的全球贡献者网络，其中 11% 持有博士及以上学位、30% 持有硕士及以上学位、80% 持有本科及以上学位；在 Humanity's Last Exam 数据包项目中，一位常春藤高校教授在一周内完成五项高难度任务即获得 5 万美元报酬（00:25:10 至 00:25:45）。

访谈中一个颇具前瞻性的观察是需求传导的 18 至 24 个月滞后期（00:09:10 至 00:11:00）：基础模型实验室向 Scale 采购的能力，通常会在一年半到两年后成为企业与政府的普遍诉求。例如两年前仅有模型实验室采购红队安全测试（red teaming），如今随着企业应用进入生产阶段，红队测试已成为企业端最高频需求之一；按同一规律推演，Scale 当前向模型实验室提供的交互式训练环境（Gym 沙箱），未来也将演变为企业与政府定制专属 Agent 的刚需。

## 产业含义与边界

对于基础模型实验室亲自下场做企业垂直部署的竞争威胁，Droege 给出了尖锐的现实反驳（00:20:45 至 00:24:20）：外界常误以为只要将大模型接入企业数据库就能自动生成自治 Agent，但以客户 Mayo Clinic 为例，百年机构沉淀的核心知识分散在不同系统与 IT 根权限背后，更关键的是大量真正决定业务成败的人类经验判断根本未被数字化记录。因此企业级 AI 落地本质上是高接触（high-touch）的驻场工程，需要派遣机器学习博士团队深入现场数周，筛选高 ROI 场景（人类不擅长、耗时、昂贵且不愿做的任务，避开将 99% 准确率微调至 99.5% 的低价值场景）、数字化隐性判断并建立专属评测集，这与追求通用模型极限的实验室属于完全不同的组织文化与商业动作。

本访谈的局限在于所有营收、合同额与专家网络占比均为口头陈述，缺乏独立第三方审计；同时 Scale 作为重人力驻场交付模式，其长期毛利率上限与交付人手瓶颈（Droege 亦承认应用侧目前处于供给受限状态）仍是后续估值重估的关键观察变量。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Jason Droege, the new CEO of Scale AI, breaks down the company's rare success story: becoming stronger after founder Alexandr Wang left for Meta in a \$14.5 billion deal.
> — 原文摘录，文字段落 1；证据 `digest-material-353b279525afbba982117913a5d79642680de21ca540791cd6afb976c35ea9f1-excerpt-1@1`

归属与范围：已完整读取 YouTube 视频 CWBCiBqCdZU（26 分 23 秒，Alex Heath 达沃斯访谈）全部字幕，核实 Meta 145 亿美元持股 49%、仅 10 至 20 人随创始人转入 Meta、Q4 年化营收破 10 亿美元、全年新增合同 10 亿美元（超半数落于 Q4）、两份五角大楼 1 亿美元合同、贡献者学历结构及单周 5 万美元专家报酬等全部一手数据。

来源缺口：

- `not_disclosed`：Jason Droege 仅披露整体年化营收突破 10 亿美元及应用业务中私企与政府约各占一半，未拆分前沿数据业务与应用部署业务各自的营收占比、毛利率及具体客户留存数据。
- `unavailable`：一手获取失败：Scale CEO on what it takes to build good AI agents (Alex Heath / Sources) (ValueError) [线索](https://www.youtube.com/watch?v=CWBCiBqCdZU)

[返回赛道总览](../赛道总览.md#digest-353b279525afbba9) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
