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

- 观点：Flow Engineering 指出软件定义硬件的瓶颈已从单点计算速度转向跨子系统变更审查覆盖率（Coverage），未来系统工程师的最高杠杆工作在于构建版本化、可监控的 Harness 元系统；其 5 级不可跳级依赖链具备工程说服力，但完整手册 PDF 设门禁且客户真实误报率、MTTD 与交付周期对照尚未公开。
- 定义：工业软件公司 Flow Engineering 在《Agentic 系统工程手册》与 Flow v3 中提出的物理系统研发能力阶梯（0 级手动至 5 级 Harness 工程），以 Systems Graph 取代人工抽检，属 PLM 之上的 ALM 延伸。
- 背景与归属：核自创始人兼 CEO Pari Singh 官网手册官宣（2026-04-15）、Flow v3 发布（06-04）、B 轮新闻稿（09-30）及 Seed 轮公告（2022-12-06），结合门禁手册节选标注边界；利益披露：内容发布于产品与融资节点，客观服务于论证自身 Systems Graph 平台必要性。

<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_31fe3786_fig1.webp)
<!-- primary-visual-gallery:end -->

## 5 级成熟度阶梯与不可跳级耦合

- 范式演进与体量实证：面对 Airbus A380 曾因布线模型失步延期超 2 年的传统体系失灵，Flow 累计披露 \$8.5M Seed、\$23M A 轮（Sequoia 领投）与 \$50M B 轮（\$750M 估值，Valor 与 Atreides 领投），96% 自然入站。
- Rivian 7 个月从 40 人扩至 1,500 名工程师（周数百万 API 调用），在役客户含 Anduril、Joby Aviation、RV Tech、Stoke Space 与 GM PPU。
- 0 至 3 级（从手动到 Skills 编码化）：0 级纯手工在 10,000 需求/40 子系统下必现矛盾漏检；1 级旁路聊天脱离实时数据致假进步；2 级强制全量工件流经 AI 并由工程师审批，沉淀「初稿-修订-终稿」校准轨迹；3 级将命名规范、DO-178C / ISO 26262 ASIL 条款与专家经验固化为可复用 Skills 资产库，由系统架构师指挥 Agents 协同。
- 4 至 5 级（事件驱动自治与 Harness 工程）：4 级由 Git PR、CAD 与需求变更事件实时触发后台校验，覆盖率从人工抽检约 10% 升至 100%；5 级转向运维「制造产品的元系统（Harness）」，专职 Harness 工程师锚定误报率（FPR）、平均检测时间（MTTD）、上下文覆盖率与幻觉频率四项指标。
- 模型严禁跳级：跳过 2 级轨迹与 3 级 Skills 强上 4 级只会以自动化速度放大底层数据分歧。

## 横向对比

| 公司与代表 | 融资与估值 | 卡位层级 | 落地现状与边界 |
|---|---|---|---|
| Flow Engineering | 累计 \$81.5M / 估值 \$750M | 上游需求、Systems Graph 与 V&V 合规对齐（ALM） | Rivian（1,500 人）、Anduril、Joby 在役；缺误报率与 MTTD 实证 |
| Arda Industries | 累计 \$232M / 估值 \$1.5B | 中游制造工程 BOP 与产线作业指导书生成 | Anduril 产线作业指导由 10h 压至 15m、30h 压至 2.5h |
| Project Prometheus | 披露 \$18.2B / 估值 \$41B | 通用物理工程智能体（AGE）与高算力多物理仿真 | 尚未公布商用付费客户或产品上线时间表 |
| Dassault / SOLIDWORKS | 存量 CAD/PLM 龙头 | 3DEXPERIENCE 叠加虚拟伙伴与 Blue Tokens（\$1,250/年） | 若底层文档孤立，外挂聊天易放大同步债 |

## 交叉核查与口径边界

- 本工作台核查（成立地与年份纠偏）：触发节选称「2023 年旧金山成立」，但官网 Seed 轮公告与法律声明证实公司早期以英国法人 TRC Space Ltd. 运作，2022-12-06 即在伦敦宣布 EQT Ventures 领投 \$8.5M 种子轮，后将商业重心迁至旧金山。
- 本工作台核查（手册门禁与实测缺口）：《The Agentic Systems Engineering Handbook》完整 PDF 需邮箱表单下载，Level 0–5 具体举例与指标待取回原件二次校核；所有公开客户案例均未披露误报率、MTTD 或迭代压缩对照实验。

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
