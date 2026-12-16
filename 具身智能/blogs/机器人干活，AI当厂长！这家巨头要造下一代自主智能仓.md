---
title: "极智嘉（2590.HK）24/7 自主智能仓战略：Gravity 4D 世界模型与 Warehouse Brain 调度栈核查"
type: blog_digest
sector: "具身智能"
source: "Geek+ Official Newsroom (2590.HK)"
published_at: "2026-11-03"
raw_sha256: "ea430487281ae8b136bc7d8cfdab5c5fc8448ec49fc4879486d91b806de87e56"
material_version: "digest-material-ea430487281ae8b136bc7d8cfdab5c5fc8448ec49fc4879486d91b806de87e56@1"
origin_url: "https://www.geekplus.com/resources/news/geek-unveils-24/7-warehouse-autonomy-plan-to-advance-self-optimizing-around-the-clock-operation"
trigger_source: "量子位"
trigger_url: ""
trigger_title: "机器人干活，AI当厂长！这家巨头要造下一代自主智能仓"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.8775
doc_kind: "news"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Gravity + Geek+ Warehouse Brain", "entity": "Geek+", "mechanism": "采用Mixture-of-Transformers拆分AR认知脑与Diffusion动作脑，结合RMS/WES/IOP底座上层Agent实现多机调度与异常诊断。", "metric_or_tradeoff": "LIBERO-Plus零样本成功率78.62%；夜间物理清障MTTR与跨客户数据回流受私有化部署限制未披露。", "source_url": "https://www.geekplus.com/resources/news/geek-unveils-24/7-warehouse-autonomy-plan-to-advance-self-optimizing-around-the-clock-operation"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Robot Arm Picking Station + AMR", "entity": "Geek+", "mechanism": "棕色地带存量G2P AMR承担90%以上确定性搬运，叠加无人分拣机械臂工作站与Gino 1填补多SKU拆零与异形包断点。", "metric_or_tradeoff": "施耐德上海仓宣传2倍人工效率与超99.99%准确率，但人工基线150至300件/小时跨度达2倍。", "source_url": "https://www.geekplus.com/resources/news/geek-unveils-24/7-warehouse-autonomy-plan-to-advance-self-optimizing-around-the-clock-operation"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Geek+ IOP 24/7自主仓", "entity": "Geek+", "mechanism": "推动客户从一次性硬件CapEx转向基于云原生IOP的AI订阅运营服务，在On-premise数据保留约束下持续优化调度。", "metric_or_tradeoff": "软件订阅营收占比与定价未披露，私有化数据不出仓限制跨客户模型统一迭代。", "source_url": "https://www.geekplus.com/resources/news/geek-unveils-24/7-warehouse-autonomy-plan-to-advance-self-optimizing-around-the-clock-operation"}]
---

<a id="digest-ea430487281ae8b1"></a>
# 极智嘉（2590.HK）24/7 自主智能仓战略：Gravity 4D 世界模型与 Warehouse Brain 调度栈核查

2026-11-03 · Geek+ Official Newsroom (2590.HK) · 有来源缺口

[本地原件归档](../../../raw/ea430487281ae8b136bc7d8cfdab5c5fc8448ec49fc4879486d91b806de87e56) · 固定材料版本 `digest-material-ea430487281ae8b136bc7d8cfdab5c5fc8448ec49fc4879486d91b806de87e56@1` · [一手原站](https://www.geekplus.com/resources/news/geek-unveils-24/7-warehouse-autonomy-plan-to-advance-self-optimizing-around-the-clock-operation)

## 观点

- 观点：极智嘉（Geek+，2590.HK）将叙事从单点 AMR 硬件交付升级为“Gravity 4D 具身执行 + Warehouse Brain 软件中枢”双引擎耦合，借施耐德上海仓等棕色地带 48 小时嵌入方案抢占熄灯仓入口，但软件订阅占比与高混合 SKU 无故障时长尚未披露。
- 定义：本篇交叉梳理 Geek+ 2025 年底至 2026 年 11 月发布的六篇官方通稿，拆解 24/7 Warehouse Autonomy Plan、Robot Arm Picking Station、Gravity 4D 模型与云原生 IOP 平台的架构及实证边界。
- 背景与归属：素材综合极智嘉官网新闻室与博客（含创始人兼 CEO Yong Zheng 郑勇、EMEA 副总裁 Marie Peterson 及北欧总监 Simon Houghton 发言），涵盖 LogiMAT 2026、RBR50 Innovation Award 与 WAIC 2026 发布，经本工作台交叉核查。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · 机器人干活，AI当厂长！这家巨头要造下一代自主智能仓](assets/auto_pdf_ea430487_p1.webp)
![原论文 p.3 · 强化智能闭环：让AI从发现问题走向自主决策、动态调整，推动整座仓库越干](assets/auto_pdf_ea430487_p3.webp)
![原论文 p.4 · 其自研的Gravity统一具身智能框架与Gravity 4D具身世界模型，瞄准的正是机器人在](assets/auto_pdf_ea430487_p4.webp)
![原论文 p.5 · 此外，基于多模态感知、长程任务推理、4D物理建模与动作规划等能力，机器人如今](assets/auto_pdf_ea430487_p5.webp)
![原论文 p.6 · 极智嘉系统平台部副总裁谭文哲在媒体采访中，也谈到了这个长期困扰行业的问题](assets/auto_pdf_ea430487_p6.webp)
![原论文 p.7 · 而真正让这套系统变得更聪明的，是极智嘉在此基础上构建的全仓智能，通过AI](assets/auto_pdf_ea430487_p7.webp)
![原论文 p.8 · 在效率上，调度层面的调整甚至可以在几分钟内进行，涉及整体运营策略时，则会结](assets/auto_pdf_ea430487_p8.webp)
![原论文 p.9 · 把资深仓管人员积累多年的隐性经验，逐步变成仓库里「常驻」的智能。](assets/auto_pdf_ea430487_p9.webp)
<!-- primary-visual-gallery:end -->

## 全天候自主仓路线与施耐德上海仓实测

- 三大支柱与三步走策略：2026 年 11 月 6 日发布的 24/7 Warehouse Autonomy Plan 将熄灯仓拆为 End-to-End Robotics（AMR 车队、Robot Arm Picking Station 与 Gino 1 人形机器人）、Geek+ Warehouse Brain（RMS、WES、IOP）与本地化服务网络三支柱。
- 三大支柱与三步走补充：沿 Complete the Flow、Strengthen the Intelligence Loop 与 Scale Autonomy 推进，依托超 40 国、1,700+ 项目与日均数千万订单向订阅制延伸。
- 无人拣选站与施耐德上海仓画像：2025 年 12 月发布的 Robot Arm Picking Station（获 2026 RBR50 创新奖）搭载 Geek+ Brain，支持数万 SKU 零样本抓取、Double Pick 双抓检测、48 小时上线及全量 On-premise 本地推理。
- 无人拣选站与施耐延伸：在施耐德电气 22,000 平方米上海旗舰智能分拨中心（服务超千家工业客户），拣选效率达人工基线（150–300 pieces/hour）的 2 倍，准确率不低于 99.99%（测试期 100%）。
- 欧洲与区域客户落地：2026 年 3 月 LogiMAT 2026 披露极智嘉累计部署超 66,000 台机器人、服务 950+ 客户（含 80+ 全球 500 强、复购率超 80%，5 月后客户口径更新为 1,000+）。
- 欧洲与区域客户落补充：并在北欧与德国联合 STL 落地 Textile Logistics（PopPick 料箱托盘同区拣选）及 Med24 Phase 2（PopPick Lite 使医药履约产能翻倍），同步演示 RoboShuttle V4.0 + RS Air 与 SkyCube。

## Gravity 4D 世界动作模型与 GINO ECO 生态

- 双脑混合架构与 4D 蒸馏：2026 年 7 月 WAIC 2026 发布的 Gravity 采用 Mixture-of-Transformers 双脑设计，以 AR Transformer 任认知参谋拆解长程指令、Diffusion Transformer 任前线执行器生成连续动作。
- 双脑混合架构与 延伸：借 Gravity 4D-VAE 蒸馏未来 RGB、Pointmaps 与 Scene flow 至世界动作模型（WAM），训练期融合视觉触觉力觉、推理期自动剪枝加速。
- LIBERO-Plus 基准与消融结果：零样本测试中引入 4D 表征将主版本成功率由 73.73% 提至 78.62%（最优变体 79.25%），增益集中于视角变化、传感器噪声与光照扰动场景；消融证实 Pointmap-only 表现突出，而单纯叠加深度预测反而掉点。
- 数据飞轮与 GINO ECO 开放生态：公司依托单仓超 5,000 台 Multi-Robot Orchestration 经验与双轨安全边界隔离模型迭代与产线稳定，推出 GINO ECO 向 AI 公司与高校开放硬件平台，并推进仓储通用人形机器人 Gino 1。

## Warehouse Brain 软件中枢与云原生 IOP

- 双智能调度与合规底座：Warehouse Brain 整合 RMS、WES 与多租户云原生 IOP，兼顾 Orchestration Intelligence（动态路径与车队管控）及 Operational Intelligence（AI-powered 运维诊断），支持公有云、私有云与本地一键开仓，适配不足 100 台至超 1,000 台集群，通过 MLPS 2.0、ISO 27001 与 SOC 2 审计。
- 四大运维模块与标杆案例：IOP 提供 Operations Analytics（BI/DW 与 KPI 剖析）、Device Analytics、24/7 Monitoring and Alerting 及无代码 Customizable Data Dashboards，已落地欧洲餐饮供应链 Nisbets 及跨境快时尚客户，后续计划深度集成 AI Agent 以拓展订阅式运维营收。

| 模块系统 | 架构定位 | 关键实测与规格 | 披露与商业边界 |
| :--- | :--- | :--- | :--- |
| Picking Station | Geek+ Brain 端到端无人拣选站 | 效率 2x 人工、准确率 >=99.99%、48 小时上线、On-premise | 未披露施耐德仓 SKU 总数、软包破损率与清障频次 |
| Gravity 4D | MoT 双脑 + 4D-VAE 蒸馏 WAM | LIBERO-Plus 73.73% 升至 78.62%（最优 79.25%） | 自测未开源权重与脚本，未公布参数量与端侧毫秒时延 |
| Warehouse Brain | RMS / WES / 多租户云原生 IOP | 适配 <100 至 >1,000 台、1,000+ 企业采用、三项安全合规 | 未披露 IOP 订阅定价、ARPU 与软件独立毛利率 |

## 交叉核查与口径边界

- 信源属性与统计口径偏差：本工作台核查确认，全部参数均出自极智嘉第一方新闻稿与博客，缺少 2590.HK 定期财报软件收入分部印证；各通稿间客户数存在 850+、950+ 与 1,000+ 版本并存，且 11 月公告未更新总出货台数。
- 商业变现检验门槛：本工作台推断，1,700+ 现场工作流与超 80% 复购率使棕色地带渐进改造具强可行性，但熄灯仓能否兑现 SaaS 估值，仍待高混合 SKU 长期无故障时长（MTBF）及软件订阅占比的独立披露。

---

## 原文摘录与一手信源存证

> 当一众厂商还在围绕拣货、家务等任务探索时，如今有玩家盯上了具身智能产业化的一块硬骨头：智能仓储。
> — 原文摘录，PDF p.1；证据 `digest-material-ea430487281ae8b136bc7d8cfdab5c5fc8448ec49fc4879486d91b806de87e56-excerpt-1@1`

> 而且野心不小，要让AI接管整座仓库，实现7×24小时自主运行，还能在真实业务中持续学习、自主进化。
> — 原文摘录，PDF p.1；证据 `digest-material-ea430487281ae8b136bc7d8cfdab5c5fc8448ec49fc4879486d91b806de87e56-excerpt-2@1`

> 下一代仓储智能化的关键，是实现7×24小时自主运行、持续进化，并依托全球规模化商业能力，让自主智能仓成为新一代生产力基础设施。
> — 原文摘录，PDF p.2；证据 `digest-material-ea430487281ae8b136bc7d8cfdab5c5fc8448ec49fc4879486d91b806de87e56-excerpt-3@1`

一手材料：

- Geek+ Unveils 24/7 Warehouse Autonomy Plan to Advance Self-Optimizing, Around-the-Clock Operation · Geek+ · [原站](https://www.geekplus.com/resources/news/geek-unveils-24/7-warehouse-autonomy-plan-to-advance-self-optimizing-around-the-clock-operation) · [主体档案：Geek+ (极智嘉)](../entities/companies/Geek%2B%20%28%E6%9E%81%E6%99%BA%E5%98%89%29.md) · [本地原件](../../../raw/b76635cadfb8b936b510af10e09a392d6a6e164568f799fefdc224cdf0aaf7e1)
  材料版本 `digest-material-b76635cadfb8b936b510af10e09a392d6a6e164568f799fefdc224cdf0aaf7e1@1`；获取方式 `http_full_text`。
  > The roadmap brings together embodied AI, warehouse intelligence and globally deployed robotics to support the next generation of autonomous warehouse operations. — 原文提取
  > Geek+, a global leader in intelligent robotics, today announced its 24/7 Warehouse Autonomy Plan, a strategic roadmap for warehouses that can operate around the clock with increasing autonomy—and continue to improve through real-world experience. — 原文提取
- Geek+ Wins 2026 RBR50 Innovation Award for Robot Arm Picking Station · Geek+ · [原站](https://www.geekplus.com/resources/news/geekwins-2026-rbr50-innovation-award-for-robot-arm-picking-station) · [主体档案：Geek+ (极智嘉)](../entities/companies/Geek%2B%20%28%E6%9E%81%E6%99%BA%E5%98%89%29.md) · [本地原件](../../../raw/ceb05e5bd8c672d1ad86362d8e2cf38381788b05150faa1ab2c2fc42137348e4)
  材料版本 `digest-material-ceb05e5bd8c672d1ad86362d8e2cf38381788b05150faa1ab2c2fc42137348e4@1`；获取方式 `http_full_text`。
  > (HKEX: 2590.HK), a global leader in mobile robotics technologies, today announced that its Robot Arm Picking Station has won the 2026 RBR50 Innovation Award for its successful deployment at Schneider Electric’s Shanghai warehouse. — 原文提取
  > , standing alongside global tech giants like ABB, Amazon, Boston Dynamics and Nvidia at the forefront of innovation. — 原文提取
- Geek+ Debuts Gravity and Its “One Core, Dual Engine” Strategy at WAIC 2026, Accelerating the Next Era of Embodied AI · Geek+ · [原站](https://www.geekplus.com/resources/news/geek-debuts-gravity-and-its-one-core-dual-engine-strategy-at-waic-2026-accelerating-the-next-era-of-embodied-ai) · [主体档案：Geek+ (极智嘉)](../entities/companies/Geek%2B%20%28%E6%9E%81%E6%99%BA%E5%98%89%29.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1sfS6m8p-PoAeydYvZH7ALzw6vZu-OL1A/view?usp=drivesdk)
  材料版本 `digest-material-0695faacdbcbabf3814cc8c8bb91963d3e354c8944e33695699c65247267c840@2`；获取方式 `http_full_text_snapshot`。
  > Shanghai, July 17, 2026 — Geek+, a global leader in intelligent robotics, today unveiled Gravity, its unified embodied AI framework for long-horizon, complex physical tasks, at the 2026 World Artificial Intelligence Conference (WAIC). — 原文提取
  > Alongside Gravity, Geek+ officially announced its "One Core, Dual Engine" strategy for advancing general-purpose embodied intelligence. — 原文提取
- Geek+ Launches Next-Generation Intelligent Operation Platform (IOP) · Geek+ · [原站](https://www.geekplus.com/resources/robotics-blogs/geek-launches-next-generation-intelligent-operation-platform-iop) · [主体档案：Geek+ (极智嘉)](../entities/companies/Geek%2B%20%28%E6%9E%81%E6%99%BA%E5%98%89%29.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/18NuHv3kGsOL5K-KVFjH9jJZDhP7o_3Ov/view?usp=drivesdk)
  材料版本 `digest-material-f44622eaa5967c4c2c6ebbb596fc8ac83360067973364e95a3ce6fe6de50381b@2`；获取方式 `http_full_text_snapshot`。
  > As digital transformation accelerates and intelligent technologies become increasingly integrated into warehouse operations, companies are rapidly advancing their data intelligence capabilities. — 原文提取
  > In response to this trend, global leader in warehouse robotics Geek+ (HKEX: 2590) has launched its new-generation Intelligent Operation Platform (IOP), built on a cloud-native architecture. — 原文提取
- Geekplus Brings Pioneering 'Geekplus Brain' Embodied Intelligence and Integrated Robotics Platform to LogiMAT 2026 · Geek+ · [原站](https://www.geekplus.com/resources/news/geekplus-brings-pioneering-geekplus-brain-embodied-intelligence-and-integrated-robotics-platform-to-logimat-2026) · [主体档案：Geek+ (极智嘉)](../entities/companies/Geek%2B%20%28%E6%9E%81%E6%99%BA%E5%98%89%29.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1cRXetBW6V-EtksoJYUXIdCDYGiNBPKom/view?usp=drivesdk)
  材料版本 `digest-material-1b030db36d174f57ed4dc5fcce0fd68ffd1d879bde47e971aa4aff6e261391c2@2`；获取方式 `http_full_text_snapshot`。
  > Stuttgart, March 11, 2026 - Geekplus (Stock Code: 2590.HK), the global leader in autonomous mobile robot (AMR) warehouse solutions, spearheads an expanded vision for intelligent logistics at Europe’s largest annual intralogistics trade show, LogiMAT 2026. — 原文提取
  > The trade show takes place at Stuttgart Trade Fair Centre, Germany, between March 24 and 26, 2026. — 原文提取
- Geekplus unveils new Robot Arm Picking Station, ushering in an era of fully unmanned warehouses · Geek+ · [原站](https://www.geekplus.com/resources/news/geekplus-unveils-new-robot-arm-picking-station-ushering-in-an-era-of-fully-unmanned-warehouses) · [主体档案：Geek+ (极智嘉)](../entities/companies/Geek%2B%20%28%E6%9E%81%E6%99%BA%E5%98%89%29.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1AoE4qnD8WUOnSSA_Yq1CTwtF9MfHth9q/view?usp=drivesdk)
  材料版本 `digest-material-39b08c059c6767174a543827c1858ae290ab89661403906f27672416638b2a47@2`；获取方式 `http_full_text_snapshot`。
  > Geekplus (Stock Code: 2590.HK), the global leader in warehouse robotics, today unveiled its new Robot Arm Picking Station, marking the industry's first end-to-end unmanned picking solution, and a major leap from "partial automation" to "full-process intelligence". — 原文提取
  > "This new solution marks a key milestone in our journey toward general-purpose warehouse robotics," said Yong Zheng, Founder and CEO of Geekplus. — 原文提取

归属与范围：在已有 4 篇 Geek+ 官网一手文献（Gravity WAIC 2026、IOP 博客、LogiMAT 2026 Geekplus Brain、Robot Arm Picking Station）基础上，本轮补充定位并抓回此前缺失的《24/7 Warehouse Autonomy Plan》官方原文（2026-11-06，11,298 字符）及《2026 RBR50 获奖公告》（2026-05-19，4,001 字符），核实了施耐德上海物流中心 2 倍人工基线（对照 150-300 pieces/hour）、\>=99.99% 准确率与 48 小时上线等宣称口径。保留未解缺口：施耐德试点具体 SKU 覆盖数与连续运行时长、24/7 夜间人工介入率/MTBF、IOP 订阅商业条款、以及 8.1 万台（中文稿）与 6.6 万+ 台（2026-03/04 英文 PR）之间的增量统计口径差异。

来源缺口：

- `not_disclosed`：Geek+ 官方 24/7 自主智能仓新闻与 2026 RBR50 公告均未披露施耐德上海仓试点的 SKU 品类总数、异形包破损拦截率、连续运行时长及夜间物理清障人工介入频率，也未公布 IOP AI 运营服务的商业订阅定价与毛利结构。
- `pending_verification`：2026 年 11 月中文媒体口径中的“累计部署超 8.1 万台机器人、超 1,000 家客户”与 2026 年 3–4 月 Geek+ 英文官方披露的“66,000+ 台、950+ 客户”存在半年新增 1.5 万台差额，尚无港交所（2590.HK）定期报告交叉核实；另 LIBERO-Plus 73.73%→78.62%/79.25% 仅见官方自测公告，评测脚本与权重未开源验证。

[返回赛道总览](../赛道总览.md#digest-ea430487281ae8b1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
