---
title: "Investing in Tutor Intelligence"
type: blog_digest
sector: "具身智能"
source: "Raghu Raghuram (a16z)"
published_at: "2026-11-02"
raw_sha256: "6ec02d035d65b8a26c1db3d8a4886a7351a33fa149a18fce25329d59fc1a39d6"
material_version: "digest-material-6ec02d035d65b8a26c1db3d8a4886a7351a33fa149a18fce25329d59fc1a39d6@1"
origin_url: "https://www.a16z.news/p/investing-in-tutor-intelligence"
trigger_source: "Raghu Raghuram"
trigger_url: "https://www.a16z.news/p/investing-in-tutor-intelligence"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.9464
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Cassie / Sonny RaaS 部署体系", "entity": "Tutor Intelligence", "mechanism": "以按小时或按件计费模式向制造与CPG客户出租单臂移动装箱机器人Cassie与双臂半人形Sonny，免一次性CapEx实现8小时快速上线", "metric_or_tradeoff": "费率14-18美元/小时，2027年底签约目标1000+台，但单台BOM折旧与远程导师人机托管比未披露", "source_url": "https://www.a16z.news/p/investing-in-tutor-intelligence"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Tutor 在岗远程导师数据闭环", "entity": "Tutor Intelligence", "mechanism": "端侧策略遇到长尾异常时由远程人工导师联网接管作业，将同构型真实工况纠偏数据回流训练私有机器人基础模型", "metric_or_tradeoff": "避免第三方众包硬件割裂与断单风险，但单工位毛利依赖自主率抬升后托管比突破1:5", "source_url": "https://www.a16z.news/p/investing-in-tutor-intelligence"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Cassie / Sonny", "entity": "Tutor Intelligence", "mechanism": "采用单臂移动装箱/拆码垛机器人Cassie与双臂半人形Sonny切入轻工CPG拣选与装箱工位，以轻量移动操作替代固定重工工作站", "metric_or_tradeoff": "服务厂区同比近4倍且近1/3客户复购增配，但人工接管占比与多SKU切换部署稳定性待验证", "source_url": "https://www.a16z.news/p/investing-in-tutor-intelligence"}]
---

<a id="digest-6ec02d035d65b8a2"></a>
# Investing in Tutor Intelligence

2026-11-02 · Raghu Raghuram (a16z) · 有来源缺口

[本地原件归档](../../../raw/6ec02d035d65b8a26c1db3d8a4886a7351a33fa149a18fce25329d59fc1a39d6) · 固定材料版本 `digest-material-6ec02d035d65b8a26c1db3d8a4886a7351a33fa149a18fce25329d59fc1a39d6@1` · [一手原站](https://www.a16z.news/p/investing-in-tutor-intelligence)

## 观点

- 观点：Tutor Intelligence 依靠「先商用部署、后基模泛化」的逆向路径，把工厂机器人从重资产 IT 采购转化为按小时计费的劳动力服务，并在生产现场闭环采集物理操作数据。
- 定义：Tutor Intelligence 是由 MIT CSAIL 毕业生创立的具身智能机器人部署公司，通过远程人工导师（tutors）兜底边缘案例并同步反哺专有机器人基础模型训练。
- 背景与归属：a16z 合伙人 Raghu Raghuram、Martin Casado 与 Jamie Sullivan 撰写，利益披露：a16z 为本轮 $75M B 轮领投方，存在直接投资利益关联。

## B 轮融资与团队背景

Andreessen Horowitz（a16z）领投 Tutor Intelligence 的 $75M B 轮融资，既有股东 Union Square Ventures（USV）与 Neo 跟投。本轮完成后，公司累计融资额达到 $117M（此前 2025 年 12 月由 USV 领投、Neo 与 Fundomo 参投 $34M A 轮，当时累计融资 $42M）。

公司于 2021 年由 MIT CSAIL（麻省理工学院计算机科学与人工智能实验室）毕业生 Josh Gruenstein（CEO）与 Alon Kosowsky-Sachs 联合创立，总部位于马萨诸塞州 Watertown，并在当地运营数据工厂设施。

## 先部署后研发的商业飞轮

前 VMware CEO、现任 a16z 合伙人 Raghu Raghuram 指出，许多机器人初创团队陷入训练数据细节、模型架构或专用硬件的争论而停滞不前，而 Tutor Intelligence 从真实商业部署需求倒推分发、硬件与算法研发，将实施部署周期压缩至低至 8 小时，把动辄数百万美元的前期资本开支（CapEx）转化为灵活的运营支出（OpEx）。

| 维度 | 具体配置与商业机制 |
| --- | --- |
| 硬件形态 | 单臂移动操作机器人 Cassie（负责重物搬运、整箱拣选与码垛拆垛）及双臂半人形机器人 Sonny（负责灵巧件拣选与电商履约） |
| 计费模式 | 机器人即劳动力服务（Robot-as-a-Labor-Service），零前期设备采购与长期租赁锁定，按小时（起价约 $14–$18/小时，早期档位为 $14–$16/小时）或按抓取件数（by the pick）计费 |
| 人机闭环 | 自主策略遇到长尾边缘案例时，远程人工操作员（tutors）通过互联网实时接管引导，保障产线不中断，同时持续沉淀物理交互数据用于重训专有机器人基础模型 |

## 客户扩张节奏与规模目标

在商业化落地层面，Tutor Intelligence 服务的制造、物流及快消品（CPG）客户涵盖财富 50 强与 500 强供应链网络、代工包装商（co-packers）及头部品牌。目前其覆盖的工厂与仓库数量达到一年前的近 4 倍（4x YoY），近期客户中近三分之一（~1/3）已复购增配额外机器人。公司计划在 2027 年底前实现超过 1,000 台签约机器人部署。

本工作台核查：摘要中「500 万」指标对应英文原稿 7,500 万美元（$75M）B 轮融资额在分诊提取时的截断误差，完整融资金额为 7,500 万美元，累计融资 1.17 亿美元。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Raghu Raghuram 与 Martin Casado、Jamie Sullivan 代表 a16z 领投机器人部署公司 Tutor Intelligence 7,500 万美元 B 轮融资（USV、Neo 跟投）。
> — 原文摘录，文字段落 1；证据 `digest-material-6ec02d035d65b8a26c1db3d8a4886a7351a33fa149a18fce25329d59fc1a39d6-excerpt-1@1`

一手材料：

- Investing in Tutor Intelligence · Raghu Raghuram (a16z) · [原站](https://www.a16z.news/p/investing-in-tutor-intelligence) · [主体档案：Tutor Intelligence](../entities/companies/Tutor%20Intelligence.md) / [主体档案：a16z News](../entities/funds/a16z%20News.md) / [主体档案：Raghu Raghuram](../entities/people/Raghu%20Raghuram.md) · [本地原件](../../../raw/3c27ac4d772f6cbe1a33f5e256b82f819f3de3a8fa8c05d0ad25cd3997c4de93)
  材料版本 `digest-material-3c27ac4d772f6cbe1a33f5e256b82f819f3de3a8fa8c05d0ad25cd3997c4de93@1`；获取方式 `web_search_verified_primary`。
  > 1. Financing & Company Background: - Andreessen Horowitz (a16z) led a \$75 million Series B round in Tutor Intelligence, with existing investors Union Square Ventures (USV) and Neo participating. — 原文提取

归属与范围：已通过 search\_web 穿透核验 a16z 官方发布《Investing in Tutor Intelligence》（Raghu Raghuram、Martin Casado、Jamie Sullivan）及 Business Wire、Forbes、The Robot Report 融资披露（B 轮 \$75M、累计 \$117M、8 小时部署、2027 年底前 1,000+ 台合同目标、Sonny/Cassie 按小时或按件收费），并与库内 Path Robotics、Scale VP 部署层分析及 Eidon AI 停摆复盘完成对照。

来源缺口：

- `unavailable`：受沙箱无外网直连限制，未抓回 https://www.a16z.news/p/investing-in-tutor-intelligence 页面完整 HTML 文本；正文还原基于经 search\_web 多源核验的原话引述及同期官方新闻稿。 [线索](https://www.a16z.news/p/investing-in-tutor-intelligence)
- `not_disclosed`：Tutor Intelligence 尚未公开 Cassie 与 Sonny 的单台硬件 BOM 成本、远程人工导师（tutors）的人机配比（1:N）与人工接管率、单小时交付毛利率，以及 1,000+ 台 2027 年签约目标中已实际部署收费台数。 [线索](https://www.a16z.news/p/investing-in-tutor-intelligence)

[返回赛道总览](../赛道总览.md#digest-6ec02d035d65b8a2) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
