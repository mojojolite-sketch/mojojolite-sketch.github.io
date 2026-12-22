---
title: "Flow Engineering Agentic 系统工程 5 级成熟度模型：Systems Graph、Harness 工程与客户边界"
type: blog_digest
sector: "AI应用与开发工具"
source: "Flow Engineering 官方发布（flowengineering.com）"
published_at: "2026-12-07"
raw_sha256: "31fe3786aef25500600b150e45fd859be5e92aa2ed180ec5510ff015d0bd1548"
material_version: "digest-material-31fe3786aef25500600b150e45fd859be5e92aa2ed180ec5510ff015d0bd1548@1"
origin_url: "https://www.flowengineering.com/blog/ai-handbook"
trigger_source: "AIE 加速工业进化"
trigger_url: "https://mp.weixin.qq.com/s/IrKCwIEpq8V5m5rwOU8vkQ"
trigger_title: "硬件研发从Waterfall、Iterative走向Agentic（中）：Agentic系统工程5级成熟度模型"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "垂直与工业物理工作流"
topic_confidence: 0.9621
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "state_lineage", "pattern_id": "code_as_rules_lineage", "system": "Flow v3 Systems Graph & Agentic Harness", "entity": "Flow Engineering", "mechanism": "将跨子系统需求、CAD 几何、仿真、Git 变更、测试与合规证据统一建模为双向可追溯系统图谱（Systems Graph），并将命名规范、格式标准及 DO-178C / ISO 26262 ASIL 法规条款固化为可复用 Skills，结合事件驱动变更传播与 Harness 元指标监控（误报率、平均检测时间、上下文覆盖率、幻觉频率）", "metric_or_tradeoff": "官网披露 Rivian 在 7 个月内从 40 人扩展至 1,500 名工程师并产生每周数百万次 API 调用，需求变更影响传播由数天或数周缩至秒级；但完整版 5 级手册 PDF 尚处门禁未取回，且生产环境误报率与周期缩短对照实证暂未公开（not_disclosed）", "source_url": "https://www.flowengineering.com/blog/agents-have-reached-hardware"}, {"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Event-Driven Hardware V&V Alignment Gate", "entity": "Flow Engineering", "mechanism": "在 Level 4 至 Level 5 架构中以 Git Pull Request、CAD 修改、分支创建与里程碑事件自动触发一致性校验，将工程文件“完成”判定标准由人工声明切换为系统关联验证通过，覆盖范围从人工抽检的约 10% 变更扩展至 100% 全量变更", "metric_or_tradeoff": "全量实时检验初期会集中暴露既往未发现的跨子系统冲突并伴随误报筛选成本，要求团队先完成 Level 2（全量流经 AI）与 Level 3（编码化 Skills）纪律建设再推进自动化", "source_url": "https://www.flowengineering.com/blog/ai-handbook"}]
---

<a id="digest-31fe3786aef25500"></a>
# Flow Engineering Agentic 系统工程 5 级成熟度模型：Systems Graph、Harness 工程与客户边界

2026-12-07 · Flow Engineering 官方发布（flowengineering.com） · 有来源缺口

[本地原件归档](../../../raw/31fe3786aef25500600b150e45fd859be5e92aa2ed180ec5510ff015d0bd1548) · 固定材料版本 `digest-material-31fe3786aef25500600b150e45fd859be5e92aa2ed180ec5510ff015d0bd1548@1` · [一手原站](https://www.flowengineering.com/blog/ai-handbook) · [触发线索（AIE 加速工业进化）](https://mp.weixin.qq.com/s/IrKCwIEpq8V5m5rwOU8vkQ)

## 观点

- 观点：==软件定义硬件的瓶颈已转向跨子系统变更审查覆盖率，系统工程师最高杠杆在运维 Harness 元系统==；其 5 级不可跳级链条具备说服力，但完整手册设门禁且客户误报率与 MTTD 实证尚未公开。
- 定义：工业软件商 Flow Engineering 在《Agentic 系统工程手册》与 Flow v3 中提出的 0–5 级物理系统研发阶梯，以 Systems Graph 取代人工抽检，属 PLM 之上的 ALM 延伸。
- 背景与归属：核自创始人兼 CEO Pari Singh 2026-04-15 手册官宣、06-04 Flow v3、09-30 B 轮及 2022-12-06 Seed 公告；发于产品融资节点，具商业论证激励。

<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_31fe3786_fig1.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

复杂硬件研发长期依赖 PLM（Product Lifecycle Management，管静态图纸与物料清单的产品生命周期管理系统）和人工评审。当系统扩展至 10,000 条需求与 40 个子系统时，跨部门人工抽检覆盖率仅约 10%，极易堆积「同步债」——Airbus A380 便曾因布线模型版本失步延期超 2 年。在孤立文档上外挂聊天助手脱离实时工程数据，反而制造「假进步」。

Flow Engineering 卡位 PLM 之上的 ALM（Application Lifecycle Management，需求与应用全生命周期管理）延伸层，用 Systems Graph（系统图谱，把需求、CAD 模型与验证条目实时关联的结构化数据底座）替代静态文件。商业侧，公司累计披露 \$8.5M Seed、\$23M A 轮（Sequoia 领投）与 \$50M B 轮（\$750M 估值，Valor 与 Atreides 领投，红杉资本投资人 Roelof Botha 出任独立董事），96% 自然入站；美国电动车厂商 Rivian 在 7 个月内从 40 人扩至 1,500 名工程师（周数百万 API 调用），在役客户含 Anduril、Joby Aviation、RV Tech、可复用火箭初创公司 Stoke Space 与 GM PPU。

## 五级成熟度阶梯与不可跳级耦合机制

Flow 将物理系统研发拆为 0 至 5 级阶梯，逐层沉淀数据与校准轨迹且严禁跳级：

- 0 级与 1 级（手工抽检至旁路聊天）：0 级在万级需求与 40 子系统下必现矛盾漏检；1 级旁路聊天脱离实时真值，难以承担严肃签核。
- 2 级（人机闭环审批）：强制全量工件流经 AI 并由工程师审批，沉淀「初稿-修订-终稿」的人类校准轨迹。
- 3 级（Skills 编码化与多智能体协同）：将命名规范、航空标准 DO-178C 与汽车安全标准 ISO 26262 ASIL 条款及专家经验固化为可复用 Skills 资产库，由架构师指挥 Agents 完成 V&V（验证与确认，核查产品是否按规造对并满足真实需求）。
- 4 级（事件驱动自治）：由 Git PR、CAD 与需求变更事件实时触发后台校验，将审查覆盖率从人工抽检约 10% 推至 100%。
- 5 级（Harness 工程）：重心转向运维「制造产品的元系统（Harness，指包围智能体的测试护栏、版本控制与质量监控基础设施）」。专职 Harness 工程师锚定误报率（FPR，把合规设计误判为违规的比例）、平均检测时间（MTTD，缺陷引入到检出的平均耗时）、上下文覆盖率与幻觉频率四项指标。

各层级存在硬依赖，关键工程机制转化路径如下：

- 万级需求与 40 个子系统人工抽检仅覆盖约 10%（Airbus A380 因布线失步延期超 2 年） → Systems Graph 实时关联需求、CAD 与验证条目并由事件驱动后台校验 → ==变更审查覆盖率由约 10% 推至 100%，但跳级强上自治会放大底层数据分歧==。
- Rivian 7 个月内从 40 人自发扩至 1,500 名工程师（周数百万 API 调用） → 依赖 2 级审批轨迹沉淀与 3 级 Skills 规范编码 → ==商用扩展速度极快，但公开案例仍缺误报率与 MTTD 实证对照==。

## 横向对比

| 公司与代表 | 融资与估值 | 卡位层级 | 落地现状与边界 |
|---|---|---|---|
| Flow Engineering | 累计 \$81.5M / 估值 \$750M | 上游需求、Systems Graph 与 V&V 合规对齐（ALM） | Rivian（1,500 人）、Anduril、Joby 在役；缺误报率与 MTTD 实证 |
| Arda Industries | 累计 \$232M / 估值 \$1.5B | 中游制造工程 BOP 与产线作业指导书生成 | Anduril 产线作业指导由 10h 压至 15m、30h 压至 2.5h |
| Project Prometheus | 披露 \$18.2B / 估值 \$41B | 通用物理工程智能体（AGE）与高算力多物理仿真 | 尚未公布商用付费客户或产品上线时间表 |
| Dassault / SOLIDWORKS | 存量 CAD/PLM 龙头 | 3DEXPERIENCE 叠加虚拟伙伴与 Blue Tokens（\$1,250/年） | 若底层文档孤立，外挂聊天易放大同步债 |

注：BOP 指工艺路线与制造工序清单（Bill of Process），AGE 指通用物理工程智能体。

## 工程边界与可复现条件

在真实硬件企业复现该阶梯面临三重前置门槛：一是必须打通需求、CAD、代码仓与合规条款的数据孤岛，否则 Systems Graph 失去实时真值；二是团队须承担 2–3 级阶段的规范编码与审批标注成本；三是航空、汽车与防务审定仍要求可追溯的人类签核，Harness 元系统在缺乏长期 FPR 与幻觉率审计前只能充当审查加速器。

## 交叉核查与口径边界

- 本工作台核查（成立地与年份纠偏）：触发节选称「2023 年旧金山成立」，但官网 Seed 轮公告与法律声明证实公司早期以英国法人 TRC Space Ltd. 运作，2022-12-06 即在伦敦宣布欧洲风投机构 EQT Ventures 领投 \$8.5M 种子轮，后将商业重心迁至旧金山。
- 本工作台核查（手册门禁与实测缺口）：《The Agentic Systems Engineering Handbook》完整 PDF 需邮箱表单下载，Level 0–5 细节待取回原件复核；公开案例均未披露误报率、MTTD 或对照实验。
- 本工作台推断：Systems Graph 在跨子系统变更追踪上具备真实壁垒，但从「人机审批加速器」跨向「4–5 级自治签核」仍受制于受监管行业的误报容忍度与长期审计数据积累。

---

## 原文摘录与一手信源存证

> 随着硬件日趋走向软件定义和无人自主化，研发阶段的需求变更日益频繁和复杂，传统硬件研发模式正面临挑战。同时，当Agent越来越多的走进软件和硬件研发流程，未来工程和AI如何协同工作，也成了需要思考的问题。
> — 原文摘录，文字段落 1；证据 `digest-material-31fe3786aef25500600b150e45fd859be5e92aa2ed180ec5510ff015d0bd1548-excerpt-1@1`

> 2023年在旧金山成立的AI公司Flow Engineering，提出迭代式开发之后的下一代系统工程范式：Agentic系统工程（Agentic System Engineering，Agentic目前国内没有合适的翻译，译为智能体过于笼统，故保留英文），他们据此提供了对应的平台产品，并获得了Anduril、Rivian、Joby Aviation、RV Tech、Stoke Space等客户。
> — 原文摘录，文字段落 2；证据 `digest-material-31fe3786aef25500600b150e45fd859be5e92aa2ed180ec5510ff015d0bd1548-excerpt-2@1`

一手材料：

- Waterfall → Iterative → Agentic: Our new handbook on Agentic Systems Engineering · Flow Engineering · [原站](https://www.flowengineering.com/blog/ai-handbook) · [主体档案：Flow Engineering](../entities/companies/Flow%20Engineering.md) · [本地原件](../../../raw/746f41dbc59f30d9d78cfd33c7445d209e90b9db41a0d1feb48b755f1a83f21f)
  材料版本 `digest-material-746f41dbc59f30d9d78cfd33c7445d209e90b9db41a0d1feb48b755f1a83f21f@1`；获取方式 `http_full_text`。
  > Every generation of hardware has broken the methodology that worked for the last one. — 原文提取
  > Every generation of hardware has demanded a new way of working. — 原文提取
- Agents have reached hardware · Flow Engineering · [原站](https://www.flowengineering.com/blog/agents-have-reached-hardware) · [主体档案：Flow Engineering](../entities/companies/Flow%20Engineering.md) · [本地原件](../../../raw/c7254e423ed79ed3ff0fb926733954973f3f575acf9cac3a99aed1fb5c8174a0)
  材料版本 `digest-material-c7254e423ed79ed3ff0fb926733954973f3f575acf9cac3a99aed1fb5c8174a0@1`；获取方式 `http_full_text`。
  > The era of adding more engineers to manage complexity has ended. — 原文提取
  > Modern hardware programs generate more requirements, interfaces, tests, and dependencies than any human team can continuously review. Until now, there was no alternative. — 原文提取
- Press Release: Flow Engineering Raises \$50M Series B at \$750M Valuation to Make Hardware Iteration as Fast as Software · Flow Engineering · [原站](https://www.flowengineering.com/blog/series-b-press-release) · [主体档案：Flow Engineering](../entities/companies/Flow%20Engineering.md) · [本地原件](../../../raw/001a0f763f044006742f30d7b99778474f131a6f7e9c5d301d1c360550675e35)
  材料版本 `digest-material-001a0f763f044006742f30d7b99778474f131a6f7e9c5d301d1c360550675e35@1`；获取方式 `http_full_text`。
  > San Francisco, CA — Sept 30, 2026 — Flow Engineering, the agentic platform for hardware development, today announced a \$50 million Series B at a \$750 million valuation. — 原文提取
  > Over the past year, AI has changed how software is developed. At many leading software companies, AI now writes the majority of new code, and iteration cycles have come down from weeks to hours. — 原文提取
- Flow Engineering raises an \$8.5m Seed Round · Flow Engineering · [原站](https://www.flowengineering.com/blog/flow-engineering-raises-8-5-m) · [主体档案：Flow Engineering](../entities/companies/Flow%20Engineering.md) · [本地原件](../../../raw/015beb61a5e3fa89da2b93f880a93a4d59142e6afb3a777a5875d105eaeaf8ac)
  材料版本 `digest-material-015beb61a5e3fa89da2b93f880a93a4d59142e6afb3a777a5875d105eaeaf8ac@1`；获取方式 `http_full_text`。
  > We've raised \$8.5m to revolutionise collaboration for 'new age' hardware teams solving humanity's greatest problems. — 原文提取
  > London, 6 December, 2022: Flow Engineering, the first collaboration platform for hardware engineering teams designing complex systems, is today announcing \$8.5m in seed funding. — 原文提取

归属与范围：已穿透至 Flow Engineering 官方一手发布矩阵（blog/ai-handbook、blog/agents-have-reached-hardware、blog/series-b-press-release、blog/five-levels-of-iterative-systems-engineering、blog/flow-engineering-raises-8-5-m 及 customers 页），核实三代工程范式、Systems Graph 机制、Harness 工程定位、融资金额与 Rivian/Anduril/Joby Aviation/RV Tech/Stoke Space 客户事实，并纠正触发稿关于“2023年在旧金山成立”的简化表述；《Agentic系统工程手册》完整版 PDF 因官网邮箱留资门禁未直接取回，已在 gaps 显式登记 unavailable，生产环境误报率、MTTD 与周期对比实测指标登记为 not\_disclosed；已检索工作区确定尚无同系列前篇（上/下）及同作品副本。

来源缺口：

- `unavailable`：Flow Engineering 官网 blog/ai-handbook 页面将《The Agentic Systems Engineering Handbook》完整版 PDF 置于工作邮箱下载表单之后，未公开直接下载直链；本文涉及 5 级成熟度逐级细则（如 200 需求/1 子系统与 10,000 需求/40 子系统举例、10% 与 100% 变更覆盖率对比及 Level 5 四项度量指标）系经官网公开博文交叉核验主线后，据触发节选稿界定其原文口径边界，完整英文手册 PDF 尚待补充取回。 [线索](https://www.flowengineering.com/blog/ai-handbook)
- `unavailable`：触发稿所提及的同系列前篇（上：基本概念）与文末所附两条公众号历史链接（mid=2650460330 与 mid=2650461919）未能抓取正文；经检索工作区 AI应用与开发工具 赛道 blogs/ 目录，当前尚无该系列前篇或同作品其他导读副本。 [线索](https://mp.weixin.qq.com/s/IrKCwIEpq8V5m5rwOU8vkQ)
- `not_disclosed`：Flow Engineering 官方及标杆客户（Rivian、Anduril、Joby Aviation、RV Tech、Stoke Space）均未公开披露各客户当前实际处于 Level 2 至 Level 5 中的哪一成熟度层级，亦未披露生产环境中的真实误报率（False Positive Rate）、平均检测时间（MTTD）、上下文覆盖率、幻觉频率或对照项目交付周期缩短比例。 [线索](https://www.flowengineering.com/blog/series-b-press-release)

[返回赛道总览](../赛道总览.md#digest-31fe3786aef25500) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
