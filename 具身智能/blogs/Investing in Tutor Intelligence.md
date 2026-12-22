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
- 观点：==Tutor Intelligence 借先部署后泛化将机器人转为按时劳动力服务==；获 \$75M B 轮。
- 定义：拆解远程导师兜底、按时计费飞轮与扩张节奏。
- 背景与归属：a16z 合伙人 Raghu Raghuram 等 2026-11-02 撰写（领投方）。

## 命题界定、主旨定义与操作框架
多数机器人团队困于架构与硬件争论难过采购关。Andreessen Horowitz（a16z）General Partner（风投普通合伙人）兼前 VMware CEO Raghu Raghuram、Martin Casado（基建合伙人）与 Jamie Sullivan（投资作者）在 Thesis 中直指破局点：真实部署即是攻克研发瓶颈的途径。

Tutor Intelligence 由 MIT CSAIL（Artificial Intelligence Laboratory 所在实验室）毕业生 Josh Gruenstein（CEO）与 Alon Kosowsky-Sachs（联合创始人）于 2021 年创立。a16z 领投 \$75M Series B，Union Square Ventures（USV）与 Neo 跟投，累计达 \$117M（2025 年 12 月 USV、Neo 与 Fundomo（早期参投方）完成 \$34M Series A，当时累计 \$42M）。

从部署倒推分发与硬件 → 实施周期压至 8 小时，把数百万 CapEx 转为弹性支出 → ==切入制造、物流与 CPG（快消品）巨头供应链==。

## 商业模式、数据飞轮与扩张实证
其 Business Model（机器人即劳动力服务）与人机 Flywheel（远程接管反哺重训的数据飞轮）依托双机型运转：

|维度|具体配置与量化口径|
|---|---|
|硬件|单臂 Cassie（重物搬运/整箱码垛）与双臂半人形 Sonny（灵巧拣选/电商履约）|
|计费|零买断，按小时（约 \$14–\$18/时，早期 \$14–\$16）或按件计费；服务 Fortune 50/500|
|扩张|远程导师兜底边缘案例并沉淀重训数据；网点近 4 倍 YoY，约 1/3 复购，2027 年底冲千台|

## 交叉核查与口径边界
- 本工作台核查：经多源 Corroboration（跨信源印证），早期摘要「500 万」属 \$75M 截断误差，实为 \$75M B 轮、累计 \$117M。
- 本工作台核查：领投方 Raghuram 团队未披露远程导师人机配比、单机毛利与接管频次。
- 本工作台推断：\$14–\$18/时能否在千台规模跑正毛利，取决于自主接管率的收敛速度。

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
